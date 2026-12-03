/**
 * Tree Canopy Credit Estimator
 * Simplified stormwater credit calculations for individual trees
 */
window.TR55 = window.TR55 || {};
TR55.Canopy = {};

/**
 * Impervious Surface Offset Credit (sq ft)
 * @param {number} nDeciduous - Number of new deciduous trees
 * @param {number} nEvergreen - Number of new evergreen trees
 * @param {Array} preservedTrees - [{canopyDiameterFt}] for preserved mature trees
 * @returns {number} Equivalent impervious area credit in sq ft
 */
TR55.Canopy.imperviousOffset = function (nDeciduous, nEvergreen, preservedTrees) {
  var credit = (nDeciduous || 0) * 100 + (nEvergreen || 0) * 200;
  if (preservedTrees) {
    for (var i = 0; i < preservedTrees.length; i++) {
      var d = preservedTrees[i].canopyDiameterFt || 0;
      var canopyArea = Math.PI * Math.pow(d / 2, 2);
      credit += canopyArea * 0.5;
    }
  }
  return credit;
};

/**
 * Flat volume credit per tree (cubic feet)
 * @param {number} nPreserved - Number of preserved trees
 * @param {number} nNew - Number of new trees
 * @returns {number} Volume credit in cubic feet
 */
TR55.Canopy.volumeCredit = function (nPreserved, nNew) {
  return (nPreserved || 0) * 20 + (nNew || 0) * 10;
};

/**
 * Newly planted tree retained-volume credit (cubic feet).
 * Used by the scenario comparison to offset detention storage and runoff load.
 * @param {number} nDeciduous - count of new deciduous trees
 * @param {number} nEvergreen - count of new evergreen trees
 * @returns {number} retained runoff volume credit (cubic feet)
 */
TR55.Canopy.plantingVolumeCredit = function (nDeciduous, nEvergreen) {
  var c = TR55.CONFIG.treePlanting;
  return (nDeciduous || 0) * c.deciduousVolumeCf + (nEvergreen || 0) * c.evergreenVolumeCf;
};

/**
 * MIDS-style credit (simplified, cubic feet)
 * @param {Object} params
 *   .canopyAreaSqft - Tree canopy area (sq ft)
 *   .soilVolumeCf - Available soil volume (cu ft)
 *   .infiltrationRate - Soil infiltration rate (in/hr)
 *   .stormDurationHr - Design storm duration (hours), default 24
 *   .antecedentDryDays - Dry days before storm, default 3
 *   .etRatePerDay - ET rate (in/day), default 0.2
 *   .isDeciduous - Boolean, default true
 * @returns {Object} {infiltration, interception, et, total} all in cubic feet
 */
TR55.Canopy.midsCredit = function (params) {
  var canopyArea = params.canopyAreaSqft || 0;
  var soilVol = params.soilVolumeCf || 0;
  var infRate = params.infiltrationRate || 0.5; // in/hr
  var duration = params.stormDurationHr || 24;
  var dryDays = params.antecedentDryDays || 3;
  var etRate = params.etRatePerDay || 0.2; // in/day
  var interceptionDepth = params.isDeciduous !== false ? 0.04 : 0.06; // inches per event

  // Infiltration: limited by soil volume capacity
  var infiltration = soilVol * infRate * (duration / 24);

  // Interception
  var interception = canopyArea * interceptionDepth / 12; // convert inches to feet, then * sqft = cf

  // Evapotranspiration (pre-storm soil capacity recovery)
  var et = canopyArea * etRate * dryDays / 12;

  var total = infiltration + interception + et;

  return {
    infiltration: infiltration,
    interception: interception,
    et: et,
    total: total
  };
};

/**
 * ISWMM 7.04 (appendix A) canopy interception credit for newly planted trees:
 *   credit (cf) = Ic (in) / 12 × canopy area (sf), per tree
 * Ic = CONFIG.treePlanting.deciduousIcIn / coniferIcIn; canopy area by mature
 * size class (small / medium / mlarge / large), as chosen from the manual's
 * species list. Only trees within the set distance of impervious surface, with
 * enough soil volume, qualify (see the manual page).
 */
TR55.Canopy.canopyInterceptionCredit = function (nDeciduous, sizeDeciduous, nEvergreen, sizeEvergreen) {
  var c = TR55.CONFIG.treePlanting;
  var sf = c.canopySf || {};
  var aD = sf[sizeDeciduous] || 0, aE = sf[sizeEvergreen] || 0;
  return (nDeciduous || 0) * c.deciduousIcIn / 12 * aD +
         (nEvergreen || 0) * c.coniferIcIn / 12 * aE;
};

/** Tree credit (cf) for a scenario, using the method chosen on the inputs tab. */
TR55.Canopy.scenarioTreeCredit = function (params) {
  var m = (TR55.CONFIG.methods || {}).treeMethod || 'flat';
  var planted = m === 'canopy'
    ? TR55.Canopy.canopyInterceptionCredit(params.newDeciduous, params.sizeDeciduous || 'medium',
        params.newEvergreen, params.sizeEvergreen || 'medium')
    : TR55.Canopy.plantingVolumeCredit(params.newDeciduous, params.newEvergreen);
  return planted + TR55.Canopy.preservedTreeCredit(params.preservedTrees);
};

/** Preserved existing trees (proposed flat credit per tree, cf). Trees inside a
 *  credited natural area are not counted again. */
TR55.Canopy.preservedTreeCredit = function (n) {
  var c = TR55.CONFIG.treePlanting.preservedVolumeCf;
  return Math.max(0, n || 0) * (c >= 0 ? c : 20);
};
