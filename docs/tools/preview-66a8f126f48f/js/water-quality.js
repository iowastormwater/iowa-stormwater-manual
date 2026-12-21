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
  var wq = TR55.CONFIG.waterQuality;
  var a = (wq.rvIntercept !== undefined) ? wq.rvIntercept : 0.05;
  var b = (wq.rvSlope !== undefined) ? wq.rvSlope : 0.009;
  return a + b * imperviousPct;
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
  var min = TR55.CONFIG.waterQuality.sqrMinDepthIn;
  if (!(min > 0)) min = 4;
  return (TR55.CONFIG.topsoil.sqrDepthInches[restoration] || 0) >= min;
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
 * LEGACY (calculator's original scenario-level accounting, kept for its
 * validation tests). The app now uses TR55.WQ.siteAccounting with a Practices
 * table. What is required, what soil restoration + trees already handle, a
 * pretreatment credit %, and what is left. Nesting rule: if infiltration
 * retains the full runoff-reduction volume (RRv), the WQv is met.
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

/**
 * Water stored in a restored profile `depth` inches deep (in), the way the
 * manual's Table 3.7.1-2 (7.03 Table C5-S6-6) gives it: profile totals from
 * unrounded per-inch values, so 8 in of silt loam at 5% organic matter stores
 * 2.22 in (not 0.28 x 8 = 2.24 in). The unrounded value (8 in total / 8) is
 * used while the per-inch value in use is the table's rounded one; a per-inch
 * value changed on the Assumptions tab (or another texture) is used as is.
 */
TR55.WQ.topsoilStorageIn = function (depth) {
  if (!(depth > 0)) return 0;
  var t = TR55.CONFIG.topsoil;
  var per = TR55.WQ.topsoilCapacityPerInch();
  var som = Math.max(1, Math.min(8, Math.round(t.somPercent)));
  var prof = t.profile8In && t.profile8In[t.texture];
  var tot8 = prof ? prof[som] : undefined;
  if (tot8 > 0 && Math.abs(Math.round(tot8 / 8 * 100) / 100 - per) < 1e-9) return tot8 / 8 * depth;
  return per * depth;
};

// Runoff depth (inches) generated by an impervious surface under the 1.25" WQv
// storm: Rv(100% imp) × 1.25 = 0.95 × 1.25 = 1.1875" (ISWMM C5-S6, Table C5-S6-8).
// Kept in CONFIG.topsoil.adjacentDivisorIn (design value sqr_adjacent_divisor_in).
TR55.WQ.IMPERV_WQV_RUNOFF_IN = 1.1875;
TR55.WQ.impervWqvRunoffIn = function () {
  var d = TR55.CONFIG.topsoil && TR55.CONFIG.topsoil.adjacentDivisorIn;
  return d > 0 ? d : TR55.WQ.IMPERV_WQV_RUNOFF_IN;
};

/**
 * Impervious area (sq ft) whose WQv can be fully treated by a given volume of
 * surplus soil storage, per ISWMM Table C5-S6-8:
 *   max impervious area = excess storage volume ÷ (1.1875"/12)  [cf ÷ (cf/sf)]
 * i.e. the SQR area's excess storage divided by the impervious WQv runoff depth.
 */
TR55.WQ.imperviousAreaTreated = function (excessStorageCf) {
  return (excessStorageCf > 0) ? excessStorageCf / (TR55.WQ.impervWqvRunoffIn() / 12) : 0;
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
      var capacity = TR55.WQ.topsoilStorageIn(depth);       // inches stored (manual Table 3.7.1-2)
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

// ===========================================================================
// Recharge volume and WQv accounting with practices (ISWMM 3.01 by default)
// ===========================================================================

/** Recharge depth (in) used by the ISWMM 3.01 method: manual default or local option. */
TR55.WQ.iswmmRevDepth = function () {
  var us = TR55.CONFIG.unifiedSizing, m = TR55.CONFIG.methods || {};
  return m.revDepthOption === 'local' ? us.revDepthLocal : us.revDepthIswmm;
};

/**
 * ISWMM 3.01 recharge volume for an area:
 *   Rev (cf) = factor × impervious area (sf) × depth (in) / 12
 * impPct is the EFFECTIVE impervious % (developed open space without the
 * minimum soil restoration counts as partly impervious).
 */
TR55.WQ.revIswmmCf = function (areaAc, impPct, depthIn) {
  var f = TR55.CONFIG.unifiedSizing.revImperviousFactor;
  if (!(f > 0)) f = 0.95;
  return f * (impPct / 100) * areaAc * 43560 * depthIn / 12;
};

/** WQv (cf) of an area from its effective impervious %. */
TR55.WQ.wqvCf = function (areaAc, impPct) {
  return TR55.WQ.runoffCoefficient(impPct) * TR55.CONFIG.unifiedSizing.wqvDepth * areaAc * 3630;
};

/**
 * The volume that must be RETAINED for the WQv of an area to be met, by method:
 *   iswmm    -> Rev (3.01): factor × impervious × depth/12
 *   original -> RRv: Rv × rrvDepth (1.0 in) × area
 */
TR55.WQ.retentionTargetCf = function (areaAc, impPct) {
  var m = (TR55.CONFIG.methods || {}).volumeRule || 'iswmm';
  if (m === 'original') {
    return TR55.WQ.runoffCoefficient(impPct) * TR55.CONFIG.unifiedSizing.rrvDepth * areaAc * 3630;
  }
  return TR55.WQ.revIswmmCf(areaAc, impPct, TR55.WQ.iswmmRevDepth());
};

/**
 * Rainwater harvesting credit from 6.03 (2025), open item C-065. With the share
 * of harvested rain used (from a 6.03 daily simulation):
 *   WQv credit = WQv of the collection area x min(100%, used % / WQv divisor)
 *   Rev credit = Rev of the collection area x min(100%, used % / Rev divisor)
 * The Rev divisor depends on the Rev depth (0.5, 0.75 or 1 in); for any other
 * depth there is none and only the WQv is credited (revCf null).
 * @returns { usedPct, wqvCf, wqvDivisorPct, wqvSharePct, wqvCreditCf,
 *            revDepth, revCf, revDivisorPct, revSharePct, revCreditCf }
 */
TR55.WQ.rwhRevDepth = function () {
  var us = TR55.CONFIG.unifiedSizing, m = TR55.CONFIG.methods || {};
  return m.volumeRule === 'original' ? us.revDepth : TR55.WQ.iswmmRevDepth();
};
TR55.WQ.rwhRevDivisorPct = function (depthIn) {
  var t = (TR55.CONFIG.rainwaterReuse || {}).revDivisorPct || {};
  for (var k in t) if (Math.abs(parseFloat(k) - depthIn) < 1e-9 && t[k] > 0) return t[k];
  return null;
};
TR55.WQ.rwhCredit = function (areaAc, impPct, usedPct) {
  var rr = TR55.CONFIG.rainwaterReuse || {};
  var used = Math.max(0, Math.min(100, usedPct || 0));
  var div = rr.wqvDivisorPct > 0 ? rr.wqvDivisorPct : 69.67;
  var wqv = TR55.WQ.wqvCf(areaAc, impPct);
  var wShare = Math.min(100, used / div * 100);
  var depth = TR55.WQ.rwhRevDepth();
  var revDiv = TR55.WQ.rwhRevDivisorPct(depth);
  var rev = (TR55.CONFIG.methods || {}).volumeRule === 'original'
    ? TR55.WQ.runoffCoefficient(impPct) * depth * areaAc * 3630
    : TR55.WQ.revIswmmCf(areaAc, impPct, depth);
  var rShare = revDiv ? Math.min(100, used / revDiv * 100) : null;
  return { usedPct: used, wqvCf: wqv, wqvDivisorPct: div, wqvSharePct: wShare, wqvCreditCf: wqv * wShare / 100,
           revDepth: depth, revCf: rev, revDivisorPct: revDiv, revSharePct: rShare,
           revCreditCf: revDiv ? rev * rShare / 100 : null };
};

/**
 * Practices accounting (treatment trains). Each practice:
 *   { type, area (ac), impPct (null = siteImpPct), volume (cf), retains (bool),
 *     drainsTo (index of another practice, or -1) }
 * "area" is the WHOLE area draining to the practice, including areas that pass
 * through upstream practices. Per practice, in upstream-to-downstream order:
 *   WQv_i       = Rv(imp_i) × WQ depth × area_i
 *   upstream_i  = WQv already treated by practices draining into it
 *   remaining_i = WQv_i − upstream_i
 *   treated_i   = min(volume_i, remaining_i), and for pretreatment types also
 *                 ≤ pretreatCapPct % × WQv_i
 *   retained_i  = min(volume_i, remaining_i) when it retains (infiltrates/reuses)
 * If a retaining practice (with what is retained upstream) holds the full
 * retention target of its area (Rev under ISWMM 3.01, RRv under the original
 * method), the WQv of its area is met: treated_i = remaining_i.
 * Wet ponds: the volume entered is the permanent pool, which must be at least
 * pond_pool_wqv_multiple (2) × the WQv it treats, so the volume credited is
 * pool ÷ that multiple (TR55.WQ.poolMultiple). Other types: multiple 1.
 * Rainwater harvesting rows (type 'rwh') with usedPct > 0 use the 6.03 credit
 * instead (TR55.WQ.rwhCredit): treated = min(WQv credit, remaining), kept =
 * min(Rev credit, remaining), and the volume entered is not used. Without
 * usedPct they use the volume entered (screening estimate).
 */
/** Permanent pool multiple of a practice type (wet pond: register pond_pool_wqv_multiple, 2); 1 for other types. */
TR55.WQ.poolMultiple = function (type) {
  var t = TR55.practiceType(type);
  if (!t || !t.poolMultipleId) return 1;
  var it = TR55.Manual && TR55.Manual.values && TR55.Manual.values[t.poolMultipleId];
  var v = it ? parseFloat(it.value) : NaN;
  return isFinite(v) && v >= 1 ? v : (t.poolMultiple || 1);
};

TR55.WQ.practiceAccounting = function (practices, siteImpPct) {
  var m = TR55.CONFIG.methods || {};
  var cap = Math.max(0, m.pretreatCapPct || 0);
  var minPct = m.minTreatmentPct || 0;
  var n = practices.length;
  var warnings = [];

  // Resolve the drains-to links; drop self-links and links that would make a loop.
  var down = practices.map(function (p, i) {
    var d = (p.drainsTo === undefined || p.drainsTo === null) ? -1 : p.drainsTo;
    return (d >= 0 && d < n && d !== i) ? d : -1;
  });
  var rowNo = function (i) { return practices[i].row || (i + 1); };
  for (var i0 = 0; i0 < n; i0++) {
    var seen = {}, k = i0;
    while (k >= 0 && !seen[k]) { seen[k] = true; k = down[k]; }
    if (k >= 0) {
      warnings.push('Practices ' + rowNo(i0) + ' and ' + rowNo(k) + ' drain to each other in a loop; the link from practice ' +
        rowNo(i0) + ' was ignored.');
      down[i0] = -1;
    }
  }
  // Upstream-first order (Kahn's algorithm on the drains-to tree).
  var indeg = practices.map(function () { return 0; });
  down.forEach(function (d) { if (d >= 0) indeg[d]++; });
  var order = [], queue = [];
  indeg.forEach(function (v, i) { if (v === 0) queue.push(i); });
  while (queue.length) {
    var x = queue.shift(); order.push(x);
    if (down[x] >= 0 && --indeg[down[x]] === 0) queue.push(down[x]);
  }

  var rows = practices.map(function (p, i) {
    var t = TR55.practiceType(p.type) || { label: p.type, pretreatment: false };
    var imp = (p.impPct === null || p.impPct === undefined || isNaN(p.impPct)) ? siteImpPct : p.impPct;
    var area = Math.max(0, p.area || 0);
    return {
      index: i, row: rowNo(i), type: p.type, label: t.label, url: t.url, pretreatment: !!t.pretreatment,
      area: area, impPct: imp, volume: Math.max(0, p.volume || 0), retains: !!p.retains, poolMultiple: TR55.WQ.poolMultiple(p.type),
      drainsTo: down[i], wqv: TR55.WQ.wqvCf(area, imp), target: TR55.WQ.retentionTargetCf(area, imp),
      upstreamTreated: 0, upstreamRetained: 0, upstreamArea: 0,
      detail: p.detail || null,       // guided tab: design details (footprint, depth, underdrain, rate, drawdown, pretreatment, owner)
      guidedReuse: !!p.guidedReuse,  // the guided tab's rainwater reuse row (not a Practices table row)
      lot: !!p.lot,                  // guided tab: a practice the developer builds on lots (roof runoff)
      // Rainwater harvesting: '6.03' (share of harvested rain used entered) or 'screening' (volume entered).
      rwhMethod: p.type === 'rwh' ? (p.usedPct > 0 ? '6.03' : 'screening') : null,
      rwh: p.type === 'rwh' && p.usedPct > 0 ? TR55.WQ.rwhCredit(area, imp, p.usedPct) : null
    };
  });

  order.forEach(function (i) {
    var r = rows[i];
    r.remaining = Math.max(0, r.wqv - r.upstreamTreated);
    var held = Math.min(r.rwh ? r.rwh.wqvCreditCf : r.volume / r.poolMultiple, r.remaining);
    r.retained = !r.retains ? 0 : r.rwh ? (r.rwh.revCreditCf === null ? 0 : Math.min(r.rwh.revCreditCf, r.remaining)) : held;
    r.capCf = r.pretreatment ? cap / 100 * r.wqv : null;
    // The 6.03 credit stands on its own: keeping the Rev does not also meet the WQv of the roof.
    r.targetMet = r.retains && !r.pretreatment && !r.rwh && r.target > 0 &&
      (r.retained + r.upstreamRetained) >= r.target - 0.5;
    if (r.targetMet && TR55.CONFIG.methods.revMeetsWqv) {
      r.treated = r.remaining;
    } else {
      r.treated = r.pretreatment ? Math.min(held, r.capCf) : held;
    }
    r.capped = r.pretreatment && held > r.capCf + 1e-9;
    r.pctTreated = r.wqv > 0 ? r.treated / r.wqv * 100 : 0;
    r.belowMin = !r.pretreatment && minPct > 0 && r.wqv > 0 && r.pctTreated < minPct;
    r.cumTreated = r.treated + r.upstreamTreated;
    r.cumRetained = r.retained + r.upstreamRetained;
    if (r.drainsTo >= 0) {
      var d = rows[r.drainsTo];
      d.upstreamTreated += r.cumTreated;
      d.upstreamRetained += r.cumRetained;
      d.upstreamArea += r.area;
    }
  });
  rows.forEach(function (r) {
    if (r.upstreamArea > r.area + 0.005) {
      warnings.push('Practice ' + r.row + ' (' + r.label + ') has a smaller drainage area than the practices ' +
        'draining to it. Enter the whole area that drains to it, including the upstream areas.');
    }
  });

  var sum = function (k) { return rows.reduce(function (a, r) { return a + (r[k] || 0); }, 0); };
  var terminalArea = rows.reduce(function (a, r) { return a + (r.drainsTo < 0 ? r.area : 0); }, 0);
  return { rows: rows, treatedCf: sum('treated'), retainedCf: sum('retained'),
           terminalArea: terminalArea, warnings: warnings };
};

/**
 * Site (scenario) accounting for the recharge volume and WQv.
 * @param params       scenario params { subareas, totalArea }
 * @param soilTreesCf  volume held by restored soil (surplus storage) and trees
 * @param practices    practice rows (see practiceAccounting); may be empty
 */
TR55.WQ.siteAccounting = function (params, soilTreesCf, practices, opts) {
  var cfg = TR55.CONFIG, us = cfg.unifiedSizing;
  var method = (cfg.methods || {}).volumeRule || 'iswmm';
  var area = params.totalArea || 0;
  var imp = TR55.WQ.wqvImperviousFraction(params.subareas || []);
  var wqv = TR55.WQ.wqvCf(area, imp);
  var revDepth = method === 'original' ? us.revDepth : TR55.WQ.iswmmRevDepth();
  var rev = method === 'original'
    ? TR55.WQ.runoffCoefficient(imp) * us.revDepth * area * 3630
    : TR55.WQ.revIswmmCf(area, imp, revDepth);
  var rrv = TR55.WQ.runoffCoefficient(imp) * us.rrvDepth * area * 3630;
  var target = method === 'original' ? rrv : rev;

  var pa = TR55.WQ.practiceAccounting(practices || [], imp);
  var warnings = pa.warnings.slice();
  if (area > 0 && pa.terminalArea > area + 0.005) {
    warnings.push('The practice drainage areas add up to ' + pa.terminalArea.toFixed(2) + ' ac, more than the ' +
      area.toFixed(2) + ' ac site. A practice downstream of another should include the upstream area, and the ' +
      'upstream practice should be set to drain to it.');
  }

  soilTreesCf = Math.max(0, soilTreesCf || 0);
  // Volume that counts toward the Rev/RRv. Normally the same as the WQv credit;
  // the disconnection credit counts at most the Rev of the disconnected area
  // (opts.revCreditCf), as in the manual's effective-impervious-area method.
  var revCredit = (opts && opts.revCreditCf !== undefined && opts.revCreditCf !== null)
    ? Math.max(0, opts.revCreditCf) : soilTreesCf;
  var retained = revCredit + pa.retainedCf;
  var targetMet = target > 0 && retained >= target - 0.5;
  var soil = Math.min(soilTreesCf, wqv);
  var practicesCf = Math.min(pa.treatedCf, Math.max(0, wqv - soil));
  var revRule = !!TR55.CONFIG.methods.revMeetsWqv;   // off for now (lead, 2026-12-21)
  var byRev = targetMet && revRule ? Math.max(0, wqv - soil - practicesCf) : 0;
  var still = Math.max(0, wqv - soil - practicesCf - byRev);

  return {
    method: method, effImpPct: imp, area: area,
    wqvRequired: wqv,
    revRequired: rev, revDepth: revDepth, rrvRequired: rrv,
    targetCf: target, targetLabel: method === 'original' ? 'RRv' : 'Rev',
    soilTreesCf: soilTreesCf, revCreditCf: revCredit,
    practices: pa.rows, practicesTreatedRaw: pa.treatedCf, practicesRetainedCf: pa.retainedCf,
    retainedCf: retained,
    revMet: rev > 0 && retained >= rev - 0.5,
    targetMet: targetMet,
    wqvMet: (targetMet && revRule) || still <= 0.5,
    handledBySoilTrees: soil,
    treatedByPractices: practicesCf,
    metByRetention: byRev,
    stillNeeded: still <= 0.5 ? 0 : still,
    warnings: warnings
  };
};

/**
 * What site design saved: re-run the scenario's accounting with the site-design
 * credits switched off (no soil quality restoration, no trees, so no soil storage
 * credit either) and take the difference. Practices are left out of both runs, so
 * "practices must provide" is the WQv left after soil restoration and trees (0
 * when the Rev/RRv is kept). Preserved/restored natural covers stay as entered
 * (they are exempt from the open-space rule either way). The soil storage credit
 * follows the method chosen (TR55.WQ.soilCredit).
 * @returns {Object} { withSD, without, wqvSaved, wqvSavedPct, revSaved, revSavedPct,
 *                     practiceNeedWith, practiceNeedWithout, practiceSaved, practiceSavedPct }
 */
TR55.WQ.siteDesignSavings = function (params, treeCreditCf) {
  var sc = TR55.WQ.soilCredit(params, treeCreditCf || 0);
  var bare = {
    totalArea: params.totalArea,
    subareas: (params.subareas || []).map(function (sa) {
      var c = {}; for (var k in sa) c[k] = sa[k];
      c.restoration = 'None';
      return c;
    })
  };
  var withSD = TR55.WQ.siteAccounting(params, sc.wqvCf, [], { revCreditCf: sc.revCf });
  var without = TR55.WQ.siteAccounting(bare, 0, []);
  var pct = function (a, b) { return b > 0 ? a / b * 100 : 0; };
  var out = { withSD: withSD, without: without };
  out.wqvSaved = without.wqvRequired - withSD.wqvRequired;
  out.wqvSavedPct = pct(out.wqvSaved, without.wqvRequired);
  out.revSaved = without.revRequired - withSD.revRequired;
  out.revSavedPct = pct(out.revSaved, without.revRequired);
  out.practiceNeedWith = withSD.stillNeeded;
  out.practiceNeedWithout = without.stillNeeded;
  out.practiceSaved = out.practiceNeedWithout - out.practiceNeedWith;
  out.practiceSavedPct = pct(out.practiceSaved, out.practiceNeedWithout);
  return out;
};

// ===========================================================================
// Impervious area disconnection and the soil storage credit method
// ===========================================================================

/**
 * Soil storage credit for roofs and pavement disconnected onto restored soil
 * (ISWMM 7.03 Part G, used for filter strips in 5.03; disconnection method
 * proposed on the manual's Impervious area disconnection page):
 *   excess (in)     = profile storage (TR55.WQ.topsoilStorageIn) − WQ rainfall (1.25 in)
 *   A_imp,max (sf)  = receiving area × excess ÷ 1.1875 in
 *   storage (cf)    = receiving area × excess ÷ 12
 *   WQv held (cf)   = min(WQv of the disconnected area, storage)
 *   Rev held (cf)   = min(WQv held, Rev of the disconnected area)
 * Fully treated when the disconnected area is no larger than A_imp,max.
 * @param {number} impSf        roof and pavement area disconnected (sf)
 * @param {number} receivingAc  restored area the runoff sheet-flows across (ac)
 * @param {string} restoration  depth key of the receiving area ('4-8 in', '8+ in')
 */
TR55.WQ.disconnectionCredit = function (impSf, receivingAc, restoration) {
  var t = TR55.CONFIG.topsoil;
  impSf = Math.max(0, impSf || 0);
  receivingAc = Math.max(0, receivingAc || 0);
  var depth = t.sqrDepthInches[restoration] || 0;
  var storageIn = TR55.WQ.topsoilStorageIn(depth);
  var excessIn = Math.max(0, storageIn - t.directRainfallInches);
  var recvSf = receivingAc * 43560;
  var maxImpSf = TR55.WQ.imperviousAreaTreated(recvSf * excessIn / 12);
  var impAc = impSf / 43560;
  var impWqvCf = TR55.WQ.wqvCf(impAc, 100);
  var impRevCf = TR55.WQ.retentionTargetCf(impAc, 100);
  var storageCf = recvSf * excessIn / 12;
  var held = Math.min(impWqvCf, storageCf);
  return {
    impSf: impSf, receivingAc: receivingAc, depthIn: depth, storageIn: storageIn, excessIn: excessIn,
    maxImpSf: maxImpSf, impWqvCf: impWqvCf, impRevCf: impRevCf, storageCf: storageCf,
    heldWqvCf: held, heldRevCf: Math.min(held, impRevCf),
    fullyTreated: impSf > 0 && impSf <= maxImpSf + 0.5,
    treatedImpSf: Math.min(impSf, maxImpSf)
  };
};

/**
 * Volume credited to restored soil and trees, by the soil storage credit method
 * (CONFIG.methods.soilStorageCredit):
 *   'routed' (default) - restored soil earns credit only for the roofs and
 *            pavement routed onto it (params.disconnect), as the manual says:
 *            surplus storage in one place cannot offset runoff elsewhere.
 *   'all'    - the calculator's original method: all surplus storage in every
 *            restored sub-area counts (TR55.WQ.infiltrationProvided).
 * params.disconnect = { impSf, receivingAc, restoration, meetsLimits }.
 * @returns {Object} { method, wqvCf, revCf, soilCf, treeCf, disc }
 */
TR55.WQ.soilCredit = function (params, treeCreditCf) {
  var m = (TR55.CONFIG.methods || {}).soilStorageCredit || 'routed';
  var treeCf = Math.max(0, treeCreditCf || 0);
  if (m === 'all') {
    var inf = TR55.WQ.infiltrationProvided(params, treeCf);
    return { method: m, wqvCf: inf.totalCf, revCf: inf.totalCf, soilCf: inf.sqrCf, treeCf: treeCf, disc: null };
  }
  var d = params.disconnect;
  var disc = null;
  if (d && d.impSf > 0 && d.receivingAc > 0) {
    disc = TR55.WQ.disconnectionCredit(d.impSf, d.receivingAc, d.restoration || '8+ in');
    disc.meetsLimits = d.meetsLimits !== false;
    if (!disc.meetsLimits) { disc.heldWqvCf = 0; disc.heldRevCf = 0; disc.fullyTreated = false; disc.treatedImpSf = 0; }
  }
  var soilCf = disc ? disc.heldWqvCf : 0;
  return { method: m, wqvCf: soilCf + treeCf, revCf: (disc ? disc.heldRevCf : 0) + treeCf,
           soilCf: soilCf, treeCf: treeCf, disc: disc };
};

/**
 * Everything the WQv/Rev accounting needs for one scenario, in one call (used by
 * the results tab and the guided mode, so both give the same numbers).
 * @param {Object}  params  scenario params (subareas, totalArea, practices, trees, disconnect)
 * @param {boolean} isRef   pre-development reference (no credits, no practices)
 * @param {number}  [treeCreditCf]  tree credit (cf); computed from params if omitted
 */
TR55.WQ.scenarioAccounting = function (params, isRef, treeCreditCf) {
  var treeCf = isRef ? 0 : (treeCreditCf !== undefined && treeCreditCf !== null
    ? treeCreditCf : TR55.Canopy.scenarioTreeCredit(params));
  var soil = isRef ? { method: null, wqvCf: 0, revCf: 0, soilCf: 0, treeCf: 0, disc: null }
                   : TR55.WQ.soilCredit(params, treeCf);
  var acct = TR55.WQ.siteAccounting(params, soil.wqvCf, isRef ? [] : (params.practices || []),
    { revCreditCf: soil.revCf });
  return { treeCf: treeCf, soil: soil, acct: acct,
           savings: isRef ? null : TR55.WQ.siteDesignSavings(params, treeCf) };
};
