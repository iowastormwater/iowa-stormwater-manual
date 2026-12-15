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
    natural: { label: 'Natural condition (manual)', short: 'natural condition (meadow, good)' },
    existing: { label: 'Land cover today', short: 'land cover today' },
    city: { label: 'City or county rule', short: 'city or county rule' },
    user: { label: 'Enter the rates myself', short: 'rates entered by the user' }
  };

  G.newOutlet = function (o) {
    var x = { name: '', tcPre: 0, tcPost: 0, basis: '', rates: {}, offAc: 0, offHsg: 'B', offCover: 'Cultivated — Straight row, good',
              offTc: 0, offMode: 'pass' };
    for (var k in (o || {})) if (o[k] !== undefined) x[k] = o[k];
    x.rates = JSON.parse(JSON.stringify(x.rates || {}));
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
    var storms = [];
    G.OUTLET_STORMS.forEach(function (rp) {
      var pd = des.res.periods[rp], pc = conv.res.periods[rp], pe = pre.res.periods[rp];
      if (!pd || !pc) return;
      var b = rates[rp];
      var op = off ? off.res.periods[rp] : null, oq = op ? op.qp : 0, ov = op ? op.vol.cubicFeet : 0;
      var law = G.LAW_STORMS.indexOf(rp) >= 0 && exist5 !== null;
      var checked = b !== null && b !== undefined;
      var reqOn = !checked ? null : (law ? Math.max(b, exist5) : b);
      var x = { rp: rp, basisQ: checked ? b : null, exist: pe ? pe.qp : null, off: oq, offVol: ov,
        allow: checked ? b + (detain ? 0 : oq) : null, allowReq: checked ? reqOn + oq : null,
        srRate: checked && law && b < exist5 - 0.005, srOff: checked && detain && oq > 0,
        qConv: pc.qp, qDes: pd.qp, atOutlet: pd.qp + oq, volDes: pd.vol.cubicFeet,
        over: checked && pd.qp + (detain ? oq : 0) > b + 0.005,
        store: !checked ? null : detain ? S(pd.qp + oq, b, pd.vol.cubicFeet + ov, des, tree) : S(pd.qp, b, pd.vol.cubicFeet, des, tree),
        storeReq: !checked ? null : S(pd.qp, reqOn, pd.vol.cubicFeet, des, tree),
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
      if (inp.jur && TR55.Jurisdictions && TR55.Jurisdictions.LIST[inp.jur]) {
        var cb = R.basis === 'city' ? br : basisRates('city', ot, pre, inp.jur);
        R.city = { info: cb.info, rates: cb.rates, check: R.basis === 'city' ? R.check : G.peakCheck(run, cb.rates, ot, R.off) };
      }
      var a = des.acct || {};
      var p1 = des.res.periods['1-yr'];
      R.wq = { wqv: a.wqvRequired || 0, left: des.acct ? des.acct.stillNeeded : 0,
        cpv: p1 ? p1.vol.cubicFeet : null, cpvLeft: p1 ? Math.max(0, p1.vol.cubicFeet - (a.practicesRetainedCf || 0)) : null };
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
      var lbl = b === 'city' ? J.name + ' rule' : G.BASES[b].label;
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
        offMode: oEl(k, 'offMode') ? oEl(k, 'offMode').value : 'pass'
      });
      G.OUTLET_STORMS.forEach(function (rp) { var el = oEl(k, 'rate-' + rp); if (el && el.value !== '') o.rates[rp] = parseFloat(el.value); });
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
        (v > 0 || v === 0 && key.indexOf('rate-') === 0 ? v : '') + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '>';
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
      return '<div class="gdo' + (multi ? ' multi' : '') + '" data-o="' + k + '">' + head + tc +
        '<div class="gd-grid"><div class="form-group"><label for="gdo-basis-' + k + '">Allowable release based on</label>' +
        '<select id="gdo-basis-' + k + '" data-o="' + k + '" data-ok="basis"' + (basis ? ' data-user="1"' : '') + '>' +
          basisOptions(basis || G.outletBasis(o, jur), jur) + '</select>' +
        '<div class="hint gdo-basis-hint" data-o="' + k + '"></div></div></div>' + rates + off + '</div>';
    }).join('');
    if (multi) {
      ['pre', 'post'].forEach(function (k) { var s = box.querySelector('.gdo-slot[data-slot="' + k + '"]'); if (s) s.appendChild($('gd-tc-' + k)); });
    }
    var row = document.querySelector('#tab-guided .gd-tc-row');
    if (row) row.classList.toggle('multi', multi);
    if ($('gd-tc-multi-note')) $('gd-tc-multi-note').hidden = !multi;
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
    var C = R.check, ot = R.outlet, hasOff = !!R.off;
    var bText = R.basis === 'city' ? TR55.Jurisdictions.LIST[inp.jur].name + ' rule' : G.BASES[R.basis].short;
    var cnText = R.basisInfo.cn !== null && R.basis !== 'user' ? ', CN ' + f(R.basisInfo.cn, 1) + (R.basisInfo.capped ? ' (capped)' : '') : '';
    var head = '<p' + (opts.report ? ' class="rp-p"' : '') + '>Allowable release: ' + bText + cnText + '. Time of concentration ' + f(ot.tcPre, 1) + ' min today, ' +
      f(ot.tcPost, 1) + ' min after development.' + (hasOff ? ' Off-site: ' + f(ot.offAc, 2) + ' ac, ' + esc(ot.offCover.toLowerCase()) + ', soil group ' + ot.offHsg +
      ', Tc ' + f(ot.offTc, 1) + ' min, ' + (C.detain ? 'detained with the site&rsquo;s runoff' : 'passed through') + '.' : '') + '</p>';
    var th = function (t) { return '<th scope="col">' + t + '</th>'; };
    var h = head + '<div style="overflow-x:auto"><table class="' + cls + ' gdo-table"><thead><tr><th scope="col" class="td-left l">Storm</th>' +
      th('Allowable on-site (cfs)') + (hasOff ? th('Off-site peak (cfs)') + th('Allowable release (cfs)') : '') +
      th('Peak, this design, before detention (cfs)') + (hasOff ? th('Peak at the outlet (cfs)') : '') + th('Detention estimate (cf)') + '</tr></thead><tbody>';
    C.storms.forEach(function (s) {
      var dash = '—';
      h += '<tr><th scope="row" class="td-left l">' + s.rp + '</th><td>' + (s.basisQ === null ? dash : f(s.basisQ, 2) + (s.srRate ? ' ' + SR : '')) + '</td>' +
        (hasOff ? '<td>' + f(s.off, 2) + '</td><td>' + (s.allow === null ? dash : f(s.allow, 2) + (s.srOff ? ' ' + SR : '')) + '</td>' : '') +
        '<td>' + f(s.qDes, 2) + (s.over ? ' <span class="row-diff-neg">over</span>' : '') + '</td>' + (hasOff ? '<td>' + f(s.atOutlet, 2) + '</td>' : '') +
        '<td>' + (s.store === null ? dash : f(s.store)) + '</td></tr>';
    });
    h += '</tbody></table></div>';
    var notes = [];
    notes.push('Detention estimate for this outlet: <strong>' + f(C.storage) + ' cf</strong>' + (C.worst ? ' (' + C.worst + ' storm governs)' : '') +
      '; conventional development: ' + f(C.storageConv) + ' cf.');
    if (C.sr) notes.push(SR + ' = strongly recommended, not required: ' +
      (C.storms.some(function (s) { return s.srRate; }) ? 'a rate for the 5- to 100-year storms below the existing 5-year peak (' + f(C.exist5, 2) + ' cfs)' : '') +
      (C.storms.some(function (s) { return s.srRate; }) && C.detain ? '; ' : '') + (C.detain ? 'detaining off-site flow beyond passing it through' : '') +
      (C.storage > C.storageReq ? '. Detention to the required rates only: ' + f(C.storageReq) + ' cf' : '') + '.');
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
      var nm = inp.outlets.length > 1 ? R.name + ': ' : '';
      var devAc = R.run.built.land.D || 0;
      if (devAc > 0 && R.wq.cpvLeft > 0.5) items.push(nm + 'channel protection: ' + f(R.wq.cpvLeft) + ' cf of 1-year runoff to infiltrate or hold for 24 hours (extended detention).');
      if (R.check.storage > 0) items.push(nm + 'detention about ' + f(R.check.storage) + ' cf (' + f(R.check.storage / 43560, 2) + ' ac-ft)' +
        (R.check.worst ? ', ' + R.check.worst + ' storm governs' : '') + (R.check.storage > R.check.storageReq ? '; ' + f(R.check.storageReq) + ' cf of it is required, the rest strongly recommended' : '') + '.');
      else items.push(nm + 'no detention needed to meet the allowable release.');
      var s100 = R.check.storms.filter(function (s) { return s.rp === '100-yr'; })[0];
      if (s100) items.push(nm + 'overflow route for ' + f(s100.atOutlet, 1) + ' cfs (100-year).');
    });
    return items;
  };

  G.outletsSummaryHtml = function (inp, out) {
    var outs = out.outlets || [];
    var h = '<section class="gd-outlets-sum" aria-labelledby="gd-out-h"><h4 id="gd-out-h">' + (outs.length > 1 ? 'Outlets: allowable release and detention' : 'Allowable release and detention') + '</h4>';
    outs.forEach(function (R) { h += G.outletBlockHtml(R, inp); });
    var T = G.outletTotals(outs);
    if (outs.length > 1 && T.ok) h += '<p><strong>All outlets:</strong> detention about ' + f(T.storage) + ' cf (conventional ' + f(T.storageConv) + ' cf)' +
      (T.storage > T.storageReq ? '; to the required rates only, ' + f(T.storageReq) + ' cf' : '') + '.</p>';
    h += '<p class="hint">Screening estimates (TR-55 Ch. 6 storage, safety factor ' + f(TR55.CONFIG.detentionSafetyFactor || 1, 2) +
      ', less the tree credit). Confirm with a routed design. ' + G.how('outlets', 'estimate') + '</p>';
    h += '<h4>What this design still needs</h4><ul class="gd-inputs">' + G.needsList(inp, out).map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
    if (inp.wqModel) h += '<p>Water quality also shown by ' + esc(inp.wqModel) + (inp.wqResult ? ': ' + esc(inp.wqResult) : '') + ' (attached; for the city or county to confirm).</p>';
    return h + '</section>';
  };
})();
