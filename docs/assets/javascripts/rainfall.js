/* Iowa design rainfall lookup: reads assets/data/iowa-rainfall-atlas14.json (built by scripts/fetch_rainfall.py). */
(function () {
  const USC = { "24-hr": { 1: "CPv", 2: "Qp", 5: "Qp", 10: "Qp", 25: "Qf", 50: "Qf", 100: "Qf" } };
  let data = null;
  function el(id) { return document.getElementById(id); }
  function render(c) {
    const d = data.durations, a = data.aris_yr;
    let h = '<div class="rain-table-wrap"><table class="rain-table"><thead><tr><th>Duration</th>';
    a.forEach(y => h += `<th>${y}-yr</th>`);
    h += "</tr></thead><tbody>";
    d.forEach((dur, i) => {
      h += `<tr class="${dur === "24-hr" ? "rain-24" : ""}"><th>${dur}</th>`;
      a.forEach((y, j) => {
        const tag = (USC[dur] || {})[y];
        const ttl = `${y}-year ${dur}: ${c.depth_in[i][j]} in (90% interval ${c.lower_in[i][j]}–${c.upper_in[i][j]} in)` + (tag ? `. Used for ${tag}.` : "");
        h += `<td class="${tag ? "rain-usc" : ""}" title="${ttl}">${c.depth_in[i][j].toFixed(2)}${tag ? `<span class="rain-tag">${tag}</span>` : ""}</td>`;
      });
      h += "</tr>";
    });
    h += "</tbody></table></div>";
    el("rain-out").innerHTML = `<p><strong>${c.county} County</strong> (point ${c.lat.toFixed(4)}, ${c.lon.toFixed(4)}). Depths in inches.</p>` + h;
    el("rain-source").textContent = `${data.source}; ${data.series}. Retrieved ${data.fetched}. ${data.note}`;
  }
  function current() { return data.counties.find(c => c.fips === el("rain-county").value); }
  function init() {
    const root = el("rain-tool");
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "1";
    const url = new URL("../../assets/data/iowa-rainfall-atlas14.json", location.href.replace(/[^/]*$/, ""));
    fetch(url).then(r => r.json()).then(j => {
      data = j;
      window.ISWMM_RAIN = j;
      const sel = el("rain-county");
      sel.innerHTML = j.counties.map(c => `<option value="${c.fips}">${c.county}</option>`).join("");
      const polk = j.counties.find(c => c.county === "Polk");
      if (polk) sel.value = polk.fips;
      sel.addEventListener("change", () => render(current()));
      render(current());
      el("rain-find").addEventListener("click", () => {
        const lat = parseFloat(el("rain-lat").value), lon = parseFloat(el("rain-lon").value);
        if (isNaN(lat) || isNaN(lon)) return;
        let best = null, bd = 1e9;
        j.counties.forEach(c => { const dd = (c.lat - lat) ** 2 + ((c.lon - lon) * Math.cos(lat * Math.PI / 180)) ** 2; if (dd < bd) { bd = dd; best = c; } });
        sel.value = best.fips; render(best);
      });
      el("rain-csv").addEventListener("click", () => {
        const c = current();
        let csv = "Duration," + j.aris_yr.map(y => y + "-yr").join(",") + "\n";
        j.durations.forEach((dur, i) => csv += dur + "," + c.depth_in[i].join(",") + "\n");
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
        a.download = `atlas14-${c.county.toLowerCase().replace(/\s+/g, "-")}-county.csv`; a.click();
      });
    }).catch(() => { el("rain-out").textContent = "Rainfall data could not be loaded."; });
  }
  if (window.document$) document$.subscribe(init); else document.addEventListener("DOMContentLoaded", init);
})();
