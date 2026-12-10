---
title: Vegetated filter strips
description: Uniformly graded, densely vegetated strips that take sheet flow from pavement, roofs or lawns and trap sediment before it reaches a downstream practice or a pond.
---

# Vegetated filter strips

A vegetated filter strip is a strip of land graded evenly so runoff crosses it as a thin sheet, without gathering into
channels. Dense vegetation at ground level (turf, or native grasses and forbs) slows the water, filters out sediment
and lets some of it soak in.

Filter strips are used as pretreatment upstream of other practices, at the edge of small paved areas, below roof
downspouts (with a level spreader), and as lawn buffers around stormwater ponds and wetlands. With
[soil quality restoration](../site-design/soil-quality-restoration.md), a filter strip can also treat part of the water quality volume
for the pavement draining to it.

<figure markdown>
  ![A wide strip of tall native grasses and yellow flowers between a mowed lawn and a winding creek, with trees beyond.](../assets/images/pretreatment/filter-strips/creek-buffer-davenport.jpg){ loading=lazy }
  <figcaption>Figure 5.3-1. A vegetated buffer strip along a creek. Davenport, Iowa. Natural buffers like this protect streams, but should not be used to pretreat pavement runoff (see <a href="#when-to-use-it">When to use it</a>).</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Pretreatment](index.md). Settles and filters sediment; takes up some nutrients and fertilizer from lawns. |
    | **Unified Sizing Criteria** | Pretreatment. With soil quality restoration, can count toward the WQv of adjacent pavement. See [Credits](#credits). |
    | **Typical uses** | Edges of small parking lots and uncurbed roads; below roof downspouts through a level spreader; lawn buffers around ponds and wetlands. |
    | **Site limits** | No more than {{ v('strip_max_paved_flow_ft') }} of paved flow length draining to the strip. Must be level across the slope. Slope {{ v('pt_strip_slope_range_pct') }}. |
    | **Relative cost** | Not stated in 5.03. See [Cost](#cost). |
    | **Maintenance effort** | Low to moderate: mowing or native plant care, sediment removal from the maintenance strip at least {{ v('pt_strip_sediment_removals_per_yr') }}. |
    | **Winter performance** | <span class="cr">Strips along pavement receive plowed snow, sand and salt. Plows can damage edges and level spreaders. Chloride passes through.</span> |

## When to use it

**Best fits**

- **Next to small impervious areas**, where runoff can be spread evenly across a gentle slope. A strip can only
  pretreat a small paved area: sheet flow lasts only a short distance, and once flow gathers into channels, treatment
  drops sharply.
- **Below roof downspouts or pipes**, with a [level spreader](#level-spreaders) to turn the concentrated flow back into
  sheet flow.
- **Around stormwater ponds and constructed wetlands**, as a buffer for lawn areas that would otherwise wash fertilizer
  and nutrients into the water, where concentrated flow is not expected.

**Less suited**

- **Undisturbed natural areas as pretreatment for pavement.** Strips that receive runoff from impervious surfaces should
  be built features. Natural ground has dips that let flow concentrate, which reduces treatment and can start rill or
  gully erosion. Natural vegetation can be kept or enhanced as a buffer around ponds and wetlands when the area draining
  to it is mostly open space.

**Key pollutants**

- Suspended sediment. Near ponds and wetlands, also fertilizer and nutrients from lawns.
- <span class="cr">:material-snowflake: **Winter:** Filter strips do not remove dissolved chloride. Reduce salt at the source; see
  [Winter operations and low-salt design](../planning/principles/winter.md).</span>

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 5.03. Items without a badge are guidance
that 5.03 does not tag.

### On contour

- Place the strip "on contour": level along any line across the strip, perpendicular to the direction of flow.
  <span class="em em-essential">Essential</span>
- Use enough topsoil or soil quality restoration to sustain the vegetation.
  <span class="em em-target">Target</span> *(strongly recommended)*

!!! warning "Correction"

    5.03 defines "on contour" two ways. The Applications text and Essential item 1 say the strip is level along a line
    **perpendicular** to flow. The Longitudinal Geometry text and Essential item 8 say it stays at the same elevation
    when you travel across it **parallel** to flow. A strip that is level parallel to flow would have no slope to drain.
    "Perpendicular" is correct and is used on this page ([C-037](../reference/contradictions.md#c-037)).

### Tributary area and entry from pavement

- Next to pavement (a parking lot, or a road without a curb), the strip should receive runoff from no more than
  {{ v('strip_max_paved_flow_ft') }} of paved flow length, measured from the pavement edge.
  <span class="em em-essential">Essential</span>
- Where runoff leaves the pavement edge, it must not be funneled into concentrated flow paths.
  <span class="em em-essential">Essential</span>
    - Along parking areas, keep the pavement edge generally level (along a line perpendicular to flow).
    - Along uncurbed roads, the edge can slope, as long as the road surface does not funnel flow to one point (such as
      a low point in the road).
- Make the strip at least as wide as the edge of pavement or level spreader that drains to it.
  <span class="em em-essential">Essential</span>

### Maintenance strip

A maintenance strip along the paved edge of a parking lot or paved storage area traps heavier sediment where it is
easier to remove than from the vegetation. <span class="em em-target">Target</span>

- Make it {{ v('pt_strip_maint_width_ft') }} wide, surfaced with one of these: <span class="em em-target">Target</span>
    - Clean aggregate (free of fines), {{ v('pt_strip_maint_stone_in') }} in diameter.
    - Paver blocks, articulated concrete blocks or vegetated concrete mats.
- Set its edge {{ v('pt_strip_maint_drop_in') }} below the edge of the pavement, so sediment cannot build up and pond
  water on the pavement. <span class="em em-target">Target</span>
- Slope it {{ v('pt_strip_maint_slope_pct') }}. The flatter slope helps trap sediment.
  <span class="em em-target">Target</span>
- Put an edger on its downslope side to separate it from the vegetation and spread flow evenly into the strip. Along
  road shoulders, the maintenance strip may be omitted. <span class="em em-target">Target</span>
    - <span class="cr">:material-snowflake: **Winter:** Plows and loaders catch raised edgers and loose stone. Use durable, low-profile
      edgers that sit flush with or below the pavement, and mark strip edges before winter.</span>

<figure markdown>
  ![Plan and section of a maintenance strip. Runoff flows from the pavement onto a 3 to 5 foot wide stone strip, then into the vegetated buffer. The section shows a 2 to 4 inch drop at the pavement edge and a 1 to 2 percent slope across the maintenance strip.](../assets/images/pretreatment/filter-strips/maintenance-strip.png){ loading=lazy }
  <figcaption>Figure 5.3-2. Maintenance strip. 1: edge of pavement. 2: maintenance strip, {{ v('pt_strip_maint_width_ft') }}. 3: buffer strip. 4: {{ v('pt_strip_maint_drop_in') }} drop at the pavement edge. 5: {{ v('pt_strip_maint_slope_pct') }} slope across the maintenance strip.</figcaption>
</figure>

### Level spreaders

Runoff from a concentrated source, such as a roof downspout, can be routed onto a strip, but the flow must be spread
evenly across the upper edge of the strip. <span class="em em-essential">Essential</span>

A level spreader does this. It can be pavers or blocks set level (along a line across the strip) and slightly higher
than the maintenance strip, so water spreads out and ponds behind them. Level perforated pipes or trench drains also
work. Many variations are possible.

- Make the level spreader long enough to spread the WQv peak flow evenly across the strip at no more than
  {{ v('level_spreader_cfs_per_ft') }} of strip width (measured perpendicular to flow).
  <span class="em em-essential">Essential</span>
- Below a level spreader, the flow length through the strip should be at least
  {{ v('strip_min_flow_length_spreader_ft') }}. <span class="em em-essential">Essential</span>
- <span class="cr">:material-snowflake: **Winter:** A spreader that ices over or is pushed out of level by a plow or frost heave will
  concentrate flow. Set spreaders on a stable, well-drained base and check them for level each spring.</span>

<figure markdown>
  ![Two sections of a level spreader. A pipe outlet discharges into a shallow stilling area 3 to 6 inches deep, behind a level edge of durable material, from which water spills evenly onto the buffer strip.](../assets/images/pretreatment/filter-strips/level-spreader-option-1.png){ loading=lazy }
  <figcaption>Figure 5.3-3. Level spreader, option 1: a level edge of concrete, composite or other durable material. 1: pipe outlet. 2: stilling area, {{ v('pt_level_spreader_stilling_in') }} deep. 3: level spreader. 4: buffer strip.</figcaption>
</figure>

<figure markdown>
  ![Section and plan of a level spreader made from a perforated pipe laid flat in clean stone across the top of a buffer strip, fed by an inlet pipe, with an optional overflow structure at the end.](../assets/images/pretreatment/filter-strips/level-spreader-option-2.png){ loading=lazy }
  <figcaption>Figure 5.3-4. Level spreader, option 2. 1: inlet pipe. 2: perforated pipe laid flat (or slotted drain laid sideways). 3: {{ v('pt_clean_stone_size_in') }} clean aggregate (IDOT Gradation No. 3). 4: buffer strip. 5: optional large-storm overflow, set above the head needed to push the WQv flow through the perforations.</figcaption>
</figure>

### Lawn buffers around ponds and wetlands

- Make the buffer wide enough that the 2-year peak flow is spread evenly across it at no more than
  {{ v('buffer_2yr_cfs_per_ft') }} of buffer width (measured perpendicular to flow).
  <span class="em em-essential">Essential</span>
- Make the flow length through the buffer at least {{ v('pt_buffer_min_flow_length_ft') }}.
  <span class="em em-essential">Essential</span>
- Use native vegetation in buffers along ponds and wetlands (see [Vegetation](#vegetation)).

### Slope and length

- Slope the strip {{ v('pt_strip_slope_range_pct') }}. <span class="em em-target">Target</span>
- Make the strip at least {{ v('strip_min_length_ft') }} long (measured in the direction of flow), and at least
  {{ v('pt_strip_length_ratio', 'value') }} ft long for every foot of paved surface draining to it. Measure from the
  downstream edge of the maintenance strip. <span class="em em-essential">Essential</span>

<figure markdown>
  ![Two profiles of a filter strip. The first shows the paved surface, maintenance strip and filter strip, with dimensions for paved length and strip length. The second shows one subdrain near the end of the strip, and a second one just above the halfway point.](../assets/images/pretreatment/filter-strips/longitudinal-geometry-subdrains.png){ loading=lazy }
  <figcaption>Figure 5.3-5. Top: longitudinal geometry. Paved length Lp; maintenance strip; strip slope {{ v('pt_strip_slope_range_pct') }}; on contour; length at least {{ v('strip_min_length_ft') }} or {{ v('pt_strip_length_ratio', 'value') }} × Lp, whichever is greater. Bottom: subdrain locations, one near the end of the strip, a second just above halfway when the strip is longer than {{ v('pt_strip_second_underdrain_ft') }}.</figcaption>
</figure>

**Table 5.3-1. Recommended flow length through the filter strip** (from 5.03 Table 5.03-1-1). Based on Manning's
equation, giving about {{ v('pt_strip_travel_time_min') }} of travel time through the strip during the WQv storm.

| Paved flow length draining to the strip (ft) | WQv peak flow into the strip (cfs per ft of strip) | Other areas: 2-year peak flow into the strip (cfs per ft) | Flow length through the strip (ft) |
| --- | --- | --- | --- |
| 10 | 0.0005 | 0.0012 | 10 |
| 20 | 0.0011 | 0.0025 | 10 |
| 30 | 0.0016 | 0.0038 | 15 |
| 40 | 0.0021 | 0.0050 | 20 |
| 50 | 0.0027 | 0.0063 | 25 |
| 60 | 0.0032 | 0.0075 | 30 |

??? info "How the level spreader and pond buffer rates were derived (5.03 appendix)"

    Runoff from lawns during the WQv storm is hard to model with TR-55, so 5.03 compares lawn buffers with pavement.

    - A 0.172 ac paved area (Tc 5 min, CN 99 for the WQv storm) has a WQv peak of about 0.3 cfs. Spread over 100 ft of
      strip width, that is {{ v('level_spreader_cfs_per_ft') }}.
    - The same pavement has a 2-year peak of about 0.75 cfs (about 3 in of rain across Iowa, Tc 5 min, CN 98). Spread
      over the same 100 ft, that is about {{ v('buffer_2yr_cfs_per_ft') }}.
    - So sizing a lawn buffer for {{ v('buffer_2yr_cfs_per_ft') }} in the 2-year storm gives about the same width as
      sizing it for {{ v('level_spreader_cfs_per_ft') }} in the WQv storm.

    The 60 ft row of Table 5.3-1 gives 0.0032 cfs/ft rather than {{ v('level_spreader_cfs_per_ft') }}; the difference
    is rounding. The appendix also prints "0.03 cfs per linear foot", which should be 0.003
    ([C-084](../reference/contradictions.md#c-084)).

### Underdrains and groundwater

Underdrains let the surface of the strip dry out between storms. They help most where the strip is turf that is mowed
often. See [Underdrains, aggregates and media](../components/underdrains-media.md).

- Where the seasonal high water table is shallow, or groundwater seeps show at the surface, treat underdrains as
  essential. Without them the strip stays wet and is hard to mow or maintain.
  <span class="em em-essential">Essential</span> See [Groundwater protection](../planning/principles/groundwater.md).
- Use perforated PVC or HDPE pipe at least {{ v('pt_strip_underdrain_min_diameter_in') }} in diameter.
  <span class="em em-target">Target</span>
- Space underdrains so at least {{ v('underdrain_coverage_pct') }} of the strip's surface area is within {{ v('pt_underdrain_band_ft') }} of an
  underdrain centerline. In practice, a strip up to {{ v('pt_strip_second_underdrain_ft') }} long needs one underdrain
  across the strip near its downstream end; a longer strip needs a second one in its upper half, just above halfway.
  Connect underdrains to a storm sewer or a surface outlet. <span class="em em-target">Target</span>
- Install them similar to SUDAS Figure 4040.231 (Case A, Type 1). <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** Make sure underdrain outlets are protected and sloped so they drain and do not freeze
  shut.</span>

### Water quality credit with soil quality restoration

Soil quality restoration (SQR) can help meet the WQv where runoff from adjacent pavement spreads evenly across an area
with restored soil of the right depth and organic matter content. The conditions in
[Soil quality restoration](../site-design/soil-quality-restoration.md) must be met, including:
<span class="em em-essential">Essential</span>

- Runoff spreads evenly as sheet flow across the area, so it can soak into the soil.
- The finished surface is graded so the flow to be treated spreads across it and does not gather in low spots or
  swales.
- Only the area that sheet flow actually crosses counts.
- The area is verified to have healthy topsoil of the needed depth and organic matter (see the construction
  observation and verification requirements on the soil health page).

Soil storage beyond the {{ v('wq_rainfall_in') }} of rain that falls on the strip itself can count toward the WQv of the
adjacent pavement. The storage table (Hudson, 1994) is on the soil health page; for example, 8 in of restored soil at
5% organic matter stores {{ v('sqr_storage_8in_5pct_in') }}. See [Example 5](#sizing).

### Siting and snow

<div class="cr" markdown>

- :material-snowflake: **Winter:** Strips beside parking lots and roads are the natural place for plowed snow. Snow
  piles kill vegetation, leave a layer of sand and debris, and release salty melt water in one place. Designate snow
  storage elsewhere, or size and plant the strip for it and plan a spring cleanup.

</div>

## Sizing

**Procedure**

1. **Strip next to pavement:** check the paved flow length is no more than {{ v('strip_max_paved_flow_ft') }}. Make the
   strip length the larger of {{ v('strip_min_length_ft') }} and {{ v('pt_strip_length_ratio', 'value') }} × paved flow
   length, not counting the maintenance strip.
2. **Level spreader:** length = WQv peak flow ÷ {{ v('level_spreader_cfs_per_ft') }}. For a perforated pipe spreader,
   also check the pipe is long enough to release the flow (Example 2B).
3. **Pond or wetland buffer:** width = 2-year peak flow ÷ {{ v('buffer_2yr_cfs_per_ft') }}.
4. **Underdrains, if used:** space them so at least {{ v('underdrain_coverage_pct') }} of the strip is within {{ v('pt_underdrain_band_ft') }} of
   an underdrain centerline.
5. **SQR credit, if used:** meet the conditions above and compute the extra soil storage.
6. **Show the strip** on the site plan or construction drawings.

Peak flows: see [Water quality volume](../hydrology/water-quality-volume.md) and
[Curve number and TR-55](../hydrology/curve-number-tr55.md).

??? example "Worked examples 1A and 1B: strip length next to a parking lot"

    Part of a parking lot drains evenly toward the pavement edge.

    | Example | Paved flow length | Strip length = paved length × {{ v('pt_strip_length_ratio', 'value') }} |
    | --- | --- | --- |
    | 1A | 40 ft | **20 ft** |
    | 1B | 50 ft | **25 ft** |

    Both are more than {{ v('strip_min_length_ft') }}, and both paved lengths are within
    {{ v('strip_max_paved_flow_ft') }}. The strip length is measured below the maintenance strip.

??? example "Worked examples 2A and 2B: level spreader for a roof"

    **2A. Spreader length.** An 8,000 sf (0.184 ac) roof drains to a filter strip through a level spreader.
    TR-55 (Hydraflow Hydrographs; CN 99, Tc 5 min, 1-minute time step) gives a WQv peak flow of **0.46 cfs**.

    \[\text{Spreader length} = \frac{0.46 \text{ cfs}}{ {{ v('level_spreader_cfs_per_ft', 'value') }} \text{ cfs/ft} } = 153 \text{ ft}\]

    The strip is then 153 ft wide, with at least {{ v('strip_min_flow_length_spreader_ft') }} of flow length below
    the spreader.

    **2B. Perforated pipe spreader.** The same roof drains through a perforated pipe laid level. The pipe length needed
    to release the flow:

    \[L = \frac{Q}{B \, C_d \, A_o \sqrt{2gH}}\]

    | Symbol | Meaning | Value |
    | --- | --- | --- |
    | Q | Design flow | 0.46 cfs |
    | B | Clogging factor (share of openings open) | {{ v('pt_perf_pipe_clogging_factor', 'value') }} |
    | C<sub>d</sub> | Orifice coefficient | {{ v('orifice_cd', 'value') }} |
    | A<sub>o</sub> | Open area per foot of pipe (from the manufacturer) | 2.0 sq in/ft = 2/144 sf/ft (12 in pipe) |
    | g | Gravitational acceleration | 32.2 ft/s² |
    | H | Head: {{ v('pt_perf_pipe_head_ratio', 'value') }} × pipe diameter (top of pipe to centroid of perforations) | 0.75 × 12 in = 0.75 ft |

    \[L = \frac{0.46}{0.5 \times 0.6 \times (2/144) \times \sqrt{2 \times 32.2 \times 0.75}} = 16 \text{ ft}\]

    The pipe only needs 16 ft to release the flow, but the strip must be 153 ft wide (2A), so run the pipe the full
    153 ft. If the pipe length came out longer than the spreader length, widen the strip to match the pipe.

    Flow that cannot leave through the perforations should continue down the pipe to a surface outlet or a downstream
    pipe. Size the pipe for its own design storm; for a roof drain the designer may choose the 10- or 100-year storm.
    Source of the equation: "Flow through perforated pipe", LID SWM Planning and Design Guide
    (Sustainable Technologies Evaluation Program, Ontario).

??? example "Worked example 3: lawn buffer around a pond"

    0.50 ac of lawn in good condition (HSG C, CN 74) drains to a filter strip at the edge of a proposed pond, with a
    flow length of 30 ft. The site is in East Central Iowa (5.03 says "Region 6"), where the 2-year, 24-hour rainfall
    is 3.01 in. TR-55 (Tc 5 min, 1-minute time step) gives a 2-year peak of **0.84 cfs**.

    \[\text{Buffer width} = \frac{0.84 \text{ cfs}}{ {{ v('buffer_2yr_cfs_per_ft', 'value') }} \text{ cfs/ft} } = 112 \text{ ft}\]

    The flow length (30 ft) meets the {{ v('pt_buffer_min_flow_length_ft') }} minimum.

??? example "Worked examples 4A and 4B: underdrain spacing"

    Each underdrain covers {{ v('pt_underdrain_band_ft') }} on each side of its centerline, or 2 ft of strip length.

    | Example | Strip length | Coverage needed ({{ v('underdrain_coverage_pct', 'value') }}%) | Underdrains | Coverage provided |
    | --- | --- | --- | --- | --- |
    | 4A | 20 ft | 2.0 ft | 1 | 2 ft |
    | 4B | 25 ft | 2.5 ft | 2 | 4 ft |

??? example "Worked example 5: soil quality restoration in the strip of Example 1B"

    The parking lot of Example 1B has a 50 ft flow length and a 90 ft edge: 4,500 sf (0.10 ac), 100% impervious.

    - Rv = 0.05 + 0.009 × 100 = 0.95; WQv = 0.95 × {{ v('wq_rainfall_in') }} = 1.1875 watershed-in.
    - WQv = 1.1875 in × 4,500 sf ÷ 12 = **445 cf**.
    - The strip is 25 ft long (Example 1B) and 90 ft wide (as wide as the pavement edge): 2,250 sf of SQR.
    - With 8 in of restored soil at 5% organic matter, soil storage is {{ v('sqr_storage_8in_5pct_in') }}. The first
      {{ v('wq_rainfall_in') }} holds the rain that falls on the strip, leaving 0.97 in.
    - Extra storage = 2,250 sf × 0.97 in ÷ 12 = **182 cf**, about 40% of the 445 cf WQv.
    - The other 263 cf must be handled by another practice.

!!! warning "Correction"

    - Example 2A prints the rate as "0.0003 (cfs / foot)" in the formula. The rule, and the arithmetic, use
      **0.003 cfs/ft**.
    - Examples 4A and 4B say "required coverage within two feet of a subdrain". The rule is within **1 ft** of the
      centerline (a 2 ft band per underdrain).
    - The underdrain text says a strip under 20 ft "in length" needs one underdrain and one over 20 ft "in width" needs
      two. Both should say length (in the direction of flow).
    - Example 2B names the pipe "A2000 PVC HDPE"; A2000 is a PVC pipe product. Use the open area from the actual pipe's
      data sheet.
    - The Example 3 figure labels the lawn "0.50 PC" (should be 0.50 ac).
    - See [C-084](../reference/contradictions.md#c-084).

!!! note cr "Additional guidance"
    One filter strip calculator could do all of these steps: strip length, level spreader length, perforated pipe
    length, pond buffer width, underdrain count and SQR storage credit. See [Tools and calculators](../tools/index.md).

## Vegetation

- Permanent vegetation can be sod, turf seeding, cool-season grasses (similar to the SUDAS Section 9010 Type 2 seed mix)
  or native seeding and plants.
- Along ponds and wetlands, use native vegetation. Native plants have deeper, denser roots that take in water faster
  and keep the soil loose and porous.
- Consider the expected moisture and maintenance routine when choosing. See
  [Native landscaping and vegetation](../planning/vegetation.md) for native seed and plant options.
- <span class="cr">:material-snowflake: **Winter:** Next to roads and parking lots, choose salt-tolerant species for the first few feet
  below the pavement edge, where salt spray and salty melt water are heaviest.</span>

## Construction

General construction requirements (SWPPP and NPDES General Permit No. 2 coverage when the project disturbs one acre or
more, perimeter and interior erosion and sediment controls, topsoil and grading checks, seeding checks, walk-through,
punch list and letter of acceptance) are on [Construction and protection](../planning/principles/construction.md).
Items specific to filter strips:

**Sequencing**

- Strips are usually built during rough grading as part of a larger project. Underdrains usually go in with the site
  storm sewer. Fine grade before placing topsoil.
- **Establish permanent vegetation in the strip before building any infiltration practice immediately downstream.**
  Use temporary seeding or mulch to protect the strip from erosion until permanent vegetation is established.

**Observation** (by the owner's representative, frequently)

- Level spreaders, and paved surfaces draining to the strip, are built to the planned dimensions, locations and
  elevations, with proper installation and trench compaction.
- The maintenance strip is built to the planned dimensions, location and elevations, with the specified surface.
- Any underdrain is the specified material and perforation type and is installed properly.
- The strip is graded to the planned dimensions, location and elevations, and is level across the slope.
- Soil quality restoration, surface roughening and seedbed preparation are complete before seeding. Where the strip
  earns SQR credit, the soil is verified as required on the [soil quality restoration page](../site-design/soil-quality-restoration.md).

**As-built records**

- Width, length and slope of the strip.
- Location and flowline elevations of pipes and structures entering the strip area.
- Elevation of any level spreader.
- Elevations of the pavement edge and maintenance strip.
- Location and elevations of underdrains, cleanouts and pipe outlets.
- Confirmation that required trees and shrubs are installed.

## Operation and maintenance

**Responsibility:** identify and engage the party responsible for routine and long-term maintenance during design.
<span class="em em-essential">Essential</span> Without maintenance, strips lose their even surface, erode, fill with
invasive plants and pass sediment downstream.

| Activity | Schedule |
| --- | --- |
| Look for sediment buildup, channelized flow and erosion. Check entry points for erosion. | At least annually and after storms of {{ v('wq_rainfall_in') }} or more. |
| Inspect the maintenance strip. | First year: after storms of {{ v('wq_rainfall_in') }} or more. Then at least {{ v('pt_swale_collection_inspections_per_yr') }}, more often if sediment buildup is often seen. |
| Remove sediment from the maintenance strip. | When observed, at least {{ v('pt_strip_sediment_removals_per_yr') }}. |
| Remove debris. | When observed. |
| Repair undercut or eroded areas. | When observed. |
| Mow, high enough to avoid scalping. | As needed for turf. For native plantings, see [Native landscaping and vegetation](../planning/vegetation.md). |
| Inspect for weeds, undesirable plants and brush. | At least {{ v('pt_strip_weed_inspections_per_yr') }}. |
| Remove dead or dying vegetation. | Annually. |
| Inspect the level spreader, if used. | Annually. |
| <span class="cr">:material-snowflake: **Late fall:** mark the pavement edge and level spreaders for plow crews.</span> | Before the first snow. |
| <span class="cr">:material-snowflake: **Spring:** remove winter sand from the maintenance strip; reset displaced edgers and spreaders to level; reseed salt-damaged areas.</span> | Right after snowmelt. |

**Sediment disposal:** sediment from strips that do not drain designated hotspots is not considered toxic or hazardous
and can be land-applied or taken to a permitted landfill. Testing may be required when a hotspot drains to the strip.
Sediment removed during construction goes as the approved SWPPP directs. See
[Maintenance and ownership](../planning/principles/maintenance.md) for current disposal and PFAS guidance.

## Signage

Signs are not required for pretreatment. Optional educational or maintenance signs are covered in the shared guidance
on [design principles](../planning/principles/index.md).

## Cost

5.03 has no cost information. Cost data is planned; see [Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **WQv, pretreatment:** 5.03 gives no way to compute a pretreatment volume for a filter strip. The 5.01 credit rule
  and its example are open as [C-060](../reference/contradictions.md#c-060); see
  [Sizing and credit](index.md#sizing-and-credit).
- **WQv, soil quality restoration:** soil storage beyond the {{ v('wq_rainfall_in') }} falling on the strip can count
  toward the WQv of adjacent pavement, when the SQR conditions are met (Example 5).
- **Larger storms:** none.

See also [Credits for site design](../hydrology/credits.md).

## Design checklist

Regenerated from the tagged criteria above. Use it to review plans.

**Essential**

- [ ] Strip is on contour: level along any line perpendicular to flow.
- [ ] No more than {{ v('strip_max_paved_flow_ft') }} of paved flow length drains to the strip.
- [ ] Flow from the pavement edge is not funneled into concentrated paths.
- [ ] Concentrated flow (such as a downspout) is spread evenly across the upper edge with a level spreader.
- [ ] Level spreader length gives no more than {{ v('level_spreader_cfs_per_ft') }} at the WQv peak.
- [ ] At least {{ v('strip_min_flow_length_spreader_ft') }} of flow length below a level spreader.
- [ ] Enough topsoil or soil quality restoration to sustain the vegetation.
- [ ] Strip at least as wide as the pavement edge or level spreader draining to it.
- [ ] Pond and wetland buffers: no more than {{ v('buffer_2yr_cfs_per_ft') }} at the 2-year peak; flow length at least {{ v('pt_buffer_min_flow_length_ft') }}.
- [ ] Strip at least {{ v('strip_min_length_ft') }} long and at least {{ v('pt_strip_length_ratio', 'value') }} × paved flow length, measured below the maintenance strip.
- [ ] Underdrains where groundwater is shallow or seeps are present.
- [ ] SQR credit claimed only where the soil health page conditions are met.
- [ ] Party responsible for maintenance identified and engaged.

**Target**

- [ ] Maintenance strip {{ v('pt_strip_maint_width_ft') }} wide along paved parking or storage edges, surfaced with a listed material.
- [ ] Maintenance strip set {{ v('pt_strip_maint_drop_in') }} below the pavement edge.
- [ ] Maintenance strip sloped {{ v('pt_strip_maint_slope_pct') }}, with an edger on the downslope side.
- [ ] Strip slope {{ v('pt_strip_slope_range_pct') }}.
- [ ] Underdrains, if used: perforated PVC or HDPE, at least {{ v('pt_strip_underdrain_min_diameter_in') }}; at least {{ v('underdrain_coverage_pct') }} of the strip within {{ v('pt_underdrain_band_ft') }} of a centerline; installed similar to SUDAS Figure 4040.231.

<div class="cr" markdown>

**Winter**

- [ ] Snow storage located off the strip, or the strip planted and maintained for it.
- [ ] Salt-tolerant vegetation next to pavement.
- [ ] Edgers and level spreaders durable and low-profile.
- [ ] Maintenance plan includes a spring cleanup after snowmelt.

</div>

??? info "How this checklist differs from the 5.03 appendix"

    - Essential item 8 repeats "on contour" with the wrong definition (parallel to flow). It is merged with item 1 and
      corrected ([C-037](../reference/contradictions.md#c-037)).
    - Target item 2 repeats Essential item 4b (30 ft below a level spreader) at a lower level. The body tags it
      Essential; it is listed once.
    - Essential item 10 points to "Section 5.03-3, Part A, Item 5"; the SQR conditions are in 5.03-2, Part A, Item 5.
    - The groundwater underdrain rule is tagged Essential in the body but not listed in the appendix. It is added above.

## References

- Hudson, B. D. "Soil organic matter and available water capacity." *Journal of Soil and Water Conservation* 49(2),
  1994. (Cited in 5.03 for the soil storage table. 5.03's reference list is empty.)
- Iowa Statewide Urban Design and Specifications (SUDAS). *Design Manual* and *Standard Specifications* (Section 9010
  seeding; Figure 4040.231 subdrains). <https://iowasudas.org/>
- Sustainable Technologies Evaluation Program. "Flow through perforated pipe." *Low Impact Development Stormwater
  Management Planning and Design Guide.* <https://wiki.sustainabletechnologies.ca/>
