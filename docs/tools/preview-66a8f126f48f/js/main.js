/**
 * TR-55 BMP Comparison Calculator — Main initialization and event wiring
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    TR55.UI.initTabs();
    TR55.UI.buildMethodsCard();
    TR55.UI.buildScenarioCards();
    TR55.UI.buildAssumptionsPanel();

    // Populate default rainfall values
    var defaults = TR55.DEFAULT_RAINFALL;
    for (var rp in defaults) {
      var key = 'rain-' + rp.replace('-yr', 'yr');
      var el = document.getElementById(key);
      if (el) el.value = defaults[rp];
    }

    // Seed one sub-area per scenario
    TR55.UI.SCENARIOS.forEach(function (s) { TR55.UI.addSubarea(s.key); });

    // Default Tc helper segments
    TR55.UI.addTcSegment('helper', 'sheet');
    TR55.UI.addTcSegment('helper', 'shallow');

    // Tc helper buttons
    document.querySelectorAll('[data-tc-add]').forEach(function (btn) {
      btn.addEventListener('click', function () { TR55.UI.addTcSegment('helper', btn.dataset.tcAdd); });
    });
    var tcCompute = document.getElementById('btn-compute-tc');
    if (tcCompute) tcCompute.addEventListener('click', TR55.UI.computeHelperTc);

    // Site soil-group default (if present) → refresh CN auto-fills.
    // HSG now lives per sub-area; new rows default to B via TR55.UI.defaultHSG().
    var soilGroupEl = document.getElementById('soil-group');
    if (soilGroupEl) soilGroupEl.addEventListener('change', TR55.UI.updateAllCNs);

    // Summary design-storm selector
    var dsSel = document.getElementById('design-storm');
    if (dsSel) {
      TR55.RETURN_PERIODS.forEach(function (rp) {
        var o = document.createElement('option');
        o.value = rp; o.textContent = rp;
        if (rp === TR55.UI.DESIGN_STORM) o.selected = true;
        dsSel.appendChild(o);
      });
      dsSel.addEventListener('change', function () {
        TR55.UI.DESIGN_STORM = dsSel.value;
        if (TR55.UI._lastEntries) TR55.UI.displayResults(TR55.UI._lastEntries);
      });
    }

    // Storm-of-record controls (show/hide, mode switch, hyetograph preview)
    TR55.UI.initRecordStorm();

    // County rainfall selector (NOAA Atlas 14 by county, from the manual)
    var countySel = document.getElementById('rain-county');
    function fillDepths(map) {
      for (var rp in map) {
        var el = document.getElementById('rain-' + rp.replace('-yr', 'yr'));
        if (el && map[rp] !== undefined) el.value = map[rp];
      }
    }
    if (countySel) {
      countySel.addEventListener('change', function () {
        var v = countySel.value;
        if (v === '__builtin') fillDepths(TR55.IOWA_RAINFALL);
        else if (v) fillDepths(TR55.Manual.countyDepths(TR55.Manual.rainfall, v) || {});
        TR55.UI.markStale();
      });
      // Typing a depth by hand switches the selector back to manual entry.
      TR55.RETURN_PERIODS.forEach(function (rp) {
        var el = document.getElementById('rain-' + rp.replace('-yr', 'yr'));
        if (el) el.addEventListener('input', function () { countySel.value = ''; });
      });
    }

    // Load the manual's design values and county rainfall; fall back silently.
    TR55.Manual.load().then(function () {
      if (TR55.Manual.loaded) {
        TR55.UI._defaultConfig = JSON.parse(JSON.stringify(TR55.CONFIG));
        TR55.UI.buildMethodsCard();
        TR55.UI.buildAssumptionsPanel();
        TR55.UI.refreshMethodText();
        TR55.UI.syncCanopyTab();
        TR55.UI.updateAllCNs();
      }
      TR55.UI.refreshMethodText();
      TR55.UI.showTcMin();
      // The built-in central Iowa depths may have changed to the register's values: refill them.
      if (countySel && countySel.value === '__builtin') {
        fillDepths(TR55.IOWA_RAINFALL);
        if (TR55.Guided && TR55.Guided._ready) TR55.Guided.update();
      }
      var rain = TR55.Manual.rainfall;
      if (countySel && rain) {
        var grp = document.createElement('optgroup');
        grp.label = 'Iowa counties (NOAA Atlas 14, 24-hour)';
        rain.counties.forEach(function (c) {
          var o = document.createElement('option');
          o.value = c.county; o.textContent = c.county + ' County';
          grp.appendChild(o);
        });
        countySel.appendChild(grp);
        if (TR55.Guided) TR55.Guided.addCounties(rain.counties);
      } else {
        var h = document.getElementById('rain-county-hint');
        if (h) h.innerHTML = 'The county list loads from the manual&rsquo;s website, so it is not available when the ' +
          'calculator is opened as a file. Enter depths by hand or use the built-in central Iowa values.';
      }
    });

    document.getElementById('btn-calculate').addEventListener('click', runCalculation);

    // Results out of date: any change on the Advanced tab after a calculation (the Tc helper excepted)
    // shows a notice near the button and on the Results tab until Calculate & Compare is pressed again.
    var tabIn = document.getElementById('tab-input');
    var onAdvChange = function (ev) { if (!ev.target.closest('#tc-helper-card')) TR55.UI.markStale(); };
    tabIn.addEventListener('input', onAdvChange);
    tabIn.addEventListener('change', onAdvChange);
    tabIn.addEventListener('click', function (ev) {
      if (ev.target.closest('#scenarios-container button')) TR55.UI.markStale();
    });
    document.getElementById('results-stale-go').addEventListener('click', function () {
      document.querySelector('[data-tab="tab-input"]').click();
      var b = document.getElementById('btn-calculate');
      b.scrollIntoView({ behavior: 'smooth', block: 'center' });
      b.focus();
    });

    var valBtn = document.getElementById('btn-validate');
    if (valBtn) valBtn.addEventListener('click', TR55.UI.runValidation);

    var ccBtn = document.getElementById('btn-canopy-calc');
    if (ccBtn) ccBtn.addEventListener('click', TR55.UI.calculateCanopyCredit);

    // Show the actual per-tree volume credit used in scenario calcs on the canopy tab.
    TR55.UI.syncCanopyTab();

    // Guided design mode (first tab).
    if (TR55.Guided) TR55.Guided.init();
    TR55.UI.showTcMin();
  });

  // opts.quiet: no alerts (returns false instead); opts.stay: stay on the current tab (validation tests).
  function runCalculation(opts) {
    opts = opts && opts.type === undefined ? opts : {};
    var say = function (m) { if (!opts.quiet) alert(m); };
    var entries = TR55.UI.SCENARIOS.map(function (s) {
      var params = TR55.UI.readScenarioParams(s.key);
      return { meta: s, params: params, name: TR55.UI.scenarioName(s.key), res: null };
    });

    // At least one post-development scenario is required.
    var posts = entries.filter(function (e) { return !e.meta.ref; });
    var havePost = posts.some(function (e) { return e.params.subareas.length > 0; });
    if (!havePost) {
      say('Add at least one post-development scenario (Scenario 1 or 2) with sub-areas.');
      return false;
    }

    // Any scenario with sub-areas needs a Tc.
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (e.params.subareas.length > 0 && e.params.tcOverride === null) {
        say(e.name + ': enter a Tc (minutes) value.');
        return false;
      }
    }

    // Apply rainfall adjustment factors (climate, proposed-condition factors).
    TR55.UI.applyRainfallFactors(entries);

    // Calculate each scenario that has data.
    entries.forEach(function (e) {
      if (e.params.subareas.length > 0) {
        e.res = TR55.Engine.calculateScenario(e.params);
      }
    });

    var hasRef = entries.some(function (e) { return e.meta.ref && e.res; });
    if (!hasRef) {
      // Not fatal — just informs the user that gap/detention need pre-dev.
      console.info('No Pre-Development scenario entered; gap & detention sizing will be limited.');
    }

    TR55.UI.displayResults(entries);
    TR55.UI.renderCharts(entries);
    TR55.UI._hasResults = true;
    TR55.UI.clearStale();
    if (!opts.stay) document.querySelector('[data-tab="tab-results"]').click();
    return true;
  }
  TR55.UI.runCalculation = runCalculation;
})();
