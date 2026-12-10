---
title: Dry and extended dry detention
description: Basins that hold runoff for a short time and drain completely between storms. Traditional dry basins control large-storm peaks; extended dry detention also releases the channel protection volume over at least 24 hours.
---

# Dry and extended dry detention

A dry detention basin stores runoff for a short time and releases it through an outlet that limits the flow rate.
Storage is created by excavation, by building a dam, or both. The basin is called "dry" because it does not keep a
permanent pool: the whole floor drains out after each storm.

This page covers two variants that share the same layout, construction and maintenance:

- **Traditional dry detention** controls only the peak flow of moderate and large storms (in the past, usually the
  100-year storm). It has no water quality features and no extended detention of small storms, so it cannot meet the
  water quality or channel protection criteria on its own.
- <span class="cr">**Extended dry detention (dry ED)** adds a small first outlet stage that releases the channel protection volume
  (CPv, the {{ v('cpv_storm_return_yr') }}, 24-hour storm) slowly, over at least {{ v('cpv_drawdown_min_hr') }}. It
  still does not capture and clean runoff to meet the water quality volume (WQv). **Extended detention is the variant
  to use for new basins**, unless the CPv is already met upstream.</span>

Where the variants differ, this page says so with a **Traditional** or **Extended** label.

<figure markdown>
  ![Three-dimensional illustration of a teardrop-shaped grassy basin with a meandering pilot channel running down the floor to a curved outlet structure in the dam at the narrow end.](../assets/images/detention/dry-detention/perspective-dry-ed.png){ loading=lazy }
  <figcaption>Figure 9.3-1. An extended dry detention basin.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Storage](index.md). Lowers peak flow rates downstream. Extended detention also protects channels from erosion in small storms. |
    | **Unified Sizing Criteria** | **Traditional:** overbank (Qp) and extreme flood (Qf) only. **Extended:** CPv, Qp and Qf. Neither meets Rev or WQv; pair with other practices. |
    | **Typical uses** | Developing and redeveloping areas of any size; flood control; basins with playing fields or open space on higher ground; retrofits of older flood basins. |
    | **Site limits** | No soil or size limits, but steady base flow (sump pumps, high groundwater) makes a dry floor hard to keep. Room for storage: often {{ v('db_dry_storage_pct_da') }} of the drainage area. Avoid floodplains. |
    | **Relative cost** | Not stated in 9.09 or 9.10. See [Cost](#cost). |
    | **Maintenance effort** | Moderate. Three years of establishment care for native plantings, then inspections at least yearly, forebay cleanout, debris removal and mowing or burning. |
    | **Winter performance** | <span class="cr">Basins are common snow storage sites. Meltwater carries winter sand and chloride; the low zone must tolerate salt and wet soil. Ice can block small CPv orifices.</span> |

## When to use it

### Meeting the Unified Sizing Criteria

- **Recharge (Rev) and water quality (WQv):** dry basins are not built to capture, infiltrate or treat runoff, so
  neither variant meets these criteria. Pair them with other practices.
  <span class="em em-advisory">Advisory</span> See
  [Storage and detention overview](index.md#how-detention-practices-meet-the-unified-sizing-criteria).
- **Channel protection (CPv):**
    - **Traditional:** not provided. Meet the CPv with other practices.
    - **Extended:** a multi-stage outlet releases the CPv slowly. The peak is often cut by
      {{ v('db_cpv_peak_reduction_pct') }} or more. <span class="em em-essential">Essential</span>
- **Overbank and extreme flood protection (Qp and Qf):** both variants can be sized to hold runoff and limit outflow
  to the allowable rates. The goal is to bring peak outflow down to natural rates (before pioneer settlement), unless
  the local jurisdiction sets another standard. 2-year storm: <span class="em em-essential">Essential</span> 5-year through 100-year storms:
  <span class="em em-target">Target</span> *(strongly recommended)*

### Site feasibility

- **Drainage area:** any size; no minimum or maximum. Larger watersheds are more likely to have steady base flow, and
  it is harder to meet the depth limits and minimum floor slopes.
- **Space:** basins must hold enough water to cut outflow to the allowable rates. For the extreme flood storms, plan on
  {{ v('db_dry_storage_pct_da') }} of the drainage area at first. This is a rough figure for very early planning only;
  [Estimating detention storage](storage-estimating.md) gives a better number.
- **Soils:** no restrictions by soil type or hydrologic soil group. A dry floor is hard to keep where there is steady
  flow (such as sump pump discharges) or a high seasonal water table upstream. **Extended:** the lower stages can be
  planted with native species suited to wetter conditions. A pilot channel can carry base flow through the basin
  (never a concrete flume; see [Design approaches to avoid](index.md#design-approaches-to-avoid)). Some soils limit
  how steep slopes can be without erosion or slope failure; consult a geotechnical engineer.
- **Water table:** no limit at most sites. Where groundwater before the project is near or above the finished floor,
  the floor stays wet and slopes may erode, and unwanted plants take over.
- **Topography:** steep sites cost more to grade. Decide whether the basin will be dug into the ground, formed with a
  dam embankment, or both.
- **Existing vegetation:** avoid harming prairie remnants, established native vegetation or well-kept savanna
  woodland, or limit the harm as much as possible. <span class="em em-target">Target</span>
- **Existing wetlands:** disturbing existing, working wetlands to build a stormwater practice is strongly discouraged
  and may not be permitted. Screen the site with National Wetland Inventory maps, then have the wetlands delineated
  and checked for jurisdictional status during preliminary design. <span class="em em-essential">Essential</span>
- <span class="cr">:material-snowflake: **Winter:** decide at the start whether the basin will take plowed snow. If it will, give it a
  dedicated pad above the CPv high water, away from the outlet, forebays and the wet mesic planting zone, with a
  maintenance path to it. See [Winter operations and low-salt design](../planning/principles/winter.md).</span>

### Special cases

**Floodplains.** Building dry basins in flood-prone areas is discouraged. Keep basins outside the mapped 1% annual
chance (100-year) floodplain. Exceptions:

- retrofits of existing practices or sites already in a floodplain;
- an **online** basin, where the stream with the mapped flood zone is routed through the basin to reduce downstream
  flows;
- a basin made only by excavating within the floodplain, with no dam or berm that removes it from the floodplain.

Any dam or excavation must meet local, state and federal floodplain rules. Avoid grading that raises flood levels
across the floodplain. Basins in flood-prone areas may need more frequent or extensive maintenance. When evaluating a
site, note any signs of sediment deposits or debris; a basin that collects them loses storage and needs more cleanout.
<span class="em em-advisory">Advisory</span>

**Streams nearby.** Leave a buffer from nearby streams. Review historic aerial photos or other records of how the
stream has moved. If the stream is eroding its banks, migrating sideways or cutting down, place the basin, its parts
and its access so that movement will not reach them. Set the stream migration buffer beyond any projected future
movement and beyond a line drawn at {{ v('db_stream_buffer_slope_h', 'value') }}:1 from the toe of the nearest
streambank (current or future) up to finished grade.

<figure markdown>
  ![Plan and section of a meandering stream next to a dam. A shaded area shows expected future bend movement; the setback is measured from the projected future toe of bank along a 4:1 slope to the toe of the dam.](../assets/images/detention/dry-detention/stream-morphology.png){ loading=lazy }
  <figcaption>Figure 9.3-2. Stream migration buffer, measured from the current or projected future toe of bank at 4:1.</figcaption>
</figure>

**Recreation and urban flood retrofits.** See [Ponding depth](#ponding-depth) for the depth limits that apply.

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 9.09 and 9.10. Items without a badge
are guidance that the sources do not tag. Where 9.09 and 9.10 tag the same item differently, the stronger tag is
used.

### Ponding depth

Avoid extreme ponding depths, to reduce risks to vegetation, public safety and erosion.
<span class="em em-target">Target</span> Depths are measured above the inlet of the lowest stage of the outlet
structure.

**Table 9.3-1. Maximum temporary storage depths**

| Storm | Preferred | Allowable |
| --- | --- | --- |
| CPv (1-year, 24-hour), **extended** only | {{ v('max_depth_cpv_pref_ft') }} | {{ v('cpv_ponding_max_ft') }} |
| 10-year, 24-hour | {{ v('max_depth_10yr_pref_ft') }} | {{ v('max_depth_10yr_allow_ft') }} |
| 100-year, 24-hour | {{ v('max_depth_100yr_pref_ft') }} | {{ v('max_depth_100yr_allow_ft') }} |

**Extended:** meeting the CPv storage within these depths often controls the size of the basin floor.

**Basins with recreation features.** Playing fields (soccer, football), playgrounds or open space can sit on a
higher plateau inside an extended detention basin. They flood in moderate to large storms (the
{{ v('db_rec_above_storm_yr') }} storm or larger) but stay dry most of the time. Set all recreation features above the
{{ v('db_rec_above_storm_yr') }}, 24-hour high water. Buildings must be outside the 100-year high water. Keep the lower
basin in native perennials, zoned by how often and how deep it floods. Use these depths instead of Table 9.3-1:

**Table 9.3-2. Maximum depths, basins with recreation features**

| Storm | Preferred | Allowable |
| --- | --- | --- |
| CPv | {{ v('db_rec_depth_cpv_pref_ft') }} | {{ v('db_rec_depth_cpv_allow_ft') }} |
| 5-year, 24-hour | {{ v('db_rec_depth_5yr_pref_ft') }} | {{ v('db_rec_depth_5yr_allow_ft') }} |
| 10-year, 24-hour | {{ v('db_rec_depth_10yr_pref_ft') }} | {{ v('db_rec_depth_10yr_allow_ft') }} |
| 100-year, 24-hour | {{ v('db_rec_depth_100yr_pref_ft') }} | {{ v('db_rec_depth_100yr_allow_ft') }} |

<figure markdown>
  ![Plan of a rectangular basin with an L-shaped native planting area on the low side and a raised turf field in one corner. Labels give the field above the 5-year outlet level (outlet plus 4 ft), CPv at outlet plus 3 ft, a 12 ft access path around the dam, 6:1 and 3:1 maximum slopes, a forebay, swale at 1.5%, pilot channel, auxiliary spillway and multi-stage outlet.](../assets/images/detention/dry-detention/recreation-features.png){ loading=lazy }
  <figcaption>Figure 9.3-3. Recreation features within an extended detention basin.</figcaption>
</figure>

**Urban flood storage retrofits.** Some older basins were built in flood-prone areas for local flood control, with no
thought for small storms. They may be good candidates for retrofit to extended detention. New flood storage may also
be built in heavily developed areas, often with deeper ponding to get the most flow reduction from the space. Use
these depths:

**Table 9.3-3. Maximum depths, urban flood storage retrofits**

| Storm | Preferred | Allowable |
| --- | --- | --- |
| CPv | {{ v('db_retro_depth_cpv_pref_ft') }} | {{ v('db_retro_depth_cpv_allow_ft') }} |
| 10-year, 24-hour | {{ v('db_retro_depth_10yr_pref_ft') }} | {{ v('db_retro_depth_10yr_allow_ft') }} |
| 100-year, 24-hour | {{ v('db_retro_depth_100yr_pref_ft') }} | {{ v('db_retro_depth_100yr_allow_ft') }} |

Because deeper water happens more often, post signs warning of rapidly rising water, or restrict access with fencing
or other means. Even so, design stormwater systems that treat water as a resource and invite safe public use wherever
possible. See [Safety and access](../planning/principles/safety.md) and
[Detention retrofits and hybrids](retrofits.md).

<figure markdown>
  ![Before and after plans of a flood control basin. Before: a rectangular basin with 3:1 slopes, a straight concrete flume and a large single-stage control structure. After: irregular, meandering side slopes, a forebay, a meandering pilot channel, native planting, a multi-stage outlet, CPv up to outlet plus 3.5 ft and 100-year depth up to outlet plus 12 ft, with a 12 ft access path.](../assets/images/detention/dry-detention/flood-basin-retrofit.png){ loading=lazy }
  <figcaption>Figure 9.3-4. Retrofit of a flood control basin to extended detention.</figcaption>
</figure>

### Setbacks

Provide these setbacks, measured horizontally from the edge of the area flooded in the 100-year storm and from the
upstream side of any dam and the downstream toe of the embankment. <span class="em em-essential">Essential</span>

| From | Setback |
| --- | --- |
| Building setback envelopes | {{ v('db_setback_building_ft') }} |
| Property line (unless common ownership, an easement or other right of access) | {{ v('setback_property_line_ft') }} |
| Septic tank or leach field (any component) | {{ v('db_setback_septic_ft') }} |
| Private water supply well | {{ v('setback_private_well_ft') }} |
| Public water supply well | {{ v('setback_public_well_ft') }} |
| Wells, where the watershed has hotspots | {{ v('setback_well_hotspot_ft') }} |

9.09 and 9.10 give "100 feet from wells". The public-well and hotspot rows apply the manual-wide decision on well
setbacks (contradictions register C-002). Groundwater rules are on
[Groundwater protection](../planning/principles/groundwater.md).

<figure markdown>
  ![Plan of a basin with setback lines from the 100-year high water and dam toe: 100 ft minimum to a well, 25 ft to a building, 50 ft from any septic component, and 10 ft to the property line.](../assets/images/detention/dry-detention/setbacks.png){ loading=lazy }
  <figcaption>Figure 9.3-5. Setbacks are measured from the 100-year high water and the toe of the dam.</figcaption>
</figure>

### Pretreatment

Without pretreatment, sediment settles across the basin and storage shrinks. Desired plants may die and invasive
species take hold where sediment builds up. A forebay keeps sediment in one place where it is easier to remove.

- Put sediment forebays (or equivalent pretreatment) at every point of concentrated inflow. Size pretreatment to hold
  {{ v('pretreat_dry_basin_pct_wqv') }} of the WQv (see the [pretreatment sizing table](../pretreatment/index.md#pretreatment-volume-by-downstream-practice)). Pretreatment is needed **even when the basin is not managing the
  WQv**. It may be left out for parts of the watershed that already pass through adequate pretreatment or a water
  quality practice upstream. <span class="em em-essential">Essential</span>
- Pretreatment may also be left out where a drainage area entering the basin is less than
  {{ v('pretreat_omit_area_ac') }}, already fully stabilized with permanent vegetation, and no more land disturbance is
  expected.
- Other pretreatment options are [grass swales](../pretreatment/grass-swales.md),
  [filter strips](../pretreatment/filter-strips.md) (best where water arrives as sheet flow) and
  [hydrodynamic separators](../pretreatment/hydrodynamic-separators.md) (often used on concentrated flow). Forebay
  design: [Sediment forebays](../pretreatment/forebays.md).

!!! info "Threshold for leaving out pretreatment"

    9.09 and 9.11 use 0.50 acres; 9.08 (wetlands) uses 0.25 acres. The value shown comes from the design values
    register and is under review (contradictions register C-031).

When forebays are used:

- Separate each forebay from the basin with a berm, reinforced low-head crossing, check dam or pipe, to slow the water
  and settle more sediment. <span class="em em-essential">Essential</span>
- Provide maintenance access to and from each forebay from a street or other access point.
  <span class="em em-essential">Essential</span>
- Keep the forebay pool (temporary or permanent) no more than {{ v('forebay_max_depth_ft') }} deep.
  <span class="em em-target">Target</span>
- Install a fixed vertical sediment depth marker, or an armored bottom, to show how much sediment has built up.
  <span class="em em-target">Target</span>
- Check inflow and outflow velocities so they will not cause erosion. <span class="em em-essential">Essential</span>
- Provide a way to dewater the forebay for sediment removal (a gated or valved drawdown pipe, a wet well for a
  temporary pump, or similar). <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** forebays catch much of the sand and grit spread on streets and parking lots in
  winter. Size the sediment storage and plan the cleanout schedule for it, and keep snow piles out of the forebay.</span>

!!! note "Construction sediment"

    A forebay sized for {{ v('pretreat_dry_basin_pct_wqv') }} of the WQv is not big enough for runoff from active
    construction. Where grading or other land disturbance upstream will start or continue after the basin is built,
    add sediment basins or enlarge the forebay to hold {{ v('pretreat_construction_cf_per_ac') }} of storage per
    disturbed acre drained.

<figure markdown>
  ![Cross-section of a dry forebay: an 8-inch perforated riser wrapped in filter aggregate behind a rock check dam about 2 ft high, an 8-inch PVC outlet pipe below, articulated concrete mat on the overflow and a 1% floor slope toward the basin.](../assets/images/detention/dry-detention/dry-forebay.png){ loading=lazy }
  <figcaption>Figure 9.3-6. One dry forebay option: perforated riser, filter aggregate, revetment check dam and articulated concrete mat.</figcaption>
</figure>

### Basin shape and size

- Fit the basin to the site topography: limit grading, and use shapes and finished grades that look natural.
- Make the basin longer than it is wide where feasible, to lengthen the flow path and avoid short-circuiting. A
  length-to-width ratio of at least {{ v('basin_length_width_min', 'value') }}:1 is desired.
  <span class="em em-target">Target</span>
- Bring concentrated inflow in far from the outlet; see
  [Design approaches to avoid](index.md#design-approaches-to-avoid).

### Pilot channels

- Pilot channels are recommended where steadier surface flow is expected, to carry it through the basin. They may not
  be needed where steady flow is unlikely (for example, a basin that serves only a parking lot).
- Options include an infiltration trench, wet swale, open-cell articulated concrete mat, bioswale or amended swale
  (Figure 9.3-7). Articulated or flexible concrete mats must have open cells so plants can grow between or in them.
  Never use a concrete pilot channel.
- Give the channel a meandering path, to lengthen flow through the basin.
- Use a slope of at least {{ v('db_pilot_slope_min_pct') }} (infiltration trenches with subdrains may be flatter), with
  side slopes as detailed. Make the channel only as deep as needed for daily base flow, so storm flows spread across
  the floor quickly. <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** a shallow, vegetated or stone channel is less likely to be blocked by ice than a
  narrow pipe. Where base flow continues in winter, expect icing at the outlet and keep the CPv orifice protected (see
  [Outlet structure](#outlet-structure)).</span>

<figure markdown>
  ![Three cross-sections of pilot channel options: an infiltration trench with filter aggregate over storage aggregate and an 8-inch subdrain; a wet swale 1 ft deep and 4 ft wide with 4:1 slopes; and articulated concrete mats 1 ft deep, 12 to 14 ft wide with 3:1 slopes.](../assets/images/detention/dry-detention/pilot-channels-1.png){ loading=lazy }
  <figcaption>Figure 9.3-7a. Pilot channel options: infiltration trench, wet swale, articulated concrete mats.</figcaption>
</figure>

<figure markdown>
  ![Two cross-sections: a bioswale with filter vegetation and bioswale plants over engineered soil and a subdrain, and an amended swale with amended soil under filter and bioswale vegetation.](../assets/images/detention/dry-detention/pilot-channels-2.png){ loading=lazy }
  <figcaption>Figure 9.3-7b. Pilot channel options: bioswale and amended swale.</figcaption>
</figure>

### Basin floor

- Grade the floor at {{ v('basin_floor_slope_turf_pct') }} or steeper where it will be turf. Where it will be native
  vegetation, the minimum may be reduced to {{ v('db_floor_slope_native_pct') }}. Flatter floors may need careful plant
  choices. <span class="em em-target">Target</span>

### Perimeter slopes

Grade the perimeter with slopes that are stable and can be mowed.

- Use {{ v('basin_slope_below_cpv_h', 'value') }}:1 or flatter below the CPv high water (1-year, 24-hour storm).
- Elsewhere, {{ v('db_perimeter_slope_rec_h', 'value') }}:1 or flatter is recommended.
  <span class="em em-target">Target</span>
- Slopes may be as steep as {{ v('db_perimeter_slope_max_h', 'value') }}:1 in select areas, and no steeper.
  <span class="em em-essential">Essential</span>
- Flatter slopes may be needed for the site's soils.
- Avoid walls and retaining structures in and around the basin as much as possible. They block maintenance access,
  can be damaged by rapidly changing water levels and hurt the basin's appearance.
  <span class="em em-target">Target</span>

<figure markdown>
  ![Plan of a teardrop-shaped dry ED basin with labels: forebay with armored bottom at the inflow, earth berm or rock check dam separating forebay from basin, maintenance path around the rim, pilot channel down the middle, minimum floor slope 0.5% in native areas or 1.5% in turf, 6:1 maximum slope below the 1-year high water, auxiliary spillway, multi-stage outlet, dam embankment and principal spillway.](../assets/images/detention/dry-detention/typical-features.png){ loading=lazy }
  <figcaption>Figure 9.3-8. Typical features of an extended dry detention basin.</figcaption>
</figure>

<figure markdown>
  ![Two cross-sections through a dry basin showing the 1-year high-water level low in the basin and the 100-year high-water level near the top of the slopes. Vertical scale exaggerated 10 times.](../assets/images/detention/dry-detention/cross-section.png){ loading=lazy }
  <figcaption>Figure 9.3-9. Cross-sections showing the CPv (1-year) and 100-year high-water levels.</figcaption>
</figure>

### Outlet structure

Outlet design (orifices, weirs, risers, trash racks and the multi-stage structure) is on
[Outlet structures](../components/outlets.md). Items specific to dry basins:

- Use a multi-stage outlet where needed to meet the release rates for the different storms.
  <span class="em em-target">Target</span>
    - **Extended:** the lowest stage is the CPv outlet, usually a small-diameter pipe. Higher stages (weirs, pipes or
      orifices) control larger storms; the primary spillway (pipe or box conduit) controls the largest storm. An
      orifice plate on the primary spillway can control the rate where a larger pipe is needed to lower outfall
      velocity.
    - **Traditional:** the lowest stage is sized for the smallest storm the basin controls (in the example below, the
      2-year storm).
- Use perforated risers or other features with several small openings instead of a single orifice smaller than
  {{ v('drilled_cap_threshold_in') }}, or protect the small opening from debris and animals with guards or screens.
  **Extended:** where the CPv orifice must be smaller than {{ v('drilled_cap_threshold_in') }}, a threaded cap with a
  hole drilled in its centre can be used. Keep the openings of any upstream inlet or grate smaller than the CPv orifice.
  (Smallest orifice size: contradictions register C-023.)
- Grates can sit above the structure or angled within it, with bars at
  {{ v('db_pond_bar_spacing_in', 'value') }} to {{ v('trash_rack_bar_spacing_max_in') }} spacing. A grate or trash rack
  on the larger openings must keep small children out (see [Safety](#safety)).
- **Extended:** a perforated pipe subdrain for the pilot channel can connect to the outlet structure, with an optional
  1 in or 3 in clean aggregate filter around the low-flow inlet. Position the structure in the slope where possible,
  for appearance.
- <span class="cr">:material-snowflake: **Winter:** small CPv openings can freeze shut or be blocked by ice and frozen debris. Place the
  low-flow inlet where it is not buried by plowed snow, protect it with a grate that sheds ice, and check it after
  thaws. A blocked CPv stage fills the basin with meltwater and leaves the floor saturated into spring.</span>

<figure markdown>
  ![Cutaway of a multi-stage outlet structure in a basin side slope: the lowest stage is a Hickenbottom or perforated pipe inlet in filter aggregate feeding a small-diameter CPv pipe; higher stages are weirs or openings in the structure with a grate above; the primary spillway pipe leaves the bottom; notes cover an optional threaded cap with a centre-drilled hole when the CPv orifice must be under 4 inches, an optional orifice plate, and a perforated subdrain for the pilot channel.](../assets/images/detention/dry-detention/multi-stage-outlet.png){ loading=lazy }
  <figcaption>Figure 9.3-10. Elements of a multi-stage outlet for extended detention.</figcaption>
</figure>

### Dam and auxiliary spillway

Embankment design, seepage control along conduits and the Iowa dam safety rules are on
[Embankments, spillways and dam safety](../components/embankments.md). The values below are those stated in 9.09
and 9.10.

- Build the dam of suitable, low-permeability (usually clay) embankment material.
- Make the dam crest at least {{ v('dam_crest_width_ft') }} wide, with a {{ v('db_dam_crown_ft') }} rise from the
  centre to the outer edge. Where the whole basin can be reached from adjacent pavement, the crest may be
  {{ v('db_dam_crest_width_small_ft') }} wide, with the same rise.
- Make dam side slopes no steeper than {{ v('embankment_slope_max_h', 'value') }}:1
  ({{ v('db_embankment_slope_pref_h', 'value') }}:1 recommended).
- Put the auxiliary (emergency overflow) spillway at one end of the dam, on the downstream side of the basin, and
  preferably not in fill. <span class="em em-essential">Essential</span>
    - Keep its crest level along the dam centreline, to make the weir as long as possible.
      <span class="em em-essential">Essential</span>
    - Protect it from erosion, based on the expected velocity and how often it overflows.
      <span class="em em-essential">Essential</span>
    - Direct it where it will not harm downstream properties, buildings or infrastructure.
      <span class="em em-essential">Essential</span>
    - Flowage easements may be needed to keep buildings, fences and other obstructions out of the overflow path
      downstream. <span class="em em-essential">Essential</span>
- Set the dam crest at least {{ v('dam_freeboard_ft') }} above the 100-year, 24-hour high water, and at least
  {{ v('aux_spillway_below_crest_ft') }} above the auxiliary spillway crest.
  <span class="em em-essential">Essential</span> Local jurisdictions and the Iowa DNR may require more freeboard.
- Design all embankments and spillways to State of Iowa dam safety guidelines, as applicable.
  <span class="em em-essential">Essential</span>
- Pipe conduits through the dam must include seepage control. Seepage along a pipe can erode the dam and, in extreme
  cases, breach it. Seepage collars have often proved ineffective. <span class="em em-essential">Essential</span>
- <span class="cr">:material-snowflake: **Winter:** do not store plowed snow on the dam crest or in the auxiliary spillway, where it
  blocks the overflow during a rain-on-snow event.</span>

### Outfalls

Outfall protection and energy dissipation are on [Outfalls and energy dissipation](../components/outfalls.md).

- Place outfalls in stable locations with enough erosion protection. <span class="em em-essential">Essential</span>
  Options are a pipe outfall to the surface, a swale or a level spreader; a connection to a storm sewer or culvert; or
  an outfall to a stream or river.
- Where the outfall goes to a stream, watch for bank erosion and stream movement. Avoid the outside of bends, where
  shear stress is high. Set the outfall as close to the normal flow level as possible to limit erosion and downcutting.
  <span class="em em-target">Target</span>
- Place revetment or other protection at pipe outlets. Check outfall velocities for the 100-year storm. If needed,
  enlarge the outfall pipe to lower velocity (and design the outlet so the release rates are still met), or build a
  stilling basin. <span class="em em-essential">Essential</span> The limit for an outfall to a surface channel is
  {{ v('outfall_velocity_surface_max_fps') }} (see [Sizing](#sizing), step 11).

### Maintenance access

General guidance is on [Maintenance and ownership](../planning/principles/maintenance.md).

- Provide a maintenance path around the basin, with access to forebays, pretreatment devices, spillways, outlet
  structures and pipe outfalls. <span class="em em-essential">Essential</span>
- Make the path at least {{ v('access_path_width_ft') }} wide, with a cross slope of no more than
  {{ v('access_path_cross_slope_max_pct') }} ({{ v('db_access_cross_slope_pref_pct') }} preferred;
  {{ v('db_access_paved_cross_slope_pct') }} for paved trails and drives).
- For smaller basins, a perimeter path is optional if every part of the basin can be reached within
  {{ v('db_access_reach_ft') }} (measured horizontally) of a point where equipment can be staged.
- Keep trees and woody plants off the path. A mowed or paved path can also serve as a fire break where vegetation is
  managed with fire.
- Build it to carry maintenance vehicles and equipment. It can be a mowed path or a paved trail or drive. Shared-use
  paths and trails can serve both purposes.
- Connect the path to a public or private road. Keep it entirely on property owned by the party responsible for
  maintenance, or in a recorded access easement.
- <span class="cr">:material-snowflake: **Winter:** if snow is stored in the basin, keep the path to the outlet structure clear so it
  can be reached during thaws.</span>

<figure markdown>
  ![Plan of a basin with a maintenance path around the rim reaching the forebays, auxiliary spillway, multi-stage outlet, dam embankment and outfall, and a cross-section of the path showing a 12 ft minimum width and an optional paved trail, with cross slope 8% maximum, 5% preferred and 1.5% for paved trails and drives.](../assets/images/detention/dry-detention/maintenance-path.png){ loading=lazy }
  <figcaption>Figure 9.3-11. Maintenance path layout and cross-section.</figcaption>
</figure>

### Safety

General guidance is on [Safety and access](../planning/principles/safety.md).

- Design all embankments and spillways to State of Iowa dam safety guidelines, as applicable.
  <span class="em em-essential">Essential</span>
- Fencing detention areas is generally not desirable, but the local review authority may require it.
  <span class="em em-target">Target</span>
- A grate or trash rack on the larger openings of the multi-stage outlet must keep small children out.
  <span class="em em-essential">Essential</span>
- Pipe outfalls taller than {{ v('db_outfall_rail_height_in') }} may need a fence or railing to reduce fall risk.
  <span class="em em-essential">Essential</span>
- <span class="cr">:material-snowflake: **Winter:** ice on a dry basin floor after a thaw is thin and uneven, and snow piles can hide
  the outlet structure. Signs about rapidly rising water (see [Signage](#signage)) also cover these hazards.</span>

## Sizing

Site design credits lower the curve numbers and the storage a basin needs; count them first (see [Site design practices](../site-design/index.md) and the [calculator](../tools/bmp-calculator.md)).

Shared methods are linked, not repeated: [Estimating detention storage](storage-estimating.md),
[Storage routing](../components/storage-routing.md), [Outlet structures](../components/outlets.md) and
[Water quality volume and small storms](../hydrology/water-quality-volume.md).

**Procedure**

1. **Check feasibility.** Confirm the site suits a dry basin; see [When to use it](#when-to-use-it).
2. **Check requirements.** Review state and federal permits (NPDES, Joint Permit Application), the special cases
    above, and any local, surface water or watershed rules. (Dam safety is checked in step 7.)
3. **Model the watershed.** Build a TR-55 model for natural, existing and proposed conditions, and record the peak
    flow and volume for each storm in [Storms to study](storage-estimating.md#storms-to-study).
    **Extended:** find the CPv release rate with the procedure on
    [Water quality volume and small storms](../hydrology/water-quality-volume.md). Calculate the WQv to size the
    forebays, even though the basin does not treat the WQv; skip this if pretreatment is provided upstream.
4. **Estimate storage.** Use [Estimating detention storage](storage-estimating.md) for each storm the basin manages:
    usually the 2-year to 100-year storms (**traditional**) or the CPv to 100-year storms (**extended**). Do this very
    early, so the land is reserved and the rest of the plan works around it.
5. **Size pretreatment.** {{ v('pretreat_dry_basin_pct_wqv') }} of the WQv; set the location, size and depth of each
    forebay.
6. **Preliminary grading.** Develop a grading plan and stage-storage table that hold the estimated volumes within the
    depths in [Table 9.3-1](#ponding-depth).
7. **Dam safety.** Check whether the dam needs a permit, using the dam height and the stage-storage table and the
    current Iowa DNR rules and Form 542-1014. See [Embankments, spillways and dam safety](../components/embankments.md).
8. **Route.** Enter the stage-storage table and outlet in TR-55 routing software and route each storm. Work from the
    bottom up: size the primary spillway pipe for the 100-year release, then the lowest stage, then each higher stage.
9. **Iterate.** Adjust the outlet or grading until every routed release rate is below the allowable rate and every
    depth is within Table 9.3-1.
10. **Finalize.** Update the model to match the final grading and outlet, and re-check rates and depths.
11. **Check velocities.** Check the outfall pipe velocity, \(V = Q/A\), and flow over the auxiliary spillway, for the
    100-year storm. Enlarge pipes, change geometry or add erosion protection as needed.
12. **Check the design.** Use the [design checklist](#design-checklist) and the review checklist on
    [Design review checklists](../plans/checklists.md). Make sure the final plans match the calculation report.

??? example "Worked example: extended dry detention for an 80-acre development (Region 8)"

    The same site is used on [Storage and detention overview](index.md#why-detention-is-needed) and
    [Wet ponds](wet-ponds.md#sizing).

    **Site data** (rainfall: Iowa "Region 8", south central, as printed in 9.10)

    | Proposed land use | Area | Soil group | Impervious | Soil quality restoration |
    | --- | ---: | :-: | ---: | --- |
    | Commercial | 20 ac | B | 73% | 4 in |
    | Multi-family | 15 ac | B | 65% | less than 4 in |
    | Single-family (includes the basin) | 45 ac | B | 43% | 8 in |
    | **Total** | **80 ac** | | | |

    Existing condition: row crop, contoured with crop residue, good condition, HSG B (CN 74). Providing less than
    {{ v('sqr_target_depth_in') }} of soil quality restoration is not encouraged; the lower levels are included only to
    show the calculation.

    **Steps 1 and 2.** The site is assumed suitable, with no jurisdictional wetlands, endangered species habitat or
    regulated flood areas, and not next to a stream. Rev and WQv are met upstream. The local rule limits larger storms
    to the lesser of the natural (meadow, same storm) rate and the existing 5-year rate.

    **Step 3. WQv** (for forebay sizing)

    | Land use | Area (ac) | Impervious | Open space with less than {{ v('sqr_min_depth_in') }} SQR | Adjusted impervious | Effective impervious area (ac) |
    | --- | ---: | ---: | ---: | ---: | ---: |
    | Commercial | 20 | 73% | 0% | 73.0% | 14.600 |
    | Multi-family | 15 | 65% | 35% | 82.5% | 12.375 |
    | Single-family | 45 | 43% | 0% | 43.0% | 19.350 |
    | **Total** | 80 | | | **57.9%** | **46.325** |

    Open space with less than {{ v('sqr_min_depth_in') }} of soil quality restoration counts as
    {{ v('unrestored_open_space_impervious_pct') }} impervious. With the method on
    [Water quality volume](../hydrology/water-quality-volume.md): Rv = 0.05 + 0.009 × 57.9 = 0.571;
    Qa = 0.571 × {{ v('wq_rainfall_in') }} = 0.714 in; **WQv = 0.714 / 12 × 80 ac × 43,560 = 207,330 cf**.

    **Step 3. Curve numbers and model results**

    | Land use | Area | Impervious (CN 98) | Open space poor, less than 4 in SQR (CN 79) | Fair, 4 in or more (CN 69) | Good, 8 in or more (CN 61) | Weighted CN |
    | --- | ---: | ---: | ---: | ---: | ---: | ---: |
    | Commercial | 20 ac | 73% | 0% | 27% | 0% | 90.17 |
    | Multi-family | 15 ac | 65% | 35% | 0% | 0% | 91.35 |
    | Single-family | 45 ac | 43% | 0% | 0% | 57% | 76.91 |
    | **Total** | 80 ac | | | | | **83** |

    Natural Tc = 94.8 min (NRCS lag equation, L = 3,675 ft, slope 3%, CN 58); existing Tc = 37.9 min; developed
    Tc = 22.1 min (TR-55).

    | Storm | Rain (in) | Natural peak (cfs) | Natural volume (cf) | Existing peak (cfs) | Existing volume (cf) | Developed peak (cfs) | Developed volume (cf) |
    | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
    | CPv (1-yr) | 2.77 | 3.1 | 59,100 | 42 | 221,000 | 106 | 364,000 |
    | 2-yr | 3.20 | 6.3 | 98,900 | 59 | 300,000 | 136 | 463,000 |
    | 5-yr | 3.99 | 15 | 191,000 | 95 | 459,000 | 193 | 655,000 |
    | 10-yr | 4.74 | 26 | 298,000 | 131 | 623,000 | 249 | 846,000 |
    | 25-yr | 5.90 | 48 | 491,000 | 191 | 896,000 | 336 | 1,150,000 |
    | 50-yr | 6.90 | 70 | 678,000 | 243 | 1,140,000 | 412 | 1,420,000 |
    | 100-yr | 7.98 | 95 | 898,000 | 303 | 1,420,000 | 494 | 1,710,000 |

    **CPv release rate** (procedure on [Water quality volume](../hydrology/water-quality-volume.md)):
    Qa = 364,000 cf × 12 / (80 ac × 43,560) = 1.25 in; qu = 106 cfs × 640 / 80 ac / 1.25 in = 678 csm/in; from the
    detention time chart, qo/qi = 0.03; **qo = 0.03 × 106 = 3.2 cfs**.

    **Step 4. Storage estimates.** Larger storms are limited to the natural rate, except the 100-year, which is
    limited to the existing 5-year rate (95 cfs; the natural 100-year rate is also 95 cfs).

    | Storm | qo (cfs) | qi (cfs) | qo/qi | Vs/Vr | Vr (cf) | Vs (cf) | Vs × {{ v('detention_storage_fs', 'value') }} (cf) |
    | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
    | CPv (1-yr) | 3.1 | 106 | 0.03 | 0.6431 | 364,000 | 234,000 | 269,200 |
    | 2-yr | 6.3 | 136 | 0.05 | 0.6203 | 463,000 | 287,195 | 330,300 |
    | 5-yr | 15 | 193 | 0.08 | 0.5808 | 655,000 | 380,406 | 437,500 |
    | 10-yr | 26 | 249 | 0.11 | 0.5489 | 846,000 | 464,338 | 534,000 |
    | 25-yr | 48 | 336 | 0.14 | 0.5095 | 1,150,000 | 585,970 | 673,900 |
    | 50-yr | 70 | 412 | 0.17 | 0.4837 | 1,420,000 | 686,806 | 789,800 |
    | 100-yr | 95 | 494 | 0.19 | 0.4633 | 1,710,000 | 792,231 | 911,100 |

    **Step 5. Pretreatment.** {{ v('pretreat_dry_basin_pct_wqv') }} × 207,330 cf = 20,733 cf. The watershed enters
    through two pipes; with flow split equally, each forebay holds at least 10,367 cf, no more than
    {{ v('forebay_max_depth_ft') }} deep. (In practice, size each forebay for its own sub-watershed.)

    **Step 6. Preliminary grading.** Basin floor at elevation 100.00 (a dry basin, so the area at 100.00 is
    effectively zero), native plantings so the floor slope is {{ v('db_floor_slope_native_pct') }}, side slopes no
    steeper than {{ v('basin_slope_below_cpv_h', 'value') }}:1 up to the CPv high water and
    {{ v('db_perimeter_slope_rec_h', 'value') }}:1 above. The basin is roughly triangular to match the sub-watershed
    boundaries.

    | Stage (ft) | Elevation | Contour area (sf) | Incremental storage (cf) | Total storage (cf) | Target, Vs × {{ v('detention_storage_fs', 'value') }} (cf) |
    | ---: | ---: | ---: | ---: | ---: | ---: |
    | 0 | 100 | - | - | - | |
    | 1 | 101 | 30,515 | 15,402 | 15,402 | |
    | 2 | 102 | 129,674 | 80,095 | 95,497 | 269,200 (CPv) |
    | 3 | 103 | 290,000 | 210,540 | 306,037 | 534,000 (10-yr) |
    | 4 | 104 | 307,135 | 296,548 | 602,584 | |
    | 5 | 105 | 315,247 | 311,191 | 913,775 | 911,100 (100-yr) |

    The CPv fits at about 3 ft, the 10-year between 3 and 4 ft and the 100-year below 5 ft. An auxiliary spillway is
    set at 105.00 to pass storms larger than the 100-year.

    **Step 7. Dam safety.** About 914,000 cf (21.0 acre-feet) of temporary storage, a dam less than 5 ft high (the
    basin is mostly excavated) and no permanent pool. Even assuming the basin is inside a city and discharges through
    it, not all the conditions for a permit in Iowa DNR Form 542-1014 are met, so no dam permit is needed. A taller
    dam or more storage could change this; confirm with the permitting agency.

    **Step 8. Preliminary outlet.**

    - *Primary spillway (100-year).* Outfall pipe flowline at 93.00. Target 95 cfs at the 100-year target high water
      (105.00). With the orifice equation, \(A = Q / [C_d\sqrt{2gh}]\), \(C_d\) = {{ v('orifice_cd', 'value') }} and
      h = 105.00 − 93.00 − 1.5 = 10.5 ft: A = 95 / [0.6 × (2 × 32.2 × 10.5)<sup>0.5</sup>] = 6.1 sf. A 33 in pipe
      (5.9 sf) is a good first trial (see Correction below).
    - *CPv orifice.* Target 3.2 cfs at the CPv target high water (102.00); h = 102.00 − 100.00 = 2.0 ft:
      A = 3.2 / [0.6 × (2 × 32.2 × 2.0)<sup>0.5</sup>] = 0.470 sf; d = 2 × (0.470 / π)<sup>0.5</sup> = 0.774 ft.
      Try 9 in. Routing gives 3.46 cfs, more than 3.2 cfs, so the orifice is reduced to 8 in.
    - *Upper stages.* A 4 ft rectangular weir (C = {{ v('weir_c_rectangular', 'value') }}) at 102.80 (front face of a
      4 ft × 4 ft structure) gives 14 cfs in the 10-year storm (allowed 26). Further weirs on the other three sides
      (103.80 and 104.30) and a broad-crested auxiliary spillway (C = {{ v('weir_c_broad_crested', 'value') }}, 40 ft
      long) at 105.00 were tried in seven iterations.

    **Step 9. Adjust grading.** The CPv high water in the iterations reached 102.73 (2.73 ft), more than the
    {{ v('cpv_ponding_max_ft') }} allowable. The floor and lower slopes were regraded (slopes above the CPv no steeper
    than {{ v('db_perimeter_slope_rec_h', 'value') }}:1):

    | Stage (ft) | Elevation | Contour area (sf) | Incremental storage (cf) | Total storage (cf) |
    | ---: | ---: | ---: | ---: | ---: |
    | 0 | 100 | - | - | - |
    | 1 | 101 | 75,195 | 37,742 | 37,742 |
    | 2 | 102 | 231,890 | 153,542 | 191,284 |
    | 3 | 103 | 395,569 | 313,729 | 505,013 |
    | 4 | 104 | 404,701 | 400,135 | 905,148 |
    | 5 | 105 | 413,935 | 409,318 | 1,314,466 |

    With the larger floor, the fourth weir is not needed. **Final outlet:** 33 in primary spillway at 93.00; 8 in CPv
    orifice with invert at 100.00; 4 ft weir at 102.80; 12 ft weir at 103.80; auxiliary spillway at 105.00.

    | Storm | Allowed (cfs) | Routed outflow (cfs) | High water | Depth (ft) |
    | --- | ---: | ---: | ---: | ---: |
    | CPv (1-yr) | 3.1 | 2.5 | 102.21 | 2.21 |
    | 2-yr | 6.3 | 2.6 | 102.49 | 2.49 |
    | 5-yr | 15 | 4 | 102.98 | 2.98 |
    | 10-yr | 26 | 9 | 103.24 | 3.24 |
    | 25-yr | 48 | 14 | 103.65 | 3.65 |
    | 50-yr | 70 | 24 | 103.99 | 3.99 |
    | 100-yr | 95 | 43 | 104.32 | 4.32 |

    All release rates are below the allowable rates and all depths are within the allowable limits (the CPv depth is
    above the {{ v('max_depth_cpv_pref_ft') }} preferred depth but below the {{ v('cpv_ponding_max_ft') }} allowable).

    **Step 10.** The larger-storm releases are well below the allowable rates. The outlet could pass more flow, which
    might let the basin be smaller.

    **Step 11. Velocities.** 100-year outfall: V = 43.57 cfs / 5.94 sf (33 in pipe) = **7.3 fps**. The pipe connects
    to a storm sewer, so this is acceptable. If it discharged to the ground surface, check erosion protection (FHWA
    HEC-14; Iowa SUDAS 7E-10; see [Outfalls](../components/outfalls.md)). The auxiliary spillway is above the
    100-year high water, so no spillway velocity check is needed.

    **Forebay overflow check** (applies to both variants). Each forebay is separated from the basin by an earth berm
    protected with articulated concrete mat, acting as a broad-crested weir 30 ft long. With the 100-year inflow
    (494 cfs) split equally, Q = 247 cfs:
    \(H = [Q/(C L)]^{2/3} = [247/(2.6 \times 30)]^{2/3}\) = 2.2 ft; flow area = 30 × 2.2 = 65 sf;
    V = 247 / 65 = **3.8 fps** over the berm. Each forebay drains dry through a 12 in perforated PVC riser (½ in holes)
    to a 12 in solid PVC outlet set at the pilot channel invert.

??? example "Traditional variant of the same example"

    The traditional basin manages the 2-year to 100-year storms only (no CPv stage). Differences from the example
    above:

    - **Footprint.** At the preferred depths (10-year in 3 ft, 100-year in 5 ft), the first estimate is about
      534,000 / 3 = 178,000 sf for the 10-year and 911,100 / 5 = 182,220 sf for the 100-year.
    - **Pretreatment option: filter strip.** 1 acre of single-family area drains through a vegetated filter strip.
      Required strip width = 43,560 sf / 75 ft (longest inflow approach for mixed pervious and impervious areas) =
      581 ft, with 25 ft of flow length across the strip (slope over 2%; see
      [Vegetative filter strips](../pretreatment/filter-strips.md)). WQv of that acre at 43% impervious: Rv = 0.437,
      Qa = 0.546 in, WQv = 1,983 cf; {{ v('pretreat_dry_basin_pct_wqv') }} = 198 cf. The two forebays provide the rest:
      20,733 − 198 = 20,535 cf, or about 10,268 cf each.
    - **Lowest stage.** Sized for the 2-year release of 6.3 cfs at the 2-year target high water (102.00), centre of
      orifice at 100.5: h = 1.5 ft, A = 1.1 sf, d = 1.17 ft. A 13 in orifice was tried, then reduced to 12 in.
    - **Primary spillway.** h = 105.00 − 93.00 − 1.375 = 10.625 ft; A = 6.1 sf; 33 in pipe (5.9 sf).
    - **Final grading:**

        | Stage (ft) | Elevation | Contour area (sf) | Total storage (cf) |
        | ---: | ---: | ---: | ---: |
        | 1 | 101 | 100,000 | 50,000 |
        | 2 | 102 | 223,892 | 184,921 |
        | 3 | 103 | 239,094 | 416,414 |
        | 4 | 104 | 248,418 | 660,170 |
        | 5 | 105 | 257,907 | 913,332 |

    - **Final outlet:** 33 in primary spillway at 93.00; 12 in orifice at 100.00; 4 ft weir at 102.50; 12 ft weir at
      104.00.

        | Storm | Allowed (cfs) | Routed outflow (cfs) | High water |
        | --- | ---: | ---: | ---: |
        | 2-yr | 6.3 | 5.7 | 102.30 |
        | 5-yr | 15 | 8.9 | 102.83 |
        | 10-yr | 26 | 15 | 103.23 |
        | 25-yr | 48 | 29 | 103.86 |
        | 50-yr | 70 | 51 | 104.37 |
        | 100-yr | 95 | 85 | 104.90 |

        Routed storage used: 284,900 cf (2-year), 555,900 cf (10-year) and 1,022,400 cf (100-year), compared with
        estimates of 330,300, 534,000 and 911,100 cf.

    - **Dam safety:** 1,208,600 cf (27.75 acre-feet) of temporary storage including the forebays, dam under 5 ft: no
      dam permit needed under the same reasoning.
    - **Outfall velocity:** 85 cfs / 5.9 sf = **14.3 fps**. Acceptable into a storm sewer. If the pipe discharged to
      the ground surface it would need to be enlarged so the velocity is no more than
      {{ v('outfall_velocity_surface_max_fps') }} (with an orifice plate or other restriction at the outlet structure,
      or a change in pipe size at a downstream manhole), and the model re-run.

!!! warning "Correction"

    Errors in the 9.09 and 9.10 examples, corrected above (contradictions register C-079 and C-112):

    - **9.10, step 8:** the 100-year pipe head was computed from 102.0 (the CPv target) instead of 105.0 (the 100-year
      target), giving h = 7.5 ft and a 36 in first trial. With h = 10.5 ft, A = 6.1 sf, so a 33 in pipe is the right
      first trial. The example reached 33 in anyway after several iterations.
    - **9.10, step 8:** "3.46 cfs (< 3.2 cfs, NOT OK)" should read "> 3.2 cfs". The CPv orifice diameter is 0.774 ft,
      not 0.764 ft (still a 9 in first trial).
    - **9.10:** the CPv allowable rate is computed as 3.2 cfs but listed as 3.1 cfs (the natural 1-year peak) in the
      tables. Both give qo/qi = 0.03. Use the computed CPv rate in design.
    - **9.10:** Table 9.10-2.12 is titled "Iterations 2-4" but shows iterations 1 to 7; Table 9.10-2.14 is labeled
      "Iteration 8" with a column headed "(Iteration #7)". The final results are shown above as one table.
    - **9.09, step 7:** "The total storage is 42.0 acre-feet" should be 27.75 acre-feet, and "wetland primarily created
      through excavation" should read "basin". The conclusion (no permit) does not change.
    - **9.09:** the lowest stage is the "2-year" orifice, not a "2-year CPv orifice" (the CPv is the 1-year storm, and
      a traditional basin has no CPv stage). Table 9.09-2.9 is titled "Iterations 2-4" but shows iterations 1 and 2.
    - **9.09:** the 100-year footprint estimate of 181,780 sf uses 909,000 cf; with the 911,100 cf estimate it is
      182,220 sf (as in 9.11).
    - **Forebay berm check (9.09, 9.11):** the text gives the weir equation as "Q = 1.6 × L × h<sup>3/2</sup>" but
      uses C = 2.6. With C = 2.6, H = 2.16 ft (printed 2.1 ft), flow area 65 sf and V = 3.8 fps (printed 4.0 fps).
    - Old labels ("Table C8-1", "Table C8-3", "Chapter 3, Section 6", "Figure C3-S6-1", "Section 9.01-1.E") are
      replaced by links. "Wetland footprint included in this area" should read "basin footprint". The forebay and the
      dry basin are described in places as having a "permanent pool"; a dry forebay drains dry (C-110).
    - The Region 8 rainfall depths are not cited in 9.09 or 9.10. Use [Iowa design rainfall](../hydrology/rainfall.md).
      (C-052.)

## Vegetation and materials

Plant lists and seed mixes are on [Native landscaping and vegetation](../planning/vegetation.md).

- Provide a **landscaping plan** showing how permanent vegetation will be established and maintained. At a minimum:
  landscaping zones, plant species for each zone, planting plan, steps to prepare the planting bed (with any soil
  amendments) and sources of plant material. Base plant choices on how often and how long each zone floods.
- Consider separate zones for areas flooded more often, such as below the CPv high water.
    - **Wet mesic zone:** native vegetation in areas flooded during the CPv storm. **Extended:** wet mesic is
      preferred on the floor; turf is optional.
    - **Mesic or upland prairie zone, or turf:** areas not flooded during the CPv storm.
- Do not plant woody vegetation on the dam embankment, or let it grow within {{ v('no_woody_veg_from_toe_ft') }} of the
  toe of the embankment or the principal and emergency spillway structures. Roots damage them.
- Where possible, keep existing healthy native trees in the buffer area during construction.
- Over-compacted soils may need planting pits backfilled with looser topsoil for trees and shrubs.
- <span class="cr">:material-snowflake: **Winter:** choose salt-tolerant native species for the wet mesic zone and along the pilot
  channel and inlets, where salty meltwater collects. Do not plant the snow storage area with species that will be
  smothered or killed by salt and grit; a salt-tolerant turf or short grass mix is easier to restore each spring.
  See [Winter operations and low-salt design](../planning/principles/winter.md).</span>

<figure markdown>
  ![Plan of a basin showing three zones: wet mesic zone on the low floor (native vegetation flooded during the CPv storm, preferred to be wet mesic but turf optional), and upland prairie zone on the upper slopes not flooded during the CPv storm.](../assets/images/detention/dry-detention/landscaping-zones.png){ loading=lazy }
  <figcaption>Figure 9.3-12. Landscaping zones in an extended dry detention basin.</figcaption>
</figure>

## Construction

General construction requirements (SWPPP and NPDES General Permit No. 2 coverage when one acre or more is disturbed,
perimeter and interior erosion and sediment controls, phasing, observation, walk-through, acceptance and permit
close-out) are on [Construction and protection of practices](../planning/principles/construction.md). Items specific
to dry basins:

**Erosion and sediment control**

- Once the outlet works are installed, a skimmer or perforated riser can be connected to them so the basin works as a
  temporary sediment basin until the site is stabilized with permanent vegetation. As the dam is built, a temporary
  standpipe can serve the same purpose.
- See [Pretreatment](#pretreatment) for extra sediment storage while construction continues upstream.

<figure markdown>
  ![Plan of a basin under construction with a stabilized construction entrance, concrete blocks or mat, soil stockpile, earth berm or rock check dam at the forebay, silt fences or soil logs, wattles, construction limit fence, temporary standpipe, turf reinforcement mat and outfall protection.](../assets/images/detention/dry-detention/construction-stage.png){ loading=lazy }
  <figcaption>Figure 9.3-13. Construction-stage features and controls.</figcaption>
</figure>

**Sequencing**

1. **Demolition and clearing.** Tree removal may be limited to certain times of year to protect endangered species
    habitat; follow any permit conditions.
2. **Strip and stockpile topsoil.** This can be skipped where grading is shallow enough to stay within the topsoil.
3. **Rough grading.** Bring surfaces to within 6 in of final grade, ready for topsoil.
4. **Surface roughening.** Groove and loosen the surface to limit sheet and rill erosion and prepare a seedbed.
5. **Storm structures and pipes.** Installing the outlet works controls the water level, so the soil is drier for
    fine grading and seeding. **Extended:** stage the pipes and structures that bring runoff to the basin as late as
    possible.
6. **Verify elevations.** Survey structures and the basin surface. Confirm the storage will meet the plan,
    allowing for the soil quality restoration still to come, and adjust grading before that work.
7. **Soil quality restoration.** Re-spread stockpiled topsoil, free of rocks, debris and rubble, loosely; a depth of at
    least {{ v('sqr_target_depth_in') }} is strongly recommended. Do not move, grade or place wet topsoil. If topsoil is short, compost can build
    organic matter. See [Soil quality restoration](../site-design/soil-quality-restoration.md).
8. **Surface roughening** again after topsoil placement.
9. **Landscaping.** Seedbed preparation, temporary and permanent seeding, plugs, shrubs and trees.
10. **Establishment and maintenance period.** See [Operation and maintenance](#operation-and-maintenance).

<span class="cr">:material-snowflake: **Winter:** do not place or grade topsoil when it is frozen or saturated by snowmelt. If the
basin will sit over winter before seeding, stabilize it with mulch or erosion control blanket and keep the temporary
riser working.</span>

**Observation** (by the owner's representative, frequently)

- Topsoil stripping, stockpiling and re-spreading are done as specified.
- Rough grading matches the plan, and compaction test results meet requirements (often from a geotechnical
  engineer).
- Storm pipes and structures are installed to the planned size, location and elevation, with proper bedding and
  trench compaction. Watch any seepage protection being built. Keep structures free of sediment and debris, and
  inspect them again at the final walk-through.
- Soil quality restoration, roughening and seedbed preparation are complete before seeding.
- Seed, plugs, trees and shrubs delivered match the contract, and seed and mulch rates are correct.
- The as-built survey confirms the basin surface matches the design.
- Be present during establishment and maintenance work to confirm it is done.

**As-built records.** Include at least:

- rim and flowline elevations of all storm structures, pipes and other utilities;
- a topographic survey confirming the storage volumes and the elevations of the dam crest and auxiliary spillway;
- outlet structure details: rims, flowlines, weir crests, pipe sizes and orifice plates;
- confirmation that the required trees and shrubs are planted.

At the end of construction, clean out the forebays and clear sediment and debris from the pilot channel.

<figure markdown>
  ![Plan of a finished basin with notes: forebay cleaned out at end of construction; pilot channel clear of sediment and debris; post-construction survey to verify storage volumes, dam crest and auxiliary spillway crest; confirm elevations of the multi-stage outlet and pipes (rims, flowlines, weir crests, pipe sizes, orifice plates).](../assets/images/detention/dry-detention/post-construction-checks.png){ loading=lazy }
  <figcaption>Figure 9.3-14. Features to check after construction.</figcaption>
</figure>

## Operation and maintenance

General guidance on ownership, maintenance agreements and sediment disposal is on
[Maintenance and ownership](../planning/principles/maintenance.md). <span class="cr">For HOA boards and owners:
[For HOA boards and property owners](../stormwater-in-iowa/hoa-guide.md).</span>

**Responsibility:** name the party responsible for routine and long-term maintenance during design. Without this
work the basin loses storage, erodes, fills with invasive plants and its outlet fails.

**Establishment period (short term).** Where native vegetation is planted, plan at least
{{ v('db_establishment_yr') }} of more intensive maintenance to establish it and keep out invasive species (especially
cattails and volunteer trees). Use crews with experience maintaining native vegetation ({{ v('db_native_crew_experience_yr') }}
or more preferred). This work can be a separate "establishment and maintenance" contract covering the initial seeding
or planting and quarterly visits for {{ v('db_establishment_yr') }}, with the month and year of each task stated.

??? note "Establishment tasks, years one to three"

    **Year one, each visit**

    - Maintain erosion and sediment controls until perennial vegetation is fully established.
    - Cut native seeding areas (mower where accessible, or string trimmer) to keep weeds from setting seed. Do not cut
      lower than {{ v('db_mow_height_yr1_in') }}. Do not mow over mulched areas, plugs or planted perennials; trim around
      them.
    - Spot-treat weed-dominated areas larger than {{ v('db_repair_area_sf') }} with a systemic herbicide. Where native
      plants dominate, hand-wipe herbicide on invasive weeds and woody species without harming nearby natives. Remove
      the dead top growth of treated plants.
    - Add topsoil and rake to restore grade where rills are deeper than {{ v('db_rill_depth_in') }} and longer than
      {{ v('db_rill_length_ft') }}, or where areas larger than {{ v('db_repair_area_sf') }} have settled below grade.
    - Re-seed and mulch bare or sparse areas larger than {{ v('db_repair_area_sf') }}.
    - Prune dead wood from trees and shrubs, weed their mulch rings, and treat insects or disease only as needed.
      Follow label directions for all herbicides.

    **Years two and three, each visit**

    - Remove temporary erosion and sediment controls once perennial vegetation is fully established.
    - Cut parts of native areas where weeds are more than {{ v('db_weed_share_trigger_pct') }} of the plants, with a
      string trimmer, no lower than {{ v('db_mow_height_yr23_in') }}.
    - Where allowed, start controlled burns by qualified people in year three, every year or every other year.
    - Continue the spot treatment, regrading, re-seeding, mulching and tree care listed for year one.
    - On the final visit, remove tree staking wires but leave the stakes.
    - **Extended:** when spraying turf next to native areas, do not let spray drift or wash into the native plantings.

**Routine maintenance (long term)**

| Activity | Schedule |
| --- | --- |
| Inspect inlets and outlets for debris. Look for sediment buildup, channelized flow, erosion and streambank instability. Check the outfall for erosion, seepage or tunneling along the pipe. | At least annually, and after rain of {{ v('db_inspect_rain_in') }} or more |
| Inspect forebays and other pretreatment. | At least {{ v('db_forebay_inspections_per_yr') }} times a year |
| Remove sediment from forebays. | When {{ v('forebay_cleanout_pct_full') }} full, or at least every {{ v('forebay_cleanout_years') }} |
| Clean debris from inlet and outlet structures. | At least {{ v('db_outlet_cleanings_per_yr') }} times a year |
| Inspect for invasive vegetation and remove where possible. | Annually |
| Inspect the embankment and inlet and outlet structures for damage; repair. Note any hydrocarbon buildup and remove it. | Annually |
| Repair undercut or eroded areas. | When observed |
| Replace plants choked out by sediment. | Annually |
| Turf areas: mow, control weeds, re-sod or re-seed. Native areas: mow annually or burn, control weeds and invasive species, re-plant or re-seed. | Routinely; native areas annually |
| <span class="cr">:material-snowflake: **Late fall:** clear leaves and debris from the CPv inlet and grates; mark the outlet, forebays and inlets so plow crews and snow piles avoid them.</span> | Before the first snow |
| <span class="cr">:material-snowflake: **Winter:** after thaws and rain on snow, check that the CPv stage is not blocked by ice or frozen debris; clear safely from the maintenance path.</span> | As needed |
| <span class="cr">:material-snowflake: **Spring:** remove winter sand and grit from forebays and the snow storage area; check salt damage in the wet mesic zone and re-seed with salt-tolerant species.</span> | After snowmelt |

**Sediment disposal.** Sediment from basins that do not drain designated hotspots is not considered toxic or
hazardous and can be land-applied or taken to a permitted landfill. Testing may be required where a hotspot land use
drains to the basin. Sediment removed during construction is handled as the approved SWPPP directs. See
[Maintenance and ownership](../planning/principles/maintenance.md) for current hotspot and PFAS guidance.

## Signage

Signs are not required and often not needed. They can explain the basin's purpose and stormwater function to the
public, and tell maintenance staff what to avoid, such as frequent mowing of native areas and broad herbicide
spraying. **Extended, urban flood storage retrofits:** post signs about rapidly rising water (see
[Ponding depth](#ponding-depth)). See [Safety and access](../planning/principles/safety.md).

<figure markdown>
  ![An outdoor interpretive sign on a black metal frame in tall prairie grass, showing native plants and their root depths.](../assets/images/detention/dry-detention/signage-example.jpg){ loading=lazy }
  <figcaption>Figure 9.3-15. An educational sign at a stormwater practice.</figcaption>
</figure>

## Cost

9.09 and 9.10 have no cost information. Cost data is planned; see
[Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **Rev and WQv:** no credit for either variant. Pair with other practices. Forebays are required but do not, on
  their own, meet the WQv.
- **CPv:** **extended** only, when the routed CPv release is at or below the rate from the CPv procedure and the CPv
  drains over at least {{ v('cpv_drawdown_min_hr') }}.
- **Qp and Qf:** both variants, when routed release rates for the {{ v('qp_storms_yr') }} and {{ v('qf_storms_yr') }}
  storms are at or below the allowable rates.

See also [Credits for site design](../hydrology/credits.md) and [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).

## Design checklist

Regenerated from the tagged criteria above. Use it with the review checklist on
[Design review checklists](../plans/checklists.md). (9.09 and 9.10 refer to checklists "at the end of this section"
that were never attached; contradictions register C-116.)

**Essential**

- [ ] Rev and WQv met by other practices (the basin does not meet them).
- [ ] **Extended:** multi-stage outlet releases the CPv slowly, at or below the CPv procedure rate.
- [ ] Routed Qp and Qf release rates at or below the allowable rates (natural, or the local standard).
- [ ] Existing functional wetlands not disturbed; wetland screening and delineation done.
- [ ] Setbacks from the 100-year high water and dam toe meet the table (buildings, property lines, septic, wells).
- [ ] Pretreatment of {{ v('pretreat_dry_basin_pct_wqv') }} of the WQv at every concentrated inflow (unless treated upstream).
- [ ] Each forebay physically separated from the basin, with maintenance access.
- [ ] Forebay inflow and outflow velocities checked for erosion.
- [ ] Perimeter slopes no steeper than {{ v('db_perimeter_slope_max_h', 'value') }}:1 anywhere.
- [ ] Auxiliary spillway at one end of the dam, out of fill where possible, level crest, erosion-protected, directed away from property; flowage easements where needed.
- [ ] Dam crest at least {{ v('dam_freeboard_ft') }} above the 100-year high water and {{ v('aux_spillway_below_crest_ft') }} above the auxiliary spillway crest.
- [ ] Embankments and spillways meet State of Iowa dam safety guidelines; seepage control on conduits through the dam.
- [ ] Outfalls stable and protected; 100-year outfall velocity checked.
- [ ] Maintenance path around the basin to forebays, pretreatment, spillways, outlet and outfall (or within {{ v('db_access_reach_ft') }} of a staging point for small basins).
- [ ] Grate or trash rack keeps children out of larger outlet openings; railing considered at outfalls over {{ v('db_outfall_rail_height_in') }}.

**Target**

- [ ] Ponding depths within Table 9.3-1 (or Tables 9.3-2 or 9.3-3 where they apply).
- [ ] Prairie remnants, native vegetation and savanna woodland avoided or impacts limited.
- [ ] Forebay pool no more than {{ v('forebay_max_depth_ft') }} deep, with a sediment depth marker or armored bottom and a way to dewater it.
- [ ] Length-to-width ratio at least {{ v('basin_length_width_min', 'value') }}:1.
- [ ] Pilot channel slope at least {{ v('db_pilot_slope_min_pct') }}, only as deep as base flow needs, not concrete.
- [ ] Floor slope at least {{ v('basin_floor_slope_turf_pct') }} in turf or {{ v('db_floor_slope_native_pct') }} in native vegetation.
- [ ] Perimeter slopes {{ v('db_perimeter_slope_rec_h', 'value') }}:1 or flatter where possible; walls avoided.
- [ ] Multi-stage outlet used where needed for the release rates.
- [ ] Outfalls to streams away from outside bends and near normal flow level.
- [ ] Fencing only where the local authority requires it.

**Advisory**

- [ ] If in a flood-prone area: sediment and debris deposits evaluated, and extra maintenance planned.

**Also check** (untagged in 9.09 and 9.10)

- [ ] Slopes {{ v('basin_slope_below_cpv_h', 'value') }}:1 or flatter below the CPv high water.
- [ ] No single orifice smaller than {{ v('drilled_cap_threshold_in') }} without a perforated riser, drilled cap or guard; upstream grate openings smaller than the CPv orifice.
- [ ] Dam crest at least {{ v('dam_crest_width_ft') }} wide (or {{ v('db_dam_crest_width_small_ft') }} where reachable from pavement); dam slopes no steeper than {{ v('embankment_slope_max_h', 'value') }}:1.
- [ ] Access path at least {{ v('access_path_width_ft') }} wide, cross slope no more than {{ v('access_path_cross_slope_max_pct') }}, inside the owner's property or an easement, connected to a road.
- [ ] Landscaping plan with zones; no woody plants within {{ v('no_woody_veg_from_toe_ft') }} of the dam toe or spillways.
- [ ] Outside the 100-year floodplain, or an allowed exception; stream migration buffer provided.
- [ ] Party responsible for maintenance named; establishment contract for native plantings.

<div class="cr" markdown>

**Winter**

- [ ] Snow storage location decided; if in the basin, above the CPv high water and away from the outlet, forebays and spillway.
- [ ] Salt-tolerant species in the wet mesic zone and near inlets.
- [ ] CPv inlet protected from ice and snow piles; winter checks in the maintenance plan.

</div>

## References

- Federal Emergency Management Agency. *Technical Manual: Conduits Through Embankment Dams.* September 2005.
- Iowa Department of Natural Resources. *Technical Bulletin No. 16: Design Criteria and Guidelines for Iowa Dams.*
  December 1990 (or the current version). See also Iowa DNR Form 542-1014.
- Federal Highway Administration. *Hydraulic Design of Energy Dissipators for Culverts and Channels* (HEC-14).
- Iowa Statewide Urban Design and Specifications (SUDAS). *Design Manual*, Section 7E-10.
- Mississippi Watershed Management Organization. Level spreader at Heritage Park, Minneapolis (photo, as cited in
  9.09). <https://www.mwmo.org>
- North Carolina State University. "Urban Waterways: Level Spreader Update" (as cited in 9.09).
