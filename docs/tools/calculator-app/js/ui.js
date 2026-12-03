/**
 * TR-55 BMP Comparison Calculator — UI Controller
 */
window.TR55 = window.TR55 || {};
TR55.UI = {};

// Scenario model: one Pre-Development reference + two configurable alternatives.
// `cls` reuses the existing color classes (p/a/b) for styling.
TR55.UI.SCENARIOS = [
  { key: 'pre', name: 'Pre-Development', tag: 'P', cls: 'p', ref: true,
    hint: 'Existing or natural condition. The post-development scenarios are compared against this.' },
  { key: 's1', name: 'Scenario 1: Conventional Post-Development', tag: '1', cls: 'a', ref: false,
    decompaction: false,
    hint: 'A post-development alternative, for example conventional development.' },
  { key: 's2', name: 'Scenario 2: Post-Development with Better Site Design', tag: '2', cls: 'b', ref: false,
    decompaction: true,
    hint: 'Another post-development alternative, for example a conservation design with BMPs.' }
];

// CSS color variable for a scenario class (p/a/b).
TR55.UI.colorFor = function (cls) {
  return { p: 'var(--color-scenarioP)', a: 'var(--color-scenarioA)', b: 'var(--color-scenarioB)' }[cls];
};

// Spelled-out pollutant names (keys match CONFIG.waterQuality.emc).
TR55.UI.POLLUTANT_NAME = {
  TSS: 'Total Suspended Solids',
  TP: 'Total Phosphorus',
  TN: 'Total Nitrogen'
};
// Full pollutant name with abbreviation, e.g. "Total Phosphorus (TP)".
TR55.UI.pollutantLabel = function (key) {
  return TR55.UI.POLLUTANT_NAME[key] || key;
};

// ---------------------------------------------------------------------------
// Tab switching
// ---------------------------------------------------------------------------
TR55.UI.initTabs = function () {
  var btns = document.querySelectorAll('.tab-btn');
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(function (tc) {
        tc.classList.remove('active');
      });
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });
};

// ---------------------------------------------------------------------------
// Build scenario input cards dynamically
// ---------------------------------------------------------------------------
TR55.UI.subareaCount = {};

// Build one input card per scenario in SCENARIOS.
TR55.UI.buildScenarioCards = function () {
  var container = document.getElementById('scenarios-container');
  if (!container) return;
  container.innerHTML = '';

  TR55.UI.SCENARIOS.forEach(function (s) {
    TR55.UI.subareaCount[s.key] = 0;

    var preGuide = '<div class="guidance" style="margin-top:12px">' +
      'Include existing natural areas here. If the project preserves or restores existing woods or ' +
      'timber, that woodland already exists in the pre-development case, so enter it in its ' +
      'current condition (often Woods &mdash; Poor for degraded or unmanaged stands). The ' +
      'post-development scenarios then show the effect of keeping it and improving its condition ' +
      '(Poor to Fair to Good).</div>';

    var naturalGuide = '<div class="guidance" style="margin-top:12px">' +
      'Natural Area Preservation/Restoration: pick a Woods, Brush, or Meadow cover and set its ' +
      'condition. Use Poor for degraded or pre-restoration, Good for preserved or restored. ' +
      'Restoration means improving the condition class (Poor to Fair to Good) relative to ' +
      'pre-development.<br>' +
      'Soil Quality Restoration: set the Soil Restoration dropdown on any pervious sub-area to ' +
      'lower its curve number (improved infiltration). Impervious cover is unaffected.<br>' +
      '<strong>Decompacted?</strong> Construction traffic compacts the soil and closes the pore space ' +
      'that lets water soak in, so an un-decompacted sub-area (<em>No</em>) is modeled one soil group ' +
      'worse, raising its curve number. Decompaction (ripping or tilling the subsoil) keeps the soil ' +
      'group you entered, and is the first step before any topsoil is placed.</div>';

    var newTreesBlock = s.ref ? '' :
      '<h4 style="margin-top:14px">Newly Planted Trees (volume credit)</h4>' +
      '<div class="form-row">' +
        '<div class="form-group" style="flex:1"><label>New Deciduous</label>' +
          '<input type="number" id="newtree-decid-' + s.key + '" value="0" min="0" step="1"></div>' +
        '<div class="form-group" style="flex:1"><label>New Evergreen</label>' +
          '<input type="number" id="newtree-ever-' + s.key + '" value="0" min="0" step="1"></div>' +
      '</div>' +
      '<div class="hint">Retained runoff volume offsets detention storage and water-quality load. ' +
        'Peak flow is left unchanged. Per-tree volume is set in Assumptions and Settings.</div>' +
      '<h4 style="margin-top:14px">Pretreatment Credit (water quality volume)</h4>' +
      '<div class="form-group" style="max-width:220px"><label>Credit (% of water quality volume)</label>' +
        '<input type="number" id="pretreat-' + s.key + '" value="' +
          (TR55.CONFIG.waterQuality.pretreatmentCreditPct || 0) + '" min="0" max="100" step="0.5"></div>' +
      '<div class="hint">Pretreatment (a forebay, filter strip, grass channel or sediment trap ahead of ' +
        'the main practice) can earn a small credit against the water quality volume. Enter the share ' +
        'your jurisdiction allows: manual sections cite 2.5%, 5% or up to 10%, so check with the local ' +
        'reviewer. Enter 0 if there is no pretreatment or no credit is given.</div>';

    var card = document.createElement('div');
    card.className = 'card';
    card.innerHTML =
      '<div class="scenario-header scenario-' + s.cls + '">' +
        '<span class="scenario-tag">' + s.tag + '</span>' +
        '<input type="text" id="scen-name-' + s.key + '" value="' + s.name + '" ' +
          'class="scen-name" title="Rename this scenario">' +
      '</div>' +
      '<div class="hint" style="margin-bottom:8px">' + s.hint + '</div>' +
      '<h4>Land Cover Sub-Areas</h4>' +
      '<div id="subareas-' + s.key + '"></div>' +
      '<button class="btn btn-sm btn-outline" data-add-sub="' + s.key + '">+ Add Sub-Area</button>' +
      '<div class="form-group" style="margin-top:12px">' +
        '<label>Time of Concentration (minutes)</label>' +
        '<input type="number" id="tc-' + s.key + '" placeholder="e.g. 15" step="0.1" min="1">' +
        '<div class="hint">Longest flow path for this drainage area. Use the calculator below if needed. ' +
        'Preserved forest increases sheet-flow roughness, which raises the time of concentration.</div>' +
      '</div>' +
      newTreesBlock +
      (s.ref ? preGuide : naturalGuide);

    container.appendChild(card);
  });

  // Wire the dynamically created "+ Add Sub-Area" buttons.
  container.querySelectorAll('[data-add-sub]').forEach(function (btn) {
    btn.addEventListener('click', function () { TR55.UI.addSubarea(btn.dataset.addSub); });
  });
};

// ---------------------------------------------------------------------------
// Sub-area management
// ---------------------------------------------------------------------------
TR55.UI.buildCoverOptions = function () {
  var html = '';
  for (var group in TR55.COVER_GROUPS) {
    html += '<optgroup label="' + group + '">';
    TR55.COVER_GROUPS[group].forEach(function (name) {
      html += '<option value="' + name + '">' + name + '</option>';
    });
    html += '</optgroup>';
  }
  return html;
};

// <option> list for hydrologic soil groups A-D.
TR55.UI.buildHsgOptions = function (selected) {
  var html = '';
  TR55.HSG_LIST.forEach(function (g) {
    html += '<option value="' + g + '"' + (g === selected ? ' selected' : '') + '>' + g + '</option>';
  });
  return html;
};

// Display labels for soil-restoration depth options.
TR55.UI.RESTORE_LABEL = { 'None': 'None', '4-8 in': '4–8 in topsoil', '8+ in': '≥8 in topsoil' };

// <option> list for soil-restoration depth.
TR55.UI.buildRestoreOptions = function () {
  var levels = TR55.CONFIG.soilRestoration.perviousCnCredit;
  var html = '';
  for (var level in levels) {
    var label = TR55.UI.RESTORE_LABEL[level] || level;
    html += '<option value="' + level + '">' + label + '</option>';
  }
  return html;
};

// Soil group for new sub-area rows (B unless a site-level select exists).
TR55.UI.defaultHSG = function () {
  var el = document.getElementById('soil-group');
  return el ? el.value : 'B';
};

// Add a land-cover sub-area row to a scenario card.
TR55.UI.addSubarea = function (scenario) {
  var container = document.getElementById('subareas-' + scenario);
  var count = TR55.UI.subareaCount[scenario];
  if (count >= 8) return;
  TR55.UI.subareaCount[scenario]++;

  // Soil restoration and decompaction are post-development treatments; the
  // pre-development (reference) scenario is assumed natural ground, so those two
  // controls are omitted from its sub-area rows.
  var scenMeta = TR55.UI.SCENARIOS.filter(function (x) { return x.key === scenario; })[0];
  var isRef = scenMeta && scenMeta.ref;
  var defDecomp = (scenMeta && scenMeta.decompaction === false) ? 'no' : 'yes';

  var decompGroup = isRef ? '' :
    '<div class="form-group" style="flex:1;min-width:92px">' +
      '<label title="Was the subsoil decompacted (ripped/tilled, typically the first step of Soil Quality Restoration)? If not, development compaction lowers this sub-area\'s soil group one level.">Decompacted?</label>' +
      '<select class="sa-decomp">' +
        '<option value="yes"' + (defDecomp === 'yes' ? ' selected' : '') + '>Yes</option>' +
        '<option value="no"' + (defDecomp === 'no' ? ' selected' : '') + '>No</option>' +
      '</select>' +
    '</div>';

  var restoreGroup = isRef ? '' :
    '<div class="form-group" style="flex:1.4;min-width:120px">' +
      '<label title="Added topsoil depth (compost amendment) — lowers the curve number further">Soil Restoration</label>' +
      '<select class="sa-restore">' + TR55.UI.buildRestoreOptions() + '</select>' +
    '</div>';

  var div = document.createElement('div');
  div.className = 'subarea-row';
  div.innerHTML =
    '<div class="form-group" style="flex:3;min-width:160px">' +
      '<label>Cover Type</label>' +
      '<select class="sa-cover">' + TR55.UI.buildCoverOptions() + '</select>' +
    '</div>' +
    '<div class="form-group" style="flex:0.7;min-width:64px">' +
      '<label title="Hydrologic Soil Group for this sub-area">Soil (HSG)</label>' +
      '<select class="sa-hsg">' + TR55.UI.buildHsgOptions(TR55.UI.defaultHSG()) + '</select>' +
    '</div>' +
    decompGroup +
    restoreGroup +
    '<div class="form-group" style="flex:1;min-width:74px">' +
      '<label>Area (acres)</label>' +
      '<input type="number" class="sa-area" placeholder="Acres" step="0.1" min="0">' +
    '</div>' +
    '<div class="form-group" style="flex:0.6;min-width:64px">' +
      '<label>CN</label>' +
      '<input type="number" class="sa-cn" min="1" max="98" step="1" ' +
        'title="Auto-filled from cover + (restored) soil group. Edit to override.">' +
    '</div>' +
    '<button class="btn-remove" title="Remove">&times;</button>';

  container.appendChild(div);

  // Wire row controls (decomp/restore only exist on post-development rows).
  div.querySelector('.sa-cover').addEventListener('change', function () { TR55.UI.updateCN(div); });
  div.querySelector('.sa-hsg').addEventListener('change', function () { TR55.UI.updateCN(div); });
  var decompEl = div.querySelector('.sa-decomp');
  if (decompEl) decompEl.addEventListener('change', function () { TR55.UI.updateCN(div); });
  var restoreEl = div.querySelector('.sa-restore');
  if (restoreEl) restoreEl.addEventListener('change', function () { TR55.UI.updateCN(div); });
  div.querySelector('.btn-remove').addEventListener('click', function () { TR55.UI.removeSubarea(this); });

  TR55.UI.updateCN(div);
};

// Remove a sub-area row and refresh the area total.
TR55.UI.removeSubarea = function (btn) {
  var row = btn.closest('.subarea-row');
  var scenario = row.closest('[id^="subareas-"]').id.replace('subareas-', '');
  row.remove();
  TR55.UI.subareaCount[scenario]--;
};

/** Recompute CN for a sub-area row from cover + (restored) soil group, applying
 *  the compaction penalty (HSG dropped one level) when this sub-area was not
 *  decompacted. */
TR55.UI.updateCN = function (row) {
  var coverType = row.querySelector('.sa-cover').value;
  var baseHSG = row.querySelector('.sa-hsg').value;
  var restoreEl = row.querySelector('.sa-restore');       // absent on pre-dev rows
  var restoreLevel = restoreEl ? restoreEl.value : 'None';
  var cnInput = row.querySelector('.sa-cn');

  // Enforce the physical prerequisite: placing topsoil requires decompaction
  // first, so any restoration depth locks "Decompacted?" to Yes (and disables
  // the No option). Removing the topsoil depth re-enables it.
  var decompSel = row.querySelector('.sa-decomp');
  if (decompSel) {
    var noOpt = decompSel.querySelector('option[value="no"]');
    if (restoreLevel !== 'None') {
      decompSel.value = 'yes';
      if (noOpt) noOpt.disabled = true;
      decompSel.title = 'Locked to Yes: placing topsoil (Soil Restoration) requires decompaction first.';
    } else {
      if (noOpt) noOpt.disabled = false;
      decompSel.title = '';
    }
  }

  // Effective soil group: dropped one level if this sub-area was not decompacted.
  var decompacted = decompSel ? decompSel.value === 'yes' : true;
  var effHSG = decompacted ? baseHSG : TR55.BMP.degradeHSG(baseHSG);
  var degraded = effHSG !== baseHSG;

  var result = TR55.BMP.subareaCN(coverType, effHSG, restoreLevel);
  if (result.cn !== null) {
    cnInput.value = result.cn;
    if (degraded && result.reduced) {
      cnInput.title = 'Not decompacted: HSG ' + baseHSG + '→' + effHSG + ' (compaction), ' +
        'then soil restored. CN at ' + effHSG + ' ' + result.baseCN + '→' + result.cn + '. Edit to override.';
    } else if (degraded) {
      cnInput.title = 'Not decompacted: effective HSG ' + baseHSG + '→' + effHSG +
        ' (development compaction). CN at ' + effHSG + ' = ' + result.cn + '. Edit to override.';
    } else if (result.reduced) {
      cnInput.title = 'Soil restored: CN ' + result.baseCN + '→' + result.cn +
        ' (−' + result.reduction + ', credit scaled by ' +
        Math.round(result.perviousFraction * 100) + '% pervious area). Edit to override.';
    } else if (restoreLevel !== 'None' && result.perviousFraction < 0.05) {
      cnInput.title = 'Soil restoration does not apply to (near-)impervious cover.';
    } else {
      cnInput.title = 'Auto-filled from cover + soil group. Edit to override.';
    }
    row.classList.toggle('sa-restored', result.reduced);
    row.classList.toggle('sa-degraded', degraded);
  } else {
    cnInput.value = '';
  }
};

// Recompute the curve number on every sub-area row.
TR55.UI.updateAllCNs = function () {
  document.querySelectorAll('.subarea-row').forEach(function (row) {
    TR55.UI.updateCN(row);
  });
};

// ---------------------------------------------------------------------------
// Tc helper calculator (segments)
// ---------------------------------------------------------------------------
TR55.UI.tcSegCount = { helper: 0 };

// Add a sheet / shallow / channel flow segment to the Tc helper.
TR55.UI.addTcSegment = function (scenario, type) {
  var container = document.getElementById('tc-segs-' + scenario);
  var div = document.createElement('div');
  div.className = 'tc-segment';
  div.dataset.type = type;
  TR55.UI.tcSegCount[scenario] = (TR55.UI.tcSegCount[scenario] || 0) + 1;

  var html = '<strong>' + type.charAt(0).toUpperCase() + type.slice(1) + ' Flow</strong> ' +
    '<button class="btn-remove" onclick="this.closest(\'.tc-segment\').remove()" style="float:right">&times;</button>' +
    '<div class="form-row" style="margin-top:8px">';

  if (type === 'sheet') {
    html += '<div class="form-group"><label>Surface</label><select class="tc-surface">';
    for (var s in TR55.SHEET_FLOW_N) {
      html += '<option value="' + TR55.SHEET_FLOW_N[s] + '">' + s + ' (n=' + TR55.SHEET_FLOW_N[s] + ')</option>';
    }
    html += '</select></div>';
    html += '<div class="form-group"><label>Length (ft)</label><input type="number" class="tc-length" value="100" max="300" min="1"></div>';
    html += '<div class="form-group"><label>Slope (ft/ft)</label><input type="number" class="tc-slope" value="0.02" step="0.001" min="0.001"></div>';
  } else if (type === 'shallow') {
    html += '<div class="form-group"><label>Surface</label><select class="tc-paved"><option value="0">Unpaved</option><option value="1">Paved</option></select></div>';
    html += '<div class="form-group"><label>Length (ft)</label><input type="number" class="tc-length" value="500" min="1"></div>';
    html += '<div class="form-group"><label>Slope (ft/ft)</label><input type="number" class="tc-slope" value="0.02" step="0.001" min="0.001"></div>';
  } else { // channel
    html += '<div class="form-group"><label>Manning\'s n</label><input type="number" class="tc-n" value="0.05" step="0.001" min="0.001"></div>';
    html += '<div class="form-group"><label>Length (ft)</label><input type="number" class="tc-length" value="1000" min="1"></div>';
    html += '<div class="form-group"><label>Slope (ft/ft)</label><input type="number" class="tc-slope" value="0.01" step="0.001" min="0.001"></div>';
    html += '<div class="form-group"><label>Hyd. Radius (ft)</label><input type="number" class="tc-R" value="1.0" step="0.1" min="0.01"></div>';
  }
  html += '</div>';
  div.innerHTML = html;
  container.appendChild(div);
};

// Sum the Tc helper segments and show the result in minutes.
TR55.UI.computeHelperTc = function () {
  var segments = TR55.UI.readTcSegments('helper');
  if (segments.length === 0) {
    document.getElementById('tc-helper-result').textContent = 'Add at least one flow segment.';
    return;
  }
  var TcHours = TR55.Engine.timeOfConcentration(segments);
  var TcMin = TcHours * 60;
  document.getElementById('tc-helper-result').innerHTML =
    'Tc = <strong>' + TcMin.toFixed(1) + ' minutes</strong> (' + TcHours.toFixed(3) + ' hours)' +
    ' &mdash; enter this value in the Tc (min) field for the appropriate scenario.';
};

// ---------------------------------------------------------------------------
// Read inputs from the form
// ---------------------------------------------------------------------------
TR55.UI.readSubareas = function (scenario) {
  var rows = document.querySelectorAll('#subareas-' + scenario + ' .subarea-row');
  var subareas = [];
  rows.forEach(function (row) {
    var coverType = row.querySelector('.sa-cover').value;
    var area = parseFloat(row.querySelector('.sa-area').value) || 0;
    var cn = parseFloat(row.querySelector('.sa-cn').value) || 0;
    var baseHSG = row.querySelector('.sa-hsg').value;
    var restoreEl = row.querySelector('.sa-restore');       // absent on pre-dev rows
    var restoration = restoreEl ? restoreEl.value : 'None';
    var decompSel = row.querySelector('.sa-decomp');
    var decompacted = decompSel ? decompSel.value === 'yes' : true;
    if (area > 0 && cn > 0) {
      subareas.push({ coverType: coverType, area: area, cn: cn, baseHSG: baseHSG,
        restoration: restoration, decompacted: decompacted });
    }
  });
  return subareas;
};

// Read Tc helper segments into engine format.
TR55.UI.readTcSegments = function (scenario) {
  var segs = document.querySelectorAll('#tc-segs-' + scenario + ' .tc-segment');
  var P2 = parseFloat(document.getElementById('rain-2yr').value) || 3.1;
  var segments = [];
  segs.forEach(function (seg) {
    var type = seg.dataset.type;
    var length = parseFloat(seg.querySelector('.tc-length').value) || 0;
    var slope = parseFloat(seg.querySelector('.tc-slope').value) || 0;
    if (type === 'sheet') {
      var n = parseFloat(seg.querySelector('.tc-surface').value) || 0.011;
      segments.push({ type: 'sheet', n: n, length: length, P2: P2, slope: slope });
    } else if (type === 'shallow') {
      var isPaved = seg.querySelector('.tc-paved').value === '1';
      segments.push({ type: 'shallow', length: length, slope: slope, isPaved: isPaved });
    } else {
      var nCh = parseFloat(seg.querySelector('.tc-n').value) || 0.05;
      var R = parseFloat(seg.querySelector('.tc-R').value) || 1.0;
      segments.push({ type: 'channel', length: length, n: nCh, R: R, slope: slope });
    }
  });
  return segments;
};

// 24-hr rainfall depth (in) for each return period from the inputs.
TR55.UI.readRainfall = function () {
  var rainfall = {};
  TR55.RETURN_PERIODS.forEach(function (rp) {
    var key = 'rain-' + rp.replace('-yr', 'yr');
    var el = document.getElementById(key);
    if (el) rainfall[rp] = parseFloat(el.value) || 0;
  });
  return rainfall;
};

// Display label / period-key for the storm of record (user text or a default).
TR55.UI.recordStormLabel = function () {
  var el = document.getElementById('rain-record-label');
  var txt = el && el.value.trim() ? el.value.trim() : TR55.RECORD_STORM_KEY;
  // Avoid colliding with a return-period name.
  return TR55.RETURN_PERIODS.indexOf(txt) === -1 ? txt : txt + ' (record)';
};

// ---------------------------------------------------------------------------
// Parse a pasted rain-gauge hyetograph into a cumulative distribution.
//   text  : lines of "time value" (2 columns) or one value per line
//   opts  : { units:'min'|'hr', values:'inc'|'cum', intervalMin:Number }
// Returns { ok, error, depth, durationHr, nSteps, peakIntensity, peakTimeHr,
//           distTable:[[t_hr, fraction], ...] }.
// Two-column input uses (elapsed time, rainfall in that step). One-column input
// treats each number as an increment at the fixed interval. Cumulative input is
// differenced internally. The distribution is normalised so it ends at 1.0.
// ---------------------------------------------------------------------------
TR55.UI.parseHyetograph = function (text, opts) {
  opts = opts || {};
  var units = opts.units || 'min';
  var isCum = opts.values === 'cum';
  var intervalMin = opts.intervalMin || 60;

  var lines = (text || '').split(/[\r\n]+/)
    .map(function (l) { return l.trim(); })
    .filter(function (l) { return l.length; });
  if (!lines.length) return { ok: false, error: 'No data pasted.' };

  var rows = lines.map(function (l) {
    return l.split(/[\s,;\t]+/).map(parseFloat).filter(function (n) { return !isNaN(n); });
  }).filter(function (r) { return r.length; });
  if (!rows.length) return { ok: false, error: 'No numbers found in the pasted data.' };

  var twoCol = rows.every(function (r) { return r.length >= 2; });

  var timesHr = [], vals = [];
  var toHr = (units === 'hr') ? 1 : (1 / 60);
  if (twoCol) {
    rows.forEach(function (r) { timesHr.push(r[0] * toHr); vals.push(r[1]); });
  } else {
    // one column: increments (or cumulative) at the fixed interval
    rows.forEach(function (r, i) { timesHr.push((i + 1) * intervalMin / 60); vals.push(r[0]); });
  }

  // Build cumulative depths.
  var cum = [], total = 0, incrs = [];
  if (isCum) {
    cum = vals.slice();
    total = cum[cum.length - 1];
    for (var i = 0; i < cum.length; i++) incrs.push(i === 0 ? cum[0] : cum[i] - cum[i - 1]);
  } else {
    for (var j = 0; j < vals.length; j++) { total += vals[j]; cum.push(total); incrs.push(vals[j]); }
  }
  if (!(total > 0)) return { ok: false, error: 'Total rainfall must be greater than zero.' };

  // Peak intensity (in/hr) over the steps.
  var peakInt = 0, peakTime = 0;
  var prevT = 0;
  for (var k = 0; k < timesHr.length; k++) {
    var dt = timesHr[k] - prevT;
    if (dt > 0) {
      var inten = incrs[k] / dt;
      if (inten > peakInt) { peakInt = inten; peakTime = timesHr[k]; }
    }
    prevT = timesHr[k];
  }

  // Cumulative fraction table, prefixed with (0,0).
  var distTable = [[0, 0]];
  for (var m = 0; m < timesHr.length; m++) distTable.push([timesHr[m], cum[m] / total]);
  // Force the final ordinate to exactly 1.0.
  distTable[distTable.length - 1][1] = 1.0;

  return {
    ok: true,
    depth: total,
    durationHr: timesHr[timesHr.length - 1],
    nSteps: timesHr.length,
    peakIntensity: peakInt,
    peakTimeHr: peakTime,
    distTable: distTable
  };
};

// Read the optional storm-of-record inputs into a params.recordStorm object.
// Returns null when disabled or when no usable depth is available.
TR55.UI.readRecordStorm = function () {
  var recEnable = document.getElementById('rain-record-enable');
  if (!recEnable || !recEnable.checked) return null;
  var label = TR55.UI.recordStormLabel();
  var mode = document.getElementById('rain-record-mode');
  mode = mode ? mode.value : 'design';

  if (mode === 'observed') {
    var parsed = TR55.UI.parseHyetograph(
      document.getElementById('rain-record-hyeto').value, {
        units: document.getElementById('rain-record-units').value,
        values: document.getElementById('rain-record-cum').value,
        intervalMin: parseFloat(document.getElementById('rain-record-interval').value) || 60
      });
    if (!parsed.ok) return null;
    return {
      label: label, mode: 'observed', depth: parsed.depth,
      distTable: parsed.distTable, durationHr: parsed.durationHr
    };
  }
  var depth = parseFloat(document.getElementById('rain-record-depth').value) || 0;
  if (!(depth > 0)) return null;
  return { label: label, mode: 'design', depth: depth };
};

// Wire up the storm-of-record controls: show/hide, mode switch, and preview.
TR55.UI.initRecordStorm = function () {
  var enable = document.getElementById('rain-record-enable');
  var fields = document.getElementById('rain-record-fields');
  if (!enable || !fields) return;
  enable.addEventListener('change', function () {
    fields.style.display = enable.checked ? 'block' : 'none';
  });

  var mode = document.getElementById('rain-record-mode');
  var designBlk = document.getElementById('rain-record-design');
  var obsBlk = document.getElementById('rain-record-observed');
  if (mode) mode.addEventListener('change', function () {
    var obs = mode.value === 'observed';
    designBlk.style.display = obs ? 'none' : 'flex';
    obsBlk.style.display = obs ? 'block' : 'none';
  });

  var previewBtn = document.getElementById('rain-record-preview');
  var summary = document.getElementById('rain-record-summary');
  if (previewBtn) previewBtn.addEventListener('click', function () {
    var parsed = TR55.UI.parseHyetograph(
      document.getElementById('rain-record-hyeto').value, {
        units: document.getElementById('rain-record-units').value,
        values: document.getElementById('rain-record-cum').value,
        intervalMin: parseFloat(document.getElementById('rain-record-interval').value) || 60
      });
    if (!parsed.ok) {
      summary.style.color = 'var(--color-scenarioB, #b00)';
      summary.textContent = 'Could not parse: ' + parsed.error;
      return;
    }
    summary.style.color = '';
    summary.innerHTML = '<strong>Parsed OK:</strong> ' + parsed.nSteps + ' steps over ' +
      TR55.UI.formatNum(parsed.durationHr, 1) + ' h, total ' +
      TR55.UI.formatNum(parsed.depth, 2) + ' in, peak ' +
      TR55.UI.formatNum(parsed.peakIntensity, 2) + ' in/hr at ' +
      TR55.UI.formatNum(parsed.peakTimeHr, 1) + ' h.';
  });
};

// User-entered scenario name, or the default label.
TR55.UI.scenarioName = function (key) {
  var el = document.getElementById('scen-name-' + key);
  return el && el.value.trim() ? el.value.trim() : key;
};

// Collect all inputs for one scenario into a params object (Tc in hours).
TR55.UI.readScenarioParams = function (scenario) {
  var subareas = TR55.UI.readSubareas(scenario);
  var totalArea = 0;
  subareas.forEach(function (sa) { totalArea += sa.area; });

  var tcEl = document.getElementById('tc-' + scenario);
  var tcMin = tcEl ? parseFloat(tcEl.value) : NaN;
  var tcHr = isNaN(tcMin) ? null : tcMin / 60;

  var decidEl = document.getElementById('newtree-decid-' + scenario);
  var everEl = document.getElementById('newtree-ever-' + scenario);

  var rainfall = TR55.UI.readRainfall();
  var record = TR55.UI.readRecordStorm();
  if (record) rainfall[record.label] = record.depth;

  return {
    subareas: subareas,
    totalArea: totalArea,
    tcSegments: [],
    tcOverride: tcHr,
    stormType: document.getElementById('storm-type').value,
    rainfall: rainfall,
    recordStorm: record,
    pctPondSwamp: 0,
    newDeciduous: decidEl ? (parseInt(decidEl.value) || 0) : 0,
    newEvergreen: everEl ? (parseInt(everEl.value) || 0) : 0,
    pretreatPct: (function () {
      var el = document.getElementById('pretreat-' + scenario);
      var v = el ? parseFloat(el.value) : 0;
      return isNaN(v) ? 0 : Math.max(0, Math.min(100, v));
    })()
  };
};

// ---------------------------------------------------------------------------
// Number formatting
// ---------------------------------------------------------------------------
TR55.UI.formatNum = function (n, decimals) {
  if (n === undefined || n === null || isNaN(n)) return '—';
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

// Percent-change string, e.g. "-12.3%".
TR55.UI.pct = function (n, decimals) {
  if (n === undefined || n === null || isNaN(n)) return '—';
  return (n > 0 ? '+' : '') + TR55.UI.formatNum(n, decimals === undefined ? 1 : decimals) + '%';
};

// ---------------------------------------------------------------------------
// Display results. `entries` is an array aligned to SCENARIOS:
//   [{ meta, params, name, res } ...]   (res may be null if no sub-areas)
// ---------------------------------------------------------------------------
TR55.UI.DESIGN_STORM = '10-yr';
TR55.UI.WQ_STORM = '1-yr';   // frequent storm used for the water-quality runoff ratio

// Render every results section from the calculated entries.
TR55.UI.displayResults = function (entries) {
  TR55.UI._lastEntries = entries;   // kept so the storm toggle can re-render

  var ref = null;
  entries.forEach(function (e) { if (e.meta.ref && e.res) ref = e; });
  var posts = entries.filter(function (e) { return !e.meta.ref && e.res; });

  // Newly planted tree retained-volume credit (cubic feet) per scenario.
  entries.forEach(function (e) {
    e.treeCreditCf = (!e.meta.ref && e.res)
      ? TR55.Canopy.plantingVolumeCredit(e.params.newDeciduous, e.params.newEvergreen)
      : 0;
  });

  var container = document.getElementById('results-container');
  container.innerHTML =
    TR55.UI.buildSummaryLine(entries) +
    TR55.UI.buildCallout(ref, posts) +
    TR55.UI.buildComparisonTable(entries, ref);

  TR55.UI.computeWQ(entries);
  var wqvEl = document.getElementById('wqv-results');
  if (wqvEl) wqvEl.innerHTML = TR55.UI.buildWQvCallout(posts);
  document.getElementById('gap-results').innerHTML = TR55.UI.buildGapSection(ref, posts);
  document.getElementById('detention-results').innerHTML = TR55.UI.buildDetentionSection(ref, posts);
  document.getElementById('wq-results').innerHTML = TR55.UI.buildWQSection(entries, ref, posts);

  // Detail tables
  var detail = '<h4>Detailed Hydraulic Parameters</h4><div class="grid-3">';
  entries.forEach(function (e) {
    if (!e.res) return;
    detail += '<div><h4 style="color:' + TR55.UI.colorFor(e.meta.cls) + '">' +
      e.name + (e.meta.ref ? ' (reference)' : '') + '</h4>' +
      TR55.UI.buildDetailTable(e.res) + '</div>';
  });
  detail += '</div>';
  document.getElementById('detail-results').innerHTML = detail;
};

// One-line summary of the design-storm results.
TR55.UI.buildSummaryLine = function (entries) {
  var html = '<div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:16px">';
  entries.forEach(function (e) {
    if (!e.res) return;
    html += '<div><strong style="color:' + TR55.UI.colorFor(e.meta.cls) + '">' + e.name +
      '</strong>: Curve Number ' + TR55.UI.formatNum(e.res.CN, 1) +
      ', Time of Concentration ' + TR55.UI.formatNum(e.res.Tc * 60, 0) + ' min</div>';
  });
  html += '</div>';

  var rf = TR55.CONFIG.rainfall || {};
  var up = rf.climateUpliftPct || {};
  var upActive = TR55.RETURN_PERIODS.filter(function (period) { return (up[period] || 0) !== 0; });
  if ((rf.climateFactor && rf.climateFactor !== 1) || (rf.proposedFactor && rf.proposedFactor !== 1) || upActive.length) {
    var notes = [];
    if (rf.climateFactor && rf.climateFactor !== 1) notes.push('rainfall ×' + rf.climateFactor + ' (blanket, all scenarios)');
    if (upActive.length) {
      notes.push('climate-change uplift ' +
        upActive.map(function (period) { return period + ' +' + up[period] + '%'; }).join(', '));
    }
    if (rf.proposedFactor && rf.proposedFactor !== 1) notes.push('×' + rf.proposedFactor + ' on post-development');
    html += '<p class="hint" style="margin:-8px 0 12px">Applied: ' + notes.join('; ') + '.</p>';
  }
  return html;
};

// Headline callout comparing each alternative to pre-development.
TR55.UI.buildCallout = function (ref, posts) {
  var ds = TR55.UI.DESIGN_STORM;
  if (posts.length === 0) return '';
  var html = '<div class="summary-callout">Comparison at the <strong>' + ds + '</strong> design storm:';

  posts.forEach(function (e) {
    var p = e.res.periods[ds];
    if (!p) return;
    if (ref && ref.res.periods[ds]) {
      var rp = ref.res.periods[ds];
      var gap = rp.qp > 0 ? (p.qp - rp.qp) / rp.qp * 100 : 0;
      html += '<br><strong>' + e.name + '</strong>: peak flow ' + TR55.UI.formatNum(p.qp, 1) + ' cfs, ' +
        (gap <= 0
          ? TR55.UI.formatNum(Math.abs(gap), 1) + '% below pre-development (meets target)'
          : TR55.UI.formatNum(gap, 1) + '% above pre-development');
    } else {
      html += '<br><strong>' + e.name + '</strong>: peak flow ' + TR55.UI.formatNum(p.qp, 1) + ' cfs';
    }
  });

  // Benefit between the two alternatives, if both present
  if (posts.length >= 2) {
    var a = posts[0].res.periods[ds], b = posts[1].res.periods[ds];
    if (a && b && a.qp > 0) {
      var red = (a.qp - b.qp) / a.qp * 100;
      html += '<br>' + posts[1].name + ' has ' + TR55.UI.formatNum(Math.abs(red), 1) + '% ' +
        (red >= 0 ? 'lower' : 'higher') + ' peak flow than ' + posts[0].name + '.';
    }
  }
  html += '</div>';
  return html;
};

// Side-by-side table of curve number, runoff and peak flow.
TR55.UI.buildComparisonTable = function (entries, ref) {
  var live = entries.filter(function (e) { return e.res; });
  var html = '<div style="overflow-x:auto"><table class="results-table"><tr>' +
    '<th>Return Period</th><th>Rainfall (in)</th>';
  live.forEach(function (e) {
    html += '<th>' + e.name + ' Runoff (in)</th><th>' + e.name + ' Peak Flow (cfs)</th>';
  });
  html += '</tr>';

  TR55.orderedPeriods(live[0] && live[0].res.periods).forEach(function (rp) {
    var anyP = live[0] && live[0].res.periods[rp];
    if (!anyP) return;
    html += '<tr><td>' + rp + '</td><td>' + TR55.UI.formatNum(anyP.P, 2) + '</td>';
    live.forEach(function (e) {
      var p = e.res.periods[rp];
      var refp = ref ? ref.res.periods[rp] : null;
      var cls = '';
      if (refp && !e.meta.ref && refp.qp > 0) {
        cls = (p.qp <= refp.qp) ? ' class="row-diff"' : ' class="row-diff-neg"';
      }
      html += '<td>' + TR55.UI.formatNum(p.Q, 2) + '</td>' +
              '<td' + cls + '>' + TR55.UI.formatNum(p.qp, 1) + '</td>';
    });
    html += '</tr>';
  });
  html += '</table></div>' +
    '<p class="hint" style="margin-top:6px">Green = peak flow at or below the pre-development target; red = exceeds it.</p>';
  return html;
};

// --- Comparison to pre-development -----------------------------------------
TR55.UI.buildGapSection = function (ref, posts) {
  if (!ref) {
    return '<p class="hint">Add sub-areas + Tc to the Pre-Development scenario to see how close each ' +
      'alternative comes to pre-development conditions.</p>';
  }
  if (posts.length === 0) return '<p class="hint">Add a post-development scenario to compare.</p>';

  var html = '<p class="hint" style="margin-bottom:10px">Peak flow of each alternative relative to the ' +
    '<strong>' + ref.name + '</strong> target. Negative = below pre-development (good).</p>' +
    '<div style="overflow-x:auto"><table class="results-table"><tr><th>Return Period</th>' +
    '<th>' + ref.name + ' Peak Flow (cfs)</th>';
  posts.forEach(function (e) { html += '<th>' + e.name + ' vs pre-dev</th>'; });
  html += '</tr>';

  TR55.orderedPeriods(ref.res.periods).forEach(function (rp) {
    var rpd = ref.res.periods[rp];
    if (!rpd) return;
    html += '<tr><td>' + rp + '</td><td>' + TR55.UI.formatNum(rpd.qp, 1) + '</td>';
    posts.forEach(function (e) {
      var p = e.res.periods[rp];
      var gap = rpd.qp > 0 ? (p.qp - rpd.qp) / rpd.qp * 100 : 0;
      var cls = gap <= 0 ? 'row-diff' : 'row-diff-neg';
      html += '<td class="' + cls + '">' + TR55.UI.pct(gap, 1) + '</td>';
    });
    html += '</tr>';
  });
  html += '</table></div>';
  return html;
};

// --- Structural control (detention) screening ------------------------------
TR55.UI.buildDetentionSection = function (ref, posts) {
  if (!ref) {
    return '<p class="hint">A Pre-Development scenario is required: detention sizing estimates the storage ' +
      'needed to bring each alternative’s peak back down to the pre-development peak.</p>';
  }
  if (posts.length === 0) return '<p class="hint">Add a post-development scenario.</p>';

  var anyCredit = posts.some(function (e) { return e.treeCreditCf > 0; });
  var sf = TR55.CONFIG.detentionSafetyFactor || 1;

  var html = '<p class="hint" style="margin-bottom:10px">Screening estimate (TR-55 Ch. 6) of detention ' +
    'storage required to reduce each alternative’s peak to the pre-development peak' +
    (sf !== 1 ? ', including a ' + sf + '× safety factor' : '') +
    (anyCredit ? ', net of newly planted tree retention' : '') + '. ' +
    'This is a planning-level estimate, not a routed pond design (no stage-storage or outlet structure).</p>' +
    '<div style="overflow-x:auto"><table class="results-table"><tr><th>Return Period</th>';
  posts.forEach(function (e) { html += '<th>' + e.name + ' storage (ac-ft)</th>'; });
  html += '</tr>';

  TR55.orderedPeriods(ref.res.periods).forEach(function (rp) {
    var rpd = ref.res.periods[rp];
    if (!rpd) return;
    html += '<tr><td>' + rp + '</td>';
    posts.forEach(function (e) {
      var p = e.res.periods[rp];
      var det = TR55.Detention.requiredStorage(p.qp, rpd.qp, p.vol.cubicFeet, e.params.stormType);
      // Apply safety factor, then credit newly planted tree retention, round to 100 cf.
      var required = det.storageCubicFeet * sf;
      var netCf = Math.max(0, required - (e.treeCreditCf || 0));
      netCf = Math.round(netCf / 100) * 100;
      html += '<td>' + (netCf > 0
        ? TR55.UI.formatNum(netCf / 43560, 3) +
          ' <span class="hint">(' + TR55.UI.formatNum(netCf, 0) + ' cf)</span>'
        : '<span class="hint">none needed</span>') + '</td>';
    });
    html += '</tr>';
  });
  html += '</table></div>';

  if (anyCredit) {
    var notes = posts.filter(function (e) { return e.treeCreditCf > 0; }).map(function (e) {
      return e.name + ': ' + TR55.UI.formatNum(e.treeCreditCf, 0) + ' cf (' +
        e.params.newDeciduous + ' deciduous + ' + e.params.newEvergreen + ' evergreen)';
    });
    html += '<p class="hint" style="margin-top:6px">Tree planting retention applied. ' + notes.join('; ') + '.</p>';
  }
  return html;
};

// --- Water quality calculations (shared by the headline box, tables, chart) --
// Attaches Unified Sizing volumes, infiltration credit, pretreatment and the
// water-quality peak flow to each entry that has results.
TR55.UI.computeWQ = function (entries) {
  var us = TR55.CONFIG.unifiedSizing;
  var live = entries.filter(function (e) { return e.res; });
  if (live.length === 0) return;
  var wqStorm = TR55.UI.WQ_STORM;
  if (!live[0].res.periods[wqStorm]) wqStorm = TR55.UI.DESIGN_STORM;

  // Required volumes use the ISWMM small-storm runoff coefficient Rv (the raw
  // curve-number equation under-predicts small storms). Soil restoration + trees
  // are credited as infiltration (topsoil storage capacity), not by lowering the
  // required volume. The performance view uses the curve-number method.
  live.forEach(function (e) {
    e.wqLoads = TR55.WQ.runoffBasedLoads(e.params, e.res, e.treeCreditCf || 0, wqStorm);
    e.usRev = TR55.WQ.requiredVolume(e.params, us.revDepth);
    e.usRRv = TR55.WQ.requiredVolume(e.params, us.rrvDepth);
    e.usWQv = TR55.WQ.requiredVolume(e.params, us.wqvDepth);
    e.infil = e.meta.ref ? { sqrCf: 0, treeCf: 0, totalCf: 0 }
                         : TR55.WQ.infiltrationProvided(e.params, e.treeCreditCf || 0);
    // Deepest restored topsoil in this scenario and the water it stores — so a
    // below-reserve (zero-surplus) case can be explained in the breakdown note.
    var sqrDepthMap = TR55.CONFIG.topsoil.sqrDepthInches;
    var maxDepth = 0;
    (e.params.subareas || []).forEach(function (sa) {
      var d = sqrDepthMap[sa.restoration] || 0;
      if (d > maxDepth) maxDepth = d;
    });
    e.sqrMaxDepth = maxDepth;
    e.sqrStorageIn = TR55.WQ.topsoilCapacityPerInch() * maxDepth;
    // Effective impervious % driving the required volumes (with the C5-S6
    // open-space rule) vs the plain hard-surface %, to explain the requirement.
    e.wqvImpPct = TR55.WQ.wqvImperviousFraction(e.params.subareas || []);
    e.baseImpPct = TR55.WQ.imperviousFraction(e.params.subareas || []);
    e.revNeed = Math.max(0, e.usRev - e.infil.totalCf);
    // Nesting: infiltrating the 1" runoff-reduction volume satisfies WQv.
    // Pretreatment (user-entered %) then reduces what practices must treat.
    e.wqvAcct = TR55.WQ.wqvAccounting(e.usWQv, e.usRRv, e.infil.totalCf,
      e.meta.ref ? 0 : (e.params.pretreatPct || 0));
    e.rrvMet = e.wqvAcct.rrvMet;
    e.wqvNeed = e.wqvAcct.remaining;
    // Water-quality peak flow (adjusted curve number, gross, for sizing
    // diversions and swales).
    e.wqPeak = TR55.WQ.wqPeak(e.params, e.res, us.wqvDepth);
    // Performance view: actual curve-number runoff at the WQv storm (reflects
    // cover and soil restoration via CN), net of tree retention.
    e.cnRunoffWQv = Math.max(0,
      TR55.Engine.runoffDepth(us.wqvDepth, e.res.CN) * (e.params.totalArea || 0) * 3630 -
      (e.treeCreditCf || 0));
  });
};

// --- Headline: the water quality volume the practices must treat -----------
TR55.UI.buildWQvCallout = function (posts) {
  if (!posts.length) return '';
  var f = TR55.UI.formatNum;
  var us = TR55.CONFIG.unifiedSizing;
  var tss = TR55.CONFIG.waterQuality.tssRemovalTarget || 80;

  var html = '<p class="hint" style="margin-bottom:10px">The water quality volume is the runoff the site ' +
    'should capture and treat from the ' + us.wqvDepth + '&Prime; water quality storm (about 90% of ' +
    'rain events are this size or smaller). Practices sized for it treat all of the runoff from most ' +
    'storms and the first, dirtiest runoff from larger ones, and are expected to remove about ' + tss +
    '% of total suspended solids. It is computed from each scenario’s own sub-areas.</p>';

  html += '<div class="summary-callout wqv-callout">';
  posts.forEach(function (e, i) {
    var a = e.wqvAcct;
    html += (i ? '<hr class="wqv-sep">' : '') +
      '<strong style="color:' + TR55.UI.colorFor(e.meta.cls) + '">' + e.name + '</strong>: water quality ' +
      'volume <strong>' + f(a.required, 0) + ' cf</strong> (' + f(e.wqPeak.imperviousPct, 0) +
      '% effective impervious).<br>';
    if (a.rrvMet) {
      html += '<span class="row-diff">Met.</span> Soil restoration and trees retain ' +
        f(e.infil.totalCf, 0) + ' cf, which covers the full ' + us.rrvDepth + '&Prime; runoff reduction ' +
        'volume (' + f(e.usRRv, 0) + ' cf), so the water quality volume is satisfied.';
    } else {
      var parts = [];
      if (a.handledByInfiltration > 0) parts.push('soil restoration and trees ' + f(a.handledByInfiltration, 0) + ' cf');
      if (a.pretreatmentCf > 0) parts.push('pretreatment credit (' + f(e.params.pretreatPct, 1) + '%) ' + f(a.pretreatmentCf, 0) + ' cf');
      html += (parts.length ? 'Already handled: ' + parts.join(', ') + '.<br>' : '') +
        '<span class="wqv-remaining">Still to treat: ' + f(a.remaining, 0) + ' cf</span> with practices ' +
        'designed for about ' + tss + '% total suspended solids removal.';
    }
    html += '<br><span class="hint">Water quality peak flow ' + f(e.wqPeak.peak, 2) + ' cfs (adjusted ' +
      'curve number ' + f(e.wqPeak.adjustedCN, 0) + '), for sizing diversions to offline practices and swales.</span>';
  });
  html += '</div>';

  html += '<div class="guidance" style="margin-top:12px"><strong>Practices that can treat the water quality ' +
    'volume</strong> (use one, or combine them in a treatment train):' +
    '<ul class="wqv-practices">' +
    '<li>Bioretention cells and rain gardens</li>' +
    '<li>Bioswales and grass swales</li>' +
    '<li>Permeable pavement</li>' +
    '<li>Infiltration trenches and basins</li>' +
    '<li>Wet ponds and constructed stormwater wetlands</li>' +
    '<li>Sand and media filters</li>' +
    '</ul>' +
    'Put pretreatment (forebays, filter strips, sediment traps) ahead of them to protect the practice. ' +
    'Where the receiving water is impaired for bacteria, nitrogen or phosphorus, choose practices known ' +
    'to remove that pollutant. Size each practice using its own design section of the manual. This tool ' +
    'gives the volume to target, not a practice design.</div>';
  return html;
};

// --- Water quality & recharge (ISWMM Unified Sizing) ------------------------
TR55.UI.buildWQSection = function (entries, ref, posts) {
  var live = entries.filter(function (e) { return e.res; });
  if (live.length === 0) return '';

  var cfg = TR55.CONFIG.waterQuality;
  var us = TR55.CONFIG.unifiedSizing;
  var pollutants = Object.keys(cfg.emc);

  var wqStorm = TR55.UI.WQ_STORM;
  if (!live[0].res.periods[wqStorm]) wqStorm = TR55.UI.DESIGN_STORM;

  // --- Unified Sizing requirements + infiltration -------------------------
  var html = '<h4>Unified Sizing volumes (ISWMM)</h4>' +
    '<p class="hint" style="margin-bottom:10px">Required volumes are the runoff from each small design ' +
    'storm: Recharge (Rev) = ' + us.revDepth + '&Prime;, Runoff Reduction (RRv) = ' + us.rrvDepth +
    '&Prime;, Water Quality (WQv) = ' + us.wqvDepth + '&Prime;. They use the ISWMM small-storm runoff ' +
    'coefficient (Rv = 0.05 + 0.009 &times; %impervious), since the plain curve-number equation ' +
    'under-predicts small storms. Following ISWMM Ch. 5-S6, soil quality restoration helps two ways: ' +
    '(1) it <strong>lowers the required volume</strong> — a developed lawn counts as ' +
    (TR55.CONFIG.waterQuality.unrestoredOpenSpacePct || 0) + '% impervious for these volumes when ' +
    'un-restored, and 0% once restored to ≥4&Prime; of healthy soil (Section H); and (2) restored-soil ' +
    'storage above the 1.25&Prime; WQv rainfall <strong>treats adjacent impervious run-on</strong> ' +
    '(plus any tree retention). If the infiltration provided meets the 1&Prime; runoff-reduction ' +
    'volume, WQv treatment is waived. Otherwise the pretreatment credit entered on each scenario card ' +
    'is taken off the WQv.</p>' +
    '<div style="overflow-x:auto"><table class="results-table"><tr>' +
    '<th>Scenario</th><th>Rev required (cf)</th><th>RRv required (cf)</th><th>WQv required (cf)</th>' +
    '<th>Infiltration provided (cf)</th><th>Pretreatment credit (cf)</th>' +
    '<th>Recharge still needed (cf)</th><th>WQv still needed (cf)</th></tr>';
  posts.forEach(function (e) {
    html += '<tr><td style="color:' + TR55.UI.colorFor(e.meta.cls) + '">' + e.name + '</td>' +
      '<td>' + TR55.UI.formatNum(e.usRev, 0) + '</td>' +
      '<td>' + TR55.UI.formatNum(e.usRRv, 0) + '</td>' +
      '<td>' + TR55.UI.formatNum(e.usWQv, 0) + '</td>' +
      '<td>' + TR55.UI.formatNum(e.infil.totalCf, 0) + '</td>' +
      '<td>' + TR55.UI.formatNum(e.wqvAcct.pretreatmentCf, 0) +
        (e.wqvAcct.pretreatmentCf > 0 ? ' <span class="hint">(' + TR55.UI.formatNum(e.params.pretreatPct, 1) + '%)</span>' : '') + '</td>' +
      '<td class="' + (e.revNeed <= 0 ? 'row-diff' : 'row-diff-neg') + '">' + TR55.UI.formatNum(e.revNeed, 0) + '</td>' +
      '<td class="' + (e.wqvNeed <= 0 ? 'row-diff' : 'row-diff-neg') + '">' +
        (e.rrvMet ? '0 <span class="hint">(RRv met)</span>' : TR55.UI.formatNum(e.wqvNeed, 0)) + '</td></tr>';
  });
  html += '</table></div>' +
    '<p class="hint" style="margin-top:4px">Required volumes are for the proposed development, so the ' +
    'pre-development condition is not listed here. Green means the requirement is met by infiltration.</p>';

  // Show the effective impervious % behind the required volumes whenever the
  // open-space rule raised it above the plain hard-surface %.
  var impChanged = posts.filter(function (e) { return e.wqvImpPct - e.baseImpPct > 0.5; });
  if (impChanged.length) {
    var impNotes = posts.map(function (e) {
      var raised = e.wqvImpPct - e.baseImpPct > 0.5;
      return e.name + ': ' + TR55.UI.formatNum(e.wqvImpPct, 0) + '% effective impervious' +
        (raised ? ' (' + TR55.UI.formatNum(e.baseImpPct, 0) + '% hard surface + un-restored lawn counted at ' +
          (TR55.CONFIG.waterQuality.unrestoredOpenSpacePct || 0) + '%)' : ' (lawn restored → counted at 0%)');
    });
    html += '<p class="hint" style="margin-top:4px">Effective impervious % for the required volumes ' +
      '(ISWMM C5-S6 open-space rule): ' + impNotes.join('; ') + '.</p>';
  }
  // Explain the SQR storage math for every scenario that has soil restoration —
  // including the (common) case where stored water is below the WQv reserve and
  // there is no surplus, so a zero credit is never a mystery.
  var sqrPosts = posts.filter(function (e) { return e.sqrMaxDepth > 0; });
  if (sqrPosts.length) {
    var capIn = TR55.WQ.topsoilCapacityPerInch();
    var t = TR55.CONFIG.topsoil;
    var reserve = t.directRainfallInches;
    var fmt = TR55.UI.formatNum;
    var crNotes = sqrPosts.map(function (e) {
      var stores = e.sqrMaxDepth + '&Prime; topsoil stores ' + fmt(e.sqrStorageIn, 2) + '&Prime;';
      if (e.infil.sqrCf > 0) {
        var impSf = TR55.WQ.imperviousAreaTreated(e.infil.sqrCf);
        return e.name + ': ' + stores + ', minus the ' + reserve + '&Prime; WQv reserve = ' +
          fmt(e.infil.sqrCf, 0) + ' cf surplus' +
          (e.infil.treeCf > 0 ? ' + ' + fmt(e.infil.treeCf, 0) + ' cf trees' : '') +
          ' — treats the WQv of up to ' + fmt(impSf, 0) + ' sf (' + fmt(impSf / 43560, 2) +
          ' ac) of adjacent impervious area';
      }
      return e.name + ': ' + stores + ', which does not exceed the ' + reserve +
        '&Prime; WQv rainfall reserve, so there is no surplus to treat adjacent impervious WQv ' +
        '(about 8&Prime; of topsoil, or higher organic matter, is needed to earn a WQv credit)' +
        (e.infil.treeCf > 0 ? '; trees still provide ' + fmt(e.infil.treeCf, 0) + ' cf' : '');
    });
    html += '<p class="hint" style="margin-top:4px">Soil-restoration storage (' + t.texture +
      ', ' + t.somPercent + '% organic matter, ' + fmt(capIn, 3) +
      '&Prime; per inch of topsoil; ISWMM Table C5-S6-6/8). ' + crNotes.join('; ') + '.</p>';
  }

  // --- Performance view: curve-number runoff vs pre-development -----------
  var refRunoff = ref ? ref.cnRunoffWQv : null;
  html += '<h4 style="margin-top:16px">Performance check: runoff vs pre-development</h4>' +
    '<p class="hint" style="margin-bottom:10px">Curve-number runoff each scenario produces at the ' +
    us.wqvDepth + '&Prime; storm (so cover and soil restoration are reflected through the curve ' +
    'number), net of tree retention. This is the hydrologic-performance view; the required volumes ' +
    'above are the impervious-based regulatory sizing. Where a scenario is at or below ' +
    'pre-development, it matches the natural water balance.</p>' +
    '<div style="overflow-x:auto"><table class="results-table"><tr>' +
    '<th>Scenario</th><th>Composite curve number</th><th>Runoff at ' + us.wqvDepth + '&Prime; (cf)</th><th>vs Pre-Development</th></tr>';
  live.forEach(function (e) {
    var vsCell;
    if (e.meta.ref) {
      vsCell = '<span class="hint">reference</span>';
    } else if (refRunoff === null) {
      // No pre-development scenario entered to compare against.
      vsCell = '<span class="hint">no pre-dev</span>';
    } else {
      // Difference in cubic feet (scenario − pre-development); a percentage is
      // added only when pre-development produces runoff (otherwise it's undefined).
      var diff = e.cnRunoffWQv - refRunoff;
      var cls = diff <= 0 ? 'row-diff' : 'row-diff-neg';
      var txt = (diff > 0 ? '+' : '') + TR55.UI.formatNum(diff, 0) + ' cf';
      if (refRunoff > 0) {
        var pct = diff / refRunoff * 100;
        txt += ' (' + (pct > 0 ? '+' : '') + TR55.UI.formatNum(pct, 0) + '%)';
      }
      vsCell = '<span class="' + cls + '">' + txt + '</span>';
    }
    html += '<tr><td style="color:' + TR55.UI.colorFor(e.meta.cls) + '">' + e.name +
      (e.meta.ref ? ' (target)' : '') + '</td>' +
      '<td>' + TR55.UI.formatNum(e.res.CN, 1) + '</td>' +
      '<td>' + TR55.UI.formatNum(e.cnRunoffWQv, 0) + '</td>' +
      '<td>' + vsCell + '</td></tr>';
  });
  html += '</table></div>';

  html += '<h4 style="margin-top:16px">Estimated annual pollutant loads</h4>' +
    '<p class="hint" style="margin-bottom:10px">' +
    'Simple Method concentrations (EMCs) applied to each scenario’s own runoff (from its curve ' +
    'numbers at the ' + wqStorm + ' storm), scaled to an annual figure, so imperviousness, cover type, ' +
    'soil restoration, and tree retention all affect the result. These are planning-level numbers for ' +
    'comparing scenarios, not exact discharge amounts (see Assumptions for the full caveat).</p>';

  html += '<div style="overflow-x:auto"><table class="results-table"><tr><th>Scenario</th>';
  pollutants.forEach(function (p) { html += '<th>' + TR55.UI.pollutantLabel(p) + ' (lb/yr)</th>'; });
  html += '</tr>';
  live.forEach(function (e) {
    html += '<tr><td style="color:' + TR55.UI.colorFor(e.meta.cls) + '">' + e.name +
      (e.meta.ref ? ' (target)' : '') + '</td>';
    pollutants.forEach(function (p) { html += '<td>' + TR55.UI.formatNum(e.wqLoads.loads[p], 1) + '</td>'; });
    html += '</tr>';
  });
  html += '</table></div>';

  // Benefit of one alternative over the other (direct load comparison).
  if (posts.length >= 2) {
    var base = posts[0], alt = posts[1];
    var parts = [];
    pollutants.forEach(function (p) {
      var b = base.wqLoads.loads[p], a = alt.wqLoads.loads[p];
      var red = b > 0 ? (b - a) / b * 100 : 0;
      parts.push(TR55.UI.pollutantLabel(p) + ' ' + TR55.UI.pct(-red, 0));
    });
    html += '<p style="margin-top:10px"><strong>' + alt.name + ' vs ' + base.name +
      ' (load reduction):</strong> ' + parts.join(' · ') + '</p>';
  }

  return html;
};

// Per-return-period detail table for one scenario.
TR55.UI.buildDetailTable = function (res) {
  var html = '<table class="results-table">' +
    '<tr><th>Return Period</th><th>Rainfall (in)</th>' +
    '<th title="Initial Abstraction ÷ Rainfall">Initial Abstraction Ratio</th>' +
    '<th>Runoff (in)</th><th>Peak Flow (cfs)</th><th>Runoff Volume (cf)</th></tr>';
  TR55.orderedPeriods(res.periods).forEach(function (rp) {
    var p = res.periods[rp];
    if (!p) return;
    html += '<tr><td>' + rp + '</td><td>' + TR55.UI.formatNum(p.P, 2) + '</td>' +
      '<td>' + TR55.UI.formatNum(p.iaOverP, 3) + '</td>' +
      '<td>' + TR55.UI.formatNum(p.Q, 3) + '</td>' +
      '<td>' + TR55.UI.formatNum(p.qp, 2) + '</td>' +
      '<td>' + TR55.UI.formatNum(p.vol.cubicFeet, 0) + '</td></tr>';
  });
  html += '</table>';
  html += '<p style="margin-top:8px;font-size:12px;color:var(--color-muted)">' +
    (res.method ? res.method + ' | ' : '') +
    'Composite Curve Number = ' + TR55.UI.formatNum(res.CN, 1) +
    ', Potential Retention (S) = ' + TR55.UI.formatNum(res.S, 3) + '"' +
    ', Initial Abstraction (Ia) = ' + TR55.UI.formatNum(res.Ia, 3) + '"' +
    ', Time of Concentration = ' + TR55.UI.formatNum(res.Tc * 60, 1) + ' min</p>';

  if (res.subareas && res.subareas.length > 1) {
    html += '<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600;font-size:12px">Land cover breakdown (composite curve number)</summary>';
    html += '<table class="results-table" style="margin-top:6px;font-size:12px">' +
      '<tr><th>Cover Type</th><th>Area (ac)</th><th>Curve Number</th><th>Curve Number × Area</th></tr>';
    var totalCNxA = 0, totalA = 0;
    res.subareas.forEach(function (sa) {
      var cna = sa.cn * sa.area;
      totalCNxA += cna; totalA += sa.area;
      html += '<tr><td>' + sa.coverType + '</td>' +
        '<td>' + TR55.UI.formatNum(sa.area, 2) + '</td>' +
        '<td>' + sa.cn + '</td>' +
        '<td>' + TR55.UI.formatNum(cna, 1) + '</td></tr>';
    });
    html += '<tr style="font-weight:700"><td>Total</td><td>' + TR55.UI.formatNum(totalA, 2) +
      '</td><td>' + TR55.UI.formatNum(totalCNxA / totalA, 1) + '</td><td>' +
      TR55.UI.formatNum(totalCNxA, 1) + '</td></tr>';
    html += '</table></details>';
  }
  return html;
};

// ---------------------------------------------------------------------------
// Charts
// ---------------------------------------------------------------------------
TR55.UI.charts = {};

// Chart.js colors per scenario class.
TR55.UI.chartColor = {
  p: { bg: 'rgba(0,119,182,0.65)', border: '#0077B6' },
  a: { bg: 'rgba(217,72,15,0.7)',  border: '#D9480F' },
  b: { bg: 'rgba(46,133,64,0.7)',  border: '#2E8540' }
};

// Draw the peak-flow and runoff charts.
TR55.UI.renderCharts = function (entries) {
  var live = entries.filter(function (e) { return e.res; });
  var labels = [];
  TR55.orderedPeriods(live[0] && live[0].res.periods).forEach(function (rp) {
    if (live[0] && live[0].res.periods[rp]) labels.push(rp);
  });

  function datasets(field) {
    return live.map(function (e) {
      var c = TR55.UI.chartColor[e.meta.cls];
      return {
        label: e.name,
        data: labels.map(function (rp) { var p = e.res.periods[rp]; return p ? p[field] : 0; }),
        backgroundColor: c.bg, borderColor: c.border, borderWidth: 1
      };
    });
  }

  if (TR55.UI.charts.runoff) TR55.UI.charts.runoff.destroy();
  if (TR55.UI.charts.peak) TR55.UI.charts.peak.destroy();

  var commonOpts = { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } };

  TR55.UI.charts.runoff = new Chart(document.getElementById('chart-runoff').getContext('2d'), {
    type: 'bar', data: { labels: labels, datasets: datasets('Q') },
    options: Object.assign({}, commonOpts, {
      plugins: { legend: { position: 'top' }, title: { display: true, text: 'Runoff Depth (inches)' } }
    })
  });
  TR55.UI.charts.peak = new Chart(document.getElementById('chart-peak').getContext('2d'), {
    type: 'bar', data: { labels: labels, datasets: datasets('qp') },
    options: Object.assign({}, commonOpts, {
      plugins: { legend: { position: 'top' }, title: { display: true, text: 'Peak Flow (cubic feet/second)' } }
    })
  });

  // Water quality volume: each bar is the required volume, split into what is
  // already handled and what the practices must still treat.
  if (TR55.UI.charts.wqv) TR55.UI.charts.wqv.destroy();
  var wqvCanvas = document.getElementById('chart-wqv');
  var posts = live.filter(function (e) { return !e.meta.ref && e.wqvAcct; });
  if (wqvCanvas && posts.length) {
    var pick = function (k) { return posts.map(function (e) { return Math.round(e.wqvAcct[k]); }); };
    TR55.UI.charts.wqv = new Chart(wqvCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: posts.map(function (e) { return e.name; }),
        datasets: [
          { label: 'Handled by soil restoration and trees', data: pick('handledByInfiltration'),
            backgroundColor: 'rgba(46,133,64,0.75)', borderColor: '#2E8540', borderWidth: 1 },
          { label: 'Pretreatment credit', data: pick('pretreatmentCf'),
            backgroundColor: 'rgba(245,166,35,0.8)', borderColor: '#F5A623', borderWidth: 1 },
          { label: 'Still to treat with practices', data: pick('remaining'),
            backgroundColor: 'rgba(0,66,122,0.8)', borderColor: '#00427A', borderWidth: 1 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, indexAxis: 'y',
        scales: { x: { stacked: true, beginAtZero: true, title: { display: true, text: 'cubic feet' } },
                  y: { stacked: true } },
        plugins: { legend: { position: 'top' },
                   title: { display: true, text: 'Water Quality Volume: handled vs still to treat (cubic feet)' } }
      }
    });
  }
};

// ---------------------------------------------------------------------------
// Worked example — walks a representative parcel through every calculation step
// using the LIVE engine + current assumptions, so users can see how a result is
// reached (and why). Numbers update automatically if the assumptions change.
// ---------------------------------------------------------------------------
TR55.UI.buildWorkedExample = function () {
  var f = TR55.UI.formatNum;
  var cfg = TR55.CONFIG;

  // --- Fixed example inputs -------------------------------------------------
  var area = 2.0;                 // acres
  var cover = 'Residential 1/4 acre (38% imp)';
  var hsg = 'B';
  var P10 = 4.5;                  // 10-yr, 24-hr rainfall (in) — stated assumption
  var wqvD = cfg.unifiedSizing.wqvDepth;   // 1.25"
  var storm = 'II';
  var tcPost = 12, tcPre = 18;    // minutes
  var preCover = 'Meadow (continuous grass)';

  // --- Step 1: Curve number -------------------------------------------------
  var preCN = TR55.BMP.cnFor(preCover, hsg);
  var textbook = TR55.BMP.cnFor(cover, hsg);
  var pervFrac = TR55.BMP.perviousFraction(cover);
  var credit = TR55.BMP.perviousCredit('8+ in');
  var sqr = TR55.BMP.subareaCN(cover, hsg, '8+ in');
  var postCN = sqr.cn;
  var reduction = sqr.reduction;
  var degradedHSG = TR55.BMP.degradeHSG(hsg);
  var degradedCN = TR55.BMP.cnFor(cover, degradedHSG);

  // --- Step 2-4: retention, runoff depth, volume (post, 10-yr) --------------
  var S = TR55.Engine.potentialRetention(postCN);
  var Ia = TR55.Engine.initialAbstraction(S);
  var Q = TR55.Engine.runoffDepth(P10, postCN);
  var vol = TR55.Engine.runoffVolume(Q, area);

  // --- Step 5-6: Tc + peak discharge (unit hydrograph) ----------------------
  var postPeak = TR55.Hydro.computeHydrograph(area, postCN, tcPost / 60, P10, storm, 1.0).peak;
  var prePeak = TR55.Hydro.computeHydrograph(area, preCN, tcPre / 60, P10, storm, 1.0).peak;

  // --- Step 7: detention screening ------------------------------------------
  var det = TR55.Detention.requiredStorage(postPeak, prePeak, vol.cubicFeet, storm);
  var sf = cfg.detentionSafetyFactor || 1;
  var detStore = Math.round(det.storageCubicFeet * sf / 100) * 100;

  // --- Step 8: water quality volume -----------------------------------------
  var subs = [{ coverType: cover, area: area, baseHSG: hsg, restoration: '8+ in' }];
  var subsUn = [{ coverType: cover, area: area, baseHSG: hsg, restoration: 'None' }];
  var effImp = TR55.WQ.wqvImperviousFraction(subs);
  var effImpUn = TR55.WQ.wqvImperviousFraction(subsUn);
  var Rv = TR55.WQ.runoffCoefficient(effImp);
  var wqvReq = TR55.WQ.requiredVolume({ totalArea: area, subareas: subs }, wqvD);
  var wqvReqUn = TR55.WQ.requiredVolume({ totalArea: area, subareas: subsUn }, wqvD);
  var perInch = TR55.WQ.topsoilCapacityPerInch();
  var storeIn = perInch * 8;
  var reserve = cfg.topsoil.directRainfallInches;
  var infil = TR55.WQ.infiltrationProvided({ totalArea: area, subareas: subs }, 0);
  var wqvNeed = Math.max(0, wqvReq - infil.totalCf);
  var preDefault = cfg.waterQuality.pretreatmentCreditPct || 0;
  var acct = TR55.WQ.wqvAccounting(wqvReq,
    TR55.WQ.requiredVolume({ totalArea: area, subareas: subs }, cfg.unifiedSizing.rrvDepth),
    infil.totalCf, preDefault);
  var wqP = TR55.WQ.wqPeak({ totalArea: area, subareas: subs, stormType: storm },
    { Tc: tcPost / 60, Fp: 1.0 }, wqvD);

  // --- Step 9: annual pollutant load (TSS) ----------------------------------
  var wqStorm = TR55.UI.WQ_STORM;
  var Pwq = 2.5, Qwq = TR55.Engine.runoffDepth(Pwq, postCN);
  var res = { CN: postCN, periods: {} };
  res.periods[wqStorm] = { P: Pwq, Q: Qwq };
  var loads = TR55.WQ.runoffBasedLoads({ totalArea: area }, res, 0, wqStorm);

  function step(n, title, body) {
    return '<div style="margin-top:12px"><strong>Step ' + n + ' — ' + title + '</strong>' +
      '<div style="margin-top:4px;font-size:13px;line-height:1.55">' + body + '</div></div>';
  }
  var eq = 'font-family:monospace;background:#f4f6f8;padding:1px 5px;border-radius:3px';

  var html = '<div class="card"><h3>Worked Example: from inputs to results</h3>' +
    '<p class="hint" style="margin-bottom:6px">One parcel worked through every step, using the ' +
    '<strong>current assumptions above</strong>. Edit an assumption and click Apply Assumptions to refresh ' +
    'the numbers below. They come from the calculator’s own math, not a hand-typed example.</p>' +
    '<div class="guidance" style="margin-top:8px"><strong>Example inputs.</strong> A ' + f(area, 0) +
    '-acre parcel. Pre-development: <em>' + preCover + '</em> on hydrologic soil group ' + hsg + ', ' +
    'time of concentration ' + tcPre + ' min. Post-development: <em>' + cover + '</em> on group ' + hsg +
    ', decompacted with ≥8&Prime; soil restoration, Tc ' + tcPost + ' min. Design storm: 10-year = ' +
    f(P10, 1) + '&Prime; (24-hr, Type II).</div>';

  html += step(1, 'Curve Number (how much rain becomes runoff)',
    'The curve number comes from the cover type and soil group. <em>' + cover + '</em> on group ' + hsg +
    ' has a textbook curve number of <strong>' + textbook + '</strong>.<br>' +
    '&bull; <u>Decompaction</u>: because the soil is decompacted, the group stays ' + hsg +
    ' (if it were <em>not</em> decompacted, the group would drop to ' + degradedHSG +
    ', raising the curve number to <strong>' + degradedCN + '</strong>).<br>' +
    '&bull; <u>Soil restoration</u>: ≥8&Prime; topsoil gives a ' + credit +
    '-point credit on the pervious portion, scaled by this cover’s pervious fraction (' +
    f(pervFrac * 100, 0) + '%): <span style="' + eq + '">' + credit + ' &times; ' + f(pervFrac, 2) +
    ' &asymp; ' + reduction + '</span> points off. Result: <span style="' + eq + '">' + textbook +
    ' &minus; ' + reduction + ' = <strong>' + postCN + '</strong></span>. ' +
    '(Pre-development ' + preCover + ' = <strong>' + preCN + '</strong>.)');

  html += step(2, 'Potential retention (S) and initial abstraction (Ia)',
    'Higher curve number &rarr; less storage. <span style="' + eq + '">S = 1000/CN &minus; 10 = 1000/' +
    postCN + ' &minus; 10 = ' + f(S, 2) + '&Prime;</span>. The initial abstraction (rain soaked up before ' +
    'runoff starts) is <span style="' + eq + '">Ia = 0.2 &times; S = ' + f(Ia, 2) + '&Prime;</span>.');

  html += step(3, 'Runoff depth at the 10-year storm',
    'SCS runoff equation: <span style="' + eq + '">Q = (P &minus; Ia)&sup2; / (P &minus; Ia + S)</span>, ' +
    'with P = ' + f(P10, 1) + '&Prime;.<br><span style="' + eq + '">Q = (' + f(P10, 1) + ' &minus; ' +
    f(Ia, 2) + ')&sup2; / (' + f(P10, 1) + ' &minus; ' + f(Ia, 2) + ' + ' + f(S, 2) + ') = <strong>' +
    f(Q, 2) + '&Prime;</strong></span> of runoff.');

  html += step(4, 'Runoff volume',
    '<span style="' + eq + '">Volume = Q &times; area &times; 3630 = ' + f(Q, 2) + ' &times; ' + f(area, 0) +
    ' &times; 3630 = <strong>' + f(vol.cubicFeet, 0) + ' cubic feet</strong></span> (' +
    f(vol.acreFeet, 3) + ' acre-feet). The 3630 converts acre-inches to cubic feet.');

  html += step(5, 'Time of concentration (Tc)',
    'Tc is how long runoff takes to travel the longest flow path — a property of the drainage area, not the ' +
    'cover. Here it is entered directly as <strong>' + tcPost + ' min</strong> post-development (' + tcPre +
    ' min pre-development). A shorter Tc after development means flow arrives faster, raising the peak.');

  html += step(6, 'Peak discharge (SCS unit hydrograph)',
    'The runoff depth and Tc are run through the SCS dimensionless unit hydrograph (shape factor 484) and ' +
    'convolved with the storm’s rainfall distribution to get the peak flow: post-development <strong>' +
    f(postPeak, 1) + ' cfs</strong> vs pre-development <strong>' + f(prePeak, 1) + ' cfs</strong>.');

  html += step(7, 'Detention storage to match pre-development',
    'TR-55 Chapter 6 screening estimates the storage needed to bring the ' + f(postPeak, 1) +
    ' cfs peak back down to the pre-development ' + f(prePeak, 1) + ' cfs. With a ratio r = qo/qi = ' +
    f(det.ratioQ, 2) + ', the storage fraction Vs/Vr = ' + f(det.vsVr, 3) + ', so storage &asymp; ' +
    f(det.storageCubicFeet, 0) + ' cf' + (sf !== 1 ? ' &times; ' + sf + ' safety = <strong>' +
    f(detStore, 0) + ' cf</strong>' : '') + '. (Screening only — not a routed pond design.)');

  html += step(8, 'Water Quality Volume (WQv) and the soil-restoration credit',
    'WQv is the runoff from the ' + f(wqvD, 2) + '&Prime; water-quality storm, sized from the small-storm ' +
    'coefficient <span style="' + eq + '">Rv = 0.05 + 0.009 &times; %impervious</span>.<br>' +
    '&bull; <u>Effective impervious</u>: the restored lawn counts as 0% impervious, so this ' +
    'parcel is <strong>' + f(effImp, 0) + '%</strong> effective impervious (if it were <em>not</em> restored, ' +
    'the lawn would count at ' + (cfg.waterQuality.unrestoredOpenSpacePct || 0) + '%, giving ' +
    f(effImpUn, 0) + '% and a larger requirement).<br>' +
    '&bull; <u>Required</u>: <span style="' + eq + '">Rv = 0.05 + 0.009 &times; ' + f(effImp, 0) + ' = ' +
    f(Rv, 3) + '</span>; <span style="' + eq + '">WQv = Rv &times; ' + f(wqvD, 2) + ' &times; ' + f(area, 0) +
    ' &times; 3630 = <strong>' + f(wqvReq, 0) + ' cf</strong></span> (vs ' + f(wqvReqUn, 0) +
    ' cf un-restored).<br>' +
    '&bull; <u>Restored-soil storage credit</u>: ' + cfg.topsoil.texture + ' at ' + cfg.topsoil.somPercent +
    '% organic matter holds ' + f(perInch, 3) + '&Prime;/inch, so 8&Prime; stores ' + f(storeIn, 2) +
    '&Prime;. Above the ' + f(reserve, 2) + '&Prime; WQv reserve leaves ' + f(Math.max(0, storeIn - reserve), 2) +
    '&Prime; surplus over the pervious area = <strong>' + f(infil.sqrCf, 0) + ' cf</strong>.<br>' +
    '&bull; <u>After soil storage</u>: <span style="' + eq + '">' + f(wqvReq, 0) + ' &minus; ' + f(infil.totalCf, 0) +
    ' = ' + f(wqvNeed, 0) + ' cf</span>.<br>' +
    '&bull; <u>Pretreatment credit</u> (' + f(preDefault, 1) + '%, the starting value on each scenario card; ' +
    'enter what your jurisdiction allows): <span style="' + eq + '">' + f(preDefault, 1) + '% &times; ' +
    f(wqvReq, 0) + ' = ' + f(acct.pretreatmentCf, 0) + ' cf</span>.<br>' +
    '&bull; <u>Still to treat</u>: <strong>' + f(acct.remaining, 0) + ' cf</strong> with practices designed for ' +
    'about ' + (cfg.waterQuality.tssRemovalTarget || 80) + '% total suspended solids removal.<br>' +
    '&bull; <u>Water quality peak flow</u>: runoff depth <span style="' + eq + '">Qa = ' + f(wqvD, 2) +
    ' &times; ' + f(wqP.Rv, 3) + ' = ' + f(wqP.Qa, 3) + '&Prime;</span>. Standard curve numbers under-predict ' +
    'small storms, so the curve number is back-solved from Qa: <span style="' + eq + '">CN = 1000 / (10 + 5P + ' +
    '10Q &minus; 10&radic;(Q&sup2; + 1.25QP)) = ' + f(wqP.adjustedCN, 1) + '</span>. Run through the unit ' +
    'hydrograph with the ' + tcPost + '-minute time of concentration, that gives <strong>' + f(wqP.peak, 2) +
    ' cfs</strong>, used to size diversions and swales. (The adjusted curve number is used only for this ' +
    'storm.)');

  html += step(9, 'Annual pollutant load (example: Total Suspended Solids)',
    'The Simple Method applies an event mean concentration to the model’s own runoff at the ' + wqStorm +
    ' storm, scaled to a year: <span style="' + eq + '">L = ' + cfg.waterQuality.loadFactor +
    ' &times; R &times; C &times; A</span>, where R = annual rainfall &times; Pj &times; Rv. With this ' +
    'parcel’s runoff, estimated TSS &asymp; <strong>' + f(loads.loads['TSS'], 0) + ' lb/yr</strong> ' +
    '(a comparison figure, not an exact discharge).');

  html += '<p class="hint" style="margin-top:12px">Change any assumption above and click Apply ' +
    'Assumptions to see how it moves these numbers.</p>' +
    '<div style="font-size:10px;font-style:italic;color:var(--color-muted);margin-top:6px">Sources — ' +
    'Runoff, peak flow, detention: NRCS TR-55, 2nd Ed. (1986). Water-quality volume &amp; soil-restoration ' +
    'credit: ISWMM Ch. 3-S6 / Ch. 5-S6. Pollutant loads: Simple Method (Schueler 1987).</div></div>';

  return html;
};

// ---------------------------------------------------------------------------
// Assumptions & Settings panel  (edits TR55.CONFIG)
// ---------------------------------------------------------------------------
TR55.UI._defaultConfig = null;

// Build the editable Assumptions & Settings form from CONFIG.
TR55.UI.buildAssumptionsPanel = function () {
  if (!TR55.UI._defaultConfig) {
    TR55.UI._defaultConfig = JSON.parse(JSON.stringify(TR55.CONFIG));
  }
  var c = TR55.CONFIG;
  var sr = c.soilRestoration, wq = c.waterQuality, tp = c.treePlanting;
  var us = c.unifiedSizing, top = c.topsoil, j = c.jurisdiction, rf = c.rainfall;
  var d2 = c.detentionStorageCoeff['II'], d1 = c.detentionStorageCoeff['I'];

  function num(id, val, step) {
    return '<input type="number" id="' + id + '" value="' + val + '" step="' + (step || 'any') + '" style="width:100%">';
  }
  // Small, unobtrusive source line placed below a section's controls.
  function cite(s) {
    return '<div style="font-size:10px;font-style:italic;color:var(--color-muted);margin-top:6px">' + s + '</div>';
  }

  var html = '';

  // Soil restoration
  html += '<div class="card"><h3>Soil Quality Restoration</h3>' +
    '<p class="hint" style="margin-bottom:10px">Topsoil amendment or decompaction, applied as a ' +
    'curve-number credit on the pervious (open-space) portion of a cover and scaled by that cover’s ' +
    'pervious fraction (impervious area earns none). The textbook cover CN is the baseline, and ' +
    'restoration only lowers it. With the defaults, a 1/4-acre lot on HSG B reads 75 / 70 / 67.</p>' +
    '<div class="form-row">' +
    '<div class="form-group"><label>4–8 in: pervious CN credit</label>' + num('cfg-sr-mod', sr.perviousCnCredit['4-8 in'], '1') + '</div>' +
    '<div class="form-group"><label>≥8 in: pervious CN credit</label>' + num('cfg-sr-high', sr.perviousCnCredit['8+ in'], '1') + '</div>' +
    '<div class="form-group"><label>Minimum CN floor</label>' + num('cfg-sr-min', sr.minCN, '1') + '</div>' +
    '</div>' +
    '<h4 style="margin-top:12px">Decompaction &amp; the compaction penalty</h4>' +
    '<p class="hint" style="margin-bottom:6px">Construction compacts soil and lowers its infiltration — ' +
    'like shifting to a worse soil group. <strong>Decompaction</strong> (ripping/tilling, the first step ' +
    'of soil restoration) prevents that. Set it per sub-area with the <em>“Decompacted?”</em> dropdown:</p>' +
    '<ul class="hint" style="margin:0 0 0 18px;line-height:1.7">' +
      '<li><strong>Yes</strong> — keeps the soil group you entered.</li>' +
      '<li><strong>No</strong> — effective soil group drops one level (A→B→C→D; D stays), raising the ' +
        'curve number. Impervious cover is unaffected (CN 98 at every group).</li>' +
      '<li><strong>Defaults:</strong> Conventional Post-Development = No, other scenarios = Yes. ' +
        'Editable per row.</li>' +
      '<li>Choosing a topsoil depth (Soil Restoration) auto-sets Decompacted? to Yes — decompaction is ' +
        'required before topsoil can be placed.</li>' +
      '<li>The auto-filled curve number can always be overridden.</li>' +
    '</ul>' +
    cite('Sources — Curve numbers: NRCS TR-55, 2nd Ed. (1986), Table 2-2. Soil-restoration condition ' +
      '&amp; decompaction: ISWMM Ch. 5-S6, Section H.') +
    '</div>';

  // Newly planted trees
  html += '<div class="card"><h3>Newly Planted Trees</h3>' +
    '<p class="hint" style="margin-bottom:10px">Retained runoff volume per new tree. It counts toward ' +
    'the detention storage requirement and the water-quality load; peak flow is unchanged.</p>' +
    '<div class="form-row">' +
    '<div class="form-group"><label>Deciduous (cf/tree)</label>' + num('cfg-tp-decid', tp.deciduousVolumeCf, '1') + '</div>' +
    '<div class="form-group"><label>Evergreen (cf/tree)</label>' + num('cfg-tp-ever', tp.evergreenVolumeCf, '1') + '</div>' +
    '</div>' +
    cite('Source — Simplified per-tree retained volume; see the Tree Canopy Credits tab for the methods.') +
    '</div>';

  // Water quality
  html += '<div class="card"><h3>Water Quality (pollutant loads)</h3>' +
    '<p class="hint" style="margin-bottom:10px">L (lb/yr) = ' + wq.loadFactor +
    ' &times; R &times; C &times; A. R (annual runoff) = annual rainfall &times; Pj &times; Rv, where Rv is ' +
    'the model’s own runoff ratio at the water-quality storm, so curve number, soil restoration, and ' +
    'tree retention all flow through. C is the event mean concentration and A is area.</p>' +
    '<div class="form-row">' +
    '<div class="form-group"><label>Annual rainfall (in/yr)</label>' + num('cfg-wq-rain', wq.annualRainfall, '0.1') + '</div>' +
    '<div class="form-group"><label>Fraction of storms w/ runoff (Pj)</label>' + num('cfg-wq-pj', wq.pj, '0.05') + '</div>' +
    '<div class="form-group"><label>Load factor</label>' + num('cfg-wq-lf', wq.loadFactor, '0.0001') + '</div>' +
    '</div><h4 style="margin-top:8px">Event Mean Concentrations (mg/L)</h4><div class="form-row">' +
    '<div class="form-group"><label>Total Suspended Solids</label>' + num('cfg-emc-tss', wq.emc['TSS'], '1') + '</div>' +
    '<div class="form-group"><label>Total Phosphorus</label>' + num('cfg-emc-tp', wq.emc['TP'], '0.01') + '</div>' +
    '<div class="form-group"><label>Total Nitrogen</label>' + num('cfg-emc-tn', wq.emc['TN'], '0.1') + '</div>' +
    '</div>' +
    '<div class="guidance" style="margin-top:12px"><strong>Caveat: for comparison, not exact loads.</strong> ' +
    'These pollutant loads are planning-level estimates meant to compare scenarios against one another, ' +
    'not to predict the pounds per year a site discharges. Loads apply the Simple Method ' +
    'concentrations (EMCs) to the model’s own curve-number runoff at the water-quality storm, scaled to an ' +
    'annual figure, so imperviousness, cover type, soil restoration, and tree retention all affect the ' +
    'result. Compare the scenarios to each other; don’t read the absolute pounds as exact. Use a ' +
    'dedicated water-quality model for regulatory or final-design load numbers.</div>' +
    cite('Source — Simple Method: Schueler, T. (1987), Controlling Urban Runoff. WQv storm depth: ISWMM Ch. 3-S6.') +
    '</div>';

  // Unified Sizing volumes + topsoil infiltration
  html += '<div class="card"><h3>Unified Sizing &amp; Topsoil (ISWMM)</h3>' +
    '<p class="hint" style="margin-bottom:10px">Design rainfall depths for the required volumes ' +
    '(runoff from each depth), and the topsoil that provides infiltration credit for soil restoration.</p>' +
    '<div class="form-row">' +
    '<div class="form-group"><label>Recharge depth (in)</label>' + num('cfg-us-rev', us.revDepth, '0.05') + '</div>' +
    '<div class="form-group"><label>Runoff-reduction depth (in)</label>' + num('cfg-us-rrv', us.rrvDepth, '0.05') + '</div>' +
    '<div class="form-group"><label>Water-quality depth (in)</label>' + num('cfg-us-wqv', us.wqvDepth, '0.05') + '</div>' +
    '</div><h4 style="margin-top:8px">Topsoil infiltration storage</h4><div class="form-row">' +
    '<div class="form-group"><label>Texture</label><select id="cfg-top-tex">' +
      '<option value="Silt loam"' + (top.texture === 'Silt loam' ? ' selected' : '') + '>Silt loam</option>' +
      '<option value="Silty clay loam"' + (top.texture === 'Silty clay loam' ? ' selected' : '') + '>Silty clay loam</option>' +
      '</select></div>' +
    '<div class="form-group"><label>Soil organic matter (%)</label>' + num('cfg-top-som', top.somPercent, '1') + '</div>' +
    '<div class="form-group"><label>WQv rainfall reserve (in)</label>' + num('cfg-top-dir', top.directRainfallInches, '0.05') +
      '<div class="hint">Storage used by rain landing on the restored area itself (the WQv depth); only surplus above this treats adjacent impervious run-on. ISWMM standard = 1.25&Prime;.</div></div>' +
    '</div>' +
    '<h4 style="margin-top:8px">Un-restored open space</h4><div class="form-row">' +
    '<div class="form-group" style="max-width:320px"><label>Un-restored developed lawn = this % impervious</label>' +
    num('cfg-wq-openspace', wq.unrestoredOpenSpacePct, '5') +
      '<div class="hint">ISWMM = 50. A developed lawn counts as this % impervious for the required volumes ' +
      'when not restored to ≥4&Prime; of healthy soil (0% once restored). Set 0 to disable. Natural covers are exempt.</div></div>' +
    '</div>' +
    '<p class="hint" style="margin-top:6px">Restoration depth comes from the sub-area choice ' +
    '(4–8 in &rarr; 4&Prime;, ≥8 in &rarr; 8&Prime;).</p>' +
    cite('Sources — Water-quality volume: ISWMM Ch. 3-S6. Soil-water storage: Ch. 5-S6, Table C5-S6-6 ' +
      '(p. 11). Adjacent-impervious credit: Table C5-S6-8 (p. 13). Un-restored open space (50%): ' +
      'Ch. 5-S6, Section H (p. 14–15).') +
    '</div>';

  // Jurisdiction options
  html += '<div class="card"><h3>Jurisdiction Options</h3>' +
    '<p class="hint" style="margin-bottom:10px">Defaults reproduce the standard NRCS / credit behavior. ' +
    'Adjust to match a local manual.</p>' +
    '<h4>Residential impervious area (%)</h4>' +
    '<p class="hint" style="margin-bottom:6px">Used in the Rv-based water-quality &amp; recharge volumes. ' +
    'Some manuals use higher values than the NRCS defaults shown.</p><div class="form-row">' +
    '<div class="form-group"><label>1/4-acre lot</label>' + num('cfg-imp-q', j.imperviousPct['Residential 1/4 acre (38% imp)'], '1') + '</div>' +
    '<div class="form-group"><label>1/3-acre lot</label>' + num('cfg-imp-t', j.imperviousPct['Residential 1/3 acre (30% imp)'], '1') + '</div>' +
    '<div class="form-group"><label>1/2-acre lot</label>' + num('cfg-imp-h', j.imperviousPct['Residential 1/2 acre (25% imp)'], '1') + '</div>' +
    '</div>' +
    '<h4 style="margin-top:8px">Soil-restoration curve-number model</h4><div class="form-row">' +
    '<div class="form-group" style="max-width:420px"><label>Basis</label><select id="cfg-os-basis">' +
      '<option value="credit"' + (j.openSpaceConditionBasis === 'credit' ? ' selected' : '') + '>Textbook baseline minus pervious CN credit (default)</option>' +
      '<option value="condition"' + (j.openSpaceConditionBasis === 'condition' ? ' selected' : '') + '>Condition: lot pervious soil Poor / Fair / Good by depth</option>' +
      '</select>' +
      '<div class="hint">“Condition” sets developed-lot pervious soil to Poor (none) / Fair (4–8 in) / Good (8+ in) and recombines with impervious, i.e. proposed soils are assumed poor unless restored.</div></div>' +
    '</div>' +
    cite('Sources — Impervious %: NRCS TR-55 cover descriptions. Condition basis: ISWMM Ch. 5-S6, ' +
      'Section H (p. 15).') +
    '</div>';

  // Rainfall adjustment factors
  html += '<div class="card"><h3>Rainfall Adjustment Factors</h3>' +
    '<p class="hint" style="margin-bottom:10px">Adjustments to the 24-hour design-storm rainfall. ' +
    'Leave the multipliers at 1.0 and the uplift at 0% for no change. Applied when you click Calculate.</p><div class="form-row">' +
    '<div class="form-group"><label>Blanket multiplier (all scenarios)</label>' + num('cfg-rf-climate', rf.climateFactor, '0.05') + '</div>' +
    '<div class="form-group"><label>Proposed-conditions (post-development only)</label>' + num('cfg-rf-proposed', rf.proposedFactor, '0.05') + '</div>' +
    '</div>' +
    '<p class="hint" style="margin-top:6px">The blanket multiplier scales rainfall for every scenario; ' +
    'the proposed factor adds an extra multiplier on the post-development scenarios only.</p>';

  // Per-storm climate-change uplift (%)
  var up = rf.climateUpliftPct || {};
  html += '<h4 style="margin-top:14px">Climate-change uplift (% added, per storm)</h4>' +
    '<p class="hint" style="margin-bottom:10px">Percent added to each storm’s depth on top of the blanket ' +
    'multiplier, for every scenario. Climate change raises rare, intense storms more than common ones, so these ' +
    'usually grow left-to-right. Presets are <em>illustrative starting points</em> — replace with your ' +
    'jurisdiction’s projections.</p>' +
    '<div class="form-row" style="align-items:end">' +
    '<div class="form-group" style="max-width:280px"><label>Load a preset</label>' +
    '<select id="cfg-rf-preset"><option value="">— choose —</option>' +
    Object.keys(TR55.CLIMATE_UPLIFT_PRESETS).map(function (k) {
      return '<option value="' + k + '">' + k + '</option>';
    }).join('') + '</select></div>' +
    '<div class="form-group" style="max-width:200px"><label>Or fill all with %</label>' +
    '<div style="display:flex;gap:6px">' + num('cfg-rf-fillval', 0, '1') +
    '<button class="btn btn-sm btn-outline" id="cfg-rf-fillbtn" type="button" style="white-space:nowrap">Fill all</button></div></div>' +
    '</div>' +
    '<div class="form-row">' +
    TR55.RETURN_PERIODS.map(function (period) {
      return '<div class="form-group" style="max-width:110px"><label>' + period + '</label>' +
        num('cfg-rf-up-' + period.replace('-yr', 'yr'), (up[period] || 0), '1') + '</div>';
    }).join('') +
    '</div>' +
    cite('Source — Uplift presets are illustrative, not from a single study; substitute NOAA Atlas 14 ' +
      'or state/regional downscaled projections. Design-storm depths: NOAA Atlas 14 (Iowa DNR Ch. 3).') +
    '</div>';

  // Detention coefficients
  html += '<div class="card"><h3>Detention Storage Coefficients</h3>' +
    '<p class="hint" style="margin-bottom:10px">Vs/Vr = C0 + C1&middot;r + C2&middot;r&sup2; + C3&middot;r&sup3;, r = qo/qi. ' +
    'Advanced; defaults follow TR-55.</p>' +
    '<div class="form-row"><div class="form-group" style="max-width:240px"><label>Safety factor (ISWMM = 1.15)</label>' +
    num('cfg-det-sf', c.detentionSafetyFactor, '0.05') +
    '<div class="hint">Required storage is multiplied by this and rounded to 100 cf. Set 1 to disable.</div></div></div>' +
    '<h4>Type II / III</h4><div class="form-row">' +
    '<div class="form-group"><label>C0</label>' + num('cfg-d2-c0', d2.C0) + '</div>' +
    '<div class="form-group"><label>C1</label>' + num('cfg-d2-c1', d2.C1) + '</div>' +
    '<div class="form-group"><label>C2</label>' + num('cfg-d2-c2', d2.C2) + '</div>' +
    '<div class="form-group"><label>C3</label>' + num('cfg-d2-c3', d2.C3) + '</div></div>' +
    '<h4>Type I / IA</h4><div class="form-row">' +
    '<div class="form-group"><label>C0</label>' + num('cfg-d1-c0', d1.C0) + '</div>' +
    '<div class="form-group"><label>C1</label>' + num('cfg-d1-c1', d1.C1) + '</div>' +
    '<div class="form-group"><label>C2</label>' + num('cfg-d1-c2', d1.C2) + '</div>' +
    '<div class="form-group"><label>C3</label>' + num('cfg-d1-c3', d1.C3) + '</div></div>' +
    cite('Sources — Storage-ratio coefficients: NRCS TR-55, 2nd Ed. (1986), Chapter 6. Safety factor (1.15): IDALS/ISWMM.') +
    '</div>';

  html += '<div style="display:flex;gap:10px">' +
    '<button class="btn btn-primary" id="btn-apply-assumptions">Apply Assumptions</button>' +
    '<button class="btn btn-outline" id="btn-reset-assumptions">Reset to Defaults</button></div>' +
    '<div id="assumptions-msg" class="hint" style="margin-top:8px"></div>';

  // Worked example — the full calculation chain, computed live from the current
  // assumptions so the numbers always match the engine. Wrapped so Apply can
  // re-render it in place.
  html += '<div id="worked-example">' + TR55.UI.buildWorkedExample() + '</div>';

  document.getElementById('assumptions-container').innerHTML = html;

  document.getElementById('btn-apply-assumptions').addEventListener('click', TR55.UI.applyAssumptions);

  // Climate-uplift preset + fill-all helpers (write into the % boxes only;
  // the user still clicks Apply Assumptions to commit them).
  function setUpliftBoxes(map) {
    TR55.RETURN_PERIODS.forEach(function (period) {
      var el = document.getElementById('cfg-rf-up-' + period.replace('-yr', 'yr'));
      if (el) el.value = (map[period] !== undefined ? map[period] : 0);
    });
  }
  var presetSel = document.getElementById('cfg-rf-preset');
  if (presetSel) presetSel.addEventListener('change', function () {
    var p = TR55.CLIMATE_UPLIFT_PRESETS[presetSel.value];
    if (p) setUpliftBoxes(p);
  });
  var fillBtn = document.getElementById('cfg-rf-fillbtn');
  if (fillBtn) fillBtn.addEventListener('click', function () {
    var v = parseFloat(document.getElementById('cfg-rf-fillval').value) || 0;
    var map = {};
    TR55.RETURN_PERIODS.forEach(function (period) { map[period] = v; });
    setUpliftBoxes(map);
  });

  document.getElementById('btn-reset-assumptions').addEventListener('click', function () {
    TR55.CONFIG = JSON.parse(JSON.stringify(TR55.UI._defaultConfig));
    TR55.UI.buildAssumptionsPanel();
    TR55.UI.updateAllCNs();
    document.getElementById('assumptions-msg').textContent = 'Reset to default assumptions.';
  });
};

// Copy the Assumptions form back into CONFIG.
TR55.UI.applyAssumptions = function () {
  var c = TR55.CONFIG;
  function g(id) { return parseFloat(document.getElementById(id).value); }

  c.soilRestoration.perviousCnCredit['4-8 in'] = g('cfg-sr-mod');
  c.soilRestoration.perviousCnCredit['8+ in'] = g('cfg-sr-high');
  c.soilRestoration.minCN = g('cfg-sr-min');

  c.treePlanting.deciduousVolumeCf = g('cfg-tp-decid');
  c.treePlanting.evergreenVolumeCf = g('cfg-tp-ever');

  c.waterQuality.annualRainfall = g('cfg-wq-rain');
  c.waterQuality.pj = g('cfg-wq-pj');
  c.waterQuality.loadFactor = g('cfg-wq-lf');
  c.waterQuality.unrestoredOpenSpacePct = g('cfg-wq-openspace');
  c.waterQuality.emc['TSS'] = g('cfg-emc-tss');
  c.waterQuality.emc['TP'] = g('cfg-emc-tp');
  c.waterQuality.emc['TN'] = g('cfg-emc-tn');

  c.unifiedSizing.revDepth = g('cfg-us-rev');
  c.unifiedSizing.rrvDepth = g('cfg-us-rrv');
  c.unifiedSizing.wqvDepth = g('cfg-us-wqv');
  c.topsoil.texture = document.getElementById('cfg-top-tex').value;
  c.topsoil.somPercent = g('cfg-top-som');
  c.topsoil.directRainfallInches = g('cfg-top-dir');

  c.jurisdiction.imperviousPct['Residential 1/4 acre (38% imp)'] = g('cfg-imp-q');
  c.jurisdiction.imperviousPct['Residential 1/3 acre (30% imp)'] = g('cfg-imp-t');
  c.jurisdiction.imperviousPct['Residential 1/2 acre (25% imp)'] = g('cfg-imp-h');
  c.jurisdiction.openSpaceConditionBasis = document.getElementById('cfg-os-basis').value;

  c.rainfall.climateFactor = g('cfg-rf-climate');
  c.rainfall.proposedFactor = g('cfg-rf-proposed');
  if (!c.rainfall.climateUpliftPct) c.rainfall.climateUpliftPct = {};
  TR55.RETURN_PERIODS.forEach(function (period) {
    var el = document.getElementById('cfg-rf-up-' + period.replace('-yr', 'yr'));
    if (el) c.rainfall.climateUpliftPct[period] = parseFloat(el.value) || 0;
  });

  ['II', 'III'].forEach(function (k) {
    c.detentionStorageCoeff[k] = { C0: g('cfg-d2-c0'), C1: g('cfg-d2-c1'), C2: g('cfg-d2-c2'), C3: g('cfg-d2-c3') };
  });
  ['I', 'IA'].forEach(function (k) {
    c.detentionStorageCoeff[k] = { C0: g('cfg-d1-c0'), C1: g('cfg-d1-c1'), C2: g('cfg-d1-c2'), C3: g('cfg-d1-c3') };
  });
  c.detentionSafetyFactor = g('cfg-det-sf');

  TR55.UI.updateAllCNs();
  // Refresh the worked example so it reflects the just-applied assumptions.
  var we = document.getElementById('worked-example');
  if (we) we.innerHTML = TR55.UI.buildWorkedExample();
  document.getElementById('assumptions-msg').textContent =
    'Assumptions applied. Re-run "Calculate & Compare" to update results.';
};

// ---------------------------------------------------------------------------
// Validation tests
// ---------------------------------------------------------------------------
TR55.UI.runValidation = function () {
  var container = document.getElementById('validation-results');
  var results = [];

  function check(name, actual, expected, tolerance) {
    tolerance = tolerance || 0.05;
    var pass = Math.abs(actual - expected) <= Math.abs(expected * tolerance) ||
               (expected === 0 && Math.abs(actual) <= tolerance);
    results.push({ name: name, pass: pass, actual: actual, expected: expected });
  }

  // Core SCS runoff
  check('CN=98, P=5.0" → Q≈4.76"', TR55.Engine.runoffDepth(5.0, 98), 4.76, 0.02);
  check('CN=55, P=5.0" → Q≈0.98"', TR55.Engine.runoffDepth(5.0, 55), 0.980, 0.02);
  var S3 = TR55.Engine.potentialRetention(70);
  check('CN=70, S=4.286"', S3, 4.286, 0.01);
  check('CN=70, Ia=0.857"', TR55.Engine.initialAbstraction(S3), 0.857, 0.01);
  check('CN=70, P=5.0" → Q≈2.04"', TR55.Engine.runoffDepth(5.0, 70), 2.036, 0.02);
  var cnComp = TR55.Engine.compositeCN([{ cn: 55, area: 5 }, { cn: 72, area: 15 }]);
  check('Composite CN: 5ac@55 + 15ac@72 = 67.75', cnComp, 67.75, 0.001);
  check('P=1.0" < Ia=1.64" → Q=0', TR55.Engine.runoffDepth(1.0, 55), 0, 0.001);

  // SCS Unit Hydrograph vs the routed reference model (professional stormwater report)
  if (TR55.Hydro && TR55.Hydro.computeHydrograph) {
    check('UH: West 9ac CN=70 Tc=42min P=2.60" → qp≈2.45 cfs',
      TR55.Hydro.computeHydrograph(9.0, 70, 41.9 / 60, 2.60, 'II', 1.0).peak, 2.449, 0.15);
    check('UH: East 17.7ac CN=70 Tc=12.3min P=7.13" → qp≈95 cfs',
      TR55.Hydro.computeHydrograph(17.7, 70, 12.3 / 60, 7.13, 'II', 1.0).peak, 95.25, 0.15);
  }

  // NRCS Atlas 14 MSE distributions: verify published mass-curve ordinates loaded.
  if (TR55.Hydro && TR55.Hydro.cumulativeRainfall) {
    check('MSE3 cumulative at 12 h = 0.4629', TR55.Hydro.cumulativeRainfall(12, 'MSE3'), 0.4629, 0.001);
    check('MSE4 cumulative at 12 h = 0.4686', TR55.Hydro.cumulativeRainfall(12, 'MSE4'), 0.4686, 0.001);
    check('MSE3 cumulative at 24 h = 1.000', TR55.Hydro.cumulativeRainfall(24, 'MSE3'), 1.0, 0.001);
    check('MSE4 cumulative at 24 h = 1.000', TR55.Hydro.cumulativeRainfall(24, 'MSE4'), 1.0, 0.001);
    // MSE3 is the more intense shape → higher peak than MSE4 for the same storm.
    var pkMSE3 = TR55.Hydro.computeHydrograph(17.7, 70, 12.3 / 60, 7.13, 'MSE3', 1.0).peak;
    var pkMSE4 = TR55.Hydro.computeHydrograph(17.7, 70, 12.3 / 60, 7.13, 'MSE4', 1.0).peak;
    results.push({ name: 'MSE3 peak > MSE4 peak (same storm): ' +
      pkMSE3.toFixed(1) + ' > ' + pkMSE4.toFixed(1) + ' cfs',
      pass: pkMSE3 > pkMSE4, actual: pkMSE3, expected: pkMSE4 });
  }

  // BMP: Soil Quality Restoration — pervious CN credit scaled by pervious fraction
  check('SQR Open space Good B, ≥8in (100% pervious): 61 −13 → 48',
    TR55.BMP.subareaCN('Open space — Good (grass >75%)', 'B', '8+ in').cn, 48, 0.001);
  check('SQR Residential 1/4ac B, 4–8in: 75 → 70',
    TR55.BMP.subareaCN('Residential 1/4 acre (38% imp)', 'B', '4-8 in').cn, 70, 0.001);
  check('SQR Residential 1/4ac B, ≥8in: 75 → 67',
    TR55.BMP.subareaCN('Residential 1/4 acre (38% imp)', 'B', '8+ in').cn, 67, 0.001);
  check('SQR not applied to impervious (CN stays 98)',
    TR55.BMP.subareaCN('Impervious (paved, roofs)', 'B', '8+ in').cn, 98, 0.001);

  // Jurisdiction: condition-basis CN model and impervious override default
  var _basis = TR55.CONFIG.jurisdiction.openSpaceConditionBasis;
  TR55.CONFIG.jurisdiction.openSpaceConditionBasis = 'condition';
  check('Condition basis: Res 1/4 B None → Poor → 86',
    TR55.BMP.subareaCN('Residential 1/4 acre (38% imp)', 'B', 'None').cn, 86, 0.02);
  check('Condition basis: Res 1/4 B ≥8in → Good → 75',
    TR55.BMP.subareaCN('Residential 1/4 acre (38% imp)', 'B', '8+ in').cn, 75, 0.02);
  TR55.CONFIG.jurisdiction.openSpaceConditionBasis = _basis;
  check('imperviousFor default (1/4-acre lot) = 38%',
    TR55.imperviousFor('Residential 1/4 acre (38% imp)'), 38, 0.001);

  // Water Quality: Simple Method hand calc
  // 10 ac, 50% imp → Rv=0.05+0.009*50=0.50; R=35*0.9*0.50=15.75 in;
  // TSS load = 0.2266*15.75*80*10 = 2855.16 lb/yr
  var wq = TR55.WQ.scenarioLoads({
    totalArea: 10,
    subareas: [{ coverType: 'Impervious (paved, roofs)', area: 5 },
               { coverType: 'Open space — Good (grass >75%)', area: 5 }]
  });
  check('Simple Method Rv (50% imp) = 0.50', wq.Rv, 0.50, 0.001);
  check('Simple Method TSS load ≈ 2855 lb/yr', wq.loads['TSS'], 2855.16, 0.01);

  // Water Quality (displayed method): runoff-based loads.
  // 10 ac, WQ storm Q=2.271", P=2.5" → Rv=0.9085; R=35*0.9*0.9085=28.62 in;
  // TSS = 0.2266*28.62*80*10 = 5187 lb/yr
  var wqr = TR55.WQ.runoffBasedLoads(
    { totalArea: 10 }, { periods: { '1-yr': { P: 2.5, Q: 2.271 } } }, 0, '1-yr');
  check('Runoff-based Rv (Q2.271/P2.5) ≈ 0.9085', wqr.Rv, 0.9085, 0.01);
  check('Runoff-based TSS load ≈ 5187 lb/yr', wqr.loads['TSS'], 5187, 0.02);

  // Unified Sizing required volume = Rv × depth × area. 10 ac impervious (I=100%),
  // Rv = 0.95; WQv 1.25" → 0.95 × 1.25 × 10 × 3630 ≈ 43,106 cf
  var reqWQv = TR55.WQ.requiredVolume(
    { totalArea: 10, subareas: [{ coverType: 'Impervious (paved, roofs)', area: 10, baseHSG: 'B' }] }, 1.25);
  check('Required WQv (10ac impervious, 1.25") ≈ 43,106 cf', reqWQv, 43106, 0.01);

  // Manual 3.01 example: 1 ac at 73% impervious → 3,208 cf; with un-restored open
  // space counted at 50% the effective impervious is 86.5% → 3,759 cf.
  check('Manual 3.01 example: 1 ac, 73% impervious → WQv ≈ 3,208 cf',
    TR55.WQ.runoffCoefficient(73) * 1.25 * 1 * 3630, 3208, 0.002);
  check('Manual 3.01 example: un-restored, 86.5% impervious → WQv ≈ 3,759 cf',
    TR55.WQ.runoffCoefficient(86.5) * 1.25 * 1 * 3630, 3759, 0.002);
  // Adjusted curve number (Pitt 1994): manual quick-reference table, 50% impervious → 93
  check('Adjusted curve number, 50% impervious, 1.25" storm ≈ 93 (manual table)',
    TR55.WQ.adjustedCN(1.25, 1.25 * TR55.WQ.runoffCoefficient(50)), 93, 0.01);
  // Pretreatment credit + nesting accounting
  var acctT = TR55.WQ.wqvAccounting(3000, 2400, 500, 5);
  check('WQv accounting: 3,000 − 500 infiltration − 5% pretreatment (150) = 2,350 cf',
    acctT.remaining, 2350, 0.001);
  check('WQv accounting: full RRv retained → nothing left to treat',
    TR55.WQ.wqvAccounting(3000, 2400, 2500, 5).remaining, 0, 0.001);

  // C5-S6 open-space rule: un-restored developed lawn = 50% impervious; SQR'd = 0%.
  var resLot = [{ coverType: 'Residential 1/4 acre (38% imp)', area: 1, baseHSG: 'B', restoration: 'None' }];
  check('Un-restored 1/4-ac lot: effective impervious = 38 + 50%×62 = 69%',
    TR55.WQ.wqvImperviousFraction(resLot), 69, 0.001);
  resLot[0].restoration = '4-8 in';
  check('SQR (≥4") 1/4-ac lot: effective impervious back to 38%',
    TR55.WQ.wqvImperviousFraction(resLot), 38, 0.001);
  check('Natural cover (Woods-Good) exempt from open-space rule = 0%',
    TR55.WQ.wqvImperviousFraction([{ coverType: 'Woods — Good', area: 1, baseHSG: 'B', restoration: 'None' }]), 0, 0.001);

  // Topsoil infiltration (ISWMM C5-S6). Pin the texture/SOM so the check is
  // independent of the current default. Silty clay loam 4% SOM = 0.18"/in → 8"
  // stores 1.44"; minus the 1.25" WQv reserve = 0.19" excess × 10 × 3630 ≈ 6,897 cf.
  var _topTex = TR55.CONFIG.topsoil.texture, _topSom = TR55.CONFIG.topsoil.somPercent;
  TR55.CONFIG.topsoil.texture = 'Silty clay loam';
  TR55.CONFIG.topsoil.somPercent = 4;
  var infil = TR55.WQ.infiltrationProvided(
    { totalArea: 10, subareas: [{ coverType: 'Open space — Good (grass >75%)', area: 10, baseHSG: 'B', restoration: '8+ in' }] }, 0);
  check('Topsoil surplus (10ac, 8in SQR, silty clay loam 4%) ≈ 6,897 cf', infil.totalCf, 6897, 0.01);
  // That surplus treats WQv for excess/(1.1875/12) sf of impervious ≈ 69,700 sf (1.60 ac)
  check('SQR surplus treats ≈ 69,700 sf impervious WQv (C5-S6-8)',
    TR55.WQ.imperviousAreaTreated(infil.totalCf), 69700, 0.02);
  // 4" SQR: 0.18 × 4 = 0.72" storage < 1.25" WQv reserve → no run-on credit
  var infil4 = TR55.WQ.infiltrationProvided(
    { totalArea: 10, subareas: [{ coverType: 'Open space — Good (grass >75%)', area: 10, baseHSG: 'B', restoration: '4-8 in' }] }, 0);
  check('Topsoil surplus (4in SQR below 1.25" reserve) = 0 cf', infil4.totalCf, 0, 0.001);
  // Silt loam 4% (the manual's Table C5-S6-6 texture): 8" stores 1.92" → 0.67" excess ≈ 24,321 cf
  TR55.CONFIG.topsoil.texture = 'Silt loam';
  var infilSL = TR55.WQ.infiltrationProvided(
    { totalArea: 10, subareas: [{ coverType: 'Open space — Good (grass >75%)', area: 10, baseHSG: 'B', restoration: '8+ in' }] }, 0);
  check('Topsoil surplus (10ac, 8in SQR, silt loam 4%) ≈ 24,321 cf', infilSL.totalCf, 24321, 0.01);
  TR55.CONFIG.topsoil.texture = _topTex;
  TR55.CONFIG.topsoil.somPercent = _topSom;

  // Detention: qi=10, qo=5 (r=0.5), Vr=100000 cf, Type II
  // Vs/Vr = 0.682 -1.43*0.5 +1.64*0.25 -0.804*0.125 = 0.2765 → 27,650 cf
  var det = TR55.Detention.requiredStorage(10, 5, 100000, 'II');
  check('Detention Vs/Vr (r=0.5, Type II) ≈ 0.2765', det.vsVr, 0.2765, 0.01);
  check('Detention storage ≈ 27,650 cf', det.storageCubicFeet, 27650, 0.01);
  var detNone = TR55.Detention.requiredStorage(4, 5, 100000, 'II');
  check('No detention when qi ≤ qo', detNone.storageCubicFeet, 0, 0.001);
  check('Detention ×1.15 safety factor, rounded to 100: 27,650 → 31,800',
    Math.round(det.storageCubicFeet * 1.15 / 100) * 100, 31800, 0.001);

  // Newly planted tree volume credit: 4 deciduous (10) + 2 evergreen (20) = 80 cf
  check('Tree planting credit 4 decid + 2 ever = 80 cf',
    TR55.Canopy.plantingVolumeCredit(4, 2), 80, 0.001);

  var html = '<h4>Validation Results</h4>';
  var passCount = 0;
  results.forEach(function (r) {
    if (r.pass) passCount++;
    html += '<div class="validation-result ' + (r.pass ? 'validation-pass' : 'validation-fail') + '">' +
      (r.pass ? 'PASS' : 'FAIL') + ' — ' + r.name +
      ' (got ' + r.actual.toFixed(4) + ', expected ' + r.expected.toFixed(4) + ')</div>';
  });
  html += '<p style="margin-top:12px;font-weight:600">' + passCount + '/' + results.length + ' tests passed</p>';
  container.innerHTML = html;
};

// ---------------------------------------------------------------------------
// Canopy credit calculator (unchanged)
// ---------------------------------------------------------------------------
TR55.UI.calculateCanopyCredit = function () {
  var nDecid = parseInt(document.getElementById('cc-new-deciduous').value) || 0;
  var nEver = parseInt(document.getElementById('cc-new-evergreen').value) || 0;
  var nPreserved = parseInt(document.getElementById('cc-preserved').value) || 0;
  var canopyDiam = parseFloat(document.getElementById('cc-canopy-diam').value) || 0;

  var preserved = [];
  for (var i = 0; i < nPreserved; i++) preserved.push({ canopyDiameterFt: canopyDiam });

  var impCredit = TR55.Canopy.imperviousOffset(nDecid, nEver, preserved);
  var volCredit = TR55.Canopy.volumeCredit(nPreserved, nDecid + nEver);

  var soilVol = parseFloat(document.getElementById('cc-soil-vol').value) || 0;
  var canopyArea = Math.PI * Math.pow(canopyDiam / 2, 2);
  var mids = TR55.Canopy.midsCredit({
    canopyAreaSqft: canopyArea * nPreserved,
    soilVolumeCf: soilVol, infiltrationRate: 0.5, isDeciduous: true
  });

  document.getElementById('canopy-results').innerHTML =
    '<h4>Tree Credit Results</h4>' +
    '<div style="margin:12px 0">' +
    '<span class="credit-result">Impervious Offset: ' + TR55.UI.formatNum(impCredit, 0) + ' sq ft</span>' +
    '<span class="credit-result">= ' + TR55.UI.formatNum(impCredit / 43560, 3) + ' acres</span></div>' +
    '<div style="margin:12px 0">' +
    '<span class="credit-result">Volume Credit (DC): ' + TR55.UI.formatNum(volCredit, 0) + ' cu ft</span>' +
    '<span class="credit-result">= ' + TR55.UI.formatNum(volCredit * 7.48052, 0) + ' gallons</span></div>' +
    '<div style="margin:12px 0">' +
    '<span class="credit-result">MIDS Total: ' + TR55.UI.formatNum(mids.total, 1) + ' cu ft</span>' +
    '<span class="credit-result">Infiltration: ' + TR55.UI.formatNum(mids.infiltration, 1) + '</span>' +
    '<span class="credit-result">Interception: ' + TR55.UI.formatNum(mids.interception, 2) + '</span>' +
    '<span class="credit-result">ET: ' + TR55.UI.formatNum(mids.et, 2) + '</span></div>' +
    '<p class="hint">Note: MIDS is a simplified approximation. For a Red Maple with ~1,000 cu ft of soil, ' +
    'expect ~340 cu ft total credit (~310 infiltration, ~28 transpiration, ~2.5 interception).</p>';
};
