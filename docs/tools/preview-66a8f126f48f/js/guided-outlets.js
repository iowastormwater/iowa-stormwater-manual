/**
 * Guided design: outlets (drainage areas), allowable release and off-site flow.
 *
 * Each site area drains to one outlet. With one outlet the site runs as before. With more, each
 * outlet is run on its own (its site areas, its practices, its times of concentration) and the
 * peak flow and detention checks are made per outlet. Volumes (WQv, Rev) stay site totals.
 *
 * Allowable release, per outlet (user's choice; the default follows the city or county chosen in step 1):
 *   natural  - meadow in good condition on the outlet's soils, same storm, CN no more than natural_cn_max
 *              (manual's recommended basis; hydrology/unified-sizing-criteria.md#allowable-release-rates)
 *   existing - the land cover today, same storm
 *   city     - the city or county preset's rule (Coralville: 5-yr meadow peak for the 5- to 100-yr storms)
 *   user     - rates typed by the user, per storm
 * Rates for the 5- to 100-year storms below the site's existing 5-year peak, and detaining off-site flow
 * beyond pass-through, are shown as strongly recommended, not required (state law; lead, 2026-12-03).
 *
 * Off-site flow (optional, per outlet): an area upstream that drains across the site, run as it is today
 * with its own Tc. Passed through: its peak is added to the allowable release and to the flow at the
 * outlet; the detention estimate is for on-site runoff. Detained: held with the site's runoff to the
 * site's allowable release (strongly recommended only).
 */
(function () {
  var G = TR55.Guided;
  var $ = function (id) { return document.getElementById(id); };
  var f = function (n, d) { return TR55.UI.formatNum(n, d || 0); };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var link = function (href, text) { return '<a href="' + href + '" target="_top">' + text + '</a>'; };

  G.MAX_OUTLETS = 4;
  G.OUTLET_STORMS = ['2-yr', '5-yr', '10-yr', '25-yr', '50-yr', '100-yr'];
  // Storms where a rate stricter than the existing 5-year peak is strongly recommended, not required.
  G.LAW_STORMS = ['5-yr', '10-yr', '25-yr', '50-yr', '100-yr'];
  G.MEADOW_COVER = 'Meadow (continuous grass)';

  G.BASES = {
    natural: { label: 'Natural condition (manual)', short: 'natural condition, meadow in good condition' },
    existing: { label: 'Land cover today', short: 'land cover today' },
    city: { label: 'City or county rule', short: 'city or county rule' },
    user: { label: 'Enter the rates myself', short: 'rates entered by the user' }
  };

  G.newOutlet = function (o) {
    var x = { name: '', tcPre: 0, tcPost: 0, basis: '', rates: {}, offAc: 0, offHsg: 'B', offCover: 'Cultivated — Straight row, good',
              offTc: 0, offMode: 'pass', planVol: 0, planRates: {}, planDrawHr: 0, planSpillCfs: 0, planDamFt: 0, planPoolCf: 0,
              recvType: '', recvSqmi: 0, impaired: false, pollutant: '' };
    for (var k in (o || {})) if (o[k] !== undefined) x[k] = o[k];
    x.rates = JSON.parse(JSON.stringify(x.rates || {}));
    x.planRates = JSON.parse(JSON.stringify(x.planRates || {}));
    return x;
  };
  G.outletLabel = function (o, k) { return o && o.name ? o.name : 'Outlet ' + (k + 1); };

  /** The basis used: the user's choice, else the city or county rule when one is chosen, else the natural condition. */
  G.outletBasis = function (o, jur) {
    var J = jur && TR55.Jurisdictions ? TR55.Jurisdictions.LIST[jur] : null;
    if (o.basis === 'city' && !J) return 'natural';
    return o.basis || (J ? 'city' : 'natural');
  };

  G.naturalCnMax = function () {
    var it = TR55.Manual && TR55.Manual.values && TR55.Manual.values.natural_cn_max;
    var v = it ? parseFloat(it.value) : NaN;
    return isFinite(v) ? v : 71;
  };

  // -------------------------------------------------------------------------
  // Inputs per outlet
  // -------------------------------------------------------------------------
  /**
   * Split a normalized input into one input per outlet: its site areas, its practices (links to a practice
   * at another outlet are dropped), the disconnection when its area drains there, and trees in proportion
   * to the outlet's share of the site area.
   */
  G.outletInputs = function (inp) {
    return inp.outlets.map(function (ot, k) {
      var idx = [];
      inp.areas.forEach(function (a, i) { if ((a.outlet || 0) === k) idx.push(i); });
      var ac = idx.reduce(function (s, i) { return s + (inp.areas[i].area || 0); }, 0);
      var share = inp.area > 0 ? ac / inp.area : 0;
      var s = {};
      for (var key in inp) s[key] = inp[key];
      s.areas = idx.map(function (i) { return inp.areas[i]; });
      s.outlets = [ot];
      s.tcPre = ot.tcPre; s.tcPost = ot.tcPost;
      s.newDecid = inp.newDecid * share; s.newEver = inp.newEver * share; s.preservedTrees = inp.preservedTrees * share;
      var di = idx.indexOf(inp.discArea);
      if (di < 0) { s.discRoofSf = 0; s.discPavedSf = 0; s.discSf = 0; s.discRecvAc = 0; s.discArea = 0; } else s.discArea = di;
      s.lotRoofSf = 0;
      var map = {}, list = [];
      (inp.practices || []).forEach(function (p, j) { if ((p.outlet || 0) === k) { map[j] = list.length; list.push(p); } });
      var cut = 0;
      s.practices = list.map(function (p) {
        var c = {}; for (var q in p) c[q] = p[q];
        if (p.drainsTo >= 0) { if (map[p.drainsTo] === undefined) { c.drainsTo = -1; cut++; } else c.drainsTo = map[p.drainsTo]; }
        return c;
      });
      return { k: k, outlet: ot, idx: idx, ac: ac, share: share, inp: s, cutLinks: cut };
    });
  };

  // -------------------------------------------------------------------------
  // Runs and checks
  // -------------------------------------------------------------------------
  function copyParams(p) { return JSON.parse(JSON.stringify(p)); }

  /** The outlet's site run as one cover on every subarea (meadow), CN capped when cap > 0. */
  function coverRun(preEntry, cover, cap) {
    var p = copyParams(preEntry.params);
    var A = 0, w = 0, h = 'B';
    p.subareas.forEach(function (s) {
      var g = s.baseHSG || 'B';
      A += s.area; w += TR55.BMP.rowCN(cover, g, 'None', true).cn * s.area; h = g;
    });
    if (!(A > 0) || !p.tcOverride) return null;
    var cn = w / A;
    if (cap > 0 && cn > cap) cn = cap;
    p.subareas = [{ coverType: cover, area: A, cn: cn, baseHSG: h, restoration: 'None', decompacted: true }];
    p.totalArea = A;
    return { cn: cn, capped: cap > 0 && w / A > cap, res: TR55.Engine.calculateScenario(p) };
  }

  function offsiteRun(preEntry, ot) {
    if (!(ot.offAc > 0) || !(ot.offTc > 0) || !ot.offCover) return null;
    var p = copyParams(preEntry.params);
    var cn = TR55.BMP.rowCN(ot.offCover, ot.offHsg || 'B', 'None', true).cn;
    p.subareas = [{ coverType: ot.offCover, area: ot.offAc, cn: cn, baseHSG: ot.offHsg || 'B', restoration: 'None', decompacted: true }];
    p.totalArea = ot.offAc;
    p.tcOverride = ot.offTc / 60;
    return { cn: cn, res: TR55.Engine.calculateScenario(p) };
  }

  /** Allowable on-site rate per storm (cfs; null = storm not checked) for a basis. */
  function basisRates(basis, ot, pre, jur) {
    var r = {}, info = { cn: null, capped: false, text: '' };
    if (basis === 'existing') {
      G.OUTLET_STORMS.forEach(function (rp) { var p = pre.res.periods[rp]; r[rp] = p ? p.qp : null; });
      info.cn = pre.res.CN;
    } else if (basis === 'city') {
      var J = TR55.Jurisdictions.LIST[jur];
      var m = coverRun(pre, J.preCover, 0);
      var cap = m && m.res.periods[J.peakCapStorm] ? m.res.periods[J.peakCapStorm].qp : null;
      G.OUTLET_STORMS.forEach(function (rp) { r[rp] = J.peakStorms.indexOf(rp) >= 0 ? cap : null; });
      info.cn = m ? m.cn : null;
    } else if (basis === 'user') {
      G.OUTLET_STORMS.forEach(function (rp) { var v = parseFloat(ot.rates[rp]); r[rp] = v >= 0 && ot.rates[rp] !== '' ? v : null; });
    } else {
      var n = coverRun(pre, G.MEADOW_COVER, G.naturalCnMax());
      G.OUTLET_STORMS.forEach(function (rp) { var p = n && n.res.periods[rp]; r[rp] = p ? p.qp : null; });
      info.cn = n ? n.cn : null; info.capped = n ? n.capped : false;
    }
    return { rates: r, info: info };
  }

  /**
   * Peak flow and detention check at one outlet for a set of allowable on-site rates.
   * Storage: TR-55 Ch. 6 (TR55.Detention.requiredStorage) × safety factor, less the tree credit (this
   * design), rounded to 100 cf, as TR55.UI.detentionCf. rec = to the allowable rates; req = with rates
   * for the 5- to 100-yr storms no lower than the existing 5-yr peak and off-site flow passed through.
   */
  /**
   * Volume kept by practices that soak in or reuse water (credited retained volume), for the detention credit. A
   * practice with a drawdown time (entered or estimated) longer than the maximum gets none.
   */
  G.practiceKeptCf = function (des) {
    var maxD = (function () { var it = TR55.Manual.values.cpv_drawdown_max_hr; var v = it ? parseFloat(it.value) : NaN; return isFinite(v) ? v : 72; })();
    return ((des.acct && des.acct.practices) || []).reduce(function (t, r) {
      if (!r.retains || !(r.retained > 0)) return t;
      var dd = G.practiceDrawdown ? G.practiceDrawdown(r.detail) : null;
      return dd && dd.hr > maxD + 0.05 ? t : t + r.retained;
    }, 0);
  };

  /**
   * Site design storage credited against the channel protection volume (1-year runoff), when the Assumptions tab
   * switch is on (CONFIG.cpvSiteStorageCredit, proposed): tree interception (treeCreditCf) and the WQv held in
   * restored soil from disconnection (soilCredit.disc.heldWqvCf, only when the layout meets the limits).
   * The soil storage is computed for the WQv storm, so counting it in the larger 1-year storm is conservative.
   */
  G.cpvSiteStorage = function (e) {
    var on = TR55.CONFIG.cpvSiteStorageCredit !== false;
    var d = e && e.soilCredit && e.soilCredit.disc;
    var tree = on ? (e && e.treeCreditCf) || 0 : 0, disc = on && d && d.meetsLimits ? d.heldWqvCf || 0 : 0;
    return { on: on, tree: tree, disc: disc, total: tree + disc };
  };

  G.peakCheck = function (run, rates, ot, off) {
    var pre = run.entries[0], conv = run.entries[1], des = run.entries[2];
    var sf = TR55.CONFIG.detentionSafetyFactor || 1;
    var S = function (qi, qo, v, e, credit) {
      var d = TR55.Detention.requiredStorage(qi, qo, v, e.params.stormType);
      return Math.round(Math.max(0, d.storageCubicFeet * sf - (credit || 0)) / 100) * 100;
    };
    var e5 = pre.res.periods['5-yr'], exist5 = e5 ? e5.qp : null;
    var detain = ot.offMode === 'detain' && !!off;
    var tree = des.treeCreditCf || 0;
    var kept = G.practiceKeptCf(des);
    var storms = [];
    G.OUTLET_STORMS.forEach(function (rp) {
      var pd = des.res.periods[rp], pc = conv.res.periods[rp], pe = pre.res.periods[rp];
      if (!pd || !pc) return;
      var b = rates[rp];
      var treeRp = TR55.Detention.treeCreditFor(rp, tree) + TR55.Detention.practiceCreditFor(rp, kept);
      var op = off ? off.res.periods[rp] : null, oq = op ? op.qp : 0, ov = op ? op.vol.cubicFeet : 0;
      var law = G.LAW_STORMS.indexOf(rp) >= 0 && exist5 !== null;
      var checked = b !== null && b !== undefined;
      var reqOn = !checked ? null : (law ? Math.max(b, exist5) : b);
      var x = { rp: rp, basisQ: checked ? b : null, exist: pe ? pe.qp : null, off: oq, offVol: ov,
        allow: checked ? b + (detain ? 0 : oq) : null, allowReq: checked ? reqOn + oq : null,
        srRate: checked && law && b < exist5 - 0.005, srOff: checked && detain && oq > 0,
        qConv: pc.qp, qDes: pd.qp, atOutlet: pd.qp + oq, volDes: pd.vol.cubicFeet,
        over: checked && pd.qp + (detain ? oq : 0) > b + 0.005,
        store: !checked ? null : detain ? S(pd.qp + oq, b, pd.vol.cubicFeet + ov, des, treeRp) : S(pd.qp, b, pd.vol.cubicFeet, des, treeRp),
        storeReq: !checked ? null : S(pd.qp, reqOn, pd.vol.cubicFeet, des, treeRp),
        storeConv: !checked ? null : detain ? S(pc.qp + oq, b, pc.vol.cubicFeet + ov, conv, 0) : S(pc.qp, b, pc.vol.cubicFeet, conv, 0) };
      storms.push(x);
    });
    var maxOf = function (k) {
      var best = { cf: 0, rp: null };
      storms.forEach(function (s) { if (s[k] !== null && s[k] > best.cf) best = { cf: s[k], rp: s.rp }; });
      return best;
    };
    var rec = maxOf('store'), req = maxOf('storeReq'), cv = maxOf('storeConv');
    return { storms: storms, exist5: exist5, storage: rec.cf, worst: rec.rp, storageReq: req.cf, storageConv: cv.cf,
      sr: storms.some(function (s) { return s.srRate || s.srOff; }), detain: detain };
  };

  /**
   * Planned detention basin (optional, each outlet): storage entered, and the peak release at the outlet from a
   * routed design for any storm. A storm with no release entered gets a screening estimate: the TR-55 Ch. 6 curve
   * solved for the outflow that the storage gives (storage + tree credit up to the 50-yr storm, ÷ safety factor). Release at the outlet
   * includes off-site flow passed through. Estimates are kept within r = 0.1 to 0.9. Status for each storm: ok (at or below the allowable release), sr (at or
   * below the required rate only), over. Returns null when nothing is entered.
   */
  G.planCheck = function (R) {
    var ot = R.outlet, C = R.check;
    var hasRate = G.OUTLET_STORMS.some(function (rp) { return ot.planRates && ot.planRates[rp] >= 0; });
    if (!C || !(ot.planVol > 0) && !hasRate) return null;
    var des = R.run.entries[2], type = des.params.stormType;
    var sf = TR55.CONFIG.detentionSafetyFactor || 1, tree = des.treeCreditCf || 0;
    var kept = G.practiceKeptCf(des);
    var need = function (qi, qo, v, rp) {
      return TR55.Detention.requiredStorage(qi, qo, v, type).storageCubicFeet * sf - TR55.Detention.treeCreditFor(rp, tree) - TR55.Detention.practiceCreditFor(rp, kept);
    };
    var P = { vol: ot.planVol || 0, storms: [], over: [], srOnly: [], est: false, small: [] };
    C.storms.forEach(function (s) {
      if (s.allow === null) return;
      var qi = s.qDes + (C.detain ? s.off : 0), v = s.volDes + (C.detain ? s.offVol : 0), pass = C.detain ? 0 : s.off;
      var x = { rp: s.rp, rel: null, est: false, status: null };
      var typed = ot.planRates ? ot.planRates[s.rp] : undefined;
      if (typed >= 0) x.rel = typed;
      else if (P.vol > 0) {
        x.est = true; P.est = true;
        var qo;
        // Below r = 0.1 the curve is outside its range: report "at most 10% of the peak".
        if (need(qi, 0.1 * qi, v, s.rp) <= P.vol) { qo = 0.1 * qi; x.atMost = true; }
        else if (need(qi, 0.9 * qi, v, s.rp) > P.vol) { qo = qi; x.small = true; P.small.push(s.rp); }
        else {
          var lo = 0.1 * qi, hi = 0.9 * qi;
          for (var i = 0; i < 50; i++) { var mid = (lo + hi) / 2; if (need(qi, mid, v, s.rp) > P.vol) lo = mid; else hi = mid; }
          qo = hi;
        }
        x.rel = qo + pass;
      }
      if (x.rel !== null) {
        x.status = x.rel <= s.allow + 0.005 ? 'ok' : x.rel <= s.allowReq + 0.005 ? 'sr' : 'over';
        if (x.status === 'over') P.over.push(s.rp);
        if (x.status === 'sr') P.srOnly.push(s.rp);
      }
      P.storms.push(x);
    });
    P.short = P.vol > 0 ? Math.max(0, C.storage - P.vol) : 0;
    P.shortReq = P.vol > 0 ? Math.max(0, C.storageReq - P.vol) : 0;
    P.complete = P.storms.every(function (x) { return x.rel !== null; });
    P.ok = P.complete && !P.over.length;
    return P;
  };

  /** Planned basin result for a set of storms: { status: 'ok' | 'short' | null, text }. */
  G.planVerdict = function (P, storms) {
    if (!P) return null;
    var xs = P.storms.filter(function (x) { return !storms || storms.indexOf(x.rp) >= 0; });
    var pick = function (fn) { return xs.filter(fn).map(function (x) { return x.rp; }); };
    var list = function (a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] + ' storms' : a[0] + ' storm'; };
    var over = pick(function (x) { return x.status === 'over'; }), sr = pick(function (x) { return x.status === 'sr'; });
    var miss = pick(function (x) { return x.rel === null; }), est = xs.some(function (x) { return x.est; });
    var V = { over: over, sr: sr, miss: miss, est: est };
    if (over.length) {
      V.status = 'short';
      V.text = 'Detention basin: peak release above the allowable release in the ' + list(over) + (est && P.short > 0 ? '; storage ' + f(P.short) + ' cf less than the estimate' : '');
    } else if (miss.length) {
      V.status = 'plan';
      V.text = 'Detention basin: enter the storage, or the release for the ' + list(miss);
    } else {
      V.status = 'ok';
      V.text = 'Detention basin meets ' + (sr.length ? 'the required rates; strongly recommended rate not met in the ' + list(sr) : 'the allowable release') +
        (est ? ' (release estimated from the storage)' : '');
    }
    return V;
  };

  /**
   * Every outlet's run and checks. siteOut: G.compute(inp) for the whole site (used as is with one outlet).
   * Returns [{ k, name, ac, areas (names), run, empty, missingTc, basis, basisInfo, off, check, city, wq }].
   */
  G.outletRun = function (inp, siteOut) {
    inp = G.normalize(inp);
    var single = inp.outlets.length === 1;
    return G.outletInputs(inp).map(function (x) {
      var ot = x.outlet;
      var R = { k: x.k, name: G.outletLabel(ot, x.k), outlet: ot, ac: x.ac, cutLinks: x.cutLinks,
        areas: x.idx.map(function (i) { return G.areaLabel(inp.areas[i], i); }), empty: !x.idx.length };
      if (R.empty) return R;
      R.missingTc = !(ot.tcPre > 0) || !(ot.tcPost > 0);
      var run = single ? siteOut : (R.missingTc ? null : G.compute(x.inp));
      R.run = run;
      if (!run || !run.entries[0].res || !run.entries[1].res || !run.entries[2].res) return R;
      var pre = run.entries[0], des = run.entries[2];
      R.basis = G.outletBasis(ot, inp.jur);
      var br = basisRates(R.basis, ot, pre, inp.jur);
      R.basisInfo = br.info; R.rates = br.rates;
      R.off = offsiteRun(pre, ot);
      R.check = G.peakCheck(run, br.rates, ot, R.off);
      R.plan = G.planCheck(R);
      if (inp.jur && TR55.Jurisdictions && TR55.Jurisdictions.LIST[inp.jur]) {
        var cb = R.basis === 'city' ? br : basisRates('city', ot, pre, inp.jur);
        R.city = { info: cb.info, rates: cb.rates, check: R.basis === 'city' ? R.check : G.peakCheck(run, cb.rates, ot, R.off) };
      }
      var a = des.acct || {};
      var p1 = des.res.periods['1-yr'];
      R.wq = { wqv: a.wqvRequired || 0, left: des.acct ? des.acct.stillNeeded : 0,
        cpv: p1 ? p1.vol.cubicFeet : null, cpvSite: G.cpvSiteStorage(des).total,
        cpvLeft: p1 ? Math.max(0, p1.vol.cubicFeet - G.cpvSiteStorage(des).total - (a.practicesRetainedCf || 0)) : null };
      return R;
    });
  };

  /** G.compute plus the outlet checks (out.outlets). */
  G.computeAll = function (inp) {
    var out = G.compute(inp);
    out.outlets = G.outletRun(inp, out);
    return out;
  };

  // -------------------------------------------------------------------------
  // Step 1: the outlet boxes
  // -------------------------------------------------------------------------
  var oEl = function (k, key) { return document.querySelector('#gd-outlets [data-o="' + k + '"][data-ok="' + key + '"]'); };

  function basisOptions(sel, jur) {
    var J = jur && TR55.Jurisdictions ? TR55.Jurisdictions.LIST[jur] : null;
    return ['natural', 'existing', 'city', 'user'].filter(function (b) { return b !== 'city' || J; }).map(function (b) {
      var lbl = b === 'city' ? (J.fullName || J.name) + ' rule' : G.BASES[b].label;
      return '<option value="' + b + '"' + (b === sel ? ' selected' : '') + '>' + lbl + '</option>';
    }).join('');
  }

  /** Read the outlet boxes. Outlet 1's times of concentration are the step 1 boxes (gd-tc-pre, gd-tc-post). */
  G.readOutlets = function () {
    var n = document.querySelectorAll('#gd-outlets .gdo').length || 1;
    var out = [];
    var val = function (el) { var v = el ? parseFloat(el.value) : NaN; return v > 0 ? v : 0; };
    for (var k = 0; k < n; k++) {
      var bs = oEl(k, 'basis');
      var o = G.newOutlet({
        name: oEl(k, 'name') ? (oEl(k, 'name').value || '').trim() : '',
        tcPre: k ? val(oEl(k, 'tcPre')) : 0, tcPost: k ? val(oEl(k, 'tcPost')) : 0,
        basis: bs && bs.dataset.user === '1' ? bs.value : '',
        offAc: val(oEl(k, 'offAc')), offHsg: oEl(k, 'offHsg') ? oEl(k, 'offHsg').value : 'B',
        offCover: oEl(k, 'offCover') ? oEl(k, 'offCover').value : '', offTc: val(oEl(k, 'offTc')),
        offMode: oEl(k, 'offMode') ? oEl(k, 'offMode').value : 'pass',
        planVol: val(oEl(k, 'planVol')), planDrawHr: val(oEl(k, 'planDrawHr')), planSpillCfs: val(oEl(k, 'planSpillCfs')),
        planDamFt: val(oEl(k, 'planDamFt')), planPoolCf: val(oEl(k, 'planPoolCf')),
        recvType: oEl(k, 'recvType') ? oEl(k, 'recvType').value : '', recvSqmi: val(oEl(k, 'recvSqmi')),
        impaired: !!(oEl(k, 'impaired') && oEl(k, 'impaired').checked), pollutant: oEl(k, 'pollutant') ? (oEl(k, 'pollutant').value || '').trim() : ''
      });
      G.OUTLET_STORMS.forEach(function (rp) {
        var el = oEl(k, 'rate-' + rp); if (el && el.value !== '') o.rates[rp] = parseFloat(el.value);
        var pe = oEl(k, 'prate-' + rp); if (pe && pe.value !== '' && parseFloat(pe.value) >= 0) o.planRates[rp] = parseFloat(pe.value);
      });
      out.push(o);
    }
    return out;
  };

  /** Build the outlet boxes (on start-up and when an outlet is added or removed). */
  G.renderOutlets = function (outlets, jur) {
    var box = $('gd-outlets');
    if (!box) return;
    // Outlet 1's Tc boxes go back home before the boxes are rebuilt.
    ['pre', 'post'].forEach(function (k) { var h = $('gd-tc-' + k + '-home'); if (h) h.appendChild($('gd-tc-' + k)); });
    var n = outlets.length, multi = n > 1;
    var covers = [];
    for (var g in TR55.COVER_GROUPS) covers = covers.concat(TR55.COVER_GROUPS[g]);
    var numIn = function (k, key, v, label, step) {
      return '<input type="number" min="0" step="' + (step || '0.1') + '" data-o="' + k + '" data-ok="' + key + '" id="gdo-' + key + '-' + k + '" value="' +
        (v > 0 || v === 0 && /rate-/.test(key) ? v : '') + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '>';
    };
    var fg = function (id, label, input, hint) {
      return '<div class="form-group"><label for="' + id + '">' + label + '</label>' + input + (hint ? '<div class="hint">' + hint + '</div>' : '') + '</div>';
    };
    box.innerHTML = outlets.map(function (o, k) {
      var nm = 'Outlet ' + (k + 1);
      var basis = o.basis || '';
      var head = multi ? '<div class="gdo-head"><input type="text" data-o="' + k + '" data-ok="name" value="' + esc(o.name) + '" placeholder="' + nm +
        '" aria-label="' + nm + ' name (optional)">' + (k ? '<button type="button" class="btn btn-sm btn-outline gdo-rm" data-o="' + k + '">Remove</button>' : '') +
        '<span class="hint gdo-areas" data-o="' + k + '"></span></div>' : '';
      var tc = multi ? '<div class="gd-grid gdo-tc">' +
        (k ? fg('gdo-tcPre-' + k, 'Time of concentration today (min)', numIn(k, 'tcPre', o.tcPre)) +
             fg('gdo-tcPost-' + k, 'Time of concentration after development (min)', numIn(k, 'tcPost', o.tcPost))
           : '<div class="form-group"><label for="gd-tc-pre">Time of concentration today (min)</label><span class="gdo-slot" data-slot="pre"></span></div>' +
             '<div class="form-group"><label for="gd-tc-post">Time of concentration after development (min)</label><span class="gdo-slot" data-slot="post"></span></div>') +
        '</div>' : '';
      var rates = '<div class="gdo-rates" data-o="' + k + '" hidden><div class="hint">Allowable on-site release (cfs). Leave a storm blank to skip it.</div><div class="gdo-rate-grid">' +
        G.OUTLET_STORMS.map(function (rp) {
          return '<label>' + rp + ' ' + numIn(k, 'rate-' + rp, o.rates[rp] !== undefined ? o.rates[rp] : '', nm + ': allowable release, ' + rp + ' (cfs)', '0.01') + '</label>';
        }).join('') + '</div></div>';
      var off = '<details class="gd-details gdo-off"' + (o.offAc > 0 ? ' open' : '') + '><summary>Off-site flow onto the site (optional)</summary>' +
        '<p class="hint">Land upstream that drains across the site to this outlet. Modeled as it is today.</p><div class="gd-grid">' +
        fg('gdo-offAc-' + k, 'Off-site area (ac)', numIn(k, 'offAc', o.offAc)) +
        fg('gdo-offHsg-' + k, 'Soil group', '<select id="gdo-offHsg-' + k + '" data-o="' + k + '" data-ok="offHsg">' + TR55.HSG_LIST.map(function (h) {
          return '<option value="' + h + '"' + (h === o.offHsg ? ' selected' : '') + '>' + TR55.HSG_LABEL[h] + '</option>'; }).join('') + '</select>') +
        fg('gdo-offCover-' + k, 'Land cover', '<select id="gdo-offCover-' + k + '" data-o="' + k + '" data-ok="offCover">' + covers.map(function (c) {
          return '<option value="' + esc(c) + '"' + (c === o.offCover ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select>') +
        fg('gdo-offTc-' + k, 'Time of concentration (min)', numIn(k, 'offTc', o.offTc), 'To this outlet.') +
        fg('gdo-offMode-' + k, 'Handling', '<select id="gdo-offMode-' + k + '" data-o="' + k + '" data-ok="offMode">' +
          '<option value="pass"' + (o.offMode !== 'detain' ? ' selected' : '') + '>Passed through</option>' +
          '<option value="detain"' + (o.offMode === 'detain' ? ' selected' : '') + '>Detained with the site&rsquo;s runoff</option></select>',
          'Passed through: its peak is added to the allowable release. Detaining it is strongly recommended, not required.') +
        '</div><div class="hint gdo-off-out" data-o="' + k + '"></div></details>';
      var hasPlan = o.planVol > 0 || o.planDrawHr > 0 || o.planSpillCfs > 0 || o.planDamFt > 0 || o.planPoolCf > 0 || Object.keys(o.planRates || {}).length > 0;
      var basin = '<details class="gd-details gdo-basin"' + (hasPlan ? ' open' : '') + '><summary>Planned or existing detention basin (optional)</summary>' +
        '<p class="hint">For a basin downstream that was built with capacity for this site, or a basin design to test. For an existing basin, enter the ' +
        'storage set aside for this site. Checked against the allowable release in the summary (step 6). With storage only, the release is a screening estimate.</p>' +
        '<div class="gd-grid">' + fg('gdo-planVol-' + k, 'Flood storage below the emergency spillway (cf)', numIn(k, 'planVol', o.planVol, '', '100'),
          'Above any permanent pool and extended detention volume.') +
          fg('gdo-planDrawHr-' + k, 'Drawdown time (hr)', numIn(k, 'planDrawHr', o.planDrawHr, '', '1')) +
          fg('gdo-planSpillCfs-' + k, 'Emergency spillway capacity (cfs)', numIn(k, 'planSpillCfs', o.planSpillCfs, '', '0.1')) +
          fg('gdo-planDamFt-' + k, 'Embankment height (ft)', numIn(k, 'planDamFt', o.planDamFt, '', '0.1')) +
          fg('gdo-planPoolCf-' + k, 'Permanent pool (cf)', numIn(k, 'planPoolCf', o.planPoolCf, '', '100')) + '</div>' +
        '<div class="hint">Peak release at the outlet from the routed design (cfs), if known:</div><div class="gdo-rate-grid">' +
        G.OUTLET_STORMS.map(function (rp) {
          return '<label>' + rp + ' ' + numIn(k, 'prate-' + rp, o.planRates[rp] !== undefined ? o.planRates[rp] : '', nm + ': basin peak release, ' + rp + ' (cfs)', '0.01') + '</label>';
        }).join('') + '</div></details>';
      return '<div class="gdo' + (multi ? ' multi' : '') + '" data-o="' + k + '">' + head + tc +
        '<div class="gd-grid"><div class="form-group"><label for="gdo-basis-' + k + '">Allowable release based on</label>' +
        '<select id="gdo-basis-' + k + '" data-o="' + k + '" data-ok="basis"' + (basis ? ' data-user="1"' : '') + '>' +
          basisOptions(basis || G.outletBasis(o, jur), jur) + '</select>' +
        '<div class="hint gdo-basis-hint" data-o="' + k + '"></div></div></div>' + rates + off + basin + G.receivingHtml(o, k) + '</div>';
    }).join('');
    if (multi) {
      ['pre', 'post'].forEach(function (k) { var s = box.querySelector('.gdo-slot[data-slot="' + k + '"]'); if (s) s.appendChild($('gd-tc-' + k)); });
    }
    var row = document.querySelector('#tab-guided .gd-tc-row');
    if (row) row.classList.toggle('multi', multi);
    if ($('gd-tc-multi-note')) $('gd-tc-multi-note').hidden = !multi;
    if ($('gd-outlet-lede')) $('gd-outlet-lede').textContent = multi
      ? 'The site drains to ' + n + ' outlets. Choose the outlet for each site area in the "Drains to" column above.'
      : 'The whole site drains to one outlet. Add an outlet if parts of the site drain to different points.';
    if ($('gd-add-outlet')) $('gd-add-outlet').disabled = n >= G.MAX_OUTLETS;
    $('gd-areas').classList.toggle('one-outlet', !multi);
    G._outletSig = null;
    G.syncOutletChoices(outlets);
  };

  /** Keep the "Outlet" drop-downs (site areas, practices) in step with the outlets; keeps each choice. */
  G.syncOutletChoices = function (outlets) {
    var names = outlets.map(function (o, k) { return G.outletLabel(o, k); });
    var multi = names.length > 1;
    var opts = function (cur) {
      return names.map(function (nm, k) { return '<option value="' + k + '"' + (k === cur ? ' selected' : '') + '>' + esc(nm) + '</option>'; }).join('');
    };
    document.querySelectorAll('#gd-areas-body select[data-k="outlet"], #practices-gd .pr-outlet').forEach(function (sel) {
      var cur = sel.options.length ? parseInt(sel.value, 10) : parseInt(sel.dataset.v || '0', 10);
      if (!(cur >= 0) || cur >= names.length) cur = 0;
      var sig = names.join('|') + '#' + cur;
      if (sel.dataset.sig !== sig) { sel.innerHTML = opts(cur); sel.dataset.sig = sig; }
    });
    document.querySelectorAll('#practices-gd .pr-outlet-wrap').forEach(function (w) { w.hidden = !multi; });
  };

  /** Outlet box hints, rate boxes and the off-site peak (each update). */
  G.renderOutletState = function (inp) {
    var J = inp.jur && TR55.Jurisdictions ? TR55.Jurisdictions.LIST[inp.jur] : null;
    var multi = inp.outlets.length > 1;
    inp.outlets.forEach(function (o, k) {
      var sel = oEl(k, 'basis');
      if (!sel) return;
      // Without a choice by the user, the basis follows the city or county chosen in step 1.
      var hasCity = Array.prototype.some.call(sel.options, function (x) { return x.value === 'city'; });
      if (!!J !== hasCity || (J && sel.dataset.jur !== inp.jur)) {
        sel.innerHTML = basisOptions(G.outletBasis(o, inp.jur), inp.jur);
        sel.dataset.jur = inp.jur || '';
      }
      var b = G.outletBasis(o, inp.jur);
      if (sel.value !== b) sel.value = b;
      var hint = b === 'natural'
        ? 'Manual default: meadow in good condition on the soils that drain here, same storm, CN no more than ' + f(G.naturalCnMax()) + '. ' +
          link('../../hydrology/unified-sizing-criteria/#allowable-release-rates', 'Allowable release rates')
        : b === 'existing' ? 'The land cover today (step 1), same storm. Many cities use this basis; check the local rule.'
        : b === 'city' ? J.basisText + ' ' + link(J.codeUrl, 'Ordinance (PDF)')
        : 'Use the rates the city or county gives for this outlet.';
      if (!J && b !== 'user') hint += ' Local rules may set another basis; check with the city or county.';
      var hEl = document.querySelector('#gd-outlets .gdo-basis-hint[data-o="' + k + '"]');
      if (hEl && hEl.innerHTML !== hint) hEl.innerHTML = hint;
      var rcv = document.querySelector('#gd-outlets .gdo-recv-out[data-o="' + k + '"]');
      if (rcv) {
        var acK = inp.areas.reduce(function (t, a) { return t + ((a.outlet || 0) === k || !multi ? (a.area || 0) : 0); }, 0);
        var rh = G.receivingNotes(o, acK).map(function (t) { return '<p>' + t + '</p>'; }).join('');
        if (rcv.innerHTML !== rh) rcv.innerHTML = rh;
      }
      var rEl = document.querySelector('#gd-outlets .gdo-rates[data-o="' + k + '"]');
      if (rEl) rEl.hidden = b !== 'user';
      var aEl = document.querySelector('#gd-outlets .gdo-areas[data-o="' + k + '"]');
      if (aEl && multi) {
        var nm = inp.areas.map(function (a, i) { return (a.outlet || 0) === k ? G.areaLabel(a, i) : null; }).filter(Boolean);
        var t = nm.length ? 'Drains: ' + nm.join(', ') : 'No site area drains here yet (choose the outlet in the site areas table).';
        if (aEl.textContent !== t) aEl.textContent = t;
      }
    });
  };

  // -------------------------------------------------------------------------
  // Where the outlet drains (receiving water)
  // -------------------------------------------------------------------------
  G.RECEIVING = [['storm', 'Storm sewer'], ['ditch', 'Ditch or drainage district tile'], ['stream', 'Stream'], ['lake', 'Lake or pond'],
    ['wetland', 'Wetland'], ['karst', 'Sinkhole or karst area']];
  G.receivingHtml = function (o, k) {
    var any = o.recvType || o.recvSqmi > 0 || o.impaired;
    return '<details class="gd-details gdo-recv"' + (any ? ' open' : '') + '><summary>Where this outlet drains (optional)</summary><div class="gd-grid">' +
      '<div class="form-group"><label for="gdo-recvType-' + k + '">Receiving water</label><select id="gdo-recvType-' + k + '" data-o="' + k + '" data-ok="recvType">' +
        '<option value="">—</option>' + G.RECEIVING.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === o.recvType ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="form-group"><label for="gdo-recvSqmi-' + k + '">Drainage area at the receiving point (sq mi)</label>' +
        '<input type="number" min="0" step="0.01" id="gdo-recvSqmi-' + k + '" data-o="' + k + '" data-ok="recvSqmi" value="' + (o.recvSqmi > 0 ? o.recvSqmi : '') + '">' +
        '<div class="hint">From <a href="https://streamstats.usgs.gov/ss/" target="_blank" rel="noopener">USGS StreamStats</a>.</div></div>' +
      '<div class="form-group"><label class="check-label" for="gdo-impaired-' + k + '"><input type="checkbox" id="gdo-impaired-' + k + '" data-o="' + k + '" data-ok="impaired"' +
        (o.impaired ? ' checked' : '') + '> Drains to an impaired water</label>' +
        '<input type="text" id="gdo-pollutant-' + k + '" data-o="' + k + '" data-ok="pollutant" value="' + esc(o.pollutant || '') + '" placeholder="Pollutant of concern" aria-label="Pollutant of concern"></div>' +
      '</div><div class="hint gdo-recv-out" data-o="' + k + '"></div></details>';
  };
  /** Guidance for the receiving water: [text, ...] (HTML). ac = the outlet's site area. */
  G.receivingNotes = function (o, ac) {
    var n = [];
    var L = function (href, t) { return link(href, t); };
    var guide = {
      storm: 'Storm sewer: confirm the pipe has room for this outlet’s release and where the sewer discharges.',
      ditch: 'Drainage district ditch or tile: check with the drainage district before connecting; the ditch or tile capacity can limit the release.',
      stream: 'Stream: check the reach downstream to the 10% point. Work in the stream or its floodplain may need permits.',
      lake: 'Lake or pond: sediment and phosphorus matter most; check whether the water is listed as impaired.',
      wetland: 'Wetland: keep its water supply and keep sediment out; work in the wetland may need federal and state permits.',
      karst: 'Sinkhole or karst area: do not send concentrated runoff into sinkholes or infiltrate it next to them; line practices where needed. ' +
        L('../../planning/principles/groundwater/', 'Groundwater')
    };
    if (guide[o.recvType]) n.push(guide[o.recvType]);
    if (o.recvSqmi > 0 && ac > 0) {
      var pct = TR55.Manual.values.downstream_ten_pct ? parseFloat(TR55.Manual.values.downstream_ten_pct.value) : 10;
      if (!isFinite(pct)) pct = 10;
      var share = ac / (o.recvSqmi * 640) * 100;
      n.push('This outlet’s ' + f(ac, 2) + ' ac is ' + f(share, share < 1 ? 2 : 1) + '% of the ' + f(o.recvSqmi, 2) + ' sq mi draining to the receiving point. ' +
        (share > pct ? 'The ' + f(pct) + '% point is farther downstream; a downstream assessment, where the local authority asks for one, runs at least to the first tributary junction beyond it.'
          : 'The ' + f(pct) + '% point is at or above the receiving point; a downstream assessment, where asked for, ends at the first tributary junction at or beyond it.') + ' ' +
        L('../../hydrology/downstream-assessment/', 'Downstream assessment'));
      if (share < 5) n.push('In a large watershed, holding water back near the bottom can delay the site’s peak until the main stream peaks and raise the downstream flow; check timing in the downstream assessment.');
    }
    if (o.impaired) n.push('Impaired water' + (o.pollutant ? ' (' + esc(o.pollutant) + ')' : '') + ': choose practices that remove that pollutant and show the removal; a TMDL may set limits. ' +
      L('../../stormwater-in-iowa/regulations/', 'Regulations'));
    return n;
  };

  G.initOutlets = function () {
    G.renderOutlets([G.newOutlet()], '');
    $('gd-add-outlet').addEventListener('click', function () {
      var os = G.readOutlets();
      if (os.length >= G.MAX_OUTLETS) return;
      os.push(G.newOutlet());
      G.renderOutlets(os, $('gd-jur') ? $('gd-jur').value : '');
      G.update();
      var el = oEl(os.length - 1, 'name');
      if (el) el.focus();
    });
    var box = $('gd-outlets');
    box.addEventListener('change', function (ev) {
      if (ev.target.dataset && ev.target.dataset.ok === 'basis') ev.target.dataset.user = '1';
    });
    box.addEventListener('input', function (ev) {
      if (ev.target.dataset && ev.target.dataset.ok === 'name') G.syncOutletChoices(G.readOutlets());
    });
    box.addEventListener('click', function (ev) {
      var rm = ev.target.closest('.gdo-rm');
      if (!rm) return;
      G.removeOutlet(parseInt(rm.dataset.o, 10));
    });
  };

  /** Remove outlet k: its site areas and practices go to outlet 1. */
  G.removeOutlet = function (k) {
    var os = G.readOutlets();
    if (!(k > 0) || k >= os.length) return;
    var fix = function (sel) {
      var v = parseInt(sel.value, 10) || 0;
      sel.dataset.v = String(v === k ? 0 : v > k ? v - 1 : v);
      sel.innerHTML = '';
      delete sel.dataset.sig;
    };
    document.querySelectorAll('#gd-areas-body select[data-k="outlet"], #practices-gd .pr-outlet').forEach(fix);
    os.splice(k, 1);
    G.renderOutlets(os, $('gd-jur') ? $('gd-jur').value : '');
    G.update();
  };

  // -------------------------------------------------------------------------
  // Summary: outlet tables and what is still needed
  // -------------------------------------------------------------------------
  var SR = '<span class="gdo-sr" title="Strongly recommended, not required">SR</span>';

  /** One outlet's storm table and notes (screen and report). opts.report: plain report markup. */
  G.outletBlockHtml = function (R, inp, opts) {
    opts = opts || {};
    var cls = opts.report ? 'rp-t' : 'results-table gd-sum-table';
    var multi = inp.outlets.length > 1;
    var title = (multi ? esc(R.name) : 'Site outlet') + (R.ac ? ' (' + f(R.ac, 2) + ' ac' + (multi && R.areas.length ? ': ' + esc(R.areas.join(', ')) : '') + ')' : '');
    if (R.empty) return '<h4>' + title + '</h4><p class="hint">No site area drains to this outlet.</p>';
    if (!R.check) return '<h4>' + title + '</h4><p class="practice-warn">' + (R.missingTc ? 'Enter the times of concentration for this outlet in step 1.' : 'Not enough inputs to run the storms.') + '</p>';
    var C = R.check, ot = R.outlet, hasOff = !!R.off, P = R.plan;
    var bText = R.basis === 'city' ? TR55.Jurisdictions.LIST[inp.jur].name + ' rule' : G.BASES[R.basis].short;
    var cnText = R.basisInfo.cn !== null && R.basis !== 'user' ? ', CN ' + f(R.basisInfo.cn, 1) + (R.basisInfo.capped ? ' (capped)' : '') : '';
    var head = '<p' + (opts.report ? ' class="rp-p"' : '') + '>Allowable release: ' + bText + cnText + '. Time of concentration ' + f(ot.tcPre, 1) + ' min today, ' +
      f(ot.tcPost, 1) + ' min after development.' + (hasOff ? ' Off-site: ' + f(ot.offAc, 2) + ' ac, ' + esc(ot.offCover.toLowerCase()) + ', soil group ' + ot.offHsg +
      ', Tc ' + f(ot.offTc, 1) + ' min, ' + (C.detain ? 'detained with the site&rsquo;s runoff' : 'passed through') + '.' : '') + '</p>';
    var th = function (t) { return '<th scope="col">' + t + '</th>'; };
    var h = head + '<div style="overflow-x:auto"><table class="' + cls + ' gdo-table"><thead><tr><th scope="col" class="td-left l">Storm</th>' +
      th('Allowable on-site (cfs)') + (hasOff ? th('Off-site peak (cfs)') + th('Allowable release (cfs)') : '') +
      th('Peak, this design, before detention (cfs)') + (hasOff ? th('Peak at the outlet (cfs)') : '') + th('Detention estimate (cf)') +
      (P ? th('Basin release (cfs)') + th('Detention basin') : '') + '</tr></thead><tbody>';
    var pCell = function (rp) {
      var x = P ? P.storms.filter(function (y) { return y.rp === rp; })[0] : null;
      if (!P) return '';
      if (!x || x.rel === null) return '<td>—</td><td>—</td>';
      var allow = C.storms.filter(function (y) { return y.rp === rp; })[0].allow;
      var st = x.status === 'ok' ? '<span class="row-diff">Meets</span>'
        : x.status === 'sr' ? '<span class="gdo-plan">Meets required rate</span> ' + SR
        : '<span class="row-diff-neg">Over by ' + f(x.rel - allow, 2) + ' cfs</span>';
      return '<td>' + (x.small ? 'n/a' : (x.atMost ? '≤ ' : '') + f(x.rel, 2) + (x.est ? ' est.' : '')) + '</td><td>' + st + '</td>';
    };
    C.storms.forEach(function (s) {
      var dash = '—';
      h += '<tr><th scope="row" class="td-left l">' + s.rp + '</th><td>' + (s.basisQ === null ? dash : f(s.basisQ, 2) + (s.srRate ? ' ' + SR : '')) + '</td>' +
        (hasOff ? '<td>' + f(s.off, 2) + '</td><td>' + (s.allow === null ? dash : f(s.allow, 2) + (s.srOff ? ' ' + SR : '')) + '</td>' : '') +
        '<td>' + f(s.qDes, 2) + (s.over ? ' <span class="row-diff-neg">over</span>' : '') + '</td>' + (hasOff ? '<td>' + f(s.atOutlet, 2) + '</td>' : '') +
        '<td>' + (s.store === null ? dash : f(s.store)) + '</td>' + pCell(s.rp) + '</tr>';
    });
    h += '</tbody></table></div>';
    var notes = [];
    notes.push('Detention estimate for this outlet: <strong>' + f(C.storage) + ' cf</strong>' + (C.worst ? ' (' + C.worst + ' storm governs)' : '') +
      '; required before site design: ' + f(C.storageConv) + ' cf.');
    if (C.sr) notes.push(SR + ' = strongly recommended, not required: ' +
      (C.storms.some(function (s) { return s.srRate; }) ? 'a rate for the 5- to 100-year storms below the existing 5-year peak (' + f(C.exist5, 2) + ' cfs)' : '') +
      (C.storms.some(function (s) { return s.srRate; }) && C.detain ? '; ' : '') + (C.detain ? 'detaining off-site flow beyond passing it through' : '') +
      (C.storage > C.storageReq ? '. Detention to the required rates only: ' + f(C.storageReq) + ' cf' : '') + '.');
    if (P) {
      var pv = G.planVerdict(P);
      notes.push('<strong>' + pv.text + '.</strong>' + (P.vol > 0 ? ' Storage entered: ' + f(P.vol) + ' cf' +
        (P.short > 0 ? ', ' + f(P.short) + ' cf less than the screening estimate' + (P.shortReq < P.short ? ' (' + (P.shortReq > 0 ? f(P.shortReq) + ' cf less than' : 'meets') + ' the estimate to the required rates)' : '')
          : ', at least the screening estimate') + '.' : '') +
        (P.est ? ' Releases marked est. are solved from the storage with the same TR-55 curve; enter the routed release to replace them.' : '') +
        (P.small.length ? ' n/a: too little storage for the curve to estimate a release.' : ''));
    }
    var recv = G.RECEIVING.filter(function (x) { return x[0] === ot.recvType; })[0];
    if (recv || ot.recvSqmi > 0 || ot.impaired) notes.push('<strong>Drains to: ' + (recv ? recv[1].toLowerCase() : 'not given') + '.</strong> ' + G.receivingNotes(ot, R.ac).join(' '));
    var s100 = C.storms.filter(function (s) { return s.rp === '100-yr'; })[0];
    if (s100) notes.push('100-year peak at the outlet with no detention: ' + f(s100.atOutlet, 1) + ' cfs' + (hasOff ? ' (on-site plus off-site peaks)' : '') +
      '. The overflow route must pass it safely.');
    if (R.cutLinks) notes.push('Practices linked to a practice at another outlet are run as leaving the site.');
    return '<h4>' + title + '</h4>' + h + (opts.report ? '<p class="rp-p">' + notes.join(' ') + '</p>' : '<ul class="gdo-notes">' + notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>');
  };

  /** Totals over the outlets. */
  G.outletTotals = function (outs) {
    var t = { storage: 0, storageReq: 0, storageConv: 0, ok: true, sr: false };
    outs.forEach(function (R) {
      if (R.empty) return;
      if (!R.check) { t.ok = false; return; }
      t.storage += R.check.storage; t.storageReq += R.check.storageReq; t.storageConv += R.check.storageConv;
      if (R.check.sr) t.sr = true;
    });
    return t;
  };

  /** "What this design still needs": water quality, recharge, channel protection, detention per outlet, overflow. */
  G.needsList = function (inp, out) {
    var des = out.entries[2], sv = des.savings, items = [];
    var left = des.acct.stillNeeded;
    var revLeft = Math.max(0, sv.withSD.revRequired - sv.withSD.retainedCf - (des.acct.practicesRetainedCf || 0));
    if (left > 0.5) items.push('Water quality: ' + f(left) + ' cf still to treat; rough sizes: bioretention about ' + f(left / 1.5) +
      ' sf (1.5 ft of storage) or infiltration trench about ' + f(left / (3 * 0.4)) + ' sf (3 ft of stone at 40% voids).');
    else items.push('Water quality: met.');
    if (revLeft > 0.5) items.push('Recharge: ' + f(revLeft) + ' cf still to keep on site (soak in or reuse).');
    (out.outlets || []).forEach(function (R) {
      if (R.empty || !R.check) return;
      var multi = inp.outlets.length > 1;
      var nm = multi ? R.name + ': ' : '';
      var lab = function (t) { return multi ? nm + t : t.charAt(0).toUpperCase() + t.slice(1); };
      var devAc = R.run.built.land.D || 0;
      if (devAc > 0 && R.wq.cpvLeft > 0.5) items.push(lab('channel protection: ' + f(R.wq.cpvLeft) + ' cf of 1-year runoff to infiltrate or hold for 24 hours (extended detention).'));
      var pv = R.plan ? G.planVerdict(R.plan) : null;
      if (R.check.storage > 0 && pv && pv.status === 'ok') items.push(lab('detention: basin' + (R.plan.vol > 0 ? ' of ' + f(R.plan.vol) + ' cf' : '') + ' meets ' +
        (pv.sr.length ? 'the required rates' : 'the allowable release') + ' (screening estimate ' + f(R.check.storage) + ' cf' + (pv.est ? '; release estimated from the storage' : '') + ').'));
      else if (R.check.storage > 0 && pv) items.push(lab('detention about ' + f(R.check.storage) + ' cf (screening estimate). ' + pv.text + '.'));
      else if (R.check.storage > 0) items.push(lab('detention about ' + f(R.check.storage) + ' cf (' + f(R.check.storage / 43560, 2) + ' ac-ft)' +
        (R.check.worst ? ', ' + R.check.worst + ' storm governs' : '') + (R.check.storage > R.check.storageReq ? '; ' + f(R.check.storageReq) + ' cf of it is required, the rest strongly recommended' : '') + '.'));
      else items.push(lab('no detention needed to meet the allowable release.'));
      var s100 = R.check.storms.filter(function (s) { return s.rp === '100-yr'; })[0];
      if (s100) items.push(lab('overflow route for ' + f(s100.atOutlet, 1) + ' cfs (100-year).'));
    });
    items.push('Before final design and approval: check the impervious area, roof area, drainage areas, soils and practice sizes against the final plans, and rerun the design with the measured values.');
    return items;
  };

  G.outletsSummaryHtml = function (inp, out, opts) {
    opts = opts || {};
    var outs = out.outlets || [];
    var h = '<section class="gd-outlets-sum"' + (opts.noTitle ? '' : ' aria-labelledby="gd-out-h"><h4 id="gd-out-h">' + (outs.length > 1 ? 'Outlets: allowable release and detention' : 'Allowable release and detention') + '</h4>') + (opts.noTitle ? '>' : '');
    outs.forEach(function (R) { h += G.outletBlockHtml(R, inp); });
    var T = G.outletTotals(outs);
    if (outs.length > 1 && T.ok) h += '<p><strong>All outlets:</strong> detention about ' + f(T.storage) + ' cf (required before site design ' + f(T.storageConv) + ' cf)' +
      (T.storage > T.storageReq ? '; to the required rates only, ' + f(T.storageReq) + ' cf' : '') + '.</p>';
    h += '<p class="hint">Screening estimates (TR-55 Ch. 6 storage, safety factor ' + f(TR55.CONFIG.detentionSafetyFactor || 1, 2) +
      ', less the tree credit up to the ' + (TR55.CONFIG.treeCreditDetentionMaxYr || 50) + '-year storm). Confirm with a routed design. ' + G.how('outlets', 'estimate') + '</p>';
    if (!opts.noNeeds) h += '<h4>What this design still needs</h4><ul class="gd-inputs">' + G.needsList(inp, out).map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
    if (inp.wqModel) h += '<p>Water quality also shown by ' + esc(inp.wqModel) + (inp.wqResult ? ': ' + esc(inp.wqResult) : '') + ' (attached; for the city or county to confirm).</p>';
    return h + '</section>';
  };
  // -------------------------------------------------------------------------
  // Where this design stands: the manual's Unified Sizing Criteria (screen and report)
  // -------------------------------------------------------------------------
  G.STAGES = { concept: 'Concept plan', prelim: 'Preliminary plan', final: 'Final plan' };

  /**
   * Rows: { key, label, target, design, status: 'ok' | 'short' | 'plan', text }.
   * Rev and WQv: site totals. CPv: 1-yr runoff left at outlets with developed land. Qp (2- to 10-yr) and Qf
   * (25- to 100-yr): the largest detention estimate over those storms at each outlet, summed. Overflow: the
   * 100-yr peak at each outlet.
   */
  G.requirementRows = function (inp, out) {
    var des = out.entries[2], a = des.acct, sv = des.savings, rows = [];
    var outs = (out.outlets || []).filter(function (R) { return !R.empty && R.check; });
    var multi = inp.outlets.length > 1;
    var revNeed = Math.max(0, sv.withSD.revRequired - sv.withSD.retainedCf);
    var revLeft = Math.max(0, revNeed - (a.practicesRetainedCf || 0));
    rows.push({ key: 'rev', label: 'Recharge volume (Rev)', target: f(a.revRequired) + ' cf kept on site',
      design: f(a.revRequired - revLeft) + ' cf kept (site design and practices)',
      status: revLeft <= 0.5 ? 'ok' : 'short', text: revLeft <= 0.5 ? 'Meets' : 'Short by ' + f(revLeft) + ' cf' });
    var left = a.stillNeeded;
    rows.push({ key: 'wqv', label: 'Water quality volume (WQv)', target: f(a.wqvRequired) + ' cf treated',
      design: f(a.wqvRequired - left) + ' cf treated or held',
      status: left <= 0.5 ? 'ok' : 'short', text: left <= 0.5 ? 'Meets' : 'Short by ' + f(left) + ' cf' });
    var cpv = 0, any = false;
    outs.forEach(function (R) { if ((R.run.built.land.D || 0) > 0 && R.wq.cpvLeft !== null) { cpv += R.wq.cpvLeft; any = true; } });
    rows.push({ key: 'cpv', label: 'Channel protection (CPv)', target: '1-year, 24-hour runoff held for at least 24 hours or infiltrated',
      design: any ? f(cpv) + ' cf of 1-year runoff after infiltration' : '—',
      status: !any || cpv <= 0.5 ? 'ok' : 'plan', text: !any || cpv <= 0.5 ? 'Meets' : 'Extended detention for ' + f(cpv) + ' cf; show the outlet on the plans' });
    var det = function (storms) {
      var t = { cf: 0, req: 0, over: [] };
      outs.forEach(function (R) {
        var mx = 0, mr = 0;
        R.check.storms.forEach(function (x) {
          if (storms.indexOf(x.rp) < 0 || x.store === null) return;
          if (x.store > mx) mx = x.store;
          if (x.storeReq > mr) mr = x.storeReq;
          if (x.over && t.over.indexOf(x.rp) < 0) t.over.push(x.rp);
        });
        t.cf += mx; t.req += mr;
      });
      return t;
    };
    var basisWord = outs.length && outs.every(function (R) { return R.basis === outs[0].basis; })
      ? (outs[0].basis === 'city' ? TR55.Jurisdictions.LIST[inp.jur].name + ' rule' : G.BASES[outs[0].basis].short) : 'basis chosen for each outlet';
    [['qp', 'Overbank flood (Qp), 2- to 10-year', ['2-yr', '5-yr', '10-yr']], ['qf', 'Extreme flood (Qf), 25- to 100-year', ['25-yr', '50-yr', '100-yr']]].forEach(function (q) {
      var d = det(q[2]);
      var row = { key: q[0], label: q[1], target: 'Peak release no more than the allowable release (' + basisWord + ')' + (multi ? ' at each outlet' : ''),
        design: d.over.length ? 'Peaks above the allowable release before detention' : 'Peaks at or below the allowable release',
        status: d.cf <= 0 ? 'ok' : 'plan',
        text: d.cf <= 0 ? 'Meets' : 'Detention about ' + f(d.cf) + ' cf (estimate)' + (d.req < d.cf ? '; ' + f(d.req) + ' cf required, the rest strongly recommended' : '') };
      // A planned basin at every outlet that needs detention: its check replaces "show it on the plans".
      var needs = outs.filter(function (R) { return R.check.storms.some(function (x) { return q[2].indexOf(x.rp) >= 0 && x.store > 0; }); });
      if (d.cf > 0 && needs.length && needs.every(function (R) { return R.plan; })) {
        var vs = needs.map(function (R) { var v = G.planVerdict(R.plan, q[2]); v.name = R.name; return v; });
        var worst = vs.filter(function (v) { return v.status === 'short'; })[0] || vs.filter(function (v) { return v.status === 'plan'; })[0] || vs[0];
        row.design = 'Detention basin' + (needs.length > 1 ? 's' : '') + ': ' + needs.map(function (R) { return (multi ? R.name + ' ' : '') + (R.plan.vol > 0 ? f(R.plan.vol) + ' cf' : 'release entered'); }).join(', ') +
          '; screening estimate ' + f(d.cf) + ' cf';
        row.status = worst.status;
        row.text = (multi && worst.status !== 'ok' ? worst.name + ': ' : '') + (worst.status === 'ok' && multi ? 'Detention basins meet' : worst.text);
      }
      rows.push(row);
    });
    var q100 = outs.map(function (R) {
      var x = R.check.storms.filter(function (s) { return s.rp === '100-yr'; })[0];
      return x ? (multi ? R.name + ' ' : '') + f(x.atOutlet, 1) + ' cfs' : null;
    }).filter(Boolean);
    var q500 = outs.map(function (R) {
      var p = R.run.entries[2].res.periods['500-yr'];
      if (!p) return null;
      var o = R.off && R.off.res.periods['500-yr'] ? R.off.res.periods['500-yr'].qp : 0;
      return (multi ? R.name + ' ' : '') + f(p.qp + o, 1) + ' cfs';
    }).filter(Boolean);
    var spillShort = outs.some(function (R) {
      var S = G.safetyCheck ? G.safetyCheck(R, inp) : null;
      return S && R.outlet.planSpillCfs > 0 && S.p500 !== null && R.outlet.planSpillCfs + 0.005 < S.p500;
    });
    rows.push({ key: 'overflow', label: 'Overflow and the 500-year check', target: 'Safe overflow route and emergency spillway that keep water away from buildings',
      design: (q100.length ? '100-year peak: ' + q100.join(', ') : '—') + (q500.length ? '; 500-year peak: ' + q500.join(', ') : ''),
      status: spillShort ? 'short' : 'plan', text: spillShort ? 'Emergency spillway smaller than the 500-year peak' : 'Show the overflow route and spillway on the plans' });
    return rows;
  };

  G.requirementsHtml = function (inp, out, opts) {
    opts = opts || {};
    var cls = { ok: 'row-diff', short: 'row-diff-neg', plan: 'gdo-plan' };
    var rows = G.requirementRows(inp, out);
    if (opts.report) {
      return '<table class="rp-t"><thead><tr><th class="l">Criterion</th><th class="l">Target</th><th class="l">This design</th><th class="l">Status</th></tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><th class="l">' + r.label + '</th><td class="l">' + r.target + '</td><td class="l">' + r.design + '</td><td class="l"><strong>' + r.text + '</strong></td></tr>'; }).join('') +
        '</tbody></table>';
    }
    return '<div style="overflow-x:auto"><table class="results-table gd-sum-table gd-req"><thead><tr><th scope="col" class="td-left">Unified Sizing Criteria</th>' +
      '<th scope="col" class="td-left">This design</th><th scope="col" class="td-left">Status</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><th scope="row" class="td-left">' + r.label + '<div class="hint">' + r.target + '</div></th><td class="td-left">' + r.design +
          '</td><td class="td-left"><span class="' + cls[r.status] + '">' + r.text + '</span></td></tr>';
      }).join('') + '</tbody></table></div>';
  };

  /** Project information (step 1, optional). */
  G.readProject = function () {
    var v = function (id) { var el = $(id); return el ? (el.value || '').trim() : ''; };
    return { location: v('gd-proj-loc'), applicant: v('gd-proj-app'), engineer: v('gd-proj-eng'), stage: v('gd-proj-stage') };
  };
  G.fillProject = function (p) {
    p = p || {};
    [['gd-proj-loc', 'location'], ['gd-proj-app', 'applicant'], ['gd-proj-eng', 'engineer'], ['gd-proj-stage', 'stage']].forEach(function (x) {
      var el = $(x[0]); if (el) el.value = p[x[1]] || '';
    });
  };
  // -------------------------------------------------------------------------
  // Construction and long-term checklist, from the credits this design claims
  // -------------------------------------------------------------------------
  /**
   * One entry per credit claimed: { credit, amount, before, done, ongoing, link }. A credit not claimed adds nothing.
   * before = before and during construction; done = at completion; ongoing = after completion.
   */
  // -------------------------------------------------------------------------
  // Practice design details (step 5, optional)
  // -------------------------------------------------------------------------
  var mv = function (id, fb) { var it = TR55.Manual.values[id]; var v = it ? parseFloat(it.value) : NaN; return isFinite(v) ? v : fb; };

  /** Drawdown time: entered, else storage depth ÷ rate when there is no underdrain. { hr, est } or null. */
  G.practiceDrawdown = function (d) {
    if (!d) return null;
    if (d.drawHr > 0) return { hr: d.drawHr, est: false };
    if (d.depthFt > 0 && d.rate > 0 && d.underdrain === 'none') return { hr: d.depthFt * 12 / d.rate, est: true };
    return null;
  };

  /** Problems found in a practice's design details (acct row with .detail). */
  G.practiceDetailNotes = function (r) {
    var d = r.detail, notes = [];
    if (!d) return notes;
    if (d.footSf > 0 && d.depthFt > 0 && r.volume > d.footSf * d.depthFt + 0.5)
      notes.push('volume entered (' + f(r.volume) + ' cf) is more than footprint × storage depth (' + f(d.footSf * d.depthFt) + ' cf)');
    if (!r.retains && d.underdrain === 'none' && !r.pretreatment) notes.push('no underdrain, but Retains volume is No: choose Yes if the water soaks in');
    if (r.retains && d.underdrain === 'yes') notes.push('an underdrain drains the storage, but Retains volume is Yes: only storage below the underdrain or a raised outlet soaks in');
    var minR = mv('infil_min_rate_in_hr', 0.5);
    if (r.retains && d.underdrain === 'none' && d.rate > 0 && d.rate < minR)
      notes.push('infiltration rate ' + f(d.rate, 2) + ' in/hr is below the ' + f(minR, 2) + ' in/hr minimum without an underdrain (under committee review, C-033)');
    var dd = G.practiceDrawdown(d), maxD = mv('infil_drawdown_max_hr', 72);
    if (r.retains && dd && dd.hr > maxD + 0.05)
      notes.push('drawdown ' + (dd.est ? 'about ' : '') + f(dd.hr) + ' hr is longer than ' + f(maxD) + ' hr (under committee review, C-014)');
    return notes;
  };

  G.checklist = function (inp, out) {
    var L = out.built.land, des = out.entries[2], items = [];
    var V = function (id, fb, u) { return TR55.Manual.valueText(id, fb, u); };
    var add = function (o) { items.push(o); };
    var sqrM = G.SQR_METHODS && G.SQR_METHODS[inp.sqrMethod], sqrKeep = inp.sqrMethod === '1' || inp.sqrMethod === '2';
    if (L.sqr > 0) add({ credit: 'Soil quality restoration', amount: f(L.sqr, 2) + ' ac, ' + (TR55.UI.RESTORE_LABEL[inp.sqrDepth] || inp.sqrDepth) +
        ', ' + TR55.CONFIG.topsoil.somPercent + '% organic matter' + (sqrM ? '; ' + sqrM.name : ''),
      before: 'Topsoil management plan approved. ' + (sqrM ? sqrM.step(V) + ' ' : '') +
        (sqrKeep ? '' : 'Soil work done when the soil is not wet or frozen. Restored areas kept free of traffic and stockpiles.'),
      done: sqrKeep ? 'Preserved areas intact as shown, with no traffic or storage inside.'
        : 'Before seeding, topsoil depth, compaction and organic matter checked on the restored areas, as agreed with the jurisdiction.',
      ongoing: 'Lots built later are checked the same way; lawn compacted by later construction is restored again.',
      link: link('../../tools/topsoil-management-plan/', 'Topsoil management plan') + ', ' + link('../../site-design/soil-quality-restoration/#verification', 'verification') });
    if (L.protectedAc > 0) add({ credit: 'Natural areas kept', amount: f(L.protectedAc, 2) + ' ac' + (inp.woodsAc > 0 ? ' (' + f(inp.woodsAc, 2) + ' ac woods)' : ''),
      before: 'Fenced before grading. No stockpiles, parking, equipment or fill inside the fence.',
      done: 'Areas intact as shown. Easement, outlot or deed restriction recorded.',
      ongoing: 'Kept out of mowing and building. ' + (inp.tsi ? 'Timber stand improvement done as planned and the woods managed to stay in good condition.' : 'Management plan followed.'),
      link: link('../../site-design/natural-areas/', 'Natural areas') });
    if (L.pc > 0) add({ credit: 'Converted to native prairie', amount: f(L.pc, 2) + ' ac',
      before: 'Seed mix and seeding dates on the plans.', done: 'Native cover established (check at the end of the third growing season).',
      ongoing: 'Mowing or burning schedule followed; not converted back to turf.', link: link('../../site-design/natural-areas/', 'Natural areas') });
    var dsc = des.soilCredit && des.soilCredit.disc;
    if (dsc && dsc.meetsLimits) add({ credit: 'Disconnection', amount: f(dsc.impSf) + ' sf onto ' + f(dsc.receivingAc, 2) + ' ac of restored lawn',
      before: 'Downspout locations and lawn grading shown on each lot plan.',
      done: 'Downspouts discharge onto restored lawn with the flow path clear.',
      ongoing: 'Downspouts not tied back into the storm sewer or onto pavement.', link: link('../../site-design/disconnection/', 'Disconnection') });
    var nT = (inp.newDecid || 0) + (inp.newEver || 0);
    if (nT > 0 || inp.preservedTrees > 0) add({ credit: 'Trees', amount: (nT ? nT + ' new' : '') + (nT && inp.preservedTrees ? ', ' : '') +
        (inp.preservedTrees ? inp.preservedTrees + ' kept' : '') + ' (' + f(des.treeCreditCf || 0) + ' cf)',
      before: 'Species, sizes and locations on the landscape plan. Trees kept are fenced at the drip line.',
      done: 'Planted as shown; trees kept are alive and undamaged.',
      ongoing: 'Survival checked and dead trees replaced (time frame is a committee item).', link: link('../../site-design/trees/', 'Trees') });
    var byType = {};
    (des.acct.practices || []).forEach(function (r) {
      var k = r.label; byType[k] = byType[k] || { n: 0, cf: 0, url: r.url, type: r.type, own: [], pre: [], untested: 0 };
      byType[k].n++; byType[k].cf += r.volume;
      var d = r.detail || {};
      var ow = TR55.UI.prDetailLabel('owner', d.owner), pt = d.pretreat && d.pretreat !== 'none' ? TR55.UI.pretreatLabel(d) : '';
      if (ow && byType[k].own.indexOf(ow) < 0) byType[k].own.push(ow);
      if (pt && byType[k].pre.indexOf(pt.toLowerCase()) < 0) byType[k].pre.push(pt.toLowerCase());
      if (r.retains && d.rateSrc !== 'test' && d.rateSrc !== 'lab') byType[k].untested++;
    });
    Object.keys(byType).forEach(function (k) {
      var b = byType[k], lot = b.type === 'rwh';
      add({ credit: k, amount: b.n + (b.n > 1 ? ' rows, ' : ' row, ') + f(b.cf) + ' cf entered',
        before: lot ? 'Shown on the lot plans with a slow drain to lawn or a planting bed.'
          : (b.untested ? 'Infiltration rate tested at the practice location before final design. ' : '') +
            'Area protected from compaction and sediment; built after the area draining to it is stabilized.',
        done: lot ? 'Installed with the slow drain.' : 'As-built volume and elevations; media or stone as specified' +
          (/bioretention|rain-garden/.test(b.type) ? '; ponding no more than ' + V('bio_ponding_10yr_max_in', 30, 'in') + ' in the 10-year and ' + V('bio_ponding_100yr_max_in', 60, 'in') + ' in the 100-year storm' : '') +
          (/wet-pond|wetland/.test(b.type) ? '; safety bench (' + V('safety_bench_width_ft', 10, 'ft') + ') around the deep pool' : '') +
          (b.pre.length ? '; pretreatment (' + b.pre.join(', ') + ') in place' : '') + '; drawdown seen after a storm.',
        ongoing: lot ? 'Owner upkeep; how this is assured is a committee item.' : 'Maintenance agreement and inspection schedule' +
          (b.own.length ? '. Maintained by: ' + b.own.join(', ') + '.' : ', and who is responsible.'),
        link: b.url ? link(b.url, 'Manual page') : '' });
    });
    var store = (out.outlets || []).reduce(function (t, R) { return t + (R.check ? R.check.storage : 0); }, 0);
    if (store > 0) add({ credit: 'Detention', amount: 'about ' + f(store) + ' cf (estimate)',
      before: 'Outlet sizes and elevations as designed; basin used as a sediment basin only if cleaned out before it is finished.',
      done: 'As-built storage and outlet elevations; emergency spillway and overflow route built as shown.',
      ongoing: 'Sediment removal and outlet and trash rack clearing on a schedule.', link: link('../../plans/stormwater-management-plan/#what-the-city-needs-after-construction', 'What the city needs after construction') });
    var assumed = (inp.areas || []).map(function (a, i) { return /unrestored|restored/.test(a.soilBasis || '') ? G.areaLabel(a, i) + ' (' + a.hsg + ')' : null; }).filter(Boolean);
    if (assumed.length) add({ credit: 'Soil investigation confirms the soil group used', amount: 'Assumed soil group: ' + esc(assumed.join(', ')),
      before: 'Test pits or borings, texture and compaction checks where the soil was disturbed; infiltration tested at each practice that soaks in water.',
      done: 'Soil group and infiltration rates confirmed or the design updated; restored areas verified (depth, organic matter, compaction).',
      ongoing: 'Records kept with the stormwater management plan.', link: link('../../infiltration/site-evaluation/#disturbed-soils', 'Disturbed or unknown soils') });
    if (G.safetyChecklist) G.safetyChecklist(inp, out).forEach(add);
    return G.verifyChecklist(inp, out).concat(items);
  };

  /** The planning estimates to check against the final plans before final design and approval (lead, 2026-12-21). */
  G.verifyChecklist = function (inp, out) {
    var L = out.built.land, rows = [];
    var roofSf = L.areas.reduce(function (t, la) { return t + (la.roofs || 0); }, 0) * 43560;
    var lots = L.areas.reduce(function (t, la) { return t + (la.lots || 0); }, 0);
    var est = L.areas.some(function (la, i) { return inp.areas[i] && inp.areas[i].dev && inp.areas[i].dev !== 'manual' && inp.areas[i].dev !== 'none'; });
    rows.push({ group: 'verify', credit: 'Impervious area', amount: f(L.imp, 2) + ' ac (' + f(L.A > 0 ? L.imp / L.A * 100 : 0) + '% of the site)' +
        (est ? ', estimated from the development type' : ', as entered'),
      before: 'Roofs, streets, driveways, walks and parking measured from the final site plan and plat and compared with this estimate; the design rerun with the measured areas.',
      done: 'Built impervious area checked against the approved plan.',
      ongoing: 'Later additions (driveways, patios, sheds, building additions) counted against the plan.' });
    if (roofSf > 0) rows.push({ group: 'verify', credit: 'Roof area', amount: f(roofSf) + ' sf' + (lots ? ' (' + f(lots) + ' lots × ' + f(inp.roofSfPerLot) + ' sf, estimated)' : ''),
      before: 'Roof area from the house plans or building footprints; downspout locations for disconnected roofs shown on each lot plan.',
      done: 'Built roofs and downspout locations checked at final lot inspection.',
      ongoing: 'Downspouts stay pointed to the restored lawn.' });
    rows.push({ group: 'verify', credit: 'Drainage areas, soils and flow paths', amount: 'Site areas, outlets, soil groups and times of concentration',
      before: 'Drainage areas to each outlet and practice, and flow paths, from the final grading plan; soil groups confirmed in the field; times of concentration recomputed.',
      done: 'As-built grading drains to the outlets and practices as designed.',
      ongoing: 'Grading and drainage paths not changed without review.' });
    rows.push({ group: 'verify', credit: 'Practice and detention sizes', amount: 'Screening estimates in this report',
      before: 'Each practice sized with its manual section; detention from a routed design (stage, storage and discharge) using the final areas.',
      done: 'As-built volumes and elevations match the approved design.',
      ongoing: 'Records kept with the stormwater management plan.' });
    return rows;
  };

  G.checklistHtml = function (inp, out, opts) {
    opts = opts || {};
    var items = G.checklist(inp, out);
    if (!items.length) return '';
    var HEADS = { verify: 'Planning estimates checked against the final plans (every design)', '': 'Credits this design claims',
      safety: 'Conveyance, overflow and flood safety (every design)' };
    var g0 = null;
    var rows = items.map(function (x) {
      var head = '', g = x.group || '';
      if (g !== g0) { g0 = g; head = '<tr class="gd-check-group"><th colspan="4" class="td-left l">' + HEADS[g] + '</th></tr>'; }
      return head + '<tr><th scope="row" class="td-left l">' + esc(x.credit) + '<div class="' + (opts.report ? 'rp-n' : 'hint') + '">' + x.amount +
        (x.link && !opts.report ? '<br>' + x.link : '') + '</div></th><td class="td-left l">' + x.before + '</td><td class="td-left l">' + x.done +
        '</td><td class="td-left l">' + x.ongoing + '</td></tr>';
    }).join('');
    var t = '<table class="' + (opts.report ? 'rp-t' : 'results-table gd-sum-table') + ' gd-checklist"><thead><tr><th scope="col" class="td-left l">Item</th>' +
      '<th scope="col" class="td-left l">Before and during construction</th><th scope="col" class="td-left l">At completion</th><th scope="col" class="td-left l">After completion</th></tr></thead><tbody>' +
      rows + '</tbody></table>';
    var nC = items.filter(function (x) { return !x.group; }).length, nV = items.filter(function (x) { return x.group === 'verify'; }).length;
    var lede = 'The calculator is a planning step: check its estimates against the final plans before final design and approval. The list ' +
      'then has one row for each credit this design claims and the conveyance, overflow and flood safety checks every design needs.';
    if (opts.report) return '<h2>Construction and long-term checklist</h2><p class="rp-p">' + lede + '</p>' + t;
    return '<details class="gd-details" id="gd-check-box"><summary>Construction and long-term checklist (' + nV + ' checks of the estimates, ' + nC + ' credits, ' + (items.length - nC - nV) + ' safety checks)</summary>' +
      '<p class="hint">' + lede + ' ' +
      link('../../plans/stormwater-management-plan/#what-the-city-needs-after-construction', 'What the city needs after construction') + '</p>' +
      '<div style="overflow-x:auto">' + t + '</div></details>';
  };
})();
