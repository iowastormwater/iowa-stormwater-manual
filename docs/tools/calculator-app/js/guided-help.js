/**
 * Guided design: optional "Help me choose" helpers.
 *
 * For the guided inputs that have no default or need a judgment (soil group,
 * land cover today, development type, woods condition, restoration depth and
 * tree size), a collapsed helper asks a few plain questions and suggests a
 * choice. It sets the input only when the user clicks "Use this"; it never
 * changes an input on its own. Loaded after guided.js; G.init calls
 * G.initHelpers and G.update calls G.refreshHelpers.
 */
(function () {
  'use strict';
  var G = TR55.Guided;
  var $ = function (id) { return document.getElementById(id); };
  var f = function (n, d) { return TR55.UI.formatNum(n, d || 0); };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var link = function (href, text) { return '<a href="' + href + '" target="_top">' + text + '</a>'; };
  var V = function (id, fb, u) { return TR55.Manual.valueText(id, fb, u); };
  // Register text for ranges such as "15-30" ft (valueText reads only the first number).
  var R = function (id, fb, u) {
    var it = TR55.Manual.values && TR55.Manual.values[id];
    return (it && it.value !== undefined ? String(it.value).replace('-', ' to ') + ' ' + (it.units || u) : fb + ' ' + u);
  };

  // Radio group: name, [[value, label], ...]
  function radios(name, opts, legend) {
    return '<fieldset class="gd-hc-q"><legend>' + legend + '</legend>' + opts.map(function (o, i) {
      var id = name + '-' + i;
      return '<label class="check-label" for="' + id + '"><input type="radio" name="' + name + '" id="' + id + '" value="' +
        esc(o[0]) + '"> ' + o[1] + '</label>';
    }).join('') + '</fieldset>';
  }
  function picked(name) {
    var r = document.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : '';
  }

  // One helper: key, label for screen readers, body html, whether it targets a site area,
  // and the buttons (each { id, text }).
  function shell(k, what, body, perArea, buttons) {
    var p = 'gd-hc-' + k;
    return '<details class="gd-help gd-choose" id="' + p + '-box"><summary>Help me choose<span class="sr-only"> (' + what + ')</span></summary>' +
      '<div class="gd-help-body">' + body +
      (perArea ? '<div class="gd-hc-target" id="' + p + '-tgt-wrap" hidden><label for="' + p + '-tgt">Site area</label> ' +
        '<select id="' + p + '-tgt" class="gd-hc-tgt"></select></div>' : '') +
      '<div class="gd-help-out" id="' + p + '-out" aria-live="polite"></div>' +
      (buttons || [{ id: p + '-use', text: 'Use this' }]).map(function (b) {
        return '<button type="button" class="btn btn-sm btn-outline" id="' + b.id + '" disabled>' + b.text + '</button>';
      }).join(' ') +
      ' <span class="hint" id="' + p + '-msg" aria-live="polite"></span></div></details>';
  }

  // ---------------------------------------------------------------------------
  // Decisions (plain functions of the answers, so they can be tested)
  // ---------------------------------------------------------------------------
  /** Soil group from the survey letter and, for dual groups, whether drainage stays. */
  G.hsgChoice = function (a) {
    if (!a.group) return null;
    if (/^(urban|graded)$/.test(a.group)) {
      var reg = function (id, fb) { var it = TR55.Manual.values[id]; return it && /^[ABCD]$/.test(String(it.value)) ? String(it.value) : fb; };
      var more = ' ' + link('../../infiltration/site-evaluation/#disturbed-soils', 'Disturbed or unknown soils');
      if (!a.restored) return { value: '', text: 'The mapped group may not fit soil that has been graded, filled or compacted.' + more };
      if (a.restored === 'field') return { value: '', text: 'Choose the group the investigation found in the soil group column, and keep the investigation with the plans.' + more };
      var g = a.restored === 'restored' ? reg('disturbed_restored_hsg', 'B') : reg('disturbed_unrestored_hsg', 'C');
      return a.restored === 'restored'
        ? { value: g, basis: 'restored', text: 'Soil group ' + g + ' (proposed assumption for restored soil). Enter the restored area in step 3 so the lawn counts in good condition; ' +
            'the credit depends on the restoration being verified.' + more }
        : { value: g, basis: 'unrestored', text: 'Soil group ' + g + ' (proposed assumption for disturbed soil that is not restored). Test the soil before relying on infiltration.' + more };
    }
    if (/^[ABCD]$/.test(a.group)) return { value: a.group, basis: 'survey', text: 'Soil group ' + a.group + '.' };
    if (/^[ABC]\/D$/.test(a.group)) {
      if (!a.drained) return null;
      return a.drained === 'yes'
        ? { value: a.group.charAt(0), basis: 'survey', text: 'Soil group ' + a.group.charAt(0) + ': the first letter applies where drainage keeps the water table down.' }
        : { value: 'D', basis: 'survey', text: 'Soil group D: without drainage the soil stays wet and acts as D.' };
    }
    if (a.group === 'mixed') return { value: '', text: 'If one group covers most of the area, choose that one. If the groups are split more evenly, ' +
      'add a site area for each group (+ Add an area), so each part gets its own curve number.' };
    return { value: '', text: 'Look it up before relying on the results. For a first look, run the site with B and again with C to see ' +
      'how much the results change.' };
  };

  /** Land cover today from what is on the land and its condition. */
  G.coverChoice = function (a) {
    var c = { crops: { good: 'Cultivated — Straight row, good', poor: 'Cultivated — Straight row, poor' },
              pasture: { good: 'Pasture — Good', fair: 'Pasture — Fair', poor: 'Pasture — Poor' },
              brush: { good: 'Brush — Good', fair: 'Brush — Fair' },
              woods: { good: 'Woods — Good', fair: 'Woods — Fair', poor: 'Woods — Poor' } };
    if (!a.use) return null;
    if (a.use === 'hay') return { value: 'Meadow (continuous grass)', text: 'Meadow: grass that is mowed for hay and not grazed.' };
    if (a.use === 'treegrass') return { value: 'Woods-grass combination (50/50)', text: 'Woods-grass combination: orchard, tree farm or scattered trees in grass.' };
    if (a.use === 'bare') return { value: 'Fallow — Bare soil', text: 'Fallow, bare soil.' };
    if (a.use === 'developed') return { value: '', text: 'This list is for land that is not developed. For a redevelopment site, enter today&rsquo;s ' +
      'impervious area on the Advanced tab, and ask the city or county which pre-development condition applies.' };
    var m = c[a.use];
    if (!m || !a.cond || !m[a.cond]) return null;
    return { value: m[a.cond], text: m[a.cond] + '.' };
  };

  // Average lot size (ac) -> the nearest TR-55 residential type (geometric midpoints).
  var LOTS = [[1 / 8, 'Residential 1/8 acre (65% imp)'], [1 / 4, 'Residential 1/4 acre (38% imp)'], [1 / 3, 'Residential 1/3 acre (30% imp)'],
    [1 / 2, 'Residential 1/2 acre (25% imp)'], [1, 'Residential 1 acre (20% imp)'], [2, 'Residential 2 acre (12% imp)']];
  /** Development type from what will be built and, for houses, the lots and the area they take up. */
  G.devChoice = function (a) {
    if (!a.build) return null;
    var fixed = { commercial: ['Commercial (85% imp)', 'Commercial and business: shops, offices, schools, churches and their parking.'],
      industrial: ['Industrial (72% imp)', 'Industrial: warehouses, plants and their yards.'],
      none: ['none', 'Not developed: this area stays as it is today.'],
      plan: ['manual', 'Enter the impervious area yourself, measured from the plan.'],
      attached: ['manual', 'Townhomes and apartments have no TR-55 type. Enter the impervious area yourself from the plan. ' +
        'Without a plan, the 1/8-acre type (65% impervious) is the closest.'] };
    if (fixed[a.build]) return { value: fixed[a.build][0], text: fixed[a.build][1] };
    if (!(a.lots > 0) || !(a.ac > 0)) return null;
    // Same basis as the calculator's lot count: area less the street right-of-way share, divided by lots.
    var sp = (TR55.Guided && TR55.Guided.assumed) ? TR55.Guided.assumed('streetSharePct') : 20;
    var avg = a.ac * (1 - sp / 100) / a.lots;
    var t = 'Average lot ' + f(avg, 2) + ' ac (' + f(a.ac, 2) + ' ac less ' + f(sp) + '% for streets, &divide; ' + f(a.lots) + ' lots). ';
    if (avg < 1 / 8 * 0.8) return { value: 'manual', text: t + 'Smaller than the smallest TR-55 lot type (1/8 ac). Enter the impervious area yourself, ' +
      'or use the 1/8-acre type (65%) for a first look.' };
    var best = LOTS[0];
    LOTS.forEach(function (l) { if (Math.abs(Math.log(avg / l[0])) < Math.abs(Math.log(avg / best[0]))) best = l; });
    return { value: best[1], text: t + 'Closest TR-55 type: ' + TR55.UI.devTypeLabel(best[1]) + ' (' + TR55.imperviousFor(best[1]) + '% impervious).' };
  };

  /** Woods condition from what the woods look like on the ground. */
  G.woodsChoice = function (a) {
    var m = { poor: ['Poor', 'Poor: grazing or burning has removed the litter, small trees and brush.'],
      fair: ['Fair', 'Fair: grazed but not burned; some litter covers the soil.'],
      good: ['Good', 'Good: not grazed; litter and brush cover the soil.'],
      invasive: ['Poor', 'Poor: dense invasive shrubs leave bare soil under them. Timber stand improvement can move these woods toward good.'] };
    return m[a.look] ? { value: m[a.look][0], text: m[a.look][1] } : null;
  };

  /** Restoration depth from the soil work planned. */
  G.depthChoice = function (a) {
    var m = { none: ['None', 'None: the lawn counts as ' + TR55.CONFIG.waterQuality.unrestoredOpenSpacePct + '% impervious in the water quality and recharge volumes, and as poor open space for larger storms.'],
      mid: ['4-8 in', '4 to 8 in: the lawn counts as pervious and as fair open space. It has no spare storage for roof runoff.'],
      deep: ['8+ in', '8 in or more: counts as pervious and as good open space, and has spare storage for roof and pavement runoff (step 4). Strongly recommended.'] };
    return m[a.work] ? { value: m[a.work][0], text: m[a.work][1] } : null;
  };

  // ---------------------------------------------------------------------------
  // Helper html
  // ---------------------------------------------------------------------------
  function hsgHtml() {
    return shell('hsg', 'soil group',
      '<p>Look it up in the NRCS <a href="https://websoilsurvey.nrcs.usda.gov/app/" target="_blank" rel="noopener">Web Soil Survey</a>:</p>' +
      '<ol class="gd-hc-list"><li>Find the site and draw an Area of Interest (AOI) around it.</li>' +
      '<li>Open the Soil Data Explorer tab, then Soil Properties and Qualities.</li>' +
      '<li>Under Soil Qualities and Features, choose Hydrologic Soil Group and click View Rating.</li>' +
      '<li>The table lists each group and its share of the area.</li></ol>' +
      '<ul class="gd-hc-list"><li><strong>A:</strong> sand or gravel. Water soaks in fast; little runoff.</li>' +
      '<li><strong>B:</strong> loam or silt loam. Water soaks in at a moderate rate.</li>' +
      '<li><strong>C:</strong> sandy clay loam, or soil with a dense layer. Water soaks in slowly.</li>' +
      '<li><strong>D:</strong> clay, a high water table or shallow bedrock. The most runoff.</li></ul>' +
      radios('gd-hc-hsg-g', [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D'], ['A/D', 'A/D'], ['B/D', 'B/D'], ['C/D', 'C/D'],
        ['mixed', 'Mixed: no group covers most of the area'], ['urban', 'Urban land, Udorthents or no group shown'],
        ['graded', 'Site already graded, filled or built on'], ['unknown', 'Not looked up yet']], 'What does the survey show for most of this area?') +
      '<div id="gd-hc-hsg-dist" hidden>' + radios('gd-hc-hsg-r', [['restored', 'Yes, restored and verified (soil quality restoration, step 3)'],
        ['no', 'No, or not known'], ['field', 'A field investigation found the group']], 'The soil is disturbed. Will this area be restored?') + '</div>' +
      '<div id="gd-hc-hsg-dual" hidden>' + radios('gd-hc-hsg-d', [['yes', 'Yes, drainage tile or other drainage stays in place'],
        ['no', 'No, or not known']], 'Dual group: will drainage keep the water table down after development?') + '</div>', true);
  }

  function coverHtml() {
    return shell('cover', 'land cover today',
      '<p class="hint">Local rules set the pre-development condition; check with the city or county. ' +
        'Natural areas you keep go in step 2, not here.</p>' +
      radios('gd-hc-cover-u', [['crops', 'Row crops (corn, soybeans) in most recent years'], ['pasture', 'Pasture (grazed)'],
        ['hay', 'Hay, or grass that is not grazed'], ['woods', 'Woods that will be cleared'], ['brush', 'Brush or shrubs'],
        ['treegrass', 'Orchard, tree farm or scattered trees in grass'], ['bare', 'Bare soil'], ['developed', 'Already developed (buildings, pavement)']],
        'What is on the land now?') +
      '<div id="gd-hc-cover-c-crops" hidden>' + radios('gd-hc-cover-cc', [['good', 'Crop residue covers at least 20% of the ground most of the year (no-till, cover crops, or hay in the rotation)'],
        ['poor', 'Little residue left; soil is bare after tillage']], 'Crop condition') + '</div>' +
      '<div id="gd-hc-cover-c-pasture" hidden>' + radios('gd-hc-cover-cp', [['good', 'More than 75% ground cover; lightly or only now and then grazed'],
        ['fair', '50 to 75% ground cover; not heavily grazed'], ['poor', 'Less than 50% ground cover, or heavily grazed']], 'Pasture condition') + '</div>' +
      '<div id="gd-hc-cover-c-woods" hidden>' + radios('gd-hc-cover-cw', [['good', 'Not grazed; leaf litter and brush cover the soil'],
        ['fair', 'Grazed but not burned; some litter'], ['poor', 'Grazed hard or burned often; little litter or brush']], 'Woods condition') + '</div>' +
      '<div id="gd-hc-cover-c-brush" hidden>' + radios('gd-hc-cover-cb', [['good', 'More than 75% of the ground covered'],
        ['fair', '50 to 75% of the ground covered']], 'Brush condition') + '</div>', true);
  }

  function devHtml() {
    return shell('dev', 'development type',
      radios('gd-hc-dev-b', [['houses', 'Houses on their own lots'], ['attached', 'Townhomes or apartments'],
        ['commercial', 'Shops, offices, schools or churches'], ['industrial', 'Warehouses or plants'],
        ['plan', 'I have a site plan with the impervious area measured'], ['none', 'Nothing: this area stays as it is']], 'What will be built?') +
      '<div id="gd-hc-dev-lots" hidden><p class="hint">Enter the area for the houses and the streets that serve them, and the number of lots. ' +
        'The calculator sets aside the street right-of-way share (Assumptions tab) and divides the rest by the lots. Leave out natural areas you keep and outlots for ponds.</p>' +
        '<div class="gd-help-grid gd-al">' +
        '<div class="form-group"><label for="gd-hc-dev-n">Number of lots</label><input type="number" id="gd-hc-dev-n" min="0" step="1"></div>' +
        '<div class="form-group"><label for="gd-hc-dev-ac">Area for the houses and their streets (ac)</label><input type="number" id="gd-hc-dev-ac" min="0" step="0.1"></div>' +
        '</div></div>' +
      '<p class="hint">Choose &ldquo;Enter impervious area myself&rdquo; when a plan shows the impervious area, or the layout differs from a ' +
        'typical one (wide streets, large parking lots, mixed uses).</p>', true);
  }

  function woodsHtml() {
    return shell('woods', 'woods condition',
      radios('gd-hc-woods-l', [['good', 'Not grazed; leaf litter, small trees and brush cover the soil'],
        ['fair', 'Grazed but not burned; some leaf litter'], ['poor', 'Grazed hard or burned often; little litter, few small trees or shrubs'],
        ['invasive', 'Dense honeysuckle or buckthorn with bare soil under it']], 'What do the woods look like on the ground?') +
      '<p class="hint">TR-55 hydrologic condition. A forester can confirm it. ' +
        link('../../site-design/natural-areas/#restoring-woods-timber-stand-improvement', 'Timber stand improvement') + '</p>');
  }

  function depthHtml() {
    return shell('depth', 'restoration depth',
      radios('gd-hc-depth-w', [['none', 'Topsoil stripped and not put back, or less than ' + V('sqr_min_depth_in', 4, 'in') + ' over compacted subsoil'],
        ['mid', 'Subsoil loosened; 4 to 8 in of topsoil (with compost as needed) put back'],
        ['deep', 'Subsoil loosened; 8 in or more of topsoil put back']], 'What soil work is planned for the lawns?') +
      '<p class="hint">The credit uses the depth checked after construction. ' +
        link('../../site-design/soil-quality-restoration/#verification', 'Verification') + '</p>');
  }

  function treeHtml() {
    var sf = TR55.CONFIG.treePlanting.canopySf, tp = TR55.CONFIG.treePlanting;
    var cf = function (ic, a) { return f(ic / 12 * a); };
    var row = function (k, label, height, ex) {
      return [k, '<strong>' + label + '</strong> (' + height + ' tall at maturity; canopy ' + f(sf[k]) + ' sf; about ' +
        cf(tp.deciduousIcIn, sf[k]) + ' cf deciduous, ' + cf(tp.coniferIcIn, sf[k]) + ' cf conifer)' + (ex ? ': ' + ex : '')];
    };
    return shell('tree', 'tree size',
      radios('gd-hc-tree-s', [
        row('small', 'Small', R('rp_tree_small_height_ft', '15 to 30', 'ft'), 'serviceberry, eastern redbud, crabapple, hawthorn'),
        row('medium', 'Medium', R('rp_tree_medium_height_ft', '30 to 50', 'ft'), 'American hornbeam, ironwood, Japanese tree lilac, Amur corktree'),
        row('mlarge', 'Medium-large', 'about 45 to 50 ft', 'trees near the top of the medium range'),
        row('large', 'Large', 'more than ' + V('rp_tree_large_height_ft', 50, 'ft'), 'bur oak, swamp white oak, hackberry, Kentucky coffeetree, basswood')],
        'How big will most of the trees be when grown?') +
      '<p class="hint">Use the mature height on the nursery tag or the ' +
        link('../../filtration/planters-tree-trenches/#tree-list', 'tree list') + '. Evergreens: pick by mature height the same way.</p>',
      false, [{ id: 'gd-hc-tree-use-d', text: 'Use for deciduous trees' }, { id: 'gd-hc-tree-use-e', text: 'Use for evergreen trees' }]);
  }

  // ---------------------------------------------------------------------------
  // Reading answers and showing the suggestion
  // ---------------------------------------------------------------------------
  var HELPERS = {
    hsg: { field: 'hsg', read: function () { return { group: picked('gd-hc-hsg-g'), drained: picked('gd-hc-hsg-d'), restored: picked('gd-hc-hsg-r') }; }, decide: function (a) { return G.hsgChoice(a); } },
    cover: { field: 'existing', read: function () {
      var u = picked('gd-hc-cover-u');
      var map = { crops: 'gd-hc-cover-cc', pasture: 'gd-hc-cover-cp', woods: 'gd-hc-cover-cw', brush: 'gd-hc-cover-cb' };
      return { use: u, cond: map[u] ? picked(map[u]) : '' };
    }, decide: function (a) { return G.coverChoice(a); } },
    dev: { field: 'dev', read: function () {
      var n = parseFloat($('gd-hc-dev-n').value), ac = parseFloat($('gd-hc-dev-ac').value);
      return { build: picked('gd-hc-dev-b'), lots: n > 0 ? n : 0, ac: ac > 0 ? ac : 0 };
    }, decide: function (a) { return G.devChoice(a); } },
    woods: { target: 'gd-woods-cond', read: function () { return { look: picked('gd-hc-woods-l') }; }, decide: function (a) { return G.woodsChoice(a); } },
    depth: { target: 'gd-sqr-depth', read: function () { return { work: picked('gd-hc-depth-w') }; }, decide: function (a) { return G.depthChoice(a); } },
    tree: { read: function () { return { size: picked('gd-hc-tree-s') }; }, decide: function (a) {
      var z = TR55.TREE_SIZES.filter(function (t) { return t.key === a.size; })[0];
      return z ? { value: z.key, text: z.label + ': ' + f(TR55.CONFIG.treePlanting.canopySf[z.key]) + ' sf of canopy per tree.' } : null;
    } }
  };

  function areaIndex(k) {
    var t = $('gd-hc-' + k + '-tgt');
    var i = t ? parseInt(t.value, 10) : 0;
    return isFinite(i) && i >= 0 ? i : 0;
  }
  var areaSel = function (i, key) { return document.querySelector('#gd-areas-body [data-a="' + i + '"][data-k="' + key + '"]'); };

  function showHelper(k) {
    var h = HELPERS[k];
    var out = $('gd-hc-' + k + '-out');
    if (!out) return;
    var a = h.read();
    if (k === 'hsg') { $('gd-hc-hsg-dual').hidden = !/\/D$/.test(a.group); $('gd-hc-hsg-dist').hidden = !/^(urban|graded)$/.test(a.group); }
    if (k === 'cover') ['crops', 'pasture', 'woods', 'brush'].forEach(function (u) { $('gd-hc-cover-c-' + u).hidden = a.use !== u; });
    if (k === 'dev') {
      $('gd-hc-dev-lots').hidden = a.build !== 'houses';
      // Start the area box from the site area's developed part (until the user types in it).
      var acBox = $('gd-hc-dev-ac');
      if (a.build === 'houses' && acBox.dataset.user !== '1' && G._last) {
        var la = G._last.acc.built.land.areas[areaIndex('dev')];
        var D = la ? la.rest : 0;
        var nv = D > 0 ? String(+D.toFixed(2)) : '';
        if (acBox.value !== nv) { acBox.value = nv; a = h.read(); }
      }
    }
    var r = h.decide(a);
    out.innerHTML = r ? '<p>' + r.text + '</p>' : '';
    var ok = !!(r && r.value);
    if (k === 'tree') { $('gd-hc-tree-use-d').disabled = !ok; $('gd-hc-tree-use-e').disabled = !ok; }
    else $('gd-hc-' + k + '-use').disabled = !ok;
    return r;
  }

  // Set a select the way a user would, so the rest of the page updates.
  function setSelect(el, v) {
    if (!el) return false;
    el.value = v;
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return el.value === v;
  }

  G.useHelper = function (k, which) {
    var h = HELPERS[k], r = showHelper(k);
    if (!r || !r.value) return;
    var msg = $('gd-hc-' + k + '-msg'), label;
    if (h.field) {
      var i = areaIndex(k), inp = G._last ? G._last.inp : null;
      label = inp && inp.areas.length > 1 ? G.areaLabel(inp.areas[i], i) + ': ' : '';
      setSelect(areaSel(i, h.field), r.value);
      var el = areaSel(i, h.field);
      if (k === 'hsg' && el) { el.dataset.basis = r.basis || ''; el.dataset.basisHsg = r.value; G.update(); }
      msg.textContent = 'Set ' + label + (el ? el.options[el.selectedIndex].textContent : r.value) + '.';
    } else if (k === 'tree') {
      var id = which === 'e' ? 'gd-tree-ever-size' : 'gd-tree-decid-size';
      setSelect($(id), r.value);
      msg.textContent = 'Set the ' + (which === 'e' ? 'evergreen' : 'deciduous') + ' size to ' + $(id).options[$(id).selectedIndex].textContent + '.';
    } else {
      setSelect($(h.target), r.value);
      msg.textContent = 'Set to ' + $(h.target).options[$(h.target).selectedIndex].textContent + '.';
    }
  };

  /** Build the helpers (called once from G.init). */
  G.initHelpers = function () {
    var put = function (id, html) { var el = $(id); if (el) el.innerHTML = html; return !!el; };
    put('gd-hc-hsg-wrap', hsgHtml());
    put('gd-hc-cover-wrap', coverHtml());
    put('gd-hc-dev-wrap', devHtml());
    put('gd-hc-woods-wrap', woodsHtml());
    put('gd-hc-depth-wrap', depthHtml());
    put('gd-hc-tree-wrap', treeHtml());
    Object.keys(HELPERS).forEach(function (k) {
      var box = $('gd-hc-' + k + '-box');
      if (!box) return;
      // Answers only update the suggestion; they never change the form.
      var on = function (ev) { ev.stopPropagation(); if (ev.target.id === 'gd-hc-dev-ac') ev.target.dataset.user = ev.target.value === '' ? '' : '1'; showHelper(k); };
      box.addEventListener('change', on);
      box.addEventListener('input', on);
      if (k === 'tree') {
        $('gd-hc-tree-use-d').addEventListener('click', function () { G.useHelper('tree', 'd'); });
        $('gd-hc-tree-use-e').addEventListener('click', function () { G.useHelper('tree', 'e'); });
      } else {
        $('gd-hc-' + k + '-use').addEventListener('click', function () { G.useHelper(k); });
      }
    });
  };

  /** Answer helper questions ([[radio group, value], ...]), as a user would; each helper's suggestion updates. Used by Load example. */
  G.answerHelpers = function (list) {
    (list || []).forEach(function (x) {
      var r = document.querySelector('input[name="' + x[0] + '"][value="' + x[1] + '"]');
      if (!r) return;
      r.checked = true;
      r.dispatchEvent(new Event('change', { bubbles: true }));
    });
  };

  /** Clear every helper: answers, suggestions, messages, and close them. Used by Load example and Clear. */
  G.resetHelpers = function () {
    document.querySelectorAll('#tab-guided .gd-choose input[type=radio]').forEach(function (r) { r.checked = false; });
    ['gd-hc-dev-n', 'gd-hc-dev-ac'].forEach(function (id) { var el = $(id); if (el) { el.value = ''; delete el.dataset.user; } });
    Object.keys(HELPERS).forEach(function (k) {
      var box = $('gd-hc-' + k + '-box');
      if (!box) return;
      box.open = false;
      showHelper(k);
      var m = $('gd-hc-' + k + '-msg');
      if (m) m.textContent = '';
    });
  };

  /** Keep the site area lists and tree text current (called from G.update). */
  G.refreshHelpers = function (inp) {
    ['hsg', 'cover', 'dev'].forEach(function (k) {
      var sel = $('gd-hc-' + k + '-tgt');
      if (!sel) return;
      var cur = parseInt(sel.value, 10) || 0;
      var html = inp.areas.map(function (a, i) { return '<option value="' + i + '">' + esc(G.areaLabel(a, i)) + '</option>'; }).join('');
      if (sel.innerHTML !== html) { sel.innerHTML = html; sel.value = String(Math.min(cur, inp.areas.length - 1)); }
      $('gd-hc-' + k + '-tgt-wrap').hidden = inp.areas.length < 2;
      var box = $('gd-hc-' + k + '-box');
      if (box && box.open) showHelper(k);
    });
  };

  /** Rebuild the tree size helper text (canopy areas can change when design values load). */
  G.refreshTreeHelper = function () {
    var w = $('gd-hc-tree-wrap');
    if (!w || ($('gd-hc-tree-box') && $('gd-hc-tree-box').open)) return;
    w.innerHTML = treeHtml();
    var box = $('gd-hc-tree-box');
    var on = function (ev) { ev.stopPropagation(); showHelper('tree'); };
    box.addEventListener('change', on);
    box.addEventListener('input', on);
    $('gd-hc-tree-use-d').addEventListener('click', function () { G.useHelper('tree', 'd'); });
    $('gd-hc-tree-use-e').addEventListener('click', function () { G.useHelper('tree', 'e'); });
  };
})();
