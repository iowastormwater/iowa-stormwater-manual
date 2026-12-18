# Site design and BMP calculator

Compares a site before and after development. Reports runoff, peak flow, detention storage, and the
recharge and water quality volumes required by the [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md),
with credit for soil restoration, natural areas, trees and stormwater practices (BMPs).

!!! note "Calculator offline"

    The calculator is offline while it is reviewed.

!!! warning "Screening tool, not a routed design"

    Use the calculator for planning and for comparing site designs, not for permits or construction.
    Size each practice with its own section of the manual. Methods and values are drafts for
    committee review.

## Guided design

The calculator opens on the Guided design tab with an empty form. A bar at the top shows the water
quality volume (WQv) and recharge volume (Rev) left to treat, compared with conventional development.
"Load example (10-acre site)" fills every step with a farmed 10-acre site in Polk County, including the
walk-throughs and the street practice. [Calculator worked example (10-acre site)](calculator-example.md) explains
each step and result. "Clear" empties the form.

1. **Site:** county (sets rainfall), times of concentration, and the site areas. Each area has its
   own size, soil group, existing land cover, development type, and impervious area (roofs, streets,
   drives, walks and parking). A site area is a part of the site, like a subwatershed, with one soil group, land
   cover and development type; add an area where one of these changes. The calculator is for new development on
   land that is not built on today; redevelopment is not yet included. A development type (residential
   lots from 1/8 to 2 acres, commercial, industrial) fills in the impervious area from the NRCS TR-55
   impervious percentage, which can be changed on the Assumptions tab. You can also enter the
   impervious area directly, or leave an area undeveloped. TR-55 does not say whether its lot
   percentages include streets; they are commonly read to include local streets and walks. The
   calculator sets aside an assumed 20% of a lot area as street right-of-way, 60% of it paved; lots =
   the rest ÷ lot size; roofs = lots × roof area per lot; the rest of the impervious area is drives,
   walks and parking. For other areas you can enter the roofs. Land cover today has no default: local
   rules set the pre-development condition. "Help me choose" under the soil group, land cover and
   development type hints asks a few questions and suggests a choice; it sets the box only when you
   click "Use this". Under each time of concentration box, "Help me
   calculate this" adds up sheet, shallow concentrated and channel or pipe flow with the TR-55 method
   ([time of concentration](../hydrology/time-of-concentration.md)) and fills the box. Sheet flow is limited to
   {{ v('sheet_flow_max_ft') }} unless changed on the Assumptions tab
   ([why](calculator-methods.md#sheet-flow-limit)).
   <span class="cr">"City or county code" (prototype, Coralville only) adds a check against that city's
   requirements to the summary and the report ([how](calculator-methods.md#city-check)).</span>
   <span class="cr">**Outlets and allowable release:** each outlet has an allowable release basis (natural
   condition by default, land cover today, the city's rule, or rates you enter) and optional off-site flow that
   drains across the site. "Add an outlet" splits the site where parts drain to different points; each site area
   and practice then picks its outlet ([how](calculator-methods.md#outlets)). "Planned or existing detention basin" is for a basin downstream built with capacity for this site, or a
   basin design to test. It takes the storage and, if known, the routed peak releases, drawdown time, spillway capacity, embankment height and permanent
   pool; the summary says whether it meets the allowable release ([how](calculator-methods.md#planned-basin)). A check
   box adds a wet-ground run of the 100-year storm (*proposed*). "Where this outlet drains" records the receiving
   water, its drainage area from USGS StreamStats and any impairment, and gives the site's share of that watershed
   for the downstream assessment ([how](calculator-methods.md#receiving-water)).</span>
2. **Protect:** woods, prairie and stream buffer kept out of grading, and timber stand
   improvement ([natural areas](../site-design/natural-areas.md), *proposed*). Existing wetlands are not
   modeled: they may need federal and state permits, so leave them out of the areas entered
   ([wetlands](calculator-methods.md#wetlands)). "Help me choose"
   describes poor, fair and good woods in field terms.
3. **Restore:** [soil quality restoration](../site-design/soil-quality-restoration.md) area and method (Methods 1 to 7
   from the manual are credited as an 8 in profile; another method needs a depth and a justification; credited once the
   boxes confirm the plans include the method's steps; [how](calculator-methods.md#sqr-method)),
   prairie conversion, and new and preserved [trees](../site-design/trees.md) outside the protected
   woods, in addition to the woods credit. "Help me choose" helpers explain the restoration depths and
   the tree size classes (mature height, canopy area, example species).
4. **Reduce:** roofs [disconnected](../site-design/disconnection.md) onto restored lawn
   (*proposed*; credited only within the limits shown). The number of lots and
   roof area from step 1 fill the walk-through, and disconnected roofs cannot exceed the area's roofs.
   Each can be typed in, or
   estimated with "Help me calculate this": buildings × roof area × share of downspouts to lawn, and
   the lawn the water crosses. The calculator does not credit rainwater tanks or cisterns; rain barrels
   are an optional lot practice in step 5 (lead, 2026-12-14). The walk-through starting values (roof area,
   downspouts, share to lawn, spread width, flow path) are assumptions with no Iowa data yet, listed on
   the Assumptions tab.
5. **Treat what's left:** remaining WQv and Rev, the WQv by source (roofs, streets, drives, walks and
   parking, lawn), approximate practice sizes, and the practices table. Street runoff goes straight to
   the storm sewer. "Add a practice for the street right-of-way" adds a practice row with the right-of-way area,
   its paved share and its WQv as the volume; change the practice type in the row. A rain garden is a practice homeowners and businesses usually add on their own lot after
   development; developers rarely build them, and they are not for street runoff. Each practice row asks for the
   pretreatment ahead of it. "Design details" under each practice takes the footprint, storage depth, underdrain,
   infiltration rate and its source, drawdown time and who maintains it, for the report and the checklist
   ([how](calculator-methods.md#practice-details)).
   <span class="cr">A collapsed box, "Practices the developer builds on lots (optional)", adds rain barrels,
   permeable patios and (rarely) rain gardens built on each lot as practice rows: a proposed credit for committee
   review. Rain barrels count only with a slow drain to lawn or a planting bed, at 50% of their volume. A roof area
   line shows the roofs left after step 4, and the box will not add rows for more roof than is left
   ([how it works](calculator-methods.md#lot-practices)).</span>
6. **Summary:** opens with the buttons (save, open, compare, print, spreadsheet, advanced view) and the
   requirement summaries. Water quality and recharge volume each start from the amount required, then list what
   site design reduces and what practices treat or keep (click a line to see each measure), and what remains.
   Channel protection and detention follow the same pattern, with the allowable release and the overflow and
   500-year peaks ([how](calculator-methods.md#requirement-summaries)). The rest is in collapsed sections: all
   results (existing, conventional and this design), allowable release and detention by storm, what the design
   still needs, large storms and safety, and the construction and long-term checklist. A section opens by itself
   when it needs attention. **Print report** gives a
   reviewer report (project, date, calculator version, rainfall, site areas, site design measures,
   practices, methods with defaults marked, assumed and changed values, results, outlets, what the design still
   needs, WQv by source and warnings). An optional line records water quality shown by another model, such as
   WinSLAMM. **Download spreadsheet (CSV)** saves the same content for Excel. **Save design** downloads a file with
   every input; **Open design** fills the calculator from it. **Compare with an earlier file** lists the inputs and
   results that changed, on screen and in the report ([how](calculator-methods.md#saved-file)). The report,
   spreadsheet and design file come from the guided tab only. **Open in
   advanced view** loads the three scenarios into the scenario cards.

"Conventional" is the same development with natural areas graded to lawn and no soil restoration,
trees or disconnection. Each site area keeps its soil group in all three scenarios. The guided
and advanced views use the same calculations and method settings. For the 10-acre example, the WQv is 27,163 cf
conventional and 15,933 cf with site design, leaving 11,432 cf for practices after site design and 6,134 cf after
the practices entered ([worked example](calculator-example.md)).

## Advanced view

- **Three scenarios:** a pre-development target and two post-development alternatives.
- **Runoff and peak flow** for the 1- to 500-year 24-hour storms (NRCS TR-55 curve numbers and the
  SCS unit hydrograph), plus an optional storm of record.
- **Detention storage** to return each alternative to the pre-development peak (TR-55 Chapter 6
  estimate).
- **Rev and WQv** for each alternative, and how much is met by soil restoration, trees and practices.
- **Site design savings:** reduction in WQv, Rev and practice volume compared with the same layout
  without soil restoration and trees.
- **Annual pollutant loads** (total suspended solids, phosphorus, nitrogen) for comparing scenarios.

## Method choices and defaults

Defaults follow the IDALS design checklists and the manual. The alternative is the method of the ISWEP
Stormwater BMP Comparison Calculator this tool started from. Each setting is on the Advanced tab and
applies to both views; the report marks any choice changed from the default.

| Choice | Default (IDALS / ISWMM) | Alternative (ISWEP calculator) |
| --- | --- | --- |
| Recharge and water quality volume | **ISWMM 3.01:** Rev = {{ v('rev_impervious_factor', 'value') }} × impervious area × {{ v('rev_depth_in') }}. Open space without {{ v('sqr_min_depth_in') }} of restored soil counts as {{ v('unrestored_open_space_impervious_pct') }} impervious. If the full Rev is kept on site, the WQv for that area is met. A local {{ v('usc_rev_local_depth_in') }} depth can be chosen. | The calculator's original method: Rev 0.5 in and runoff reduction volume (RRv) 1.0 in, both from the runoff coefficient Rv; keeping the RRv meets the WQv. |
| Soil restoration curve numbers | **TR-55 condition** (IDALS design checklists; [7.03](../site-design/soil-quality-restoration.md#curve-number-reduction)): lawns, and the lawn part of a lot, are poor, fair or good open space for no restoration, 4–8 in, or 8 in or more. | **Curve number credit** (ISWEP Stormwater BMP Comparison Calculator): 8 or 13 points off the lawn part of the TR-55 cover; unrestored lawn one soil group worse. Gives lower curve numbers. |
| Soil storage credit | **Routed:** surplus storage in restored soil (beyond {{ v('wq_rainfall_in') }}) is credited only for roofs that drain across it, up to what it holds ([disconnection](../site-design/disconnection.md#what-it-earns), *proposed*). | **All surplus storage:** every restored area's surplus counts, as if roofs drained onto all of it (the calculator's original method). |
| Tree credit | **Canopy interception** (IDALS; 7.04, [Section 8.4](../filtration/planters-tree-trenches.md#tree-canopy-interception-credit)): interception depth ({{ v('tree_ic_deciduous_in') }} deciduous, {{ v('tree_ic_conifer_in') }} conifer) × mature canopy area ({{ v('tree_canopy_small_sf') }} to {{ v('tree_canopy_large_sf') }}), for trees within {{ v('tree_credit_max_distance_ft') }} of roofs or pavement. | **Flat credit per tree** (ISWEP Stormwater BMP Comparison Calculator): {{ v('sd_tree_flat_deciduous_cf') }} per new deciduous tree, {{ v('sd_tree_flat_evergreen_cf') }} per evergreen, any size, anywhere on the site. |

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
4. Counts volume kept by "retains" practices toward the Rev. Retains is Yes when the water soaks into the
   ground (no underdrain) or is reused, and No when an underdrain or outlet releases the treated water. Stone
   below a raised underdrain
   ([internal water storage](../filtration/bioretention.md#6-bioretention-cell-design-option-internal-water-storage))
   soaks in only if infiltration tests show the native soil drains it within the practice's drawdown time and the
   practice is not lined ([site evaluation](../infiltration/site-evaluation.md)). Enter only the storage below the
   underdrain outlet as its own Yes row; otherwise it is No. A practice that keeps the full Rev of its area meets
   the WQv of that area.
5. Notes any practice that treats less than {{ v('treatment_min_pct_wqv') }} of its WQv, the IDALS
   spreadsheets' minimum-treatment rule, which is still under committee review.

Each post-development scenario also has **Site design credits** (*proposed*): preserved trees
({{ v('sd_tree_flat_preserved_cf') }} each) and roofs disconnected onto restored soil.

For the whole site it reports the WQv required, the amount met by soil restoration, trees and
practices, and the amount still needed; and the Rev required and kept. If the Rev is met, the WQv is met.

## Where the numbers come from

Every equation, method and assumed value, with its source and a worked example, is on
[Calculator methods and equations](calculator-methods.md).

- **Design values** (water quality storm, runoff coefficient, Rev factor and depths, open-space rule,
  pretreatment cap, tree values, detention safety factor and more) load from the
  [design values register](../reference/design-values.md) each time the calculator opens. The
  Assumptions tab lists them and flags those under committee review. A change to the register
  updates both the text and the calculator.
- **Rainfall:** pick a county to fill the 24-hour depths from NOAA Atlas 14, the same data as the
  [Iowa design rainfall lookup](../hydrology/rainfall.md#rainfall-lookup). Depths can still be typed in by hand.
- Assumptions can be changed on the Assumptions tab, which also has a worked example. The Validation
  tab checks the calculations against published examples and hand calculations.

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

