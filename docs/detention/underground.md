---
title: Underground detention
description: Pipes, chambers, vaults and stone storage below parking lots, streets or buildings that hold runoff and release it slowly, with isolator rows for water quality and stone below the outlet for recharge.
---

# Underground detention

Underground detention systems store runoff below the surface, in storm sewer pipes, manufactured chambers, vaults,
stone (aggregate) layers, or a combination, and release it at a slower rate. They are used where there is not enough
open space for a basin on the surface. Manholes and inlets at key points give access for maintenance. Several
manufacturers make proprietary systems.

Their main job is detention: the channel protection volume and the larger storms. With an **isolator row** they can
also treat the water quality volume, and with stone storage **below the outlet** they can infiltrate the recharge
volume. Treating water quality upstream, in other practices, is still the preferred approach.

<figure markdown>
  ![Construction site with rows of yellow corrugated plastic storage chambers being laid side by side on a bed of crushed stone, with more stone and sand around them.](../assets/images/detention/underground/chamber-system-construction-davenport.jpg){ loading=lazy }
  <figcaption>Figure 9.6-1. An underground detention chamber system under construction in Davenport, Iowa.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Storage and detention](index.md) below grade. |
    | **Unified Sizing Criteria** | CPv, overbank and extreme flood: primary use. WQv: possible with an isolator row. Rev: possible with stone storage below the outlet, if the subsoil drains it within {{ v('underground_rev_drain_hr') }}. |
    | **Typical uses** | Dense urban and commercial sites; under parking lots, streets and buildings; redevelopment; below permeable pavement or bioretention that treat the WQv first. |
    | **Site limits** | Needs enough fall from the surface to the outfall for cover plus system height. Seasonal high groundwater at least {{ v('gw_separation_ft') }} below the lowest storage element (or a liner). |
    | **Relative cost** | Higher than other detention practices (9.13). See [Cost](#cost). |
    | **Maintenance effort** | Moderate to high, and out of sight. Inspect the isolator row {{ v('dx_ug_isolator_inspect_first_year') }} times the first year, then {{ v('dx_ug_isolator_inspect_per_year') }}; vacuum out sediment typically {{ v('dx_ug_typical_cleanouts_per_year') }}. |
    | **Winter performance** | <span class="cr">Below the frost line the storage keeps working in winter. Winter sand loads the isolator row and sumps. Chloride passes through, and where the system infiltrates (Rev), it goes to groundwater.</span> |

## When to use it

**Best fits**

- **Sites without room for a surface basin.** Underground systems can be built under parking, roads and even
  buildings, so the land above stays usable.
- **Smaller drainage areas.** There is no set minimum or maximum, but cost usually limits them to smaller sites.
- **Below other practices.** Runoff can be treated first in [permeable pavement](../infiltration/permeable-pavement.md)
  or [bioretention](../filtration/bioretention.md), then overflow or percolate into the detention storage. See
  [Permeable pavers with subsurface detention](retrofits.md#permeable-pavers-with-subsurface-detention).

**Less suited**

- **Sites with little fall to the outfall.** The system needs cover plus its own height above the outlet elevation
  (a downstream storm sewer or the ground surface downstream).
- **Steep sites.** Flatter ground avoids deep excavation and backfill at the uphill end.
- **High groundwater**, unless a liner is used.
- **Hotspot land uses, if the system infiltrates.** Underground systems do little to filter or remove pollutants
  before infiltration.

### Site feasibility

| Factor | Guidance |
| --- | --- |
| **Soils** | No restriction by soil type or HSG. Some soils need special measures to keep excavations stable; follow the site geotechnical study. Soils matter if the system is meant to infiltrate (Rev). |
| **Depth to water table** | Seasonal high water table at least {{ v('gw_separation_ft') }} below the lowest pipe, structure or stone layer used for storage, so groundwater does not take up storage. If that is not possible, use an impermeable geomembrane or fabric barrier. Follow the manufacturer's recommendations for proprietary systems. |
| **Drainage area** | No set limits; cost usually limits use to smaller sites and drainage areas. |
| **Space** | Depends on the system type and depth. Deeper systems need a smaller footprint and can cost less, because larger pipes can be used. |
| **Topography** | Enough fall from the surface to the outfall for the system depth. Flatter ground is better. |
| :material-snowflake: **Snow and salt** | <span class="cr">Do not plan snow storage on top of inlets, manholes or access points. If the system infiltrates, consider how much chloride the drainage area will send to groundwater; see [Groundwater protection](../planning/principles/groundwater.md).</span> |

<figure markdown>
  ![Cross-section of two underground storage shapes, a round pipe and an arched chamber, set in crushed stone under a pavement section. Labels: cover as required by the manufacturer; depth based on available outlet elevation.](../assets/images/detention/underground/system-depth-section.png){ loading=lazy }
  <figcaption>Figure 9.6-2. Two examples of storage shapes (pipe and arched chamber) in stone backfill. Cover is set by the manufacturer or SUDAS; total depth is limited by the outlet elevation. Other shapes may be used.</figcaption>
</figure>

### Unified Sizing Criteria

| Criterion | Underground detention |
| --- | --- |
| Recharge volume (Rev) | Potential: stone storage below the outlet ([Recharge volume](#recharge-volume)) |
| Water quality volume (WQv) | Potential: isolator row ([Water quality volume](#water-quality-volume)) |
| Channel protection volume (CPv) | Primary use |
| Overbank flood protection | Primary use |
| Extreme flood protection | Primary use |

- Use other water quality practices **upstream** of the underground system to meet the WQv where possible, rather
  than an isolator row. <span class="em em-target">Target</span> For example, runoff can be treated first by permeable
  pavers or bioretention, then enter the system through overflow inlets or by percolating into its stone layers.
- Underground systems can address the Rev by extending stone storage below the outlet, so captured runoff infiltrates
  into the subsoil. Test the soils below the bottom of the excavation to confirm the captured runoff can drain within
  {{ v('underground_rev_drain_hr') }}. <span class="em em-target">Target</span>

See [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 9.13. Items without a badge are guidance
that 9.13 does not tag.

### Inflow capacity

- Every path into the system (inlets, pipes, permeable pavers, percolation through stone layers) must together carry
  the peak flow of the largest storm the system manages (typically the 100-year storm) into it.
  <span class="em em-essential">Essential</span>

### Pretreatment

Sediment and debris washed into the system take up storage and are hard to remove.

- Provide pretreatment upstream, holding {{ v('pretreat_forebay_pct_wqv') }} of the WQv (see the
  [pretreatment sizing table](../pretreatment/index.md#pretreatment-volume-by-downstream-practice)), even where the system does
  not manage the WQv. <span class="em em-target">Target</span> It may be reduced where:
    - runoff has already passed through a properly sized pretreatment or water quality practice (no further
      pretreatment needed for that area);
    - an **isolator row** is part of the system. It can serve as part of the pretreatment if its storage is increased
      by any pretreatment volume not provided upstream, to allow for sediment that collects in it.
      <span class="em em-target">Target</span>
- Put a catch basin sump at the entry to every isolator row, at least {{ v('underground_isolator_sump_in') }} deep
  (or as the manufacturer requires, or deeper for more pretreatment volume). See
  [Catch basin sumps](../pretreatment/catch-basin-sumps.md). <span class="em em-target">Target</span>
- Connect any inlet built directly into the system to the isolator row, not to the other storage rows.
- For hotspot land uses, [hydrodynamic separators](../pretreatment/hydrodynamic-separators.md), filters or inserts may
  be needed to capture oil, fuel and similar pollutants. At fueling stations, consider a gate or valve that can keep a
  fuel spill out of the system.
- Where sump structures are used, keep at least {{ v('gw_separation_ft') }} above the seasonal high water table and
  build them with watertight seals.
- <span class="cr">:material-snowflake: **Winter:** Winter sand is often the largest sediment load on a parking lot. Size the sump and
  isolator row with that in mind, and plan a cleanout after snowmelt.</span>

### Access

- Provide a clear path, with legal right of access, so the maintenance party can bring equipment and crews to every
  manhole, inlet and cleanout used for inspection or sediment removal. <span class="em em-essential">Essential</span>
  Access often comes from adjacent drives, parking areas or streets.
- Provide a manhole or inlet at the system's inflow and outflow points, at any diversion structure, and at each end of
  every isolator row (vacuum trucks are typically used). <span class="em em-essential">Essential</span>

### Depth and cover

- Provide enough cover to protect the system and carry vehicle and equipment loads. For proprietary systems, follow
  the manufacturer's cover requirements. For systems built from storm sewer pipes and structures, follow
  [SUDAS](../plans/specifications.md) or local requirements. <span class="em em-essential">Essential</span>
- **Storage pipes and chambers:** many types can be used. Shallower systems need a larger footprint.
- **Stone (aggregate) storage:** stone backfill above, around and under the pipes or chambers can store water if the
  pipes or chambers are perforated or open-bottomed so water moves freely between them. Use Iowa DOT Section 4122,
  Gradation No. 13, Class 2 durability gravel or crushed stone (AASHTO M 43 / ASTM D 448, Size 2). Its assumed porosity
  is {{ v('stone_porosity') }}.
- **Outfall elevation** ultimately limits the depth.
- <span class="cr">:material-snowflake: **Winter:** Inlets, sumps and the outlet structure near the surface can freeze. Keep the low-flow
  orifice and weir wall below the frost line where the outfall elevation allows, and check that a frozen inlet has an
  overflow path at the surface.</span>

### Storage

- Size the storage to hold the inflow volumes while limiting outflow to the allowable rates.
  <span class="em em-essential">Essential</span>
- Keep the 100-year high water inside the system below the bottom of any pavement, or of the bedding stone of any
  infiltration practice or permeable pavement, directly above it. <span class="em em-target">Target</span>
- Curved-top pipes and chambers hold less storage near the top, where the outlet has the most head. Underground
  systems are therefore less efficient than surface basins: use a {{ v('underground_storage_fs_pct') }} allowance on
  the preliminary storage estimate instead of the usual {{ v('detention_storage_fs') }} factor. See
  [Sizing](#sizing).

<figure markdown>
  ![Comparison of two cross-sections. Top: a row of round pipes in stone, with the upper 30 percent of storage volume shaded blue and the next 25 percent shaded yellow (55 percent in total). Bottom: a dry detention basin with a wide, shallow cross-section, where the top 38 percent of storage is blue and 67 percent is blue plus yellow.](../assets/images/detention/underground/storage-efficiency-comparison.png){ loading=lazy }
  <figcaption>Figure 9.6-3. For the same total storage, a dry basin holds more of its volume near the top (67% in the upper part, vs 55% for pipes), where head on the outlet is greatest. Underground systems need more storage for the same peak reduction.</figcaption>
</figure>

### Outlet structure

General outlet design is on [Outlet structures](../components/outlets.md).

- A multi-stage outlet is usually needed to meet the CPv and larger-storm criteria. Typically a **weir wall** in the
  outlet structure holds back small storms, with a small opening in or through the wall to limit their release. The top
  of the wall is set above the CPv (1-year) high water, so larger storms overtop it. Additional weir lengths may be
  stepped at higher elevations to control the storms between the 1-year and 100-year. <span class="em em-target">Target</span>
- The smallest orifice is {{ v('min_orifice_in') }}, even if it releases more than the CPv allowable rate (as in
  Example 2 below). See C-023 in the [contradictions register](../reference/contradictions.md).
- Keep outlet, junction and cleanout structures at least {{ v('gw_separation_ft') }} above the seasonal high water
  table, with watertight seals.

<figure markdown>
  ![Cross-section of an outlet manhole. Underground detention pipes on the left drain into the structure, where a low weir wall with a small orifice at its base holds back small storms. Larger flows overtop the wall and leave through an outlet pipe on the right.](../assets/images/detention/underground/outlet-weir-wall.png){ loading=lazy }
  <figcaption>Figure 9.6-4. Weir wall outlet: a smaller orifice controls the CPv; larger storms overtop the wall and leave through the outlet pipe.</figcaption>
</figure>

### Overflow for extreme storms

- Plan a safe overflow path for storms larger than the 100-year. If the system is sized for the 100-year storm, larger
  storms (or a blocked inlet or outlet) cannot enter it. Runoff must leave the site without damaging property or
  infrastructure. Show the path on the grading plan. <span class="em em-essential">Essential</span> See
  [Larger storms and changing rainfall](../planning/principles/larger-storms.md).

### Manufacturer's design

- Many proprietary systems are designed by the manufacturer, who supplies a plan set for shop drawing review. Bring its
  specifications and requirements into the project contract documents, and cover every item marked "as specified by
  engineer" or "provided by others". <span class="em em-essential">Essential</span>

### Infiltration and underground injection

- Systems that infiltrate through stone below the outlet have little ability to filter, capture or remove some
  pollutants. Use caution if hotspot land uses drain to them.
- Such a system could be classed as a Class V injection well under the U.S. EPA Underground Injection Control (UIC)
  rules. It may not be, as long as it drains to a surface outlet. Contact EPA with the specific design to confirm UIC
  rules do not apply. <span class="em em-caution">Caution</span>
  <https://www.epa.gov/uic/basic-information-about-class-v-injection-wells>
- <span class="cr">:material-snowflake: **Winter:** Chloride from road salt passes through stone and soil untreated. Where a system
  infiltrates runoff from salted pavement over a shallow aquifer or in a wellhead protection area, consider lining the
  Rev storage or meeting the Rev elsewhere. See [Groundwater protection](../planning/principles/groundwater.md).</span>

### Recharge volume

- Stone storage below the outflow elevation can count toward the Rev. Set its depth so it drains completely within
  {{ v('underground_rev_drain_hr') }} after a storm, based on percolation tests of the subsoil below the system.
  <span class="em em-essential">Essential</span>
- Depth of Rev stone = Rev / (stone footprint × {{ v('stone_porosity', 'value') }}). Required percolation rate (in/hr)
  = depth (ft) × 12 / {{ v('underground_rev_drain_hr', 'value') }}. For example, at 1 in/hr no more than 24 in of
  stone below the outlet can be credited.
- Test at an elevation near and just below the bottom of the proposed stone. If the rate is lower than needed, spread
  the system over a larger area so the Rev stone is shallower.

### Water quality volume

Treating the WQv upstream, before runoff enters the system, is preferred. The system itself can meet the WQv only if
all of these are met:

- The system has an **isolator row** to filter and remove pollutants in its first row.
  <span class="em em-essential">Essential</span>
- The **entire** WQv runoff is directed into the isolator row. A diversion structure sends the WQv to the isolator row
  and larger flows to the other storage rows. <span class="em em-essential">Essential</span>
- The isolator row **pipes or chambers** hold the entire WQv from the area upstream (less any WQv met by upstream
  practices). Stone voids outside the isolator row can be used for detention of larger storms but do not count toward
  the WQv. <span class="em em-essential">Essential</span>
- A manhole or inlet with full access is provided at each end of the isolator row.
  <span class="em em-essential">Essential</span>
- Water can leave the isolator row only through perforations in its walls, so it must percolate through stone before
  it reaches the other rows and the outlet. <span class="em em-essential">Essential</span>
- Install isolator rows of open-bottom chambers on a woven geotextile, for stability and to protect the stone below
  during cleanout. Other pipe isolator rows can be wrapped in non-woven geotextile for more filtration.

Testing of isolator rows has shown TSS reductions of {{ v('dx_ug_isolator_tss_pct') }} or more, with some reduction in
turbidity, ammonia, total Kjeldahl nitrogen, phosphorus and zinc. They are likely less effective for dissolved
pollutants such as nitrate; use other practices instead of, or with, the isolator row if those are a project goal.

<figure markdown>
  ![Plan of a parking lot over an underground system. Permeable paving drains to the system; an upstream catch basin sump feeds a diversion structure, which sends small flows into an isolator row and larger flows into large storm rows. Manholes are at the end of each isolator row and at the upstream end of the storage chambers; arrows show water movement by infiltration.](../assets/images/detention/underground/isolator-row-layout.png){ loading=lazy }
  <figcaption>Figure 9.6-5. Isolator row layout: upstream catch basin sump, diversion structure, isolator row with manholes at each end, and large storm rows.</figcaption>
</figure>

### Safety

- <span class="cr">Underground systems are confined spaces. Crews entering manholes, vaults or large pipes need confined space
  training, atmospheric testing and the right equipment. Design inspection ports and manholes so most inspection can be
  done from the surface. See [Safety and access](../planning/principles/safety.md).</span>

## Sizing

Size underground storage, which is costly per cubic foot, for the volume left after [site design credits](../site-design/index.md); the [calculator](../tools/bmp-calculator.md) shows both.

**Procedure**

1. **Check feasibility.** See [When to use it](#when-to-use-it).
2. **Find the pretreatment volume and WQv** to be provided, using upstream practices as much as possible. See
   [Water quality volume](../hydrology/water-quality-volume.md).
3. **Build a TR-55 model** of the drainage area for proposed conditions, and for natural and existing conditions to
   find the allowable release rates. See [Curve numbers and TR-55](../hydrology/curve-number-tr55.md) and
   [Choosing a hydrology method and software](../hydrology/index.md). Adjust allowable rates for off-site flow and direct
   discharge areas; see [Off-site flow](../hydrology/offsite-flow.md).
4. **Estimate the storage** for the CPv through the 100-year storm, early in planning, with the method on
   [Estimating detention storage](storage-estimating.md). Add at least the usual {{ v('detention_storage_fs') }}
   safety factor; for curved-top pipe and chamber systems, {{ v('underground_storage_fs_pct') }} more storage may be
   needed.
5. **Size pretreatment:** {{ v('pretreat_forebay_pct_wqv') }} of the WQv, required even if the system does not manage
   the WQv, unless upstream practices already provide it.
6. **Lay out the system** with a stage-storage relationship that exceeds the step 4 estimates. An isolator row must
   hold 100% of the WQv it treats, plus any pretreatment volume it provides. Design the diversion structure.
7. **Route the storms** through the preliminary design. Use the manufacturer's stage-storage data for proprietary
   systems, at intervals of {{ v('dx_ug_stage_interval_ft') }} or less, and submit detailed storage calculations.
   Stone voids count only where pipes or chambers are perforated or open-bottomed.
8. **Compare** routed release rates to the allowable rates and iterate the outlet or storage.
9. **Check outlet velocity** for the 100-year storm (V = Q / A). If the pipe discharges to the surface, provide scour
   protection; above {{ v('outfall_velocity_surface_max_fps') }}, consider a larger outlet pipe downstream of the
   orifice. See [Outfalls and energy dissipation](../components/outfalls.md).
10. **Show the overflow path** for storms larger than the 100-year on the grading plan.
11. **Complete the design checklist**, and keep the calculation report matched to the final plans.

**Diversion structure for an isolator row**

- **Opening to the isolator row** (orifice equation, Q = C A √(2 g h), C = {{ v('orifice_cd', 'value') }}): size it to
  pass the WQv peak flow. Take the head as no less than the isolator row height minus the opening radius, so the row
  fills completely before flow spills to the other rows. A larger opening is fine: the row only holds the WQv, then
  flow spills over the weir.
- **Bypass weir** (Q = C L H^1.5, C about 3.3 for a sharp-crested weir): long enough to pass the design flow to the
  rest of the system without backing up the upstream storm sewer. Check that the high water does not create tailwater
  that limits the upstream sewer.

??? example "Example 1: no upstream water quality practices"

    A 2.50 ac commercial site in central Iowa ("Region 5") drains to an underground system. 75% impervious
    (1.875 ac), HSG C soils, 8 in SQR proposed. Tc: natural 18.1 min (lag method, CN 71, 2% slope, 550 ft); existing
    14.3 min; developed 5.0 min (given). CNs: natural (meadow) 71; existing (row crop) 81; developed
    0.75 × 98 + 0.25 × 74 = 92. Type II rainfall, 1-minute time step, peak rate factor 484.

    **Step 2. WQv and pretreatment**

    Rv = 0.05 + 0.009 × 75 = 0.725; runoff = 0.725 × 1.25 in = 0.906 in; WQv = 0.906 / 12 × 2.50 × 43,560 =
    **8,224 cf**. Pretreatment = 10% = **822 cf**.

    **Steps 3-4. Runoff, allowable release and storage estimate**

    Allowable release (local rule assumed: lesser of the same-storm natural peak and the existing 5-year peak, 6.6 cfs):

    | Storm | Rainfall | Developed peak / volume | Allowable release | qo/qi | Vs/Vr | Vs | Vs × 1.15 |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | CPv (1-yr) | {{ v('rainfall_24hr_1yr_central_in') }} | 8.2 cfs / 17,300 cf | 0.16 cfs | 0.02 | 0.655 | 11,332 cf | 13,000 cf |
    | 2-yr | {{ v('rainfall_24hr_2yr_central_in') }} | 9.8 cfs / 20,900 cf | 2.2 cfs (natural) | 0.22 | 0.436 | 9,103 cf | 10,500 cf |
    | 5-yr | 3.81 in | 27,500 cf | 3.7 cfs (natural) | 0.28 | 0.390 | 10,734 cf | 12,300 cf |
    | 10-yr | {{ v('rainfall_24hr_10yr_central_in') }} | 33,300 cf | 5.1 cfs (natural) | 0.34 | 0.355 | 11,814 cf | 13,600 cf |
    | 25-yr | 5.44 in | 42,300 cf | 6.6 cfs (existing 5-yr) | 0.35 | 0.350 | 14,824 cf | 17,000 cf |
    | 50-yr | 6.26 in | 49,800 cf | 6.6 cfs | 0.30 | 0.380 | 18,919 cf | 21,800 cf |
    | 100-yr | {{ v('rainfall_24hr_100yr_central_in') }} | 25 cfs / 57,800 cf | 6.6 cfs | 0.26 | 0.405 | 23,408 cf | 26,900 cf |

    CPv: Qa = 17,300 cf = 1.91 in over 2.5 ac; qu = 8.2 × (640 / 2.5) / 1.91 = 1,101 csm/in, which is off the chart, so
    qo/qi = 0.02 is used; qo = 0.02 × 8.2 = 0.16 cfs; Vs/Vr = 0.683 − 1.43(0.02) + 1.64(0.02)² − 0.804(0.02)³ = 0.655.

    **Step 5. Pretreatment option:** a hydrodynamic separator sized for the WQv peak: adjusted CN 97, Tc 5 min,
    1.25 in gives **4.1 cfs**.

    **Step 6. Isolator row** (no upstream pretreatment, so it holds WQv + pretreatment = 9,046 cf)

    | Option | Height | Storage | Length needed |
    | --- | --- | --- | --- |
    | Chamber A (30 in) | 30 in | 6.4 cf/lf | 1,414 lf |
    | Chamber B (30 in) | 30 in | 6.2 cf/lf | 1,459 lf |
    | 30 in corrugated metal pipe | 30 in | 4.9 cf/lf | 1,846 lf |
    | Chamber C (60 in) | 60 in | 24.5 cf/lf | 369 lf |
    | 60 in corrugated metal pipe | 60 in | 19.6 cf/lf | 462 lf |

    Chamber products are those named in 9.13 (StormTech SC-740 and MC-4500, ChamberMax), shown as example data only,
    not as an endorsement. Use the manufacturer's storage per foot for the product chosen. Even the taller options need
    long rows, which is another reason to treat the WQv upstream. The example uses two isolator rows.

    **Diversion:** 12 in opening to a 60 in row, h = 60 − 6 = 54 in = 4.5 ft;
    Q = 0.6 × 0.785 × √(2 × 32.2 × 4.5) = 8.0 cfs, more than the 4.1 cfs WQv peak. Bypass weir 5 ft long with 1.4 ft
    head: Q = 3.3 × 5 × 1.4^1.5 = 27.3 cfs, more than the 25 cfs 100-year peak.

    **Steps 7-8. Outlet and routing.** Stage-storage at 0.5 ft steps up to 21,794 cf of storage at 5.0 ft (stone at
    porosity {{ v('stone_porosity', 'value') }}). Outlet: 3 in orifice on a 6 in pipe through the weir wall at 100.0;
    6 ft weir wall at 101.5 (above the CPv high water); 11 in orifice plate on the 12 in outlet pipe at 100.0.

    | Storm | Allowed | Out | High water | Storage used |
    | --- | --- | --- | --- | --- |
    | CPv | 0.2 cfs | 0.2 cfs | | 14,100 cf |
    | 2-yr | 2.2 cfs | 0.7 cfs | 101.6 | 15,600 cf |
    | 5-yr | 3.7 cfs | 3.7 cfs | 102.0 | 17,300 cf |
    | 10-yr | 5.1 cfs | | 102.5 | 19,900 cf |
    | 25-yr | 6.6 cfs | 5.3 cfs | 103.4 | 24,100 cf |
    | 50-yr | 6.6 cfs | 6.0 cfs | 104.1 | 27,500 cf |
    | 100-yr | 6.6 cfs | 6.6 cfs | 105.0 | 30,900 cf |

    All release rates are at or below the allowable values. The final 100-year storage (30,900 cf) is **32% more**
    than the unadjusted estimate (23,408 cf), which is why 9.13 suggests a {{ v('underground_storage_fs_pct') }}
    allowance for underground systems.

    **Step 9. Velocity:** 6.6 cfs / 0.785 sf = 8.4 fps in the 12 in outlet pipe. Provide scour protection if it
    discharges to the surface (see the riprap example on [Outfalls](../components/outfalls.md#riprap-aprons)).

    <figure markdown>
      ![Plan of the example site: a building with a roof drain connection and two parking lot inlets draining to an upstream catch basin sump and diversion structure. Two isolator rows with manholes at each end sit beside large storm storage rows inside a footprint of storage stone, draining to a multi-stage outlet structure and a downstream storm sewer.](../assets/images/detention/underground/example-1-layout.png){ loading=lazy }
      <figcaption>Figure 9.6-6. Example 1 layout: two isolator rows are needed to hold the WQv because no upstream practices are used.</figcaption>
    </figure>

??? example "Example 2: upstream practices treat part of the WQv"

    Same site, but permeable pavers and bioretention treat 60% of the WQv and provide 80% of the pretreatment.

    - WQv left for the isolator row: 40% × 8,224 = 3,290 cf. Pretreatment left: 20% × 822 = 165 cf. Isolator row
      volume: **3,455 cf**: 142 lf of the 60 in chamber (24.5 cf/lf) or 177 lf of 60 in CMP (19.6 cf/lf). About 60%
      less isolator row storage than Example 1.
    - WQv peak to the isolator row: 4.1 × (100% − 60%) = 1.64 cfs. The same 12 in opening (8.0 cfs) and 5 ft weir
      work.
    - Outlet: 3 in orifice at 100.0; 2.25 ft weir notch at 101.75; 3.75 ft weir at 102.5; 11 in orifice plate at 100.0.

    | Storm | Allowed | Out | High water | Storage used |
    | --- | --- | --- | --- | --- |
    | CPv | 0.2 cfs | 0.3 cfs | 101.7 | 11,100 cf |
    | 2-yr | 2.2 cfs | 0.8 cfs | 101.9 | 12,500 cf |
    | 5-yr | 3.7 cfs | 3.5 cfs | 102.3 | 14,700 cf |
    | 10-yr | 5.1 cfs | | 102.8 | 17,100 cf |
    | 25-yr | 6.6 cfs | | 103.5 | 21,000 cf |
    | 50-yr | 6.6 cfs | | 104.2 | 24,300 cf |
    | 100-yr | 6.6 cfs | 6.6 cfs | 104.9 | 27,700 cf |

    The CPv release (0.3 cfs) is above the 0.2 cfs allowable, but it comes from the smallest allowed orifice
    ({{ v('min_orifice_in') }}), so it is accepted. Final 100-year storage is 18% above the estimate, close to the usual
    15% factor.

??? example "Example 3: recharge volume"

    Same site, with a local Rev standard based on 1.0 in of rain.

    - Rev = 0.725 × 1.00 in = 0.725 in over 2.50 ac = **6,579 cf**.
    - Stone footprint (including under the chambers): 12,000 sf. Depth of stone below the outlet =
      6,579 / (12,000 × {{ v('stone_porosity', 'value') }}) = **1.57 ft**.
    - Percolation rate needed to drain it in {{ v('underground_rev_drain_hr') }}: 1.57 × 12 / 24 = **0.79 in/hr**.
    - If percolation tests just below the planned stone show 0.79 in/hr or more, the design meets the Rev. If not,
      spread the system over a larger area so the Rev stone is shallower.

!!! warning "Correction"

    - **Example 1, Table 9.13-2-5:** 9,046 cf / 19.6 cf/lf = 461.5 lf. 9.13 prints **461 lf**; round up to **462 lf**
      so the row holds the full volume (the other lengths in 9.13 are rounded up).
    - **Example 1, Step 4b:** the text says "the runoff **volume** for the developed site for the CPv event is 8.2
      cubic feet per second". 8.2 cfs is the peak **rate**; the volume is 17,300 cf.
    - **Example 3:** 9.13 labels the recharge equation "Rev = Rv × P" but then writes "WQv = Rv × P = 0.725 × 1.00 in"
      (C-109). It is the Rev.
    - **Symbols:** 9.13 calls the overbank and extreme flood criteria "Qf" and "Qe"; other sections use "Qp" and "Qf"
      (C-101). This page uses the names.

!!! note cr "Additional guidance"
    The examples could become an interactive tool: isolator row length from the product's storage per foot,
    diversion opening and weir, Rev stone depth and required percolation rate, and an underground storage estimate with
    the larger safety factor.

## Construction

General requirements (SWPPP and NPDES General Permit No. 2 when one acre or more is disturbed, perimeter and interior
erosion and sediment controls, walk-through, punch list and acceptance letter) are on
[Construction and protection](../planning/principles/construction.md). Items specific to underground detention:

**Sequencing**

- The system is usually built with the rest of the site storm sewer, as part of a larger project.
- Interior controls must keep sediment and debris out of the system after it is installed until the site is stabilized
  with permanent vegetation. Consider bypassing runoff around the system during construction.
- The isolator row is sized for sediment from a stabilized site. During construction, remove sediment at intervals.
  Near the end of construction, remove all accumulated sediment from the isolator row and the rest of the system so it
  starts with full capacity.

**Observation** (by the owner's representative, frequently)

- Any bypass pipes or channels used during construction are built as designed.
- Pipes and structures leading to the system are installed to the planned dimensions, locations and elevations, with
  proper installation and trench compaction.
- System materials are the size and design shown on the plans; inspect them for damage before installation and before
  backfilling with stone.
- The system is installed at the planned location and elevation.
- Accumulated sediment and debris are removed from the isolator row and system before final acceptance.

**As-built records** (at least)

- Location and rim or lid elevation of every inlet, manhole, cleanout and observation port.
- Flowline elevation of each run of pipe or chambers.
- Sizes and elevations of orifices, weirs and outflow pipes in the outlet structure.
- If there are significant deviations, update the stormwater model with the as-built data and confirm the allowable
  release rates are still met.

## Operation and maintenance

**Access path:** keep a clear path for the maintenance vehicle (usually a vacuum truck) to the system, especially the
isolator row and other pretreatment.

**Responsibility:** name the party responsible for routine and long-term maintenance during design, and give them a
maintenance plan. Without maintenance, the isolator row and pretreatment stop capturing sediment and the detention
storage can be badly reduced. <span class="em em-essential">Essential</span>

| Activity | Schedule |
| --- | --- |
| **During construction (as applicable)** | |
| Reconnect any diversion used to bypass the system during construction. | After construction. |
| Remove sediment from the isolator row, other pretreatment and the rest of the system. | As needed; at least when {{ v('dx_ug_cleanout_trigger_pct') }} of the isolator row's sediment capacity is filled, and when major construction ends. |
| **Post-construction** | |
| Inspect the isolator row for sediment and standing water, from the access points at each end. | At least {{ v('dx_ug_isolator_inspect_first_year') }} times in the first year, then at least {{ v('dx_ug_isolator_inspect_per_year') }}; more often if sediment builds up quickly. |
| Remove sediment from the isolator row. | When {{ v('dx_ug_cleanout_trigger_pct') }} of the sediment capacity is filled; typically {{ v('dx_ug_typical_cleanouts_per_year') }} from the sump area. |
| Inspect the rest of the system for sediment and standing water. | At least {{ v('dx_ug_system_inspect_first_year') }} times in the first year, then at least {{ v('dx_ug_system_inspect_per_year') }}; more often if needed. |
| Clean out and remove debris. | When observed. |
| Follow the manufacturer's O&M requirements. | As applicable. |
| <span class="cr">:material-snowflake: **Spring:** inspect sumps and the isolator row for winter sand and vacuum out as needed.</span> | After snowmelt. |
| <span class="cr">:material-snowflake: **Winter:** keep plowed snow off inlets, manholes and access lids; clear ice from inlet grates where ponding causes icing.</span> | After storms and thaws. |

**Sediment disposal**

- Sediment from systems that do not drain designated hotspots is not currently considered toxic or hazardous. It can
  be land-applied or taken to a permitted landfill. Testing may be needed where a hotspot land use drains to the
  system. Sediment removed during construction goes as the SWPPP directs.
- Guidance on PFAS ("forever chemicals") is evolving; see [Maintenance and ownership](../planning/principles/maintenance.md).

## Signage

Signs are recommended, at least to show maintenance staff where the access points to the system and its pretreatment
are. They can also list maintenance requirements, or explain the system's purpose to the public. See
[Design principles](../planning/principles/index.md).

## Cost

9.13 says only that underground systems cost more to build than other detention practices. Deeper systems can cost
less per unit of storage because larger pipes can be used. Cost data is planned; see
[Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **CPv, overbank and extreme flood:** met where routing shows releases at or below the allowable rates.
- **WQv:** the volume of the isolator row pipes or chambers (not the surrounding stone), up to the WQv of the area
  draining to it, when all the [isolator row criteria](#water-quality-volume) are met.
- **Pretreatment:** {{ v('pretreat_forebay_pct_wqv') }} of the WQv, provided upstream or as extra isolator row storage.
- **Rev:** the stone storage below the outlet, if tests show it drains within {{ v('underground_rev_drain_hr') }}.

See also [Credits for site design](../hydrology/credits.md) and
[Practices in series](retrofits.md#practices-in-series).

## Design checklist

From the 9.13 appendix ("Key design parameter checklist") and the tagged text above.

**Essential**

- [ ] All inflow paths together carry the peak of the largest managed storm (typically the 100-year) into the system.
- [ ] Clear path with legal right of access to every manhole, inlet and cleanout.
- [ ] Manholes or inlets at inflow and outflow points, any diversion structure, and each end of every isolator row.
- [ ] Cover per the manufacturer, or SUDAS and local requirements for pipe systems.
- [ ] Storage holds the inflow while limiting outflow to the allowable rates.
- [ ] Safe overflow path for storms larger than the 100-year (and for blocked inlets or outlets) shown on the plans.
- [ ] Manufacturer's plan set requirements, and items "by others", carried into the contract documents.
- [ ] If used for Rev: stone below the outlet drains within {{ v('underground_rev_drain_hr') }}; subsoil percolation tested.
- [ ] If used for WQv: isolator row; entire WQv diverted into it; WQv held in its pipes or chambers (stone voids not counted); manholes at both ends; outflow only through perforations and stone.
- [ ] Responsible party identified and given a maintenance plan.

**Target**

- [ ] WQv met by practices upstream where possible.
- [ ] Pretreatment of {{ v('pretreat_forebay_pct_wqv') }} of the WQv (reduced only for areas already treated, or added to the isolator row).
- [ ] Catch basin sump at least {{ v('underground_isolator_sump_in') }} deep at each isolator row entry.
- [ ] 100-year high water below the pavement or bedding stone directly above.
- [ ] Multi-stage (weir wall) outlet; overflow weir above the CPv high water; added stages where needed.

**Caution**

- [ ] If the system infiltrates: EPA Underground Injection Control (Class V) status checked; hotspot runoff kept out.

**Also check** (untagged in 9.13)

- [ ] Seasonal high water table at least {{ v('gw_separation_ft') }} below the lowest storage (or a liner); sump and outlet structures watertight.
- [ ] Storage stone to Iowa DOT 4122 Gradation No. 13; porosity {{ v('stone_porosity', 'value') }} used in calculations.
- [ ] Stage-storage at {{ v('dx_ug_stage_interval_ft') }} intervals or less; {{ v('underground_storage_fs_pct') }} allowance considered in preliminary sizing.
- [ ] Outlet velocity checked; scour protection at surface outfalls.

<div class="cr" markdown>

**Winter and safety**

- [ ] No snow storage on inlets or access lids; inlets have a surface overflow if frozen.
- [ ] Spring cleanout after snowmelt in the maintenance plan.
- [ ] Chloride risk considered where Rev storage infiltrates salted runoff.
- [ ] Confined space entry addressed in the maintenance plan.

</div>

??? info "How this checklist differs from the 9.13 appendix"

    - The appendix lists 11 Essential, 5 Target and 1 Caution items, with page numbers. They are combined above (the
      appendix splits inflow capacity, access and WQv items into several lines).
    - The appendix's Target list includes "Rev can be addressed by stone below the outlet"; that is a description, so
      it is placed under Essential with the Rev drain-time criterion.
    - 9.13 redefines "Advisory" as practices to avoid, but uses no Advisory items (C-102).
    - The untagged, winter and safety items are added.

## Glossary

9.13 has its own 16-term glossary. Its terms (BMP, floating material, HSG, impervious cover, pretreatment,
redevelopment, resuspension, time of concentration, seasonal high water table, settleable solids, SQR, tailwater, USC,
water quality impairment, WQv, weighted curve number) are in the site [Glossary](../reference/glossary.md) and show as
hover definitions.

## References

- NJCAT. *NJCAT Technology Verification: Isolator Row PLUS, StormTech, LLC.* 2020.
- Pitt, R., and J. Voorhees. *ADS Isolator Row and StormTech Infiltration Chambers in WinSLAMM: Performance
  Observations and Unit Process Descriptions.* 2019.
- U.S. Environmental Protection Agency. "Basic Information about Class V Injection Wells."
  <https://www.epa.gov/uic/basic-information-about-class-v-injection-wells>
- Iowa Statewide Urban Design and Specifications (SUDAS). *Design Manual* and *Standard Specifications*.
