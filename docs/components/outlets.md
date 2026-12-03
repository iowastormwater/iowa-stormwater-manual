---
title: Outlet structures
description: How orifices, weirs, perforated risers, standpipes, multi-stage outlets, trash racks and auxiliary spillways control the release from a stormwater practice, and how to compute their stage-discharge.
---

# Outlet structures

The outlet controls how fast water leaves a stormwater practice. Each type of opening has its own relationship
between water depth (stage) and flow (discharge). Combine those relationships and you get the stage-discharge table
that a routing model needs to show the practice meets the release limits of the
[Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).

This page is the shared reference for outlet hydraulics. Detention basins, wet ponds, wetlands, underground storage,
bioretention with detention and permeable pavement underdrains all link here instead of repeating it.

<figure markdown>
  ![Cross-section of a wet pond outlet. A small pipe draws water from 3 to 4 feet below the permanent pool through a bar grate and passes through a water level control structure with stop logs, then into a concrete multi-stage outlet structure set in the embankment. A perforated secondary inlet rises from the pond bottom. Higher openings and a grate on top of the structure pass larger storms, and a large primary spillway pipe leaves through the embankment. Labels note an optional threaded cap with a drilled orifice and an optional orifice plate on the primary spillway.](../assets/images/components/outlets/multi-stage-outlet-example.png){ loading=lazy }
  <figcaption>Figure 11.3-1. A multi-stage outlet for a wet pond. Low openings control the WQv and CPv; higher openings pass larger storms; the primary spillway carries everything to the outfall.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Purpose** | Turn a planned release rate into openings of a known size and elevation, and produce the stage-discharge table for [storage routing](storage-routing.md). |
    | **Used by** | [Dry detention](../detention/dry-detention.md), [wet ponds](../detention/wet-ponds.md), [wetlands](../detention/wetlands.md), [underground detention](../detention/underground.md), [bioretention](../filtration/bioretention.md) and [permeable pavement](../infiltration/permeable-pavement.md) with detention. |
    | **Two families** | **Closed conduits** (perforated risers, orifices, pipes): flow grows slowly as water rises, so they give tight control of small storms. **Weirs**: flow grows quickly as water rises, so they pass large storms. |
    | **Key numbers** | Orifice coefficient {{ v('orifice_cd') }} (square edge). Rectangular weir {{ v('weir_c_rectangular') }}. Broad-crested weir {{ v('weir_c_broad_crested') }} to {{ v('cp_weir_c_broad_crested_max') }}. Trash rack open area at least {{ v('trash_rack_open_area_ratio') }} times the controlled orifice. Orifices under {{ v('drilled_cap_threshold_in') }}: use a drilled cap or perforated riser. |
    | **Overflow** | Almost every practice needs an [auxiliary spillway](#auxiliary-spillways) for storms larger than the design storm or a clogged outlet. |
    | **Winter** | Small openings, upturned risers and stop logs can freeze or ice over. Submerged (hooded) intakes draw from below the ice. Snowmelt can arrive while low outlets are blocked, so the overflow must work. *(proposed addition, except the upturned riser note from 9.04)* |

## How outlet controls work

Most practices need more than one opening to meet the Unified Sizing Criteria for both small and large storms:

- **Low stages** pass small flows during common storms. Perforated risers, small orifices and small pipes do this.
- **Higher stages** pass larger flows during big storms. Larger pipes or weirs, often built into the sides or top of
  an intake structure, do this.
- A **primary spillway** pipe carries flow from the multi-stage structure to the outfall.
- An **auxiliary spillway**, usually a long earthen weir, carries a very large storm along a planned path.

Closed conduits restrict flow even as water rises, so they are used where tight control is needed. Weirs pass much
more flow as the water rises, so they give less control and suit large storms. Figure 11.3-2 shows the difference.

<figure markdown>
  ![Line graph of water level above the bottom of the opening (0 to 3 feet) against flow (0 to 20 cfs). The curve for a 12-inch diameter vertical orifice rises steeply and reaches about 6 cfs at 3 feet. The curve for a 12-inch wide sharp-crested weir bends to the right and reaches about 17 cfs at 3 feet.](../assets/images/components/outlets/orifice-vs-weir-flow-chart.png){ loading=lazy }
  <figcaption>Figure 11.3-2. Flow through a 12-inch diameter orifice compared with flow over a 12-inch wide sharp-crested weir. At 3 ft of water the weir passes almost three times as much.</figcaption>
</figure>

The stage-discharge relationships on this page go into a routing model, which shows whether the practice meets its
release limits. See [Storage routing](storage-routing.md). How much storage to plan for first is on
[Estimating detention storage](../detention/storage-estimating.md).

## Orifices and closed conduits

### Perforated risers

A perforated riser is a vertical pipe with rows of evenly spaced round holes. Water enters through the holes and flows
into the outlet pipe. Use one where flow must be held to a very low rate:

- When calculations call for an orifice smaller than {{ v('drilled_cap_threshold_in') }}. Many small holes are much
  less likely to clog completely than one small orifice.
- Above a small control orifice. The riser keeps debris large enough to plug the orifice from reaching it.

<figure markdown>
  ![Diagram of a perforated riser standing in water, with a bottom orifice plate below the water. Dimensions show the hole diameter d, half-spacing d/2 at the top and bottom rows, h from the datum to the water surface, and hs from the datum to the top of the perforated section. The datum is half a row spacing below the centerline of the lowest row of holes.](../assets/images/components/outlets/perforated-riser-definitions.png){ loading=lazy }
  <figcaption>Figure 11.3-3. Perforated riser terms. The datum is half the vertical row spacing below the centerline of the lowest row of holes.</figcaption>
</figure>

**Flow through a perforated riser** (McEnroe, 1988), for a riser without a bottom orifice plate:

\[ Q = C_s \left( \frac{2 A_s}{3 h_s} \right) \sqrt{2g}\; h^{3/2} \]

| Symbol | Meaning |
| --- | --- |
| \(Q\) | Flow (cfs) |
| \(C_s\) | Discharge coefficient of the side holes, {{ v('cp_perf_riser_cs') }} |
| \(A_s\) | Total area of the side holes (sq ft) |
| \(h_s\) | Length of the perforated segment of the riser (ft) |
| \(h\) | Height of the water surface above the datum (ft) |
| \(g\) | Gravity, 32.2 ft/s² |

- Measure \(h\) and \(h_s\) from the same datum: half the vertical spacing between rows below the centerline of the
  lowest row.
- The equation holds only while \(h < h_s\), and only while the pipe or orifice downstream can carry more than the
  riser. Above \(h_s\), or once the downstream opening controls, use the orifice equation.
- If a downstream orifice controls the flow, size that orifice with the [orifice equation](#orifices). Size the riser
  to pass at least {{ v('cp_perf_riser_capacity_factor') }} the orifice's design flow, so debris around the riser does
  not cut the flow.
- Clean, small aggregate can be placed around the riser as a filter. The smallest stone must be larger than the riser
  openings.
- Put any control orifice where crews can reach it, such as a drilled cap on the end of a drain pipe inside the outlet
  structure (Figure 11.3-4).
    - :material-snowflake: **Winter:** Small holes and the stone around them can freeze shut when water stands in the
      riser. Holes set below the normal pool, or a drain that keeps the riser empty between storms, help. Check
      the riser after thaws. *(proposed addition)*

<figure markdown>
  ![Cross-section of a perforated riser surrounded by a mound of clean small aggregate, connected by a subdrain pipe to a concrete outlet structure downslope. A label points to a cap with an orifice opening on the end of the subdrain inside the structure.](../assets/images/components/outlets/perforated-riser-arrangement.png){ loading=lazy }
  <figcaption>Figure 11.3-4. A perforated riser in clean aggregate, draining to an outlet structure. The control orifice is a drilled cap inside the structure, where it can be reached for cleaning.</figcaption>
</figure>

**Table 11.3-1. Largest number of perforation columns on a riser** (from 9.04 Table 9.04-2.1)

| Riser diameter (in) | 1/4 in holes | 1/2 in holes | 3/4 in holes | 1 in holes |
| --- | --- | --- | --- | --- |
| 4 | 8 | 8 | – | – |
| 6 | 12 | 12 | 9 | – |
| 8 | 16 | 16 | 12 | 8 |
| 10 | 20 | 20 | 14 | 10 |
| 12 | 24 | 24 | 18 | 12 |

"–" means the hole size does not fit that riser. 9.04 prints these cells as "±".

### Orifices

An orifice is a circular or rectangular opening of set shape and size. Flow depends on the water depth above the
opening, its area and its edge:

\[ Q = C_d A_o \sqrt{2 g h} \]

\[ A_o = \frac{\pi D_o^2}{4} \;\text{(circular)} \qquad A_o = b\,D \;\text{(rectangular)} \]

| Symbol | Meaning |
| --- | --- |
| \(Q\) | Flow (cfs) |
| \(C_d\) | Discharge coefficient: {{ v('orifice_cd') }} for a square-edged, uniform entrance; {{ v('cp_orifice_cd_ragged') }} for a ragged edge (FHWA, 1996) |
| \(A_o\) | Area of the orifice or pipe (sq ft) |
| \(D_o\) | Orifice or pipe diameter (ft) |
| \(b\), \(D\) | Width and height of a rectangular orifice (ft) |
| \(h\) | Effective head (ft), see below |
| \(g\) | Gravity, 32.2 ft/s² |

**Measuring the head**

- **Free outfall** (unsubmerged): measure \(h\) from the **center** of the orifice up to the upstream water surface.
- **Submerged:** \(h\) is the difference between the headwater and tailwater surfaces.

!!! warning "Common review error"

    Many submitted calculations measure the head from the **bottom** of the opening instead of its **center**. This
    overstates the flow through the orifice.

<figure markdown>
  ![Two side-by-side diagrams of water behind a wall with an orifice. On the left, unsubmerged: water jets freely out of the orifice and h is measured from the orifice center to the upstream water surface. On the right, submerged: water stands on both sides and h is the difference between the upstream and downstream water surfaces.](../assets/images/components/outlets/orifice-head-unsubmerged-submerged.png){ loading=lazy }
  <figcaption>Figure 11.3-5. Head on an unsubmerged orifice (left) and a submerged orifice (right).</figcaption>
</figure>

**Smallest orifice.** The current chapters disagree on the smallest orifice allowed. 9.04 says to avoid orifices
under {{ v('drilled_cap_threshold_in') }} and use a drilled cap or perforated riser instead; 3.02, 9.08 and 9.13 allow
{{ v('min_orifice_in') }}. Until the committee decides, check the local jurisdiction's rule.

- :material-snowflake: **Winter:** The smaller the orifice, the more easily ice, frozen leaves or slush can block it.
  Where a small orifice is unavoidable, protect it with a hood or riser and keep it below the normal pool or ice line.
  *(proposed addition)*

### Pipes and culverts

Pipes and culverts are often the outlet control. In a multi-stage structure, the weirs and orifices upstream of the
outlet pipe may limit the release, if their capacity is less than the pipe's. If not, or for a single-stage outlet,
check the capacity of the outlet pipe or culvert itself. Methods are in the
[SUDAS Design Manual](https://iowasudas.org/manuals/design-manual/), Chapter 2, and FHWA HEC-22 *Urban Drainage
Design Manual*, Chapters 7 and 8. See also [Hydraulics basics](hydraulics.md).

- **Low flows in a pipe that is not full:** the pipe entrance may act as a weir. Check each elevation both as a pipe and
  as a weir, and use the lower flow.

## Weirs

Rectangular sharp-crested weirs, broad-crested weirs and overflow spillways are all computed with the general weir
equation (Brater and King, 1976):

\[ Q = C_w\, L\, H^{3/2} \]

| Symbol | Meaning |
| --- | --- |
| \(Q\) | Flow over the weir (cfs) |
| \(C_w\) | Weir coefficient (below) |
| \(L\) | Effective weir length (ft), measured along the crest |
| \(H\) | Water depth above the crest (ft) |

- A **sharp-crested weir** is a thin vertical edge, such as a wall or the top edges of an inlet structure.
- A **broad-crested weir** makes flow travel some distance over a nearly level crest, such as an auxiliary spillway.

### Rectangular sharp-crested weirs

Openings in the top or side of an inlet structure are usually designed as rectangular sharp-crested weirs. Use
\(C_w\) = {{ v('weir_c_rectangular') }}.

### Broad-crested weirs

A raised, relatively long control section is a broad-crested weir. It is the usual model for an auxiliary spillway.
The section can be trapezoidal, triangular or circular.

- Design software often uses a minimum \(C_w\) of {{ v('weir_c_broad_crested') }}.
- True broad-crested flow happens when the upstream head is between about {{ v('cp_broad_crest_head_ratio_range') }}
  times the crest breadth (in the direction of flow) (USBR, 1997).
- If the upstream edge is rounded enough to prevent contraction and the crest slopes enough to offset friction, flow
  passes through critical depth on the crest. This gives the largest value, \(C_w\) = {{ v('cp_weir_c_broad_crested_max') }}.
- Otherwise use Table 11.3-2. \(L\) in the weir equation is the width along the crest of the dam; \(b\) in the table is
  the breadth of the crest in the direction of flow.

??? info "Table 11.3-2. Broad-crested weir coefficient \(C_w\) by head and crest breadth (Brater and King, 1976)"

    Head measured at least 2.5 h upstream of the weir. From 9.04 Table 9.04-3.1.

    | Head h (ft) | b = 0.50 | 0.75 | 1.00 | 1.50 | 2.00 | 2.50 | 3.00 | 4.00 | 5.00 | 10.00 | 15.00 |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | 0.2 | 2.80 | 2.75 | 2.69 | 2.62 | 2.54 | 2.48 | 2.44 | 2.38 | 2.34 | 2.49 | 2.68 |
    | 0.4 | 2.92 | 2.80 | 2.72 | 2.64 | 2.61 | 2.60 | 2.58 | 2.54 | 2.50 | 2.56 | 2.70 |
    | 0.6 | 3.08 | 2.89 | 2.75 | 2.64 | 2.61 | 2.60 | 2.68 | 2.69 | 2.70 | 2.70 | 2.70 |
    | 0.8 | 3.30 | 3.04 | 2.85 | 2.68 | 2.60 | 2.60 | 2.67 | 2.68 | 2.68 | 2.69 | 2.64 |
    | 1.0 | 3.32 | 3.14 | 2.98 | 2.75 | 2.66 | 2.64 | 2.65 | 2.67 | 2.68 | 2.68 | 2.63 |
    | 1.2 | 3.32 | 3.20 | 3.08 | 2.86 | 2.70 | 2.65 | 2.64 | 2.67 | 2.66 | 2.69 | 2.64 |
    | 1.4 | 3.32 | 3.26 | 3.20 | 2.92 | 2.77 | 2.68 | 2.64 | 2.64 | 2.65 | 2.67 | 2.64 |
    | 1.6 | 3.32 | 3.29 | 3.28 | 3.07 | 2.89 | 2.75 | 2.68 | 2.66 | 2.65 | 2.64 | 2.63 |
    | 1.8 | 3.32 | 3.32 | 3.31 | 3.07 | 2.88 | 2.74 | 2.68 | 2.66 | 2.65 | 2.64 | 2.63 |
    | 2.0 | 3.32 | 3.31 | 3.30 | 3.03 | 2.85 | 2.76 | 2.27\* | 2.68 | 2.65 | 2.64 | 2.63 |
    | 2.5 | 3.32 | 3.32 | 3.31 | 3.28 | 3.07 | 2.89 | 2.81 | 2.72 | 2.67 | 2.64 | 2.63 |
    | 3.0 | 3.32 | 3.32 | 3.32 | 3.32 | 3.20 | 3.05 | 2.92 | 2.73 | 2.66 | 2.64 | 2.63 |
    | 3.5 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.19 | 2.97 | 2.76 | 2.68 | 2.64 | 2.63 |
    | 4.0 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.07 | 2.79 | 2.70 | 2.64 | 2.63 |
    | 4.5 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 2.88 | 2.74 | 2.64 | 2.63 |
    | 5.0 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.07 | 2.79 | 2.64 | 2.63 |
    | 5.5 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 3.32 | 2.88 | 2.64 | 2.63 |

    \* As printed in 9.04. It breaks the pattern of its row and column (2.76 and 2.68 on either side, 2.74 to 2.81
    above and below) and is probably a transposition of 2.72. Check against Brater and King before using it.

### V-notch weirs

\[ Q = {{ v('cp_vnotch_coeff', 'value') }}\, \tan\!\left(\frac{\theta}{2}\right) h^{2.5} \]

where \(\theta\) is the notch angle (degrees) and \(h\) is the head above the bottom of the notch (ft) (Brater and King,
1976).

### Cipolletti (trapezoidal) weirs

A Cipolletti weir has side slopes of {{ v('cp_cipolletti_side_slope') }} (vertical to horizontal) and is treated as fully
contracted. Its coefficient does not depend on length or crest height:

\[ Q = {{ v('cp_weir_c_cipolletti', 'value') }}\, L\, h^{3/2} \]

where \(L\) is measured along the bottom of the crest, not along the water surface. Accuracy is about ±5% (USBR, 1997).
For the coefficient to hold, install it as follows:

- Plate thickness at the opening {{ v('cp_weir_plate_edge_in') }}. A thicker plate can be chamfered on the downstream
  edge at more than 45° (60° recommended).
- Downstream water surface at least {{ v('cp_cipolletti_min_head_ft') }} below the crest.
- Measured head more than {{ v('cp_cipolletti_min_head_ft') }} and less than \(L/3\), measured at least
  {{ v('cp_cipolletti_head_station_multiple', 'value') }}\(h\) upstream of the weir.
- Crest height above the channel bottom (\(P\)) and distance from each side of the channel (\(b\)) both more than
  {{ v('cp_cipolletti_approach_multiple', 'value') }}\(h_{max}\), where \(h_{max}\) is the largest expected head.

### Proportional weirs

A proportional (Sutro) weir has a shaped opening that makes flow rise in a straight line with head (Sandvik, 1985;
FHWA HEC-22):

\[ Q = {{ v('cp_proportional_weir_coeff', 'value') }}\, a^{1/2}\, b \left( H - \frac{a}{3} \right) \]

\[ \frac{x}{b} = 1 - \frac{1}{3.17} \arctan \sqrt{\frac{y}{a}} \]

where \(a\) is the height of the rectangular base of the opening, \(b\) its width, \(H\) the head above the bottom of
the opening, and \(x\) the opening width at height \(y\) above the top of the base (all in ft).

## Standpipes and inlet boxes

Standpipes (round) and inlet boxes (rectangular) have openings parallel to the water surface. Both drain into a barrel
sized large enough not to surcharge.

<figure markdown>
  ![Cross-section of a pond against an embankment. A vertical standpipe of diameter D rises from an oversized barrel that runs through the embankment. Water stands a height H above the top of the standpipe and flows down into it.](../assets/images/components/outlets/standpipe-inlet-box.png){ loading=lazy }
  <figcaption>Figure 11.3-6. A standpipe drains into an oversized barrel. At low head the rim acts as a weir; at high head the opening acts as an orifice.</figcaption>
</figure>

**At low head** the rim acts as a weir. Use the [weir equation](#weirs) with the crest length measured around the
inside walls:

\[ L = \pi D \;\text{(standpipe)} \qquad L = 2B + 2D \;\text{(inlet box with inside dimensions } B \times D\text{)} \]

The weir coefficient for a standpipe or box rim differs from a straight rectangular weir. Choose it with care.

**At high head** the opening acts as an orifice. Use the [orifice equation](#orifices) with \(A_o\) = the horizontal
area of the opening.

The change from weir to orifice flow is gradual, and where it happens is not well established. Common practice is to
use the weir equation below a transition head \(h_T\) and the orifice equation above it. \(h_T\) is the head at which
the two equations give the same flow:

\[ h_T = \frac{C_o\, A_o \sqrt{2g}}{C_w\, L} \]

with \(C_o\) the orifice coefficient, \(C_w\) the weir coefficient, \(A_o\) the horizontal opening area (sq ft) and
\(L\) the rim length (ft). Routing software usually checks both equations at each stage and uses the lower flow.

!!! warning "Correction"

    9.04 Equation 9.04-4.8 prints \(h_T = C_o A_o / (C_w L)\), without \(\sqrt{2g}\). With the orifice and weir
    equations as written in 9.04 (\(Q = C_d A \sqrt{2gh}\) and \(Q = C_w L H^{3/2}\)), setting the two flows equal
    gives the equation above. The printed form understates the transition head by a factor of about 8.
    Example: a 4 ft diameter standpipe, \(C_o\) = {{ v('orifice_cd', 'value') }}, \(C_w\) = {{ v('weir_c_rectangular', 'value') }},
    \(A_o\) = \(L\) = 12.57. The printed form gives 0.18 ft; the corrected form gives 1.45 ft, where both equations
    give 72.8 cfs.

## Multi-stage outlets

Orifices, weirs and pipes can be combined to meet each element of the Unified Sizing Criteria: water quality volume,
channel protection volume, overbank flood protection and extreme flood protection. There are two arrangements:

- **Shared outlet control:** several openings (orifices, weirs or drops) at different elevations on one standpipe or
  inlet box, all draining to one larger conduit. Routing software usually calls this "multi-stage".
- **Separate outlet controls:** each opening has its own path out of the practice.

In Figure 11.3-1, the lowest control serves the extended detention of a wet pond. The extended detention openings
are sized so the extended detention volume drains over at least {{ v('cpv_drawdown_min_hr') }}. See
[Water quality volume and small storms](../hydrology/water-quality-volume.md) for the CPv release method.

- **Small CPv orifice.** When the CPv orifice must be smaller than {{ v('drilled_cap_threshold_in') }}, use a threaded
  cap on a small pipe, with the opening drilled in the center of the cap. Make sure every upstream inlet or grate
  opening is smaller than the CPv orifice, so anything that gets through can also pass the orifice.
- **Low-flow intake.** Figure 11.3-1 shows the low-flow pipe entry, with a bar grate, set {{ v('pond_intake_depth_ft') }}
  below the permanent pool.
- **Orifice plate on the primary spillway.** Optional. Use it to control the rate when a larger primary spillway pipe
  is needed to keep outfall velocity down.
- **Grate.** Set it above the structure or angled inside it (Figure 11.3-1 shows 3 in bar spacing). See
  [Trash racks and grates](#trash-racks-and-grates).

### Designing a multi-stage outlet

1. **Estimate the storage needed** for each storm. See [Estimating detention storage](../detention/storage-estimating.md).
2. **Choose the structure:** outlet pipe diameter, riser size, weir lengths or orifice areas, and the elevation of
   each stage. Figures 11.3-7 and 11.3-8 show common arrangements.
3. **Build the stage-discharge table.** Compute each opening with the equations above. The final table, or rating
   curve, is a composite of all openings active at each elevation.
4. **Route each design storm** through the practice. See [Storage routing](storage-routing.md).
5. **Adjust and repeat** until the smallest structure and storage meet every release limit. Software makes these
   iterations quick. It is encouraged, because it handles the interactions between stages most accurately.

<figure markdown>
  ![Two isometric sketches of a box inlet. On the left, the top edges of the box act as weirs with length L around the interior cross-section A, and a rectangular orifice of height H and width W is cut in one side. On the right, the top edges act as a second weir and a lower weir notch of length L is cut into one side.](../assets/images/components/outlets/multi-stage-weirs-orifice-weir.png){ loading=lazy }
  <figcaption>Figure 11.3-7. Two multi-stage inlet boxes: weirs on top with an orifice on the side (left), and weirs on top with a lower weir on the side (right).</figcaption>
</figure>

As water rises, a side opening changes from weir flow to orifice flow (Figure 11.3-8). If water gets deep enough over
the inlet, the box itself can act as an orifice, limited by its inside cross-section (see
[Standpipes and inlet boxes](#standpipes-and-inlet-boxes)). Flow conditions in the barrel and outlet pipe also affect
the structure's performance.

<figure markdown>
  ![Two side views of water behind a wall with a rectangular opening. On the left the water is well above the top of the opening and flow jets through it as an orifice, with head H to the water surface. On the right the water is below the top of the opening and spills over the bottom edge as a weir.](../assets/images/components/outlets/orifice-weir-transition.png){ loading=lazy }
  <figcaption>Figure 11.3-8. The same opening acts as an orifice when submerged (left) and as a weir when the water is below its top (right).</figcaption>
</figure>

<figure markdown>
  ![Cross-section of a hillside with a perforated riser in a stone mound connected by a pipe to a concrete outlet structure. Labels: flow through perforated riser; flow control through pipe opening or orifice at end; top openings acting as weir or orifice depending on water depth; flow control by pipe opening size or orifice plate at outlet.](../assets/images/components/outlets/multi-stage-outfall-structure.png){ loading=lazy }
  <figcaption>Figure 11.3-9. Where flow is controlled in a multi-stage outfall. Not every outlet needs every part; designs vary with the control needed for small and large storms.</figcaption>
</figure>

**Entering outlets in software.** Many programs treat the main pipe out of the structure as "Culvert A". Openings that
drain through Culvert A are entered as multi-stage ("yes"). Anything that bypasses it, such as an auxiliary spillway, is
not ("no"). Details are on [Storage routing](storage-routing.md#entering-the-outlet).

## Low-flow inlets

Low-flow inlets need extra care to keep them from clogging and, for ponds and wetlands, to draw water from below the
surface.

### Hooded outlets

A hood cast or fixed to the outside of the inlet structure forces water to come up from below the surface to reach the
orifice. This keeps floating trash and debris away from a small CPv orifice. The orifice elevation sets the normal pool.

- :material-snowflake: **Winter:** Because the hood draws from below the surface, it keeps working under a thin ice
  cover where a surface opening would freeze over. Keep the hood's lower edge well below the expected ice thickness.
  *(proposed addition)*

<figure markdown>
  ![Cross-section of an outlet structure at the edge of a pond. A box-shaped hood is fixed to the outside face of the structure over the orifice. An arrow shows water flowing down and up under the hood into the orifice, then down through the structure to the outlet pipe.](../assets/images/components/outlets/hooded-outlet.png){ loading=lazy }
  <figcaption>Figure 11.3-10. A debris hood. Water flows up under the hood to the orifice, leaving floating debris outside.</figcaption>
</figure>

### Water level control structures

A water level control structure draws water through a pipe from several feet below the normal pool. The water must rise
over removable stop logs before it leaves the practice or flows on to a multi-stage structure. These work best for
[stormwater wetlands](../detention/wetlands.md) and [wet ponds](../detention/wet-ponds.md):

- Remove stop logs to draw the pool down for maintenance.
- Add stop logs in steps to raise the pool slowly while bench and shoreline plants establish.
- :material-snowflake: **Winter:** Stop logs can freeze in place. Plan drawdowns and pool changes for the frost-free
  season, and do not count on adjusting the pool during a winter thaw. *(proposed addition)*

<figure markdown>
  ![Cross-section of a tall rectangular structure set in the ground with an inlet pipe on the left and an outlet pipe on the right. Stacked stop logs stand inside the structure between the pipes. Labels say adding or removing stop logs maintains or adjusts the permanent pool level, all logs may be removed to draw the pool down a few feet for maintenance, and the water level may be raised in increments during establishment of bench and shoreline vegetation.](../assets/images/components/outlets/water-level-control-structure.png){ loading=lazy }
  <figcaption>Figure 11.3-11. Water level control structure with stop logs.</figcaption>
</figure>

### Upturned risers

A pipe can draw water from below the surface and turn upward inside the multi-stage structure. The top of the pipe sets
the normal pool. A cap with an orifice can be added if a smaller opening is needed for flow control, and a bottom cap
gives maintenance access.

- :material-snowflake: **Winter:** In an open-top structure the end of an upturned pipe can freeze, so it stops working
  in cold weather (9.04).
- The pool level cannot easily be changed unless a separate valve-controlled pipe is added.

<figure markdown>
  ![Cross-section of a pond and outlet structure. A pipe runs from a riser inlet in the pond along the bottom to the outlet structure, where it turns upward. An arrow shows flow coming up through the upturned pipe and spilling over its top. A bottom cap on the pipe is labelled for maintenance access.](../assets/images/components/outlets/upturned-riser.png){ loading=lazy }
  <figcaption>Figure 11.3-12. Upturned riser. The top of the pipe sets the normal pool; a cap with an orifice can be added for flow control.</figcaption>
</figure>

### Protecting the subsurface line

- Anchor the intake line below the water surface with a concrete collar near the end of the pipe.
- Protect the opening with a rodent guard, to keep animals and debris out.
- Add a perforated riser as a second way for water to enter.

<figure markdown>
  ![Cross-section of a pond with an intake pipe on the bottom leading to a water level control structure and then an outlet structure. Labels point to a rodent guard on the pipe end, a concrete collar anchoring the pipe, and a perforated riser rising from the pipe as a second inlet.](../assets/images/components/outlets/subsurface-inlet-protections.png){ loading=lazy }
  <figcaption>Figure 11.3-13. Subsurface intake protection: rodent guard, concrete collar and a perforated riser as a secondary inlet.</figcaption>
</figure>

!!! note "Proposed addition (not in 9.04): salt and deep-water intakes"

    Water carrying road salt is denser than fresh water and can collect near the bottom of ponds and wetlands,
    especially in late winter and spring. A deep intake or bottom draw may then release the saltiest water first.
    Where chloride matters downstream, consider the intake depth together with the water quality and thermal goals,
    and reduce salt at the source. See [Winter operations and low-salt design](../planning/principles/winter.md).

## Trash racks and grates

Trash racks and safety grates are a critical part of an outlet. A poorly designed rack can let an outlet clog and fail
during a large storm. Racks and grates should:

- Keep debris away from the critical openings so they do not clog.
- Catch debris where it is easy to remove.
- Keep people and animals out of confined conveyance and outlet areas.
- Keep anyone from being drawn into the outlet, and let them climb to safety. See
  [Safety and access](../planning/principles/safety.md).

<figure markdown>
  ![Cross-section of a pond with a riser inlet and pipe leading to a concrete outlet structure in the embankment. Labels show option 1, an internal inclined grate inside the structure, and option 2, a domed trash rack on top of the structure.](../assets/images/components/outlets/trash-rack-options.png){ loading=lazy }
  <figcaption>Figure 11.3-14. Trash rack options on a riser structure: an inclined grate inside the structure, or a rack on top of it.</figcaption>
</figure>

### Rack design

- **Open area.** Make the total open area large enough that partial plugging does not restrict the outlet. A common
  rule of thumb is at least {{ v('trash_rack_open_area_ratio') }} times the area of the controlled orifice (ASCE,
  1992). Figure 11.3-15 gives an alternate method based on outlet size.
- **Location.** Make the rack surface as large as practical, and set it far enough from the outlet that it does not
  reduce the outlet's capacity. The outlet's control must not shift to the grate, and the grate must not raise the
  headwater above planned levels.
- **Inclined racks** work best for lower-stage outlets. Debris rides up the rack as the water rises, and it can be
  raked off from the top of the structure.
- **Slope.** Slope racks at pipe and conduit entrances about {{ v('cp_trash_rack_slope_range_h') }}, so trash slides up
  the rack. Use the flatter slope where the approach flow is slower.
- **Bar spacing.** Base it on the smallest opening protected: openings must be smaller than the downstream opening.
    - For small pipes, keep openings smaller than the pipe diameter. For larger pipes, openings no more than
      {{ v('cp_trash_rack_max_opening_in') }}.
    - Spacing under {{ v('cp_trash_rack_min_spacing_in') }} may clog with floating debris.
    - To keep mature fish in ponds and wetlands, avoid spacing over {{ v('cp_trash_rack_min_spacing_in') }}.
    - Where the public can reach the structure, avoid openings over {{ v('trash_rack_bar_spacing_max_in') }}, which can
      trap hands or feet.
    - In areas with more debris, such as woods, allow more open area.
- **Separate rack for a small orifice.** Give a small orifice its own rack, so the rack for the other outlets can be
  simpler and sturdier, with wider bar spacing.
- **Hinges.** Hinge racks (for example along the top) so they can be opened for cleaning. A rack bolted or set in
  concrete keeps crews from removing debris, and the outlet will eventually stop working as designed.
- **Collapsible racks** are an option where clogging is excessive or a person could be pinned. Debris can also be
  caught upstream of a culvert opening with posts set in the ground or a chain safety net (USBR, 1978; UDFCD, 1992).
- :material-snowflake: **Winter:** Ice and frozen debris can blind a rack. Use the blockage check below, and make sure
  water has a route past a blocked rack (a higher opening or the auxiliary spillway). *(proposed addition)*

### Head loss and open area

Check head loss through the rack assuming part of it is blocked, as a worst case. A working assumption of
{{ v('cp_trash_rack_blockage_pct') }} blockage is common. Two empirical equations are given for comparison.

**Kirschmer equation** (ASCE/WEF, 1992), for bar screens:

\[ H_g = K_{g1} \left( \frac{w}{x} \right)^{4/3} \left( \frac{V_u^2}{2g} \right) \sin\theta_g \]

| Symbol | Meaning |
| --- | --- |
| \(H_g\) | Head loss through the grate (ft) |
| \(K_{g1}\) | Bar shape factor: 2.42 sharp-edged rectangular; 1.83 rectangular with semicircular upstream face; 1.79 circular; 1.67 rectangular with semicircular upstream and downstream faces |
| \(w\) | Largest bar width facing the flow (in) |
| \(x\) | Clear spacing between bars (in) |
| \(V_u\) | Approach velocity (ft/s) |
| \(\theta_g\) | Angle of the grate from horizontal (degrees) |

**Fitted-curve equation** (Debo and Reese, 1995):

\[ H_g = K_{g2} \frac{V_u^2}{2g} \]

where \(A_r\) is the ratio of bar area to grate area and

| Bar shape | \(K_{g2}\) |
| --- | --- |
| Sharp-edged rectangular, length/thickness = 10 | \(0.00158 - 0.03217 A_r + 7.1789 A_r^2\) |
| Sharp-edged rectangular, length/thickness = 5 | \(-0.00731 + 0.69453 A_r + 7.0856 A_r^2\) |
| Round-edged rectangular, length/thickness = 10.9 | \(0.00101 + 0.02520 A_r + 6.0000 A_r^2\) |
| Circular | \(0.00866 + 0.13589 A_r + 6.0357 A_r^2\) |

**Alternate open-area method** (UDFCD, 2001). Figure 11.3-15 gives the ratio of rack open area \(A_t\) to outlet area
\(A_{ot}\) from the outlet diameter or smallest dimension \(D\) (in):

\[ \frac{A_t}{A_{ot}} = 77\, e^{-0.124 D} \]

for outlets up to 24 in, and {{ v('cp_trash_rack_ratio_large_outlet') }} for larger outlets.

<figure markdown>
  ![Semi-log chart. The vertical axis is the ratio of trash rack open area to total outlet area, from 1 to 1000. The horizontal axis is outlet diameter or minimum dimension in inches, from 0 to 24 and then a break to 100. A red line falls from about 77 at 0 inches to about 4 at 24 inches, then stays level at 4 out to 100 inches. The line is labelled At/Aot = 77 e to the minus 0.124 D.](../assets/images/components/outlets/trash-rack-open-area-chart.png){ loading=lazy }
  <figcaption>Figure 11.3-15. Minimum trash rack open area by outlet size. Source: Urban Drainage and Flood Control District (now Mile High Flood District), 2001.</figcaption>
</figure>

## Auxiliary spillways

An auxiliary (emergency) spillway gives a controlled overflow when flow exceeds the practice's largest design storm, or
when the outlet is clogged or damaged. It is an open channel, usually trapezoidal, with an inlet channel, a control
section and an exit channel. It must pass its design flow without erosive velocities and without overtopping the dam
crest.

**Design storm.** For the smaller detention basins covered by this manual, 9.04 sets the minimum as passing the
{{ v('aux_spillway_design_storm_yr') }} flood without overtopping the crest of the dam. It also describes the spillway
as passing "events greater than the 100-year flood". Other chapters differ; see the open issue below and
[Embankments, spillways and dam safety](embankments.md). Basins large enough to need DNR review of the dam may need
more extensive study.

**General criteria**

- Operates only for floods larger than the primary spillway's design flood.
- Velocities non-erosive, about {{ v('nonerosive_velocity_fps') }}, or the spillway is armored (turf reinforcement
  mats, articulated concrete blocks or mats, or similar).
- Not built on fill, where feasible; fill erodes more easily when overtopped. If it must be on fill, use a ramp
  spillway design.
- Generally near one end of the dam.
- Smooth horizontal and vertical transitions and alignment; approach and exit channels on a consistent grade without
  abrupt bends.
- Outlet a safe distance from the downstream toe of the embankment. Consider surface protection and energy
  dissipation at the outlet (see [Outfalls and energy dissipation](outfalls.md)).
- Side slopes no steeper than {{ v('cp_aux_spillway_side_slope_h') }}.
- :material-snowflake: **Winter:** Rain on frozen ground or snowmelt can fill a basin while low outlets are iced, so
  the auxiliary spillway may operate in smaller events than it was designed for. Keep it clear of snow storage piles
  and keep its armoring or vegetation in good condition going into spring. *(proposed addition)*

**Earthen auxiliary spillways**

- Bottom width at least {{ v('cp_aux_spillway_bottom_width_min_ft') }}.
- Crest at least {{ v('cp_aux_spillway_depth_major_ft') }} below the dam crest for major structures, and at least
  {{ v('aux_spillway_below_crest_ft') }} for other structures.
- For major structures, a level profile through the crest control section at least
  {{ v('cp_aux_spillway_level_section_ft') }} long.
- Channel slope between {{ v('cp_aux_spillway_channel_slope_pct') }}.

The most common type is a broad-crested weir cut through original ground next to the embankment, trapezoidal for ease
of construction (Figure 11.3-16).

<figure markdown>
  ![Three line drawings of an excavated emergency spillway. a, plan view: an approach channel curves around the end of the embankment into a hatched level crest and control section, then a straight exit section; a note says the control section need not line up with the dam centerline. b, profile along the centerline: the approach channel rises at a minimum 2 percent to a level section of 3 meters (10 feet) or more, then the exit section drops; stage Hp and critical depth dc are marked. c, cross-section at the control section: a trapezoid of bottom width b and top width T with 2 to 1 side slopes, depth d and 2d on each side.](../assets/images/components/outlets/auxiliary-spillway-schematic.png){ loading=lazy }
  <figcaption>Figure 11.3-16. Excavated auxiliary spillway: plan, profile and control section. Source: FHWA HEC-22 (2009), as printed in 9.04.</figcaption>
</figure>

**Flow and velocity.** Compute flow with the [broad-crested weir equation](#broad-crested-weirs). Check velocity as
the flow divided by the flow area, roughly the crest width times the flow depth. NRCS manuals give spillway guidance
for different soils and vegetation: choose the vegetal retardance class from the vegetation, then the bottom width
from the retardance and the design flow. For erosion protection in the first year, assume minimum retardance.

**Dam safety permits.** A DNR permit may be needed to build, modify, draw down or remove a dam. The thresholds are in
567 Iowa Administrative Code 71.3 and depend mainly on dam height and storage. They are covered once on
[Embankments, spillways and dam safety](embankments.md). Nothing in this manual waives any State of Iowa dam safety
or permitting requirement.

??? info "Dam permit thresholds as printed in 9.04 (2021). Check the current rule."

    9.04 quotes the DNR dam safety web page. A permit is required for:

    - **Rural areas:** a dam 5 ft or higher storing more than 50 ac-ft (25 ac-ft with no emergency spillway) at the
      top of dam; a dam 5 ft or higher with more than 18 ac-ft of permanent storage; any dam across a stream draining
      more than 10 square miles; a dam within 1 mile of a city, 10 ft or higher, storing 10 ac-ft or more, whose
      discharge flows through the city.
    - **Urban areas:** any dam over the thresholds in 71.3(1) "a", "b" or "d".
    - **Low head dams:** on a stream draining 2 square miles or more (urban) or 10 square miles or more (rural).
    - **Modifications** beyond ordinary maintenance, including changes to spillway height or dimensions or to
      operating procedures, for dams over these thresholds.

    Details: DNR Technical Bulletin 16 and the
    [DNR dam safety program](https://www.iowadnr.gov/Environmental-Protection/Land-Quality/Dam-Safety).

## Construction

General construction requirements are on [Construction and protection](../planning/principles/construction.md).
Items specific to outlets:

- Compact soil well along the outside of pipes entering structures. A bentonite application may be needed to seal off
  seepage along the pipe.
- Place control orifices where crews can reach them, such as a drilled cap inside the outlet structure.
- Install the structure, grates and orifices at the planned sizes and elevations. Record as-built elevations of every
  stage: they must match the stage-discharge table in the [stormwater management plan](../plans/stormwater-management-plan.md).
  *(proposed addition: as-built check)*
- Aggregate around a perforated riser must be clean and larger than the riser openings.

## Operation and maintenance

General guidance is on [Maintenance and ownership](../planning/principles/maintenance.md).

| Activity | Schedule |
| --- | --- |
| Remove debris from trash racks and grates; rake inclined racks from the top of the structure. | After significant storms and at routine inspections. *(schedule proposed; 9.04 gives none)* |
| Open hinged racks and clean around orifices, drilled caps and riser holes. | At routine inspections, and whenever water stays high after a storm. |
| Check perforated riser holes and the stone around them for clogging. | At routine inspections. |
| Use stop logs to draw the pool down for maintenance, or raise it in steps during plant establishment. | As needed. |
| Check rodent guards, concrete collars and hoods. | At routine inspections. |
| Check the auxiliary spillway for erosion, woody growth and blockages. | At routine inspections and after large storms. |
| :material-snowflake: **Late fall:** clear leaves from racks, grates and orifices; check that drilled caps and risers drain; adjust stop logs before freeze-up. *(proposed addition)* | Before the first hard freeze. |
| :material-snowflake: **Winter:** check for ice blocking small orifices, upturned risers and grates after thaws and rain on snow; keep snow piles out of the spillway and away from the outlet. *(proposed addition)* | After thaws and winter storms. |
| :material-snowflake: **Spring:** inspect the whole outlet after snowmelt; remove sand and debris washed in over winter. *(proposed addition)* | Right after snowmelt. |

## Cost

9.04 has no cost information. Cost data is planned; see [Cost and life-cycle](../planning/principles/cost.md).

## Design checklist

9.04 does not tag its criteria with [emphasis levels](../about/emphasis-levels.md). Use this list to review plans.

**Stage-discharge**

- [ ] Every outlet stage is shown with its type, size and elevation, and these match the plans and the model.
- [ ] Orifice head measured to the center of the opening (free outfall) or to the tailwater (submerged).
- [ ] Coefficients stated: orifice {{ v('orifice_cd') }} (square edge) or {{ v('cp_orifice_cd_ragged') }} (ragged); rectangular weir {{ v('weir_c_rectangular') }}; broad-crested weir from Table 11.3-2 or {{ v('weir_c_broad_crested') }} minimum.
- [ ] Standpipes and inlet boxes checked as both weir and orifice; pipes not flowing full checked as both pipe and weir.
- [ ] Perforated riser used only for \(h < h_s\); riser passes at least {{ v('cp_perf_riser_capacity_factor') }} the downstream orifice flow.
- [ ] Stages that drain through the primary spillway entered as multi-stage; overflows that bypass it entered separately.

**Clogging and access**

- [ ] Orifices smaller than {{ v('drilled_cap_threshold_in') }} use a drilled cap or perforated riser (or meet the local minimum; see C-023).
- [ ] Every upstream inlet or grate opening is smaller than the CPv orifice.
- [ ] Trash rack open area at least {{ v('trash_rack_open_area_ratio') }} times the controlled orifice, or per Figure 11.3-15; head loss checked with {{ v('cp_trash_rack_blockage_pct') }} blockage.
- [ ] Bar spacing smaller than the opening protected; no openings over {{ v('trash_rack_bar_spacing_max_in') }} where the public has access.
- [ ] Racks hinged or removable; control orifices reachable for cleaning.

**Overflow**

- [ ] Auxiliary spillway passes the {{ v('aux_spillway_design_storm_yr') }} storm without overtopping the dam crest (or the local requirement).
- [ ] Spillway velocity non-erosive (about {{ v('nonerosive_velocity_fps') }}) or armored; not on fill where feasible; side slopes {{ v('cp_aux_spillway_side_slope_h') }} or flatter.
- [ ] Dam safety permit need checked.

**Winter** *(proposed addition)*

- [ ] Low-flow intakes and hoods sit below the expected ice; no upturned riser in an open-top structure unless freezing is acceptable.
- [ ] A route past a blocked rack or iced low outlet exists.
- [ ] No snow storage in the auxiliary spillway or over the outlet structure.

??? info "What changed from 9.04"

    - Equations retyped from images; symbols defined next to each equation.
    - Equation numbering and cross-references fixed (see the correction below); misplaced side note about site versus
      regional management (9.04 p. 8) removed, since it belongs on the [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) page.
    - Dam permit thresholds moved into a collapsed box, with the rule linked, so the page does not drift from DNR's
      current text (C-067).
    - The multi-stage outlet figure also appears in 9.03 and the detention chapters. It is shown once, here.

!!! warning "Correction: cross-references in 9.04"

    9.04 cites several items by the wrong number. On this page they are replaced by links:

    - "Equation C3-S12-2" (standpipes) is the weir equation, 9.04 Equation 9.04-3.5. The text also calls it
      "Equation 9.04-3-1", and the proportional-weir shape equation is also numbered 9.04-3.5.
    - "Figure 9.01-2-3" (orifices) should be Figure 9.04-2.3.
    - The standpipe text says the orifice equation is "Equation 9.04-2.1". That is the perforated riser equation; the
      orifice equation is 9.04-2.2.
    - The McEnroe equation is said to refer to "Figure 9.04-2-2"; the variables are defined in Figure 9.04-2-1.

## References

- Akan, A. O. *Urban Stormwater Hydrology: A Guide to Engineering Calculations.* CRC Press, 1993.
- ASCE and WEF. *Design and Construction of Urban Stormwater Management Systems.* ASCE Manual of Practice 77 / WEF
  MOP FD-20, 1992.
- Brater, E. F., and H. W. King. *Handbook of Hydraulics,* 6th ed. McGraw-Hill, 1976.
- Debo, T. N., and A. J. Reese. *Municipal Stormwater Management.* Lewis Publishers, 1995.
- Federal Highway Administration. *Urban Drainage Design Manual,* Hydraulic Engineering Circular No. 22, 3rd ed.,
  2009 (revised 2013).
- Iowa Department of Natural Resources. Dam safety program and Technical Bulletin 16. 567 Iowa Administrative Code
  71.3.
- McEnroe, B. M., J. M. Steichen, and R. M. Schweiger. *Hydraulics of Perforated Riser Inlets for Underground-Outlet
  Terraces.* Transactions of the ASAE 31(4), 1988.
- Sandvik, A. "Proportional Weirs for Stormwater Pond Outlets." *Civil Engineering,* ASCE, March 1985.
- U.S. Bureau of Reclamation. *Water Measurement Manual,* 3rd ed., 1997.
- Urban Drainage and Flood Control District (now Mile High Flood District). *Urban Storm Drainage Criteria Manual,*
  Volume 2, 2001.
