/**
 * TR-55 BMP Comparison Calculator — Main initialization and event wiring
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    TR55.UI.initTabs();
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

    // Iowa / ISWMM rainfall preset
    var iowaBtn = document.getElementById('btn-iowa-rainfall');
    if (iowaBtn) {
      iowaBtn.addEventListener('click', function () {
        for (var rp in TR55.IOWA_RAINFALL) {
          var el = document.getElementById('rain-' + rp.replace('-yr', 'yr'));
          if (el) el.value = TR55.IOWA_RAINFALL[rp];
        }
      });
    }

    document.getElementById('btn-calculate').addEventListener('click', runCalculation);

    var valBtn = document.getElementById('btn-validate');
    if (valBtn) valBtn.addEventListener('click', TR55.UI.runValidation);

    var ccBtn = document.getElementById('btn-canopy-calc');
    if (ccBtn) ccBtn.addEventListener('click', TR55.UI.calculateCanopyCredit);

    // Show the actual per-tree volume credit used in scenario calcs on the canopy tab.
    var tp = TR55.CONFIG.treePlanting;
    var cd = document.getElementById('canopy-decid-cf');
    var ce = document.getElementById('canopy-ever-cf');
    if (cd) cd.textContent = tp.deciduousVolumeCf;
    if (ce) ce.textContent = tp.evergreenVolumeCf;
  });

  function runCalculation() {
    var entries = TR55.UI.SCENARIOS.map(function (s) {
      var params = TR55.UI.readScenarioParams(s.key);
      return { meta: s, params: params, name: TR55.UI.scenarioName(s.key), res: null };
    });

    // At least one post-development scenario is required.
    var posts = entries.filter(function (e) { return !e.meta.ref; });
    var havePost = posts.some(function (e) { return e.params.subareas.length > 0; });
    if (!havePost) {
      alert('Add at least one post-development scenario (Scenario 1 or 2) with sub-areas.');
      return;
    }

    // Any scenario with sub-areas needs a Tc.
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (e.params.subareas.length > 0 && e.params.tcOverride === null) {
        alert(e.name + ': enter a Tc (minutes) value.');
        return;
      }
    }

    // Apply rainfall adjustment factors. For each scenario and storm:
    //   depth x climateFactor x (1 + climateUpliftPct[storm]/100) x (post-dev ? proposedFactor : 1)
    // climateFactor is a blanket multiplier; climateUpliftPct is the per-storm
    // climate-change increase (larger for rarer storms); proposedFactor is an
    // extra bump applied only to post-development scenarios.
    var rf = TR55.CONFIG.rainfall || {};
    var climate = rf.climateFactor || 1;
    var proposed = rf.proposedFactor || 1;
    var uplift = rf.climateUpliftPct || {};
    entries.forEach(function (e) {
      var scenMult = climate * (e.meta.ref ? 1 : proposed);
      for (var rp in e.params.rainfall) {
        var up = 1 + ((uplift[rp] || 0) / 100);
        e.params.rainfall[rp] = e.params.rainfall[rp] * scenMult * up;
      }
    });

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
    document.querySelector('[data-tab="tab-results"]').click();
  }
})();
