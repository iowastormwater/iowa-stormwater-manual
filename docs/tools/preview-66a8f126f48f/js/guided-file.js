/**
 * Guided mode: save a design to a file, open it again, and compare it with an earlier file.
 *
 * The file is JSON written in the browser and downloaded; nothing is sent anywhere. It holds every guided input
 * (G.formState plus the walk-through, helper and lot practice boxes), the Assumptions tab values that differ from
 * the defaults, the calculator version and date, and a copy of the main results (used when comparing).
 */
(function () {
  'use strict';
  window.TR55 = window.TR55 || {};
  var G = TR55.Guided = TR55.Guided || {};
  var $ = function (id) { return document.getElementById(id); };
  var f = function (n, d) { return TR55.UI.formatNum(n, d || 0); };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };

  G.FILE_FORMAT = 'iswmm-site-design';
  G.FILE_FORMAT_VERSION = 1;
  // Input boxes outside G.formState that a saved design keeps: walk-throughs, "Help me choose" answers, lot practices.
  var BOX_PREFIXES = ['gd-tcw-', 'gd-de-', 'gd-hc-', 'gd-lot-'];

  // ---------------------------------------------------------------------------
  // Assumptions tab: values that differ from the defaults, as { 'a.b.c': value }
  // ---------------------------------------------------------------------------
  var flatten = function (o, pre, out) {
    out = out || {};
    if (o === null || typeof o !== 'object') { out[pre] = o; return out; }
    Object.keys(o).forEach(function (k) { flatten(o[k], pre ? pre + '.' + k : k, out); });
    return out;
  };
  G.configChanges = function () {
    var base = TR55.UI._defaultConfig;
    if (!base) return {};
    var now = flatten(TR55.CONFIG, ''), was = flatten(base, ''), ch = {};
    Object.keys(now).forEach(function (k) { if (JSON.stringify(now[k]) !== JSON.stringify(was[k])) ch[k] = now[k]; });
    return ch;
  };
  G.applyConfigChanges = function (ch) {
    if (!TR55.UI._defaultConfig) return;
    TR55.CONFIG = JSON.parse(JSON.stringify(TR55.UI._defaultConfig));
    Object.keys(ch || {}).forEach(function (path) {
      var keys = path.split('.'), o = TR55.CONFIG;
      for (var i = 0; i < keys.length - 1; i++) {
        if (o[keys[i]] === undefined || o[keys[i]] === null || typeof o[keys[i]] !== 'object') o[keys[i]] = {};
        o = o[keys[i]];
      }
      o[keys[keys.length - 1]] = ch[path];
    });
    ['buildAssumptionsPanel', 'buildMethodsCard', 'refreshMethodText', 'syncCanopyTab', 'updateAllCNs', 'showTcMin'].forEach(function (fn) {
      if (typeof TR55.UI[fn] === 'function') { try { TR55.UI[fn](); } catch (e) { /* tab not built */ } }
    });
  };

  // ---------------------------------------------------------------------------
  // Boxes outside the main form state
  // ---------------------------------------------------------------------------
  G.readBoxes = function () {
    var o = {};
    document.querySelectorAll('#tab-guided input[id], #tab-guided select[id]').forEach(function (el) {
      if (!BOX_PREFIXES.some(function (p) { return el.id.indexOf(p) === 0; })) return;
      if (el.type === 'radio') { if (el.checked) o[el.id] = true; return; }
      if (el.type === 'checkbox') { o[el.id] = el.checked; return; }
      if (el.value !== '') o[el.id] = el.value;
    });
    return o;
  };
  G.fillBoxes = function (o) {
    Object.keys(o || {}).forEach(function (id) {
      var el = $(id);
      if (!el || !BOX_PREFIXES.some(function (p) { return id.indexOf(p) === 0; })) return;
      if (el.type === 'radio' || el.type === 'checkbox') el.checked = !!o[id]; else el.value = o[id];
    });
  };

  // ---------------------------------------------------------------------------
  // Results kept in the file (for comparison): [{ key, label, value, unit, dec }]
  // ---------------------------------------------------------------------------
  G.resultList = function (inp, out) {
    var list = [];
    var add = function (key, label, value, unit, dec) {
      if (value === null || value === undefined || (typeof value === 'number' && !isFinite(value))) return;
      list.push({ key: key, label: label, value: typeof value === 'number' ? +value.toFixed(dec || 0) : value, unit: unit || '', dec: dec || 0 });
    };
    G.summaryRows(out).forEach(function (r) {
      if (r.group) return;
      add('sum:' + r.label, r.label + ', this design', r.d, r.unit, r.dec);
    });
    if (G.requirementRows) G.requirementRows(inp, out).forEach(function (r) { add('req:' + r.key, r.label, r.text, ''); });
    (out.outlets || []).forEach(function (R) {
      if (!R.plan) return;
      add('plan:' + R.k, (inp.outlets.length > 1 ? R.name + ': detention basin' : 'Detention basin'), G.planVerdict(R.plan).text, '');
    });
    return list;
  };

  // ---------------------------------------------------------------------------
  // Inputs as readable rows: [{ key, label, value }]
  // ---------------------------------------------------------------------------
  var LABELS = {
    name: 'Project name', county: 'County', jur: 'City or county code', tcPre: 'Time of concentration today (min)',
    tcPost: 'Time of concentration after development (min)', woodsCond: 'Woods condition', tsi: 'Timber stand improvement',
    sqrDepth: 'Restored topsoil profile (including tillage depth)', om: 'Organic matter (%)', newDecid: 'New deciduous trees', newEver: 'New evergreen trees',
    sizeDecid: 'Deciduous tree size', sizeEver: 'Evergreen tree size', preservedTrees: 'Existing trees kept',
    discArea: 'Site area receiving disconnected runoff', discRoofSf: 'Roofs directed to restored soil (sf)',
    sqrMethod: 'Soil restoration method', sqrOther: 'Soil restoration method described', sqrOk: 'Soil restoration steps confirmed', discPavedSf: 'Drives and walks directed to restored soil (sf)', discRecvAc: 'Restored lawn receiving it (ac)',
    discOk: 'Disconnection meets the limits', streetsToSwale: 'Streets drain to swales',
    roofSfPerLot: 'Roof area per lot (sf)', wetCheck: 'Wet-ground check of the 100-year storm', wqModel: 'Water quality model', wqResult: 'Water quality model result'
  };
  var AREA_LABELS = { name: 'name', area: 'area (ac)', hsg: 'soil group', existing: 'land cover today', dev: 'development type',
    impAc: 'impervious area (ac)', woodsAc: 'woods kept (ac)', bufferAc: 'stream buffer kept (ac)', sqrAc: 'restored (ac)',
    prairieConvAc: 'converted to prairie (ac)', outlet: 'drains to outlet', lots: 'lots', soilBasis: 'soil basis' };
  var PR_LABELS = { type: 'type', area: 'drainage area (ac)', impPct: 'impervious (%)', volume: 'volume (cf)', retains: 'retains volume',
    outlet: 'outlet' };
  var OUT_LABELS = { name: 'name', basis: 'allowable release basis', tcPre: 'Tc today (min)', tcPost: 'Tc after (min)', offAc: 'off-site area (ac)',
    offHsg: 'off-site soil group', offCover: 'off-site cover', offTc: 'off-site Tc (min)', offMode: 'off-site flow', planVol: 'detention basin storage (cf)',
    planDrawHr: 'detention basin drawdown (hr)', planSpillCfs: 'emergency spillway capacity (cfs)', planDamFt: 'embankment height (ft)', planPoolCf: 'permanent pool (cf)',
    recvType: 'receiving water', recvSqmi: 'drainage area at the receiving point (sq mi)', impaired: 'drains to an impaired water', pollutant: 'pollutant of concern' };
  var show = function (v) {
    if (v === true) return 'yes';
    if (v === false) return 'no';
    if (v === null || v === undefined || v === '') return '—';
    if (typeof v === 'number') return f(v, Math.abs(v) < 10 && v % 1 ? 2 : 0);
    if (!isNaN(parseFloat(v)) && isFinite(v)) return f(+v, Math.abs(+v) < 10 && +v % 1 ? 2 : 0);
    return String(v);
  };
  G.inputRows = function (state) {
    var rows = [], s = state || {};
    var add = function (key, label, v) { if (v === undefined) return; rows.push({ key: key, label: label, value: show(v) }); };
    Object.keys(LABELS).forEach(function (k) { if (k in s) add(k, LABELS[k], s[k]); });
    (s.areas || []).forEach(function (a, i) {
      var nm = 'Site area ' + (i + 1) + (a.name ? ' (' + a.name + ')' : '');
      Object.keys(AREA_LABELS).forEach(function (k) {
        if (k in a && k !== 'name') add('area' + i + '.' + k, nm + ': ' + AREA_LABELS[k], k === 'soilBasis' ? (G.SOIL_BASIS[a[k] || ''] || a[k]) : a[k]);
      });
    });
    (s.outlets || []).forEach(function (o, i) {
      var nm = 'Outlet ' + (i + 1) + (o.name ? ' (' + o.name + ')' : '');
      Object.keys(OUT_LABELS).forEach(function (k) {
        if (!(k in o) || k === 'name') return;
        add('out' + i + '.' + k, nm + ': ' + OUT_LABELS[k], /^plan|^offAc$|^offTc$|^recvSqmi$/.test(k) && !o[k] ? '' : k === 'recvType' ? (G.RECEIVING.filter(function (x) { return x[0] === o[k]; }).map(function (x) { return x[1]; })[0] || '') : o[k]);
      });
      Object.keys(o.planRates || {}).forEach(function (rp) { add('out' + i + '.prate.' + rp, nm + ': basin release, ' + rp + ' (cfs)', o.planRates[rp]); });
      Object.keys(o.rates || {}).forEach(function (rp) { add('out' + i + '.rate.' + rp, nm + ': allowable release entered, ' + rp + ' (cfs)', o.rates[rp]); });
    });
    (s.practices || []).forEach(function (p, i) {
      var t = TR55.practiceType(p.type);
      var nm = 'Practice ' + (i + 1) + ' (' + (t ? t.label : p.type) + ')';
      Object.keys(PR_LABELS).forEach(function (k) { if (k in p && k !== 'type') add('pr' + i + '.' + k, nm + ': ' + PR_LABELS[k], p[k]); });
      if (p.detail) Object.keys(p.detail).forEach(function (k) { add('pr' + i + '.d.' + k, nm + ': ' + k, p.detail[k]); });
    });
    Object.keys(s.project || {}).forEach(function (k) { add('proj.' + k, 'Project ' + k, s.project[k]); });
    return rows;
  };

  // ---------------------------------------------------------------------------
  // Save and open
  // ---------------------------------------------------------------------------
  G.designFile = function () {
    var inp = G.read(), results = [];
    try { results = G.resultList(inp, G.computeAll(inp)); } catch (e) { results = []; }   // an unfinished design still saves
    return { format: G.FILE_FORMAT, formatVersion: G.FILE_FORMAT_VERSION, calculator: TR55.VERSION, saved: new Date().toISOString(),
      state: G.formState(), boxes: G.readBoxes(), config: G.configChanges(), results: results };
  };
  var slug = function (s) { return (s || 'site-design').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'site-design'; };
  G.saveDesign = function () {
    var file = G.designFile();
    var blob = new Blob([JSON.stringify(file, null, 1)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slug(file.state.name) + '-' + file.saved.slice(0, 10) + '.iswmm.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    return file;
  };
  /** Check a parsed file; returns an error message or ''. */
  G.fileProblem = function (file) {
    if (!file || typeof file !== 'object' || file.format !== G.FILE_FORMAT || !file.state) return 'This is not a design file saved by this calculator.';
    if (file.formatVersion > G.FILE_FORMAT_VERSION) return 'This file was saved by a newer version of the calculator. Reload the page and try again.';
    return '';
  };
  var safeResults = function () { try { var i = G.read(); return G.resultList(i, G.computeAll(i)); } catch (e) { return []; } };
  var msg = function (t, bad) { var el = $('gd-file-msg'); if (el) { el.innerHTML = t; el.className = 'hint gd-file-msg' + (bad ? ' practice-warn' : ''); } };

  /** Fill the form from a saved design. Returns notes for the user. */
  G.openDesign = function (file) {
    var p = G.fileProblem(file);
    if (p) { msg(esc(p), true); return null; }
    G.applyConfigChanges(file.config);
    G.fill(file.state, { resetWalks: true });
    G.fillBoxes(file.boxes);
    G.update();
    var notes = ['Opened the design saved ' + esc(String(file.saved).slice(0, 10)) + '.'];
    if (file.calculator && file.calculator !== TR55.VERSION) {
      notes.push('It was saved with calculator version ' + esc(file.calculator) + '; this is version ' + esc(TR55.VERSION) +
        '. Results are recalculated with this version' + (G.diffResults(file.results, safeResults()).length
          ? ', and some differ from the saved results (open "Compare with an earlier file" and choose the same file to see them).' : '; they match the saved results.'));
    }
    msg(notes.join(' '));
    return notes;
  };

  // ---------------------------------------------------------------------------
  // Compare
  // ---------------------------------------------------------------------------
  G.diffInputs = function (earlier, now) {
    var a = G.inputRows(earlier), b = G.inputRows(now), map = {}, rows = [];
    a.forEach(function (r) { map[r.key] = r; });
    b.forEach(function (r) {
      var o = map[r.key];
      if (!o) { if (r.value !== '—') rows.push({ label: r.label, was: '—', now: r.value }); return; }
      if (o.value !== r.value) rows.push({ label: r.label, was: o.value, now: r.value });
      delete map[r.key];
    });
    Object.keys(map).forEach(function (k) { if (map[k].value !== '—') rows.push({ label: map[k].label, was: map[k].value, now: 'removed' }); });
    return rows;
  };
  G.diffResults = function (earlier, now) {
    var map = {}, rows = [];
    (earlier || []).forEach(function (r) { map[r.key] = r; });
    var txt = function (r) { return typeof r.value === 'number' ? f(r.value, r.dec) + (r.unit ? ' ' + r.unit : '') : String(r.value); };
    (now || []).forEach(function (r) {
      var o = map[r.key];
      if (!o) rows.push({ label: r.label, was: '—', now: txt(r) });
      else if (txt(o) !== txt(r)) rows.push({ label: r.label, was: txt(o), now: txt(r) });
      delete map[r.key];
    });
    Object.keys(map).forEach(function (k) { rows.push({ label: map[k].label, was: txt(map[k]), now: '—' }); });
    return rows;
  };
  G.setCompare = function (file) {
    var p = G.fileProblem(file);
    if (p) { msg(esc(p), true); return false; }
    G._compareWith = file;
    msg('Comparing with the design saved ' + esc(String(file.saved).slice(0, 10)) + '.');
    G.update();
    return true;
  };
  G.clearCompare = function () { G._compareWith = null; msg(''); G.update(); };
  /** The comparison: { file, inputs: [...], results: [...] } or null. */
  G.comparison = function (inp, out) {
    var file = G._compareWith;
    if (!file) return null;
    var now = [];
    try { now = G.resultList(inp, out); } catch (e) { now = []; }
    return { file: file, inputs: G.diffInputs(file.state, G.formState()), results: G.diffResults(file.results, now) };
  };
  var table = function (rows, cls) {
    return '<table class="' + cls + ' gd-changes"><thead><tr><th scope="col" class="td-left l">Item</th><th scope="col" class="td-left l">Earlier</th>' +
      '<th scope="col" class="td-left l">Now</th></tr></thead><tbody>' + rows.map(function (r) {
        return '<tr><th scope="row" class="td-left l">' + esc(r.label) + '</th><td class="td-left l">' + esc(r.was) + '</td><td class="td-left l">' + esc(r.now) + '</td></tr>';
      }).join('') + '</tbody></table>';
  };
  /** Screen (collapsed section, opened) or report (opts.report) markup for the comparison. */
  G.compareHtml = function (inp, out, opts) {
    opts = opts || {};
    var C = G.comparison(inp, out);
    if (!C) return '';
    var when = esc(String(C.file.saved).slice(0, 10));
    var cls = opts.report ? 'rp-t' : 'results-table gd-sum-table';
    var body = '<p class="' + (opts.report ? 'rp-p' : 'hint') + '">Earlier file: saved ' + when + ' with calculator version ' + esc(C.file.calculator || '?') + '.' +
      (C.file.calculator !== TR55.VERSION ? ' Results that changed may reflect method updates as well as design changes.' : '') + '</p>' +
      (opts.report ? '<h3>Inputs changed</h3>' : '<h5>Inputs changed</h5>') + (C.inputs.length ? table(C.inputs, cls) : '<p class="' + (opts.report ? 'rp-p' : 'hint') + '">None.</p>') +
      (opts.report ? '<h3>Results changed</h3>' : '<h5>Results changed</h5>') + (C.results.length ? table(C.results, cls) : '<p class="' + (opts.report ? 'rp-p' : 'hint') + '">None.</p>');
    if (opts.report) return '<h2>Changes since the last submittal</h2>' + body;
    return '<details class="gd-details" id="gd-compare-box" open><summary>Changes since the earlier file (' + C.inputs.length + ' inputs, ' + C.results.length +
      ' results)</summary>' + body + '<button type="button" class="btn btn-sm btn-outline" id="gd-compare-clear">Stop comparing</button></details>';
  };

  // ---------------------------------------------------------------------------
  // Buttons
  // ---------------------------------------------------------------------------
  var readFile = function (input, done) {
    var file = input.files && input.files[0];
    if (!file) return;
    var r = new FileReader();
    r.onload = function () {
      var data = null;
      try { data = JSON.parse(r.result); } catch (e) { msg('This file could not be read. Choose a design file saved by this calculator.', true); }
      input.value = '';
      if (data) done(data);
    };
    r.readAsText(file);
  };
  G.initFile = function () {
    if (!$('gd-save')) return;
    $('gd-save').addEventListener('click', function () { G.saveDesign(); msg('Design saved to your downloads folder.'); });
    $('gd-open').addEventListener('click', function () { $('gd-open-file').click(); });
    $('gd-open-file').addEventListener('change', function () { readFile(this, G.openDesign); });
    $('gd-compare').addEventListener('click', function () { $('gd-compare-file').click(); });
    $('gd-compare-file').addEventListener('change', function () { readFile(this, G.setCompare); });
    document.addEventListener('click', function (ev) { if (ev.target && ev.target.id === 'gd-compare-clear') G.clearCompare(); });
  };
})();
