/**
 * City and county code presets (prototype). A preset adds a "City requirements"
 * check to the guided summary and the printed report. It does not change the
 * manual's methods: the city's numbers are compared with the same TR-55 runs.
 *
 * Coralville: Code of Ordinances Ch. 159, Post-Construction Stormwater Control
 * (Ord. 2014-1005, adopted 2014-04-22), checked 2026-12-10 against the adopted
 * ordinance PDF and the city's current Final Stormwater Management Plan Checklist.
 * The codified text on the city's online code site could not be read.
 */
window.TR55 = window.TR55 || {};
TR55.Jurisdictions = {};

TR55.Jurisdictions.LIST = {
  coralville: {
    key: 'coralville',
    name: 'Coralville',
    fullName: 'City of Coralville',
    label: 'City of Coralville requirement (Ch. 159)',
    // In practice the city uses the site's existing condition as pre-development, not the meadow in 159.05(19) (lead, 2026-12-21).
    practiceNote: 'In practice, the City of Coralville uses the site\u2019s existing condition as the pre-development condition. Ch. 159 says meadow in good condition, which this check follows, so its limits are lower than the city\u2019s practice. To be settled with the City of Coralville.',
    code: 'Coralville Code of Ordinances Chapter 159, Post-Construction Stormwater Control (Ord. 2014-1005, 2014)',
    codeUrl: 'https://www.coralville.org/DocumentCenter/View/3205',
    checklistUrl: 'https://www.coralville.org/DocumentCenter/View/5296',
    checked: '2026-12-10',
    appliesAc: 1.0,            // 159.03(1): disturbing one acre or more
    appliesImpSf: 5000,        // 159.03(1): under one acre, more than 5,000 sf of impervious cover created or recreated
    wqvDepthIn: 1.25,          // 159.08(2): manage the WQv of 1.25 in by infiltration
    cpvStorm: '1-yr',          // 159.08(3): infiltrate or 24-hr extended detention of the 1-yr, 24-hr storm
    cpvEdHours: 24,
    peakStorms: ['5-yr', '10-yr', '25-yr', '50-yr', '100-yr'],  // 159.08(4)
    peakCapStorm: '5-yr',      // ... not to exceed the 5-yr, 24-hr pre-development rate
    preCover: 'Meadow (continuous grass)',  // 159.05(19): meadow in good condition
    basisText: 'Ch. 159: pre-development is meadow in good condition; the 5- to 100-year peaks are held to the 5-year pre-development peak.',
    overflowStorm: '100-yr',   // 159.08(6)
    bufferFt: { residential: 30, other: 50 },  // 159.08(8)
    openQuestions: [
      'Pre-development condition: Ch. 159 (159.05(19)) says meadow in good condition; in practice the City of Coralville uses the existing condition. Which should the tool use?',
      'Pre-development is "the greater of" the meadow response or the 1-year, 24-hour storm (159.05(19)). The tool uses meadow in good condition for every storm. Ask the City of Coralville how the "greater of" test applies.',
      'Redevelopment follows the City of Coralville\'s 2016 redevelopment policy, with different rules. The tool checks new development only.',
      'The meadow cap is applied at every outlet, including one that drains only undisturbed land (for example a creek corridor left as it is). Ask whether the City of Coralville applies it there.'
    ]
  }
};

/** Options for the step 1 drop-down. */
TR55.Jurisdictions.options = function () {
  var out = [{ value: '', label: 'None (this manual only)' }];
  for (var k in TR55.Jurisdictions.LIST) out.push({ value: k, label: TR55.Jurisdictions.LIST[k].name });
  return out;
};

/**
 * Compare a guided run (G.compute output) with the city's requirements.
 * Returns null when no preset is chosen.
 */
TR55.Jurisdictions.evaluate = function (key, inp, out) {
  var J = TR55.Jurisdictions.LIST[key];
  if (!J) return null;
  var L = out.built.land;
  var pre = out.entries[0], conv = out.entries[1], des = out.entries[2];
  if (!pre.res || !conv.res || !des.res) return null;

  // Applicability: disturbed area is taken as the developed part of each site area
  // (natural areas kept out of grading and areas left as they are do not count).
  var disturbed = 0;
  L.areas.forEach(function (la) { if (la.developed) disturbed += Math.max(0, la.D || 0); });
  var impSf = (L.imp || 0) * 43560;
  var applies = disturbed >= J.appliesAc - 1e-9 ? 'yes' : (impSf > J.appliesImpSf ? 'unclear' : 'no');

  // Pre-development condition: meadow in good condition on the whole site, same Tc and rainfall as "Existing".
  var mp = JSON.parse(JSON.stringify(out.built.pre));
  mp.subareas = mp.subareas.map(function (s) {
    var hsg = s.baseHSG || 'B';
    return { coverType: J.preCover, area: s.area, cn: TR55.BMP.rowCN(J.preCover, hsg, 'None', true).cn, baseHSG: hsg,
             restoration: 'None', decompacted: true };
  });
  var meadow = mp.tcOverride ? TR55.Engine.calculateScenario(mp) : null;
  var capP = meadow && meadow.periods[J.peakCapStorm];
  var allowable = capP ? capP.qp : null;
  var sf = TR55.CONFIG.detentionSafetyFactor || 1;

  var scen = function (e) {
    var a = e.acct || {};
    var wqv = a.wqvRequired || 0;
    var infil = Math.min(wqv, (a.soilTreesCf || 0) + (a.practicesRetainedCf || 0));
    var p1 = e.res.periods[J.cpvStorm];
    var cpv = p1 ? p1.vol.cubicFeet : null;
    var cpvSite = TR55.Guided && TR55.Guided.cpvSiteStorage ? TR55.Guided.cpvSiteStorage(e).total : 0;
    var cpvLeft = cpv === null ? null : Math.max(0, cpv - cpvSite - (a.practicesRetainedCf || 0));
    var storms = [], storage = 0, worst = null;
    J.peakStorms.forEach(function (rp) {
      var p = e.res.periods[rp];
      if (!p) return;
      var st = allowable !== null ? TR55.Detention.requiredStorage(p.qp, allowable, p.vol.cubicFeet, e.params.stormType) : null;
      var cf = st && st.needed ? st.storageCubicFeet * sf : 0;
      if (cf > storage) { storage = cf; worst = rp; }
      storms.push({ rp: rp, qp: p.qp, over: allowable !== null && p.qp > allowable + 0.005, storageCf: cf });
    });
    var p100 = e.res.periods[J.overflowStorm];
    return { wqv: wqv, infil: infil, wqvLeft: Math.max(0, wqv - infil), cpv: cpv, cpvLeft: cpvLeft,
             storms: storms, storageCf: storage, worstStorm: worst, q100: p100 ? p100.qp : null };
  };

  var exist5 = pre.res.periods[J.peakCapStorm];
  var r = {
    J: J, disturbedAc: disturbed, impSf: impSf, applies: applies,
    allowableCfs: allowable, meadowCN: meadow ? meadow.CN : null, existing5Cfs: exist5 ? exist5.qp : null,
    conv: scen(conv), design: scen(des),
    sqrAc: L.sqr || 0, keptAc: L.protectedAc || 0, bufferAc: inp.bufferAc || 0
  };

  // Peak flow and detention per outlet (guided outlets): the city's rate at each outlet, plus off-site flow passed
  // through; storage from TR55.Guided.peakCheck. Rates below the existing 5-year peak are strongly recommended only.
  var G = TR55.Guided;
  var outs = out.outlets && out.outlets.some(function (R) { return R.city; }) ? out.outlets : null;
  if (!outs && G && G.outletRun) {
    var ji = {};
    for (var k in inp) ji[k] = inp[k];
    ji.jur = key;
    outs = G.outletRun(ji, out);
  }
  if (outs) {
    var used = outs.filter(function (R) { return R.city; });
    r.outlets = used.map(function (R) {
      return { name: R.name, allowCfs: R.city.rates[J.peakCapStorm], cn: R.city.info.cn, exist5: R.city.check.exist5,
        storageCf: R.city.check.storage, storageReq: R.city.check.storageReq, sr: R.city.check.sr };
    });
    r.multi = outs.length > 1;
    r.sr = used.some(function (R) { return R.city.check.sr; });
    r.storageReq = used.reduce(function (t, R) { return t + R.city.check.storageReq; }, 0);
    var merge = function (key) {
      var storms = J.peakStorms.map(function (rp) {
        var xs = used.map(function (R) { return R.city.check.storms.filter(function (x) { return x.rp === rp; })[0]; }).filter(Boolean);
        return xs.length ? { rp: rp, qp: xs.reduce(function (t, x) { return t + (key === 'conv' ? x.qConv : x.qDes); }, 0),
          over: key === 'design' && xs.some(function (x) { return x.over; }),
          storageCf: xs.reduce(function (t, x) { return t + ((key === 'conv' ? x.storeConv : x.store) || 0); }, 0) } : null;
      }).filter(Boolean);
      return storms;
    };
    if (used.length && used.length === outs.filter(function (R) { return !R.empty; }).length) {
      r.design.storms = merge('design');
      r.conv.storms = merge('conv');
      r.design.storageCf = used.reduce(function (t, R) { return t + R.city.check.storage; }, 0);
      r.conv.storageCf = used.reduce(function (t, R) { return t + R.city.check.storageConv; }, 0);
      var o100 = used.reduce(function (t, R) { var x = R.city.check.storms.filter(function (s) { return s.rp === J.overflowStorm; })[0]; return t + (x ? x.atOutlet : 0); }, 0);
      var c100 = used.reduce(function (t, R) { var x = R.city.check.storms.filter(function (s) { return s.rp === J.overflowStorm; })[0]; return t + (x ? x.qConv + x.off : 0); }, 0);
      if (r.multi || used.some(function (R) { return R.off; })) { r.design.q100 = o100; r.conv.q100 = c100; }
    }
  }
  return r;
};

(function () {
  var f = function (n, d) { return TR55.UI.formatNum(n, d || 0); };
  var link = function (href, text) { return '<a href="' + href + '" target="_top">' + text + '</a>'; };
  var status = function (ok, text) {
    return '<span class="' + (ok === true ? 'row-diff' : ok === false ? 'row-diff-neg' : 'hint') + '">' + text + '</span>';
  };

  /** Rows shared by the summary and the printed report: [requirement, city value, conventional, this design, status]. */
  TR55.Jurisdictions.rows = function (r) {
    var J = r.J, c = r.conv, d = r.design, rows = [];
    rows.push(['Water quality volume (159.08(2))', 'Manage the WQv of ' + J.wqvDepthIn + ' in by infiltration',
      f(c.wqvLeft) + ' cf to infiltrate', f(d.wqvLeft) + ' cf still to infiltrate',
      d.wqvLeft <= 0.5 ? [true, 'Met by infiltration and soil storage'] : [null, 'Infiltrating practices needed']]);
    rows.push(['Channel protection (159.08(3))', 'Infiltrate the 1-year, 24-hour storm runoff, or hold it for ' + J.cpvEdHours + ' hours (extended detention)',
      c.cpvLeft === null ? '—' : f(c.cpvLeft) + ' cf', d.cpvLeft === null ? '—' : f(d.cpvLeft) + ' cf',
      d.cpvLeft !== null && d.cpvLeft <= 0.5 ? [true, 'Met by infiltration'] : [null, 'Size infiltration or ' + J.cpvEdHours + '-hour extended detention for this volume']]);
    var over = function (s) { return s.storms.filter(function (x) { return x.over; }).map(function (x) { return x.rp.replace('-yr', ''); }); };
    var ov = over(d);
    rows.push(['Peak flow, 5- to 100-year storms (159.08(4))',
      'No more than the 5-year, 24-hour pre-development peak, meadow in good condition: ' + (r.multi && r.outlets
        ? r.outlets.map(function (o) { return o.name + ' ' + f(o.allowCfs, 2) + ' cfs'; }).join(', ')
        : r.allowableCfs === null ? '—' : f(r.allowableCfs, 2) + ' cfs'),
      f(c.storageCf) + ' cf of detention (estimate)', f(d.storageCf) + ' cf of detention (estimate)',
      ov.length ? [null, 'Peaks above the limit for the ' + ov.join(', ') + '-year storms; detention needed' +
        (r.sr ? '. Holding peaks below the existing 5-year peak is strongly recommended, not required; detention to the required rates only: ' + f(r.storageReq) + ' cf' : '')]
        : [true, 'Peaks at or below the limit']]);
    rows.push(['Overflow (159.08(6))', 'Emergency spillway or overflow route that passes the 100-year, 24-hour storm safely',
      c.q100 === null ? '—' : f(c.q100, 1) + ' cfs', d.q100 === null ? '—' : f(d.q100, 1) + ' cfs',
      [null, 'Show the overflow route on the plan']]);
    rows.push(['Topsoil (159.08(1), (7))', 'Preserve existing topsoil and reapply it uncompacted; soil management plan with the concept plan',
      'Not shown', r.sqrAc > 0 ? f(r.sqrAc, 2) + ' ac of soil quality restoration' : 'Not shown',
      r.sqrAc > 0 ? [true, 'Met by this design'] : [null, 'Add soil quality restoration in step 3']]);
    rows.push(['Stream buffers (159.08(8))', J.bufferFt.residential + ' ft from top of bank (residential), ' + J.bufferFt.other +
      ' ft (commercial, industrial, mid and high density residential), where the site borders a channel or water',
      'Not shown', r.bufferAc > 0 ? f(r.bufferAc, 2) + ' ac of stream buffer kept' : 'Not shown',
      r.bufferAc > 0 ? [true, 'Met by this design if the width matches'] : [null, 'Check whether the site needs one']]);
    return rows;
  };

  /** Pre-development 5-year peak: site, or per outlet. */
  TR55.Jurisdictions.peakText = function (r) {
    if (r.multi && r.outlets) return 'Pre-development peak for the 5-year storm, meadow in good condition: ' + r.outlets.map(function (o) {
      return o.name + ' ' + f(o.allowCfs, 2) + ' cfs (CN ' + f(o.cn, 0) + '; today ' + f(o.exist5, 2) + ' cfs)'; }).join(', ') + '.';
    return 'Pre-development peak for the 5-year storm: ' + f(r.allowableCfs, 2) + ' cfs as meadow (CN ' + f(r.meadowCN, 0) + '); the site today: ' +
      f(r.existing5Cfs, 2) + ' cfs.';
  };

  TR55.Jurisdictions.summaryHtml = function (r) {
    if (!r) return '';
    var J = r.J;
    // Sites under 1 acre: not stated for now; to follow the city's new ordinance (lead, 2026-12-21).
    var full = J.fullName || J.name;
    var appl = r.applies === 'yes' ? full + ' Ch. 159 applies: about ' + f(r.disturbedAc, 2) + ' ac developed (1 acre or more).' : '';
    var body = TR55.Jurisdictions.rows(r).map(function (x) {
      return '<tr><th scope="row" class="td-left">' + x[0] + '<div class="hint">' + x[1] + '</div></th><td>' + x[2] + '</td><td><strong>' + x[3] +
        '</strong></td><td class="td-left">' + status(x[4][0], x[4][1]) + '</td></tr>';
    }).join('');
    var c = r.conv, d = r.design, sd = [];
    if (c.wqvLeft - d.wqvLeft > 0.5) sd.push('the water quality volume still to infiltrate by ' + f(c.wqvLeft - d.wqvLeft) + ' cf');
    if (c.cpvLeft !== null && d.cpvLeft !== null && c.cpvLeft - d.cpvLeft > 0.5) sd.push('the channel protection volume by ' + f(c.cpvLeft - d.cpvLeft) + ' cf');
    if (c.storageCf - d.storageCf > 0.5) sd.push('the detention estimate by ' + f(c.storageCf - d.storageCf) + ' cf');
    var sdText = sd.length
      ? '<p>Compared with the amounts required before site design, site design cut ' + (sd.length > 1 ? sd.slice(0, -1).join(', ') + ' and ' + sd[sd.length - 1] : sd[0]) +
        '. Smaller volumes mean smaller basins and infiltration practices.</p>'
      : '<p>Site design has not lowered the volumes for the ' + full + ' requirements yet. ' + link('../../site-design/soil-quality-restoration/', 'Soil quality restoration') +
        ' (step 3) usually lowers all three: the WQv still to infiltrate, the channel protection volume and the detention estimate.</p>';
    return '<section class="gd-city" aria-labelledby="gd-city-h"><h4 id="gd-city-h">' + full + ' requirements</h4>' +
      '<p class="hint">' + J.label + '. ' + link(J.codeUrl, 'Ordinance (PDF)') + ' &middot; ' + link(J.checklistUrl, 'Final plan checklist (PDF)') +
      '. Checked ' + J.checked + ' against the adopted 2014 ordinance; confirm the current code with the ' + full + '.</p>' +
      '<p>' + (appl ? appl + ' ' : '') + TR55.Jurisdictions.peakText(r) + '</p>' + (J.practiceNote ? '<p class="hint">' + J.practiceNote + '</p>' : '') +
      '<div style="overflow-x:auto"><table class="results-table gd-sum-table"><thead><tr><th scope="col" class="td-left">' + full + ' requirement</th>' +
      '<th scope="col">Required before site design</th><th scope="col">This design</th><th scope="col" class="td-left">Where this design stands</th></tr></thead><tbody>' +
      body + '</tbody></table></div>' + sdText +
      '<h4>Next step: routed design</h4><p>These are screening estimates. For the concept and final plans, model the practices and outlets in ' +
      'routing software (stage, storage and discharge) for the 1- to 100-year, 24-hour storms with NOAA Atlas 14 rainfall: check the ' +
      J.cpvEdHours + '-hour extended detention, the peak at each storm against the limit' + (r.multi ? ' at each outlet' : ' (' + f(r.allowableCfs, 2) + ' cfs)') + ', and the 100-year overflow route. See ' +
      link('../../components/storage-routing/', 'Storage routing') + ' and ' + link('../../hydrology/#which-software-fits', 'Choosing a hydrology method and software') +
      '. The ' + full + ' also requires soil borings where infiltration is proposed, a pre-application meeting, a maintenance agreement and security.</p>' +
      '<details><summary>Open questions for the ' + full + '</summary><ul>' + J.openQuestions.map(function (q) { return '<li>' + q + '</li>'; }).join('') +
      '</ul></details></section>';
  };

  TR55.Jurisdictions.reportHtml = function (r, esc) {
    if (!r) return '';
    var J = r.J;
    var full = J.fullName || J.name;
    var h = '<h2>' + esc(full) + ' requirements</h2><p class="rp-p">' + esc(J.code) + '. Checked ' + J.checked +
      ' against the adopted 2014 ordinance. ' + TR55.Jurisdictions.peakText(r) + (J.practiceNote ? ' ' + esc(J.practiceNote) : '') + ' Developed area about ' + f(r.disturbedAc, 2) + ' ac; impervious area ' + f(r.impSf) + ' sf.</p>';
    h += '<table class="rp-t"><thead><tr><th class="l">' + esc(full) + ' requirement</th><th>Required before site design</th><th>This design</th><th class="l">Where this design stands</th></tr></thead><tbody>' +
      TR55.Jurisdictions.rows(r).map(function (x) {
        return '<tr><th class="l">' + esc(x[0]) + ' <span class="rp-n">(' + esc(x[1]) + ')</span></th><td>' + x[2] + '</td><td><strong>' + x[3] +
          '</strong></td><td class="l">' + esc(x[4][1]) + '</td></tr>';
      }).join('') + '</tbody></table>';
    h += '<p class="rp-p">Next step: a routed design of the practices and outlets for the 1- to 100-year storms. Open questions for the ' + esc(full) + ': ' +
      J.openQuestions.map(esc).join(' ') + '</p>';
    return h;
  };
})();
