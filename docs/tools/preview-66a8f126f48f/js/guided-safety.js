/**
 * Guided mode: large storms and safety, for each outlet.
 *
 * Where the water is stored (practices, planned basin, overflow), whether the amount makes sense (watershed inches
 * against the runoff depth; screening estimate; DNR dam permit thresholds), back-to-back storms (drawdown times;
 * optional wet-ground run of the 100-year storm, proposed), and the 500-year peak for the emergency spillway and
 * overflow route. Every number comes from the design values register (TR55.Manual.values) with a built-in fallback.
 */
(function () {
  'use strict';
  window.TR55 = window.TR55 || {};
  var G = TR55.Guided = TR55.Guided || {};
  var f = function (n, d) { return TR55.UI.formatNum(n, d || 0); };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var mv = function (id, fb) { var it = TR55.Manual.values[id]; var v = it ? parseFloat(it.value) : NaN; return isFinite(v) ? v : fb; };
  var V = function (id, fb, u) { return TR55.Manual.valueText(id, fb, u); };
  // A register value given as text, such as "2 to 10 (5 most common)", shown as written.
  var raw = function (id, fb, u) { var it = TR55.Manual.values[id]; return (it ? String(it.value) : fb) + ' ' + (it && it.units !== undefined ? it.units : u); };
  var CF_PER_AC_IN = 3630;   // 1 inch of water over 1 acre, in cubic feet
  var ACFT = 43560;

  /** NRCS wet antecedent moisture (AMC III) curve number from the average (AMC II) value (NEH 630 Ch. 10, Chow et al. 1988). */
  G.cnWet = function (cn) { return Math.min(98, 23 * cn / (10 + 0.13 * cn)); };

  /** The 100-year storm on wet ground for an outlet: { cn, qp, vol, store } or null. */
  G.wetRun = function (R) {
    if (!R.check || !R.run) return null;
    var des = R.run.entries[2];
    var params = JSON.parse(JSON.stringify(des.params));
    params.subareas = params.subareas.map(function (s) { s.cn = G.cnWet(s.cn); return s; });
    var res = TR55.Engine.calculateScenario(params);
    var p = res && res.periods && res.periods['100-yr'];
    var s100 = R.check.storms.filter(function (x) { return x.rp === '100-yr'; })[0];
    if (!p || !s100 || s100.basisQ === null) return null;
    var sf = TR55.CONFIG.detentionSafetyFactor || 1;
    var d = TR55.Detention.requiredStorage(p.qp + (R.check.detain ? s100.off : 0), s100.basisQ, p.vol.cubicFeet + (R.check.detain ? s100.offVol : 0), params.stormType);
    return { cn: res.CN, qp: p.qp, vol: p.vol.cubicFeet, store: Math.round(Math.max(0, d.storageCubicFeet * sf) / 100) * 100, base: s100.store };
  };

  /**
   * Safety check for one outlet. Returns { stored: [{ what, cf, inches, depthFt }], runoff100In, p100, p500, flags:
   * [{ level: 'warn' | 'note', text }], wet } or null.
   */
  G.safetyCheck = function (R, inp) {
    if (!R || !R.check || !R.run) return null;
    var ot = R.outlet, des = R.run.entries[2], ac = R.ac || 0;
    var per = function (rp) { return des.res.periods[rp]; };
    var off = function (rp) { return R.off && R.off.res.periods[rp] ? R.off.res.periods[rp].qp : 0; };
    var S = { stored: [], flags: [] };
    var p100 = per('100-yr'), p500 = per('500-yr');
    S.p100 = p100 ? p100.qp + off('100-yr') : null;
    S.p500 = p500 ? p500.qp + off('500-yr') : null;
    S.runoff100In = p100 && ac ? p100.vol.cubicFeet / (ac * CF_PER_AC_IN) : null;
    var warn = function (t) { S.flags.push({ level: 'warn', text: t }); };
    var note = function (t) { S.flags.push({ level: 'note', text: t }); };
    var maxDraw = mv('cpv_drawdown_max_hr', 72);

    // Practices draining to this outlet.
    var multi = inp.outlets.length > 1;
    (inp.practices || []).forEach(function (p, i) {
      if (multi && (p.outlet || 0) !== R.k) return;
      var t = TR55.practiceType(p.type), d = p.detail || {};
      var dd = G.practiceDrawdown ? G.practiceDrawdown(d) : null;
      S.stored.push({ what: 'Practice ' + (i + 1) + ': ' + (t ? t.label : p.type), cf: p.volume || 0,
        inches: p.area > 0 ? (p.volume || 0) / (p.area * CF_PER_AC_IN) : null, over: 'its ' + f(p.area, 2) + ' ac',
        depthFt: d.depthFt || null, drawHr: dd ? dd.hr : null, drawEst: dd ? dd.est : false });
      if (dd && dd.hr > maxDraw + 0.05) warn('Practice ' + (i + 1) + ' drains in ' + (dd.est ? 'about ' : '') + f(dd.hr) + ' hr, longer than ' +
        f(maxDraw) + ' hr; it may still be full when the next storm comes.');
    });

    // Planned basin.
    var vol = ot.planVol || 0;
    if (vol > 0) {
      S.stored.push({ what: 'Detention basin (planned or existing)', cf: vol, inches: ac ? vol / (ac * CF_PER_AC_IN) : null, over: 'the outlet’s ' + f(ac, 2) + ' ac',
        depthFt: null, drawHr: ot.planDrawHr || null });
      if (p100 && vol > p100.vol.cubicFeet + (R.check.detain ? R.check.storms.filter(function (x) { return x.rp === '100-yr'; })[0].offVol : 0))
        note('The basin holds more than the 100-year runoff from this outlet (' + f(S.runoff100In, 2) + ' in); check the storage and the drainage area.');
      if (ot.planDrawHr > maxDraw + 0.05) warn('The basin drains in ' + f(ot.planDrawHr) + ' hr, longer than ' + f(maxDraw) + ' hr; it may still hold water when the next storm comes.');
      var total = (vol + (ot.planPoolCf || 0)) / ACFT, pool = (ot.planPoolCf || 0) / ACFT;
      var hMin = mv('dx_dam_permit_height_ft', 5), tSp = mv('dx_dam_permit_total_storage_acft', 50), tNo = mv('dx_dam_permit_total_storage_no_spillway_acft', 25),
        tPool = mv('dx_dam_permit_permanent_storage_acft', 18);
      var hasSpill = ot.planSpillCfs > 0;
      if (ot.planDamFt >= hMin && (total >= (hasSpill ? tSp : tNo) || pool >= tPool))
        warn('A DNR dam permit is needed: the embankment is ' + f(ot.planDamFt, 1) + ' ft tall and holds ' + f(total, 1) + ' ac-ft in all (' + f(pool, 1) + ' ac-ft of permanent pool). ' +
          '<a href="../../components/embankments/" target="_top">Embankments</a>');
      else if (!(ot.planDamFt > 0) && (total >= Math.min(tNo, tPool)))
        note('With ' + f(total, 1) + ' ac-ft of storage, check the DNR dam permit thresholds: an embankment ' + f(hMin) + ' ft or taller holding ' + f(tSp) + ' ac-ft with an emergency spillway, ' +
          f(tNo) + ' ac-ft without one, or ' + f(tPool) + ' ac-ft of permanent pool.');
    }

    // Overflow and the emergency spillway.
    var sYr = mv('aux_spillway_design_storm_yr', 500);
    if (S.p500 !== null) {
      if (ot.planSpillCfs > 0) {
        if (ot.planSpillCfs + 0.005 < S.p500) warn('The emergency spillway passes ' + f(ot.planSpillCfs, 1) + ' cfs, ' + f(S.p500 - ot.planSpillCfs, 1) + ' cfs short of the ' +
          sYr + '-year peak (' + f(S.p500, 1) + ' cfs; under committee review, C-039).');
      } else if (vol > 0) note('Size the emergency spillway for the ' + sYr + '-year peak, ' + f(S.p500, 1) + ' cfs (under committee review, C-039).');
    }
    S.stored.push({ what: 'Overflow route (no storage)', cf: null, inches: null, over: '', flow: S.p500 !== null ? S.p500 : S.p100 });

    if (inp.wetCheck) S.wet = G.wetRun(R);
    return S;
  };

  /** The safety section for the summary (collapsed; opens when something needs attention) or the report. */
  G.safetyHtml = function (inp, out, opts) {
    opts = opts || {};
    var outs = (out.outlets || []).filter(function (R) { return !R.empty && R.check; });
    if (!outs.length) return '';
    var multi = inp.outlets.length > 1, anyWarn = false;
    var cls = opts.report ? 'rp-t' : 'results-table gd-sum-table';
    var p = function (t) { return '<p class="' + (opts.report ? 'rp-p' : 'hint') + '">' + t + '</p>'; };
    var body = outs.map(function (R) {
      var S = G.safetyCheck(R, inp);
      if (!S) return '';
      if (S.flags.some(function (x) { return x.level === 'warn'; })) anyWarn = true;
      var h = multi ? (opts.report ? '<h3>' : '<h5>') + esc(R.name) + (opts.report ? '</h3>' : '</h5>') : '';
      h += '<table class="' + cls + ' gd-store"><thead><tr><th scope="col" class="td-left l">Where water is held</th><th scope="col">Volume (cf)</th>' +
        '<th scope="col">Watershed inches</th><th scope="col">Depth (ft)</th><th scope="col">Drains in (hr)</th></tr></thead><tbody>' +
        S.stored.map(function (s) {
          return '<tr><th scope="row" class="td-left l">' + esc(s.what) + (s.flow ? '<div class="' + (opts.report ? 'rp-n' : 'hint') + '">carries ' + f(s.flow, 1) + ' cfs' +
            (S.p500 !== null ? ' (500-year peak)' : ' (100-year peak)') + '</div>' : '') + '</th><td>' + (s.cf === null ? '—' : f(s.cf)) + '</td><td>' +
            (s.inches === null ? '—' : f(s.inches, 2) + '<div class="' + (opts.report ? 'rp-n' : 'hint') + '">over ' + s.over + '</div>') + '</td><td>' + (s.depthFt ? f(s.depthFt, 1) : '—') +
            '</td><td>' + (s.drawHr ? (s.drawEst ? 'about ' : '') + f(s.drawHr) : '—') + '</td></tr>';
        }).join('') + '</tbody></table>';
      var lines = [];
      if (S.runoff100In !== null) lines.push('100-year runoff from this outlet’s area: ' + f(S.runoff100In, 2) + ' in. Peaks with no detention: ' +
        f(S.p100, 1) + ' cfs (100-year)' + (S.p500 !== null ? ', ' + f(S.p500, 1) + ' cfs (500-year)' : '') + '.');
      lines.push('Count flood storage above any permanent pool and above the extended detention volume, which may still be full from an earlier storm.');
      if (S.wet) lines.push('<strong>Wet ground (proposed):</strong> the 100-year storm with the curve number raised for wet ground (' + f(S.wet.cn, 1) + ') peaks at ' +
        f(S.wet.qp, 1) + ' cfs and needs about ' + f(S.wet.store) + ' cf of detention, against ' + f(S.wet.base) + ' cf on average ground.');
      S.flags.forEach(function (x) { lines.push((x.level === 'warn' ? '<span class="row-diff-neg">' : '') + x.text + (x.level === 'warn' ? '</span>' : '')); });
      return h + (opts.report ? '<p class="rp-p">' + lines.join(' ') + '</p>' : '<ul class="gdo-notes">' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>');
    }).join('');
    var link = '<a href="../calculator-methods/#large-storms" target="_top">How this is checked</a>';
    if (opts.report) return '<h2>Large storms and safety</h2>' + body;
    return '<details class="gd-details" id="gd-safety-box"' + (anyWarn ? ' open' : '') + '><summary>Large storms and safety' + (anyWarn ? ' (needs attention)' : '') +
      '</summary>' + body + p(link) + '</details>';
  };

  /** Rows that every design gets in the construction and long-term checklist (conveyance, overflow, flood elevations, openings). */
  G.safetyChecklist = function (inp, out) {
    var outs = (out.outlets || []).filter(function (R) { return !R.empty && R.check; });
    if (!outs.length) return [];
    var multi = inp.outlets.length > 1;
    var peaks = outs.map(function (R) {
      var S = G.safetyCheck(R, inp);
      return S ? (multi ? R.name + ': ' : '') + f(S.p100, 1) + ' cfs (100-year)' + (S.p500 !== null ? ', ' + f(S.p500, 1) + ' cfs (500-year)' : '') : '';
    }).filter(Boolean).join('; ');
    var fb = V('structure_freeboard_100yr_ft', 1, 'ft'), fbF = V('structure_freeboard_floodplain_ft', 3, 'ft'), wsAc = V('usc_freeboard_watershed_ac', 80, 'ac');
    var rows = [];
    rows.push({ group: 'safety', credit: 'Conveyance into, out of and between practices', amount: 'Peak at each outlet with no detention: ' + peaks,
      before: 'Pipes, inlets and channels sized for their design storm (storm sewers: ' + raw('rain_return_storm_sewer_yr', '2 to 10 (5 most common)', 'yr') +
        '; overflow paths: the 100-year storm). Swales: bottom width (' + raw('pt_swale_bottom_width_ft', '4-8', 'ft') + '), depth and an overflow for flow above their capacity. ' +
        'Flow depth and speed safe where people walk or drive.',
      done: 'Pipes, inlets, swales and overflow paths built to the plan sizes and grades; inlets and outlets clear.',
      ongoing: 'Inlets, pipes and swales kept clear; swales not filled, regraded or blocked.',
      link: '<a href="../../components/hydraulics/" target="_top">Hydraulics</a>' });
    rows.push({ group: 'safety', credit: 'Overflow routes and easements', amount: 'Emergency spillway and overflow route for the ' + mv('aux_spillway_design_storm_yr', 500) + '-year peak (C-039)',
      before: 'Overflow route from each practice and basin to the street or stream shown on the plans, inside recorded drainage easements wide enough for the flow and for maintenance access. ' +
        'Emergency spillway armored if it flows in the ' + mv('dx_spillway_armor_storm_yr', 10) + '-year storm or a more frequent one; embankment crest ' + V('dam_freeboard_ft', 1, 'ft') +
        ' above the 100-year high water.',
      done: 'Easements recorded; spillway and overflow route built as shown.',
      ongoing: 'Route kept open: no fill or structures, such as sheds. Fences only with an agreement or the city’s approval. No plantings that block it.',
      link: '<a href="../../planning/principles/safety/" target="_top">Safety and access</a>' });
    rows.push({ group: 'safety', credit: 'Flood elevations', amount: 'Lowest openings at least ' + fb + ' above the 100-year high water',
      before: '100-year high water elevation computed at each basin, practice and along each overflow route. Lowest openings of new and neighboring buildings, including walkouts and ' +
        'window wells, at least ' + fb + ' above it (' + fbF + ' in a FEMA floodplain or where more than ' + wsAc + ' drains there); shown on the grading plan.',
      done: 'As-built survey confirms the high water elevations and the lowest openings.',
      ongoing: 'Grades next to buildings not lowered and flow paths not raised.',
      link: '<a href="../../planning/principles/larger-storms/" target="_top">Larger storms</a>' });
    rows.push({ group: 'safety', credit: 'Openings next to flow paths, lot by lot', amount: 'Window and egress wells, basement windows, walkout and garage doors',
      before: 'Subdivision plans: a minimum lowest opening elevation for each lot next to a flow path, swale, practice or basin, on the grading plan or plat. Each lot’s building permit ' +
        'plot plan: well rims, walkout and garage elevations at or above that minimum, and a curb, raised rim or wall above the drainage grade and flow depth (or grading away from the opening, or a berm) ' +
        'where an opening is near the flow path.',
      done: 'Foundation and final lot inspections confirm the elevations and well rims; the swale is not filled or regraded.',
      ongoing: 'Owners do not regrade swales or remove well curbs (HOA covenant or city ordinance).',
      link: '<a href="../../planning/principles/safety/#openings-next-to-flow-paths" target="_top">Openings next to flow paths</a>' });
    return rows;
  };
})();
