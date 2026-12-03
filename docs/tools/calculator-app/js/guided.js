/**
 * Guided design mode ("Design the site first").
 *
 * A six-step walk-through: Site -> Protect what's there -> Restore -> Reduce ->
 * Treat what's left -> Summary. It builds three ordinary scenarios from the
 * answers (existing condition, conventional, this design) and runs them through
 * the same engine and accounting as the advanced tab:
 *   TR55.Engine.calculateScenario, TR55.UI.applyRainfallFactors,
 *   TR55.UI.computeWQ (-> TR55.WQ.scenarioAccounting), TR55.UI.detentionCf.
 * No hydrology or sizing math lives here; this file only turns answers into
 * scenario inputs and shows the results. "Open in advanced view" writes the
 * same three scenarios into the scenario cards.
 */
window.TR55 = window.TR55 || {};
TR55.Guided = {
  step: 0,
  STEPS: ['Site', 'Protect what’s there', 'Restore', 'Reduce', 'Treat what’s left', 'Summary'],
  LAWN: 'Open space — Good (grass >75%)',
  MEADOW: 'Meadow (continuous grass)',
  PAVED: 'Impervious (paved, roofs)',
  _last: null,
  _ready: false
};

(function () {
  'use strict';
  var G = TR55.Guided;
  var $ = function (id) { return document.getElementById(id); };
  var f = function (n, d) { return TR55.UI.formatNum(n, d || 0); };
  var num = function (id) { var el = $(id); var v = el ? parseFloat(el.value) : NaN; return v > 0 ? v : 0; };
  var int = function (id) { var el = $(id); var v = el ? parseInt(el.value, 10) : NaN; return v > 0 ? v : 0; };
  var link = function (href, text) { return '<a href="' + href + '" target="_top">' + text + '</a>'; };
  var PROPOSED = '<span class="proposed-tag">proposed</span>';

  // -------------------------------------------------------------------------
  // Set-up
  // -------------------------------------------------------------------------
  G.init = function () {
    var root = $('tab-guided');
    if (!root) return;

    // Select lists from the shared tables.
    $('gd-hsg').innerHTML = TR55.HSG_LIST.map(function (g) {
      return '<option value="' + g + '"' + (g === 'B' ? ' selected' : '') + '>' + TR55.HSG_LABEL[g] + '</option>';
    }).join('');
    var natural = TR55.COVER_GROUPS['Agricultural / Natural'];
    $('gd-existing').innerHTML = natural.map(function (c) {
      return '<option value="' + c + '"' + (c === 'Cultivated — Straight row, good' ? ' selected' : '') + '>' + c + '</option>';
    }).join('');
    var sizes = TR55.TREE_SIZES.map(function (z) {
      return '<option value="' + z.key + '"' + (z.key === 'medium' ? ' selected' : '') + '>' + z.label + '</option>';
    }).join('');
    $('gd-tree-decid-size').innerHTML = sizes;
    $('gd-tree-ever-size').innerHTML = sizes;
    var om = '';
    for (var i = 1; i <= 8; i++) om += '<option value="' + i + '">' + i + '%</option>';
    $('gd-om').innerHTML = om;
    $('gd-om').value = String(Math.round(TR55.CONFIG.topsoil.somPercent));
    $('gd-practices-wrap').innerHTML = TR55.UI.practicesTableHtml('gd');

    // Rainfall: start from the calculator's central Iowa depths; the county list
    // is added when it loads (main.js -> addCounties).
    $('gd-county').addEventListener('change', function () {
      var adv = $('rain-county');
      if (adv) {
        if (!Array.prototype.some.call(adv.options, function (o) { return o.value === $('gd-county').value; })) return;
        adv.value = $('gd-county').value;
        adv.dispatchEvent(new Event('change'));
      }
      G.update();
    });
    $('gd-county').value = '__builtin';
    $('gd-county').dispatchEvent(new Event('change'));

    // Organic matter is a shared setting (also on the Assumptions tab).
    $('gd-om').addEventListener('change', function () {
      TR55.CONFIG.topsoil.somPercent = parseInt($('gd-om').value, 10);
      TR55.UI.buildAssumptionsPanel();
    });

    // Live updates from any input in the guided tab.
    root.addEventListener('input', function () { G.update(); });
    root.addEventListener('change', function () { G.update(); });
    root.addEventListener('click', function (ev) {
      if (ev.target.closest('.btn-remove')) setTimeout(G.update, 0);
    });

    // Stepper and navigation (all real buttons, so keyboard users get Tab/Enter/Space).
    root.querySelectorAll('.gd-step-btn').forEach(function (b) {
      b.addEventListener('click', function () { G.go(parseInt(b.dataset.step, 10), true); });
    });
    $('gd-back').addEventListener('click', function () { G.go(G.step - 1, true); });
    $('gd-next').addEventListener('click', function () { G.go(G.step + 1, true); });

    $('gd-sqr-all').addEventListener('click', function () {
      var L = G.landUse(G.read());
      $('gd-sqr-ac').value = +(L.lawn).toFixed(2);
      G.update();
    });
    $('gd-add-practice').addEventListener('click', function () { TR55.UI.addPractice('gd'); G.update(); });
    $('gd-add-suggested').addEventListener('click', G.addSuggested);
    $('gd-change-methods').addEventListener('click', function () {
      document.querySelector('[data-tab="tab-input"]').click();
      var mc = $('methods-container');
      if (mc) mc.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('gd-print').addEventListener('click', G.print);
    $('gd-open-adv').addEventListener('click', G.openAdvanced);

    G._ready = true;
    G.go(0, false);
  };

  // Add the county list once the rainfall data loads.
  G.addCounties = function (counties) {
    var sel = $('gd-county');
    if (!sel || !counties) return;
    var grp = document.createElement('optgroup');
    grp.label = 'Iowa counties (NOAA Atlas 14)';
    counties.forEach(function (c) {
      var o = document.createElement('option');
      o.value = c.county; o.textContent = c.county + ' County';
      grp.appendChild(o);
    });
    sel.appendChild(grp);
  };

  G.go = function (n, focus) {
    n = Math.max(0, Math.min(G.STEPS.length - 1, n));
    G.step = n;
    document.querySelectorAll('#tab-guided .gd-step').forEach(function (s) {
      s.hidden = parseInt(s.dataset.step, 10) !== n;
    });
    document.querySelectorAll('#tab-guided .gd-step-btn').forEach(function (b) {
      var k = parseInt(b.dataset.step, 10);
      if (k === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('done', k < n);
    });
    $('gd-progress').textContent = 'Step ' + (n + 1) + ' of ' + G.STEPS.length + ': ' + G.STEPS[n];
    $('gd-progress-bar').style.width = ((n + 1) / G.STEPS.length * 100) + '%';
    $('gd-back').disabled = n === 0;
    $('gd-next').hidden = n === G.STEPS.length - 1;
    $('gd-next').innerHTML = n === G.STEPS.length - 2 ? 'See the summary &rarr;' : 'Next &rarr;';
    G.update();
    if (focus) {
      var h = document.querySelector('#tab-guided .gd-step[data-step="' + n + '"] h3');
      if (h) h.focus();
    }
  };

  G.refresh = function () { if (G._ready) G.update(); };

  // -------------------------------------------------------------------------
  // Inputs
  // -------------------------------------------------------------------------
  G.read = function () {
    return {
      name: ($('gd-name').value || '').trim(),
      area: num('gd-area'),
      hsg: $('gd-hsg').value,
      existing: $('gd-existing').value,
      impAc: num('gd-imp'),
      tcPre: num('gd-tc-pre'),
      tcPost: num('gd-tc-post'),
      woodsAc: num('gd-woods'),
      woodsCond: $('gd-woods-cond').value,
      tsi: $('gd-tsi').checked,
      prairieAc: num('gd-prairie'),
      wetlandAc: num('gd-wetland'),
      bufferAc: num('gd-buffer'),
      sqrAc: num('gd-sqr-ac'),
      sqrDepth: $('gd-sqr-depth').value,
      prairieConvAc: num('gd-prairie-conv'),
      newDecid: int('gd-tree-decid'),
      newEver: int('gd-tree-ever'),
      sizeDecid: $('gd-tree-decid-size').value,
      sizeEver: $('gd-tree-ever-size').value,
      preservedTrees: int('gd-tree-pres'),
      discSf: num('gd-disc-sf'),
      discRecvAc: num('gd-disc-recv'),
      discOk: $('gd-disc-ok').checked,
      rwhCf: num('gd-rwh-cf'),
      rwhRoofSf: num('gd-rwh-roof'),
      practices: TR55.UI.readPractices('gd'),
      rainfall: TR55.UI.readRainfall(),
      stormType: $('storm-type') ? $('storm-type').value : 'II'
    };
  };

  /** Split the site into the areas each scenario needs; flags over-allocation. */
  G.landUse = function (inp) {
    var A = inp.area;
    var protectedAc = inp.woodsAc + inp.prairieAc + inp.wetlandAc + inp.bufferAc;
    var warn = [];
    if (protectedAc > A + 1e-9) warn.push('The natural areas kept (' + f(protectedAc, 2) + ' ac) are larger than the site.');
    var D = Math.max(0, A - protectedAc);
    var imp = Math.min(inp.impAc, D);
    if (inp.impAc > D + 1e-9) warn.push('Roofs and pavement (' + f(inp.impAc, 2) + ' ac) do not fit in the developed area (' +
      f(D, 2) + ' ac); only ' + f(imp, 2) + ' ac is used.');
    var openDev = D - imp;
    var pc = Math.min(inp.prairieConvAc, openDev);
    if (inp.prairieConvAc > openDev + 1e-9) warn.push('Prairie conversion is larger than the lawn and open space left (' + f(openDev, 2) + ' ac).');
    var lawn = openDev - pc;
    var sqr = inp.sqrDepth === 'None' ? 0 : Math.min(inp.sqrAc, lawn);
    if (inp.sqrDepth !== 'None' && inp.sqrAc > lawn + 1e-9) warn.push('Restored area is larger than the lawn and open space (' + f(lawn, 2) + ' ac); ' + f(sqr, 2) + ' ac is used.');
    var recv = Math.min(inp.discRecvAc, sqr);
    if (inp.discSf > 0 && inp.discRecvAc > sqr + 1e-9) warn.push('The receiving lawn (' + f(inp.discRecvAc, 2) + ' ac) is larger than the restored lawn (' + f(sqr, 2) + ' ac); ' + f(recv, 2) + ' ac is used.');
    var discImpSf = Math.min(inp.discSf, imp * 43560);
    if (inp.discSf > imp * 43560 + 1) warn.push('Disconnected roofs and pavement are more than the total roofs and pavement.');
    if (inp.rwhCf > 0 && !(inp.rwhRoofSf > 0)) warn.push('Enter the roof area that drains to the rainwater tank, or the reuse volume is not counted.');
    if (inp.rwhRoofSf + discImpSf > imp * 43560 + 1) warn.push('Roof draining to the tank plus disconnected area is more than the total roofs and pavement; do not count the same roof twice.');
    return { A: A, protectedAc: protectedAc, D: D, imp: imp, openDev: openDev, pc: pc, lawn: lawn, sqr: sqr,
             recv: recv, discImpSf: discImpSf, warn: warn };
  };

  // One sub-area, with its curve number filled exactly as the advanced tab fills it.
  function sub(cover, area, hsg, restoration, decompacted) {
    var r = TR55.BMP.rowCN(cover, hsg, restoration, decompacted);
    return { coverType: cover, area: area, cn: r.cn, baseHSG: hsg, restoration: restoration, decompacted: decompacted };
  }

  /**
   * Build the three scenarios (pre-development, conventional, this design) as
   * ordinary scenario params, the same shape TR55.UI.readScenarioParams returns.
   */
  G.build = function (inp) {
    var L = G.landUse(inp);
    var h = inp.hsg;
    var basis = (TR55.CONFIG.jurisdiction && TR55.CONFIG.jurisdiction.openSpaceConditionBasis) || 'credit';
    // Lawn that is not restored is compacted: one soil group worse under the curve
    // number credit method (the calculator's way); the TR-55 condition method
    // already counts it as "poor", so no extra penalty there.
    var compactedOk = basis !== 'credit';
    var woodsNow = 'Woods — ' + inp.woodsCond;
    var woodsAfter = inp.tsi ? 'Woods — Good' : woodsNow;
    var keep = function (arr) { return arr.filter(function (s) { return s.area > 1e-9; }); };
    var common = function (tcMin) {
      return { tcSegments: [], tcOverride: tcMin > 0 ? tcMin / 60 : null, stormType: inp.stormType,
               rainfall: JSON.parse(JSON.stringify(inp.rainfall)), recordStorm: null, pctPondSwamp: 0 };
    };
    var withArea = function (p) { p.totalArea = p.subareas.reduce(function (a, s) { return a + s.area; }, 0); return p; };
    var none = { newDeciduous: 0, newEvergreen: 0, sizeDeciduous: 'medium', sizeEvergreen: 'medium',
                 preservedTrees: 0, disconnect: null, practices: [] };
    var extend = function (a, b) { for (var k in b) a[k] = b[k]; return a; };

    var pre = withArea(extend(extend(common(inp.tcPre), none), { subareas: keep([
      sub(woodsNow, inp.woodsAc, h, 'None', true),
      sub(G.MEADOW, inp.prairieAc, h, 'None', true),
      sub(G.MEADOW, inp.wetlandAc, h, 'None', true),
      sub(G.MEADOW, inp.bufferAc, h, 'None', true),
      sub(inp.existing, L.D, h, 'None', true)
    ]) }));

    var conv = withArea(extend(extend(common(inp.tcPost), none), { subareas: keep([
      sub(G.PAVED, L.imp, h, 'None', true),
      sub(G.LAWN, L.A - L.imp, h, 'None', compactedOk)
    ]) }));

    var practices = [];
    if (inp.rwhCf > 0 && inp.rwhRoofSf > 0) {
      practices.push({ row: 1, type: 'rwh', area: inp.rwhRoofSf / 43560, impPct: 100, volume: inp.rwhCf,
                       retains: true, drainsTo: -1, guidedReuse: true });
    }
    var off = practices.length;
    (inp.practices || []).forEach(function (p) {
      var c = extend({}, p);
      c.row = (p.row || 0) + off;
      c.drainsTo = p.drainsTo >= 0 ? p.drainsTo + off : -1;
      practices.push(c);
    });

    var design = withArea(extend(common(inp.tcPost), {
      subareas: keep([
        sub(G.PAVED, L.imp, h, 'None', true),
        sub(G.LAWN, L.sqr, h, inp.sqrDepth, true),
        sub(G.LAWN, L.lawn - L.sqr, h, 'None', compactedOk),
        sub(G.MEADOW, L.pc, h, 'None', true),
        sub(woodsAfter, inp.woodsAc, h, 'None', true),
        sub(G.MEADOW, inp.prairieAc, h, 'None', true),
        sub(G.MEADOW, inp.wetlandAc, h, 'None', true),
        sub(G.MEADOW, inp.bufferAc, h, 'None', true)
      ]),
      newDeciduous: inp.newDecid, newEvergreen: inp.newEver,
      sizeDeciduous: inp.sizeDecid || 'medium', sizeEvergreen: inp.sizeEver || 'medium',
      preservedTrees: inp.preservedTrees,
      disconnect: (L.discImpSf > 0 && L.recv > 0) ? { impSf: L.discImpSf, receivingAc: L.recv,
        restoration: inp.sqrDepth, meetsLimits: !!inp.discOk } : null,
      practices: practices
    }));

    return { land: L, pre: pre, conv: conv, design: design };
  };

  /** Fast accounting for the tally bar (no hydrology). */
  G.accounting = function (inp) {
    var b = G.build(inp);
    return {
      built: b,
      conv: TR55.WQ.scenarioAccounting(b.conv, false),
      design: TR55.WQ.scenarioAccounting(b.design, false)
    };
  };

  /**
   * Full run: the three scenarios through the same pipeline as Calculate & Compare
   * on the advanced tab. Returns { built, entries: [pre, conv, design] }.
   */
  G.compute = function (inp) {
    var b = G.build(inp);
    var metas = TR55.UI.SCENARIOS;
    var entries = [
      { meta: metas[0], params: b.pre, name: 'Existing', res: null },
      { meta: metas[1], params: b.conv, name: 'Conventional', res: null },
      { meta: metas[2], params: b.design, name: 'This design', res: null }
    ];
    TR55.UI.applyRainfallFactors(entries);
    entries.forEach(function (e) {
      if (e.params.subareas.length && e.params.tcOverride) e.res = TR55.Engine.calculateScenario(e.params);
    });
    TR55.UI.computeWQ(entries);
    return { built: b, entries: entries };
  };

  // -------------------------------------------------------------------------
  // Rendering
  // -------------------------------------------------------------------------
  G.update = function () {
    if (!G._ready) return;
    var inp = G.read();
    var a = G.accounting(inp);
    G._last = { inp: inp, acc: a };
    renderMethods();
    renderTally(inp, a);
    renderStep1(inp, a);
    renderStep2(inp, a);
    renderStep3(inp, a);
    renderStep4(inp, a);
    renderStep5(inp, a);
    if (G.step === G.STEPS.length - 1) renderSummary(inp);
  };

  function renderMethods() {
    var c = TR55.CONFIG, m = c.methods;
    var vol = m.volumeRule === 'original' ? 'calculator’s original volume method'
      : 'ISWMM 3.01 (Rev ' + TR55.WQ.iswmmRevDepth() + ' in)';
    var soil = c.jurisdiction.openSpaceConditionBasis === 'condition' ? 'TR-55 condition curve numbers' : 'curve number credit for soil restoration';
    var tree = m.treeMethod === 'canopy' ? '7.04 canopy tree credit' : 'flat tree credit';
    var store = (m.soilStorageCredit || 'routed') === 'all' ? 'all surplus soil storage credited' : 'soil storage credited only where runoff is routed onto it';
    $('gd-methods').textContent = vol + '; ' + soil + '; ' + tree + '; ' + store + '.';
    var canopy = m.treeMethod === 'canopy';
    document.querySelectorAll('#tab-guided .gd-tree-size').forEach(function (g) { g.hidden = !canopy; });
    var tp = c.treePlanting;
    $('gd-tree-hint').innerHTML = (canopy
      ? '7.04 canopy method: ' + tp.deciduousIcIn + ' in (deciduous) or ' + tp.coniferIcIn + ' in (conifer) &times; mature canopy area. Count only trees within 20 ft of roofs or pavement.'
      : 'Flat credit ' + PROPOSED + ': ' + tp.deciduousVolumeCf + ' cf per deciduous, ' + tp.evergreenVolumeCf + ' cf per evergreen.') +
      ' Preserved trees: ' + tp.preservedVolumeCf + ' cf each ' + PROPOSED + '. Do not count trees inside a kept natural area. ' +
      link('../../site-design/trees/#what-it-earns', 'Tree credits');
  }

  function renderTally(inp, a) {
    var conv = a.conv.acct, des = a.design.acct, sv = a.design.savings;
    var was = conv.wqvRequired;
    var left = des.stillNeeded;
    var afterSD = sv.practiceNeedWith;
    var ok = inp.area > 0;
    $('gd-t-wqv').textContent = ok ? f(left) + ' cf' : '—';
    $('gd-t-wqv-was').textContent = ok ? '(was ' + f(was) + ' cf with conventional development)' : 'Enter the site area to start.';
    var revWas = conv.revRequired;
    var revLeft = Math.max(0, des.revRequired - des.retainedCf);
    $('gd-t-rev').textContent = ok ? f(revLeft) + ' cf' : '—';
    $('gd-t-rev-was').textContent = ok ? '(was ' + f(revWas) + ' cf)' : '';
    var pSD = was > 0 ? Math.max(0, (was - afterSD) / was * 100) : 0;
    var pPr = was > 0 ? Math.max(0, (afterSD - left) / was * 100) : 0;
    $('gd-bar-sd').style.width = Math.min(100, pSD) + '%';
    $('gd-bar-pr').style.width = Math.min(100 - Math.min(100, pSD), pPr) + '%';
    $('gd-bar-wrap').setAttribute('aria-valuenow', String(Math.round(pSD + pPr)));
    $('gd-bar-wrap').setAttribute('aria-valuetext', Math.round(pSD) + '% handled by site design, ' + Math.round(pPr) + '% by practices');
    $('gd-t-split').textContent = ok
      ? 'Handled by site design ' + Math.round(pSD) + '%' + (pPr > 0.5 ? ', by practices ' + Math.round(pPr) + '%' : '') +
        (des.wqvMet ? '. Water quality volume met.' : '.')
      : '';
  }

  function warnHtml(list) {
    return list.map(function (w) { return '<div class="practice-warn">' + w + '</div>'; }).join('');
  }

  function renderStep1(inp, a) {
    var L = a.built.land;
    var r = inp.rainfall;
    $('gd-rain-text').innerHTML = '24-hour rainfall: 1-yr ' + f(r['1-yr'], 2) + ' in, 10-yr ' + f(r['10-yr'], 2) +
      ' in, 100-yr ' + f(r['100-yr'], 2) + ' in. Edit depths or the storm shape on the Advanced tab.';
    $('gd-imp-pct').textContent = inp.area > 0
      ? '= ' + f(inp.impAc / inp.area * 100, 0) + '% of the site' + (L.D > 0 && L.D < inp.area ? ', ' + f(L.imp / L.D * 100, 0) + '% of the developed area' : '') +
        ' (' + f(inp.impAc * 43560) + ' sf)'
      : '';
    var miss = [];
    if (!(inp.area > 0)) miss.push('total site area');
    if (!(inp.tcPre > 0) || !(inp.tcPost > 0)) miss.push('times of concentration');
    $('gd-s1-note').innerHTML = miss.length ? '<div class="practice-warn">Still needed: ' + miss.join(', ') + '.</div>' : '';
  }

  function renderStep2(inp, a) {
    var L = a.built.land;
    var minA = TR55.Manual.valueText('sd_na_min_area_ac', 0.25, 'ac');
    var minW = TR55.Manual.valueText('sd_na_min_width_ft', 35, 'ft');
    $('gd-na-conditions').innerHTML = 'To earn credit ' + PROPOSED + ': at least ' + minA + ' and ' + minW +
      ' wide; held in an easement, outlot or deed restriction; fenced before grading; management plan for restored areas and ' +
      'timber stand improvement. ' + link('../../site-design/natural-areas/#conditions-to-earn-the-credit', 'Credit conditions');
    var kept = L.protectedAc;
    var html = '';
    if (inp.area > 0) {
      html += '<p class="gd-live">Kept out of grading: <strong>' + f(kept, 2) + ' ac</strong>. Developed area: <strong>' +
        f(L.D, 2) + ' ac</strong> (roofs and pavement ' + f(L.imp, 2) + ' ac, lawn and open space ' + f(L.openDev, 2) + ' ac).';
      if (kept > 0) {
        // What keeping them is worth: the same plan with these acres graded to unrestored lawn.
        var g = {}; for (var k in inp) g[k] = inp[k];
        g.woodsAc = g.prairieAc = g.wetlandAc = g.bufferAc = 0;
        var graded = TR55.WQ.siteAccounting(G.build(g).design, 0, []);
        var asIs = TR55.WQ.siteAccounting(a.built.design, 0, []);
        html += ' Keeping them out of grading lowers the water quality volume by about <strong>' +
          f(graded.wqvRequired - asIs.wqvRequired) + ' cf</strong> and the recharge volume by about <strong>' +
          f(graded.revRequired - asIs.revRequired) + ' cf</strong>, compared with grading them to lawn.';
      }
      html += '</p>';
    }
    $('gd-s2-live').innerHTML = html + warnHtml(L.warn.filter(function (w) { return /natural areas|fit in the developed/.test(w); }));
    $('gd-tsi-hint').innerHTML = 'Credited as good condition once a forester confirms the criteria (invasive woody cover at most ' +
      TR55.Manual.valueText('sd_tsi_invasive_max_pct', 10, '%') + ', ground cover at least ' +
      TR55.Manual.valueText('sd_tsi_ground_cover_min_pct', 50, '%') + '). ' + PROPOSED + ' ' +
      link('../../site-design/natural-areas/#restoring-woods-timber-stand-improvement', 'Timber stand improvement');
  }

  function renderStep3(inp, a) {
    var L = a.built.land;
    var c = TR55.CONFIG;
    $('gd-lawn-avail').textContent = inp.area > 0 ? 'Lawn and open space available: ' + f(L.lawn, 2) + ' ac.' : '';
    var t = c.topsoil;
    var per = TR55.WQ.topsoilCapacityPerInch();
    var depth = t.sqrDepthInches[inp.sqrDepth] || 0;
    var store = per * depth;
    var html = '';
    if (inp.sqrDepth !== 'None' && L.sqr > 0) {
      html += 'Restored lawn counts as pervious instead of ' + c.waterQuality.unrestoredOpenSpacePct + '% impervious. ' +
        'Its topsoil stores ' + f(store, 2) + ' in (' + f(per, 2) + ' in per inch at ' + t.somPercent + '% organic matter)' +
        (store > t.directRainfallInches
          ? ', ' + f(store - t.directRainfallInches, 2) + ' in more than the ' + t.directRainfallInches + ' in that falls on it: room for runoff from roofs or pavement (step 4).'
          : ', no more than the ' + t.directRainfallInches + ' in that falls on it, so it cannot take runoff from roofs or pavement. 8 in of topsoil is strongly recommended.');
    } else if (L.lawn > 0) {
      html += 'Lawn that is not restored counts as ' + c.waterQuality.unrestoredOpenSpacePct + '% impervious in the water quality and recharge volumes.';
    }
    var cw = a.conv.acct.wqvRequired, dw = a.design.acct.wqvRequired;
    if (cw - dw > 0.5) {
      html += ' With steps 2 and 3, the water quality volume is <strong>' + f(cw - dw) + ' cf (' + f((cw - dw) / cw * 100) +
        '%) lower</strong> than conventional development.';
    }
    $('gd-s3-live').innerHTML = (html ? '<p class="gd-live">' + html + '</p>' : '') +
      warnHtml(L.warn.filter(function (w) { return /Prairie conversion|Restored area/.test(w); }));
  }

  function renderStep4(inp, a) {
    var L = a.built.land;
    var c = TR55.CONFIG;
    $('gd-disc-ac').textContent = inp.discSf > 0 ? '= ' + f(inp.discSf / 43560, 2) + ' ac' : '';
    $('gd-disc-limits').innerHTML =
      '<li>Receiving area is restored lawn (step 3) with sheet flow across it; slope ' +
        TR55.Manual.valueText('sqr_adjacent_max_slope_pct', 6, '%') + ' or less; graded away from buildings.</li>' +
      '<li>No more than ' + TR55.Manual.valueText('sd_disc_roof_max_sf_per_downspout', 1000, 'sf') + ' of roof per downspout, released at least ' +
        TR55.Manual.valueText('sd_disc_foundation_offset_ft', 5, 'ft') + ' from the foundation, with at least ' +
        TR55.Manual.valueText('sd_disc_min_flow_length_ft', 25, 'ft') + ' of pervious flow path.</li>' +
      '<li>Pavement edges: paved flow length ' + TR55.Manual.valueText('strip_max_paved_flow_ft', 60, 'ft') + ' or less; receiving strip at least ' +
        TR55.Manual.valueText('strip_min_length_ft', 10, 'ft') + ' long and half the paved flow length.</li>' +
      '<li>Never across walks, drives, steps or parking stalls (winter ice). No snow storage on the receiving area.</li>';
    var d = a.design.soil.disc;
    var html = '';
    if (inp.discSf > 0) {
      if (!(L.sqr > 0) || inp.sqrDepth === 'None') {
        html += '<div class="practice-warn">Restore the lawn first (step 3): disconnection is credited only onto restored soil.</div>';
      } else if (!(inp.discRecvAc > 0)) {
        html += '<div class="practice-warn">Enter the restored lawn area the runoff crosses.</div>';
      } else if ((c.methods.soilStorageCredit || 'routed') === 'all') {
        html += '<p class="gd-live">Soil storage method is &ldquo;all surplus storage&rdquo;, so restored soil is already credited in full and ' +
          'this entry is not used. Change it under Methods.</p>';
      } else if (d && !d.meetsLimits) {
        html += '<div class="practice-warn">Not credited: tick the box once the layout meets the limits above.</div>';
      } else if (d) {
        html += '<p class="gd-live">' + f(d.receivingAc, 2) + ' ac of lawn with ' + f(d.excessIn, 2) + ' in of spare storage can take up to <strong>' +
          f(d.maxImpSf) + ' sf</strong> of roofs and pavement. ' +
          (d.fullyTreated
            ? 'Your ' + f(d.impSf) + ' sf is within that: its water quality volume (' + f(d.heldWqvCf) + ' cf) and recharge volume (' +
              f(d.heldRevCf) + ' cf) are held in the soil.'
            : 'Your ' + f(d.impSf) + ' sf is more than that: the soil holds ' + f(d.heldWqvCf) + ' cf of its ' + f(d.impWqvCf) +
              ' cf water quality volume; the rest goes to practices. Add receiving lawn or disconnect less.') + '</p>';
      }
    }
    $('gd-disc-result').innerHTML = html + warnHtml(L.warn.filter(function (w) { return /receiving lawn|Disconnected|tank|same roof/.test(w); }));
  }

  function renderStep5(inp, a) {
    var des = a.design.acct, sv = a.design.savings;
    var afterSD = sv.practiceNeedWith;
    var revAfterSD = Math.max(0, sv.withSD.revRequired - sv.withSD.retainedCf);
    $('gd-s5-left').innerHTML = inp.area > 0
      ? 'After site design, practices must treat <strong>' + f(afterSD) + ' cf</strong> of water quality volume and keep <strong>' +
        f(revAfterSD) + ' cf</strong> of recharge volume (soak in or reuse). If they keep the full recharge volume, the water quality volume is met.'
      : 'Enter the site in step 1.';
    var left = des.stillNeeded;
    var sugg = '';
    if (left > 0.5) {
      // Rough planning footprints (storage depths are illustrative, as in the manual's worked example).
      sugg = 'Rough sizes for the ' + f(left) + ' cf still to treat: bioretention about <strong>' + f(left / 1.5) +
        ' sf</strong> (1.5 ft of storage in ponding, media and stone); infiltration trench about <strong>' + f(left / (3 * 0.4)) +
        ' sf</strong> (3 ft of stone at 40% voids); wet pond with a permanent pool of about <strong>' + f(left) + ' cf</strong>. ' +
        'Planning only; size each practice with its ' + link('../../filtration/bioretention/', 'manual page') + '.';
      $('gd-add-suggested').hidden = false;
    } else {
      sugg = des.wqvMet && inp.area > 0 ? '<span class="row-diff">Water quality volume met.</span>' : '';
      $('gd-add-suggested').hidden = true;
    }
    $('gd-suggest').innerHTML = sugg;
    var off = des.practices.filter(function (r) { return r.guidedReuse; }).length;
    var html = '';
    if (des.practices.length) {
      html += '<p class="gd-live">Practices treat <strong>' + f(des.treatedByPractices) + ' cf</strong>' +
        (des.practicesRetainedCf > 0 ? ' and keep ' + f(des.practicesRetainedCf) + ' cf toward the recharge volume' : '') +
        (des.metByRetention > 0 ? '; the full recharge volume is kept, which meets the rest of the water quality volume' : '') +
        '. Still to treat: <strong>' + f(left) + ' cf</strong>.</p>';
      des.practices.forEach(function (r) {
        if (r.guidedReuse) return;
        var notes = [];
        if (r.capped) notes.push('pretreatment credit capped at ' + TR55.CONFIG.methods.pretreatCapPct + '% of its WQv');
        if (r.belowMin) notes.push('treats less than ' + TR55.CONFIG.methods.minTreatmentPct + '% of its WQv (IDALS spreadsheet rule, under review)');
        if (notes.length) html += '<div class="practice-warn">Practice ' + (r.row - off) + ' (' + r.label + '): ' + notes.join('; ') + '.</div>';
      });
    }
    html += warnHtml(des.warnings);
    $('gd-prac-result').innerHTML = html;
  }

  // Add a bioretention row sized for what is left, draining the developed area.
  G.addSuggested = function () {
    var last = G._last;
    if (!last) return;
    var L = last.acc.built.land, des = last.acc.design.acct;
    var left = Math.round(des.stillNeeded / 10) * 10;
    if (!(left > 0)) return;
    var impDev = L.D > 0 ? Math.min(100, des.effImpPct * L.A / L.D) : des.effImpPct;
    TR55.UI.addPractice('gd', { type: 'bioretention', area: +L.D.toFixed(2), impPct: Math.round(impDev), volume: left, retains: false });
    G.update();
  };

  // -------------------------------------------------------------------------
  // Summary
  // -------------------------------------------------------------------------
  function pctChange(a, b) { return a > 0 ? (b - a) / a * 100 : 0; }

  function renderSummary(inp) {
    var box = $('gd-summary');
    if (!(inp.area > 0) || !(inp.tcPre > 0) || !(inp.tcPost > 0)) {
      box.innerHTML = '<p class="practice-warn">Enter the site area and the times of concentration in step 1 to see the summary.</p>';
      return;
    }
    var out = G.compute(inp);
    G._lastRun = out;
    var pre = out.entries[0], conv = out.entries[1], des = out.entries[2];
    if (!pre.res || !conv.res || !des.res) { box.innerHTML = '<p class="practice-warn">Not enough inputs to run the storms.</p>'; return; }
    var cA = conv.acct, dA = des.acct;
    var needC = conv.savings.practiceNeedWith, needD = des.savings.practiceNeedWith;
    var revC = Math.max(0, cA.revRequired - cA.retainedCf);
    var revD = Math.max(0, des.savings.withSD.revRequired - des.savings.withSD.retainedCf);
    var saved = needC - needD, savedPct = needC > 0 ? saved / needC * 100 : 0;

    var sentence = saved > 0.5
      ? 'Site design measures reduced the volume your practices must treat by <strong>' + f(savedPct) + '% (' + f(saved) + ' cf)</strong>' +
        (revC - revD > 0.5 ? ', and the recharge volume still to keep by ' + f(pctChange(revC, revD) * -1) + '% (' + f(revC - revD) + ' cf)' : '') + '.'
      : 'No site design measures entered yet, so practices must treat the same volume as conventional development.';
    var p10c = conv.res.periods['10-yr'], p10d = des.res.periods['10-yr'];
    if (p10c && p10d && p10c.qp > 0) {
      var dq = pctChange(p10c.qp, p10d.qp);
      if (Math.abs(dq) >= 0.5) sentence += ' The 10-year peak flow is ' + f(Math.abs(dq)) + '% ' + (dq < 0 ? 'lower' : 'higher') + ' than conventional.';
    }

    var rows = [];
    var row = function (label, e, c, d, dec, unit, lowerIsBetter, note) {
      var ch = '';
      if (c !== null && d !== null && isFinite(c) && isFinite(d)) {
        var diff = d - c;
        var p = c !== 0 ? diff / c * 100 : 0;
        var good = lowerIsBetter ? diff < 0 : diff > 0;
        ch = Math.abs(diff) < Math.pow(10, -dec) / 2 ? '<span class="hint">same</span>'
          : '<span class="' + (good ? 'row-diff' : 'row-diff-neg') + '">' + (diff > 0 ? '+' : '−') + f(Math.abs(diff), dec) + unit +
            (c !== 0 ? ' (' + (p > 0 ? '+' : '−') + f(Math.abs(p)) + '%)' : '') + '</span>';
      }
      var cell = function (v) { return v === null ? '<span class="hint">—</span>' : f(v, dec) + unit; };
      rows.push('<tr><th scope="row" class="td-left">' + label + (note ? '<div class="hint">' + note + '</div>' : '') + '</th>' +
        '<td>' + cell(e) + '</td><td>' + cell(c) + '</td><td><strong>' + cell(d) + '</strong></td><td>' + ch + '</td></tr>');
    };
    var per = function (e, rp, k) { var p = e.res.periods[rp]; return p ? (k === 'vol' ? p.vol.cubicFeet : p[k]) : null; };
    var det = function (e, rp) { return TR55.UI.detentionCf(e, pre.res.periods[rp], rp); };

    rows.push('<tr class="gd-group"><th colspan="5" class="td-left">Small storms: water quality and recharge</th></tr>');
    row('Water quality volume (WQv)', null, cA.wqvRequired, dA.wqvRequired, 0, ' cf', true, f(cA.effImpPct) + '% vs ' + f(dA.effImpPct) + '% effective impervious');
    row('Recharge volume (Rev)', null, cA.revRequired, dA.revRequired, 0, ' cf', true);
    row('Volume practices must treat', null, needC, needD, 0, ' cf', true, 'WQv left after site design');
    row('Recharge volume practices must keep', null, revC, revD, 0, ' cf', true);
    if (dA.practices.length) row('Still to treat after your practices', null, needC, dA.stillNeeded, 0, ' cf', true, 'conventional has no practices entered');
    rows.push('<tr class="gd-group"><th colspan="5" class="td-left">Larger storms: runoff and peak flow</th></tr>');
    row('Curve number', pre.res.CN, conv.res.CN, des.res.CN, 1, '', true);
    row('1-year runoff volume', per(pre, '1-yr', 'vol'), per(conv, '1-yr', 'vol'), per(des, '1-yr', 'vol'), 0, ' cf', true,
      f(per(conv, '1-yr', 'P'), 2) + ' in of rain');
    row('1-year peak flow', per(pre, '1-yr', 'qp'), per(conv, '1-yr', 'qp'), per(des, '1-yr', 'qp'), 1, ' cfs', true);
    row('10-year runoff volume', per(pre, '10-yr', 'vol'), per(conv, '10-yr', 'vol'), per(des, '10-yr', 'vol'), 0, ' cf', true,
      f(per(conv, '10-yr', 'P'), 2) + ' in of rain');
    row('10-year peak flow', per(pre, '10-yr', 'qp'), per(conv, '10-yr', 'qp'), per(des, '10-yr', 'qp'), 1, ' cfs', true);
    row('Detention storage to hold the 10-year peak to existing', null, det(conv, '10-yr'), det(des, '10-yr'), 0, ' cf', true, 'screening estimate (TR-55 Ch. 6)');
    if (pre.res.periods['100-yr']) row('Detention storage, 100-year', null, det(conv, '100-yr'), det(des, '100-yr'), 0, ' cf', true);

    var bar = function (label, c, d, unit) {
      var mx = Math.max(c, d, 1);
      return '<div class="gd-cmp"><div class="gd-cmp-label">' + label + '</div>' +
        '<div class="gd-cmp-row"><span class="gd-cmp-name">Conventional</span><span class="gd-cmp-track"><span class="gd-cmp-bar conv" style="width:' + (c / mx * 100) + '%"></span></span><span class="gd-cmp-val">' + f(c) + unit + '</span></div>' +
        '<div class="gd-cmp-row"><span class="gd-cmp-name">This design</span><span class="gd-cmp-track"><span class="gd-cmp-bar des" style="width:' + (d / mx * 100) + '%"></span></span><span class="gd-cmp-val">' + f(d) + unit + '</span></div></div>';
    };

    var L = out.built.land;
    var items = [];
    var add = function (t) { items.push('<li>' + t + '</li>'); };
    add('Site: ' + f(inp.area, 2) + ' ac, soil group ' + inp.hsg + '; land cover today: ' + inp.existing + '; roofs and pavement ' + f(L.imp, 2) + ' ac (' + f(L.imp / inp.area * 100) + '%).');
    if (L.protectedAc > 0) add('Kept out of grading ' + PROPOSED + ': ' + [inp.woodsAc ? f(inp.woodsAc, 2) + ' ac woods (' + inp.woodsCond.toLowerCase() + (inp.tsi ? ', good after timber stand improvement' : '') + ')' : '',
      inp.prairieAc ? f(inp.prairieAc, 2) + ' ac prairie or meadow' : '', inp.wetlandAc ? f(inp.wetlandAc, 2) + ' ac wetland' : '',
      inp.bufferAc ? f(inp.bufferAc, 2) + ' ac stream buffer' : ''].filter(Boolean).join(', ') + '.');
    if (L.sqr > 0) add('Soil quality restoration: ' + f(L.sqr, 2) + ' ac at ' + TR55.UI.RESTORE_LABEL[inp.sqrDepth] + ', ' + TR55.CONFIG.topsoil.somPercent + '% organic matter.');
    if (L.pc > 0) add('Converted to native prairie: ' + f(L.pc, 2) + ' ac.');
    if (inp.newDecid || inp.newEver || inp.preservedTrees) add('Trees: ' + inp.newDecid + ' new deciduous, ' + inp.newEver + ' new evergreen, ' + inp.preservedTrees + ' preserved (' + f(des.treeCreditCf) + ' cf).');
    var dsc = des.soilCredit && des.soilCredit.disc;
    if (dsc) add('Disconnection ' + PROPOSED + ': ' + f(dsc.impSf) + ' sf onto ' + f(dsc.receivingAc, 2) + ' ac of restored lawn' +
      (dsc.meetsLimits ? '; ' + f(dsc.heldWqvCf) + ' cf held in the soil.' : '; not credited (limits not confirmed).'));
    if (inp.rwhCf > 0) add('Rainwater reuse: ' + f(inp.rwhCf) + ' cf from ' + f(inp.rwhRoofSf) + ' sf of roof.');
    dA.practices.forEach(function (r) { if (!r.guidedReuse) add('Practice: ' + r.label + ', ' + f(r.area, 2) + ' ac, ' + f(r.volume) + ' cf provided, ' + f(r.treated) + ' cf credited.'); });

    box.innerHTML =
      '<div class="summary-callout gd-sentence">' + sentence + '</div>' +
      '<div class="gd-sum-grid"><div>' + bar('Volume practices must treat', needC, needD, ' cf') +
        bar('Recharge volume practices must keep', revC, revD, ' cf') +
        (p10c && p10d ? bar('10-year runoff volume', p10c.vol.cubicFeet, p10d.vol.cubicFeet, ' cf') : '') + '</div>' +
      '<div><h4>' + (inp.name ? inp.name.replace(/</g, '&lt;') + ': ' : '') + 'what this design includes</h4><ul class="gd-inputs">' + items.join('') + '</ul>' +
      '<p class="hint">Conventional = the same development with no site design: natural areas graded to lawn, no soil restoration, no trees, ' +
      'no disconnection, no reuse. Existing = the site today, for the detention estimate.</p></div></div>' +
      '<div style="overflow-x:auto"><table class="results-table gd-sum-table"><thead><tr><th scope="col" class="td-left">Result</th>' +
      '<th scope="col">Existing</th><th scope="col">Conventional</th><th scope="col">This design</th><th scope="col">Change</th></tr></thead><tbody>' +
      rows.join('') + '</tbody></table></div>' +
      '<p class="hint" style="margin-top:8px">Methods: ' + $('gd-methods').textContent + ' Proposed credit methods (natural areas, timber stand ' +
      'improvement, flat and preserved tree credits, disconnection) are drafts for committee review: ' +
      link('../../hydrology/credits/', 'Credits for site design') + '. Screening estimates, not a routed design.</p>';
  }

  // -------------------------------------------------------------------------
  // Advanced view: read and write the scenario cards
  // -------------------------------------------------------------------------
  var RAIN_IDS = function () { return TR55.RETURN_PERIODS.map(function (rp) { return 'rain-' + rp.replace('-yr', 'yr'); }); };

  /** Everything on the advanced scenario cards, as plain data. */
  G.readAdvanced = function () {
    var snap = { storm: $('storm-type').value, county: $('rain-county').value, rain: {},
                 record: $('rain-record-enable') ? $('rain-record-enable').checked : false, scen: {} };
    RAIN_IDS().forEach(function (id) { if ($(id)) snap.rain[id] = $(id).value; });
    TR55.UI.SCENARIOS.forEach(function (s) {
      var k = s.key, v = function (id) { return $(id) ? $(id).value : ''; };
      var rows = [];
      document.querySelectorAll('#subareas-' + k + ' .subarea-row').forEach(function (r) {
        rows.push({ cover: r.querySelector('.sa-cover').value, hsg: r.querySelector('.sa-hsg').value,
          decomp: r.querySelector('.sa-decomp') ? r.querySelector('.sa-decomp').value : null,
          restore: r.querySelector('.sa-restore') ? r.querySelector('.sa-restore').value : null,
          area: r.querySelector('.sa-area').value, cn: r.querySelector('.sa-cn').value });
      });
      var trs = Array.prototype.slice.call(document.querySelectorAll('#practices-' + k + ' tbody tr'));
      var uids = trs.map(function (tr) { return tr.dataset.uid; });
      var prs = trs.map(function (tr) {
        return { type: tr.querySelector('.pr-type').value, area: tr.querySelector('.pr-area').value,
          impPct: tr.querySelector('.pr-imp').value, volume: tr.querySelector('.pr-vol').value,
          retains: tr.querySelector('.pr-retains').value === 'yes',
          drainsTo: uids.indexOf(tr.querySelector('.pr-drains').value) };
      });
      snap.scen[k] = { name: v('scen-name-' + k), tc: v('tc-' + k), rows: rows, practices: prs,
        decid: v('newtree-decid-' + k), ever: v('newtree-ever-' + k), sizeD: v('newtree-decid-size-' + k),
        sizeE: v('newtree-ever-size-' + k), pretree: v('pretree-' + k), discImp: v('disc-imp-' + k),
        discRecv: v('disc-recv-' + k), discDepth: v('disc-depth-' + k),
        discOk: $('disc-ok-' + k) ? $('disc-ok-' + k).checked : true };
    });
    return snap;
  };

  /** Write a snapshot (from readAdvanced or toSnapshot) into the scenario cards. */
  G.writeAdvanced = function (snap) {
    var set = function (id, val) { if ($(id) && val !== undefined && val !== null) $(id).value = val; };
    set('storm-type', snap.storm);
    if ($('rain-county')) $('rain-county').value = snap.county || '';
    for (var id in snap.rain) set(id, snap.rain[id]);
    if ($('rain-record-enable') && $('rain-record-enable').checked !== !!snap.record) {
      $('rain-record-enable').checked = !!snap.record;
      $('rain-record-enable').dispatchEvent(new Event('change'));
    }
    TR55.UI.SCENARIOS.forEach(function (s) {
      var k = s.key, d = snap.scen[k];
      if (!d) return;
      set('scen-name-' + k, d.name); set('tc-' + k, d.tc);
      $('subareas-' + k).innerHTML = '';
      TR55.UI.subareaCount[k] = 0;
      d.rows.forEach(function (r) {
        TR55.UI.addSubarea(k);
        var rowsEl = document.querySelectorAll('#subareas-' + k + ' .subarea-row');
        var row = rowsEl[rowsEl.length - 1];
        if (!row) return;
        row.querySelector('.sa-cover').value = r.cover;
        row.querySelector('.sa-hsg').value = r.hsg;
        if (row.querySelector('.sa-restore') && r.restore) row.querySelector('.sa-restore').value = r.restore;
        if (row.querySelector('.sa-decomp') && r.decomp) row.querySelector('.sa-decomp').value = r.decomp;
        TR55.UI.updateCN(row);
        row.querySelector('.sa-area').value = r.area;
        if (r.cn !== undefined && r.cn !== '') row.querySelector('.sa-cn').value = r.cn;
      });
      set('newtree-decid-' + k, d.decid); set('newtree-ever-' + k, d.ever);
      set('newtree-decid-size-' + k, d.sizeD); set('newtree-ever-size-' + k, d.sizeE);
      set('pretree-' + k, d.pretree); set('disc-imp-' + k, d.discImp); set('disc-recv-' + k, d.discRecv);
      set('disc-depth-' + k, d.discDepth);
      if ($('disc-ok-' + k)) $('disc-ok-' + k).checked = d.discOk !== false;
      var tb = document.querySelector('#practices-' + k + ' tbody');
      if (tb) {
        tb.innerHTML = '';
        d.practices.forEach(function (p) {
          var tr = TR55.UI.addPractice(k, { type: p.type, area: p.area, impPct: p.impPct === '' ? null : p.impPct,
            volume: p.volume, retains: p.retains, drainsTo: p.drainsTo });
          if (tr) tr.querySelector('.pr-retains').value = p.retains ? 'yes' : 'no';
        });
        TR55.UI.refreshPracticeRows(k);
      }
    });
  };

  /** The guided answers as an advanced-view snapshot. */
  G.toSnapshot = function (inp) {
    var b = G.build(inp);
    var rain = {};
    TR55.RETURN_PERIODS.forEach(function (rp) {
      if (inp.rainfall[rp] !== undefined) rain['rain-' + rp.replace('-yr', 'yr')] = inp.rainfall[rp];
    });
    var countyEl = $('gd-county');
    var scen = function (p, name, isRef) {
      var dsc = p.disconnect;
      return {
        name: name, tc: p.tcOverride ? +(p.tcOverride * 60).toFixed(4) : '',
        rows: p.subareas.map(function (s) {
          return { cover: s.coverType, hsg: s.baseHSG, decomp: isRef ? null : (s.decompacted === false ? 'no' : 'yes'),
                   restore: isRef ? null : s.restoration, area: s.area, cn: s.cn };
        }),
        practices: (p.practices || []).map(function (q) {
          return { type: q.type, area: q.area, impPct: q.impPct === null || q.impPct === undefined ? '' : q.impPct,
                   volume: q.volume, retains: q.retains, drainsTo: q.drainsTo };
        }),
        decid: p.newDeciduous, ever: p.newEvergreen, sizeD: p.sizeDeciduous, sizeE: p.sizeEvergreen,
        pretree: p.preservedTrees || 0,
        discImp: dsc ? dsc.impSf : 0, discRecv: dsc ? dsc.receivingAc : 0,
        discDepth: dsc && dsc.restoration !== 'None' ? dsc.restoration : '8+ in', discOk: dsc ? dsc.meetsLimits : true
      };
    };
    var nm = inp.name ? inp.name + ': ' : '';
    return {
      storm: inp.stormType, county: countyEl && $('rain-county') &&
        Array.prototype.some.call($('rain-county').options, function (o) { return o.value === countyEl.value; }) ? countyEl.value : '',
      rain: rain, record: false,
      scen: { pre: scen(b.pre, nm + 'Existing condition', true), s1: scen(b.conv, nm + 'Conventional', false),
              s2: scen(b.design, nm + 'This design', false) }
    };
  };

  G.openAdvanced = function () {
    G.writeAdvanced(G.toSnapshot(G.read()));
    document.querySelector('[data-tab="tab-input"]').click();
    var sc = $('scenarios-container');
    if (sc) sc.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var note = $('adv-loaded-note');
    if (note) {
      note.hidden = false;
      note.innerHTML = 'Loaded from Guided design: Pre-Development = existing condition, Scenario 1 = conventional, ' +
        'Scenario 2 = this design. Click <strong>Calculate &amp; Compare Scenarios</strong> for the full results.';
    }
  };

  G.print = function () {
    document.body.classList.add('printing-guided');
    var done = function () { document.body.classList.remove('printing-guided'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
    setTimeout(done, 1000);
  };
})();
