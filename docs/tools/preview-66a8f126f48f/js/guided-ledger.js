/**
 * Guided mode: the requirement summaries at the top of step 6 and page 1 of the report.
 *
 * Each requirement starts from the amount required for the conventional development (the same lots and streets
 * without site design) and lists what site design and practices take off it, then what remains. ISWMM's WQv and
 * Rev are linear in effective impervious area, so each site design measure's share is its change in effective
 * impervious area times the same factor: the split is exact and does not depend on order.
 */
(function () {
  'use strict';
  window.TR55 = window.TR55 || {};
  var G = TR55.Guided = TR55.Guided || {};
  var f = function (n, d) { return TR55.UI.formatNum(n, d || 0); };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var how = function (anchor) { return '<a href="../calculator-methods/#' + anchor + '" target="_top" class="gd-how">method</a>'; };

  /** Site design measures that turn lawn into pervious cover, with their area in developed site areas. */
  var measures = function (inp, out) {
    var L = out.built.land, m = { sqr: 0, woods: 0, prairie: 0, buffer: 0, pc: 0 };
    inp.areas.forEach(function (a, i) {
      if (a.dev === 'none') return;   // areas not developed are the same in every scenario
      var la = L.areas[i] || {};
      m.sqr += la.sqr || 0; m.pc += la.pc || 0;
      m.woods += a.woodsAc || 0; m.prairie += a.prairieAc || 0; m.buffer += a.bufferAc || 0;
    });
    var wLabel = 'Woods preserved' + (inp.tsi ? ', with timber stand improvement' : '');
    return [
      { key: 'sqr', label: 'Soil quality restoration', ac: m.sqr, tip: 'Restored lawn counts as pervious instead of partly impervious.', anchor: 'restoration-cn' },
      { key: 'woods', label: wLabel, ac: m.woods, tip: 'Woods kept out of grading stay pervious instead of becoming lawn. Timber stand improvement lowers the curve number for larger storms.', anchor: 'natural-areas' },
      { key: 'prairie', label: 'Prairie or meadow preserved', ac: m.prairie, tip: 'Prairie kept out of grading stays pervious instead of becoming lawn.', anchor: 'natural-areas' },
      { key: 'buffer', label: 'Stream buffer preserved', ac: m.buffer, tip: 'Buffer kept out of grading stays pervious instead of becoming lawn.', anchor: 'natural-areas' },
      { key: 'pc', label: 'Converted to native prairie', ac: m.pc, tip: 'Counts as pervious instead of lawn that is not restored (counted as partly impervious); lower curve number in larger storms.', anchor: 'native-plantings' }
    ].filter(function (x) { return x.ac > 0; });
  };
  /** Split total T among the measures by area; rounding goes to the largest so the lines add up. */
  var split = function (T, ms) {
    var tot = ms.reduce(function (s, x) { return s + x.ac; }, 0);
    if (!(T > 0.5)) return [];
    if (!(tot > 0)) return [{ label: 'Other site design changes', cf: T }];
    return ms.map(function (x) { return { label: x.label + ', ' + f(x.ac, 2) + ' ac', cf: T * x.ac / tot, tip: x.tip, anchor: x.anchor }; });
  };

  /**
   * The summaries as data:
   * { wqv: { required, site: [{label, cf}], siteTotal, prac: [...], pracTotal, remaining },
   *   rev: { ...same }, cpv: { required, site, prac, remaining }, det: [{ outlet, group, rp, allow, peakConv, peakDes,
   *   required, reduced, remaining, req, plan }], overflow: requirement row }
   */
  G.ledger = function (inp, out) {
    var conv = out.entries[1], des = out.entries[2], cA = conv.acct, dA = des.acct, sv = des.savings;
    var ms = measures(inp, out);
    var dsc = des.soilCredit && des.soilCredit.disc;
    var tree = des.treeCreditCf || 0;
    var D = {};

    // Water quality volume.
    var w = { required: cA.wqvRequired };
    w.site = split(cA.wqvRequired - dA.wqvRequired, ms);
    var soilTrees = Math.max(0, dA.wqvRequired - sv.practiceNeedWith);
    var discW = dsc && dsc.meetsLimits ? Math.min(dsc.heldWqvCf || 0, soilTrees) : 0;
    if (discW > 0.5) w.site.push({ label: 'Disconnection: downspouts directed to restored soil', cf: discW, tip: 'Restored lawn soaks up the runoff from the roofs sent across it.', anchor: 'soil-storage-routed' });
    if (soilTrees - discW > 0.5) w.site.push({ label: 'Trees', cf: soilTrees - discW, tip: 'Rain held on the canopy of new and kept trees.', anchor: 'trees' });
    w.siteTotal = w.site.reduce(function (s, x) { return s + x.cf; }, 0);
    w.prac = (dA.practices || []).filter(function (r) { return r.treated > 0.5; }).map(function (r) { return { label: 'Practice ' + r.row + ': ' + r.label, cf: r.treated }; });
    w.remaining = dA.stillNeeded || 0;
    var pracW = Math.max(0, sv.practiceNeedWith - w.remaining), listed = w.prac.reduce(function (s, x) { return s + x.cf; }, 0);
    if (pracW - listed > 0.5) w.prac.push({ label: 'Met by keeping the full recharge volume', cf: pracW - listed, tip: 'ISWMM 3.01: when practices keep the full Rev, the rest of the WQv is met, because water kept on site carries no pollutants downstream.' });
    w.pracTotal = pracW;
    D.wqv = w;

    // Recharge volume.
    var r = { required: cA.revRequired };
    r.site = split(cA.revRequired - sv.withSD.revRequired, ms);
    var held = sv.withSD.retainedCf || 0, treeR = Math.min(tree, held), discR = held - treeR;
    if (discR > 0.5) r.site.push({ label: 'Disconnection: downspouts directed to restored soil', cf: discR, tip: 'Recharge volume held in the restored soil.', anchor: 'soil-storage-routed' });
    if (treeR > 0.5) r.site.push({ label: 'Trees', cf: treeR, tip: 'Rain held on the canopy of new and kept trees.', anchor: 'trees' });
    r.siteTotal = r.site.reduce(function (s, x) { return s + x.cf; }, 0);
    var kept = dA.practicesRetainedCf || 0;
    r.prac = (dA.practices || []).filter(function (x) { return x.retained > 0.5; }).map(function (x) { return { label: 'Practice ' + x.row + ': ' + x.label, cf: x.retained }; });
    r.pracTotal = kept;
    r.remaining = Math.max(0, sv.withSD.revRequired - held - kept);
    D.rev = r;

    // Channel protection: 1-year runoff to hold 24 hours or infiltrate.
    var p1c = conv.res.periods['1-yr'], p1d = des.res.periods['1-yr'];
    if (p1c && p1d) {
      var outs = (out.outlets || []).filter(function (R) { return !R.empty && R.check && (R.run.built.land.D || 0) > 0 && R.wq.cpvLeft !== null; });
      var stor = G.cpvSiteStorage ? G.cpvSiteStorage(des) : { on: false, tree: 0, disc: 0, total: 0 };
      var rem = outs.length ? outs.reduce(function (s, R) { return s + R.wq.cpvLeft; }, 0) : Math.max(0, p1d.vol.cubicFeet - stor.total - kept);
      var runoffCut = Math.max(0, p1c.vol.cubicFeet - p1d.vol.cubicFeet);
      D.cpv = { required: p1c.vol.cubicFeet, runoffCut: runoffCut, storage: stor, site: runoffCut + Math.min(stor.total, p1d.vol.cubicFeet),
        prac: Math.min(kept, Math.max(0, p1d.vol.cubicFeet - stor.total)), remaining: rem };
    }

    // Detention: governing storm of each group, per outlet.
    D.det = [];
    var multi = inp.outlets.length > 1;
    (out.outlets || []).forEach(function (R) {
      if (R.empty || !R.check) return;
      [['2- to 10-year', ['2-yr', '5-yr', '10-yr']], ['25- to 100-year', ['25-yr', '50-yr', '100-yr']]].forEach(function (g) {
        var st = R.check.storms.filter(function (x) { return g[1].indexOf(x.rp) >= 0 && x.store !== null; });
        if (!st.length) return;
        var gov = st.reduce(function (a, b) { return b.store > a.store ? b : a; }, st[0]);
        var govC = st.reduce(function (a, b) { return b.storeConv > a.storeConv ? b : a; }, st[0]);
        var reqOnly = st.reduce(function (m, x) { return Math.max(m, x.storeReq || 0); }, 0);
        var pv = R.plan && G.planVerdict ? G.planVerdict(R.plan, g[1]) : null;
        D.det.push({ outlet: multi ? R.name : '', group: g[0], rp: gov.store > 0 ? gov.rp : govC.rp, allow: (gov.store > 0 ? gov : govC).allow,
          peakConv: govC.qConv, peakDes: gov.qDes, required: govC.storeConv, remaining: gov.store, reduced: Math.max(0, govC.storeConv - gov.store),
          reqOnly: reqOnly, plan: pv, sr: st.some(function (x) { return x.srRate || x.srOff; }) });
      });
    });
    var rr = G.requirementRows ? G.requirementRows(inp, out) : [];
    D.overflow = rr.filter(function (x) { return x.key === 'overflow'; })[0] || null;
    return D;
  };

  var STATUS = function (rem) { return rem <= 0.5 ? '<span class="row-diff">Meets</span>' : '<span class="row-diff-neg">' + f(rem) + '</span>'; };

  /** Screen (opts.report false) or report markup for the summaries. */
  G.ledgerHtml = function (inp, out, opts) {
    opts = opts || {};
    var rep = !!opts.report, D = G.ledger(inp, out), uid = 0;
    var tcls = rep ? 'rp-t gd-ledger' : 'results-table gd-sum-table gd-ledger';
    var tip = function (t) { return t ? ' title="' + esc(t) + '"' : ''; };
    var block = function (title, L, siteVerb, pracVerb, remText, anchor) {
      var id = 'gdl' + (++uid);
      var sub = function (rows, cls) {
        return rows.map(function (x) {
          return '<tr class="gd-led-item ' + cls + '"' + (rep ? '' : ' data-led="' + id + cls + '" hidden') + '><th scope="row" class="td-left l"' + tip(x.tip) + '>' + esc(x.label) +
            (x.anchor && !rep ? ' ' + how(x.anchor) : '') + '</th><td>' + f(x.cf) + '</td></tr>';
        }).join('');
      };
      var toggle = function (label, total, cls, rows) {
        var btn = rows.length && !rep ? '<button type="button" class="gd-led-toggle" aria-expanded="false" data-led="' + id + cls + '">' + label + '</button>' : label;
        return '<tr class="gd-led-sum"><th scope="row" class="td-left l">' + btn + '</th><td>' + f(total) + '</td></tr>' + sub(rows, cls);
      };
      return '<table class="' + tcls + '"><caption>' + title + ' ' + (rep ? '' : how(anchor)) + '</caption><thead><tr><th scope="col" class="td-left l">Item</th><th scope="col">cf</th></tr></thead><tbody>' +
        '<tr class="gd-led-req"><th scope="row" class="td-left l"' + tip('Required before site design: the same lots and streets, with the woods graded, the soil not restored, and no trees or disconnection.') +
          '>Required</th><td>' + f(L.required) + '</td></tr>' +
        toggle(siteVerb, L.siteTotal, 's', L.site) + toggle(pracVerb, L.pracTotal, 'p', L.prac) +
        '<tr class="gd-led-rem"><th scope="row" class="td-left l">Remaining ' + remText + '</th><td>' + STATUS(L.remaining) + '</td></tr></tbody></table>';
    };
    var h = '<div class="gd-ledgers">' +
      block('Water quality volume (WQv)', D.wqv, 'Reduced by site design', 'Treated by practices', 'to treat', 'whole-site') +
      block('Recharge volume (Rev)', D.rev, 'Reduced by site design', 'Soaked in or reused by practices', 'to keep', 'recharge-and-water-quality-volumes') + '</div>';
    if (D.cpv) {
      h += '<div class="gd-led-wrap"><table class="' + tcls + ' gd-led-row"><caption>Channel protection (1-year runoff held 24 hours or infiltrated) ' + (rep ? '' : how('runoff')) + '</caption><thead><tr>' +
        '<th scope="col">Required</th><th scope="col">Reduced by site design</th><th scope="col">Soaked in or reused by practices</th><th scope="col">Remaining</th></tr></thead><tbody><tr>' +
        '<td>' + f(D.cpv.required) + ' cf</td><td' + tip('Less runoff from the lower curve number: ' + f(D.cpv.runoffCut) + ' cf' +
          (D.cpv.storage.on ? '; held by trees: ' + f(D.cpv.storage.tree) + ' cf; held in restored soil from disconnection: ' + f(D.cpv.storage.disc) + ' cf (proposed)' : '; tree and disconnection storage not counted (Assumptions tab)')) +
          '>' + f(D.cpv.site) + ' cf' + (D.cpv.storage.total > 0.5 ? '<div class="' + (rep ? 'rp-n' : 'hint') + '">' + f(D.cpv.runoffCut) + ' less runoff + ' + f(D.cpv.storage.total) + ' held by trees and restored soil</div>' : '') + '</td><td>' + f(D.cpv.prac) + ' cf</td><td>' +
        (D.cpv.remaining <= 0.5 ? '<span class="row-diff">Meets</span>' : '<span class="gdo-plan">' + f(D.cpv.remaining) + ' cf to hold 24 hours or infiltrate</span>') + '</td></tr></tbody></table></div>';
    }
    if (D.det.length) {
      var multi = D.det.some(function (x) { return x.outlet; });
      h += '<div class="gd-led-wrap"><table class="' + tcls + ' gd-led-det"><caption>Peak flows and detention ' + (rep ? '' : how('detention')) + '</caption><thead><tr>' +
        (multi ? '<th scope="col" class="td-left l">Outlet</th>' : '') + '<th scope="col" class="td-left l">Storms</th><th scope="col">Allowable release</th>' +
        '<th scope="col">Detention required</th><th scope="col">Reduced by site design and practices</th><th scope="col">Remaining</th></tr></thead><tbody>' +
        D.det.map(function (x) {
          var st = x.remaining <= 0 ? '<span class="row-diff">Meets</span>'
            : x.plan ? '<span class="' + (x.plan.status === 'ok' ? 'row-diff' : x.plan.status === 'short' ? 'row-diff-neg' : 'gdo-plan') + '">' + f(x.remaining) + ' cf; ' + x.plan.text.charAt(0).toLowerCase() + x.plan.text.slice(1) + '</span>'
            : '<span class="gdo-plan">' + f(x.remaining) + ' cf' + (x.reqOnly < x.remaining ? ' (' + f(x.reqOnly) + ' cf required, the rest strongly recommended)' : '') + '</span>';
          var peaks = 'Peak before detention, ' + x.rp + ': ' + f(x.peakConv, 1) + ' cfs before site design, ' + f(x.peakDes, 1) + ' cfs this design';
          return '<tr>' + (multi ? '<th scope="row" class="td-left l">' + esc(x.outlet) + '</th>' : '') + '<th scope="row" class="td-left l"' + tip(peaks) + '>' + x.group +
            '<div class="' + (rep ? 'rp-n' : 'hint') + '">' + x.rp.replace('-yr', '-year') + ' governs; ' + peaks.charAt(0).toLowerCase() + peaks.slice(1) + '</div></th>' +
            '<td>' + (x.allow === null || x.allow === undefined ? '—' : f(x.allow, 2) + ' cfs') + '</td><td>' + f(x.required) + ' cf</td><td>' + f(x.reduced) + ' cf</td><td>' + st + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    if (D.overflow) h += '<p class="' + (rep ? 'rp-p' : 'gd-led-note') + '"><strong>Overflow:</strong> ' + D.overflow.design + '. ' +
      '<span class="' + (D.overflow.status === 'short' ? 'row-diff-neg' : 'gdo-plan') + '">' + D.overflow.text + '.</span></p>';
    h += '<p class="' + (rep ? 'rp-p' : 'hint') + '">Required amounts are before site design: the same lots and streets, with the woods graded, the soil not ' +
      'restored and no trees or disconnection. ISWMM computes WQv and Rev from impervious cover, so site design lowers them; that drop is listed as a reduction. ' +
      'Screening estimates, not a routed design.</p>';
    return h;
  };

  // Expand and collapse the detail lines.
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('.gd-led-toggle') : null;
    if (!b) return;
    var open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.querySelectorAll('tr[data-led="' + b.dataset.led + '"]').forEach(function (tr) { tr.hidden = !open; });
  });
})();
