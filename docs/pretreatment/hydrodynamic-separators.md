---
title: Hydrodynamic separators
description: Manufactured underground flow-through units that settle sediment and trap trash, oil and grease. Used as pretreatment, or as a water quality practice when certified for 80% TSS removal.
---

# Hydrodynamic separators

A hydrodynamic separator (HDS) is a manufactured, flow-through structure, usually installed underground, that removes
sediment and other pollutants from runoff. Swirling flow, baffles or plates make settleable solids drop out. Many units
also trap trash, other floating debris, oil and grease. HDS units are often used as pretreatment to protect a
downstream practice, and they fit tight sites, including redevelopment sites. Keeping floating material out also keeps
the downstream practice looking better.

Crews remove the collected material through an access hatch or manhole lid, usually with a vacuum truck. An HDS only
works if it is inspected and cleaned on schedule.

This page covers both hydrodynamic and gravity (oil-grit) separators. The old manual had separate chapters for them;
they are sized and tested the same way. Other manufactured treatment devices, such as media filters, are covered on
[Proprietary filters](../filtration/proprietary-filters.md).

<figure markdown>
  ![A large tan precast cylinder with internal components hanging from an excavator over a round concrete base set in an excavation, with buildings beyond.](../assets/images/pretreatment/hydrodynamic-separators/hds-installation.jpg){ loading=lazy }
  <figcaption>Figure 5.5-1. A hydrodynamic separator being installed.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Pretreatment](index.md); can be a water quality practice when certified for {{ v('hds_tss_wq_pct') }} TSS removal. Removes debris, TSS and total phosphorus. |
    | **Unified Sizing Criteria** | Pretreatment; WQv when certified for {{ v('hds_tss_wq_pct') }} TSS removal. No meaningful help with the larger-storm criteria. |
    | **Typical uses** | Tight urban sites, redevelopment, parking lots, ahead of underground storage and infiltration, storm sewer outfall retrofits, hotspots (with oil capture). |
    | **Selection rule** | Certified by NJDEP, after NJCAT verification. WQv peak flow no more than the unit's maximum treatment flow rate (MTFR). |
    | **Relative cost** | Not stated in 5.05. See [Cost](#cost). |
    | **Maintenance effort** | Frequent and out of sight. Inspect structure at least {{ v('pt_hds_structure_inspections_per_yr') }}; collection areas at least {{ v('pt_hds_collection_inspections_per_yr') }} and after large storms. Vacuum truck cleanout. |
    | **Winter performance** | Winter sand fills the sump faster. Dissolved salt (chloride) passes through untreated. *(proposed addition)* |

## When to use it

**Best fits**

- **Pretreatment** ahead of practices that need protection from sediment and trash, especially where there is no room
  for a surface practice.
- **Water quality practice** for the WQv, when the unit is certified for at least {{ v('hds_tss_wq_pct') }} TSS removal
  and the conditions on this page are met.
- **Outfall retrofits** on existing storm sewers.
- **Hotspots** where oil and gasoline capture is needed (with inserts or sorbent pads).

**Less suited**

- Sites where the main pollutants of concern are bacteria, nitrogen or metals. HDS units are less effective for these.
  Consider downstream water quality impairments and add other practices in series if needed (see
  [Special cases](#special-cases)).
- Large drainage areas. Certified treatment flow rates are often low, which limits the area one unit can serve.
- Any use as a construction sediment trap (see [Construction](#construction)).

**Key pollutants**

- Debris, total suspended solids (TSS) and total phosphorus (TP). Less effective for bacteria, nitrogen and metals
  (International Stormwater BMP Database, 2020).
- Floating trash, oil and grease, depending on the unit.
- :material-snowflake: **Winter:** An HDS does not remove dissolved chloride. Reduce salt at the source; see
  [Winter operations and low-salt design](../planning/principles/winter.md). *(proposed addition)*

!!! info "Local choice"

    This page gives ISWMM's recommendations for using HDS units as pretreatment or as a water quality practice. Each
    local jurisdiction may choose to change when these units can be used for these purposes.

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 5.05. Items without a badge are guidance
that 5.05 does not tag.

### Certification

ISWMM uses the testing and certification of the New Jersey Department of Environmental Protection (NJDEP), with
verification by the New Jersey Corporation for Advanced Technology (NJCAT). Manufactured devices are often proprietary
and once lacked standard testing and reporting; certification gives a common basis. Design with the treatment flow
rates NJDEP publishes.

- To use an HDS unit as **pretreatment**, it should be verified by NJCAT and certified for at least
  {{ v('hds_tss_pretreatment_pct') }} TSS removal. <span class="em em-essential">Essential</span>
- To use an HDS unit as a **water quality practice**, it should be verified by NJCAT and certified for at least
  {{ v('hds_tss_wq_pct') }} TSS removal. <span class="em em-essential">Essential</span>
    - The unit does not have to be on NJDEP's "GI" (green infrastructure) list; NJDEP lists units as GI and non-GI. A
      certified TSS removal rate of {{ v('hds_tss_wq_pct') }} on the NJDEP list is enough.

NJDEP verification means the unit was tested with standard methods for its hydraulics and TSS removal. NJDEP testing
sets rules for test set-up, measurement accuracy and data collection, and mimics field installation as closely as
possible. Verification also requires an inspection and maintenance plan for the unit, found in the certification
report. The methods are now ASTM standards:

- **ASTM C1745** tests hydraulic characteristics (flow, water elevation or pressure head, temperature). The results
  describe flow patterns and turbulence that can be applied to a wider range of conditions.
- **ASTM C1746** measures TSS removal efficiency, including discharge, particle-size distribution, particle density and
  water temperature.
- **ASTM C1893** sets the laboratory verification method for removal of suspended solids by HDS units: laboratory
  qualification, test operation, scaling results to other unit sizes, and reporting.

NJDEP keeps the current list of certified manufactured treatment devices (MTDs):
<https://dep.nj.gov/stormwater/stormwater-manufactured-treatment-devices/>. Full test reports are in the NJCAT
Technology Verification Database (<https://www.njcat.org/>).

!!! warning "Correction"

    5.05 says the ASTM standards are "currently under development" and "in draft form", but cites the published
    standards ASTM C1745-18, C1746-19 and C1893-23. They are published; this page treats them that way. 5.05 also
    spells NJCAT as "New Jersey Corporation for Advances Technology"; the name is Advanced Technology.

### Flow rate

- Choose a unit so the peak flow through it during the WQv storm does not exceed the unit's certified **maximum
  treatment flow rate (MTFR)**. Compute the WQv peak flow for the whole area draining to the unit, including off-site
  areas. <span class="em em-essential">Essential</span> See [Off-site flow](../hydrology/offsite-flow.md).
- Read the certification letter for any other limits on the unit, and design the connected pipes to suit them.
- Design the unit **offline** where possible: a diversion structure limits the flow into the unit, and higher flows
  bypass it. This reduces the risk of washing out (resuspending) collected material. Most test set-ups cannot pass
  large flows, so units are not always tested for resuspension. <span class="em em-target">Target</span> See
  [Flow splitters and diversions](../components/flow-splitters.md).
- Do not allow future connections to the system if they would push the flow above the unit's MTFR or hydraulic
  capacity. <span class="em em-essential">Essential</span>
    - :material-snowflake: **Winter:** Snowmelt from large plowed piles upstream can add flow and a heavy sand load in
      a short time. Keep snow storage away from inlets that drain to the unit. *(proposed addition)*

### Depth

HDS units are manufactured, which may limit how deep the inlet and outlet pipes can be set. Ask the manufacturer about
these limits, to make sure the unit fits the depths of the connected storm sewer.

### Configuration

- Design and install the unit in the configuration it was tested in. If a unit was tested only with inlet and outlet
  in a straight line (180 degrees), install it that way. Unless other angles were specifically tested, only 180-degree
  inlet and outlet pipes are acceptable. Some units have been tested in other configurations; check the basis of
  approval for the unit. <span class="em em-essential">Essential</span>
- To use the unit as an inlet, or to change pipe direction, it should have been tested and certified in that
  configuration.
- Do not use grate inlets that drop surface runoff directly into the unit unless the unit was tested and certified with
  that type of inlet. <span class="em em-essential">Essential</span>

<figure markdown>
  ![Two plan views of a round unit. Top: inflow and outflow pipes in a straight line, labeled 180 degree configuration. Bottom: outflow at a right angle to inflow, labeled 90 or 270 degree configuration.](../assets/images/pretreatment/hydrodynamic-separators/inlet-outlet-configuration.png){ loading=lazy }
  <figcaption>Figure 5.5-2. Inlet and outlet configurations. Use 90- or 270-degree configurations only if the unit was tested and certified that way.</figcaption>
</figure>

### Structure

- Design any unit subject to vehicle loads for at least {{ v('pt_hds_traffic_loading') }} traffic loading at the
  surface (AASHTO; based on an 8-ton wheel load or 16-ton axle load). Higher loads from traffic or maintenance vehicles
  may need a higher standard. <span class="em em-essential">Essential</span>
- Make all joints and connections watertight.
- The needed separation from the seasonal high water table depends on the unit. See the certification letter and the
  manufacturer's guidance, and [Groundwater protection](../planning/principles/groundwater.md).

### Outflow and tailwater

- Provide access to the downstream pipe network, such as a manhole, storm inlet or outfall, so it can be inspected and
  maintained. A direct underground connection to an enclosed pipe or culvert is not recommended.
  <span class="em em-target">Target</span>
- Follow any tailwater limits in the manufacturer's recommendations. <span class="em em-target">Target</span>

### Access

- Collected trash, sediment and other pollutants are usually removed by vacuum truck. Place the unit on or close enough
  to a drivable access path to reach the depth in the unit where material is removed. Keep the path clear and wide
  enough for the expected maintenance vehicle. Ask the owner or maintenance party what equipment they will use, and set
  the path's location, width and grades to suit. <span class="em em-essential">Essential</span>
- State and federal training and safety rules apply if anyone must enter the unit (a confined space). See
  [Safety and access](../planning/principles/safety.md).
- :material-snowflake: **Winter:** Do not plan snow storage over the access lid or on the truck access path.
  *(proposed addition)*

<figure markdown>
  ![A municipal vacuum truck with a large hose reel parked on grass beside a structure, with two workers in safety vests guiding the hose.](../assets/images/pretreatment/hydrodynamic-separators/vacuum-truck.jpg){ loading=lazy }
  <figcaption>Figure 5.5-3. A hydrodynamic separator being cleaned with a vacuum truck.</figcaption>
</figure>

### Special cases

**Trash collection**

- Some HDS units are designed to catch more floating material and trash; results vary. If trash capture is a priority,
  follow the manufacturer's guidance.
- California has strict "full capture" standards that trap all particles larger than
  {{ v('pt_trash_full_capture_mm') }}. The screens needed to meet them often cut a unit's capacity to very low levels,
  and very few units meet both the NJDEP certification and the California standard. If that level of trash capture is
  wanted, expect a limited choice of units, or use separate units for TSS and trash. No Iowa jurisdiction had such a
  requirement when 5.05 was issued (2024). California standards:
  <https://www.waterboards.ca.gov/water_issues/programs/stormwater/trash_implementation.html>

**Hotspots and oil capture**

- Some units include or accept inserts or sorbent pads that catch more oil, gasoline and other floating pollutants.
  Follow the manufacturer's guidance when selecting a unit for this purpose.
- For hotspots, also consider valves or stop logs to shut off flow during a spill (see [Maintenance](index.md#maintenance)
  on the overview page).

**Outfall retrofits**

- Size a unit for an outfall retrofit on the WQv peak flow from the **entire** drainage area routed through it.
  <span class="em em-essential">Essential</span>

**Practices in series**

- HDS units work best on TSS and phosphorus. Where bacteria, nitrogen or metals are also a concern, add other practices
  to form a treatment train. See [Design Example 3](#sizing) for how upstream practices change the flow to the unit.

## Sizing

**Procedure**

1. **Define the drainage area** the unit serves: total area, impervious cover, soil type and the level of soil quality
   restoration (or existing soil quality), including off-site areas.
2. **Find the WQv and the WQv peak flow** through the unit. See [Water quality volume](../hydrology/water-quality-volume.md).
3. **Choose a unit** from the NJDEP list: certified TSS removal of at least {{ v('hds_tss_pretreatment_pct') }}
   (pretreatment) or {{ v('hds_tss_wq_pct') }} (water quality), and an MTFR at least equal to the WQv peak flow. Check
   the certification letter and the manufacturer's guidance for all other criteria.
4. **Design the diversion structure**, if the unit is offline. Then **recheck the flow through the unit** at the
   design storm's high water level, and make sure it stays at or below the MTFR.

<figure markdown>
  ![Plan and two sections of a diversion structure. Inflow from the site enters a round structure with a diagonal diversion weir. Low flows pass through a 10-inch pipe or orifice to the HDS unit; high flows spill over the 4-foot weir wall to the bypass outflow. The sections show the 10-year high water line 0.83 feet above the top of the weir wall.](../assets/images/pretreatment/hydrodynamic-separators/diversion-structure.png){ loading=lazy }
  <figcaption>Figure 5.5-4. Diversion structure from Design Example 1, as printed in 5.05. The 10-inch opening sends flow to the HDS unit; flow above the weir bypasses it. See the correction below the example.</figcaption>
</figure>

??? example "Design Example 1: HDS unit as pretreatment (3-acre commercial site)"

    **Step 1. Drainage area**

    | Input | Value |
    | --- | --- |
    | Area | 3 ac commercial site |
    | Impervious cover | 65% |
    | Hydrologic soil group | B (NRCS Web Soil Survey) |
    | Soil quality restoration | 8 in of topsoil stripped and respread on all open space (good condition) |
    | Time of concentration | 10 min (given; calculate it in practice) |

    **Step 2. WQv and WQv peak flow** (method: [Water quality volume](../hydrology/water-quality-volume.md))

    | Result | Value |
    | --- | --- |
    | Rv | 0.05 + 0.009 × 65 = 0.635 |
    | Runoff depth Qa | 0.635 × {{ v('wq_rainfall_in') }} = 0.794 watershed-in |
    | Adjusted curve number | 95 |
    | WQv | 0.794 in × 3 ac ÷ 12 = 0.1985 ac-ft × 43,560 = **8,647 cf** |
    | WQv peak flow (TR-55, Hydraflow Hydrographs, shape factor 484, 1-minute time step) | **3.7 cfs** |
    | Runoff volume from the same run | 8,540 cf (about 1% from 8,647 cf, which confirms the adjusted CN) |

    **Step 3. Choose a unit.** For pretreatment, the certified TSS removal must be at least
    {{ v('hds_tss_pretreatment_pct') }}. One unit listed as meeting this when 5.05 was issued is the First Defense
    Optimum (Hydro International), certified for 50% TSS removal. Its certification letter lists:

    | Manhole diameter | 3 ft | 4 ft | 5 ft | **6 ft** | 7 ft | 8 ft | 10 ft |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | MTFR (cfs) | 1.02 | 1.81 | 2.83 | **4.07** | 5.53 | 7.23 | 11.33 |

    To treat 3.7 cfs, 5.05 selects the **6 ft unit (MTFR 4.07 cfs)**. Product names are examples from 5.05 only, not
    endorsements; check the current NJDEP list and letter.

    **Step 4A. Design storm for the storm sewer.** The local jurisdiction requires the storm sewer to carry the
    10-year storm.

    | Method | Inputs | 10-year peak |
    | --- | --- | --- |
    | TR-55 | CNw = 65% × 98 + 35% × 61 = 85; rainfall {{ v('rainfall_24hr_10yr_central_in') }} (central Iowa; 5.05 says "Region 5") | **13.6 cfs** (runoff volume 31,300 cf) |
    | Rational method | Cw = 65% × 0.95 + 35% × 0.20 = 0.69 (SUDAS Table 2B-4.01, HSG B, good condition); i = 5.08 in/hr (SUDAS Section 2B-2, central Iowa, Tc 10 min) | Q = 0.69 × 5.08 × 3 = 10.5 cfs |

    The rational method gives a peak 23% lower. The designer uses the more conservative TR-55 value, 13.6 cfs. (The
    rational method C could instead be raised to 0.89 so it matches TR-55.) See [Rational method](../hydrology/rational-method.md)
    and [Curve number and TR-55](../hydrology/curve-number-tr55.md).

    **Step 4B. Opening to the unit** (orifice equation)

    \[Q = C A \sqrt{2 g h}\]

    C = orifice coefficient ({{ v('orifice_cd', 'value') }}); A = opening area (sf); g = 32.2 ft/s²; h = head from the
    center of the opening to the water surface (ft).

    Try a 10 in opening: A = π × (10/12)² ÷ 4 = 0.545 sf. With h = 2.0 ft:

    \[Q = 0.60 \times 0.545 \times \sqrt{2 \times 32.2 \times 2.0} = 3.7 \text{ cfs}\]

    That just passes the 3.7 cfs WQv peak. For construction tolerance, set the weir crest 2.25 ft above the center of
    the opening (Q = 3.9 cfs at the crest).

    **Step 4C. Bypass weir**

    \[Q = C L H^{3/2}\]

    C = 3.3 (sharp-crested weir), L = weir length (ft), H = head over the weir (ft). Bypass flow =
    13.6 − 3.7 = 9.9 cfs. A 4 ft weir with 0.83 ft of head:

    \[Q = 3.3 \times 4 \times 0.83^{3/2} = 10.0 \text{ cfs}\]

    That carries the bypass flow. Check that this high water level does not back water into the upstream storm sewer.

    **Step 4D. Recheck the flow through the unit at the 10-year high water level**

    h = 2.25 ft + 0.83 ft = 3.08 ft:

    \[Q = 0.60 \times 0.545 \times \sqrt{2 \times 32.2 \times 3.08} = 4.6 \text{ cfs}\]

    **4.6 cfs is more than the 6 ft unit's MTFR (4.07 cfs).** 5.05 stops here and only says to check the manufacturer's
    information. The design must be changed; see the correction below.

??? example "Design Example 2: manufactured device as a water quality practice"

    Same site, Steps 1 and 2 as Example 1 (WQv peak 3.7 cfs). For a water quality practice, the certified TSS removal
    must be at least {{ v('hds_tss_wq_pct') }}.

    5.05 selects the Aqua-Filter Stormwater Filtration System with Perlite Media (AquaShield), certified for 80% TSS
    removal, model AF-11.18 (MTFR 3.82 cfs). Nearby models in the letter:

    | Model | AF-11.17 | **AF-11.18** | AF-11.19 |
    | --- | --- | --- | --- |
    | MTFR (cfs) | 3.61 | **3.82** | 4.04 |
    | Largest allowed drainage area (ac) | 3.57 | **3.78** | 3.99 |

    MTFRs in this letter are based on 0.0177 cfs per sf of effective filtration area.

    !!! warning "This example is a media filter, not a hydrodynamic separator"

        The Aqua-Filter unit in this example is a filter-bag and perlite **media filtration** device. It does not
        work by hydrodynamic separation. The example is kept because it shows the 80% selection step correctly, and
        because the same certification rules apply to any manufactured treatment device. Design guidance for
        manufactured filters belongs on [Proprietary filters](../filtration/proprietary-filters.md)
        ([C-108](../reference/contradictions.md#c-108)). Also note that the Step 4D problem in Example 1 applies here
        too: any diversion must keep the design-storm flow at or below 3.82 cfs.

??? example "Design Example 3: practices in series"

    If water quality practices upstream treat part of the WQv, the WQv peak flow to the HDS unit can be reduced in
    proportion to the share of the WQv treated upstream.

    - Upstream practices manage 60% of the WQv from the area draining to the unit.
    - WQv peak flow to the unit: 3.7 cfs × (100% − 60%) = **1.48 cfs**. Do Steps 3 and 4 with this flow.
    - Each practice takes credit only for the WQv that flows through it. Oversized practices get no "extra credit" for
      untreated flow that bypasses them, or for WQv already treated upstream.
    - Do **not** reduce peak flows for the 1-year storm and larger because of upstream practices, unless those practices
      provide detention. In that case, route the detention to find the reduced peaks.

    *(proposed addition)* Reducing the peak flow in proportion to volume is a simplification. Where the upstream
    practices treat the first part of the storm, the peak may arrive with little reduction. Use routing where the
    upstream practices are large.

!!! warning "Correction: Design Example 1"

    - **Flow through the unit exceeds its rating.** After the bypass check, 4.6 cfs passes through a unit rated for
      4.07 cfs at the 10-year storm. Fix it in one of two ways:
        1. **Use the next larger unit.** The 7 ft model (MTFR 5.53 cfs) can take 4.6 cfs, with no change to the
           diversion.
        2. **Keep the 6 ft unit and redesign the diversion** so the head over the weir is small compared with the head
           on the opening. For example: a 9 in opening (0.442 sf) with the weir crest 3.1 ft above its center passes
           3.75 cfs at the crest; a 7 ft weir carries the bypass at about 0.55 ft of head; the flow through the unit at
           10-year high water is then 4.07 cfs, equal to the MTFR. This leaves no margin, so option 1 is the more
           robust fix. In general, keep (head at high water ÷ head at the weir crest) at or below
           (MTFR ÷ WQv peak)².
    - **Orifice arithmetic.** With A = 0.545 sf and h = 2.0 ft the opening passes 3.7 cfs; 5.05 prints 3.8 cfs.
    - **Units.** Step 2A says the WQv is "in cubic feet", but the equation gives acre-feet. This page reports the WQv in
      cubic feet ([C-109](../reference/contradictions.md#c-109)).
    - **Equation numbers.** 5.05 uses "Equation 5.05-2-4" twice (WQv and rational method).
    - See [C-075](../reference/contradictions.md#c-075).

!!! note "Proposed addition (not in 5.05)"

    An HDS selector could compute the WQv peak flow, filter a linked (not copied) NJDEP list by TSS rating and MTFR,
    and design the diversion with an automatic check that the design-storm flow stays at or below the MTFR. See
    [Tools and calculators](../tools/index.md).

## Construction

General construction requirements (SWPPP and NPDES General Permit No. 2 coverage when the project disturbs one acre or
more, the permit holder's inspection and record duties, erosion and sediment controls, walk-through, punch list and
letter of acceptance) are on [Construction and protection](../planning/principles/construction.md). Items specific to
HDS units:

**Erosion and sediment control**

- HDS units are meant for post-construction runoff. They are **not** sediment control devices for active construction
  sites or other heavily disturbed land (such as farm fields). Protect the unit with upstream erosion and sediment
  controls until all disturbed areas are stabilized.

**Sequencing**

- Install the unit late in construction, or block flow into it until the area upstream is stabilized. With a diversion
  structure, plug the opening to the unit; until the plug is removed, all flow passes over the weir and bypasses the
  unit.

**Observation** (by the owner's representative, frequently)

- The unit delivered matches the product type, size and elevations on the plans, and the inlet and outlet face the
  right way.
- The unit has no cracks or other defects, before or after installation.
- Pipes and structures are installed to the planned dimensions, locations and elevations, with proper installation and
  trench compaction. Compaction around all structures is verified (tests are often by a geotechnical engineer).
- The diversion structure's pipes, openings and weirs match the plans.
- Installation is delayed, or flow into the unit is blocked, during major construction. The blockage is removed once the
  upstream area is stabilized.
- Storm facilities are kept free of sediment during construction. Inspect the unit when the blockage is removed and
  before final acceptance, and remove any sediment or debris.

**Post-construction records**

- Horizontal and vertical position of the unit and the adjacent pipes, manholes, inlets and diversion structures.

<figure markdown>
  ![A round precast concrete structure with pipe openings set in an excavation shored with steel plates, with an excavator and workers in safety vests nearby.](../assets/images/pretreatment/hydrodynamic-separators/hds-installation-2.jpg){ loading=lazy }
  <figcaption>Figure 5.5-5. A hydrodynamic separator being installed.</figcaption>
</figure>

## Operation and maintenance

HDS units are below ground, so there is a real risk of "out of sight, out of mind". Unlike a forebay, a crew cannot see
how full the unit is without opening it. When the collection areas are full, the unit stops trapping pollutants.

**Maintenance plan**

- Develop a detailed maintenance plan for each unit, based on the manufacturer's plan, the NJDEP certification letter
  and the manufacturer's guidance. Methods and frequency vary by unit.
- The plan should state the expected maintenance frequency and the allowable levels of oil, sediment and debris.
- Give the plan to the owner **before the unit is selected**, so the owner understands the work, its frequency and the
  equipment needed. Turn the final plan into a checklist the owner can use to schedule and record maintenance.
- Keep records as needed for any local reporting requirements. Some jurisdictions require maintenance records for water
  quality and pretreatment practices.

In addition to the manufacturer's recommendations:

| Activity | Schedule |
| --- | --- |
| Inspect structural components for cracking, settling, erosion and deterioration. | At least {{ v('pt_hds_structure_inspections_per_yr') }}. |
| Inspect collection areas that receive or trap debris and sediment for clogging. | At least {{ v('pt_hds_collection_inspections_per_yr') }}, and after every storm over {{ v('wq_rainfall_in') }}. |
| Check for standing water. If it is not part of the design, take corrective action and revise the maintenance plan. | At every inspection. |
| Units used to reduce nutrients: do maintenance after fall leaf drop and before spring snowmelt. | As noted, as applicable. |
| Remove sediment when all runoff has drained from the unit. | Per the manufacturer's guidelines or the certification letter. |
| Dispose of debris, trash, sediment and other waste under all local, state and federal waste rules. | Whenever material is removed. |
| Repair plants, landscaping or pavement damaged during maintenance access. | When observed. |
| :material-snowflake: **Spring:** inspect and clean out winter sand. *(proposed addition)* | Right after snowmelt. |
| :material-snowflake: **Winter:** keep the access lid and truck path clear of snow and ice. *(proposed addition)* | As needed. |

Table adapted in 5.05 from the New Jersey Stormwater BMP Manual, Chapter 11.3 (2023). For disposal, hotspot testing and
PFAS guidance, see [Maintenance and ownership](../planning/principles/maintenance.md).

<figure markdown>
  ![Looking down into an open HDS unit: the water surface is covered with floating plastic bottles, cans, foam and other trash.](../assets/images/pretreatment/hydrodynamic-separators/trash-in-unit.jpg){ loading=lazy }
  <figcaption>Figure 5.5-6. Trash collected inside a hydrodynamic separator.</figcaption>
</figure>

## Signage

Signs can explain the unit to the public, and tell maintenance staff where the unit is and what it needs. 5.05 shows an
educational sign installed at an HDS unit. See the shared guidance on [design principles](../planning/principles/index.md).

## Cost

5.05 has no cost information. *(proposed addition)* Owners should budget for vacuum truck cleanouts for the life of
the unit, or a maintenance contract. See [Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **Pretreatment:** a unit certified for at least {{ v('hds_tss_pretreatment_pct') }} TSS removal, with the WQv peak
  flow at or below its MTFR, counts as pretreatment. See [Sizing and credit](index.md#sizing-and-credit).
- **WQv:** a unit certified for at least {{ v('hds_tss_wq_pct') }} TSS removal, with the WQv peak flow at or below its
  MTFR, can be used as the water quality practice for the WQv routed through it. This is the one exception to
  volume-based crediting ([C-057](../reference/contradictions.md#c-057)).
- **Larger storms:** none. HDS units do not reduce runoff rates significantly.

## Design checklist

Regenerated from the tagged criteria above. Use it to review plans.

**Essential**

- [ ] Pretreatment: unit verified by NJCAT and certified by NJDEP for at least {{ v('hds_tss_pretreatment_pct') }} TSS removal.
- [ ] Water quality practice: unit verified by NJCAT and certified by NJDEP for at least {{ v('hds_tss_wq_pct') }} TSS removal.
- [ ] WQv peak flow from the whole drainage area, including off-site, no more than the MTFR.
- [ ] No future connections that would exceed the MTFR or hydraulic capacity.
- [ ] Installed in the tested configuration (180 degrees unless another angle was tested).
- [ ] No grate inlet into the unit unless tested and certified that way.
- [ ] At least {{ v('pt_hds_traffic_loading') }} loading where subject to vehicles.
- [ ] Drivable, clear access path for the maintenance vehicle, located with the owner.
- [ ] Outfall retrofits: sized on the WQv peak flow of the entire drainage area routed through the unit.

**Target**

- [ ] Offline configuration with a diversion structure; flow through the unit rechecked at the design-storm high water level.
- [ ] Access structure (manhole, inlet or outfall) on the downstream connection.
- [ ] Manufacturer's tailwater limits observed.

**Also check** (untagged in 5.05)

- [ ] Pipe depths within the manufacturer's limits; joints watertight; separation from seasonal high groundwater per the certification letter.
- [ ] Maintenance plan, based on the manufacturer's plan and certification letter, given to the owner before selection.

**Winter** *(proposed addition)*

- [ ] No snow storage over the lid, on the access path, or at inlets draining to the unit.
- [ ] Maintenance plan includes a spring cleanout after snowmelt.

??? info "How this checklist differs from the 5.05 appendix"

    - The appendix lists nine Essential and three Target items, matching the tags in the body.
    - The appendix does not include the Step 4D recheck. It is added to the offline Target item because of the
      Example 1 problem.

## References

- ASTM International. ASTM C1745/C1745M-18; ASTM C1746/C1746M-19; ASTM C1893-23. West Conshohocken, PA.
- California State Water Resources Control Board. *Certified Trash Full Capture Systems Available to the Public.* 2023.
- Clary, Jane, et al. *International Stormwater BMP Database: 2020 Summary Statistics.* The Water Research Foundation,
  2020.
- New Jersey Department of Environmental Protection. "Manufactured Treatment Devices" and "BMPs Requiring a Waiver or
  Variance" (Chapter 11.3). *New Jersey Stormwater Best Management Practices Manual.* July 2023.
- New Jersey Department of Environmental Protection. Stormwater manufactured treatment devices (certified device list).
  <https://dep.nj.gov/stormwater/stormwater-manufactured-treatment-devices/>
