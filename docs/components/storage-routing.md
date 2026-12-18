---
title: Storage routing
description: How to route runoff hydrographs through a detention practice for final design, what to put in the model, what to submit for review, and how the storage-indication method works.
---

# Storage routing

Storage routing tracks water into and out of a detention practice, minute by minute through a design storm. It takes
the inflow hydrograph, the storage available at each water level and the flow through the outlet at each water level,
and returns the outflow hydrograph and the highest water level.

Use it for **final design**. [Estimating detention storage](../detention/storage-estimating.md) gives a first estimate
of how much storage a site needs, before grading and utility plans are drawn. Routing then checks that estimate and
shows how the designed practice will actually perform. [Storage and detention overview](../detention/index.md)
explains why detention is needed and which practices provide it.

<figure markdown>
  ![Cross-section of a wet pond. The permanent pool fills the bottom. Above it, hatched bands between the permanent pool elevation and the 100-year high-water level show slices of temporary storage. A note says storage is calculated by finding the average area inundated between two depth intervals and multiplying by that interval.](../assets/images/components/storage-routing/stage-storage-average-area.png){ loading=lazy }
  <figcaption>Figure 11.5-1. Temporary storage in a wet pond is the stack of slices between the permanent pool and the 100-year high-water level. Each slice is the average of its top and bottom areas times its depth.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Purpose** | Confirm the storage estimate and show that the post-project release rate stays below the allowable rate for each design storm. Detention is a **rate-based** standard. |
    | **Method** | NRCS TR-20 / TR-55 hydrographs routed through storage, normally in software. Any program running those methods may be used. Most use the [storage-indication method](#how-storage-indication-routing-works). |
    | **Key inputs** | Drainage area, curve number, time of concentration, time step ({{ v('time_step_small_min') }} under 10 ac; {{ v('time_step_large_min') }} for larger areas), stage-storage, stage-discharge, routing path. |
    | **Key outputs** | Outflow hydrograph and peak, highest water level, storage over time, storage in watershed-inches and as a share of runoff. CPv drawdown between {{ v('cpv_drawdown_min_hr') }} and {{ v('cpv_drawdown_max_hr') }}. |
    | **What to submit** | The [documentation list](#documentation-for-review), in the [stormwater management plan](../plans/stormwater-management-plan.md), Appendix C. |
    | **Winter** | <span class="cr">Routing assumes the outlet is clear and the practice starts empty. In late winter neither may be true.</span> |

## When to use it

- For the **final design** of any detention practice: [dry and extended dry detention](../detention/dry-detention.md),
  [wet ponds](../detention/wet-ponds.md), [stormwater wetlands](../detention/wetlands.md),
  [underground detention](../detention/underground.md), and bioretention or permeable pavement that also provide
  detention.
- After a preliminary storage estimate and a first outlet layout exist. Outlet hydraulics are on
  [Outlet structures](outlets.md).
- Compliance is shown by the post-project **release rate** staying below the allowable rate set for the project.
  Allowable rates are set on [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md), with adjustments for
  [off-site flow](../hydrology/offsite-flow.md).

## Building the model

Many software packages run TR-55 / TR-20 calculations, so designers will rarely develop hydrographs by hand. Designers
are not limited to WinTR-55 or any one package; any software that runs the TR-20 or TR-55 calculations may be used.
Designers should still understand the calculations behind the software (see
[How storage-indication routing works](#how-storage-indication-routing-works) and [Outlet structures](outlets.md)).
See also [Choosing a hydrology method and software](../hydrology/index.md).

The model must reflect real-world conditions as closely as possible. Before building it, prepare a map of the
watershed showing each input below.

### 1. Watershed size

Define the land area draining to each practice or conveyance studied.

### 2. Curve number

The curve number sets how much rainfall becomes runoff. It depends on soils and land cover. Selection is on
[Curve number and TR-55](../hydrology/curve-number-tr55.md).

- **Hydrologic soil group (HSG)**, A (lowest runoff) to D (highest), from county soil maps or the NRCS
  [Web Soil Survey](https://websoilsurvey.nrcs.usda.gov).
- **Land cover.** Do **not** pick curve numbers from a land-use type. Land-use curve numbers assume a level of
  impervious cover and open-space condition. Instead, set each subarea's curve number from its actual (or future)
  impervious cover and the condition of its open space: depth of topsoil and any
  [soil quality restoration](../site-design/soil-quality-restoration.md).
- Base the analysis on the **fully developed** condition of the area the practice will serve. If the future impervious
  cover is not known, assume a value and give evidence for it.

### 3. Time of concentration

Time of concentration (Tc) is the time for runoff to travel from the most hydraulically distant point of a subarea to
its outlet. Calculate it with great care ([Time of concentration](../hydrology/time-of-concentration.md)):

- A Tc that is **too short** raises the computed peak. Used for natural or existing conditions, which often set the
  allowable release, it lets water leave the practice too fast.
- A Tc that is **too long** underestimates peaks and undersizes storage or conveyance.

### 4. Time step

The model computes flows and volumes at each time step. On small watersheds a long step can miss the true peak.

- Practices with watersheds under 10 ac: use {{ v('time_step_small_min') }}. This is preferred in most cases.
- Watersheds over 10 ac: {{ v('time_step_large_min') }} may be used.

The NRCS unit hydrograph peak rate factor is usually left at the default, {{ v('peak_rate_factor') }}. A 9.03 software
screenshot notes it as "always 484 for central Iowa" without explanation; see
[How models build a hydrograph](../hydrology/index.md#how-models-build-a-hydrograph).

### 5. Stage-storage

Most programs have a table for the storage available at each water level (stage).

- Enter the area available for temporary storage at each elevation, typically every {{ v('cp_stage_storage_entry_interval_ft') }}
  of elevation. Submitted tables must use intervals no larger than {{ v('stage_storage_interval_ft') }}.
- Start at the lowest elevation used for **temporary** storage: the lowest surface inlet for a dry or dry ED basin; the
  normal water surface (permanent pool) for a wet pond or wetland.
- Take the areas from the grading plan or contour map. Storage between two elevations is the average of the two areas
  times the elevation difference (Figure 11.5-1). Other formulas are given [below](#stage-storage-formulas).

### 6. Stage-discharge

The model needs the outflow at each water level. Software usually computes this from the outlet entered; for unusual
outlets, compute it by hand or in a spreadsheet and enter it. Equations and coefficients are on
[Outlet structures](outlets.md). Enter outlets carefully so the model reflects the design. Read the software's user
manual to understand its assumptions.

#### Entering the outlet

- **Orifices and culverts.** Programs usually allow several orifice or pipe controls. Many call the primary pipe
  spillway out of the basin "Culvert A": the orifice, pipe or culvert that all flow passes through as it leaves the
  multi-stage structure. Other orifices or culverts can control flow upstream of Culvert A.
    - Controls that drain through Culvert A are "multi-stage". Select **"Yes"** for the multi-stage option.
    - Any control that bypasses Culvert A: select **"No"**. This applies to both culverts and weirs.
- **Weirs and auxiliary spillways.** Weirs on the top edges of an inlet structure that drains to Culvert A are
  usually rectangular or V-notch and are multi-stage. Auxiliary spillways are usually modeled as broad-crested weirs
  and bypass Culvert A ("No").
- For each orifice or culvert, enter the correct size, shape, elevation and coefficients.

The multi-stage outlet figure that 9.03 repeats from 9.04 is shown on [Outlet structures](outlets.md) (Figure 11.3-1).

### 7. Routing path

Enter how subareas are added together or routed to the practice. Add together all areas that drain through the
practice. Where flow from an upstream area takes time to pass through a downstream area, add a channel reach (see
[Channel routing](../hydrology/downstream-assessment.md#channel-routing)). Select the total inflow hydrograph as the inflow to be routed through the
correct basin.

<span class="cr">:material-snowflake: **Winter and larger storms**</span>

- Routing assumes the practice starts empty (or at its permanent pool) and every outlet is clear. In late winter, ice
  can block small orifices and a basin can hold meltwater when a spring storm arrives, often on frozen ground with
  more runoff than the design curve numbers assume.
- For dry and dry ED basins with very small low-flow openings, consider an extra 100-year run with the lowest stage
  blocked or the basin starting at the CPv level, to confirm the auxiliary spillway and freeboard still work. See
  [Designing for larger storms](../planning/principles/larger-storms.md) and
  [Winter operations](../planning/principles/winter.md).

## Model output

Most programs give tabular and graphical output. Graphs are most useful for reviewing inflow, outflow and high water
over time for the key storms. Runoff volumes and peak flows from each subarea are usually summarized in tables.
Present the output to the local reviewing authority with the [stormwater management plan](../plans/stormwater-management-plan.md),
following the list below.

## Documentation for review

Include the basis of design for each detention practice in the stormwater management plan for local review and
for other agencies with an interest. Highlight the items below in the plan narrative and put the details in its
appendices. What is submitted should show a clear **chain of information**: the assumed watershed properties went into
the model, and the model output matches the values reported in the plan.

This is the single documentation list for detention modeling. The stormwater management plan page, the IDALS
[supporting documentation checklists](../plans/checklists.md) and the Engineering Technical Documents all point here.

1. **Subwatershed properties** (land use calculations) in tables: soil type, impervious cover and land use for each
   subwatershed, for existing and post-developed conditions, including upstream off-site areas (plan Appendix A).
2. **Curve numbers** (or other loss parameters): how they were calculated and why they were chosen, consistent with
   [Curve number and TR-55](../hydrology/curve-number-tr55.md). Include software input and output, spreadsheets or other
   calculations (plan Appendix A).
3. **Time of concentration** calculations, with software input and output or spreadsheets (plan Appendix A or C).
4. **Rev and WQv** calculations, as applicable (plan Appendix B).
5. **Rainfall depths** for each storm reviewed (WQv, 1-, 5-, 10-, 25-, 50- and 100-year) for the site's region of the
   state ([Iowa design rainfall](../hydrology/rainfall.md)). Show that 24-hour storms used the NRCS Type II
   distribution (plan Appendix C).
6. **Model inputs and outputs** for natural, existing and post-developed conditions (plan Appendix C):
    1. A summary of runoff volumes and peak flows for every storm in item 5, for each watershed feeding a detention
       practice, and the routed outflow leaving each basin.
    2. For each subwatershed and condition: area (ac), curve number and time of concentration (min).
    3. Graphs of the inflow hydrographs for the 1-, 5-, 10- and 100-year storms. For other storms, the table in 6.1 is
       enough.
    4. For each detention practice:
        - **Practice characteristics:**
            - Stage-storage table at intervals of no more than {{ v('stage_storage_interval_ft') }} (some practices
              need closer intervals; see their pages).
            - Stage-discharge for every outflow stage (riser, orifice, weir, discharge pipe, overflow spillway), with
              the elevation and size of each, matching the plans. Give either detailed calculations for each stage or
              the software's stage-discharge graph. Note whether each stage drains through the primary spillway
              (multi-stage) or is a separate overflow.
            - Weir and orifice coefficients.
            - The same information for any existing stormwater facility whose flow passes through the site or
              practice.
            - If routing by hand or spreadsheet, follow [Outlet structures](outlets.md) and the method
              [below](#how-storage-indication-routing-works), unless the local jurisdiction amends them.
        - **Target allowable peak discharge** for each storm.
        - **Routing results:**
            - Outflow hydrograph: flow (cfs) over time, the peak and its timing relative to the storm. For the 1-, 10-
              and 100-year storms, show the whole outflow hydrograph as numbers or a graph.
            - Storage (or water level) over time for the 1-, 10- and 100-year storms. Check the drawdown of extended
              detention for small storms: at least {{ v('cpv_drawdown_min_hr') }} and no more than
              {{ v('cpv_drawdown_max_hr') }} after the storm.
            - The highest storage volume and water level for each storm.
            - For each storm, the highest storage in **watershed-inches** and as a **share of total runoff**
              (equations below).
7. **Drainage maps** of watersheds and subwatersheds for natural, existing and post-development conditions, with flow
   paths and land uses. Label subareas with numbers or letters used consistently in all calculations, so the
   assumptions are easy to review (plan Appendix E).
8. **Soil maps or geotechnical reports** supporting the HSG used. The NRCS Web Soil Survey is the preferred first
   source. Soil maps are generalized; where borings are taken, use the geotechnical report to confirm or adjust the
   HSG for final design. Geotechnical reports may also be needed to design pond liners.
    - Where soils are mapped as "urban", either assume **HSG B** for natural conditions and **HSG D** for developed
      conditions, or classify the soil from site samples.
9. **Routing schematic.** For models with several subareas, where hydrographs are combined or routed through
   downstream areas or basins, give a flow chart, schematic or map showing how.

**Storage in watershed-inches and as a share of runoff**

\[ \text{Storage (watershed-in)} = \frac{V_{max}\ (\text{cf}) \times 12\ \text{in/ft}}{A\ (\text{ac}) \times 43{,}560\ \text{sf/ac}} \]

\[ \text{Storage (\% of runoff)} = \frac{V_{max}}{V_{runoff}} \times 100 \]

where \(V_{max}\) is the highest storage volume reached in the storm (above the permanent pool or lowest outlet),
\(A\) is the drainage area served by the practice, and \(V_{runoff}\) is the total runoff volume of that storm.

??? example "Example: storage in watershed-inches"

    The 1-year routing in 9.03 (Figure 9.03-2-7) reaches a highest storage of 252,804 cf in a pond serving 80 ac:

    \[ \frac{252{,}804 \times 12}{80 \times 43{,}560} = 0.87 \text{ watershed-in} \]

    *(Calculated for this page; 9.03 shows the inputs but not this result.)*

!!! warning "Correction"

    - 9.03 says the calculation basis is "described in detail in Sections 9.03-4 and 9.04". There is no 9.03-4. The
      routing method is now in [How storage-indication routing works](#how-storage-indication-routing-works), and outlet hydraulics are on [Outlet structures](outlets.md).
    - 1.05 (Appendix C) points to "Section 9.03-7" and the Engineering Technical Documents to "9.03-5" for this list.
      Neither exists; both mean 9.03-3, the [Documentation for review](#documentation-for-review) list above.
    - 9.03 prints the watershed-inch equation without defining its symbols, and leaves an editing placeholder
      ("{design} events") in item 6.4. Both are fixed above.
    - 9.03 numbers the documentation items 1-9 but splits them across pages without numbers in places; the
      numbering above follows the source order.

## How storage-indication routing works

!!! note cr "Additional guidance"
    9.03 replaced old Chapter 3, Section 10 (2009), but left out the routing math. This section restores the
    storage-routing part of that old section (Sections C to F), rewritten from standard references because the old
    text has transcription errors (see [corrections](#corrections-to-the-2009-text)). It is for understanding the
    software and for hand or spreadsheet checks. Software results remain the normal basis of design.

### The routing equation

Routing rests on conservation of mass. Over a short time step \(\Delta t\), inflow minus outflow equals the change in
storage:

\[ \frac{I_1 + I_2}{2}\,\Delta t - \frac{O_1 + O_2}{2}\,\Delta t = S_2 - S_1 \]

where \(I\) is inflow (cfs), \(O\) is outflow (cfs) and \(S\) is storage (cf); subscript 1 is the start of the step
and 2 the end. At each step \(I_1\), \(I_2\), \(O_1\) and \(S_1\) are known, but \(O_2\) and \(S_2\) are not. Move the
knowns to the left:

\[ I_1 + I_2 + \left( \frac{2 S_1}{\Delta t} - O_1 \right) = \frac{2 S_2}{\Delta t} + O_2 \]

The second relationship needed is the practice's **stage-storage-discharge** table: at each water level there is one
storage and one outflow. From it, build a table of \(2S/\Delta t + O\) against \(O\), the **storage-indication**
curve. Each step's left side gives \(2S_2/\Delta t + O_2\); read \(O_2\) from the storage-indication curve; then
\(S_2\) and the water level follow.

Some texts write the same equation with \(S + O\Delta t/2\) in place of \(2S/\Delta t + O\). The two forms are
identical (multiply by \(\Delta t/2\)).

### Stage-storage formulas

For a basin drawn from contours, the **average end area** method is the standard (it is what most software and 9.03
use):

\[ V_{1,2} = \frac{A_1 + A_2}{2}\, d \]

where \(A_1\) and \(A_2\) are the areas inside contours 1 and 2 and \(d\) is the elevation difference.

Other formulas for regular shapes:

| Shape | Volume |
| --- | --- |
| Frustum of a pyramid (between two contour areas) | \( V = \frac{d}{3}\left( A_1 + A_2 + \sqrt{A_1 A_2} \right) \) |
| Trapezoidal (prismoidal) basin, base \(L \times W\), depth \(D\), side slope \(Z\):1 | \( V = LWD + (L + W) Z D^2 + \tfrac{4}{3} Z^2 D^3 \) |
| Circular conic section, bottom radius \(R_1\), top radius \(R_2\), depth \(D\) | \( V = \frac{\pi D}{3}\left( R_1^2 + R_2^2 + R_1 R_2 \right) \), or with \(R_2 = R_1 + ZD\): \( V = \frac{\pi D}{3}\left( 3R_1^2 + 3 Z D R_1 + Z^2 D^2 \right) \) |

(\(\pi/3\) = 1.047, as printed in the 2009 text.)

### Stage-discharge

Compute the outflow at each stage from the outlet openings, using [Outlet structures](outlets.md). The table must
include every outlet: the principal outlet and any auxiliary spillway. A typical storage facility has a principal
outlet sized for the design flows without using the auxiliary spillway, and an auxiliary spillway for larger floods.

### Procedure

1. **Build the stage-storage-discharge table** for the practice.
2. **Choose the time step** \(\Delta t\). Use the model time step from [above](#4-time-step). For hand routing, keep
   \(\Delta t\) no more than about {{ v('cp_routing_dt_fraction_tp', 'value') }} times the time to peak of the inflow
   hydrograph, so the rising limb is captured.
3. **Add a column** \(2S/\Delta t + O\) to the table (the storage-indication curve), using \(\Delta t\) in seconds.
4. **Set starting values:** \(S_1\) and \(O_1\) (usually zero above the lowest outlet or permanent pool).
5. **For each time step:**
    1. Add \(I_1 + I_2\).
    2. Add \(2S_1/\Delta t - O_1\) to get \(2S_2/\Delta t + O_2\).
    3. Interpolate \(O_2\) from the storage-indication column.
    4. Find \(S_2 = (2S_2/\Delta t + O_2 - O_2)\,\Delta t / 2\), and the water level from the stage-storage table.
    5. Find \(2S_2/\Delta t - O_2 = (2S_2/\Delta t + O_2) - 2 O_2\) for the next step.
6. **Repeat** until the outflow hydrograph is complete. The peak outflow is the routed peak; the highest storage gives
   the high-water level.
7. **Compare** the routed peaks with the allowable rates. If they do not meet them, change the outlet or the storage and
   route again. Software makes these trials fast.

A check on the result: on a single-outlet basin with no other inflow, the outflow peaks at the moment it crosses the
falling limb of the inflow hydrograph.

??? example cr "Worked example: routing an inflow hydrograph through the 9.03 example pond"
    **Stage-storage-discharge** (from 9.03 Figure 9.03-2-3, average end area method). \(\Delta t\) = 30 min = 1,800 s
    is used to keep the table short; the 9.03 time-step rule applies to real designs.

    | Elevation (ft) | Contour area (sf) | Incremental storage (cf) | Total storage S (cf) | Discharge O (cfs) | 2S/Δt (cfs) | 2S/Δt + O (cfs) |
    | --- | --- | --- | --- | --- | --- | --- |
    | 100.00 | 125,900 | 0 | 0 | 0 | 0 | 0 |
    | 101.00 | 144,500 | 135,200 | 135,200 | 2.13 | 150.2 | 152.3 |
    | 102.00 | 163,500 | 154,000 | 289,200 | 3.01 | 321.3 | 324.3 |
    | 103.00 | 210,600 | 187,050 | 476,250 | 17.00 | 529.2 | 546.2 |
    | 104.00 | 249,300 | 229,950 | 706,200 | 41.93 | 784.7 | 826.6 |
    | 105.00 | 261,400 | 255,350 | 961,550 | 90.65 | 1,068.4 | 1,159.0 |
    | 106.00 | 273,700 | 267,550 | 1,229,100 | 124.49 | 1,365.7 | 1,490.2 |
    | 107.00 | 286,300 | 280,000 | 1,509,100 | 244.63 | 1,676.8 | 1,921.4 |

    The 9.03 storage values check: each increment is the average of the two contour areas times 1 ft, and the totals
    add correctly.

    **Inflow** (illustrative, not from 9.03): a triangular hydrograph rising from 0 to 80 cfs at 2.0 hr and falling to
    0 at 6.0 hr (864,000 cf of runoff). The pond starts empty above elevation 100.00.

    | Time (hr) | I₁ + I₂ (cfs) | 2S₁/Δt − O₁ (cfs) | 2S₂/Δt + O₂ (cfs) | O₂ (cfs) | S₂ (cf) | Elevation (ft) |
    | --- | --- | --- | --- | --- | --- | --- |
    | 0.5 | 20 | 0.0 | 20.0 | 0.28 | 17,700 | 100.13 |
    | 1.0 | 60 | 19.4 | 79.4 | 1.11 | 70,500 | 100.52 |
    | 1.5 | 100 | 77.2 | 177.2 | 2.25 | 157,500 | 101.14 |
    | 2.0 | 140 | 172.7 | 312.7 | 2.95 | 278,800 | 101.93 |
    | 2.5 | 150 | 306.8 | 456.8 | 11.36 | 400,900 | 102.60 |
    | 3.0 | 130 | 434.1 | 564.1 | 18.59 | 490,900 | 103.06 |
    | 3.5 | 110 | 526.9 | 636.9 | 25.07 | 550,700 | 103.32 |
    | 4.0 | 90 | 586.8 | 676.8 | 28.61 | 583,300 | 103.47 |
    | **4.5** | 70 | 619.5 | 689.5 | **29.75** | **593,800** | **103.51** |
    | 5.0 | 50 | 630.1 | 680.1 | 28.90 | 586,000 | 103.48 |
    | 5.5 | 30 | 622.3 | 652.3 | 26.43 | 563,200 | 103.38 |
    | 6.0 | 10 | 599.4 | 609.4 | 22.62 | 528,100 | 103.23 |

    O₂ is interpolated linearly in the 2S/Δt + O column. For example, at 3.0 hr: 564.1 falls between 546.2 and
    826.6, so O₂ = 17.00 + (564.1 − 546.2)/(826.6 − 546.2) × (41.93 − 17.00) = 18.59 cfs.

    **Result:** the 80 cfs inflow peak is cut to about 30 cfs, reached at 4.5 hr, when the outflow crosses the falling
    inflow (30 cfs at 4.5 hr). The pond rises to about 103.5 ft and stores about 594,000 cf: 594,000 × 12 / (80 × 43,560)
    = 2.0 watershed-in over the pond's 80 ac, or 594,000 / 864,000 = 69% of the runoff. A real design would use the 1- or 2-minute step and the TR-55 hydrograph for each design storm.

### Corrections to the 2009 text

!!! warning "Correction"

    Old Chapter 3, Section 10 (2009 text, reprinted 2023) has errors that this page does not carry forward:

    - The Muskingum routing equation shows \((I_2 + I_2)\); it should be \((I_1 + I_2)\). (Channel routing is on
      [Downstream hydrologic assessment](../hydrology/downstream-assessment.md#channel-routing).)
    - The storage-indication equation (C3-S10-17) is printed with \(S_2 - \tfrac{1}{2} O_2 \Delta t\) on the right;
      it should be \(S_2 + \tfrac{1}{2} O_2 \Delta t\), the storage-indication quantity defined in the same section.
    - The frustum formula is garbled ("3[...]/3"); it should begin \(d/3\).
    - Its example tables print 10.2 for 1.02 ac-ft, 9.68 for 9.62 ac-ft (the cumulative totals use 9.62), 4,431 for
      44,431 cf and 153,3351 for 153,331 cf.
    - The routing increment rule is printed illegibly; it is restated above as a proposed value.
    - Section H, "Design example", is empty. The worked example above replaces it.

!!! info "Superseded: the 2009 detention design procedure"

    Old Chapter 3, Section 10 also gave a seven-step detention design procedure based on the 2- and 10-year
    predevelopment peaks. Under the lead's rule (2026-12-02) it is superseded by the current criteria: the
    [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) (CPv extended detention and same-event
    natural-condition peaks), [Estimating detention storage](../detention/storage-estimating.md) and this page. Its
    downstream "10% point" check now lives on [Downstream hydrologic assessment](../hydrology/downstream-assessment.md).
    Its quick-estimate methods (Akan, 1989, 1990) were never included in the manual.

## References

- Akan, A. O. *Urban Stormwater Hydrology: A Guide to Engineering Calculations.* CRC Press, 1993.
- Chow, V. T., D. R. Maidment, and L. W. Mays. *Applied Hydrology.* McGraw-Hill, 1988. Chapter 8, level pool routing.
- Debo, T. N., and A. J. Reese. *Municipal Stormwater Management,* 2nd ed. Lewis Publishers, 2002.
- Federal Highway Administration. *Urban Drainage Design Manual,* HEC-22, 3rd ed., 2009 (revised 2013). Chapter 8,
  detention and retention routing.
- McCuen, R. H. *Hydrologic Analysis and Design.* Prentice Hall, 1989.
- USDA Natural Resources Conservation Service. *Urban Hydrology for Small Watersheds,* Technical Release 55, 1986; and
  WinTR-20 / WinTR-55 documentation.
