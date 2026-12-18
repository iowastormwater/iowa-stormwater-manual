---
title: Natural area preservation and restoration
description: Keep woods, prairie, wetlands and stream buffers out of grading, restore turf, cropland and degraded woods (including timber stand improvement), and the credit proposed for both.
---

# Natural area preservation and restoration

Undisturbed woods, prairie and wetlands have deep, loose, root-filled soil and a cover of plants and leaf litter. They
absorb more rain than lawn and cost nothing to build. On most sites, keeping them out of grading is the cheapest
stormwater practice. Where natural cover is gone or degraded, it can be restored: lawn or cropland to
prairie, and weedy, overgrazed or overcrowded woods to healthy woodland through **timber stand improvement**.

!!! info "How this page was built"

    No ISWMM chapter gives protection rules or a credit for natural areas. 1.04 (2024) lists woodland, savanna, prairie
    remnants and wetlands in the natural resource inventory; 2.07 (legacy) notes that woods curve numbers are "an
    incentive to save more trees"; Chapter 11 (2024 draft) gives the meadow curve number for native plantings. The
    protection measures and the credit below are new. They use the manual's existing
    WQv, Rev and curve-number methods; no new equations are needed.

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Site design](index.md). Keeps runoff from forming; slows and spreads what does form. |
    | **Unified Sizing Criteria** | <span class="cr">Rev and WQv: preserved or restored natural cover counts as 0% impervious. Larger storms: natural-cover curve numbers.</span> |
    | **Typical uses** | Woodlots, savanna and prairie remnants, wetlands, stream and wetland buffers, floodplains, steep slopes; outlots and common areas in subdivisions; parks; corporate campuses. |
    | **Site limits** | <span class="cr">Natural areas must be protected for good (easement, outlot or deed restriction) to earn credit. At least {{ v('sd_na_min_area_ac') }} and {{ v('sd_na_min_width_ft') }} wide.</span> |
    | **Relative cost** | Preservation: often negative (less clearing, grading and topsoil work). Restoration: native seed {{ v('veg_mix_cost_range_usd_ac') }} for seed alone, plus site preparation and 3 years of establishment care. |
    | **Maintenance effort** | Low once established: invasive species control, prescribed burning or mowing for prairie, periodic timber stand work. |
    | **Winter performance** | <span class="cr">Natural soils freeze less deeply under leaf litter and standing plants than bare or mowed ground, but still store little when frozen. Keep snow storage and salty runoff out.</span> |

## When to use it

**Preserve**

- **Woods and savanna**, especially on HSG A and B soils and steep slopes.
- **Prairie remnants**: rare in Iowa and impossible to recreate fully. Keep them whole.
- **Wetlands**: avoid them in the layout first. <span class="cr">Existing wetlands may be protected by federal and
  state law. Placing fill in a regulated wetland, or dredging it, needs a Clean Water Act Section 404 permit from the
  U.S. Army Corps of Engineers and a Section 401 water quality certification from Iowa DNR; check local rules too.
  The [calculator](../tools/calculator-methods.md#wetlands) does not model them, so leave them out of the drainage
  areas entered there.</span>
- **Stream and wetland buffers and floodplains.** See [Stream buffers](../hydrology/unified-sizing-criteria.md#stream-buffers).
- **High-quality soil** with intact layers (soil quality restoration Methods 1 and 2; see
  [Soil quality restoration](soil-quality-restoration.md#methods)).

**Restore**

- **Turf or cropland to native prairie or meadow**: outlots, detention basin surrounds, slopes, utility corridors,
  park edges, large lawns nobody uses.
- **Woodland restoration and timber stand improvement**: woods choked by invasive shrubs (bush honeysuckle, buckthorn,
  multiflora rose, autumn olive), heavily grazed woods with bare soil, and overcrowded young stands.
- **Wetland and buffer restoration**: drained or farmed wet areas, eroding stream corridors.

**Less suited for credit**

- <span class="cr">**Natural wetlands as treatment practices.** Do not route untreated runoff into a natural wetland and count it as a
  water quality practice; treat runoff before it reaches the wetland.</span>
- **Small or narrow fragments** (under {{ v('sd_na_min_area_ac') }} or {{ v('sd_na_min_width_ft') }} wide): they are
  often trampled, mowed or invaded. They still count as pervious under the open-space rule if their soil is healthy.

## Design criteria

All criteria on this page are proposed. Badges show the proposed [emphasis level](../about/emphasis-levels.md).

### Inventory and layout

- Map natural areas in the [natural resource inventory](../planning/better-site-design.md#1-inventory-natural-resources)
  before drawing a concept plan: vegetation type and quality, soils (HSG), wetlands, streams, floodplains and slopes.
  <span class="em em-essential">Essential</span>
- Lay out lots, streets and grading around the areas to keep. Fit the building envelope to the land rather than mass
  grading through it. <span class="em em-target">Target</span>
- Keep the natural drainage into and through the area. Do not divert flow away from a wetland or concentrate new pipe
  or swale flow into woods or prairie. Where runoff enters, spread it as sheet flow (see
  [Impervious area disconnection](disconnection.md)). <span class="em em-target">Target</span>
- Avoid grade changes at the edge of preserved woods: cuts sever roots and fills smother them.
  <span class="em em-target">Target</span>

### Protection during construction

- Show the protected area on the grading plan, SWPPP and soil management plan. <span class="em em-essential">Essential</span>
- Install protective fence before clearing or grading starts, and keep it up until final stabilization. Around trees,
  fence at the drip line or {{ v('sd_tree_protect_radius_ft_per_in') }} of radius per inch of trunk diameter,
  whichever is larger. <span class="em em-essential">Essential</span>
- No traffic, parking, stockpiles, material storage, washout, burn piles or utility trenches inside the fence.
  <span class="em em-essential">Essential</span>
- Put silt fence or other perimeter control on the uphill side so construction sediment does not bury the area.
  <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** Fencing tends to come down in winter and get plowed over. Inspect it after each
  snow, and do not let snow storage or equipment staging creep into protected areas.</span>

See [Construction and protection](../planning/principles/construction.md#protecting-practices-during-construction).

### Long-term protection

- Hold credited natural areas in a **conservation easement, outlot or deed restriction** that prevents clearing,
  grading, building and paving, and names who owns and maintains the area (HOA, city, land trust or owner).
  <span class="em em-essential">Essential</span>
- Mark the boundary on the ground (posts or signs) so neighbors and mowing crews know where the lawn ends.
  <span class="em em-target">Target</span>
- Prepare a **management plan** for restored areas and for woods credited at an improved condition: goals, tasks,
  schedule, who does the work, and how it is paid for. <span class="em em-essential">Essential</span>
- <span class="cr">:material-snowflake: **Winter:** Do not use natural areas for snow storage. Keep plow casting and salty runoff out of
  wetlands and buffers; chloride harms wetland plants and animals and moves into groundwater. Along salted roads, plant
  the edge with salt-tolerant natives (see [Tolerance for salt and ice melt](../planning/vegetation.md#tolerance-for-salt-and-ice-melt)).</span>

### Restoring prairie and meadow

- Prepare the soil as for [soil quality restoration](soil-quality-restoration.md) where it was graded or compacted.
  Under native seed, use weed-free certified compost or none (see
  [C-030](../reference/contradictions.md#c-030)).
- Use the seed mixes, provenance rules, installation and establishment standards in
  [Native landscaping and vegetation](../planning/vegetation.md#example-seed-mixes). Native cover should reach
  {{ v('native_cover_year3_pct') }} by year 3.
- Converting cropland: control weeds the season before seeding; till only where the soil is compacted.
- :material-snowflake: **Winter:** Dormant seeding (late fall to winter, before significant snow) works well for many
  prairie species. See the seeding windows in [Native landscaping and vegetation](../planning/vegetation.md).

### Restoring woods: timber stand improvement

Timber stand improvement (TSI) is the forestry work that moves a woods from poor or fair hydrologic condition toward
good. In TR-55, **poor** woods have their litter, small trees and brush destroyed by heavy grazing or regular burning;
**fair** woods are grazed but not burned, with some litter; **good** woods are protected from grazing, with litter and
brush covering the soil. The work:

- **Remove invasive shrubs and vines.** Dense bush honeysuckle and buckthorn shade out the ground layer and leave bare
  soil under them. Cut and treat stumps; follow up for several years.
- **Stop grazing** and keep livestock out.
- **Thin** overcrowded or poor-quality trees so the best trees (oak, hickory, walnut, maple, basswood) grow and light
  reaches the ground. Leave cut material as brush piles or chips, not as bare skid trails.
- **Re-establish the ground layer and understory:** let leaf litter build; seed or plant native woodland grasses,
  sedges and wildflowers (woodland mix, {{ v('veg_mix_cost_woodland_usd_ac') }} for seed); under-plant native trees and
  shrubs where gaps are large.
- Work from a written plan by a professional forester. Iowa DNR district foresters can help landowners prepare a forest
  stewardship plan. <span class="em em-target">Target</span>
- To be credited as **good** condition: invasive woody cover no more than {{ v('sd_tsi_invasive_max_pct') }} and
  ground cover (plants plus litter) at least {{ v('sd_tsi_ground_cover_min_pct') }}, confirmed by the forester.
  <span class="em em-essential">Essential</span> (for credit)
- <span class="cr">:material-snowflake: **Winter:** Cutting and removal is often best done in late fall and winter, on frozen ground,
  which limits rutting and compaction. Honeysuckle and buckthorn keep their leaves late in fall, which makes them easy
  to find.</span>
- **Safety:** remove or reduce hazard trees next to trails, homes and play areas. Prescribed fire needs a burn plan
  and notice to the local fire department. See [Safety and access](../planning/principles/safety.md).

### Restoring wetlands and buffers

- Wetland restoration (breaking drain tiles, plugging ditches, removing fill) usually needs federal and state permits;
  coordinate early.
- Restore stream buffers with native grass, forbs, shrubs and trees suited to the moisture zone. Buffer width follows
  the [stream buffer rule](../hydrology/unified-sizing-criteria.md#stream-buffers).

## Cost

- <span class="cr">**Preservation** usually saves money: less clearing and grubbing, less grading, less topsoil handling, less erosion
  control and less turf to install and mow. The land does have value; clustering lots elsewhere usually keeps the lot
  count.</span>
- **Prairie restoration:** seed for the example mixes runs about {{ v('veg_mix_cost_range_usd_ac') }} (2024), plus site
  preparation and 3 years of establishment care. Lower maintenance usually repays the higher cost compared with turf in
  {{ v('veg_payback_years') }}.
- **Timber stand improvement:** cost varies with the density of invasive shrubs; cost-share programs may help
  landowners.

More cost data is planned; see [Cost and life-cycle](../planning/principles/cost.md).

## What it earns

The credit applies the manual's existing WQv, Rev and curve-number methods to natural cover; no new equations are
introduced.

### Rev and WQv

<span class="cr">**Rule:** preserved or restored natural cover that meets the [conditions below](#conditions-to-earn-the-credit)
counts as **0% impervious** and is **exempt from the open-space rule**, without the shovel and penetrometer testing
required for restored lawns.</span>

Under today's rule, an undisturbed woods with healthy topsoil already counts as pervious, but only if the soil is shown
to be healthy. The proposed rule accepts protected natural cover as proof of healthy soil, and gives the same credit to
graded land that is restored to prairie once the restoration meets its establishment standard.

Each acre preserved (instead of cleared and graded without restoration) removes about **2,040 cf of WQv** and
**1,720 cf of Rev**. The calculation is the same as for [soil quality restoration](soil-quality-restoration.md#what-it-earns).

**Run-on:** a natural area can also take sheet flow from adjacent roofs and pavement, with the
[soil storage credit](soil-quality-restoration.md#soil-storage-credit-for-adjacent-impervious-area) (Methods 1 and 2,
with organic matter tested) or as a [filter strip or buffer](../pretreatment/filter-strips.md). Not for natural
wetlands.

### Curve numbers for larger storms

<span class="cr">**Rule:** model natural areas with the TR-55 curve number for their cover and **verified** condition. Credit
for restoration is the change from the existing to the restored cover or condition.</span>

<span id="table-3-7-2-1"></span>

| Cover and condition | HSG A | HSG B | HSG C | HSG D |
| --- | :-: | :-: | :-: | :-: |
| Woods, poor | {{ v('sd_cn_woods_poor_hsg_a', 'value') }} | {{ v('sd_cn_woods_poor_hsg_b', 'value') }} | {{ v('sd_cn_woods_poor_hsg_c', 'value') }} | {{ v('sd_cn_woods_poor_hsg_d', 'value') }} |
| Woods, fair | {{ v('sd_cn_woods_fair_hsg_a', 'value') }} | {{ v('sd_cn_woods_fair_hsg_b', 'value') }} | {{ v('sd_cn_woods_fair_hsg_c', 'value') }} | {{ v('sd_cn_woods_fair_hsg_d', 'value') }} |
| Woods, good | {{ v('sd_cn_woods_good_hsg_a', 'value') }} | {{ v('sd_cn_woods_good_hsg_b', 'value') }} | {{ v('sd_cn_woods_good_hsg_c', 'value') }} | {{ v('sd_cn_woods_good_hsg_d', 'value') }} |
| Meadow or native prairie (good) | {{ v('cn_meadow_hsg_a', 'value') }} | {{ v('cn_meadow_hsg_b', 'value') }} | {{ v('cn_meadow_hsg_c', 'value') }} | {{ v('cn_meadow_hsg_d', 'value') }} |
| For comparison: graded open space, no restoration (poor) | {{ v('sd_sqr_cn_poor_hsg_a', 'value') }} | {{ v('sqr_cn_poor_hsg_b', 'value') }} | {{ v('sd_sqr_cn_poor_hsg_c', 'value') }} | {{ v('sd_sqr_cn_poor_hsg_d', 'value') }} |

Table 3.7.2-1. Curve numbers for natural cover (NRCS TR-55 Tables 2-2a and 2-2c; meadow as in Chapter 11 Table 11-2-1).
Brush in good condition, if needed: {{ v('sd_cn_brush_good_hsg_b', 'value') }} on HSG B.

**Runoff by cover.** Runoff per acre on HSG B soil, central Iowa 24-hour rainfall (NRCS runoff equation,
\(I_a = 0.2S\)):

<span id="table-3-7-2-2"></span>

| Cover (HSG B) | CN | 1-year ({{ v('rainfall_24hr_1yr_central_in') }}) | 10-year ({{ v('rainfall_24hr_10yr_central_in') }}) | 100-year ({{ v('rainfall_24hr_100yr_central_in') }}) |
| --- | :-: | --: | --: | --: |
| Graded lawn, not restored | 79 | 3,460 cf | 8,510 cf | 17,040 cf |
| Lawn with {{ v('sqr_target_depth_in') }} restored | 61 | 900 cf | 3,840 cf | 10,120 cf |
| Native prairie | 58 | 640 cf | 3,210 cf | 9,040 cf |
| Woods, poor | 66 | 1,440 cf | 4,980 cf | 11,980 cf |
| Woods, fair | 60 | 810 cf | 3,620 cf | 9,760 cf |
| Woods, good | 55 | 420 cf | 2,630 cf | 7,990 cf |

Table 3.7.2-2. Runoff volume per acre by cover. Calculated for this page.

- Converting an acre of unrestored lawn to prairie cuts its 1-year runoff by over 80% (3,460 to 640 cf) and its
  100-year runoff by almost half.
- Timber stand improvement that moves an acre of woods from poor to good cuts its 1-year runoff by about 70%
  (1,440 to 420 cf) and its 10-year runoff by almost half.

### Conditions to earn the credit

<span id="table-3-7-2-3"></span>

| Condition | Preserved areas | Restored prairie and wetlands | Woods credited after timber stand improvement |
| --- | --- | --- | --- |
| Size | At least {{ v('sd_na_min_area_ac') }} and {{ v('sd_na_min_width_ft') }} wide | Same | Same |
| Permanent protection | Easement, outlot or deed restriction | Same | Same |
| Protection during construction | Fence in place before grading; inspected | Protected once seeded | Fence in place before grading |
| Management plan | Recommended | Required: establishment (3 years) and long-term care | Required: invasive control and follow-up |
| Verification | Area shown on plans; fence inspected; no disturbance at final walk-through | Meets the native establishment standards (cover {{ v('native_cover_year3_pct') }} by year 3); re-seed if not | Forester's report showing the "good" condition criteria are met |
| Condition used for the curve number | Existing condition, as found | Meadow (good) once established | Condition verified after the work; until then, the existing condition |

Table 3.7.2-3. Proposed conditions for the natural area credit.

- If a credited natural area is later cleared or degraded, the owner must restore it or provide equivalent treatment.
  The easement or HOA documents should say so.
- :material-snowflake: **Winter:** Like all soil-based credits, these assume unfrozen ground. Design overflows for
  snowmelt and rain on frozen soil.

Try your own site in the [Site design and BMP calculator](../tools/bmp-calculator.md).

## Design checklist

<span class="cr">**Essential**</span>

- [ ] Natural areas mapped in the natural resource inventory before layout.
- [ ] Protected areas shown on the grading plan, SWPPP and soil management plan.
- [ ] Fence installed before clearing or grading; no traffic, stockpiles, storage or trenches inside.
- [ ] Credited areas held in an easement, outlot or deed restriction, with a named owner.
- [ ] Management plan for restored areas and for woods credited at improved condition.
- [ ] Woods credited as "good" after timber stand improvement confirmed by a forester.

<span class="cr">**Target**</span>

- [ ] Layout fits around natural areas; no grade changes at the edge of preserved woods.
- [ ] Natural drainage kept; new runoff enters as sheet flow.
- [ ] Perimeter sediment control on the uphill side.
- [ ] Boundary marked on the ground.

<div class="cr" markdown>

**Winter**

- [ ] No snow storage in natural areas or buffers; plow casting and salty runoff kept out of wetlands.
- [ ] Salt-tolerant natives along salted roads.
- [ ] Fence inspected after snow events during construction.

</div>

## References

- Iowa DNR. *Natural Resource Inventory Example Maps*. 2021.
- Iowa DNR Forestry Bureau. District foresters and forest stewardship plans. <https://www.iowadnr.gov/conservation/forestry>
- NRCS. *Urban Hydrology for Small Watersheds* (TR-55), Tables 2-2a and 2-2c. 1986.
- Chapter 11, Native Landscaping (Iowa DNR, 2024 draft). See [Native landscaping and vegetation](../planning/vegetation.md).
