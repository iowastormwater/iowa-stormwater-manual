/**
 * TR-55 Reference Data Tables
 * Source: USDA NRCS Technical Release 55, 2nd Edition, June 1986
 */
window.TR55 = window.TR55 || {};

// Calculator version, shown on the printed report and in the spreadsheet export.
// Change it here when the methods or defaults change.
TR55.VERSION = '2026-12-21';

// ---------------------------------------------------------------------------
// Curve Number Tables (TR-55 Table 2-2)
// ---------------------------------------------------------------------------
TR55.CN_TABLE = {
  // Table 2-2a: Urban/Development
  'Impervious (paved, roofs)':            { A: 98, B: 98, C: 98, D: 98 },
  'Gravel roads':                         { A: 76, B: 85, C: 89, D: 91 },
  'Open space — Good (grass >75%)':       { A: 39, B: 61, C: 74, D: 80 },
  'Open space — Fair (grass 50-75%)':     { A: 49, B: 69, C: 79, D: 84 },
  'Residential 1/8 acre (65% imp)':       { A: 77, B: 85, C: 90, D: 92 },
  'Residential 1/4 acre (38% imp)':       { A: 61, B: 75, C: 83, D: 87 },
  'Residential 1/3 acre (30% imp)':       { A: 57, B: 72, C: 81, D: 86 },
  'Residential 1/2 acre (25% imp)':       { A: 54, B: 70, C: 80, D: 85 },
  'Residential 1 acre (20% imp)':         { A: 51, B: 68, C: 79, D: 84 },
  'Residential 2 acre (12% imp)':         { A: 46, B: 65, C: 77, D: 82 },
  'Commercial (85% imp)':                 { A: 89, B: 92, C: 94, D: 95 },
  'Industrial (72% imp)':                 { A: 81, B: 88, C: 91, D: 93 },

  // Table 2-2c: Agricultural / Natural
  'Meadow (continuous grass)':            { A: 30, B: 58, C: 71, D: 78 },
  'Brush — Good':                         { A: 30, B: 48, C: 65, D: 73 },
  'Brush — Fair':                         { A: 35, B: 56, C: 70, D: 77 },
  'Woods — Poor':                         { A: 45, B: 66, C: 77, D: 83 },
  'Woods — Fair':                         { A: 36, B: 60, C: 73, D: 79 },
  'Woods — Good':                         { A: 30, B: 55, C: 70, D: 77 },
  'Woods-grass combination (50/50)':      { A: 43, B: 65, C: 76, D: 82 },
  'Fallow — Bare soil':                   { A: 77, B: 86, C: 91, D: 94 },
  'Cultivated — Straight row, poor':      { A: 72, B: 81, C: 88, D: 91 },
  'Cultivated — Straight row, good':      { A: 67, B: 78, C: 85, D: 89 },
  'Pasture — Poor':                       { A: 68, B: 79, C: 86, D: 89 },
  'Pasture — Fair':                       { A: 49, B: 69, C: 79, D: 84 },
  'Pasture — Good':                       { A: 39, B: 61, C: 74, D: 80 }
};

// Organized lists for UI dropdowns
TR55.COVER_GROUPS = {
  'Development': [
    'Impervious (paved, roofs)',
    'Gravel roads',
    'Open space — Good (grass >75%)',
    'Open space — Fair (grass 50-75%)',
    'Residential 1/8 acre (65% imp)',
    'Residential 1/4 acre (38% imp)',
    'Residential 1/3 acre (30% imp)',
    'Residential 1/2 acre (25% imp)',
    'Residential 1 acre (20% imp)',
    'Residential 2 acre (12% imp)',
    'Commercial (85% imp)',
    'Industrial (72% imp)'
  ],
  'Agricultural / Natural': [
    'Meadow (continuous grass)',
    'Brush — Good',
    'Brush — Fair',
    'Woods — Poor',
    'Woods — Fair',
    'Woods — Good',
    'Woods-grass combination (50/50)',
    'Fallow — Bare soil',
    'Cultivated — Straight row, poor',
    'Cultivated — Straight row, good',
    'Pasture — Poor',
    'Pasture — Fair',
    'Pasture — Good'
  ]
};

// ---------------------------------------------------------------------------
// Manning's n for Sheet Flow (TR-55 Table 3-1)
// ---------------------------------------------------------------------------
TR55.SHEET_FLOW_N = {
  'Smooth surfaces (concrete, asphalt)': 0.011,
  'Fallow (no residue)':                 0.05,
  'Cultivated: residue cover ≤20%':      0.06,
  'Cultivated: residue cover >20%':      0.17,
  'Grass: short grass prairie':          0.15,
  'Grass: dense (Bermuda)':             0.24,
  'Range (natural)':                     0.13,
  'Woods: light underbrush':             0.40,
  'Woods: dense underbrush':             0.80
};

// ---------------------------------------------------------------------------
// Unit Peak Discharge Coefficients (TR-55 Appendix F, Table F-1)
// Keyed by rainfall distribution type, then arrays of {iaP, C0, C1, C2}
// ---------------------------------------------------------------------------
TR55.IA_P_RATIOS = [0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50];

TR55.UNIT_PEAK_COEFFICIENTS = {
  'II': [
    { iaP: 0.10, C0: 2.55323, C1: -0.61512, C2: -0.16403 },
    { iaP: 0.15, C0: 2.53125, C1: -0.61698, C2: -0.15217 },
    { iaP: 0.20, C0: 2.47317, C1: -0.51848, C2: -0.17083 },
    { iaP: 0.25, C0: 2.39628, C1: -0.44431, C2: -0.17584 },
    { iaP: 0.30, C0: 2.30726, C1: -0.37619, C2: -0.16972 },
    { iaP: 0.35, C0: 2.24876, C1: -0.34488, C2: -0.15415 },
    { iaP: 0.40, C0: 2.17772, C1: -0.30155, C2: -0.14228 },
    { iaP: 0.45, C0: 2.10339, C1: -0.25543, C2: -0.12691 },
    { iaP: 0.50, C0: 2.02735, C1: -0.20282, C2: -0.09489 }
  ],
  'I': [
    { iaP: 0.10, C0: 2.30550, C1: -0.51429, C2: -0.11750 },
    { iaP: 0.15, C0: 2.27044, C1: -0.50908, C2: -0.10339 },
    { iaP: 0.20, C0: 2.23537, C1: -0.50387, C2: -0.08929 },
    { iaP: 0.25, C0: 2.18219, C1: -0.48488, C2: -0.06589 },
    { iaP: 0.30, C0: 2.10624, C1: -0.45695, C2: -0.02835 },
    { iaP: 0.35, C0: 2.00303, C1: -0.40769, C2:  0.01983 },
    { iaP: 0.40, C0: 1.87733, C1: -0.32274, C2:  0.05754 },
    { iaP: 0.45, C0: 1.76312, C1: -0.15644, C2:  0.00453 },
    { iaP: 0.50, C0: 1.67889, C1: -0.06930, C2:  0.0     }
  ],
  'IA': [
    { iaP: 0.10, C0: 2.03250, C1: -0.31583, C2: -0.13748 },
    { iaP: 0.15, C0: 1.97614, C1: -0.28215, C2: -0.07100 },
    { iaP: 0.20, C0: 1.91978, C1: -0.24847, C2: -0.00453 },
    { iaP: 0.25, C0: 1.83842, C1: -0.19826, C2:  0.02507 },
    { iaP: 0.30, C0: 1.72657, C1: -0.14735, C2:  0.03038 },
    { iaP: 0.35, C0: 1.63417, C1: -0.08284, C2:  0.01373 },
    { iaP: 0.40, C0: 1.55606, C1: -0.03477, C2: -0.01038 },
    { iaP: 0.45, C0: 1.48924, C1: -0.00263, C2: -0.01605 },
    { iaP: 0.50, C0: 1.42541, C1:  0.01908, C2: -0.01044 }
  ],
  'III': [
    { iaP: 0.10, C0: 2.47317, C1: -0.51848, C2: -0.17083 },
    { iaP: 0.15, C0: 2.43965, C1: -0.51202, C2: -0.16515 },
    { iaP: 0.20, C0: 2.39628, C1: -0.44431, C2: -0.17584 },
    { iaP: 0.25, C0: 2.33477, C1: -0.38275, C2: -0.17476 },
    { iaP: 0.30, C0: 2.26505, C1: -0.30800, C2: -0.15639 },
    { iaP: 0.35, C0: 2.21004, C1: -0.25432, C2: -0.11468 },
    { iaP: 0.40, C0: 2.14511, C1: -0.19597, C2: -0.09747 },
    { iaP: 0.45, C0: 2.07883, C1: -0.14735, C2: -0.05765 },
    { iaP: 0.50, C0: 2.01583, C1: -0.10033, C2: -0.02196 }
  ]
};

// ---------------------------------------------------------------------------
// Pond and Swamp Adjustment Factor (TR-55 Table 4-2)
// ---------------------------------------------------------------------------
TR55.POND_SWAMP_FP = [
  { pct: 0.0, Fp: 1.00 },
  { pct: 0.2, Fp: 0.97 },
  { pct: 1.0, Fp: 0.87 },
  { pct: 3.0, Fp: 0.75 },
  { pct: 5.0, Fp: 0.72 }
];

// Default rainfall depths: TR55.DEFAULT_RAINFALL is the central Iowa set
// (TR55.IOWA_RAINFALL, defined below with its sources).

TR55.RETURN_PERIODS = ['1-yr', '2-yr', '5-yr', '10-yr', '25-yr', '50-yr', '100-yr', '200-yr', '500-yr'];

// Internal key for the optional user-defined "storm of record" (a custom total
// depth, e.g. the largest 24-hr rainfall on record). Not a frequency storm, so
// it is excluded from the climate-uplift %, but it is calculated and displayed
// alongside the return periods when the user enables it.
TR55.RECORD_STORM_KEY = 'Storm of record';

// Ordered list of the storms present in a rainfall map (or a results.periods
// map): the standard return periods first, in canonical order, then any extra
// custom storms (the storm of record) appended. Keeps table/column order stable
// whether or not the custom storm is enabled.
TR55.orderedPeriods = function (map) {
  if (!map) return TR55.RETURN_PERIODS.slice();
  var out = [];
  TR55.RETURN_PERIODS.forEach(function (rp) {
    if (map[rp] !== undefined && map[rp] !== null) out.push(rp);
  });
  Object.keys(map).forEach(function (k) {
    if (TR55.RETURN_PERIODS.indexOf(k) === -1 && out.indexOf(k) === -1) out.push(k);
  });
  return out;
};

// ---------------------------------------------------------------------------
// Hydrologic Soil Groups
// ---------------------------------------------------------------------------
TR55.HSG_LIST = ['A', 'B', 'C', 'D'];

TR55.HSG_LABEL = {
  A: 'A — Low runoff (sand)',
  B: 'B — Moderate (loam)',
  C: 'C — Slow (sandy clay loam)',
  D: 'D — High runoff (clay)'
};

// ---------------------------------------------------------------------------
// Estimated effective impervious fraction (%) by cover type.
// Used only for the Simple Method (water quality) runoff coefficient Rv.
// Values follow the % impervious embedded in the TR-55 cover descriptions;
// natural / pervious covers are treated as ~0% directly connected impervious.
// ---------------------------------------------------------------------------
TR55.IMPERVIOUS_FRACTION = {
  'Impervious (paved, roofs)':            100,
  'Gravel roads':                          0,
  'Open space — Good (grass >75%)':        0,
  'Open space — Fair (grass 50-75%)':      0,
  'Residential 1/8 acre (65% imp)':       65,
  'Residential 1/4 acre (38% imp)':       38,
  'Residential 1/3 acre (30% imp)':       30,
  'Residential 1/2 acre (25% imp)':       25,
  'Residential 1 acre (20% imp)':         20,
  'Residential 2 acre (12% imp)':         12,
  'Commercial (85% imp)':                 85,
  'Industrial (72% imp)':                 72,
  'Meadow (continuous grass)':             0,
  'Brush — Good':                          0,
  'Brush — Fair':                          0,
  'Woods — Poor':                          0,
  'Woods — Fair':                          0,
  'Woods — Good':                          0,
  'Woods-grass combination (50/50)':       0,
  'Fallow — Bare soil':                    0,
  'Cultivated — Straight row, poor':       0,
  'Cultivated — Straight row, good':       0,
  'Pasture — Poor':                        0,
  'Pasture — Fair':                        0,
  'Pasture — Good':                        0
};

// ---------------------------------------------------------------------------
// Editable assumptions / settings.
// Everything a user might reasonably want to tune lives here so the
// Assumptions & Settings panel can edit a single object. Each value carries a
// short rationale in the comments; the panel surfaces these to the user.
// ---------------------------------------------------------------------------
TR55.CONFIG = {

  // --- Hydrology limits from the manual (design values register) ----------
  // tcMinMin: minimum time of concentration (register tc_min_min, 5 min).
  // Hydrograph time step (ISWMM 3.01 and 9.03): timeStepSmallMin (register
  // time_step_small_min, 1 min) for drainage areas under smallAreaAc (10 ac,
  // 3.01); otherwise the earlier rule, D = 1 to timeStepLargeMin (register
  // time_step_large_min, 2 min) and no more than 0.29 Tc.
  // sheetFlowMaxFt: longest sheet flow in a Tc flow path (register
  // sheet_flow_max_ft, 100 ft, proposed); longer sheet flow is counted as
  // unpaved shallow concentrated flow. TR-55 allows up to 300 ft, so an
  // override on the Assumptions tab is capped at 300 ft.
  hydrology: {
    tcMinMin: 5,
    sheetFlowMaxFt: 100,
    timeStepSmallMin: 1,
    timeStepLargeMin: 2,
    smallAreaAc: 10
  },

  // --- Soil Quality Restoration -------------------------------------------
  // Decompaction / compost-amendment improves infiltration on PERVIOUS areas.
  // Modeled as a direct curve-number reduction (CN points off) for the chosen
  // sub-area. Impervious cover (CN ~98) is unaffected — you can't restore soil
  // under pavement. CN won't drop below `minCN` (or the cover's HSG-A value).
  soilRestoration: {
    // Soil Quality Restoration credit, in CN points removed from the PERVIOUS
    // (open-space) portion of a cover, by depth of topsoil amendment. The credit
    // is scaled by each cover's pervious fraction (impervious area earns none),
    // so a developed lot earns a smaller composite reduction than open ground.
    // Calibrated so Residential 1/4-acre @ HSG B (62% pervious) reads 75/70/67.
    perviousCnCredit: {
      'None':   0,
      '4-8 in': 8,
      '8+ in':  13
    },
    minCN: 30        // absolute floor for a restored curve number
  },

  // --- Water Quality: Simple Method (Schueler 1987) -----------------------
  // L (lb/yr) = 0.2266 * R * C * A
  //   R  = annual runoff depth (in) = P_annual * Pj * Rv
  //   Rv = 0.05 + 0.009 * I   (I = % impervious)
  //   C  = event mean concentration (mg/L);  A = area (acres)
  waterQuality: {
    annualRainfall: 35.0,   // in/yr — central Iowa approx; edit per locale
    pj: 0.9,                // fraction of storms producing measurable runoff
    loadFactor: 0.2266,     // unit conversion (in·mg/L·acre -> lb)
    wqvPrecip: 1.25,        // Iowa Water Quality Volume storm depth (in), ISWMM
    // Small-storm runoff coefficient Rv = rvIntercept + rvSlope x %impervious
    // (ISWMM 3.01). Overridden from the manual's design values register.
    rvIntercept: 0.05,
    rvSlope: 0.009,
    // Minimum soil quality restoration depth (in) for developed open space to
    // count as fully pervious (ISWMM 3.01; IDALS checklists).
    sqrMinDepthIn: 4,
    // ISWMM C5-S6 Section H: developed open space (lawns) that is NOT restored to
    // >=4" of healthy soil generates WQv runoff and is counted as this % impervious
    // for the unified-sizing volumes; SQR'd (>=4") open space counts as 0%. This is
    // what lets SQR lower the required WQv. Natural/preserved covers are exempt.
    // Set to 0 to disable (required volumes revert to hard-surface imperviousness only).
    unrestoredOpenSpacePct: 50,
    tssRemovalTarget: 80,   // % TSS removal expected of practices treating the WQv
    emc: {                  // event mean concentrations, mg/L (typical mixed urban)
      'TSS': 80.0,
      'TP':  0.26,
      'TN':  2.00
    }
  },

  // --- Unified Sizing volumes (ISWMM) --------------------------------------
  // Each required volume is the runoff generated from a small design rainfall
  // depth (inches). Rev = first 0.5", RRv = first 1.0", WQv = 1.25". Nesting:
  // infiltrate the 1" runoff-reduction volume and WQv is satisfied; recharge is
  // the 0.5" portion.
  // revDepth / rrvDepth are the calculator's ORIGINAL method (both Rv-based).
  // The ISWMM 3.01 method (default) uses
  //   Rev (cf) = revImperviousFactor x impervious area (sf) x depth / 12
  // with depth = revDepthIswmm (manual default) or revDepthLocal (local option).
  unifiedSizing: {
    revDepth: 0.5,
    rrvDepth: 1.0,
    wqvDepth: 1.25,
    revImperviousFactor: 0.95,
    revDepthIswmm: 1.0,
    revDepthLocal: 0.5
  },

  // --- Rainwater harvesting credit (6.03, 2025; open, C-065) ----------------
  // With the share of harvested rain used from a 6.03 daily simulation:
  //   WQv credit = roof WQv x min(100%, used % / wqvDivisorPct)
  //   Rev credit = roof Rev x min(100%, used % / Rev divisor for the Rev depth)
  // Divisors: share of annual rainfall volume from storms of that depth or less
  // (Ames 1960-2006, 6.03 Tables 6.03-2-8 and 6.03-2-9). Keyed by depth (in).
  rainwaterReuse: {
    wqvDivisorPct: 69.67,
    revDivisorPct: { '0.5': 29.51, '0.75': 43.89, '1': 57.82 }
  },

  // --- Method choices (set on the Site & Scenarios tab) ---------------------
  methods: {
    // 'iswmm'    = ISWMM 3.01: retaining the full Rev (0.95 x impervious x 1 in)
    //              meets the WQv for that area (default).
    // 'original' = calculator's original method: Rev 0.5 in and RRv 1.0 in,
    //              both Rv-based; retaining the RRv meets the WQv.
    volumeRule: 'iswmm',
    revDepthOption: 'manual',   // 'manual' (1 in) or 'local' (0.5 in) - ISWMM method only
    // 'canopy' = ISWMM 7.04 canopy interception: Ic/12 x mature canopy area, for
    //            trees within the 7.04 distance of impervious surface (default:
    //            IDALS / ISWMM 7.04; lead's decision 2026-12-07)
    // 'flat'   = flat volume per tree (ISWEP Stormwater BMP Comparison Calculator)
    treeMethod: 'canopy',
    // Soil storage credit (surplus storage in restored topsoil):
    // 'routed' = only for roofs/pavement routed onto the restored soil
    //            (ISWMM 7.03; disconnection method proposed) (default)
    // 'all'    = all surplus storage on the site (calculator's original)
    soilStorageCredit: 'routed',
    // Largest WQv credit for a pretreatment practice, % of the WQv of its
    // drainage area (ISWMM 5.01; sections disagree: 2.5%, 5% or 10%).
    pretreatCapPct: 10,
    // ISWMM 3.01: keeping the full Rev meets the WQv. Off for now (lead, 2026-12-21): each city decides whether it
    // accepts this, case by case. When off, the rule is neither applied nor mentioned.
    revMeetsWqv: false,
    // IDALS spreadsheet rule: a practice treating less than this share of its
    // WQv gets a note (pending committee review; see C-062).
    minTreatmentPct: 30
  },

  // --- Topsoil infiltration capacity (ISWMM Ch.5-S6 topsoil storage tables) --
  // Soil Quality Restoration provides available water storage = (capacity per
  // inch of topsoil, by soil organic matter % and texture; Table C5-S6-6) x
  // restoration depth. The first 1.25" (the WQv rainfall that falls directly on
  // the restored area) is reserved; the EXCESS storage above that is available
  // to treat the WQv of adjacent impervious run-on (Table C5-S6-8). The
  // capacityPerInch 'Silt loam' column reproduces Table C5-S6-6 exactly.
  topsoil: {
    texture: 'Silt loam',         // 'Silt loam' (matches ISWMM Table C5-S6-6) or 'Silty clay loam'
    somPercent: 4,                // soil organic matter % (typical minimum 4)
    directRainfallInches: 1.25,   // WQv rainfall falling directly on the SQR area (ISWMM C5-S6)
    sqrDepthInches: { 'None': 0, '4-8 in': 4, '8+ in': 8 },
    // Runoff depth from impervious surface in the WQv storm (0.95 x 1.25 in);
    // surplus soil storage / this depth = impervious area treated (Table C5-S6-8).
    adjacentDivisorIn: 1.1875,
    // Storage in an 8 in profile as printed in 7.03 Table C5-S6-6 (manual Table 3.7.1-2 on
    // Soil quality restoration), from unrounded per-inch values: 5% gives 2.22 in, not
    // 0.28 x 8 = 2.24 in. Used (÷ 8 × depth) while the per-inch value in use is the
    // rounded table value; a changed per-inch value is used as entered.
    profile8In: {
      'Silt loam': { 1: 1.03, 2: 1.33, 3: 1.62, 4: 1.92, 5: 2.22, 6: 2.51, 7: 2.81, 8: 3.10 }
    },
    capacityPerInch: {            // inches of storage per inch of topsoil, by SOM %
      'Silt loam':       { 1: 0.13, 2: 0.17, 3: 0.20, 4: 0.24, 5: 0.28, 6: 0.31, 7: 0.35, 8: 0.39 },
      'Silty clay loam': { 1: 0.09, 2: 0.12, 3: 0.15, 4: 0.18, 5: 0.20, 6: 0.23, 7: 0.26, 8: 0.287 }
    }
  },

  // --- Assumed values (no Iowa data yet) -----------------------------------
  // Starting values for the Guided design walk-throughs (disconnection and
  // rainwater reuse) and the roof area per lot used to split residential lots
  // into roofs and streets, drives and walks. Editable on the Assumptions tab;
  // each can also be changed in the walk-through itself.
  assumed: {
    roofSf: 2200,          // roof area per house or lot (sf)
    downspouts: 4,         // downspouts per building
    pctToLawn: 50,         // share of downspouts sent to lawn (%)
    spreadWidthFt: 10,     // width the water spreads per downspout (ft)
    flowPathFt: 25,        // flow path across the lawn (ft)
    streetSharePct: 20,    // share of developed land in street right-of-way, NRCS residential lot types (%)
    streetPavedPct: 60     // share of the street right-of-way that is paved (%)
  },

  // --- Practices the developer builds on lots (proposed, committee review) --
  // barrelCreditPct: share of the rain barrel volume credited, only for barrels
  // with a slow drain to lawn or a planting bed (lead, 2026-12-11). Allows for
  // barrels that are full or removed when it rains. Barrels without a slow
  // drain get no credit. Editable on the Assumptions tab.
  lotPractices: {
    barrelCreditPct: 50
  },

  // --- Jurisdiction options (defaults reproduce current behavior) ----------
  jurisdiction: {
    // Override impervious % for residential lot covers (used in the Rv-based
    // water-quality / recharge volumes). Defaults match the NRCS values in the
    // cover names; some manuals use higher values (e.g. 1/4-acre = 50%).
    imperviousPct: {
      'Residential 1/8 acre (65% imp)': 65,
      'Residential 1/4 acre (38% imp)': 38,
      'Residential 1/3 acre (30% imp)': 30,
      'Residential 1/2 acre (25% imp)': 25,
      'Residential 1 acre (20% imp)': 20,
      'Residential 2 acre (12% imp)': 12,
      'Commercial (85% imp)': 85,
      'Industrial (72% imp)': 72
    },
    // Soil-restoration curve-number model:
    //   'condition' = lawns and the lawn part of developed lots are TR-55 open
    //                 space in Poor (None) / Fair (4-8") / Good (8+") condition,
    //                 recombined with impervious (default: IDALS design
    //                 checklists and ISWMM 7.03; lead's decision 2026-12-07)
    //   'credit'    = textbook cover CN minus a pervious CN credit of 8 / 13
    //                 points (ISWEP Stormwater BMP Comparison Calculator)
    openSpaceConditionBasis: 'condition'
  },

  // --- Rainfall adjustment factors (default = no change) -------------------
  // Total multiplier on a storm's depth =
  //   climateFactor x (1 + climateUpliftPct[return period]/100) x (post-dev ? proposedFactor : 1)
  rainfall: {
    climateFactor: 1.0,    // blanket multiplier on design-storm rainfall for ALL scenarios
    proposedFactor: 1.0,   // additional multiplier on post-development scenarios only
    // Per-storm climate-change uplift, as a PERCENT added to each return period's
    // depth (climate change raises rare, intense storms more than common ones).
    // All default to 0 (no change). Fill from a jurisdiction's projections or use
    // a preset below. Applied on top of climateFactor to every scenario.
    climateUpliftPct: {
      '1-yr': 0, '2-yr': 0, '5-yr': 0, '10-yr': 0, '25-yr': 0,
      '50-yr': 0, '100-yr': 0, '200-yr': 0, '500-yr': 0
    }
  },

  // --- Detention sizing: TR-55 Chapter 6 simplified storage ---------------
  // Vs/Vr = C0 + C1*r + C2*r^2 + C3*r^3,  r = qo/qi
  //   qo = allowable peak outflow (pre-development peak), qi = developed peak,
  //   Vr = developed runoff volume.  Valid for r in ~[0, 0.9].
  // Type II set: the manual's values (register db_vsvr_a to d, 9.02). TR-55
  // Chapter 6 prints 0.682 for the constant; the calculator follows the manual (0.683).
  detentionStorageCoeff: {
    'I':   { C0: 0.660, C1: -1.76, C2: 1.96, C3: -0.730 },
    'IA':  { C0: 0.660, C1: -1.76, C2: 1.96, C3: -0.730 },
    'II':  { C0: 0.683, C1: -1.43, C2: 1.64, C3: -0.804 },
    'III': { C0: 0.683, C1: -1.43, C2: 1.64, C3: -0.804 },
    // MSE3/MSE4 are Type II-like NOAA Atlas 14 shapes; TR-55 Ch.6 predates them
    // and publishes no coefficients, so they intentionally reuse the Type II set.
    'MSE3': { C0: 0.683, C1: -1.43, C2: 1.64, C3: -0.804 },
    'MSE4': { C0: 0.683, C1: -1.43, C2: 1.64, C3: -0.804 }
  },

  // --- Newly planted trees: per-tree retained runoff volume (cubic feet) ----
  // Counts toward the detention storage requirement and the water-quality
  // runoff-reduction credit. Peak discharge is left unchanged (a handful of
  // new trees barely moves the peak). Evergreens intercept more than deciduous.
  treePlanting: {
    deciduousVolumeCf: 10,
    evergreenVolumeCf: 20,
    preservedVolumeCf: 20,      // per preserved existing tree (flat method, proposed)
    // ISWMM 7.04 appendix A canopy interception method:
    //   credit (cf) = Ic (in) / 12 x canopy area (sf), per tree
    deciduousIcIn: 0.14,
    coniferIcIn: 0.4,
    canopySf: { small: 320, medium: 490, mlarge: 600, large: 710 }
  },

  // --- Detention storage safety factor (ISWMM/IDALS applies 1.15) -----------
  // Required detention storage is multiplied by this and rounded to 100 cf.
  detentionSafetyFactor: 1.15,
  // Tree credit subtracted from detention storage only up to this storm (yr); none in the 100-yr and larger.
  treeCreditDetentionMaxYr: 50,
  // Practices that soak in or reuse water reduce detention storage only up to this storm (yr).
  practiceCreditDetentionMaxYr: 10,
  // Channel protection: count tree interception and the restored-soil storage from disconnection (proposed).
  cpvSiteStorageCredit: true
};

// ---------------------------------------------------------------------------
// Tree mature-size classes for the ISWMM 7.04 canopy method (labels; areas in CONFIG).
TR55.TREE_SIZES = [
  { key: 'small',  label: 'Small' },
  { key: 'medium', label: 'Medium' },
  { key: 'mlarge', label: 'Medium-large' },
  { key: 'large',  label: 'Large' }
];

// ---------------------------------------------------------------------------
// Practice types for the Practices table, grouped by function as in the manual.
//   pretreatment: credited at most CONFIG.methods.pretreatCapPct of its WQv
//   retains: default for "retains volume (infiltrates or reuses)"
//   url: manual page, relative to this app (tools/<app folder>/)
//   hint: optional short note shown under the type (lead, 2026-12-11: rain gardens are a homeowner practice)
// ---------------------------------------------------------------------------
TR55.PRACTICE_GROUPS = ['Pretreatment', 'Infiltration', 'Biofiltration', 'Filtration', 'Storage', 'Reuse', 'Lot practices'];
TR55.PRACTICE_TYPES = [
  { id: 'grass-swale', label: 'Grass swale', group: 'Pretreatment', pretreatment: true, retains: false, url: '../../pretreatment/grass-swales/' },
  { id: 'filter-strip', label: 'Vegetative filter strip', group: 'Pretreatment', pretreatment: true, retains: false, url: '../../pretreatment/filter-strips/' },
  { id: 'forebay', label: 'Sediment forebay', group: 'Pretreatment', pretreatment: true, retains: false, url: '../../pretreatment/forebays/' },
  { id: 'hds', label: 'Hydrodynamic separator', group: 'Pretreatment', pretreatment: true, retains: false, url: '../../pretreatment/hydrodynamic-separators/' },
  { id: 'sump', label: 'Catch basin sump', group: 'Pretreatment', pretreatment: true, retains: false, url: '../../pretreatment/catch-basin-sumps/' },
  { id: 'inf-trench', label: 'Infiltration trench', group: 'Infiltration', retains: true, url: '../../infiltration/trenches/' },
  { id: 'inf-basin', label: 'Infiltration basin', group: 'Infiltration', retains: true, url: '../../infiltration/basins/' },
  { id: 'perm-pave', label: 'Permeable pavement', group: 'Infiltration', retains: true, url: '../../infiltration/permeable-pavement/' },
  { id: 'rain-garden', label: 'Rain garden', group: 'Biofiltration', retains: true, url: '../../filtration/rain-gardens/',
    hint: 'Usually added by a homeowner or business on their own lot after development; rarely built by developers. Not for street runoff.' },
  { id: 'bioretention', label: 'Bioretention', group: 'Biofiltration', retains: false, url: '../../filtration/bioretention/' },
  { id: 'planter', label: 'Stormwater planter / tree trench', group: 'Biofiltration', retains: false, url: '../../filtration/planters-tree-trenches/' },
  { id: 'bioswale', label: 'Bioswale', group: 'Biofiltration', retains: false, url: '../../conveyance/bioswales/' },
  { id: 'sand-filter', label: 'Sand filter', group: 'Filtration', retains: false, url: '../../filtration/sand-filters/' },
  { id: 'prop-filter', label: 'Proprietary filter', group: 'Filtration', retains: false, url: '../../filtration/proprietary-filters/' },
  { id: 'dry-ed', label: 'Extended dry detention', group: 'Storage', retains: false, url: '../../detention/dry-detention/' },
  { id: 'wet-pond', label: 'Wet pond', group: 'Storage', retains: false, url: '../../detention/wet-ponds/', poolMultipleId: 'pond_pool_wqv_multiple', poolMultiple: 2,
    hint: 'Enter the permanent pool volume. The pool must be at least 2 × the WQv it treats, so half of it is credited.' },
  { id: 'wetland', label: 'Constructed wetland', group: 'Storage', retains: false, url: '../../detention/wetlands/' },
  { id: 'underground', label: 'Underground detention', group: 'Storage', retains: false, url: '../../detention/underground/' },
  { id: 'rwh', label: 'Rain barrels (lot practice)', group: 'Lot practices', retains: true, url: '../../reuse/rainwater-harvesting/',
    hint: 'Add from the lot practices box in step 5 of the Guided design tab. Credited only with a slow drain, at part of the barrel volume.' },
  { id: 'green-roof', label: 'Green roof', group: 'Reuse', retains: true, url: '../../reuse/green-roofs/' }
];
TR55.practiceType = function (id) {
  for (var i = 0; i < TR55.PRACTICE_TYPES.length; i++) {
    if (TR55.PRACTICE_TYPES[i].id === id) return TR55.PRACTICE_TYPES[i];
  }
  return null;
};

// ---------------------------------------------------------------------------
// Central Iowa 24-hr rainfall depths (inches), the built-in set offered in the
// rainfall selectors next to the county NOAA Atlas 14 depths, and the default
// depths. 1-, 2-, 10- and 100-yr are the manual's values (register
// rainfall_24hr_*_central_in, 2.02 Table C3-S2-3); manual-values.js replaces
// them with the register's numbers when it loads. The register has no 5-, 25-,
// 50-, 200- or 500-yr value, so those are the calculator's (NOAA Atlas 14 Vol 8,
// central Iowa point).
// ---------------------------------------------------------------------------
TR55.IOWA_RAINFALL = {
  '1-yr':   2.67,   // register rainfall_24hr_1yr_central_in
  '2-yr':   3.08,   // register rainfall_24hr_2yr_central_in
  '5-yr':   3.81,
  '10-yr':  4.46,   // register rainfall_24hr_10yr_central_in
  '25-yr':  5.53,
  '50-yr':  6.40,
  '100-yr': 7.12,   // register rainfall_24hr_100yr_central_in
  '200-yr': 7.95,
  '500-yr': 9.29
};
// Register id for each depth that comes from the manual (others: calculator's value).
TR55.IOWA_RAINFALL_IDS = {
  '1-yr': 'rainfall_24hr_1yr_central_in', '2-yr': 'rainfall_24hr_2yr_central_in',
  '10-yr': 'rainfall_24hr_10yr_central_in', '100-yr': 'rainfall_24hr_100yr_central_in'
};
TR55.DEFAULT_RAINFALL = TR55.IOWA_RAINFALL;

/** TR-55's own limit on sheet flow length (ft). */
TR55.SHEET_FLOW_TR55_MAX_FT = 300;
/** Longest sheet flow (ft) in a Tc flow path: CONFIG.hydrology.sheetFlowMaxFt (register
 *  sheet_flow_max_ft, 100 ft; Assumptions tab override), no more than TR-55's 300 ft. */
TR55.sheetFlowMaxFt = function () {
  var h = TR55.CONFIG.hydrology, v = h ? parseFloat(h.sheetFlowMaxFt) : NaN;
  return isFinite(v) && v > 0 ? Math.min(v, TR55.SHEET_FLOW_TR55_MAX_FT) : 100;
};

/** Minimum time of concentration (min), from CONFIG.hydrology (register tc_min_min). */
TR55.tcMinMin = function () {
  var h = TR55.CONFIG.hydrology, v = h ? parseFloat(h.tcMinMin) : NaN;
  return isFinite(v) && v > 0 ? v : 5;
};

// ---------------------------------------------------------------------------
// Climate-change uplift presets (PERCENT added to each storm's depth).
// ILLUSTRATIVE starting points only — they follow the general pattern that
// rarer, more intense storms increase more than common ones. Replace with your
// jurisdiction's downscaled projections. Selecting a preset just fills the
// per-storm % boxes, which stay fully editable.
// ---------------------------------------------------------------------------
TR55.CLIMATE_UPLIFT_PRESETS = {
  'None (0%)': {
    '1-yr': 0, '2-yr': 0, '5-yr': 0, '10-yr': 0, '25-yr': 0,
    '50-yr': 0, '100-yr': 0, '200-yr': 0, '500-yr': 0
  },
  // Roughly Clausius-Clapeyron: a modest, near-uniform bump on all storms.
  'Uniform +7%': {
    '1-yr': 7, '2-yr': 7, '5-yr': 7, '10-yr': 7, '25-yr': 7,
    '50-yr': 7, '100-yr': 7, '200-yr': 7, '500-yr': 7
  },
  // Graduated — mid-century, moderate warming (larger increases for rarer storms).
  'Graduated — mid-century': {
    '1-yr': 5, '2-yr': 6, '5-yr': 8, '10-yr': 9, '25-yr': 11,
    '50-yr': 13, '100-yr': 15, '200-yr': 17, '500-yr': 20
  },
  // Graduated — late-century, higher warming.
  'Graduated — late-century': {
    '1-yr': 8, '2-yr': 10, '5-yr': 13, '10-yr': 15, '25-yr': 18,
    '50-yr': 21, '100-yr': 24, '200-yr': 27, '500-yr': 30
  }
};

// ---------------------------------------------------------------------------
// Open-space curve numbers by hydrologic condition (TR-55), used by the
// "condition" soil-restoration basis: Poor (no restoration) / Fair (4-8") /
// Good (8+").
// ---------------------------------------------------------------------------
TR55.OPEN_SPACE_CONDITION_CN = {
  poor: { A: 68, B: 79, C: 86, D: 89 },
  fair: { A: 49, B: 69, C: 79, D: 84 },
  good: { A: 39, B: 61, C: 74, D: 80 }
};

// Effective impervious % for a cover, honoring any jurisdiction override.
TR55.imperviousFor = function (cover) {
  var j = TR55.CONFIG.jurisdiction;
  if (j && j.imperviousPct && j.imperviousPct[cover] !== undefined) return j.imperviousPct[cover];
  var f = TR55.IMPERVIOUS_FRACTION[cover];
  return f === undefined ? 0 : f;
};

// Default method choices (IDALS / ISWMM), kept for the report and the Methods card,
// which mark any choice that differs from these as changed.
TR55.DEFAULT_METHODS = {
  volumeRule: TR55.CONFIG.methods.volumeRule,
  revDepthOption: TR55.CONFIG.methods.revDepthOption,
  soilBasis: TR55.CONFIG.jurisdiction.openSpaceConditionBasis,
  treeMethod: TR55.CONFIG.methods.treeMethod,
  soilStorageCredit: TR55.CONFIG.methods.soilStorageCredit
};
