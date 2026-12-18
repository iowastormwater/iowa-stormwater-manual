/**
 * Manual integration: design values and county rainfall.
 *
 * The manual's site build publishes its design values register as
 * assets/data/design-values.json ({"values": {id: {value, units, status, name, ...}}}).
 * On load the calculator fetches it and replaces its built-in defaults in
 * TR55.CONFIG with the register's numbers, so the text and the tool use the
 * same values. If the file cannot be fetched (for example when index.html is
 * opened straight from disk), the built-in defaults are used silently.
 */
window.TR55 = window.TR55 || {};
TR55.Manual = {
  // Paths relative to this app (tools/<app folder>/) on the built site.
  VALUES_URL: '../../assets/data/design-values.json',
  RAINFALL_URL: '../../assets/data/iowa-rainfall-atlas14.json',
  REGISTER_URL: '../../reference/design-values/',
  applied: {},        // id -> { id, name, value, units, status, conflict, builtIn, use }
  loaded: false,      // true once design values were applied from the register
  values: {},         // the whole register as loaded (id -> {value, units, ...}), for text in the app
  rainfall: null,     // county rainfall JSON, once loaded
  ready: null         // Promise resolved when both fetches have settled
};

function _setPath(obj, path, val) {
  var o = obj;
  for (var i = 0; i < path.length - 1; i++) o = o[path[i]];
  o[path[path.length - 1]] = val;
}
function _getPath(obj, path) {
  var o = obj;
  for (var i = 0; i < path.length; i++) { if (o === undefined || o === null) return undefined; o = o[path[i]]; }
  return o;
}

// Register id -> where it goes in TR55.CONFIG (or TR55 itself) and what it is used for.
TR55.Manual.MAP = [
  { id: 'wq_rainfall_in', use: 'Water quality storm depth (WQv); also the rainfall reserve in restored soil',
    paths: [['unifiedSizing', 'wqvDepth'], ['waterQuality', 'wqvPrecip'], ['topsoil', 'directRainfallInches']] },
  { id: 'rv_intercept', use: 'Runoff coefficient Rv = a + b × I: intercept a', paths: [['waterQuality', 'rvIntercept']] },
  { id: 'rv_slope', use: 'Runoff coefficient Rv = a + b × I: slope b', paths: [['waterQuality', 'rvSlope']] },
  { id: 'unrestored_open_space_impervious_pct', use: 'Developed open space without soil restoration counted as this % impervious',
    paths: [['waterQuality', 'unrestoredOpenSpacePct']] },
  { id: 'sqr_min_depth_in', use: 'Soil restoration depth needed for open space to count as pervious',
    paths: [['waterQuality', 'sqrMinDepthIn']] },
  { id: 'rev_depth_in', use: 'Recharge volume depth (ISWMM 3.01 method)', paths: [['unifiedSizing', 'revDepthIswmm']] },
  { id: 'rev_impervious_factor', use: 'Recharge volume factor on impervious area', paths: [['unifiedSizing', 'revImperviousFactor']] },
  { id: 'usc_rev_local_depth_in', use: 'Recharge volume depth, local option', paths: [['unifiedSizing', 'revDepthLocal']] },
  { id: 'rwh_wqv_credit_divisor_pct', use: 'Rainwater harvesting (6.03): WQv credit divisor, share of annual rainfall from storms of 1.25 in or less',
    paths: [['rainwaterReuse', 'wqvDivisorPct']] },
  { id: 'rp_rwh_rev_050_pct', use: 'Rainwater harvesting (6.03): Rev credit divisor, Rev depth 0.5 in', paths: [['rainwaterReuse', 'revDivisorPct', '0.5']] },
  { id: 'rp_rwh_rev_075_pct', use: 'Rainwater harvesting (6.03): Rev credit divisor, Rev depth 0.75 in', paths: [['rainwaterReuse', 'revDivisorPct', '0.75']] },
  { id: 'rp_rwh_rev_100_pct', use: 'Rainwater harvesting (6.03): Rev credit divisor, Rev depth 1 in', paths: [['rainwaterReuse', 'revDivisorPct', '1']] },
  { id: 'usc_tss_reduction_pct', use: 'Total suspended solids removal expected of WQv practices', paths: [['waterQuality', 'tssRemovalTarget']] },
  { id: 'pretreat_credit_cap_pct_wqv', use: 'Largest WQv credit for a pretreatment practice', paths: [['methods', 'pretreatCapPct']] },
  { id: 'treatment_min_pct_wqv', use: 'Minimum share of its WQv a practice should treat (note only)', paths: [['methods', 'minTreatmentPct']] },
  { id: 'tree_ic_deciduous_in', use: 'Tree canopy method: interception depth, deciduous', paths: [['treePlanting', 'deciduousIcIn']] },
  { id: 'tree_ic_conifer_in', use: 'Tree canopy method: interception depth, conifer', paths: [['treePlanting', 'coniferIcIn']] },
  { id: 'tree_canopy_small_sf', use: 'Tree canopy method: canopy area, small tree', paths: [['treePlanting', 'canopySf', 'small']] },
  { id: 'rp_tree_canopy_medium_sf', use: 'Tree canopy method: canopy area, medium tree', paths: [['treePlanting', 'canopySf', 'medium']] },
  { id: 'rp_tree_canopy_mlarge_sf', use: 'Tree canopy method: canopy area, medium-large tree', paths: [['treePlanting', 'canopySf', 'mlarge']] },
  { id: 'tree_canopy_large_sf', use: 'Tree canopy method: canopy area, large tree', paths: [['treePlanting', 'canopySf', 'large']] },
  { id: 'sqr_avail_water_1pct_in_per_in', use: 'Topsoil water storage per inch, silt loam at 1% organic matter',
    paths: [['topsoil', 'capacityPerInch', 'Silt loam', '1']] },
  { id: 'sqr_avail_water_8pct_in_per_in', use: 'Topsoil water storage per inch, silt loam at 8% organic matter',
    paths: [['topsoil', 'capacityPerInch', 'Silt loam', '8']] },
  { id: 'sd_sqr_awc_2pct_in_per_in', use: 'Topsoil water storage per inch, silt loam at 2% organic matter',
    paths: [['topsoil', 'capacityPerInch', 'Silt loam', '2']] },
  { id: 'sd_sqr_awc_3pct_in_per_in', use: 'Topsoil water storage per inch, silt loam at 3% organic matter',
    paths: [['topsoil', 'capacityPerInch', 'Silt loam', '3']] },
  { id: 'sd_sqr_awc_4pct_in_per_in', use: 'Topsoil water storage per inch, silt loam at 4% organic matter',
    paths: [['topsoil', 'capacityPerInch', 'Silt loam', '4']] },
  { id: 'sd_sqr_awc_5pct_in_per_in', use: 'Topsoil water storage per inch, silt loam at 5% organic matter',
    paths: [['topsoil', 'capacityPerInch', 'Silt loam', '5']] },
  { id: 'sd_sqr_awc_6pct_in_per_in', use: 'Topsoil water storage per inch, silt loam at 6% organic matter',
    paths: [['topsoil', 'capacityPerInch', 'Silt loam', '6']] },
  { id: 'sd_sqr_awc_7pct_in_per_in', use: 'Topsoil water storage per inch, silt loam at 7% organic matter',
    paths: [['topsoil', 'capacityPerInch', 'Silt loam', '7']] },
  { id: 'sqr_adjacent_divisor_in', use: 'Impervious runoff depth used to convert surplus soil storage to impervious area treated',
    paths: [['topsoil', 'adjacentDivisorIn']] },
  { id: 'sd_tree_flat_deciduous_cf', use: 'Flat tree credit: each new deciduous tree (proposed)', paths: [['treePlanting', 'deciduousVolumeCf']] },
  { id: 'sd_tree_flat_evergreen_cf', use: 'Flat tree credit: each new evergreen tree (proposed)', paths: [['treePlanting', 'evergreenVolumeCf']] },
  { id: 'sd_tree_flat_preserved_cf', use: 'Flat tree credit: each preserved existing tree (proposed)', paths: [['treePlanting', 'preservedVolumeCf']] },
  { id: 'rainfall_24hr_1yr_central_in', use: 'Built-in central Iowa rainfall: 1-year, 24-hour depth', rain: '1-yr' },
  { id: 'rainfall_24hr_2yr_central_in', use: 'Built-in central Iowa rainfall: 2-year, 24-hour depth', rain: '2-yr' },
  { id: 'rainfall_24hr_10yr_central_in', use: 'Built-in central Iowa rainfall: 10-year, 24-hour depth', rain: '10-yr' },
  { id: 'rainfall_24hr_100yr_central_in', use: 'Built-in central Iowa rainfall: 100-year, 24-hour depth', rain: '100-yr' },
  { id: 'tc_min_min', use: 'Minimum time of concentration', paths: [['hydrology', 'tcMinMin']] },
  { id: 'sheet_flow_max_ft', use: 'Longest sheet flow in a time of concentration flow path (ft)', paths: [['hydrology', 'sheetFlowMaxFt']] },
  { id: 'time_step_small_min', use: 'Hydrograph time step for drainage areas under 10 ac', paths: [['hydrology', 'timeStepSmallMin']] },
  { id: 'time_step_large_min', use: 'Largest hydrograph time step for drainage areas of 10 ac or more', paths: [['hydrology', 'timeStepLargeMin']] },
  { id: 'detention_storage_fs', use: 'Safety factor on the detention storage estimate', paths: [['detentionSafetyFactor']] },
  { id: 'practice_credit_detention_max_yr', use: 'Largest storm with practice retention subtracted from detention storage', paths: [['practiceCreditDetentionMaxYr']] },
  { id: 'tree_credit_detention_max_yr', use: 'Largest storm with the tree credit subtracted from detention storage', paths: [['treeCreditDetentionMaxYr']] },
  { id: 'db_vsvr_a', use: 'Detention storage curve (Type II shapes): constant a', coeff: 'C0', sign: 1 },
  { id: 'db_vsvr_b', use: 'Detention storage curve (Type II shapes): coefficient b', coeff: 'C1', sign: -1 },
  { id: 'db_vsvr_c', use: 'Detention storage curve (Type II shapes): coefficient c', coeff: 'C2', sign: 1 },
  { id: 'db_vsvr_d', use: 'Detention storage curve (Type II shapes): coefficient d', coeff: 'C3', sign: -1 },
  { id: 'sqr_cn_poor_hsg_b', use: 'TR-55 condition method: open space curve number, no restoration, soil group B',
    table: ['poor', 'B'] },
  { id: 'sqr_cn_fair_hsg_b', use: 'TR-55 condition method: open space curve number, 4–8 in restoration, soil group B',
    table: ['fair', 'B'] },
  { id: 'sqr_cn_good_hsg_b', use: 'TR-55 condition method: open space curve number, 8 in or more restoration, soil group B',
    table: ['good', 'B'] }
];

// Storm shapes that use the TR-55 Type II storage curve.
TR55.Manual.TYPE_II_SHAPES = ['II', 'III', 'MSE3', 'MSE4'];

/**
 * Apply a design-values JSON to TR55.CONFIG.
 * @param {Object} json      { values: { id: { value, units, status, name, conflict } } }
 * @param {Object} [opts]    { record: false } to apply without recording (tests)
 * @returns {Object} map of applied ids
 */
TR55.Manual.apply = function (json, opts) {
  opts = opts || {};
  var values = (json && json.values) || {};
  var cfg = TR55.CONFIG;
  var applied = {};
  TR55.Manual.MAP.forEach(function (m) {
    var item = values[m.id];
    if (!item) return;
    var val = (typeof item.value === 'number') ? item.value : parseFloat(item.value);
    if (typeof item.value !== 'number' && !/^\s*-?[\d.]+\s*$/.test(String(item.value))) return;
    if (!isFinite(val)) return;
    var builtIn;
    if (m.paths) {
      builtIn = _getPath(cfg, m.paths[0]);
      m.paths.forEach(function (p) { _setPath(cfg, p, val); });
    } else if (m.coeff) {
      builtIn = Math.abs(cfg.detentionStorageCoeff['II'][m.coeff]);
      TR55.Manual.TYPE_II_SHAPES.forEach(function (k) {
        if (cfg.detentionStorageCoeff[k]) cfg.detentionStorageCoeff[k][m.coeff] = m.sign * val;
      });
    } else if (m.rain) {
      builtIn = TR55.IOWA_RAINFALL[m.rain];
      if (opts.record !== false) TR55.IOWA_RAINFALL[m.rain] = val;
    } else if (m.table) {
      builtIn = TR55.OPEN_SPACE_CONDITION_CN[m.table[0]][m.table[1]];
      TR55.OPEN_SPACE_CONDITION_CN[m.table[0]][m.table[1]] = val;
    }
    applied[m.id] = { id: m.id, name: item.name || m.id, value: val, units: item.units || '',
      status: item.status || 'adopted', conflict: item.conflict || null, builtIn: builtIn, use: m.use };
  });
  if (opts.record !== false) {
    TR55.Manual.applied = applied;
    TR55.Manual.loaded = Object.keys(applied).length > 0;
  }
  return applied;
};

function _fetchJson(url) {
  if (!window.fetch || location.protocol === 'file:') return Promise.reject(new Error('no fetch'));
  return fetch(url, { cache: 'no-cache' }).then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  });
}

/** Fetch design values and county rainfall. Resolves (never rejects) when both settle. */
TR55.Manual.load = function () {
  var pValues = _fetchJson(TR55.Manual.VALUES_URL).then(function (json) {
    TR55.Manual.values = (json && json.values) || {};
    TR55.Manual.apply(json);
  }).catch(function () { /* fall back to built-in defaults */ });
  var pRain = _fetchJson(TR55.Manual.RAINFALL_URL).then(function (json) {
    if (json && json.counties && json.durations) TR55.Manual.rainfall = json;
  }).catch(function () { /* county list unavailable */ });
  TR55.Manual.ready = Promise.all([pValues, pRain]);
  return TR55.Manual.ready;
};

/**
 * 24-hr depths for a county from the rainfall JSON, keyed like TR55.RETURN_PERIODS.
 * @returns {Object|null} { '1-yr': in, ... }
 */
TR55.Manual.countyDepths = function (json, countyName) {
  if (!json) return null;
  var row = json.durations.indexOf('24-hr');
  if (row < 0) return null;
  var c = null;
  json.counties.forEach(function (x) { if (x.county === countyName) c = x; });
  if (!c) return null;
  var out = {};
  TR55.RETURN_PERIODS.forEach(function (rp) {
    var yr = parseInt(rp, 10);
    var col = json.aris_yr.indexOf(yr);
    if (col >= 0 && c.depth_in[row] && c.depth_in[row][col] !== undefined) out[rp] = c.depth_in[row][col];
  });
  return out;
};

/** Human-readable status for a register value. */
TR55.Manual.statusLabel = function (item) {
  if (!item) return '';
  if (item.status === 'conflict') return 'Under committee review' + (item.conflict ? ' (' + item.conflict + ')' : '');
  if (item.status === 'proposed') return 'Proposed';
  return 'Adopted';
};

/**
 * A register value as text with its units ("6%", "1,000 sf"), for hints in the
 * app; `fallback` (a number) is used when the register is not loaded.
 */
TR55.Manual.valueText = function (id, fallback, units) {
  var item = TR55.Manual.values[id];
  var u = item && item.units !== undefined ? item.units : (units || '');
  // A range such as "1-4" (register or fallback) reads "1 to 4".
  var raw = item && item.value !== undefined ? item.value : fallback;
  var rng = /^\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s*$/.exec(String(raw));
  if (rng) return rng[1] + ' to ' + rng[2] + (u ? (u === '%' ? '%' : ' ' + u) : '');
  var v = item && isFinite(parseFloat(item.value)) ? parseFloat(item.value) : fallback;
  if (v === undefined || v === null) return '';
  var txt = Number(v).toLocaleString('en-US');
  if (!u) return txt;
  return u === '%' ? txt + '%' : txt + ' ' + u;
};
