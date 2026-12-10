---
title: Wet ponds
description: Detention ponds with a permanent pool that treat the water quality volume, provide extended detention and flood control, and can be an amenity for fishing, wildlife and recreation.
---

# Wet ponds

A wet pond (wet detention pond) keeps a permanent pool of water. Runoff settles and is treated in the pool, and the
space above the pool stores runoff from larger storms and releases it slowly. Wet ponds have long been used as
landscape features and for flood control. Designed well, they also improve water quality, provide habitat and give
people a place to fish, watch birds or walk, often without realizing the pond is a stormwater practice. They serve the
"triple bottom line": social, environmental and financial benefits. Planning, design, construction and upkeep may
involve several disciplines.

To keep its pool, a pond needs a watershed large enough to fill and sustain it.

This page covers what is specific to wet ponds. Layout items that are the same as for dry basins (setbacks, forebays,
dam, outfalls, maintenance path, construction sequence and native plant establishment) are on
[Dry and extended dry detention](dry-detention.md) and linked from here.

<figure markdown>
  ![Three-dimensional illustration of a wet pond: a large blue permanent pool with a light ring of shallow safety bench around the edge, a path along one side, grassy slopes, and an outlet structure in the dam at the narrow end.](../assets/images/detention/wet-ponds/perspective.png){ loading=lazy }
  <figcaption>Figure 9.4-1. A wet detention pond.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Storage](index.md), with water quality treatment in the permanent pool. Amenity, habitat and recreation. |
    | **Unified Sizing Criteria** | WQv (permanent pool at least {{ v('pond_pool_wqv_multiple', 'value') }} × WQv), CPv (extended detention above the pool), Qp and Qf. Not Rev, unless evaporation is counted with a water balance. |
    | **Typical uses** | Parks and open space where a permanent pool is wanted; regional or development-scale detention; fishing ponds. |
    | **Site limits** | Drainage area at least {{ v('pond_min_drainage_area_ac') }}; watershed at least {{ v('pond_watershed_ratio_min', 'value') }} times the pond area ({{ v('db_pond_watershed_ratio_pref', 'value') }} preferred); soils, liner or groundwater that hold the pool. Room: often {{ v('db_pond_storage_pct_da') }} of the drainage area. |
    | **Relative cost** | Not stated in 9.11. See [Cost](#cost). |
    | **Maintenance effort** | Moderate. Establishment of edge plantings, inspections, forebay cleanout every few years, and pond dredging about every {{ v('db_pond_dredge_interval_yr') }}. |
    | **Winter performance** | <span class="cr">Deep water keeps an unfrozen refuge for fish. Road salt runoff can build a dense, salty bottom layer that stops spring mixing and harms fish and water quality. Ice and snow on the pond are a safety hazard.</span> |

## When to use it

### Meeting the Unified Sizing Criteria

- **Recharge volume (Rev):** a wet pond does not reduce runoff volume, so pair it with other practices for Rev.
  <span class="em em-advisory">Advisory</span> If evaporation from the pond is counted toward Rev, use
  [Water balance](../components/water-balance.md).
- **Water quality volume (WQv):** wet ponds improve water quality through settling and biological processes. Provide
  a permanent pool (dead storage) of at least {{ v('pond_pool_wqv_multiple', 'value') }} times the WQv.
  <span class="em em-essential">Essential</span>
    - Some local jurisdictions require the WQv to be met with infiltration practices. There a wet pond cannot be used
      for the WQv. <span class="em em-advisory">Advisory</span>
- **Channel protection volume (CPv):** a multi-stage outlet releases the CPv slowly. The peak is often cut by
  {{ v('db_cpv_peak_reduction_pct') }} or more. <span class="em em-essential">Essential</span>
- **Overbank and extreme flood protection (Qp and Qf):** wet ponds usually have enough surface area to limit outflow to
  the allowable rates, which bring peak outflow down to natural rates (before pioneer settlement) unless the local
  jurisdiction sets another standard. 2-year storm: <span class="em em-essential">Essential</span> 5-year through 100-year storms:
  <span class="em em-target">Target</span> *(strongly recommended)*

### Site feasibility

- **Drainage area:** at least {{ v('pond_min_drainage_area_ac') }}. The watershed-to-pond surface area ratio should be
  at least {{ v('pond_watershed_ratio_min', 'value') }}:1 (especially for fishing lakes), and
  {{ v('db_pond_watershed_ratio_pref', 'value') }}:1 is preferable. <span class="em em-target">Target</span>
- **Space:** storage for the extreme flood storms, at these watershed ratios, often needs
  {{ v('db_pond_storage_pct_da') }} of the drainage area. This is a rough figure for very early planning only; see
  [Estimating detention storage](storage-estimating.md).
- **Soils:** soils in hydrologic soil groups C and D can often form a clay liner that holds the pool. Some sand seams
  or other leaks may need to be dug out and replaced. Bentonite or synthetic liners can hold the pool where native
  soils cannot. Use the NRCS Web Soil Survey for screening; consult a geotechnical engineer or soil scientist for final
  design.
- **Groundwater:** no limit at most sites. Over a water supply aquifer, or where the pond receives runoff from a
  hotspot, keep the pond bottom at least {{ v('gw_separation_ft') }} above the seasonal high water table. In karst, line
  the pond with bentonite, clay or a synthetic liner. See [Groundwater protection](../planning/principles/groundwater.md).
- **Topography:** very steep or very flat sites cost more to grade. A natural valley or depression may need less
  earthwork for the pool. Decide whether the pond will be excavated, formed with a dam, or both, and keep excavation
  away from the dam's core trench.
- **Existing vegetation and wetlands:** as for dry basins: avoid or limit harm to prairie remnants, native vegetation
  and savanna woodland <span class="em em-target">Target</span>, and do not disturb existing functional wetlands
  <span class="em em-essential">Essential</span>. See [Dry and extended dry detention](dry-detention.md#site-feasibility).
- **Setbacks:** the same as for dry basins, measured from the 100-year high water and the dam.
  <span class="em em-essential">Essential</span> See [Setbacks](dry-detention.md#setbacks).
- <span class="cr">:material-snowflake: **Winter and salt:** ponds that drain large salted parking lots or busy streets collect
  chloride. Salty meltwater is denser than fresh water and sinks to the bottom, where it can stop the pond from mixing
  in spring. The bottom then loses oxygen, fish die, and phosphorus is released from the sediment. Where the drainage
  area will be heavily salted, plan for low-salt winter maintenance as part of the project, or choose a different
  practice. See [Winter operations and low-salt design](../planning/principles/winter.md).</span>

### Special cases

- **Floodplains:** wet ponds in flood-prone areas are discouraged, with the same exceptions as dry basins (retrofits,
  online ponds, ponds made only by excavation). See [Special cases](dry-detention.md#special-cases). Ponds in
  flood-prone areas need more maintenance; **do not build a wet pond where sediment or debris deposits are frequently
  seen**.
- **Streams nearby:** provide a stream migration buffer as for dry basins.

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 9.11. Items without a badge are
guidance that 9.11 does not tag.

### Ponding depth above the pool

Avoid extreme ponding depths, to reduce risks to vegetation, public safety and erosion.
<span class="em em-target">Target</span> Depths are measured above the permanent pool (the inlet of the lowest
outlet stage).

**Table 9.4-1. Maximum temporary storage depths for wet ponds**

| Storm | Preferred | Allowable |
| --- | --- | --- |
| CPv (1-year, 24-hour) | {{ v('max_depth_cpv_pref_ft') }} | {{ v('cpv_ponding_max_ft') }} |
| 10-year, 24-hour | {{ v('max_depth_10yr_pref_ft') }} | {{ v('max_depth_10yr_allow_ft') }} |
| 100-year, 24-hour | {{ v('max_depth_100yr_pref_ft') }} | {{ v('max_depth_100yr_allow_ft') }} |

The empty space above the permanent pool is the detention storage (live storage), made by excavation or a dam. Water
below the pool does not count; see [Dead and live storage](storage-estimating.md#dead-and-live-storage).

### Pretreatment

Same as for dry basins: forebays (or equivalent) at points of concentrated inflow, sized for
{{ v('pretreat_forebay_pct_wqv') }} of the WQv unless treated upstream (see the [pretreatment sizing table](../pretreatment/index.md#pretreatment-volume-by-downstream-practice)) <span class="em em-essential">Essential</span>;
physically separated from the pond <span class="em em-essential">Essential</span>; with maintenance access
<span class="em em-essential">Essential</span>; inflow and outflow velocities checked
<span class="em em-essential">Essential</span>; a pool no more than {{ v('forebay_max_depth_ft') }} deep, a sediment
depth marker or armored bottom, and a way to dewater <span class="em em-target">Target</span>. Extra storage is needed
while construction continues upstream. See [Pretreatment](dry-detention.md#pretreatment) and
[Sediment forebays](../pretreatment/forebays.md).

- Use **wet forebays** at concentrated inflow points (Figure 9.4-3).
- Storage in the forebay can be credited toward the WQv; the permanent pool must hold at least
  {{ v('pond_pool_wqv_multiple', 'value') }} times the remaining WQv.

### Pond shape and size

- Fit the pond to the site topography, limit grading, and use natural-looking shapes and grades.
- Make the pond longer than it is wide where feasible, at least {{ v('basin_length_width_min', 'value') }}:1, to
  lengthen the flow path and avoid short-circuiting. <span class="em em-target">Target</span>
- Where fishing is wanted, make the permanent pool at least {{ v('db_pond_fishing_area_min_ac') }} in surface area.

### Pool depth

Even if a pond will not be stocked, design it as if it could sustain fish. Ponds may be stocked later, or illegally
by residents, and the Iowa DNR often receives reports of spring fish kills in urban ponds that were never meant to be
stocked. Stock fish only in coordination with the Iowa DNR.

- Design the pool so its deepest part is still {{ v('db_pond_remaining_depth_ft') }} deep after construction
  sediment settles: a **design depth of {{ v('pond_design_depth_ft') }} or more**. At least
  {{ v('pond_deep_area_min_pct') }} of the pond surface area should be deeper than {{ v('db_pond_deep_ft') }}
  ({{ v('db_pond_deep_north_ft') }} in the northern two tiers of Iowa counties).
  <span class="em em-essential">Essential</span>
    - :material-snowflake: **Winter:** these depths keep enough water unfrozen through winter to sustain fish.
- Deeper is better where feasible; greater depth is also expected to retain more phosphorus over time. Ideally,
  average {{ v('db_pond_avg_depth_ft') }} deep with a maximum of {{ v('db_pond_max_depth_ft') }}. The Iowa DNR does not
  recommend stocking a pond whose maximum depth is less than {{ v('db_pond_stocking_depth_min_ft') }}.
  <span class="em em-target">Target</span>
- Make most of the pond as deep as the terrain allows. Shallower depths of {{ v('db_pond_inlet_zone_depth_ft') }} are
  better near the inlets from forebays, so any remaining sediment settles in a smaller area that is easier to reach.
- Keep the underwater bottom slope no steeper than {{ v('db_pond_bottom_slope_max_h', 'value') }}:1.
  <span class="em em-essential">Essential</span>
- <span class="cr">:material-snowflake: **Winter and salt:** a deep pool that receives salty meltwater is the most likely to stratify.
  Where chloride loads will be high, consider aeration or circulation designed to mix the bottom layer, and monitor
  chloride and dissolved oxygen near the bottom in early spring.</span>

<figure markdown>
  ![Two cross-sections through a wet pond showing the permanent pool, the 1-year high-water level just above it and the 100-year high-water level near the top of the slopes. Vertical scale exaggerated 10 times.](../assets/images/detention/wet-ponds/cross-section.png){ loading=lazy }
  <figcaption>Figure 9.4-2. Cross-sections of a wet pond, with the CPv (1-year) and 100-year high-water levels.</figcaption>
</figure>

<figure markdown>
  ![Plan of a wet pond with labels: wet forebay at the inflow separated from the pond by an earth berm, rock check dam or overflow spillway; maintenance path around the pond; optional fishing pier and fishing nodes; shallow zones 4 to 6 ft deep near inlets; deep pool at least 8 ft deep covering at least 25% of the pool; safety bench, with the area above the bench not more than 15% of the pool; auxiliary spillway, dam, principal spillway, multi-stage outlet and optional maintenance drawdown.](../assets/images/detention/wet-ponds/typical-features.png){ loading=lazy }
  <figcaption>Figure 9.4-3. Typical features of a wet pond.</figcaption>
</figure>

### Safety bench and pond edge

Provide a safety bench along the pond edge. It lowers the chance of someone falling into deep water, grows aquatic
plants that help water quality, and reduces shoreline erosion. Use one of two types.
<span class="em em-essential">Essential</span>

- **Narrow bench (fishing option):** {{ v('db_bench_narrow_width_ft') }} wide, measured from the toe of the steeper
  shoreline slope, with {{ v('db_bench_narrow_depth_ft') }} of water over it. Anglers can cast across it.
- **Wide bench (wetland edge option):** {{ v('db_bench_wide_width_ft') }} wide, with {{ v('db_bench_wide_depth_ft') }}
  of water over it, for a wider band of wetland plants.

For either option:

- The shallow water over the bench should be no more than {{ v('pond_shallow_area_max_pct') }} of the permanent pool
  surface area. <span class="em em-target">Target</span>
- The shoreline slope at the edge of the bench should be no steeper than {{ v('db_shoreline_slope_h', 'value') }}:1,
  and should extend no more than {{ v('db_shoreline_rise_max_ft') }} above the normal pool before changing to the
  flatter perimeter slopes. <span class="em em-essential">Essential</span> Beyond the bench, the bottom slope is no
  steeper than {{ v('db_pond_bottom_slope_max_h', 'value') }}:1.
- An optional {{ v('db_soil_log_in') }} soil log at the water line helps plants establish.
- <span class="cr">:material-snowflake: **Winter:** the bench also limits how far someone who breaks through the ice near shore can
  fall into deep water. Shoreline plants on the bench should tolerate salt where meltwater enters.</span>

<figure markdown>
  ![Cross-section of the narrow bench: 3:1 shoreline slope extending 1.0 to 1.5 ft above the permanent pool and 2 ft below it, a 4 to 6 ft bench with 2 to 3 ft of water over it, an optional 18-inch soil log at the water line, 3:1 maximum slope beyond the bench, and 6:1 or flatter slopes above up to the CPv high water.](../assets/images/detention/wet-ponds/narrow-bench.png){ loading=lazy }
  <figcaption>Figure 9.4-4. Narrow safety bench (fishing option).</figcaption>
</figure>

<figure markdown>
  ![Cross-section of the wide bench: 3:1 shoreline slope extending 1.0 to 1.5 ft above the pool and 1 ft below it, a 6 to 10 ft bench with 1 to 2 ft of water over it, an optional soil log, and 3:1 maximum slope beyond the bench.](../assets/images/detention/wet-ponds/wide-bench.png){ loading=lazy }
  <figcaption>Figure 9.4-5. Wide safety bench (wetland edge option).</figcaption>
</figure>

### Shoreline, fishing and habitat features

- **Shoreline erosion protection.** The safety bench and tall, erosion-resistant native plants usually protect the
  shoreline. Revetment stone, reinforcement matting or boulders may be needed along the face of the dam or where wind
  blows across a long stretch of water and raises waves. A soil-filled log can help plants establish where waves would
  wash out seeding. If matting is used, choose a type that lets native forbs and wildflowers grow.
  <span class="em em-target">Target</span>
- **Fishing nodes.** Where fishing is wanted, stone outcrops that reach out across the safety bench (in an arc or
  other natural shape) draw anglers to chosen access points. The bench may be left out at these points. Provide a mowed
  path or other access to each. <span class="em em-target">Target</span>
- **Underwater habitat.** Where fish will be stocked, add habitat: gravel spawning beds, rock piles, woody material,
  and humps, points and channels shaped in final grading. These can be built during or after construction.
  <span class="em em-target">Target</span> One design resource is *Nebraska Pond Management* (Nebraska Game and Parks
  Commission, 2006).

<figure markdown>
  ![Large rounded boulders piled at the edge of a new pond, extending into the water, with bare graded shoreline and homes in the background.](../assets/images/detention/wet-ponds/habitat-improvements.jpg){ loading=lazy }
  <figcaption>Figure 9.4-6. Rock habitat and fishing node at a new pond.</figcaption>
</figure>

### Perimeter slopes and public access

- Grade the perimeter with stable, mowable slopes: {{ v('db_pond_slope_below_10yr_h', 'value') }}:1 or flatter below
  the 10-year high water, and {{ v('pond_slope_near_pool_h', 'value') }}:1 or flatter within
  {{ v('db_pond_near_pool_distance_ft') }} (horizontal) of the normal pool edge, except at the shoreline slope above.
  <span class="em em-target">Target</span>
- Above the 10-year high water:
    - {{ v('db_perimeter_slope_rec_h', 'value') }}:1 or flatter is recommended.
      <span class="em em-target">Target</span>
    - Slopes may be as steep as {{ v('db_perimeter_slope_max_h', 'value') }}:1 in select areas, and no steeper.
      <span class="em em-essential">Essential</span>
    - Flatter slopes may be needed for the site's soils.
    - Include flatter paths to places the public will use often: fishing piers, trails, walking paths and fishing
      nodes.
    - Grade at least {{ v('db_pond_flat_share_pct') }} of the band between the 10-year and 100-year high water at
      {{ v('db_pond_slope_below_10yr_h', 'value') }}:1 or flatter. <span class="em em-target">Target</span>
- Make slopes flatter than the maximum at several places so people can walk easily to the water's edge, especially to
  fishing nodes and other features.
- Avoid walls and retaining structures in and around the pond as much as possible.
  <span class="em em-target">Target</span>

!!! info "Which high water sets the 6:1 slope?"

    The text of 9.11 applies the 6:1 limit below the **10-year** high water, but its bench figures (Figures 9.4-4 and
    9.4-5) say 6:1 below the **CPv** high water, which is the dry basin rule. This page follows the text. The
    committee should confirm.

### Outlet structure

Outlet design (orifices, weirs, risers, trash racks) is on [Outlet structures](../components/outlets.md). Items
specific to wet ponds:

- Multi-stage outlets will usually be needed for the release rates, and are preferred over single-stage culverts or
  weirs.
- The first stage (usually the CPv extended detention stage) should draw water from {{ v('pond_intake_depth_ft') }}
  below the permanent pool. A water level control structure with stop logs on this pipe can hold the normal pool
  level (the preferred option, Figure 9.4-7). An upturned pipe inside the multi-stage structure is an alternative
  (Figure 9.4-8). <span class="em em-target">Target</span> Drawing water from below the surface:
    - keeps floating debris from clogging the outlet;
    - leaves the oxygen-rich surface water in the pond;
    - avoids sending the warmest surface water downstream.
- Set higher stages above the CPv high water. These are usually weirs, orifices or openings in a storm intake
  structure; precast intakes can be adapted for most watersheds, and larger watersheds may need custom structures.
  <span class="em em-target">Target</span>
- Fish can be lost through the outlet. Fit smaller orifices (especially underwater ones) with bar guards, perforated
  risers or trash racks with {{ v('db_pond_bar_spacing_in') }} spacing, which stops adult fish while limiting clogging.
  On area intakes for higher stages, use horizontal bars at {{ v('db_pond_bar_spacing_in') }} clear spacing.
  <span class="em em-target">Target</span>
- Small CPv openings follow the same rules as for dry basins: where the CPv orifice must be smaller than
  {{ v('drilled_cap_threshold_in') }}, use a threaded cap with a centre-drilled hole, and keep upstream inlet or grate
  openings smaller than the orifice (C-023). The upturned pipe connects to a tee with a threaded cap at the bottom for
  maintenance access.
- Compact soil well around pipe inlets through the embankment; bentonite may be needed to seal off seepage.
- An optional maintenance drawdown pipe lets the pond be lowered for maintenance. Setting the primary spillway pipe
  several feet below the pool also allows drawdown.
- <span class="cr">:material-snowflake: **Winter:** a submerged first-stage intake {{ v('pond_intake_depth_ft') }} below the pool stays
  below the ice, so it keeps working in winter. It also draws from the bottom layer, where salty water collects, which
  can help flush chloride. Check stop logs and grates for ice damage each spring.</span>

<figure markdown>
  ![Cutaway of the preferred outlet: a submerged pipe entry with bar grate 3 to 4 ft below the permanent pool leads to a water level control structure with stop logs, then to the multi-stage outlet structure with higher-stage openings and a grate on top, and the primary spillway pipe out the bottom. Notes cover a secondary inlet, shoreline protection, an optional threaded cap and orifice plate, and compacting soil around pipe inlets.](../assets/images/detention/wet-ponds/water-level-control-outlet.png){ loading=lazy }
  <figcaption>Figure 9.4-7. Preferred outlet: water level control structure. Bar spacing {{ v('db_pond_bar_spacing_in') }}.</figcaption>
</figure>

<figure markdown>
  ![Cutaway of the alternative outlet: a submerged pipe entry with bar grate 3 to 4 ft below the pool runs into the multi-stage structure, where an upturned pipe sets the water level; the outlet pipe connects to a tee with a threaded cap at the bottom for maintenance.](../assets/images/detention/wet-ponds/upturned-pipe-outlet.png){ loading=lazy }
  <figcaption>Figure 9.4-8. Alternative outlet: upturned pipe within the multi-stage structure.</figcaption>
</figure>

### Dam, spillway and outfalls

The same as for dry basins (see [Dam and auxiliary spillway](dry-detention.md#dam-and-auxiliary-spillway),
[Outfalls](dry-detention.md#outfalls) and [Embankments, spillways and dam safety](../components/embankments.md)):
clay embankment; crest at least {{ v('dam_crest_width_ft') }} wide with a {{ v('db_dam_crown_ft') }} crown; side slopes
no steeper than {{ v('embankment_slope_max_h', 'value') }}:1 ({{ v('db_embankment_slope_pref_h', 'value') }}:1
recommended); auxiliary spillway at one end of the dam, level, protected and directed away from property, with flowage
easements where needed <span class="em em-essential">Essential</span>; crest at least {{ v('dam_freeboard_ft') }}
above the 100-year high water and {{ v('aux_spillway_below_crest_ft') }} above the spillway crest
<span class="em em-essential">Essential</span>; seepage control on pipe conduits
<span class="em em-essential">Essential</span>; stable, protected outfalls, away from the outside of stream bends
<span class="em em-essential">Essential</span>. The reduced {{ v('db_dam_crest_width_small_ft') }} crest for small dry
basins does not apply to wet ponds.

### Maintenance access

The same path standard as for dry basins applies: a path around the pond with access to forebays, pretreatment,
spillways, the outlet and outfalls <span class="em em-essential">Essential</span>, at least
{{ v('access_path_width_ft') }} wide with a cross slope no more than {{ v('access_path_cross_slope_max_pct') }}
({{ v('db_access_cross_slope_pref_pct') }} preferred), clear of woody plants, built for equipment, connected to a road,
and on the owner's land or in an easement. See [Maintenance access](dry-detention.md#maintenance-access). For wet
ponds also:

- Give the path access to the shorelines.
- Mow unpaved paths to keep vegetation below {{ v('db_path_veg_height_max_in') }}.
- For ponds with public access, a paved trail along at least one side is recommended.
- Turnarounds, low-head crossings, culverts or bridges may be needed for equipment to get in and out. Articulated mats
  can serve as a maintenance crossing of the forebay berm.

### Safety

General guidance is on [Safety and access](../planning/principles/safety.md).

- Design embankments and spillways to State of Iowa dam safety guidelines, as applicable.
  <span class="em em-essential">Essential</span>
- Fencing is generally not desirable, but the local review authority may require it.
  <span class="em em-target">Target</span>
- The safety bench around the deep pool removes sudden drop-offs into deep water and reduces the risk of drowning.
  <span class="em em-essential">Essential</span>
- A grate or trash rack on the larger outlet openings must keep small children out.
  <span class="em em-essential">Essential</span>
- Pipe outfalls taller than {{ v('db_outfall_rail_height_in') }} may need a fence or railing.
  <span class="em em-essential">Essential</span>
- <span class="cr">:material-snowflake: **Winter:** ice over a pond with a submerged inlet, aerator or salty inflow can be thin and
  unpredictable. Post ice warnings where the public has access, and do not use the pond surface for snow storage.</span>

## Sizing

The permanent pool is a multiple of the WQv, so size it after taking [site design credits](../site-design/index.md); the [calculator](../tools/bmp-calculator.md) shows both.

The procedure is the same as for dry basins (see [Sizing](dry-detention.md#sizing)), with these differences:

- **Step 3a, WQv.** Calculate the WQv with the method on
  [Water quality volume](../hydrology/water-quality-volume.md). The procedure assumes evaporation from the pond is
  **not** counted toward Rev; if it is, see [Water balance](../components/water-balance.md).
- **Step 3b, model.** Model natural, existing and proposed conditions for the CPv to 100-year storms. If the pond
  provides extended detention of the CPv, no separate WQv control is needed: extended detention of the CPv also
  controls outflow in the WQv storm. If the pond does **not** provide CPv extended detention, design an outlet to
  give {{ v('cpv_drawdown_min_hr') }} extended detention of the WQv storm, using the same procedure with the adjusted
  curve numbers on [Water quality volume](../hydrology/water-quality-volume.md).
- **Step 6, grading.** Provide a permanent pool of at least {{ v('pond_pool_wqv_multiple', 'value') }} times the WQv
  (less any WQv stored in forebays) **and** the estimated live storage within the depths in
  [Table 9.4-1](#ponding-depth-above-the-pool). Develop separate stage-storage tables for the live storage above the
  pool and the dead storage below it.
- **Step 7, dam safety.** Use both the temporary and the permanent storage.
- **Step 8, outlet.** Measure the CPv orifice head from the permanent pool.
- **Step 10, final checks.** Confirm that:
    - the pool still holds at least {{ v('pond_pool_wqv_multiple', 'value') }} times the WQv;
    - the safety bench area is no more than {{ v('pond_shallow_area_max_pct') }} of the normal pool area;
    - at least {{ v('pond_deep_area_min_pct') }} of the normal pool area meets the deep-water depth
      ({{ v('db_pond_deep_ft') }}, or {{ v('db_pond_deep_north_ft') }} in the northern two tiers of counties);
    - release rates and depths still meet the limits.

??? example "Worked example: wet pond on the 80-acre site (Region 8)"

    The site, WQv (207,330 cf), curve numbers, model results, release rates and storage estimates are the same as
    the [dry detention example](dry-detention.md#sizing). Only what differs is shown here. The local rule limits
    larger storms to the lesser of the natural rate (HSG B meadow, CN 58) and the existing 5-year rate.

    **Footprint estimate** at the preferred depths: CPv 269,200 / 2 = 134,600 sf; 10-year 534,000 / 3 = 178,000 sf;
    100-year 911,100 / 5 = 182,220 sf.

    **Pretreatment.** 20,733 cf; two wet forebays of at least 10,367 cf each.

    **Live storage** (above the permanent pool at elevation 100.00). The CPv area is placed at 101.00 (half the target
    CPv depth), with a 3:1 shoreline slope from 100.00 to 101.00 and gentler slopes above; 6:1 is carried up to at
    least 103.00 and 4:1 above.

    | Stage above pool (ft) | Elevation | Contour area (sf) | Incremental (cf) | Total live storage (cf) |
    | ---: | ---: | ---: | ---: | ---: |
    | 0 | 100 | 130,500 | - | - |
    | 1 | 101 | 134,600 | 132,550 | 132,550 |
    | 2 | 102 | 151,200 | 142,900 | 275,450 |
    | 3 | 103 | 168,000 | 159,600 | 435,050 |
    | 4 | 104 | 178,400 | 173,200 | 608,250 |
    | 5 | 105 | 189,200 | 183,800 | 792,050 |
    | 6 | 106 | 196,500 | 192,850 | 984,900 |

    The CPv (269,200 cf) fits within 2 ft. The 10-year (534,000 cf) does not fit within 3 ft but does within the
    4 ft allowable. The 100-year (911,100 cf) fits within the 6 ft allowable.

    **Dead storage** (below the permanent pool), selected rows:

    | Depth below pool (ft) | Elevation | Contour area (sf) | Total dead storage (cf) |
    | ---: | ---: | ---: | ---: |
    | 0 | 100 | 130,500 | - |
    | 1 | 99 | 126,100 | 128,300 |
    | 3 | 97 | 112,000 | 363,150 |
    | 8 | 92 | 54,300 | 733,642 |
    | 12 | 88 | 46,200 | 936,692 |
    | 16 | 84 | 26,900 | 1,097,142 |
    | 20 | 80 | 8,200 | 1,165,092 |

    - **Pool volume:** 1,165,092 cf, more than {{ v('pond_pool_wqv_multiple', 'value') }} × 207,330 = 414,660 cf.
      Design depth 20 ft, enough to sustain fish.
    - **Shallow area:** the contour 3 ft below the pool (97) is 112,000 / 130,500 = 0.859 of the pool area, so the
      shallow area over the bench is 14.1%, within {{ v('pond_shallow_area_max_pct') }}.
    - **Deep area:** the contour {{ v('db_pond_deep_ft') }} below the pool (92) covers 54,300 / 130,500 = 41.6% of the
      pool, more than {{ v('pond_deep_area_min_pct') }} (site not in the northern two tiers of counties).

    **Dam safety.** About 2.17 million cf (49.8 acre-feet) of combined temporary and permanent storage, and a dam
    less than 5 ft high (the pond is mostly excavated). Not all the conditions for a permit in Iowa DNR Form 542-1014
    are met, so no dam permit is needed. This example is close to the storage thresholds; confirm with the
    permitting agency.

    **Outlet** (final configuration)

    | Element | Size | Elevation |
    | --- | --- | --- |
    | Primary spillway (Culvert A) | 36 in | 93.00 |
    | CPv orifice (Culvert B), invert at the pool | 9 in | 100.00 |
    | Weir A | 3 ft | 102.00 |
    | Weir B | 3 ft | 104.25 |
    | Weir C (optional, for storms above the 100-year) | 10 ft | 105.75 |
    | Auxiliary spillway (Weir D) | 40 ft | 106.00 |

    CPv orifice: h = 102.00 − 100.00 = 2.0 ft; A = 3.2 / [0.6 × (2 × 32.2 × 2.0)<sup>0.5</sup>] = 0.47 sf;
    d = 0.774 ft; use 9 in. Weir C uses the rest of the 4 ft × 4 ft structure (16 − 3 − 3 = 10 ft) and reduces how
    often the auxiliary spillway flows.

    | Storm | Allowed (cfs) | Routed outflow (cfs) | High water | Depth above pool (ft) |
    | --- | ---: | ---: | ---: | ---: |
    | CPv (1-yr) | 3.2 | 2.9 | 101.83 | 1.83 |
    | 2-yr | 6.3 | 4.5 | 102.25 | 2.25 |
    | 5-yr | 15 | 11 | 102.81 | 2.81 |
    | 10-yr | 26 | 20 | 103.35 | 3.35 |
    | 25-yr | 48 | 38 | 104.23 | 4.23 |
    | 50-yr | 70 | 62 | 104.96 | 4.96 |
    | 100-yr | 95 | 93 | 105.71 | 5.71 |

    | Storm | Target depth (ft) | Design depth (ft) | Allowable (ft) | Vs × {{ v('detention_storage_fs', 'value') }} (cf) | Storage used (cf) |
    | --- | ---: | ---: | ---: | ---: | ---: |
    | CPv | 2 | 1.83 | 2.5 | 269,200 | 251,638 |
    | 10-yr | 3 | 3.35 | 4 | 534,000 | 495,518 |
    | 100-yr | 5 | 5.71 | 6 | 911,100 | 928,659 |

    All release rates are below the allowable rates and all depths are within the allowable limits.

    **Velocities.** 100-year outfall: 93 cfs / 7.07 sf (36 in pipe) = **13.2 fps**. Acceptable into a storm sewer;
    above {{ v('outfall_velocity_surface_max_fps') }} if discharged to the ground surface (see
    [Outfalls](../components/outfalls.md)). Forebay berm overflow: about 3.8 fps (same check as the
    [dry detention example](dry-detention.md#sizing)). The auxiliary spillway is above the 100-year high water.

!!! warning "Correction"

    Errors in the 9.11 example and text, corrected above (contradictions register C-079 and C-112):

    - The 100-year high water is given as 105.79, 105.71 and 105.35 in different places. 105.79 is the result before
      Weir C was added; 105.71 is the final routed value (Table 9.11-2.12); 105.35 is a misprint.
    - The dead storage table labels the first row below the pool "+1.0 / 101.0". Its area (126,100 sf) and volume
      show it is the contour 1 ft **below** the pool (99.0). The pool volume (1,165,092 cf) is correct.
    - The primary spillway head is computed from 102.0 ("CPv 2-year event target high-water") instead of the 100-year
      target. With h = 105.0 − 93.0 − 1.5 = 10.5 ft, A = 6.1 sf; the 36 in pipe chosen (7.07 sf) passes 93 cfs. The CPv
      is the 1-year storm, not the 2-year.
    - The forebay description says the forebays "drain dry" through a riser "set equal to the pilot channel". Wet
      ponds have no pilot channel and 9.11 calls for wet forebays. Use a wet forebay with a dewatering method (see
      [Pretreatment](#pretreatment)).
    - Copy-paste from other sections: "Application and Feasibility criteria in Section 9.10-1" (should be this
      section), "Table 9.09-1.1" (should be Table 9.4-1), "wetland primarily created through excavation" and
      "constructed wetlands" (should be "pond"), "all of the watershed area enters the wetlands" (pond). Steps are
      numbered "3a/3b" and later repeat "Step 4".
    - The siting text says watershed-to-pond ratios "lower than these values are desirable". Since 20:1 is preferred
      over 12:1, **higher** ratios are desirable; the page reads it that way.

## Vegetation and materials

Landscaping plan requirements, the rule on woody vegetation near the dam (none within
{{ v('no_woody_veg_from_toe_ft') }} of the toe or spillways) and the guidance on existing trees and compacted soils are
the same as for dry basins; see [Vegetation and materials](dry-detention.md#vegetation-and-materials). New trees and
shrubs should be native to Iowa and suited to the site's climate region. Plant lists are on
[Native landscaping and vegetation](../planning/vegetation.md).

Landscaping zones for wet ponds:

- **Wetland zone:** water 2 ft deep or less, including the safety bench. Divide into high marsh (less than 6 in) and
  low marsh (6 in to 2 ft).
- **Wet mesic zone:** areas flooded in the CPv storm.
- **Turf zone (optional):** limit turf in areas flooded in the CPv storm to corridors to fishing nodes, piers and
  shoreline access.
- **Upland prairie zone:** native vegetation in areas not flooded in the CPv storm.

<span class="cr">:material-snowflake: **Winter:** use salt-tolerant species in the wetland and wet mesic zones near inlets that carry
street or parking lot runoff. Turf next to the pond needs a mowed buffer or native strip so fertilizer and grass
clippings do not wash in (a common cause of algae blooms).</span>

<figure markdown>
  ![Plan of a wet pond with zones: wetland zone along the water edge (depths 2 ft or less, high under 6 inches and low 6 inches to 2 ft), wet mesic zone in areas flooded during the CPv storm, optional turf zone limited to corridors to fishing nodes, piers and shoreline access, and upland prairie zone above.](../assets/images/detention/wet-ponds/landscaping-zones.png){ loading=lazy }
  <figcaption>Figure 9.4-9. Landscaping zones around a wet pond.</figcaption>
</figure>

## Construction

General construction requirements are on [Construction and protection of practices](../planning/principles/construction.md),
and the sequence for basins is on [Construction](dry-detention.md#construction). Items specific to wet ponds:

**Sequencing**

- **Storm structures and pipes:** installing the maintenance drawdown, outlet structures and pipes early controls the
  water level, keeps soils drier for finish grading and seeding, and allows staged filling. Stage the pipes that bring
  runoff to the pond as late as possible.
- **Verify elevations** before the liner and soil quality restoration, allowing for both.
- **Liner:** where needed, the contract documents define the liner type and how it is installed. Do not disturb the
  liner during finish grading, and protect it from erosion until the pond is filled to the normal pool.
- **Finish grading:** small equipment may be needed for subtle grades around habitat features.
- **Habitat features:** install underwater fish habitat, anchored logs and other features.
- **Surface roughening:** usually omitted where the liner has been prepared.
- **Soil quality restoration:** re-spread topsoil on areas outside the pool; a depth of at least
  {{ v('sqr_target_depth_in') }} is strongly recommended.
- **Staged filling:** use outlet controls that let the water level be adjusted. Plants are hard to establish (by
  seed or plugs) in standing water, so raise the water in steps as vegetation in the lower zones establishes. Wait
  {{ v('db_pond_fill_wait_wk') }} after vegetation on the safety bench is established before raising the pool to its
  final elevation.

<figure markdown>
  ![Plan of a wet pond under construction with a stabilized construction entrance, concrete blocks or mat, soil stockpile, construction limit fence, silt fences or soil logs, optional shoreline soil log, wattles, revetment protection along the dam or where winds cause waves, turf reinforcement mat and outfall protection.](../assets/images/detention/wet-ponds/construction-stage.png){ loading=lazy }
  <figcaption>Figure 9.4-10. Construction-stage features and controls for a wet pond.</figcaption>
</figure>

<figure markdown>
  ![Cutaway of a water level control structure with stop logs. Adding or removing stop logs holds or adjusts the permanent pool; the level can be raised in steps while bench and shoreline vegetation establish; removing all logs draws the pool down a few feet for maintenance.](../assets/images/detention/wet-ponds/staged-filling.png){ loading=lazy }
  <figcaption>Figure 9.4-11. Using the water level control structure during establishment.</figcaption>
</figure>

**Observation**, in addition to the basin items:

- The liner, if required, is built as specified, with test results documented (often by a geotechnical engineer).
- Finish grading creates the planned features, and habitat features are built as specified with the specified stone
  or materials.
- Stop logs, valves or other controls are operated to allow staged filling.
- The as-built survey confirms the final permanent pool elevation.

**As-built records**, in addition to the basin items: the final permanent pool elevation set by the stop logs or other
control; the storage volumes compared with the plan; and the footprint, crest width and elevation of any check dams or
grade control features.

## Operation and maintenance

The establishment period ({{ v('db_establishment_yr') }} of more intensive care, with the year-by-year tasks) is the
same as for dry basins; see [Operation and maintenance](dry-detention.md#operation-and-maintenance). For wet ponds,
also remove cuttings longer than {{ v('db_pond_cuttings_length_in') }} that fall within
{{ v('db_pond_cuttings_distance_ft') }} of the water's edge, or that cover areas larger than {{ v('db_repair_area_sf') }},
to an off-site location. General guidance is on [Maintenance and ownership](../planning/principles/maintenance.md).

**Responsibility:** name the party responsible for routine and long-term maintenance during design. Without it, the
pond can lose storage, erode, fill with invasive plants or have its outlet fail.

| Activity | Schedule |
| --- | --- |
| Inspect inlets and outlets for debris. Look for sediment buildup, channelized flow, erosion and streambank instability. Check the outfall for erosion, seepage or tunneling along the pipe. | At least annually, and after rain of {{ v('db_inspect_rain_in') }} or more |
| Inspect forebays and other pretreatment. | At least {{ v('db_forebay_inspections_per_yr') }} times a year |
| Remove sediment from forebays. | When {{ v('forebay_cleanout_pct_full') }} full, or at least every {{ v('forebay_cleanout_years') }} |
| Clean debris from inlet and outlet structures. | At least {{ v('db_outlet_cleanings_per_yr') }} times a year |
| Monitor vegetation and replant as needed. | Annually, after the establishment period |
| Check the stability of the safety bench and shoreline. Inspect for invasive vegetation and remove where possible. Inspect the embankment and structures and repair. Note any hydrocarbon buildup and remove it. | Annual inspection |
| Repair undercut or eroded areas. | When observed |
| Replace wetland plants choked out by sediment. | Annually |
| Remove sediment from the pond when the pool has lost about {{ v('db_pond_sediment_trigger_pct') }} of its volume, when edge plants are choked with sediment, or when the pond becomes eutrophic. | As needed; estimated every {{ v('db_pond_dredge_interval_yr') }} |
| <span class="cr">:material-snowflake: **Late fall:** clear leaves and debris from grates and the water level control structure; mark inlets and outlets so plow crews avoid them.</span> | Before the first snow |
| <span class="cr">:material-snowflake: **Winter:** keep snow from parking lots and streets off the pond surface and the safety bench.</span> | All winter |
| <span class="cr">:material-snowflake: **Spring:** remove winter sand from forebays; check stop logs and grates for ice damage; where chloride loads are high, measure chloride and dissolved oxygen near the bottom before and after ice-out.</span> | After ice-out |

**Sediment disposal.** As for dry basins: sediment from ponds that do not drain designated hotspots can be
land-applied or taken to a permitted landfill; testing may be required where a hotspot land use drains to the pond;
construction sediment goes as the SWPPP directs. See [Maintenance and ownership](../planning/principles/maintenance.md).

!!! note cr "Additional guidance"
    Common questions from pond owners and HOA boards are not covered in 9.11: algae and harmful algal blooms,
    nuisance geese, mosquitoes, aquatic weed control, and whether to install fountains or aerators. The committee may
    want a short owner's guide that links here, covering what is normal for a stormwater pond, what to report, and
    what not to do (for example, fertilizing to the water's edge or using copper-based algaecides without a plan).
    A first version is on [For HOA boards and property owners](../stormwater-in-iowa/hoa-guide.md#what-is-normal-in-a-basin-or-pond).

## Signage

Signs can explain the pond's purpose and stormwater function, tell maintenance staff what to avoid (frequent mowing of
native areas, broad herbicide spraying), direct the public along access paths, and warn about safety risks or limits on
public use. See [Safety and access](../planning/principles/safety.md) and the
[signage example](dry-detention.md#signage).

## Cost

9.11 has no cost information. Cost data is planned; see [Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **WQv:** full credit when the permanent pool holds at least {{ v('pond_pool_wqv_multiple', 'value') }} times the
  WQv (less any WQv held in forebays). Some jurisdictions require infiltration for the WQv instead.
- **Rev:** none, unless evaporation is counted with a [water balance](../components/water-balance.md).
- **CPv:** when the CPv stage releases at or below the rate from the CPv procedure, over at least
  {{ v('cpv_drawdown_min_hr') }}.
- **Qp and Qf:** when routed release rates are at or below the allowable rates.

See also [Credits for site design](../hydrology/credits.md).

## Design checklist

Regenerated from the tagged criteria above. Use it with the review checklist on
[Design review checklists](../plans/checklists.md) (C-116).

**Essential**

- [ ] Permanent pool at least {{ v('pond_pool_wqv_multiple', 'value') }} × WQv (less forebay storage); Rev met elsewhere.
- [ ] Multi-stage outlet releases the CPv slowly, at or below the CPv procedure rate.
- [ ] Routed Qp and Qf release rates at or below the allowable rates.
- [ ] Existing functional wetlands not disturbed; setbacks met.
- [ ] Forebays sized for {{ v('pretreat_forebay_pct_wqv') }} of the WQv, separated from the pond, with access and velocity checks.
- [ ] Design depth at least {{ v('pond_design_depth_ft') }}; at least {{ v('pond_deep_area_min_pct') }} of the pool deeper than {{ v('db_pond_deep_ft') }} ({{ v('db_pond_deep_north_ft') }} in the northern two tiers of counties).
- [ ] Underwater bottom slope no steeper than {{ v('db_pond_bottom_slope_max_h', 'value') }}:1.
- [ ] Safety bench around the pool (narrow {{ v('db_bench_narrow_width_ft') }} at {{ v('db_bench_narrow_depth_ft') }} deep, or wide {{ v('db_bench_wide_width_ft') }} at {{ v('db_bench_wide_depth_ft') }} deep).
- [ ] Shoreline slope no steeper than {{ v('db_shoreline_slope_h', 'value') }}:1, extending no more than {{ v('db_shoreline_rise_max_ft') }} above the pool.
- [ ] Perimeter slopes above the 10-year high water no steeper than {{ v('db_perimeter_slope_max_h', 'value') }}:1 anywhere.
- [ ] Dam, auxiliary spillway, freeboard, seepage control and outfalls as for dry basins; State of Iowa dam safety guidelines met.
- [ ] Maintenance path around the pond to forebays, pretreatment, spillways, outlet, outfalls and shorelines.
- [ ] Grate or trash rack keeps children out of larger outlet openings; railing considered at outfalls over {{ v('db_outfall_rail_height_in') }}.

**Target**

- [ ] Drainage area at least {{ v('pond_min_drainage_area_ac') }}; watershed-to-pond ratio at least {{ v('pond_watershed_ratio_min', 'value') }}:1 ({{ v('db_pond_watershed_ratio_pref', 'value') }}:1 preferred).
- [ ] Prairie remnants, native vegetation and savanna woodland avoided or impacts limited.
- [ ] Ponding depths above the pool within Table 9.4-1.
- [ ] Forebay pool no more than {{ v('forebay_max_depth_ft') }} deep, with a sediment marker and a way to dewater.
- [ ] Length-to-width ratio at least {{ v('basin_length_width_min', 'value') }}:1.
- [ ] Average depth {{ v('db_pond_avg_depth_ft') }}, maximum {{ v('db_pond_max_depth_ft') }} where feasible; at least {{ v('db_pond_stocking_depth_min_ft') }} deep if fish will be stocked.
- [ ] Shallow water over the bench no more than {{ v('pond_shallow_area_max_pct') }} of the pool area.
- [ ] Shoreline protection where waves or the dam face need it; fishing nodes and habitat where fishing is planned.
- [ ] Slopes {{ v('db_pond_slope_below_10yr_h', 'value') }}:1 or flatter below the 10-year high water; {{ v('pond_slope_near_pool_h', 'value') }}:1 or flatter within {{ v('db_pond_near_pool_distance_ft') }} of the pool; {{ v('db_perimeter_slope_rec_h', 'value') }}:1 or flatter above; at least {{ v('db_pond_flat_share_pct') }} of the 10- to 100-year band at {{ v('db_pond_slope_below_10yr_h', 'value') }}:1 or flatter; walls avoided.
- [ ] First outlet stage draws from {{ v('pond_intake_depth_ft') }} below the pool; higher stages above the CPv high water; {{ v('db_pond_bar_spacing_in') }} bar spacing to keep fish in.
- [ ] Fencing only where the local authority requires it.

**Also check** (untagged in 9.11)

- [ ] Pool at least {{ v('db_pond_fishing_area_min_ac') }} if fishing is wanted.
- [ ] Liner where soils will not hold the pool; {{ v('gw_separation_ft') }} separation to seasonal high groundwater over aquifers or with hotspots; liner in karst.
- [ ] Shallower {{ v('db_pond_inlet_zone_depth_ft') }} zones near inlets for sediment.
- [ ] Several walkable routes to the water's edge.
- [ ] Not in an area where sediment or debris deposits are often seen; outside the floodplain or an allowed exception.
- [ ] Staged filling planned with a water level control; party responsible for maintenance named.

<div class="cr" markdown>

**Winter**

- [ ] Chloride risk from the drainage area assessed; low-salt plan or aeration considered where loads are high.
- [ ] Salt-tolerant species near inlets; no snow storage on the pond or bench.
- [ ] Ice warning signs where the public has access.

</div>

## References

- Nebraska Game and Parks Commission. *Nebraska Pond Management.* May 2006.
- Iowa Department of Natural Resources, Fisheries Bureau. Pond stocking guidance (contact the DNR before stocking).
- Federal Emergency Management Agency. *Technical Manual: Conduits Through Embankment Dams.* September 2005.
- Iowa Department of Natural Resources. *Technical Bulletin No. 16: Design Criteria and Guidelines for Iowa Dams.*
  December 1990 (or the current version). See also Iowa DNR Form 542-1014.
- Federal Highway Administration. *Hydraulic Design of Energy Dissipators for Culverts and Channels* (HEC-14).
- Iowa Statewide Urban Design and Specifications (SUDAS). *Design Manual*, Section 7E-10.
