/* ISWMM calculators. Values come from window.ISWMM_VALUES, injected from data/values/*.yml. */
function iswmmWqv() {
  const root = document.getElementById("wqv-calc");
  if (!root || !window.ISWMM_VALUES) return;
  const V = (id) => Number(window.ISWMM_VALUES[id].value);
  const ids = ["wqv-imp", "wqv-sqr", "wqv-nosqr"];
  const fmt = (x, d) => x.toLocaleString(undefined, { maximumFractionDigits: d, minimumFractionDigits: d });
  function run() {
    const imp = Number(document.getElementById("wqv-imp").value) || 0;
    const sqr = Number(document.getElementById("wqv-sqr").value) || 0;
    const nosqr = Number(document.getElementById("wqv-nosqr").value) || 0;
    const A = imp + sqr + nosqr;
    const out = document.getElementById("wqv-out");
    if (A <= 0) { out.innerHTML = "Enter at least one area."; return; }
    const f = V("unrestored_open_space_impervious_pct") / 100;
    const I = 100 * (imp + f * nosqr) / A;
    const Rv = V("rv_intercept") + V("rv_slope") * I;
    const P = V("wq_rainfall_in");
    const acft = P * Rv * A / 12;
    out.innerHTML =
      `Total area <strong>${fmt(A, 2)} ac</strong> · effective impervious <strong>${fmt(I, 1)}%</strong> · Rv <strong>${fmt(Rv, 3)}</strong><br>` +
      `WQv = <strong>${fmt(acft, 3)} ac-ft</strong> = <strong>${fmt(acft * 43560, 0)} cubic feet</strong>`;
    document.getElementById("wqv-basis").textContent =
      `Using P = ${P} in, Rv = ${V("rv_intercept")} + ${V("rv_slope")} × I, unrestored open space counted as ${V("unrestored_open_space_impervious_pct")}% impervious (values from the design values register).`;
  }
  ids.forEach((id) => document.getElementById(id).addEventListener("input", run));
  run();
}
if (window.document$) { document$.subscribe(iswmmWqv); } else { document.addEventListener("DOMContentLoaded", iswmmWqv); }
