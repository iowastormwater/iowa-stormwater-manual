---
title: Grass swales
description: Shallow grassed channels that slow runoff so coarse sediment settles before it reaches a downstream practice. Used as pretreatment, mainly in rear yards and low-density areas.
---

# Grass swales

A grass swale is a shallow, vegetated open channel that carries runoff for a short time during and after a storm. As
pretreatment, it slows the water so heavier sediment settles out before the runoff reaches a storm inlet or a
downstream practice. A grass swale should be **dry between storms**: water should not stand or pond after the rain
ends.

Grass swales suit small drainage areas, flatter grades and areas where little of the impervious cover is directly
connected. Pair them with other practices as needed to meet the site's water quality and quantity goals.

<figure markdown>
  ![A broad, shallow grassed swale crossing an open lawn toward a line of trees, with a small inlet structure in the distance.](../assets/images/pretreatment/grass-swales/grass-swale-example.jpg){ loading=lazy }
  <figcaption>Figure 5.2-1. A grass swale.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Pretreatment](index.md). Settles coarse sediment; some nutrient removal. |
    | **Unified Sizing Criteria** | Pretreatment only. Not expected to count toward the WQv or any other element. See [Credits](#credits). |
    | **Typical uses** | Rear-yard swales in easements; low- to medium-density development; roadsides; rural areas. |
    | **Site limits** | Commercial and industrial sites: no more than {{ v('swale_max_tributary_imp_ac') }} of impervious cover draining to the swale. Slope {{ v('swale_long_slope_range_pct') }}. |
    | **Relative cost** | Low. 5.02 calls swales a traditional low-cost conveyance practice. See [Cost](#cost). |
    | **Maintenance effort** | Low to moderate: mowing or native plant care, seasonal inspections, sediment removal from collection areas. |
    | **Winter performance** | <span class="cr">Roadside and rear-yard swales often receive plowed snow, sand and salt. Use salt-tolerant vegetation and keep snow piles out. Chloride passes through.</span> |

## When to use it

**Best fits**

- **Rear-yard swales in residential areas, within an easement.** Impervious cover in these areas is generally less
  than {{ v('pt_swale_rear_yard_imp_max_pct') }} of the drainage area, and roofs and patios usually drain across lawn
  and landscaping before reaching the swale. <span class="em em-target">Target</span>
    - Use a swale for pretreatment where [soil quality restoration](../site-design/soil-quality-restoration.md) (SQR) is not already
      planned to meet the WQv in the drainage area. SQR used to meet the WQv may already satisfy the need for
      pretreatment in the area where it is applied.
- **Commercial and industrial areas:** the total impervious cover draining to the swale should not exceed
  {{ v('swale_max_tributary_imp_ac') }}. <span class="em em-essential">Essential</span>
- **Ahead of bioretention, basins and storm sewers**, where flatter grades leave room for a long, gentle channel.

**Less suited**

- Areas with a lot of directly connected pavement, steep grades or little open space.
- Swales that will hold water or stay wet. A swale that stays wet is not a grass swale; see
  [Bioswales](../conveyance/bioswales.md) for swales with engineered soil and check dams that treat and infiltrate.

**Key pollutants**

- Heavier suspended sediment. Some nutrient removal is possible; it varies with the swale length and the drainage area.
- <span class="cr">:material-snowflake: **Winter:** Swales do not remove dissolved chloride from road salt. Reduce salt at the source;
  see [Winter operations and low-salt design](../planning/principles/winter.md).</span>

!!! note cr "Additional guidance"
    5.02 replaces old Chapter 9, Sections 1 to 3, which also covered enhanced dry and wet swales that treat the WQv.
    5.02 covers only grass swales used as pretreatment. Enhanced swales are expected to be covered with
    [Bioswales](../conveyance/bioswales.md) (see [C-118](../reference/contradictions.md#c-118)). For swales that mainly
    convey water, see [Where SUDAS governs](../conveyance/index.md#where-sudas-governs).

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 5.02. Items without a badge are guidance
that 5.02 does not tag.

### Concentrated entry points

Where runoff enters the swale at one point from pavement (a curb cut or a pipe outfall), provide a **sediment collection
area** at that point, so heavier sediment collects before it enters the swale.
<span class="em em-target">Target</span>

- Size the collection area so that {{ v('swale_collection_pct_wqv') }} of the WQv could be stored
  {{ v('pt_swale_collection_depth_ft') }} deep over it. <span class="em em-target">Target</span>
  For example, 1 ac at 100% impervious has a WQv of 4,311 cf; {{ v('swale_collection_pct_wqv', 'value') }}% is 216 cf,
  which needs 216 sf at 1 ft deep (about 15 ft × 15 ft).
- Slope the collection area {{ v('pt_swale_collection_slope_pct') }} toward the swale.
  <span class="em em-target">Target</span>
- Surface the collection area with one of these: <span class="em em-target">Target</span>
    - Erosion stone (Iowa SUDAS Specification 9040).
    - Other durable landscape stone, {{ v('pt_swale_collection_stone_in') }} in size.
    - Paver blocks, articulated concrete blocks or vegetated concrete block mats.
    - Portland cement concrete.
    - Extend the surface protection at least {{ v('pt_swale_collection_lining_up_slope_ft') }} up the side slopes.
- Next to pavement (such as a curb cut), set the collection area {{ v('pt_swale_collection_recess_in') }} below the
  edge of the paving, so sediment does not build up on the pavement. <span class="em em-target">Target</span>
    - <span class="cr">:material-snowflake: **Winter:** Plows and loaders can catch a raised or loose edge. Keep the edge flush, use
      materials that resist plow damage, and keep snow piles off the collection area.</span>
- Consider a small check dam, or a plate or boards with small openings, at the downstream end of the collection area
  to slow the flow and make sediment settle there.
    - Use small openings or open-graded stone so the collection area drains slowly and is dry between storms.

<figure markdown>
  ![Plan view and two profiles of a sediment collection area at a pipe outfall. A pipe with a footing discharges into a level, stone-lined area. A check dam or a plate with small openings at its downstream end holds water back before flow continues into the grass swale. Profiles show the collection area sloping 0.5 to 1.0 percent.](../assets/images/pretreatment/grass-swales/collection-area-plan-profiles.png){ loading=lazy }
  <figcaption>Figure 5.2-2. Sediment collection area at a pipe outfall. Top: plan. Middle: a check dam forms the collection area. Bottom: a plate or boards with small openings form it. Slope {{ v('pt_swale_collection_slope_pct') }} toward the swale.</figcaption>
</figure>

### Cross-section

- Make the channel trapezoidal. <span class="em em-target">Target</span>
- Make the bottom {{ v('pt_swale_bottom_width_ft') }} wide, with side slopes of
  {{ v('swale_side_slope_min_h') }} or flatter. <span class="em em-essential">Essential</span>
    - Side slopes of {{ v('pt_swale_side_slope_pref_h') }} or flatter are preferred.
      <span class="em em-target">Target</span>
- Shape the channel to carry the peak flow of the WQv storm at {{ v('swale_wqv_velocity_max_fps') }} or less.
  <span class="em em-essential">Essential</span>
    - The main channel should carry at least the [channel protection storm](../hydrology/unified-sizing-criteria.md)
      (CPv) without leaving its banks. <span class="em em-target">Target</span>
    - The {{ v('pt_swale_scour_check_storm_yr') }} storm should pass, in the channel or the overbank area, without
      surface erosion. <span class="em em-target">Target</span>
    - The {{ v('pt_swale_overbank_storm_yr') }} storm should pass, including flow in the overbank area, without
      affecting private or public property and infrastructure. <span class="em em-essential">Essential</span>
      See [Larger storms and changing rainfall](../planning/principles/larger-storms.md).

<figure markdown>
  ![Cross-section of a trapezoidal swale. A narrow main channel with a flat bottom sits within a wider, shallow overbank flow area.](../assets/images/pretreatment/grass-swales/swale-cross-section.png){ loading=lazy }
  <figcaption>Figure 5.2-3. Swale cross-section. 1: bottom {{ v('pt_swale_bottom_width_ft') }}. 2: side slopes (see the note below). 3: the main channel carries at least the CPv storm. 4: channel plus overbank carry up to the {{ v('pt_swale_overbank_storm_yr') }} storm.</figcaption>
</figure>

!!! info "Side slope label in the 5.02 figure"

    The 5.02 cross-section figure labels the side slopes "> 3:1; > 6:1 preferred". The text and checklist say 4:1 or
    flatter. This page uses the text. See [C-036](../reference/contradictions.md#c-036).

### Longitudinal slope and length

- Use a channel slope of {{ v('swale_long_slope_range_pct') }}. Below {{ v('pt_swale_underdrain_slope_pct') }},
  provide an underdrain (similar to SUDAS Figure 4040.231, Case A, Type 1). <span class="em em-target">Target</span>
  See [Underdrains, aggregates and media](../components/underdrains-media.md).
- Make the swale long enough that the WQv peak flow, at {{ v('swale_wqv_velocity_max_fps') }} or less, takes at least
  {{ v('swale_min_travel_time_s') }} to pass through it, not counting any sediment collection area.
  <span class="em em-essential">Essential</span>
- Check the channel for scour for storms up to the {{ v('pt_swale_scour_check_storm_yr') }} storm.
  <span class="em em-essential">Essential</span>
- Check dams are not required, but can be used to slow the flow further. <span class="em em-target">Target</span>
    - Run each check dam across the whole channel. Make the overflow crest no wider than the channel bottom, with a rise
      of at least {{ v('pt_swale_check_dam_rise_in') }} where it meets the side slopes.
    - Set the lowest crest of any check dam at least {{ v('pt_swale_check_dam_crest_min_in') }} above the swale bottom.
    - Extend scour protection at least {{ v('pt_swale_check_dam_scour_above_in') }} above the top of the check dam.
    - <span class="cr">:material-snowflake: **Winter:** Check dams trap slush and ice and can push melt water around their ends.
      Protect the ends and inspect them after the spring melt.</span>

<figure markdown>
  ![Cross-section of a check dam across a swale. The crest dips in the middle to focus flow toward the center of the downstream swale, and scour protection extends above the top of the dam.](../assets/images/pretreatment/grass-swales/check-dam.png){ loading=lazy }
  <figcaption>Figure 5.2-4. Check dam. 1: shape the crest to focus flow to the center of the downstream swale. 2: width of the downstream swale. 3: extend scour protection at least {{ v('pt_swale_check_dam_scour_above_in') }} above the top of the check dam.</figcaption>
</figure>

### Utility crossings and access

- Provide enough cover over existing and proposed utilities. Where maintenance vehicles or equipment will cross the
  swale regularly, it may be necessary to reinforce the channel with articulated concrete blocks or vegetated concrete
  block mats. <span class="em em-essential">Essential</span>

### Siting and snow

<div class="cr" markdown>

- :material-snowflake: **Winter:** Do not plan snow storage in the swale or its collection areas. Snow piles bury the
  vegetation, block flow during melt and leave sand and debris behind.
- :material-snowflake: **Winter:** For swales along streets and parking lots, plan for salt spray and salty melt water
  when choosing vegetation (see [Vegetation](#vegetation)).

</div>

## Sizing

Restored soil and preserved natural areas upstream lower the WQv and its peak flow; count them first (see [Site design practices](../site-design/index.md)).

**Procedure**

1. **Define the drainage area** the swale pretreats: total area, impervious cover, soil type and the level of soil
   quality restoration (or existing soil quality).
2. **Find the WQv and the WQv peak flow.** See [Water quality volume](../hydrology/water-quality-volume.md) for the WQv,
   the adjusted curve number and the peak flow (TR-55 software may be used).
3. **Design the sediment collection area**, if there is a concentrated entry point: area =
   {{ v('swale_collection_pct_wqv', 'value') }}% of WQv ÷ {{ v('pt_swale_collection_depth_ft') }}.
4. **Choose and test a slope and cross-section** with Manning's equation, so the WQv peak flow passes at
   {{ v('swale_wqv_velocity_max_fps') }} or less:

    \[V = \frac{1.49}{n} R^{2/3} S^{1/2}, \qquad Q = V \times A, \qquad R = \frac{A}{P}\]

    where V = velocity (fps), n = Manning's roughness coefficient, R = hydraulic radius (ft), S = slope (ft/ft),
    A = flow area (sf) and P = wetted perimeter (ft). In a grass channel, n depends on the flow depth (Figure 5.2-5):
    choose a depth, read n, solve, and repeat until the capacity matches the WQv peak flow.

5. **Set the length:**

    \[L_{swale} = {{ v('swale_min_travel_time_s', 'value') }} \text{ s} \times V_{WQv}\]

    measured downstream of the end of any sediment collection area.
6. **Check for scour in the {{ v('pt_swale_scour_check_storm_yr') }} storm.** Compare the velocity with permissible
   velocities (SUDAS Design Manual Section 2F-2; summary below). Use the TR-55 curve number for larger storms, not the
   adjusted WQv curve number. See [Curve number and TR-55](../hydrology/curve-number-tr55.md) and
   [Iowa design rainfall](../hydrology/rainfall.md).
7. **Check that the channel and overbank carry the {{ v('pt_swale_overbank_storm_yr') }} storm** without affecting
   property or infrastructure.
8. **Show the swale** and its collection areas on the site plan or construction drawings.

<figure markdown>
  ![Line chart of Manning's n against flow depth in inches. n is 0.15 from 0 to 4 inches of depth, then falls in a straight line to about 0.03 at 12 inches.](../assets/images/pretreatment/grass-swales/variable-mannings-n.png){ loading=lazy }
  <figcaption>Figure 5.2-5. Manning's n for a grass channel varies with flow depth: {{ v('pt_mannings_n_shallow', 'value') }} up to 4 in, then falling to about 0.03 at 12 in. Source: Claytor and Schueler.</figcaption>
</figure>

??? info "Permissible velocities (from SUDAS Design Manual Section 2F-2)"

    These tables are copied in 5.02 from SUDAS Tables 2F-2.03 and 2F-2.04, which come from the 1947 *Handbook of
    Channel Design for Soil and Water Conservation*. If SUDAS changes, SUDAS governs.

    **Channels with erodible linings** (uniform flow in continuously wet, aged channels; earth, no vegetation), in fps

    | Soil type or lining | Clear water | Water carrying fine silts | Water carrying sand and gravel |
    | --- | --- | --- | --- |
    | Fine sand (non-colloidal) | 1.5 | 2.5 | 1.5 |
    | Sandy loam (non-colloidal) | 1.7 | 2.5 | 2.0 |
    | Silt loam (non-colloidal) | 2.0 | 3.0 | 2.0 |
    | Ordinary firm loam | 2.5 | 3.5 | 2.2 |
    | Volcanic ash | 2.5 | 3.5 | 2.0 |
    | Fine gravel | 2.5 | 5.0 | 3.7 |
    | Stiff clay | 3.7 | 5.0 | 3.0 |
    | Graded, loam to cobbles (non-colloidal) | 3.7 | 5.0 | 5.0 |
    | Graded, silt to cobbles (colloidal) | 4.0 | 5.5 | 5.0 |
    | Alluvial silts (non-colloidal) | 2.0 | 3.5 | 2.0 |
    | Alluvial silts (colloidal) | 3.7 | 5.0 | 3.0 |
    | Coarse gravel (non-colloidal) | 4.0 | 6.0 | 6.5 |
    | Cobbles and shingles | 5.0 | 5.5 | 6.5 |
    | Shales and hard pans | 6.0 | 6.0 | 5.0 |
    | Fabric and excelsior mat | 7.0 | 7.0 | 7.0 |
    | Dry riprap or gabions | 10.0 | 10.0 | 10.0 |
    | Concrete pilot channel | Use the grass values below | | |

    **Channels lined with uniform, well-maintained grass**, in fps

    | Cover | Slope range (%) | Erosion-resistant soils | Easily eroded soils |
    | --- | --- | --- | --- |
    | Buffalograss, Kentucky bluegrass, smooth brome, blue grama | 0 to 5 | 7 | 5 |
    | | 5 to 10 | 6 | 4 |
    | | Over 10 | 5 | 3 |
    | Grass mixture | 0 to 5 | 5 | 4 |
    | | 5 to 10 | 4 | 3 |
    | Lespedeza sericea, weeping lovegrass, yellow bluestem, alfalfa | 0 to 5 | 3.5 | 2.5 |
    | Sudangrass (annual; mild slopes or temporary cover) | 0 to 5 (not recommended above 5%) | 3.5 | 2.5 |

    Use velocities of 5 fps only where good cover and proper maintenance can be obtained.

!!! note cr "Additional guidance"
    These tables belong on one shared page used by grass swales, [bioswales](../conveyance/bioswales.md) and
    [channel linings](../components/hydraulics.md#channel-linings), with a link to the current SUDAS section. A grass swale calculator
    (Manning's equation with depth-dependent n, the {{ v('swale_wqv_velocity_max_fps') }} and
    {{ v('swale_min_travel_time_s') }} checks, and the {{ v('pt_swale_scour_check_storm_yr') }} scour check) is planned;
    see [Tools and calculators](../tools/index.md).

??? example "Worked example: parking lot inlet discharging to a swale ahead of bioretention"

    Part of a parking lot drains to a storm sewer inlet. The inlet discharges to a grass swale that pretreats runoff
    for a bioretention cell downstream.

    **Step 1. Drainage area**

    | Input | Value |
    | --- | --- |
    | Area | 1.25 ac |
    | Impervious cover | 1.00 ac (80%) |
    | Time of concentration | 5 min (given; calculate it in practice, see [Time of concentration](../hydrology/time-of-concentration.md)) |
    | Hydrologic soil group | B |
    | Soil quality restoration | 8 in of topsoil stripped and respread, 5% organic matter |

    **Step 2. WQv and WQv peak flow** (method: [Water quality volume](../hydrology/water-quality-volume.md))

    | Result | Value |
    | --- | --- |
    | Rv | 0.05 + 0.009 × 80 = 0.77 |
    | WQv | 0.77 × {{ v('wq_rainfall_in') }} = 0.9625 watershed-in → **4,368 cf** |
    | Adjusted curve number | 97 |
    | WQv peak flow (TR-55, Hydraflow Hydrographs, 1-minute time step) | **2.05 cfs** |
    | Runoff volume from the same run | 4,411 cf (close to 4,368 cf, which confirms the adjusted CN; design with 4,368 cf) |

    **Step 3. Sediment collection area**

    4,368 cf × {{ v('swale_collection_pct_wqv', 'value') }}% = 218 cf. At {{ v('pt_swale_collection_depth_ft') }} deep,
    that needs 218 sf. Use **20 ft × 12 ft = 240 sf**.

    **Step 4. Cross-section** (bottom 4 ft, side slopes 6:1, slope 2%; depth measured from the channel bottom to the
    WQv water level)

    | Depth | n (Figure 5.2-5) | Area A | Wetted perimeter P | R | V | Q |
    | --- | --- | --- | --- | --- | --- | --- |
    | 6 in | 0.12 | 3.5 sf | 10.08 ft | 0.347 ft | **0.87 fps** | 3.0 cfs |
    | 5 in | 0.135 | 2.7 sf | 9.07 ft | 0.30 ft | **0.70 fps** | 1.9 cfs |

    At 6 in: A = 0.5 × (4 + 10) ÷ 2 = 3.5 sf; P = 4 + 2 × √(0.5² + 3²) = 10.08 ft.

    \[V = \frac{1.49}{0.12} (0.347)^{2/3} (0.02)^{1/2} = 0.87 \text{ fps}, \qquad Q = 0.87 \times 3.5 = 3.0 \text{ cfs}\]

    The WQv peak flow (2.05 cfs) falls between the two depths, so the design depth is 5 to 6 in and the velocity is
    0.70 to 0.87 fps. Both are below {{ v('swale_wqv_velocity_max_fps') }}, so the swale works as pretreatment.

    **Step 5. Length** (use the faster, 6 in case)

    \[L = {{ v('swale_min_travel_time_s', 'value') }} \text{ s} \times 0.87 \text{ fps} = 52 \text{ ft}\]

    5.02 uses the rounded velocity (0.9 fps) and specifies **at least 54 ft** downstream of the collection area. That
    is slightly conservative; keep it.

    **Step 6. Scour check, 10-year storm**

    | Input | Value |
    | --- | --- |
    | Rainfall | 4.42 in, 24-hour (5.02 says "Region 6, East Central Iowa"; see [Iowa design rainfall](../hydrology/rainfall.md)) |
    | Curve number | 1.00 ac impervious at 98 and 0.25 ac open space in good condition (8 in SQR) at 61: (98 + 15.25) ÷ 1.25 = 90.6, use 91 |
    | Peak flow (TR-55, Tc 5 min) | **7.4 cfs** |

    At 8 in deep (n = 0.09), the channel carries 7.2 cfs at 1.4 fps. The 10-year peak is slightly higher, so the
    10-year depth is slightly more than 8 in, at about 1.4 fps. That is below every permissible velocity in the tables
    above, even for bare fine sand (1.5 fps), so the swale should not scour.

    **Step 7.** Check the 100-year storm in the channel and overbank area (not shown in 5.02).

    **Step 8.** Show the swale on the site plan.

!!! warning "Correction"

    - 5.02 states V = 0.87 fps and Q = 3.0 cfs at 6 in, but the calculation printed below it shows V = 0.9 fps and
      Q = 3.1 cfs (from rounding V before multiplying). The correct values are **0.87 fps and 3.0 cfs**. The printed
      calculation also gives the area as "3.5 feet" (should be 3.5 sf) and has a stray "cfs" in the velocity equation.
    - The length then becomes 60 × 0.87 = 52 ft, not 54 ft. 54 ft is kept as a conservative design.
    - 5.02 finds a 10-year capacity of 7.2 cfs, less than the 7.4 cfs peak, and calls it "very close" without a
      conclusion. The conclusion is added above: the flow is slightly deeper than 8 in and the velocity stays about
      1.4 fps.
    - The 5.02 example figure labels the watershed "100% IMP"; the text uses 80%. 80% is correct.
    - See [C-083](../reference/contradictions.md#c-083).

## Vegetation

- Permanent vegetation can be sod, turf seeding or native seeding. Consider the expected moisture and the expected
  maintenance routine when choosing. See [Native landscaping and vegetation](../planning/vegetation.md) for native seed
  mixes.
- <span class="cr">:material-snowflake: **Winter:** For swales along streets, drives and parking lots, choose salt-tolerant grasses and
  avoid species that die back where salty melt water collects.</span>

## Construction

General construction requirements (SWPPP and NPDES General Permit No. 2 coverage when the project disturbs one acre or
more, perimeter and interior erosion and sediment controls, topsoil and grading checks, seeding checks, walk-through,
punch list and letter of acceptance) are on [Construction and protection](../planning/principles/construction.md).
Items specific to grass swales:

**Sequencing**

- Swales are usually a small part of a larger project. Because they also carry water, they are usually cut during rough
  grading. Fine grade before placing topsoil.
- Prepare the seedbed before permanent seeding. If temporary seeding is needed (permanent seeding cannot go in yet, or is
  slow to establish), prepare the seedbed first so the temporary cover does not have to be disturbed later.
- Install any specified rolled erosion control products (RECPs) or turf reinforcement mats (TRMs) after seeding. If
  they must go in earlier to control erosion, prepare the seedbed and seed a temporary cover crop first. Permanent
  seeding rates may need to be increased when seeding over RECPs and TRMs.
- **Establish permanent vegetation in the swale before building any infiltration practice immediately downstream.**
  Otherwise sediment washes into that practice and can make it fail.

**Observation** (by the owner's representative, frequently)

- Pipes, structures and paved surfaces leading to the swale are built to the planned dimensions, locations and
  elevations, with proper installation and trench compaction.
- The sediment collection area is built to the planned dimensions, location and elevation, with the specified surface
  material.
- Any underdrain is the specified material and perforation type and is installed properly.
- The swale is graded to the planned dimensions, location and elevations.
- Soil quality restoration, surface roughening and seedbed preparation are complete before seeding.
- Vegetation is established as specified.

<figure markdown>
  ![A grassed swale crossing a mowed lawn with low check dams across it and a small concrete structure, with trees and commercial buildings beyond.](../assets/images/pretreatment/grass-swales/swale-check-dams.jpg){ loading=lazy }
  <figcaption>Figure 5.2-6. Grass swale with check dams after construction and establishment of vegetation.</figcaption>
</figure>

**As-built records**

- Spot elevations defining the swale cross-section and slope.
- Flowline elevations of pipes and structures entering or leaving the swale.
- Perimeter and elevation of each sediment collection area.
- Position and crest elevation of each check dam.
- Underdrain location and elevations.

<figure markdown>
  ![A freshly built concrete flume with raised edges and a pipe end at its upper end, set in bare graded soil with lawn beyond.](../assets/images/pretreatment/grass-swales/collection-area-after-construction.jpg){ loading=lazy }
  <figcaption>Figure 5.2-7. Concrete sediment collection area just after construction.</figcaption>
</figure>

## Operation and maintenance

**Responsibility:** identify the party responsible for routine and long-term maintenance during design. Without
maintenance, swales lose capacity, erode, fill with invasive plants and pass sediment to downstream practices.

| Activity | Schedule |
| --- | --- |
| Inspect for weeds, undesirable plants and brush. | Seasonally, at least {{ v('pt_swale_weed_inspections_per_yr') }}. |
| Look for sediment buildup, channelized flow and erosion. Check entry points for erosion. | At least annually and after storms of {{ v('wq_rainfall_in') }} or more. |
| Inspect sediment collection areas. | First year: after storms of {{ v('wq_rainfall_in') }} or more. Then at least {{ v('pt_swale_collection_inspections_per_yr') }}, more often if sediment buildup is often seen. |
| Remove sediment from collection areas. | When {{ v('pt_swale_cleanout_pct_full') }} of the collection capacity is filled. |
| Remove debris. | When observed. |
| Repair undercut or eroded areas. | When observed. |
| Mow. | As needed for turf. For native plantings, see [Native landscaping and vegetation](../planning/vegetation.md). |
| Inspect check dams for stability and repairs. | Seasonally, at least {{ v('pt_swale_weed_inspections_per_yr') }}. |
| Remove dead or dying vegetation. | Annually. |
| Controlled burns (native plantings). | See [Native landscaping and vegetation](../planning/vegetation.md). |
| Regrade or reshape the swale. | If erosion occurs, when observed. |
| Inspect the underdrain. | If standing water is observed. |
| <span class="cr">:material-snowflake: **Late fall:** clear leaves and debris from collection areas and check dam openings.</span> | Before the first snow. |
| <span class="cr">:material-snowflake: **Spring:** remove winter sand from collection areas; repair plow damage to edges; reseed salt-killed areas.</span> | Right after snowmelt. |

**Sediment disposal:** sediment from swales that do not drain designated hotspots is not considered toxic or hazardous
and can be land-applied or taken to a permitted landfill. Testing may be required when a hotspot drains to the swale.
Sediment removed during construction goes as the approved SWPPP directs. See
[Maintenance and ownership](../planning/principles/maintenance.md) for current disposal and PFAS guidance.

<figure markdown>
  ![A stone-lined sediment collection area at the head of a grassy swale, with lawn and trees beyond.](../assets/images/pretreatment/grass-swales/sediment-collection-area.jpg){ loading=lazy }
  <figcaption>Figure 5.2-8. Sediment collection area upstream of a grass swale.</figcaption>
</figure>

## Signage

Signs are not required for pretreatment. Optional educational or maintenance signs are covered in the shared guidance
on [design principles](../planning/principles/index.md).

## Cost

5.02 has no cost data; it describes grass swales as a traditional low-cost conveyance practice. Cost data is planned;
see [Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **WQv:** none. 5.02 says grass swales used as pretreatment are not expected to count toward the WQv, though some
  pollutant reduction occurs. 5.01 allows up to {{ v('pretreat_credit_cap_pct_wqv') }} credit for pretreatment and its
  example credits swales with a volume; this is open as [C-060](../reference/contradictions.md#c-060). See
  [Sizing and credit](index.md#sizing-and-credit).
- **Other Unified Sizing Criteria elements:** none.
- **Soil quality restoration** in the drainage area can earn WQv credit on its own; see
  [Soil quality restoration](../site-design/soil-quality-restoration.md).

## Design checklist

Regenerated from the tagged criteria above. Use it to review plans.

**Essential**

- [ ] Commercial or industrial: no more than {{ v('swale_max_tributary_imp_ac') }} of impervious cover drains to the swale.
- [ ] Bottom {{ v('pt_swale_bottom_width_ft') }} wide; side slopes {{ v('swale_side_slope_min_h') }} or flatter.
- [ ] WQv peak flow passes at {{ v('swale_wqv_velocity_max_fps') }} or less.
- [ ] Channel and overbank carry the {{ v('pt_swale_overbank_storm_yr') }} storm without affecting property or infrastructure.
- [ ] Swale long enough for at least {{ v('swale_min_travel_time_s') }} of travel at the WQv velocity, outside collection areas.
- [ ] Scour checked for storms up to the {{ v('pt_swale_scour_check_storm_yr') }} storm.
- [ ] Enough cover over utilities; reinforced crossings where maintenance equipment crosses.

**Target**

- [ ] Rear yards: impervious cover generally under {{ v('pt_swale_rear_yard_imp_max_pct') }}, with roofs and patios draining across lawn.
- [ ] Sediment collection area at each concentrated entry point.
- [ ] Collection area holds {{ v('swale_collection_pct_wqv') }} of the WQv at {{ v('pt_swale_collection_depth_ft') }} deep.
- [ ] Collection area sloped {{ v('pt_swale_collection_slope_pct') }} toward the swale, surfaced with a listed material.
- [ ] Collection area recessed {{ v('pt_swale_collection_recess_in') }} below adjacent paving.
- [ ] Trapezoidal channel.
- [ ] Side slopes {{ v('pt_swale_side_slope_pref_h') }} or flatter (preferred).
- [ ] Main channel carries at least the CPv storm within its banks.
- [ ] {{ v('pt_swale_scour_check_storm_yr') }} storm passes without surface erosion.
- [ ] Slope {{ v('swale_long_slope_range_pct') }}; underdrain if under {{ v('pt_swale_underdrain_slope_pct') }}.
- [ ] Any check dams: crest no wider than the bottom, at least {{ v('pt_swale_check_dam_rise_in') }} rise at the side slopes, lowest crest at least {{ v('pt_swale_check_dam_crest_min_in') }} above the bottom.

<div class="cr" markdown>

**Winter**

- [ ] No snow storage in the swale or collection areas.
- [ ] Salt-tolerant vegetation where the swale takes road or parking lot runoff.
- [ ] Maintenance plan includes a spring sediment cleanout after snowmelt.

</div>

??? info "How this checklist differs from the 5.02 appendix"

    - The appendix lists the underdrain rule (slope under 2%) as **Essential** item 5, but the body tags it
      **Target**, and Target item 8 repeats it. This page follows the body ([C-102](../reference/contradictions.md#c-102)).
    - The appendix lists the bottom width as Target item 4; the body tags bottom width and side slopes together as
      Essential. This page follows the body.
    - Target item 8 reads "between two and four percent (1 – 4%)". The body says 1 to 4%.
    - Cross-references in the appendix ("Target Item #4", "Essential Item #1") point to the wrong items.

## References

- Claytor, R. A., and T. R. Schueler. *Design of Stormwater Filtering Systems.* Center for Watershed Protection, 1996.
  (Source of the variable Manning's n chart. 5.02 cites "Claytor and Schuler" without a title.)
- Iowa Statewide Urban Design and Specifications (SUDAS). *Design Manual*, Section 2F-2 (channel design and permissible
  velocities). <https://iowasudas.org/manuals/design-manual/> (5.02 links a direct file address, which may change.)
- U.S. Department of Transportation. *Design Charts for Open-Channel Flow.* Hydraulic Design Series No. 3, 1961.
- U.S. Soil Conservation Service. *Handbook of Channel Design for Soil and Water Conservation.* 1947.
