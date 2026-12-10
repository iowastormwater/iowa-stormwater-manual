---
title: Catch basin sumps and inserts
description: Deepened inlets, manholes and grate inserts that trap coarse sediment, trash and oil before runoff reaches a downstream practice.
---

# Catch basin sumps and inserts

A catch basin sump is a storm inlet or manhole built with its floor set below the outlet pipe. Water pools in the
bottom, and heavier sediment and debris settle out there. Hoods, screens and grate inserts can be added to catch oil,
floating trash and other pollutants.

A sump holds coarse sediment, debris and oil where a crew can remove them. This cuts the load on downstream
practices so they work better and last longer.

<figure markdown>
  ![Curb inlet with a rusty grate in the foreground. A steel grate covers a concrete flume that carries water from the inlet into raised concrete planter boxes with grasses and flowers.](../assets/images/pretreatment/catch-basin-sumps/sump-inlet-planters-la-crosse.jpg){ loading=lazy }
  <figcaption>Figure 5.6-1. Catch basin sump at a curb inlet, feeding planter boxes. La Crosse, Wisconsin.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Pretreatment](index.md). Captures coarse sediment, debris, floatable trash and oil at the inlet. |
    | **Unified Sizing Criteria** | Water quality volume (WQv) only, through a pretreatment credit equal to the sump volume, capped at {{ v('cbs_wqv_credit_max_pct') }} of the unmanaged WQv. No meaningful help with the larger-storm criteria. |
    | **Typical uses** | Ahead of tree trenches, stormwater planters and bioretention; parking lots; tight urban sites; retrofits on existing storm sewers; many small sumps spread across a district. |
    | **Site limits** | Small drainage areas only. Needs a clear, legal access path for a vacuum truck. |
    | **Relative cost** | Not stated in 5.06. See [Cost](#cost). |
    | **Maintenance effort** | Frequent. Inspect at least {{ v('cbs_inspections_first_year') }} in the first year, then {{ v('cbs_inspections_per_year') }}. Clean out by vacuum truck, typically {{ v('cbs_typical_cleanouts_per_year') }}. |
    | **Winter performance** | <span class="cr">Winter sand is often the largest sediment load. Standing water can freeze, and grates or inserts can ice over or clog. Dissolved salt (chloride) passes through untreated. No plants, so salt tolerance does not apply.</span> |

## When to use it

**Best fits**

- **Small drainage areas.** Sumps and inserts have limited capacity, so they suit small watersheds.
- **Where other pretreatment does not fit.** Use them where space or site features rule out a [forebay](forebays.md),
  [filter strip](filter-strips.md) or [swale](grass-swales.md).
- **Ahead of small infiltration practices.** Sumps work well upstream of
  [tree trenches and planters](../filtration/planters-tree-trenches.md) and [bioretention](../filtration/bioretention.md).
  These practices drain small areas. A sump keeps heavy sediment from clogging their surface or burying plants, so they
  keep infiltrating longer.
- **In series with other pretreatment.** A sump can target one pollutant type while another practice targets
  another. For example, the catch basin traps floatable trash or oil, and a downstream forebay catches finer sediment.

**Less suited**

- **Practices that drain large areas**, such as [dry detention basins](../detention/dry-detention.md),
  [wet ponds](../detention/wet-ponds.md) and [stormwater wetlands](../detention/wetlands.md). One sump does little
  for these. Many sumps can still help when each drains a small part of the watershed. For example, dozens of sumps
  spread across a commercial district can capture trash, sediment and oil from the small area draining to each one.

**Key pollutants**

- Coarse sediment, debris and floatable trash. Oil, if the outlet has a hood or downturned pipe.
- <span class="cr">:material-snowflake: **Winter:** A sump does not remove dissolved chloride from road salt. Reduce salt at the
  source instead; see [Winter operations and low-salt design](../planning/principles/winter.md).</span>

**Special cases**

- **Retrofits.** A sump structure can be added along an existing storm sewer line.

!!! note cr "Additional guidance"
    Retrofitting existing inlets is likely the most common use of this practice by cities. The committee may want
    to expand this special case, for example with guidance on adding sumps during street reconstruction and on
    city-wide inlet cleaning programs. 5.06 gives only the one sentence above.

!!! warning "Maintenance is not optional"

    Sumps collect sediment below ground, out of sight. If they are not cleaned, they fill up and stop working.
    Commit to a maintenance plan and schedule before you choose this practice. See
    [Operation and maintenance](#operation-and-maintenance).

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 5.06. Items without a badge are
guidance that 5.06 does not tag.

### Unified Sizing Criteria and credit

- Use catch basin sumps and inserts **only as pretreatment**. They do not have enough capacity to address the small
  or large storm elements of the [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).
- The sump volume can be credited toward the WQv for the area draining to it, where that WQv is not already met by
  another pretreatment or water quality practice. The credit equals the pretreatment volume provided, up to
  {{ v('cbs_wqv_credit_max_pct') }} of the previously unmanaged WQv passing through the sump.
  <span class="em em-essential">Essential</span>

### Access

- Provide a clear path, with legal right of access, so the party responsible for maintenance can reach the catch
  basin. <span class="em em-essential">Essential</span>
    - Access often comes from adjacent drives, parking stalls or streets.
    - <span class="cr">:material-snowflake: **Winter:** Do not plan snow storage on or next to sump inlets. Plowed snow piles bury
      grates, block the inlet during melt and keep the vacuum truck from reaching the structure.</span>
- If people will enter the structure for maintenance, make the lid opening large enough for them. Workers entering
  the below-ground part of the structure typically need confined space training and certification. See
  [Safety and access](../planning/principles/safety.md).

### Sump depth and permanent pool

- Make the sump (measured below the downstream outlet elevation) as deep as needed to provide the pretreatment volume
  from [Storage volume](#storage-volume). Provide at least {{ v('cbs_min_sump_depth_in') }} of sump depth.
  <span class="em em-target">Target</span>
- The sump may hold a **permanent pool** of water. This lets suspended sediment settle and keeps floatable oil and
  trash at the surface, away from the outlet.
- If a permanent pool is not wanted, small **weep holes** can let the trapped water slowly drain into a rock chamber
  below an adjacent stormwater practice.
    - <span class="cr">:material-snowflake: **Winter:** A permanent pool can freeze. Ice takes up storage, and settling stops while the
      pool is frozen. Ice can also stress hoods, screens and inserts. Weep holes can freeze shut. Consider these when
      choosing between a permanent pool and weep holes, and when choosing hood and screen materials.</span>

<figure markdown>
  ![Cross-section of a precast manhole-type structure with pipes entering both sides. A shaded zone at the bottom, below the pipes, is labelled minimum 12-inch sump, with additional depth as needed to provide the pretreatment volume.](../assets/images/pretreatment/catch-basin-sumps/sump-minimum-depth-detail.png){ loading=lazy }
  <figcaption>Figure 5.6-2. Sump depth is measured below the outlet pipe. The minimum is {{ v('cbs_min_sump_depth_in') }}; add depth as needed for the pretreatment volume.</figcaption>
</figure>

### Storage volume

The shares below follow the [pretreatment sizing table](index.md#pretreatment-volume-by-downstream-practice).

- **Upstream of dry and wet basins and stormwater wetlands:** size the sump to hold at least
  {{ v('cbs_volume_pct_ponds') }} of the WQv not already provided by other upstream pretreatment or water quality
  practices. <span class="em em-target">Target</span>
- **Upstream of small infiltration practices** (bioretention cells, tree trenches, stormwater planters): size the
  sump to hold at least {{ v('cbs_volume_pct_small_infiltration') }} of the WQv not already provided by other
  upstream pretreatment or water quality practices. <span class="em em-target">Target</span>
    - <span class="cr">:material-snowflake: **Winter:** In Iowa, winter sand and grit from plowing are often the largest sediment load
      a pavement inlet receives, and much of it arrives in one spring melt. When choosing between the minimum volume
      and a larger sump, consider how much sanding the drainage area gets. Plan a cleanout right after snowmelt.</span>

!!! warning "Correction"

    5.06 lists bioretention cells with tree trenches and planters at {{ v('cbs_volume_pct_small_infiltration') }}. The
    [pretreatment sizing table](index.md#pretreatment-volume-by-downstream-practice) puts bioretention at
    {{ v('pretreat_forebay_pct_wqv') }} and keeps {{ v('cbs_volume_pct_small_infiltration') }} for sumps ahead of
    planters and tree trenches. Use the table for bioretention. Micro-forebays ahead of planters and small cells are
    sized at {{ v('pretreat_micro_forebay_pct_wqv') }}.

### Shape

- Sumps can be any shape. Rectangular and circular structures are expected to be most common.

### Outlet covers, baffles and screens

- Covers, baffles or screens can be placed around or over the outlet pipe to capture more pollutants. They can be
  custom-designed or manufactured products. Options include:
    - **A downturned pipe or hood** over the outlet. It keeps oil and floating debris on top of the water trapped in
      the sump.
    - **A trash screen** over the outlet. It keeps larger trash and debris in the catch basin. When choosing or
      designing a screen, consider how often it will be maintained and how likely the openings are to clog.
- Check that the inlet's design flow can still pass with a {{ v('cbs_clogging_factor_pct') }} clogging factor on any
  cover, baffle or screen over the outlet. Use a more restrictive factor if the manufacturer recommends one. See
  [Sizing](#sizing), step 5.
    - <span class="cr">:material-snowflake: **Winter:** Leaves, trash and slush can freeze onto screens and blind them. This is another
      reason to keep the clogging check and to give water a way past a blocked screen.</span>

<figure markdown>
  ![Cross-section of a catch basin with a grate inlet at the top. A hood over the outlet pipe dips below the water surface. Floating debris and oil stay on the water surface inside the structure, sediment collects at the bottom, and water flows under the hood and out through the outflow pipe.](../assets/images/pretreatment/catch-basin-sumps/sump-hood-outlet-schematic.png){ loading=lazy }
  <figcaption>Figure 5.6-3. A hood, tee section or downturned pipe over the outlet keeps oil and floatables in the sump. Sediment settles in the sump storage below the outlet.</figcaption>
</figure>

### Intake inserts

Manufactured screens or bag inserts can be hung below the grate, where they catch most of the flow dropping through
it. They are meant to capture more sediment and debris.

- Inserts must let water overflow into the catch basin below when inflow exceeds the insert's capacity or when the
  insert is full of sediment and debris. <span class="em em-essential">Essential</span>
    - <span class="cr">:material-snowflake: **Winter:** A frozen or blinded insert without a working overflow will pond water on the
      pavement, where it freezes. Check that the overflow cannot freeze shut.</span>
- Size and design inserts to the manufacturer's specifications. Inserts only treat flow that actually reaches them
  from the surface. <span class="em em-essential">Essential</span>

<figure markdown>
  ![Manufactured catch basin insert lying on pavement: a rectangular steel frame that sits under a grate, holding a perforated metal basket with a green absorbent boom around its rim.](../assets/images/pretreatment/catch-basin-sumps/intake-insert-basket.jpg){ loading=lazy }
  <figcaption>Figure 5.6-4. One type of intake insert. Source: Fabco Industries (as printed in 5.06). Shown as an example only, not an endorsement.</figcaption>
</figure>

### Maintenance responsibility

- During design, identify the party responsible for routine and long-term maintenance, and prepare a maintenance plan.
  Without maintenance the sump stops capturing sediment and debris, and downstream practices will need more frequent
  maintenance or repair. <span class="em em-essential">Essential</span>

## Sizing

The sump volume follows the WQv, so take [site design credits](../site-design/index.md) first; the [calculator](../tools/bmp-calculator.md) shows the WQv with and without them.

<figure markdown>
  ![Cross-section of a catch basin. Runoff enters through a grate at the top and through an optional inflow pipe on the left, flows down through a pool of water and out an outflow pipe on the right under an optional hood. Sediment collects in a brown layer at the bottom, below the pipes.](../assets/images/pretreatment/catch-basin-sumps/sump-schematic-section.png){ loading=lazy }
  <figcaption>Figure 5.6-5. How a catch basin sump works. Sump storage below the outflow pipe collects sediment and other settleable solids.</figcaption>
</figure>

No sizing procedure is given for intake inserts. They depend on the manufacturer's requirements.

**Procedure**

1. **Define the drainage area to the sump.** Note total area, impervious cover, soil type and the level of soil
    quality restoration (or existing soil quality).
2. **Find the pretreatment volume.**
    1. Calculate the WQv for that area. See [Water quality volume](../hydrology/water-quality-volume.md). Areas with
       less than {{ v('sqr_min_depth_in') }} of topsoil (or equivalent [soil quality restoration](../site-design/soil-quality-restoration.md))
       count as {{ v('unrestored_open_space_impervious_pct') }} impervious.
    2. Multiply by the target share from [Storage volume](#storage-volume): {{ v('cbs_volume_pct_ponds') }} ahead of
       basins and wetlands, or {{ v('cbs_volume_pct_small_infiltration') }} ahead of small infiltration practices.
3. **Choose the structure size and sump depth** that provide that volume:

    \[\text{sump depth} = \frac{\text{pretreatment volume}}{\text{inside floor area of the structure}}\]

    Use at least {{ v('cbs_min_sump_depth_in') }}. If the depth is impractical, use a larger structure.
4. **Choose any outlet covers, baffles, screens or inserts.** Follow the manufacturer's design guidance and submit
    supporting calculations.
5. **Check the design flow.** Make sure the peak flow of the inlet's design storm (for example, the 5- or 10-year
    storm set by the local jurisdiction) can pass through the structure, allowing for any covers, baffles, screens or
    inserts. With a {{ v('cbs_clogging_factor_pct') }} clogging factor, size openings for:

    \[Q_{adjusted} = \frac{Q}{\text{clogging factor}}\]

    Check the openings with the orifice equation or other design information, so water does not back up to the
    surface in the catch basin. Design rainfall is on [Iowa design rainfall](../hydrology/rainfall.md); the
    [rational method](../hydrology/rational-method.md) is usually enough for a single inlet.

??? example "Worked example: parking lot inlet upstream of a stormwater wetland"

    Part of a parking lot drains to a catch basin sump that provides pretreatment for a downstream stormwater wetland.

    <figure markdown>
      ![Plan view of a parking lot with stalls on both sides of a drive aisle. Flow arrows run from a high point at the entrance on the right toward a proposed catch basin sump structure at the far left end of the aisle.](../assets/images/pretreatment/catch-basin-sumps/example-parking-lot-plan.png){ loading=lazy }
      <figcaption>Figure 5.6-6. Example drainage area: the parking lot drains from the high point at the entrance to the proposed sump.</figcaption>
    </figure>

    **Step 1. Drainage area**

    | Input | Value |
    | --- | --- |
    | Area | 0.10 ac |
    | Impervious cover | 0.10 ac (100%) |
    | Time of concentration | 5 min (given; calculate it in practice) |
    | Hydrologic soil group | C |
    | Curve number, larger storms | 98 |

    **Step 2. WQv and pretreatment volume**

    WQv for 0.10 ac at 100% impervious and P = {{ v('wq_rainfall_in') }}: Rv = 0.95, **WQv = 431 cf**.
    (Method: [Water quality volume](../hydrology/water-quality-volume.md).)

    The sump is upstream of a wetland, so the target is {{ v('cbs_volume_pct_ponds') }} of the WQv:

    \[431 \text{ cf} \times {{ v('cbs_volume_pct_ponds', 'value') }}\% = 43.1 \text{ cf}\]

    **Step 3. Structure size and sump depth**

    | Option | Floor area | Minimum sump depth | Comment |
    | --- | --- | --- | --- |
    | 2 ft × 3 ft inlet (similar to SUDAS SW-501) | 6.0 sf | 43.1 / 6.0 = **7.2 ft** | Too deep to be practical. Use a larger structure. |
    | 4 ft diameter structure (similar to SUDAS SW-401 manhole or SW-502 inlet) | \(\pi \times (2 \text{ ft})^2\) = 12.57 sf | 43.1 / 12.57 = **3.43 ft** | Practical. Build at least 3.5 ft (rounded up). |

    <figure markdown>
      ![Cross-section of a 4-foot diameter round structure with an inlet pipe on the left. The water-filled sump below the pipe is dimensioned 3.4 feet deep.](../assets/images/pretreatment/catch-basin-sumps/example-4ft-diameter-sump.png){ loading=lazy }
      <figcaption>Figure 5.6-7. Example sump in a 4 ft diameter structure (depth as printed in 5.06: 3.4 ft).</figcaption>
    </figure>

    **Step 4. Covers, baffles, screens or inserts**

    No example given. Use the manufacturer's information and submit supporting calculations.

    **Step 5. Design flow check**

    | Input | Value |
    | --- | --- |
    | Location | West Central Iowa (5.06 says "Iowa Section 4" of the SUDAS or ISWMM rainfall section) |
    | Design storm | 10-year (local requirement) |
    | Rainfall intensity, Tc = 5 min | 7.88 in/hr |
    | Runoff coefficient C, 100% impervious | 0.95 (SUDAS Section 2B-4) |

    \[Q = C \times i \times A = 0.95 \times 7.88 \times 0.10 = 0.75 \text{ cfs}\]

    \[Q_{adjusted} = \frac{0.75 \text{ cfs}}{ {{ v('cbs_clogging_factor_pct', 'value') }}\% } = 1.50 \text{ cfs}\]

    Size the openings in the cover, baffle, screen or insert to pass 1.50 cfs (for example, with the orifice
    equation) without water backing up to the surface.

    **Credit:** the 43.1 cf sump can be credited toward the WQv. That is the full {{ v('cbs_wqv_credit_max_pct') }}
    cap for this area.

!!! warning "Correction"

    5.06 prints the 2 ft × 3 ft sump depth as **7.1 ft**. 43.1 cf / 6 sf = 7.18 ft, so the minimum is **7.2 ft**.
    This does not change the conclusion (too deep; use a larger structure).
    5.06 prints the 4 ft diameter depth as **3.4 ft** (43.1 / 12.57 = 3.43 ft). A 3.4 ft sump holds 42.7 cf, just under
    the 43.1 cf target, so round minimum depths up (3.5 ft). All other example values check.

!!! note cr "Additional guidance"
    The "Iowa Section 4" rainfall region in the example does not match the region numbering used elsewhere in ISWMM.
    The example should name the rainfall table and region on [Iowa design rainfall](../hydrology/rainfall.md) once that
    page is final.

## Construction

General construction requirements (SWPPP and NPDES General Permit No. 2 coverage when the project disturbs one acre
or more, perimeter and interior erosion and sediment controls, observation, walk-through and acceptance) are on
[Construction and protection](../planning/principles/construction.md). Items specific to catch basin sumps:

**Sequencing**

- Sumps and inserts are usually built as part of a larger project, along with the rest of the site storm sewer.
- Sumps are sized for sediment from a site that is fully stabilized with permanent vegetation. During construction,
  runoff carries much more sediment, so clean the sump at intervals (see the schedule below).
- Near the end of construction, remove all accumulated sediment so the sump starts the post-construction phase at
  full capacity.
- Wait to install permanent inserts or filters until upstream areas are stabilized with permanent vegetation.

**Observation** (by the owner's representative, frequently)

- If runoff bypasses the catch basin during construction, check that the bypass pipes or channels are built as
  designed.
- Pipes and structures leading to the catch basin are installed to the planned dimensions, locations and elevations,
  with proper installation and trench compaction.
- The catch basin delivered is the size and design shown on the plans, and is installed at the planned location and
  elevation.
- Covers, baffles, screens and inserts match the contract documents.
- The catch basin has no cracks or other defects, before or after installation.
- Accumulated sediment and debris are removed from the sump before final acceptance.

**As-built records**

Keep records during construction (contractor and site observer) so record drawings can be given to the owner. Include
at least:

- Location and elevation of the rim or lid.
- Flowline elevation of each pipe entering or leaving the structure.
- Bottom elevation of the sump.
- Inserts: they match the specified products and materials, are set at the correct elevation or position, and any
  large-storm overflow is open and unobstructed after installation.

<figure markdown>
  ![Construction photo of a curb inlet with a cast grate in the foreground. Behind it, a steel grate covers a concrete flume running between two empty raised planter boxes, with a parking lot behind a construction fence.](../assets/images/pretreatment/catch-basin-sumps/construction-overflow-flume-la-crosse.jpg){ loading=lazy }
  <figcaption>Figure 5.6-8. Construction of the overflow flume from a catch basin sump to planter boxes. La Crosse, Wisconsin.</figcaption>
</figure>

<figure markdown>
  ![Grated flumes run from a curb inlet and from another inlet to a concrete planter box. Labels mark the storm inlet with an opening below the curb into the flume, the flumes below the grates, flow arrows, and the flow out of the flume onto rock in the planter box.](../assets/images/pretreatment/catch-basin-sumps/overflow-flume-to-planter-la-crosse.jpg){ loading=lazy }
  <figcaption>Figure 5.6-9. Overflow flume from a catch basin sump, covered with grate, just before planting. La Crosse, Wisconsin.</figcaption>
</figure>

## Operation and maintenance

**Access path:** keep a clear path for the maintenance vehicle, usually a vacuum truck.

**Responsibility:** the party responsible for routine and long-term maintenance must be named during design (see
[Maintenance responsibility](#maintenance-responsibility)). <span class="em em-essential">Essential</span>

| Activity | Schedule |
| --- | --- |
| **During construction (as applicable)** | |
| Reconnect any diversion used to bypass practices during construction. | After construction (no schedule stated in 5.06). |
| Remove accumulated sediment from the sump. | As needed, at least when {{ v('cbs_cleanout_trigger_pct') }} of the sediment capacity is filled, and when major construction ends. |
| Delay installing permanent inserts or filters until upstream areas are stabilized with permanent vegetation. | As noted. |
| **Post-construction** | |
| Inspect the sediment collection area. | At least {{ v('cbs_inspections_first_year') }} in the first year, then at least {{ v('cbs_inspections_per_year') }}. More often if sediment buildup is often seen. |
| Inspect covers, baffles, screens and inserts for debris or blockages. | At each scheduled inspection. |
| Remove sediment from the sump. | When {{ v('cbs_cleanout_trigger_pct') }} of the sediment capacity is filled. Typically {{ v('cbs_typical_cleanouts_per_year') }}. |
| Clean out and remove debris. | When observed. |
| Follow any other manufacturer's recommendations. | As applicable. |
| <span class="cr">:material-snowflake: **Late fall:** clear leaves from grates, screens and inserts; check insert overflows are open; mark inlets so plow crews and snow storage avoid them.</span> | Before the first snow. |
| <span class="cr">:material-snowflake: **Spring:** inspect and vacuum out winter sand and grit.</span> | Right after snowmelt. |
| <span class="cr">:material-snowflake: **Winter:** clear ice or snow blocking grates and inserts where ponding causes icing.</span> | As needed after storms and thaws. |

**Sediment disposal**

- Sediment from sumps that do not drain designated hotspots is not currently considered toxic or hazardous. It can
  be land-applied or taken to a permitted landfill. Testing may be required before disposal when a hotspot land use
  drains to the sump. Sediment removed during construction goes as the approved SWPPP directs.
- Guidance on PFAS ("forever chemicals") is evolving. See [Maintenance and ownership](../planning/principles/maintenance.md)
  for current disposal, hotspot testing and PFAS guidance.

## Signage

Signs are not required for pretreatment. Optional educational or maintenance signs are covered in the shared guidance
on [design principles](../planning/principles/index.md).

## Cost

5.06 has no cost information. Cost data is planned; see [Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **WQv:** credit equal to the sump's pretreatment volume, up to {{ v('cbs_wqv_credit_max_pct') }} of the previously
  unmanaged WQv passing through the sump. Only for drainage area not already served by another pretreatment or water
  quality practice. <span class="em em-essential">Essential</span>
- **Larger storms:** no credit. Sumps and inserts do not provide meaningful storage for the larger-storm elements of
  the Unified Sizing Criteria.
- **Inserts:** no sizing method or volume credit in 5.06. They follow the manufacturer's design.

See also [Credits for site design](../hydrology/credits.md).

## Design checklist

Regenerated from the tagged criteria above. Use it to review plans.

**Essential**

- [ ] WQv credit is no more than the sump volume and no more than {{ v('cbs_wqv_credit_max_pct') }} of the previously unmanaged WQv through the sump.
- [ ] Clear path with legal right of access for the maintenance party.
- [ ] Any insert has an overflow into the catch basin for flows above its capacity or when it is full.
- [ ] Any insert is sized and designed to the manufacturer's specifications and receives the surface flow it is meant to treat.
- [ ] Party responsible for routine and long-term maintenance identified; maintenance plan prepared.

**Target**

- [ ] Sump depth below the outlet provides the required pretreatment volume, and is at least {{ v('cbs_min_sump_depth_in') }}.
- [ ] Upstream of dry or wet basins or wetlands: sump volume at least {{ v('cbs_volume_pct_ponds') }} of the WQv not already provided upstream.
- [ ] Upstream of bioretention, tree trenches or planters: sump volume at least {{ v('cbs_volume_pct_small_infiltration') }} of the WQv not already provided upstream.

**Also check** (untagged in 5.06)

- [ ] Design flow passes with a {{ v('cbs_clogging_factor_pct') }} clogging factor on outlet covers, baffles and screens (or the manufacturer's stricter factor).
- [ ] Lid opening large enough for entry if crews will enter the structure.

<div class="cr" markdown>

**Winter**

- [ ] No snow storage on or next to sump inlets.
- [ ] Insert overflow and weep holes, if used, cannot easily freeze shut.
- [ ] Maintenance plan includes a spring cleanout after snowmelt.

</div>

??? info "How this checklist differs from the 5.06 appendix"

    - The appendix lists five Essential and four Target items. The body text carries five Essential and three Target
      tags: the appendix splits the sump-depth sentence into two Target items ("as needed for the volume" and
      "minimum 12 inches"). They are combined above.
    - Essential item 5 in the appendix adds "a maintenance plan should be prepared". The tagged body text only says
      the responsible party should be identified; the need for a maintenance plan is in the untagged Applications
      text. Kept here as one item.
    - The appendix has no Ideal, Caution or Advisory items, and does not list the {{ v('cbs_clogging_factor_pct') }}
      clogging check. The clogging check and lid size are added above as untagged items, and the winter items are new.

## References

- City of Portland, Oregon. *Best Management Practices to Maintain Catch Basins to Prevent Pollution.*
  <https://www.portland.gov/bes/preventing-pollution/prevent-pollution/catch-basin-maintenance>
- Connecticut Department of Energy and Environmental Protection. *Connecticut Stormwater Quality Manual.* 2023.
- Fabco Industries. Stormwater catch basin filter insert basket (manufacturer website).
  <https://fabco-industries.com/stormwater-catch-basin-filter-insert-basket/>
- U.S. Environmental Protection Agency. "Stormwater Inlet Controls." *Post-Construction Stormwater Management in New
  Development and Redevelopment*, Stormwater Best Management Practice series. December 2021.
- Pennsylvania Department of Environmental Protection. "Water Quality Filters & Hydrodynamic Devices," BMP 6.6.4.
  *Pennsylvania Stormwater Best Management Practices Manual.* 2006.
