# Credits for site design

Site design choices that keep runoff from forming, such as restoring compacted soil, preserving
woods and prairie, and planting trees, earn credit toward the Unified Sizing Criteria. This page
lists each credit rule, where it is stated, whether it is current or proposed, and the page that
explains it. The [Site design and BMP calculator](../tools/bmp-calculator.md) applies the same
rules.

!!! note "Draft"
    No current chapter gathers the credit rules. Today they are spread across 3.01, 5.03, 7.03, 7.04,
    6.03 and the IDALS design spreadsheets, and some exist only in spreadsheet formulas. The methods
    for natural areas, timber stand improvement, planted and preserved trees and disconnection are new. They are on the
    [Site design practices](../site-design/index.md) pages.

## Proposed outline

1. **How credits work**: what a credit changes (impervious area, volume or curve number) and which
   sizing criteria it counts toward. See [Unified Sizing Criteria](unified-sizing-criteria.md#rules)
   and [Water quality volume](water-quality-volume.md#credit-for-runoff-reduction).
2. **Soil quality restoration**: open space treated as impervious, soil storage credit for adjacent
   impervious area, and curve number by restoration depth. See
   [Soil quality restoration: what it earns](../site-design/soil-quality-restoration.md#what-it-earns).
3. **Preserved woods, prairie and wetlands**: 0% impervious and natural-cover curve numbers, with
   protection requirements. See
   [Natural area preservation and restoration](../site-design/natural-areas.md#what-it-earns).
4. **Timber stand improvement and prairie restoration**: credit for the improved condition. See
   [Restoring woods](../site-design/natural-areas.md#restoring-woods-timber-stand-improvement) and the
   [natural area curve numbers](../site-design/natural-areas.md#curve-numbers-for-larger-storms).
5. **Trees**: the 7.04 canopy credit, a flat per-tree credit and preserved trees, with species,
   survival and soil conditions. See [Tree planting and preservation](../site-design/trees.md#what-it-earns).
6. **Impervious disconnection and rainwater reuse**: see
   [Impervious area disconnection](../site-design/disconnection.md#what-it-earns) and
   [Rainwater harvesting](../reuse/rainwater-harvesting.md); frozen-ground limits and keeping snow
   storage off credited areas are built into each page.
7. **Pretreatment and practices in series**: minimum treatment and how credited volume passes
   downstream. See [Pretreatment: how credit works](../pretreatment/index.md#how-credit-works).
8. **Site credit calculator**: the lead's BMP Comparison Calculator, adapted for the site, accounting
   for the water quality volume treated by each practice. See
   [Site design and BMP calculator](../tools/bmp-calculator.md).

## Key points: every credit rule

<span id="table-4-5-1"></span>

| Credit | Rule | Counts toward | Status | Where stated | Details |
| --- | --- | --- | --- | --- | --- |
| Rev retained | If a site retains its full Rev, its WQv is met | WQv | Current | 3.01 (2019) | [Unified Sizing Criteria](unified-sizing-criteria.md#rules) |
| Unrestored open space | Open space with less than {{ v('sqr_min_depth_in') }} of healthy topsoil or SQR counts as {{ v('unrestored_open_space_impervious_pct') }} impervious | Rev, WQv | Current | 3.01; IDALS checklists | [SQR](../site-design/soil-quality-restoration.md#open-space-counts-as-pervious-wqv-and-rev) |
| Soil storage credit | Storage above {{ v('wq_rainfall_in') }} in restored or preserved soil treats sheet flow from adjacent impervious area: area treated = restored area × excess ÷ {{ v('sqr_adjacent_divisor_in') }} | Rev, WQv | Legacy rule used by a current chapter | 7.03 (2016); 5.03 (2024) for filter strips | [SQR](../site-design/soil-quality-restoration.md#soil-storage-credit-for-adjacent-impervious-area) |
| Curve number by restoration depth | TR-55 open space poor / fair / good for under {{ v('sqr_min_depth_in') }} / {{ v('sqr_min_depth_in') }} / {{ v('sqr_target_depth_in') }} of restoration; or the calculator's credit of {{ v('sd_cn_credit_fair_pts', 'value') }} / {{ v('sd_cn_credit_good_pts', 'value') }} points | Larger storms | Open (C-063): two methods, neither in a current chapter | 7.03; IDALS checklists; lead's calculator | [SQR](../site-design/soil-quality-restoration.md#curve-number-reduction) |
| Natural areas | Protected natural cover counts as 0% impervious, exempt from the open-space rule | Rev, WQv | **Proposed** | New | [Natural areas](../site-design/natural-areas.md#rev-and-wqv) |
| Natural-cover curve numbers | TR-55 woods by condition; meadow for prairie; restoration credited as the change in cover or condition | Larger storms | **Proposed** (meadow CN in Chapter 11 draft) | TR-55; 2.05, 2.07 (legacy); 11 | [Natural areas](../site-design/natural-areas.md#curve-numbers-for-larger-storms) |
| Timber stand improvement | Woods verified as "good" (invasive woody cover at most {{ v('sd_tsi_invasive_max_pct') }}, ground cover at least {{ v('sd_tsi_ground_cover_min_pct') }}) use the good-condition curve number | Larger storms | **Proposed** | New | [Natural areas](../site-design/natural-areas.md#restoring-woods-timber-stand-improvement) |
| Tree canopy interception | Ic × canopy area: about 4 to 24 cf per tree, within {{ v('tree_credit_max_distance_ft') }} of impervious surface | WQv | Current | 7.04 appendix (2024) | [Trees](../site-design/trees.md#method-1-canopy-interception-704-current) |
| Flat per-tree credit | {{ v('sd_tree_flat_deciduous_cf') }} per deciduous, {{ v('sd_tree_flat_evergreen_cf') }} per evergreen, {{ v('sd_tree_flat_preserved_cf') }} per preserved tree | WQv | **Proposed** | Lead's calculator | [Trees](../site-design/trees.md#method-2-flat-credit-per-tree) |
| Impervious disconnection | Fully treated disconnected area left out of the impervious area used for downstream sizing; TR-55 disconnected CN when under {{ v('sd_disc_cn_imp_max_pct') }} impervious | Rev, WQv, larger storms | **Proposed** (uses the soil storage credit) | TR-55; 2.05, 2.07 (legacy) | [Disconnection](../site-design/disconnection.md#what-it-earns) |
| Pretreatment | Volume provided, up to {{ v('pretreat_credit_cap_pct_wqv') }} of the WQv through it | WQv | Current | 5.01 (2024) | [Pretreatment](../pretreatment/index.md#how-credit-works) |
| Minimum treatment | The manual recommends each practice treat at least {{ v('treatment_min_pct_wqv') }} of its WQv. Whether a smaller share earns credit is up to the local jurisdiction; check local codes. IDALS workbooks 7382 and 8946 handle it differently. | WQv | Current (recommendation; credit is a local decision) | 9.12; 7.04; IDALS workbooks 7382, 8946 | [Planters and tree trenches](../filtration/planters-tree-trenches.md#credits) |
| Rainwater harvesting | Share of harvested rain used, divided by {{ v('rwh_wqv_credit_divisor_pct') }} | Rev, WQv | Open (C-065) | 6.03 (2025) | [Rainwater harvesting](../reuse/rainwater-harvesting.md) |
| Green roofs | Storage per inch of media ({{ v('green_roof_storage_in_per_in') }}); "unique area" curve number | Rev, WQv, larger storms | Legacy | 6.02 (2015); IDALS workbooks | [Green roofs](../reuse/green-roofs.md) |

Table 4.5-1. Credit rules. "Current" means stated in a committee-updated chapter.

**Conditions common to all soil and vegetation credits:** verified after construction; protected
during construction; kept by a named owner (easement, outlot, HOA documents); no snow storage on
credited areas; and all assume unfrozen ground, so overflows must work in a thaw. See
[Winter operations and low-salt design](../planning/principles/winter.md).

## Main updates needed

- **Committee review of the proposed methods** (the lead's requested credit work):
    - soil quality restoration curve number: choose the TR-55 condition method or the calculator's
      point credit ([SQR](../site-design/soil-quality-restoration.md#curve-number-reduction));
    - natural area preservation and restoration, including the minimum size, easement and
      verification conditions ([Natural areas](../site-design/natural-areas.md#conditions-to-earn-the-credit));
    - timber stand improvement criteria for "good" woods
      ([Restoring woods](../site-design/natural-areas.md#restoring-woods-timber-stand-improvement));
    - planted and preserved trees: canopy method, flat method or both
      ([Trees](../site-design/trees.md#comparing-the-methods));
    - impervious disconnection design rules and the effective-impervious-area method
      ([Disconnection](../site-design/disconnection.md#what-it-earns)).
- Match the [calculator](../tools/bmp-calculator.md) to this page once the committee decides.
- State the rules that now live only in spreadsheets (SQR curve numbers) in the manual text.
- Review Minnesota's tree credits (pervious area under canopy, soil and evapotranspiration) as a
  possible later method.

??? info "Detailed notes for the writers"
    **Calculator**

    - The lead's calculator compares pre-development, conventional and better-site-design scenarios
      using TR-55. Before it becomes the manual's tool, resolve two differences:
        - It credits {{ v('sd_tree_flat_deciduous_cf') }} per deciduous tree and
          {{ v('sd_tree_flat_evergreen_cf') }} per evergreen. Section 7.04 gives about 4 to 24 per tree,
          depending on canopy. Both are shown on [Trees](../site-design/trees.md#comparing-the-methods).
        - It lowers the curve number by {{ v('sd_cn_credit_fair_pts', 'value') }} or
          {{ v('sd_cn_credit_good_pts', 'value') }} points for soil restoration. The IDALS checklists use
          the TR-55 poor, fair and good tables instead. Both are compared on
          [SQR](../site-design/soil-quality-restoration.md#curve-number-reduction).
    - :material-snowflake: **Winter:** credits assume unfrozen soil; keep snow storage off credited
      areas (link [winter](../planning/principles/winter.md)).
    - Curve-number details are on [curve number and TR-55](curve-number-tr55.md).
    - <span class="cr">Old 2.07 (LID hydrology, retired from the menu) sized practices with the Prince George's County
      chart method and an "LID design storm" based on the rainfall at which meadow runoff begins. Neither is
      carried forward: only two of the charts were reproduced, and credits here are computed directly with
      TR-55. Its example errors are listed as C-093.</span>

## Related pages

- [Site design practices](../site-design/index.md), with a 10-acre example, and the
  [calculator worked example](../tools/calculator-example.md) that explains it step by step
- [Soil quality restoration](../site-design/soil-quality-restoration.md)
- [Natural area preservation and restoration](../site-design/natural-areas.md)
- [Tree planting and preservation](../site-design/trees.md)
- [Impervious area disconnection](../site-design/disconnection.md)
- [Curve number and TR-55](curve-number-tr55.md)
- [Site planning and better site design](../planning/better-site-design.md)
- [Water quality volume and small storms](water-quality-volume.md)
