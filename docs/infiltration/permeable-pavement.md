---
title: Permeable pavement
description: Permeable pavers, pervious concrete and porous asphalt over a stone reservoir that stores runoff until it soaks into the soil or drains slowly to an outlet.
---

# Permeable pavement

Permeable pavement carries traffic like conventional pavement, but lets water through. Rain and runoff drain through
gaps or voids in the surface into a layer of clean stone below. The stone stores the water until it soaks into the
soil or drains slowly through an underdrain to a channel, a detention area or the storm sewer.

Three surfaces are common in Iowa: **permeable pavers (PP)**, **pervious concrete (PC)** and **porous asphalt (PA)**.
Open-grid and grass pavers are a fourth, lighter-duty option. All of them use the same stone reservoir, so this page
covers them as one practice with three variants.

<figure markdown>
  ![Downtown main street in an Iowa town paved with grey permeable pavers, with angle parking and cars along both sides and two-story brick storefronts.](../assets/images/infiltration/permeable-pavement/permeable-paver-street-iowa.jpg){ loading=lazy }
  <figcaption>Figure 7.5-1. Permeable paver street in Iowa.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Infiltration](index.md) (or filtration and slow release where an underdrain is needed). Stores runoff in the stone under the pavement, in the same footprint as the pavement. |
    | **Unified Sizing Criteria** | WQv: the storage must hold the WQv and the surface must pass the WQv peak flow. CPv: a target, if feasible. Larger storms: possible with deeper or wider stone, chambers or intakes. See [Sizing](#sizing). |
    | **Typical uses** | Parking lots and parking lanes, low-speed residential streets, alleys, road shoulders, driveways, patios, plazas, sidewalks and streetscapes. Retrofits of existing pavement. |
    | **Site limits** | Contributing area no more than about {{ v('pp_cda_ratio_vehicular') }} times the pavement area ({{ v('pp_cda_ratio_pedestrian') }} for low-intensity uses). Surface slope under {{ v('pp_max_surface_slope_pct') }}. At least {{ v('pp_separation_ft') }} from subgrade to seasonal high water table. Not for roads over {{ v('pp_max_road_speed_mph') }}, high sediment loads, or known karst. |
    | **Relative cost** | Higher up-front cost than conventional pavement. Overall cost can be similar or lower once savings on pipes, intakes and other stormwater facilities are counted. See [Cost](#cost). |
    | **Maintenance effort** | Moderate and ongoing. Vacuum or sweep at least {{ v('pp_sweep_per_yr', 'value') }} times a year (spring and fall), inspect monthly, and keep sediment, mulch and sand off. |
    | **Winter performance** | Good. Melting snow and ice drain into the stone instead of refreezing on the surface, so there is less ponding and icing. Plowing is allowed. **Never use sand.** Use as little salt as possible: chloride passes straight through to groundwater. |

## When to use it

**Best fits**

- **Where space is tight or land is expensive.** Permeable pavement manages stormwater without any extra land. The
  storage is under the pavement you were going to build anyway.
- **In place of conventional pavement** on parking lots, parking lanes, low-speed residential streets, alleys, road
  shoulders, driveways, patios, plazas, sidewalks and boulevard areas.
- **Runoff from nearby impervious surfaces.** Roofs, sidewalks and conventional travel lanes can drain onto
  permeable pavement, within the [drainage area ratio](#drainage-area-and-run-on).
- **Retrofits.** Existing impervious surfaces can usually be replaced with permeable pavement. Remove the old pavement
  and base and build the stone reservoir before placing the new surface.

**Other benefits:** less ponding and icing, cooler runoff (the stone cools the water), better conditions for street
trees, a smaller heat island effect and less glare than standard asphalt. Underground utilities can be installed
under permeable pavers.

**Less suited**

- **High sediment or debris loads.** Not for sites that receive traffic from gravel or dirt roads, or that drain
  gravel lots, soil or mulch stockpiles, junkyards or woodland with heavy leaf and twig fall. These clog the surface
  and the practice fails early.
- **High-speed roads.** Not for roads with speed limits over {{ v('pp_max_road_speed_mph') }}.
- **Areas with frequent vehicle turning,** for pervious concrete, which may degrade faster there.
- :material-snowflake: **Winter:** sites where the owner will not commit to a no-sand winter policy, or where snow
  from large areas must be piled on the pavement. *(proposed addition)*

**Choosing a surface**

The choice depends on performance, structural load, the advantages and limits of each system, budget,
constructability and the look wanted. If maintenance is neglected and the surface clogs, pavers are usually easier
to repair than pervious concrete or porous asphalt.

=== "Permeable pavers (PP)"

    Concrete pavers set on clean, open-graded stone. Water drains through gaps between the pavers, which are filled
    with clean washed aggregate. (Some paver systems drain without joint aggregate.)

    | Advantages | Limitations |
    | --- | --- |
    | Pavers can be lifted and relaid, so spot repairs are easy. | Clogs with sediment if not maintained. |
    | Wide range of colors, textures and patterns. | Higher up-front cost than conventional pavement. |
    | No cure time. Machines can lay more than {{ v('ppx_pp_install_rate_sf_day') }} per machine. | Joint aggregate must be refilled after cleaning. |
    | Longest expected life: {{ v('ppx_longevity_pp_yr') }}. | |
    | Suits micro, small and large installations. | |

    <figure markdown>
      ![Brick-red permeable pavers in the parking lane and sidewalk of a small-town main street, with a concrete curb and grass boulevard.](../assets/images/infiltration/permeable-pavement/permeable-paver-street-parking.jpg){ loading=lazy }
      <figcaption>Figure 7.5-2. Permeable pavers in a parking lane and sidewalk.</figcaption>
    </figure>

=== "Pervious concrete (PC)"

    Concrete made with little or no fine aggregate, so connected voids let water through. It looks coarser than
    standard concrete.

    | Advantages | Limitations |
    | --- | --- |
    | Contractor certification and technical support from the American Concrete Institute (ACI) and the National Ready Mixed Concrete Association (NRMCA). | Must be mixed and placed correctly, or it will not drain and the surface will wear and look poor. |
    | Edges are stiff enough that no separate edge restraint is needed. | Cast in place; {{ v('ppx_pc_cure_days') }} covered cure. Most labor-intensive option. |
    | | Can degrade quickly where vehicles turn often. |
    | | Hard to restore after a major loss of permeability without replacing the course. Spot repairs are much harder than for pavers. |
    | | High failure rate if not maintained. Needs specialized cleaning equipment a few times a year. |

    <figure markdown>
      ![Light grey pervious concrete drive with a coarse, open texture, curving past trees and lawn.](../assets/images/infiltration/permeable-pavement/pervious-concrete-drive.jpg){ loading=lazy }
      <figcaption>Figure 7.5-3. Pervious concrete.</figcaption>
    </figure>

=== "Porous asphalt (PA)"

    Asphalt made without fines, so connected voids let water through. Void space is about {{ v('ppx_pa_void_pct') }},
    compared with {{ v('ppx_conventional_asphalt_void_pct') }} for conventional asphalt.

    | Advantages | Limitations |
    | --- | --- |
    | Placed with standard paving equipment; {{ v('ppx_pa_cure_hr') }} cure. | May have lower bearing capacity than pervious concrete. |
    | Mix design and installation guidance from many industry groups. | Sealcoats and overlays close the voids and end permeability. |
    | | Must be mixed and placed correctly. Spot repairs are much harder than for pavers. |
    | | Needs specialized cleaning equipment a few times a year. |

    <figure markdown>
      ![Dark porous asphalt parking lot next to a lighter conventional concrete drive, with parked cars and open land behind.](../assets/images/infiltration/permeable-pavement/porous-asphalt-parking.jpg){ loading=lazy }
      <figcaption>Figure 7.5-4. Porous asphalt in a parking lot, next to conventional concrete.</figcaption>
    </figure>

=== "Open-grid and grass pavers"

    A structural grid or web (open-grid, open-void or grass pavers) filled with stone or turf. Consider them only for
    light use, partial shade, and where irrigation is available and snow removal is not needed. They need a specific
    plant palette to succeed. Suitable for small residential areas, driveways and some large overflow areas. Not for
    heavy or frequent traffic. Evaluate traffic at each site, and plan for spring thaws and heavy rains.

    <figure markdown>
      ![Concrete grid pavers with square openings filled with grass.](../assets/images/infiltration/permeable-pavement/open-void-pavers.jpg){ loading=lazy }
      <figcaption>Figure 7.5-5. Open-void (grass) pavers.</figcaption>
    </figure>

**Comparison of the three main surfaces** (Table C8-S1-1)

| | Permeable pavers | Pervious concrete | Porous asphalt |
| --- | --- | --- | --- |
| Scale of application | Micro, small and large | Small and large | Small and large |
| Surface thickness | {{ v('ppx_pp_thickness_in') }} | {{ v('ppx_pc_thickness_in') }} | {{ v('ppx_pa_thickness_in') }} |
| Bedding aggregate | {{ v('pp_paver_bedding_in') }} of No. 8 | None | {{ v('pp_paver_bedding_in') }} of No. 8 |
| Filter aggregate | {{ v('pp_filter_layer_in') }} minimum of No. 57 | Optional | {{ v('pp_filter_layer_in') }} minimum of No. 57 |
| Storage aggregate | {{ v('pp_storage_depth_min_in') }} minimum ({{ v('ppx_storage_depth_pedestrian_in') }} for pedestrian uses) | Same | Same |
| Construction | No cure. Manual or machine placement. | Cast in place, {{ v('ppx_pc_cure_days') }} covered cure | Cast in place, {{ v('ppx_pa_cure_hr') }} cure |
| Minimum batch | None | {{ v('ppx_pc_min_batch_sf') }} | {{ v('ppx_pc_min_batch_sf') }} |
| Expected life | {{ v('ppx_longevity_pp_yr') }} | {{ v('ppx_longevity_pc_pa_yr') }} | {{ v('ppx_longevity_pc_pa_yr') }} |
| Overflow | Surface overflow or stormwater intake | Same | Same |
| Colors and textures | Wide range | Limited | Black or dark grey |
| If the surface clogs | Vacuum and replace joint aggregate | Replace the paved area, or add an intake so low spots drain | Same as pervious concrete |

The storage aggregate type differs for pervious concrete; see [Materials](#materials).

## Design criteria

!!! note "Proposed addition: emphasis levels (not in 8)"

    Chapter 8 does not tag its criteria with [design emphasis levels](../about/emphasis-levels.md). The badges on this
    page are proposed from the chapter's own wording: "must", "shall" or "required" → Essential; "should" →
    Target; "ideally" or "for best results" → Ideal; "recommended" or "consider" → Advisory; "not recommended",
    "should not" or "never" → Caution. The committee should confirm them. Chapter 8 itself calls the CPv "a target
    criteria", which matches.

### Design storm and Unified Sizing Criteria

- Design the pavement to treat, and safely convey, at least the water quality storm. The full WQv peak flow must pass
  through the pavement surface, and the storage must hold at least the WQv.
  <span class="em em-essential">Essential</span>
- Provide storage for the channel protection volume (CPv) if feasible. <span class="em em-target">Target</span>
- Consider safe conveyance of larger storms, without excess ponding or damage to property or structures. Confirm with
  the local jurisdiction which storms the system must handle. See [Larger storms](#larger-storms).
  <span class="em em-target">Target</span>

### Soils and underdrains

- Confirm the subgrade percolation rate with an on-site measurement. NRCS soil data can be used for a first estimate
  only. <span class="em em-essential">Essential</span>
- An underdrain is required where the subgrade percolation rate is less than {{ v('pp_underdrain_threshold_in_hr') }}
  (typically HSG C and D soils). <span class="em em-essential">Essential</span>
- Underdrains are recommended for all permeable pavement, even on permeable soils, as a fail-safe. Where one is not
  needed yet, it can be installed and capped at a downstream structure for future use if inspections show the soil
  is losing permeability. <span class="em em-advisory">Advisory</span>
- Do not place permeable pavement on fill soils unless it has an impermeable liner and an underdrain and a
  geotechnical report confirms the design. If unsuitable fill is found, remove and replace it or choose another
  practice. <span class="em em-caution">Caution</span>
- During site layout, keep the soils with the highest recharge and percolation rates for infiltration, and protect
  them. Soil testing methods are on [Site evaluation and soil testing](site-evaluation.md).

!!! info "Underdrain wording differs within Chapter 8"

    Chapter 8 says underdrains are "required" for HSG C and D soils, "should be considered" on sandy sites, and are
    "always recommended". These fit together as above: required below {{ v('pp_underdrain_threshold_in_hr') }},
    recommended everywhere else. 2009-era chapters used a {{ v('infil_min_rate_in_hr') }} minimum for infiltration
    without an underdrain; see the open issue on minimum rates (C-033).

### Groundwater, karst and hotspots

- Provide at least {{ v('pp_separation_ft') }} between the top of the subgrade and the seasonal high water table. If
  this is not possible, install an underdrain and an impermeable liner. Hydric soils in the soil survey or on site
  are a sign of a high water table. <span class="em em-essential">Essential</span>
- **Karst.** Permeable pavement is not recommended at sites with known karst features, especially large
  installations, because it can lead to sinkholes. Karst is common in northeast Iowa and found elsewhere (for example
  Floyd and Linn Counties). Check the Iowa DNR karst map and expect a geotechnical investigation.
  <span class="em em-caution">Caution</span>
    - Micro- and small-scale installations are acceptable in karst with an impermeable bottom liner and an underdrain.
      Pavers may be used with a liner if the karst is not too close to the surface.
    - Use carbonate storage aggregate to add chemical buffering.
- **Hotspots** (fueling stations, vehicle service and washing, outdoor loading, storage of liquids or hazardous
  materials, commercial nurseries, auto recyclers, public works yards, marinas, industrial rooftops and similar).
  Permeable pavement can be used, but not directly next to the source. <span class="em em-caution">Caution</span>
    - Near fueling stations and pumps, install and maintain liners and shutoff systems so a spill can be contained.
    - An impermeable liner is strongly recommended where a hotspot is nearby.
    - Do not use permeable pavement at hotspots with a high water table, in flood-prone areas or in other
      environmentally sensitive areas.
    - Evaluate each hotspot site case by case. Drawings, specifications and calculations must be signed and sealed by
      a licensed professional and reviewed by someone experienced with these systems.
- :material-snowflake: **Winter:** chloride from deicers passes through the stone and subgrade untreated. Chapter 8
  warns that salts "can infiltrate through the aggregate base to the subgrade and pollute groundwater." In wellhead
  protection areas, shallow aquifers and karst, plan for little or no salt, or use a liner and underdrain.
  *(proposed addition, building on 8.3.3)* See [Groundwater protection](../planning/principles/groundwater.md).

### Setbacks

Keep permeable pavement from being hydraulically connected to foundations. For small- and large-scale installations,
provide at least: <span class="em em-target">Target</span>

| From | Minimum horizontal distance |
| --- | --- |
| Building foundations (may be less with waterproofing) | {{ v('pp_setback_foundation_ft') }} |
| Private wells, septic tanks and drain fields | {{ v('pp_setback_private_well_ft') }} |
| Surface water (needs special consideration) | {{ v('setback_surface_water_ft') }} |
| Public water supply wells, and upgradient point sources with pollutant-generating activities (fueling, hazardous material handling, transload facilities) | {{ v('pp_setback_public_well_ft') }} |

Where the pavement is closer than the foundation setback, describe the waterproofing on the plans. The shared setback
table is on [Site evaluation and soil testing](site-evaluation.md).

### Drainage area and run-on

- Limit the contributing drainage area to about {{ v('pp_cda_ratio_vehicular', 'value') }} times the permeable
  pavement area for intensive uses (roads, parking and surfaces with higher pollutant loads), and
  {{ v('pp_cda_ratio_pedestrian', 'value') }} times for less intensive uses (driveways, patios and pedestrian areas).
  <span class="em em-target">Target</span>
- Even impervious areas upslope can carry debris onto the pavement. Control sediment at the source, or add a
  pretreatment strip or sump. See [Pretreatment](../pretreatment/index.md). <span class="em em-advisory">Advisory</span>
- Do not drain uncontrolled areas onto the pavement: gravel lots, mulch piles, soil stockpiles, unkept landscape
  areas, trash areas and hotspots. Where it can't be avoided (parking lot islands, for example), favor grass over
  mulch and plan extra maintenance. <span class="em em-caution">Caution</span>
- Runoff piped directly into the stone (bypassing the surface) needs pretreatment or must be free of sediment.
- Spread inflow out evenly; do not direct it to a single point.
- :material-snowflake: **Winter:** sand or cinders spread on nearby impervious surfaces that drain to the pavement
  will clog it (8.3.3). Make the no-sand rule cover every surface that drains onto the permeable pavement, and show
  it on the maintenance plan. *(proposed addition)*

| Appropriate to drain onto permeable pavement | Not appropriate |
| --- | --- |
| Well-maintained landscape and lawn areas | Gravel parking lots or other areas with gravel |
| Sidewalks and boulevard areas | Woodland with heavy leaf and twig fall |
| Urban streetscapes | Junkyards, waste areas, unkept landscape areas, trash piles |
| Roofs and conventional pavement | Uncontrolled landscape areas |

<figure markdown>
  ![Wet permeable paver parking area during rain, with water running onto it from the adjacent conventional asphalt parking lot.](../assets/images/infiltration/permeable-pavement/impervious-runoff-onto-pavers.jpg){ loading=lazy }
  <figcaption>Figure 7.5-6. Runoff from conventional pavement draining onto permeable pavers.</figcaption>
</figure>

### Slopes, baffles and terraces

- Keep the pavement surface slope under {{ v('pp_max_surface_slope_pct') }}. <span class="em em-target">Target</span>
- Under sloping pavement, build terraces, baffles or check dams in the subgrade so storage is available along the
  whole length. <span class="em em-essential">Essential</span>
- Keep the subgrade as flat as possible: under {{ v('ppx_subgrade_slope_max_pct') }} lengthwise and flat across, so
  water spreads and percolates evenly. A flat subgrade gives the most storage.
  <span class="em em-ideal">Ideal</span>
- Use a terraced subgrade where the pavement slope is {{ v('ppx_terrace_slope_pct') }} or more. Steep subgrades
  reduce storage and can let the pavement and base shift. Make sure water cannot flow out of the stone onto lower
  parts of the pavement. <span class="em em-advisory">Advisory</span>
- On steep surfaces, curb or area intakes at low points may be needed to get water into the stone.
- Include a separate subgrade grading plan in the plan set, especially where baffles or terraces are used.
- **Baffle spacing:** the toe of each upstream baffle should be no higher than the top of the next downstream
  baffle. Closer spacing adds storage. Baffle height is normally to the bottom of the filter aggregate, unless set
  lower because of slope. Provide drainage holes and weep holes (up to {{ v('ppx_weep_hole_max_in') }}) so each
  cell drains, and place the underdrain below the lowest baffle.
- **Baffle fabric:** choose a low-permeability nonwoven geotextile whose published flow rate (ASTM D4491, gallons per
  minute per square foot of baffle face) restricts flow but passes the storage volume in the desired time (typically
  {{ v('ppx_baffle_pass_time_hr') }}). A double layer, such as fabric over both sides of a stone mound, passes half
  the flow. Pick a fabric slightly faster than the design rate to allow for early fouling. Submit the flow-through
  calculations.

<figure markdown>
  ![Two cross-sections of sloped permeable pavement. Marked incorrect: the stone sits on a subgrade sloped more than 1 percent and water ponds only at the low end. Marked correct: the subgrade is stepped into terraces with baffles, so water is held evenly in each cell.](../assets/images/infiltration/permeable-pavement/subgrade-incorrect-correct.png){ loading=lazy }
  <figcaption>Figure 7.5-7. Incorrect and correct subgrade under sloped pavement. A terraced or baffled subgrade (or a near-flat subgrade under a sloped surface) uses the full storage. From Figure C8-S1-9.</figcaption>
</figure>

<figure markdown>
  ![Profile of sloped permeable pavement, 8 percent maximum, with vertical baffles of liner or fabric at intervals along the subgrade. Water is held behind each baffle. Drainage and weep holes of 1 to 2 inches let water pass. A perforated underdrain sits below the lowest baffle.](../assets/images/infiltration/permeable-pavement/detail-6a-baffle-profile.png){ loading=lazy }
  <figcaption>Figure 7.5-8. Baffle profile (Chapter 8 Detail 6A).</figcaption>
</figure>

<figure markdown>
  ![Section through a subgrade baffle cell, showing the baffle of impervious liner or engineering fabric, drainage holes, weep holes up to 2 inches, and edge restraint at least 8 inches deep extending to the bottom of the storage aggregate.](../assets/images/infiltration/permeable-pavement/detail-6b-baffle-section.png){ loading=lazy }
  <figcaption>Figure 7.5-9. Baffle section (Chapter 8 Detail 6B).</figcaption>
</figure>

### Structure and storage depth

- Have a licensed engineer calculate the structural depth of the base for the pavement type, traffic, subgrade
  strength, environment and manufacturer's requirements. Design the storage depth for the design storm. The deeper of
  the two governs. <span class="em em-essential">Essential</span> Structural design methods are not covered in this
  manual; see the [references](#references) (for example the SUDAS Design Manual and ASCE 58-10).
- Use clean washed aggregate, preferring sizes that add storage and structural stability. See
  [Materials](#materials).
- **Low-strength subgrades.** Where the soaked California Bearing Ratio is below {{ v('ppx_low_cbr_pct') }}, the
  subgrade may need compaction to {{ v('ppx_low_cbr_proctor_pct') }} of Standard Proctor density. Follow the
  geotechnical engineer, and design for the lower percolation rate that results (for example, add an underdrain).

### Drawdown

- Where the subsoil is suitable, set the storage depth from the measured percolation rate so the stone drains
  completely between storms:
    - Without a subdrain (full exfiltration): the subsoil drains the storage volume in {{ v('ppx_full_exfil_drain_hr') }}.
    - With a subdrain: the stored volume drains completely in {{ v('pp_subdrain_drawdown_hr') }}.
    - With extended detention: hold the WQv in the stone at least, and no more than, {{ v('ppx_ed_drawdown_hr') }}
      (in that order) before it leaves through the subsoil or underdrain.
    - The maximum storage depth is the depth that drains within {{ v('infil_drawdown_max_hr') }}.
  <span class="em em-target">Target</span>
- **Elevated underdrain.** On soils with high percolation rates, raise the underdrain so more volume is stored below
  it and infiltrates. Test the subgrade and show the water below the pipe will drain in the required time.
  <span class="em em-advisory">Advisory</span>

!!! info "Chapter 8 gives five different drawdown times"

    24-48 hours (full exfiltration, p. 16), 48 hours (subdrain, pp. 25 and 30), 48-72 hours (extended detention,
    p. 32; inspection, p. 49) and 72 hours (maximum depth definition, p. 11; construction step 4). The design
    example also mentions a "typical target retention time" of 12-48 hours. This page keeps each value where
    Chapter 8 uses it, flagged for the committee (C-029, C-014). A single rule is needed, for example "drain the
    design volume in no less than 24 and no more than {{ v('infil_drawdown_max_hr') }}".

### Underdrains (subdrains)

- Size the underdrain for the flow that cannot exfiltrate. Place it so at least {{ v('underdrain_coverage_pct') }} of
  the system is within 1 ft of an underdrain (about one pipe every {{ v('pp_subdrain_spacing_ft') }} across the
  pavement). <span class="em em-target">Target</span>
- Use pipe at least {{ v('pp_subdrain_min_diameter_in') }} in diameter for cleanout, and
  {{ v('ppx_underdrain_camera_in') }} where camera inspection is planned. See SUDAS Section 4040.
  <span class="em em-target">Target</span>
- Lay underdrains with a positive slope so they drain freely and can be flushed, especially on flat sites.
  <span class="em em-target">Target</span>
- Place underdrains in the storage aggregate, typically {{ v('ppx_underdrain_above_subgrade_in') }} above the
  subgrade, wrapped in clean washed aggregate. Treatment and volume goals may call for a higher placement.
- Run perforated pipe the full length of the cell, with solid pipe to the outlet. Install tees and wyes as needed,
  with cleanouts extended to the surface with vented caps. Cap the upstream (not downstream) ends.
- If the subdrain drains too fast, route it through an outlet control (orifice or weir) to slow the release. Put any
  adjustable outlet control in an adjacent manhole or structure that can be reached for inspection and maintenance.
  See [Outlet structures](../components/outlets.md).
- An underdrain trench below the storage aggregate may be needed with heavy clay soils, where percolation is not
  possible, where a liner is used, over shallow rock, or to reach the outlet elevation. Provide at least
  {{ v('ppx_trench_cover_in') }} of storage aggregate above the underdrain invert.
- :material-snowflake: **Winter:** keep the underdrain outlet above normal tailwater and protect it from freezing
  shut (for example, a sloped, open outfall that is not buried in plowed snow). A frozen outlet holds water in the
  base through freeze-thaw cycles. *(proposed addition)*

<figure markdown>
  ![Section of permeable pavers over optional filter aggregate and storage aggregate, with a fabric-wrapped trench at least 12 inches wide cut into the uncompacted subgrade holding a perforated underdrain 2 inches above the trench bottom.](../assets/images/infiltration/permeable-pavement/detail-4b-underdrain-trench.png){ loading=lazy }
  <figcaption>Figure 7.5-10. Permeable pavement with an underdrain trench (Chapter 8 Detail 4B).</figcaption>
</figure>

### Observation wells and access

- Provide at least one observation well at the low point of the system. Where the subgrade is terraced, provide one
  at the low end of each terrace. On a flat subgrade, place it near the center of the pavement.
  <span class="em em-essential">Essential</span>
- Observation wells are rigid perforated PVC, {{ v('ppx_obs_well_diameter_in') }} in diameter, with a screw-top,
  flush, traffic-rated cap (vandal-proof where needed). A well connected to the underdrain with a 45° wye doubles as
  a cleanout. An independent well can be set {{ v('ppx_obs_well_embed_in') }} into the stone to keep it from moving.
- Check performance by watching the drawdown after a storm larger than {{ v('wq_rainfall_in') }}.
- Provide safe access to all major components: manholes for crews and cameras, cleanouts for hoses and vacuum
  equipment and the underdrains, and observation wells for inspection, monitoring and pumping out in a failure.

!!! info "Observation well wording differs within Chapter 8"

    The text says observation wells are "recommended for large-scale projects" (p. 8), "recommended" (p. 32) and
    "strongly recommended for all permeable pavement applications, no matter the size" (p. 32). Detail 7B says "a
    minimum of one observation well shall be provided". This page follows the detail (C-029).

<figure markdown>
  ![Two observation well details. Left: a non-perforated standpipe with a flush traffic-rated screw cap connects to the underdrain through a 45-degree wye; the pipe end has a watertight cap. Right: an independent 3-inch minimum perforated PVC pipe set at least 4 inches into the stone, separate from the underdrain.](../assets/images/infiltration/permeable-pavement/detail-7b-observation-well.png){ loading=lazy }
  <figcaption>Figure 7.5-11. Observation wells, connected to or independent of the underdrain (Chapter 8 Detail 7B).</figcaption>
</figure>

<figure markdown>
  ![Flush square observation well lid set in permeable pavers.](../assets/images/infiltration/permeable-pavement/observation-well-cap.jpg){ loading=lazy }
  <figcaption>Figure 7.5-12. Flush observation well cap in permeable pavers.</figcaption>
</figure>

### Overflow and conveyance

- Provide conveyance, by surface flow or by intakes and pipes, for storms larger than the
  {{ v('pp_conveyance_storm_yr') }} 24-hour storm. <span class="em em-essential">Essential</span>
- Overflow options:
    - Intakes with rims flush with the pavement. Water that ponds on the surface flows into them. Design them so small
      storms do not bypass the pavement.
    - A perforated pipe laid level near the top of the stone, with perforations on the underside only, to carry
      excess flow once the base is full.
    - More storage: thicker stone, underground detention in the stone, or prefabricated chambers.
- Check outlet velocities and stabilize the outfall and any overland flow route.

!!! info "Conveyance threshold differs within Chapter 8"

    Part C of the calculations says conveyance is needed above the 5-year storm (p. 16). The design example uses the
    10-year storm (p. 27). Neither is newer. Flagged as C-029.

### Edge restraints and transitions

- Provide edge restraints around the perimeter of permeable pavers and porous asphalt, and wherever any permeable
  pavement meets existing asphalt or concrete in poor condition. They keep the pavement from shifting during heavy use
  and freeze-thaw cycles. Pervious concrete does not need a separate perimeter restraint.
  <span class="em em-essential">Essential</span>
- Use cast-in-place or precast concrete curbs. Flexible plastic or metal edging held with spikes is not recommended
  for vehicles (steel edging may be used where there is no traffic). <span class="em em-caution">Caution</span>
- For best results, extend edge restraints to the bottom of the storage aggregate (at least
  {{ v('ppx_edge_restraint_depth_in') }} deep) to prevent long-term heaving. <span class="em em-ideal">Ideal</span>
- **Next to conventional asphalt:** provide a concrete curb to the bottom of the storage aggregate. It protects the
  asphalt subgrade and gives room when the asphalt is resurfaced. Wrap the stone in engineering fabric, extending at
  least {{ v('ppx_fabric_lap_concrete_in') }} on the concrete side.
- **Next to conventional concrete:** use an engineering fabric barrier to keep water out of the concrete subgrade.
  Put fabric seams between the pavement surfaces for maintenance. An existing concrete edge may serve if a clean,
  straight saw cut is possible; otherwise add a concrete edge restraint.
- Compact the aggregate well along edges and against new restraints so the pavement does not settle.

<figure markdown>
  ![Section at the joint between permeable pavement and existing asphalt: a concrete edge restraint at least 8 inches deep extends to the bottom of the storage aggregate, with an expansion joint and non-shrink grout, and engineering fabric wrapping the stone.](../assets/images/infiltration/permeable-pavement/detail-5a-transition-asphalt.png){ loading=lazy }
  <figcaption>Figure 7.5-13. Transition to existing asphalt (Chapter 8 Detail 5A). Details 5B and 5C (transitions to existing and new concrete) are in the original chapter.</figcaption>
</figure>

### Engineering fabric and liners

- Choose engineering fabric to Iowa DOT Section 4196.01 (AASHTO M288) for subsurface drainage, meeting at least
  Survivability Classes 1 and 2. The engineer selects the geotextile for the site's soil and water conditions.
  Nonwoven fabric is typical. Fabric may not be needed, depending on the geotechnical report.
  <span class="em em-target">Target</span>
- Permeable fabric on the excavated sides and bottom is recommended to keep soil from piping into the stone.
  <span class="em em-advisory">Advisory</span>
- Use an impermeable liner where the geotechnical investigation shows a need: infill sites, hotspots, karst, next to
  foundations or similar. Place fabric on both sides of the liner and place stone carefully so it does not puncture.
  <span class="em em-target">Target</span>

### Floodplains, high loads and roads

- Build outside the 100-year floodplain unless the local jurisdiction grants a waiver. If the area floods, the
  surface must be vacuumed after the water goes down. Pavers are not recommended in flood-prone areas.
  <span class="em em-target">Target</span>
- Do not use permeable pavement where sediment, trash or debris loads are high. <span class="em em-caution">Caution</span>
- Do not use permeable pavement on roads with speed limits over {{ v('pp_max_road_speed_mph') }}. It has been used
  successfully on low-speed residential streets, parking lanes and shoulders. <span class="em em-target">Target</span>

### Snow, ice and salt in design

- :material-snowflake: **Winter:** show snow storage areas on the site plan, off the permeable pavement, on grass
  where sediment can settle out of the melt (8.3.3). Size them for the plowed area and keep them from draining back
  onto the pavement. *(proposed addition: Chapter 8 says where to put snow, but not that it belongs on the plans)*
- :material-snowflake: **Winter:** place permeable pavement where melt from snow piles, roofs and adjacent pavement
  would otherwise refreeze: building entrances, walks on the shady side of buildings, and low spots. The pavement
  drains melt before it freezes, so less deicer is needed there. *(proposed addition)*
- :material-snowflake: **Winter:** keep the base drained before freeze-up. Water held in the stone or subgrade at
  freeze-up can heave the surface. Check that the drawdown works in late fall, keep the underdrain outlet open, and
  extend edge restraints to the bottom of the stone. *(proposed addition; frost depth guidance is still needed, see
  [Winter operations](../planning/principles/winter.md))*
- :material-snowflake: **Winter:** specify pervious concrete with fly ash or slag (about
  {{ v('ppx_scm_class_c_pct') }} Class C or {{ v('ppx_scm_class_f_pct') }} Class F replacement) if calcium or
  potassium chloride may be used, since these can damage concrete otherwise (8.3.3). Magnesium chloride damages
  pavers and concrete and should never be used.

## Sizing

The hydraulic design volume is what remains after [site design credits](../site-design/index.md), including roofs disconnected onto restored lawn instead of onto the pavement; the [calculator](../tools/bmp-calculator.md) shows both.

!!! tip "Calculator planned"

    A [permeable pavement designer](../tools/index.md) is planned. It will follow the steps below and replace the IDALS
    workbooks. Until then, the workbooks are available as downloads from
    [Design review checklists](../plans/checklists.md):
    [simple, WQv only](https://www.iowadnr.gov/media/8945/download?inline) (8945),
    [standalone with large-storm detention](https://www.iowadnr.gov/media/8944/download?inline) (8944) and
    [multiple paver areas](https://www.iowadnr.gov/media/8946/download?inline) (8946). The workbooks have known
    errors (C-081); check their results by hand.

Size two depths and use the larger:

- **Structural depth (Part A):** the base needed to carry the traffic. A licensed engineer calculates it from the
  pavement type, use, subgrade strength, environment and manufacturer's requirements. Do this first: it often governs.
- **Hydraulic storage depth (Part B):** the stone needed to store the design volume.

The water quality storm is the minimum design storm. For larger storms, use the same steps with the larger design
volume. For detention design, see [Estimating detention storage](../detention/storage-estimating.md) and
[Storage routing](../components/storage-routing.md).

**Part B: hydraulic storage, in seven steps**

1. **Compute the WQv.** Use the short-cut method with P = {{ v('wq_rainfall_in') }}:
   \(R_v = {{ v('rv_intercept', 'value') }} + {{ v('rv_slope', 'value') }}\,I\) and
   \(WQ_v = 43{,}560 \times P \times R_v \times A / 12\) (A in acres, WQv in cubic feet). See
   [Water quality volume](../hydrology/water-quality-volume.md).
2. **Compute peak flows.** Find the WQv peak flow \(q_{wq}\) with TR-55 and the adjusted curve number for the WQv
   (see [Water quality volume](../hydrology/water-quality-volume.md)). For storms over 2 in, use standard curve numbers
   ([Curve number and TR-55](../hydrology/curve-number-tr55.md)).
3. **Decide what the pavement will manage.** WQv only, or water quantity too. If larger storms are managed, decide how
   they get into the stone (more pavement area, or a direct connection to subsurface chambers) or how they bypass it
   (system overflow, inlets).
4. **Check the surface area.** The WQv peak flow must pass through the surface. Use a long-term surface infiltration
   rate of {{ v('pp_surface_infil_rate_in_hr') }}:

    \[A_{pp} = \frac{q \times 3{,}600 \times 12}{ {{ v('pp_surface_infil_rate_in_hr', 'value') }} }\]

    where \(A_{pp}\) is the minimum pavement area (sf) and \(q\) is the design peak flow (cfs). If larger storms enter
    the system, check whether intakes are also needed to get the flow into the stone.

5. **Size the storage aggregate.** For a flat subgrade (or the low end of a sloped one):

    \[d_{min} = \frac{WQ_v}{A_{pp} \times {{ v('pp_storage_porosity', 'value') }} }\]

    This is the combined depth of filter and storage aggregate, at a porosity of {{ v('pp_storage_porosity', 'value') }}
    for No. 2 and No. 57 stone. Do not count the No. 8 bedding. Use the larger of this and the structural depth. Keep
    the bottom at least {{ v('pp_separation_ft') }} above the seasonal high water table (otherwise add a liner).

    **Sloped subgrade with baffles:** the storage uphill of each baffle is a wedge:

    \[V = 50 \times \rho \times W \times \frac{D^2}{S_o}\]

    where V is the storage behind one baffle (cf), \(\rho\) the porosity, W the width of the stone perpendicular to the
    slope (ft), D the baffle height (ft) and \(S_o\) the slope of the excavated bottom in percent (enter 10% as 10).
    Peaked baffles (a fabric-covered stone windrow) can be treated as vertical if under a couple of feet high.

6. **Check the storage.** Design storage volume ≥ WQv. Check the CPv as a target
   ([Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md)), and the overbank flood protection storms if
   required ([Downstream hydrologic assessment](../hydrology/downstream-assessment.md)). Adjust depth or area.
7. **Design the subdrain.** Divide field-measured infiltration rates by {{ v('pp_measured_rate_divisor') }}, or use the
   design rates below. If the design rate is at least {{ v('pp_underdrain_threshold_in_hr') }} and the subsoil drains
   the storage in {{ v('ppx_full_exfil_drain_hr') }}, a subdrain may not be needed (still consider one). Otherwise
   size it for the flow that does not exfiltrate, so the design volume drains in {{ v('pp_subdrain_drawdown_hr') }}:

    \[Q = \frac{\text{design volume}}{ {{ v('pp_subdrain_drawdown_hr', 'value') }} \times 3{,}600}\]

    and the collection pipe length so {{ v('underdrain_coverage_pct') }} of the area is within 1 ft of a pipe:

    \[L = \frac{A_{pp} \times {{ v('underdrain_coverage_pct', 'value') }}\%}{1 \text{ ft} \times 2}\]

    Q is an average rate and a starting point. Check the final design against the pipe manufacturer's data and the
    orifice equations on [Outlet structures](../components/outlets.md).

**Design infiltration rates when not measured** (Table C8-S1-2, from the Minnesota Stormwater Manual; adopted for
the whole manual, see C-003)

| HSG | Soil textures | Unified Soil Classification | Design rate |
| --- | --- | --- | --- |
| A | Gravel, sandy gravel, silty gravel | GW, GP, GM, SW | {{ v('ppx_design_rate_gravel_in_hr') }} |
| A | Sand, loamy sand, sandy loam | SP | {{ v('ppx_design_rate_sand_in_hr') }} |
| B | (silty sands) | SM | {{ v('infil_design_rate_hsg_b_in_hr') }} |
| B | Loam, silt loam | MH | {{ v('infil_design_rate_loam_in_hr') }} |
| C | Sandy clay loam | ML | {{ v('ppx_design_rate_hsg_c_in_hr') }} |
| D | Clay loam, silty clay loam, sandy clay, silty clay, clay | GC, SC, CL, OL, CH, OH | {{ v('ppx_design_rate_hsg_d_in_hr') }} |

Measured rates are better. See [Site evaluation and soil testing](site-evaluation.md).

### Larger storms

Three ways to store or pass storms larger than the WQv (Part C):

- **More pavement area.** Usually chosen when there is room and a deeper section would cost more. Does not change the
  subsoil, fabric or wearing surface design; it does change the bypass, outlet and overflow sizing.
- **More subsurface storage.** Deepen the storage aggregate (useful when the underdrain is larger than the stone
  depth, or a deeper section fits), or extend the stone beyond the pavement footprint, for no more than
  {{ v('pp_aggregate_beyond_footprint_pct') }} of the required volume. Check that the larger-storm flow can get
  through the surface into the added storage without ponding; if not, these options don't work.
- **Surface intakes for overflow.** Intakes can be built or retrofitted to take the excess, discharging to the storm
  sewer or another practice (check its capacity). Design them so small storms still pass through the pavement.
  Where intakes already exist, this is often the cheapest option.

For detention, calculate the allowable release rate, the required storage and an outlet that holds the release to
that rate ([Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md),
[Estimating detention storage](../detention/storage-estimating.md), [Storage routing](../components/storage-routing.md),
[Outlet structures](../components/outlets.md)). Consider off-site flows routed through the site
([Off-site flow](../hydrology/offsite-flow.md)) and see [Larger storms](../planning/principles/larger-storms.md).

??? example "Worked example: Waterwidget Manufacturing parking lot, Marshalltown"

    A manufacturer replaces its main parking lot with permeable pavers. The pavement must meet the WQv and, as a
    target, the CPv. Larger storms are checked. The site drains to Ladle Creek.

    <figure markdown>
      ![Site plan: a 50,000 square foot parking area west of a 38,000 square foot building, with an entrance drive from a county road, sidewalks and green space, all inside a 137,000 square foot tributary area. Arrows show flow to the parking area. Ladle Creek runs along the south property line.](../assets/images/infiltration/permeable-pavement/example-site-plan.png){ loading=lazy }
      <figcaption>Figure 7.5-14. Example site (Figure C8-S1-7). Everything inside the dashed line drains to the permeable pavers.</figcaption>
    </figure>

    **Site data**

    | Input | Value |
    | --- | --- |
    | Drainage area to the pavers (including the pavers) | 137,000 sf = 3.15 ac |
    | Impervious area: building 38,000 sf, parking 50,000 sf, drive 3,000 sf, sidewalks 1,000 sf | 92,000 sf = 2.11 ac (67%) |
    | Contributing area to paver area | 87,000 / 50,000 = 1.74, under {{ v('pp_cda_ratio_vehicular', 'value') }}:1 |
    | Soils | HSG B about 25%, HSG C about 75%; borings SP, SM, SC; 58% sand, 12% clay, 18% silt; soaked CBR 15 |
    | Measured infiltration (double-ring) | 0.88 and 0.48 in/hr, average 0.68 in/hr |
    | Design infiltration rate | 0.68 / {{ v('pp_measured_rate_divisor', 'value') }} = 0.34 in/hr |
    | Ground at BMP / seasonal high water table / stream invert | 1,020 ft / 1,012 ft / 1,006 ft |
    | Slopes | 2-4%, not fill, not karst, no hotspots, no wells nearby, outside the 100-year floodplain |
    | Curve number, natural (meadow) / post-development | 68 / 87 |
    | Tc, natural / post-development | 16.8 min / 6.2 min |
    | Traffic | 250,000 ESALs over 20 years |
    | 24-hour rainfall, central Iowa (1, 2, 5, 10, 100-yr) | {{ v('rainfall_24hr_1yr_central_in') }}, {{ v('rainfall_24hr_2yr_central_in') }}, 3.81 in, {{ v('rainfall_24hr_10yr_central_in') }}, {{ v('rainfall_24hr_100yr_central_in') }} ([Iowa design rainfall](../hydrology/rainfall.md)) |

    **Site checks.** Water table: 1,020 − 1,012 − {{ v('pp_separation_ft', 'value') }} = 6 ft maximum section depth.
    Design rate 0.34 in/hr is under {{ v('pp_underdrain_threshold_in_hr') }}, so an underdrain is needed. The nearest
    structure in the drainage direction (tree line) is 240 ft away.

    **Part A. Structural depth.** Using the SUDAS design manual for permeable interlocking pavers and ASCE 58-10, the
    engineer recommends 16-18 in of aggregate.

    **Step 1. WQv**

    \[R_v = 0.05 + 0.009(67) = 0.65\]

    \[WQ_v = 43{,}560 \times 1.25 \times 0.65 \times 3.15 / 12 = 9{,}291 \text{ cf}\]

    **Step 2. Peak flows.** TR-55 with the adjusted CN of 95 for the WQv, Tc = 0.10 hr: \(q_{wq}\) = 3.78 cfs.
    Larger storms (post-development flows are inflows to the pavement):

    | Storm | Natural (CN 68) volume / peak | Post-development (CN 87) volume / peak |
    | --- | --- | --- |
    | 1-year | 4,620 cf / 1.39 cfs | 16,477 cf / 7.02 cfs |
    | 5-year | 12,384 cf / 3.84 cfs | 27,980 cf / 11.78 cfs |
    | 10-year | 17,163 cf / 5.48 cfs | 34,841 cf / 14.53 cfs |
    | 100-year | 40,021 cf / 13.18 cfs | 63,873 cf / 25.81 cfs |

    **Step 3.** The pavement manages the WQv and CPv; larger storms are checked because the site drains straight to a
    channel. No inlets.

    **Step 4. Surface area**

    \[A_{pp} = 3.78 \times 3{,}600 \times 12 / 10 = 16{,}330 \text{ sf}\]

    50,000 sf is provided, so the surface easily passes the WQv peak. The designer could make part of the lot
    conventional pavement, as long as all of the paved area drains to the permeable part.

    **Step 5. Storage depth.** The 16 in structural depth governs (bottom at 1,018.67 ft, more than 2 ft above the
    water table):

    \[50{,}000 \times 16/12 \times 0.35 = 23{,}333 \text{ cf}\]

    **Step 6. Check the storage.** 23,333 cf > 9,291 cf WQv. OK.

    *CPv, full volume (upper bound):* S = 1000/87 − 10 = 1.494; Q = (2.67 − 0.2 × 1.494)² / (2.67 + 0.8 × 1.494) =
    1.45 in; V = 1.45 × 3.15 × 43,560 / 12 = **16,580 cf**. 23,333 cf > 16,580 cf. OK.

    *CPv, routed estimate:* \(q_u\) = 990.9 csm/in; from the discharge-ratio figure, \(q_o/q_i\) = 0.02;
    \(V_s/V_r\) = 0.683 − 1.43(0.02) + 1.64(0.02)² − 0.804(0.02)³ = 0.66; \(V_s\) = 0.66 × 1.44 in × 3.15 ac ×
    43,560 / 12 = **10,867 cf** (see the correction below). This is an estimate; confirm by routing with the actual
    outlet ([Estimating detention storage](../detention/storage-estimating.md)). The extra storage can count toward
    larger storms.

    **Step 7. Subdrain.** Design for the CPv volume:

    \[Q = 16{,}580 / (48 \times 3{,}600) = 0.096 \text{ cfs}\]

    Collection pipe: if the lot is 220 ft wide and 227.3 ft long, 220 / 20 = 11 pipes × 227.3 ft = 2,500 ft; or
    50,000 × 10% / (1 × 2) = 2,500 ft. Use 6 in perforated PVC with its flowline 8 in above the bottom of the stone.
    The WQv needs 9,291 / 23,333 × 16 = 6.4 in of stone, all below the underdrain, so it infiltrates. Drawdown check
    as printed: 6.4 in / 0.34 in/hr = 18.8 hr, under 48 hr. CPv by infiltration: 0.34 / 12 × 50,000 = 1,416.67
    cf/hr; 16,580 / 1,416.67 = 11.7 hr.

    **Part C. Larger storms.** Storms above the 10-year need conveyance. The 23,333 cf of stone can help with larger
    storm detention. Flow not captured must reach Ladle Creek safely: check velocities at the subdrain outfall and
    along the overland route and stabilize them.

!!! warning "Correction"

    - **Step 4 note:** Chapter 8 compares "60,000 available" with 16,330 sf required. The lot is **50,000 sf**. The
      conclusion does not change.
    - **CPv runoff depth (C-098):** the full-volume check uses Q = 1.45 in, but the routed estimate uses 1.44 in.
      With 1.45 in, \(V_s\) = 0.66 × 1.45 × 3.15 × 43,560 / 12 = **10,943 cf**, not 10,867 cf. The storage is still
      ample.
    - **WQv drawdown:** 6.4 in / 0.34 in/hr = 18.8 hr divides the *stone* depth by the infiltration rate. The water
      depth is only 6.4 × 0.35 = 2.2 in, which drains in about **6.6 hr** (also 9,291 / 1,416.67 = 6.6 hr). This is
      why the printed WQv time (18.8 hr) looks longer than the larger CPv time (11.7 hr). Both are under 48 hr, so
      the conclusion does not change.
    - **Storage below the underdrain:** Chapter 8 says the stone below the underdrain "will more than meet the WQv
      and the CPv". With the underdrain at 8 in, the stone below it holds 50,000 × 8/12 × 0.35 = **11,667 cf**.
      That is more than the WQv (9,291 cf) and the routed CPv estimate, but less than the full CPv volume (16,580 cf).
      The rest of the CPv leaves through the subdrain.
    - **Rounding:** Rv = 0.653 unrounded gives WQv = 9,333 cf. The example rounds Rv to 0.65 (9,291 cf). Either is
      acceptable; the calculator will use the unrounded value.

!!! danger "Caution: values to confirm"

    - The example prints \(Q_{wq}\) = 0.70 in. With CN 95 and 1.25 in of rain, TR-55 gives about 0.78 in, and the WQv
      runoff depth is 0.65 × 1.25 = 0.81 in. The value is not used later.
    - With a 6 in pipe at 8 in, the top of the pipe is 14 in above the bottom, leaving 2 in of aggregate above it, not
      the 4 in stated (4 in only if the 2 in bedding is counted).
    - Table C8-S1-6 labels 0.34 in/hr as the "existing infiltration rate". It is the design rate after the
      safety factor; the measured average is 0.68 in/hr.
    - The workbooks size the WQv peak flow from their own adjusted-CN table, which gives different CNs from the
      chapter (C-098). The calculator should use one method.

## Materials

Use clean washed aggregate throughout (machine-washed, free of stone dust, clay, dirt and organic matter). Do not
allow sand or dense-graded aggregate in the base. Do not mix aggregate types.

| Layer | Permeable pavers | Pervious concrete | Porous asphalt |
| --- | --- | --- | --- |
| Bedding | {{ v('pp_paver_bedding_in') }} of No. 8 (Iowa DOT Gradation No. 21 / ASTM D448 No. 8), double-washed | None | {{ v('pp_paver_bedding_in') }} of No. 8 |
| Filter (choker) | {{ v('pp_filter_layer_in') }} minimum of No. 57 | Optional | {{ v('pp_filter_layer_in') }} minimum of No. 57 |
| Storage | {{ v('pp_storage_depth_min_in') }} minimum, Iowa DOT No. 13 / ASTM No. 2 | {{ v('pp_storage_depth_min_in') }} minimum, ASTM No. 57 | {{ v('pp_storage_depth_min_in') }} minimum, ASTM No. 2 |
| Joint or void fill | Clean washed aggregate, per manufacturer | None | None |
| Surface | {{ v('ppx_pp_thickness_in') }} pavers to ASTM C936 | {{ v('ppx_pc_thickness_in') }} | {{ v('ppx_pa_thickness_in') }} |
| Is storage aggregate structural? | Yes, required for the load | May not be needed for the load; may be added for storage or infiltration | Yes, required for the load |
| Underdrain | At least {{ v('pp_subdrain_min_diameter_in') }} (SUDAS Section 4040) | Same | Same |

!!! info "Section build-ups differ from the specifications"

    The [specifications](../plans/specifications.md) (2023) differ from Chapter 8 on several layers: 4 in laterals,
    no porous asphalt bedding, no pervious concrete storage layer, and 1.5-2 in paver bedding (C-028). Detail 3 also
    labels the porous asphalt bedding "2 in max". The committee needs to settle one materials table. Chapter 8 refers
    to "Section 8.5 Example Specifications", which does not exist; use [Specifications and details](../plans/specifications.md).

- **Pavers:** follow the manufacturer's requirements (bedding, jointing material) *in addition to* this manual, not
  instead of it.
- **Pervious concrete and porous asphalt:** use current mix designs. Design and installation by certified,
  experienced professionals.
- :material-snowflake: **Winter:** pervious concrete that may see calcium or potassium chloride needs fly ash or slag
  replacement (see [Snow, ice and salt in design](#snow-ice-and-salt-in-design)). Never sealcoat any permeable
  pavement.
- **Landscaping:** plan landscaping next to the pavement so mulch, soil, grass clippings and leaves do not wash onto
  it. Grass is better than mulch upslope of the pavement.

<figure markdown>
  ![Section of permeable pavers on 2 inches of bedding, an optional 4-inch filter aggregate layer and at least 8 inches of storage aggregate over uncompacted subgrade. A perforated underdrain wrapped in filter aggregate sits at the low edge next to a concrete edge restraint. A note says not to direct flow from unsecured areas onto the pavers.](../assets/images/infiltration/permeable-pavement/detail-1-permeable-pavers.png){ loading=lazy }
  <figcaption>Figure 7.5-15. Permeable pavers (Chapter 8 Detail 1).</figcaption>
</figure>

<figure markdown>
  ![Section of pervious concrete over an optional 4-inch filter aggregate layer and at least 8 inches of storage aggregate, with a perforated underdrain at the low edge and engineering fabric optional on the sides and bottom.](../assets/images/infiltration/permeable-pavement/detail-2-pervious-concrete.png){ loading=lazy }
  <figcaption>Figure 7.5-16. Pervious concrete (Chapter 8 Detail 2).</figcaption>
</figure>

<figure markdown>
  ![Section of porous asphalt over a bedding course (2 inch max), 4-inch filter aggregate and at least 8 inches of storage aggregate, with a perforated underdrain at the low edge next to an edge restraint.](../assets/images/infiltration/permeable-pavement/detail-3-porous-asphalt.png){ loading=lazy }
  <figcaption>Figure 7.5-17. Porous asphalt (Chapter 8 Detail 3).</figcaption>
</figure>

## Construction

General requirements (SWPPP and NPDES coverage, erosion and sediment controls, observation and acceptance) are on
[Construction and protection of practices](../planning/principles/construction.md). Items specific to permeable
pavement:

!!! warning "Build it last"

    Permeable pavement is a post-construction practice. Install it at the end of construction, after the contributing
    area is stabilized. Doing it earlier can make the system fail and greatly raise its cost.

**Protecting the site**

- Do not install permeable pavement until upslope and adjacent areas are stabilized. If it must go in earlier,
  install and maintain effective erosion and sediment controls. After installation, install barriers to keep
  construction traffic off. <span class="em em-essential">Essential</span>
- Mark permeable pavement areas on all construction documents and grading plans, and keep them outside the limits of
  disturbance (unless the subgrade has a low CBR and will be compacted anyway).
  <span class="em em-essential">Essential</span>
- Where the area must be disturbed, leave the existing material in place to {{ v('ppx_subgrade_protect_ft') }} above
  the bottom of the storage aggregate until heavy equipment is done. Then excavate to grade and scarify.
- Do not use planned pavement areas as temporary sediment basins. Store materials off the pavement areas. Avoid
  tracking sediment onto any permeable surface.

**Preconstruction meeting.** Hold one with everyone involved. Contractors need to understand that avoiding subgrade
compaction is the opposite of normal pavement practice. Cover: a site walk-through; the erosion control plan and
SWPPP; the construction sequence and how to limit impacts; aggregate storage and access routes; a mock-up area;
materials testing; keeping materials clean; reporting; a compaction plan; baffles, observation wells, aggregate
compaction and run-on control; and confirming that impervious areas drain to the permeable pavement.

**Construction sequence**

1. **Verify conditions.** Divert uncontrolled areas (gravel lots, unstable landscaping, stockpiles) away from the
   pavement. Stabilize the contributing area and the areas next to the pavement (vegetation, mulch, straw, seed, sod,
   blankets). Route other construction traffic around the practice, with barriers as needed. Wait for a dry-weather
   window so the exposed subgrade is not compacted or smeared. Mark the pavement areas.
2. **Install erosion and sediment controls**, plus edge restraints and barriers between permeable and impervious
   pavement as designed. Check they match the design before moving on.
3. **Excavate.** The subgrade must be dry when graded. Do not dig right after rain. Follow an excavation staging
   plan so equipment never crosses the excavated area; work from unexcavated ground or outside the pavement. Use
   tracked equipment if equipment must be on the subgrade. Confirm the subgrade slope does not exceed
   {{ v('ppx_subgrade_slope_max_pct') }}. If the subgrade is compacted, scarify, rip or trench it to restore the
   preconstruction percolation rate. Decompacting subgrades under vehicular pavement is not recommended; if an
   engineer requires it, monitor and test it before placing fabric and stone, and allow light recompaction if the
   geotechnical report calls for it. Pedestrian surfaces also need an engineer's or geotechnical recommendation so
   they stay level and meet ADA requirements.
4. **Test the subgrade percolation rate** (infiltrating systems only). A qualified professional measures it right
   after excavation, before stone is placed. If the {{ v('infil_drawdown_max_hr') }} drawdown can no longer be met,
   rip or trench the subgrade as the geotechnical report or engineer recommends.
5. **Place engineering fabric and any liner** immediately after excavation, with the manufacturer's overlaps. Secure
   it against moving or wrinkling, and wrap the sides of the section.
6. **Place catch basins, observation wells, underdrains and cleanouts.** Check elevations, including upturned elbows.
   Cap dead ends firmly.
7. **Place and compact the aggregate in lifts.** Use only clean aggregate that meets the specification, and keep the
   delivery tickets. Store aggregate on pavement or fabric. Remove sediment from the subgrade with light tracked
   equipment. If rain falls on the exposed subgrade, break the crust (excavate at least 2 in, rake or scarify) and
   remove sediment. Spread stone from the edge or a pile with a loader or excavator, without driving on the subgrade.
   Moisten it. Protect pipes and structures. Compact corners, around structures and at transitions, as the
   manufacturer or industry guidance recommends, without crushing the stone. Remove and replace any stone that gets
   contaminated.
8. **Install bedding and surface.**

    === "Permeable pavers"

        Place the {{ v('pp_filter_layer_in') }} filter course, then the {{ v('pp_paver_bedding_in') }} bedding layer for
        a smooth surface. Follow the manufacturer or industry guide specification for bedding and joints. Use a
        contractor with an Interlocking Concrete Pavement Institute (ICPI) PICP Specialist certificate. Refill joints
        once, {{ v('ppx_joint_refill_months') }} after installation, and as needed after that.

    === "Pervious concrete"

        Use current mix designs and certified, experienced installers. Most crews use the two-step method (strike off,
        then compact; stiffer mix). The one-step method uses a counter-rotating roller screed and a more flowable mix.
        Both need dense-paste mixes so the paste sticks to the stone. Cover and cure for {{ v('ppx_pc_cure_days') }}.

    === "Porous asphalt"

        Use a contractor qualified through the Iowa Asphalt Pavement Association, following NAPA's *Design,
        Construction, and Maintenance Guide for Porous Asphalt Pavements* (IS-131) with Iowa DOT standards. Allow a
        {{ v('ppx_pa_cure_hr') }} cure.

9. **Protect the pavement until the project is complete.** Route traffic around it, and use erosion controls, mats,
   plastic sheeting and barriers. Sweep or vacuum during and after construction as needed; vacuuming removes more
   sediment.
10. **Train staff and hand over.** Hold a site visit with designers, funders, city staff and partners: how the system
    works, maintenance procedures and schedules, public education (signs, field days), how to inspect and recognize
    failure, how to use the observation wells, and the product information, manuals, drawings and specifications.
    Schedule yearly training for new staff.

<figure markdown>
  ![A crew spreading clean stone over black engineering fabric in a long excavation, around a perforated underdrain pipe.](../assets/images/infiltration/permeable-pavement/construction-aggregate-placement.jpg){ loading=lazy }
  <figcaption>Figure 7.5-18. Placing storage aggregate over engineering fabric and underdrains.</figcaption>
</figure>

<figure markdown>
  ![A worker on a small machine lays brick-red permeable pavers over a smooth, dark bedding course on a residential street.](../assets/images/infiltration/permeable-pavement/construction-bedding-pavers.jpg){ loading=lazy }
  <figcaption>Figure 7.5-19. Installing the bedding course and pavers.</figcaption>
</figure>

**Supervision and inspection.** A qualified professional should supervise before, during and after construction,
with signed inspection checklists at critical stages. Check that:

- Materials are stored clean, away from mud and dirt. Reject aggregate that is not clean, washed and to
  specification, and check it is placed to the correct depth.
- The contributing area is stabilized before water is directed to the pavement, and sediment is not entering the
  site.
- The excavation is inspected before material is placed.
- Elevations are correct (underdrain and inlet and outlet inverts) and the surface slope matches the plans.
- Caps are on the upstream ends of the underdrains, not the downstream ends.
- Aggregate is compacted in lifts and in all areas; baffles and pretreatment are installed correctly.
- The surface is even, runoff spreads evenly across it, and the storage drains in {{ v('ppx_ed_drawdown_hr') }}.
- The inspector confirms which areas need vacuuming before the project is released, and that designed impervious
  areas drain to the permeable pavement.
- Construction traffic is routed away so tires do not track mud and heavy equipment does not overload the pavement.
  Bare soil and landscaping are not running onto the pavement (regrade and stabilize if they are). Surfaces are
  cleaned with a regenerative air sweeper or vacuum truck during and after construction. Contaminated rock is
  replaced.

When possible, divert the first few runoff-producing storms away from larger permeable pavement installations,
especially where new conventional pavement drains to them. New pavement sheds fine particles at first. Logging GPS
coordinates for a statewide tracking system is encouraged.

**Record drawings.** After installation, a qualified stormwater professional in Iowa (or designee) completes an
as-built checklist and inspection that confirms:

- The pavement is built to the plans and specifications, and the surface is undamaged and free of fines, sediment and
  vegetation.
- Surrounding areas are stabilized with vegetation, and impervious surfaces drain to the permeable pavement.
- Record drawings show any changes to underdrains, observation wells, terraces, aggregate depth or storage structures,
  with any revised calculations.
- Surface permeability has been tested with a simple infiltration test or other appropriate test.

Correct any deficiencies promptly.

## Operation and maintenance

Keeping the surface from clogging is the main goal. Protecting groundwater is the second. The main cost is equipment
and mobilization. Plan the type and frequency of cleaning for the pavement's use, traffic and surrounding land use.

**Responsibility:** the owner needs a maintenance plan and budget for routine and long-term work, and must avoid
practices that destroy the pavement's function (winter sanding, sealcoating, repaving). Chapter 8's maintenance
requirements form has the owner commit for {{ v('ppx_owner_commitment_yr') }}; the no-sand and no-stockpile rules
apply in perpetuity. See [Maintenance and ownership](../planning/principles/maintenance.md).
<span class="em em-essential">Essential</span>

!!! warning "Never do these on permeable pavement"

    Sanding · sealcoating or resealing · resurfacing with conventional pavement · power washing or cleaning equipment
    or vehicles · piling snow that contains sand · storing mulch, soil or other materials · construction staging on
    unprotected pavement · blowing material onto the pavement from adjacent areas · patching with conventional
    pavement.

| Activity | Schedule |
| --- | --- |
| **Routine** | |
| Vacuum or sweep the whole surface (and joints between pavers) with suitable equipment. | At least {{ v('pp_sweep_per_yr', 'value') }} times a year, spring and fall, and when inspections show clogging or puddles. |
| Inspect for debris, organic matter and sediment; surface damage, settling, lifting or cracking; sediment at inlets and pretreatment; standing water in observation wells. | Spring and fall. |
| Inspect for weeds and plants in the joints (a sign of fine sediment buildup; vacuuming is likely needed). | Monthly. |
| Check the underdrain outlet is open and flowing. | Monthly. |
| Check for standing water on the surface. | After rain of at least {{ v('ppx_standing_water_check_in') }}. |
| Clean the {{ v('ppx_edge_maintenance_ft') }} along edges that receive run-on, where debris collects. | As needed (more often than the rest). |
| Remove clippings, mulch and other material right after landscape work: hand broom, blow off and collect, or sweep. | Immediately. |
| After storms and seasonal events, look for debris collecting and break up any crust in the joints (hand broom or rotary sweeper); vacuum and refill joints where needed. | As needed. |
| Refill paver joint aggregate to the lip of the paver. | Once {{ v('ppx_joint_refill_months') }} after installation; then whenever it is more than {{ v('ppx_joint_replace_mm') }} below the surface and after vacuuming. |
| Repair settling or lifting pavers (lift, adjust base, compact, relay); replace cracked units. Repair drainage structures promptly. | As found. Repairs must use the original materials and methods, never conventional patching. |
| Complete restoration of the joint aggregate; vacuum the entire surface. | Yearly; long-term plan to restore infiltration. |
| Pull weeds: spot-spray a systemic herbicide and pull by hand within a week, or use a small torch without damaging the pavers. | As needed. |
| **Seasonal schedule (Chapter 8)** | |
| :material-snowflake: **After snowmelt (March 1 to April 15):** broom, blow, rotary brush or sweep the whole surface; vacuum, or power wash problem areas; remove winter debris; refill joints. | Every spring. |
| Late spring (April 1 to May 15): remove flowers and seeds from trees and shrubs; vacuum; collect debris from mulched or planted areas; refill joints as needed. | Every year. |
| Late summer (July 15 to August 30): remove clippings and fallen fruit, charcoal, beach sand and similar; vacuum; refill joints as needed. | Every year. |
| Late fall (October 15 to November 30): remove leaves; vacuum; refill joints as needed. | Every year. |
| :material-snowflake: **Before the first snow:** mark pavement edges, observation wells and cleanouts for plow crews; post or renew "no sand" signs; confirm snow storage areas are off the pavement; check the underdrain outlet is open. *(proposed addition)* | Every fall. |
| :material-snowflake: **During winter:** plow as needed (rubber-edged blade or rotary broom); no sand on or near the pavement; use the least deicer needed (see below). | Each storm. |

!!! info "Snow stockpile wording"

    Chapter 8's spring schedule says to "clean and vacuum debris from paver surface in location of snow stockpile
    area", which implies snow is piled on the pavers. 8.3.3 says plowed snow should go on adjacent grass. This page
    follows 8.3.3: store snow off the pavement.

**Inspection.** A simple test: pour a bucket or large bottle of water on the pavement and time how long it takes to
soak in and how big a wet mark remains. If water takes several seconds to minutes to stop flowing, the surface is
partly clogged. Also look for weeds, trash and a blocked underdrain outlet. Review observation wells, the surface and
percolation as part of the schedule.

**Equipment.** There are two kinds of cleaning. *Preventive* cleaning removes debris before it lodges in the joints,
usually without removing joint material. *Restorative* cleaning removes some or all of the joint material to renew
infiltration, which then has to be refilled to the lip of the paver.

| | Small, pedestrian areas (sidewalks, driveways, plazas, patios) | Vehicle areas (roads, parking lots, alleys, plazas) |
| --- | --- | --- |
| **Preventive** | Hand bristle broom. Leaf blower (at least {{ v('ppx_leaf_blower_mph') }} air speed) leaves joint aggregate in place. Rotary brush with poly bristles (needs slight joint refill). | Rotary brush (poly bristles). Broom sweepers with poly bristles; do not use water; best for seasonal cleaning. Regenerative air sweepers (light-duty suction, no rotating brushes). |
| **Restorative** | Wet/dry shop vacuum (at least {{ v('ppx_shop_vac_hp') }} peak, {{ v('ppx_shop_vac_cfm') }} suction). Riding litter vacuum (for example a 48 in head, 110 gal unit; also preventive). Power washer at {{ v('ppx_power_wash_psi') }}, sprayed at {{ v('ppx_power_wash_angle_deg') }} from {{ v('ppx_power_wash_distance_in') }} away. Refill joints after each. | Heavy-duty vacuum sweeper (at least {{ v('ppx_vacuum_sweeper_cfm') }} suction) removes joint material. Power washer as for small areas. Refill joints after each. |

- **Mechanical sweepers** use brushes to lift debris. They work on pavers but do not reach into pervious concrete or
  porous asphalt.
- **Regenerative air sweepers** blow air across the surface and vacuum it up. Common in the U.S.
- **Vacuum street cleaners** work on all pavement types and are the most expensive and least common. Strong suction
  can restore infiltration to clogged pavement.
- Use caution when power washing pervious concrete or porous asphalt, and vacuum at the same time so the debris is
  removed rather than pushed deeper.

<figure markdown>
  ![A compact sidewalk sweeper with rotating brushes cleaning permeable pavers.](../assets/images/infiltration/permeable-pavement/mechanical-sweeper.jpg){ loading=lazy }
  <figcaption>Figure 7.5-20. Mechanical sweeper on permeable pavers (Figure C8-S3-1).</figcaption>
</figure>

<figure markdown>
  ![A regenerative air street sweeper truck cleaning a permeable paver street.](../assets/images/infiltration/permeable-pavement/regenerative-air-sweeper.jpg){ loading=lazy }
  <figcaption>Figure 7.5-21. Regenerative air sweeper on permeable pavers (Figure C8-S3-2).</figcaption>
</figure>

**What maintenance staff must and must not do**

| Must | Must not |
| --- | --- |
| Clean the surface with blowers often, especially in fall and spring, before leaves and pollen clog it for good. | Stockpile soil, sand, mulch or other materials on the pavement. |
| Put down tarps when moving soil, mulch, sand or other material across the pavement. | Wash vehicles parked on the pavement. |
| Remove anything spilled right away: large material by hand, small organic material with a hand blower (without blowing out the joint chips). | Blow material onto the pavement from adjacent areas. |
| Cover stockpiles of soil, mulch or sand near the pavement. Bag clippings or blow them away from the pavement. | Apply sand during winter storms. |

### Snow, ice and deicers

- :material-snowflake: **Winter: no sand, ever.** Sand on or near the pavement clogs it, including sand or cinders on
  nearby surfaces that drain to it. <span class="em em-essential">Essential</span>
- :material-snowflake: **Winter: plowing is acceptable** on pavers, pervious concrete and porous asphalt. Cover plow
  blades with a rubber strip to reduce scraping, or use a rotary broom.
- :material-snowflake: **Winter: store plowed snow on adjacent grass,** where sediment and pollutants settle out of
  the melt, not on the pavement. <span class="em em-target">Target</span>
- :material-snowflake: **Winter: avoid salt if at all possible.** Salts infiltrate through the stone to the
  subgrade and can pollute groundwater. If deicer is needed for safety, apply it carefully and sparingly. Permeable
  pavement needs less than conventional pavement because melt drains instead of refreezing.
  <span class="em em-target">Target</span>
    - Sodium chloride (rock salt) works above about {{ v('ppx_nacl_min_temp_f') }}. It can damage grass, plants and
      metal.
    - Calcium chloride works down to about {{ v('ppx_cacl2_min_temp_f') }}. Heavy amounts can damage concrete. Less
      damaging to grass than sodium chloride; can irritate skin.
    - Potassium chloride melts ice only above about {{ v('ppx_kcl_min_temp_f') }}.
    - Calcium and potassium chloride can deteriorate concrete unless it has high fly ash or slag replacement.
    - Never use magnesium chloride (it damages pavers and concrete), or fertilizers containing ammonium nitrate or
      ammonium sulfate.
    - Follow the pavement manufacturer's recommendations. Ask manufacturers and industry associations before using
      other products (for example beet brine blends) on pavers.
- :material-snowflake: **Winter: never sealcoat** permeable pavement, under any circumstances.

<figure markdown>
  ![A red snowplow blade with a rubber edge clearing snow from permeable pavers.](../assets/images/infiltration/permeable-pavement/rubber-tipped-plow.jpg){ loading=lazy }
  <figcaption>Figure 7.5-22. Rubber-tipped snowplow blade (Figure C8-S3-4).</figcaption>
</figure>

!!! note "Proposed addition (not in 8): low-salt operation"

    - **Why less deicer works here.** Meltwater drains into the stone instead of sitting on the surface and
      refreezing, and the stone and soil below hold some heat. Studies of porous asphalt in cold climates (for
      example by the University of New Hampshire Stormwater Center, and the cold-climate research for MnDOT that
      Chapter 8 cites) found it needed much less salt than conventional asphalt to reach the same surface condition.
      This is a selling point the manual should make, with Iowa data where available.
    - **All chloride deicers are salt.** Chapter 8 refers to "environmentally sensitive salt deicers" and "alternative
      de-icing products". Sodium, calcium, potassium and magnesium chloride all add chloride, which no stormwater
      practice removes. Prefer plowing and brooming, and use deicer only where safety requires it.
    - **Use less, and apply it well.** Calibrate spreaders, apply at the low end of rates for the temperature, sweep
      up leftover dry salt, and use trained applicators (for example a Smart Salting or similar certification
      program). Liquid anti-icing brine may drain into the voids before it works; follow the manufacturer's advice.
    - **Put it in the plan.** The maintenance plan and any snow removal contract should state: no sand, snow storage
      locations, plow blade type, and the deicer allowed. Post signs for contractors.
    - Shared guidance and the planned winter cost-benefit calculator are on
      [Winter operations and low-salt design](../planning/principles/winter.md).

## Signage

Signs at permeable pavement are recommended. They should identify the location and purpose of the system, say what
should and should not happen on it, and can explain its benefits. :material-snowflake: **Winter:** include "No sand"
and "No snow piles" for plow and maintenance crews. *(proposed addition)* Shared signage guidance is on
[Design principles in every practice](../planning/principles/index.md). <span class="em em-target">Target</span>

<figure markdown>
  ![Outdoor interpretive sign titled Conservation Demonstration by Historic Arnolds Park Inc., Pervious Paving allows water to infiltrate, with a cut-away illustration of pavers and stone layers and a short explanation.](../assets/images/infiltration/permeable-pavement/signage-arnolds-park.jpg){ loading=lazy }
  <figcaption>Figure 7.5-23. Educational sign at a permeable pavement installation, Arnolds Park (Figure C8-S3-3).</figcaption>
</figure>

## Cost

Chapter 8 has no cost figures. Up-front costs can be higher than for conventional pavement, but overall costs may be
similar or lower when savings on storm pipes, intakes and other stormwater facilities are counted. Expected life is
{{ v('ppx_longevity_pp_yr') }} for pavers and {{ v('ppx_longevity_pc_pa_yr') }} for pervious concrete and porous
asphalt. Maintenance cost is mostly cleaning equipment and mobilization. Cost and life-cycle data are planned; see
[Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **WQv:** met when the storage below the outlet holds at least the WQv and the surface passes the WQv peak flow
  ([Sizing](#sizing)). <span class="em em-essential">Essential</span>
- **CPv:** a target. Storage above the WQv can be credited with a controlled release (full-volume or routed method).
  <span class="em em-target">Target</span>
- **Larger storms (Qp, Qf):** storage in the stone and any chambers can count toward detention when routed with the
  actual outlet.
- **Rev:** Chapter 8 does not give a recharge credit. Volume stored below an elevated underdrain that infiltrates
  within {{ v('rev_drawdown_hr') }} could count toward Rev. *(proposed addition)*
- **Treatment trains:** the multiple-area workbook (8946) passes only the untreated volume to the next paver area if
  at least {{ v('treatment_min_pct_wqv') }} of the WQv is treated, and the full WQv otherwise. This rule is not in the
  chapter text (C-062).

See also [Credits for site design](../hydrology/credits.md) and the
[Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).

## Design checklist

Regenerated from the tagged criteria above. Use it to review plans, along with the submittal lists and workbooks on
[Design review checklists](../plans/checklists.md).

**Essential**

- [ ] Surface passes the WQv peak flow (\(A_{pp}\) at {{ v('pp_surface_infil_rate_in_hr') }}) and storage holds at least the WQv.
- [ ] Subgrade percolation rate measured on site.
- [ ] Underdrain provided where the subgrade rate is below {{ v('pp_underdrain_threshold_in_hr') }}.
- [ ] At least {{ v('pp_separation_ft') }} from top of subgrade to seasonal high water table, or liner and underdrain.
- [ ] Terraces, baffles or check dams under sloping pavement.
- [ ] Structural depth by a licensed engineer; the larger of structural and storage depth used.
- [ ] At least one observation well at the low point (one per terrace).
- [ ] Conveyance for storms above the {{ v('pp_conveyance_storm_yr') }} storm.
- [ ] Edge restraints around pavers and porous asphalt, and at poor-condition adjacent pavement.
- [ ] Pavement areas marked on construction and grading plans and protected during construction; installed after the drainage area is stabilized.
- [ ] Maintenance plan and budget; owner responsibility named; no sand, no sealcoat.

**Target**

- [ ] Storage for the CPv, if feasible.
- [ ] Larger storms conveyed safely; design storm confirmed with the local jurisdiction.
- [ ] Contributing area no more than {{ v('pp_cda_ratio_vehicular', 'value') }}:1 (intensive uses) or {{ v('pp_cda_ratio_pedestrian', 'value') }}:1 (low-intensity uses).
- [ ] Surface slope under {{ v('pp_max_surface_slope_pct') }}.
- [ ] Setbacks: foundations {{ v('pp_setback_foundation_ft') }}; private wells and septic {{ v('pp_setback_private_well_ft') }}; surface water {{ v('setback_surface_water_ft') }}; public wells and upgradient hotspots {{ v('pp_setback_public_well_ft') }}.
- [ ] Drawdown within the times in [Drawdown](#drawdown).
- [ ] Underdrains: {{ v('underdrain_coverage_pct') }} of the area within 1 ft; at least {{ v('pp_subdrain_min_diameter_in') }} ({{ v('ppx_underdrain_camera_in') }} for cameras); positive slope.
- [ ] Engineering fabric to Iowa DOT 4196.01; liner where the geotechnical report calls for one.
- [ ] Outside the 100-year floodplain, or a local waiver.
- [ ] No roads over {{ v('pp_max_road_speed_mph') }}.
- [ ] Signage identifying the system and its maintenance rules.

**Ideal**

- [ ] Subgrade slope under {{ v('ppx_subgrade_slope_max_pct') }}; flat across.
- [ ] Edge restraints to the bottom of the storage aggregate.

**Advisory**

- [ ] Underdrain provided (or capped for future use) even on permeable soils.
- [ ] Pretreatment or source control for debris from upslope areas.
- [ ] Terraced subgrade where the pavement slope is {{ v('ppx_terrace_slope_pct') }} or more.
- [ ] Fabric on excavated sides and bottom.
- [ ] Elevated underdrain on high-percolation soils.

**Caution**

- [ ] Not at known karst features (or micro/small scale with liner and underdrain).
- [ ] Not directly next to a hotspot; liner and shutoff near fueling; not at hotspots with high water table or flooding.
- [ ] Not on fill soils without liner, underdrain and geotechnical report.
- [ ] No uncontrolled areas or high sediment loads draining to the pavement.
- [ ] No spiked flexible edging under vehicles.

**Winter** *(proposed addition)*

- [ ] Snow storage areas shown on the plans, off the pavement, on grass.
- [ ] No-sand rule covers the pavement and every surface draining to it; signs posted.
- [ ] Deicer plan: least amount needed; no magnesium chloride; fly ash or slag in pervious concrete if calcium or potassium chloride may be used.
- [ ] Underdrain outlet protected from freezing and burial by plowed snow.
- [ ] Spring cleanout after snowmelt in the maintenance plan.

??? info "How this checklist relates to the Chapter 8 review checklist"

    Chapter 8 includes a 23-item *Permeable Paver Review Design Checklist* (pp. 64-65) that asks for calculations
    and descriptions rather than pass/fail criteria (drainage area map, WQv, area ratio, minimum area, minimum
    depth, storage, materials, soils, waterproofing within 10 ft of a foundation or karst, slopes, baffle
    calculations, tile size and depth, outlet, overflow, erosion control, plan, profile and sections). Those items
    map to the checklist above and to the submittal lists on [Design review checklists](../plans/checklists.md).
    The emphasis levels are proposed (see the note under [Design criteria](#design-criteria)).

## Cross-references updated

!!! warning "Correction"

    Chapter 8 predates the 2019 renumbering and still cites old section numbers. On this page they are replaced with
    links (C-112):

    | Chapter 8 says | Now |
    | --- | --- |
    | Chapter 2, Section 1 (Unified Sizing Criteria, short-cut method) | [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md); [Water quality volume](../hydrology/water-quality-volume.md) |
    | Chapter 3, Section 5 (TR-55, Tables C3-S5-x) | [Curve number and TR-55](../hydrology/curve-number-tr55.md) |
    | Chapter 3, Section 6 (WQv, adjusted CN, routed volume, Figure C3-S6-1) | [Water quality volume](../hydrology/water-quality-volume.md) |
    | Chapter 3, Section 9 (detention storage) | [Estimating detention storage](../detention/storage-estimating.md) |
    | Chapter 3, Section 12, and "section 9.04" (outlet control) | [Outlet structures](../components/outlets.md) |
    | Chapter 3, Section 14 (overbank flood protection) | [Downstream hydrologic assessment](../hydrology/downstream-assessment.md) |
    | Table C3-S2-3, Section 5, central Iowa (rainfall) | [Iowa design rainfall](../hydrology/rainfall.md) |
    | "Detention Modeling Chapters" | [Storage routing](../components/storage-routing.md) |
    | Section 8.5 Example Specifications (does not exist) | [Specifications and details](../plans/specifications.md) |
    | Figure C1-S2-6 (aggregate placement; does not exist) | Figure C8-S2-6 in Chapter 8 (Figure 7.5-18 here) |
    | Figure C8-S2-8 (baffle profile, placed in 8.1) | Detail 6A (Figure 7.5-8 here) |

Other source issues: the Chapter 8 glossary calls porous asphalt "pervious asphalt" (C-104); its definition of an
underdrain ("to convey water to the bottom of the watershed") is worded wrongly; and the IDOT fabric link is credited
to the Iowa DNR. Use the manual's [glossary](../reference/glossary.md).

## References

- American Society of Civil Engineers. *Structural Design of Interlocking Concrete Pavement for Municipal Streets and
  Roadways* (ASCE/T&DI/ICPI 58-10).
- ASTM C936, D448, D3385, D4355, D4491, D4632, D4751; AASHTO T 193 (California Bearing Ratio); AASHTO M288.
- Interlocking Concrete Pavement Institute. *Permeable Interlocking Concrete Pavements* (2013) and *Construction of
  Permeable Interlocking Concrete Pavement Systems* (2013). Smith, D. *Permeable Interlocking Concrete Pavements*,
  3rd ed. (2006).
- Iowa Department of Natural Resources. Statewide map of karst terrain (cited as 2017; use the current DNR GIS map).
- Iowa Department of Transportation. Section 4196, Engineering Fabrics, and 4196.01 (2017).
- Iowa Statewide Urban Design and Specifications (SUDAS). Design Manual, including Section 4040 (subdrains) and
  permeable interlocking pavers.
- Jackson, N. *Design, Construction and Maintenance Guide for Porous Asphalt Pavements.* National Asphalt Pavement
  Association, IS-131 (2007). NAPA. *Porous Asphalt Pavements for Stormwater Management* (2008).
- Minnesota Pollution Control Agency. *Design Criteria for Permeable Pavement*, Minnesota Stormwater Manual (2017).
- Minnesota Department of Transportation. *Permeable Pavements in Cold Climates* research.
- National Ready Mixed Concrete Association. *Materials and Mix Design* (2011); *Pervious Concrete Pavement
  Maintenance and Operations Guide*.
- North Carolina Cooperative Extension. *Urban Waterways: Maintaining Permeable Pavements* (2009, 2011).
- The Concrete Group of Greater Kansas City. *Specifiers Guide to Pervious Concrete Pavements in the Greater Kansas
  City Area* (2017).
- Unilock. *Permeable Paver Maintenance Guide* (2012).
- University of New Hampshire Stormwater Center. Porous asphalt winter performance and salt-use studies. *(added for
  the proposed low-salt guidance)*
- Virginia Water Resources Research Center. *Permeable Pavement*, version 1.8 (2011).
- Water Environment Research Foundation. *Performance and Whole-life Costs of Best Management Practices and
  Sustainable Urban Drainage Systems* (2005).
- Other manuals consulted by the committee: Philadelphia, California, North Carolina, Maryland, New Jersey and
  Tennessee stormwater manuals; Nashville, Tennessee permeable pavement report.
