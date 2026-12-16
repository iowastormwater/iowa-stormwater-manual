/**
 * SCS Unit Hydrograph Method
 * Full hydrograph generation by convolution (shape factor 484)
 *
 * This replaces the TR-55 Graphical Peak Discharge approximation with the
 * SCS dimensionless unit hydrograph convolution used by professional
 * hydrology software.
 */
window.TR55 = window.TR55 || {};
TR55.Hydro = {};

// ---------------------------------------------------------------------------
// SCS Rainfall Distributions — cumulative fraction of 24-hr total
// Source: NRCS NEH Part 630, Chapter 4 / TR-55 Appendix B
// [time_hr, cumulative_fraction]
// ---------------------------------------------------------------------------
TR55.Hydro.RAINFALL_DIST = {
  'I': [
    [0,0],[1,0.017],[2,0.035],[3,0.054],[4,0.076],[5,0.100],[6,0.125],
    [7,0.156],[8,0.194],[8.5,0.219],[9,0.254],[9.5,0.303],[10,0.515],
    [10.5,0.583],[11,0.624],[11.5,0.654],[12,0.682],[12.5,0.706],
    [13,0.727],[13.5,0.748],[14,0.767],[15,0.800],[16,0.830],
    [17,0.857],[18,0.882],[19,0.906],[20,0.928],[21,0.948],
    [22,0.966],[23,0.984],[24,1.000]
  ],
  'IA': [
    [0,0],[1,0.020],[2,0.050],[3,0.082],[4,0.116],[5,0.156],[6,0.206],
    [7,0.268],[8,0.425],[8.5,0.480],[9,0.520],[9.5,0.550],[10,0.577],
    [10.5,0.601],[11,0.624],[11.5,0.645],[12,0.664],[12.5,0.683],
    [13,0.701],[13.5,0.719],[14,0.736],[15,0.769],[16,0.800],
    [17,0.830],[18,0.858],[19,0.884],[20,0.906],[21,0.928],
    [22,0.948],[23,0.974],[24,1.000]
  ],
  'II': [
    [0,0.000],[0.5,0.005],[1,0.011],[1.5,0.017],[2,0.022],[2.5,0.029],
    [3,0.035],[3.5,0.041],[4,0.048],[4.5,0.056],[5,0.063],
    [5.5,0.072],[6,0.080],[6.5,0.089],[7,0.098],[7.5,0.109],
    [8,0.120],[8.5,0.133],[9,0.147],[9.5,0.163],
    [10,0.181],[10.5,0.204],[11,0.235],
    [11.5,0.283],[11.75,0.387],[12,0.663],
    [12.5,0.772],[13,0.820],[13.5,0.854],[14,0.880],
    [14.5,0.898],[15,0.916],[15.5,0.928],[16,0.940],
    [16.5,0.948],[17,0.956],[17.5,0.964],[18,0.968],
    [18.5,0.972],[19,0.976],[19.5,0.980],[20,0.984],
    [20.5,0.988],[21,0.992],[22,0.995],[23,0.998],[24,1.000]
  ],
  'III': [
    [0,0.000],[1,0.010],[2,0.020],[3,0.032],[4,0.043],[5,0.058],
    [6,0.072],[6.5,0.081],[7,0.089],[7.5,0.102],[8,0.115],
    [8.5,0.130],[9,0.148],[9.5,0.167],[10,0.189],[10.5,0.216],
    [11,0.250],[11.5,0.298],[12,0.500],[12.5,0.702],
    [13,0.750],[13.5,0.784],[14,0.811],[14.5,0.834],
    [15,0.856],[15.5,0.870],[16,0.886],[16.5,0.895],
    [17,0.904],[17.5,0.913],[18,0.922],[18.5,0.930],
    [19,0.938],[19.5,0.946],[20,0.957],[21,0.970],
    [22,0.981],[23,0.991],[24,1.000]
  ],

  // NRCS regional 24-hr distributions developed from NOAA Atlas 14 (NEH 630 Ch.4).
  // Iowa NRCS/SUDAS practice assigns every county to MSE3 (more intense, closest
  // to the classic Type II) or MSE4 (less intense). Hourly ordinates plus 0.1-hr
  // detail through the 11–13 h peak where accuracy matters most.
  // Source: WisDOT FDM 13-10 Att. 5.7 (NRCS MSE3/MSE4 tabular), NOAA Atlas 14 Vol 8.
  'MSE3': [
    [0,0.0000],[1,0.0036],[2,0.0091],[3,0.0166],[4,0.0261],[5,0.0375],
    [6,0.0510],[7,0.0664],[8,0.0837],[9,0.1031],[10,0.1374],
    [11.0,0.1927],[11.1,0.2023],[11.2,0.2126],[11.3,0.2236],[11.4,0.2354],
    [11.5,0.2480],[11.6,0.2663],[11.7,0.2906],[11.8,0.3245],[11.9,0.3725],
    [12.0,0.4629],[12.1,0.6276],[12.2,0.6756],[12.3,0.7094],[12.4,0.7337],
    [12.5,0.7520],[12.6,0.7646],[12.7,0.7764],[12.8,0.7874],[12.9,0.7977],
    [13.0,0.8073],[14,0.8626],[15,0.8970],[16,0.9163],[17,0.9337],
    [18,0.9491],[19,0.9625],[20,0.9739],[21,0.9834],[22,0.9909],
    [23,0.9964],[24,1.0000]
  ],
  'MSE4': [
    [0,0.0000],[1,0.0049],[2,0.0120],[3,0.0211],[4,0.0325],[5,0.0459],
    [6,0.0615],[7,0.0792],[8,0.0991],[9,0.1210],[10,0.1584],
    [11.0,0.2163],[11.1,0.2259],[11.2,0.2363],[11.3,0.2473],[11.4,0.2590],
    [11.5,0.2715],[11.6,0.2889],[11.7,0.3119],[11.8,0.3435],[11.9,0.3876],
    [12.0,0.4686],[12.1,0.6124],[12.2,0.6565],[12.3,0.6881],[12.4,0.7111],
    [12.5,0.7285],[12.6,0.7410],[12.7,0.7527],[12.8,0.7638],[12.9,0.7741],
    [13.0,0.7837],[14,0.8416],[15,0.8790],[16,0.9010],[17,0.9208],
    [18,0.9385],[19,0.9541],[20,0.9676],[21,0.9789],[22,0.9880],
    [23,0.9951],[24,1.0000]
  ]
};

// ---------------------------------------------------------------------------
// SCS Dimensionless Unit Hydrograph (shape factor 484)
// [T/Tp, Q/Qp]
// ---------------------------------------------------------------------------
TR55.Hydro.DIMENSIONLESS_UH = [
  [0.0, 0.000], [0.1, 0.030], [0.2, 0.100], [0.3, 0.190], [0.4, 0.310],
  [0.5, 0.470], [0.6, 0.660], [0.7, 0.820], [0.8, 0.930], [0.9, 0.990],
  [1.0, 1.000], [1.1, 0.990], [1.2, 0.930], [1.3, 0.860], [1.4, 0.780],
  [1.5, 0.680], [1.6, 0.560], [1.7, 0.460], [1.8, 0.390], [1.9, 0.330],
  [2.0, 0.280], [2.2, 0.207], [2.4, 0.147], [2.6, 0.107], [2.8, 0.077],
  [3.0, 0.055], [3.2, 0.040], [3.4, 0.029], [3.6, 0.021], [3.8, 0.015],
  [4.0, 0.011], [4.5, 0.005], [5.0, 0.000]
];

// ---------------------------------------------------------------------------
// Interpolation helper
// ---------------------------------------------------------------------------
TR55.Hydro._interpolate = function (x, table) {
  if (x <= table[0][0]) return table[0][1];
  if (x >= table[table.length - 1][0]) return table[table.length - 1][1];
  for (var i = 0; i < table.length - 1; i++) {
    if (x >= table[i][0] && x <= table[i + 1][0]) {
      var t = (x - table[i][0]) / (table[i + 1][0] - table[i][0]);
      return table[i][1] + t * (table[i + 1][1] - table[i][1]);
    }
  }
  return table[table.length - 1][1];
};

// ---------------------------------------------------------------------------
// Get cumulative rainfall fraction at time t (hours)
// ---------------------------------------------------------------------------
TR55.Hydro.cumulativeRainfall = function (t, stormType) {
  var dist = TR55.Hydro.RAINFALL_DIST[stormType];
  if (!dist) dist = TR55.Hydro.RAINFALL_DIST['II'];
  return TR55.Hydro._interpolate(t, dist);
};

// ---------------------------------------------------------------------------
// Generate unit hydrograph ordinates at interval D
// Returns array of flow values (cfs) for 1 inch of excess rainfall
//
// Peak of unit hydrograph: Qp = 484 * Am / Tp
// where Am = area in sq mi, Tp in hours
// Tp = D/2 + tlag, tlag = 0.6 * Tc
// ---------------------------------------------------------------------------
TR55.Hydro.unitHydrograph = function (areaAcres, TcHours, D) {
  var Am = areaAcres / 640;
  var tlag = 0.6 * TcHours;
  var Tp = D / 2 + tlag;
  var Qp = 484 * Am / Tp; // cfs per inch

  // Generate UH ordinates at time step D
  var duh = TR55.Hydro.DIMENSIONLESS_UH;
  var maxT = duh[duh.length - 1][0] * Tp; // max time of UH
  var nSteps = Math.ceil(maxT / D) + 1;
  var uh = [];

  for (var i = 0; i < nSteps; i++) {
    var t = i * D;
    var tRatio = t / Tp;
    var qRatio = TR55.Hydro._interpolate(tRatio, duh);
    uh.push(qRatio * Qp);
  }

  return { ordinates: uh, Tp: Tp, Qp: Qp, D: D };
};

/**
 * Hydrograph time step (minutes). Drainage areas under the manual's small-area
 * limit (CONFIG.hydrology.smallAreaAc, 10 ac in 3.01) use timeStepSmallMin
 * (register time_step_small_min, 1 min). Larger areas use 1 min up to
 * timeStepLargeMin (register time_step_large_min, 2 min), no more than 0.29 Tc.
 */
TR55.Hydro.timeStep = function (areaAcres, TcHours) {
  var h = TR55.CONFIG.hydrology || {};
  var small = h.timeStepSmallMin > 0 ? h.timeStepSmallMin : 1;
  var large = h.timeStepLargeMin > 0 ? h.timeStepLargeMin : 2;
  var limit = h.smallAreaAc > 0 ? h.smallAreaAc : 10;
  if (areaAcres < limit) return small;
  return Math.min(large, Math.max(1, Math.floor(0.29 * TcHours * 60)));
};

// ---------------------------------------------------------------------------
// Compute cumulative runoff (excess rainfall) at cumulative rainfall depth P
// Uses SCS CN method: Q = (P - Ia)^2 / (P - Ia + S) when P > Ia
TR55.Hydro.cumulativeRunoff = function (P, S, Ia) {
  if (P <= Ia) return 0;
  return Math.pow(P - Ia, 2) / (P - Ia + S);
};

// ---------------------------------------------------------------------------
// Full hydrograph computation
//
// 1. Distribute 24-hr rainfall using SCS temporal distribution
// 2. Compute incremental excess rainfall at each time step
// 3. Convolve with unit hydrograph
// 4. Return peak discharge and hydrograph ordinates
//
// @param {number} areaAcres - Drainage area in acres
// @param {number} CN - Composite curve number
// @param {number} TcHours - Time of concentration in hours
// @param {number} P24 - 24-hour rainfall depth in inches
// @param {string} stormType - 'I', 'IA', 'II', or 'III'
// @param {number} Fp - Pond/swamp adjustment factor (default 1.0)
// @param {Object} [opts] - optional overrides for a non-synthetic storm:
//        opts.distTable  = custom cumulative distribution [[t_hr, fraction], ...]
//                          (e.g. an observed gauge hyetograph). Overrides stormType.
//        opts.durationHr = storm duration in hours (default 24, or the last time
//                          in distTable when a custom table is supplied).
// @returns {Object} {peak, timeToPeak, volume, hydrograph[]}
// ---------------------------------------------------------------------------
TR55.Hydro.computeHydrograph = function (areaAcres, CN, TcHours, P24, stormType, Fp, opts) {
  Fp = Fp || 1.0;
  opts = opts || {};
  var distTable = opts.distTable || null;
  if (CN <= 0 || CN > 100 || P24 <= 0 || areaAcres <= 0) {
    return { peak: 0, timeToPeak: 0, volume: 0, hydrograph: [] };
  }

  var S = (1000 / CN) - 10;
  var Ia = 0.2 * S;

  // Storm duration: 24 h for the synthetic distributions, or the span of a
  // supplied observed hyetograph.
  var durationHr = opts.durationHr ||
    (distTable && distTable.length ? distTable[distTable.length - 1][0] : 24);

  // Computation interval D (minutes): TR55.Hydro.timeStep (1 min under 10 ac, as 3.01 asks)
  var Dmin = TR55.Hydro.timeStep(areaAcres, TcHours);
  var D = Dmin / 60; // convert to hours

  // Total number of time steps across the storm
  var nRainSteps = Math.round(durationHr / D);

  // Generate unit hydrograph
  var uhResult = TR55.Hydro.unitHydrograph(areaAcres, TcHours, D);
  var uh = uhResult.ordinates;

  // Compute incremental excess rainfall at each time step
  var excessRain = []; // inches of excess per time step
  var prevCumQ = 0;

  for (var i = 0; i <= nRainSteps; i++) {
    var t = i * D; // time in hours
    var cumFrac = distTable
      ? TR55.Hydro._interpolate(t, distTable)
      : TR55.Hydro.cumulativeRainfall(t, stormType);
    var cumP = P24 * cumFrac;
    var cumQ = TR55.Hydro.cumulativeRunoff(cumP, S, Ia);
    var deltaQ = cumQ - prevCumQ;
    if (deltaQ < 0) deltaQ = 0;
    excessRain.push(deltaQ);
    prevCumQ = cumQ;
  }

  // Convolve excess rainfall with unit hydrograph
  var nHydro = excessRain.length + uh.length - 1;
  var hydrograph = new Array(nHydro);
  for (var h = 0; h < nHydro; h++) hydrograph[h] = 0;

  for (var r = 0; r < excessRain.length; r++) {
    if (excessRain[r] <= 0) continue;
    for (var u = 0; u < uh.length; u++) {
      hydrograph[r + u] += excessRain[r] * uh[u];
    }
  }

  // Apply pond/swamp factor
  if (Fp !== 1.0) {
    for (var f = 0; f < hydrograph.length; f++) {
      hydrograph[f] *= Fp;
    }
  }

  // Find peak
  var peak = 0;
  var peakIndex = 0;
  for (var p = 0; p < hydrograph.length; p++) {
    if (hydrograph[p] > peak) {
      peak = hydrograph[p];
      peakIndex = p;
    }
  }
  var timeToPeak = peakIndex * D * 60; // minutes

  // Compute total volume (trapezoidal integration of hydrograph)
  var volume = 0;
  var Dsec = D * 3600; // interval in seconds
  for (var v = 0; v < hydrograph.length - 1; v++) {
    volume += (hydrograph[v] + hydrograph[v + 1]) / 2 * Dsec;
  }

  return {
    peak: peak,
    timeToPeak: timeToPeak,
    volume: volume, // cubic feet
    Tp: uhResult.Tp,
    Qp: uhResult.Qp,
    D: Dmin,
    hydrograph: hydrograph
  };
};

// ---------------------------------------------------------------------------
// Full scenario calculation using SCS unit hydrograph method
// Drop-in replacement for TR55.Engine.calculateScenario
// ---------------------------------------------------------------------------
TR55.Hydro.calculateScenario = function (params) {
  var CN = TR55.Engine.compositeCN(params.subareas);
  var S = TR55.Engine.potentialRetention(CN);
  var Ia = TR55.Engine.initialAbstraction(S);
  var Fp = TR55.Engine.pondSwampFp(params.pctPondSwamp || 0);
  var totalArea = params.totalArea || 0;

  var tcMinHr = TR55.tcMinMin() / 60;
  var Tc = (params.tcOverride !== null && params.tcOverride !== undefined)
    ? params.tcOverride
    : (params.tcSegments && params.tcSegments.length > 0)
      ? TR55.Engine.timeOfConcentration(params.tcSegments)
      : tcMinHr;
  // Minimum Tc: the manual's value (register tc_min_min, 5 min)
  Tc = Math.max(Tc, tcMinHr);

  var results = {
    CN: CN, S: S, Ia: Ia, Tc: Tc, Fp: Fp,
    subareas: params.subareas,
    method: 'SCS Unit Hydrograph (484)',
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

    // Use full hydrograph method for peak discharge. If this period is the
    // storm of record and the user supplied an observed hyetograph, use that
    // temporal distribution instead of the synthetic design shape.
    var hydroOpts;
    var rec = params.recordStorm;
    if (rec && rec.distTable && rec.label === rp) {
      hydroOpts = { distTable: rec.distTable, durationHr: rec.durationHr };
    }
    var hydro = TR55.Hydro.computeHydrograph(totalArea, CN, Tc, P, params.stormType, Fp, hydroOpts);

    results.periods[rp] = {
      P: P,
      Q: Q,
      vol: vol,
      iaOverP: iaOverP,
      qu: 0,
      qp: hydro.peak,
      timeToPeak: hydro.timeToPeak,
      hydroVolume: hydro.volume
    };
  }

  return results;
};
