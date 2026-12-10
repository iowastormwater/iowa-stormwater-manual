/* Life-cycle cost calculator (Cost and life-cycle page).
   Defaults come from window.ISWMM_VALUES, injected from data/values/cost.yml by the values_json macro. */
function iswmmLifecycleCost() {
  const root = document.getElementById("lcc-calc");
  if (!root || !window.ISWMM_VALUES) return;
  const el = (id) => document.getElementById(id);
  const V = (id) => Number(window.ISWMM_VALUES[id].value);
  const money = (x) => "$" + Math.round(x).toLocaleString("en-US");
  const money2 = (x) => "$" + x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const num = (id) => { const x = parseFloat(el(id).value); return isFinite(x) ? x : 0; };

  const defaults = {
    "lcc-capital": V("cost_calc_example_capital_usd"),
    "lcc-annual": V("cost_calc_example_annual_usd"),
    "lcc-major": V("cost_calc_example_major_usd"),
    "lcc-interval": V("cost_calc_example_major_interval_yr"),
    "lcc-savings": 0,
    "lcc-life": V("cost_analysis_period_yr"),
    "lcc-rate": V("cost_discount_rate_real_pct"),
    "lcc-size": V("cost_calc_example_size_sf"),
  };
  const highRate = V("cost_discount_rate_high_pct");

  // Present value factor for a uniform annual amount over n years at rate r (decimal).
  const pvAnnuity = (r, n) => (r === 0 ? n : (1 - Math.pow(1 + r, -n)) / r);

  function lifecycle(r, d) {
    const pvAnnual = d.annual * pvAnnuity(r, d.life);
    const pvSavings = d.savings * pvAnnuity(r, d.life);
    let pvMajor = 0, events = 0;
    if (d.interval > 0 && d.major > 0) {
      for (let t = d.interval; t < d.life - 1e-9; t += d.interval) {
        pvMajor += d.major / Math.pow(1 + r, t);
        events += 1;
      }
    }
    const pv = d.capital + pvAnnual + pvMajor - pvSavings;
    const eac = pv / pvAnnuity(r, d.life);
    return { pvAnnual, pvSavings, pvMajor, events, pv, eac };
  }

  function run() {
    const d = {
      capital: num("lcc-capital"), annual: num("lcc-annual"), major: num("lcc-major"),
      interval: num("lcc-interval"), savings: num("lcc-savings"), life: Math.round(num("lcc-life")),
    };
    const ratePct = num("lcc-rate");
    const out = el("lcc-out");
    if (d.life < 1) { out.innerHTML = "Enter a design life of at least 1 year."; return; }
    if (ratePct <= -100) { out.innerHTML = "Enter a discount rate above -100%."; return; }
    const r = ratePct / 100;
    const res = lifecycle(r, d);
    const size = num("lcc-size");
    const unit = el("lcc-unit").value;

    let rows =
      `<tr><td>Construction</td><td>${money(d.capital)}</td></tr>` +
      `<tr><td>Routine maintenance, ${d.life} years</td><td>${money(res.pvAnnual)}</td></tr>` +
      `<tr><td>Major maintenance (${res.events} event${res.events === 1 ? "" : "s"})</td><td>${money(res.pvMajor)}</td></tr>`;
    if (d.savings) rows += `<tr><td>Annual savings, ${d.life} years</td><td>&minus;${money(res.pvSavings)}</td></tr>`;
    let html =
      `<table class="lcc-table"><thead><tr><th>Present value at ${ratePct}%</th><th></th></tr></thead><tbody>${rows}` +
      `<tr class="lcc-total"><td>Life-cycle cost (present value)</td><td>${money(res.pv)}</td></tr>` +
      `<tr class="lcc-total"><td>Equivalent annual cost</td><td>${money(res.eac)} per year</td></tr></tbody></table>`;
    if (size > 0) {
      html += `<p>Per ${unit}: life-cycle cost <strong>${money2(res.pv / size)}</strong>, ` +
        `equivalent annual cost <strong>${money2(res.eac / size)}</strong> per year.</p>`;
    }
    const r0 = lifecycle(0, d), rHigh = lifecycle(highRate / 100, d);
    html += `<p class="calc-note">Same inputs at other rates: no discounting ${money(r0.pv)} ` +
      `(${money(r0.eac)} per year); ${highRate}% ${money(rHigh.pv)} (${money(rHigh.eac)} per year).</p>`;
    out.innerHTML = html;
  }

  function reset() {
    Object.entries(defaults).forEach(([id, x]) => { el(id).value = x; });
    el("lcc-unit").value = "sf of practice";
    run();
  }

  // Inflation helper: cost x (index now / index then).
  function runInflation() {
    const cost = num("lcc-inf-cost"), then = num("lcc-inf-then"), now = num("lcc-inf-now");
    const o = el("lcc-inf-out");
    if (then <= 0 || now <= 0) { o.innerHTML = "Enter both index values."; return; }
    o.innerHTML = `Adjusted cost <strong>${money2(cost * now / then)}</strong> (factor ${(now / then).toFixed(2)}).`;
  }

  Object.keys(defaults).forEach((id) => el(id).addEventListener("input", run));
  el("lcc-unit").addEventListener("change", run);
  el("lcc-reset").addEventListener("click", reset);
  ["lcc-inf-cost", "lcc-inf-then", "lcc-inf-now"].forEach((id) => el(id).addEventListener("input", runInflation));
  el("lcc-inf-now").value = V("cost_enr_cci_2026_03");
  el("lcc-inf-then").value = V("cost_enr_cci_2010");
  reset();
  runInflation();
}
if (window.document$) { document$.subscribe(iswmmLifecycleCost); } else { document.addEventListener("DOMContentLoaded", iswmmLifecycleCost); }
