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
  ROOF_SF: 2200,             // typical roof area per lot or building (sf); same default as the disconnection walk-through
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
  // Small "How this is calculated" link to the matching section of the methods page (hidden in print).
  // kind marks a shaky basis: 'assumed' (no Iowa data), 'proposed' (draft method), 'open' (open contradiction),
  // 'estimate' (screening estimate).
  var HOW_KIND = { assumed: 'Assumed value', proposed: 'Proposed method', open: 'Open question', estimate: 'Estimate' };
  var how = function (anchor, kind) {
    return ' <a class="gd-how" href="../calculator-methods/#' + anchor + '" target="_top">' +
      (HOW_KIND[kind] ? HOW_KIND[kind] + ' &mdash; how this is calculated' : 'How this is calculated') + '</a>';
  };
  G.how = how;
  var PROPOSED = '<span class="proposed-tag">proposed</span>';

  // -------------------------------------------------------------------------
  // Set-up
  // -------------------------------------------------------------------------
  G.init = function () {
    var root = $('tab-guided');
    if (!root) return;

    // Site areas: one blank row (no acres, soil group, land cover or development type chosen).
    G.renderAreas([G.blankArea()], 0);
    G.initOutlets();
    G.renderSqrMethod();
    $('gd-sqr-method').addEventListener('change', function () { G.renderSqrMethod(); });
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

    // Site areas: add, remove, "all of it", and typing roofs and pavement switches the row to "Enter myself".
    $('gd-add-area').addEventListener('click', function () {
      var areas = G.readAreas();
      if (areas.length >= G.MAX_AREAS) return;
      areas.push(G.newArea({ hsg: areas[0].hsg, existing: '', dev: '' }));
      G.renderAreas(areas, $('gd-disc-area').value);
      G.update();
      var el = document.querySelector('#gd-areas-body [data-a="' + (areas.length - 1) + '"][data-k="area"]');
      if (el) el.focus();
    });
    $('gd-areas-body').addEventListener('input', function (ev) {
      var k = ev.target.dataset ? ev.target.dataset.k : null;
      if (k === 'impAc') {
        var sel = document.querySelector('#gd-areas-body [data-a="' + ev.target.dataset.a + '"][data-k="dev"]');
        if (sel) sel.value = 'manual';
      }
    });
    root.addEventListener('click', function (ev) {
      var rm = ev.target.closest('.gd-rm-area');
      if (rm) {
        var i = parseInt(rm.dataset.a, 10);
        var areas = G.readAreas();
        if (areas.length < 2) return;
        areas.splice(i, 1);
        var d = parseInt($('gd-disc-area').value, 10) || 0;
        G.renderAreas(areas, d === i ? 0 : (d > i ? d - 1 : d));
        G.update();
        var nxt = document.querySelector('#gd-areas-body [data-a="' + Math.min(i, areas.length - 1) + '"][data-k="area"]');
        if (nxt) nxt.focus();
        return;
      }
      var all = ev.target.closest('.gd-sqr-all');
      if (all) {
        var a = parseInt(all.dataset.a, 10);
        var L = G.landUse(G.read());
        var box = document.querySelector('#tab-guided [data-a="' + a + '"][data-k="sqrAc"]');
        if (box && L.areas[a]) box.value = +(L.areas[a].lawn).toFixed(2);
        G.update();
      }
    });
    $('gd-add-practice').addEventListener('click', function () { TR55.UI.addPractice('gd'); G.update(); });
    $('gd-add-suggested').addEventListener('click', G.addSuggested);
    $('gd-lot-add').addEventListener('click', function () { G.addLotPractices(); });
    $('gd-street-add').addEventListener('click', function () { G.addStreetPractice(); });
    $('gd-change-methods').addEventListener('click', function () {
      document.querySelector('[data-tab="tab-input"]').click();
      var mc = $('methods-container');
      if (mc) mc.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('gd-print').addEventListener('click', function () { G.print(); });
    if (G.initFile) G.initFile();
    $('gd-csv').addEventListener('click', function () { G.downloadCsv(); });
    $('gd-open-adv').addEventListener('click', G.openAdvanced);
    $('gd-example').addEventListener('click', function () { G.loadExample(); });
    $('gd-clear').addEventListener('click', function () { G.clear(); });

    G.initWalks();
    if (G.initHelpers) G.initHelpers();
    // Boxes filled from step 1 (walk-through buildings and roof area per building) keep
    // following step 1 until the user types in them; emptying a box hands it back.
    G.PREFILL_IDS.forEach(function (id) {
      $(id).addEventListener('input', function () {
        if ($(id).value === '') delete $(id).dataset.user; else $(id).dataset.user = '1';
      });
    });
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
    // Collapsed blocks in the step just shown open when they hold a warning.
    TR55.UI.openFoldsWithWarnings(document.querySelector('#tab-guided .gd-step[data-step="' + n + '"]'));
    if (focus) {
      var h = document.querySelector('#tab-guided .gd-step[data-step="' + n + '"] h3');
      if (h) h.focus();
    }
  };

  G.refresh = function () { if (G._ready) G.update(); };

  // -------------------------------------------------------------------------
  // Blank start, example and clear
  // -------------------------------------------------------------------------
  // The 10-acre example, explained step by step on Calculator worked example (docs/tools/calculator-example.md;
  // summary on docs/site-design/index.md). A farmed 10-acre site in Polk County: one area of 1/4-acre lots on HSG B
  // with a 0.6 ac woodlot kept (the creek corridor area was removed, lead 2026-12-16). Load example
  // fills the boxes below, then drives the walk-throughs the way a user would: it fills each walk-through and
  // clicks its button (Use this Tc, Use this estimate), chooses where street runoff goes and uses the street WQv,
  // and adds one more practice. The "Help me choose" answers are filled too (left closed).
  G.EXAMPLE = {
    name: 'Example: 10-acre residential site', county: 'Polk',
    areas: [
      { name: 'Homes', area: 10, hsg: 'B', existing: 'Cultivated — Straight row, good', dev: 'Residential 1/4 acre (38% imp)',
        woodsAc: 0.6, sqrAc: 4.5, prairieConvAc: 0.4 }
    ],
    woodsCond: 'Fair', tsi: true, sqrDepth: '8+ in', sqrMethod: '4', sqrOk: true, om: 5,
    newDecid: 30, newEver: 10, sizeDecid: 'mlarge', sizeEver: 'medium', preservedTrees: 6,
    discArea: 0,
    // Walk-through inputs (ids without the gd-tcw-pre-, gd-tcw-post- and gd-de- prefixes).
    walks: {
      tcPre: { sn: '0.17', sl: 100, ss: 1.5, hp: '0', hl: 900, hs: 1, cl: 600, cs: 0.5, cn: 0.05, cr: 0.5 },
      tcPost: { sn: '0.24', sl: 60, ss: 2, hp: '1', hl: 350, hs: 1.5, cl: 900, cs: 1, cn: 0.013, cr: 0.375 },
      disc: { ds: 4, pct: 100, mode: 'calc' }
    },
    // "Help me choose" answers: [radio group, value].
    helpers: [['gd-hc-hsg-g', 'B'], ['gd-hc-cover-u', 'crops'], ['gd-hc-cover-cc', 'good'], ['gd-hc-woods-l', 'fair'],
      ['gd-hc-tree-s', 'mlarge']],
    // Added after the street practice: a bioretention cell in the common area (HOA land) for nearby roofs and lawn.
    // Not a rain garden: rain gardens are what owners add later, not what a developer builds (lead, 2026-12-11).
    // No underdrains in the example (lead, 2026-12-18): both bioretention cells soak in, so they keep water.
    morePractices: [{ type: 'bioretention', area: 1, impPct: 30, volume: 800, retains: true, detail: { pretreat: 'forebay', underdrain: 'none' } }],
    streetPretreat: 'sump'
  };

  // Soil quality restoration methods (Table 3.7.1-1; 7.03 Table 1). The restored profile is taken as 8 in or more (lead, 2026-12-18:
  // no depth box and no other method; 8 in is the goal, agreed on with the jurisdiction where it cannot be reached).
  // Restored lawn is credited once a method is chosen and the step boxes are ticked, so the user sees what the plans
  // commit to. Method 8 is for existing lawns on built sites and is not offered. 'other'
  // is a method not in the manual, described by the user. Each has its main step, listed as guidance.
  G.SQR_METHODS = {
    '1': { name: 'Method 1: preserve a healthy profile', step: function (V) { return 'The area is not disturbed: a test before design confirms at least ' +
      V('sqr_target_depth_in', 8, 'in') + ' of healthy topsoil, and the area is fenced before any work, with traffic and storage kept out.'; } },
    '2': { name: 'Method 2: preserve permeable soil', step: function (V) { return 'The area is not disturbed: HSG A or B soil that percolates at least ' +
      V('sd_sqr_perc_alt_in_hr', 0.5, 'in/hr') + ' in tests, fenced before any work, with traffic and storage kept out.'; } },
    '3': { name: 'Method 3: till compacted topsoil', step: function (V) { return 'The profile is tilled to ' + V('sqr_target_depth_in', 8, 'in') + '.'; } },
    '4': { name: 'Method 4: strip, stockpile and respread', step: function (V) { return 'Topsoil is stripped before grading, stockpiled with erosion controls, respread after all grading and ' +
      'trenching, and tilled as needed to an ' + V('sqr_target_depth_in', 8, 'in') + ' profile.'; } },
    '5': { name: 'Method 5: respread plus tillage', step: function (V) { return 'The subsoil is scarified ' + V('sd_sqr_m5_scarify_in', '1-4', 'in') +
      ', the topsoil respread, and both tilled into an ' + V('sqr_target_depth_in', 8, 'in') + ' profile.'; } },
    '6': { name: 'Method 6: topsoil and compost blend', step: function (V) { return 'The subsoil is tilled ' + V('sd_sqr_m6_till_in', 6, 'in') +
      ', a blend of 1 in of topsoil and 1 in of compost is spread, and tilled into at least the top 4 in.'; } },
    '7': { name: 'Method 7: engineered profile (compost)', step: function (V) { return V('sd_sqr_m7_compost_in', 2, 'in') +
      ' of compost (and sand on heavy soils) is spread and tilled to an ' + V('sqr_target_depth_in', 8, 'in') + ' profile.'; } },
  };
  G.renderSqrMethod = function () {
    var sel = $('gd-sqr-method');
    if (!sel) return;
    if (!sel.options.length) {
      sel.innerHTML = '<option value="">Choose&hellip;</option>' +
        Object.keys(G.SQR_METHODS).map(function (k) { return '<option value="' + k + '">' + G.SQR_METHODS[k].name + '</option>'; }).join('');
    }
    var V = function (id, fb, u) { return TR55.Manual.valueText(id, fb, u); };
    var steps = [
      sel.value ? G.SQR_METHODS[sel.value].step(V) : 'Choose the restoration method above.',
      'The plans include a soil management plan showing the restored areas, method, topsoil depth and any compost.',
      'Soil work is done when the soil is not wet or frozen, and restored areas are kept free of traffic and stockpiles.',
      'Before seeding, topsoil depth, compaction and organic matter are checked on the restored areas.',
      'Restoration requirements and checks are agreed on with the jurisdiction.'
    ];
    var box = $('gd-sqr-checks');
    if (!box.children.length) {
      box.innerHTML = steps.map(function (t, i) {
        return '<label class="check-label" for="' + G.SQR_CHECKS[i] + '"><input type="checkbox" id="' + G.SQR_CHECKS[i] + '"> <span>' + t + '</span></label>';
      }).join('');
    } else {
      box.querySelector('label[for="gd-sqr-c1"] span').textContent = steps[0];
    }
    // Methods 1 and 2 keep soil that is not disturbed: no soil work and no checks before seeding (lead, 2026-12-18).
    var keep = sel.value === '1' || sel.value === '2';
    ['gd-sqr-c3', 'gd-sqr-c4'].forEach(function (id) { box.querySelector('label[for="' + id + '"]').hidden = keep; });
  };
  G.SQR_CHECKS = ['gd-sqr-c1', 'gd-sqr-c2', 'gd-sqr-c3', 'gd-sqr-c4', 'gd-sqr-c5'];
  G.sqrConfirmed = function () {
    if (!$('gd-sqr-method') || !$('gd-sqr-method').value) return false;
    return G.SQR_CHECKS.every(function (id) { var l = $(id) && $(id).closest('label'); return !l || l.hidden || $(id).checked; });
  };

  var setBox = function (id, v) { var el = $(id); if (el) el.value = v > 0 ? +(+v).toFixed(4) : ''; };
  var WALK_COUNTS = ['gd-de-n'];

  /**
   * Fill the guided inputs from plain data (missing values are left blank).
   * opts.resetWalks also empties the walk-through counts and hands every
   * prefilled box back to step 1 and the Assumptions tab; opts.quiet skips
   * rebuilding the Assumptions tab when the organic matter changes.
   */
  G.fill = function (o, opts) {
    opts = opts || {};
    $('gd-name').value = o.name || '';
    if ($('gd-jur')) $('gd-jur').value = TR55.Jurisdictions && TR55.Jurisdictions.LIST[o.jur] ? o.jur : '';
    if (o.county && Array.prototype.some.call($('gd-county').options, function (x) { return x.value === o.county; }) &&
        $('gd-county').value !== o.county) {
      $('gd-county').value = o.county;
      $('gd-county').dispatchEvent(new Event('change'));
    }
    if (G.renderOutlets) G.renderOutlets((o.outlets && o.outlets.length ? o.outlets : [{}]).map(function (x) { return G.newOutlet(x); }), o.jur || '');
    G.renderAreas((o.areas && o.areas.length ? o.areas : [G.blankArea()]).map(function (a) { return G.newArea(a); }), o.discArea || 0);
    setBox('gd-tc-pre', o.tcPre); setBox('gd-tc-post', o.tcPost);
    if ($('gd-wqm-model')) { $('gd-wqm-model').value = o.wqModel || ''; $('gd-wqm-result').value = o.wqResult || ''; }
    if ($('gd-wet')) $('gd-wet').checked = !!o.wetCheck;
    if (G.fillProject) G.fillProject(o.project);
    $('gd-woods-cond').value = o.woodsCond || 'Fair';
    $('gd-tsi').checked = !!o.tsi;
    G.renderSqrMethod();
    // A file saved before the method choice existed (no sqrMethod) that restores lawn opens as Method 4 with the steps
    // ticked, so its credit is kept; a blank form starts with no method and nothing ticked.
    var hasSqr = (o.areas || []).some(function (a) { return a.sqrAc > 0; }) || o.sqrAc > 0;
    var legacy = o.sqrMethod === undefined && hasSqr;
    $('gd-sqr-method').value = G.SQR_METHODS[o.sqrMethod] ? String(o.sqrMethod) : legacy ? '4' : '';
    G.renderSqrMethod();
    var sqrOk = o.sqrOk !== undefined ? !!o.sqrOk : legacy;
    G.SQR_CHECKS.forEach(function (id) { $(id).checked = sqrOk; });
    if (o.om && String(o.om) !== $('gd-om').value) {
      $('gd-om').value = String(o.om);
      TR55.CONFIG.topsoil.somPercent = o.om;
      if (!opts.quiet) TR55.UI.buildAssumptionsPanel();
    }
    setBox('gd-tree-decid', o.newDecid); setBox('gd-tree-ever', o.newEver); setBox('gd-tree-pres', o.preservedTrees);
    $('gd-tree-decid-size').value = o.sizeDecid || 'medium';
    $('gd-tree-ever-size').value = o.sizeEver || 'medium';
    setBox('gd-disc-sf', o.discRoofSf); setBox('gd-disc-recv', o.discRecvAc);
    $('gd-disc-ok').checked = o.discOk !== false;
    setBox('gd-roof-lot', o.roofSfPerLot);
    if (o.roofLotUser) $('gd-roof-lot').dataset.user = '1'; else delete $('gd-roof-lot').dataset.user;
    var tb = document.querySelector('#practices-gd tbody');
    if (tb) {
      tb.innerHTML = '';
      (o.practices || []).forEach(function (p) {
        var tr = TR55.UI.addPractice('gd', p);
        if (tr && p.street) tr.dataset.street = '1';
        if (tr && p.lot) { tr.dataset.lot = '1'; if (p.lotRoofSf) tr.dataset.lotRoof = String(p.lotRoofSf); }
      });
      TR55.UI.refreshPracticeRows('gd');
    }
    if (opts.resetWalks) {
      WALK_COUNTS.forEach(function (id) { $(id).value = ''; });
      G.PREFILL_IDS.forEach(function (id) { delete $(id).dataset.user; });
      ['gd-de-c1', 'gd-de-c2', 'gd-de-c3', 'gd-de-c4'].forEach(function (id) { $(id).checked = false; });
      $('gd-de-mode').value = 'calc';
      ['gd-de-msg', 'gd-tcw-pre-msg', 'gd-tcw-post-msg'].forEach(function (id) { $(id).textContent = ''; });
      G._deOpened = false;
      G.resetTcWalks();
      ['gd-tcw-pre-box', 'gd-tcw-post-box', 'gd-de-box', 'gd-lots'].forEach(function (id) { $(id).open = false; });
      G.LOT_IDS.forEach(function (id) { $(id).value = ''; });
      G.LOT_CHECKS.forEach(function (id) { $(id).checked = false; });
      $('gd-lot-msg').textContent = '';
      if (G.resetHelpers) G.resetHelpers();
    }
    G.go(0, false);
  };

  /** The guided inputs as plain data (the same shape G.fill takes). */
  G.formState = function () {
    var inp = G.read();
    var o = {};
    ['name', 'tcPre', 'tcPost', 'woodsCond', 'tsi', 'sqrDepth', 'sqrMethod', 'sqrOk', 'newDecid', 'newEver', 'sizeDecid', 'sizeEver', 'preservedTrees', 'discArea',
      'discRoofSf', 'discRecvAc', 'discOk', 'jur', 'wqModel', 'wqResult', 'project'].forEach(function (k) { o[k] = inp[k]; });
    o.outlets = G.readOutlets();
    o.wetCheck = !!($('gd-wet') && $('gd-wet').checked);
    o.areas = G.readAreas().map(function (a, i) {
      a.hsg = aEl(i, 'hsg').value; a.existing = aEl(i, 'existing').value; a.dev = aEl(i, 'dev').value;
      return a;
    });
    o.county = $('gd-county').value;
    o.om = parseInt($('gd-om').value, 10);
    o.roofLotUser = $('gd-roof-lot').dataset.user === '1';
    o.roofSfPerLot = o.roofLotUser ? num('gd-roof-lot') : 0;
    o.practices = Array.prototype.map.call(document.querySelectorAll('#practices-gd tbody tr'), function (tr) {
      return { type: tr.querySelector('.pr-type').value, area: tr.querySelector('.pr-area').value,
               impPct: tr.querySelector('.pr-imp').value === '' ? null : tr.querySelector('.pr-imp').value,
               volume: tr.querySelector('.pr-vol').value, retains: tr.querySelector('.pr-retains').value === 'yes', street: tr.dataset.street === '1',
               lot: tr.dataset.lot === '1', lotRoofSf: parseFloat(tr.dataset.lotRoof) || 0,
               outlet: tr.querySelector('.pr-outlet') ? parseInt(tr.querySelector('.pr-outlet').value || '0', 10) || 0 : 0,
               detail: TR55.UI.readPracticeDetail(tr) };
    });
    return o;
  };

  // Type into a box or choose in a select the way a user would (the page updates as it does for typing).
  var put = function (id, v) {
    var el = $(id);
    if (!el) return;
    el.value = v;
    el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
  };

  /** Load the 10-acre example: fill the form, then run each walk-through and street choice as a user would. */
  G.loadExample = function (opts) {
    var E = G.EXAMPLE, W = E.walks;
    var base = {};
    for (var k in E) if (['walks', 'helpers', 'morePractices', 'streetPretreat'].indexOf(k) < 0) base[k] = E[k];
    G.fill(base, { resetWalks: true, quiet: opts && opts.quiet });
    // Step 1: both time of concentration walk-throughs, then "Use this Tc".
    [['pre', W.tcPre], ['post', W.tcPost]].forEach(function (x) {
      for (var id in x[1]) put('gd-tcw-' + x[0] + '-' + id, x[1][id]);
      $('gd-tcw-' + x[0] + '-box').open = true;
      G.useTcWalk(x[0]);
    });
    // Step 4: disconnection (buildings and roof area per building come from step 1), limits checked, "Use this estimate".
    for (var d in W.disc) put('gd-de-' + d, W.disc[d]);
    ['gd-de-c1', 'gd-de-c2', 'gd-de-c3', 'gd-de-c4'].forEach(function (id) { $(id).checked = true; });
    G.update();
    $('gd-de-box').open = true;
    G.useDiscHelp();
    // Step 5: street runoff to bioretention sized with the street WQv, then one more practice.
    G.addStreetPractice();
    var stRow = G.streetRow();
    if (stRow && E.streetPretreat) { stRow.querySelector('.prd-pre').value = E.streetPretreat; TR55.UI.syncPretreat(stRow); }
    if (stRow) { stRow.querySelector('.pr-retains').value = 'yes'; stRow.querySelector('.prd-ud').value = 'none'; }
    (E.morePractices || []).forEach(function (p) { TR55.UI.addPractice('gd', p); });
    TR55.UI.refreshPracticeRows('gd');
    // "Help me choose" answers (closed; open one to see the suggestion).
    if (G.answerHelpers) G.answerHelpers(E.helpers);
    G.go(0, false);
  };
  G.clear = function () { G.fill({}, { resetWalks: true }); };

  // -------------------------------------------------------------------------
  // Site areas
  // -------------------------------------------------------------------------
  // Each site area has its own size, soil group, land cover today, development
  // type and roofs and pavement, and its own natural areas, restored lawn and
  // prairie conversion (steps 2 and 3). Times of concentration, woods condition,
  // restoration depth, trees, reuse and practices stay site-wide.
  G.MAX_AREAS = 8;
  // Existing wetlands are not a choice: they are regulated and left out of the drainage areas (lead, 2026-12-10).
  G.AREA_KEYS = ['area', 'impAc', 'roofAc', 'woodsAc', 'prairieAc', 'bufferAc', 'sqrAc', 'prairieConvAc'];

  // Average lot size (ac) of the NRCS TR-55 residential types.
  G.LOT_AC = { 'Residential 1/8 acre (65% imp)': 1 / 8, 'Residential 1/4 acre (38% imp)': 1 / 4,
    'Residential 1/3 acre (30% imp)': 1 / 3, 'Residential 1/2 acre (25% imp)': 1 / 2,
    'Residential 1 acre (20% imp)': 1, 'Residential 2 acre (12% imp)': 2 };
  G.lotLabel = function (dev) { var m = /^Residential (\S+) acre/.exec(dev || ''); return m ? m[1] + ' ac' : ''; };

  // roofAc: roofs only, optional, for areas that are not residential lots (entered by hand).
  /** How each site area's soil group was set (stored on the soil group select by the "Help me choose" helper). */
  G.SOIL_BASIS = { '': 'as entered', survey: 'soil survey', field: 'field investigation', unrestored: 'assumed: disturbed, not restored',
    restored: 'assumed: disturbed, restored and verified' };

  G.newArea = function (o) {
    var a = { name: '', area: 0, hsg: 'B', existing: 'Cultivated — Straight row, good', dev: 'manual', impAc: 0, roofAc: 0, outlet: 0, soilBasis: '',
              woodsAc: 0, prairieAc: 0, bufferAc: 0, sqrAc: 0, prairieConvAc: 0 };
    for (var k in (o || {})) if (o[k] !== undefined) a[k] = o[k];
    return a;
  };

  /** An empty site area for a blank start: soil group, land cover and development type not chosen yet. */
  G.blankArea = function () { return G.newArea({ hsg: '', existing: '', dev: '' }); };

  G.areaLabel = function (a, i) { return a && a.name ? a.name : 'Area ' + (i + 1); };

  /** Development type key -> impervious % (null for "Enter myself" and "Not developed"). */
  G.devPct = function (dev) {
    return TR55.UI.DEV_TYPES.indexOf(dev) >= 0 ? TR55.imperviousFor(dev) : null;
  };

  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var aEl = function (i, k) { return document.querySelector('#tab-guided [data-a="' + i + '"][data-k="' + k + '"]'); };

  var choose = function (sel) { return sel ? '' : '<option value="" selected>Choose&hellip;</option>'; };

  function devOptions(sel) {
    var o = choose(sel) + '<option value="manual"' + (sel === 'manual' ? ' selected' : '') + '>Enter impervious area myself</option>';
    TR55.UI.DEV_TYPES.forEach(function (k) {
      o += '<option value="' + esc(k) + '"' + (sel === k ? ' selected' : '') + '>' + TR55.UI.devTypeLabel(k) + ' (' + G.devPct(k) + '%)</option>';
    });
    return o + '<option value="none"' + (sel === 'none' ? ' selected' : '') + '>Not developed (kept as is)</option>';
  }

  /** Read the site areas from the page. */
  G.readAreas = function () {
    var n = document.querySelectorAll('#gd-areas-body tr.gda-row').length;
    var out = [];
    for (var i = 0; i < n; i++) {
      var a = G.newArea({ name: (aEl(i, 'name').value || '').trim(), hsg: aEl(i, 'hsg').value,
                          existing: aEl(i, 'existing').value, dev: aEl(i, 'dev').value });
      var hs = aEl(i, 'hsg');
      a.soilBasis = hs && hs.dataset.basis && hs.dataset.basisHsg === hs.value ? hs.dataset.basis : '';
      var oSel = aEl(i, 'outlet');
      a.outlet = oSel ? parseInt(oSel.value || oSel.dataset.v || '0', 10) || 0 : 0;
      G.AREA_KEYS.forEach(function (k) {
        var el = aEl(i, k);
        var v = el ? parseFloat(el.value) : NaN;
        a[k] = v > 0 ? v : 0;
      });
      out.push(a);
    }
    return out;
  };

  /** Build the per-area inputs in steps 1 to 4 (on start-up and when an area is added or removed). */
  G.renderAreas = function (areas, discArea) {
    var n = areas.length, multi = n > 1;
    var numIn = function (i, k, v, label, step) {
      return '<input type="number" min="0" step="' + (step || '0.1') + '" data-a="' + i + '" data-k="' + k + '" value="' +
        (v > 0 ? v : '') + '"' + (label ? ' aria-label="' + esc(label) + '"' : ' id="gda-' + k + '-' + i + '"') + '>';
    };
    var natural = TR55.COVER_GROUPS['Agricultural / Natural'];

    // Step 1: the site areas table.
    $('gd-areas').classList.toggle('single', !multi);
    $('gd-areas-body').innerHTML = areas.map(function (a, i) {
      var nm = 'Area ' + (i + 1);
      return '<tr class="gda-row" data-row="' + i + '">' +
        '<td class="gda-c-name"><input type="text" data-a="' + i + '" data-k="name" value="' + esc(a.name) + '" placeholder="' + nm +
          '" aria-label="' + nm + ' name (optional)"></td>' +
        '<td class="gda-c-num">' + numIn(i, 'area', a.area, nm + ': area (ac)') + '</td>' +
        '<td><select data-a="' + i + '" data-k="hsg" aria-label="' + nm + ': soil group"' + (a.soilBasis ? ' data-basis="' + a.soilBasis + '" data-basis-hsg="' + esc(a.hsg) + '"' : '') + '>' +
          choose(a.hsg) + TR55.HSG_LIST.map(function (g) {
          return '<option value="' + g + '"' + (g === a.hsg ? ' selected' : '') + '>' + TR55.HSG_LABEL[g] + '</option>'; }).join('') + '</select>' +
          '<div class="hint gda-basis" data-a="' + i + '">' + (G.SOIL_BASIS[a.soilBasis] && a.soilBasis !== 'survey' ? G.SOIL_BASIS[a.soilBasis] : '') + '</div></td>' +
        '<td><select data-a="' + i + '" data-k="existing" aria-label="' + nm + ': land cover today">' + choose(a.existing) + natural.map(function (c) {
          return '<option value="' + c + '"' + (c === a.existing ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></td>' +
        '<td><select data-a="' + i + '" data-k="dev" aria-label="' + nm + ': development type">' + devOptions(a.dev) + '</select></td>' +
        '<td class="gda-c-out"><select data-a="' + i + '" data-k="outlet" data-v="' + (a.outlet || 0) + '" aria-label="' + nm + ': drains to outlet"></select></td>' +
        '<td class="gda-c-imp">' + numIn(i, 'impAc', a.impAc, nm + ': impervious area (ac)') + '</td>' +
        '<td class="gda-c-rm"><button type="button" class="btn btn-sm btn-outline gd-rm-area" data-a="' + i + '" aria-label="Remove ' + nm +
          '">Remove</button></td></tr>' +
        '<tr class="gda-hint-row"><td colspan="8" class="hint"><span class="gda-imp-hint" data-a="' + i + '"></span>' +
          '<span class="gda-roof" data-a="' + i + '" hidden><label for="gda-roofAc-' + i + '">Of which roofs (ac, optional)</label> ' +
          '<input type="number" min="0" step="0.1" id="gda-roofAc-' + i + '" data-a="' + i + '" data-k="roofAc" value="' + (a.roofAc > 0 ? a.roofAc : '') + '"' +
          (multi ? ' aria-label="' + nm + ': of which roofs (ac, optional)"' : '') + '> <span class="gda-roof-out" data-a="' + i + '"></span></span></td></tr>';
    }).join('');
    $('gd-add-area').disabled = n >= G.MAX_AREAS;
    if (G.syncOutletChoices && $('gd-outlets')) G.syncOutletChoices(G.readOutlets());

    // Step 2: natural areas kept, per site area.
    var NA = [['woodsAc', 'Woods kept (ac)', ''], ['prairieAc', 'Prairie or meadow kept (ac)', 'Modeled as meadow.'],
      ['bufferAc', 'Stream buffer kept (ac)', 'Modeled as meadow.']];
    var field = function (i, k, label, hint, extra) {
      return '<div class="form-group"><label for="gda-' + k + '-' + i + '">' + label + '</label>' +
        (extra ? '<div class="gd-inline">' + numIn(i, k, areas[i][k]) + extra + '</div>' : numIn(i, k, areas[i][k])) +
        (hint ? '<div class="hint">' + hint + '</div>' : '') + '</div>';
    };
    var tbl = function (heads, rowFn) {
      return '<div class="gd-table-wrap"><table class="gd-atable"><thead><tr><th scope="col" class="td-left">Site area</th>' +
        heads.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
        areas.map(function (a, i) {
          return '<tr><th scope="row" class="td-left"><span class="gda-label" data-a="' + i + '">' + esc(G.areaLabel(a, i)) + '</span></th>' + rowFn(a, i) + '</tr>';
        }).join('') + '</tbody></table></div>';
    };
    var lbl = function (i, t) { return G.areaLabel(areas[i], i) + ': ' + t; };
    if (!multi) {
      $('gd-na-areas').innerHTML = '<div class="gd-grid">' + NA.map(function (x) { return field(0, x[0], x[1], x[2]); }).join('') + '</div>';
    } else {
      $('gd-na-areas').innerHTML = tbl(['Woods kept (ac)', 'Prairie or meadow kept (ac)', 'Stream buffer kept (ac)', 'Left to develop (ac)'],
        function (a, i) {
          return NA.map(function (x) { return '<td>' + numIn(i, x[0], a[x[0]], lbl(i, x[1])) + '</td>'; }).join('') +
            '<td class="gda-out" data-a="' + i + '" data-out="D"></td>';
        }) +
        '<p class="hint">Prairie and buffer are modeled as meadow.</p>';
    }

    // Step 3: lawn restored and prairie conversion, per site area.
    var allBtn = function (i) {
      return '<button type="button" class="btn btn-sm btn-outline gd-sqr-all" data-a="' + i + '"' +
        (multi ? ' aria-label="Restore all of ' + esc(G.areaLabel(areas[i], i)) + '"' : '') + '>All of it</button>';
    };
    var pcHint = 'Part of the developed area planted to natives instead of lawn' +
      (multi || areas[0].dev === 'none' ? ' (or cropland in an area that is not developed)' : '') + '. Counts as meadow once established. ' + how('native-plantings', 'proposed');
    $('gd-sqr-merge').classList.toggle('single', !multi);
    if (!multi) {
      $('gd-sqr-areas').innerHTML = '<div class="gd-grid">' +
        field(0, 'sqrAc', 'Lawn and open space restored (ac)', 'The rest of the lawn is left as graded. <span class="gda-lawn-avail" data-a="0"></span>', allBtn(0)) +
        field(0, 'prairieConvAc', 'Turf or cropland converted to native prairie (ac)', pcHint) + '</div>';
    } else {
      $('gd-sqr-areas').innerHTML = tbl(['Lawn and open space (ac)', 'Restored (ac)', 'Converted to native prairie (ac)'], function (a, i) {
        return '<td class="gda-out" data-a="' + i + '" data-out="lawn"></td>' +
          '<td><div class="gd-inline">' + numIn(i, 'sqrAc', a.sqrAc, lbl(i, 'lawn and open space restored (ac)')) + allBtn(i) + '</div></td>' +
          '<td>' + numIn(i, 'prairieConvAc', a.prairieConvAc, lbl(i, 'converted to native prairie (ac)')) + '</td>';
      }) + '<p class="hint">Lawn and open space = the developed part minus the impervious area. The rest of the lawn is left as graded. ' +
        'Prairie conversion: p' + pcHint.slice(1) + '</p>';
    }

    // Step 4: which area the disconnected roofs drain onto.
    var d = Math.max(0, Math.min(n - 1, parseInt(discArea, 10) || 0));
    $('gd-disc-area').innerHTML = areas.map(function (a, i) {
      return '<option value="' + i + '"' + (i === d ? ' selected' : '') + '>' + esc(G.areaLabel(a, i)) + '</option>';
    }).join('');
    $('gd-disc-area-wrap').hidden = !multi;
  };

  // -------------------------------------------------------------------------
  // Inputs
  // -------------------------------------------------------------------------
  G.read = function () {
    return G.normalize({
      name: ($('gd-name').value || '').trim(),
      jur: $('gd-jur') ? $('gd-jur').value : '',
      areas: G.readAreas(),
      tcPre: num('gd-tc-pre'),
      tcPost: num('gd-tc-post'),
      outlets: G.readOutlets ? G.readOutlets() : null,
      wetCheck: !!($('gd-wet') && $('gd-wet').checked),
      wqModel: $('gd-wqm-model') ? ($('gd-wqm-model').value || '').trim() : '',
      wqResult: $('gd-wqm-result') ? ($('gd-wqm-result').value || '').trim() : '',
      project: G.readProject ? G.readProject() : {},
      woodsCond: $('gd-woods-cond').value,
      tsi: $('gd-tsi').checked,
      // The restored profile is taken as 8 in or more (lead, 2026-12-18).
      sqrDepth: '8+ in',
      sqrMethod: $('gd-sqr-method').value,
      sqrOk: G.sqrConfirmed(),
      newDecid: int('gd-tree-decid'),
      newEver: int('gd-tree-ever'),
      sizeDecid: $('gd-tree-decid-size').value,
      sizeEver: $('gd-tree-ever-size').value,
      preservedTrees: int('gd-tree-pres'),
      roofSfPerLot: num('gd-roof-lot'),
      discArea: parseInt($('gd-disc-area').value, 10) || 0,
      discRoofSf: num('gd-disc-sf'),
      // Disconnection credits roofs only (lead, 2026-12-16); pavement and streets to swales are not counted.
      discPavedSf: 0,
      discRecvAc: num('gd-disc-recv'),
      discOk: $('gd-disc-ok').checked,
      streetsToSwale: false,
      practices: TR55.UI.readPractices('gd'),
      lotRoofSf: G.lotRowsRoofSf ? G.lotRowsRoofSf() : 0,
      rainfall: TR55.UI.readRainfall(),
      stormType: $('storm-type') ? $('storm-type').value : 'II'
    });
  };

  /**
   * Accept either the site-areas form ({ areas: [...] }) or the single-area form
   * used before site areas existed ({ area, hsg, existing, impAc, woodsAc, ... }),
   * and add site totals (area, woodsAc, prairieAc, bufferAc, sqrAc,
   * prairieConvAc; hsg and existing of the first area).
   */
  G.normalize = function (inp) {
    var o = {};
    for (var k in inp) o[k] = inp[k];
    if (!inp.areas || !inp.areas.length) {
      o.areas = [G.newArea({ area: inp.area || 0, hsg: inp.hsg, existing: inp.existing, dev: inp.dev || 'manual',
        impAc: inp.impAc || 0, woodsAc: inp.woodsAc || 0, prairieAc: inp.prairieAc || 0,
        bufferAc: inp.bufferAc || 0, sqrAc: inp.sqrAc || 0, prairieConvAc: inp.prairieConvAc || 0 })];
    } else {
      o.areas = inp.areas.map(function (a) { return G.newArea(a); });
    }
    G.AREA_KEYS.forEach(function (key) {
      if (key === 'impAc') return;
      o[key] = o.areas.reduce(function (s, a) { return s + (a[key] || 0); }, 0);
    });
    o.hsg = o.areas[0].hsg;
    o.existing = o.areas[0].existing;
    // Outlets: outlet 1 takes the step 1 times of concentration; areas and practices point to an outlet.
    o.outlets = (inp.outlets && inp.outlets.length ? inp.outlets : [{}]).map(function (x) { return G.newOutlet(x); });
    o.outlets[0].tcPre = inp.tcPre || 0;
    o.outlets[0].tcPost = inp.tcPost || 0;
    var nO = o.outlets.length;
    var clampO = function (v) { v = parseInt(v, 10) || 0; return v >= 0 && v < nO ? v : 0; };
    o.areas.forEach(function (a) { a.outlet = clampO(a.outlet); });
    o.practices = (inp.practices || []).map(function (p) { var c = {}; for (var q in p) c[q] = p[q]; c.outlet = clampO(p.outlet); return c; });
    o.roofSfPerLot = inp.roofSfPerLot > 0 ? inp.roofSfPerLot : G.roofDefault();
    o.streetSharePct = inp.streetSharePct >= 0 ? inp.streetSharePct : G.assumed('streetSharePct');
    o.streetPavedPct = inp.streetPavedPct >= 0 ? inp.streetPavedPct : G.assumed('streetPavedPct');
    o.streetsToSwale = !!inp.streetsToSwale;
    // Disconnection: roofs and pavement entered separately (the page), or one total (discSf, older input).
    o.discSplit = inp.discSplit !== undefined ? inp.discSplit : inp.discRoofSf !== undefined || inp.discPavedSf !== undefined;
    o.discRoofSf = o.discSplit ? inp.discRoofSf || 0 : 0;
    o.discPavedSf = o.discSplit ? inp.discPavedSf || 0 : 0;
    o.discSf = o.discSplit ? o.discRoofSf + o.discPavedSf : inp.discSf || 0;
    o.discRecvAc = inp.discRecvAc || 0;
    o.lotRoofSf = inp.lotRoofSf || 0;
    o.discArea = Math.max(0, Math.min(o.areas.length - 1, parseInt(inp.discArea, 10) || 0));
    return o;
  };

  /**
   * Split each site area into the parts each scenario needs; flags over-allocation.
   * Returns site totals plus `areas`, one entry per site area.
   */
  G.landUse = function (inp) {
    inp = G.normalize(inp);
    var multi = inp.areas.length > 1;
    var warn = [];
    var T = { A: 0, protectedAc: 0, D: 0, imp: 0, openDev: 0, pc: 0, lawn: 0, sqr: 0, areas: [], warn: warn };
    inp.areas.forEach(function (a, i) {
      var pre = multi ? G.areaLabel(a, i) + ': ' : '';
      var A = a.area;
      var prot = a.woodsAc + a.prairieAc + a.bufferAc;
      if (prot > A + 1e-9) warn.push(pre + 'The natural areas kept (' + f(prot, 2) + ' ac) are larger than the ' + (multi ? 'area.' : 'site.'));
      var rest = Math.max(0, A - prot);            // land outside the natural areas kept
      var developed = a.dev !== 'none';
      var D = developed ? rest : 0;                // developed part
      var pct = G.devPct(a.dev);
      var impIn = !developed ? 0 : (pct !== null ? pct / 100 * D : a.impAc);
      var imp = Math.min(impIn, D);
      if (impIn > D + 1e-9) warn.push(pre + 'Impervious area (' + f(impIn, 2) + ' ac) does not fit in the developed area (' +
        f(D, 2) + ' ac); only ' + f(imp, 2) + ' ac is used.');
      // Roofs, streets and drives/walks/parking. Residential lots: the street right-of-way takes an assumed
      // share of the developed land; lots = the rest ÷ lot size; roofs = lots × roof area; street pavement =
      // right-of-way × an assumed paved share; the rest of the impervious area is drives, walks and parking.
      // Other areas: roofs when entered; their other pavement counts as drives, walks and parking (no public streets).
      var lotAc = developed ? G.LOT_AC[a.dev] : undefined;
      var rowAc = lotAc ? D * inp.streetSharePct / 100 : 0;
      var lots = lotAc ? Math.round((D - rowAc) / lotAc) : null;
      var roofs = null, streets = null;
      if (lots !== null) {
        roofs = Math.min(imp, lots * inp.roofSfPerLot / 43560);
        streets = Math.min(rowAc * inp.streetPavedPct / 100, imp - roofs);
      } else if (developed && a.roofAc > 0) {
        roofs = Math.min(a.roofAc, imp);
        streets = 0;
        if (a.roofAc > imp + 1e-9) warn.push(pre + 'Roofs (' + f(a.roofAc, 2) + ' ac) are more than the impervious area (' +
          f(imp, 2) + ' ac); ' + f(roofs, 2) + ' ac is used.');
      }
      var openDev = D - imp;
      var room = developed ? openDev : rest;
      var pc = Math.min(a.prairieConvAc, room);
      if (a.prairieConvAc > room + 1e-9) warn.push(pre + 'Prairie conversion is larger than the ' +
        (developed ? 'lawn and open space left' : 'land left as is') + ' (' + f(room, 2) + ' ac).');
      var lawn = developed ? openDev - pc : 0;
      // Restored soil is credited once a method is chosen and its steps are ticked (sqrOk false); undefined (older input) counts.
      var sqr = inp.sqrDepth === 'None' || inp.sqrOk === false ? 0 : Math.min(a.sqrAc, lawn);
      if (inp.sqrDepth !== 'None' && a.sqrAc > lawn + 1e-9) warn.push(pre + 'Restored area is larger than the lawn and open space (' +
        f(lawn, 2) + ' ac); ' + f(sqr, 2) + ' ac is used.');
      var la = { A: A, protectedAc: prot, rest: rest, developed: developed, D: D, pct: pct, impIn: impIn, imp: imp,
                 lots: lots, lotAc: lotAc || null, roofs: roofs, rowAc: rowAc, streets: streets,
                 drives: roofs === null ? null : imp - roofs - streets, otherPave: roofs === null ? null : imp - roofs,
                 openDev: openDev, pc: pc, lawn: lawn, sqr: sqr, asIs: developed ? 0 : rest - pc };
      T.areas.push(la);
      ['A', 'protectedAc', 'D', 'imp', 'openDev', 'pc', 'lawn', 'sqr'].forEach(function (k) { T[k] += la[k]; });
    });
    // Disconnection goes onto one area's restored lawn.
    var dA = T.areas[inp.discArea], dPre = multi ? G.areaLabel(inp.areas[inp.discArea], inp.discArea) + ': ' : '';
    var recv = Math.min(inp.discRecvAc, dA.sqr);
    if (inp.discSf > 0 && inp.discRecvAc > dA.sqr + 1e-9) warn.push(dPre + 'The receiving lawn (' + f(inp.discRecvAc, 2) +
      ' ac) is larger than the restored lawn (' + f(dA.sqr, 2) + ' ac); ' + f(recv, 2) + ' ac is used.');
    // Disconnected roofs cannot be more than the area's roofs, nor pavement more than its other pavement (when known).
    var where = multi ? 'in this area' : 'on the site';
    var dRoof = inp.discRoofSf, dPave = inp.discPavedSf;
    if (inp.discSplit && dA.roofs !== null && dRoof > dA.roofs * 43560 + 1) {
      warn.push(dPre + 'Disconnected roofs (' + f(dRoof) + ' sf) are more than the roofs ' + where + ' (' + f(dA.roofs * 43560) + ' sf); ' +
        f(dA.roofs * 43560) + ' sf is used.');
      dRoof = dA.roofs * 43560;
    }
    // Street runoff goes to the storm sewer. Older inputs could disconnect drives, walks and parking onto lawn.
    // (Pavement disconnection is no longer entered; lead, 2026-12-16.)
    var paveCap = dA.drives === null ? null : (dA.drives + (inp.streetsToSwale ? dA.streets : 0)) * 43560;
    if (inp.discSplit && paveCap !== null && dPave > paveCap + 1) {
      warn.push(dPre + 'Disconnected pavement (' + f(dPave) + ' sf) is more than the ' + (inp.streetsToSwale ? 'streets, drives, walks and parking ' : 'drives, walks and parking ') +
        where + ' (' + f(paveCap) + ' sf); ' + f(paveCap) + ' sf is used.' + (inp.streetsToSwale ? '' : ' Streets drain to the storm sewer and are not counted here.'));
      dPave = paveCap;
    }
    var discIn = inp.discSplit ? dRoof + dPave : inp.discSf;
    var discImpSf = Math.min(discIn, dA.imp * 43560);
    if (discIn > dA.imp * 43560 + 1) warn.push(multi
      ? dPre + 'Disconnected roofs and pavement are more than the impervious area in this area.'
      : 'Disconnected roofs and pavement are more than the total impervious area.');
    // Lot practice roofs and disconnected roofs must not overlap: checked against the roofs when every developed area has them.
    var roofsKnown = T.areas.every(function (la) { return !(la.imp > 0) || la.roofs !== null; });
    var siteRoofSf = T.areas.reduce(function (s, la) { return s + (la.roofs || 0); }, 0) * 43560;
    var discRoofUsed = inp.discSplit ? Math.min(dRoof, discImpSf) : discImpSf;
    // Roofs sent to the lot practices in step 5 must not overlap the roofs disconnected in step 4.
    if (inp.lotRoofSf > 0 && roofsKnown && siteRoofSf > 0 && inp.lotRoofSf + discRoofUsed > siteRoofSf + 1) {
      warn.push('Roofs sent to lot practices in step 5 (' + f(inp.lotRoofSf) + ' sf) plus roofs disconnected in step 4 (' +
        f(discRoofUsed) + ' sf) are more than the roofs on the site (' + f(siteRoofSf) + ' sf); do not count the same roof twice. ' +
        'Lower the step 4 disconnection or the lot practices.');
    }
    T.recv = recv;
    T.discImpSf = discImpSf;
    T.discRoofSf = discRoofUsed;
    T.discPaveSf = Math.max(0, discImpSf - discRoofUsed);
    T.streetsToSwale = inp.streetsToSwale;
    T.roofsKnown = roofsKnown;
    T.roofSf = siteRoofSf;
    return T;
  };

  // One sub-area, with its curve number filled exactly as the advanced tab fills it.
  function sub(cover, area, hsg, restoration, decompacted) {
    var r = TR55.BMP.rowCN(cover, hsg, restoration, decompacted);
    return { coverType: cover, area: area, cn: r.cn, baseHSG: hsg, restoration: restoration, decompacted: decompacted };
  }

  /**
   * Build the three scenarios (pre-development, conventional, this design) as
   * ordinary scenario params, the same shape TR55.UI.readScenarioParams returns.
   * Each site area adds its own sub-areas, with its own soil group.
   */
  G.build = function (inp) {
    inp = G.normalize(inp);
    var L = G.landUse(inp);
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

    var preS = [], convS = [], desS = [];
    inp.areas.forEach(function (a, i) {
      // A soil group or land cover not chosen yet: placeholders so the volumes (which do not use them)
      // can still be shown; the summary and advanced view wait until they are chosen (G.missing).
      var la = L.areas[i], h = a.hsg || 'B';
      if (!a.existing) { a = G.newArea(a); a.existing = 'Cultivated — Straight row, good'; }
      var kept = function (woods) {
        return [sub(woods, a.woodsAc, h, 'None', true), sub(G.MEADOW, a.prairieAc, h, 'None', true),
                sub(G.MEADOW, a.bufferAc, h, 'None', true)];
      };
      preS = preS.concat(kept(woodsNow), [sub(a.existing, la.rest, h, 'None', true)]);
      if (la.developed) {
        // Conventional: natural areas graded to lawn, same roofs and pavement.
        convS.push(sub(G.PAVED, la.imp, h, 'None', true), sub(G.LAWN, la.A - la.imp, h, 'None', compactedOk));
        desS = desS.concat([
          sub(G.PAVED, la.imp, h, 'None', true),
          sub(G.LAWN, la.sqr, h, inp.sqrDepth, true),
          sub(G.LAWN, la.lawn - la.sqr, h, 'None', compactedOk),
          sub(G.MEADOW, la.pc, h, 'None', true)
        ], kept(woodsAfter));
      } else {
        // Not developed: kept as it is today (prairie conversion only in this design).
        convS = convS.concat(kept(woodsNow), [sub(a.existing, la.rest, h, 'None', true)]);
        desS = desS.concat([sub(a.existing, la.asIs, h, 'None', true), sub(G.MEADOW, la.pc, h, 'None', true)], kept(woodsAfter));
      }
    });

    var pre = withArea(extend(extend(common(inp.tcPre), none), { subareas: keep(preS) }));
    var conv = withArea(extend(extend(common(inp.tcPost), none), { subareas: keep(convS) }));

    var practices = [];
    var off = practices.length;
    (inp.practices || []).forEach(function (p) {
      var c = extend({}, p);
      c.row = (p.row || 0) + off;
      c.drainsTo = p.drainsTo >= 0 ? p.drainsTo + off : -1;
      practices.push(c);
    });

    var design = withArea(extend(common(inp.tcPost), {
      subareas: keep(desS),
      newDeciduous: inp.newDecid, newEvergreen: inp.newEver,
      sizeDeciduous: inp.sizeDecid || 'medium', sizeEvergreen: inp.sizeEver || 'medium',
      preservedTrees: inp.preservedTrees,
      disconnect: (L.discImpSf > 0 && L.recv > 0) ? { impSf: L.discImpSf, receivingAc: L.recv,
        restoration: inp.sqrDepth, meetsLimits: !!inp.discOk } : null,
      practices: practices
    }));

    return { land: L, inp: inp, pre: pre, conv: conv, design: design };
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
      { meta: metas[1], params: b.conv, name: 'Before site design', res: null },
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
  // Optional walk-throughs ("Help me calculate this")
  // -------------------------------------------------------------------------
  // Each box in step 1 (times of concentration) and step 4 (disconnection)
  // can be typed in directly. The walk-throughs are collapsed
  // helpers that estimate a value and fill the box only when the user clicks
  // the button; typing in the box afterwards overrides them. The Tc math is the
  // Advanced tab's (TR55.Engine sheet, shallow and channel flow); the step 4
  // estimate is a simple product of the user's counts and areas.
  var reg = function (id, fb) {
    var it = TR55.Manual.values && TR55.Manual.values[id];
    var v = it ? parseFloat(it.value) : NaN;
    return isFinite(v) ? v : fb;
  };
  var GAL_PER_CF = 7.48052;
  // Sheet flow limit: register sheet_flow_max_ft (100 ft), or the Assumptions tab override (TR55.sheetFlowMaxFt).
  G.sheetMax = function () { return TR55.sheetFlowMaxFt(); };
  /** Minimum time of concentration (min): the manual's value (register tc_min_min, 5 min). */
  G.tcMin = function () { return TR55.tcMinMin(); };
  /** Assumed value from the Assumptions tab (CONFIG.assumed), with the built-in default. */
  G.ASSUMED_DEFAULTS = { roofSf: 2200, downspouts: 4, pctToLawn: 50, spreadWidthFt: 10, flowPathFt: 25,
    streetSharePct: 20, streetPavedPct: 60 };
  G.assumed = function (k) {
    var a = TR55.CONFIG.assumed, v = a ? parseFloat(a[k]) : NaN;
    return isFinite(v) && v >= 0 ? v : G.ASSUMED_DEFAULTS[k];
  };
  G.roofDefault = function () { return G.assumed('roofSf'); };
  // Walk-through boxes that follow the Assumptions tab until the user types in them.
  G.ASSUMED_FIELDS = [['gd-roof-lot', 'roofSf'], ['gd-de-ds', 'downspouts'], ['gd-de-pct', 'pctToLawn'], ['gd-de-w', 'spreadWidthFt'],
    ['gd-de-len', 'flowPathFt']];
  // Walk-through boxes filled from the step 1 site area (buildings = lots, roof area per building).
  G.PREFILL_IDS = ['gd-lot-n', 'gd-de-n', 'gd-de-roof', 'gd-roof-lot', 'gd-de-ds', 'gd-de-pct', 'gd-de-w', 'gd-de-len'];

  /**
   * Time of concentration from flow segments, with the Advanced tab's helper
   * math. segs: [{type:'sheet', n, length, slope}, {type:'shallow', length,
   * slope, isPaved}, {type:'channel', n, R, slope, length}] (slope in ft/ft).
   * Segments with no length are skipped.
   */
  G.tcWalk = function (segs, P2) {
    var E = TR55.Engine, rows = [], used = [];
    // Sheet flow longer than the limit continues as unpaved shallow concentrated flow.
    var list = E.splitSheetFlow(segs, G.sheetMax());
    var incomplete = [];
    list.forEach(function (s) {
      if (!(s.length > 0)) return;
      // A part with a length but no slope (or, for channels, no n or hydraulic radius) is left out and named.
      if (!(s.slope > 0) || (s.type === 'channel' && !(s.n > 0 && s.R > 0))) { incomplete.push(s.type); return; }
      var seg = {}; for (var k in s) seg[k] = s[k];
      if (seg.type === 'sheet') seg.P2 = P2;
      var hr = seg.type === 'sheet' ? E.sheetFlowTt(seg.n, seg.length, P2, seg.slope)
        : seg.type === 'shallow' ? E.shallowConcTt(seg.length, seg.slope, seg.isPaved)
        : E.channelFlowTt(seg.length, seg.n, seg.R, seg.slope);
      rows.push({ type: seg.type, min: hr * 60, capped: !!seg.capped, fromSheet: !!seg.fromSheet });
      delete seg.capped; delete seg.fromSheet;
      used.push(seg);
    });
    var sum = rows.reduce(function (a, r) { return a + r.min; }, 0);
    return { rows: rows, sumMin: sum, tcMin: used.length ? E.timeOfConcentration(used) * 60 : 0, segments: used, incomplete: incomplete };
  };

  /**
   * Disconnection estimate. o: { buildings, roofSf (per building), downspouts
   * (per building), pctToLawn, paved (count of driveways/walks), pavedSf (each),
   * pathFt, widthFt, restoredAc (restored lawn in the chosen area), roofCapSf and
   * pavedCapSf (the area's roofs and its streets, drives and walks from step 1;
   * null when not known) }.
   */
  G.discEstimate = function (o) {
    var share = Math.max(0, Math.min(100, o.pctToLawn || 0)) / 100;
    var roofRaw = (o.buildings || 0) * (o.roofSf || 0) * share;
    var paveRaw = (o.paved || 0) * (o.pavedSf || 0);
    var hasCap = function (c) { return c !== null && c !== undefined && isFinite(c); };
    var roof = hasCap(o.roofCapSf) ? Math.min(roofRaw, o.roofCapSf) : roofRaw;
    var pave = hasCap(o.pavedCapSf) ? Math.min(paveRaw, o.pavedCapSf) : paveRaw;
    var nDs = (o.buildings || 0) * (o.downspouts || 0) * share;
    // Receiving lawn: by default the lawn each downspout needs to hold the WQv of its roof in the soil's spare storage
    // (lead, 2026-12-18: practical default); or flow path × width measured on the grading plan.
    var perDs = o.downspouts > 0 ? (o.roofSf || 0) / o.downspouts : 0;
    var needPerDs = o.excessIn > 0 ? perDs * (o.wqvIn || 0) / o.excessIn : 0;
    var measured = o.recvMode !== 'calc';
    var recvSf = measured ? (o.pathFt || 0) * (o.widthFt || 0) * nDs : needPerDs * nDs;
    var restSf = (o.restoredAc || 0) * 43560;
    return {
      roofSf: roof, pavedSf: pave, sf: roof + pave, downspouts: nDs, roofRawSf: roofRaw, pavedRawSf: paveRaw,
      roofCapped: roofRaw > roof + 1e-6, pavedCapped: paveRaw > pave + 1e-6,
      sfPerDownspout: perDs, needPerDsSf: needPerDs, measured: measured,
      recvSfPaths: recvSf, recvAc: Math.min(recvSf, restSf) / 43560, capped: recvSf > restSf + 1e-6
    };
  };

  var fld = function (id, label, input, hint, cls) {
    return '<div class="form-group' + (cls ? ' ' + cls : '') + '"><label for="' + id + '">' + label + '</label>' + input +
      (hint ? '<div class="hint">' + hint + '</div>' : '') + '</div>';
  };
  var nIn = function (id, v, step, extra) {
    return '<input type="number" id="' + id + '" min="0" step="' + (step || 'any') + '" value="' + (v === '' || v === null ? '' : v) + '"' + (extra || '') + '>';
  };
  var ASSUMED_NOTE = '<p class="hint">Roof area, downspouts, share to lawn, spread width and flow path ' +
    'start from assumed values with no Iowa data yet (Assumptions tab).</p>';
  var helpSummary = function (what) {
    return '<summary>Help me calculate this<span class="sr-only"> (' + what + ')</span></summary>';
  };

  function tcWalkHtml(k) {
    var p = 'gd-tcw-' + k + '-';
    var today = k === 'pre';
    var nOpts = '';
    for (var s in TR55.SHEET_FLOW_N) {
      var def = today ? 'Cultivated: residue cover ≤20%' : 'Grass: short grass prairie';
      // Shorter labels so the chosen surface fits the box.
      var lbl = s.replace('residue cover', 'residue').replace('Smooth surfaces', 'Smooth');
      nOpts += '<option value="' + TR55.SHEET_FLOW_N[s] + '"' + (s === def ? ' selected' : '') + '>' + lbl + ' (n = ' + TR55.SHEET_FLOW_N[s] + ')</option>';
    }
    return '<details class="gd-help" id="' + p + 'box">' + helpSummary(today ? 'time of concentration today' : 'time of concentration after development') +
      '<div class="gd-help-body">' +
      '<p class="hint">Follow the longest flow path to the outlet. Leave a length blank to skip that part. Same TR-55 math as the Advanced tab.</p>' +
      '<fieldset><legend>1. Sheet flow</legend><div class="gd-help-grid">' +
        fld(p + 'sn', 'Surface', '<select id="' + p + 'sn">' + nOpts + '</select>', '', 'gd-wide') +
        fld(p + 'sl', 'Length (ft)', nIn(p + 'sl', '', '1'), 'Up to <span class="sheet-max-text">' + G.sheetMax() + '</span> ft (manual default, proposed; change it on the Assumptions tab). Flow beyond that counts as shallow flow.') +
        fld(p + 'ss', 'Slope (%)', nIn(p + 'ss', '', '0.1')) +
      '</div></fieldset>' +
      '<fieldset><legend>2. Shallow concentrated flow</legend><div class="gd-help-grid">' +
        fld(p + 'hp', 'Surface', '<select id="' + p + 'hp"><option value="0"' + (today ? ' selected' : '') + '>Unpaved</option><option value="1"' +
          (today ? '' : ' selected') + '>Paved (gutters, drives)</option></select>', '', 'gd-wide') +
        fld(p + 'hl', 'Length (ft)', nIn(p + 'hl', '', '1')) +
        fld(p + 'hs', 'Slope (%)', nIn(p + 'hs', '', '0.1')) +
      '</div></fieldset>' +
      '<fieldset><legend>3. Channel or pipe flow</legend><div class="gd-help-grid">' +
        fld(p + 'cl', 'Length (ft)', nIn(p + 'cl', '', '1')) +
        fld(p + 'cs', 'Slope (%)', nIn(p + 'cs', '', '0.1')) +
        fld(p + 'cn', 'Manning&rsquo;s n', nIn(p + 'cn', today ? 0.05 : 0.013, '0.001'), 'Pipe 0.013; grass swale 0.03 to 0.05.') +
        fld(p + 'cr', 'Hydraulic radius (ft)', nIn(p + 'cr', today ? 0.5 : 0.25, '0.01'), 'Pipe flowing full: diameter (ft) &divide; 4.') +
      '</div></fieldset>' +
      '<div class="gd-help-out" id="' + p + 'out"></div>' +
      '<button type="button" class="btn btn-sm btn-outline" id="' + p + 'use">Use this Tc</button> <span class="hint" id="' + p + 'msg" aria-live="polite"></span>' +
      '</div></details>';
  }

  function discHelpHtml() {
    var maxDs = reg('sd_disc_roof_max_sf_per_downspout', 1000);
    var minLen = reg('sd_disc_min_flow_length_ft', 25);
    var off = TR55.Manual.valueText('sd_disc_foundation_offset_ft', 5, 'ft');
    var chk = function (id, text) {
      return '<label class="check-label" for="' + id + '"><input type="checkbox" id="' + id + '" class="gd-de-chk"> ' + text + '</label>';
    };
    return '<details class="gd-help" id="gd-de-box">' + helpSummary('disconnected roofs') +
      '<div class="gd-help-body">' + ASSUMED_NOTE +
      '<fieldset><legend>Roofs</legend><div class="gd-help-grid gd-al">' +
        fld('gd-de-n', 'Buildings or lots', nIn('gd-de-n', '', '1'), 'Filled from step 1 for residential lots.') +
        fld('gd-de-roof', 'Roof area per building (sf)', nIn('gd-de-roof', G.assumed('roofSf'), '50')) +
        fld('gd-de-ds', 'Downspouts per building', nIn('gd-de-ds', G.assumed('downspouts'), '1')) +
        fld('gd-de-pct', 'Downspouts pointed to lawn (%)', nIn('gd-de-pct', G.assumed('pctToLawn'), '5', ' max="100"'), 'Downspouts that can reach restored lawn without crossing walks or drives.') +
      '</div></fieldset>' +
      '<fieldset><legend>Lawn the roof water crosses</legend><div class="gd-help-grid">' +
        fld('gd-de-mode', 'Receiving lawn', '<select id="gd-de-mode"><option value="calc">Calculated to hold the runoff</option>' +
          '<option value="measured">Measured on the grading plan</option></select>', '', 'gd-wide') +
        '<div class="gd-wide hint" id="gd-de-need"></div>' +
        '<div class="gd-wide" id="gd-de-measure" hidden><div class="gd-help-grid">' +
          fld('gd-de-len', 'Flow path length (ft)', nIn('gd-de-len', G.assumed('flowPathFt'), '1'), 'From the splash block to the end of the restored lawn.') +
          fld('gd-de-w', 'Width per downspout (ft)', nIn('gd-de-w', G.assumed('spreadWidthFt'), '1'), 'How wide the water spreads.') +
        '</div></div>' +
      '</div>' +
      '<details class="gd-more" id="gd-de-howto" hidden><summary>How to measure the receiving lawn</summary><p class="hint">On the grading plan, follow the water ' +
        'from each splash block downhill to where it reaches a swale, inlet, pavement or the lot line: that is the flow path. Use ' +
        f(G.assumed('spreadWidthFt')) + ' ft of width below a splash block, or the length of a level spreader where one is used. ' +
        'Only restored lawn counts. Downspouts that share a back yard can share its lawn.</p></details></fieldset>' +
      '<fieldset><legend>Limits</legend><div id="gd-de-auto"></div>' +
        chk('gd-de-c1', 'Water is released at least ' + off + ' from the foundation, onto a splash block or spreader') +
        chk('gd-de-c2', 'Receiving lawn slopes ' + TR55.Manual.valueText('sqr_adjacent_max_slope_pct', 6, '%') + ' or less, away from buildings, with sheet flow') +
        chk('gd-de-c3', 'Flow does not cross walks, drives, steps or parking stalls') +
        '<span id="gd-de-c4-wrap">' + chk('gd-de-c4', 'Each downspout has the restored lawn shown above below it, with at least ' + f(minLen) + ' ft of flow path') + '</span>' +
        '<div class="hint">Roof per downspout (at most ' + f(maxDs) + ' sf) and a measured flow path (at least ' + f(minLen) + ' ft) are checked from the numbers above.</div>' +
      '</fieldset>' +
      '<div class="gd-help-out" id="gd-de-out"></div>' +
      '<button type="button" class="btn btn-sm btn-outline" id="gd-de-use">Use this estimate</button> <span class="hint" id="gd-de-msg" aria-live="polite"></span>' +
      '</div></details>';
  }

  var val = function (id) { var el = $(id); var v = el ? parseFloat(el.value) : NaN; return isFinite(v) && v > 0 ? v : 0; };

  /** Read one Tc walk-through ('pre' or 'post') as engine segments. */
  G.readTcWalk = function (k) {
    var p = 'gd-tcw-' + k + '-';
    return [
      { type: 'sheet', n: parseFloat($(p + 'sn').value) || 0.011, length: val(p + 'sl'), slope: val(p + 'ss') / 100 },
      { type: 'shallow', length: val(p + 'hl'), slope: val(p + 'hs') / 100, isPaved: $(p + 'hp').value === '1' },
      { type: 'channel', length: val(p + 'cl'), slope: val(p + 'cs') / 100, n: val(p + 'cn'), R: val(p + 'cr') }
    ];
  };

  G.readDiscHelp = function () {
    var L = G._last && G._last.acc ? G._last.acc.built.land : null;
    var inp = G._last ? G._last.inp : null;
    var dA = L && inp ? L.areas[inp.discArea] : null;
    return { buildings: val('gd-de-n'), roofSf: val('gd-de-roof'), downspouts: val('gd-de-ds'), pctToLawn: val('gd-de-pct'),
             paved: 0, pavedSf: 0, pathFt: val('gd-de-len'), widthFt: val('gd-de-w'),
             recvMode: $('gd-de-mode') ? $('gd-de-mode').value : 'calc',
             wqvIn: TR55.WQ.impervWqvRunoffIn(),
             excessIn: inp ? Math.max(0, TR55.WQ.topsoilStorageIn(TR55.CONFIG.topsoil.sqrDepthInches[inp.sqrDepth] || 0) - TR55.CONFIG.topsoil.directRainfallInches) : 0,
             restoredAc: dA ? dA.sqr : 0,
             roofCapSf: dA && dA.roofs !== null ? dA.roofs * 43560 : null,
             pavedCapSf: null };
  };

  var NAMES = { sheet: 'Sheet flow', shallow: 'Shallow concentrated flow', channel: 'Channel or pipe flow' };

  function renderWalks(inp) {
    var P2 = inp.rainfall['2-yr'] || 0;
    ['pre', 'post'].forEach(function (k) {
      var out = $('gd-tcw-' + k + '-out');
      if (!out) return;
      var w = G.tcWalk(G.readTcWalk(k), P2);
      var rows = w.rows.map(function (r) {
        return '<tr><td class="td-left">' + NAMES[r.type] + (r.capped ? ' (first ' + G.sheetMax() + ' ft)' : r.fromSheet ? ' (rest of the sheet flow path)' : '') + '</td><td>' + f(r.min, 1) + ' min</td></tr>';
      }).join('');
      out.innerHTML = w.rows.length
        ? '<table class="gd-help-table"><tbody>' + rows + '<tr class="gd-help-total"><th scope="row" class="td-left">Total</th><td>' + f(w.sumMin, 1) +
          ' min</td></tr></tbody></table>' + (w.sumMin < G.tcMin() - 1e-9 ? '<div class="hint">Less than the manual&rsquo;s ' + G.tcMin() + ' min minimum; ' + G.tcMin() + ' min is used.</div>' : '') +
          '<div class="hint">Sheet flow uses the 2-year, 24-hour rainfall: ' + f(P2, 2) + ' in.' + how('sheet-flow-limit', 'proposed') + '</div>'
        : '<div class="hint">Enter a length and slope for at least one part.</div>';
      if (w.incomplete.length) out.innerHTML += '<div class="practice-warn">Left out until its slope' +
        (w.incomplete.indexOf('channel') >= 0 ? ', n and hydraulic radius are' : ' is') + ' entered: ' +
        w.incomplete.map(function (t) { return NAMES[t].toLowerCase(); }).join(', ') + '.</div>';
      $('gd-tcw-' + k + '-use').disabled = !w.rows.length;
    });

    if ($('gd-de-out')) {
      var o = G.readDiscHelp(), d = G.discEstimate(o);
      var maxDs = reg('sd_disc_roof_max_sf_per_downspout', 1000), minLen = reg('sd_disc_min_flow_length_ft', 25);
      var okDs = d.downspouts > 0 ? d.sfPerDownspout <= maxDs + 1e-9 : true, okLen = d.downspouts > 0 && d.measured ? o.pathFt >= minLen - 1e-9 : true;
      $('gd-de-measure').hidden = !d.measured;
      $('gd-de-howto').hidden = !d.measured;
      $('gd-de-c4-wrap').hidden = d.measured;
      $('gd-de-need').innerHTML = d.downspouts > 0 && d.needPerDsSf > 0
        ? 'Each downspout drains about ' + f(d.sfPerDownspout) + ' sf of roof. Holding its runoff takes about <strong>' + f(d.needPerDsSf) +
          ' sf</strong> of restored lawn, for example ' + f(minLen) + ' ft long by ' + f(Math.ceil(d.needPerDsSf / minLen)) + ' ft wide.'
        : d.downspouts > 0 ? 'Restore the lawn to 8 in in step 3 so it has spare storage for roof runoff.' : '';
      var mark = function (ok) { return ok ? '<span class="gd-ok">Meets</span>' : '<span class="gd-no">Does not meet</span>'; };
      $('gd-de-auto').innerHTML = d.downspouts > 0
        ? '<div class="hint">Roof per downspout: ' + f(d.sfPerDownspout) + ' sf. ' + mark(okDs) + '</div>' +
          (d.measured ? '<div class="hint">Flow path: ' + f(o.pathFt) + ' ft. ' + mark(okLen) + '</div>' : '') : '';
      var multi = inp.areas.length > 1, where = multi ? ' in ' + esc(G.areaLabel(inp.areas[inp.discArea], inp.discArea)) : ' on the site';
      var html = '';
      if (d.sf > 0) {
        html += '<p>Disconnected: ' + (d.roofSf > 0 ? f(o.buildings) + ' &times; ' + f(o.roofSf) + ' sf &times; ' + f(o.pctToLawn) + '% = ' + f(d.roofRawSf) + ' sf of roof' +
            (d.roofCapped ? ', more than the ' + f(o.roofCapSf) + ' sf of roofs' + where + ', so ' + f(d.roofSf) + ' sf is used' : '') : '') +
          (d.roofSf > 0 && d.pavedSf > 0 ? ' + ' : '') + (d.pavedSf > 0 ? f(o.paved) + ' &times; ' + f(o.pavedSf) + ' sf = ' + f(d.pavedRawSf) + ' sf of pavement' +
            (d.pavedCapped ? ', more than the ' + f(o.pavedCapSf) + ' sf of ' + (inp.streetsToSwale ? 'streets, drives, walks and parking' : 'drives, walks and parking') + where + ', so ' + f(d.pavedSf) + ' sf is used' : '') : '') +
          '. Total <strong>' + f(d.sf) + ' sf</strong>.</p>';
        if (d.downspouts > 0) {
          html += '<p>Receiving lawn: ' + (d.measured ? f(o.pathFt) + ' ft &times; ' + f(o.widthFt) + ' ft' : f(d.needPerDsSf) + ' sf') + ' &times; ' + f(d.downspouts, d.downspouts % 1 ? 1 : 0) +
            ' downspouts = ' + f(d.recvSfPaths) + ' sf' + (d.capped ? ', more than the ' + f(o.restoredAc, 2) + ' ac of restored lawn' + where +
            '; <strong>' + f(d.recvAc, 2) + ' ac</strong> is used.' : ' = <strong>' + f(d.recvAc, 2) + ' ac</strong>.') +
            '</p>';
        }
        var t3 = TR55.CONFIG.topsoil, depth = t3.sqrDepthInches[inp.sqrDepth] || 0;
        var excess = TR55.WQ.topsoilStorageIn(depth) - t3.directRainfallInches;
        if (excess > 0 && d.measured) {
          html += '<p>To hold all of it, the lawn would need about ' + f(d.sf * TR55.WQ.impervWqvRunoffIn() / excess) + ' sf (' +
            f(excess, 2) + ' in of spare soil storage).</p>';
        }
        html += '<p>' + how('disconnection-estimate', 'assumed') + '</p>';
      } else {
        html = '<div class="hint">Enter the buildings whose downspouts drain to lawn.</div>';
      }
      $('gd-de-out').innerHTML = html;
      $('gd-de-use').disabled = !(d.sf > 0);
    }
  }

  // Fill a box and let the tally update (same path as typing in it).
  function fill(id, v) {
    var el = $(id);
    el.value = v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  G.useTcWalk = function (k) {
    var w = G.tcWalk(G.readTcWalk(k), (G._last ? G._last.inp : G.read()).rainfall['2-yr'] || 0);
    if (!w.rows.length) return;
    var v = +Math.max(G.tcMin(), w.sumMin).toFixed(1);
    fill(k === 'pre' ? 'gd-tc-pre' : 'gd-tc-post', v);
    $('gd-tcw-' + k + '-msg').textContent = 'Filled in ' + v + ' min.';
  };

  G.useDiscHelp = function () {
    var o = G.readDiscHelp(), d = G.discEstimate(o);
    if (!(d.sf > 0)) return;
    var maxDs = reg('sd_disc_roof_max_sf_per_downspout', 1000), minLen = reg('sd_disc_min_flow_length_ft', 25);
    var ok = (d.downspouts > 0 ? d.sfPerDownspout <= maxDs + 1e-9 && (!d.measured || o.pathFt >= minLen - 1e-9) : true) &&
      ['gd-de-c1', 'gd-de-c2', 'gd-de-c3'].concat(d.measured ? [] : ['gd-de-c4']).every(function (id) { return $(id).checked; });
    $('gd-disc-ok').checked = ok;
    fill('gd-disc-sf', d.roofSf > 0 ? Math.round(d.roofSf) : '');
    if (d.downspouts > 0) fill('gd-disc-recv', +d.recvAc.toFixed(3));
    $('gd-de-msg').textContent = 'Filled in ' + f(d.sf) + ' sf' + (d.downspouts > 0 ? ' and ' + f(d.recvAc, 2) + ' ac' : '') +
      '. Limits ' + (ok ? 'met.' : 'not all met, so the box below the limits is cleared.');
  };

  /** Put both time of concentration walk-throughs back to their starting values. */
  G.resetTcWalks = function () {
    ['pre', 'post'].forEach(function (k) {
      var p = 'gd-tcw-' + k + '-', today = k === 'pre';
      if (!$(p + 'sn')) return;
      $(p + 'sn').value = String(TR55.SHEET_FLOW_N[today ? 'Cultivated: residue cover ≤20%' : 'Grass: short grass prairie']);
      $(p + 'hp').value = today ? '0' : '1';
      ['sl', 'ss', 'hl', 'hs', 'cl', 'cs'].forEach(function (x) { $(p + x).value = ''; });
      $(p + 'cn').value = today ? 0.05 : 0.013;
      $(p + 'cr').value = today ? 0.5 : 0.25;
    });
  };

  G.initWalks = function () {
    $('gd-tcw-pre-wrap').innerHTML = tcWalkHtml('pre');
    $('gd-tcw-post-wrap').innerHTML = tcWalkHtml('post');
    $('gd-de-wrap').innerHTML = discHelpHtml();
    $('gd-tcw-pre-use').addEventListener('click', function () { G.useTcWalk('pre'); });
    $('gd-tcw-post-use').addEventListener('click', function () { G.useTcWalk('post'); });
    $('gd-de-use').addEventListener('click', G.useDiscHelp);
  };

  // -------------------------------------------------------------------------
  // Rendering
  // -------------------------------------------------------------------------
  /**
   * What is still missing. tally: enough for the water quality and recharge
   * volumes (site area and a development type for each area); summary: also the
   * soil groups, land cover today and times of concentration.
   */
  G.missing = function (inp) {
    var used = inp.areas.filter(function (ar) { return ar.area > 0; });
    var multi = inp.areas.length > 1;
    var m = { tally: [], summary: [] };
    if (!(inp.area > 0)) m.tally.push(multi ? 'the area of each site area' : 'the site area');
    if (used.some(function (ar) { return !ar.dev; })) m.tally.push('a development type');
    if (used.some(function (ar) { return !ar.hsg; })) m.summary.push('a soil group');
    if (used.some(function (ar) { return !ar.existing; })) m.summary.push('the land cover today');
    if (!(inp.tcPre > 0) || !(inp.tcPost > 0)) m.summary.push('the times of concentration');
    else if (inp.outlets && inp.outlets.some(function (o, k) {
      return k > 0 && (!(o.tcPre > 0) || !(o.tcPost > 0)) && inp.areas.some(function (ar) { return ar.outlet === k && ar.area > 0; });
    })) m.summary.push('the times of concentration for each outlet');
    m.summary = m.tally.concat(m.summary);
    return m;
  };

  // Boxes that follow the Assumptions tab or step 1 until the user types in them.
  function follow(id, v) {
    var el = $(id);
    if (!el || el.dataset.user === '1') return;
    var nv = v === null || v === undefined ? '' : String(+(+v).toFixed(2));
    if (el.value !== nv) el.value = nv;
  }

  function syncFollowers() {
    G.ASSUMED_FIELDS.forEach(function (x) { follow(x[0], G.assumed(x[1])); });
  }

  // Step 4 walk-through: buildings = lots in the chosen area, roof area per building = roof area per lot.
  function prefillDisc(inp, L) {
    var dA = L.areas[inp.discArea];
    var lots = dA && dA.lots !== null && dA.D > 0 ? dA.lots : null;
    follow('gd-de-n', lots);
    follow('gd-de-roof', inp.roofSfPerLot);
    // Step 5 lot practices: number of lots on the whole site.
    var allLots = 0, anyLots = false;
    L.areas.forEach(function (la) { if (la.lots !== null && la.lots !== undefined && la.D > 0) { allLots += la.lots; anyLots = true; } });
    follow('gd-lot-n', anyLots ? allLots : null);
    // Open the walk-through the first time lots are available, so the prefilled numbers are seen.
    if (lots && !G._deOpened && $('gd-de-box')) { $('gd-de-box').open = true; G._deOpened = true; }
  }

  G.update = function () {
    if (!G._ready) return;
    syncFollowers();
    var inp = G.read();
    var a = G.accounting(inp);
    G._last = { inp: inp, acc: a, miss: G.missing(inp) };
    prefillDisc(inp, a.built.land);
    G.syncOutletChoices(inp.outlets);
    G.readAreas().forEach(function (ar, i) {
      var t = document.querySelector('#gd-areas-body .gda-basis[data-a="' + i + '"]');
      var txt = ar.soilBasis && ar.soilBasis !== 'survey' ? G.SOIL_BASIS[ar.soilBasis] : '';
      if (t && t.textContent !== txt) t.textContent = txt;
    });
    G.renderOutletState(inp);
    renderMethods();
    renderTally(inp, a);
    renderStep1(inp, a);
    renderStep2(inp, a);
    renderStep3(inp, a);
    renderStep4(inp, a);
    renderStep5(inp, a);
    renderLots(inp, a);
    renderWalks(inp);
    if (G.refreshHelpers) G.refreshHelpers(inp);
    if (G.step === G.STEPS.length - 1) renderSummary(inp);
  };

  function renderMethods() {
    var c = TR55.CONFIG, m = c.methods;
    $('gd-methods').textContent = G.methodList().slice(0, 4).map(function (x) {
      return x.short + (x.isDefault ? ' (default)' : ' (changed from the default)');
    }).join('; ') + '.';
    var canopy = m.treeMethod === 'canopy';
    var csf = c.treePlanting.canopySf;
    ['gd-tree-decid-size', 'gd-tree-ever-size'].forEach(function (id) {
      Array.prototype.forEach.call($(id).options, function (o) {
        var z = TR55.TREE_SIZES.filter(function (t) { return t.key === o.value; })[0];
        var t = z ? z.label + ' (' + f(csf[z.key]) + ' sf canopy)' : o.textContent;
        if (o.textContent !== t) o.textContent = t;
      });
    });
    var sig = JSON.stringify(csf);
    if (G._treeSig !== sig) { G._treeSig = sig; if (G.refreshTreeHelper && G._treeSigSet) G.refreshTreeHelper(); G._treeSigSet = true; }
    document.querySelectorAll('#tab-guided .gd-tree-size').forEach(function (g) { g.hidden = !canopy; });
    var tp = c.treePlanting;
    $('gd-tree-hint').innerHTML = (canopy
      ? '7.04 canopy method (default): ' + tp.deciduousIcIn + ' in (deciduous) or ' + tp.coniferIcIn + ' in (conifer) &times; mature canopy area. ' +
        'Trees anywhere on the site count.'
      : 'Flat credit (ISWEP calculator) ' + PROPOSED + ': ' + tp.deciduousVolumeCf + ' cf per deciduous, ' + tp.evergreenVolumeCf + ' cf per evergreen, any size.') +
      ' Existing trees kept: ' + tp.preservedVolumeCf + ' cf each ' + PROPOSED + '. ' +
      link('../../site-design/trees/#what-it-earns', 'Tree credits') + how('trees');
  }

  function renderTally(inp, a) {
    var conv = a.conv.acct, des = a.design.acct, sv = a.design.savings;
    var was = conv.wqvRequired;
    var left = des.stillNeeded;
    var afterSD = sv.practiceNeedWith;
    var miss = G._last.miss.tally;
    var ok = !miss.length;
    $('gd-t-wqv').textContent = ok ? f(left) + ' cf' : '—';
    $('gd-t-wqv-was').textContent = ok ? '(required before site design: ' + f(was) + ' cf)'
      : !(inp.area > 0) ? 'Enter the site area to start.' : 'Choose a development type in step 1.';
    var revWas = conv.revRequired;
    var revLeft = Math.max(0, des.revRequired - des.retainedCf);
    $('gd-t-rev').textContent = ok ? f(revLeft) + ' cf' : '—';
    $('gd-t-rev-was').textContent = ok ? '(required before site design: ' + f(revWas) + ' cf)' : '';
    var pSD = ok && was > 0 ? Math.max(0, (was - afterSD) / was * 100) : 0;
    var pPr = ok && was > 0 ? Math.max(0, (afterSD - left) / was * 100) : 0;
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
    var multi = inp.areas.length > 1;
    $('gd-rain-text').innerHTML = '24-hour rainfall: 1-yr ' + f(r['1-yr'], 2) + ' in, 10-yr ' + f(r['10-yr'], 2) +
      ' in, 100-yr ' + f(r['100-yr'], 2) + ' in. Edit depths or the storm shape on the Advanced tab.';
    inp.areas.forEach(function (ar, i) {
      var la = L.areas[i];
      var sel = aEl(i, 'dev'), box = aEl(i, 'impAc'), hint = document.querySelector('#gd-areas-body .gda-imp-hint[data-a="' + i + '"]');
      if (!sel || !box || !hint) return;
      // Keep the option labels in step with the Assumptions tab percentages.
      Array.prototype.forEach.call(sel.options, function (o) {
        var p = G.devPct(o.value);
        if (p !== null) {
          var t = TR55.UI.devTypeLabel(o.value) + ' (' + p + '%)';
          if (o.textContent !== t) o.textContent = t;
        }
      });
      box.disabled = ar.dev === 'none';
      if ((la.pct !== null || ar.dev === 'none') && document.activeElement !== box) box.value = la.impIn > 0 ? +(la.impIn).toFixed(2) : '';
      var nm = multi ? '<strong>' + esc(G.areaLabel(ar, i)) + ':</strong> ' : '';
      var t = '';
      if (ar.dev === 'none') {
        t = 'Not developed: left as it is today in all three scenarios (no roofs, pavement or grading).';
      } else if (la.pct !== null && ar.area > 0) {
        var nrcs = TR55.IMPERVIOUS_FRACTION[ar.dev];
        t = (la.pct === nrcs ? 'NRCS TR-55: ' + la.pct + '% impervious' : la.pct + '% impervious (Assumptions tab; NRCS TR-55: ' + nrcs + '%)') +
          ' &times; ' + f(la.D, 2) + ' ac developed' + (la.protectedAc > 0 ? ' (area minus ' + f(la.protectedAc, 2) + ' ac of natural areas kept)' : '') +
          ' = ' + f(la.impIn, 2) + ' ac. Change the percentage on the Assumptions tab.' + (la.lots !== null && la.D > 0 ? '' : how('site-areas'));
        if (la.lots !== null && la.D > 0) {
          t += '<br>About ' + f(la.lots) + ' lots of ' + G.lotLabel(ar.dev) + '. Roofs about ' + f(la.roofs, 2) + ' ac (' + f(la.lots) + ' &times; ' +
            f(inp.roofSfPerLot) + ' sf), streets ' + f(la.streets, 2) + ' ac, drives, walks and parking ' + f(la.drives, 2) + ' ac.' +
            ' Lots = ' + f(la.D, 2) + ' ac less ' + f(inp.streetSharePct) + '% for street right-of-way, &divide; lot size; streets = ' +
            f(inp.streetPavedPct) + '% of the right-of-way paved (assumed values).' + how('lot-split', 'assumed');
        }
      } else if (ar.dev === '' && ar.area > 0) {
        t = 'Choose a development type, or type the impervious area.';
      } else if (ar.area > 0 && ar.impAc > 0) {
        t = '= ' + f(ar.impAc / ar.area * 100, 0) + '% of the area' +
          (la.D > 0 && la.D < ar.area ? ', ' + f(la.imp / la.D * 100, 0) + '% of the developed part' : '') + ' (' + f(ar.impAc * 43560) + ' sf).';
      }
      hint.innerHTML = t ? nm + t : '';
      // Optional roofs for areas that are not residential lots.
      var rw = document.querySelector('#gd-areas-body .gda-roof[data-a="' + i + '"]');
      if (rw) {
        rw.hidden = !(ar.area > 0) || ar.dev === 'none' || ar.dev === '' || la.lots !== null;
        var ro = rw.querySelector('.gda-roof-out');
        ro.textContent = la.roofs !== null && la.lots === null ? 'Other pavement (drives, walks, parking): ' + f(la.drives, 2) + ' ac.' : '';
      }
      // Area names appear in steps 2 and 3.
      document.querySelectorAll('#tab-guided .gda-label[data-a="' + i + '"]').forEach(function (s) { s.textContent = G.areaLabel(ar, i); });
    });
    var anyLots = inp.areas.some(function (ar) { return !!G.LOT_AC[ar.dev]; });
    $('gd-roof-lot-wrap').hidden = !anyLots;
    $('gd-area-total').textContent = multi
      ? 'Site total: ' + f(L.A, 2) + ' ac; impervious area ' + f(L.imp, 2) + ' ac' + (L.A > 0 ? ' (' + f(L.imp / L.A * 100) + '%)' : '') + '.'
      : '';
    Array.prototype.forEach.call($('gd-disc-area').options, function (o, i) {
      if (inp.areas[i]) o.textContent = G.areaLabel(inp.areas[i], i);
    });
    var miss = G._last.miss.summary;
    $('gd-s1-note').innerHTML = (miss.length ? '<div class="practice-warn">Still needed: ' + miss.join(', ') + '.</div>' : '') +
      warnHtml(L.warn.filter(function (w) { return /fit in the developed|^(.*: )?Roofs \(/.test(w); }));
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
    var ok = !G._last.miss.tally.length;
    if (ok) {
      html += '<p class="gd-live">Kept out of grading: <strong>' + f(kept, 2) + ' ac</strong>. Developed area: <strong>' +
        f(L.D, 2) + ' ac</strong> (impervious area ' + f(L.imp, 2) + ' ac, lawn and open space ' + f(L.openDev, 2) + ' ac).';
      if (kept > 0) {
        // What keeping them is worth: the same plan with these acres graded to unrestored lawn.
        var g = {}; for (var k in inp) g[k] = inp[k];
        g.areas = inp.areas.map(function (ar) { return G.newArea(ar); });
        g.areas.forEach(function (ar) { ar.woodsAc = ar.prairieAc = ar.bufferAc = 0; });
        var graded = TR55.WQ.siteAccounting(G.build(g).design, 0, []);
        var asIs = TR55.WQ.siteAccounting(a.built.design, 0, []);
        html += ' Keeping them out of grading lowers the water quality volume by about <strong>' +
          f(graded.wqvRequired - asIs.wqvRequired) + ' cf</strong> and the recharge volume by about <strong>' +
          f(graded.revRequired - asIs.revRequired) + ' cf</strong>, compared with grading them to lawn.' + how('natural-areas', 'proposed');
      }
      html += '</p>';
    }
    L.areas.forEach(function (la, i) {
      var c = document.querySelector('#gd-na-areas .gda-out[data-a="' + i + '"]');
      if (c) c.textContent = !(la.A > 0) ? '' : inp.areas[i].dev === 'none' ? 'not developed' : f(la.D, 2);
    });
    $('gd-s2-live').innerHTML = html + warnHtml(L.warn.filter(function (w) { return /natural areas|fit in the developed/.test(w); }));
    $('gd-tsi-hint').innerHTML = 'Credited as good condition once a forester confirms the criteria (invasive woody cover at most ' +
      TR55.Manual.valueText('sd_tsi_invasive_max_pct', 10, '%') + ', ground cover at least ' +
      TR55.Manual.valueText('sd_tsi_ground_cover_min_pct', 50, '%') + '). ' + PROPOSED + ' ' +
      link('../../site-design/natural-areas/#restoring-woods-timber-stand-improvement', 'Timber stand improvement');
  }

  function renderStep3(inp, a) {
    var L = a.built.land;
    var c = TR55.CONFIG;
    L.areas.forEach(function (la, i) {
      var sp = document.querySelector('#gd-sqr-areas .gda-lawn-avail[data-a="' + i + '"]');
      if (sp) sp.textContent = la.A > 0 && inp.areas[i].dev ? 'Lawn and open space available: ' + f(la.lawn, 2) + ' ac.' : '';
      var c = document.querySelector('#gd-sqr-areas .gda-out[data-a="' + i + '"]');
      if (c) c.textContent = !(la.A > 0) || !inp.areas[i].dev ? '' : inp.areas[i].dev === 'none' ? 'not developed' : f(la.lawn, 2);
    });
    var t = c.topsoil;
    var per = TR55.WQ.topsoilCapacityPerInch();
    var depth = t.sqrDepthInches[inp.sqrDepth] || 0;
    var store = TR55.WQ.topsoilStorageIn(depth);
    var html = '';
    var ok3 = !G._last.miss.tally.length;
    var sqrAsked = inp.areas.some(function (ar) { return ar.sqrAc > 0; });
    $('gd-sqr-steps').hidden = !sqrAsked || inp.sqrDepth === 'None';
    if (!ok3) {
      // Nothing to report until the site is entered.
    } else if (inp.sqrDepth !== 'None' && L.sqr > 0) {
      html += '<strong>Pervious credit.</strong> Restored lawn counts as pervious. Lawn that is not restored counts as ' +
        c.waterQuality.unrestoredOpenSpacePct + '% impervious, because compacted soil makes runoff even in small storms (ISWMM 3.01; IDALS design checklists).' +
        how('effective-impervious') + '<br><strong>Room for roof runoff.</strong> Restored soil at ' + t.somPercent +
        '% organic matter holds about ' + f(store, 2) + ' in of water (<a href="../../site-design/soil-quality-restoration/#table-3-7-1-2" target="_top">Table 3.7.1-2</a>). ' +
        (store > t.directRainfallInches
          ? 'The ' + t.directRainfallInches + ' in water quality storm falling on the lawn uses ' + t.directRainfallInches + ' in of that, which leaves ' +
            f(store - t.directRainfallInches, 2) + ' in to hold runoff from roofs sent across the lawn (step 4).'
          : 'The ' + t.directRainfallInches + ' in water quality storm falling on the lawn fills it, so no room is left for runoff from roofs. ' +
            'Disconnecting roofs onto it (step 4) needs 8 in or more.') + how('soil-storage-credit', 'assumed');
    } else if (L.lawn > 0) {
      html += 'Lawn that is not restored counts as ' + c.waterQuality.unrestoredOpenSpacePct + '% impervious in the water quality and recharge volumes, ' +
        'because compacted soil makes runoff even in small storms (ISWMM 3.01; IDALS design checklists).' + how('effective-impervious');
    }
    var cw = a.conv.acct.wqvRequired, dw = a.design.acct.wqvRequired;
    if (ok3 && cw - dw > 0.5) {
      html += (html ? '<br>' : '') + 'With steps 2 and 3, the water quality volume is <strong>' + f(cw - dw) + ' cf (' + f((cw - dw) / cw * 100) +
        '%) lower</strong> than required before site design.';
    }
    var woods = inp.areas.reduce(function (t, ar) { return t + (ar.woodsAc || 0); }, 0);
    $('gd-tree-woods').hidden = !(woods > 0);
    $('gd-tree-woods').textContent = woods > 0 ? 'Step 2 keeps ' + f(woods, 2) + ' ac of woods' + (inp.tsi ? ' with timber stand improvement' : '') +
      '; leave its trees out of these counts.' : '';
    if (ok3 && sqrAsked && inp.sqrDepth !== 'None' && !inp.sqrOk) {
      html = inp.sqrMethod ? 'Restored lawn is counted once the steps above are ticked.'
        : 'Choose the restoration method and tick its steps to count the restored lawn.';
    }
    $('gd-s3-live').innerHTML = (html ? '<p class="gd-live">' + html + '</p>' : '') +
      warnHtml(L.warn.filter(function (w) { return /Prairie conversion|Restored area/.test(w); }));
  }

  function renderStep4(inp, a) {
    var L = a.built.land;
    var c = TR55.CONFIG;
    $('gd-disc-ac').textContent = inp.discRoofSf > 0 ? '= ' + f(inp.discRoofSf / 43560, 2) + ' ac' : '';
    $('gd-disc-limits').innerHTML =
      '<li>Receiving area is restored lawn (step 3) with sheet flow across it; slope ' +
        TR55.Manual.valueText('sqr_adjacent_max_slope_pct', 6, '%') + ' or less; graded away from buildings.</li>' +
      '<li>No more than ' + TR55.Manual.valueText('sd_disc_roof_max_sf_per_downspout', 1000, 'sf') + ' of roof per downspout, released at least ' +
        TR55.Manual.valueText('sd_disc_foundation_offset_ft', 5, 'ft') + ' from the foundation, with at least ' +
        TR55.Manual.valueText('sd_disc_min_flow_length_ft', 25, 'ft') + ' of pervious flow path.</li>' +
      '<li>Never across walks, drives, steps or parking stalls (winter ice).</li>';
    var d = a.design.soil.disc;
    var dA = L.areas[inp.discArea];
    // What step 1 says about this area's roofs, and how much of them is still connected.
    var info = '';
    if (dA && dA.A > 0 && inp.areas[inp.discArea].dev && dA.imp > 0) {
      var nmA = esc(G.areaLabel(inp.areas[inp.discArea], inp.discArea));
      var single = inp.areas.length === 1;
      var discRoofAc = L.discRoofSf / 43560;
      if (dA.roofs !== null) {
        info = nmA + ': ' + (dA.lots !== null ? 'about ' + f(dA.lots) + ' lots, ' : '') + f(dA.roofs, 2) + ' ac of roofs. Roofs still connected: ' + f(Math.max(0, dA.roofs - discRoofAc), 2) + ' ac.' + how('lot-split', 'assumed');
      } else {
        info = nmA + ': ' + f(dA.imp, 2) + ' ac of impervious area (roofs not split out in step 1). Still connected: ' +
          f(Math.max(0, dA.imp - L.discImpSf / 43560), 2) + ' ac.';
      }
    }
    $('gd-disc-from1').hidden = !info;
    $('gd-disc-from1').innerHTML = info;
    $('gd-disc-avail').textContent = inp.areas.length > 1 ? 'Restored lawn in ' + G.areaLabel(inp.areas[inp.discArea], inp.discArea) +
      ': ' + f(dA.sqr, 2) + ' ac.' : '';
    var html = '';
    if (inp.discSf > 0) {
      if (!(dA.sqr > 0) || inp.sqrDepth === 'None') {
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
          f(d.maxImpSf) + ' sf</strong> of roof. ' +
          (d.fullyTreated
            ? 'Your ' + f(d.impSf) + ' sf is within that: its water quality volume (' + f(d.heldWqvCf) + ' cf) and recharge volume (' +
              f(d.heldRevCf) + ' cf) are held in the soil.'
            : 'Your ' + f(d.impSf) + ' sf is more than that: the soil holds ' + f(d.heldWqvCf) + ' cf of its ' + f(d.impWqvCf) +
              ' cf water quality volume; the rest goes to practices. Add receiving lawn or disconnect less.') + how('disconnection', 'proposed') + '</p>';
      }
    }
    $('gd-disc-result').innerHTML = html + warnHtml(L.warn.filter(function (w) { return /receiving lawn|Disconnected|same roof/.test(w); }));
  }

  function renderStep5(inp, a) {
    var des = a.design.acct, sv = a.design.savings;
    var afterSD = sv.practiceNeedWith;
    var revAfterSD = Math.max(0, sv.withSD.revRequired - sv.withSD.retainedCf);
    $('gd-s5-left').innerHTML = !G._last.miss.tally.length
      ? 'After steps 1 to 4 (protecting natural areas, restoring soil, planting trees and disconnecting roofs), practices must treat <strong>' + f(afterSD) + ' cf</strong> of water quality volume and keep <strong>' +
        f(revAfterSD) + ' cf</strong> of recharge volume (soak in or reuse; ' + TR55.Manual.valueText('rev_depth_in', 1, 'in') +
        ' over impervious area by default, which the <a href="../../stormwater-in-iowa/jurisdictions/#local-options-in-the-criteria" target="_top">local jurisdiction</a> may change).' +
        // The ISWMM 3.01 rule that keeping the full recharge volume meets the water quality volume is off for now
        // (lead, 2026-12-21; each city decides): text kept here for when it is turned back on.
        (TR55.CONFIG.methods.revMeetsWqv ? ' If they keep the full recharge volume, the water quality volume is met: water kept on site carries no pollutants ' +
        'downstream (<a href="../../hydrology/unified-sizing-criteria/#rules" target="_top">ISWMM 3.01</a>).' : '') + how('whole-site')
      : 'Enter the site in step 1.';
    var left = des.stillNeeded;
    var sugg = '';
    if (left > 0.5) {
      // Rough planning footprints (storage depths are illustrative, as in the manual's worked example).
      sugg = 'Rough sizes for the ' + f(left) + ' cf still to treat: bioretention about <strong>' + f(left / 1.5) +
        ' sf</strong> (1.5 ft of storage in ponding, media and stone); infiltration trench about <strong>' + f(left / (3 * 0.4)) +
        ' sf</strong> (3 ft of stone at 40% voids); wet pond with a permanent pool of about <strong>' + f(left * TR55.WQ.poolMultiple('wet-pond')) + ' cf</strong> (' + f(TR55.WQ.poolMultiple('wet-pond')) + ' &times; the volume). ' +
        'Planning only; size each practice with its ' + link('../../filtration/bioretention/', 'manual page') + '.';
      $('gd-add-suggested').hidden = false;
    } else {
      sugg = des.wqvMet && !G._last.miss.tally.length ? '<span class="row-diff">Water quality volume met.</span>' : '';
      $('gd-add-suggested').hidden = true;
    }
    $('gd-suggest').innerHTML = sugg;
    var off = des.practices.filter(function (r) { return r.guidedReuse; }).length;
    var html = '';
    if (des.practices.length) {
      html += '<p class="gd-live">Practices treat <strong>' + f(des.treatedByPractices) + ' cf</strong>' +
        (des.practicesRetainedCf > 0 ? ' and keep ' + f(des.practicesRetainedCf) + ' cf toward the recharge volume' : '') +
        (des.metByRetention > 0 ? '; the full recharge volume is kept, which meets the rest of the water quality volume' : '') +
        '. Still to treat: <strong>' + f(left) + ' cf</strong>.' +
        how('practices', des.practices.some(function (r) { return r.capped || r.belowMin; }) ? 'open' : '') + '</p>';
      des.practices.forEach(function (r) {
        if (r.guidedReuse) return;
        var notes = [];
        if (r.capped) notes.push('pretreatment credit capped at ' + TR55.CONFIG.methods.pretreatCapPct + '% of its WQv');
        if (r.belowMin) notes.push('treats less than ' + TR55.CONFIG.methods.minTreatmentPct + '% of its WQv (IDALS spreadsheet rule, under review)');
        if (G.practiceDetailNotes) notes = notes.concat(G.practiceDetailNotes(r));
        if (TR55.UI.pretreatMissing(r, des.practices)) notes.push('choose the pretreatment ahead of it, or None needed');
        if (notes.length) html += '<div class="practice-warn">Practice ' + (r.row - off) + ' (' + r.label + '): ' + notes.join('; ') + '.</div>';
      });
    }
    html += warnHtml(des.warnings);
    html += warnHtml(a.built.land.warn.filter(function (w) { return /lot practices/.test(w); }));
    $('gd-prac-result').innerHTML = html;
    renderSources(inp, a);
  }

  /**
   * This design's WQv by source (an estimate). WQv = Rv × depth × area with Rv = a + b × I, which is
   * a × area + b × 100 × (effective impervious acres), so each impervious source gets b × 100 × its acres
   * and lawn and other pervious ground gets the rest; the parts are scaled to the accounting's WQv.
   * Returns [{ key, label, ac, cf }] and the total.
   */
  G.wqvBySource = function (acc) {
    var L = acc.built.land, a = acc.design.acct, wq = TR55.CONFIG.waterQuality;
    var A = L.A, effAc = (a.effImpPct || 0) / 100 * A;
    var roofs = 0, streets = 0, drives = 0, unsplit = 0;
    L.areas.forEach(function (la) {
      if (la.roofs === null) unsplit += la.imp;
      else { roofs += la.roofs; streets += la.streets || 0; drives += la.drives || 0; }
    });
    var take = function (want, from) { var t = Math.min(want, from.v); from.v -= t; return t; };
    var R0 = { v: roofs }, D0 = { v: drives + (L.streetsToSwale ? streets : 0) }, U0 = { v: unsplit };
    var rD = L.discRoofSf / 43560, pD = L.discPaveSf / 43560;
    var rDisc = take(rD, R0); rDisc += take(rD - rDisc, U0);
    var pDisc = take(pD, D0); pDisc += take(pD - pDisc, U0);
    var stConn = L.streetsToSwale ? Math.max(0, streets - Math.max(0, pDisc - drives)) : streets;
    var drConn = Math.max(0, drives - Math.min(pDisc, drives));
    // Driveways are not disconnected and not counted as street drainage (lead, 2026-12-16): they stay in the WQv as pavement.
    var src = [
      { key: 'roofs', label: 'Roofs, connected', ac: R0.v },
      { key: 'roofsDisc', label: 'Roofs, disconnected onto restored lawn', ac: rDisc },
      { key: 'streets', label: 'Streets', ac: stConn },
      { key: 'drives', label: 'Drives, walks and parking', ac: drConn },
      { key: 'drivesDisc', label: 'Drives, walks and parking (or streets to swales), disconnected', ac: pDisc },
      { key: 'unsplit', label: 'Impervious area not split by type', ac: U0.v }
    ];
    var wImp = function (ac) { return wq.rvSlope * 100 * ac; };
    var W = wq.rvIntercept * A + wq.rvSlope * 100 * effAc;
    var total = a.wqvRequired;
    var impAc = src.reduce(function (t, x) { return t + x.ac; }, 0);
    src.forEach(function (x) { x.cf = W > 0 ? total * wImp(x.ac) / W : 0; });
    src.push({ key: 'pervious', label: 'Lawn and other pervious ground', ac: Math.max(0, A - impAc),
      cf: W > 0 ? total * (wq.rvIntercept * A + wq.rvSlope * 100 * Math.max(0, effAc - impAc)) / W : 0 });
    var rowAc = L.areas.reduce(function (t, la) { return t + (la.rowAc || 0); }, 0);
    return { rows: src, total: total, streetsCf: src[2].cf, streetsAc: stConn, rowAc: rowAc, streetPaveAc: streets };
  };

  // Street runoff: practice types for each choice in step 5.
  G.streetRow = function () { return document.querySelector('#practices-gd tbody tr[data-street="1"]'); };

  /** Add a Practices row for the street right-of-way (area and paved share from step 1, volume = its WQv).
   *  The practice type starts as bioretention; the user changes it in the row (lead, 2026-12-17: no drop-down). */
  G.addStreetPractice = function () {
    var src = G.wqvBySource(G._last.acc);
    if (G.streetRow() || !(src.rowAc > 0)) return;
    var tr = TR55.UI.addPractice('gd', { type: 'bioretention', area: +src.rowAc.toFixed(2),
      impPct: Math.round(src.streetPaveAc / src.rowAc * 100), retains: false });
    if (!tr) return;
    tr.dataset.street = '1';
    TR55.UI.refreshPracticeRows('gd');
    G.useStreetVolume();
  };

  /** Fill the street practice's volume with the WQv of the street drainage. */
  G.useStreetVolume = function () {
    var tr = G.streetRow();
    if (!tr) return;
    var area = parseFloat(tr.querySelector('.pr-area').value) || 0, imp = parseFloat(tr.querySelector('.pr-imp').value) || 0;
    // A wet pond's permanent pool is a multiple of the WQv (pond_pool_wqv_multiple, 2).
    tr.querySelector('.pr-vol').value = Math.round(TR55.WQ.wqvCf(area, imp) * TR55.WQ.poolMultiple(tr.querySelector('.pr-type').value));
    G.update();
  };

  function renderSources(inp, a) {
    var ok = !G._last.miss.tally.length;
    $('gd-wq-src-box').hidden = !ok;
    $('gd-street-wrap').hidden = true;
    if (!ok) return;
    var S = G.wqvBySource(a);
    $('gd-wq-src').innerHTML = '<table class="gd-wqsrc"><thead><tr><th class="td-left">Source (this design)</th><th>Area (ac)</th><th>WQv (cf)</th><th>Share</th></tr></thead><tbody>' +
      S.rows.filter(function (x) { return x.ac > 1e-9 || x.key === 'pervious'; }).map(function (x) {
        return '<tr><td class="td-left">' + x.label + '</td><td>' + f(x.ac, 2) + '</td><td>' + f(x.cf) + '</td><td>' + f(S.total > 0 ? x.cf / S.total * 100 : 0) + '%</td></tr>';
      }).join('') + '<tr class="tot"><th class="td-left">Total</th><td>' + f(a.built.land.A, 2) + '</td><td>' + f(S.total) + '</td><td>100%</td></tr></tbody></table>' +
      '<p class="hint">Estimate: the WQv split by each source&rsquo;s share of the runoff coefficient. Disconnected roofs are held in the ' +
      'restored soil (step 4).' + how('wqv-by-source', 'estimate') + '</p>';
    if (!(S.rowAc > 0)) return;
    $('gd-street-wrap').hidden = false;
    var des = a.design.acct, tr = G.streetRow(), credited = 0;
    if (tr) {
      var n = Array.prototype.indexOf.call(tr.parentNode.children, tr) + 1 + des.practices.filter(function (r) { return r.guidedReuse; }).length;
      des.practices.forEach(function (r) { if (r.row === n) credited = r.treated; });
    }
    var left = Math.min(des.stillNeeded, Math.max(0, S.streetsCf - credited));
    $('gd-street-line').innerHTML = 'Streets make about <strong>' + f(S.streetsCf) + ' cf</strong> (' + f(S.total > 0 ? S.streetsCf / S.total * 100 : 0) +
      '%) of this design&rsquo;s WQv. Street runoff goes straight to the storm sewer, so a practice that receives it must treat it.' +
      (left > 0.5 ? ' About <strong>' + f(left) + ' cf</strong> of the WQv still to treat is street runoff.' : '') + how('street-runoff', 'assumed');
    var html = '';
    var add = $('gd-street-add');
    add.hidden = !!tr;
    add.textContent = 'Add a practice for the street right-of-way (' + f(S.rowAc, 2) + ' ac, ' + f(S.rowAc > 0 ? S.streetPaveAc / S.rowAc * 100 : 0) + '% paved)';
    if (tr) {
      var area = parseFloat(tr.querySelector('.pr-area').value) || 0, imp = parseFloat(tr.querySelector('.pr-imp').value) || 0;
      if (tr.querySelector('.pr-type').value === 'rain-garden') {
        html += '<p class="practice-warn">A rain garden is a practice owners usually add on their own lot after development, not for street runoff. ' +
          'Choose another practice type for the street row.</p>';
      }
      var sw = TR55.WQ.wqvCf(area, imp);
      html += '<p class="gd-live">Practice ' + (Array.prototype.indexOf.call(tr.parentNode.children, tr) + 1) + ' takes the street drainage: ' +
        f(area, 2) + ' ac of right-of-way, ' + f(imp) + '% paved. Credited: <strong>' + f(credited) + ' cf</strong>.</p>' +
        '<details class="gd-help"><summary>Help me calculate this<span class="sr-only"> (street practice volume)</span></summary><div class="gd-help-body">' +
        '<p>The WQv of the street drainage is ' + f(sw) + ' cf (' + f(area, 2) + ' ac at ' + f(imp) + '% impervious). A practice that provides at least ' +
        'this volume below its overflow treats all of it.</p>' +
        '<button type="button" class="btn btn-sm btn-outline" id="gd-street-vol">Use ' + f(sw) + ' cf as the volume</button></div></details>' +
        '<p class="hint">Add pretreatment ahead of it for winter sand and salt. ' +
        '<a href="../../planning/principles/winter/" target="_top">Winter operations and low-salt design</a> &middot; ' +
        '<a href="../../pretreatment/" target="_top">Pretreatment</a></p>';
    }
    var wasOpen = !!document.querySelector('#gd-street-out details[open]');
    $('gd-street-out').innerHTML = html;
    if (wasOpen && document.querySelector('#gd-street-out details')) document.querySelector('#gd-street-out details').open = true;
    if ($('gd-street-vol')) $('gd-street-vol').addEventListener('click', G.useStreetVolume);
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
  // Practices the developer builds on lots (step 5, optional; proposed credit for
  // committee review, lead 2026-12-11). Each practice becomes an ordinary Practices row.
  // -------------------------------------------------------------------------
  G.LOT_IDS = ['gd-lot-n', 'gd-lot-rb-n', 'gd-lot-rb-gal', 'gd-lot-rb-roof', 'gd-lot-pp', 'gd-lot-rg'];
  G.LOT_CHECKS = ['gd-lot-rb-drain'];

  /** Share of the rain barrel volume credited (%), CONFIG.lotPractices.barrelCreditPct (proposed, 50%). */
  G.barrelCreditPct = function () {
    var lp = TR55.CONFIG.lotPractices, v = lp ? parseFloat(lp.barrelCreditPct) : NaN;
    return isFinite(v) && v >= 0 ? Math.min(100, v) : 50;
  };

  /**
   * Rows for lot practices. o: { lots, barrels, gallons, barrelRoofSf, barrelDrain, patioSf, rgRoofSf } (per lot).
   * Rain barrels (rainwater harvesting): credited only with a slow drain to lawn or a planting bed; volume =
   * lots × barrels × gallons ÷ 7.48 × barrelCreditPct, capped at the WQv of the roofs they drain. Permeable patio:
   * area = lots × patio, 100% impervious, volume = its WQv. Rain garden: drainage = lots × roof, 100% impervious,
   * volume = its WQv. All retain volume. Rows that take roof runoff carry roofSf (all lots) for the roof budget.
   */
  G.lotPracticeRows = function (o) {
    var n = Math.max(0, Math.round(o.lots || 0)), rows = [], msgs = [];
    if (!(n > 0)) return { rows: rows, msgs: ['Enter the number of lots.'] };
    var ac = function (sf) { return +(n * sf / 43560).toFixed(4); };
    var wqv = function (a) { return Math.round(TR55.WQ.wqvCf(a, 100)); };
    if (o.barrels > 0 && o.gallons > 0) {
      if (!(o.barrelRoofSf > 0)) {
        msgs.push('Enter the roof area draining to the barrels.');
      } else if (!o.barrelDrain) {
        msgs.push('Rain barrels get no credit without a slow drain to lawn or a planting bed, so no barrel row was added.');
      } else {
        var ba = ac(o.barrelRoofSf), store = n * o.barrels * o.gallons / 7.48 * G.barrelCreditPct() / 100;
        rows.push({ type: 'rwh', area: ba, impPct: 100, volume: Math.round(Math.min(store, TR55.WQ.wqvCf(ba, 100))), retains: true,
          roofSf: n * o.barrelRoofSf });
      }
    }
    if (o.patioSf > 0) {
      var pa = ac(o.patioSf);
      rows.push({ type: 'perm-pave', area: pa, impPct: 100, volume: wqv(pa), retains: true });
    }
    if (o.rgRoofSf > 0) {
      var ra = ac(o.rgRoofSf);
      rows.push({ type: 'rain-garden', area: ra, impPct: 100, volume: wqv(ra), retains: true, roofSf: n * o.rgRoofSf });
    }
    return { rows: rows, msgs: msgs };
  };

  /** The step 5 lot boxes as plain data. */
  G.readLots = function () {
    var v = function (id) { return Math.max(0, parseFloat($(id).value) || 0); };
    return { lots: v('gd-lot-n'), barrels: v('gd-lot-rb-n'), gallons: v('gd-lot-rb-gal'), barrelRoofSf: v('gd-lot-rb-roof'),
      barrelDrain: $('gd-lot-rb-drain').checked, patioSf: v('gd-lot-pp'), rgRoofSf: v('gd-lot-rg') };
  };

  /** Roof area (sf, all lots) sent to the lot practice rows already in the Practices table. */
  G.lotRowsRoofSf = function () {
    var t = 0;
    document.querySelectorAll('#practices-gd tbody tr[data-lot="1"]').forEach(function (tr) { t += parseFloat(tr.dataset.lotRoof) || 0; });
    return t;
  };

  /**
   * Roof area budget for the lot practices (sf). roofs: the roofs from step 1 (or lots × roof area per lot when
   * step 1 has no roofs); less the roofs disconnected in step 4; less the roofs
   * entered in the lot boxes (to barrels with a slow drain, and to rain gardens). over: the lot roofs do not fit.
   */
  G.lotRoofBudget = function (inp, L, o) {
    o = o || G.readLots();
    var n = Math.max(0, Math.round(o.lots || 0));
    var roofs = L && L.roofsKnown && L.roofSf > 0 ? L.roofSf : n * (inp.roofSfPerLot || 0);
    var disc = L ? L.discRoofSf || 0 : 0;
    var rb = o.barrels > 0 && o.gallons > 0 && o.barrelDrain ? n * o.barrelRoofSf : 0;
    var rg = n * o.rgRoofSf;
    var afterStep4 = roofs - disc;
    return { roofs: roofs, disc: disc, rb: rb, rg: rg, afterStep4: afterStep4, left: afterStep4 - rb - rg,
      over: roofs > 0 && rb + rg > Math.max(0, afterStep4) + 1 };
  };

  /** Live roof budget line and the Add button state in the lot box. */
  function renderLots(inp, a) {
    if (!$('gd-lot-budget')) return;
    $('gd-lot-rb-pct').textContent = f(G.barrelCreditPct()) + '%';
    var L = a.built.land, o = G.readLots(), b = G.lotRoofBudget(inp, L, o);
    var html = '';
    if (b.roofs > 0) {
      html = '<p class="hint"><strong>Roof area:</strong> ' + f(b.roofs) + ' sf of roofs' +
        (b.disc > 0 ? ' − ' + f(b.disc) + ' sf disconnected in step 4' : '') +
        (b.rb > 0 ? ' − ' + f(b.rb) + ' sf to rain barrels' : '') +
        (b.rg > 0 ? ' − ' + f(b.rg) + ' sf to rain gardens' : '') +
        ' = <strong>' + f(b.left) + ' sf</strong> left.</p>';
    } else if (o.lots > 0) {
      html = '<p class="hint">Enter the site in step 1 to check the roof area.</p>';
    }
    $('gd-lot-budget').innerHTML = html;
    var add = $('gd-lot-add'), blk = $('gd-lot-block');
    add.disabled = b.over;
    blk.hidden = !b.over;
    blk.textContent = b.over ? 'Not added: the roofs entered (' + f(b.rb + b.rg) + ' sf) are more than the roof area left after step 4 (' +
      f(Math.max(0, b.afterStep4)) + ' sf).' : '';
  }

  /** Read the step 5 lot boxes, replace any earlier lot rows with new ones, and update. */
  G.addLotPractices = function () {
    var o = G.readLots();
    var inp = G.read(), b = G.lotRoofBudget(inp, G.landUse(inp), o);
    if (b.over) {
      $('gd-lot-msg').textContent = '';
      G.update();
      return { rows: [], msgs: ['blocked'], blocked: true };
    }
    var res = G.lotPracticeRows(o);
    var roofLot = parseFloat($('gd-roof-lot').value) || 0;
    if (roofLot > 0 && o.rgRoofSf + (o.barrelDrain ? o.barrelRoofSf : 0) > roofLot) {
      res.msgs.push('The roof areas add up to more than the roof area per lot in step 1 (' + f(roofLot) + ' sf).');
    }
    document.querySelectorAll('#practices-gd tbody tr[data-lot="1"]').forEach(function (tr) { tr.remove(); });
    var added = 0;
    res.rows.forEach(function (r) {
      var tr = TR55.UI.addPractice('gd', r);
      if (tr) { tr.dataset.lot = '1'; if (r.roofSf) tr.dataset.lotRoof = String(r.roofSf); added++; }
    });
    TR55.UI.refreshPracticeRows('gd');
    if (added < res.rows.length) res.msgs.push('The Practices table is full (12 rows).');
    $('gd-lot-msg').textContent = (added ? added + ' practice row' + (added > 1 ? 's' : '') + ' added (proposed credit). ' :
      (res.msgs.length ? '' : 'Enter rain barrels, a patio area or a roof area per lot. ')) + res.msgs.join(' ');
    G.update();
    return res;
  };

  // -------------------------------------------------------------------------
  // Summary
  // -------------------------------------------------------------------------
  function pctChange(a, b) { return a > 0 ? (b - a) / a * 100 : 0; }

  function renderSummary(inp) {
    var box = $('gd-summary');
    var miss = G.missing(inp).summary;
    $('gd-open-adv').disabled = !!miss.length;
    $('gd-print').disabled = !!miss.length;
    $('gd-csv').disabled = !!miss.length;
    if (miss.length) {
      box.innerHTML = '<p class="practice-warn">To see the summary, enter in step 1: ' + miss.join(', ') + '.</p>';
      G._lastRun = null;
      return;
    }
    var out = G.computeAll(inp);
    G._lastRun = out;
    var pre = out.entries[0], conv = out.entries[1], des = out.entries[2];
    if (!pre.res || !conv.res || !des.res) { box.innerHTML = '<p class="practice-warn">Not enough inputs to run the storms.</p>'; return; }
    var cA = conv.acct, dA = des.acct;
    var needC = conv.savings.practiceNeedWith, needD = des.savings.practiceNeedWith;
    var revC = Math.max(0, cA.revRequired - cA.retainedCf);
    var revD = Math.max(0, des.savings.withSD.revRequired - des.savings.withSD.retainedCf);
    var saved = needC - needD, savedPct = needC > 0 ? saved / needC * 100 : 0;

    var sentence = saved > 0.5
      ? 'Site design reduced the volume practices must treat by <strong>' + f(savedPct) + '% (' + f(saved) + ' cf)</strong>' +
        (revC - revD > 0.5 ? ', and the recharge volume still to keep by ' + f(pctChange(revC, revD) * -1) + '% (' + f(revC - revD) + ' cf)' : '') + '.'
      : 'No site design entered yet. Practices must treat the full volume required before site design.';
    var p10c = conv.res.periods['10-yr'], p10d = des.res.periods['10-yr'];
    if (p10c && p10d && p10c.qp > 0) {
      var dq = pctChange(p10c.qp, p10d.qp);
      if (Math.abs(dq) >= 0.5) sentence += ' The 10-year peak flow is ' + f(Math.abs(dq)) + '% ' + (dq < 0 ? 'lower' : 'higher') + ' than before site design.';
    }

    var rows = [];
    G.summaryRows(out).forEach(function (r) {
      if (r.group) { rows.push('<tr class="gd-group"><th colspan="5" class="td-left">' + r.group + '</th></tr>'); return; }
      var unit = r.unit ? ' ' + r.unit : '', c = r.c, d = r.d, ch = '';
      if (c !== null && d !== null && isFinite(c) && isFinite(d)) {
        var diff = d - c;
        var p = c !== 0 ? diff / c * 100 : 0;
        ch = Math.abs(diff) < Math.pow(10, -r.dec) / 2 ? '<span class="hint">same</span>'
          : '<span class="' + (diff < 0 ? 'row-diff' : 'row-diff-neg') + '">' + (diff > 0 ? '+' : '−') + f(Math.abs(diff), r.dec) + unit +
            (c !== 0 ? ' (' + (p > 0 ? '+' : '−') + f(Math.abs(p)) + '%)' : '') + '</span>';
      }
      var cell = function (v) { return v === null ? '<span class="hint">—</span>' : f(v, r.dec) + unit; };
      var hw = r.how ? how(r.how[0], r.how[1]) : '';
      rows.push('<tr><th scope="row" class="td-left">' + r.label + (r.note || hw ? '<div class="hint">' + (r.note || '') + hw + '</div>' : '') + '</th>' +
        '<td>' + cell(r.e) + '</td><td>' + cell(c) + '</td><td><strong>' + cell(d) + '</strong></td><td>' + ch + '</td></tr>');
    });

    var bar = function (label, c, d, unit) {
      var mx = Math.max(c, d, 1);
      return '<div class="gd-cmp"><div class="gd-cmp-label">' + label + '</div>' +
        '<div class="gd-cmp-row"><span class="gd-cmp-name">Before site design</span><span class="gd-cmp-track"><span class="gd-cmp-bar conv" style="width:' + (c / mx * 100) + '%"></span></span><span class="gd-cmp-val">' + f(c) + unit + '</span></div>' +
        '<div class="gd-cmp-row"><span class="gd-cmp-name">This design</span><span class="gd-cmp-track"><span class="gd-cmp-bar des" style="width:' + (d / mx * 100) + '%"></span></span><span class="gd-cmp-val">' + f(d) + unit + '</span></div></div>';
    };

    var L = out.built.land;
    var items = [];
    var add = function (t) { items.push('<li>' + t + '</li>'); };
    var multi = inp.areas.length > 1;
    var devText = function (ar, la) {
      if (ar.dev === 'none') return 'not developed (kept as is)';
      return (la.pct !== null ? TR55.UI.devTypeLabel(ar.dev).replace(/^Residential, /, 'residential, ') + ' (' + la.pct + '% impervious), ' : '') +
        'impervious area ' + f(la.imp, 2) + ' ac';
    };
    var keptText = function (o) {
      return [o.woodsAc ? f(o.woodsAc, 2) + ' ac woods' + (multi ? '' : ' (' + inp.woodsCond.toLowerCase() + (inp.tsi ? ', good after timber stand improvement' : '') + ')') : '',
        o.prairieAc ? f(o.prairieAc, 2) + ' ac prairie or meadow' : '',
        o.bufferAc ? f(o.bufferAc, 2) + ' ac stream buffer' : ''].filter(Boolean).join(', ');
    };
    if (!multi) {
      var a0 = inp.areas[0], l0 = L.areas[0];
      add('Site: ' + f(inp.area, 2) + ' ac, soil group ' + inp.hsg + '; land cover today: ' + inp.existing + '; ' +
        (a0.dev === 'manual' ? 'impervious area ' + f(L.imp, 2) + ' ac (' + f(L.imp / inp.area * 100) + '%)' : devText(a0, l0) + ' (' + f(L.imp / inp.area * 100) + '% of the site)') + '.');
      if (L.protectedAc > 0) add('Kept out of grading ' + PROPOSED + ': ' + keptText(inp) + '.');
      if (L.sqr > 0) add('Soil quality restoration: ' + f(L.sqr, 2) + ' ac at ' + TR55.UI.RESTORE_LABEL[inp.sqrDepth] + ', ' + TR55.CONFIG.topsoil.somPercent + '% organic matter.');
      if (L.pc > 0) add('Converted to native prairie: ' + f(L.pc, 2) + ' ac.');
    } else {
      add('Site: ' + f(inp.area, 2) + ' ac in ' + inp.areas.length + ' areas; impervious area ' + f(L.imp, 2) + ' ac (' + f(L.imp / inp.area * 100) + '%).');
      inp.areas.forEach(function (ar, i) {
        var la = L.areas[i];
        var parts = [f(ar.area, 2) + ' ac, soil group ' + ar.hsg + ', today ' + ar.existing.toLowerCase(), devText(ar, la)];
        if (la.protectedAc > 0) parts.push('kept out of grading: ' + keptText(ar));
        if (la.sqr > 0) parts.push(f(la.sqr, 2) + ' ac restored');
        if (la.pc > 0) parts.push(f(la.pc, 2) + ' ac converted to prairie');
        add('<strong>' + esc(G.areaLabel(ar, i)) + ':</strong> ' + parts.join('; ') + '.');
      });
      if (L.protectedAc > 0) add('Natural areas kept ' + PROPOSED + ': ' + f(L.protectedAc, 2) + ' ac' + (inp.woodsAc > 0 ? '; woods ' + inp.woodsCond.toLowerCase() +
        (inp.tsi ? ', good after timber stand improvement' : '') : '') + '.');
      if (L.sqr > 0) add('Soil quality restoration: ' + f(L.sqr, 2) + ' ac in all at ' + TR55.UI.RESTORE_LABEL[inp.sqrDepth] + ', ' + TR55.CONFIG.topsoil.somPercent + '% organic matter.');
    }
    if (inp.newDecid || inp.newEver || inp.preservedTrees) add('Trees: ' + inp.newDecid + ' new deciduous, ' + inp.newEver + ' new evergreen, ' + inp.preservedTrees + ' preserved (' + f(des.treeCreditCf) + ' cf).');
    var dsc = des.soilCredit && des.soilCredit.disc;
    if (dsc) add('Disconnection ' + PROPOSED + ': ' + f(dsc.impSf) + ' sf onto ' + f(dsc.receivingAc, 2) + ' ac of restored lawn' +
      (multi ? ' in ' + esc(G.areaLabel(inp.areas[inp.discArea], inp.discArea)) : '') +
      (dsc.meetsLimits ? '; ' + f(dsc.heldWqvCf) + ' cf held in the soil.' : '; not credited (limits not confirmed).'));
    dA.practices.forEach(function (r) { add('Practice: ' + r.label + ', ' + f(r.area, 2) + ' ac, ' + f(r.volume) + ' cf provided, ' + f(r.treated) + ' cf credited.'); });

    var sumWarn = L.warn.filter(function (w) { return /lot practices/.test(w); });
    // Keep sections and detail lines open across updates.
    var openIds = Array.prototype.filter.call(box.querySelectorAll('details[id]'), function (d) { return d.open; }).map(function (d) { return d.id; });
    var openLed = Array.prototype.filter.call(box.querySelectorAll('.gd-led-toggle'), function (b) { return b.getAttribute('aria-expanded') === 'true'; }).map(function (b) { return b.dataset.led; });
    var sec = function (id, title, html, open) {
      return '<details class="gd-details gd-sec" id="' + id + '"' + (open ? ' open' : '') + '><summary>' + title + '</summary>' + html + '</details>';
    };
    var needs = G.needsList(inp, out);
    var planShort = (out.outlets || []).some(function (R) { return R.plan && G.planVerdict(R.plan).status === 'short'; });
    box.innerHTML =
      '<div class="summary-callout gd-sentence">' + sentence + '</div>' + warnHtml(sumWarn) +
      (G.ledgerHtml ? G.ledgerHtml(inp, out) : G.requirementsHtml(inp, out)) + (G.compareHtml ? G.compareHtml(inp, out) : '') +
      sec('gd-allres', 'All results: existing, before site design and this design',
        '<div class="gd-sum-grid"><div>' + bar('Volume practices must treat', needC, needD, ' cf') +
          bar('Recharge volume practices must keep', revC, revD, ' cf') +
          (p10c && p10d ? bar('10-year runoff volume', p10c.vol.cubicFeet, p10d.vol.cubicFeet, ' cf') : '') + '</div>' +
        '<div><h4>' + (inp.name ? inp.name.replace(/</g, '&lt;') + ': ' : '') + 'what this design includes</h4><ul class="gd-inputs">' + items.join('') + '</ul>' +
        '<p class="hint">Before site design: the same site built without the site design practices (woods graded, soil not restored, no trees or disconnection)' +
        (inp.areas.some(function (ar) { return ar.dev === 'none'; }) ? '; areas not developed are the same in all three' : '') +
        '. Existing: the site today.</p></div></div>' +
        '<div style="overflow-x:auto"><table class="results-table gd-sum-table"><thead><tr><th scope="col" class="td-left">Result</th>' +
        '<th scope="col" title="The site today.">Existing</th><th scope="col" title="The same site built without the site design practices (woods graded, soil not restored, no trees or disconnection). Used for the required amounts, to measure how much site design helps meet each requirement.">Before site design</th>' +
        '<th scope="col">This design</th><th scope="col">Change</th></tr></thead><tbody>' +
        rows.join('') + '</tbody></table></div>' +
        '<p class="hint" style="margin-top:8px">Methods: ' + $('gd-methods').textContent + ' Proposed credit methods (natural areas, timber stand ' +
        'improvement, flat and preserved tree credits, disconnection) are drafts for committee review: ' +
        link('../../hydrology/credits/', 'Credits for site design') + '.</p>', false) +
      sec('gd-outlets-box', 'Allowable release and detention by storm' + ((out.outlets || []).length > 1 ? ', each outlet' : ''), G.outletsSummaryHtml(inp, out, { noTitle: true, noNeeds: true }), planShort) +
      sec('gd-needs-box', 'What this design still needs (' + needs.length + ')', '<ul class="gd-inputs">' + needs.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>', false) +
      (G.safetyHtml ? G.safetyHtml(inp, out) : '') +
      G.checklistHtml(inp, out) +
      (inp.jur && TR55.Jurisdictions ? TR55.Jurisdictions.summaryHtml(TR55.Jurisdictions.evaluate(inp.jur, inp, out)) : '');
    openIds.forEach(function (id) { var d = $(id); if (d) d.open = true; });
    openLed.forEach(function (k) {
      var b = box.querySelector('.gd-led-toggle[data-led="' + k + '"]');
      if (b) { b.setAttribute('aria-expanded', 'true'); box.querySelectorAll('tr[data-led="' + k + '"]').forEach(function (tr) { tr.hidden = false; }); }
    });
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
          usedPct: tr.querySelector('.pr-used') ? tr.querySelector('.pr-used').value : '',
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
        TR55.UI.addSubarea(k, true);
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
            volume: p.volume, retains: p.retains, drainsTo: p.drainsTo, usedPct: parseFloat(p.usedPct) || 0 });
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
        // Sub-areas with the same cover, soil group and treatment are combined into one row.
        rows: p.subareas.reduce(function (out, s) {
          var r = { cover: s.coverType, hsg: s.baseHSG, decomp: isRef ? null : (s.decompacted === false ? 'no' : 'yes'),
                    restore: isRef ? null : s.restoration, area: s.area, cn: s.cn };
          var same = out.filter(function (o) { return o.cover === r.cover && o.hsg === r.hsg && o.decomp === r.decomp && o.restore === r.restore; })[0];
          if (same) same.area += r.area; else out.push(r);
          return out;
        }, []),
        practices: (p.practices || []).map(function (q) {
          return { type: q.type, area: q.area, impPct: q.impPct === null || q.impPct === undefined ? '' : q.impPct,
                   volume: q.volume, retains: q.retains, drainsTo: q.drainsTo, usedPct: q.usedPct || 0 };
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
      scen: { pre: scen(b.pre, nm + 'Existing condition', true), s1: scen(b.conv, nm + 'Before site design', false),
              s2: scen(b.design, nm + 'This design', false) }
    };
  };

  G.openAdvanced = function () {
    if (G.missing(G.read()).summary.length) return;
    G.writeAdvanced(G.toSnapshot(G.read()));
    TR55.UI.markStale();
    TR55.UI.openFilledFolds($('scenarios-container'));
    document.querySelector('[data-tab="tab-input"]').click();
    var sc = $('scenarios-container');
    if (sc) sc.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var note = $('adv-loaded-note');
    if (note) {
      note.hidden = false;
      note.innerHTML = 'Loaded from Guided design: Pre-Development = existing condition, Scenario 1 = before site design, ' +
        'Scenario 2 = this design. Click <strong>Calculate &amp; Compare Scenarios</strong> for the full results.';
    }
  };

})();
