# Iowa design rainfall lookup

Look up NOAA Atlas 14 rainfall depths for any Iowa county: every duration from 5 minutes to 60 days,
for storms from the 1-year to the 1,000-year. The storms used by the
[Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) are highlighted. How design rainfall is chosen
and used is on [Iowa design rainfall](../hydrology/rainfall.md).

<div class="calc rain" id="rain-tool" markdown="0">
  <label for="rain-county">County</label>
  <select id="rain-county"><option>Loading…</option></select>
  <details class="rain-coords">
    <summary>Or find the county from coordinates</summary>
    <label for="rain-lat">Latitude</label><input id="rain-lat" type="number" step="0.0001" placeholder="41.5868">
    <label for="rain-lon">Longitude</label><input id="rain-lon" type="number" step="0.0001" placeholder="-93.6250">
    <button class="md-button" id="rain-find" type="button">Find nearest county point</button>
  </details>
  <div id="rain-out"></div>
  <p class="calc-note" id="rain-source"></p>
  <button class="md-button" id="rain-csv" type="button">Download table (CSV)</button>
</div>

## How to use these values

- **Highlighted cells** are the 24-hour storms used for sizing: the 1-year storm for
  channel protection (CPv), the 2-, 5- and 10-year storms for overbank flood protection (Qp), and the
  25-, 50- and 100-year storms for extreme flood protection (Qf). Hover over any value to see NOAA's
  90% confidence interval.
- **The water quality storm** ({{ v('wq_rainfall_in') }}) is not an Atlas 14 value. It is the
  statewide storm used for the [water quality volume](../hydrology/water-quality-volume.md).
- **County values** come from one representative point in each county. For a specific site, NOAA's
  [Precipitation Frequency Data Server](https://hdsc.nws.noaa.gov/pfds/) gives the value at that exact
  point; a local jurisdiction may require it.
- :material-snowflake: **Winter:** these depths are rainfall only. Rain on snow or frozen ground can
  produce more runoff than the same rain in summer; see
  [Winter operations and low-salt design](../planning/principles/winter.md).

!!! note "Atlas 15"
    NOAA is developing Atlas 15, which will update these depths and account for changing rainfall.
    When it is published, the data behind this tool will be updated in one step, and every calculator
    that uses it will update too.
