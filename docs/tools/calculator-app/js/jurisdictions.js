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
    label: 'City requirement (Coralville Ch. 159)',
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
    overflowStorm: '100-yr',   // 159.08(6)
    bufferFt: { residential: 30, other: 50 },  // 159.08(8)
    openQuestions: [
      'Pre-development is "the greater of" the meadow response or the 1-year, 24-hour storm (159.05(19)). The tool uses meadow in good condition for every storm. Ask the city how the "greater of" test applies.',
      'Sites under 1 acre: 159.03 applies the chapter to more than 5,000 sf of new or replaced impervious area, but also exempts sites that disturb no more than 43,560 sf. Ask the city which governs.',
      'Waivers for excessive cost use a dollar amount per impervious acre set by Council resolution (159.07). The amount was not found.',
      'Redevelopment follows the city\'s 2016 redevelopment policy, with different rules. The tool checks new development only.'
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
    var cpvLeft = cpv === null ? null : Math.max(0, cpv - (a.practicesRetainedCf || 0));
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
  return {
    J: J, disturbedAc: disturbed, impSf: impSf, applies: applies,
    allowableCfs: allowable, meadowCN: meadow ? meadow.CN : null, existing5Cfs: exist5 ? exist5.qp : null,
    conv: scen(conv), design: scen(des),
    sqrAc: L.sqr || 0, keptAc: L.protectedAc || 0, bufferAc: inp.bufferAc || 0
  };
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
      f(c.wqvLeft) + ' cf still to infiltrate', f(d.wqvLeft) + ' cf still to infiltrate',
      d.wqvLeft <= 0.5 ? [true, 'Met by infiltration and soil storage'] : [null, 'Infiltrating practices needed']]);
    rows.push(['Channel protection (159.08(3))', 'Infiltrate the 1-year, 24-hour storm runoff, or hold it for ' + J.cpvEdHours + ' hours (extended detention)',
      c.cpvLeft === null ? '—' : f(c.cpvLeft) + ' cf', d.cpvLeft === null ? '—' : f(d.cpvLeft) + ' cf',
      d.cpvLeft !== null && d.cpvLeft <= 0.5 ? [true, 'Met by infiltration'] : [null, 'Size infiltration or ' + J.cpvEdHours + '-hour extended detention for this volume']]);
    var over = function (s) { return s.storms.filter(function (x) { return x.over; }).map(function (x) { return x.rp.replace('-yr', ''); }); };
    var ov = over(d);
    rows.push(['Peak flow, 5- to 100-year storms (159.08(4))',
      'No more than the 5-year, 24-hour pre-development peak, meadow in good condition: ' + (r.allowableCfs === null ? '—' : f(r.allowableCfs, 2) + ' cfs'),
      f(c.storageCf) + ' cf of detention (estimate)', f(d.storageCf) + ' cf of detention (estimate)',
      ov.length ? [null, 'Peaks above the limit for the ' + ov.join(', ') + '-year storms; detention or routed infiltration needed'] : [true, 'Peaks at or below the limit']]);
    rows.push(['Overflow (159.08(6))', 'Emergency spillway or overflow route that passes the 100-year, 24-hour storm safely',
      c.q100 === null ? '—' : f(c.q100, 1) + ' cfs', d.q100 === null ? '—' : f(d.q100, 1) + ' cfs',
      [null, 'Show the overflow route on the plan']]);
    rows.push(['Topsoil (159.08(1), (7))', 'Preserve existing topsoil and reapply it uncompacted; soil management plan with the concept plan',
      'Not shown', r.sqrAc > 0 ? f(r.sqrAc, 2) + ' ac of soil quality restoration' : 'Not shown',
      r.sqrAc > 0 ? [true, 'Shown in this design'] : [null, 'Add soil quality restoration in step 3']]);
    rows.push(['Stream buffers (159.08(8))', J.bufferFt.residential + ' ft from top of bank (residential), ' + J.bufferFt.other +
      ' ft (commercial, industrial, mid and high density residential), where the site borders a channel or water',
      'Not shown', r.bufferAc > 0 ? f(r.bufferAc, 2) + ' ac of stream buffer kept' : 'Not shown',
      r.bufferAc > 0 ? [true, 'Shown; check the width'] : [null, 'Check whether the site needs one']]);
    return rows;
  };

  TR55.Jurisdictions.summaryHtml = function (r) {
    if (!r) return '';
    var J = r.J;
    var appl = r.applies === 'yes'
      ? 'Ch. 159 applies: about ' + f(r.disturbedAc, 2) + ' ac developed (1 acre or more).'
      : r.applies === 'unclear'
        ? 'Ch. 159 may apply: under 1 acre developed, but ' + f(r.impSf) + ' sf of impervious area (more than 5,000 sf). See the open questions below.'
        : 'Ch. 159 may not apply: under 1 acre developed and 5,000 sf or less of impervious area. Check the exemptions in 159.03.';
    var body = TR55.Jurisdictions.rows(r).map(function (x) {
      return '<tr><th scope="row" class="td-left">' + x[0] + '<div class="hint">' + x[1] + '</div></th><td>' + x[2] + '</td><td><strong>' + x[3] +
        '</strong></td><td class="td-left">' + status(x[4][0], x[4][1]) + '</td></tr>';
    }).join('');
    var c = r.conv, d = r.design, sd = [];
    if (c.wqvLeft - d.wqvLeft > 0.5) sd.push('the water quality volume still to infiltrate by ' + f(c.wqvLeft - d.wqvLeft) + ' cf');
    if (c.cpvLeft !== null && d.cpvLeft !== null && c.cpvLeft - d.cpvLeft > 0.5) sd.push('the channel protection volume by ' + f(c.cpvLeft - d.cpvLeft) + ' cf');
    if (c.storageCf - d.storageCf > 0.5) sd.push('the detention estimate by ' + f(c.storageCf - d.storageCf) + ' cf');
    var sdText = sd.length
      ? '<p>Compared with conventional development, site design cut ' + (sd.length > 1 ? sd.slice(0, -1).join(', ') + ' and ' + sd[sd.length - 1] : sd[0]) +
        '. Smaller volumes mean smaller basins and infiltration practices.</p>'
      : '<p>Site design has not reduced the city&rsquo;s volumes yet. ' + link('../../site-design/soil-quality-restoration/', 'Soil quality restoration') +
        ' (step 3) usually lowers all three: the WQv still to infiltrate, the channel protection volume and the detention estimate.</p>';
    return '<section class="gd-city" aria-labelledby="gd-city-h"><h4 id="gd-city-h">City requirements: ' + J.name + '</h4>' +
      '<p class="hint">' + J.label + '. ' + link(J.codeUrl, 'Ordinance (PDF)') + ' &middot; ' + link(J.checklistUrl, 'Final plan checklist (PDF)') +
      '. Checked ' + J.checked + ' against the adopted 2014 ordinance; confirm the current code with the city.</p>' +
      '<p>' + appl + ' Pre-development peak for the 5-year storm: ' + f(r.allowableCfs, 2) + ' cfs as meadow (CN ' + f(r.meadowCN, 0) + '); the site today: ' +
      f(r.existing5Cfs, 2) + ' cfs.</p>' +
      '<div style="overflow-x:auto"><table class="results-table gd-sum-table"><thead><tr><th scope="col" class="td-left">City requirement</th>' +
      '<th scope="col">Conventional</th><th scope="col">This design</th><th scope="col" class="td-left">Where this design stands</th></tr></thead><tbody>' +
      body + '</tbody></table></div>' + sdText +
      '<h4>Next step: routed design</h4><p>These are screening estimates. For the concept and final plans, model the practices and outlets in ' +
      'routing software (stage, storage and discharge) for the 1- to 100-year, 24-hour storms with NOAA Atlas 14 rainfall: check the ' +
      J.cpvEdHours + '-hour extended detention, the peak at each storm against the ' + f(r.allowableCfs, 2) + ' cfs limit, and the 100-year overflow route. See ' +
      link('../../components/storage-routing/', 'Storage routing') + ' and ' + link('../../hydrology/#which-software-fits', 'Choosing a hydrology method and software') +
      '. The city also requires soil borings where infiltration is proposed, a pre-application meeting, a maintenance agreement and security.</p>' +
      '<details><summary>Open questions for the city</summary><ul>' + J.openQuestions.map(function (q) { return '<li>' + q + '</li>'; }).join('') +
      '</ul></details></section>';
  };

  TR55.Jurisdictions.reportHtml = function (r, esc) {
    if (!r) return '';
    var J = r.J;
    var h = '<h2>City requirements: ' + esc(J.name) + '</h2><p class="rp-p">' + esc(J.code) + '. Checked ' + J.checked +
      ' against the adopted 2014 ordinance. Pre-development 5-year peak (meadow, CN ' + f(r.meadowCN, 0) + '): ' + f(r.allowableCfs, 2) +
      ' cfs. Developed area about ' + f(r.disturbedAc, 2) + ' ac; impervious area ' + f(r.impSf) + ' sf.</p>';
    h += '<table class="rp-t"><thead><tr><th class="l">City requirement</th><th>Conventional</th><th>This design</th><th class="l">Where this design stands</th></tr></thead><tbody>' +
      TR55.Jurisdictions.rows(r).map(function (x) {
        return '<tr><th class="l">' + esc(x[0]) + ' <span class="rp-n">(' + esc(x[1]) + ')</span></th><td>' + x[2] + '</td><td><strong>' + x[3] +
          '</strong></td><td class="l">' + esc(x[4][1]) + '</td></tr>';
      }).join('') + '</tbody></table>';
    h += '<p class="rp-p">Next step: a routed design of the practices and outlets for the 1- to 100-year storms. Open questions for the city: ' +
      J.openQuestions.map(esc).join(' ') + '</p>';
    return h;
  };
})();
