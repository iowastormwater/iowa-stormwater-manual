/**
 * BMP modifiers — Best Management Practices represented as adjustments to the
 * TR-55 inputs (CN, hydrologic condition). Screening-level, fully transparent.
 *
 * Two BMPs are modeled here:
 *   1. Soil Quality Restoration  — decompaction / compost amendment by depth
 *      (4-8 in / 8+ in). Modeled as a curve-number credit on the PERVIOUS
 *      (open-space) portion of a cover, scaled by that cover's pervious
 *      fraction. The textbook cover CN is the baseline (no penalty); restoration
 *      only ever lowers the CN. Impervious area earns nothing (can't restore
 *      soil under pavement) — handled automatically by the pervious scaling.
 *   2. Natural Area Preservation/Restoration — preserving/improving woods,
 *      meadow, brush. This is represented through the cover type + hydrologic
 *      *condition* the user selects (e.g. Woods-Poor before restoration,
 *      Woods-Good after), so the "modifier" here is guidance rather than a
 *      hidden numeric factor.
 */
window.TR55 = window.TR55 || {};
TR55.BMP = {};

/** Curve number for a cover type at a given HSG. Null if unknown. */
TR55.BMP.cnFor = function (coverType, hsg) {
  var row = TR55.CN_TABLE[coverType];
  if (!row || row[hsg] === undefined) return null;
  return row[hsg];
};

/** Pervious-soil CN credit for a named soil-restoration level (from CONFIG). */
TR55.BMP.perviousCredit = function (levelName) {
  return TR55.CONFIG.soilRestoration.perviousCnCredit[levelName] || 0;
};

/** Pervious fraction (0..1) of a cover, from its (possibly overridden) impervious %. */
TR55.BMP.perviousFraction = function (coverType) {
  return Math.max(0, 1 - TR55.imperviousFor(coverType) / 100);
};

/** Next-worse hydrologic soil group (A→B→C→D, D stays D). Used to model soil
 *  compaction from development when decompaction (part of Soil Quality
 *  Restoration) is NOT performed. Impervious cover is unaffected because its
 *  curve number is 98 at every soil group. */
TR55.BMP.degradeHSG = function (hsg) {
  var order = ['A', 'B', 'C', 'D'];
  var i = order.indexOf(hsg);
  if (i < 0) return hsg;
  return order[Math.min(i + 1, order.length - 1)];
};

/** Does this cover use the condition-based soil-restoration model?
 *  Applies to developed "lot" covers (residential/commercial/industrial/etc.),
 *  not the explicit "Open space — ..." or natural covers. */
TR55.BMP.usesConditionBasis = function (coverType) {
  // Open space (lawns) is the cover the condition method was written for
  // (manual SQR page, Method A): poor / fair / good by restoration depth.
  if (coverType.indexOf('Open space') === 0) return true;
  var dev = TR55.COVER_GROUPS['Development'] || [];
  return dev.indexOf(coverType) >= 0;
};

/**
 * Curve number for a sub-area, applying Soil Quality Restoration if any.
 * The credit acts on the pervious portion and is scaled by the pervious
 * fraction, so the composite reduction = perviousCredit × perviousFraction.
 * @param coverType
 * @param hsg               base Hydrologic Soil Group
 * @param restorationLevel  level name ('None' | '4-8 in' | '8+ in')
 * @returns {Object} { cn, baseCN, reduced (bool), reduction, perviousFraction }
 */
TR55.BMP.subareaCN = function (coverType, hsg, restorationLevel) {
  var baseCN = TR55.BMP.cnFor(coverType, hsg);
  if (baseCN === null) {
    return { cn: null, baseCN: null, reduced: false, reduction: 0, perviousFraction: 0 };
  }

  var pervFrac = TR55.BMP.perviousFraction(coverType);
  var floor = TR55.CONFIG.soilRestoration.minCN;

  // Condition basis: developed lot pervious soil is Poor / Fair / Good by depth,
  // recombined with the impervious portion.
  var basis = (TR55.CONFIG.jurisdiction && TR55.CONFIG.jurisdiction.openSpaceConditionBasis) || 'credit';
  if (basis === 'condition' && TR55.BMP.usesConditionBasis(coverType)) {
    var cond = restorationLevel === '8+ in' ? 'good'
             : (restorationLevel === '4-8 in' ? 'fair' : 'poor');
    var osCN = TR55.OPEN_SPACE_CONDITION_CN[cond][hsg];
    var impFrac = 1 - pervFrac;
    var ccn = Math.max(floor, Math.round(impFrac * 98 + pervFrac * osCN));
    return {
      cn: ccn, baseCN: baseCN, reduced: ccn < baseCN,
      reduction: baseCN - ccn, perviousFraction: pervFrac, condition: cond
    };
  }

  // Credit basis (default): textbook cover CN minus a pervious CN credit.
  var credit = TR55.BMP.perviousCredit(restorationLevel);
  var reduction = Math.round(credit * pervFrac);
  var cn = Math.max(floor, baseCN - reduction);

  return {
    cn: cn, baseCN: baseCN, reduced: cn < baseCN,
    reduction: baseCN - cn, perviousFraction: pervFrac
  };
};

/**
 * Curve number for a sub-area row as the inputs tab fills it: the soil group is
 * dropped one level when the sub-area was not decompacted, then subareaCN.
 * @returns {Object} subareaCN result plus { effHSG, degraded }
 */
TR55.BMP.rowCN = function (coverType, hsg, restorationLevel, decompacted) {
  var effHSG = decompacted === false ? TR55.BMP.degradeHSG(hsg) : hsg;
  var r = TR55.BMP.subareaCN(coverType, effHSG, restorationLevel || 'None');
  r.effHSG = effHSG;
  r.degraded = effHSG !== hsg;
  return r;
};
