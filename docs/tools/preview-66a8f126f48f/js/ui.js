/**
 * TR-55 BMP Comparison Calculator — UI Controller
 */
window.TR55 = window.TR55 || {};
TR55.UI = {};

// Development types with an NRCS TR-55 impervious percentage (editable on the Assumptions tab).
TR55.UI.DEV_TYPES = ['Residential 1/8 acre (65% imp)', 'Residential 1/4 acre (38% imp)',
  'Residential 1/3 acre (30% imp)', 'Residential 1/2 acre (25% imp)', 'Residential 1 acre (20% imp)',
  'Residential 2 acre (12% imp)', 'Commercial (85% imp)', 'Industrial (72% imp)'];
// Assumed values on the Assumptions tab: [CONFIG.assumed key, label, input step].
TR55.UI.ASSUMED = [['roofSf', 'Roof area per house or lot (sf)', '50'], ['downspouts', 'Downspouts per building', '1'],
  ['pctToLawn', 'Downspouts sent to lawn (%)', '5'], ['spreadWidthFt', 'Spread width per downspout (ft)', '1'],
  ['flowPathFt', 'Flow path across the lawn (ft)', '1'],
  ['streetSharePct', 'Share of developed land in streets and right-of-way (%)', '1'], ['streetPavedPct', 'Share of street right-of-way paved (%)', '1']];
// Where each assumed value comes from (lead, 2026-12-16). None has Iowa data behind it yet; each is a starting value
// set by engineering judgment for committee review, to be replaced by measurements from the plans.
TR55.UI.ASSUMED_BASIS = {
  roofSf: 'About the footprint of a one-story house with an attached two-car garage. A two-story house of the same floor area has a smaller roof. Take the roof area from the plans.',
  downspouts: 'One at each corner of a simple gable or hip roof.',
  pctToLawn: 'The two back-yard downspouts of four. Front downspouts usually discharge toward the driveway or walk.',
  spreadWidthFt: 'Width of the fan of water below a splash block on lawn at 2 to 6% slope. Judgment; measure from the grading plan.',
  flowPathFt: 'Set to the shortest flow path the disconnection limits accept, so the default is the least that earns credit.',
  streetSharePct: 'A typical share of a residential subdivision in streets. TR-55 lot percentages are commonly read to include local streets and walks; check against the plat.',
  streetPavedPct: 'For example, a 60 ft right-of-way with a 31 ft street and two 5 ft sidewalks is 68% paved; a 50 ft right-of-way with a 26 ft street and one walk is 62%.'
};
TR55.UI.devTypeLabel = function (k) {
  return k.replace(/ \(\d+% imp\)$/, '').replace(/^Residential (.*) acre$/, 'Residential, $1-acre lots')
    .replace(/^Commercial$/, 'Commercial and business').replace(/^Industrial$/, 'Industrial');
};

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
      btns.forEach(function (b) { if (b === btn) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      if (btn.dataset.tab === 'tab-guided' && TR55.Guided && TR55.Guided.refresh) TR55.Guided.refresh();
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

    var preGuide = '<details class="fold"><summary>Tips on land cover choices</summary><div class="guidance" style="margin-top:4px">' +
      'Include existing natural areas here. If the project preserves or restores existing woods or ' +
      'timber, that woodland already exists in the pre-development case, so enter it in its ' +
      'current condition (often Woods &mdash; Poor for degraded or unmanaged stands). The ' +
      'post-development scenarios then show the effect of keeping it and improving its condition ' +
      '(Poor to Fair to Good).</div></details>';

    var naturalGuide = '<details class="fold"><summary>Tips on land cover choices</summary><div class="guidance" style="margin-top:4px">' +
      '<strong>Preserved or restored natural areas:</strong> pick a Woods (Poor / Fair / Good), Meadow (use it for ' +
      'prairie) or Brush cover from the &ldquo;Natural areas&rdquo; group. Use Poor for degraded or pre-restoration, ' +
      'Good for preserved or restored. Natural covers are not counted as impervious, so they also keep the water ' +
      'quality and recharge volumes low. ' +
      'Restoration means improving the condition class (Poor to Fair to Good) relative to ' +
      'pre-development.<br>' +
      'Soil Quality Restoration: set the Soil Restoration dropdown on any pervious sub-area to ' +
      'lower its curve number (improved infiltration). Impervious cover is unaffected.<br>' +
      '<strong>Decompacted?</strong> Construction traffic compacts the soil and closes the pore space ' +
      'that lets water soak in, so an un-decompacted sub-area (<em>No</em>) is modeled one soil group ' +
      'worse, raising its curve number. Decompaction (ripping or tilling the subsoil) keeps the soil ' +
      'group you entered, and is the first step before any topsoil is placed.</div></details>';

    var sizeOpts = function (sel) {
      return TR55.TREE_SIZES.map(function (z) {
        return '<option value="' + z.key + '"' + (z.key === sel ? ' selected' : '') + '>' + z.label + '</option>';
      }).join('');
    };
    var newTreesBlock = s.ref ? '' :
      '<details class="fold fold-auto"><summary><h4>Newly Planted Trees</h4>' +
        '<span class="fold-note">optional</span></summary>' +
      '<div class="form-row">' +
        '<div class="form-group" style="flex:1"><label>New Deciduous</label>' +
          '<input type="number" id="newtree-decid-' + s.key + '" value="0" min="0" step="1"></div>' +
        '<div class="form-group tree-size-group" style="flex:1"><label>Deciduous mature size</label>' +
          '<select id="newtree-decid-size-' + s.key + '">' + sizeOpts('medium') + '</select></div>' +
        '<div class="form-group" style="flex:1"><label>New Evergreen (conifer)</label>' +
          '<input type="number" id="newtree-ever-' + s.key + '" value="0" min="0" step="1"></div>' +
        '<div class="form-group tree-size-group" style="flex:1"><label>Evergreen mature size</label>' +
          '<select id="newtree-ever-size-' + s.key + '">' + sizeOpts('medium') + '</select></div>' +
      '</div>' +
      '<div class="hint tree-hint"></div></details>' +
      TR55.UI.siteCreditsHtml(s.key) +
      '<h4 style="margin-top:16px">Practices (water quality volume)</h4>' +
      '<details class="gd-details"><summary>How the practices table works</summary>' +
        '<div class="hint practices-hint" style="margin:6px 0"></div></details>' +
      '<p class="hint pr-retains-note"></p>' +
      TR55.UI.practicesTableHtml(s.key) +
      '<button class="btn btn-sm btn-outline" data-add-practice="' + s.key + '" style="margin-top:6px">+ Add Practice</button>';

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
  container.querySelectorAll('[data-add-practice]').forEach(function (btn) {
    btn.addEventListener('click', function () { TR55.UI.addPractice(btn.dataset.addPractice); });
  });
  TR55.UI.refreshMethodText();
};

// Practices table markup (scenario cards and the guided mode share it).
TR55.UI.practicesTableHtml = function (key) {
  return '<div class="practices-wrap"><table class="practices-table" id="practices-' + key + '">' +
    '<thead><tr><th scope="col">#</th><th scope="col" style="min-width:210px">Practice type</th><th scope="col">Area draining to it (ac)</th>' +
    '<th scope="col">Impervious % of that area</th><th scope="col">Volume provided (cf)<br><span style="text-transform:none;font-weight:400">storage/treatment volume below the overflow</span></th>' +
    '<th scope="col" title="Yes: the water soaks into the ground or is reused. No: an underdrain or outlet releases the treated water. ' +
      'Stone storage below a raised underdrain counts as Yes only where infiltration tests show the native soil drains it within the drawdown time ' +
      'and the practice is not lined; enter that storage as its own row.">Retains volume?<br><span style="text-transform:none;font-weight:400">Yes = soaks in or reused. No = underdrain or outlet</span></th>' +
    '<th scope="col">Drains to</th><th scope="col"><span class="sr-only">Remove</span></th></tr></thead><tbody></tbody></table></div>';
};

// ---------------------------------------------------------------------------
// Results out of date (lead, 2026-12-11). Results are never recalculated on their
// own: after a change on the Advanced tab or the Assumptions tab, a notice near the
// Calculate & Compare button and at the top of the Results tab says to press it.
// ---------------------------------------------------------------------------
TR55.UI._hasResults = false;
TR55.UI.markStale = function () {
  if (!TR55.UI._hasResults) return;
  TR55.UI.setStale(true);
};
TR55.UI.clearStale = function () { TR55.UI.setStale(false); };
TR55.UI.setStale = function (on) {
  var n = document.getElementById('calc-stale'), r = document.getElementById('results-stale'), b = document.getElementById('btn-calculate');
  if (n) n.hidden = !on;
  if (r) r.hidden = !on;
  if (b) b.classList.toggle('is-stale', !!on);
};
TR55.UI.isStale = function () {
  var n = document.getElementById('calc-stale');
  return !!n && !n.hidden;
};

// ---------------------------------------------------------------------------
// Collapsible sections (lead, 2026-12-11). Secondary blocks are native
// <details>, collapsed by default; they open when they hold a warning or,
// for details.fold-auto, a number above zero.
// ---------------------------------------------------------------------------
// Turn each .card in `container` that starts with an h3 into <details class="card card-fold">.
// The first `openCount` cards stay open, and so do cards whose heading is in `keepOpen`.
TR55.UI.foldCards = function (container, openCount, keepOpen) {
  if (!container) return;
  keepOpen = keepOpen || [];
  var i = 0;
  Array.prototype.slice.call(container.querySelectorAll('div.card')).forEach(function (card) {
    var h = null;
    for (var k = 0; k < card.children.length; k++) {
      if (card.children[k].tagName === 'H3') { h = card.children[k]; break; }
    }
    if (!h || card.firstElementChild !== h) return;
    var d = document.createElement('details');
    d.className = card.className + ' card-fold';
    if (card.id) d.id = card.id;
    var s = document.createElement('summary');
    card.parentNode.insertBefore(d, card);
    s.appendChild(h);
    d.appendChild(s);
    while (card.firstChild) d.appendChild(card.firstChild);
    card.parentNode.removeChild(card);
    if (i < openCount || keepOpen.indexOf(h.textContent) >= 0) d.open = true;
    i++;
  });
  TR55.UI.openFoldsWithWarnings(container);
};
// Headings of the open folded cards in `container` (to keep them open on a rebuild).
TR55.UI.openFoldNames = function (container) {
  if (!container) return [];
  return Array.prototype.map.call(container.querySelectorAll('details.card-fold[open] > summary > h3'),
    function (h) { return h.textContent; });
};
TR55.UI.openFoldsWithWarnings = function (root) {
  if (!root) return;
  root.querySelectorAll('details.card-fold, details.fold').forEach(function (d) {
    if (d.querySelector('.practice-warn, input:invalid')) d.open = true;
  });
};
TR55.UI.openFilledFolds = function (root) {
  if (!root) return;
  root.querySelectorAll('details.fold-auto').forEach(function (d) {
    var filled = Array.prototype.some.call(d.querySelectorAll('input[type="number"]'), function (x) {
      return parseFloat(x.value) > 0;
    });
    if (filled) d.open = true;
  });
};

// Site design credits on a post-development scenario card: preserved trees and
// impervious disconnection (both proposed methods).
TR55.UI.siteCreditsHtml = function (key) {
  var id = function (n) { return n + '-' + key; };
  return '<details class="fold fold-auto"><summary><h4>Site design credits <span class="proposed-tag">proposed</span></h4>' +
      '<span class="fold-note">preserved trees, disconnection</span></summary>' +
    '<div class="form-row">' +
      '<div class="form-group" style="flex:1"><label for="' + id('pretree') + '">Preserved existing trees</label>' +
        '<input type="number" id="' + id('pretree') + '" value="0" min="0" step="1">' +
        '<div class="hint">Not inside a credited natural area. <a href="../../site-design/trees/#preserved-trees" target="_top">Trees</a></div></div>' +
      '<div class="form-group" style="flex:1.2"><label for="' + id('disc-imp') + '">Roofs and pavement disconnected (sf)</label>' +
        '<input type="number" id="' + id('disc-imp') + '" value="0" min="0" step="100"></div>' +
      '<div class="form-group" style="flex:1.2"><label for="' + id('disc-recv') + '">Restored soil receiving it (ac)</label>' +
        '<input type="number" id="' + id('disc-recv') + '" value="0" min="0" step="0.1"></div>' +
      '<div class="form-group" style="flex:1"><label for="' + id('disc-depth') + '">Its restored depth</label>' +
        '<select id="' + id('disc-depth') + '"><option value="8+ in">8 in or more</option><option value="4-8 in">4 to 8 in</option></select></div>' +
      '<div class="form-group" style="flex:1.2;display:flex;align-items:end"><label class="check-label" for="' + id('disc-ok') + '">' +
        '<input type="checkbox" id="' + id('disc-ok') + '" checked> Meets the disconnection limits</label></div>' +
    '</div>' +
    '<div class="hint disc-hint"></div></details>';
};

// ---------------------------------------------------------------------------
// Practices table (per post-development scenario)
// ---------------------------------------------------------------------------
TR55.UI.buildPracticeTypeOptions = function (selected) {
  var html = '';
  TR55.PRACTICE_GROUPS.forEach(function (g) {
    html += '<optgroup label="' + g + '">';
    TR55.PRACTICE_TYPES.forEach(function (t) {
      if (t.group !== g) return;
      html += '<option value="' + t.id + '"' + (t.id === selected ? ' selected' : '') +
        (t.hint ? ' title="' + t.hint + '"' : '') + '>' + t.label + '</option>';
    });
    html += '</optgroup>';
  });
  return html;
};

// Design details for a guided practice row (optional, for a submittal): footprint, storage depth, underdrain,
// infiltration rate and its source, drawdown time, pretreatment and who maintains it.
TR55.UI.PR_DETAIL = {
  underdrain: [['none', 'No underdrain'], ['yes', 'Underdrain'], ['raised', 'Underdrain with a raised outlet']],
  rateSrc: [['test', 'Field test at the practice'], ['lab', 'Soil borings or lab test'], ['survey', 'Soil survey (not tested)'], ['assumed', 'Assumed']],
  pretreat: [['forebay', 'Forebay or sediment chamber'], ['strip', 'Filter strip'], ['swale', 'Grass swale'],
    ['sump', 'Sump or modified catch basin'], ['device', 'Manufactured device'], ['other', 'Other (type it in)'], ['none', 'None needed']],
  owner: [['hoa', 'HOA or owners\u2019 association'], ['lot', 'Lot owner'], ['city', 'City'], ['dev', 'Developer until turnover'], ['other', 'Other']]
};
/** Pretreatment ahead of a practice as text: the choice, or what was typed for "Other". */
TR55.UI.pretreatLabel = function (d) {
  if (!d || !d.pretreat) return '';
  return d.pretreat === 'other' ? (d.pretreatTxt || 'Other') : TR55.UI.prDetailLabel('pretreat', d.pretreat);
};
/** True when a practice row needs a pretreatment choice and has none (pretreatment rows, rain barrels and lot rows do not). */
TR55.UI.pretreatMissing = function (r, rows) {
  if (!r || r.pretreatment || r.type === 'rwh' || r.lot || r.guidedReuse) return false;
  var d = r.detail || {};
  if (d.pretreat && (d.pretreat !== 'other' || d.pretreatTxt)) return false;
  // A pretreatment row that drains into this practice counts.
  return !(rows || []).some(function (u) { return u.pretreatment && u.drainsTo === r.index; });
};
TR55.UI.prDetailLabel = function (key, v) {
  var m = (TR55.UI.PR_DETAIL[key] || []).filter(function (x) { return x[0] === v; })[0];
  return m ? m[1] : '';
};
TR55.UI.practiceDetailHtml = function (d) {
  d = d || {};
  var num = function (cls, label, v, step, title) {
    return '<label>' + label + ' <input type="number" class="' + cls + '" min="0" step="' + step + '"' + (v > 0 ? ' value="' + v + '"' : '') +
      (title ? ' title="' + title + '"' : '') + '></label>';
  };
  var sel = function (cls, label, key, v) {
    return '<label>' + label + ' <select class="' + cls + '"><option value="">—</option>' + TR55.UI.PR_DETAIL[key].map(function (x) {
      return '<option value="' + x[0] + '"' + (x[0] === v ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label>';
  };
  var any = d.footSf > 0 || d.depthFt > 0 || d.rate > 0 || d.drawHr > 0 || d.underdrain || d.rateSrc || d.owner;
  var pre = '<div class="pr-pre-wrap"><label>Pretreatment ahead of it <select class="prd-pre"><option value="">Choose&hellip;</option>' +
    TR55.UI.PR_DETAIL.pretreat.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === d.pretreat ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') +
    '</select></label><input type="text" class="prd-pre-txt" aria-label="Pretreatment, typed in" placeholder="Pretreatment"' +
    (d.pretreatTxt ? ' value="' + String(d.pretreatTxt).replace(/"/g, '&quot;') + '"' : '') + (d.pretreat === 'other' ? '' : ' hidden') + '></div>';
  return pre + '<details class="pr-more"' + (any ? ' open' : '') + '><summary>Design details</summary><div class="pr-more-grid">' +
    num('prd-foot', 'Footprint (sf)', d.footSf, '10') +
    num('prd-depth', 'Storage depth (ft)', d.depthFt, '0.1', 'Ponding plus the void space of media and stone, as an equivalent depth of water') +
    sel('prd-ud', 'Underdrain', 'underdrain', d.underdrain) +
    num('prd-rate', 'Infiltration rate (in/hr)', d.rate, '0.01', 'Design rate of the soil below the practice') +
    sel('prd-src', 'Rate from', 'rateSrc', d.rateSrc) +
    num('prd-draw', 'Drawdown time (hr)', d.drawHr, '1', 'Leave blank to estimate from the storage depth and rate (no underdrain)') +
    sel('prd-own', 'Maintained by', 'owner', d.owner) +
    '</div></details>';
};
TR55.UI.readPracticeDetail = function (tr) {
  if (!tr.querySelector('.prd-foot')) return null;
  var n = function (c) { var v = parseFloat(tr.querySelector(c).value); return v > 0 ? v : 0; };
  var s = function (c) { return tr.querySelector(c).value || ''; };
  var d = { footSf: n('.prd-foot'), depthFt: n('.prd-depth'), underdrain: s('.prd-ud'), rate: n('.prd-rate'), rateSrc: s('.prd-src'),
    drawHr: n('.prd-draw'), pretreat: s('.prd-pre'), pretreatTxt: (tr.querySelector('.prd-pre-txt').value || '').trim(), owner: s('.prd-own') };
  for (var k in d) if (d[k]) return d;
  return null;
};

// Where the methods page explains how a practice type is credited.
TR55.UI.practiceMethodHref = function (type) {
  var t = TR55.practiceType(type) || {};
  var a = /^(wet-pond|wetland)$/.test(type) ? 'wet-pond-credit' : type === 'rwh' ? 'lot-practices' : t.pretreatment ? 'pretreatment-cap' : 'practices';
  return '../calculator-methods/#' + a;
};

// Add a practice row. `opts` (optional): { type, area, impPct, volume, retains, drainsTo, outlet, detail }
TR55.UI.addPractice = function (scenario, opts) {
  opts = opts || {};
  var tbody = document.querySelector('#practices-' + scenario + ' tbody');
  if (!tbody) return null;
  if (tbody.children.length >= 12) return null;
  var type = opts.type || 'bioretention';
  var t = TR55.practiceType(type);
  var retains = (opts.retains !== undefined) ? opts.retains : t.retains;
  var tr = document.createElement('tr');
  tr.className = 'practice-row';
  tr.innerHTML =
    '<td class="pr-num"></td>' +
    '<td><select class="pr-type">' + TR55.UI.buildPracticeTypeOptions(type) + '</select>' +
      '<a class="pr-link" href="' + t.url + '" target="_top">Manual page</a>' +
      ' <span class="hint">·</span> <a class="pr-how" href="' + TR55.UI.practiceMethodHref(type) + '" target="_top">How it is credited</a>' +
      '<div class="hint pr-type-hint"' + (t.hint ? '' : ' hidden') + '>' + (t.hint || '') + '</div>' +
      (scenario === 'gd' ? '<label class="pr-outlet-wrap" hidden>Outlet <select class="pr-outlet" data-v="' + (parseInt(opts.outlet, 10) || 0) + '"></select></label>' +
        TR55.UI.practiceDetailHtml(opts.detail) : '') +
      '</td>' +
    '<td><input type="number" class="pr-area" min="0" step="0.01" placeholder="ac"' +
      (opts.area !== undefined ? ' value="' + opts.area + '"' : '') + '></td>' +
    '<td><input type="number" class="pr-imp" min="0" max="100" step="1" placeholder="site %"' +
      (opts.impPct !== undefined && opts.impPct !== null ? ' value="' + opts.impPct + '"' : '') +
      ' title="Effective impervious % of the area draining to this practice. Leave blank to use the scenario\'s effective impervious %."></td>' +
    '<td><input type="number" class="pr-vol" min="0" step="10" placeholder="cf"' +
      (opts.volume !== undefined ? ' value="' + opts.volume + '"' : '') + '>' +
      '</td>' +
    '<td><select class="pr-retains"><option value="yes"' + (retains ? ' selected' : '') + '>Yes</option>' +
      '<option value="no"' + (!retains ? ' selected' : '') + '>No</option></select></td>' +
    '<td><select class="pr-drains"></select></td>' +
    '<td><button class="btn-remove" title="Remove">&times;</button></td>';
  tbody.appendChild(tr);
  if (opts.drainsTo !== undefined) tr.dataset.pendingDrain = String(opts.drainsTo);

  var typeSel = tr.querySelector('.pr-type');
  typeSel.addEventListener('change', function () {
    var tt = TR55.practiceType(typeSel.value);
    tr.querySelector('.pr-retains').value = tt.retains ? 'yes' : 'no';
    tr.querySelector('.pr-link').href = tt.url;
    tr.querySelector('.pr-how').setAttribute('href', TR55.UI.practiceMethodHref(typeSel.value));
    tr.querySelector('.pr-type-hint').textContent = tt.hint || '';
    tr.querySelector('.pr-type-hint').hidden = !tt.hint;
    TR55.UI.syncPretreat(tr);
  });
  var preSel = tr.querySelector('.prd-pre');
  if (preSel) preSel.addEventListener('change', function () { TR55.UI.syncPretreat(tr); });
  TR55.UI.syncPretreat(tr);
  tr.querySelector('.btn-remove').addEventListener('click', function () {
    tr.remove();
    TR55.UI.refreshPracticeRows(scenario);
  });
  TR55.UI.refreshPracticeRows(scenario);
  return tr;
};

// Renumber rows and rebuild every "Drains to" list (keeps current choices).
/** Show the pretreatment choice only where it applies, and the text box only for "Other". */
TR55.UI.syncPretreat = function (tr) {
  var wrap = tr.querySelector('.pr-pre-wrap');
  if (!wrap) return;
  var tt = TR55.practiceType(tr.querySelector('.pr-type').value) || {};
  wrap.hidden = !!tt.pretreatment || tr.querySelector('.pr-type').value === 'rwh' || tr.dataset.lot === '1';
  tr.querySelector('.prd-pre-txt').hidden = tr.querySelector('.prd-pre').value !== 'other';
};
TR55.UI.refreshPracticeRows = function (scenario) {
  var rows = document.querySelectorAll('#practices-' + scenario + ' tbody tr');
  var ids = [];
  rows.forEach(function (tr, i) {
    if (!tr.dataset.uid) tr.dataset.uid = 'p' + (++TR55.UI._practiceUid);
    ids.push(tr.dataset.uid);
    tr.querySelector('.pr-num').textContent = i + 1;
  });
  rows.forEach(function (tr, i) {
    var sel = tr.querySelector('.pr-drains');
    var cur = sel.value;
    if (tr.dataset.pendingDrain !== undefined) {
      // A preset link to a row that does not exist yet waits until it does.
      var pd = parseInt(tr.dataset.pendingDrain, 10);
      if (!(pd >= 0)) delete tr.dataset.pendingDrain;
      else if (ids[pd]) { cur = ids[pd]; delete tr.dataset.pendingDrain; }
    }
    var html = '<option value="">Nothing (leaves site)</option>';
    ids.forEach(function (uid, j) {
      if (j === i) return;
      html += '<option value="' + uid + '"' + (uid === cur ? ' selected' : '') + '>Practice ' + (j + 1) + '</option>';
    });
    sel.innerHTML = html;
  });
};
TR55.UI._practiceUid = 0;

// Read the practice rows of a scenario (rows with no area are skipped).
TR55.UI.readPractices = function (scenario) {
  var rows = Array.prototype.slice.call(document.querySelectorAll('#practices-' + scenario + ' tbody tr'));
  var uids = rows.map(function (tr) { return tr.dataset.uid; });
  var out = [], map = {};
  rows.forEach(function (tr, i) {
    var area = parseFloat(tr.querySelector('.pr-area').value);
    if (!(area > 0)) return;
    map[i] = out.length;
    var impRaw = tr.querySelector('.pr-imp').value;
    var imp = impRaw === '' ? null : Math.max(0, Math.min(100, parseFloat(impRaw)));
    out.push({
      row: i + 1,
      type: tr.querySelector('.pr-type').value,
      area: area,
      impPct: (imp === null || isNaN(imp)) ? null : imp,
      volume: Math.max(0, parseFloat(tr.querySelector('.pr-vol').value) || 0),
      retains: tr.querySelector('.pr-retains').value === 'yes',
      outlet: tr.querySelector('.pr-outlet') ? parseInt(tr.querySelector('.pr-outlet').value || tr.querySelector('.pr-outlet').dataset.v || '0', 10) || 0 : 0,
      detail: TR55.UI.readPracticeDetail(tr),
      lot: tr.dataset.lot === '1',
      _drainUid: tr.querySelector('.pr-drains').value
    });
  });
  out.forEach(function (p) {
    var j = p._drainUid ? uids.indexOf(p._drainUid) : -1;
    p.drainsTo = (j >= 0 && map[j] !== undefined) ? map[j] : -1;
    delete p._drainUid;
  });
  return out;
};

// ---------------------------------------------------------------------------
// Method choices card (Site & Scenarios tab). Values in the text come from
// CONFIG, so design values loaded from the manual show up here.
// ---------------------------------------------------------------------------
TR55.UI.buildMethodsCard = function () {
  var el = document.getElementById('methods-container');
  if (!el) return;
  var c = TR55.CONFIG, m = c.methods, us = c.unifiedSizing, wq = c.waterQuality, tp = c.treePlanting;
  var sr = c.soilRestoration.perviousCnCredit;
  var basis = c.jurisdiction.openSpaceConditionBasis || 'credit';
  var f = TR55.UI.formatNum;
  var ck = function (a, b) { return a === b ? ' checked' : ''; };
  var sf = tp.canopySf;
  var bigD = tp.deciduousIcIn / 12 * sf.large, bigC = tp.coniferIcIn / 12 * sf.large;

  var ISWEP = '<a href="../../tools/bmp-calculator/#credits" target="_top">ISWEP Stormwater BMP Comparison Calculator</a>';

  var html = '<div class="card"><h3>Methods</h3>' +
    '<p class="hint" style="margin:-4px 0 12px">Each box lists the default first: the IDALS design checklists and the ' +
    'manual (ISWMM). The second option is the method of the ISWEP Stormwater BMP Comparison Calculator this tool ' +
    'started from, kept for comparison with earlier runs or a local rule. Values are on the Assumptions &amp; Settings tab.</p>' +
    '<div class="methods-grid">';

  // 1. Recharge volume / which volume meets the WQv
  html += '<div class="method-box"><h4>Recharge and water quality volume</h4>' +
    '<label class="method-opt"><input type="radio" name="m-volume" value="iswmm"' + ck(m.volumeRule, 'iswmm') + '>' +
      '<span>ISWMM Section 3.01 <span class="method-default">(default: ISWMM 3.01)</span></span></label>' +
    '<div class="method-sub"><select id="m-revdepth">' +
      '<option value="manual"' + (m.revDepthOption !== 'local' ? ' selected' : '') + '>Recharge depth ' + us.revDepthIswmm + ' in (manual default)</option>' +
      '<option value="local"' + (m.revDepthOption === 'local' ? ' selected' : '') + '>Recharge depth ' + us.revDepthLocal + ' in (local option)</option>' +
    '</select></div>' +
    '<label class="method-opt"><input type="radio" name="m-volume" value="original"' + ck(m.volumeRule, 'original') + '>' +
      '<span>Rev ' + us.revDepth + ' in and RRv ' + us.rrvDepth + ' in (ISWEP calculator)</span></label>' +
    '<p><strong>ISWMM 3.01:</strong> the site should keep (soak in, reuse, or hold in restored soil and trees) the ' +
      'recharge volume, Rev = ' + us.revImperviousFactor + ' &times; impervious area &times; ' + us.revDepthIswmm +
      ' in. Lawns and other developed open space without at least ' + wq.sqrMinDepthIn + ' in of restored soil count as ' +
      wq.unrestoredOpenSpacePct + '% impervious. If the full Rev is kept, the water quality volume for that area is ' +
      'met. A local program may use ' + us.revDepthLocal + ' in instead. ' +
      '<strong>ISWEP calculator:</strong> both volumes use the runoff coefficient Rv, and the water quality volume is met ' +
      'only when the kept volume reaches the ' + us.rrvDepth + ' in runoff reduction volume (RRv).</p></div>';

  // 2. Soil restoration curve numbers
  html += '<div class="method-box"><h4>Soil restoration curve numbers</h4>' +
    '<label class="method-opt"><input type="radio" name="m-soil" value="condition"' + ck(basis, 'condition') + '>' +
      '<span>TR-55 condition: poor / fair / good open space <span class="method-default">(default: IDALS / ISWMM 7.03)</span></span></label>' +
    '<label class="method-opt"><input type="radio" name="m-soil" value="credit"' + ck(basis, 'credit') + '>' +
      '<span>Curve number credit (ISWEP calculator)</span></label>' +
    '<p><strong>TR-55 condition</strong> (IDALS design checklists; ' +
      '<a href="../../site-design/soil-quality-restoration/#curve-number-reduction" target="_top">7.03</a>): lawns, and the ' +
      'lawn part of a developed lot, are poor open space with no restoration, fair with 4&ndash;8 in and good with 8 in or ' +
      'more, combined with the paved part. Unrestored graded soil counts as poor, so unrestored lots get higher curve ' +
      'numbers than the TR-55 lot table. <strong>Curve number credit</strong> (from the ' + ISWEP + '): starts from the ' +
      'TR-55 curve number for the cover and takes ' + sr['4-8 in'] + ' points (4&ndash;8 in) or ' + sr['8+ in'] +
      ' points (8 in or more) off its lawn part; unrestored lawn is moved one soil group worse. It gives lower curve ' +
      'numbers. Both change runoff and peak flow, not the water quality volume.</p></div>';

  // 3. Tree credit
  html += '<div class="method-box"><h4>Tree credit</h4>' +
    '<label class="method-opt"><input type="radio" name="m-tree" value="canopy"' + ck(m.treeMethod, 'canopy') + '>' +
      '<span>Canopy interception <span class="method-default">(default: IDALS / ISWMM 7.04)</span></span></label>' +
    '<label class="method-opt"><input type="radio" name="m-tree" value="flat"' + ck(m.treeMethod, 'flat') + '>' +
      '<span>Flat credit per tree (ISWEP calculator)</span></label>' +
    '<p><strong>Canopy interception</strong> (7.04 appendix A; ' +
      '<a href="../../filtration/planters-tree-trenches/#tree-canopy-interception-credit" target="_top">manual Section 8.4</a>): ' +
      'credit = interception depth &times; mature canopy area, with ' + tp.deciduousIcIn + ' in for deciduous trees and ' +
      tp.coniferIcIn + ' in for conifers, and canopy area by mature size (small ' + f(sf.small, 0) + ' sf to large ' +
      f(sf.large, 0) + ' sf). A large deciduous tree earns about ' + f(bigD, 0) + ' cf and a large conifer about ' +
      f(bigC, 0) + ' cf. Trees anywhere on the site count, given enough soil. ' +
      '<strong>Flat credit</strong> (from the ' + ISWEP + '): ' + tp.deciduousVolumeCf + ' cf per new deciduous tree and ' +
      tp.evergreenVolumeCf + ' cf per evergreen, any size, anywhere on the site. Preserved trees earn ' +
      tp.preservedVolumeCf + ' cf each under either method (proposed).</p></div>';

  // 4. Soil storage credit
  var sc = m.soilStorageCredit || 'routed';
  html += '<div class="method-box"><h4>Soil storage credit</h4>' +
    '<label class="method-opt"><input type="radio" name="m-soilcredit" value="routed"' + ck(sc, 'routed') + '>' +
      '<span>Only for roofs and pavement routed onto restored soil <span class="method-default">(default: ISWMM 7.03)</span></span></label>' +
    '<label class="method-opt"><input type="radio" name="m-soilcredit" value="all"' + ck(sc, 'all') + '>' +
      '<span>All surplus storage on the site (ISWEP calculator)</span></label>' +
    '<p><strong>Routed</strong> (manual <a href="../../site-design/soil-quality-restoration/#soil-storage-credit-for-adjacent-impervious-area" target="_top">7.03 soil storage credit</a>; ' +
      '<a href="../../site-design/disconnection/" target="_top">disconnection method</a> <span class="proposed-tag">proposed</span>): ' +
      'restored topsoil holds water beyond the ' + c.topsoil.directRainfallInches + ' in that falls on it. That surplus is ' +
      'credited only for roofs and pavement that drain across it as sheet flow; enter them under Site design credits on ' +
      'each scenario. Surplus storage in one place cannot offset runoff that leaves the site elsewhere. ' +
      '<strong>ISWEP calculator:</strong> every restored sub-area&rsquo;s surplus counts, as if roofs and pavement drain ' +
      'onto all of it.</p>' +
    '<p class="hint">Under both options restored soil gets credit for the rain that falls on it: restored lawn counts as ' +
      'pervious instead of ' + c.waterQuality.unrestoredOpenSpacePct + '% impervious for the WQv and Rev, and its curve number ' +
      'drops for larger storms. This choice covers only the storage beyond the first ' + c.topsoil.directRainfallInches +
      ' in, which holds runoff from other surfaces (<a href="../calculator-methods/#soil-storage-routed" target="_top">example</a>).</p></div>';

  html += '</div>';

  // Pretreatment credit cap
  html += '<div class="form-row" style="align-items:center;margin-top:12px">' +
    '<div class="form-group" style="flex:0 0 auto;min-width:0;margin:0"><label for="m-pretreat-cap">Pretreatment credit cap (% of the WQv of its area)</label>' +
    '<input type="number" id="m-pretreat-cap" min="0" max="100" step="0.5" value="' + m.pretreatCapPct + '" style="max-width:120px"></div>' +
    '<div class="hint" style="flex:1;min-width:240px">Pretreatment practices in the Practices tables are credited at most ' +
      'this share of the water quality volume of their drainage area (manual Section 5.01: 10%). Sections of the manual ' +
      'disagree (2.5%, 5% or 10%); the committee is still deciding (C-060). Use what your reviewer allows.</div></div>';
  html += '</div>';
  el.innerHTML = html;

  el.querySelectorAll('input[name="m-volume"]').forEach(function (r) {
    r.addEventListener('change', function () { TR55.CONFIG.methods.volumeRule = r.value; TR55.UI.refreshMethodText(); });
  });
  document.getElementById('m-revdepth').addEventListener('change', function () {
    TR55.CONFIG.methods.revDepthOption = this.value;
    TR55.UI.refreshMethodText();
  });
  el.querySelectorAll('input[name="m-soil"]').forEach(function (r) {
    r.addEventListener('change', function () {
      TR55.CONFIG.jurisdiction.openSpaceConditionBasis = r.value;
      TR55.UI.updateAllCNs();
    });
  });
  el.querySelectorAll('input[name="m-tree"]').forEach(function (r) {
    r.addEventListener('change', function () { TR55.CONFIG.methods.treeMethod = r.value; TR55.UI.refreshMethodText(); });
  });
  el.querySelectorAll('input[name="m-soilcredit"]').forEach(function (r) {
    r.addEventListener('change', function () { TR55.CONFIG.methods.soilStorageCredit = r.value; TR55.UI.refreshMethodText(); });
  });
  document.getElementById('m-pretreat-cap').addEventListener('change', function () {
    var v = parseFloat(this.value);
    TR55.CONFIG.methods.pretreatCapPct = isNaN(v) ? 0 : Math.max(0, Math.min(100, v));
    TR55.UI.refreshMethodText();
  });
};

// Refresh the method-dependent hints and controls on the scenario cards.
TR55.UI.refreshMethodText = function () {
  var c = TR55.CONFIG, m = c.methods, tp = c.treePlanting;
  var canopy = m.treeMethod === 'canopy';
  document.querySelectorAll('.tree-size-group').forEach(function (g) { g.style.display = canopy ? '' : 'none'; });
  var treeHint = canopy
    ? 'ISWMM 7.04 canopy interception: each tree earns its interception depth (' + tp.deciduousIcIn + ' in deciduous, ' +
      tp.coniferIcIn + ' in conifer) &times; mature canopy area. Pick the size class from the manual&rsquo;s species list. ' +
      'Trees anywhere on the site count, given enough soil.'
    : 'Flat credit (ISWEP calculator): ' + tp.deciduousVolumeCf + ' cf per deciduous tree, ' + tp.evergreenVolumeCf + ' cf per evergreen. ';
  treeHint += ' The tree volume counts toward the recharge and water quality volumes and lowers detention storage and ' +
    'pollutant load; peak flow is left unchanged.';
  document.querySelectorAll('.tree-hint').forEach(function (h) { h.innerHTML = treeHint; });

  var target = m.volumeRule === 'original'
    ? 'the ' + c.unifiedSizing.rrvDepth + ' in runoff reduction volume (RRv)'
    : 'the full recharge volume (Rev)';
  var pHint = 'List the practices that treat the water quality volume (WQv). For each one enter the <strong>area that ' +
    'drains to it</strong> (for a practice downstream of another, include the upstream area too, and set the upstream ' +
    'practice to drain to it), the <strong>impervious %</strong> of that area (blank = the scenario&rsquo;s effective ' +
    'impervious %), and the <strong>volume it provides</strong>: the storage or treatment volume below its overflow. ' +
    'A practice gets credit for the smaller of its volume and the WQv of its area not already treated upstream. ' +
    '<strong>Pretreatment</strong> practices are credited at most ' + m.pretreatCapPct + '% of the WQv of their area. ' +
    'This replaces the old &ldquo;pretreatment credit %&rdquo; box: add a pretreatment row instead. ' +
    'Set <strong>Retains volume</strong> to Yes when the water soaks into the ground (no underdrain) or is reused. Set it to No when ' +
    'an underdrain or outlet releases the treated water (filter and discharge). Stone storage below a raised underdrain (internal water ' +
    'storage) soaks in only if infiltration tests show the native soil drains it within the practice&rsquo;s drawdown time and the ' +
    'practice is not lined. Enter only the storage below the underdrain outlet as its own Yes row, set to drain to the main row; otherwise ' +
    'it is No. A Yes volume also counts toward the recharge volume, and a practice that keeps ' +
    target + ' of its area meets the WQv of that area. ' +
    'Practices that receive street runoff need pretreatment for winter sand and salt (' +
    '<a href="../../planning/principles/winter/" target="_top">winter operations and low-salt design</a>).';
  document.querySelectorAll('.practices-hint').forEach(function (h) { h.innerHTML = pHint; });
  // Short note under the Practices heading (lead, 2026-12-11).
  var rNote = '<strong>Retains volume?</strong> Yes: the water soaks into the ground (no underdrain) or is reused. No: an underdrain ' +
    'or outlet releases the treated water. Stone below a raised underdrain (internal water storage) soaks in only where infiltration ' +
    'tests show the native soil drains it within the practice&rsquo;s drawdown time and the practice is not lined; enter only the storage ' +
    'below the underdrain outlet as its own Yes row. Otherwise it is No. Only Yes volume counts toward the recharge volume (Rev), and ' +
    'in a city check such as Coralville only Yes practices count as infiltration. ' +
    '<a href="../calculator-methods/#practices" target="_top">Practices method</a> &middot; ' +
    '<a href="../../filtration/bioretention/#6-bioretention-cell-design-option-internal-water-storage" target="_top">Internal water storage</a> &middot; ' +
    '<a href="../../infiltration/site-evaluation/" target="_top">Infiltration site evaluation</a>';
  document.querySelectorAll('.pr-retains-note').forEach(function (h) { h.innerHTML = rNote; });

  var dHint = (m.soilStorageCredit === 'all')
    ? 'Soil storage credit method: <strong>all surplus storage</strong>, so the disconnection entries above are not used; ' +
      'every restored sub-area&rsquo;s surplus storage is credited. Preserved trees still count.'
    : 'Disconnection (<a href="../../site-design/disconnection/" target="_top">proposed method</a>): roofs and pavement that ' +
      'drain as sheet flow across restored soil. The soil holds what its surplus storage allows (beyond the ' +
      c.topsoil.directRainfallInches + ' in of rain on it); the rest goes to the practices below. Limits: receiving slope ' +
      TR55.Manual.valueText('sqr_adjacent_max_slope_pct', 6, '%') + ' or less, sheet flow, no flow across walks or drives, ' +
      'at most ' + TR55.Manual.valueText('sd_disc_roof_max_sf_per_downspout', 1000, 'sf') + ' of roof per downspout. ' +
      'Preserved trees: ' + (c.treePlanting.preservedVolumeCf) + ' cf each (proposed flat credit).';
  document.querySelectorAll('.disc-hint').forEach(function (h) { h.innerHTML = dHint; });
  if (TR55.Guided && TR55.Guided.refresh) TR55.Guided.refresh();
};

// ---------------------------------------------------------------------------
// Sub-area management
// ---------------------------------------------------------------------------
TR55.UI.buildCoverOptions = function () {
  var html = '';
  var groupLabel = {
    'Development': 'Developed land',
    'Agricultural / Natural': 'Natural areas and farmland (preserved or restored: woods, meadow/prairie, brush)'
  };
  for (var group in TR55.COVER_GROUPS) {
    html += '<optgroup label="' + (groupLabel[group] || group) + '">';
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

// Add a land-cover sub-area row to a scenario card (up to 8 by hand; `noLimit`
// lets the guided mode load a site with several site areas).
TR55.UI.addSubarea = function (scenario, noLimit) {
  var container = document.getElementById('subareas-' + scenario);
  var count = TR55.UI.subareaCount[scenario];
  if (count >= 8 && !noLimit) return;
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
      '<select class="sa-cover" title="For preserved or restored natural areas pick Woods (Poor / Fair / Good), Meadow (use for prairie) or Brush. Natural covers are not counted as impervious in the water quality and recharge volumes.">' + TR55.UI.buildCoverOptions() + '</select>' +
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
  var result = TR55.BMP.rowCN(coverType, baseHSG, restoreLevel, decompacted);
  var effHSG = result.effHSG;
  var degraded = result.degraded;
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
    html += '<div class="form-group"><label>Length (ft)</label><input type="number" class="tc-length" value="100" min="1">' +
      '<div class="hint">Up to <span class="sheet-max-text">' + TR55.sheetFlowMaxFt() + '</span> ft (Assumptions tab); the rest counts as unpaved shallow flow.</div></div>';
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
  var TcMin = TcHours * 60, mx = TR55.sheetFlowMaxFt();
  var split = segments.some(function (s) { return s.type === 'sheet' && s.length > mx; });
  document.getElementById('tc-helper-result').innerHTML =
    'Tc = <strong>' + TcMin.toFixed(1) + ' minutes</strong> (' + TcHours.toFixed(3) + ' hours)' +
    ' &mdash; enter this value in the Tc (min) field for the appropriate scenario.' +
    (split ? '<div class="hint" style="font-weight:400">Sheet flow beyond ' + mx + ' ft was counted as unpaved shallow concentrated flow.</div>' : '');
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
  var decidSz = document.getElementById('newtree-decid-size-' + scenario);
  var everSz = document.getElementById('newtree-ever-size-' + scenario);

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
    sizeDeciduous: decidSz ? decidSz.value : 'medium',
    sizeEvergreen: everSz ? everSz.value : 'medium',
    preservedTrees: numVal('pretree-' + scenario, true),
    disconnect: document.getElementById('disc-imp-' + scenario) ? {
      impSf: numVal('disc-imp-' + scenario),
      receivingAc: numVal('disc-recv-' + scenario),
      restoration: document.getElementById('disc-depth-' + scenario).value,
      meetsLimits: document.getElementById('disc-ok-' + scenario).checked
    } : null,
    practices: TR55.UI.readPractices(scenario)
  };
  function numVal(id, isInt) {
    var el = document.getElementById(id);
    if (!el) return 0;
    var v = isInt ? parseInt(el.value, 10) : parseFloat(el.value);
    return v > 0 ? v : 0;
  }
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
    e.treeCreditCf = (!e.meta.ref && e.res) ? TR55.Canopy.scenarioTreeCredit(e.params) : 0;
  });

  var container = document.getElementById('results-container');
  container.innerHTML =
    TR55.UI.buildSummaryLine(entries) +
    TR55.UI.buildCallout(ref, posts) +
    TR55.UI.buildComparisonTable(entries, ref);

  TR55.UI.computeWQ(entries);
  var wqvEl = document.getElementById('wqv-results');
  if (wqvEl) wqvEl.innerHTML = TR55.UI.buildWQvCallout(posts) + TR55.UI.buildPracticesResults(posts);
  document.getElementById('gap-results').innerHTML = TR55.UI.buildGapSection(ref, posts);
  document.getElementById('detention-results').innerHTML = TR55.UI.buildDetentionSection(ref, posts);
  document.getElementById('wq-results').innerHTML = TR55.UI.buildWQSection(entries, ref, posts);

  // Detail tables
  var detail = '<div class="grid-3">';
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

// Screening detention storage (cf) for one scenario and storm: TR-55 Ch. 6 storage
// to bring its peak to the pre-development peak, times the safety factor, less the
// tree retention credit, rounded to 100 cf. Shared with the guided mode.
TR55.UI.detentionCf = function (e, refPeriod, rp) {
  var p = e.res.periods[rp];
  if (!p || !refPeriod) return 0;
  var sf = TR55.CONFIG.detentionSafetyFactor || 1;
  var det = TR55.Detention.requiredStorage(p.qp, refPeriod.qp, p.vol.cubicFeet, e.params.stormType);
  var netCf = Math.max(0, det.storageCubicFeet * sf - TR55.Detention.treeCreditFor(rp, e.treeCreditCf));
  return Math.round(netCf / 100) * 100;
};

// Rainfall adjustment factors, applied to each entry's params in place. For each storm:
//   depth x climateFactor x (1 + climateUpliftPct[storm]/100) x (post-dev ? proposedFactor : 1)
TR55.UI.applyRainfallFactors = function (entries) {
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
      var netCf = TR55.UI.detentionCf(e, rpd, rp);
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
        e.params.newDeciduous + ' deciduous + ' + e.params.newEvergreen + ' evergreen' +
        (e.params.preservedTrees ? ' new, ' + e.params.preservedTrees + ' preserved' : '') + ')';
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
  live.forEach(function (e) {
    if (e.treeCreditCf === undefined) e.treeCreditCf = e.meta.ref ? 0 : TR55.Canopy.scenarioTreeCredit(e.params);
  });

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
    e.sqrStorageIn = TR55.WQ.topsoilStorageIn(maxDepth);
    // Effective impervious % driving the required volumes (with the C5-S6
    // open-space rule) vs the plain hard-surface %, to explain the requirement.
    e.wqvImpPct = TR55.WQ.wqvImperviousFraction(e.params.subareas || []);
    e.baseImpPct = TR55.WQ.imperviousFraction(e.params.subareas || []);
    // Recharge volume and WQv accounting with soil restoration, trees and the
    // Practices table (ISWMM 3.01 by default; original method selectable).
    // The soil storage credit follows the method chosen (routed onto restored soil,
    // default; or all surplus storage). TR55.WQ.scenarioAccounting is shared with
    // the guided mode, so both give the same numbers.
    var sa = TR55.WQ.scenarioAccounting(e.params, e.meta.ref, e.treeCreditCf || 0);
    e.soilCredit = sa.soil;
    e.acct = sa.acct;
    e.usRev = e.acct.revRequired;
    e.revNeed = Math.max(0, e.acct.revRequired - e.acct.retainedCf);
    e.wqvAcct = e.acct;
    e.savings = sa.savings;
    e.rrvMet = e.acct.targetMet;
    e.wqvNeed = e.acct.stillNeeded;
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

// Short description of the volume method in use.
TR55.UI.volumeMethodLabel = function () {
  var c = TR55.CONFIG, us = c.unifiedSizing;
  if (c.methods.volumeRule === 'original') {
    return 'calculator&rsquo;s original method (Rev ' + us.revDepth + ' in, RRv ' + us.rrvDepth + ' in)';
  }
  return 'ISWMM 3.01 (Rev depth ' + TR55.WQ.iswmmRevDepth() + ' in' +
    (c.methods.revDepthOption === 'local' ? ', local option' : '') + ')';
};

// --- Headline: the water quality volume the practices must treat -----------
TR55.UI.buildWQvCallout = function (posts) {
  if (!posts.length) return '';
  var f = TR55.UI.formatNum;
  var c = TR55.CONFIG, us = c.unifiedSizing;
  var tss = c.waterQuality.tssRemovalTarget || 80;
  var original = c.methods.volumeRule === 'original';

  var html = '<p class="hint" style="margin-bottom:10px">The water quality volume (WQv) is the runoff the site ' +
    'should capture and treat from the ' + us.wqvDepth + '&Prime; water quality storm (about 90% of rain events are ' +
    'this size or smaller). Practices sized for it are expected to remove about ' + tss + '% of total suspended solids. ' +
    'Method: <strong>' + TR55.UI.volumeMethodLabel() + '</strong>. ' +
    (original
      ? 'The WQv is met when the volume kept on site reaches the runoff reduction volume (RRv).'
      : 'Keeping the full recharge volume (Rev) on site meets the WQv; otherwise practices must treat what is left.') +
    '</p>';

  html += '<div class="summary-callout wqv-callout">';
  posts.forEach(function (e, i) {
    var a = e.acct;
    html += (i ? '<hr class="wqv-sep">' : '') +
      '<strong style="color:' + TR55.UI.colorFor(e.meta.cls) + '">' + e.name + '</strong>: water quality ' +
      'volume <strong>' + f(a.wqvRequired, 0) + ' cf</strong> (' + f(a.effImpPct, 0) + '% effective impervious).<br>';
    var tName = original ? 'Runoff reduction volume (RRv, ' + us.rrvDepth + '&Prime;)'
                         : 'Recharge volume (Rev, ' + a.revDepth + '&Prime;)';
    html += tName + ': required ' + f(a.targetCf, 0) + ' cf, kept on site ' + f(a.retainedCf, 0) + ' cf' +
      (a.targetMet ? ' &mdash; <span class="row-diff">met</span>.'
                   : ' (' + f(a.targetCf - a.retainedCf, 0) + ' cf short).') + '<br>';
    var parts = [];
    if (a.handledBySoilTrees > 0) parts.push('soil restoration and trees ' + f(a.handledBySoilTrees, 0) + ' cf');
    if (a.treatedByPractices > 0) parts.push('practices ' + f(a.treatedByPractices, 0) + ' cf');
    if (a.metByRetention > 0) parts.push('met by keeping the full ' + a.targetLabel + ' ' + f(a.metByRetention, 0) + ' cf');
    if (a.wqvMet) {
      html += '<span class="row-diff">Water quality volume met.</span> ' + (parts.length ? 'Handled by: ' + parts.join('; ') + '.' : '');
    } else {
      html += (parts.length ? 'Handled by: ' + parts.join('; ') + '.<br>' : '') +
        '<span class="wqv-remaining">Still to treat: ' + f(a.stillNeeded, 0) + ' cf</span> with practices ' +
        'designed for about ' + tss + '% total suspended solids removal' +
        (a.practices.length ? '' : ' (no practices entered yet)') + '.';
    }
    html += TR55.UI.buildDisconnectionLine(e);
    html += TR55.UI.buildSavingsLine(e);
    a.warnings.forEach(function (w) { html += '<div class="practice-warn">' + w + '</div>'; });
    html += '<br><span class="hint">Water quality peak flow ' + f(e.wqPeak.peak, 2) + ' cfs (adjusted ' +
      'curve number ' + f(e.wqPeak.adjustedCN, 0) + '), for sizing diversions to offline practices and swales.</span>';
  });
  html += '</div>';

  html += '<div class="guidance" style="margin-top:12px"><strong>Practices that can treat the water quality ' +
    'volume</strong> (enter them in the Practices table on each scenario card; use one, or combine them in a ' +
    'treatment train):' +
    '<ul class="wqv-practices">' +
    '<li>Bioretention cells and rain gardens</li>' +
    '<li>Bioswales; grass swales as pretreatment</li>' +
    '<li>Permeable pavement</li>' +
    '<li>Infiltration trenches and basins</li>' +
    '<li>Wet ponds and constructed stormwater wetlands</li>' +
    '<li>Sand and proprietary filters</li>' +
    '<li>Green roofs</li>' +
    '</ul>' +
    'Put pretreatment ahead of them to protect the practice. ' +
    'Where the receiving water is impaired for bacteria, nitrogen or phosphorus, choose practices known ' +
    'to remove that pollutant. Size each practice using its own section of the manual. This tool ' +
    'checks volumes; it does not design the practice.</div>';
  return html;
};

// --- Impervious disconnection (soil storage credit routed onto restored soil) ---
TR55.UI.buildDisconnectionLine = function (e) {
  var sc = e.soilCredit, f = TR55.UI.formatNum;
  if (!sc || sc.method !== 'routed') return '';
  var d = sc.disc;
  if (!d) {
    var restored = (e.params.subareas || []).some(function (sa) { return sa.restoration && sa.restoration !== 'None'; });
    return restored ? '<div class="hint" style="margin-top:4px">Restored soil earns a storage credit only for roofs and ' +
      'pavement routed onto it; none entered (Site design credits on the scenario card).</div>' : '';
  }
  if (!d.meetsLimits) {
    return '<div class="practice-warn">Disconnection not credited: the &ldquo;meets the disconnection limits&rdquo; box is not ticked.</div>';
  }
  return '<div class="hint" style="margin-top:4px">Disconnection <span class="proposed-tag">proposed</span>: ' +
    f(d.impSf, 0) + ' sf of roofs and pavement onto ' + f(d.receivingAc, 2) + ' ac of restored soil (' +
    f(d.excessIn, 2) + ' in surplus storage; it can take up to ' + f(d.maxImpSf, 0) + ' sf). Held in the soil: ' +
    f(d.heldWqvCf, 0) + ' cf of WQv and ' + f(d.heldRevCf, 0) + ' cf of Rev' +
    (d.fullyTreated ? ' (fully treated).' : ' (partly treated; the rest goes to practices).') + '</div>';
};

// --- What site design saved (soil restoration and trees vs none) -----------
TR55.UI.buildSavingsLine = function (e) {
  var sv = e.savings;
  if (!sv) return '';
  var f = TR55.UI.formatNum;
  var hasSD = sv.wqvSaved > 0.5 || sv.revSaved > 0.5 || sv.practiceSaved > 0.5;
  if (!hasSD) {
    return '<div class="savings-box"><strong>What site design saved:</strong> nothing yet. Soil quality ' +
      'restoration and new trees would lower these volumes.</div>';
  }
  var parts = [];
  parts.push('WQv ' + f(sv.wqvSaved, 0) + ' cf lower (' + f(sv.wqvSavedPct, 0) + '%)');
  parts.push('Rev ' + f(sv.revSaved, 0) + ' cf lower (' + f(sv.revSavedPct, 0) + '%)');
  var prac = sv.practiceNeedWith <= 0 && sv.practiceNeedWithout > 0
    ? 'practices need to provide <strong>' + f(sv.practiceSaved, 0) + ' cf less</strong> (none needed)'
    : 'practices need to provide <strong>' + f(sv.practiceSaved, 0) + ' cf less</strong> (' +
      f(sv.practiceSavedPct, 0) + '% smaller: ' + f(sv.practiceNeedWith, 0) + ' instead of ' +
      f(sv.practiceNeedWithout, 0) + ' cf)';
  return '<div class="savings-box"><strong>What site design saved</strong> (soil quality restoration and new trees, ' +
    'compared with the same layout without them): ' + parts.join('; ') + '; ' + prac + '. ' +
    'Preserved woods, meadow and prairie also keep these volumes low, because natural covers are not counted as ' +
    'impervious.</div>';
};

// --- Per-practice table for each post-development scenario -----------------
// Note for rain barrel rows; '' for other practices.
TR55.UI.rwhMethodNote = function (r) {
  return r.type === 'rwh' ? 'Rain barrels (proposed): credited volume is the volume entered.' : '';
};

TR55.UI.buildPracticesResults = function (posts) {
  var f = TR55.UI.formatNum;
  var m = TR55.CONFIG.methods;
  var any = posts.some(function (e) { return e.acct && e.acct.practices.length; });
  var html = '<h4 style="margin-top:16px">Practices: how much of the water quality volume each one treats</h4>';
  if (!any) {
    return html + '<p class="hint">No practices entered. Add rows in the Practices table on each post-development ' +
      'scenario card to account for the water quality volume.</p>';
  }
  html += '<p class="hint" style="margin-bottom:6px">Credited = the smaller of the volume provided and the WQv of its ' +
    'area not already treated upstream; pretreatment is capped at ' + m.pretreatCapPct + '% of the WQv of its area ' +
    '(manual 5.01; under committee review, C-060). The note for practices below ' + m.minTreatmentPct + '% comes from ' +
    'the IDALS spreadsheets&rsquo; minimum-treatment rule, which is pending committee review (C-062).</p>';
  posts.forEach(function (e) {
    var rows = e.acct ? e.acct.practices : [];
    if (!rows.length) return;
    var tName = e.acct.targetLabel;
    html += '<div style="margin-top:10px;font-weight:700;color:' + TR55.UI.colorFor(e.meta.cls) + '">' + e.name + '</div>' +
      '<div style="overflow-x:auto"><table class="results-table"><tr><th>#</th><th class="td-left">Practice</th>' +
      '<th>Area (ac)</th><th>Impervious</th><th>WQv of its area (cf)</th><th>Treated upstream (cf)</th>' +
      '<th>Volume provided (cf)</th><th>Credited (cf)</th><th>Share of its WQv</th><th>Kept, counts to ' + tName + ' (cf)</th>' +
      '<th class="td-left">Notes</th></tr>';
    rows.forEach(function (r) {
      var notes = [];
      if (r.drainsTo >= 0) notes.push('Drains to practice ' + rows[r.drainsTo].row + '.');
      if (r.capped) notes.push('Pretreatment: credit capped at ' + m.pretreatCapPct + '% of its WQv.');
      if (r.targetMet && TR55.CONFIG.methods.revMeetsWqv) notes.push('Keeps the full ' + tName + ' of its area, so the WQv of its area is met.');
      var rwhNote = TR55.UI.rwhMethodNote(r);
      if (rwhNote) notes.push(rwhNote);
      if (r.belowMin) notes.push('Treats less than ' + m.minTreatmentPct + '% of its WQv. The IDALS spreadsheets give ' +
        'no credit below this. Whether this earns credit is a local decision; check local codes.');
      html += '<tr><td>' + r.row + '</td><td class="td-left"><a href="' + r.url + '" target="_top">' + r.label + '</a></td>' +
        '<td>' + f(r.area, 2) + '</td><td>' + f(r.impPct, 0) + '%</td><td>' + f(r.wqv, 0) + '</td>' +
        '<td>' + f(r.upstreamTreated, 0) + '</td><td>' + f(r.volume, 0) + '</td>' +
        '<td class="' + (r.treated > 0 ? 'row-diff' : '') + '">' + f(r.treated, 0) + '</td>' +
        '<td' + (r.belowMin ? ' class="row-diff-neg"' : '') + '>' + f(r.pctTreated, 0) + '%</td>' +
        '<td>' + (r.retains ? f(r.retained, 0) : '<span class="hint">no</span>') + '</td>' +
        '<td class="td-left" style="font-size:12px">' + notes.join(' ') + '</td></tr>';
    });
    html += '<tr><td></td><td class="td-left"><strong>Total</strong></td><td colspan="5"></td>' +
      '<td><strong>' + f(e.acct.practicesTreatedRaw, 0) + '</strong></td><td></td>' +
      '<td><strong>' + f(e.acct.practicesRetainedCf, 0) + '</strong></td><td></td></tr>';
    html += '</table></div>';
  });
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
  var original = TR55.CONFIG.methods.volumeRule === 'original';
  var f0 = function (n) { return TR55.UI.formatNum(n, 0); };
  var html = '<h4>Recharge and water quality volumes (ISWMM Unified Sizing)</h4>' +
    '<p class="hint" style="margin-bottom:10px">Method: <strong>' + TR55.UI.volumeMethodLabel() + '</strong>. ' +
    (original
      ? 'Recharge (Rev) = runoff from ' + us.revDepth + '&Prime; and runoff reduction (RRv) = runoff from ' + us.rrvDepth +
        '&Prime;, both with the small-storm runoff coefficient Rv. Keeping the full RRv meets the WQv. '
      : 'Rev = ' + us.revImperviousFactor + ' &times; effective impervious area &times; ' + TR55.WQ.iswmmRevDepth() +
        '&Prime;. If the volume kept on site (restored soil, trees and practices that soak in or reuse water) reaches ' +
        'the Rev, the WQv is met. ') +
    'WQv = Rv &times; ' + us.wqvDepth + '&Prime; &times; area, with Rv = ' + cfg.rvIntercept + ' + ' + cfg.rvSlope +
    ' &times; %impervious. Soil quality restoration helps two ways: it <strong>lowers the required volumes</strong> ' +
    '(a developed lawn counts as ' + (cfg.unrestoredOpenSpacePct || 0) + '% impervious unless restored to at least ' +
    cfg.sqrMinDepthIn + '&Prime;), and restored-soil storage above the ' + TR55.CONFIG.topsoil.directRainfallInches +
    '&Prime; WQv rainfall <strong>holds run-on from nearby pavement and roofs</strong>.</p>' +
    '<div style="overflow-x:auto"><table class="results-table"><tr>' +
    '<th>Scenario</th><th>Rev required (cf)</th>' + (original ? '<th>RRv required (cf)</th>' : '') +
    '<th>Kept: soil and trees (cf)</th><th>Kept: practices (cf)</th><th>' + (original ? 'RRv' : 'Rev') + ' met?</th>' +
    '<th>WQv required (cf)</th><th>WQv by soil and trees (cf)</th><th>WQv by practices (cf)</th>' +
    '<th>WQv still needed (cf)</th></tr>';
  posts.forEach(function (e) {
    var a = e.acct;
    html += '<tr><td style="color:' + TR55.UI.colorFor(e.meta.cls) + '">' + e.name + '</td>' +
      '<td>' + f0(a.revRequired) + '</td>' + (original ? '<td>' + f0(a.rrvRequired) + '</td>' : '') +
      '<td>' + f0(a.soilTreesCf) + '</td><td>' + f0(a.practicesRetainedCf) + '</td>' +
      '<td class="' + (a.targetMet ? 'row-diff' : 'row-diff-neg') + '">' + (a.targetMet ? 'Yes' : 'No') + '</td>' +
      '<td>' + f0(a.wqvRequired) + '</td><td>' + f0(a.handledBySoilTrees) + '</td>' +
      '<td>' + f0(a.treatedByPractices) + '</td>' +
      '<td class="' + (a.wqvMet ? 'row-diff' : 'row-diff-neg') + '">' +
        (a.wqvMet ? '0 <span class="hint">(met' + (a.targetMet && TR55.CONFIG.methods.revMeetsWqv ? ', ' + a.targetLabel + ' kept' : '') + ')</span>' : f0(a.stillNeeded)) +
      '</td></tr>';
  });
  html += '</table></div>' +
    '<p class="hint" style="margin-top:4px">Required volumes are for the proposed development, so the ' +
    'pre-development condition is not listed here. Green means met.</p>';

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
      ', ' + t.somPercent + '% organic matter, about ' + fmt(capIn, 2) +
      '&Prime; per inch of topsoil; profile totals as in ISWMM Table C5-S6-6/8). ' + crNotes.join('; ') + '.</p>';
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

  html += '<details class="fold"><summary><h4>Estimated annual pollutant loads</h4><span class="fold-note">Simple Method, planning level</span></summary>' +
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
  html += '</details>';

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
  // Chart.js loads from a CDN. Without it (offline, blocked), skip the charts;
  // every number is still in the tables.
  if (typeof window.Chart === 'undefined') {
    document.querySelectorAll('.chart-container').forEach(function (c) {
      if (!c.querySelector('.chart-missing')) {
        var d = document.createElement('div');
        d.className = 'chart-missing';
        d.textContent = 'Chart not shown: the charting library could not load (it needs an internet connection). The tables have every number.';
        c.appendChild(d);
      }
      var cv = c.querySelector('canvas'); if (cv) cv.style.display = 'none';
      c.style.height = 'auto';
    });
    return;
  }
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
  var posts = live.filter(function (e) { return !e.meta.ref && e.acct; });
  if (wqvCanvas && posts.length) {
    var pick = function (k) { return posts.map(function (e) { return Math.round(e.acct[k]); }); };
    TR55.UI.charts.wqv = new Chart(wqvCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: posts.map(function (e) { return e.name; }),
        datasets: [
          { label: 'Soil restoration and trees', data: pick('handledBySoilTrees'),
            backgroundColor: 'rgba(46,133,64,0.75)', borderColor: '#2E8540', borderWidth: 1 },
          { label: 'Practices', data: pick('treatedByPractices'),
            backgroundColor: 'rgba(0,173,239,0.75)', borderColor: '#00ADEF', borderWidth: 1 },
          // Shown only when the Rev-meets-WQv rule is on (off for now, lead 2026-12-21).
          TR55.CONFIG.methods.revMeetsWqv ? { label: 'Met by keeping the full recharge volume', data: pick('metByRetention'),
            backgroundColor: 'rgba(42,62,146,0.35)', borderColor: '#2A3E92', borderWidth: 1 } : null,
          { label: 'Still to treat', data: pick('stillNeeded'),
            backgroundColor: 'rgba(217,72,15,0.75)', borderColor: '#D9480F', borderWidth: 1 }
        ].filter(Boolean)
      },
      options: {
        responsive: true, maintainAspectRatio: false, indexAxis: 'y',
        scales: { x: { stacked: true, beginAtZero: true, title: { display: true, text: 'cubic feet' } },
                  y: { stacked: true } },
        plugins: { legend: { position: 'top' },
                   title: { display: true, text: 'Water quality volume: how it is handled (cubic feet)' } }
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
  var storeIn = TR55.WQ.topsoilStorageIn(8);
  var reserve = cfg.topsoil.directRainfallInches;
  var infil = TR55.WQ.infiltrationProvided({ totalArea: area, subareas: subs }, 0);
  var wqvNeed = Math.max(0, wqvReq - infil.totalCf);
  var acct = TR55.WQ.siteAccounting({ totalArea: area, subareas: subs }, infil.totalCf, []);
  var revOriginal = cfg.methods.volumeRule === 'original';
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
    'coefficient <span style="' + eq + '">Rv = ' + cfg.waterQuality.rvIntercept + ' + ' + cfg.waterQuality.rvSlope + ' &times; %impervious</span>.<br>' +
    '&bull; <u>Effective impervious</u>: the restored lawn counts as 0% impervious, so this ' +
    'parcel is <strong>' + f(effImp, 0) + '%</strong> effective impervious (if it were <em>not</em> restored, ' +
    'the lawn would count at ' + (cfg.waterQuality.unrestoredOpenSpacePct || 0) + '%, giving ' +
    f(effImpUn, 0) + '% and a larger requirement).<br>' +
    '&bull; <u>Required</u>: <span style="' + eq + '">Rv = ' + cfg.waterQuality.rvIntercept + ' + ' + cfg.waterQuality.rvSlope + ' &times; ' + f(effImp, 0) + ' = ' +
    f(Rv, 3) + '</span>; <span style="' + eq + '">WQv = Rv &times; ' + f(wqvD, 2) + ' &times; ' + f(area, 0) +
    ' &times; 3630 = <strong>' + f(wqvReq, 0) + ' cf</strong></span> (vs ' + f(wqvReqUn, 0) +
    ' cf un-restored).<br>' +
    '&bull; <u>Restored-soil storage credit</u>: ' + cfg.topsoil.texture + ' at ' + cfg.topsoil.somPercent +
    '% organic matter holds about ' + f(perInch, 2) + '&Prime;/inch; 8&Prime; stores ' + f(storeIn, 2) +
    '&Prime; (<a href="../../site-design/soil-quality-restoration/#table-3-7-1-2" target="_top">Table 3.7.1-2</a>, from unrounded per-inch values). Above the ' + f(reserve, 2) + '&Prime; WQv reserve leaves ' + f(Math.max(0, storeIn - reserve), 2) +
    '&Prime; surplus over the pervious area = <strong>' + f(infil.sqrCf, 0) + ' cf</strong>.<br>' +
    '&bull; <u>After soil storage</u>: <span style="' + eq + '">' + f(wqvReq, 0) + ' &minus; ' + f(infil.totalCf, 0) +
    ' = ' + f(wqvNeed, 0) + ' cf</span>.<br>' +
    (revOriginal
      ? '&bull; <u>Runoff reduction volume</u> (original method): <span style="' + eq + '">RRv = ' + f(Rv, 3) + ' &times; ' +
        cfg.unifiedSizing.rrvDepth + ' &times; ' + f(area, 0) + ' &times; 3630 = ' + f(acct.rrvRequired, 0) + ' cf</span>. '
      : '&bull; <u>Recharge volume</u> (ISWMM 3.01): <span style="' + eq + '">Rev = ' + cfg.unifiedSizing.revImperviousFactor +
        ' &times; ' + f(effImp, 0) + '% &times; ' + f(area, 0) + ' ac &times; 43,560 &times; ' + acct.revDepth + '/12 = ' +
        f(acct.revRequired, 0) + ' cf</span>. ') +
    'The restored soil keeps ' + f(acct.retainedCf, 0) + ' cf, so the ' + acct.targetLabel + ' is ' +
    (acct.targetMet ? (TR55.CONFIG.methods.revMeetsWqv ? '<strong>met, and the WQv is met</strong>.' : '<strong>met</strong>.') : 'not met; practices must treat the rest of the WQv.') + '<br>' +
    '&bull; <u>Still to treat</u>: <strong>' + f(acct.stillNeeded, 0) + ' cf</strong> with practices designed for ' +
    'about ' + (cfg.waterQuality.tssRemovalTarget || 80) + '% total suspended solids removal. Enter them in the ' +
    'Practices table; pretreatment rows earn at most ' + cfg.methods.pretreatCapPct + '% of the WQv of their area.<br>' +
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

  var html = TR55.UI.buildHydrologyBasisCard() + TR55.UI.buildManualValuesCard() + TR55.UI.buildOpenIssuesCard();

  // Soil restoration
  html += '<div class="card"><h3>Soil Quality Restoration</h3>' +
    '<p class="hint" style="margin-bottom:10px">These credits are used only by the curve number credit method ' +
    '(ISWEP calculator), the alternative on the Methods card: a credit on the pervious (open-space) part of a cover, ' +
    'scaled by its pervious fraction, so a 1/4-acre lot on HSG B reads 75 / 70 / 67. The default TR-55 condition ' +
    'method (IDALS / ISWMM 7.03) uses poor, fair and good open space curve numbers instead (86 / 80 / 75 for the ' +
    'same lot).</p>' +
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
    'the water quality and recharge volumes, the detention storage and the pollutant load; peak flow is unchanged. ' +
    'Flat credit per tree (ISWEP calculator, the alternative method):</p>' +
    '<div class="form-row">' +
    '<div class="form-group"><label>Deciduous (cf/tree)</label>' + num('cfg-tp-decid', tp.deciduousVolumeCf, '1') + '</div>' +
    '<div class="form-group"><label>Evergreen (cf/tree)</label>' + num('cfg-tp-ever', tp.evergreenVolumeCf, '1') + '</div>' +
    '</div>' +
    '<h4 style="margin-top:8px">Canopy interception method (default: IDALS / ISWMM 7.04)</h4>' +
    '<p class="hint" style="margin-bottom:6px">Credit per tree = interception depth &divide; 12 &times; mature canopy area, ' +
    'for trees anywhere on the site.</p>' +
    '<div class="form-row">' +
    '<div class="form-group"><label>Deciduous interception (in)</label>' + num('cfg-tp-icd', tp.deciduousIcIn, '0.01') + '</div>' +
    '<div class="form-group"><label>Conifer interception (in)</label>' + num('cfg-tp-icc', tp.coniferIcIn, '0.01') + '</div>' +
    '<div class="form-group"><label>Canopy, small (sf)</label>' + num('cfg-tp-cs', tp.canopySf.small, '10') + '</div>' +
    '<div class="form-group"><label>Canopy, medium (sf)</label>' + num('cfg-tp-cm', tp.canopySf.medium, '10') + '</div>' +
    '<div class="form-group"><label>Canopy, medium-large (sf)</label>' + num('cfg-tp-cml', tp.canopySf.mlarge, '10') + '</div>' +
    '<div class="form-group"><label>Canopy, large (sf)</label>' + num('cfg-tp-cl', tp.canopySf.large, '10') + '</div>' +
    '</div>' +
    cite('Sources — Flat volume: ISWEP Stormwater BMP Comparison Calculator. Canopy interception: ' +
      'ISWMM 7.04 appendix A (2024), adapted from the Minnesota Stormwater Manual.') +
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
    '<div class="form-group"><label>Water-quality depth (in)</label>' + num('cfg-us-wqv', us.wqvDepth, '0.05') + '</div>' +
    '<div class="form-group"><label>Rv intercept a</label>' + num('cfg-wq-rva', wq.rvIntercept, '0.001') + '</div>' +
    '<div class="form-group"><label>Rv slope b (per % impervious)</label>' + num('cfg-wq-rvb', wq.rvSlope, '0.0001') + '</div>' +
    '</div><h4 style="margin-top:8px">Recharge volume, ISWMM 3.01 method</h4><div class="form-row">' +
    '<div class="form-group"><label>Recharge depth, manual (in)</label>' + num('cfg-us-reviswmm', us.revDepthIswmm, '0.05') + '</div>' +
    '<div class="form-group"><label>Recharge depth, local option (in)</label>' + num('cfg-us-revlocal', us.revDepthLocal, '0.05') + '</div>' +
    '<div class="form-group"><label>Impervious factor</label>' + num('cfg-us-revf', us.revImperviousFactor, '0.01') + '</div>' +
    '</div><h4 style="margin-top:8px">Calculator&rsquo;s original method</h4><div class="form-row">' +
    '<div class="form-group"><label>Recharge depth (in)</label>' + num('cfg-us-rev', us.revDepth, '0.05') + '</div>' +
    '<div class="form-group"><label>Runoff-reduction depth (in)</label>' + num('cfg-us-rrv', us.rrvDepth, '0.05') + '</div>' +
    '</div><h4 style="margin-top:8px">Topsoil infiltration storage</h4><div class="form-row">' +
    '<div class="form-group"><label>Texture</label><select id="cfg-top-tex">' +
      '<option value="Silt loam"' + (top.texture === 'Silt loam' ? ' selected' : '') + '>Silt loam</option>' +
      '<option value="Silty clay loam"' + (top.texture === 'Silty clay loam' ? ' selected' : '') + '>Silty clay loam</option>' +
      '</select></div>' +
    '<div class="form-group"><label>Soil organic matter (%)</label>' + num('cfg-top-som', top.somPercent, '1') + '</div>' +
    '<div class="form-group"><label>WQv rainfall reserve (in)</label>' + num('cfg-top-dir', top.directRainfallInches, '0.05') +
      '<div class="hint">Storage used by rain landing on the restored area itself (the WQv depth). Only storage above this can hold runoff from roofs and pavement, and by default only where they drain onto the restored soil (soil storage credit, Methods card). ISWMM standard = 1.25&Prime;.</div></div>' +
    '</div>' +
    '<h4 style="margin-top:8px">Un-restored open space</h4><div class="form-row">' +
    '<div class="form-group" style="max-width:320px"><label>Un-restored developed lawn = this % impervious</label>' +
    num('cfg-wq-openspace', wq.unrestoredOpenSpacePct, '5') +
      '<div class="hint">ISWMM = 50. A developed lawn counts as this % impervious for the required volumes ' +
      'when not restored to the minimum depth (0% once restored). Set 0 to disable. Natural covers are exempt.</div></div>' +
    '<div class="form-group" style="max-width:240px"><label>Minimum restoration depth (in)</label>' +
    num('cfg-wq-sqrmin', wq.sqrMinDepthIn, '1') + '</div>' +
    '</div>' +
    '<h4 style="margin-top:8px">Practices</h4><div class="form-row">' +
    '<div class="form-group" style="max-width:320px"><label>Minimum share of its WQv a practice should treat (%)</label>' +
    num('cfg-m-mintreat', c.methods.minTreatmentPct, '1') +
    '<div class="hint">IDALS spreadsheet rule (no credit below this), pending committee review (C-062). The tool only ' +
    'adds a note; it still credits the volume. The pretreatment credit cap is set on the Site &amp; Scenarios tab.</div></div>' +
    '</div>' +
    '<p class="hint" style="margin-top:6px">Restoration depth comes from the sub-area choice ' +
    '(4–8 in &rarr; 4&Prime;, ≥8 in &rarr; 8&Prime;).</p>' +
    cite('Sources — Water-quality volume: ISWMM Ch. 3-S6. Soil-water storage: Ch. 5-S6, Table C5-S6-6 ' +
      '(p. 11). Adjacent-impervious credit: Table C5-S6-8 (p. 13). Un-restored open space (50%): ' +
      'Ch. 5-S6, Section H (p. 14–15).') +
    '</div>';

  // Jurisdiction options
  html += '<div class="card"><h3>Jurisdiction Options</h3>' +
    '<p class="hint" style="margin-bottom:10px">Defaults are the NRCS TR-55 values. ' +
    'Adjust to match a local manual.</p>' +
    '<h4>Impervious area by development type (%)</h4>' +
    '<p class="hint" style="margin-bottom:6px">NRCS TR-55 values by default. Used in the water quality and recharge ' +
    'volumes, and by the Guided design tab to fill in roofs and pavement. Change them to match local data.</p><div class="form-row">' +
    TR55.UI.DEV_TYPES.map(function (k, i) {
      return '<div class="form-group"><label for="cfg-imp-' + i + '">' + TR55.UI.devTypeLabel(k) + '</label>' +
        num('cfg-imp-' + i, j.imperviousPct[k], '1') + '</div>';
    }).join('') +
    '</div>' +
    '<p class="hint" style="margin-top:8px">The soil-restoration curve-number method (TR-55 condition, the default, or ' +
    'curve number credit) is chosen on the Methods card.</p>' +
    cite('Sources — Impervious %: NRCS TR-55 cover descriptions. Condition basis: ISWMM Ch. 5-S6, ' +
      'Section H (p. 15).') +
    '</div>';

  // Time of concentration: sheet flow limit (lead's decision 2026-12-10: 100 ft default, user override).
  var sfReg = TR55.Manual.valueText('sheet_flow_max_ft', 100, 'ft');
  html += '<div class="card"><h3>Time of concentration</h3><div class="form-row">' +
    '<div class="form-group" style="max-width:240px"><label for="cfg-hy-sheetmax">Longest sheet flow (ft)</label>' +
    num('cfg-hy-sheetmax', TR55.sheetFlowMaxFt(), '10') + '</div></div>' +
    '<p class="hint">Sheet flow beyond this length counts as unpaved shallow concentrated flow, in the Advanced Tc helper ' +
    'and the Guided walk-throughs. The default is the manual&rsquo;s ' + sfReg + ' (register <code>sheet_flow_max_ft</code>, ' +
    'proposed; from 2.03 and the Engineering Technical Documents, whose template uses 50 ft for developed lawn). ' +
    'TR-55 allows up to 300 ft. Later NRCS guidance and many state manuals use 100 ft, because on developed sites ' +
    'sheet flow rarely stays sheet flow that far before it gathers in rills, gutters and swales. A long sheet flow length gives ' +
    'a long Tc and a low peak flow, which is not conservative. Enter a longer length only with site evidence, such as a ' +
    'long, even, graded slope; the tool uses 300 ft at most.</p>' +
    cite('Sources &mdash; ISWMM 2.03; Engineering Technical Documents; NRCS TR-55 (1986) Chapter 3; NRCS NEH 630 Chapter 15.') +
    '</div>';

  // Assumed values for the guided walk-throughs (no Iowa data yet)
  var as = c.assumed || {};
  html += '<div class="card"><h3>Assumed values (no Iowa data yet)</h3>' +
    '<p class="hint" style="margin-bottom:10px">Starting values for the Guided design tab: the street right-of-way and roof area ' +
    'per lot that split residential lots into roofs, streets, and drives, walks and parking (TR-55 does not say whether its lot ' +
    'percentages include streets; they are commonly read to include local streets and walks), and the disconnection ' +
    'walk-through. ' +
    'Each can also be changed in the walk-through.</p><div class="form-row">' +
    TR55.UI.ASSUMED.map(function (x) {
      return '<div class="form-group"><label for="cfg-as-' + x[0] + '" title="' + (TR55.UI.ASSUMED_BASIS[x[0]] || '') + '">' + x[1] + '</label>' + num('cfg-as-' + x[0], as[x[0]], x[2]) + '</div>';
    }).join('') + '</div>' +
    '<details class="gd-more"><summary>Where these values come from</summary><p class="hint">None of these has Iowa data behind it yet. ' +
      'Each is a starting value set by engineering judgment for committee review; replace it with the number from the plans.</p><ul class="hint">' +
      TR55.UI.ASSUMED.map(function (x) { return '<li><strong>' + x[1] + ':</strong> ' + (TR55.UI.ASSUMED_BASIS[x[0]] || '') + '</li>'; }).join('') +
      '</ul><p class="hint"><a href="../calculator-methods/#assumptions" target="_top">Assumptions table</a></p></details>' +
    '<h4 style="margin-top:14px">Practices the developer builds on lots <span class="proposed-tag">proposed</span></h4>' +
    '<div class="form-row"><div class="form-group" style="max-width:320px"><label for="cfg-lp-barrel">Rain barrel credit, share of barrel volume (%)</label>' +
    num('cfg-lp-barrel', (c.lotPractices || {}).barrelCreditPct !== undefined ? c.lotPractices.barrelCreditPct : 50, '5') + '</div></div>' +
    '<p class="hint">Assumed value for committee review. Only barrels with a slow drain to lawn or a planting bed get credit; this share ' +
    'allows for barrels that are full or removed when it rains. The credit is still capped at the WQv of the roof the barrels drain. ' +
    '<a href="../calculator-methods/#lot-practices" target="_top">Lot practices method</a></p></div>';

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
    'Advanced. Type II / III defaults are the manual&rsquo;s values (register <code>db_vsvr_a</code> to <code>db_vsvr_d</code>, 9.02); ' +
    'TR-55 Chapter 6 prints 0.682 for C0 and the calculator uses the manual&rsquo;s 0.683. Type I / IA follow TR-55.</p>' +
    '<div class="form-row"><div class="form-group" style="max-width:240px"><label>Safety factor (ISWMM = 1.15)</label>' +
    num('cfg-det-sf', c.detentionSafetyFactor, '0.05') +
    '<div class="hint">Required storage is multiplied by this and rounded to 100 cf. Set 1 to disable.</div></div>' +
    '<div class="form-group" style="max-width:280px"><label>Tree credit on storage up to the storm of (yr)</label>' +
    '<select id="cfg-det-treeyr">' + [0, 2, 5, 10, 25, 50, 100].map(function (y) {
      return '<option value="' + y + '"' + (y === (c.treeCreditDetentionMaxYr || 0) ? ' selected' : '') + '>' + (y ? y + '-yr' : 'Every storm') + '</option>'; }).join('') + '</select>' +
    '<div class="hint">Proposed: 50-yr (lead 2026-12-15). No tree credit on detention storage in larger storms.</div></div>' +
    '<div class="form-group" style="max-width:280px"><label>Practice retention on storage up to the storm of (yr)</label>' +
    '<select id="cfg-det-pracyr">' + [0, 2, 5, 10, 25, 50, 100].map(function (y) {
      return '<option value="' + y + '"' + (y === (c.practiceCreditDetentionMaxYr || 0) ? ' selected' : '') + '>' + (y ? y + '-yr' : 'No storm') + '</option>'; }).join('') + '</select>' +
    '<div class="hint">Proposed: 10-yr (lead 2026-12-15). Only practices that soak in or reuse water.</div></div>' +
    '<div class="form-group" style="max-width:300px;display:flex;flex-direction:column;justify-content:center"><label class="check-label" for="cfg-cpv-site">' +
    '<input type="checkbox" id="cfg-cpv-site"' + (c.cpvSiteStorageCredit !== false ? ' checked' : '') + '> Channel protection: count tree and disconnection storage</label>' +
    '<div class="hint">Proposed (lead 2026-12-15). Tree interception and the WQv held in restored soil reduce the 1-year runoff to hold.</div></div></div>' +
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
    cite('Sources — Storage-ratio coefficients: ISWMM 9.02 (Type II / III) and NRCS TR-55, 2nd Ed. (1986), Chapter 6 (Type I / IA). Safety factor (1.15): IDALS/ISWMM.') +
    '</div>';

  html += '<div style="display:flex;gap:10px">' +
    '<button class="btn btn-primary" id="btn-apply-assumptions">Apply Assumptions</button>' +
    '<button class="btn btn-outline" id="btn-reset-assumptions">Reset to Defaults</button></div>' +
    '<div id="assumptions-msg" class="hint" style="margin-top:8px"></div>';

  // Worked example — the full calculation chain, computed live from the current
  // assumptions so the numbers always match the engine. Wrapped so Apply can
  // re-render it in place.
  html += '<div id="worked-example">' + TR55.UI.buildWorkedExample() + '</div>';

  // Long tab: the first card stays open, the rest are collapsed (cards the user opened stay open on a rebuild).
  var ac = document.getElementById('assumptions-container');
  var keepOpen = TR55.UI.openFoldNames(ac);
  ac.innerHTML = html;
  TR55.UI.foldCards(ac, keepOpen.length ? 0 : 1, keepOpen.length ? keepOpen : null);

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
    TR55.UI.buildMethodsCard();
    TR55.UI.refreshMethodText();
    TR55.UI.syncCanopyTab();
    TR55.UI.updateAllCNs();
    TR55.UI.showTcMin();
    document.getElementById('assumptions-msg').textContent = 'Reset to default assumptions.';
    TR55.UI.markStale();
  });
};

// Show the per-tree flat volumes on the Tree Canopy Credits tab.
TR55.UI.syncCanopyTab = function () {
  var tp = TR55.CONFIG.treePlanting;
  var cd = document.getElementById('canopy-decid-cf');
  var ce = document.getElementById('canopy-ever-cf');
  if (cd) cd.textContent = tp.deciduousVolumeCf;
  if (ce) ce.textContent = tp.evergreenVolumeCf;
};

// Card listing the manual values behind rainfall, Tc, time step, detention and soil storage,
// with their sources (lead's decisions, 2026-12-10).
TR55.UI.buildHydrologyBasisCard = function () {
  var c = TR55.CONFIG, h = c.hydrology || {}, t = c.topsoil, f = TR55.UI.formatNum;
  var reg = function (id) {
    return '<a href="' + TR55.Manual.REGISTER_URL + '#' + id + '" target="_top"><code>' + id + '</code></a>';
  };
  var rainRows = TR55.RETURN_PERIODS.map(function (rp) {
    var id = TR55.IOWA_RAINFALL_IDS[rp];
    return rp + ' ' + f(TR55.IOWA_RAINFALL[rp], 2) + ' in' + (id ? ' (' + reg(id) + ')' : '');
  }).join(', ');
  var d2 = c.detentionStorageCoeff['II'];
  var som = Math.max(1, Math.min(8, Math.round(t.somPercent)));
  var rows = [
    ['Built-in central Iowa rainfall (24-hour)', rainRows,
      'Manual: Iowa design rainfall (2.02 Table C3-S2-3, NOAA Atlas 14). The register has no 5-, 25-, 50-, 200- or ' +
      '500-year central Iowa value, so those are the calculator&rsquo;s (NOAA Atlas 14 Vol. 8, central Iowa point).'],
    ['Minimum time of concentration', TR55.tcMinMin() + ' min',
      'Register ' + reg('tc_min_min') + ' (Engineering Technical Documents; 2.03 uses 6 min; C-011). Applied to every Tc box and walk-through.'],
    ['Longest sheet flow', '<span class="sheet-max-text">' + TR55.sheetFlowMaxFt() + '</span> ft; longer sheet flow counts as unpaved shallow flow',
      'Register ' + reg('sheet_flow_max_ft') + ' (proposed; 2.03 and the Engineering Technical Documents). TR-55 allows up to 300 ft. ' +
      'Change it on the &ldquo;Time of concentration&rdquo; card below. Used by the Advanced Tc helper and the walk-throughs.'],
    ['Hydrograph time step', f(h.timeStepSmallMin, 0) + ' min for drainage areas under ' + f(h.smallAreaAc, 0) + ' ac; ' +
      'otherwise 1 to ' + f(h.timeStepLargeMin, 0) + ' min, no more than 0.29 Tc',
      'Register ' + reg('time_step_small_min') + ' and ' + reg('time_step_large_min') + ' (3.01 and 9.03; Estimating detention storage). C-032.'],
    ['Detention storage curve constant (Type II)', f(d2.C0, 3),
      'Register ' + reg('db_vsvr_a') + ' (9.02). TR-55 Chapter 6 prints 0.682; the calculator follows the manual. ' +
      'The difference is about 0.1% of the runoff volume.'],
    ['Soil storage of a restored profile', f(TR55.WQ.topsoilStorageIn(8), 2) + ' in for 8 in of ' + t.texture.toLowerCase() +
      ' at ' + som + '% organic matter (' + f(TR55.WQ.topsoilStorageIn(4), 2) + ' in for 4 in)',
      'Manual: Soil quality restoration Table 3.7.1-2 (7.03 Table C5-S6-6), profile totals from unrounded per-inch values ' +
      '(2.22 in, not 0.28 &times; 8 = 2.24 in, at 5%). Used for the soil storage credit, disconnection and the step 3 text.']
  ];
  var html = '<div class="card"><h3>Hydrology values from the manual</h3>' +
    '<p class="hint" style="margin-bottom:10px">Values the calculator uses for rainfall, time of concentration, time step, ' +
    'detention and soil storage, and where each comes from. See also ' +
    '<a href="../calculator-methods/" target="_top">Calculator methods and equations</a>.</p>' +
    '<div style="overflow-x:auto"><table class="results-table" id="hydrology-basis"><tr><th>Item</th><th class="td-left">Value used</th>' +
    '<th class="td-left">Source</th></tr>';
  rows.forEach(function (r) {
    html += '<tr><td style="min-width:140px">' + r[0] + '</td><td class="td-left">' + r[1] + '</td><td class="td-left">' + r[2] + '</td></tr>';
  });
  return html + '</table></div></div>';
};

// Show the minimum Tc (register tc_min_min) wherever the page names it.
TR55.UI.showTcMin = function () {
  var v = TR55.tcMinMin();
  document.querySelectorAll('.tc-min-text').forEach(function (el) { el.textContent = v; });
  var sm = TR55.sheetFlowMaxFt();
  document.querySelectorAll('.sheet-max-text').forEach(function (el) { el.textContent = sm; });
  ['gd-tc-pre', 'gd-tc-post'].forEach(function (id) { var el = document.getElementById(id); if (el) el.min = v; });
};

// Card listing the values taken from the manual's design values register.
TR55.UI.buildManualValuesCard = function () {
  var M = TR55.Manual;
  var html = '<div class="card"><h3>Values from the manual&rsquo;s design values register</h3>';
  var ids = M ? Object.keys(M.applied || {}) : [];
  if (!ids.length) {
    return html + '<p class="hint">The calculator is using its built-in values. The manual&rsquo;s design values ' +
      'register could not be loaded; this happens when the calculator is opened as a file instead of from the ' +
      'manual&rsquo;s website.</p></div>';
  }
  var conflicts = ids.filter(function (id) { return M.applied[id].status === 'conflict'; });
  html += '<p class="hint" style="margin-bottom:10px">These values were loaded from the manual&rsquo;s ' +
    '<a href="' + M.REGISTER_URL + '" target="_top">design values register</a> when the page opened, so the calculator ' +
    'and the manual&rsquo;s text use the same numbers. ' + conflicts.length + ' of ' + ids.length + ' are ' +
    '<strong>still under committee review</strong> because sections of the manual disagree; the value shown is a ' +
    'placeholder until the committee decides. You can still change any value below for a what-if run.</p>' +
    '<div style="overflow-x:auto"><table class="results-table"><tr><th>Value</th><th class="td-left">Used for</th>' +
    '<th>Manual value</th><th>Built-in value</th><th class="td-left">Status</th></tr>';
  TR55.Manual.MAP.forEach(function (m) {
    var a = M.applied[m.id];
    if (!a) return;
    var cls = a.status === 'conflict' ? 'status-conflict' : (a.status === 'proposed' ? 'status-proposed' : 'status-adopted');
    html += '<tr><td><a href="' + M.REGISTER_URL + '#' + a.id + '" target="_top"><code>' + a.id + '</code></a></td>' +
      '<td class="td-left">' + a.use + '</td>' +
      '<td>' + a.value + (a.units ? ' ' + a.units : '') + '</td>' +
      '<td>' + (a.builtIn === undefined ? '&mdash;' : a.builtIn) + '</td>' +
      '<td class="td-left"><span class="status-flag ' + cls + '">' + TR55.Manual.statusLabel(a) + '</span></td></tr>';
  });
  html += '</table></div></div>';
  return html;
};

// The lead's table of open water quality volume issues (from WQv-Open-Issues.md, updated).
TR55.UI.buildOpenIssuesCard = function () {
  var c = TR55.CONFIG, us = c.unifiedSizing, m = c.methods;
  var rows = [
    ['Single rain gauge', 'The ' + us.wqvDepth + ' in water quality storm comes from one central Iowa rain gauge, with data through 2006. A statewide re-analysis is recommended.',
      'Uses ' + us.wqvDepth + ' in from the design values register. If the committee adopts a new depth there, the calculator picks it up.'],
    ['90% or 98% of storms', 'Most sections say the water quality storm covers about 90% of rain events; Section 9.12 says 98%.',
      'Describes it as about 90%. The depth, not the percentage, drives the numbers.'],
    ['Required or expected removal', 'Section 1.04 says 80% total suspended solids removal is <em>required</em> for NPDES projects; Section 3.01 says it is <em>expected</em>.',
      'Says practices are designed for about 80% removal; it does not test compliance.'],
    ['Pretreatment credit share', 'Sections give 2.5%, 5% or up to 10% of the water quality volume.',
      'Pretreatment is a row in the Practices table, credited at most ' + m.pretreatCapPct + '% of the WQv of its area (5.01). The cap is editable on the Site &amp; Scenarios tab.'],
    ['Minimum treatment (30%)', 'Section 9.12 (in editing braces) and 7.04 say a practice must treat at least 30% of its WQv to earn credit; the IDALS spreadsheets apply it differently.',
      'Flags practices below ' + m.minTreatmentPct + '% with a note, but still credits their volume.'],
    ['Infiltrate or treat', 'A local design-standards template says the water quality volume must be <em>infiltrated</em>; the manual says <em>treated</em>.',
      'Follows the manual (treated). Where infiltration is required, count only soil restoration, trees and practices set to &ldquo;retains volume&rdquo;.'],
    ['Which volume satisfies the water quality volume', 'Section 3.01 says keeping the full recharge volume (' + us.revImperviousFactor + ' &times; impervious area &times; ' + us.revDepthIswmm + ' in) meets the WQv; 1.04 lets a local program use ' + us.revDepthLocal + ' in. The calculator originally used a ' + us.rrvDepth + ' in runoff reduction volume.',
      'Follows ISWMM 3.01 by default: keeping the full recharge volume meets the WQv (' + us.revDepthLocal + ' in local option available). The calculator&rsquo;s original method (Rev ' + us.revDepth + ' in, RRv ' + us.rrvDepth + ' in) can be chosen on the Site &amp; Scenarios tab.']
  ];
  var html = '<div class="card"><h3>Water quality volume: open issues in the manual</h3>' +
    '<p class="hint" style="margin-bottom:10px">Unresolved points in the manual&rsquo;s water quality volume guidance, ' +
    'for the committee and reviewers, and how this tool handles each one.</p>' +
    '<div style="overflow-x:auto"><table class="results-table"><tr><th>Issue</th><th class="td-left">What the manual says</th>' +
    '<th class="td-left">How the tool handles it</th></tr>';
  rows.forEach(function (r) {
    html += '<tr><td style="min-width:140px">' + r[0] + '</td><td class="td-left">' + r[1] + '</td><td class="td-left">' + r[2] + '</td></tr>';
  });
  html += '</table></div>' +
    '<div style="font-size:10px;font-style:italic;color:var(--color-muted);margin-top:6px">Sources — ISWMM Section 3.01 ' +
    'Unified Sizing Criteria (2019), 1.04 (2024), 3.02 (partly updated 2023), 5.01 (2024), 7.04 (2024), 9.12 (2019). ' +
    'See the <a href="../../reference/contradictions/" target="_top">contradictions register</a>.</div></div>';
  return html;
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
  c.treePlanting.deciduousIcIn = g('cfg-tp-icd');
  c.treePlanting.coniferIcIn = g('cfg-tp-icc');
  c.treePlanting.canopySf = { small: g('cfg-tp-cs'), medium: g('cfg-tp-cm'), mlarge: g('cfg-tp-cml'), large: g('cfg-tp-cl') };
  c.waterQuality.rvIntercept = g('cfg-wq-rva');
  c.waterQuality.rvSlope = g('cfg-wq-rvb');
  c.waterQuality.sqrMinDepthIn = g('cfg-wq-sqrmin');
  c.unifiedSizing.revDepthIswmm = g('cfg-us-reviswmm');
  c.unifiedSizing.revDepthLocal = g('cfg-us-revlocal');
  c.unifiedSizing.revImperviousFactor = g('cfg-us-revf');
  c.methods.minTreatmentPct = g('cfg-m-mintreat');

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
  c.waterQuality.wqvPrecip = c.unifiedSizing.wqvDepth;
  c.topsoil.texture = document.getElementById('cfg-top-tex').value;
  c.topsoil.somPercent = g('cfg-top-som');
  c.topsoil.directRainfallInches = g('cfg-top-dir');

  TR55.UI.DEV_TYPES.forEach(function (k, i) { c.jurisdiction.imperviousPct[k] = g('cfg-imp-' + i); });
  if (!c.assumed) c.assumed = {};
  TR55.UI.ASSUMED.forEach(function (x) { var v = g('cfg-as-' + x[0]); if (v >= 0) c.assumed[x[0]] = v; });
  if (!c.lotPractices) c.lotPractices = {};
  var lpB = g('cfg-lp-barrel');
  if (lpB >= 0) c.lotPractices.barrelCreditPct = Math.min(100, lpB);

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
  if (document.getElementById('cfg-det-treeyr')) c.treeCreditDetentionMaxYr = parseInt(document.getElementById('cfg-det-treeyr').value, 10) || 0;
  if (document.getElementById('cfg-det-pracyr')) c.practiceCreditDetentionMaxYr = parseInt(document.getElementById('cfg-det-pracyr').value, 10) || 0;
  if (document.getElementById('cfg-cpv-site')) c.cpvSiteStorageCredit = document.getElementById('cfg-cpv-site').checked;
  var sfMax = g('cfg-hy-sheetmax');
  if (sfMax > 0) c.hydrology.sheetFlowMaxFt = Math.min(sfMax, TR55.SHEET_FLOW_TR55_MAX_FT);
  var sfEl = document.getElementById('cfg-hy-sheetmax');
  if (sfEl) sfEl.value = TR55.sheetFlowMaxFt();
  TR55.UI.showTcMin();

  TR55.UI.updateAllCNs();
  TR55.UI.buildMethodsCard();
  TR55.UI.refreshMethodText();
  TR55.UI.syncCanopyTab();
  if (TR55.Guided && TR55.Guided.refresh) TR55.Guided.refresh();
  // Refresh the worked example so it reflects the just-applied assumptions.
  var we = document.getElementById('worked-example');
  if (we) {
    var weOpen = !!we.querySelector('details[open]');
    we.innerHTML = TR55.UI.buildWorkedExample();
    TR55.UI.foldCards(we, weOpen ? 1 : 0);
  }
  document.getElementById('assumptions-msg').textContent =
    'Assumptions applied. Press Calculate & Compare on the Advanced tab to update the results.';
  TR55.UI.markStale();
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

  // ===================== Manual values for rainfall, Tc and time step (2026-12-10) =====
  var regV = function (id, fb) {
    var it = TR55.Manual.values && TR55.Manual.values[id];
    var v = it ? parseFloat(it.value) : NaN;
    return isFinite(v) ? v : fb;
  };
  // (a) Built-in central Iowa rainfall = the register's central Iowa values.
  var rainFb = { '1-yr': 2.67, '2-yr': 3.08, '10-yr': 4.46, '100-yr': 7.12 };
  Object.keys(TR55.IOWA_RAINFALL_IDS).forEach(function (rp) {
    var id = TR55.IOWA_RAINFALL_IDS[rp];
    check('(a) Built-in central Iowa ' + rp + ' rainfall = register ' + id + ' (' + regV(id, rainFb[rp]) + ' in)',
      TR55.IOWA_RAINFALL[rp], regV(id, rainFb[rp]), 1e-9);
  });
  results.push({ name: '(a) Return periods the register does not have keep the calculator\'s values (5-yr 3.81, 25-yr 5.53, 50-yr 6.40, 200-yr 7.95, 500-yr 9.29 in)',
    pass: TR55.IOWA_RAINFALL['5-yr'] === 3.81 && TR55.IOWA_RAINFALL['25-yr'] === 5.53 && TR55.IOWA_RAINFALL['50-yr'] === 6.40 &&
      TR55.IOWA_RAINFALL['200-yr'] === 7.95 && TR55.IOWA_RAINFALL['500-yr'] === 9.29 && TR55.DEFAULT_RAINFALL === TR55.IOWA_RAINFALL,
    actual: TR55.IOWA_RAINFALL['5-yr'], expected: 3.81 });
  // (b) Minimum Tc = the register's tc_min_min (5 min) in the engine and the Tc helper.
  var tcReg = regV('tc_min_min', 5);
  check('(b) Minimum Tc is the register value tc_min_min (' + tcReg + ' min)', TR55.tcMinMin(), tcReg, 1e-9);
  check('(b) Scenario with a 3 min Tc entered runs at the ' + tcReg + ' min minimum',
    TR55.Engine.calculateScenario({ subareas: [{ cn: 80, area: 5 }], totalArea: 5, tcOverride: 3 / 60, stormType: 'II',
      rainfall: { '10-yr': 4.46 } }).Tc * 60, tcReg, 1e-9);
  check('(b) Tc helper: 50 ft of paved shallow flow (0.4 min) gives the ' + tcReg + ' min minimum',
    TR55.Engine.timeOfConcentration([{ type: 'shallow', length: 50, slope: 0.02, isPaved: true }]) * 60, tcReg, 1e-9);
  // (c) Time step: 1 min under 10 ac (3.01), the earlier rule otherwise.
  check('(c) Time step for a 9.9 ac drainage area with Tc 30 min = ' + regV('time_step_small_min', 1) + ' min',
    TR55.Hydro.timeStep(9.9, 0.5), regV('time_step_small_min', 1), 1e-9);
  check('(c) Time step for a 10 ac drainage area with Tc 30 min = 2 min', TR55.Hydro.timeStep(10, 0.5), 2, 1e-9);
  check('(c) Time step for a 40 ac drainage area with Tc 5 min = 1 min (no more than 0.29 Tc)', TR55.Hydro.timeStep(40, 5 / 60), 1, 1e-9);
  check('(c) Hydrograph for 5 ac uses the 1 min step', TR55.Hydro.computeHydrograph(5, 80, 10 / 60, 4.46, 'II', 1.0).D, 1, 1e-9);
  var tPerf = Date.now();
  for (var iPerf = 0; iPerf < 9; iPerf++) TR55.Hydro.computeHydrograph(9.9, 80, 5 / 60, 9.29, 'II', 1.0);
  tPerf = Date.now() - tPerf;
  results.push({ name: '(c) Nine 1-minute storms on a 9.9 ac area run in under 300 ms (' + tPerf + ' ms)',
    pass: tPerf < 300, actual: tPerf, expected: 300 });

  // BMP: Soil Quality Restoration — pervious CN credit scaled by pervious fraction
  // (ISWEP curve number credit method, pinned; the default is the TR-55 condition method).
  var _basis0 = TR55.CONFIG.jurisdiction.openSpaceConditionBasis;
  TR55.CONFIG.jurisdiction.openSpaceConditionBasis = 'credit';
  check('SQR, curve number credit (ISWEP): Open space Good B, ≥8in (100% pervious): 61 −13 → 48',
    TR55.BMP.subareaCN('Open space — Good (grass >75%)', 'B', '8+ in').cn, 48, 0.001);
  check('SQR, curve number credit (ISWEP): Residential 1/4ac B, 4–8in: 75 → 70',
    TR55.BMP.subareaCN('Residential 1/4 acre (38% imp)', 'B', '4-8 in').cn, 70, 0.001);
  check('SQR, curve number credit (ISWEP): Residential 1/4ac B, ≥8in: 75 → 67',
    TR55.BMP.subareaCN('Residential 1/4 acre (38% imp)', 'B', '8+ in').cn, 67, 0.001);
  check('SQR not applied to impervious (CN stays 98)',
    TR55.BMP.subareaCN('Impervious (paved, roofs)', 'B', '8+ in').cn, 98, 0.001);
  TR55.CONFIG.jurisdiction.openSpaceConditionBasis = _basis0;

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
  check('Original method (legacy accounting): 3,000 − 500 infiltration − 5% pretreatment (150) = 2,350 cf',
    acctT.remaining, 2350, 0.001);
  check('Original method (legacy accounting): full RRv retained → nothing left to treat',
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
  // Pinned to the TR-55 coefficients (the manual's register lists a = 0.683).
  var _detII = TR55.CONFIG.detentionStorageCoeff['II'];
  TR55.CONFIG.detentionStorageCoeff['II'] = { C0: 0.682, C1: -1.43, C2: 1.64, C3: -0.804 };
  var det = TR55.Detention.requiredStorage(10, 5, 100000, 'II');
  check('Detention Vs/Vr (r=0.5, Type II) ≈ 0.2765', det.vsVr, 0.2765, 0.01);
  check('Detention storage ≈ 27,650 cf', det.storageCubicFeet, 27650, 0.01);
  var detNone = TR55.Detention.requiredStorage(4, 5, 100000, 'II');
  check('No detention when qi ≤ qo', detNone.storageCubicFeet, 0, 0.001);
  check('Detention ×1.15 safety factor, rounded to 100: 27,650 → 31,800',
    Math.round(det.storageCubicFeet * 1.15 / 100) * 100, 31800, 0.001);
  TR55.CONFIG.detentionStorageCoeff['II'] = _detII;
  // (d) The calculator follows the manual's constant (0.683, register db_vsvr_a), not TR-55's printed 0.682.
  var regA = TR55.Manual.values && TR55.Manual.values.db_vsvr_a ? parseFloat(TR55.Manual.values.db_vsvr_a.value) : 0.683;
  check('(d) Detention constant (Type II) is the manual value ' + regA + ' (TR-55 prints 0.682)',
    TR55.UI._defaultConfig ? TR55.UI._defaultConfig.detentionStorageCoeff['II'].C0 : TR55.CONFIG.detentionStorageCoeff['II'].C0, regA, 1e-9);
  check('(d) Detention Vs/Vr with the manual constant (r = 0.5) = 0.683 − 0.715 + 0.41 − 0.1005 = 0.2775',
    TR55.Detention.requiredStorage(10, 5, 100000, 'II').vsVr, regA - 1.43 * 0.5 + 1.64 * 0.25 - 0.804 * 0.125, 1e-9);

  // Newly planted tree volume credit: 4 deciduous (10) + 2 evergreen (20) = 80 cf
  check('Tree planting credit 4 decid + 2 ever = 80 cf',
    TR55.Canopy.plantingVolumeCredit(4, 2), 80, 0.001);

  // ===================== New tests (manual integration) =====================
  // Pin every value the new tests depend on, then restore CONFIG afterwards.
  var _saved = JSON.stringify(TR55.CONFIG);
  var C = TR55.CONFIG;
  C.waterQuality.rvIntercept = 0.05; C.waterQuality.rvSlope = 0.009;
  C.waterQuality.unrestoredOpenSpacePct = 50; C.waterQuality.sqrMinDepthIn = 4;
  C.unifiedSizing.wqvDepth = 1.25; C.unifiedSizing.revImperviousFactor = 0.95;
  C.unifiedSizing.revDepthIswmm = 1.0; C.unifiedSizing.revDepthLocal = 0.5;
  C.unifiedSizing.revDepth = 0.5; C.unifiedSizing.rrvDepth = 1.0;
  C.methods.volumeRule = 'iswmm'; C.methods.revDepthOption = 'manual';
  C.methods.pretreatCapPct = 10; C.methods.minTreatmentPct = 30;
  C.topsoil.texture = 'Silt loam'; C.topsoil.somPercent = 4; C.topsoil.directRainfallInches = 1.25;
  C.topsoil.capacityPerInch['Silt loam'][4] = 0.24;
  C.treePlanting.deciduousIcIn = 0.14; C.treePlanting.coniferIcIn = 0.4;
  C.treePlanting.canopySf = { small: 320, medium: 490, mlarge: 600, large: 710 };

  // Rev per ISWMM 3.01. 1 ac: 0.5 ac pavement + 0.5 ac lawn without soil restoration.
  // Effective impervious = (0.5×100 + 0.5×50)/1 = 75%.
  // Rev = 0.95 × 0.75 × 43,560 × 1/12 = 2,586.4 cf; WQv = (0.05+0.009×75) × 1.25 × 3630 = 3,289.7 cf.
  var site75 = { totalArea: 1, subareas: [
    { coverType: 'Impervious (paved, roofs)', area: 0.5, baseHSG: 'B', restoration: 'None' },
    { coverType: 'Open space — Good (grass >75%)', area: 0.5, baseHSG: 'B', restoration: 'None' }] };
  var a75 = TR55.WQ.siteAccounting(site75, 0, []);
  check('ISWMM 3.01: 1 ac, 50% paved, lawn not restored → effective impervious 75%', a75.effImpPct, 75, 0.001);
  check('ISWMM 3.01: Rev = 0.95 × 0.75 × 43,560 × 1/12 = 2,586 cf', a75.revRequired, 2586.4, 0.001);
  check('ISWMM 3.01: WQv = 0.725 × 1.25 × 3630 = 3,290 cf', a75.wqvRequired, 3289.7, 0.001);
  C.methods.revDepthOption = 'local';
  check('ISWMM 3.01 local option (0.5 in): Rev = 1,293 cf', TR55.WQ.siteAccounting(site75, 0, []).revRequired, 1293.2, 0.001);
  C.methods.revDepthOption = 'manual';
  // Rev kept → WQv met; just short → WQv still needs 3,289.7 − 2,500 = 789.7 cf.
  // The ISWMM 3.01 rule (keeping the full Rev meets the WQv) is off by default (lead, 2026-12-21); tested with it on.
  var metOff = TR55.WQ.siteAccounting(site75, 2600, []);
  results.push({ name: 'Rev kept with the Rev-meets-WQv rule off (default): WQv not met, 3,290 − 2,600 = 690 cf still to treat; no "met by keeping" volume',
    pass: !metOff.wqvMet && Math.abs(metOff.stillNeeded - 689.6875) < 0.01 && metOff.metByRetention === 0 && TR55.CONFIG.methods.revMeetsWqv === false,
    actual: metOff.stillNeeded, expected: 689.69 });
  C.methods.revMeetsWqv = true;
  var met = TR55.WQ.siteAccounting(site75, 2600, []);
  results.push({ name: 'Rev kept (2,600 ≥ 2,586 cf) → WQv met, nothing left to treat',
    pass: met.targetMet && met.wqvMet && met.stillNeeded === 0, actual: met.stillNeeded, expected: 0 });
  check('Rev not kept (2,500 cf) → WQv still needed = 3,290 − 2,500 = 790 cf',
    TR55.WQ.siteAccounting(site75, 2500, []).stillNeeded, 789.7, 0.001);
  // Original method on the same site: RRv = 0.725 × 1.0 × 3630 = 2,631.75 cf, so 2,600 cf is NOT enough.
  C.methods.volumeRule = 'original';
  var orig = TR55.WQ.siteAccounting(site75, 2600, []);
  check('Original method: RRv = 0.725 × 1 in × 3630 = 2,632 cf', orig.targetCf, 2631.75, 0.001);
  results.push({ name: 'Original method: 2,600 cf kept < RRv → WQv not met (690 cf left)',
    pass: !orig.wqvMet && Math.abs(orig.stillNeeded - 689.7) < 1, actual: orig.stillNeeded, expected: 689.7 });
  C.methods.volumeRule = 'iswmm';

  // Practices: 1 ac fully paved. WQv = 0.95 × 1.25 × 3630 = 4,310.6 cf; Rev = 0.95 × 3630 = 3,448.5 cf.
  // Forebay (800 cf) → bioretention (3,000 cf), both draining the same 1 ac.
  //   Forebay credit capped at 10% × 4,310.6 = 431.1 cf
  //   Bioretention: 4,310.6 − 431.1 = 3,879.6 cf left; credit = min(3,000, 3,879.6) = 3,000 cf (70% of its WQv)
  //   Still needed = 4,310.6 − 431.1 − 3,000 = 879.6 cf
  var paved = { totalArea: 1, subareas: [{ coverType: 'Impervious (paved, roofs)', area: 1, baseHSG: 'B', restoration: 'None' }] };
  var train = [
    { type: 'forebay', area: 1, impPct: null, volume: 800, retains: false, drainsTo: 1 },
    { type: 'bioretention', area: 1, impPct: null, volume: 3000, retains: false, drainsTo: -1 }];
  var tA = TR55.WQ.siteAccounting(paved, 0, train);
  check('Practices: forebay credit capped at 10% of 4,311 = 431 cf', tA.practices[0].treated, 431.06, 0.001);
  check('Practices: bioretention credit = min(3,000, 4,311 − 431) = 3,000 cf', tA.practices[1].treated, 3000, 0.001);
  check('Practices: WQv still needed = 4,311 − 431 − 3,000 = 880 cf', tA.stillNeeded, 879.56, 0.001);
  results.push({ name: 'Practices: no practice retains → Rev (3,449 cf) not met',
    pass: !tA.revMet && !tA.targetMet, actual: tA.retainedCf, expected: 0 });
  // Same train, bioretention soaks in 3,500 cf ≥ Rev 3,448.5 → WQv of its area met.
  train[1].volume = 3500; train[1].retains = true;
  var tB = TR55.WQ.siteAccounting(paved, 0, train);
  results.push({ name: 'Practices: bioretention keeps 3,500 cf ≥ Rev 3,449 cf → its area\'s WQv met, still needed 0',
    pass: tB.practices[1].targetMet && tB.revMet && tB.stillNeeded === 0, actual: tB.stillNeeded, expected: 0 });
  check('Practices: kept volume counted toward Rev = 3,500 cf', tB.retainedCf, 3500, 0.001);
  C.methods.revMeetsWqv = false;

  // ISWMM 7.04 canopy method: 4 large deciduous + 2 small conifers
  // = 4 × 0.14/12 × 710 + 2 × 0.4/12 × 320 = 33.13 + 21.33 = 54.47 cf
  check('7.04 canopy credit: 4 large deciduous + 2 small conifers = 54.5 cf',
    TR55.Canopy.canopyInterceptionCredit(4, 'large', 2, 'small'), 54.47, 0.001);
  C.methods.treeMethod = 'canopy';
  check('7.04 canopy method via scenario: 1 large conifer = 0.4/12 × 710 = 23.7 cf',
    TR55.Canopy.scenarioTreeCredit({ newDeciduous: 0, newEvergreen: 1, sizeEvergreen: 'large' }), 23.67, 0.001);
  C.methods.treeMethod = 'flat';

  // TR-55 condition soil method: lot lawn poor/fair/good recombined with CN 98 pavement.
  C.jurisdiction.openSpaceConditionBasis = 'condition';
  check('Condition basis: Res 1/4 B, 4–8 in → fair 69: 0.38×98 + 0.62×69 = 80',
    TR55.BMP.subareaCN('Residential 1/4 acre (38% imp)', 'B', '4-8 in').cn, 80, 0.001);
  check('Condition basis: Commercial C, none → poor 86: 0.85×98 + 0.15×86 = 96',
    TR55.BMP.subareaCN('Commercial (85% imp)', 'C', 'None').cn, 96, 0.001);
  C.jurisdiction.openSpaceConditionBasis = 'credit';

  // Design values override: a changed wq_rainfall_in (1.5 in) flows into the WQv.
  // 1 ac paved: WQv = 0.95 × 1.5 × 3630 = 5,172.75 cf.
  var appliedT = TR55.Manual.apply({ values: { wq_rainfall_in: { value: 1.5, units: 'in', status: 'adopted' } } }, { record: false });
  results.push({ name: 'Design values override: wq_rainfall_in = 1.5 sets the WQv depth and soil reserve',
    pass: !!appliedT.wq_rainfall_in && C.unifiedSizing.wqvDepth === 1.5 && C.topsoil.directRainfallInches === 1.5,
    actual: C.unifiedSizing.wqvDepth, expected: 1.5 });
  check('Design values override: WQv (1 ac paved, 1.5 in) = 5,173 cf',
    TR55.WQ.siteAccounting(paved, 0, []).wqvRequired, 5172.75, 0.001);
  C.unifiedSizing.wqvDepth = 1.25; C.topsoil.directRainfallInches = 1.25; C.waterQuality.wqvPrecip = 1.25;

  // What site design saved: 1 ac Res 1/4 B with ≥8 in restoration vs none.
  //   With:    38% → WQv = 0.392 × 1.25 × 3630 = 1,778.7 cf; soil holds (0.24×8 − 1.25) × 0.62 × 3630 = 1,507.9 cf
  //            ≥ Rev 0.95 × 0.38 × 3630 = 1,310.4 cf → met, practices need 0
  //   Without: 69% → WQv = 0.671 × 1.25 × 3630 = 3,044.7 cf, all for practices
  // (Written for the calculator's original soil storage credit: all surplus storage counts.)
  C.methods.soilStorageCredit = 'all'; C.methods.revMeetsWqv = true;
  var sv = TR55.WQ.siteDesignSavings({ totalArea: 1, subareas: [
    { coverType: 'Residential 1/4 acre (38% imp)', area: 1, baseHSG: 'B', restoration: '8+ in' }] }, 0);
  check('Site design saved: WQv 3,045 − 1,779 = 1,266 cf lower', sv.wqvSaved, 1266.0, 0.002);
  check('Site design saved: practices must provide 3,045 cf less (100%)', sv.practiceSaved, 3044.7, 0.002);
  C.methods.soilStorageCredit = 'routed'; C.methods.revMeetsWqv = false;

  // ===================== Guided design and site design credits ==============
  if (TR55.Guided) TR55.UI.guidedValidation(check, results, C);

  TR55.CONFIG = JSON.parse(_saved);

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

// Tests for the guided mode and the site design credits (called from
// runValidation with CONFIG pinned; CONFIG is restored by the caller).
TR55.UI.guidedValidation = function (check, results, C) {
  var G = TR55.Guided;
  var reg = function (id, fb) {
    var it = TR55.Manual.values && TR55.Manual.values[id];
    var v = it ? parseFloat(it.value) : NaN;
    return isFinite(v) ? v : fb;
  };
  C.topsoil.somPercent = 5; C.topsoil.capacityPerInch['Silt loam'][5] = 0.28;
  C.topsoil.sqrDepthInches = { 'None': 0, '4-8 in': 4, '8+ in': 8 }; C.topsoil.adjacentDivisorIn = 1.1875;
  C.methods.soilStorageCredit = 'routed'; C.methods.treeMethod = 'flat';
  C.assumed.streetSharePct = 20; C.assumed.streetPavedPct = 60;
  C.treePlanting.deciduousVolumeCf = 10; C.treePlanting.evergreenVolumeCf = 20; C.treePlanting.preservedVolumeCf = 20;
  C.rainfall.climateFactor = 1; C.rainfall.proposedFactor = 1;
  TR55.RETURN_PERIODS.forEach(function (rp) { C.rainfall.climateUpliftPct[rp] = 0; });
  C.detentionSafetyFactor = 1.15;

  // Disconnection (soil storage credit), 8 in at 5% organic matter: the profile stores 2.22 in (manual
  // Table 2), so 2.22 − 1.25 = 0.97 in surplus. Roof 2,400 sf onto a 3,000 sf yard: can take
  // 3,000 × 0.97 / 1.1875 = 2,451 sf, so the whole roof WQv 2,400 × 1.1875 / 12 = 237.5 cf is held (manual: 238 cf).
  var d1 = TR55.WQ.disconnectionCredit(2400, 3000 / 43560, '8+ in');
  results.push({ name: 'Disconnection: 2,400 sf roof onto 3,000 sf restored yard is fully treated',
    pass: d1.fullyTreated, actual: d1.maxImpSf, expected: 2451 });
  check('Disconnection: roof WQv held in the yard = 2,400 × 1.1875 / 12 = 237.5 cf', d1.heldWqvCf, 237.5, 0.001);
  // Parking 12,000 sf onto a 6,000 sf strip: partial; held = 6,000 × 0.97 / 12 = 485 cf, as on the manual's disconnection page.
  var d2 = TR55.WQ.disconnectionCredit(12000, 6000 / 43560, '8+ in');
  check('Disconnection partial: 12,000 sf pavement onto 6,000 sf strip holds 6,000 × 0.97 / 12 = 485 cf (manual)', d2.heldWqvCf, 485, 0.001);
  // (e) Soil storage the manual's way: 8 in at 5% stores 2.22 in (Table 2), not 0.28 × 8 = 2.24 in.
  check('(e) Soil storage: 8 in of silt loam at 5% organic matter stores 2.22 in (Table 3.7.1-2)', TR55.WQ.topsoilStorageIn(8), 2.22, 1e-9);
  check('(e) Soil storage: disconnection uses 2.22 − 1.25 = 0.97 in of spare storage', d2.excessIn, 0.97, 1e-9);
  check('(e) Soil storage: 4 in at 5% stores 1.11 in (Table 3.7.1-2)', TR55.WQ.topsoilStorageIn(4), 1.11, 1e-9);
  C.topsoil.capacityPerInch['Silt loam'][5] = 0.30;
  check('(e) Soil storage: a per-inch value changed to 0.30 is used as entered (8 in stores 2.40 in)', TR55.WQ.topsoilStorageIn(8), 2.40, 1e-9);
  C.topsoil.capacityPerInch['Silt loam'][5] = 0.28;
  var rest = { totalArea: 1, subareas: [{ coverType: 'Open space — Good (grass >75%)', area: 1, baseHSG: 'B', restoration: '8+ in' }] };
  var routed0 = TR55.WQ.soilCredit(rest, 0).wqvCf;
  C.methods.soilStorageCredit = 'all';
  var all0 = TR55.WQ.soilCredit(rest, 0).wqvCf;
  C.methods.soilStorageCredit = 'routed';
  results.push({ name: 'Soil storage credit, routed: restored lawn with nothing routed onto it earns 0 cf (all-surplus method: ' +
    Math.round(all0) + ' cf)', pass: routed0 === 0 && Math.abs(all0 - 0.97 * 3630) < 1, actual: routed0, expected: 0 });
  check('Preserved trees (proposed flat credit): 3 × 20 cf = 60 cf',
    TR55.Canopy.scenarioTreeCredit({ newDeciduous: 0, newEvergreen: 0, preservedTrees: 3 }), 60, 0.001);
  C.jurisdiction.openSpaceConditionBasis = 'condition';
  check('Condition basis on lawn (open space), HSG B: none → poor 79',
    TR55.BMP.subareaCN('Open space — Good (grass >75%)', 'B', 'None').cn, 79, 0.001);
  check('Condition basis on lawn (open space), HSG B: 8 in → good 61',
    TR55.BMP.subareaCN('Open space — Good (grass >75%)', 'B', '8+ in').cn, 61, 0.001);

  if (!G || !G.compute) return;

  // Fixed case (the earlier 10-acre example, kept as a method check): 10 ac, HSG B, 3.5 ac roofs and
  // pavement, 1 ac woods kept (fair), 5.5 ac lawn restored 8 in at 5% OM, 1.2 ac of roofs onto 2.0 ac
  // of it. TR-55 condition curve numbers, central Iowa 24-hour rainfall from the register.
  var P1 = reg('rainfall_24hr_1yr_central_in', 2.67), P10 = reg('rainfall_24hr_10yr_central_in', 4.46);
  var we = { name: '', area: 10, hsg: 'B', existing: 'Cultivated — Straight row, good', impAc: 3.5, tcPre: 30, tcPost: 15,
    woodsAc: 1, woodsCond: 'Fair', tsi: false, prairieAc: 0, bufferAc: 0,
    sqrAc: 5.5, sqrDepth: '8+ in', prairieConvAc: 0, newDecid: 0, newEver: 0, sizeDecid: 'medium', sizeEver: 'medium',
    preservedTrees: 0, discSf: 1.2 * 43560, discRecvAc: 2, discOk: true, practices: [],
    rainfall: { '1-yr': P1, '10-yr': P10 }, stormType: 'II' };
  var run = G.compute(we);
  var cv = run.entries[1], ds = run.entries[2];
  check('Fixed case: conventional WQv = 29,834 cf', cv.acct.wqvRequired, 29834, 0.01);
  check('Fixed case: site design WQv = 16,562 cf (44% less)', ds.acct.wqvRequired, 16562, 0.01);
  check('Fixed case: conventional Rev = 23,277 cf', cv.acct.revRequired, 23277, 0.01);
  check('Fixed case: site design Rev = 12,070 cf', ds.acct.revRequired, 12070, 0.01);
  check('Fixed case: roof WQv held in the restored lawn = 5,173 cf', ds.soilCredit.disc.heldWqvCf, 5173, 0.01);
  check('Fixed case: roof Rev held in the restored lawn = 4,138 cf', ds.soilCredit.disc.heldRevCf, 4138, 0.01);
  check('Fixed case: WQv left for practices = 16,562 − 5,173 = 11,389 cf', ds.savings.practiceNeedWith, 11389, 0.01);
  check('Fixed case: Rev left to retain downstream = 12,070 − 4,138 = 7,932 cf',
    ds.savings.withSD.revRequired - ds.savings.withSD.retainedCf, 7932, 0.01);
  check('Fixed case: practices shrink by 29,834 − 11,389 = 18,445 cf (62%)',
    cv.savings.practiceNeedWith - ds.savings.practiceNeedWith, 18445, 0.01);
  check('Fixed case: composite curve number, conventional 85.7', cv.res.CN, 85.65, 0.01);
  check('Fixed case: composite curve number, site design 73.9', ds.res.CN, 73.85, 0.01);
  check('Fixed case: 10-yr runoff, site design ≈ 70,500 cf', ds.res.periods['10-yr'].vol.cubicFeet, 70500, 0.01);
  check('Fixed case: 1-yr runoff, site design ≈ 25,600 cf', ds.res.periods['1-yr'].vol.cubicFeet, 25600, 0.01);
  // A hand calculation that rounds the conventional curve number (85.65) to 86 gets these; at 86 the
  // engine reproduces it; the calculator itself uses 85.65 unrounded, which is 1.1% (10-yr) and
  // 1.7% (1-yr) lower, so those two are checked within 2%.
  var cnR = Math.round(cv.res.CN);
  check('Fixed case: 1-yr runoff, conventional, at the CN rounded to 86 = 50,200 cf',
    TR55.Engine.runoffDepth(P1, cnR) * 10 * 3630, 50200, 0.01);
  check('Fixed case: 10-yr runoff, conventional, at the CN rounded to 86 = 107,700 cf',
    TR55.Engine.runoffDepth(P10, cnR) * 10 * 3630, 107700, 0.01);
  check('Fixed case: 1-yr runoff, conventional, unrounded CN 85.65 ≈ 50,200 cf within 2%',
    cv.res.periods['1-yr'].vol.cubicFeet, 50200, 0.02);
  check('Fixed case: 10-yr runoff, conventional, unrounded CN 85.65 ≈ 107,700 cf within 2%',
    cv.res.periods['10-yr'].vol.cubicFeet, 107700, 0.02);
  we.tsi = true;
  check('Fixed case with timber stand improvement (woods good): composite curve number 73.4',
    G.compute(we).entries[2].res.CN, 73.4, 0.002);

  // Guided = advanced for the same inputs: load the guided answers into the scenario cards,
  // read them back the way Calculate & Compare does, and compare every result.
  C.jurisdiction.openSpaceConditionBasis = 'credit';
  var rain = {}; for (var rp in TR55.IOWA_RAINFALL) rain[rp] = TR55.IOWA_RAINFALL[rp];
  var rich = { name: 'Test', area: 12, hsg: 'C', existing: 'Pasture — Fair', impAc: 4, tcPre: 35, tcPost: 14,
    woodsAc: 1.5, woodsCond: 'Poor', tsi: true, prairieAc: 0.5, bufferAc: 0.7,
    sqrAc: 3, sqrDepth: '8+ in', prairieConvAc: 0.6, newDecid: 10, newEver: 4, sizeDecid: 'large', sizeEver: 'small',
    preservedTrees: 5, discSf: 30000, discRecvAc: 1.2, discOk: true,
    practices: [
      { row: 1, type: 'forebay', area: 3, impPct: null, volume: 400, retains: false, drainsTo: 1 },
      { row: 2, type: 'bioretention', area: 3, impPct: null, volume: 5000, retains: false, drainsTo: -1 }],
    rainfall: rain, stormType: 'MSE3' };
  var snap0 = G.readAdvanced();
  // Load a snapshot into the scenario cards and run them the way Calculate & Compare does.
  var runAdvanced = function (snap) {
    var out = null, e = null;
    try {
      G.writeAdvanced(snap);
      out = TR55.UI.SCENARIOS.map(function (s) {
        return { meta: s, params: TR55.UI.readScenarioParams(s.key), name: s.name, res: null };
      });
      TR55.UI.applyRainfallFactors(out);
      out.forEach(function (x) { x.res = TR55.Engine.calculateScenario(x.params); });
      TR55.UI.computeWQ(out);
    } catch (ex) { e = ex; out = null; }
    G.writeAdvanced(snap0);
    return { entries: out, err: e };
  };
  // Largest relative difference between two runs, scenario i; names what differs.
  var compareRuns = function (A, B, i) {
    var a = A.entries[i], b = B.entries && B.entries[i];
    var keys = [], worst = (A.err || B.err) ? Infinity : 0;
    if (a && b) {
      var pairs = [
        ['CN', a.res.CN, b.res.CN], ['1-yr runoff', a.res.periods['1-yr'].vol.cubicFeet, b.res.periods['1-yr'].vol.cubicFeet],
        ['10-yr peak', a.res.periods['10-yr'].qp, b.res.periods['10-yr'].qp], ['100-yr peak', a.res.periods['100-yr'].qp, b.res.periods['100-yr'].qp],
        ['WQv', a.acct.wqvRequired, b.acct.wqvRequired], ['Rev', a.acct.revRequired, b.acct.revRequired],
        ['WQv still needed', a.acct.stillNeeded, b.acct.stillNeeded], ['kept', a.acct.retainedCf, b.acct.retainedCf],
        ['tree credit', a.treeCreditCf, b.treeCreditCf], ['practice need after site design', a.savings ? a.savings.practiceNeedWith : 0,
          b.savings ? b.savings.practiceNeedWith : 0]];
      if (i > 0) pairs.push(['10-yr detention', TR55.UI.detentionCf(a, A.entries[0].res.periods['10-yr'], '10-yr'),
        TR55.UI.detentionCf(b, B.entries[0].res.periods['10-yr'], '10-yr')]);
      pairs.forEach(function (p) {
        var dlt = Math.abs(p[1] - p[2]) / Math.max(1, Math.abs(p[1]));
        if (dlt > 1e-9) keys.push(p[0]);
        worst = Math.max(worst, dlt);
      });
    } else worst = Infinity;
    var err = A.err || B.err;
    return { worst: worst, note: (keys.length ? ' differs in ' + keys.join(', ') : '') + (err ? ' error: ' + err.message : '') };
  };
  var g = G.compute(rich);
  var adv = runAdvanced(G.toSnapshot(rich));
  var names = ['Existing (pre-development)', 'Conventional (Scenario 1)', 'This design (Scenario 2)'];
  [0, 1, 2].forEach(function (i) {
    var c = compareRuns(g, adv, i);
    results.push({ name: 'Guided = advanced, same inputs: ' + names[i] + ' (curve number, runoff, peaks, WQv, Rev, credits' +
      (i ? ', detention' : '') + ')' + c.note, pass: c.worst <= 1e-9, actual: c.worst, expected: 0 });
  });

  // Site areas and development types.
  var LOT = 'Residential 1/4 acre (38% imp)';
  var site = function (areas, extra) {
    var o = { name: '', areas: areas, tcPre: 30, tcPost: 15, woodsCond: 'Fair', tsi: false, sqrDepth: '8+ in',
      newDecid: 0, newEver: 0, sizeDecid: 'medium', sizeEver: 'medium', preservedTrees: 0, discArea: 0, discSf: 0, discRecvAc: 0,
      discOk: true, practices: [], rainfall: rain, stormType: 'II' };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  };
  var lotSite = site([G.newArea({ area: 10, hsg: 'B', dev: LOT })]);
  check('Development type: 10 ac of residential 1/4-acre lots (NRCS 38%) = 3.8 ac of roofs and pavement',
    G.landUse(lotSite).imp, 3.8, 1e-9);
  check('Development type: same with 2 ac of woods kept = 38% of the 8 ac developed = 3.04 ac',
    G.landUse(site([G.newArea({ area: 10, hsg: 'B', dev: LOT, woodsAc: 2 })])).imp, 3.04, 1e-9);
  var pct0 = C.jurisdiction.imperviousPct[LOT];
  C.jurisdiction.imperviousPct[LOT] = 50;
  check('Development type: Assumptions tab set to 50% for 1/4-acre lots gives 5.0 ac', G.landUse(lotSite).imp, 5.0, 1e-9);
  C.jurisdiction.imperviousPct[LOT] = pct0;
  var lotMan = G.compute(site([G.newArea({ area: 10, hsg: 'B', dev: 'manual', impAc: 3.8 })]));
  var lotDev = G.compute(lotSite);
  results.push({ name: 'Development type: 1/4-acre lots give the same results as entering 3.8 ac by hand',
    pass: compareRuns(lotMan, lotDev, 2).worst <= 1e-9 && compareRuns(lotMan, lotDev, 1).worst <= 1e-9,
    actual: compareRuns(lotMan, lotDev, 2).worst, expected: 0 });

  // Two site areas (6 ac HSG B entered by hand + 4 ac HSG C of 1/4-acre lots) = the Advanced tab
  // with the same sub-areas typed in by hand.
  var two = site([
    G.newArea({ name: 'North', area: 6, hsg: 'B', dev: 'manual', impAc: 2.4, woodsAc: 1, sqrAc: 2 }),
    G.newArea({ name: 'South', area: 4, hsg: 'C', dev: LOT, prairieConvAc: 0.5 })], { discSf: 20000, discRecvAc: 1 });
  var cultiv = 'Cultivated — Straight row, good', lawnC = G.LAWN;
  var R = function (cover, hsg, area, decomp, restore) { return { cover: cover, hsg: hsg, area: area, decomp: decomp || null, restore: restore || null, cn: '' }; };
  var hand = G.toSnapshot(two);   // storm and rainfall only; the scenario rows are replaced below
  var blank = function (name, tc, rows, disc) {
    return { name: name, tc: tc, rows: rows, practices: [], decid: 0, ever: 0, sizeD: 'medium', sizeE: 'medium', pretree: 0,
      discImp: disc ? 20000 : 0, discRecv: disc ? 1 : 0, discDepth: '8+ in', discOk: true };
  };
  hand.scen = {
    pre: blank('Existing', 30, [R('Woods — Fair', 'B', 1), R(cultiv, 'B', 5), R(cultiv, 'C', 4)]),
    s1: blank('Conventional', 15, [R(G.PAVED, 'B', 2.4, 'yes', 'None'), R(lawnC, 'B', 3.6, 'no', 'None'),
      R(G.PAVED, 'C', 1.52, 'yes', 'None'), R(lawnC, 'C', 2.48, 'no', 'None')]),
    s2: blank('This design', 15, [R(G.PAVED, 'B', 2.4, 'yes', 'None'), R(lawnC, 'B', 2, 'yes', '8+ in'), R(lawnC, 'B', 0.6, 'no', 'None'),
      R('Woods — Fair', 'B', 1, 'yes', 'None'), R(G.PAVED, 'C', 1.52, 'yes', 'None'), R(lawnC, 'C', 1.98, 'no', 'None'),
      R(G.MEADOW, 'C', 0.5, 'yes', 'None')], true)
  };
  var gTwo = G.compute(two), aTwo = runAdvanced(hand);
  [0, 1, 2].forEach(function (i) {
    var c = compareRuns(gTwo, aTwo, i);
    results.push({ name: 'Two site areas (6 ac HSG B + 4 ac HSG C lots) = Advanced tab with the same sub-areas: ' + names[i] + c.note,
      pass: c.worst <= 1e-9, actual: c.worst, expected: 0 });
  });
  var gTwoAdv = runAdvanced(G.toSnapshot(two));
  results.push({ name: 'Two site areas: Open in advanced view gives the same results (all three scenarios)',
    pass: [0, 1, 2].every(function (i) { return compareRuns(gTwo, gTwoAdv, i).worst <= 1e-9; }),
    actual: Math.max.apply(null, [0, 1, 2].map(function (i) { return compareRuns(gTwo, gTwoAdv, i).worst; })), expected: 0 });

  // Two site areas with the same soil group = one area with the totals.
  var sameTwo = site([
    G.newArea({ area: 6, hsg: 'B', dev: 'manual', impAc: 2.1, woodsAc: 0.5, sqrAc: 2 }),
    G.newArea({ area: 4, hsg: 'B', dev: 'manual', impAc: 1.4, woodsAc: 0.5, prairieAc: 0.3, sqrAc: 1.5, prairieConvAc: 0.2 })],
    { discSf: 15000, discRecvAc: 1, newDecid: 6, preservedTrees: 2 });
  var sameOne = site([G.newArea({ area: 10, hsg: 'B', dev: 'manual', impAc: 3.5, woodsAc: 1, prairieAc: 0.3, sqrAc: 3.5, prairieConvAc: 0.2 })],
    { discSf: 15000, discRecvAc: 1, newDecid: 6, preservedTrees: 2 });
  var r2 = G.compute(sameTwo), r1 = G.compute(sameOne);
  [0, 1, 2].forEach(function (i) {
    var c = compareRuns(r1, r2, i);
    results.push({ name: 'Two site areas with the same soil group = one area: ' + names[i] + c.note,
      pass: c.worst <= 1e-9, actual: c.worst, expected: 0 });
  });

  // ---- Optional walk-throughs ("Help me calculate this") ----
  if (G.tcWalk) TR55.UI.guidedWalkValidation(check, results, C);
};

// Tests for the guided walk-throughs: Tc, disconnection and reuse estimates,
// and "Use this estimate" filling the boxes.
TR55.UI.guidedWalkValidation = function (check, results, C) {
  var G = TR55.Guided;
  var $ = function (id) { return document.getElementById(id); };

  // Tc walk-through = the Advanced tab's helper for the same segments.
  var segs = [
    { type: 'sheet', n: 0.24, length: 100, slope: 0.01 },
    { type: 'shallow', length: 800, slope: 0.015, isPaved: false },
    { type: 'channel', length: 1200, slope: 0.005, n: 0.05, R: 0.96 }];
  var box = $('tc-segs-helper');
  if (box && $('rain-2yr')) {
    var keep = box.innerHTML, keepCount = TR55.UI.tcSegCount.helper;
    box.innerHTML = '';
    segs.forEach(function (sg) {
      TR55.UI.addTcSegment('helper', sg.type);
      var el = box.lastElementChild;
      el.querySelector('.tc-length').value = sg.length;
      el.querySelector('.tc-slope').value = sg.slope;
      if (sg.type === 'sheet') {
        var sel = el.querySelector('.tc-surface');
        Array.prototype.forEach.call(sel.options, function (o) { if (parseFloat(o.value) === sg.n) sel.value = o.value; });
      } else if (sg.type === 'shallow') {
        el.querySelector('.tc-paved').value = sg.isPaved ? '1' : '0';
      } else {
        el.querySelector('.tc-n').value = sg.n; el.querySelector('.tc-R').value = sg.R;
      }
    });
    var advSegs = TR55.UI.readTcSegments('helper');
    var advMin = TR55.Engine.timeOfConcentration(advSegs) * 60;
    box.innerHTML = keep; TR55.UI.tcSegCount.helper = keepCount;
    var P2 = parseFloat($('rain-2yr').value) || 3.1;
    var w = G.tcWalk(segs, P2);
    check('Guided Tc walk-through = Advanced Tc helper (sheet + shallow + channel, ' + TR55.UI.formatNum(advMin, 1) + ' min)', w.sumMin, advMin, 1e-9);
    // TR-55 Example 3-1 segment AB: dense grass n 0.24, 100 ft, 1%, P2 3.6 in = 0.30 hr.
    check('Guided Tc walk-through: TR-55 Example 3-1 sheet flow (0.30 hr = 18 min)',
      G.tcWalk([segs[0]], 3.6).sumMin, 18.0, 0.02);
    var mx = G.sheetMax();
    check('Guided Tc walk-through: sheet flow beyond the manual limit (' + mx + ' ft) continues as unpaved shallow flow',
      G.tcWalk([{ type: 'sheet', n: 0.15, length: mx + 150, slope: 0.02 }], 3).sumMin,
      G.tcWalk([{ type: 'sheet', n: 0.15, length: mx, slope: 0.02 }, { type: 'shallow', length: 150, slope: 0.02, isPaved: false }], 3).sumMin, 1e-12);
  }

  // Sheet flow limit (lead's decision 2026-12-10): 100 ft by default in the Advanced helper and the
  // walk-throughs, one override on the Assumptions tab, capped at TR-55's 300 ft.
  var E = TR55.Engine, H = C.hydrology, sf0 = H.sheetFlowMaxFt;
  var regSf = TR55.Manual.values && TR55.Manual.values.sheet_flow_max_ft ? parseFloat(TR55.Manual.values.sheet_flow_max_ft.value) : 100;
  check('Sheet flow limit: default = register sheet_flow_max_ft (' + regSf + ' ft)', TR55.sheetFlowMaxFt(), regSf, 1e-12);
  var long250 = [{ type: 'sheet', n: 0.24, length: 250, P2: 3, slope: 0.02 }];
  var tc250 = function () { return E.timeOfConcentration(long250) * 60; };
  var handTc = function (mxFt) {
    return Math.max((E.sheetFlowTt(0.24, mxFt, 3, 0.02) + E.shallowConcTt(250 - mxFt, 0.02, false)) * 60, TR55.tcMinMin());
  };
  check('Advanced Tc helper: 250 ft of sheet flow = 100 ft sheet + 150 ft unpaved shallow (' + TR55.UI.formatNum(handTc(100), 1) + ' min, not ' +
    TR55.UI.formatNum(E.sheetFlowTt(0.24, 250, 3, 0.02) * 60, 1) + ' min)', tc250(), handTc(100), 1e-9);
  check('Advanced Tc helper = guided walk-through for 250 ft of sheet flow',
    G.tcWalk([{ type: 'sheet', n: 0.24, length: 250, slope: 0.02 }], 3).tcMin, tc250(), 1e-9);
  H.sheetFlowMaxFt = 200;
  check('Sheet flow override 200 ft: Advanced helper uses it (200 ft sheet + 50 ft shallow)', tc250(), handTc(200), 1e-9);
  check('Sheet flow override 200 ft: guided walk-through uses it',
    G.tcWalk([{ type: 'sheet', n: 0.24, length: 250, slope: 0.02 }], 3).tcMin, handTc(200), 1e-9);
  H.sheetFlowMaxFt = 500;
  check('Sheet flow override above TR-55 limit (500 ft) is used as 300 ft', TR55.sheetFlowMaxFt(), 300, 1e-12);
  H.sheetFlowMaxFt = sf0;
  var sfIn = $('cfg-hy-sheetmax');
  if (sfIn && $('btn-apply-assumptions')) {
    var sfKeep = sfIn.value;
    sfIn.value = '150'; TR55.UI.applyAssumptions();
    var hintOk = Array.prototype.every.call(document.querySelectorAll('.sheet-max-text'), function (el) { return el.textContent === '150'; });
    results.push({ name: 'Assumptions tab: "Longest sheet flow" 150 ft sets the limit and the hints show 150 ft',
      pass: TR55.sheetFlowMaxFt() === 150 && hintOk && document.querySelectorAll('.sheet-max-text').length > 0,
      actual: TR55.sheetFlowMaxFt(), expected: 150 });
    $('cfg-hy-sheetmax').value = '400'; TR55.UI.applyAssumptions();
    check('Assumptions tab: 400 ft entered is stored as 300 ft (TR-55 limit)', H.sheetFlowMaxFt, 300, 1e-12);
    $('cfg-hy-sheetmax').value = sfKeep; TR55.UI.applyAssumptions();
    H.sheetFlowMaxFt = sf0; TR55.UI.showTcMin();
    var msg = $('assumptions-msg'); if (msg) msg.textContent = '';
  }

  // Disconnection estimate: 20 houses × 2,200 sf × 50% = 22,000 sf; 20 × 4 downspouts × 50% = 40;
  // receiving 25 ft × 10 ft × 40 = 10,000 sf = 0.2296 ac; capped at the restored lawn.
  var de = G.discEstimate({ buildings: 20, roofSf: 2200, downspouts: 4, pctToLawn: 50, paved: 0, pavedSf: 400,
    pathFt: 25, widthFt: 10, restoredAc: 2 });
  check('Disconnection estimate: 20 houses × 2,200 sf × 50% = 22,000 sf', de.sf, 22000, 1e-12);
  check('Disconnection estimate: receiving lawn 25 ft × 10 ft × 40 downspouts = 10,000 sf', de.recvAc * 43560, 10000, 1e-9);
  var dc = G.discEstimate({ buildings: 20, roofSf: 2200, downspouts: 4, pctToLawn: 50, paved: 10, pavedSf: 400,
    pathFt: 25, widthFt: 10, restoredAc: 0.1 });
  results.push({ name: 'Disconnection estimate: receiving lawn capped at the restored lawn (0.1 ac); driveways add 4,000 sf',
    pass: dc.capped && Math.abs(dc.recvAc - 0.1) < 1e-12 && dc.sf === 26000, actual: dc.recvAc, expected: 0.1 });

  // Rainwater reuse credit library, both methods (C-065, open; not offered in the tool since 2026-12-14, kept for the committee). 2,000 sf roof: WQv 197.9 cf, Rev (1 in) 0.95 × 1/12 × 2,000 = 158.3 cf.
  // 6.03 method, 50% of harvested rain used: WQv 50 / 69.67 = 71.8% → 142.0 cf; Rev 50 / 57.82 = 86.5% → 136.9 cf.
  var rr = C.rainwaterReuse, roofAc = 2000 / 43560, roofWqv = 0.95 * 1.25 / 12 * 2000;
  var vr0 = C.methods.volumeRule, rdo0 = C.methods.revDepthOption;
  var rwhRow = function (used, vol) {
    return TR55.WQ.practiceAccounting([{ type: 'rwh', area: roofAc, impPct: 100, volume: vol || 0, usedPct: used, retains: true, drainsTo: -1 }], 50).rows[0];
  };
  try {
    C.methods.volumeRule = 'iswmm'; C.methods.revDepthOption = 'manual';
    check('Reuse credit: 6.03 WQv divisor = 69.67% (register rwh_wqv_credit_divisor_pct)', rr.wqvDivisorPct, 69.67, 1e-9);
    var r6 = rwhRow(50, 120);
    results.push({ name: 'Reuse credit: share used entered → 6.03 method; empty → screening estimate',
      pass: r6.rwhMethod === '6.03' && rwhRow(0, 120).rwhMethod === 'screening', actual: r6.rwhMethod === '6.03' ? 1 : 0, expected: 1 });
    check('Reuse credit, 6.03: 50% used → 50 / 69.67 = 71.8% of the roof WQv', r6.pctTreated, 50 / 69.67 * 100, 1e-6);
    check('Reuse credit, 6.03: 197.9 cf × 71.8% = 142.0 cf (volume entered not used)', r6.treated, roofWqv * 50 / 69.67, 1e-6);
    check('Reuse credit, 6.03: Rev (1 in) 158.3 cf × 50 / 57.82 = 136.9 cf kept', r6.retained, 0.95 / 12 * 2000 * 50 / 57.82, 1e-6);
    check('Reuse credit, 6.03: 80% used → capped at 100% of the roof WQv (197.9 cf)', rwhRow(80).treated, roofWqv, 1e-9);
    C.methods.revDepthOption = 'local';
    check('Reuse credit, 6.03: local Rev depth 0.5 in → divisor 29.51, 50% used → full Rev 79.2 cf kept', rwhRow(50).retained, 0.95 / 12 * 0.5 * 2000, 1e-9);
    C.methods.revDepthOption = 'manual';
    var rs = rwhRow(0, 120);
    results.push({ name: 'Reuse credit, screening estimate: 120 cf entered → 120 cf credited and 120 cf kept',
      pass: Math.abs(rs.treated - 120) < 1e-9 && Math.abs(rs.retained - 120) < 1e-9, actual: rs.treated, expected: 120 });
  } finally {
    C.methods.volumeRule = vr0; C.methods.revDepthOption = rdo0;
  }

  // "Use this estimate" fills the boxes and the tally updates (on the 10-acre example, loaded explicitly).
  if (!G._ready || !$('gd-de-use')) return;
  var form0 = G.formState(), walk0 = TR55.UI.saveGuidedWalks();
  G.loadExample({ quiet: true });
  var type = function (id, v) { $(id).value = v; $(id).dispatchEvent(new Event('input', { bubbles: true })); };
  var ids = ['gd-disc-sf', 'gd-disc-recv', 'gd-de-n', 'gd-de-roof', 'gd-de-ds', 'gd-de-pct', 'gd-de-len', 'gd-de-w', 'gd-tc-post',
    'gd-tcw-post-sl', 'gd-tcw-post-ss', 'gd-tcw-post-hl', 'gd-tcw-post-hs', 'gd-tcw-post-cl'];
  var checks = ['gd-disc-ok', 'gd-de-c1', 'gd-de-c2', 'gd-de-c3', 'gd-de-c4'];
  var saved = {};
  ids.forEach(function (id) { saved[id] = $(id).value; });
  checks.forEach(function (id) { saved[id] = $(id).checked; });
  var sqrBox = document.querySelector('#tab-guided [data-a="0"][data-k="sqrAc"]');
  var savedSqr = sqrBox ? sqrBox.value : '';
  var savedDisc = $('gd-disc-area').value;
  try {
    $('gd-disc-area').value = '0';
    if (sqrBox) sqrBox.value = '1';
    ['gd-disc-sf', 'gd-disc-recv'].forEach(function (id) { $(id).value = ''; });
    G.update();
    var area = G._last.inp.area;
    // Disconnection: 20 houses × 2,200 sf × 50%, receiving lawn capped by the restored lawn in the area.
    var rest = G._last.acc.built.land.areas[0].sqr;
    type('gd-de-n', 20); type('gd-de-roof', 2200); type('gd-de-ds', 4); type('gd-de-pct', 50);
    // Calculated receiving lawn (default): 550 sf of roof per downspout × 0.95 × 1.25 in ÷ 0.97 in of spare storage.
    var needDs = 550 * TR55.WQ.impervWqvRunoffIn() / (TR55.WQ.topsoilStorageIn(8) - TR55.CONFIG.topsoil.directRainfallInches);
    var needTxt = $('gd-de-need').textContent, c4Shown = !$('gd-de-c4-wrap').hidden;
    // Measured on the grading plan: 25 ft × 10 ft per downspout.
    $('gd-de-mode').value = 'measured'; $('gd-de-mode').dispatchEvent(new Event('change', { bubbles: true }));
    type('gd-de-len', 25); type('gd-de-w', 10);
    ['gd-de-c1', 'gd-de-c2', 'gd-de-c3'].forEach(function (id) { $(id).checked = true; });
    G.update();
    results.push({ name: 'Disconnection receiving lawn: by default the lawn each downspout needs (' + Math.round(needDs) + ' sf for 550 sf of roof) is calculated and confirmed with a box; measured mode shows flow path and width',
      pass: Math.abs(needDs - 673.5) < 1 && /about 673 sf/.test(needTxt) && c4Shown && !$('gd-de-measure').hidden && $('gd-de-c4-wrap').hidden,
      actual: Math.round(needDs), expected: 673 });
    var b2 = G._last.acc.design.acct.stillNeeded;
    $('gd-de-use').click();
    var expRecv = +Math.min(10000 / 43560, rest).toFixed(3);
    results.push({ name: 'Disconnection "Use this estimate" fills 22,000 sf and ' + expRecv + ' ac, ticks the limits box, and the tally drops',
      pass: $('gd-disc-sf').value === '22000' && parseFloat($('gd-disc-recv').value) === expRecv && $('gd-disc-ok').checked &&
        area > 0 && rest > 0 && ((C.methods.soilStorageCredit || 'routed') !== 'all' ? G._last.acc.design.acct.stillNeeded < b2 - 1 : true),
      actual: parseFloat($('gd-disc-recv').value), expected: expRecv });
    // Tc: Use this Tc fills the box with the walk-through total (at least the manual's 5-min minimum).
    type('gd-tcw-post-sl', 100); type('gd-tcw-post-ss', 2); type('gd-tcw-post-hl', 0); type('gd-tcw-post-cl', 0);
    G.update();
    $('gd-tcw-post-use').click();
    var expTc = +Math.max(G.tcMin(), G.tcWalk(G.readTcWalk('post'), G._last.inp.rainfall['2-yr']).sumMin).toFixed(1);
    check('Tc "Use this Tc" fills the after-development box (' + expTc + ' min)', parseFloat($('gd-tc-post').value), expTc, 1e-12);
  } finally {
    ids.forEach(function (id) { $(id).value = saved[id]; });
    checks.forEach(function (id) { $(id).checked = saved[id]; });
    $('gd-de-mode').value = 'calc';
    if (sqrBox) sqrBox.value = savedSqr;
    $('gd-disc-area').value = savedDisc;
    ['gd-de-msg', 'gd-tcw-post-msg'].forEach(function (id) { $(id).textContent = ''; });
    G.fill(form0, { quiet: true });
    TR55.UI.restoreGuidedWalks(walk0);
  }
  TR55.UI.guidedLinkValidation(check, results, C);
};

// The earlier 10-acre example as guided inputs (G.fill shape): a fixed case for the curve number and spreadsheet tests.
TR55.UI.FIXED_CASE = {
  name: 'Fixed case: earlier 10-acre example', county: '__builtin',
  areas: [{ area: 10, hsg: 'B', existing: 'Cultivated — Straight row, good', dev: 'manual', impAc: 3.5, woodsAc: 1, sqrAc: 5.5 }],
  tcPre: 30, tcPost: 15, woodsCond: 'Fair', tsi: false, sqrDepth: '8+ in', om: 5,
  discRoofSf: 1.2 * 43560, discRecvAc: 2, discOk: true
};

// Walk-through boxes and their "user edited" flags, saved and restored around page tests.
TR55.UI.saveGuidedWalks = function () {
  var out = [];
  document.querySelectorAll('#tab-guided .gd-help input').forEach(function (el) {
    out.push({ id: el.id, v: el.type === 'checkbox' ? el.checked : el.value, user: el.dataset.user || '' });
  });
  out.push({ id: 'gd-roof-lot', v: document.getElementById('gd-roof-lot').value, user: document.getElementById('gd-roof-lot').dataset.user || '' });
  return { boxes: out, opened: TR55.Guided._deOpened, open: document.getElementById('gd-de-box').open };
};
TR55.UI.restoreGuidedWalks = function (w) {
  w.boxes.forEach(function (b) {
    var el = document.getElementById(b.id);
    if (!el) return;
    if (el.type === 'checkbox') el.checked = b.v; else el.value = b.v;
    if (b.user) el.dataset.user = b.user; else delete el.dataset.user;
  });
  TR55.Guided._deOpened = w.opened;
  document.getElementById('gd-de-box').open = w.open;
  TR55.Guided.update();
};

// Tests for step 1 → step 4 (lots, roofs, prefills and caps), the blank start and Load example.
TR55.UI.guidedLinkValidation = function (check, results, C) {
  var G = TR55.Guided;
  var $ = function (id) { return document.getElementById(id); };
  var LOT = 'Residential 1/4 acre (38% imp)';
  var rain = {}; for (var rp in TR55.IOWA_RAINFALL) rain[rp] = TR55.IOWA_RAINFALL[rp];
  var site = function (areas, extra) {
    var o = { name: '', areas: areas, tcPre: 30, tcPost: 15, woodsCond: 'Fair', tsi: false, sqrDepth: '8+ in', roofSfPerLot: 2200,
      newDecid: 0, newEver: 0, sizeDecid: 'medium', sizeEver: 'medium', preservedTrees: 0, discArea: 0, discRoofSf: 0, discPavedSf: 0,
      discRecvAc: 0, discOk: true, practices: [], rainfall: rain, stormType: 'II' };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  };

  // 10 ac of 1/4-acre lots, 20% street right-of-way: (10 − 2) ÷ 0.25 = 32 lots; roofs 32 × 2,200 sf = 70,400 sf = 1.62 ac;
  // streets 2 ac × 60% = 1.2 ac; drives, walks and parking 3.80 − 1.62 − 1.20 = 0.98 ac.
  var L1 = G.landUse(site([G.newArea({ area: 10, hsg: 'B', dev: LOT })])).areas[0];
  check('Lots: 10 ac of 1/4-acre lots with 20% street right-of-way = 32 lots', L1.lots, 32, 1e-12);
  check('Lots: roofs 32 × 2,200 sf = 1.62 ac', L1.roofs, 70400 / 43560, 1e-9);
  check('Lots: streets = 2 ac right-of-way × 60% paved = 1.2 ac', L1.streets, 1.2, 1e-9);
  check('Lots: drives, walks and parking 3.80 − 1.62 − 1.20 = 0.98 ac; total impervious stays 3.8 ac', L1.drives + L1.roofs + L1.streets, 3.8, 1e-9);
  check('Lots: drives, walks and parking = 0.98 ac', L1.drives, 3.8 - 70400 / 43560 - 1.2, 1e-9);
  var Lc = G.landUse(site([G.newArea({ area: 10, hsg: 'B', dev: 'Commercial (85% imp)', roofAc: 3 })])).areas[0];
  results.push({ name: 'Commercial area with 3 ac of roofs entered: 8.5 ac impervious = 3 ac roofs + 5.5 ac drives, walks and parking (no streets)',
    pass: Lc.lots === null && Math.abs(Lc.roofs - 3) < 1e-12 && Math.abs(Lc.drives - 5.5) < 1e-9 && Lc.streets === 0, actual: Lc.drives, expected: 5.5 });

  // Disconnection cap: 100,000 sf of roofs entered on the 70,400 sf of roofs in the area.
  var Ld = G.landUse(site([G.newArea({ area: 10, hsg: 'B', dev: LOT, sqrAc: 5 })], { discRoofSf: 100000, discRecvAc: 2 }));
  results.push({ name: 'Disconnection capped at the area\'s roofs: 100,000 sf entered, 70,400 sf used, with a warning',
    pass: Math.abs(Ld.discImpSf - 70400) < 1e-6 && Ld.warn.some(function (w) { return /Disconnected roofs/.test(w); }),
    actual: Ld.discImpSf, expected: 70400 });
  var dCap = G.discEstimate({ buildings: 50, roofSf: 2200, downspouts: 4, pctToLawn: 100, paved: 0, pavedSf: 0, pathFt: 25, widthFt: 10,
    restoredAc: 5, roofCapSf: 88000 });
  results.push({ name: 'Disconnection walk-through capped at the area\'s roofs: 50 × 2,200 sf = 110,000 sf, 88,000 sf used',
    pass: dCap.roofCapped && Math.abs(dCap.roofSf - 88000) < 1e-9, actual: dCap.roofSf, expected: 88000 });
  // Pavement disconnection: drives, walks and parking only (0.98 ac = 42,856 sf), unless streets drain to swales.
  var drSf = (3.8 - 70400 / 43560 - 1.2) * 43560;
  var Lp = G.landUse(site([G.newArea({ area: 10, hsg: 'B', dev: LOT, sqrAc: 5 })], { discPavedSf: 80000, discRecvAc: 3 }));
  var Lp2 = G.landUse(site([G.newArea({ area: 10, hsg: 'B', dev: LOT, sqrAc: 5 })], { discPavedSf: 80000, discRecvAc: 3, streetsToSwale: true }));
  results.push({ name: 'Pavement disconnection excludes streets: 80,000 sf entered, ' + TR55.UI.formatNum(drSf) + ' sf of drives, walks and parking used; ' +
    'with "streets drain to swales" ticked, 80,000 sf (within drives + 52,272 sf of streets)',
    pass: Math.abs(Lp.discImpSf - drSf) < 1e-6 && Lp.warn.some(function (w) { return /Streets drain to the storm sewer/.test(w); }) &&
      Math.abs(Lp2.discImpSf - 80000) < 1e-6, actual: Lp.discImpSf, expected: drSf });

  if (!G._ready || !$('gd-example')) return;
  var form0 = G.formState(), walk0 = TR55.UI.saveGuidedWalks(), step0 = G.step;
  var type = function (el, v) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
  var box = function (k) { return document.querySelector('#tab-guided [data-a="0"][data-k="' + k + '"]'); };
  var noBad = function (id) { return !/NaN|undefined|Infinity/.test($(id).textContent); };
  try {
    // Blank start: no prefilled acres, a prompt in the tally, no NaN anywhere (tally, steps, summary).
    G.clear();
    var blankBoxes = ['gd-tc-pre', 'gd-tc-post', 'gd-tree-decid', 'gd-disc-sf', 'gd-disc-recv', 'gd-de-n']
      .filter(function (id) { return $(id).value !== ''; }).concat(['area', 'impAc', 'woodsAc', 'sqrAc']
      .filter(function (k) { return box(k).value !== ''; }));
    G.go(G.STEPS.length - 1, false);
    var blankOk = blankBoxes.length === 0 && box('hsg').value === '' && box('existing').value === '' && box('dev').value === '' &&
      $('gd-t-wqv').textContent === '—' && /Enter the site area to start/.test($('gd-tally').textContent) &&
      noBad('tab-guided') && /To see the summary/.test($('gd-summary').textContent) && !G.sqrConfirmed();
    results.push({ name: 'Blank start: no acres or choices filled, soil restoration steps not ticked, tally says "Enter the site area to start.", no NaN in steps or summary' +
      (blankBoxes.length ? ' (filled: ' + blankBoxes.join(', ') + ')' : ''), pass: blankOk, actual: blankBoxes.length, expected: 0 });
    // Area entered but no development type yet: still a prompt, no numbers.
    type(box('area'), 10);
    results.push({ name: 'Blank start: area entered without a development type keeps the prompt and shows no volumes',
      pass: $('gd-t-wqv').textContent === '—' && /development type/.test($('gd-tally').textContent) && noBad('tab-guided'),
      actual: 0, expected: 0 });

    // Step 4 prefill from step 1: 10 ac of 1/4-acre lots → 40 buildings of 2,200 sf.
    box('dev').value = LOT; box('dev').dispatchEvent(new Event('change', { bubbles: true }));
    type($('gd-roof-lot'), 2200);
    var pre1 = $('gd-de-n').value === '32' && $('gd-de-roof').value === '2200' &&
      /about 32 lots, 1\.62 ac of roofs\. Roofs still connected/.test($('gd-disc-from1').textContent);
    type(box('area'), 5);
    var pre2 = $('gd-de-n').value === '16';
    results.push({ name: 'Step 4 prefill from step 1: 32 lots × 2,200 sf (20% streets), and 16 lots when the area changes to 5 ac',
      pass: pre1 && pre2, actual: parseFloat($('gd-de-n').value), expected: 16 });
    type($('gd-de-n'), 25);
    type(box('area'), 10);
    var kept = $('gd-de-n').value === '25';
    type($('gd-de-n'), '');
    results.push({ name: 'Step 4 prefill: a number the user typed (25) is kept when step 1 changes; emptying the box follows step 1 again (32)',
      pass: kept && $('gd-de-n').value === '32', actual: parseFloat($('gd-de-n').value), expected: 32 });

    // Load example (the 10-acre example on Calculator worked example), under the default methods. It fills every
    // step and runs the walk-throughs: Tc boxes, disconnection and reuse boxes come from "Use this ..."; the street
    // row's volume is the street WQv.
    var bas0 = C.jurisdiction.openSpaceConditionBasis, trm0 = C.methods.treeMethod;
    C.jurisdiction.openSpaceConditionBasis = TR55.DEFAULT_METHODS.soilBasis; C.methods.treeMethod = TR55.DEFAULT_METHODS.treeMethod;
    try {
      G.loadExample({ quiet: true });
      var acc = G._last.acc;
      check('Load example: conventional WQv = 29,981 cf', acc.conv.acct.wqvRequired, 29981, 0.001);
      check('Load example: this design WQv = 18,751 cf', acc.design.acct.wqvRequired, 18751, 0.001);
      check('Load example: left for practices after site design = 11,726 cf', acc.design.savings.practiceNeedWith, 11726, 0.001);
      check('Load example: soil holds 6,531 cf of the 66,000 sf of roof disconnected (all downspouts)', acc.design.soil.disc.heldWqvCf, 6531, 0.001);
      // 5,893 and 8,200 cf since 2026-12-18 (all downspouts disconnected; was 9,159 and 10,812 from 2026-12-16 (one 10-ac area, roofs-only disconnection; driveways are not in the
      // street drainage). No rain tanks (lead, 2026-12-14). Neither bioretention cell keeps water.
      results.push({ name: 'Load example: the tally shows 5,893 cf still to treat and 2,367 cf of recharge volume still to keep (both cells soak in, no underdrains)',
        pass: $('gd-t-wqv').textContent === '5,893 cf' && $('gd-t-rev').textContent === '2,367 cf',
        actual: parseFloat($('gd-t-wqv').textContent.replace(/,/g, '')), expected: 5893 });
      // Wetlands are not modeled (lead, 2026-12-10): no wetland box, the creek corridor keeps 0.7 ac of stream buffer,
      // the summary and CSV name no wetland, and step 2 has the note on wetland permits.
      var sumTxt = $('gd-summary').textContent, csvTxt = G.reportData() ? G.csvText(G.reportData()) : '';
      results.push({ name: 'Load example: no wetland input or result; step 2 notes wetland permits (Section 404, 401)',
        pass: !document.querySelector('#tab-guided [data-k="wetlandAc"]') && G._last.inp.areas.length === 1 &&
          !/wetland/i.test(sumTxt) && !/wetland/i.test(csvTxt) && /Section 404/.test($('tab-guided').textContent) && /Section 401/.test($('tab-guided').textContent),
        actual: G._last.inp.areas.length, expected: 1 });
      var s3txt = $('gd-s3-live').textContent;
      results.push({ name: '(e) Load example: step 3 says the restored topsoil holds about 2.22 in, leaves 0.97 in for roof runoff, and gives the source of the 50% rule',
        pass: /holds about 2\.22 in/.test(s3txt) && /leaves 0\.97 in to hold runoff from roofs/.test(s3txt) && /ISWMM 3\.01/.test(s3txt), actual: 0, expected: 0 });
      var hb = $('hydrology-basis') ? $('hydrology-basis').textContent : '';
      results.push({ name: '(a)–(e) Assumptions tab lists the manual values with sources: rainfall, minimum Tc, time step, 0.683 (TR-55 0.682), 2.22 in',
        pass: /rainfall_24hr_10yr_central_in/.test(hb) && /tc_min_min/.test(hb) && /time_step_small_min/.test(hb) &&
          /0\.683/.test(hb) && /0\.682/.test(hb) && /2\.22 in/.test(hb), actual: hb.length, expected: 0 });
      var tcPre = +Math.max(G.tcMin(), G.tcWalk(G.readTcWalk('pre'), G._last.inp.rainfall['2-yr']).sumMin).toFixed(1);
      var tcPost = +Math.max(G.tcMin(), G.tcWalk(G.readTcWalk('post'), G._last.inp.rainfall['2-yr']).sumMin).toFixed(1);
      results.push({ name: 'Load example: Tc boxes come from the walk-throughs (' + tcPre + ' and ' + tcPost + ' min); disconnection 66,000 sf of roofs ' +
        '(all downspouts) onto 1.855 ac of calculated receiving lawn with the limits ticked',
        pass: parseFloat($('gd-tc-pre').value) === tcPre && parseFloat($('gd-tc-post').value) === tcPost && tcPre > tcPost &&
          $('gd-disc-sf').value === '66000' && $('gd-disc-recv').value === '1.855' && $('gd-disc-ok').checked, actual: parseFloat($('gd-tc-pre').value), expected: tcPre });
      var st = G.streetRow();
      var stVol = Math.round(TR55.WQ.wqvCf(1.88, 60));
      var prRows = document.querySelectorAll('#practices-gd tbody tr');
      results.push({ name: 'Load example: street runoff (1.88 ac right-of-way, 60% paved) to bioretention, volume = its WQv (' + TR55.UI.formatNum(stVol) + ' cf), plus bioretention in the common area (800 cf); no underdrains, so both keep water',
        pass: $('gd-street-add').hidden && !!st && st.querySelector('.pr-type').value === 'bioretention' &&
          parseFloat(st.querySelector('.pr-vol').value) === stVol && prRows.length === 2 && prRows[1].querySelector('.pr-type').value === 'bioretention' &&
          prRows[1].querySelector('.pr-retains').value === 'yes' && st.querySelector('.pr-retains').value === 'yes' && prRows[1].querySelector('.pr-vol').value === '800',
        actual: st ? parseFloat(st.querySelector('.pr-vol').value) : 0, expected: stVol });
      var warnsShown = [], chooseLeft = [];
      for (var sIx = 0; sIx < G.STEPS.length; sIx++) {
        G.go(sIx, false);
        document.querySelectorAll('#tab-guided .gd-step[data-step="' + sIx + '"] .practice-warn').forEach(function (w) { if (w.offsetParent) warnsShown.push(w.textContent); });
        document.querySelectorAll('#tab-guided .gd-step[data-step="' + sIx + '"] select').forEach(function (sl) { if (sl.offsetParent && sl.selectedIndex >= 0 && /^Choose/.test(sl.options[sl.selectedIndex].textContent)) chooseLeft.push(sl.id || sl.dataset.k); });
      }
      results.push({ name: 'Load example: no warnings in any step and no "Choose…" left' + (warnsShown.length ? ' (' + warnsShown[0] + ')' : '') +
        (chooseLeft.length ? ' (not chosen: ' + chooseLeft.join(', ') + ')' : ''), pass: !warnsShown.length && !chooseLeft.length,
        actual: warnsShown.length + chooseLeft.length, expected: 0 });
      // Clear empties what the example filled, walk-throughs and helper answers included.
      G.clear();
      var leftover = ['gd-tcw-pre-sl', 'gd-tcw-post-cl', 'gd-tc-pre', 'gd-disc-sf']
        .filter(function (id) { return $(id).value !== ''; });
      var radiosOn = document.querySelectorAll('#tab-guided .gd-choose input[type=radio]:checked').length;
      results.push({ name: 'Clear after Load example: walk-throughs, street choice, practices and helper answers emptied' +
        (leftover.length ? ' (still filled: ' + leftover.join(', ') + ')' : ''),
        pass: !leftover.length && !radiosOn && !document.querySelectorAll('#practices-gd tbody tr').length && !$('gd-tcw-pre-box').open,
        actual: leftover.length + radiosOn, expected: 0 });
    } finally {
      C.jurisdiction.openSpaceConditionBasis = bas0; C.methods.treeMethod = trm0;
    }
  } finally {
    G.fill(form0, { quiet: true });
    TR55.UI.restoreGuidedWalks(walk0);
    G.go(step0, false);
  }
  TR55.UI.guidedReportValidation(check, results, C);
};

// Tests for the 2026-12-07 round: default methods, helpers, streets, report and spreadsheet.
TR55.UI.guidedReportValidation = function (check, results, C) {
  var G = TR55.Guided;
  var $ = function (id) { return document.getElementById(id); };
  var D = TR55.DEFAULT_METHODS;
  var mFirst = function (name) { var r = document.querySelector('#methods-container input[name="' + name + '"]'); return r ? r.value : ''; };
  var mLabel = function (name) { var r = document.querySelector('#methods-container input[name="' + name + '"]'); return r ? r.parentNode.textContent : ''; };
  results.push({ name: 'Default methods are the IDALS ones: TR-55 condition curve numbers and the 7.04 canopy tree credit, listed first and labeled default',
    pass: D.soilBasis === 'condition' && D.treeMethod === 'canopy' && mFirst('m-soil') === 'condition' && mFirst('m-tree') === 'canopy' &&
      /default: IDALS/.test(mLabel('m-soil')) && /default: IDALS/.test(mLabel('m-tree')), actual: 0, expected: 0 });

  if (!G || !G._ready || !$('gd-example')) return;
  var form0 = G.formState(), walk0 = TR55.UI.saveGuidedWalks(), step0 = G.step;
  var basis0 = C.jurisdiction.openSpaceConditionBasis, tree0 = C.methods.treeMethod, roof0 = C.assumed.roofSf;
  var box = function (k) { return document.querySelector('#tab-guided [data-a="0"][data-k="' + k + '"]'); };
  try {
    // Fixed case (the earlier 10-acre example) under the default (IDALS) methods: curve numbers 85.7 and 73.9.
    C.jurisdiction.openSpaceConditionBasis = D.soilBasis; C.methods.treeMethod = D.treeMethod;
    G.fill(TR55.UI.FIXED_CASE, { resetWalks: true, quiet: true });
    var run = G.compute(G.read());
    check('Default methods, fixed case: curve numbers 85.7 conventional and 73.9 this design',
      run.entries[1].res.CN + run.entries[2].res.CN, 85.65 + 73.85, 1e-9);
    // ISWEP methods reproduce the earlier defaults: lawn one soil group worse (C, 74) and restored lawn 61 − 13 = 48.
    C.jurisdiction.openSpaceConditionBasis = 'credit'; C.methods.treeMethod = 'flat';
    var runI = G.compute(G.read());
    check('ISWEP methods, fixed case: conventional curve number (3.5 × 98 + 6.5 × 74) / 10 = 82.4', runI.entries[1].res.CN, 82.4, 1e-9);
    check('ISWEP methods, fixed case: this design (3.5 × 98 + 5.5 × 48 + 1 × 60) / 10 = 66.7', runI.entries[2].res.CN, 66.7, 1e-9);
    check('ISWEP flat tree credit: 4 deciduous + 2 evergreen = 80 cf',
      TR55.Canopy.scenarioTreeCredit({ newDeciduous: 4, newEvergreen: 2 }), 80, 1e-12);
    C.methods.treeMethod = 'canopy';
    check('Default 7.04 canopy credit: 10 medium deciduous = 10 × 0.14/12 × 490 = 57.2 cf',
      TR55.Canopy.scenarioTreeCredit({ newDeciduous: 10, sizeDeciduous: 'medium' }), 10 * 0.14 / 12 * 490, 1e-9);
    C.jurisdiction.openSpaceConditionBasis = D.soilBasis;

    // Spreadsheet: every section and the fixed case's WQv.
    var csv = G.csv();
    var secs = ['Project', 'Rainfall', 'Site areas (subwatersheds)', 'Site design measures', 'Practices', 'Methods and assumptions', 'Results'];
    var missing = secs.filter(function (t) { return csv.split('\r\n').indexOf(t) < 0; });
    results.push({ name: 'Spreadsheet (CSV) has each section (' + secs.join(', ') + ') and the fixed case WQv 29834 and 16562 cf' +
      (missing.length ? ' (missing: ' + missing.join(', ') + ')' : ''),
      pass: !missing.length && /Water quality volume \(WQv\),cf,,29834,16562/.test(csv), actual: missing.length, expected: 0 });

    // Report: a changed assumed value is listed as changed.
    C.assumed.roofSf = 2500;
    var rep = G.reportData();
    var row = rep.assumptions.filter(function (x) { return /Roof area per house/.test(x.name); })[0];
    var html = G.reportHtml(rep);
    results.push({ name: 'Report lists a changed assumed value (roof area per house 2,500 sf) as changed',
      pass: !!row && row.status === 'changed' && row.value === 2500 && /Roof area per house or lot \(sf\)<\/th><td>2,500<\/td><td>2,200<\/td><td[^>]*>[^<]*<\/td><td class="l"><strong class="rp-chg">changed/.test(html),
      actual: row ? row.value : 0, expected: 2500 });
    C.assumed.roofSf = roof0;

    // Helpers: answering does not change the select; "Use this" does.
    var pick = function (name, v) {
      var r = document.querySelector('input[name="' + name + '"][value="' + v + '"]');
      r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
    };
    G.clear();
    $('gd-hc-hsg-box').open = true; $('gd-hc-cover-box').open = true; $('gd-hc-woods-box').open = true;
    pick('gd-hc-hsg-g', 'B/D'); pick('gd-hc-hsg-d', 'no');
    pick('gd-hc-cover-u', 'pasture'); pick('gd-hc-cover-cp', 'fair');
    var woods0 = $('gd-woods-cond').value;
    pick('gd-hc-woods-l', 'good');
    var before = box('hsg').value === '' && box('existing').value === '' && $('gd-woods-cond').value === woods0;
    $('gd-hc-hsg-use').click(); $('gd-hc-cover-use').click(); $('gd-hc-woods-use').click();
    results.push({ name: 'Help me choose: answers leave the selects unchanged; "Use this" sets soil group D (B/D, not drained), Pasture — Fair, woods Good',
      pass: before && box('hsg').value === 'D' && box('existing').value === 'Pasture — Fair' && $('gd-woods-cond').value === 'Good',
      actual: before ? 1 : 0, expected: 1 });
    var dv = G.devChoice({ build: 'houses', lots: 30, ac: 8 });
    results.push({ name: 'Help me choose development type: 30 lots on 8 ac (0.27 ac average) = 1/4-acre lots',
      pass: dv && dv.value === 'Residential 1/4 acre (38% imp)', actual: 0, expected: 0 });

    // Streets: WQv by source adds up, and the street choice adds a practice row that the accounting credits.
    G.fill({ county: '__builtin', areas: [{ area: 10, hsg: 'B', existing: 'Cultivated — Straight row, good', dev: 'Residential 1/4 acre (38% imp)', sqrAc: 3 }],
      tcPre: 30, tcPost: 15, sqrDepth: '8+ in', discRoofSf: 20000, discPavedSf: 5000, discRecvAc: 1.5, roofSfPerLot: 2200, roofLotUser: true }, { resetWalks: true });
    var src = G.wqvBySource(G._last.acc);
    var sum = src.rows.reduce(function (t, x) { return t + x.cf; }, 0);
    check('WQv by source (roofs, streets, drives, lawn, disconnected) adds up to the WQv', sum, src.total, 1e-9);
    var before2 = G._last.acc.design.acct.stillNeeded;
    var addLbl = $('gd-street-add').textContent;
    $('gd-street-add').click();
    var tr = G.streetRow();
    var rowOk = !!tr && tr.querySelector('.pr-type').value === 'bioretention' && Math.abs(parseFloat(tr.querySelector('.pr-area').value) - 2) < 1e-9 &&
      parseFloat(tr.querySelector('.pr-imp').value) === 60 && /2\.00 ac, 60% paved/.test(addLbl) && $('gd-street-add').hidden;
    var sw = TR55.WQ.wqvCf(2, 60);
    var pr = G._last.acc.design.acct.practices.filter(function (r) { return r.type === 'bioretention'; })[0];
    results.push({ name: 'Street practice button: adds a row draining the 2 ac street right-of-way (60% paved; driveways are not included) with its volume (' +
      TR55.UI.formatNum(sw, 0) + ' cf) is credited and the WQv still to treat drops by that much',
      pass: rowOk && !!pr && Math.abs(pr.treated - sw) < 1 && Math.abs(before2 - G._last.acc.design.acct.stillNeeded - sw) < 1,
      actual: pr ? pr.treated : 0, expected: sw });
    tr.querySelector('.btn-remove').click(); G.update();
    results.push({ name: 'Removing the street row brings the button back',
      pass: !G.streetRow() && !$('gd-street-add').hidden, actual: 0, expected: 0 });

    // City preset (Coralville Ch. 159): pre-development = meadow in good condition; peak cap = 5-yr meadow peak.
    var JZ = TR55.Jurisdictions, rain = { '1-yr': 2.67, '5-yr': 3.7, '10-yr': 4.46, '100-yr': 7.2 };
    var cityIn = function (o) {
      var base = { name: '', tcPre: 30, tcPost: 15, woodsCond: 'Fair', tsi: false, sqrDepth: '8+ in', newDecid: 0, newEver: 0,
        sizeDecid: 'medium', sizeEver: 'medium', preservedTrees: 0, discOk: false, practices: [],
        rainfall: JSON.parse(JSON.stringify(rain)), stormType: 'II', jur: 'coralville' };
      for (var k in o) base[k] = o[k];
      return G.normalize(base);
    };
    var cin = cityIn({ areas: [G.newArea({ area: 10, hsg: 'B', existing: 'Cultivated — Straight row, good', dev: 'manual', impAc: 3.5, sqrAc: 3 })] });
    var cr = JZ.evaluate('coralville', cin, G.compute(cin));
    var mp = TR55.Engine.calculateScenario({ subareas: [{ coverType: 'Meadow (continuous grass)', area: 10, cn: 58 }], totalArea: 10,
      tcOverride: 0.5, tcSegments: [], stormType: 'II', rainfall: { '5-yr': 3.7 }, pctPondSwamp: 0 });
    check('Coralville: 10 ac of soil group B, meadow in good condition, CN 58', cr.meadowCN, 58, 1e-9);
    check('Coralville: allowable peak for the 5- to 100-yr storms = the 5-yr meadow peak (' + TR55.UI.formatNum(mp.periods['5-yr'].qp, 2) + ' cfs)',
      cr.allowableCfs, mp.periods['5-yr'].qp, 1e-6);
    var a2 = G.compute(cin).entries[2].acct;
    check('Coralville: WQv still to infiltrate = WQv less soil storage and practices that infiltrate',
      cr.design.wqvLeft, Math.max(0, a2.wqvRequired - a2.soilTreesCf - a2.practicesRetainedCf), 1e-6);
    results.push({ name: 'Coralville: site design lowers the detention estimate below conventional; 10 ac developed, so Ch. 159 applies',
      pass: cr.applies === 'yes' && cr.design.storageCf < cr.conv.storageCf && cr.design.storageCf > 0, actual: cr.design.storageCf, expected: cr.conv.storageCf });
    var mIn = cityIn({ tcPost: 30, areas: [G.newArea({ area: 5, hsg: 'B', existing: 'Meadow (continuous grass)', dev: 'none' })] });
    var mr = JZ.evaluate('coralville', mIn, G.compute(mIn));
    var m5 = mr.design.storms.filter(function (x) { return x.rp === '5-yr'; })[0], m100 = mr.design.storms.filter(function (x) { return x.rp === '100-yr'; })[0];
    results.push({ name: 'Coralville: a meadow site left as it is meets the cap in the 5-yr storm; its own 100-yr peak is above the cap, because every storm is held to the 5-yr rate',
      pass: !!m5 && !m5.over && !!m100 && m100.over, actual: m100 ? m100.qp : 0, expected: mr.allowableCfs });
    var sIn = cityIn({ areas: [G.newArea({ area: 0.5, hsg: 'C', existing: 'Pasture — Good', dev: 'manual', impAc: 0.2 })] });
    var sr = JZ.evaluate('coralville', sIn, G.compute(sIn));
    results.push({ name: 'Coralville: 0.5 ac developed with 8,712 sf of impervious area is flagged as unclear (5,000 sf trigger versus the 1-acre exemption)',
      pass: sr.applies === 'unclear', actual: 0, expected: 0 });
    results.push({ name: 'Coralville: no preset chosen gives no city section', pass: JZ.evaluate('', cin, G.compute(cin)) === null, actual: 0, expected: 0 });

    // Outlets and allowable release (lead, 2026-12-14).
    var oIn = function (o) {
      var x = cityIn(o); x.jur = '';
      x.rainfall = { '1-yr': 2.67, '2-yr': 3.05, '5-yr': 3.7, '10-yr': 4.46, '25-yr': 5.6, '50-yr': 6.5, '100-yr': 7.2 };
      return G.normalize(x);
    };
    var one = function (inpX) { var out = G.compute(inpX); return G.outletRun(inpX, out)[0]; };
    var dIn = oIn({ areas: [G.newArea({ area: 10, hsg: 'D', existing: 'Cultivated — Straight row, good', dev: 'manual', impAc: 3 })] });
    var dR = one(dIn);
    var cap = TR55.Engine.calculateScenario({ subareas: [{ coverType: 'Meadow (continuous grass)', area: 10, cn: G.naturalCnMax() }], totalArea: 10,
      tcOverride: 0.5, tcSegments: [], stormType: 'II', rainfall: { '10-yr': 4.46 }, pctPondSwamp: 0 });
    results.push({ name: 'Outlets: natural condition on soil group D uses meadow capped at CN ' + G.naturalCnMax() + ' (meadow D is 78); allowable 10-yr = that run\'s peak',
      pass: dR.basis === 'natural' && dR.basisInfo.cn === G.naturalCnMax() && dR.basisInfo.capped &&
        Math.abs(dR.rates['10-yr'] - cap.periods['10-yr'].qp) < 1e-6, actual: dR.basisInfo.cn, expected: G.naturalCnMax() });
    var bIn = oIn({ areas: [G.newArea({ area: 10, hsg: 'B', existing: 'Cultivated — Straight row, good', dev: 'manual', impAc: 3.5 })] });
    var bR = one(bIn);
    var s5 = bR.check.storms.filter(function (x) { return x.rp === '5-yr'; })[0], s2 = bR.check.storms.filter(function (x) { return x.rp === '2-yr'; })[0];
    results.push({ name: 'Outlets: cropland site, natural basis: the 5-yr rate is below the existing 5-yr peak, so it is marked strongly recommended; the 2-yr rate is not',
      pass: s5.srRate && !s2.srRate && bR.check.sr && bR.check.storageReq <= bR.check.storage && bR.check.storage > 0,
      actual: s5.basisQ, expected: bR.check.exist5 });
    var eIn = oIn({ areas: bIn.areas, outlets: [{ basis: 'existing' }] });
    var eR = one(eIn);
    results.push({ name: 'Outlets: existing basis = the land cover today, same storm; nothing marked strongly recommended',
      pass: eR.basis === 'existing' && Math.abs(eR.rates['10-yr'] - eR.run.entries[0].res.periods['10-yr'].qp) < 1e-9 && !eR.check.sr,
      actual: eR.rates['10-yr'], expected: eR.run.entries[0].res.periods['10-yr'].qp });
    var uR = one(oIn({ areas: bIn.areas, outlets: [{ basis: 'user', rates: { '10-yr': 4, '100-yr': 9 } }] }));
    var u10 = uR.check.storms.filter(function (x) { return x.rp === '10-yr'; })[0], u25 = uR.check.storms.filter(function (x) { return x.rp === '25-yr'; })[0];
    results.push({ name: 'Outlets: rates entered by the user are used; a storm left blank is not checked',
      pass: u10.basisQ === 4 && u25.basisQ === null && u25.store === null && uR.check.storage > 0, actual: u10.basisQ, expected: 4 });
    var offO = { offAc: 3, offHsg: 'B', offCover: 'Cultivated — Straight row, good', offTc: 20 };
    var pR = one(oIn({ areas: bIn.areas, outlets: [offO] }));
    var p10 = pR.check.storms.filter(function (x) { return x.rp === '10-yr'; })[0];
    var b10 = bR.check.storms.filter(function (x) { return x.rp === '10-yr'; })[0];
    results.push({ name: 'Outlets: off-site flow passed through is added to the allowable release and to the peak at the outlet; on-site detention is unchanged',
      pass: p10.off > 0 && Math.abs(p10.allow - (p10.basisQ + p10.off)) < 1e-9 && Math.abs(p10.atOutlet - (p10.qDes + p10.off)) < 1e-9 &&
        pR.check.storage === bR.check.storage && !p10.srOff, actual: p10.allow, expected: p10.basisQ + p10.off });
    var tR = one(oIn({ areas: bIn.areas, outlets: [{ offAc: 3, offHsg: 'B', offCover: 'Cultivated — Straight row, good', offTc: 20, offMode: 'detain' }] }));
    var t10 = tR.check.storms.filter(function (x) { return x.rp === '10-yr'; })[0];
    results.push({ name: 'Outlets: detaining off-site flow holds it to the site\'s rate, needs more storage, and is marked strongly recommended (required: pass-through)',
      pass: t10.srOff && Math.abs(t10.allow - t10.basisQ) < 1e-9 && tR.check.storage > pR.check.storage && tR.check.storageReq === pR.check.storageReq,
      actual: tR.check.storage, expected: pR.check.storage });
    var twoIn = oIn({ areas: [G.newArea({ area: 6, hsg: 'B', existing: 'Cultivated — Straight row, good', dev: 'manual', impAc: 2, sqrAc: 2 }),
        G.newArea({ area: 4, hsg: 'C', existing: 'Pasture — Good', dev: 'manual', impAc: 1.5, outlet: 1 })],
      outlets: [{ name: 'North' }, { name: 'East', tcPre: 20, tcPost: 10 }], newDecid: 10,
      practices: [{ type: 'bioretention', area: 1, impPct: 50, volume: 500, retains: true, drainsTo: 1, outlet: 0 },
        { type: 'wet-pond', area: 3, impPct: 40, volume: 1000, retains: false, drainsTo: -1, outlet: 1 }] });
    var twoOut = G.computeAll(twoIn), parts = G.outletInputs(twoIn);
    var wqSum = twoOut.outlets.reduce(function (t, R) { return t + R.wq.wqv; }, 0);
    results.push({ name: 'Outlets: two outlets split the site areas, practices (a link to another outlet is dropped) and trees by area; the outlets\' WQv add up to the site WQv',
      pass: parts[0].inp.areas.length === 1 && parts[1].inp.areas.length === 1 && parts[0].inp.practices.length === 1 && parts[0].inp.practices[0].drainsTo === -1 &&
        parts[0].cutLinks === 1 && Math.abs(parts[0].inp.newDecid - 6) < 1e-9 && Math.abs(wqSum - twoOut.entries[2].acct.wqvRequired) < 1 &&
        twoOut.outlets[1].run.entries[0].params.tcOverride === 20 / 60,
      actual: wqSum, expected: twoOut.entries[2].acct.wqvRequired });
    var twoRows = G.summaryRows(twoOut).map(function (r) { return r.label || ''; });
    results.push({ name: 'Outlets: with two outlets the summary shows the peak flows at each outlet and the detention for all outlets',
      pass: twoRows.indexOf('10-year peak flow, North') >= 0 && twoRows.indexOf('10-year peak flow, East') >= 0 &&
        twoRows.indexOf('Detention storage to the allowable release, all outlets') >= 0 && twoRows.indexOf('10-year peak flow') < 0, actual: 0, expected: 0 });
    var twoCity = JZ.evaluate('coralville', twoIn, twoOut);
    results.push({ name: 'Coralville with two outlets: a meadow limit at each outlet; detention = the sum of the outlets',
      pass: twoCity.multi && twoCity.outlets.length === 2 && twoCity.outlets[0].allowCfs > 0 && Math.abs(twoCity.design.storageCf - twoCity.outlets[0].storageCf - twoCity.outlets[1].storageCf) < 1,
      actual: twoCity.design.storageCf, expected: 0 });

    // Wet pond: the volume entered is the permanent pool, at least 2 × WQv (pond_pool_wqv_multiple), so half is credited.
    var wp = TR55.WQ.practiceAccounting([{ type: 'wet-pond', area: 4, impPct: 40, volume: 3000, retains: false, drainsTo: -1 },
      { type: 'wetland', area: 4, impPct: 40, volume: 3000, retains: false, drainsTo: -1 }], 40);
    results.push({ name: 'Wet pond: a 3,000 cf permanent pool is credited as 1,500 cf of WQv (pool ≥ 2 × WQv); a constructed wetland pool counts in full (1 × WQv)',
      pass: TR55.WQ.poolMultiple('wet-pond') === 2 && Math.abs(wp.rows[0].treated - Math.min(1500, wp.rows[0].wqv)) < 1e-6 &&
        Math.abs(wp.rows[1].treated - Math.min(3000, wp.rows[1].wqv)) < 1e-6 && wp.rows[0].wqv > 1500,
      actual: wp.rows[0].treated, expected: 1500 });
    // Rain gardens are a homeowner practice, never suggested for street runoff (lead, 2026-12-11).
    var rgHint = TR55.practiceType('rain-garden').hint || '';
    results.push({ name: 'The street practice starts as bioretention, never a rain garden; the rain garden type says owners add it after development and developers rarely build it',
      pass: !!G.addStreetPractice && /after development/.test(rgHint) && /rarely built by developers/.test(rgHint) && !/common area/.test(rgHint),
      actual: 0, expected: 0 });

    // Practices the developer builds on lots (step 5, proposed), on the 10-acre example: 30 lots with 2,200 sf of roof
    // (66,000 sf), 33,000 sf of roofs disconnected in step 4 (33,000 sf left).
    // Per lot: 2 × 55-gal barrels on 500 sf of roof, 300 sf permeable patio, 400 sf of roof to a rain garden.
    // WQv of 100% impervious = 0.95 × 1.25 in / 12 per sf.
    G.loadExample({ quiet: true });
    var exO = G.read();
    // One outlet and no off-site flow in the example (lead, 2026-12-15: keep it clean and simple).
    results.push({ name: 'Example: one site area, one outlet, no off-site flow; the Tc boxes stay in step 1',
      pass: exO.outlets.length === 1 && exO.areas.length === 1 && exO.areas[0].outlet === 0 && !(exO.outlets[0].offAc > 0) &&
        $('gd-areas').classList.contains('one-outlet') && !!document.querySelector('#gd-tc-pre-home #gd-tc-pre'),
      actual: exO.outlets.length, expected: 1 });
    var exAll = G.computeAll(G.read());
    var ck = G.checklist(G.read(), exAll).filter(function (x) { return !x.group; }).map(function (x) { return x.credit; });
    var reqK = G.requirementRows(G.read(), exAll);
    results.push({ name: 'Example: the construction and long-term checklist has one row per credit claimed (restoration, natural areas, prairie, disconnection, trees, bioretention, detention); requirement table: WQv short by 5,893 cf',
      pass: ['Soil quality restoration', 'Natural areas kept', 'Converted to native prairie', 'Disconnection', 'Trees', 'Bioretention', 'Detention'].every(function (c) { return ck.indexOf(c) >= 0; }) &&
        ck.length === 7 && reqK.filter(function (r) { return r.key === 'wqv'; })[0].text === 'Short by 5,893 cf',
      actual: ck.length, expected: 7 });
    // Planned detention basin (step 1, each outlet): storage only gives a screening estimate of the release; routed
    // releases entered replace it.
    var setO = function (id, val) { var el = $(id); el.value = val; el.dispatchEvent(new Event('input', { bubbles: true })); };
    var planRun = function (vol, rates) {
      G.loadExample({ quiet: true });
      setO('gdo-planVol-0', vol || '');
      Object.keys(rates || {}).forEach(function (rp) { setO('gdo-prate-' + rp + '-0', rates[rp]); });
      G.update();
      var i = G.read(), o = G.computeAll(i);
      return { inp: i, out: o, P: o.outlets[0].plan, req: G.requirementRows(i, o) };
    };
    var b40 = planRun(40000), b50 = planRun(55000);
    var qf40 = b40.req.filter(function (r) { return r.key === 'qf'; })[0], qf50 = b50.req.filter(function (r) { return r.key === 'qf'; })[0];
    results.push({ name: 'Planned basin, storage only: 40,000 cf is 14,500 cf less than the 54,500 cf estimate and the estimated release is above the allowable release in the 50- and 100-yr storms; 55,000 cf meets',
      pass: b40.P.short === 14500 && b40.P.over.join() === '50-yr,100-yr' && b40.P.storms.every(function (x) { return x.est; }) && qf40.status === 'short' &&
        b50.P.ok && qf50.status === 'ok' && /Detention basin meets/.test(qf50.text),
      actual: b40.P.short, expected: 14500 });
    var bR = planRun(30000, { '2-yr': 1.3, '5-yr': 5, '10-yr': 5.9, '25-yr': 10.4, '50-yr': 14.5, '100-yr': 19.5 });
    var stR = G.formState();
    G.fill(stR, { quiet: true });
    var reR = G.read().outlets[0];
    results.push({ name: 'Planned basin, routed releases: a 5-yr release above the natural-condition rate but below the existing 5-yr peak meets the required rate only (SR); entries survive save and reload',
      pass: bR.P.ok && bR.P.srOnly.join() === '5-yr' && !bR.P.est && reR.planVol === 30000 && reR.planRates['100-yr'] === 19.5,
      actual: bR.P.srOnly.length, expected: 1 });
    G.loadExample({ quiet: true });
    // Tree credit on detention storage: through the 50-yr storm only (lead 2026-12-15, tree_credit_detention_max_yr).
    var exT2 = G.computeAll(G.read()).outlets[0].check.storms;
    var s50 = exT2.filter(function (x) { return x.rp === '50-yr'; })[0], s100 = exT2.filter(function (x) { return x.rp === '100-yr'; })[0];
    results.push({ name: 'Tree credit: subtracted from detention storage through the 50-yr storm, not in the 100-yr (example: 100-yr 54,500 cf, 50-yr 47,300 cf)',
      pass: TR55.Detention.treeCreditFor('50-yr', 493) === 493 && TR55.Detention.treeCreditFor('100-yr', 493) === 0 && s100.store === 54500 && s50.store === 47300,
      actual: s100.store, expected: 54500 });
    // Practices that soak in or reuse water reduce detention storage in the 2- to 10-yr storms only (lead 2026-12-15).
    G.loadExample({ quiet: true });
    var pkA = G.computeAll(G.read()).outlets[0].check.storms;
    var pkRows = document.querySelectorAll('#practices-gd tbody tr'), pkR = pkRows[pkRows.length - 1].querySelector('.pr-retains');
    pkR.value = 'no'; pkR.dispatchEvent(new Event('change', { bubbles: true }));
    G.update();
    var pkB = G.computeAll(G.read()).outlets[0].check.storms;
    var pkS = function (st, rp) { return st.filter(function (x) { return x.rp === rp; })[0].store; };
    results.push({ name: 'Detention credit for practices: the example cells keep water (no underdrains); setting the 800 cf common-area cell to No raises the 10-yr estimate by 800 cf (27,800 -> 28,600) and leaves the 100-yr at 54,500 cf',
      pass: pkS(pkA, '10-yr') === 27800 && pkS(pkB, '10-yr') === 28600 && pkS(pkB, '100-yr') === 54500 && pkS(pkA, '100-yr') === 54500 && pkS(pkB, '25-yr') === pkS(pkA, '25-yr') &&
        TR55.Detention.practiceCreditFor('10-yr', 800) === 800 && TR55.Detention.practiceCreditFor('25-yr', 800) === 0,
      actual: pkS(pkA, '10-yr'), expected: 27800 });
    G.loadExample({ quiet: true });
    // Requirement summaries (guided-ledger.js): lines add up and match the example's figures.
    G.loadExample({ quiet: true });
    var lgI = G.read(), lgD = G.ledger(lgI, G.computeAll(lgI));
    var lgSum = function (a) { return a.reduce(function (s, x) { return s + x.cf; }, 0); };
    var lgW = lgD.wqv, lgR = lgD.rev;
    results.push({ name: 'Requirement summaries: WQv 29,981 - 18,255 (site design, 5 lines) - 5,833 (practices) = 5,893 cf; Rev 23,402 - 15,202 - 5,833 = 2,367 cf; detention 56,700 - 28,900 = 27,800 and 78,600 - 24,100 = 54,500 cf',
      pass: Math.round(lgW.required) === 29981 && Math.round(lgW.siteTotal) === 18255 && lgW.site.length === 5 && Math.round(lgW.pracTotal) === 5833 &&
        Math.abs(lgW.required - lgW.siteTotal - lgW.pracTotal - lgW.remaining) < 1 && Math.abs(lgSum(lgW.site) - lgW.siteTotal) < 1e-6 &&
        Math.round(lgR.required) === 23402 && Math.round(lgR.siteTotal) === 15202 && Math.abs(lgR.required - lgR.siteTotal - lgR.pracTotal - lgR.remaining) < 1 &&
        lgD.det.length === 2 && lgD.det[0].required === 56700 && lgD.det[0].remaining === 27800 && lgD.det[1].reduced === 24100,
      actual: Math.round(lgW.remaining), expected: 5893 });
    // Channel protection credits tree and disconnection storage when the Assumptions switch is on (proposed).
    G.loadExample({ quiet: true });
    var cpI = G.read(), cpOn = G.ledger(cpI, G.computeAll(cpI)).cpv;
    TR55.CONFIG.cpvSiteStorageCredit = false;
    var cpOff = G.ledger(G.read(), G.computeAll(G.read())).cpv;
    TR55.CONFIG.cpvSiteStorageCredit = true;
    results.push({ name: 'Channel protection: with the switch on, trees (493 cf) and restored-soil storage from disconnection (6,531 cf) with the 5,833 cf the cells keep, lower the 1-year runoff to hold to 14,912 cf; off, it is 21,937 cf',
      pass: Math.round(cpOn.storage.tree) === 493 && Math.round(cpOn.storage.disc) === 6531 && Math.round(cpOn.remaining) === 14912 &&
        Math.round(cpOff.remaining) === 21937 && cpOff.storage.total === 0 && Math.round(cpOn.runoffCut) === 21620,
      actual: Math.round(cpOn.remaining), expected: 14912 });
    // Soil quality restoration method (lead, 2026-12-16): restored lawn is credited only when the method steps are ticked.
    G.loadExample({ quiet: true });
    var sqA = G._last.acc.built.land.sqr, sqW = G._last.acc.design.acct.wqvRequired;
    $('gd-sqr-c3').checked = false; $('gd-sqr-c3').dispatchEvent(new Event('change', { bubbles: true }));
    var sqB = G._last.acc.built.land.sqr, sqWB = G._last.acc.design.acct.wqvRequired, sqMsg = $('gd-s3-live').textContent;
    var sqCk = G.checklist(G.read(), G.computeAll(G.read())).filter(function (x) { return x.credit === 'Soil quality restoration'; }).length;
    $('gd-sqr-method').value = '6'; $('gd-sqr-method').dispatchEvent(new Event('change', { bubbles: true }));
    var sqStep = $('gd-sqr-checks').textContent;
    G.loadExample({ quiet: true });
    var sqCk2 = G.checklist(G.read(), G.computeAll(G.read())).filter(function (x) { return x.credit === 'Soil quality restoration'; })[0];
    results.push({ name: 'Soil quality restoration: the example (Method 4, all four steps ticked) credits 4.5 ac; unticking one step drops the credit, raises the WQv and says why; Method 6 shows its own step; the checklist names the method',
      pass: Math.abs(sqA - 4.5) < 1e-9 && sqB === 0 && sqWB > sqW + 1 && /counted once the steps above are ticked/.test(sqMsg) && sqCk === 0 && /1 in of compost/.test(sqStep) &&
        $('gd-sqr-method').options.length === 8 && G.read().sqrMethod === '4' && G.read().sqrOk === true && !!sqCk2 && /Method 4/.test(sqCk2.amount) && /stripped before grading/.test(sqCk2.before),
      actual: sqB, expected: 0 });
    // The restored profile is taken as 8 in or more; no depth box and no other method (lead, 2026-12-18).
    G.loadExample({ quiet: true });
    var omNoBox = !$('gd-sqr-depth') && !$('gd-sqr-other') && !$('gd-hc-depth-box') && G.read().sqrDepth === '8+ in';
    var omNoOther = !Array.prototype.some.call($('gd-sqr-method').options, function (o) { return o.value === 'other'; }) && $('gd-sqr-method').options.length === 8;
    var omJur = /agreed on with the jurisdiction/.test($('gd-sqr-checks').textContent) && G.SQR_CHECKS.length === 5 && /8 in profile/.test($('gd-sqr-checks').textContent);
    var omNoTests = !/shovel|penetrometer|lab test/i.test($('gd-sqr-checks').textContent);
    $('gd-sqr-method').value = '1'; $('gd-sqr-method').dispatchEvent(new Event('change', { bubbles: true }));
    var omM1 = $('gd-sqr-c3').closest('label').hidden && $('gd-sqr-c4').closest('label').hidden;
    $('gd-sqr-c3').checked = false; $('gd-sqr-c4').checked = false;
    var omM1Ok = G.sqrConfirmed();
    $('gd-sqr-method').value = '4'; $('gd-sqr-method').dispatchEvent(new Event('change', { bubbles: true }));
    var omM4 = !$('gd-sqr-c3').closest('label').hidden && !G.sqrConfirmed();
    G.clear();
    var omBlank = $('gd-sqr-method').value === '' && !G.sqrConfirmed();
    results.push({ name: 'Soil restoration: no depth box (taken as 8 in or more), Methods 1 to 7 only, each step names the 8 in profile; a fifth box covers agreeing with the jurisdiction; no test methods named; Methods 1 and 2 drop the soil work and seeding-check boxes; Clear leaves no method chosen',
      pass: omNoBox && omNoOther && omJur && omNoTests && omM1 && omM1Ok && omM4 && omBlank, actual: 0, expected: 0 });
    G.loadExample({ quiet: true });
    // Disconnection credits roofs only; driveways on residential lots join the street drainage (lead, 2026-12-16).
    var dsSrc = G.wqvBySource(G._last.acc), dsLa = G._last.acc.built.land.areas[0];
    results.push({ name: 'Disconnection: roofs only (no pavement box; pavement read as 0); drives, walks and parking stay connected (0.93 ac) and are not in the street drainage (1.88 ac)',
      pass: !$('gd-disc-pave') && !$('gd-disc-streets') && G.read().discPavedSf === 0 && G.read().streetsToSwale === false &&
        Math.abs(dsSrc.rows[3].ac - dsLa.drives) < 1e-9 && Math.abs(dsSrc.rowAc - 1.88) < 1e-9 && dsSrc.rows[2].label === 'Streets',
      actual: +dsSrc.rows[3].ac.toFixed(2), expected: 0.93 });
    results.push({ name: 'Step 1: the basin box reads "Planned or existing detention basin" and says when to use it',
      pass: /Planned or existing detention basin/.test($('gd-outlets').textContent) && /built with capacity for this site/.test($('gd-outlets').textContent),
      actual: 0, expected: 0 });
    // Planning estimates are checked against the final plans before final design and approval (lead, 2026-12-21).
    G.loadExample({ quiet: true });
    var vfI = G.read(), vfO = G.computeAll(vfI);
    var vf = G.checklist(vfI, vfO).filter(function (x) { return x.group === 'verify'; });
    var vfN = G.needsList(vfI, vfO);
    results.push({ name: 'Checklist starts with the planning estimates to check against the final plans (impervious area, roof area 66,000 sf, drainage areas and soils, practice sizes); the needs list ends with the same reminder',
      pass: vf.length === 4 && vf[0].credit === 'Impervious area' && /estimated from the development type/.test(vf[0].amount) && /66,000 sf/.test(vf[1].amount) &&
        /final plans/.test(vfN[vfN.length - 1]) && G.checklist(vfI, vfO)[0].group === 'verify',
      actual: vf.length, expected: 4 });
    // Pretreatment ahead of each practice (lead, 2026-12-16): chosen in the row; blank gives a note; Other takes typed text.
    G.loadExample({ quiet: true });
    var ptRows = document.querySelectorAll('#practices-gd tbody tr'), ptSt = ptRows[0], ptCm = ptRows[ptRows.length - 1];
    var ptEx = G._last.acc.design.acct.practices.filter(function (r) { return TR55.UI.pretreatMissing(r, G._last.acc.design.acct.practices); }).length;
    ptCm.querySelector('.prd-pre').value = ''; ptCm.querySelector('.prd-pre').dispatchEvent(new Event('change', { bubbles: true }));
    G.update();
    var ptMsg = $('gd-prac-result').textContent;
    ptCm.querySelector('.prd-pre').value = 'other'; ptCm.querySelector('.prd-pre').dispatchEvent(new Event('change', { bubbles: true }));
    var ptTxtShown = !ptCm.querySelector('.prd-pre-txt').hidden;
    ptCm.querySelector('.prd-pre-txt').value = 'Stone diaphragm'; ptCm.querySelector('.prd-pre-txt').dispatchEvent(new Event('input', { bubbles: true }));
    G.update();
    var ptCk = G.checklist(G.read(), G.computeAll(G.read())).filter(function (x) { return x.credit === 'Bioretention'; })[0];
    results.push({ name: 'Pretreatment: the example rows have it (sump, forebay); a blank choice gives a step 5 note; Other shows a text box and the typed text reaches the checklist',
      pass: ptEx === 0 && ptSt.querySelector('.prd-pre').value === 'sump' && /choose the pretreatment ahead of it/.test(ptMsg) && ptTxtShown &&
        !!ptCk && /stone diaphragm/i.test(ptCk.done),
      actual: ptEx, expected: 0 });
    G.loadExample({ quiet: true });
    // Disturbed or unknown soils: the soil group helper sets C (not restored) or B (restored, verified) and marks the area.
    G.loadExample({ quiet: true });
    var dsPick = function (name, v) { var r = document.querySelector('input[name="' + name + '"][value="' + v + '"]'); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); };
    dsPick('gd-hc-hsg-g', 'graded'); dsPick('gd-hc-hsg-r', 'no'); G.useHelper('hsg');
    var dsA = G.read().areas[0], dsCk = G.checklist(G.read(), G.computeAll(G.read())).map(function (x) { return x.credit; });
    var dsRep = G.reportHtml(G.reportData());
    dsPick('gd-hc-hsg-r', 'restored'); G.useHelper('hsg');
    var dsB = G.read().areas[0];
    results.push({ name: 'Disturbed soils: "site already graded" and not restored sets group C, assumed; restored sets B; the report marks the area and the checklist asks for a soil investigation',
      pass: dsA.hsg === 'C' && dsA.soilBasis === 'unrestored' && dsB.hsg === 'B' && dsB.soilBasis === 'restored' &&
        dsCk.indexOf('Soil investigation confirms the soil group used') >= 0 && /assumed: disturbed, not restored/.test(dsRep),
      actual: dsA.hsg === 'C' ? 1 : 0, expected: 1 });
    G.loadExample({ quiet: true });
    // Where the outlet drains: site share of the watershed at the receiving point and guidance by type.
    var rcvN = G.receivingNotes({ recvType: 'ditch', recvSqmi: 0.1, impaired: true, pollutant: 'E. coli' }, 10);
    var rcvM = G.receivingNotes({ recvType: 'stream', recvSqmi: 0.5 }, 10);
    results.push({ name: 'Where the outlet drains: 10 ac of 0.1 sq mi (15.6%) is above the 10% point and of 0.5 sq mi (3.1%) is not; drainage district and impaired water guidance shown; large-watershed timing note below 5%',
      pass: /drainage district/.test(rcvN[0]) && /15\.6% of the 0\.10 sq mi/.test(rcvN[1]) && /farther downstream/.test(rcvN[1]) && /E\. coli/.test(rcvN[2]) &&
        /3\.1%/.test(rcvM[1]) && /at or above the receiving point/.test(rcvM[1]) && /holding water back near the bottom/.test(rcvM[2]),
      actual: rcvN.length, expected: 3 });
    // Large storms and safety (guided-safety.js): 500-year peak, drawdown, spillway, wet ground, checklist rows.
    G.loadExample({ quiet: true });
    var setS = function (id, v) { var el = $(id); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
    setS('gdo-planVol-0', 50000); setS('gdo-planDrawHr-0', 96); setS('gdo-planSpillCfs-0', 40);
    $('gd-wet').checked = true;
    G.update();
    var sIn = G.read(), sOut = G.computeAll(sIn), sS = G.safetyCheck(sOut.outlets[0], sIn);
    var sOv = G.requirementRows(sIn, sOut).filter(function (r) { return r.key === 'overflow'; })[0];
    var sCk = G.checklist(sIn, sOut).filter(function (x) { return x.group === 'safety'; }).map(function (x) { return x.credit; });
    results.push({ name: 'Large storms and safety: 500-year peak above the 100-year; a 96-hr basin drawdown and a spillway smaller than the 500-year peak are flagged; the overflow row says so; wet ground needs more detention; four safety rows in the checklist',
      pass: sS.p500 > sS.p100 && sS.flags.filter(function (x) { return x.level === 'warn'; }).length === 2 && sOv.status === 'short' && /500-year peak/.test(sOv.design) &&
        sS.wet && sS.wet.store > sS.wet.base && sS.wet.cn > sOut.entries[2].res.CN &&
        sCk.join('|') === 'Conveyance into, out of and between practices|Overflow routes and easements|Flood elevations|Openings next to flow paths, lot by lot' &&
        Math.abs(G.cnWet(70) - 23 * 70 / (10 + 0.13 * 70)) < 1e-9,
      actual: sS.flags.length, expected: 2 });
    $('gd-wet').checked = false;
    G.loadExample({ quiet: true });
    // Saved design file: save, change, compare, open again (guided-file.js).
    G.loadExample({ quiet: true });
    var fA = JSON.parse(JSON.stringify(G.designFile()));
    var fRows = document.querySelectorAll('#practices-gd tbody tr'), fVol = fRows[fRows.length - 1].querySelector('.pr-vol');
    fVol.value = 1500; fVol.dispatchEvent(new Event('input', { bubbles: true }));
    G.update();
    G.setCompare(fA);
    var fIn = G.read(), fC = G.comparison(fIn, G.computeAll(fIn));
    var fRep = G.reportHtml(G.reportData());
    var fB = JSON.parse(JSON.stringify(G.designFile()));
    G.clearCompare();
    G.loadExample({ quiet: true });
    G.openDesign(fB);
    var fBack = G.designFile();
    results.push({ name: 'Saved design file: comparing with the earlier file lists the changed practice volume and the WQv still to treat (5,893 -> 5,241 cf); the report has "Changes since the last submittal"; opening the later file restores every input and result; a file that is not a design is refused',
      pass: fA.format === G.FILE_FORMAT && fA.calculator === TR55.VERSION && fC.inputs.length === 1 && /volume/.test(fC.inputs[0].label) && fC.inputs[0].now === '1,500' &&
        fC.results.some(function (r) { return /Short by 5,241 cf/.test(r.now) && /Short by 5,893 cf/.test(r.was); }) && /Changes since the last submittal/.test(fRep) &&
        G.diffInputs(fB.state, fBack.state).length === 0 && G.diffResults(fB.results, fBack.results).length === 0 &&
        !!G.fileProblem({ format: 'other' }) && !G.fileProblem(fA),
      actual: fC.inputs.length, expected: 1 });
    G.loadExample({ quiet: true });
    // Practice design details (step 5, optional): checks, checklist, report, save and reload.
    G.loadExample({ quiet: true });
    var pRows = document.querySelectorAll('#practices-gd tbody tr');
    var cr = pRows[pRows.length - 1];   // the common-area bioretention, 800 cf
    var setP = function (c, v) { var el = cr.querySelector(c); el.value = v; el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); };
    setP('.pr-retains', 'yes'); setP('.prd-foot', 600); setP('.prd-depth', 1); setP('.prd-ud', 'none'); setP('.prd-rate', 0.1);
    setP('.prd-src', 'survey'); setP('.prd-pre', 'forebay'); setP('.prd-own', 'hoa');
    G.update();
    var dIn = G.read(), dOut = G.computeAll(dIn);
    var dRow = dOut.entries[2].acct.practices.filter(function (r) { return r.detail && r.detail.footSf; })[0];
    var dNotes = dRow ? G.practiceDetailNotes(dRow) : [];
    var dBio = G.checklist(dIn, dOut).filter(function (x) { return x.credit === 'Bioretention'; })[0];
    var dRep = G.reportHtml(G.reportData());
    var dState = G.formState();
    G.fill(dState, { quiet: true });
    var dBack = TR55.UI.readPractices('gd').filter(function (p) { return p.detail && p.detail.footSf; })[0];
    results.push({ name: 'Practice details: 800 cf in a 600 sf × 1 ft footprint, 0.1 in/hr with no underdrain (below 0.5 in/hr; drawdown about 120 hr over 72 hr) are flagged; the checklist asks for a rate test and names the HOA; the report has the details table; the details survive save and reload',
      pass: dNotes.length === 3 && /footprint/.test(dNotes[0]) && /0\.5/.test(dNotes[1]) && /about 120 hr/.test(dNotes[2]) &&
        /tested at the practice/.test(dBio.before) && /forebay/.test(dBio.done) && /Maintained by: HOA/.test(dBio.ongoing) &&
        /Practice design details/.test(dRep) && !!dBack && dBack.detail.footSf === 600 && dBack.detail.owner === 'hoa' && dBack.detail.rate === 0.1,
      actual: dNotes.length, expected: 3 });
    G.loadExample({ quiet: true });
    var bare = oIn({ areas: [G.newArea({ area: 2, hsg: 'B', existing: 'Cultivated — Straight row, good', dev: 'manual', impAc: 0.5 })], sqrDepth: '8+ in' });
    var bareCk = G.checklist(bare, G.computeAll(bare)).filter(function (x) { return !x.group; }).map(function (x) { return x.credit; });
    results.push({ name: 'Checklist: a design that claims no site design credit lists only detention',
      pass: bareCk.length === 1 && bareCk[0] === 'Detention', actual: bareCk.length, expected: 1 });
    $('gd-add-area').click();
    $('gd-add-outlet').click();
    var outSel = document.querySelector('#gd-areas select[data-a="1"][data-k="outlet"]');
    outSel.value = '1'; outSel.dispatchEvent(new Event('change', { bubbles: true }));
    var exT = G.read();
    results.push({ name: 'Add outlet: the second site area can drain to outlet 2 and the Tc boxes move into the outlet rows',
      pass: exT.outlets.length === 2 && exT.areas[1].outlet === 1 && !$('gd-areas').classList.contains('one-outlet') &&
        !!document.querySelector('#gd-outlets .gdo-slot #gd-tc-pre'),
      actual: exT.areas[1].outlet, expected: 1 });
    G.removeOutlet(1);
    var exR = G.read();
    results.push({ name: 'Removing an outlet sends its site areas to outlet 1 and puts the step 1 Tc boxes back',
      pass: exR.outlets.length === 1 && exR.areas[1].outlet === 0 && $('gd-areas').classList.contains('one-outlet') && !!document.querySelector('#gd-tc-pre-home #gd-tc-pre'),
      actual: exR.outlets.length, expected: 1 });
    G.loadExample({ quiet: true });
    var setL = function (id, val) { $(id).value = val; $(id).dispatchEvent(new Event('input', { bubbles: true })); };
    var lotRowsNow = function () { return Array.prototype.slice.call(document.querySelectorAll('#practices-gd tbody tr[data-lot="1"]')); };
    // The example disconnects all downspouts; these tests disconnect half (33,000 sf) so roofs are left for lot practices.
    setL('gd-disc-sf', 33000);
    setL('gd-lot-rb-n', 2); setL('gd-lot-rb-gal', 55); setL('gd-lot-rb-roof', 500); setL('gd-lot-pp', 300); setL('gd-lot-rg', 400);
    $('gd-lot-rb-drain').checked = false;
    G.update();
    var noDrain = G.addLotPractices();
    results.push({ name: 'Lot practices: rain barrels without a slow drain get no row, and the message says why (30 lots filled from step 1)',
      pass: $('gd-lot-n').value === '30' && lotRowsNow().length === 2 && !lotRowsNow().some(function (tr) { return tr.querySelector('.pr-type').value === 'rwh'; }) &&
        /no credit without a slow drain/.test($('gd-lot-msg').textContent) && noDrain.rows.length === 2,
      actual: lotRowsNow().length, expected: 2 });
    $('gd-lot-rb-drain').checked = true;
    G.update();
    G.addLotPractices();
    var lotRows = lotRowsNow();
    var lr = function (i, cls) { return lotRows[i] ? lotRows[i].querySelector(cls).value : ''; };
    var rv100 = 0.95 * 1.25 / 12;
    results.push({ name: 'Lot practices: with a slow drain the button adds three rows in input order (rain barrels, permeable pavement, rain garden), 100% impervious, all retain volume',
      pass: lotRows.length === 3 && lr(0, '.pr-type') === 'rwh' && lr(1, '.pr-type') === 'perm-pave' && lr(2, '.pr-type') === 'rain-garden' &&
        lotRows.every(function (tr) { return tr.querySelector('.pr-imp').value === '100' && tr.querySelector('.pr-retains').value === 'yes'; }),
      actual: lotRows.length, expected: 3 });
    check('Lot practices: rain barrels = 30 × 2 × 55 gal ÷ 7.48 × 50% = 221 cf (below the 1,484 cf WQv of their roofs)',
      parseFloat(lr(0, '.pr-vol')), Math.round(30 * 2 * 55 / 7.48 * 0.5), 1e-9);
    check('Lot practices: permeable patio 30 × 300 sf = 0.2066 ac, volume = its WQv (891 cf)', parseFloat(lr(1, '.pr-vol')),
      Math.round(TR55.WQ.wqvCf(0.2066, 100)), 1e-9);
    check('Lot practices: rain garden drains 30 × 400 sf = 0.2755 ac', parseFloat(lr(2, '.pr-area')), 0.2755, 1e-9);
    check('Lot practices: rain garden volume = WQv of 12,000 sf of roof = 1,188 cf', parseFloat(lr(2, '.pr-vol')), rv100 * 12000, 1 / 1188);
    var lotAcct = G._last.acc.design.acct.practices.filter(function (r) { return r.type === 'rain-garden' || r.type === 'perm-pave'; });
    results.push({ name: 'Lot practices: the rain garden and patio rows are credited in full and kept toward the recharge volume',
      pass: lotAcct.length === 2 && lotAcct.every(function (r) { return r.retains && Math.abs(r.treated - r.volume) < 1 && r.retained > 0; }),
      actual: lotAcct.length, expected: 2 });
    G.addLotPractices();
    results.push({ name: 'Lot practices: clicking the button again replaces the lot rows instead of adding more',
      pass: lotRowsNow().length === 3, actual: lotRowsNow().length, expected: 3 });
    var cap = G.lotPracticeRows({ lots: 20, barrels: 4, gallons: 100, barrelRoofSf: 200, barrelDrain: true }).rows[0];
    check('Lot practices: 20 × 4 × 100 gal × 50% = 535 cf of barrels on 200 sf of roof each is capped at the roofs’ WQv (396 cf)',
      cap.volume, Math.round(TR55.WQ.wqvCf(+(20 * 200 / 43560).toFixed(4), 100)), 1e-9);
    // Roof budget: 66,000 − 33,000 − 15,000 (barrels) − 12,000 (rain gardens) = 6,000 sf left.
    var bud = G.lotRoofBudget(G._last.inp, G._last.acc.built.land);
    results.push({ name: 'Lot practices: roof budget 66,000 − 33,000 disconnected − 15,000 to barrels − 12,000 to rain gardens = 6,000 sf left, shown in the box; the button is enabled',
      pass: Math.abs(bud.roofs - 66000) < 1 && Math.abs(bud.left - 6000) < 1 && /= 6,000 sf left/.test($('gd-lot-budget').textContent) &&
        !$('gd-lot-add').disabled && $('gd-lot-block').hidden, actual: Math.round(bud.left), expected: 6000 });
    // Block: 700 sf of roof per lot to rain gardens makes 15,000 + 21,000 = 36,000 sf, more than the 33,000 sf left after step 4.
    setL('gd-lot-rg', 700);
    var volBefore = lotRowsNow().map(function (tr) { return tr.querySelector('.pr-vol').value; }).join(',');
    var blocked = G.addLotPractices();
    results.push({ name: 'Lot practices: roofs entered (15,000 + 21,000 sf) more than the 33,000 sf left after step 4 disable the button with a reason, and no rows are added or changed',
      pass: $('gd-lot-add').disabled && !$('gd-lot-block').hidden && /33,000 sf/.test($('gd-lot-block').textContent) && blocked.blocked === true &&
        lotRowsNow().map(function (tr) { return tr.querySelector('.pr-vol').value; }).join(',') === volBefore,
      actual: lotRowsNow().length, expected: 3 });
    setL('gd-lot-rg', 400);
    // After the rows exist, more roof disconnected in step 4 (40,000 sf): 27,000 + 40,000 > 66,000 sf.
    setL('gd-disc-sf', 40000);
    var lotW = G._last.acc.built.land.warn.filter(function (w) { return /lot practices/.test(w); });
    G.go(G.STEPS.length - 1, false);
    var sumHas = /lot practices/.test($('gd-summary').textContent);
    var rd = G.reportData();
    var repHas = rd && rd.warnings.some(function (w) { return /lot practices/.test(w) && /same roof twice/.test(w); });
    var repBarrel = rd && rd.assumptions.some(function (x) { return /Rain barrel credit/.test(x.name) && +x.value === 50 && x.status === 'default'; });
    G.go(4, false);
    var s5Has = /lot practices/.test($('gd-prac-result').textContent);
    results.push({ name: 'Lot practices: more roof disconnected in step 4 after the rows exist (40,000 sf) gives a warning in step 5, the summary and the report warnings; the report lists the 50% barrel credit as an assumed value',
      pass: lotW.length === 1 && s5Has && sumHas && !!repHas && !!repBarrel && $('gd-lot-add').disabled,
      actual: lotW.length, expected: 1 });
    results.push({ name: 'Lot practices: the barrel credit (50%) is CONFIG.lotPractices.barrelCreditPct, shown on the Assumptions tab',
      pass: C.lotPractices && C.lotPractices.barrelCreditPct === 50 && !!$('cfg-lp-barrel') && parseFloat($('cfg-lp-barrel').value) === 50 &&
        $('gd-lot-rb-pct').textContent === '50%', actual: C.lotPractices ? C.lotPractices.barrelCreditPct : 0, expected: 50 });
    delete $('gd-lot-n').dataset.user;
    G.LOT_IDS.forEach(function (id) { $(id).value = ''; });
    G.LOT_CHECKS.forEach(function (id) { $(id).checked = false; });
    $('gd-lot-msg').textContent = '';

    // Advanced tab: a change after results exist shows "Inputs changed" near the button and on the Results tab;
    // Calculate & Compare clears it (lead, 2026-12-11). Runs the fixed case, then puts the Advanced tab back.
    if (TR55.UI.runCalculation && $('calc-stale')) {
      var had0 = TR55.UI._hasResults, stale0 = TR55.UI.isStale(), ent0 = TR55.UI._lastEntries, adv0 = G.readAdvanced();
      var resIds = ['results-container', 'wqv-results', 'gap-results', 'detention-results', 'wq-results', 'detail-results'], resHtml = {};
      resIds.forEach(function (id) { if ($(id)) resHtml[id] = $(id).innerHTML; });
      try {
        G.fill(TR55.UI.FIXED_CASE, { resetWalks: true, quiet: true });
        G.writeAdvanced(G.toSnapshot(G.read()));
        TR55.UI._hasResults = false; TR55.UI.clearStale();
        $('storm-type').dispatchEvent(new Event('change', { bubbles: true }));
        var noResNoNote = !TR55.UI.isStale();
        var ran = TR55.UI.runCalculation({ quiet: true, stay: true });
        $('storm-type').dispatchEvent(new Event('change', { bubbles: true }));
        var shown = TR55.UI.isStale() && !$('results-stale').hidden && $('btn-calculate').classList.contains('is-stale') &&
          /Inputs changed\. Press Calculate & Compare to update the results\./.test($('calc-stale').textContent);
        TR55.UI.runCalculation({ quiet: true, stay: true });
        var cleared = !TR55.UI.isStale() && $('results-stale').hidden && !$('btn-calculate').classList.contains('is-stale');
        results.push({ name: 'Advanced tab: after results exist, a change shows "Inputs changed. Press Calculate & Compare to update the results." near the button and on the Results tab, with the button highlighted; Calculate & Compare clears it (no notice before any results)',
          pass: noResNoNote && ran === true && shown && cleared, actual: (shown ? 1 : 0) + (cleared ? 1 : 0), expected: 2 });
      } finally {
        G.writeAdvanced(adv0);
        resIds.forEach(function (id) { if ($(id)) $(id).innerHTML = resHtml[id]; });
        TR55.UI._lastEntries = ent0;
        if (ent0) TR55.UI.renderCharts(ent0);
        TR55.UI._hasResults = had0;
        TR55.UI.setStale(stale0);
      }
    }
  } finally {
    C.jurisdiction.openSpaceConditionBasis = basis0; C.methods.treeMethod = tree0; C.assumed.roofSf = roof0;
    ['hsg', 'cover', 'woods'].forEach(function (k) { $('gd-hc-' + k + '-box').open = false; $('gd-hc-' + k + '-msg').textContent = ''; });
    document.querySelectorAll('#tab-guided .gd-choose input[type=radio]').forEach(function (r) { r.checked = false; });
    G.fill(form0, { quiet: true });
    TR55.UI.restoreGuidedWalks(walk0);
    G.go(step0, false);
  }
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
