/**
 * Water Quality — Simple Method (Schueler 1987)
 *
 * Estimates ANNUAL pollutant loads from a drainage area:
 *   Rv = 0.05 + 0.009 * I            (I = % impervious)
 *   R  = P_annual * Pj * Rv          (annual runoff depth, inches)
 *   L  = loadFactor * R * C * A      (annual load, lb/yr; C in mg/L, A in acres)
 *
 * The UI shows runoffBasedLoads (Rv taken from each scenario's own curve-number
 * runoff, so soil restoration and trees count). scenarioLoads is the textbook
 * imperviousness-only version, kept for validation.
 *
 * Also holds the ISWMM Unified Sizing volumes (Rev / RRv / WQv) and the
 * soil-restoration topsoil storage credit.
 */
window.TR55 = window.TR55 || {};
TR55.WQ = {};

/** Area-weighted effective impervious fraction (%) for a set of sub-areas. */
TR55.WQ.imperviousFraction = function (subareas) {
  var totalArea = 0, weightedImp = 0;
  for (var i = 0; i < subareas.length; i++) {
    var frac = TR55.imperviousFor(subareas[i].coverType);
    weightedImp += frac * subareas[i].area;
    totalArea += subareas[i].area;
  }
  if (totalArea === 0) return 0;
  return weightedImp / totalArea;
};

/** Simple Method runoff coefficient Rv from % impervious. */
TR55.WQ.runoffCoefficient = function (imperviousPct) {
  return 0.05 + 0.009 * imperviousPct;
};

/** Is this a developed cover whose pervious (open-space) portion is subject to
 *  the ISWMM C5-S6 "un-restored open space = 50% impervious" WQv rule? True for
 *  developed covers with pervious area; natural / agricultural covers (woods,
 *  meadow, prairie, pasture, etc.) are exempt — their soils are healthy. */
TR55.WQ.isDevelopedOpenSpace = function (coverType) {
  var dev = TR55.COVER_GROUPS['Development'] || [];
  if (dev.indexOf(coverType) < 0) return false;
  return TR55.BMP.perviousFraction(coverType) > 0;
};

/** Is a sub-area's soil restored to healthy soil >=4" deep (SQR '4-8 in' or '8+ in')? */
TR55.WQ.isRestored = function (restoration) {
  return (TR55.CONFIG.topsoil.sqrDepthInches[restoration] || 0) >= 4;
};

/**
 * Area-weighted EFFECTIVE impervious % for the unified-sizing (WQv/RRv/Rev)
 * volumes, applying ISWMM C5-S6 Section H: a developed cover's pervious portion
 * counts as `unrestoredOpenSpacePct`% impervious when NOT restored to >=4" of
 * healthy soil, and 0% when it is. Hard surfaces and natural covers are unchanged.
 */
TR55.WQ.wqvImperviousFraction = function (subareas) {
  var pct = TR55.CONFIG.waterQuality.unrestoredOpenSpacePct || 0;
  var totalArea = 0, weighted = 0;
  for (var i = 0; i < subareas.length; i++) {
    var sa = subareas[i];
    var baseImp = TR55.imperviousFor(sa.coverType);
    var eff = baseImp;
    if (pct > 0 && !TR55.WQ.isRestored(sa.restoration) && TR55.WQ.isDevelopedOpenSpace(sa.coverType)) {
      eff = baseImp + (pct / 100) * Math.max(0, 100 - baseImp);
    }
    weighted += eff * sa.area;
    totalArea += sa.area;
  }
  return totalArea > 0 ? weighted / totalArea : 0;
};

/**
 * A Unified Sizing required volume (ISWMM small-storm hydrology): the
 * runoff generated from a small design rainfall depth. The standard curve-number
 * equation under-predicts small storms (the initial abstraction swamps them), so
 * ISWMM uses the volumetric runoff coefficient Rv (the small-storm CN adjustment
 * effectively reproduces this). The effective impervious % applies the ISWMM
 * C5-S6 open-space rule (un-restored developed lawns count as partially
 * impervious), so restoring soil lowers this required volume. Restored-soil
 * storage is ALSO credited separately as infiltration (`infiltrationProvided`) —
 * these are two different benefits.
 *   volume (cf) = Rv × depth × area × 3630
 * @param {Object} params       { subareas, totalArea }
 * @param {number} depthInches  design depth (0.5 Rev, 1.0 RRv, 1.25 WQv)
 * @returns {number} required volume (cubic feet)
 */
TR55.WQ.requiredVolume = function (params, depthInches) {
  var area = params.totalArea || 0;
  var Rv = TR55.WQ.runoffCoefficient(TR55.WQ.wqvImperviousFraction(params.subareas || []));
  return Rv * depthInches * area * 3630;
};

/**
 * Adjusted curve number for the water-quality storm (ISWMM 3.01, after Pitt 1994).
 * Standard curve numbers under-predict runoff from storms under about 2 in, so the
 * manual back-solves the curve number that yields the small-storm runoff depth
 * Qa = P × Rv from the SCS runoff equation:
 *   CN = 1000 / (10 + 5P + 10Q − 10 √(Q² + 1.25 Q P))
 * Use ONLY for the water-quality storm; the 1- to 100-yr storms keep standard
 * curve numbers. Check: P = 1.25", 50% impervious (Q = 0.625") → 92.5 (table: 93).
 * @returns {number|null} adjusted curve number, or null when there is no runoff
 */
TR55.WQ.adjustedCN = function (P, Q) {
  if (!(P > 0) || !(Q > 0)) return null;
  if (Q >= P) return 100;
  var cn = 1000 / (10 + 5 * P + 10 * Q - 10 * Math.sqrt(Q * Q + 1.25 * Q * P));
  return Math.min(100, cn);
};

/**
 * Water-quality storm summary for one scenario: effective impervious %, Rv,
 * runoff depth Qa, adjusted curve number and the water-quality peak flow (cfs)
 * from the SCS unit hydrograph with that adjusted curve number, the scenario's
 * own time of concentration and the selected rainfall distribution. Used to size
 * diversions to offline practices and swales. Gross (no credits subtracted).
 */
TR55.WQ.wqPeak = function (params, res, depthInches) {
  var P = depthInches;
  var imp = TR55.WQ.wqvImperviousFraction(params.subareas || []);
  var Rv = TR55.WQ.runoffCoefficient(imp);
  var Qa = P * Rv;
  var cn = TR55.WQ.adjustedCN(P, Qa);
  var peak = 0;
  if (cn && res && params.totalArea > 0) {
    peak = TR55.Hydro.computeHydrograph(params.totalArea, cn, res.Tc, P,
      params.stormType || 'II', res.Fp || 1.0).peak;
  }
  return { imperviousPct: imp, Rv: Rv, Qa: Qa, adjustedCN: cn, peak: peak };
};

/**
 * Water-quality volume accounting for one post-development scenario: what is
 * required, what soil restoration + trees already handle, the user-entered
 * pretreatment credit, and what practices must still treat. Nesting rule: if
 * infiltration retains the full runoff-reduction volume (RRv), the WQv is met.
 * Each slice is capped so the parts add up to the requirement.
 */
TR55.WQ.wqvAccounting = function (wqvReq, rrvReq, infilCf, pretreatPct) {
  var rrvMet = rrvReq > 0 && infilCf >= rrvReq;
  var handled = rrvMet ? wqvReq : Math.min(infilCf, wqvReq);
  var pre = rrvMet ? 0 : Math.min(wqvReq * Math.max(0, pretreatPct || 0) / 100, wqvReq - handled);
  return {
    required: wqvReq,
    handledByInfiltration: handled,
    pretreatmentCf: pre,
    remaining: Math.max(0, wqvReq - handled - pre),
    rrvMet: rrvMet
  };
};

/** Topsoil storage capacity per inch of soil, from texture and SOM%. */
TR55.WQ.topsoilCapacityPerInch = function () {
  var t = TR55.CONFIG.topsoil;
  var table = t.capacityPerInch[t.texture] || t.capacityPerInch['Silty clay loam'];
  var som = Math.max(1, Math.min(8, Math.round(t.somPercent)));
  return table[som] || 0;
};

// Runoff depth (inches) generated by an impervious surface under the 1.25" WQv
// storm: Rv(100% imp) × 1.25 = 0.95 × 1.25 = 1.1875" (ISWMM C5-S6, Table C5-S6-8).
TR55.WQ.IMPERV_WQV_RUNOFF_IN = 1.1875;

/**
 * Impervious area (sq ft) whose WQv can be fully treated by a given volume of
 * surplus soil storage, per ISWMM Table C5-S6-8:
 *   max impervious area = excess storage volume ÷ (1.1875"/12)  [cf ÷ (cf/sf)]
 * i.e. the SQR area's excess storage divided by the impervious WQv runoff depth.
 */
TR55.WQ.imperviousAreaTreated = function (excessStorageCf) {
  return (excessStorageCf > 0) ? excessStorageCf / (TR55.WQ.IMPERV_WQV_RUNOFF_IN / 12) : 0;
};

/**
 * Infiltration / available soil-water storage provided by soil restoration +
 * newly planted trees (cubic feet). Restored topsoil holds (capacity/inch ×
 * depth) inches of water (ISWMM Table C5-S6-6); the first 1.25" (the WQv rainfall
 * that falls on the restored area itself) is reserved, and the EXCESS is available
 * to treat run-on WQv from adjacent impervious areas. Trees add retained volume.
 * @param {Object} params        { subareas w/ restoration & area, totalArea }
 * @param {number} treeCreditCf  tree retained volume (cf)
 * @returns {Object} { sqrCf, treeCf, totalCf, capacityInches }
 */
TR55.WQ.infiltrationProvided = function (params, treeCreditCf) {
  var t = TR55.CONFIG.topsoil;
  var perInch = TR55.WQ.topsoilCapacityPerInch();
  var subs = params.subareas || [];

  var sqrCf = 0;
  for (var i = 0; i < subs.length; i++) {
    var depth = t.sqrDepthInches[subs[i].restoration] || 0;
    if (depth > 0) {
      var capacity = perInch * depth;                       // inches stored
      var usable = Math.max(0, capacity - t.directRainfallInches);
      // Topsoil exists only on the pervious portion of the cover.
      var pervArea = subs[i].area * TR55.BMP.perviousFraction(subs[i].coverType);
      sqrCf += usable * pervArea * 3630;
    }
  }
  var treeCf = treeCreditCf || 0;
  return { sqrCf: sqrCf, treeCf: treeCf, totalCf: sqrCf + treeCf, capacityInches: perInch };
};

/**
 * Annual pollutant loads for a scenario.
 * @param {Object} params  { subareas:[{coverType,area}], totalArea }
 * @returns {Object} { I, Rv, annualRunoffIn, area, loads:{TSS,TP,TN} (lb/yr) }
 */
TR55.WQ.scenarioLoads = function (params) {
  var cfg = TR55.CONFIG.waterQuality;
  var area = params.totalArea || 0;
  var I = TR55.WQ.imperviousFraction(params.subareas || []);
  var Rv = TR55.WQ.runoffCoefficient(I);
  var R = cfg.annualRainfall * cfg.pj * Rv; // inches/yr

  var loads = {};
  for (var pollutant in cfg.emc) {
    loads[pollutant] = cfg.loadFactor * R * cfg.emc[pollutant] * area;
  }

  return { I: I, Rv: Rv, annualRunoffIn: R, area: area, loads: loads };
};

/**
 * Pollutant loads from the scenario's OWN curve-number runoff — the method the
 * UI displays. Simple Method concentrations (EMCs) are applied to the model's
 * runoff at a frequent "water-quality" storm, then scaled to an annual load:
 *
 *   Rv  = Q_wqstorm / P_wqstorm          (runoff ratio from the CN method)
 *   R   = P_annual * Pj * Rv             (annual runoff depth, in)
 *   L   = loadFactor * R * C * A         (annual load, lb/yr)
 *
 * Because Rv comes from the CN-method runoff, cover type, soil restoration, and
 * (via the tree credit) newly planted trees all change the result — unlike the
 * imperviousness-only Simple Method, which is blind to them. This is a single,
 * absolute load per scenario; comparisons are made by comparing those loads.
 *
 * @param {Object} params         scenario params { totalArea, ... }
 * @param {Object} res            engine result for the scenario
 * @param {number} treeCreditCf   newly planted tree retained volume (cubic feet)
 * @param {string} wqStorm        return-period key for the runoff ratio (e.g. '1-yr')
 * @returns {Object} { Rv, annualRunoffIn, area, loads:{pollutant: lb/yr} }
 */
TR55.WQ.runoffBasedLoads = function (params, res, treeCreditCf, wqStorm) {
  var cfg = TR55.CONFIG.waterQuality;
  var area = params.totalArea || 0;
  var period = (res && res.periods[wqStorm]) || null;
  var P = period ? period.P : 0;
  var Q = period ? period.Q : 0;

  // Newly planted tree retention expressed as a runoff depth (cf -> in over area).
  var treeDepth = area > 0 ? (treeCreditCf || 0) / (area * 3630) : 0;
  var Qeff = Math.max(0, Q - treeDepth);

  var Rv = P > 0 ? Qeff / P : 0;
  var annualRunoff = cfg.annualRainfall * cfg.pj * Rv;

  var loads = {};
  for (var pol in cfg.emc) {
    loads[pol] = cfg.loadFactor * annualRunoff * cfg.emc[pol] * area;
  }
  return { Rv: Rv, annualRunoffIn: annualRunoff, area: area, loads: loads };
};
