---
title: Pretreatment overview
description: Why every stormwater practice needs pretreatment, how to size it, the credit it earns, and how to choose among swales, filter strips, forebays, hydrodynamic separators and catch basin sumps.
---

# Pretreatment overview

Pretreatment practices sit upstream of a water quality or detention practice. They catch trash, oil and grease,
coarse sediment and other heavy pollutants where a crew can remove them. That protects the practice
downstream, cuts its maintenance, extends its life and keeps it looking good.

Provide some level of pretreatment ahead of **every** stormwater quality and quantity practice. It matters most ahead
of infiltration practices, because sediment clogs the soil surface that infiltration depends on.

<figure markdown>
  ![Grass swale running from a concrete curb cut beside a street, with a sidewalk and a yellow-and-black curb marker. Sediment is deposited where the concrete entry meets the grass.](../assets/images/pretreatment/index/grass-swale-curb-cut.jpg){ loading=lazy }
  <figcaption>Figure 5.1-1. A grass swale between a curb cut and a storm sewer inlet. Sediment settles at the concrete entry point.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Purpose** | Protect downstream practices by capturing trash, oil, grease and coarse sediment where they are easy to remove. |
    | **Where** | Ahead of every water quality and detention practice. Most important ahead of infiltration practices. |
    | **Sizing** | Per subwatershed, by the downstream practice. See [Pretreatment volume by downstream practice](#pretreatment-volume-by-downstream-practice). |
    | **WQv credit** | Up to {{ v('pretreat_credit_cap_pct_wqv') }} of the WQv passing through the practice. Certified manufactured devices are the exception. |
    | **Larger storms** | No meaningful help with channel protection or flood control. |
    | **Winter** | <span class="cr">Pretreatment is where winter sand and grit end up. No pretreatment practice removes dissolved salt (chloride).</span> |

## The practices

<div class="grid cards" markdown>

-   **[Grass swales](grass-swales.md)** (5.2)

    ---

    Shallow grassed channels that slow runoff so coarse sediment settles. Best for rear yards and other low-density
    areas.

-   **[Vegetated filter strips](filter-strips.md)** (5.3)

    ---

    Gently sloped, densely vegetated strips that take sheet flow from pavement, roofs (through a level spreader) or
    lawns around ponds.

-   **[Sediment forebays](forebays.md)** (5.4)

    ---

    Small dry or wet basins at the inflow to a pond, wetland, basin or bioretention cell. Includes micro-forebays at
    curb cuts.

-   **[Hydrodynamic separators](hydrodynamic-separators.md)** (5.5)

    ---

    Manufactured underground units that settle sediment and trap trash, oil and grease. Certified units can also meet
    the WQv.

-   **[Catch basin sumps and inserts](catch-basin-sumps.md)** (5.6)

    ---

    Inlets and manholes built with a sump below the outlet, with optional hoods, screens and inserts.

</div>

<figure markdown>
  ![A small pool of water in a grassy area with a pipe outlet at its edge, separated from a larger wetland beyond.](../assets/images/pretreatment/index/forebay-example.jpg){ loading=lazy }
  <figcaption>Figure 5.1-2. A sediment forebay ahead of a constructed wetland.</figcaption>
</figure>

## Planning for pretreatment

Pretreatment practices mainly target the "first flush" of runoff at the start of a storm. Ideally each practice is
paired with its own properly sized pretreatment, and the pretreatment is maintained on a schedule that keeps it
protecting the practice downstream.

If there is not enough room for properly sized pretreatment, expect the downstream practice to need more cleaning, and
more major repairs or rebuilding, over its life.

Plan pretreatment early, before the rest of the site layout is fixed:

1. **Divide the site into subareas** that drain to each outflow point, and then to each stormwater practice.
2. **Size pretreatment for the subwatershed that drains to it.**
    - Several pretreatment practices can work **in series** to meet the goal. Pretreatment provided by the first
      practice carries over to the next one downstream.
    - A pretreatment practice **cannot be oversized** to make up for areas that get no pretreatment.
    - Areas that already pass through a properly sized pretreatment or water quality practice do **not** need
      pretreatment again.
3. **Reserve the space and the maintenance access** for each pretreatment practice before other land uses are laid
   out.
4. **Claim credit only as allowed.** See [How credit works](#how-credit-works).

!!! tip cr "Winter and pretreatment"
    In Iowa, winter sand and grit from plowing are often the largest sediment load reaching pretreatment, and much of
    it arrives in one spring melt.

    - :material-snowflake: **Winter:** Keep snow storage out of swales, filter strips, forebays and inlets. Plan where
      plowed snow will go when you plan pretreatment.
    - :material-snowflake: **Winter:** Size and schedule maintenance for the sanding the drainage area gets, and plan a
      cleanout right after snowmelt.
    - :material-snowflake: **Winter:** No pretreatment practice removes dissolved chloride from road salt. Reduce
      salt at the source. See [Winter operations and low-salt design](../planning/principles/winter.md).

## Sizing and credit

This is the one place the sizing and credit rules for all pretreatment practices are listed. Each practice page
explains how to apply its rule.

### Pretreatment volume by downstream practice

Size pretreatment as a share of the WQv draining to it that has not already been treated upstream. The share depends
on the practice downstream and on the type of pretreatment.

| Downstream practice | Pretreatment | Minimum volume (share of untreated WQv) | Source |
| --- | --- | --- | --- |
| Wet and dry ponds, stormwater wetlands, detention basins, underground detention | Forebay, sump or other pretreatment | {{ v('pretreat_forebay_pct_wqv') }} | 5.04 (2024); 5.06 (2024); 9.08 (2021); 9.09 (2019); 9.13 (2024) |
| Bioretention, infiltration basins and trenches, other infiltration practices | Forebay, sump or other pretreatment | {{ v('pretreat_forebay_pct_wqv') }} | 5.04 (2024); bioretention checklist |
| Planters and tree trenches | Catch basin sump | {{ v('pretreat_small_practice_pct_wqv') }} | 5.06 (2024); 7.04 (2024) |
| Planters and small bioretention cells | Micro-forebay | {{ v('pretreat_micro_forebay_pct_wqv') }} | 5.04 (2024); 7.04 (2024) |

Site conditions such as high sediment loads, heavy winter sanding, high infiltration rates or
[hotspots](../planning/principles/groundwater.md) may warrant more pretreatment, and other situations may warrant a different
amount. In some cases a [grass swale](grass-swales.md) or [vegetated filter strip](filter-strips.md) can serve as the
pretreatment; how much credit they earn is still open (see note 1 below).

This table replaces the older rules of 25% of the WQv (50% on soils over 2 in/hr) in the 2009 infiltration sections
and 0.1 in per impervious acre in 7.06 and 7.07 ([C-005](../reference/contradictions.md#c-005),
[C-021](../reference/contradictions.md#c-021)).

### Rules by pretreatment practice

| Practice | Use ahead of | Sizing rule | WQv credit |
| --- | --- | --- | --- |
| [Grass swale](grass-swales.md) | Bioretention, basins, ponds, storm sewers (small, low-density areas) | Sediment collection area at each concentrated entry holds {{ v('swale_collection_pct_wqv') }} of the WQv at {{ v('pt_swale_collection_depth_ft') }} deep. Swale long enough for {{ v('swale_min_travel_time_s') }} of travel at {{ v('swale_wqv_velocity_max_fps') }} or less. | None stated in 5.02 (pretreatment only). See note 1. |
| [Vegetated filter strip](filter-strips.md) | Any practice; lawn buffers around ponds and wetlands | Geometric: at least {{ v('strip_min_length_ft') }} long and {{ v('pt_strip_length_ratio') }} of paved flow length; no more than {{ v('strip_max_paved_flow_ft') }} of pavement draining to it. Level spreaders {{ v('level_spreader_cfs_per_ft') }} at the WQv peak; pond buffers {{ v('buffer_2yr_cfs_per_ft') }} at the 2-year peak. | No pretreatment volume. Soil quality restoration in the strip can count toward the WQv. See note 1. |
| [Sediment forebay](forebays.md) | Dry and wet basins, stormwater wetlands, infiltration basins, bioretention | Storage for at least {{ v('pretreat_forebay_pct_wqv') }} of the WQv not treated upstream. | Up to the general cap. |
| [Micro-forebay](forebays.md#micro-forebays-for-small-infiltration-practices) | Bioretention, planters, small retrofits | At least {{ v('pretreat_micro_forebay_pct_wqv') }} of the WQv the practice treats. More is better. | Up to the general cap. |
| [Hydrodynamic separator](hydrodynamic-separators.md) | Any practice; storm sewer outfalls | WQv peak flow no more than the unit's certified maximum treatment flow rate (MTFR). Certified for at least {{ v('hds_tss_pretreatment_pct') }} TSS removal. | Units certified for at least {{ v('hds_tss_wq_pct') }} TSS removal can be used as a water quality practice for the WQv routed through them. |
| [Catch basin sump](catch-basin-sumps.md) | Basins and wetlands; small infiltration practices | At least {{ v('cbs_volume_pct_ponds') }} of the untreated WQv ahead of basins and wetlands; {{ v('cbs_volume_pct_small_infiltration') }} ahead of planters and tree trenches (5.06 also lists bioretention, which the table above puts at {{ v('pretreat_forebay_pct_wqv') }}). Sump at least {{ v('cbs_min_sump_depth_in') }} deep. | Sump volume, up to {{ v('cbs_wqv_credit_max_pct') }} of the unmanaged WQv through it. |

1. **Swale and strip credit is not settled.** 5.01 lets any properly designed pretreatment practice earn credit, and
   its own example credits swales and filter strips with a volume. But 5.02 says grass swales are not expected to count
   toward the WQv, and neither 5.02 nor 5.03 gives a way to compute a pretreatment volume for a swale or strip. Until
   the committee decides ([C-060](../reference/contradictions.md#c-060)), treat swales and strips as pretreatment
   without a volume credit, except for soil quality restoration credit in a filter strip.
2. **Sizing shares.** See [Pretreatment volume by downstream practice](#pretreatment-volume-by-downstream-practice).

!!! info "Micro-forebays and sumps ahead of the same practices"

    A micro-forebay asks for {{ v('pretreat_micro_forebay_pct_wqv') }} of the WQv; a catch basin sump ahead of the same
    bioretention cell or planter asks for {{ v('cbs_volume_pct_small_infiltration') }}. 5.04 says micro-forebays are
    smaller because space is limited, and that they must be cleaned more often to make up for it. Both shares apply.

### How credit works

- Properly designed pretreatment can be credited against the [water quality volume](../hydrology/water-quality-volume.md)
  (WQv). The credit for any pretreatment practice should not exceed {{ v('pretreat_credit_cap_pct_wqv') }} of the WQv
  passing through that practice.
- Credit is based on **volume**, not on percent removal. Certified manufactured devices are the one exception: a
  [hydrodynamic separator](hydrodynamic-separators.md) certified for {{ v('hds_tss_wq_pct') }} TSS removal can serve as
  the water quality practice for the flow routed through it.
- A practice can only take credit for the WQv that flows through it. No extra credit for oversizing, and no credit for
  WQv already treated upstream.
- Pretreatment does not reduce peak flows enough to count toward the channel protection, overbank flood or extreme
  flood elements of the [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).

See also [Credits for site design](../hydrology/credits.md).

## Documenting pretreatment

For each project, list the pretreatment practices used and the pretreatment volume each one targets. Put the summary
table in the [stormwater management plan](../plans/stormwater-management-plan.md), with detailed calculations for each
practice in the appendix with the WQv calculations.

??? example "Worked example: 60-acre residential subdivision"

    | Subarea | Area | Impervious | Rv | WQv | Required pretreatment ({{ v('pretreat_forebay_pct_wqv', 'value') }}% of WQv) |
    | --- | --- | --- | --- | --- | --- |
    | Rear yards | 40 ac | 35% | 0.365 | 66,248 cf | 6,625 cf |
    | Front yards and street right-of-way | 16 ac | 60% | 0.590 | 42,834 cf | 4,284 cf |
    | Rear yards draining to the wet pond | 4 ac | 20% | 0.230 | 4,175 cf | 418 cf |

    Rv = {{ v('rv_intercept', 'value') }} + {{ v('rv_slope', 'value') }} × (% impervious); P = {{ v('wq_rainfall_in') }}.
    Method: [Water quality volume](../hydrology/water-quality-volume.md). All values check.

    **Pretreatment summary**

    | Subarea | Practice | Required | Provided | Share of subarea |
    | --- | --- | --- | --- | --- |
    | Rear yards | Vegetated filter strip | 6,625 cf | 1,700 cf | 25% |
    | Rear yards | Grass swales | 6,625 cf | 4,925 cf | 75% |
    | Front yards | Forebay | 4,284 cf | 4,284 cf | 100% |
    | Pond | Vegetated filter strip | 418 cf | 418 cf | 100% |

    !!! caution "Check before you copy this example"

        The swale and filter strip volumes (4,925 cf and 1,700 cf) have no method behind them in 5.02 or 5.03, and
        5.02 says swales are not expected to count toward the WQv. Use the table format, but document how each
        "provided" value was found. See note 1 under [Sizing and credit](#sizing-and-credit).

!!! note cr "Additional guidance"
    A pretreatment plan worksheet would make this table easy to produce: enter subareas (area, percent impervious),
    get Rv, WQv and the required pretreatment, assign practices and volumes, and export the summary to the stormwater
    management plan. See [Tools and calculators](../tools/index.md).

## Choosing a practice

The matrices below are from 5.01. Use them with [Choosing practices](../planning/choosing-practices.md), which covers
all practice types.

**Unified Sizing Criteria**

| Practice | Pretreatment | Recharge | Water quality | Channel protection | Overbank flood | Extreme flood |
| --- | --- | --- | --- | --- | --- | --- |
| Grass swales | Primary | | | | | |
| Vegetated filter strips | Primary | | Note 1 | | | |
| Sediment forebays | Primary | | | | | |
| Hydrodynamic separators | Primary | | Possible (note 1) | | | |
| Catch basin sumps and inserts | Primary | | | | | |

Primary = primary application; Possible = possible application; blank = not typically applicable.
Note 1: see the practice page for how it can count toward the WQv.

**Pollutant targets**

| Practice | TSS | Nitrogen | Phosphorus | Bacteria | Metals | Hydrocarbons |
| --- | --- | --- | --- | --- | --- | --- |
| Grass swales | Primary | Possible | | | Note 2 | |
| Vegetated filter strips | Primary | Possible | | | Note 2 | |
| Sediment forebays | Primary | | Possible | | | |
| Hydrodynamic separators | Primary | | Possible | | Note 2 | Possible |
| Catch basin sumps and inserts | Primary | | Possible | | | |

Note 2: some reductions reported for certain metals, but not all types studied. Source: The Water Research Foundation,
*International Stormwater BMP Database: 2020 Summary Statistics*.

- <span class="cr">:material-snowflake: **Winter:** No practice in either table removes chloride.</span>

<figure markdown>
  ![A pond with grassy, unmowed banks. A wide band of taller grasses and flowers surrounds the water.](../assets/images/pretreatment/index/filter-strip-wetland.jpg){ loading=lazy }
  <figcaption>Figure 5.1-3. A vegetated filter strip around a constructed stormwater wetland.</figcaption>
</figure>

## Maintenance

Consider the type and frequency of maintenance when choosing a pretreatment practice. The designer and the party
responsible for maintenance should both weigh in. Maintenance needs depend on the practice type and size, the expected
pollutant load, and the capability and availability of the maintenance crew.

- **Surface practices** (swales, filter strips, forebays) can be checked by looking at them. Forebays and filter strips
  may hold more material, so they may need cleaning less often.
- **Underground practices** (hydrodynamic separators, sumps) hold less and need more frequent maintenance. They must be
  opened to see how fast they fill.
- **Manufactured products:** follow the manufacturer's maintenance guidance together with local requirements, and adjust
  the schedule based on what you find after installation.
- **Disposal:** debris from pretreatment practices with typical loads and pollutants can go to a permitted landfill.
  Local rules may apply to disposal of debris and water; review them before setting up the routine maintenance plan.
- **Hotspots** (fueling stations, industrial sites, other places where chemical spills could happen): consider valves,
  stop logs or other ways to shut off flow so a spill cannot reach a practice, the storm sewer or a waterway.
- <span class="cr">:material-snowflake: **Winter:** Plan an inspection and cleanout of every pretreatment practice right after spring
  snowmelt.</span>

General maintenance, ownership, disposal and PFAS guidance is on
[Maintenance and ownership](../planning/principles/maintenance.md).

<figure markdown>
  ![A precast concrete hydrodynamic separator with internal walls being lowered by crane into an excavation in winter, with workers guiding it.](../assets/images/pretreatment/index/hds-installation.jpg){ loading=lazy }
  <figcaption>Figure 5.1-4. Installing a hydrodynamic separator.</figcaption>
</figure>

## References

- Clary, Jane, et al. *International Stormwater BMP Database: 2020 Summary Statistics.* The Water Research Foundation,
  2020. (5.01 prints the author as "Clay".)
