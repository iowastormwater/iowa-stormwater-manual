# Iowa design rainfall

Design rainfall depths for every page and calculator in the manual. Designers look up the storm they must design
for; reviewers check the numbers. The manual uses NOAA Atlas 14 (Volume 8, 2013) for Iowa. Bulletin 71 and TP-40
values in older chapters are no longer used.

## Rainfall lookup

Pick a county to see NOAA Atlas 14 rainfall depths for every duration from 5 minutes to 60 days, for storms from
the 1-year to the 1,000-year.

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

### How to use these values

- **Highlighted cells** are the 24-hour storms used for sizing under the
  [Unified Sizing Criteria](unified-sizing-criteria.md): the {{ v('cpv_storm_return_yr') }} storm for channel
  protection (CPv), the {{ v('qp_storms_yr') }} storms for overbank flood protection (Qp), and the
  {{ v('qf_storms_yr') }} storms for extreme flood protection (Qf). Hover over any value to see NOAA's 90%
  confidence interval.
- **The water quality storm** ({{ v('wq_rainfall_in') }}) is not an Atlas 14 value. It is the statewide storm used
  for the [water quality volume](water-quality-volume.md).
- **County values** come from one representative point in each county. For a specific site, NOAA's
  [Precipitation Frequency Data Server](https://hdsc.nws.noaa.gov/pfds/) gives the value at that exact point; a
  local jurisdiction may require it.
- :material-snowflake: **Winter:** these depths are rainfall only. Rain on snow or frozen ground can produce more
  runoff than the same rain in summer; see [Winter operations and low-salt design](../planning/principles/winter.md).

!!! note "Atlas 15"
    NOAA is developing Atlas 15, which will update these depths and account for changing rainfall. When it is
    published, the data behind this lookup will be updated in one step, and every calculator that uses it will
    update too. See [Larger storms and changing rainfall](../planning/principles/larger-storms.md).

## Central Iowa depths used in examples

Worked examples in the manual use central Iowa (climate section 5) 24-hour depths unless they say otherwise.

| Storm | Depth |
| --- | --- |
| 1-year | {{ v('rainfall_24hr_1yr_central_in') }} |
| 2-year | {{ v('rainfall_24hr_2yr_central_in') }} |
| 10-year | {{ v('rainfall_24hr_10yr_central_in') }} |
| 100-year | {{ v('rainfall_24hr_100yr_central_in') }} |
| Water quality storm (statewide) | {{ v('wq_rainfall_in') }} |

## Choosing a design storm

<div class="cr" markdown>

*Carried over from 2.02 (legacy) for committee review.*

**Return period and chance.** A design storm is named by its return period: the average time between storms of
that depth and duration. The chance that it happens in any one year is 1 divided by the return period, so a
100-year storm has a 1% chance each year. Over several years the chance adds up. The chance of at least one such
storm in *n* years is \( 1 - (1 - 1/T)^n \), where *T* is the return period. A 100-year storm has about a 26% chance
of happening at least once in 30 years.

**Typical return periods.** Storm sewers: {{ v('rain_return_storm_sewer_yr') }}. Culverts:
{{ v('rain_return_culvert_yr') }}, depending on the road. Detention: the storms in the
[Unified Sizing Criteria](unified-sizing-criteria.md). SUDAS and local codes set the storm for streets, storm
sewers and culverts; see [Where SUDAS governs](../conveyance/index.md#where-sudas-governs).

**Duration.** For storm sewers and culverts sized by the [rational method](rational-method.md), the rainfall
duration equals the time of concentration, and is no less than {{ v('rain_min_duration_min') }} for storm sewers.
For hydrographs and detention, use the 24-hour storm with an NRCS rainfall distribution (see below).

**Single storm or continuous record.** Most designs use a single design storm. For systems draining more than
{{ v('continuous_sim_area_sqmi') }} and for regional detention, a continuous simulation of the rainfall record
(SWMM, HEC-HMS) shows better how the system performs. See [Choosing a hydrology method and software](index.md#which-software-fits).

</div>

## Open questions

- **Rainfall distribution.** 2.02 and other old chapters use the NRCS Type II distribution. NRCS now publishes
  distributions based on Atlas 14. Which one to use is open (C-053).
- **Regional averages or point values.** 2.02 gave averages of county-seat values for nine climate sections
  (from SUDAS, 2015). Its tables have printing errors (C-046), so the lookup above replaces them. Whether
  designers may or must use NOAA point values for a site is open (C-054).
- **Water quality storm.** The {{ v('wq_rainfall_in') }} storm rests on one Ames gauge (C-049). A multi-station
  analysis with current data is needed, and would show whether the storm has grown.

## Updates needed

- Committee decisions on the rainfall distribution and on point values.
- Plan the move to Atlas 15.
- Check the typical return periods above against the current SUDAS Design Manual.

## Related pages

- [Water quality volume and small storms](water-quality-volume.md)
- [Unified Sizing Criteria](unified-sizing-criteria.md)
- [Larger storms and changing rainfall](../planning/principles/larger-storms.md)
- [Choosing a hydrology method and software](index.md)
- [Design values register](../reference/design-values.md)
