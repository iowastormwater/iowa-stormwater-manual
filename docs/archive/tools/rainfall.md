# Iowa design rainfall lookup

!!! info "Retired page"
    Retired from the menu on 2026-12-10. The lookup now lives on [Iowa design rainfall](../../hydrology/rainfall.md#rainfall-lookup). Kept here for the committee's review; it can be restored.
    See [Structure changes](../../review/structure-changes.md).

Look up NOAA Atlas 14 rainfall depths for any Iowa county: every duration from 5 minutes to 60 days,
for storms from the 1-year to the 1,000-year. The storms used by the
[Unified Sizing Criteria](../../hydrology/unified-sizing-criteria.md) are highlighted. How design rainfall is chosen
and used is on [Iowa design rainfall](../../hydrology/rainfall.md).

*(The lookup tool itself was removed from this archived copy; it runs on [Iowa design rainfall](../../hydrology/rainfall.md#rainfall-lookup).)*

## How to use these values

- **Highlighted cells** are the 24-hour storms used for sizing: the 1-year storm for
  channel protection (CPv), the 2-, 5- and 10-year storms for overbank flood protection (Qp), and the
  25-, 50- and 100-year storms for extreme flood protection (Qf). Hover over any value to see NOAA's
  90% confidence interval.
- **The water quality storm** ({{ v('wq_rainfall_in') }}) is not an Atlas 14 value. It is the
  statewide storm used for the [water quality volume](../../hydrology/water-quality-volume.md).
- **County values** come from one representative point in each county. For a specific site, NOAA's
  [Precipitation Frequency Data Server](https://hdsc.nws.noaa.gov/pfds/) gives the value at that exact
  point; a local jurisdiction may require it.
- :material-snowflake: **Winter:** these depths are rainfall only. Rain on snow or frozen ground can
  produce more runoff than the same rain in summer; see
  [Winter operations and low-salt design](../../planning/principles/winter.md).

!!! note "Atlas 15"
    NOAA is developing Atlas 15, which will update these depths and account for changing rainfall.
    When it is published, the data behind this tool will be updated in one step, and every calculator
    that uses it will update too.
