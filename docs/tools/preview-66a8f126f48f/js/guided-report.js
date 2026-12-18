/**
 * Guided design: reviewer report (print) and spreadsheet export (CSV).
 *
 * Both come from one data object, G.reportData(), built from the guided
 * answers, the same run as the Summary (G.compute), the method choices and
 * every assumed or changed value. G.print fills #gd-report and prints it;
 * G.csv returns the spreadsheet text and G.downloadCsv saves it.
 * Loaded after guided.js.
 */
(function () {
  'use strict';
  var G = TR55.Guided;
  var $ = function (id) { return document.getElementById(id); };
  var f = function (n, d) { return TR55.UI.formatNum(n, d || 0); };
  var esc = function (t) { return String(t === undefined || t === null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var strip = function (h) { var d = document.createElement('div'); d.innerHTML = h; return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  var round = function (v, d) { var p = Math.pow(10, d || 0); return Math.round(v * p) / p; };

  // ---------------------------------------------------------------------------
  // Method choices, marked default or changed
  // ---------------------------------------------------------------------------
  /** The method choices in use: [{ name, choice, short, isDefault, source }]. */
  G.methodList = function () {
    var c = TR55.CONFIG, m = c.methods, D = TR55.DEFAULT_METHODS || {};
    var base = TR55.UI._defaultConfig || c;
    var original = m.volumeRule === 'original', local = m.revDepthOption === 'local';
    var cond = (c.jurisdiction.openSpaceConditionBasis || 'credit') === 'condition';
    var canopy = m.treeMethod === 'canopy', routed = (m.soilStorageCredit || 'routed') !== 'all';
    var sr = c.soilRestoration.perviousCnCredit;
    return [
      { name: 'Recharge and water quality volume', isDefault: m.volumeRule === D.volumeRule && m.revDepthOption === D.revDepthOption,
        choice: original ? 'Rev ' + c.unifiedSizing.revDepth + ' in and RRv ' + c.unifiedSizing.rrvDepth + ' in, both from Rv (ISWEP calculator)'
          : 'ISWMM 3.01: Rev = ' + c.unifiedSizing.revImperviousFactor + ' × impervious area × ' + TR55.WQ.iswmmRevDepth() + ' in' + (local ? ' (local option)' : ''),
        short: original ? 'Rev and RRv from Rv (ISWEP calculator)' : 'ISWMM 3.01 volumes (Rev ' + TR55.WQ.iswmmRevDepth() + ' in)',
        source: original ? 'ISWEP Stormwater BMP Comparison Calculator' : 'ISWMM 3.01' },
      { name: 'Soil restoration curve numbers', isDefault: (cond ? 'condition' : 'credit') === D.soilBasis,
        choice: cond ? 'TR-55 condition: lawn is poor / fair / good open space by restoration depth (none / 4–8 in / 8 in or more)'
          : 'Curve number credit: ' + sr['4-8 in'] + ' / ' + sr['8+ in'] + ' points off the lawn part; unrestored lawn one soil group worse',
        short: cond ? 'TR-55 condition curve numbers' : 'curve number credit (ISWEP calculator)',
        source: cond ? 'IDALS design checklists; ISWMM 7.03' : 'ISWEP Stormwater BMP Comparison Calculator' },
      { name: 'Tree credit', isDefault: m.treeMethod === D.treeMethod,
        choice: canopy ? 'Canopy interception: Ic × mature canopy area, trees within ' + TR55.Manual.valueText('tree_credit_max_distance_ft', 20, 'ft') + ' of roofs or pavement'
          : 'Flat credit: ' + c.treePlanting.deciduousVolumeCf + ' cf per deciduous tree, ' + c.treePlanting.evergreenVolumeCf + ' cf per evergreen',
        short: canopy ? '7.04 canopy tree credit' : 'flat tree credit (ISWEP calculator)',
        source: canopy ? 'IDALS; ISWMM 7.04 appendix A' : 'ISWEP Stormwater BMP Comparison Calculator' },
      { name: 'Soil storage credit', isDefault: (routed ? 'routed' : 'all') === D.soilStorageCredit,
        choice: routed ? 'Only for roofs routed onto restored soil' : 'All surplus storage in restored soil on the site',
        short: routed ? 'soil storage credited only where runoff is routed onto it' : 'all surplus soil storage credited (ISWEP calculator)',
        source: routed ? 'ISWMM 7.03; disconnection method (proposed)' : 'ISWEP Stormwater BMP Comparison Calculator' },
      { name: 'Pretreatment credit cap', isDefault: m.pretreatCapPct === base.methods.pretreatCapPct,
        choice: m.pretreatCapPct + '% of the WQv of its area', short: 'pretreatment cap ' + m.pretreatCapPct + '%', source: 'ISWMM 5.01 (C-060 open)' }
    ];
  };

  // ---------------------------------------------------------------------------
  // Assumed values and values changed from the register or the defaults
  // ---------------------------------------------------------------------------
  // Paths reported elsewhere in the report (methods, organic matter) or not used by the guided mode.
  var SKIP = /^(methods\.(volumeRule|revDepthOption|treeMethod|soilStorageCredit)|jurisdiction\.openSpaceConditionBasis|topsoil\.somPercent|assumed\.|lotPractices\.)/;
  var LABELS = {
    'soilRestoration.perviousCnCredit.4-8 in': 'Curve number credit, 4–8 in (points)',
    'soilRestoration.perviousCnCredit.8+ in': 'Curve number credit, 8 in or more (points)',
    'soilRestoration.minCN': 'Lowest curve number after restoration',
    'methods.pretreatCapPct': 'Pretreatment credit cap (% of its WQv)',
    'methods.minTreatmentPct': 'Minimum share of its WQv a practice should treat (%)',
    'topsoil.texture': 'Restored topsoil texture',
    'unifiedSizing.revDepth': 'Recharge depth, ISWEP method (in)',
    'unifiedSizing.rrvDepth': 'Runoff reduction depth, ISWEP method (in)',
    'rainfall.climateFactor': 'Rainfall multiplier, all scenarios',
    'rainfall.proposedFactor': 'Rainfall multiplier, after development'
  };
  function flatten(o, pre, out) {
    for (var k in o) {
      var p = pre ? pre + '.' + k : k, v = o[k];
      if (v !== null && typeof v === 'object') flatten(v, p, out);
      else out[p] = v;
    }
    return out;
  }
  function labelFor(path) {
    if (LABELS[path]) return LABELS[path];
    var hit = null;
    (TR55.Manual.MAP || []).forEach(function (m) {
      (m.paths || []).forEach(function (pp) { if (pp.join('.') === path) hit = m.use; });
    });
    if (hit) return hit;
    var imp = /^jurisdiction\.imperviousPct\.(.*)$/.exec(path);
    if (imp) return 'Impervious %: ' + TR55.UI.devTypeLabel(imp[1]);
    var up = /^rainfall\.climateUpliftPct\.(.*)$/.exec(path);
    if (up) return 'Climate uplift, ' + up[1] + ' (%)';
    return path;
  }
  function fromRegister(path) {
    var a = TR55.Manual.applied || {}, hit = false;
    (TR55.Manual.MAP || []).forEach(function (m) {
      if (!a[m.id]) return;
      (m.paths || []).forEach(function (pp) { if (pp.join('.') === path) hit = true; });
    });
    return hit;
  }

  /**
   * Assumed values (always listed) and every other value that differs from the
   * design values register or the calculator's defaults.
   * [{ name, value, base, status: 'default' | 'changed', source }]
   */
  G.assumptionList = function (inp) {
    var c = TR55.CONFIG, base = TR55.UI._defaultConfig || c, out = [];
    var asNow = c.assumed || {}, asBase = base.assumed || {};
    (TR55.UI.ASSUMED || []).forEach(function (x) {
      var v = asNow[x[0]], b = asBase[x[0]] !== undefined ? asBase[x[0]] : G.ASSUMED_DEFAULTS[x[0]];
      out.push({ name: x[1], value: v, base: b, status: +v === +b ? 'default' : 'changed', source: 'Assumed (no Iowa data yet)',
        basis: (TR55.UI.ASSUMED_BASIS || {})[x[0]] || '' });
    });
    // Rain barrel credit (proposed): listed when lot practice rows include rain barrels.
    if (Array.prototype.some.call(document.querySelectorAll('#practices-gd tbody tr[data-lot="1"] .pr-type'), function (x) { return x.value === 'rwh'; })) {
      var bNow = G.barrelCreditPct(), bBase = base.lotPractices ? base.lotPractices.barrelCreditPct : 50;
      out.push({ name: 'Rain barrel credit, share of barrel volume (%)', value: bNow, base: bBase, status: +bNow === +bBase ? 'default' : 'changed',
        source: 'Proposed (committee review)' });
    }
    if (inp && $('gd-roof-lot') && $('gd-roof-lot').dataset.user === '1' && inp.areas.some(function (a) { return !!G.LOT_AC[a.dev]; })) {
      out.push({ name: 'Roof area per lot, typed in step 1 (sf)', value: inp.roofSfPerLot, base: asNow.roofSf, status: 'changed', source: 'Step 1' });
    }
    var now = flatten(c, '', {}), was = flatten(base, '', {});
    Object.keys(now).forEach(function (p) {
      if (SKIP.test(p) || was[p] === undefined || now[p] === was[p]) return;
      out.push({ name: labelFor(p), value: now[p], base: was[p], status: 'changed',
        source: fromRegister(p) ? 'Design values register' : 'Calculator default' });
    });
    return out;
  };

  // ---------------------------------------------------------------------------
  // Results rows (shared with the Summary)
  // ---------------------------------------------------------------------------
  /** Rows for the results table: { group } or { label, note, e, c, d, dec, unit, how }. */
  G.summaryRows = function (out) {
    var pre = out.entries[0], conv = out.entries[1], des = out.entries[2];
    var cA = conv.acct, dA = des.acct;
    var needC = conv.savings.practiceNeedWith, needD = des.savings.practiceNeedWith;
    var revC = Math.max(0, cA.revRequired - cA.retainedCf);
    var revD = Math.max(0, des.savings.withSD.revRequired - des.savings.withSD.retainedCf);
    var per = function (e, rp, k) { var p = e.res.periods[rp]; return p ? (k === 'vol' ? p.vol.cubicFeet : p[k]) : null; };
    var det = function (e, rp) { return TR55.UI.detentionCf(e, pre.res.periods[rp], rp); };
    var rows = [];
    // how: [methods page anchor, kind] for the small on-screen "How this is calculated" link (not in the report).
    var row = function (label, e, c, d, dec, unit, note, how) { rows.push({ label: label, e: e, c: c, d: d, dec: dec, unit: unit, note: note || '', how: how }); };
    rows.push({ group: 'Small storms: water quality and recharge' });
    row('Water quality volume (WQv)', null, cA.wqvRequired, dA.wqvRequired, 0, 'cf', f(cA.effImpPct) + '% vs ' + f(dA.effImpPct) + '% effective impervious', ['effective-impervious']);
    row('Recharge volume (Rev)', null, cA.revRequired, dA.revRequired, 0, 'cf', '', ['recharge-and-water-quality-volumes', 'open']);
    row('Volume practices must treat', null, needC, needD, 0, 'cf', 'WQv left after site design', ['whole-site']);
    row('Recharge volume practices must keep', null, revC, revD, 0, 'cf', '', ['whole-site']);
    if (dA.practices.length) row('Still to treat after your practices', null, needC, dA.stillNeeded, 0, 'cf', 'conventional has no practices entered', ['practices']);
    rows.push({ group: 'Larger storms: runoff and peak flow' });
    row('Curve number', pre.res.CN, conv.res.CN, des.res.CN, 1, '', '', ['restoration-cn', 'open']);
    row('1-year runoff volume', per(pre, '1-yr', 'vol'), per(conv, '1-yr', 'vol'), per(des, '1-yr', 'vol'), 0, 'cf', f(per(conv, '1-yr', 'P'), 2) + ' in of rain', ['runoff']);
    var outs = out.outlets || G.outletRun(out.built.inp, out);
    var multi = outs.length > 1;
    // Peak flows: one outlet, the site run; several outlets, each outlet's own run (peaks at different outlets do not add).
    var peakRow = function (rp, R) {
      var e3 = R ? (R.check ? R.run.entries : null) : out.entries;
      if (!e3) return;
      row(rp.replace('-yr', '-year') + ' peak flow' + (R ? ', ' + R.name : ''), per(e3[0], rp, 'qp'), per(e3[1], rp, 'qp'), per(e3[2], rp, 'qp'), 1, 'cfs', '', ['peak-flow']);
    };
    row('10-year runoff volume', per(pre, '10-yr', 'vol'), per(conv, '10-yr', 'vol'), per(des, '10-yr', 'vol'), 0, 'cf', f(per(conv, '10-yr', 'P'), 2) + ' in of rain', ['runoff']);
    ['1-yr', '10-yr', '100-yr'].forEach(function (rp) {
      if (!pre.res.periods[rp]) return;
      if (multi) outs.forEach(function (R) { if (!R.empty) peakRow(rp, R); }); else peakRow(rp, null);
    });
    var T = G.outletTotals(outs);
    if (T.ok) row('Detention storage to the allowable release' + (multi ? ', all outlets' : ''), null, T.storageConv, T.storage, 0, 'cf',
      'screening estimate (TR-55 Ch. 6), governing storm' + (multi ? ' at each outlet' : ''), ['detention', 'estimate']);
    return rows;
  };

  // ---------------------------------------------------------------------------
  // Report data
  // ---------------------------------------------------------------------------
  function today() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  /** Everything the report and the spreadsheet show, or null while step 1 is incomplete. */
  G.reportData = function (inp) {
    inp = inp || G.read();
    var miss = G.missing(inp).summary;
    if (miss.length) return null;
    var out = G.computeAll(inp);
    var pre = out.entries[0], conv = out.entries[1], des = out.entries[2];
    if (!pre.res || !conv.res || !des.res) return null;
    var L = out.built.land, c = TR55.CONFIG, tp = c.treePlanting;
    var multi = inp.areas.length > 1;
    var cSel = $('gd-county');
    var D = {
      project: { name: inp.name || '', date: today(), version: TR55.VERSION || '',
        county: cSel ? cSel.options[cSel.selectedIndex].textContent : '', storm: inp.stormType },
      rainfall: TR55.RETURN_PERIODS.filter(function (rp) { return inp.rainfall[rp] !== undefined && inp.rainfall[rp] !== ''; })
        .map(function (rp) { return { rp: rp, depth: +inp.rainfall[rp] }; }),
      areas: [], measures: [], practices: [], warnings: [],
      methods: G.methodList(), assumptions: G.assumptionList(inp), results: G.summaryRows(out),
      tc: { pre: inp.tcPre, post: inp.tcPost }
    };
    D.inp = inp;
    D.outlets = out.outlets;
    D.reqHtml = G.requirementsHtml(inp, out, { report: true });
    D.ledgerHtml = G.ledgerHtml ? G.ledgerHtml(inp, out, { report: true }) : '';
    D.ledger = G.ledger ? G.ledger(inp, out) : null;
    D.compare = G.comparison ? G.comparison(inp, out) : null;
    D.compareHtml = G.compareHtml ? G.compareHtml(inp, out, { report: true }) : '';
    D._entries = out.entries;
    D.checkHtml = G.checklistHtml(inp, out, { report: true });
    D.checklist = G.checklist(inp, out);
    var pj = inp.project || {};
    D.project.location = pj.location || ''; D.project.applicant = pj.applicant || ''; D.project.engineer = pj.engineer || '';
    D.project.stage = G.STAGES[pj.stage] || '';
    D.needs = G.needsList(inp, out);
    inp.areas.forEach(function (a, i) {
      var la = L.areas[i];
      D.areas.push({ name: G.areaLabel(a, i), area: a.area, hsg: a.hsg, basis: G.SOIL_BASIS[a.soilBasis || ''], existing: a.existing,
        dev: a.dev === 'none' ? 'Not developed (kept as is)' : a.dev === 'manual' ? 'Impervious area entered' : TR55.UI.devTypeLabel(a.dev) + ' (' + la.pct + '% impervious)',
        imp: la.imp, roofs: la.roofs, streets: la.streets, drives: la.drives, lots: la.lots, lawn: la.lawn,
        woods: a.woodsAc, prairie: a.prairieAc, buffer: a.bufferAc, restored: la.sqr, prairieConv: la.pc });
    });
    var m = function (group, item, value, unit, note) { D.measures.push({ group: group, item: item, value: value, unit: unit || '', note: note || '' }); };
    var P = 'proposed';
    if (L.protectedAc > 0) {
      m('Natural areas kept', 'Woods preserved', inp.woodsAc, 'ac', P);
      if (inp.woodsAc > 0) m('Natural areas kept', 'Woods condition', inp.woodsCond + (inp.tsi ? ', good after timber stand improvement' : ''), '', inp.tsi ? P : '');
      if (inp.prairieAc) m('Natural areas kept', 'Prairie or meadow kept', inp.prairieAc, 'ac', P);
      if (inp.bufferAc) m('Natural areas kept', 'Stream buffer kept', inp.bufferAc, 'ac', P);
    }
    m('Soil quality restoration', 'Lawn and open space restored', L.sqr, 'ac', 'of ' + f(L.lawn, 2) + ' ac of lawn');
    m('Soil quality restoration', 'Restored topsoil profile (including tillage depth)', TR55.UI.RESTORE_LABEL[inp.sqrDepth] || inp.sqrDepth, '');
    if (G.SQR_METHODS) m('Soil quality restoration', 'Restoration method',
      !G.SQR_METHODS[inp.sqrMethod] ? 'not chosen' : inp.sqrMethod === 'other' ? 'Another method: ' + (inp.sqrOther || 'not described') : G.SQR_METHODS[inp.sqrMethod].name, '',
      inp.sqrMethod === 'other' ? 'not in the manual; agree on it with the jurisdiction' : '7.03 Table 1');
    m('Soil quality restoration', 'Method steps on the plans (confirmed)', inp.sqrOk === false ? 'no' : 'yes', '', inp.sqrOk === false ? 'restored lawn not credited' : '');
    m('Soil quality restoration', 'Organic matter of restored topsoil', c.topsoil.somPercent, '%');
    if (L.pc > 0) m('Soil quality restoration', 'Converted to native prairie', L.pc, 'ac', P);
    if (inp.newDecid || inp.newEver || inp.preservedTrees) {
      var canopy = c.methods.treeMethod === 'canopy';
      var sz = function (k) { var z = TR55.TREE_SIZES.filter(function (t) { return t.key === k; })[0]; return z ? z.label.toLowerCase() : k; };
      m('Trees', 'New deciduous trees', inp.newDecid, '', canopy ? sz(inp.sizeDecid) + ' (' + f(tp.canopySf[inp.sizeDecid]) + ' sf canopy)' : 'flat credit, ' + P);
      m('Trees', 'New evergreen trees', inp.newEver, '', canopy ? sz(inp.sizeEver) + ' (' + f(tp.canopySf[inp.sizeEver]) + ' sf canopy)' : 'flat credit, ' + P);
      m('Trees', 'Existing trees kept', inp.preservedTrees, '', tp.preservedVolumeCf + ' cf each, ' + P);
      m('Trees', 'Tree credit', round(des.treeCreditCf || 0), 'cf', canopy ? 'trees within ' + TR55.Manual.valueText('tree_credit_max_distance_ft', 20, 'ft') + ' of roofs or pavement' : '');
    }
    var dsc = des.soilCredit && des.soilCredit.disc;
    if (inp.discSf > 0) {
      m('Disconnection', 'Roofs onto restored lawn', inp.discRoofSf, 'sf', P);
      m('Disconnection', 'Restored lawn the runoff crosses', inp.discRecvAc, 'ac', multi ? G.areaLabel(inp.areas[inp.discArea], inp.discArea) : '');
      m('Disconnection', 'Layout meets the limits', inp.discOk ? 'yes' : 'no', '');
      if (dsc) m('Disconnection', 'WQv held in the soil', round(dsc.heldWqvCf), 'cf', dsc.meetsLimits ? '' : 'not credited');
    }
    des.acct.practices.forEach(function (r) {
      D.practices.push({ type: r.label, area: r.area, impPct: r.impPct, volume: r.volume, credited: r.treated, detail: r.detail,
        retains: r.retains ? 'yes' : 'no', note: [r.capped ? 'pretreatment cap' : '', r.belowMin ? 'below ' + c.methods.minTreatmentPct + '% of its WQv' : '']
          .concat(G.practiceDetailNotes ? G.practiceDetailNotes(r) : [])
          .concat(TR55.UI.pretreatMissing(r, des.acct.practices) ? ['pretreatment ahead of it not chosen'] : []).filter(Boolean).join('; ') });
    });
    L.warn.forEach(function (w) { D.warnings.push(strip(w)); });
    (des.acct.warnings || []).forEach(function (w) { D.warnings.push(strip(w)); });
    D.practices.forEach(function (p, i) { if (p.note) D.warnings.push('Practice ' + (i + 1) + ' (' + p.type + '): ' + p.note + '.'); });
    if (dsc && !dsc.meetsLimits) D.warnings.push('Disconnection not credited: the layout limits are not confirmed.');
    D.sources = G.wqvBySource({ built: out.built, design: { acct: des.acct } });
    var stTr = G.streetRow ? G.streetRow() : null;
    if (D.sources.rowAc > 0) {
      m('Streets', 'Street right-of-way', D.sources.rowAc, 'ac', inp.streetSharePct + '% of residential lot areas (assumed)');
      m('Streets', 'Street pavement', D.sources.streetPaveAc, 'ac', inp.streetPavedPct + '% of the right-of-way (assumed)');
      m('Streets', 'Practice for the street right-of-way', stTr ? 'Practice ' + (Array.prototype.indexOf.call(stTr.parentNode.children, stTr) + 1) + ': ' +
        TR55.practiceType(stTr.querySelector('.pr-type').value).label : 'none entered', '');
    }
    var needC = conv.savings.practiceNeedWith, needD = des.savings.practiceNeedWith;
    D.headline = { wqvConv: conv.acct.wqvRequired, wqvDesign: des.acct.wqvRequired, needConv: needC, needDesign: needD,
      savedPct: needC > 0 ? (needC - needD) / needC * 100 : 0 };
    D.city = inp.jur && TR55.Jurisdictions ? TR55.Jurisdictions.evaluate(inp.jur, inp, out) : null;
    return D;
  };

  // ---------------------------------------------------------------------------
  // Printed report
  // ---------------------------------------------------------------------------
  var num = function (v, d) { return v === null || v === undefined || v === '' ? '—' : (typeof v === 'number' ? f(v, d) : esc(v)); };

  G.reportHtml = function (D) {
    var p = D.project;
    var kv = function (k, v) { return v ? '<tr><th>' + k + '</th><td>' + esc(v) + '</td></tr>' : ''; };
    var h = '<header class="rp-head"><div><h1>Site design report' + (p.stage ? ': ' + esc(p.stage.toLowerCase()) : '') + '</h1><div class="rp-sub">Iowa Stormwater Management Manual: ' +
      'Site design and BMP calculator, version ' + esc(p.version) + '</div></div>' +
      '<table class="rp-kv"><tr><th>Project</th><td>' + (p.name ? esc(p.name) : '<span class="rp-blank">not named</span>') + '</td></tr>' +
      kv('Location', p.location) + kv('Applicant', p.applicant) + kv('Engineer', p.engineer) +
      '<tr><th>Date</th><td>' + p.date + '</td></tr><tr><th>Rainfall</th><td>' + esc(p.county) + '; storm type ' + esc(p.storm) + '</td></tr></table></header>';
    h += '<p class="rp-note">Screening estimate for comparing site designs; not a routed design. Credits marked ' +
      '<em>proposed</em> are drafts for committee review. Methods and values: see the tables below.</p>';
    h += '<p class="rp-lead">Water quality volume: ' + f(D.headline.wqvConv) + ' cf conventional, ' + f(D.headline.wqvDesign) +
      ' cf this design. Left for practices after site design: ' + f(D.headline.needDesign) + ' cf (' + f(D.headline.savedPct) +
      '% less than conventional).</p>';

    // Review summary: where the design stands, the city check, outlets, what is still needed, values changed.
    h += D.ledgerHtml ? '<h2>How this design meets the requirements</h2>' + D.ledgerHtml + (D.compareHtml || '')
      : '<h2>Where this design stands</h2>' + D.reqHtml + (D.compareHtml || '');
    if (D.city) h += TR55.Jurisdictions.reportHtml(D.city, esc);
    h += '<h2>' + (D.outlets.length > 1 ? 'Outlets: allowable release and detention' : 'Allowable release and detention') + '</h2>' +
      D.outlets.map(function (R) { return G.outletBlockHtml(R, D.inp, { report: true }); }).join('') +
      (G.safetyHtml ? G.safetyHtml(D.inp, { outlets: D.outlets }, { report: true }) : '');
    h += '<h2>What this design still needs</h2><ul class="rp-p">' + D.needs.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
    if (D.inp.wqModel) h += '<p class="rp-p">Water quality also shown by ' + esc(D.inp.wqModel) + (D.inp.wqResult ? ': ' + esc(D.inp.wqResult) : '') +
      ' (attached; for the city or county to confirm).</p>';
    var changed = D.methods.filter(function (x) { return !x.isDefault; }).map(function (x) { return 'Method: ' + esc(x.name) + ': ' + esc(x.choice); })
      .concat(D.assumptions.filter(function (x) { return x.status === 'changed'; }).map(function (x) { return esc(x.name) + ': ' + esc(String(x.value)) + ' (default ' + esc(String(x.base)) + ')'; }));
    h += '<h2>Values changed from the defaults</h2>' + (changed.length ? '<ul class="rp-p">' + changed.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>'
      : '<p class="rp-p">None. Every method and assumed value is the default.</p>');

    h += D.checkHtml;

    // Results
    h += '<h2>Results</h2><table class="rp-t"><thead><tr><th class="l">Result</th><th>Existing</th><th>Conventional</th><th>This design</th></tr></thead><tbody>';
    D.results.forEach(function (r) {
      if (r.group) { h += '<tr class="rp-g"><th colspan="4" class="l">' + esc(r.group) + '</th></tr>'; return; }
      var u = r.unit ? ' ' + r.unit : '';
      var cell = function (v) { return v === null ? '—' : f(v, r.dec) + u; };
      h += '<tr><th class="l">' + esc(r.label) + (r.note ? ' <span class="rp-n">(' + esc(r.note) + ')</span>' : '') + '</th><td>' +
        cell(r.e) + '</td><td>' + cell(r.c) + '</td><td><strong>' + cell(r.d) + '</strong></td></tr>';
    });
    h += '</tbody></table>';

    // WQv by source
    h += '<h2>Water quality volume by source (this design, estimate)</h2><table class="rp-t"><thead><tr><th class="l">Source</th><th>Area (ac)</th><th>WQv (cf)</th><th>Share</th></tr></thead><tbody>' +
      D.sources.rows.filter(function (x) { return x.ac > 1e-9 || x.key === 'pervious'; }).map(function (x) {
        return '<tr><th class="l">' + esc(x.label) + '</th><td>' + f(x.ac, 2) + '</td><td>' + f(x.cf) + '</td><td>' + f(D.sources.total > 0 ? x.cf / D.sources.total * 100 : 0) + '%</td></tr>';
      }).join('') + '</tbody></table>';

    // Site
    h += '<h2>Site</h2><p class="rp-p">24-hour rainfall (in): ' + D.rainfall.map(function (r) { return r.rp + ' ' + f(r.depth, 2); }).join(', ') +
      '. Time of concentration: ' + f(D.tc.pre, 1) + ' min today, ' + f(D.tc.post, 1) + ' min after development.</p>';
    h += '<table class="rp-t"><thead><tr><th class="l">Site area</th><th>Area (ac)</th><th>Soil group</th><th class="l">Land cover today</th>' +
      '<th class="l">Development type</th><th>Impervious area (ac)</th><th>Roofs (ac)</th><th>Streets (ac)</th><th>Drives, walks, parking (ac)</th><th>Natural areas kept (ac)</th><th>Restored (ac)</th></tr></thead><tbody>';
    D.areas.forEach(function (a) {
      var nat = (a.woods || 0) + (a.prairie || 0) + (a.buffer || 0);
      h += '<tr><th class="l">' + esc(a.name) + '</th><td>' + f(a.area, 2) + '</td><td>' + esc(a.hsg) + (a.basis && a.basis !== 'as entered' && a.basis !== 'soil survey' ? '<div class="rp-n">' + esc(a.basis) + '</div>' : '') + '</td><td class="l">' + esc(a.existing) +
        '</td><td class="l">' + esc(a.dev) + (a.lots ? ', about ' + f(a.lots) + ' lots' : '') + '</td><td>' + f(a.imp, 2) + '</td><td>' +
        (a.roofs === null ? '—' : f(a.roofs, 2)) + '</td><td>' + (a.streets === null ? '—' : f(a.streets, 2)) + '</td><td>' +
        (a.drives === null ? '—' : f(a.drives, 2)) + '</td><td>' + f(nat, 2) + '</td><td>' + f(a.restored, 2) + '</td></tr>';
    });
    h += '</tbody></table>';

    // Site design measures
    h += '<h2>Site design measures</h2><table class="rp-t"><tbody>';
    var g0 = '';
    D.measures.forEach(function (x) {
      if (x.group !== g0) { h += '<tr class="rp-g"><th colspan="3" class="l">' + esc(x.group) + '</th></tr>'; g0 = x.group; }
      h += '<tr><th class="l">' + esc(x.item) + '</th><td>' + num(x.value, typeof x.value === 'number' && x.value % 1 ? 2 : 0) + (x.unit ? (x.unit === '%' ? '' : ' ') + x.unit : '') +
        '</td><td class="l rp-n">' + (x.note === 'proposed' ? '<em>proposed</em>' : esc(x.note).replace(/proposed/, '<em>proposed</em>')) + '</td></tr>';
    });
    h += '</tbody></table>';

    // Practices
    h += '<h2>Practices</h2>';
    if (D.practices.length) {
      h += '<table class="rp-t"><thead><tr><th class="l">#</th><th class="l">Practice</th><th>Area (ac)</th><th>Impervious</th><th>Volume provided (cf)</th>' +
        '<th>Credited (cf)</th><th>Retains</th></tr></thead><tbody>';
      D.practices.forEach(function (r, i) {
        h += '<tr><td class="l">' + (i + 1) + '</td><td class="l">' + esc(r.type) + '</td><td>' + f(r.area, 2) + '</td><td>' + f(r.impPct) + '%</td><td>' +
          f(r.volume) + '</td><td>' + f(r.credited) + '</td><td>' + r.retains + '</td></tr>';
      });
      h += '</tbody></table>';
      if (D.practices.some(function (r) { return r.detail; })) {
        h += '<h3>Practice design details</h3><table class="rp-t"><thead><tr><th class="l">#</th><th class="l">Practice</th><th>Footprint (sf)</th><th>Storage depth (ft)</th>' +
          '<th class="l">Underdrain</th><th>Infiltration rate (in/hr)</th><th>Drawdown (hr)</th><th class="l">Pretreatment</th><th class="l">Maintained by</th></tr></thead><tbody>';
        D.practices.forEach(function (r, i) {
          var x = r.detail;
          if (!x) return;
          var dd = G.practiceDrawdown(x), L = TR55.UI.prDetailLabel;
          h += '<tr><td class="l">' + (i + 1) + '</td><td class="l">' + esc(r.type) + '</td><td>' + (x.footSf ? f(x.footSf) : '—') + '</td><td>' + (x.depthFt ? f(x.depthFt, 2) : '—') +
            '</td><td class="l">' + (L('underdrain', x.underdrain) || '—') + '</td><td>' + (x.rate ? f(x.rate, 2) + (x.rateSrc ? ' (' + L('rateSrc', x.rateSrc).toLowerCase() + ')' : '') : '—') +
            '</td><td>' + (dd ? (dd.est ? 'about ' : '') + f(dd.hr) : '—') + '</td><td class="l">' + (esc(TR55.UI.pretreatLabel(x)) || '—') + '</td><td class="l">' + (L('owner', x.owner) || '—') + '</td></tr>';
        });
        h += '</tbody></table>';
      }
    } else h += '<p class="rp-p">None entered.</p>';

    // Methods and assumptions
    h += '<h2>Methods</h2><table class="rp-t"><thead><tr><th class="l">Choice</th><th class="l">In use</th><th class="l">Source</th><th class="l">Status</th></tr></thead><tbody>';
    D.methods.forEach(function (x) {
      h += '<tr><th class="l">' + esc(x.name) + '</th><td class="l">' + esc(x.choice) + '</td><td class="l rp-n">' + esc(x.source) + '</td><td class="l">' +
        (x.isDefault ? 'default' : '<strong class="rp-chg">changed</strong>') + '</td></tr>';
    });
    h += '</tbody></table>';
    h += '<h2>Assumed and changed values</h2><table class="rp-t"><thead><tr><th class="l">Value</th><th>In use</th><th>Default</th><th class="l">Source</th><th class="l">Status</th></tr></thead><tbody>';
    D.assumptions.forEach(function (x) {
      h += '<tr><th class="l">' + esc(x.name) + '</th><td>' + num(x.value, typeof x.value === 'number' && x.value % 1 ? 3 : 0) + '</td><td>' +
        num(x.base, typeof x.base === 'number' && x.base % 1 ? 3 : 0) + '</td><td class="l rp-n">' + esc(x.source) + '</td><td class="l">' +
        (x.status === 'changed' ? '<strong class="rp-chg">changed</strong>' : 'default') + '</td></tr>';
    });
    h += '</tbody></table><p class="rp-note">Assumed values are starting values set by engineering judgment, with no Iowa data yet; the reasoning ' +
      'for each is on the Assumptions tab and in the calculator methods (Assumptions). All other values are from the manual&rsquo;s design values register' +
      (TR55.Manual.loaded ? '' : ' (not loaded: the calculator&rsquo;s built-in values were used)') + '.</p>';

    h += '<h2>Warnings</h2>' + (D.warnings.length ? '<ul class="rp-w">' + D.warnings.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>'
      : '<p class="rp-p">None.</p>');
    return h;
  };

  // ---------------------------------------------------------------------------
  // Spreadsheet (CSV)
  // ---------------------------------------------------------------------------
  function cell(v) {
    if (v === null || v === undefined) return '';
    var s = typeof v === 'number' ? String(v) : String(v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  /** The report as CSV text (without the byte order mark). */
  G.csvText = function (D) {
    var rows = [];
    var sec = function (t) { if (rows.length) rows.push([]); rows.push([t]); };
    var p = D.project;
    sec('Project');
    rows.push(['Project name', p.name], ['Location', p.location], ['Applicant', p.applicant], ['Engineer', p.engineer], ['Stage', p.stage],
      ['Date', p.date], ['Calculator version', p.version],
      ['Calculator', 'Iowa Stormwater Management Manual, Site design and BMP calculator'],
      ['Note', 'Screening estimate, not a routed design. Credits marked proposed are drafts for committee review.']);
    sec('Rainfall');
    rows.push(['County', p.county], ['Storm type', p.storm], ['Storm', '24-hour depth (in)']);
    D.rainfall.forEach(function (r) { rows.push([r.rp, round(r.depth, 3)]); });
    rows.push(['Time of concentration today (min)', D.tc.pre], ['Time of concentration after development (min)', D.tc.post]);
    sec('Site areas (subwatersheds)');
    rows.push(['Site area', 'Area (ac)', 'Soil group', 'Soil group basis', 'Land cover today', 'Development type', 'Impervious area (ac)', 'Roofs (ac)', 'Streets (ac)', 'Drives, walks and parking (ac)', 'Lots',
      'Lawn and open space (ac)', 'Woods kept (ac)', 'Prairie kept (ac)', 'Stream buffer kept (ac)', 'Restored (ac)', 'Converted to prairie (ac)']);
    D.areas.forEach(function (a) {
      rows.push([a.name, round(a.area, 3), a.hsg, a.basis, a.existing, a.dev, round(a.imp, 3), a.roofs === null ? '' : round(a.roofs, 3), a.streets === null ? '' : round(a.streets, 3), a.drives === null ? '' : round(a.drives, 3), a.lots === null ? '' : a.lots,
        round(a.lawn, 3), round(a.woods, 3), round(a.prairie, 3), round(a.buffer, 3), round(a.restored, 3), round(a.prairieConv, 3)]);
    });
    sec('Site design measures');
    rows.push(['Measure', 'Item', 'Value', 'Unit', 'Note']);
    D.measures.forEach(function (x) { rows.push([x.group, x.item, typeof x.value === 'number' ? round(x.value, 3) : x.value, x.unit, x.note]); });
    sec('Practices');
    rows.push(['#', 'Practice', 'Area (ac)', 'Impervious (%)', 'Volume provided (cf)', 'Credited (cf)', 'Retains', 'Note']);
    D.practices.forEach(function (r, i) { rows.push([i + 1, r.type, round(r.area, 3), round(r.impPct, 1), round(r.volume), round(r.credited), r.retains, r.note]); });
    if (!D.practices.length) rows.push(['', 'None entered']);
    if (D.practices.some(function (r) { return r.detail; })) {
      sec('Practice design details');
      rows.push(['#', 'Practice', 'Footprint (sf)', 'Storage depth (ft)', 'Underdrain', 'Infiltration rate (in/hr)', 'Rate from', 'Drawdown (hr)', 'Drawdown estimated', 'Pretreatment', 'Maintained by']);
      D.practices.forEach(function (r, i) {
        var x = r.detail;
        if (!x) return;
        var dd = G.practiceDrawdown(x), L = TR55.UI.prDetailLabel;
        rows.push([i + 1, r.type, x.footSf || '', x.depthFt || '', L('underdrain', x.underdrain), x.rate || '', L('rateSrc', x.rateSrc), dd ? round(dd.hr, 1) : '', dd && dd.est ? 'yes' : '',
          TR55.UI.pretreatLabel(x), L('owner', x.owner)]);
      });
    }
    sec('Methods and assumptions');
    rows.push(['Item', 'In use', 'Default', 'Status', 'Source']);
    D.methods.forEach(function (x) { rows.push(['Method: ' + x.name, x.choice, '', x.isDefault ? 'default' : 'changed', x.source]); });
    D.assumptions.forEach(function (x) { rows.push([x.name, x.value, x.base, x.status, x.source + (x.basis ? ': ' + x.basis : '')]); });
    sec('Results');
    rows.push(['Result', 'Unit', 'Existing', 'Conventional', 'This design', 'Note']);
    D.results.forEach(function (r) {
      if (r.group) { rows.push([r.group]); return; }
      var v = function (x) { return x === null || x === undefined ? '' : round(x, r.dec); };
      rows.push([r.label, r.unit, v(r.e), v(r.c), v(r.d), r.note]);
    });
    if (D.compare) {
      sec('Changes since the earlier file (saved ' + String(D.compare.file.saved).slice(0, 10) + ')');
      rows.push(['Item', 'Earlier', 'Now']);
      D.compare.inputs.concat(D.compare.results).forEach(function (r) { rows.push([r.label, r.was, r.now]); });
    }
    if (D.ledger) {
      sec('How this design meets the requirements');
      rows.push(['Requirement', 'Line', 'Volume (cf)']);
      [['Water quality volume (WQv)', D.ledger.wqv, 'Reduced by site design', 'Treated by practices'], ['Recharge volume (Rev)', D.ledger.rev, 'Reduced by site design', 'Soaked in or reused by practices']].forEach(function (x) {
        var L = x[1];
        rows.push([x[0], 'Required', round(L.required)]);
        rows.push([x[0], x[2], round(L.siteTotal)]);
        L.site.forEach(function (y) { rows.push([x[0], '  ' + y.label, round(y.cf)]); });
        rows.push([x[0], x[3], round(L.pracTotal)]);
        L.prac.forEach(function (y) { rows.push([x[0], '  ' + y.label, round(y.cf)]); });
        rows.push([x[0], 'Remaining', round(L.remaining)]);
      });
      if (D.ledger.cpv) [['Required', 'required'], ['Reduced by site design', 'site'], ['Soaked in or reused by practices', 'prac'], ['Remaining', 'remaining']].forEach(function (k) {
        rows.push(['Channel protection (1-year runoff)', k[0], round(D.ledger.cpv[k[1]])]);
      });
      rows.push(['Detention', 'Outlet', 'Storms', 'Governing storm', 'Allowable release (cfs)', 'Detention required (cf)', 'Reduced by site design and practices (cf)', 'Remaining (cf)', 'Detention basin']);
      D.ledger.det.forEach(function (x) { rows.push(['Detention', x.outlet || 'Site outlet', x.group, x.rp, x.allow === null || x.allow === undefined ? '' : round(x.allow, 3), round(x.required), round(x.reduced), round(x.remaining), x.plan ? x.plan.text : '']); });
    }
    sec('Where this design stands (Unified Sizing Criteria)');
    rows.push(['Criterion', 'Target', 'This design', 'Status']);
    G.requirementRows(D.inp, { entries: D._entries, outlets: D.outlets }).forEach(function (r) { rows.push([r.label, r.target, r.design, r.text]); });
    sec('Outlets: allowable release and detention');
    rows.push(['Outlet', 'Storm', 'Allowable on-site (cfs)', 'Off-site peak (cfs)', 'Allowable release (cfs)', 'Peak, this design, before detention (cfs)',
      'Peak at the outlet (cfs)', 'Detention estimate (cf)', 'Strongly recommended, not required', 'Basin release (cfs)', 'Basin release estimated from storage', 'Detention basin']);
    D.outlets.forEach(function (R) {
      if (!R.check) { rows.push([R.name, R.empty ? 'no site area drains here' : 'not run']); return; }
      R.check.storms.forEach(function (x) {
        var v = function (q, d) { return q === null || q === undefined ? '' : round(q, d); };
        var px = R.plan ? R.plan.storms.filter(function (y) { return y.rp === x.rp; })[0] : null;
        var pst = { ok: 'meets', sr: 'meets the required rate only', over: 'over the allowable release' };
        rows.push([R.name, x.rp, v(x.basisQ, 3), v(x.off, 3), v(x.allow, 3), v(x.qDes, 3), v(x.atOutlet, 3), v(x.store), x.srRate || x.srOff ? 'yes' : '']
          .concat(px && px.rel !== null && !px.small ? [round(px.rel, 3), px.est ? 'yes' : '', pst[px.status]] : px && px.small ? ['', 'too little storage to estimate', ''] : []));
      });
      rows.push([R.name, 'Detention estimate (governing storm)', '', '', '', '', '', round(R.check.storage), R.check.sr ? 'required only: ' + round(R.check.storageReq) : '']);
      if (R.outlet.recvType || R.outlet.recvSqmi > 0 || R.outlet.impaired) rows.push([R.name, 'Drains to: ' + ((G.RECEIVING.filter(function (x) { return x[0] === R.outlet.recvType; })[0] || ['', 'not given'])[1]) +
        (R.outlet.recvSqmi > 0 ? ', ' + R.outlet.recvSqmi + ' sq mi at the receiving point' : '') + (R.outlet.impaired ? ', impaired' + (R.outlet.pollutant ? ' (' + R.outlet.pollutant + ')' : '') : ''),
        '', '', '', '', '', '', '', '', '', strip(G.receivingNotes(R.outlet, R.ac).join(' '))]);
      if (R.plan) rows.push([R.name, 'Detention basin' + (R.plan.vol ? ', storage ' + round(R.plan.vol) + ' cf' : ''), '', '', '', '', '', '', '', '', '', G.planVerdict(R.plan).text]);
    });
    if (G.safetyCheck) {
      sec('Large storms and safety');
      rows.push(['Outlet', 'Where water is held', 'Volume (cf)', 'Watershed inches', 'Depth (ft)', 'Drains in (hr)', 'Flow (cfs)']);
      D.outlets.forEach(function (R) {
        var S = G.safetyCheck(R, D.inp);
        if (!S) return;
        S.stored.forEach(function (s) { rows.push([R.name, s.what, s.cf === null ? '' : round(s.cf), s.inches === null ? '' : round(s.inches, 2), s.depthFt || '', s.drawHr ? round(s.drawHr, 1) : '', s.flow ? round(s.flow, 2) : '']); });
        rows.push([R.name, '100-year peak, no detention (cfs)', '', '', '', '', round(S.p100, 2)]);
        if (S.p500 !== null) rows.push([R.name, '500-year peak, no detention (cfs)', '', '', '', '', round(S.p500, 2)]);
        if (S.wet) rows.push([R.name, 'Wet ground, 100-year (proposed): curve number ' + round(S.wet.cn, 1) + ', detention (cf)', round(S.wet.store), '', '', '', round(S.wet.qp, 2)]);
        S.flags.forEach(function (x) { rows.push([R.name, strip(x.text)]); });
      });
    }
    sec('What this design still needs');
    D.needs.forEach(function (t) { rows.push([strip(t)]); });
    if (D.inp.wqModel) rows.push(['Water quality also shown by', D.inp.wqModel, D.inp.wqResult]);
    sec('Construction and long-term checklist');
    rows.push(['Credit claimed', 'Amount', 'Before and during construction', 'At completion', 'After completion']);
    D.checklist.forEach(function (x) { rows.push([x.credit, strip(x.amount), strip(x.before), strip(x.done), strip(x.ongoing)]); });
    sec('WQv by source (this design, estimate)');
    rows.push(['Source', 'Area (ac)', 'WQv (cf)']);
    D.sources.rows.filter(function (x) { return x.ac > 1e-9 || x.key === 'pervious'; }).forEach(function (x) { rows.push([x.label, round(x.ac, 3), round(x.cf)]); });
    rows.push(['Total', '', round(D.sources.total)]);
    sec('Warnings');
    if (D.warnings.length) D.warnings.forEach(function (w) { rows.push([w]); }); else rows.push(['None']);
    return rows.map(function (r) { return r.map(cell).join(','); }).join('\r\n') + '\r\n';
  };

  G.csv = function () { var D = G.reportData(); return D ? G.csvText(D) : ''; };

  G.downloadCsv = function () {
    var D = G.reportData();
    if (!D) return;
    var blob = new Blob(['﻿' + G.csvText(D)], { type: 'text/csv;charset=utf-8' });
    var slug = (D.project.name || 'site-design').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'site-design';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slug + '-' + D.project.date + '.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  };

  /** Fill the report element (used by print and for checking it on screen). */
  G.buildReport = function () {
    var D = G.reportData(), el = $('gd-report');
    if (!D || !el) return null;
    el.innerHTML = G.reportHtml(D);
    return D;
  };

  G.print = function () {
    if (!G.buildReport()) return;
    document.body.classList.add('printing-report');
    var done = function () { document.body.classList.remove('printing-report'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
    setTimeout(done, 1000);
  };
})();
