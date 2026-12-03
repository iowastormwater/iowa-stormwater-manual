# Credits for site design

Site design choices that keep runoff from forming, such as restoring compacted soil, preserving
woods and prairie, and planting trees, should earn credit toward the Unified Sizing Criteria. This
page will state every credit rule once and drive one site credit calculator. Designers, reviewers and
developers use it to see what a better site layout is worth.

!!! warning "Not yet updated"
    This is a new section. The proposed outline below shows what it will cover. Today the credit
    rules are spread across 3.01, 7.03, 7.04 and the IDALS design spreadsheets, and some exist only in
    spreadsheet formulas. The new methods need committee approval.

## Proposed outline

1. **How credits work**: what a credit changes (curve number, impervious area or volume) and which
   sizing criteria it counts toward.
2. **Soil quality restoration**: curve number by restoration depth, open space treated as impervious,
   and soil storage credit for adjacent impervious area.
3. **Preserved woods and prairie**: keep natural-condition curve numbers, with protection
   requirements.
4. **Timber stand improvement**: credit for the improved condition of existing woods.
5. **Trees**: credit per tree in and outside trenches, with species, survival and maturity
   conditions.
6. **Impervious disconnection and rainwater reuse**: including frozen-ground limits and keeping snow
   storage off credited areas.
7. **Practices in series**: minimum treatment and how credited volume passes downstream.
8. **Site credit calculator**: the lead's BMP Comparison Calculator, adapted for the site, accounting
   for the water quality volume treated by each practice.

## Key points from the current text

| Credit | Rule | Where it is stated now |
| --- | --- | --- |
| Unrestored open space | Pervious open space with less than {{ v('sqr_min_depth_in') }} of soil quality restoration counts as {{ v('unrestored_open_space_impervious_pct') }} impervious when computing WQv | 3.01; IDALS checklists |
| Curve number by restoration depth | 8 in of restoration = TR-55 "good" condition; 4 in = "fair"; under 4 in = "poor" | IDALS checklists only |
| Soil storage credit | Storage in restored soil offsets runoff from adjacent impervious area | 7.03; 3.01 |
| Tree canopy interception | About 4 to 24 cubic feet per tree, for trees in planters and tree trenches | 7.04 appendix |
| Minimum treatment | A practice must treat at least 30% of its WQv to earn any credit | Spreadsheets only |
| Woods and meadow | Only by choosing a natural-cover curve number | 2.05; 2.07 |

## Main updates needed

- **The lead's requested credit work**: develop methods for soil quality restoration, timber stand
  improvement, tree planting and natural areas.
- Adapt the lead's [BMP Comparison Calculator](https://claude.ai/artifact/6b4z4on1GuGmVNFm4Sb47c) for
  the site, so it also accounts for the water quality volume treated by each practice.
- Match the calculator's assumptions to this page (see detailed notes).
- State the rules that now live only in spreadsheets (minimum treatment, SQR curve numbers) in the
  manual.
- Review Minnesota's tree credits as a model.

??? info "Detailed notes for the writers"
    **Credits to develop**

    - Preserved woodland and prairie: keep the natural-condition curve number and exclude the area
      from impervious cover; protection by easement and fencing during construction.
    - Timber stand improvement: credit for improved hydrologic condition of existing woods.
    - Planted trees outside trenches: volume per tree, with species, survival and maturity conditions.
    - Impervious disconnection and rainwater reuse.
    - :material-snowflake: **Winter:** credits assume unfrozen soil; keep snow storage off credited
      areas (link [winter](../planning/principles/winter.md)).

    **Calculator**

    - The lead's calculator compares pre-development, conventional and better-site-design scenarios
      using TR-55. Before it becomes the manual's tool, resolve two differences:
        - It credits 10 cubic feet per deciduous tree and 20 per evergreen. Section 7.04 gives about
          4 to 24 per tree, depending on canopy.
        - It lowers the curve number by 8 or 13 points for soil restoration. The IDALS checklists use
          the TR-55 poor, fair and good tables instead.
    - Curve-number details are on [curve number and TR-55](curve-number-tr55.md); restoration methods
      on [soil health](../planning/soil-health.md).

## Related pages

- [Soil health and soil quality restoration](../planning/soil-health.md)
- [Curve number and TR-55](curve-number-tr55.md)
- [Better site design and natural areas](../planning/better-site-design.md)
- [Water quality volume and small storms](water-quality-volume.md)
- [Low impact development hydrology](lid-hydrology.md)
