---
title: Constructed stormwater wetlands
description: Shallow, planted basins with a permanent pool and a maze of marsh zones that treat the WQv, hold the CPv and can control larger storms.
---

# Constructed stormwater wetlands

A constructed stormwater wetland is a basin with a shallow permanent pool, graded into a maze of small berms and
depressions ("microtopography") and planted with wetland vegetation. Runoff weaves slowly through the marsh zones
before it reaches the outlet. Pollutants are removed by settling, filtering through plants, plant uptake and
biological and chemical processes. Storage above the pool releases the channel protection volume slowly and can
also hold larger storms.

Stormwater wetlands are **built** practices. They are not a use for natural wetlands: do not send runoff from new
development or retrofits to existing, federally regulated wetlands to meet water quality or quantity requirements.

<figure markdown>
  ![Wide view of an established stormwater wetland: tall green wetland grasses and sedges in the foreground, open water in the middle distance and houses on the horizon.](../assets/images/detention/wetlands/established-wetland-ankeny.jpg){ loading=lazy }
  <figcaption>Figure 9.5-1. Established stormwater wetland in Prairie Trail, Ankeny, Iowa.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Storage and detention](index.md) with treatment. Permanent pool and marsh treat the WQv; extended detention above the pool holds the CPv; upper outlet stages can control the 2- to 100-year storms. |
    | **Unified Sizing Criteria** | WQv <span class="em em-essential">Essential</span>, CPv <span class="em em-essential">Essential</span>, overbank and extreme flood <span class="em em-target">Target</span>. Rev only if a [water balance](../components/water-balance.md) shows evapotranspiration losses. |
    | **Typical uses** | Drainage areas of {{ v('wetland_min_drainage_area_ac') }} or more in new or growing urban areas; HSG C or D soils; sites with base flow or high groundwater; regional and subdivision-scale treatment. |
    | **Site limits** | Needs space: about {{ v('dx_wetland_space_wqv_pct') }} of the drainage area for the WQv and {{ v('dx_space_extreme_flood_pct') }} to also manage the extreme flood. Needs a liner on HSG A and some B soils and in karst. |
    | **Relative cost** | Not stated in 9.08, except that grading costs rise on steep sites. See [Cost](#cost). |
    | **Maintenance effort** | High for the first {{ v('sh_establishment_years') }} (vegetation establishment), then moderate: inspections, burning or mowing, forebay cleanout about every {{ v('forebay_cleanout_years') }}. |
    | **Winter performance** | <span class="cr">Pollutant removal is lowest in winter, when plants are dormant and the pool may freeze. Deep pools give fish a winter refuge. Chloride from road salt passes through and can stress plants and build up in the pool.</span> |

<figure markdown>
  ![Artist's perspective of a stormwater wetland: a winding band of open water snakes between planted berms of grasses, sedges and flowers, with a trail and a row of houses in the background.](../assets/images/detention/wetlands/wetland-perspective.jpg){ loading=lazy }
  <figcaption>Figure 9.5-2. A stormwater wetland: flow winds between planted berms through shallow marsh and deeper pools.</figcaption>
</figure>

## When to use it

**Best fits**

- **Larger drainage areas.** The typical minimum is {{ v('wetland_min_drainage_area_ac') }}. Smaller areas may not
  produce enough runoff to keep the pool wet. A smaller area can work where impervious cover is over
  {{ v('dx_wetland_high_impervious_pct') }}. The largest area is limited by the footprint available.
  <span class="em em-target">Target</span>
- **Urbanized watersheds, or where urban growth is planned.**
- **Soils with low infiltration** (HSG C or D), hydric soils, or a high water table. Groundwater or a steady flow
  such as sump pump discharge helps keep the pool wet for wetland plants.
- **Where the WQv, CPv and flood storage can be combined.** The footprint needed for the WQv usually makes the CPv
  easy to provide, and storage above the pool can often control larger storms too.

**Less suited**

- **Small sites.** Use [bioretention](../filtration/bioretention.md), [dry detention](dry-detention.md) or
  [underground detention](underground.md) for small or dense sites.
- **Steep sites.** Grading costs rise, and it can be hard to hold one pool elevation over a large area.
- **Sites with valuable existing resources** (see site feasibility below).

**Special cases**

- **Retrofits** of older basins: see [Detention retrofits and hybrids](retrofits.md).
- **Combined with a wet pond**: see [Wetland and wet pond combinations](retrofits.md#wetland-and-wet-pond-combinations).
- **Flood plains and streams**: see [Siting near flood plains and streams](#siting-near-flood-plains-and-streams).

### Site feasibility

| Factor | Guidance |
| --- | --- |
| **Soils** | HSG C or D soils should hold a pool. HSG A and some B soils often need a clay or bentonite liner. Hydric soils in the footprint are a plus. Screen with county soil maps or the NRCS Web Soil Survey; base final decisions on a geotechnical study with permeability tests at the planned surface and subsurface elevations. |
| **Existing vegetation** | Avoid or limit impacts to prairie remnants, established native vegetation and well-kept savanna woodland. <span class="em em-advisory">Advisory</span> Existing vegetation also shows whether the site can support wetland plants. |
| **Existing wetlands** | Disturbing existing, functional wetlands to build a stormwater wetland is strongly discouraged and may not be permitted. Screen with National Wetlands Inventory maps; delineate wetlands during preliminary design. <span class="em em-advisory">Advisory</span> |
| **Space** | Size to the storage needed. For screening: about {{ v('dx_wetland_space_wqv_pct') }} of the drainage area for the WQv; {{ v('dx_space_extreme_flood_pct') }} to also manage the extreme flood. Both depend on impervious cover. |
| **Topography** | Decide whether the wetland will be excavated, built with an embankment, or both. Steep sites cost more to grade. |
| **Elevation drop to the outfall** | Enough fall from the pool to the discharge point (ground, storm sewer, swale or stream) to draw the pool down at least {{ v('dx_wetland_drawdown_ft') }} for maintenance and plant establishment. Full drawdown helps with sediment removal, if possible. |
| **Depth to water table** | No limit at most sites. Over a water supply aquifer, or when the wetland receives runoff from a [hotspot](../planning/principles/groundwater.md), keep {{ v('gw_separation_ft') }} between the wetland bottom and the seasonal high water table. In karst, use a clay, bentonite or synthetic liner. |
| :material-snowflake: **Snow and salt** | <span class="cr">Ask where the drainage area's snow will be stored and how much deicer it will get. Do not plan snow storage in the forebay, marsh or buffer. Heavily salted drainage areas may need salt-tolerant planting in the zones that receive meltwater; see [Vegetation and materials](#vegetation-and-materials).</span> |

A geotechnical study should classify site soils, evaluate infiltration, recommend the type and thickness of any
liner, review the need to over-excavate and replace soils, and recommend dam construction and seepage protection
methods.

### Setbacks

Provide a perimeter buffer of at least {{ v('dx_basin_buffer_ft') }}, measured from the 100-year, 24-hour high
water and from the toe of any embankment. Measure the following setbacks from the **outside edge of that buffer**,
unless local rules set other values: <span class="em em-essential">Essential</span>

| From | Minimum setback beyond the buffer |
| --- | --- |
| Buildings | {{ v('dx_setback_building_ft') }} |
| Property line (unless right of entry or an easement is granted) | {{ v('setback_property_line_ft') }} |
| Septic tank or drain field | {{ v('dx_setback_septic_ft') }} |
| Private well | {{ v('setback_private_well_ft') }} ({{ v('setback_well_hotspot_ft') }} if the wetland receives runoff from a hotspot land use) |

Utilities must not be located in the wetland footprint unless the utility is included in the design.

Even where the buffer is the only space required, use the space beyond it for a vegetated buffer strip if possible.

<figure markdown>
  ![Plan of a wetland surrounded by a shaded buffer zone. Arrows show setbacks measured from the edge of the buffer: more than 100 feet to a private well (more than 250 feet if hotspot uses are in the watershed), more than 50 feet to a septic tank or drain field, more than 25 feet to a building, and more than 10 feet to the property line along the street.](../assets/images/detention/wetlands/setbacks.png){ loading=lazy }
  <figcaption>Figure 9.5-3. Setbacks are measured from the edge of the buffer setback zone.</figcaption>
</figure>

**Permits and existing resources** <span class="em em-advisory">Advisory</span>

- Check early for impacts to existing wetlands, stream corridors, flood plains and endangered species. Impacts may
  need a Joint Permit application to the U.S. Army Corps of Engineers and the Iowa DNR, and further studies. Contact
  the agencies early if a permit looks likely. See [Regulations](../stormwater-in-iowa/regulations.md).
- Sometimes a stormwater wetland can give an **ecological lift** to a poor-quality wetland or impacted stream. Use
  wetland mitigation methods or the Iowa Stream Mitigation Method to evaluate the lift, or the mitigation needed for
  any wetland or stream that would be impacted.
- Fit the wetland into the landscape. Use natural depressions, buffers and undisturbed natural areas where you can.

### Siting near flood plains and streams

**Flood plains.** Flood-prone land often has gentle slopes and hydric soils, which can suit a wetland. Site there
with caution:

- Look for evidence of sediment deposition, debris or surface erosion during screening. Deposition fills the
  wetland, reduces its treatment, harms habitat and invites invasive species.
- High-velocity flood flows can erode microtopography and cause short-circuiting, and can damage trees, shrubs,
  control structures and the outlet.
- Construction in flood plains and along streambanks likely needs state and federal permits. Discuss the project
  with the Iowa DNR and the Corps of Engineers.

**Stream morphology.** <span class="em em-essential">Essential</span>

- Locate the wetland with enough buffer from nearby streams. Review historic aerial photos or other information to
  understand how the stream moves.
- If the stream shows active bank erosion, lateral migration or incision (downcutting), place the wetland, its
  embankment and its outlet so that movement will not reach them, or stabilize the stream.
- Keep the buffer outside a line projected at 4:1 from the toe of the nearest streambank (current or expected
  future location) up to the finished surface. Widen it where migration or incision is expected. Incised streams
  can take decades to reach equilibrium after land use changes.

The same rules apply to all detention basins; see
[Embankments, spillways and dam safety](../components/embankments.md#siting-near-streams-and-flood-plains).

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 9.08. Items without a badge are
guidance that 9.08 does not tag.

### Unified Sizing Criteria

- **Water quality volume (WQv).** Provide a permanent pool volume equal to or greater than the WQv
  ({{ v('wetland_pool_wqv_multiple') }} × WQv). <span class="em em-essential">Essential</span>
    - The WQv can be reduced by the volume of properly sized pretreatment (up to {{ v('pretreat_forebay_pct_wqv') }}
      of the WQv).
    - Another preferred approach is to treat part of the WQv in practices upstream, closer to the source. See
      [Practices in series](retrofits.md#practices-in-series).
    - **Retrofits only:** where off-site areas upstream are fully urbanized and there is not enough space, up to
      {{ v('dx_wetland_wqv_ed_max_pct') }} of the WQv may be provided as extended detention above the pool. Release
      it over at least {{ v('cpv_drawdown_min_hr') }}, and keep the WQv rise to
      {{ v('dx_wetland_wqv_ed_rise_ft') }} or less above the pool to limit shoreline erosion and plant stress. This
      is discouraged; treating the full WQv in the permanent pool remains the preferred option.
- **Channel protection volume (CPv).** Hold the runoff from the {{ v('cpv_storm_return_yr') }}, 24-hour storm as
  extended detention, released over at least {{ v('cpv_drawdown_min_hr') }}. <span class="em em-essential">Essential</span>
- **Overbank and extreme flood protection.** Use the storage above the pool to reduce peak outflows from larger
  storms to pre-development (meadow) rates, or to stricter local standards. See
  [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md). <span class="em em-target">Target</span>
    - Even where it is not required, using the wetland's footprint and a multi-stage outlet to manage larger storms is
      highly encouraged for its watershed benefits.
    - If flood control is not provided, the outlet and auxiliary spillway must still pass these flows safely, and the
      100-year storm should still be routed to show the high water stays at least {{ v('dam_freeboard_ft') }} below
      the dam crest (see [Embankments](../components/embankments.md)).

### Water level rise above the permanent pool

To protect plants, public safety and slopes, avoid deep ponding. Keep the rise above the permanent pool within these
limits: <span class="em em-target">Target</span>

| Storm (24-hour) | Preferred rise | Allowable rise |
| --- | --- | --- |
| WQv ({{ v('wq_rainfall_in') }}) | Held in the permanent pool (pool volume ≥ WQv) | {{ v('dx_wetland_wqv_ed_rise_ft') }}, only where the WQv is partly held as extended detention |
| {{ v('cpv_storm_return_yr') }}-year (CPv) | {{ v('max_depth_cpv_pref_ft') }} | {{ v('cpv_ponding_max_ft') }} |
| 10-year | {{ v('max_depth_10yr_pref_ft') }} | {{ v('max_depth_10yr_allow_ft') }} |
| 100-year | {{ v('max_depth_100yr_pref_ft') }} | {{ v('max_depth_100yr_allow_ft') }} |

- Keep expected spillway and outlet velocities below {{ v('dx_spillway_velocity_max_fps') }} up to the 100-year
  storm. If the spillway overflows in the {{ v('dx_spillway_armor_storm_yr') }} storm or more often, protect it with
  turf reinforcement mat, articulated block or similar armoring.

!!! warning "Correction"

    9.08 captions this table "Table 9.08-1-1: Example project time of concentration data". It is the high-water depth
    table. Its footnote points to "page 15"; the extended detention rule is on [Unified Sizing Criteria](#unified-sizing-criteria) above.

### Major design elements

A stormwater wetland includes:

1. A **sediment forebay** or equivalent pretreatment at every point of concentrated inflow.
   <span class="em em-essential">Essential</span>
2. **Microtopography**: small berms and depressions that make a "stormwater maze", lengthening the flow path and
   creating zones of different depth. Most of the wetland floor is marsh less than 18 in deep.
   <span class="em em-essential">Essential</span>
3. **Areas of deeper water**, at least {{ v('dx_wetland_deeper_water_ft') }} deep. They can support fish, increase
   biodiversity, reduce resuspension of sediment and reduce thermal pollution. <span class="em em-target">Target</span>
4. A **multi-stage outlet** to manage both small and large storms. <span class="em em-target">Target</span>
   (9.08 calls it "essential" in the sentence but tags it Target.)
5. A **dam** (cut or fill) that contains the 100-year storm with {{ v('dam_freeboard_ft') }} of freeboard.
   <span class="em em-essential">Essential</span>
6. An **auxiliary (emergency) spillway** at one end of the dam, preferably not on fill.
   <span class="em em-essential">Essential</span>
7. A **stable outfall** with erosion protection. <span class="em em-essential">Essential</span>

<figure markdown>
  ![Plan of a stormwater wetland. A yellow forebay at the top drains into a large green area of microtopography with winding berms. A blue pool sits near a multi-stage outlet at the bottom. A red dam embankment wraps the lower side, an emergency spillway is at its left end, and a stable outfall leads to a stream below.](../assets/images/detention/wetlands/major-design-elements.png){ loading=lazy }
  <figcaption>Figure 9.5-4. Major design elements: forebay, microtopography, pool, dam, multi-stage outlet, emergency spillway and stable outfall.</figcaption>
</figure>

!!! info "Deep pool depth: two numbers in 9.08"

    Item 3 above asks for deeper areas at least {{ v('dx_wetland_deeper_water_ft') }} deep. The depth-zone rules
    below define the deep pool as {{ v('dx_wetland_deep_pool_depth_in') }} or more below the pool. 9.08 does not say
    how the two relate (for example, whether part of the deep pool should reach 5 ft). This is flagged for the
    committee. Until then, meet both: deep pool zones start at {{ v('dx_wetland_deep_pool_depth_in') }}, and
    deeper areas near the outlet reach {{ v('dx_wetland_deeper_water_ft') }}.

### Pretreatment

Sediment fills shallow marsh zones, blocks flow paths (leading to erosion of berms), smothers desired plants and lets
invasive species such as cattails take over.

- Provide a sediment forebay or equivalent pretreatment for **every** inflow point.
  <span class="em em-essential">Essential</span>
- Size it to hold {{ v('pretreat_forebay_pct_wqv') }} of the WQv (about 0.1 in over the impervious area drained). See
  the [pretreatment sizing table](../pretreatment/index.md#pretreatment-volume-by-downstream-practice).
  The pretreatment volume may be deducted from the WQv the wetland must treat. <span class="em em-essential">Essential</span>
- Pretreatment is not required for drainage subareas under {{ v('pretreat_omit_area_ac') }} that are already fully
  stabilized with permanent vegetation, with no further land disturbance expected.
- Build the wetland after upstream areas are stabilized. If construction will continue upstream, build extra
  sediment forebays upstream holding at least {{ v('pretreat_construction_cf_per_ac') }} per disturbed acre drained.
- Other pretreatment options are [grass swales](../pretreatment/grass-swales.md),
  [filter strips](../pretreatment/filter-strips.md) (best where runoff arrives as sheet flow) and
  [hydrodynamic separators](../pretreatment/hydrodynamic-separators.md). Size them by their own pages.

**If a forebay is used** (full design on [Forebays](../pretreatment/forebays.md)):

- Separate it physically from the wetland, with a berm, reinforced low-head crossing, check dam or pipe, to slow
  water and increase settling. The separation can be low enough that flood storage spans both the forebay and
  the wetland. <span class="em em-essential">Essential</span>
- Provide a maintenance access path to the forebay from a street or other public access point.
  <span class="em em-essential">Essential</span>
- Make the forebay pool no more than {{ v('forebay_max_depth_ft') }} deep. <span class="em em-essential">Essential</span>
- Place a fixed vertical sediment depth marker, or a hard-armored bottom, to show when to clean it out.
  <span class="em em-essential">Essential</span>
- Check that inflow and outflow at the forebay will not be erosive. <span class="em em-essential">Essential</span>
- Plan how to dewater the forebay for cleanout (gated or valved drawdown pipe, wet well for a temporary pump).
  <span class="em em-target">Target</span>
- Long, narrow forebays are easier to clean: equipment can reach across from either side.
- <span class="cr">:material-snowflake: **Winter:** In Iowa, winter sand often makes up much of the sediment reaching the forebay.
  Keep plowed snow out of the forebay and its access path, and plan a check after snowmelt.</span>

<figure markdown>
  ![Plan of a sediment forebay at the upstream end of a wetland. Labels point to stable inflow and outflow points, an access path, a depth marker or hard-armored bottom, and a physical separation (check dam or low-head crossing) between the forebay and the wetland.](../assets/images/detention/wetlands/forebay-key-elements.png){ loading=lazy }
  <figcaption>Figure 9.5-5. Key elements of a sediment forebay.</figcaption>
</figure>

### Depth zones

Microtopography creates distinct zones. Each has its own purpose, habitat and plants. Lay out the zones and
topography as follows. <span class="em em-essential">Essential</span>

| Zone | Depth (relative to the permanent pool) | Purpose and limits |
| --- | --- | --- |
| **Deep pool** | {{ v('dx_wetland_deep_pool_depth_in') }} or more below | Usually near the outlet; other pools and channels can be spread through the wetland. Open water; winter refuge for fish if deep enough. No more than {{ v('wetland_deep_pool_max_pct') }} of the permanent pool surface area (to maximize nitrate removal). |
| **Shallow pool** | {{ v('dx_wetland_shallow_pool_depth_in') }} below | Little emergent vegetation; may support submerged or floating plants. Shallow plus deep pools together: no more than {{ v('dx_wetland_pool_zones_max_pct') }} of the pool surface area. |
| **Low marsh** | {{ v('dx_wetland_low_marsh_depth_in') }} below | Several emergent wetland species. |
| **High marsh** | {{ v('dx_wetland_high_marsh_depth_in') }} below | Greater density and diversity of wetland plants than the low marsh. |
| **Semi-wet (extended detention)** | Above the pool, up to the CPv high water | Flooded often; may stay flooded {{ v('dx_wetland_ed_zone_inundation_hr') }} after storms. Plants must tolerate frequent or sporadic flooding. |
| **Detention** | CPv high water to 100-year high water | Flooded less often and for shorter times; a wider range of native plants. |
| **Buffer** | At least {{ v('dx_basin_buffer_ft') }} outside the 100-year high water and the embankment grading | Perimeter buffer. |

- **Balance the marsh zones.** The low marsh and high marsh areas should differ by no more than
  {{ v('dx_wetland_marsh_balance_pct') }} of the area covered by the permanent pool. This maximizes filtration and
  plant uptake and gives more habitat variety.
- **Marsh volume.** The volume stored in the marsh zones should be at least {{ v('wetland_marsh_volume_min_pct') }}
  of the permanent pool.

!!! info "Two open questions on the marsh rules"

    - **Marsh volume basis.** 9.08 p. 13 says {{ v('wetland_marsh_volume_min_pct') }} "of the permanent pool"; the
      sizing procedure, example and checklist (7412) say "of the WQv". The two differ whenever the pool is larger than
      the WQv. See the [contradictions register](../reference/contradictions.md) (C-027).
    - **Marsh balance basis.** p. 15 and the worked example measure the low/high marsh difference as a share of the
      **permanent pool** area; Step 7 of the procedure says a share of the **marsh** area. In the example the
      difference is 17.6% of the pool area but about 27% of the marsh area, so the choice matters. This page uses the
      permanent pool area (the rule as first stated and as used in the example) until the committee decides.

<figure markdown>
  ![Plan of a wetland colored by zone: a tan buffer zone around the outside, a pink detention zone, the semi-wet zone, light and dark green high and low marsh bands between winding berms, and blue shallow and deep pools in the middle.](../assets/images/detention/wetlands/topographic-zones.png){ loading=lazy }
  <figcaption>Figure 9.5-6. Topographic zones in an example wetland: buffer, detention, semi-wet (ED), high marsh (0-0.5 ft), low marsh (0.5-1.5 ft), shallow pool (1.5-3 ft) and deep pool (over 3 ft).</figcaption>
</figure>

### Microtopography and grading

- Make the normal low-flow path through the wetland at least {{ v('wetland_flow_path_ratio', 'value') }} times the
  shortest distance from inflow to outlet, measured at the pool elevation. <span class="em em-essential">Essential</span>
  Avoid dead ends and stagnant areas; make water meander through as much of the pool as possible.
- Extend all berms at least {{ v('dx_wetland_berm_height_ft') }} above the permanent pool. Give berms and depressions
  irregular, natural shapes.
- Berm side slopes below the CPv high water: no steeper than {{ v('dx_wetland_berm_slope_h', 'value') }}:1.
- Perimeter slopes between the pool and the CPv high water: no steeper than {{ v('basin_slope_below_cpv_h', 'value') }}:1.
- Check CPv velocities between berms (continuity equation or another method) so they stay below
  {{ v('dx_wetland_berm_velocity_fps') }}.
- **Check dams** of open-graded stone (free of fine sands, silts and gravels) can divide the wetland into cells, slow
  flow and increase residence time. Set the crest within {{ v('dx_wetland_check_dam_tolerance_ft') }} of the pool
  elevation and key the ends into the center of the adjacent berms.
- Near entry points, check dams and narrow points, make berms tall and wide enough that they are not often
  overtopped, which would erode them and short-circuit the flow path.
- **Interior access:** if equipment must reach the interior, raise some berms above the CPv high water and make them
  wide enough for the equipment, with a turnaround, bridge, boardwalk or crossing. The access route can double as a
  trail. Berms not used for access may sit below the CPv high water, in the semi-wet zone.
- **Safety bench:** around every deep pool, provide a bench 0 to {{ v('dx_wetland_bench_depth_ft') }} deep and at
  least {{ v('safety_bench_width_ft') }} wide. <span class="em em-target">Target</span>
- Show contours at {{ v('dx_wetland_contour_interval_ft') }} intervals on grading plans.
- Where a liner is needed, place topsoil or [soil quality restoration](../site-design/soil-quality-restoration.md) carefully in a layer
  over the liner outside the deep pool.
- Build microtopography with low-ground-pressure equipment (tracks preferred over tires) to avoid over-compaction.
  Roughen the surface, restore soil quality and prepare the seedbed outside the deep pool.

<figure markdown>
  ![Grading plan of a wetland showing winding green berms with blue flow arrows, gray check dams, a 6:1 perimeter slope, a maintenance path above the WQv elevation, an interior access turnaround, half-foot contours and a safety bench around a deeper pool near the outlet.](../assets/images/detention/wetlands/microtopography-details.png){ loading=lazy }
  <figcaption>Figure 9.5-7. Microtopography details: berms 1 ft above the pool with 4:1 side slopes, half-foot contours, optional check dams, a 6:1 perimeter, interior access and a safety bench (2 ft maximum depth, at least 10 ft wide) around the deeper pool.</figcaption>
</figure>

<figure markdown>
  ![Two cross-sections with exaggerated vertical scale. The upper one runs from a deep pool through a series of shallow pools and berms to a forebay. The lower inset shows the pool, a safety zone along its edge, an elevated berm and a lower berm.](../assets/images/detention/wetlands/wetland-cross-sections.jpg){ loading=lazy }
  <figcaption>Figure 9.5-8. Sample wetland cross-section and inset (vertical scale exaggerated). Consider raising berms above the CPv high water where they are used as equipment access paths.</figcaption>
</figure>

### Outlet structure

General outlet design (orifices, weirs, trash racks, water level control structures) is on
[Outlet structures](../components/outlets.md). Wetland-specific requirements:

- **Subsurface withdrawal.** Draw normal flow from below the pool surface. The peak flow of the WQv event should
  pass through this stage. An in-line water level control structure (stop logs) can do this and also control the
  pool. <span class="em em-essential">Essential</span>
- **Extended detention.** A perforated riser or orifice restricts outflow so the CPv drains over at least
  {{ v('cpv_drawdown_min_hr') }}. <span class="em em-essential">Essential</span> One subsurface outlet can often
  provide extended detention for both the WQv and the CPv.
- **Pool drawdown.** Allow the pool to be drawn down at least {{ v('dx_wetland_drawdown_ft') }} for establishment and
  maintenance. Use a knife valve or in-line water level control structure on drawdown pipes. A gate valve is not
  recommended; debris affects it most. <span class="em em-target">Target</span>
- **Higher stages.** Orifices, pipes, weirs and spillways above the CPv high water limit larger storms to
  pre-development rates (or the local standard), and pass flows without erosion near inlets and spillways.
  <span class="em em-target">Target</span>
- **Grates.** Protect the tops of larger intakes and pipe openings below the pool with a grate, to collect debris and
  keep people out. Use openings of at least {{ v('dx_grate_opening_min_in') }} so leaves and floating plants do not
  clog them. <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** Subsurface withdrawal also keeps the outlet working under ice: the intake stays
  below the frozen surface. Check that stop logs, valves and small orifices cannot freeze shut, and that the overflow
  stage still works if the low stage is iced over.</span>

<figure markdown>
  ![Cross-section of a staged outlet. A perforated riser below the pool connects to a water level control structure, which feeds a main outlet structure with openings at the 1-year and 10-year high water levels and an outlet pipe at the bottom. A legend lists seven stages from the first-stage riser to an emergency spillway set at least 1.5 feet below the dam crest.](../assets/images/detention/wetlands/multi-stage-outlet.png){ loading=lazy }
  <figcaption>Figure 9.5-9. Example multi-stage outlet (adapted in 9.08 from the Walnut Creek Watershed Master Plan). Stages: perforated riser below the surface; water level control structure; main outlet structure; 2nd stage above the 1-year high water; 3rd stage above the 10-year; outlet pipe (likely controls the 50- to 100-year); emergency spillway at least {{ v('aux_spillway_below_crest_ft') }} below the dam crest.</figcaption>
</figure>

### Outfall, dam and auxiliary spillway

These rules are shared by all detention basins and are stated once on the component pages:

- [Outfalls and energy dissipation](../components/outfalls.md): stable location, erosion protection, outfalls to
  streams, velocity checks. <span class="em em-essential">Essential</span>
- [Embankments, spillways and dam safety](../components/embankments.md): clay fill or a key trench, crest width and
  side slopes, {{ v('dam_freeboard_ft') }} freeboard, auxiliary spillway {{ v('aux_spillway_below_crest_ft') }} below
  the crest, seepage control along outlet pipes, and the DNR dam permit check. <span class="em em-essential">Essential</span>

### Maintenance access

- Provide a maintenance path around the perimeter, with access to forebays, pretreatment, safety benches,
  spillways, outlet structures and pipe outfalls. <span class="em em-essential">Essential</span>
- Make the path at least {{ v('access_path_width_ft') }} wide with a cross slope of no more than
  {{ v('access_path_cross_slope_max_pct') }} (5% preferred). Keep it clear of trees and woody plants; a mowed or
  paved path can double as a fire break. Build it to carry maintenance equipment. Shared-use paths and trails can
  serve as maintenance access.
- Connect the path to a public or private road, entirely on property owned by the party responsible for
  maintenance or within a recorded easement.
- Turnarounds, low-head crossings (which can be built into check dams), culverts, bridges or boardwalks may be needed
  to reach some areas.
- <span class="cr">:material-snowflake: **Winter:** Do not use the maintenance path or the buffer as a snow storage area unless the
  meltwater drains to the forebay.</span>

More detail: [Maintenance and ownership](../planning/principles/maintenance.md).

### Safety

- Design all embankments and spillways to State of Iowa dam safety guidelines (see
  [Embankments, spillways and dam safety](../components/embankments.md)). <span class="em em-essential">Essential</span>
- The safety bench around deep pools removes sudden drop-offs into deep water. <span class="em em-essential">Essential</span>
- Put a grate or trash rack on the larger openings of the multi-stage outlet to keep small children out.
  <span class="em em-essential">Essential</span>
- Pipe outfalls taller than {{ v('sh_outfall_rail_height_in') }} may need a fence or railing.
  <span class="em em-essential">Essential</span>
- Fencing is not generally desirable, but the local review authority may require it. <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** Ice over a wetland is thin and uneven, especially near inlets, outlets and deep
  pools. Consider "thin ice" signs where the public has access.</span>

See [Safety and access](../planning/principles/safety.md).

## Sizing

Size the wetland for the volumes left after [site design credits](../site-design/index.md); the [calculator](../tools/bmp-calculator.md) shows both.

The procedure assumes the wetland provides extended detention of the CPv, which also controls the WQv event, so no
separate WQv outlet is needed. It also assumes evapotranspiration is **not** counted toward the Rev; if it is, see
[Water balance](../components/water-balance.md). Methods shared with other basins are linked rather than repeated.

**Procedure**

1. **Check feasibility.** Use [When to use it](#when-to-use-it).
2. **Confirm permits and local criteria.** State and federal permits (NPDES, Joint Permit), special site conditions,
   and local requirements. Some jurisdictions require the WQv to be infiltrated, which may rule out a wetland for the
   WQv. Dam safety is checked in step 8.
3. **Compute runoff volumes and allowable release rates.**
    1. **WQv:** see [Water quality volume](../hydrology/water-quality-volume.md). Open space with less than
       {{ v('sqr_min_depth_in') }} of [soil quality restoration](../site-design/soil-quality-restoration.md) counts as
       {{ v('unrestored_open_space_impervious_pct') }} impervious. If any WQv is held as extended detention, also
       find the WQv peak with the adjusted curve number.
    2. **CPv and larger storms:** build [TR-55](../hydrology/curve-number-tr55.md) models for natural, existing and
       proposed conditions. Estimate the CPv release rate and storage with the small-storm method on
       [Estimating detention storage](storage-estimating.md).
    3. **Overbank and extreme flood:** find allowable release rates ([Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md))
       and estimate the storage for each storm, with a {{ v('detention_storage_fs') }} safety factor.
4. **Size pretreatment.** {{ v('pretreat_forebay_pct_wqv') }} of the WQv at each inflow, in forebays no more than
   {{ v('forebay_max_depth_ft') }} deep. Subtract it from the WQv the wetland must hold.
5. **Rough out the stage-storage.** Pick a pool elevation. Find the area that holds the estimated CPv storage at a
   {{ v('max_depth_cpv_pref_ft') }} depth, then work inward at {{ v('basin_slope_below_cpv_h', 'value') }}:1 to get a
   first pool area. Project upward at no steeper than {{ v('dx_wetland_berm_slope_h', 'value') }}:1 above the CPv
   level. Berms will take up some of the pool area.
6. **Route and size the outlet, "from the bottom up".** See [Storage routing](../components/storage-routing.md) and
   [Outlet structures](../components/outlets.md).
    1. Size the primary outfall pipe for the 100-year allowable rate at the target high water.
    2. Size the CPv orifice or riser. For an orifice **upstream of a stop log or weir that sets the pool** (a submerged
       orifice), measure the head from the pool surface, not from the orifice center. Otherwise measure the head to
       the orifice centroid.
    3. Set a second stage above the CPv high water; adjust it for the 10-year storm.
    4. Set upper stages above the 10-year high water. Adjust the outfall pipe (often called "Culvert A" in software)
       for the 100-year storm, then adjust the upper stages for the storms in between (the 25- and 50-year often need
       this last step).
    5. Iterate until all release rates and the depth limits in
       [Water level rise above the permanent pool](#water-level-rise-above-the-permanent-pool) are met.
7. **Lay out the wetland.** Enlarge the pool outline 20-30% to allow for berms. Place forebays near maintenance paths.
   Lay out berms and interior access. Draw the deep and shallow pool zones (usually near the outlet) with safety
   benches. Grade the marsh zones and check the zone limits in [Depth zones](#depth-zones). Fill in the
   stage-storage table in the design checklist.
8. **Check dam safety.** Use the height and the total and permanent storage to check whether a DNR permit is needed.
   See [Dam safety permits](../components/embankments.md#dam-safety-permits).
9. **Re-route with the final grading.** Confirm release rates and high water levels; adjust as needed.
10. **Check outlet and spillway velocities** for the 100-year storm (V = Q/A) and add protection as needed. See
    [Outfalls](../components/outfalls.md).
11. **Complete the design checklist** and keep the calculation report matched to the final plans.

<figure markdown>
  ![Cross-section through a wetland edge and outlet structure. Water levels are marked for the normal pool and the 1-year, 10-year and 100-year high water, about 2, 3 and 5 feet above the pool.](../assets/images/detention/wetlands/rise-above-pool.png){ loading=lazy }
  <figcaption>Figure 9.5-10. Preferred rise above the permanent pool: about {{ v('max_depth_cpv_pref_ft') }} for the 1-year (CPv), {{ v('max_depth_10yr_pref_ft') }} for the 10-year and {{ v('max_depth_100yr_pref_ft') }} for the 100-year storm.</figcaption>
</figure>

??? example "Worked example: 80-acre watershed in south central Iowa"

    A stormwater wetland manages runoff from 80 ac in a south central Iowa community. The example assumes the site is
    feasible, outside regulated flood plains, with no jurisdictional wetlands or threatened and endangered species
    habitat. Local rules: wetlands may treat the WQv; CPv released over at least {{ v('cpv_drawdown_min_hr') }};
    larger storms limited to the lesser of the same-storm natural (meadow) peak and the existing 5-year peak.

    **Watershed**

    | Land use | Area | HSG | Impervious | SQR depth |
    | --- | --- | --- | --- | --- |
    | Commercial | 20 ac | B | 73% | 4 in |
    | Multi-family | 15 ac | B | 65% | less than 4 in |
    | Single-family (includes the wetland) | 45 ac | B | 43% | 8 in |

    Existing condition: row crop, contoured with crop residue, good, HSG B (CN 74). The example includes the "less than
    4 in" and "4 in" SQR cases only to show the calculation; less than 8 in of SQR is not encouraged.

    **Step 3a. WQv**

    | Land use | Area | Impervious | Open space with less than 4 in SQR | Adjusted impervious | Effective impervious |
    | --- | --- | --- | --- | --- | --- |
    | Commercial | 20 ac | 73% | 0% | 73.0% | 14.600 ac |
    | Multi-family | 15 ac | 65% | 35% | 82.5% | 12.375 ac |
    | Single-family | 45 ac | 43% | 0% | 43.0% | 19.350 ac |
    | **Total** | **80 ac** | | | **57.9%** | **46.325 ac** |

    Rv = 0.05 + 0.009 × 57.9 = 0.571; runoff = 0.571 × 1.25 in = 0.714 in; **WQv = 207,330 cf** (the TR-55 model with
    the adjusted CN of 94 gives 205,912 cf and a 60.7 cfs peak; not needed here because no WQv extended detention is
    used).

    **Step 3b-c. Runoff, allowable release and storage estimate**

    Tc: natural 94.8 min (NRCS lag, L = 3,675 ft, slope 3%, CN 58); existing 37.9 min; developed 22.1 min. Developed
    CN 83 (weighted from 90.17, 91.35 and 76.91); natural CN 58. Rainfall depths as printed in 9.08 for "Region 8"
    (south central Iowa).

    | Storm | Rainfall | Natural peak | Existing peak | Developed volume | Allowable release |
    | --- | --- | --- | --- | --- | --- |
    | CPv (1-yr) | 2.77 in | 3.1 cfs | | 364,000 cf | 3.2 cfs (24-hr ED) |
    | 2-yr | 3.20 in | 6.3 cfs | 59.4 cfs | 463,000 cf | 6.3 cfs |
    | 5-yr | 3.99 in | 15.1 cfs | 94.8 cfs | 655,000 cf | 15.1 cfs |
    | 10-yr | 4.74 in | 26.4 cfs | | 846,000 cf | 26.4 cfs |
    | 25-yr | 5.90 in | 48.1 cfs | | 1,150,000 cf | 48.1 cfs |
    | 50-yr | 6.90 in | 69.9 cfs | | 1,420,000 cf | 69.9 cfs |
    | 100-yr | 7.98 in | 95.4 cfs | | 1,710,000 cf | 94.8 cfs (existing 5-yr governs) |

    CPv: runoff 364,000 cf = 1.25 in over 80 ac; developed CPv peak 106 cfs; qu = 106 × (640 / 80) / 1.25 = 678
    csm/in; qo/qi = 0.03; qo = 3.2 cfs; Vs/Vr = 0.683 − 1.43(0.03) + 1.64(0.03)² − 0.804(0.03)³ = 0.6416;
    Vs = 233,500 cf. Repeating for each storm with a {{ v('detention_storage_fs') }} safety factor gives estimated
    storage of 268,600 cf (CPv), 534,000 cf (10-yr) and 911,100 cf (100-yr).

    **Step 4. Pretreatment**

    - 1 ac of single-family drains as sheet flow through a filter strip: width = 43,560 sf / 75 ft = 581 ft, length 25
      ft (slope over 2%). WQv for that acre = 1,983 cf, so the strip provides 198 cf (10%).
    - Forebays: 207,346 × 10% − 198 = **20,537 cf**, split between two inflow pipes: at least 10,269 cf each (built:
      10,300 and 10,400 cf).
    - WQv left for the wetland: 207,346 − 198 − 20,537 = **186,611 cf**.

    **Steps 5-6. Stage-storage and outlet**

    Pool at elevation 100. Preliminary storage 290,000 cf at +2 ft, 465,000 cf at +3 ft, 882,500 cf at +5 ft.

    - 100-year outfall pipe: flowline 93.0, head = 105.0 − 93.0 − 1.5 = 10.5 ft;
      A = 94.8 / (0.6 × √(2 × 32.2 × 10.5)) = 6.1 sf, so start with a 36 in pipe (7.07 sf).
    - CPv orifice behind stop logs (submerged): head = 102.0 − 100.0 = 2.0 ft;
      A = 3.2 / (0.6 × √(2 × 32.2 × 2.0)) = 0.469 sf; d = 9.3 in, so try 9 in.
    - Stages after iteration (final design): 9 in orifice (invert 99.625, modeled with its center at the pool), 4 ft
      rectangular weir at 102.0, 16 ft rectangular weir at 104.0, 33 in outfall pipe at 93.0. Emergency spillway
      (30 ft broad-crested) at 105.5, above the 100-year high water; dam crest at 107.2.

    **Step 7. Layout check**

    | Check | Result | Limit |
    | --- | --- | --- |
    | Forebay capacity | 101.8% of required | ≥ 100% |
    | Marsh volume | 31.9% of WQv | ≥ {{ v('wetland_marsh_volume_min_pct') }} |
    | Low marsh / high marsh area | 41.8% / 24.2% of pool | difference ≤ {{ v('dx_wetland_marsh_balance_pct') }}: 17.6% OK |
    | Deep pool area | 24.6% of pool | ≤ {{ v('wetland_deep_pool_max_pct') }} |
    | Shallow + deep pool area | 34.1% of pool | ≤ {{ v('dx_wetland_pool_zones_max_pct') }} |
    | Pool and marsh storage | 297,900 cf = 159.7% of the 186,600 cf WQv | ≥ 100% |

    **Step 8. Dam permit check:** total storage 1,828,000 cf (42.0 ac-ft) and permanent storage 319,000 cf (7.3
    ac-ft, both including forebays); dam under 5 ft high (mostly excavated); 80 ac watershed. No threshold set is fully
    met, so no DNR dam permit is needed, even within a city (the city test also needs a 10 ft dam). A taller dam or
    more storage could change that.

    **Step 9. Final routing**

    | Storm | Allowed | Out | High water | Rise above pool |
    | --- | --- | --- | --- | --- |
    | CPv | 3.2 cfs | 2.8 cfs | 101.76 | 1.76 ft |
    | 2-yr | 6.3 cfs | | 102.17 | 2.17 ft |
    | 5-yr | 15.1 cfs | 10.3 cfs | 102.64 | 2.64 ft |
    | 10-yr | 26.4 cfs | 19.0 cfs | 103.10 | 3.10 ft |
    | 25-yr | 48.1 cfs | 35.7 cfs | 103.78 | 3.78 ft |
    | 50-yr | 69.9 cfs | 61.3 cfs | 104.32 | 4.32 ft |
    | 100-yr | 94.8 cfs | 89.2 cfs | 104.88 | 4.88 ft |

    Final storage was close to the estimates (252,800 cf for the CPv vs 268,600 cf estimated; 931,100 cf for the
    100-year vs 911,100 cf). The CPv peak outflow comes 401 minutes (6.7 hours) after the peak inflow and is 97.4%
    lower; the 100-year peak is 81.9% lower. All rises are within the allowable limits; the 10-year rise (3.10 ft) is just over the
    preferred {{ v('max_depth_10yr_pref_ft') }}.

    **Step 10. Velocity:** 100-year flow in the 33 in pipe: V = 89.2 / 5.93 = 15.0 fps. Acceptable into a storm sewer.
    Discharging to the ground surface, the velocity should not exceed {{ v('outfall_velocity_surface_max_fps') }}
    (larger pipe, orifice plate, or a downstream structure), with protection sized per
    [Outfalls](../components/outfalls.md). The spillway is above the 100-year high water, so no spillway velocity
    check is needed.

    <figure markdown>
      ![Colored grading plan of the example wetland: a pretreatment buffer at the top, a pretreatment forebay, berms, check dam, high and low marsh, shallow and deep pools, the CPv outlet, inlet structure and in-line control structure, the principal spillway, an emergency spillway and the outfall.](../assets/images/detention/wetlands/design-example-plan.png){ loading=lazy }
      <figcaption>Figure 9.5-11. Design example layout. Check velocity at the emergency spillway, and at the outfall if it discharges to the surface.</figcaption>
    </figure>

!!! warning "Correction"

    - **Step 6E-F of the example:** 9.08 says adding the upper weir and spillway "yields an outflow rate of 108.19 cfs
      during the **10-year** event (> 94.8 cfs, NOT OK)". 94.8 cfs is the **100-year** allowable rate, and the next
      step resizes the outfall pipe for the 100-year storm. It should read "during the 100-year event".
    - **Step 4:** the total WQv is given as 207,330 cf in Step 3 and 207,346 cf in Step 4 (rounding). Both round to
      the same design.
    - **Old cross-references:** 9.08 refers to "Chapter 2", "Chapter 3, Section 6", "8.1.D", "Section 8.1.E",
      "Chapter 5, Section 8" (for SQR), "Chapter 9, Section 4 / Table C9-S4-1" and "see Chapter 7" (dam safety). On
      this page they link to the current pages instead (C-112).
    - **Checklist:** 9.08 reproduces the IDALS checklist as images (pp. 59-66). It is replaced by the
      [Design checklist](#design-checklist) below and [Design review checklists](../plans/checklists.md) (C-116).

!!! note cr "Additional guidance"
    The "Region 8" rainfall depths in the example have no source and do not match the region names now used on
    [Iowa design rainfall](../hydrology/rainfall.md) (C-052). Replace them with a cited table and region once that page
    is final.

## Vegetation and materials

Establishing and keeping the right vegetation is one of the most important factors in long-term performance.
Structure bidding so that qualified, experienced contractors install **and establish** the native vegetation.

**Landscaping plan.** At a minimum, show: the landscaping zones (low marsh, high marsh, semi-wet, detention and
buffer), the plant species for each, a planting plan with the limits of each seed mix and plant location, the sequence
for preparing the wetland bed (including soil amendments), and the plant sources. Include habitat features for
wildlife and waterfowl. Plant lists: [Native landscaping and vegetation](../planning/vegetation.md).

- Place plugs in the high marsh zone of the permanent pool, where mowing will not reach them. If plugs are used above
  the pool, restrict mowing around them (trim instead), mark them with durable flags, and make sure the maintenance
  party can follow this.
- Plant plugs a season after permanent seeding to help hide them from feeding animals. Goose fences can protect new
  plantings.
- Do not plant woody vegetation on the dam, or let it grow within {{ v('no_woody_veg_from_toe_ft') }} of the
  embankment toe or the principal and emergency spillway structures (root damage).
- Preserve existing healthy native trees in the buffer during construction. Forest or savanna conservation areas next
  to the wetland are desirable.
- To discourage resident geese, plant mostly taller vegetation in the buffer: trees, shrubs and native plants.
- Over-compacted soils may need planting pits backfilled with looser topsoil for trees and shrubs.
- Nurseries need time to grow native plants in quantity; allow for this in schedules.
- Plan firebreaks along neighboring properties and large native areas if burning is planned: cool-season seed mixes,
  alfalfa (may need replanting after a few years), mowed turf or paved trails.
- Use temporary seed and mulch if construction ends outside the permanent seeding windows.
- An in-line water level control structure lets the pool be raised slowly during seed establishment or lowered for
  planting.
- <span class="cr">:material-snowflake: **Winter:** Where the drainage area is salted, use salt-tolerant species in the forebay, the
  semi-wet zone and along inflow channels, where chloride-laden meltwater arrives first. Chloride does not settle or
  break down; it can build up in the pool and favor cattails and other invasive plants. Reduce salt at the source; see
  [Winter operations and low-salt design](../planning/principles/winter.md).</span>

<figure markdown>
  ![Plan of a wetland colored by landscaping zone: buffer zone around the outside, detention zone, semi-wet zone, high and low marsh bands, shallow pool, deep pool and habitat features.](../assets/images/detention/wetlands/landscaping-zones.png){ loading=lazy }
  <figcaption>Figure 9.5-12. Landscaping zones: buffer, detention, semi-wet (ED), high marsh, low marsh, shallow and deep pools, and habitat features.</figcaption>
</figure>

## Construction

General requirements (SWPPP and NPDES General Permit No. 2 when one acre or more is disturbed, perimeter and interior
erosion and sediment controls, observation, walk-through, acceptance and the Notice of Discontinuation) are on
[Construction and protection](../planning/principles/construction.md). Items specific to wetlands:

**Sequencing**

1. **Demolition and clearing.** Follow any permit limits on the timing of tree removal (endangered species habitat).
2. **Topsoil stripping and stockpiling.** Skip if grading stays within the topsoil.
3. **Rough grading** to within {{ v('sh_rough_grade_tolerance_in') }} of the elevations needed for the liner,
   microtopography and topsoil.
4. **Storm structures and pipes.** Install the outlet structures early so water levels can be controlled, keeping
   the site drier while the liner and microtopography are built. Connect pipes that bring runoff to the wetland as late
   as possible. After utilities are in, a skimmer or perforated riser on the outlet can hold back suspended sediment
   until the pool fills.
5. **Liner** (if needed). The contract documents define the liner type and installation.
6. **Finish grading (microtopography)**, usually with smaller equipment. Do not disturb the liner.
7. **Check dams and habitat features** (fish habitat structures, anchored logs).
8. **Soil quality restoration.** Loosely place topsoil outside the deep pool, free of rocks and debris; a depth of at
   least {{ v('sqr_target_depth_in') }} is strongly recommended. Use compost if topsoil is short. Do not move or place wet topsoil.
9. **Surface roughening** on the contour.
10. **Landscaping:** seedbed preparation, temporary and permanent seeding, plugs, shrubs and trees.
11. **Staged filling.** Raise the water in steps as the lower marsh plants establish. Wait at least
    {{ v('dx_staged_fill_wait_weeks') }} after the high marsh vegetation starts before raising the pool to its final
    elevation.
12. **Establishment period.** A separate establishment and maintenance contract for {{ v('sh_establishment_years') }}
    after construction is recommended. See [Operation and maintenance](#operation-and-maintenance).

**Observation** (by the owner's representative, frequently), in addition to the general list:

- Compaction test results for rough grading and around storm structures and pipes.
- Seepage protection along outlet pipes is observed directly while it is built (see
  [Embankments](../components/embankments.md#seepage-control-along-pipes)).
- The liner is built as specified, with test results.
- Finished grading creates the planned microtopography.
- Check dam and habitat feature construction, and the stone gradation.
- SQR, roughening and seedbed preparation are done before seeding; seed, plugs and plants match the contract; seeding
  rates and dates are met.
- Stop logs, valves or other controls are operated for staged filling, and the final pool elevation matches the design.
- The observer attends establishment and maintenance visits to verify the work.

**As-built records** (at least):

- Rim and flowline elevations of all structures and pipes.
- The final pool elevation set by stop logs or other controls.
- A topographic survey showing the required storage and microtopography were built.
- Check dam and grade control footprints, crest widths and elevations.
- Top elevation and width of the dam crest and the auxiliary spillway.
- Confirmation that required trees and shrubs were installed.

## Operation and maintenance

**Responsibility:** name the party responsible for routine and long-term maintenance during design. Without it,
invasive growth, storage loss, erosion and outlet failures follow.

**Establishment period ({{ v('sh_establishment_years') }} or more).** A more intensive program establishes the
desired vegetation and keeps out invasive species (especially cattails and volunteer woody plants). Use crews with
experience in native vegetation ({{ v('sh_establishment_crew_experience_yr') }} or more preferred), typically
{{ v('sh_establishment_trips_per_year') }} visits. The contract should list the month and year of each activity. The
full year-by-year task list (cutting heights, herbicide spot treatment, reseeding, mulching, tree care) is on
[Maintenance and ownership](../planning/principles/maintenance.md). Wetland-specific points:

- Year 1: cut native seeding areas no lower than {{ v('sh_cut_height_year1_in') }}, at least
  {{ v('sh_native_mowing_per_year') }}, before weeds set seed.
- Years 2 and 3: cut no lower than {{ v('sh_cut_height_years2_3_in') }} where weeds are more than a quarter of the
  plants. Remove cuttings longer than {{ v('sh_cuttings_length_in') }} that fall within
  {{ v('sh_cuttings_water_distance_ft') }} of the water. Add controlled burns starting in year 3 where allowed.
  Check firebreaks.

**Routine and long-term maintenance**

| Activity | Schedule |
| --- | --- |
| Look for sediment buildup, flow channelization, erosion and streambank instability. Check the outfall for erosion, seepage or tunneling along the pipe. | At least annually and after rains of {{ v('sh_inspect_rain_trigger_in') }} or more. |
| Inspect forebays and other pretreatment. | At least {{ v('dx_inspect_pretreat_per_year') }}. |
| Remove sediment from forebays. | When {{ v('forebay_cleanout_pct_full') }} full, or at least every {{ v('forebay_cleanout_years') }}. |
| Inspect inlets and outlets; clean out debris. | At least {{ v('dx_inspect_inlets_per_year') }} and after rains of {{ v('sh_inspect_rain_trigger_in') }} or more. |
| Monitor vegetation; replant as needed. | Annually after establishment. |
| Annual inspection: depth zones and microtopography stable; invasive plants (remove where possible); damage to the embankment, inlets and outlets (repair); signs of oil (remove). | Annually. |
| Repair undercut or eroded areas. | When observed. |
| Mow or burn native vegetation areas; remove dead vegetation. | Annually. |
| Remove sediment from the wetland. | When about {{ v('dx_wetland_sediment_loss_pct') }} of the pool and marsh volume is lost, plants are choked with sediment, or the wetland becomes eutrophic. Typically every {{ v('dx_wetland_sediment_interval_yr') }}. |
| <span class="cr">:material-snowflake: **Late fall:** clear inlets, grates and the outlet of leaves; check stop logs and valves; mark the forebay and outlet so plow crews keep snow away.</span> | Before the first snow. |
| <span class="cr">:material-snowflake: **Spring:** check the forebay for winter sand; look for ice damage to berms, check dams and outlet grates; note salt-burned or dead plants near inflows.</span> | After snowmelt. |

**Sediment disposal**

- Sediment from wetlands that do not receive runoff from contaminated (hotspot) areas is not considered toxic or
  hazardous. It can be land-applied or taken to a permitted landfill. Testing may be needed where contaminated areas
  drain to the wetland. Sediment removed during construction goes as the SWPPP directs.
- PFAS guidance is evolving; see [Maintenance and ownership](../planning/principles/maintenance.md).

!!! note cr "Additional guidance"
    9.08 mentions geese but not mosquitoes, algae or chloride monitoring. The committee may want brief guidance on
    mosquito control (keep water moving, avoid isolated stagnant pockets, encourage predators), and on monitoring
    chloride in wetlands that receive heavily salted runoff.

## Signage

Signs can explain the wetland's purpose to the public, and tell maintenance staff to avoid discouraged practices
such as frequent mowing and broad herbicide spraying. See [Design principles](../planning/principles/index.md).

## Cost

9.08 has no cost information, except that grading costs rise on steep sites. Cost data is planned; see
[Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **WQv:** the permanent pool volume, up to the WQv of the area it serves, plus the pretreatment volume.
  <span class="em em-essential">Essential</span> In retrofits, up to {{ v('dx_wetland_wqv_ed_max_pct') }} of the WQv
  as extended detention.
- **CPv:** met by extended detention of the {{ v('cpv_storm_return_yr') }}-year storm over at least
  {{ v('cpv_drawdown_min_hr') }}. <span class="em em-essential">Essential</span>
- **Overbank and extreme flood:** met where routing shows release rates at or below the allowable rates.
  <span class="em em-target">Target</span>
- **Rev:** not credited unless a [water balance](../components/water-balance.md) shows the losses.
- **Pollutant removal:** removal is highest in the growing season and lowest in winter. For performance data, see
  the International Stormwater BMP Database and the Center for Watershed Protection's National Pollutant Removal
  Performance Database.

See also [Credits for site design](../hydrology/credits.md).

## Design checklist

Regenerated from the tagged criteria above. Use it to review plans. The IDALS spreadsheet checklist (7412) remains
available from [Design review checklists](../plans/checklists.md).

**Essential**

- [ ] Permanent pool volume at least the WQv (less pretreatment volume); WQv extended detention only in retrofits, no more than {{ v('dx_wetland_wqv_ed_max_pct') }} of the WQv.
- [ ] CPv held as extended detention and released over at least {{ v('cpv_drawdown_min_hr') }}.
- [ ] Buffer of at least {{ v('dx_basin_buffer_ft') }} from the 100-year high water and embankment toe; setbacks to buildings, property lines, septic systems and wells measured beyond it.
- [ ] Wetland, embankment and outlet located clear of stream migration and incision; buffer outside the 4:1 line from the streambank toe.
- [ ] Forebay or equivalent pretreatment at every inflow, holding {{ v('pretreat_forebay_pct_wqv') }} of the WQv.
- [ ] Forebay physically separated, no more than {{ v('forebay_max_depth_ft') }} deep, with access, a depth marker or hard bottom, and non-erosive inflow and outflow.
- [ ] Microtopography and depth zones: deep pool no more than {{ v('wetland_deep_pool_max_pct') }} and shallow plus deep pools no more than {{ v('dx_wetland_pool_zones_max_pct') }} of the pool area; marsh areas balanced within {{ v('dx_wetland_marsh_balance_pct') }}; marsh volume at least {{ v('wetland_marsh_volume_min_pct') }}.
- [ ] Flow path at least {{ v('wetland_flow_path_ratio', 'value') }} times the straight-line distance.
- [ ] Subsurface withdrawal stage passes the WQv peak; ED stage drains the CPv over at least {{ v('cpv_drawdown_min_hr') }}.
- [ ] Dam contains the 100-year storm with {{ v('dam_freeboard_ft') }} freeboard; auxiliary spillway at one end, not on fill; seepage control on pipes ([Embankments](../components/embankments.md)).
- [ ] Stable outfall with erosion protection ([Outfalls](../components/outfalls.md)).
- [ ] Maintenance path at least {{ v('access_path_width_ft') }} wide, cross slope no more than {{ v('access_path_cross_slope_max_pct') }}, reaching all forebays, structures and outfalls, within the owner's property or an easement.
- [ ] Safety bench around deep pools; grate or trash rack on large outlet openings; railing considered at outfalls over {{ v('sh_outfall_rail_height_in') }}; embankments and spillways meet state dam safety guidelines.

**Target**

- [ ] Drainage area at least {{ v('wetland_min_drainage_area_ac') }} (or impervious cover over {{ v('dx_wetland_high_impervious_pct') }}).
- [ ] Larger storms controlled to allowable release rates.
- [ ] Rise above the pool within the preferred / allowable limits: CPv {{ v('max_depth_cpv_pref_ft') }} / {{ v('cpv_ponding_max_ft') }}; 10-year {{ v('max_depth_10yr_pref_ft') }} / {{ v('max_depth_10yr_allow_ft') }}; 100-year {{ v('max_depth_100yr_pref_ft') }} / {{ v('max_depth_100yr_allow_ft') }}.
- [ ] Deeper-water areas at least {{ v('dx_wetland_deeper_water_ft') }} deep.
- [ ] Multi-stage outlet; higher stages above the CPv high water.
- [ ] Pool can be drawn down {{ v('dx_wetland_drawdown_ft') }} with a knife valve or water level control structure (not a gate valve).
- [ ] Grates over intakes below the pool, openings at least {{ v('dx_grate_opening_min_in') }}.
- [ ] Safety bench at least {{ v('safety_bench_width_ft') }} wide and 0-{{ v('dx_wetland_bench_depth_ft') }} deep.
- [ ] Forebay dewatering method planned.
- [ ] Fencing only where the local authority requires it.

**Advisory** (avoid)

- [ ] No unnecessary impacts to prairie remnants, native vegetation or savanna woodland.
- [ ] No disturbance of existing, functional wetlands; permits checked early.

**Also check** (untagged in 9.08)

- [ ] Berms at least {{ v('dx_wetland_berm_height_ft') }} above the pool, side slopes {{ v('dx_wetland_berm_slope_h', 'value') }}:1 or flatter; perimeter {{ v('basin_slope_below_cpv_h', 'value') }}:1 or flatter up to the CPv high water; CPv velocity between berms under {{ v('dx_wetland_berm_velocity_fps') }}.
- [ ] Spillway and outlet velocities under {{ v('dx_spillway_velocity_max_fps') }} to the 100-year storm; armoring if the spillway overflows in the {{ v('dx_spillway_armor_storm_yr') }} storm.
- [ ] Groundwater separation of {{ v('gw_separation_ft') }} over aquifers or with hotspots; liner in karst or permeable soils.
- [ ] Landscaping plan with zones, species, sources and bed preparation; no woody plants within {{ v('no_woody_veg_from_toe_ft') }} of the embankment toe.
- [ ] Grading plan contours at {{ v('dx_wetland_contour_interval_ft') }}.

<div class="cr" markdown>

**Winter**

- [ ] Snow storage kept out of the forebay, marsh and buffer, or its meltwater routed through the forebay.
- [ ] Salt-tolerant plants where salted meltwater enters.
- [ ] Outlet low stage and overflow cannot freeze shut together.
- [ ] Spring inspection after snowmelt in the maintenance plan.

</div>

??? info "How this checklist differs from the 9.08 appendix"

    9.08 reproduces the IDALS wetland checklist (7412) as images. That checklist is a calculation workbook (stage-storage,
    zone percentages, release rates), and measures marsh volume against the WQv rather than the permanent pool (C-027).
    This list follows the tagged text of 9.08. The winter items are new.

## References

- Center for Watershed Protection. *National Pollutant Removal Performance Database*, Version 3. September 2007.
- Center for Watershed Protection. *Urban Subwatershed Restoration Manual Series: Urban Stormwater Retrofit Practices*,
  Version 1.0. August 2007.
- Federal Emergency Management Agency. *Technical Manual: Conduits through Embankment Dams.* September 2005.
- Iowa Department of Agriculture and Land Stewardship. *CREP Engineering Information: Wetland and Site Design
  Guidelines.* Revised October 2013.
- Iowa Department of Natural Resources. *Technical Bulletin No. 16: Design Criteria and Guidelines for Iowa Dams.*
  December 1990.
- Iowa Department of Natural Resources. *Do I Need a Flood Plain Permit? Earth Embankment Dams.* Form 542-1014.
  February 2017.
- Iowa Department of Natural Resources. *Iowa Stormwater Management Manual*, Chapter 8 "Storm Water Wetlands",
  October 2009 (superseded by 9.08).
- International Stormwater BMP Database. <https://bmpdatabase.org>
- Strecker, E.W., et al. 1990. (Cited in 9.08 for seasonal pollutant removal.)
- U.S. Department of Agriculture, Natural Resources Conservation Service. *Conservation Practice Standard: Wetland
  Creation*, Code 658. September 2015.
- U.S. Department of Agriculture, Natural Resources Conservation Service. *Conservation Practice Standard: Wetland
  Wildlife Habitat Management*, Code 644. February 2008.

9.08 thanks Steve Jones, Ph.D. (formerly of Iowa State University) and Wayne Petersen (formerly of the Iowa Department
of Agriculture and Land Stewardship) for their contributions to this topic.
