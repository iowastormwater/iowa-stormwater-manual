/**
 * TR-55 Calculation Engine
 * All equations per USDA NRCS TR-55, 2nd Edition, June 1986
 */
window.TR55 = window.TR55 || {};
TR55.Engine = {};

// ---------------------------------------------------------------------------
// Module 1: SCS Runoff Curve Number Method (Chapter 2)
// ---------------------------------------------------------------------------

/** Potential maximum retention S = (1000/CN) - 10 */
TR55.Engine.potentialRetention = function (CN) {
  if (CN <= 0 || CN > 100) return 0;
  return (1000 / CN) - 10;
};

/** Initial abstraction Ia = 0.2 * S */
TR55.Engine.initialAbstraction = function (S) {
  return 0.2 * S;
};

/** Runoff depth Q (inches). Returns 0 when P <= Ia. */
TR55.Engine.runoffDepth = function (P, CN) {
  var S = TR55.Engine.potentialRetention(CN);
  var Ia = TR55.Engine.initialAbstraction(S);
  if (P <= Ia) return 0;
  return Math.pow(P - Ia, 2) / (P - Ia + S);
};

/** Composite (area-weighted) curve number.
 *  subareas: [{cn, area}, ...] */
TR55.Engine.compositeCN = function (subareas) {
  var totalArea = 0, weightedCN = 0;
  for (var i = 0; i < subareas.length; i++) {
    weightedCN += subareas[i].cn * subareas[i].area;
    totalArea += subareas[i].area;
  }
  if (totalArea === 0) return 0;
  return weightedCN / totalArea;
};

/** Runoff volume conversions */
TR55.Engine.runoffVolume = function (Q, areaAcres) {
  var acft = Q * areaAcres / 12;
  return {
    acreFeet: acft,
    cubicFeet: Q * areaAcres * 3630,
    gallons: acft * 325851
  };
};

// ---------------------------------------------------------------------------
// Module 2: Time of Concentration (Chapter 3)
// ---------------------------------------------------------------------------

/** Sheet flow travel time (hours).
 *  n = Manning's roughness, L = length (ft, max 300), P2 = 2-yr 24-hr rain (in), S = slope (ft/ft).
 *  The manual's shorter limit (TR55.sheetFlowMaxFt) is applied by splitSheetFlow. */
TR55.Engine.sheetFlowTt = function (n, L, P2, S) {
  L = Math.min(L, TR55.SHEET_FLOW_TR55_MAX_FT || 300); // TR-55 limit
  if (P2 <= 0 || S <= 0) return 0;
  return (0.007 * Math.pow(n * L, 0.8)) / (Math.pow(P2, 0.5) * Math.pow(S, 0.4));
};

/** Shallow concentrated flow travel time (hours).
 *  L = length (ft), S = slope (ft/ft), isPaved = boolean */
TR55.Engine.shallowConcTt = function (L, S, isPaved) {
  if (S <= 0 || L <= 0) return 0;
  var V = isPaved ? 20.328 * Math.sqrt(S) : 16.135 * Math.sqrt(S);
  return L / (3600 * V);
};

/** Channel flow travel time (hours).
 *  L = length (ft), n = Manning's n, R = hydraulic radius (ft), S = slope (ft/ft) */
TR55.Engine.channelFlowTt = function (L, n, R, S) {
  if (n <= 0 || R <= 0 || S <= 0 || L <= 0) return 0;
  var V = (1.49 / n) * Math.pow(R, 2 / 3) * Math.pow(S, 0.5);
  return L / (3600 * V);
};

/** Sheet flow segments longer than the limit (TR55.sheetFlowMaxFt(), 100 ft unless
 *  overridden) are split: the first part stays sheet flow (capped: true) and the rest
 *  continues as unpaved shallow concentrated flow at the same slope (fromSheet: true).
 *  Returns a new array; other segments are passed through. */
TR55.Engine.splitSheetFlow = function (segments, maxFt) {
  var maxL = maxFt > 0 ? maxFt : TR55.sheetFlowMaxFt(), out = [];
  (segments || []).forEach(function (s) {
    if (s.type === 'sheet' && s.length > maxL) {
      var a = {}; for (var k in s) a[k] = s[k];
      a.length = maxL; a.capped = true; out.push(a);
      out.push({ type: 'shallow', length: s.length - maxL, slope: s.slope, isPaved: false, fromSheet: true });
    } else out.push(s);
  });
  return out;
};

/** Total Tc from an array of flow segments.
 *  segments: [{type:'sheet'|'shallow'|'channel', ...params}]
 *  Sheet flow beyond TR55.sheetFlowMaxFt() counts as unpaved shallow flow (splitSheetFlow).
 *  Returns Tc in hours, at least the manual's minimum (TR55.tcMinMin(), register tc_min_min, 5 min). */
TR55.Engine.timeOfConcentration = function (segments) {
  var Tc = 0;
  segments = TR55.Engine.splitSheetFlow(segments);
  for (var i = 0; i < segments.length; i++) {
    var seg = segments[i];
    switch (seg.type) {
      case 'sheet':
        Tc += TR55.Engine.sheetFlowTt(seg.n, seg.length, seg.P2, seg.slope);
        break;
      case 'shallow':
        Tc += TR55.Engine.shallowConcTt(seg.length, seg.slope, seg.isPaved);
        break;
      case 'channel':
        Tc += TR55.Engine.channelFlowTt(seg.length, seg.n, seg.R, seg.slope);
        break;
    }
  }
  return Math.max(Tc, TR55.tcMinMin() / 60); // manual minimum (register tc_min_min)
};

// ---------------------------------------------------------------------------
// Module 3: Graphical Peak Discharge Method (Chapter 4)
// ---------------------------------------------------------------------------

/** Linear interpolation helper */
TR55.Engine._lerp = function (x, x0, x1, y0, y1) {
  if (x1 === x0) return y0;
  return y0 + (x - x0) * (y1 - y0) / (x1 - x0);
};

/** Get interpolated C0, C1, C2 for a given Ia/P and storm type.
 *  iaOverP is clamped to [0.10, 0.50]. */
TR55.Engine.getCoefficients = function (iaOverP, stormType) {
  // MSE3/MSE4 (and any future Atlas-14 shape) have no graphical unit-peak
  // coefficients; the app uses the unit-hydrograph path for them. If this
  // fallback is ever reached, treat them as Type II-like.
  var table = TR55.UNIT_PEAK_COEFFICIENTS[stormType] || TR55.UNIT_PEAK_COEFFICIENTS['II'];
  if (!table) throw new Error('Unknown storm type: ' + stormType);

  // Clamp
  if (iaOverP <= 0.10) return { C0: table[0].C0, C1: table[0].C1, C2: table[0].C2 };
  if (iaOverP >= 0.50) {
    var last = table[table.length - 1];
    return { C0: last.C0, C1: last.C1, C2: last.C2 };
  }

  // Find bracketing entries and interpolate
  for (var i = 0; i < table.length - 1; i++) {
    if (iaOverP >= table[i].iaP && iaOverP <= table[i + 1].iaP) {
      var t0 = table[i], t1 = table[i + 1];
      return {
        C0: TR55.Engine._lerp(iaOverP, t0.iaP, t1.iaP, t0.C0, t1.C0),
        C1: TR55.Engine._lerp(iaOverP, t0.iaP, t1.iaP, t0.C1, t1.C1),
        C2: TR55.Engine._lerp(iaOverP, t0.iaP, t1.iaP, t0.C2, t1.C2)
      };
    }
  }
  // Fallback (should not reach here)
  var last2 = table[table.length - 1];
  return { C0: last2.C0, C1: last2.C1, C2: last2.C2 };
};

/** Unit peak discharge qu (csm/in).
 *  Tc in hours, iaOverP = Ia/P ratio, stormType = 'I','IA','II','III' */
TR55.Engine.unitPeakDischarge = function (Tc, iaOverP, stormType) {
  var coeff = TR55.Engine.getCoefficients(iaOverP, stormType);
  var logTc = Math.log10(Tc);
  var logQu = coeff.C0 + coeff.C1 * logTc + coeff.C2 * logTc * logTc;
  return Math.pow(10, logQu);
};

/** Pond/swamp adjustment factor Fp by linear interpolation of TR-55 Table 4-2 */
TR55.Engine.pondSwampFp = function (pctPondSwamp) {
  var table = TR55.POND_SWAMP_FP;
  if (pctPondSwamp <= table[0].pct) return table[0].Fp;
  if (pctPondSwamp >= table[table.length - 1].pct) return table[table.length - 1].Fp;
  for (var i = 0; i < table.length - 1; i++) {
    if (pctPondSwamp >= table[i].pct && pctPondSwamp <= table[i + 1].pct) {
      return TR55.Engine._lerp(pctPondSwamp, table[i].pct, table[i + 1].pct, table[i].Fp, table[i + 1].Fp);
    }
  }
  return 1.0;
};

// ---------------------------------------------------------------------------
// Full scenario calculation — runs all three modules for multiple return periods
// ---------------------------------------------------------------------------

/**
 * Calculate full results for a scenario using the standard TR-55 approach:
 *   1. Compute composite CN from all sub-areas (area-weighted)
 *   2. Compute runoff depth Q from composite CN
 *   3. Compute peak discharge qp using composite CN, total area, and single Tc
 *
 * Tc is a property of the drainage area (longest flow path), not of individual
 * land covers. Sub-areas define land cover mix for composite CN only.
 *
 * @param {Object} params
 *   .subareas: [{coverType, area, cn}]
 *   .totalArea: number (acres)
 *   .tcOverride: number|null — Tc in hours
 *   .tcSegments: [{type, ...}] — fallback if no override
 *   .stormType: 'I'|'IA'|'II'|'III'
 *   .rainfall: {returnPeriod: depth, ...}
 *   .pctPondSwamp: number (0-5)
 */
/**
 * Primary calculation method — delegates to the SCS Unit Hydrograph method
 * (TR55.Hydro) when available, falls back to the graphical method otherwise.
 */
TR55.Engine.calculateScenario = function (params) {
  // Use full unit hydrograph method if available (loaded from tr55-hydrograph.js)
  if (TR55.Hydro && TR55.Hydro.calculateScenario) {
    return TR55.Hydro.calculateScenario(params);
  }

  // Fallback: TR-55 Graphical Peak Discharge method
  var CN = TR55.Engine.compositeCN(params.subareas);
  var S = TR55.Engine.potentialRetention(CN);
  var Ia = TR55.Engine.initialAbstraction(S);
  var Fp = TR55.Engine.pondSwampFp(params.pctPondSwamp || 0);
  var totalArea = params.totalArea || 0;
  var Am = totalArea / 640;

  var Tc = (params.tcOverride !== null && params.tcOverride !== undefined)
    ? Math.max(params.tcOverride, TR55.tcMinMin() / 60)
    : (params.tcSegments && params.tcSegments.length > 0)
      ? TR55.Engine.timeOfConcentration(params.tcSegments)
      : TR55.tcMinMin() / 60;

  var results = {
    CN: CN, S: S, Ia: Ia, Tc: Tc, Fp: Fp,
    subareas: params.subareas,
    method: 'TR-55 Graphical (fallback)',
    periods: {}
  };

  var periods = TR55.orderedPeriods(params.rainfall);
  for (var i = 0; i < periods.length; i++) {
    var rp = periods[i];
    var P = params.rainfall[rp];
    if (P === undefined || P === null) continue;

    var Q = TR55.Engine.runoffDepth(P, CN);
    var vol = TR55.Engine.runoffVolume(Q, totalArea);
    var iaOverP = (P > 0) ? Ia / P : 0;
    var qu = (Q > 0) ? TR55.Engine.unitPeakDischarge(Tc, iaOverP, params.stormType) : 0;
    var qp = (Q > 0) ? qu * Am * Q * Fp : 0;

    results.periods[rp] = {
      P: P, Q: Q, vol: vol, iaOverP: iaOverP, qu: qu, qp: qp
    };
  }

  return results;
};
