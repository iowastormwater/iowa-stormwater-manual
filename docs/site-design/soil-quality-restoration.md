---
title: Soil quality restoration
description: Protect healthy soil and restore compacted soil after grading, so lawns and open space soak up small storms. Methods, specifications, verification and the credit it earns toward the Rev, WQv and curve number.
---

# Soil quality restoration

Construction strips topsoil and compacts what is left. A graded lawn on compacted subsoil can shed almost as much water
in a small storm as pavement. Soil quality restoration (SQR) puts the sponge back: it loosens compacted soil, restores
topsoil depth and organic matter, and brings back roots, worms and soil microbes. Protecting healthy soil so it never
needs restoring is part of the same practice.

Restored soil does three things for the site's stormwater design:

- it keeps open space from counting as partly impervious, which lowers the [WQv](../hydrology/water-quality-volume.md)
  and the [Rev](../hydrology/unified-sizing-criteria.md#recharge-volume-rev-runoff-reduction);
- it can store runoff from nearby roofs and pavement, which counts toward both;
- it lowers the curve number for larger storms.

It also grows better lawns and plantings with less watering and fertilizer.

<figure markdown>
  ![Three soil columns drawn side by side. Left: tall prairie grasses over a deep, dark topsoil layer with roots reaching far down. Middle: corn stubble over a thinner dark layer. Right: short turf grass over a very thin dark layer on light-colored subsoil.](../assets/images/site-design/soil-quality-restoration/soil-profiles-prairie-crop-turf.jpg){ loading=lazy }
  <figcaption>Figure 1. Soil profiles under prairie, modern row crops and urban turf after development (7.03 Figure C5-S6-1). Prairie soils held 8 to 10% organic matter; most Iowa soils now hold about 2%.</figcaption>
</figure>

!!! info "How this page was built"

    7.03 (2016) is an old-format chapter that the committee has not updated. This page keeps its methods and rules and
    lines them up with the current chapters that use them: 3.01 (2019) for the open-space rule, 5.03 (2024) for the
    soil storage credit next to pavement, and 9.09 to 9.11 (2019) for the {{ v('sqr_target_depth_in') }} restored
    topsoil depth. Anything that is not in those sources is marked *(proposed addition)*. Emphasis badges on this page
    are proposed: 7.03 has none.

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Site design](index.md). Keeps runoff from forming on lawns and open space; can soak up runoff from adjacent roofs and pavement. |
    | **Unified Sizing Criteria** | Rev and WQv through the open-space rule and the soil storage credit; larger storms through a lower curve number. See [What it earns](#what-it-earns). |
    | **Typical uses** | Every lawn, landscaped area and open space on a graded site; residential lots after the house is built; parks; existing lawns (aeration and compost). |
    | **Site limits** | Not under pavement, buildings or structural fill; not on hydric or ponded soils. Run-on credit only where slopes are {{ v('sqr_adjacent_max_slope_pct') }} or flatter and flow stays as sheet flow. |
    | **Relative cost** | Low to moderate per acre; usually less than the downstream practices it replaces. See [Cost](#cost). |
    | **Maintenance effort** | Low. Leave clippings, keep vehicles and snow piles off, optional compost topdressing. |
    | **Winter performance** | Restored soil stores little while frozen. Snow piles and salt damage soil structure and turf. Never till or place soil when frozen or wet. *(proposed addition)* |

## When to use it

**Best fits**

- **Every disturbed site with lawn or landscaped open space.** Plan it in the
  [soil management plan](#soil-management-plan) at the concept stage, before the grading plan is set.
- **Residential subdivisions.** Basement spoil spread over lots, and equipment traffic during house construction,
  compact most of a typical lot. Restore lot by lot after the house is built.
- **Open space that receives roof or pavement runoff.** Restored soil with extra storage can treat that runoff. See
  [Impervious area disconnection](disconnection.md).
- **Existing lawns and retrofits** (Method 8). Results are smaller, but it is often the only option on built sites.

**Less suited**

- **Hydric soils and areas that pond.** They are already wet and cannot store more water. Development on them is
  discouraged.
- **Areas under pavement, buildings or structural fill**, and areas next to them that must stay compacted for
  stability.
- **Steep slopes** for the run-on credit: the credit applies only where slopes are {{ v('sqr_adjacent_max_slope_pct') }}
  or flatter. Restoring soil on steeper slopes still helps vegetation and the open-space rule.

**Key pollutants**

- Infiltrating runoff captures most sediment, metals, hydrocarbons and bacteria in the top few inches of soil, where
  microbes break many of them down. 7.03 compares its pollutant removal with bioretention.
- Dissolved nitrogen can move past the root zone of turf on fast-draining soil. Native plantings take up more water and
  nutrients; see [Native landscaping and vegetation](../planning/vegetation.md).
- :material-snowflake: **Winter:** Road salt (chloride) passes through soil untreated, and sodium breaks down soil
  structure, so salty soil crusts and drains slower. Reduce salt at the source; see
  [Winter operations and low-salt design](../planning/principles/winter.md). *(proposed addition)*

## Design criteria

### Soil management plan

Prepare a soil management plan for every new development, before the site layout is drawn, and update it through
design and construction, including individual lots. Include it in the SWPPP when one is required. It is a
non-structural practice the SWPPP must describe. <span class="em em-target">Target</span>

1. **Investigate existing soils.** Use the [NRCS Web Soil Survey](https://websoilsurvey.nrcs.usda.gov/), geotechnical
   reports and site visits. Find higher-quality soils with intact layers, and the depth, quality and organic matter
   of the existing topsoil.
2. **Mark areas that will not be disturbed** on a site map in the contract documents or SWPPP. Plan grading to avoid
   compacting, filling or deep tilling under the drip line of trees to be saved. See
   [Natural area preservation and restoration](natural-areas.md).
3. **Mark where topsoil will be stripped and stockpiled**, and how stockpiles are stabilized and protected.
4. **Choose the restoration method for each area** (see [Methods](#methods)).
5. **Set tillage depth** and the soil moisture conditions for tilling (wet soil smears).
6. **Quantify materials** (imported topsoil, compost, sand) and put them in the bid documents.
7. **Specify permanent vegetation** (sod, seed, native seed) and where each goes.
8. **Build the plan into the SWPPP**, from first disturbance to final stabilization.

!!! note "Proposed addition (not in 7.03)"

    A fill-in soil management plan template with a standard map legend, and an interactive version of the method
    decision chart, would make plans faster to prepare and review. 7.03 refers to the plan as "SMP"; this manual spells
    it out, because the 2009 text used "SMP" for the stormwater management plan.

### What counts as healthy soil

A **healthy soil profile** is the goal of every method. 7.03 defines it as topsoil (an A-horizon) at least
{{ v('sqr_target_depth_in') }} deep over intact subsoil, meeting all of these:

| Property | Criterion | Emphasis |
| --- | --- | --- |
| Topsoil depth | At least {{ v('sqr_target_depth_in') }} *(strongly recommended)*. Depth may include the soil in laid sod. | <span class="em em-target">Target</span> |
| Organic matter | At least {{ v('sqr_om_min_pct') }}; {{ v('sd_sqr_om_preferred_pct') }} preferred | <span class="em em-target">Target</span> |
| Clay content of the topsoil | Less than {{ v('sd_sqr_clay_max_pct') }} | |
| Compaction: bulk density | No more than {{ v('sqr_bulk_density_max_g_cm3') }} *(strongly recommended)* | <span class="em em-target">Target</span> |
| Compaction: rod penetrometer | No more than {{ v('sqr_penetrometer_max_psi') }} to a depth of at least {{ v('sqr_target_depth_in') }} *(strongly recommended)* | <span class="em em-target">Target</span> |
| Wetness | Not hydric; at least {{ v('sd_sqr_water_table_sep_ft') }} above the normal high water table | |

- Undisturbed soil with **less than {{ v('sqr_target_depth_in') }}** of topsoil also counts as healthy if it has good
  structure and percolates at least {{ v('sd_sqr_perc_alt_in_hr') }} (Method 2). Sandy and timber soils often never
  developed a deep A-horizon but still soak up the WQv.
- "Topsoil" means the fertile upper soil, largely free of debris and rock, with at least {{ v('sqr_om_min_pct') }}
  organic matter. That is about the minimum found in Iowa crop and pasture ground.
- **Minimum for credit:** open space with less than {{ v('sqr_min_depth_in') }} of healthy topsoil or restoration
  counts as {{ v('unrestored_open_space_impervious_pct') }} impervious (3.01). See [What it earns](#what-it-earns).

!!! warning "Correction"

    7.03 prints the bulk density limit as "80 lb/ft (1.3 gm/cm3)". The units are lb/ft³; 1.3 g/cm³ is about 81 lb/ft³.
    Its Table C5-S6-7 (compost blended into compacted subsoil) assumes a subsoil density of "2 gm/cm3 (120 lb/ft3)".
    2.0 g/cm³ is about 125 lb/ft³, and denser than most compacted subsoil (about 1.6 to 1.8 g/cm³), so that table is
    not carried forward. See [C-096](../reference/contradictions.md#c-096).

!!! info "Penetrometer limit"

    The {{ v('sqr_penetrometer_max_psi') }} limit is stricter than Minnesota's 300 psi. The committee may want to confirm
    the basis.

### Protecting healthy soil (Methods 1 and 2)

- Lay out buildings, roads and grading so the most permeable soils (HSG A and B) are preserved and the disturbed area
  is as small as possible. Draw a **building envelope** that holds grading, traffic, stockpiles and storage.
  <span class="em em-target">Target</span>
- Fence preserved areas before any work starts and keep traffic, stockpiles and storage out of them.
  <span class="em em-target">Target</span>
- :material-snowflake: **Winter:** Do not use preserved areas or restored lawns for snow storage during construction
  or after. Snow piles bring compaction from equipment, sand and grit, and concentrated salt. Show snow storage areas
  on the plans, on pervious ground away from these areas. *(proposed addition)*

### Restoring disturbed soil (Methods 3 to 8)

- Restore soil as part of final grading, before seeding or sod. On residential lots this usually means lot by lot,
  after house construction is complete.
- Topsoil depth: restore at least {{ v('sqr_target_depth_in') }} of healthy soil profile
  *(strongly recommended)*. <span class="em em-target">Target</span> Thinner restoration (at least
  {{ v('sqr_min_depth_in') }}) still keeps open space from counting as impervious, but earns less credit.
- Loosen compacted soil to the treated depth: penetrometer readings of no more than {{ v('sqr_penetrometer_max_psi') }}
  to at least {{ v('sqr_target_depth_in') }} *(strongly recommended)*. <span class="em em-target">Target</span> Use
  ripping tools for deep tillage.
- Bring topsoil to at least {{ v('sqr_om_min_pct') }} organic matter, adding compost if needed. Spread compost before
  deep tillage so it is mixed into the profile. <span class="em em-target">Target</span>
- Do not strip, spread or till soil when it is wet. If medium-weight equipment leaves ruts, the soil is too wet.
  <span class="em em-essential">Essential</span>
    - :material-snowflake: **Winter:** Do not till or place soil when it is frozen. Frozen clods do not break down and
      leave voids, and thawing soil is wet and smears. Schedule restoration for spring or fall, and match it to the
      seeding windows in [Native landscaping and vegetation](../planning/vegetation.md). *(proposed addition)*
- Remove clods, roots, litter and stones larger than {{ v('sd_sqr_stone_max_in') }}
  ({{ v('sd_sqr_stone_max_lawn_in') }} in residential lawns).
- After restoration, keep basement spoil, fill, materials and heavy equipment off the restored area.
  <span class="em em-target">Target</span>
- Sand may be added to change soil texture, but never sand alone: without organic matter, sand mixed into subsoil does
  not make healthy soil.

### Runoff from adjacent roofs and pavement

Only needed when restored soil is counted toward the WQv of nearby impervious area (the
[soil storage credit](#soil-storage-credit-for-adjacent-impervious-area)). These are 7.03's conditions; 5.03 (2024)
applies the same ones to [filter strips](../pretreatment/filter-strips.md#water-quality-credit-with-soil-quality-restoration).

- Spread runoff evenly across the restored area as **sheet flow**. Avoid concentrated flow. Use careful grading at the
  point of entry for small areas (house roofs, small pavements) and a level spreader for larger ones.
  <span class="em em-essential">Essential</span>
- Grade the finished surface so flow spreads across it and does not gather in low spots or swales. Count only the
  area that sheet flow actually crosses. <span class="em em-essential">Essential</span>
- Keep the slope of the counted area at or below {{ v('sqr_adjacent_max_slope_pct') }}.
  <span class="em em-essential">Essential</span>
- Leave a separation between pavement and the counted area as a pretreatment buffer.
  <span class="em em-target">Target</span>
- Protect the area from construction sediment with site and perimeter controls until the drainage area is stable.
  <span class="em em-essential">Essential</span>
- Verify the depth and organic matter assumed in design (see [Verification](#verification)).
  <span class="em em-essential">Essential</span>
- :material-snowflake: **Winter:** Do not route roof or pavement runoff across sidewalks, driveways or steps on its way
  to the restored area; meltwater refreezes there. See [Impervious area disconnection](disconnection.md).
  *(proposed addition)*

## Methods

Methods 1 and 2 keep a healthy profile that will not be disturbed. Methods 3 to 7 rebuild a healthy profile after
construction. Method 8 improves existing lawns; its results are weaker and it is for built sites only.

<figure markdown>
  ![Flowchart. Is this part of new land disturbing activity? If no, use Method 8 for an existing lawn with 8 inches or less of topsoil and compacted soils. If yes, will the soil be disturbed? If not: preserve topsoil and intact profile 8 inches or deeper (Method 1) or less than 8 inches (Method 2). If disturbed, is there 8 inches of topsoil? If yes: topsoil heavily compacted, not removed (Method 3), or removed, stockpiled and respread (Method 4). If no: 4 to 7 inches of topsoil with compacted subsoil (Method 5); 1 inch of topsoil with compost readily available (Method 6); no topsoil, import compost and/or sand (Method 7).](../assets/images/site-design/soil-quality-restoration/method-decision-chart.png){ loading=lazy }
  <figcaption>Figure 2. Choosing a method (7.03 Figure C5-S6-3).</figcaption>
</figure>

| Method | When | What to do | Can treat run-on from roofs and pavement? |
| --- | --- | --- | --- |
| **1. Preserve a healthy profile** | Undisturbed area with at least {{ v('sqr_target_depth_in') }} of healthy topsoil over intact subsoil | Test before design to confirm. Fence it and keep all traffic and storage out. | Yes |
| **2. Preserve permeable soil** | Undisturbed HSG A or B soil with thinner topsoil that percolates at least {{ v('sd_sqr_perc_alt_in_hr') }} | As Method 1, with percolation tests. | Yes |
| **3. Till compacted topsoil** | At least {{ v('sqr_target_depth_in') }} of topsoil is still in place but compacted | Till to at least {{ v('sqr_target_depth_in') }}. | Yes |
| **4. Strip, stockpile and respread** | Topsoil exists before construction | Strip before any other grading, stockpile in the planned location with erosion controls, and respread at least {{ v('sqr_target_depth_in') }} after all grading and trenching. Till as needed. | Yes |
| **5. Respread plus tillage** | Only 4 to 7 in of topsoil available | Scarify the subsoil {{ v('sd_sqr_m5_scarify_in') }}, respread the topsoil, and till so topsoil plus loosened subsoil make an {{ v('sqr_target_depth_in') }} profile. | Yes |
| **6. Topsoil and compost blend** | Little topsoil; compost available | Till the subsoil {{ v('sd_sqr_m6_till_in') }}, spread a 2 in blend of 1 in topsoil and 1 in compost, and till it into at least the top 4 in. | Yes |
| **7. Engineered profile** | No topsoil available (absent, or exported for lack of stockpile space) | Spread {{ v('sd_sqr_m7_compost_in') }} of compost (and sand on heavy soils), then till to at least {{ v('sqr_target_depth_in') }}. | Yes |
| **8. Aerate and topdress** | Existing lawn on a built site | Mow to about 2 in, core aerate at least {{ v('sd_sqr_m8_aerate_in') }} deep (6 to 8 in preferred), spread {{ v('cp_spec_compost_blanket_in') }} of compost, overseed and water until established. | **No.** It helps the lawn absorb its own rain only. |

Table 1. Soil management and restoration methods (7.03 Part F).

**Tillage, topsoil and compost combinations for an {{ v('sqr_target_depth_in') }} healthy profile** (7.03 Table
C5-S6-4)

| Method | Tillage depth (in) | Topsoil depth (in) | Compost depth (in) |
| --- | --: | --: | --: |
| 4 | 0 | 8 | 0 |
| 5 | 1 to 4 | 7 to 4 (total 8) | 0 |
| 6 | 6 | 1 | 1 |
| 7 | 8 | 0 | 2 |

- **Compost substitution:** 1 in of compost can replace up to {{ v('compost_topsoil_equivalent_in') }} of topsoil.
- **Sand on heavy soils (Method 7):** add sand only to move the soil toward a loam or sandy loam. 7.03's estimated
  rates run from 0.35 cubic yards of sand per cubic yard of soil for silt loam up to {{ v('sd_sqr_sand_rate_clay') }}
  for clay. Test site soils; actual rates should be lower. Sand and compost can be mixed first, then spread and tilled.

!!! warning "Native plantings: compost is an open issue"

    Chapter 11 (2024 draft) discourages compost under native plantings because it can carry weed seed; 7.03 and the
    2023 specifications use compost by default. Until the committee decides
    ([C-030](../reference/contradictions.md#c-030)), use weed-free certified compost, or a compost-free method
    (Methods 3 to 5), where native seed will be planted. *(proposed addition)*

### Planning for later lot construction

If soil is restored before houses are built, strip the topsoil (or blend) again before lot construction and respread it
afterward, so it ends up on top and is not compacted under construction traffic. It is usually simpler to restore each
lot after its house is built.

## Sizing

SQR is not sized like a basin. The design steps are:

1. **Map the open space** by restoration method, depth and expected organic matter. Use organic matter values backed by
   site data; testing after construction must confirm them.
2. **Apply the open-space rule** to the WQv and Rev: restored areas count as pervious; unrestored areas count as
   {{ v('unrestored_open_space_impervious_pct') }} impervious. See [Water quality volume](../hydrology/water-quality-volume.md).
3. **If runoff from roofs or pavement will cross restored soil,** find the soil storage and the impervious area it can
   treat (below).
4. **For larger storms,** pick the curve number for the restored open space (see [Curve number](#curve-number-reduction)).

Organic matter assumptions matter. If testing after construction falls short of the value used in design, more
restoration or another downstream practice will be needed.

## Construction

General requirements (SWPPP, erosion and sediment control, observation and acceptance) are on
[Construction and protection](../planning/principles/construction.md). Items specific to SQR:

**Sequencing**

1. Before grading: install fencing around preserved areas (Methods 1 and 2); test preserved areas for organic matter.
2. Strip topsoil before other grading, and keep it separate from subsoil, rock and debris. Stabilize stockpiles with
   temporary seed and mulch and surround them with sediment controls.
3. Finish all grading, utility trenching and (where practical) building construction in the area.
4. Clean the surface (rocks, debris), then till or scarify to the required depth when the soil is neither wet nor
   frozen.
5. Spread topsoil, compost or sand as specified; till again where the method calls for it.
6. Verify (below) before seeding.
7. Seed or sod right away. Keep vehicles, storage and foot traffic off the restored area during and after
   stabilization.
8. Keep SWPPP inspections going until final stabilization. Repair any erosion with compost or a topsoil-compost blend,
   hand rake and reseed.

- :material-snowflake: **Winter:** If restoration cannot be finished before the ground freezes, leave the area
  stabilized with temporary cover or erosion control blanket and finish in spring. Do not count the credit until the
  work is complete and verified. *(proposed addition)*

### Verification

| Check | How many | What passes |
| --- | --- | --- |
| **Shovel test holes** | {{ v('sqr_shovel_tests_per_ac') }} per acre, at least one on smaller sites, at random spots chosen by the observer | Hole at least {{ v('sd_sqr_shovel_hole_area_sf') }} and at least {{ v('sqr_test_depth_below_tillage_in') }} below the tillage or topsoil depth. Loosened soil is easy to dig with the observer's weight alone, darker than the soil below, with visible organic matter. Soil that needs hard chipping fails. |
| **Rod penetrometer** | {{ v('sqr_penetrometer_tests_per_ac') }} per acre, at least ten on smaller sites. Split the area in half lengthwise and each half into five; test near the middle of each part. | The rod enters to {{ v('cp_spec_sqr_test_depth_in') }} below the treated depth under the observer's weight alone; no more than {{ v('sqr_penetrometer_max_psi') }} to {{ v('sqr_target_depth_in') }} *(strongly recommended)*. Probe a few spots at each location where rocks or uneven tillage interfere. |
| **Organic matter** | Samples from each shovel hole, sent to a lab | At least the value assumed in design |
| **Topsoil depth** | Visual check during placement and in each test hole | Depth in the soil management plan |
| **Materials** | Delivery tickets for topsoil, compost, sand and seed | Match the plan in location, quantity, product and source. Any substitute needs lab results showing it is equivalent. |

- Record results on a field verification form and keep it with the site record documents. If the site does not meet
  the soil management plan, correct it before final stabilization. <span class="em em-essential">Essential</span>
  (for credit)
- **Method 8:** observe mowing height, aeration depth (at least {{ v('sd_sqr_m8_aerate_in') }}), compost depth
  ({{ v('cp_spec_compost_blanket_in') }}), and collect compost and seed tickets.

!!! info "Test depth is an open issue"

    7.03 asks for shovel holes {{ v('sqr_test_depth_below_tillage_in') }} below the treated depth; the 2023
    specifications ask for both tests to reach {{ v('cp_spec_sqr_test_depth_in') }} below; Chapter 11 (2024 draft)
    uses a screwdriver test for native plantings. See [C-043](../reference/contradictions.md#c-043).

!!! note "Proposed addition (not in 7.03)"

    7.03 refers to a Field Verification Form that was never published. A one-page form (test locations, depths,
    penetrometer readings, organic matter results, tickets received, pass/fail, signature) should be added as a download
    with the [specifications](../plans/specifications.md).

## Operation and maintenance

| Activity | Schedule |
| --- | --- |
| Inspect, water as needed, and repair bare spots and erosion | Weekly, and after rains of {{ v('sd_sqr_monitor_rain_in') }} or more, until vegetation is established |
| Leave grass clippings on the lawn | Every mowing |
| Topdress with {{ v('cp_spec_compost_blanket_in') }} of compost (recommended, not required) | Yearly |
| Keep vehicles, equipment and material storage off restored areas | Always |
| Use as little pesticide as practical, to protect earthworms, insects and soil microbes | Always |
| Core aerate and topdress if the soil becomes compacted (a screwdriver or penetrometer check fails) *(proposed addition)* | As needed |
| :material-snowflake: **Late fall:** mark lawn edges along drives and walks with stakes so plows stay on pavement *(proposed addition)* | Before the first snow |
| :material-snowflake: **Spring:** rake out plow sand and grit; reseed salt-damaged edges with a salt-tolerant mix (see [Tolerance for salt and ice melt](../planning/vegetation.md#tolerance-for-salt-and-ice-melt)) *(proposed addition)* | After snowmelt |

Consider native plantings in parts of the open space. Deep-rooted natives keep building soil organic matter and need
no fertilizer. See [Native landscaping and vegetation](../planning/vegetation.md).

!!! tip "For homeowners and HOA boards *(proposed addition)*"

    Your lawn was built to soak up rain. To keep it that way: don't regrade it, don't park or store materials on it,
    leave clippings where they fall, don't pile plowed snow on it, and aerate it if it gets hard. If the lawn counts
    toward the development's stormwater plan, check the HOA documents before replacing it with pavement or a patio.

## Cost

7.03 says only that SQR "may increase development costs". Cost ranges by method are planned; see
[Cost and life-cycle](../planning/principles/cost.md). Useful quantities for estimates *(proposed addition)*:

- 1 in of material over 1 acre is about 134 cubic yards. Respreading {{ v('sqr_target_depth_in') }} of topsoil over
  1 acre moves about 1,080 cubic yards; Method 7's {{ v('sd_sqr_m7_compost_in') }} of compost is about 270 cubic yards
  per acre.
- Reusing the site's own topsoil (Methods 3 to 5) is usually cheapest. Exporting topsoil and importing compost later
  costs twice.
- Set against the cost: each acre of open space restored to at least {{ v('sqr_min_depth_in') }} removes about
  2,040 cf of WQv and 1,720 cf of Rev that a downstream practice would otherwise have to hold (see below), and the
  restored lawn needs less water and fertilizer.

## What it earns

Three separate credits. The first is current manual policy; the second is in the 2016 chapter and used by a 2024
chapter; the third is used in the IDALS design spreadsheets but not yet stated in a current chapter.

### Open space counts as pervious (WQv and Rev)

Current rule (3.01, 2019; IDALS checklists): open space with less than {{ v('sqr_min_depth_in') }} of healthy topsoil
or SQR counts as **{{ v('unrestored_open_space_impervious_pct') }} impervious** when computing both the
[WQv](../hydrology/water-quality-volume.md) and the
[Rev](../hydrology/unified-sizing-criteria.md#recharge-volume-rev-runoff-reduction). Restored or preserved open space
counts as pervious.

For each acre of open space restored (instead of left compacted):

\[\Delta WQv = \frac{43{,}560 \times {{ v('wq_rainfall_in', 'value') }} \times ({{ v('rv_slope', 'value') }} \times {{ v('unrestored_open_space_impervious_pct', 'value') }})}{12} \approx 2{,}040 \text{ cf}\]

\[\Delta Rev = {{ v('rev_impervious_factor', 'value') }} \times (0.5 \times 43{,}560 \text{ sf}) \times \frac{ {{ v('rev_depth_in', 'value') }} \text{ in}}{12} \approx 1{,}720 \text{ cf}\]

That cuts the WQv of the open space itself by 90%, from about 2,270 cf to 230 cf per acre, before any runoff from roofs
or pavement is counted. On a typical residential site it lowers the whole site's WQv by a third or more; see the
example on
[Site design practices](index.md#what-it-adds-up-to).

### Soil storage credit for adjacent impervious area

Restored or preserved soil stores water in its pores. The first {{ v('wq_rainfall_in') }} of that storage is used by
rain falling on the area itself. Any storage beyond that can hold runoff from adjacent roofs and pavement that is
spread across it as sheet flow (7.03 Part G; applied to filter strips in 5.03, 2024). Methods 1 to 7 qualify;
Method 8 does not.

**Step 1. Storage in the soil profile** = available water capacity (by organic matter) × profile depth.

| Organic matter | Storage per inch of soil (in/in) | 4 in profile (in) | 6 in profile (in) | 8 in profile (in) | Excess over {{ v('wq_rainfall_in') }}, 8 in profile (in) | Impervious area treated per sf of restored soil, 8 in profile |
| --: | --: | --: | --: | --: | --: | --: |
| 1% | {{ v('sqr_avail_water_1pct_in_per_in', 'value') }} | 0.52 | 0.77 | 1.03 | none | none |
| 2% | {{ v('sd_sqr_awc_2pct_in_per_in', 'value') }} | 0.66 | 1.00 | 1.33 | 0.08 | 0.07 |
| 3% | {{ v('sd_sqr_awc_3pct_in_per_in', 'value') }} | 0.81 | 1.22 | 1.62 | 0.37 | 0.31 |
| 4% | {{ v('sd_sqr_awc_4pct_in_per_in', 'value') }} | 0.96 | 1.44 | 1.92 | 0.67 | 0.56 |
| 5% | {{ v('sd_sqr_awc_5pct_in_per_in', 'value') }} | 1.11 | 1.66 | 2.22 | 0.97 | 0.82 |
| 6% | {{ v('sd_sqr_awc_6pct_in_per_in', 'value') }} | 1.26 | 1.88 | 2.51 | 1.26 | 1.06 |
| 7% | {{ v('sd_sqr_awc_7pct_in_per_in', 'value') }} | 1.40 | 2.11 | 2.81 | 1.56 | 1.31 |
| 8% | {{ v('sqr_avail_water_8pct_in_per_in', 'value') }} | 1.55 | 2.33 | 3.10 | 1.85 | 1.56 |

Table 2. Available water storage in healthy soil by organic matter (7.03 Table C5-S6-6, from Hudson 1994: silt loam at
a bulk density of 1.25 g/cm³). The last two columns are calculated from it. Profile totals are as printed in 7.03 and
use unrounded per-inch values, so they can differ by 0.01 from the per-inch value × depth.

A 4 in profile never has excess storage, and a 6 in profile only above about 5% organic matter. This is the practical
reason {{ v('sqr_target_depth_in') }} of restored topsoil is strongly recommended.

**Step 2. Excess storage** = storage − {{ v('wq_rainfall_in') }}.

**Step 3. Impervious area the restored soil can fully treat:**

\[A_{imp,max} = A_{restored} \times \frac{\text{excess storage (in)}}{ {{ v('sqr_adjacent_divisor_in', 'value') }} \text{ in}}\]

{{ v('sqr_adjacent_divisor_in') }} is the runoff from impervious surface in the {{ v('wq_rainfall_in') }} storm
(\(0.95 \times 1.25\)).

**Partial credit:** if the restored area is too small, the volume it holds,
\(A_{restored} \times \text{excess} / 12\), counts toward the WQv, and other practices treat the rest. Count compacted
open space upstream as {{ v('unrestored_open_space_impervious_pct') }} impervious. Surplus storage in one place cannot
offset runoff that leaves the site untreated somewhere else.

??? example "Worked example: a house roof onto a restored back yard (proposed addition)"

    A 2,400 sf roof drains through downspouts and splash pads onto 3,000 sf of back yard restored to
    {{ v('sqr_target_depth_in') }} at 5% organic matter. The yard slopes 3% away from the house and the flow spreads as
    sheet flow.

    | Step | Calculation | Result |
    | --- | --- | --- |
    | Storage | \(0.28 \times 8\) in (Table 2) | 2.22 in |
    | Excess | \(2.22 - 1.25\) | 0.97 in |
    | Roof area the yard can treat | \(3{,}000 \text{ sf} \times 0.97 / 1.1875\) | 2,450 sf, more than the 2,400 sf roof |
    | Roof WQv | \(2{,}400 \text{ sf} \times 1.1875 / 12\) | 238 cf |
    | Storage available for it | \(3{,}000 \text{ sf} \times 0.97 / 12\) | 243 cf |

    The roof's WQv (and its Rev of \(0.95 \times 2{,}400 \times 1/12 = 190\) cf) is fully met in the yard. Nothing
    from this roof needs to go to a downstream practice.

??? example "Worked examples from 7.03"

    **Full credit.** A 10,000 sf SQR area has 1.40 in of excess storage:
    \(1.40 / 1.1875 = 1.18\), so it can treat up to \(1.18 \times 10{,}000 = 11{,}800\) sf of upstream impervious area.

    **Partial credit.** A 10,000 sf SQR area has 0.50 in of excess storage. It receives runoff from 8,000 sf of
    pavement, 4,000 sf of compacted open space and 5,000 sf of preserved healthy open space.

    1. Effective impervious area: \(8{,}000 + 4{,}000 \times 50\% + 5{,}000 \times 0\% = 10{,}000\) sf.
    2. WQv of that area: \(1.1875 \text{ in} / 12 \times 10{,}000 \text{ sf} = 990\) cf.
    3. Storage in the SQR area: \(10{,}000 \text{ sf} \times 0.50 \text{ in} / 12 = 417\) cf.
    4. Shortfall: \(990 - 417 = 573\) cf, to be treated by another practice.

    Both examples check.

**Rev:** volume held in restored soil counts toward the Rev
([What counts toward Rev](../hydrology/unified-sizing-criteria.md#rules)). If the site retains its full Rev, its WQv is
met.

### Curve number reduction

Restored soil makes less runoff in large storms too. Two methods are in use, and **the committee has not chosen
between them** ([C-063](../reference/contradictions.md#c-063)). Both are spreadsheet or calculator rules, not stated in
a current chapter, so both are proposed here.

**Method A: TR-55 condition by restoration depth** (7.03 Part H; IDALS checklists). Model open space with the TR-55
"open space" curve number for the condition that matches the verified restoration:

| Open space | Condition | HSG A | HSG B | HSG C | HSG D |
| --- | --- | :-: | :-: | :-: | :-: |
| No preservation or SQR (less than {{ v('sqr_min_depth_in') }}) | Poor | {{ v('sd_sqr_cn_poor_hsg_a', 'value') }} | {{ v('sqr_cn_poor_hsg_b', 'value') }} | {{ v('sd_sqr_cn_poor_hsg_c', 'value') }} | {{ v('sd_sqr_cn_poor_hsg_d', 'value') }} |
| Healthy soil verified to at least {{ v('sqr_min_depth_in') }} | Fair | {{ v('sd_sqr_cn_fair_hsg_a', 'value') }} | {{ v('sqr_cn_fair_hsg_b', 'value') }} | {{ v('sd_sqr_cn_fair_hsg_c', 'value') }} | {{ v('sd_sqr_cn_fair_hsg_d', 'value') }} |
| Healthy soil verified to at least {{ v('sqr_target_depth_in') }} | Good | {{ v('sd_sqr_cn_good_hsg_a', 'value') }} | {{ v('sqr_cn_good_hsg_b', 'value') }} | {{ v('sd_sqr_cn_good_hsg_c', 'value') }} | {{ v('sd_sqr_cn_good_hsg_d', 'value') }} |

Table 3. Open-space curve numbers by restoration depth (TR-55 Table 2-2a, as used in the IDALS workbooks).

**Method B: curve number credit** (the lead's BMP Comparison Calculator). Start from the textbook TR-55 curve number for
the cover (which already assumes open space in good condition) and subtract {{ v('sd_cn_credit_fair_pts', 'value') }}
points (4 to 8 in of restoration) or {{ v('sd_cn_credit_good_pts', 'value') }} points
({{ v('sqr_target_depth_in') }} or more), multiplied by the cover's pervious share.

The two methods give different answers because they start from different baselines. For ¼-acre residential lots on
HSG B soil (38% impervious, textbook CN 75):

| Restoration | Method A: TR-55 condition | Method B: CN credit |
| --- | :-: | :-: |
| None | \(0.38 \times 98 + 0.62 \times 79 = 86\) | 75 |
| 4 to 8 in | \(0.38 \times 98 + 0.62 \times 69 = 80\) | \(75 - 0.62 \times 8 = 70\) |
| {{ v('sqr_target_depth_in') }} or more | \(0.38 \times 98 + 0.62 \times 61 = 75\) | \(75 - 0.62 \times 13 = 67\) |

Method A treats a compacted, unrestored lot as worse than the textbook (86, not 75); Method B treats the textbook value
as the unrestored case and credits restoration below it. Method A matches the WQv open-space rule (compaction is
penalized); Method B gives lower final curve numbers. Either way, restoring 8 in instead of leaving soil compacted moves
the curve number by 8 to 11 points on this lot.

- :material-snowflake: **Winter:** All three credits assume unfrozen soil. Design overflows and downstream conveyance
  for snowmelt and rain on frozen ground, when restored soil acts much like pavement. *(proposed addition)*

See how this changes your site in the [Site design and BMP calculator](../tools/bmp-calculator.md).

## Design checklist

Regenerated from the tagged criteria above. Badges are proposed (7.03 has none).

**Essential**

- [ ] No stripping, spreading or tilling of wet soil.
- [ ] For the soil storage credit: runoff spread as sheet flow; only the area sheet flow crosses is counted; no low spots or swales.
- [ ] For the soil storage credit: slope of the counted area {{ v('sqr_adjacent_max_slope_pct') }} or flatter.
- [ ] For the soil storage credit: sediment controls protect the area until the drainage area is stable.
- [ ] Depth and organic matter used for credit verified and recorded on a field verification form.

**Target** (topsoil depth, compaction and placement items are strongly recommended)

- [ ] Soil management plan prepared before layout, kept current, and included in the SWPPP.
- [ ] Healthy profile: at least {{ v('sqr_target_depth_in') }} of topsoil *(strongly recommended)*; at least {{ v('sqr_om_min_pct') }} organic matter.
- [ ] Bulk density no more than {{ v('sqr_bulk_density_max_g_cm3') }}; penetrometer no more than {{ v('sqr_penetrometer_max_psi') }} to {{ v('sqr_target_depth_in') }} *(strongly recommended)*.
- [ ] Most permeable soils preserved; building envelope shown; preserved areas fenced.
- [ ] No spoil, fill, storage or heavy equipment on restored areas.
- [ ] Pretreatment separation between pavement and the counted area.

**Also check**

- [ ] Method chosen for each area and shown on the plans; materials quantified in the bid documents.
- [ ] Compost choice suits any native seeding (see C-030).
- [ ] Shovel and penetrometer tests at the required number per acre; delivery tickets collected.

**Winter** *(proposed addition)*

- [ ] No tilling or soil placement when frozen or wet; restoration scheduled for spring or fall.
- [ ] Snow storage shown on the plans, off restored and preserved areas.
- [ ] No runoff routed across walks or drives to reach the restored area.
- [ ] Salt-tolerant seed along salted pavement; spring cleanup in the maintenance plan.

## References

- Hudson, B. D. "Soil organic matter and available water capacity." *Journal of Soil and Water Conservation* 49(2),
  189-194. 1994.
- Langner, A. N., A. Manu and D. Nath. Changes in soil properties with the age of development, Ankeny, Iowa.
  *Soil Science Society of America Journal*. 2012.
- Minnesota Pollution Control Agency. *Minnesota Stormwater Manual*: soil amendments and decompaction.
  <https://stormwater.pca.state.mn.us/>
- NRCS. *Urban Hydrology for Small Watersheds* (TR-55). 1986.
- NRCS. Web Soil Survey. <https://websoilsurvey.nrcs.usda.gov/>
- Singer, M. J., and D. N. Munns. *Soils: An Introduction*. Macmillan, 1987.
- Plaster, E. J. *Soil Science and Management*, 5th ed. Delmar, 2009.
- SUDAS (Statewide Urban Design and Specifications). Section 2010, topsoil stripping, stockpiling and placement.
  <https://iowasudas.org/>
- Soils for Salmon (Washington). <http://www.soilsforsalmon.org/>

!!! warning "Correction: references"

    7.03 gives the Soils for Salmon web address for SUDAS too; the SUDAS address is above. Its Web Soil Survey address
    is out of date, and its cross-references (C3-S5, C3-S6, C5-S1, "Chapter 1, section 1") use the old numbering. This
    page links the current pages instead.
