# Site design and BMP calculator

Compare a site before and after development, see what soil restoration, trees, natural areas and
stormwater practices (BMPs) do for runoff, and check the recharge and water quality volumes the
[Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) ask for.

[Open the calculator :material-open-in-new:](calculator-app/index.html){ .md-button .md-button--primary target="_blank" }

!!! warning "Screening tool, not a routed design"

    The calculator is for planning and for comparing site designs. It is not a routed model and is not
    for permits or construction. Size each practice with its own section of the manual. It is a draft
    for committee review: methods and values may change.

## Guided design: design the site first

The calculator opens on **Guided design**, six short steps that show what site design is worth in cubic feet before
any practice is sized. A bar at the top shows the **water quality volume still to treat** and the **recharge volume
still to keep**, compared with conventional development, and changes as you type.

1. **Site:** county (fills the rainfall), times of concentration, and one or more **site areas**. Each site area has
   its own size, soil group, land cover today, **development type** and roofs and pavement. Add an area where the soil
   group, land cover or kind of development changes; most sites need one. The development type (residential lots from
   1/8 to 2 acres, commercial, industrial) fills in roofs and pavement from the NRCS TR-55 impervious percentage
   (editable on the Assumptions tab), or you enter roofs and pavement yourself. An area can also be left as it is.
2. **Protect what's there:** woods, prairie, wetland and stream buffer kept out of grading in each site area, and
   timber stand improvement ([natural areas](../site-design/natural-areas.md), *proposed*).
3. **Restore:** [soil quality restoration](../site-design/soil-quality-restoration.md) area (per site area) and depth,
   prairie conversion, new and preserved [trees](../site-design/trees.md).
4. **Reduce:** roofs and pavement [disconnected](../site-design/disconnection.md) onto restored lawn (*proposed*;
   credited only within the limits shown, and only what the soil can hold), and rainwater reuse.
5. **Treat what's left:** the water quality and recharge volumes left for practices, rough practice sizes, and the
   Practices table.
6. **Summary:** existing condition, conventional and this design side by side: WQv, Rev, practice volume, curve
   number, 1- and 10-year runoff and peak flow, and detention storage, with a one-line result such as "Site design
   measures reduced the volume your practices must treat by 62% (18,445 cf)." Print it, or open it in the advanced
   view.

"Conventional" is the same development with no site design: natural areas graded to lawn, no soil restoration, no
trees, no disconnection and no reuse. Each site area keeps its own soil group in all three scenarios. The guided mode uses the same calculations and method choices as the advanced
view; **Open in advanced view** loads existing, conventional and this design into the three scenario cards. With the
10-acre example on [Site design practices](../site-design/index.md#what-it-adds-up-to) it reproduces the page: WQv
29,834 cf conventional and 16,562 cf with site design, 11,389 cf left for practices.

## Who it is for

Engineers and city staff checking a concept plan, developers and builders comparing layouts, and
reviewers, board members or residents who want to see how much a better site design reduces runoff.

## What it does

- **Guided design** (above), then an **advanced view** for full control.
- **Three scenarios.** A pre-development target and two post-development alternatives, for example
  conventional development and a design with soil restoration, trees and preserved woods.
- **Runoff and peak flow** for the 1- to 500-year 24-hour storms, from NRCS TR-55 curve numbers and
  the SCS unit hydrograph. An optional storm of record can be added.
- **Detention storage** needed to bring each alternative back to the pre-development peak (TR-55
  Chapter 6 screening estimate).
- **Recharge volume (Rev) and water quality volume (WQv)** for each alternative, and how they are met
  by soil restoration, trees and practices.
- **What site design saved:** how much smaller the WQv, Rev and practice volumes are because of soil
  restoration and trees, compared with the same layout without them.
- **Annual pollutant loads** (total suspended solids, phosphorus, nitrogen) to compare scenarios.

## Method choices and defaults

The defaults follow the manual. Each choice is on the calculator's Advanced tab, with a short
explanation, so results can be compared with earlier runs or a local rule. The guided mode uses the same choices.

| Choice | Default | Alternative |
| --- | --- | --- |
| Recharge and water quality volume | **ISWMM 3.01:** Rev = {{ v('rev_impervious_factor', 'value') }} × impervious area × {{ v('rev_depth_in') }}. Open space without {{ v('sqr_min_depth_in') }} of restored soil counts as {{ v('unrestored_open_space_impervious_pct') }} impervious. If the full Rev is kept on site, the WQv for that area is met. A local {{ v('usc_rev_local_depth_in') }} depth can be chosen. | The calculator's original method: Rev 0.5 in and runoff reduction volume (RRv) 1.0 in, both from the runoff coefficient Rv; keeping the RRv meets the WQv. |
| Soil restoration curve numbers | **Curve number credit:** 8 or 13 points off the lawn part of the cover for 4–8 in or 8 in or more of restored soil. | **TR-55 condition**, as in the IDALS design checklists: lawns, and the lawn part of a lot, are poor, fair or good open space depending on restoration depth. |
| Soil storage credit | **Routed:** surplus storage in restored soil (beyond {{ v('wq_rainfall_in') }}) is credited only for roofs and pavement that drain across it, up to what it holds ([disconnection](../site-design/disconnection.md#what-it-earns), *proposed*). | **All surplus storage:** every restored area's surplus counts, as if roofs drained onto all of it (the calculator's original method). |
| Tree credit | **Flat volume:** 10 cf per new deciduous tree, 20 cf per evergreen. | **Canopy interception** ([Section 8.4](../filtration/planters-tree-trenches.md#tree-canopy-interception-credit), from 7.04): interception depth ({{ v('tree_ic_deciduous_in') }} deciduous, {{ v('tree_ic_conifer_in') }} conifer) × mature canopy area ({{ v('tree_canopy_small_sf') }} to {{ v('tree_canopy_large_sf') }}). |

## How it accounts for the water quality volume

Each post-development scenario has a **Practices** table. For each practice you enter its type
(grouped as in the manual: pretreatment, infiltration, biofiltration, filtration, storage, reuse), the
area draining to it, the impervious share of that area, the volume it provides below its overflow,
whether it keeps the water (soaks it in or reuses it), and which practice it drains to, for treatment
trains. For each practice the calculator:

1. Works out the WQv of the area draining to it.
2. Subtracts what practices upstream of it have already treated.
3. Credits the smaller of its volume and what is left. Pretreatment practices are credited at most
   {{ v('pretreat_credit_cap_pct_wqv') }} of the WQv of their area (5.01; sections disagree, so the cap is
   editable).
4. Counts volume kept by "retains" practices toward the Rev. A practice that keeps the full Rev of its
   area meets the WQv of that area.
5. Notes any practice that treats less than {{ v('treatment_min_pct_wqv') }} of its WQv, the IDALS
   spreadsheets' minimum-treatment rule, which is still under committee review.

Each post-development scenario also has **Site design credits** (*proposed*): preserved trees
({{ v('sd_tree_flat_preserved_cf') }} each) and roofs and pavement disconnected onto restored soil.

For the whole site it then reports the WQv required, the share handled by soil restoration and trees,
the share treated by practices, and what is still needed; and the Rev required, kept and whether it
is met (if it is, the WQv is met).

## Where the numbers come from

- **Design values** (water quality storm, runoff coefficient, Rev factor and depths, open-space rule,
  pretreatment cap, tree values, detention safety factor and more) load from the
  [design values register](../reference/design-values.md) each time the calculator opens. The
  Assumptions tab lists them and flags those still under committee review. Change a value in the
  register and the calculator changes with the text.
- **Rainfall:** pick a county to fill the 24-hour depths from NOAA Atlas 14, the same data as the
  [Iowa design rainfall lookup](rainfall.md). Depths can still be typed in by hand.
- Every assumption can be changed on the Assumptions tab, which also has a worked example and the
  open issues in the manual's water quality volume guidance. The Validation tab checks the math
  against published examples and hand calculations.

## Limits

- Peak flows come from one unit hydrograph per scenario; there is no routing through ponds or pipes.
- Detention storage is a TR-55 Chapter 6 screening estimate, not a pond design.
- Practice volumes are taken as entered; the calculator does not check drawdown, infiltration rates,
  setbacks or other design criteria. Use each practice's section for that.
- Pollutant loads are for comparing scenarios, not for predicting what a site discharges.
- Charts need an internet connection; the tables do not.

## Credits

Originally developed by the Iowa Storm Water Education Partnership (ISWEP) as the Stormwater BMP
Comparison Calculator, and adapted for this manual.

<iframe src="../calculator-app/index.html" title="Site design and BMP calculator" width="100%" height="1400"
  style="border:1px solid #D8F1F9;border-radius:6px" loading="lazy"></iframe>
