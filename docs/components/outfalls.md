---
title: Outfalls and energy dissipation
description: Where and how to discharge from a detention practice, velocity checks, riprap aprons sized with HEC-14, level spreaders and stilling basins.
---

# Outfalls and energy dissipation

The outfall is where water leaves a practice: the end of the outlet pipe, or the downstream end of a spillway. A
poorly placed or unprotected outfall erodes the ground below it, undercuts the pipe and can start gullies or bank
failures that move upstream toward the practice. This page states once the outfall rules shared by
[dry detention](../detention/dry-detention.md), [wet ponds](../detention/wet-ponds.md),
[stormwater wetlands](../detention/wetlands.md) and [underground detention](../detention/underground.md), and adds the
riprap apron method from the Engineering Technical Documents (file 7414).

<figure markdown>
  ![Photo of an eroded outfall: a deep, steep-sided gully cut into grassy ground below a pipe end, with the pipe and a grate exposed at the bottom.](../assets/images/components/outfalls/unstable-outfall.jpg){ loading=lazy }
  <figcaption>Figure 11.10-1. An unstable outfall. Erosion below the pipe has cut a deep gully (9.09).</figcaption>
</figure>

## Outfall location

Place outfalls in stable locations, with adequate protection from erosion. <span class="em em-essential">Essential</span>
Options are:

- a pipe outfall to the ground surface, to a swale, or to a [level spreader](#level-spreaders);
- a connection to a storm sewer or culvert;
- an outfall to a waterway such as a stream or river.

(9.08 and 9.09 tag the whole list Essential. 9.10 and 9.11 tag only the waterway option, as Target. The location rule
is treated as Essential here.)

**Outfalls to streams**

- Look carefully for signs of bank erosion and stream migration. See
  [Siting near streams and flood plains](embankments.md#siting-near-streams-and-flood-plains).
- Avoid the outside bend of a stream, where shear stress is highest.
- Set the outfall as close to the stream's normal flow elevation as possible, to reduce surface erosion and
  downcutting below the outlet.
- Protect the ground below and around the pipe with revetment stone (riprap) or equivalent protection.
- Work in flood plains and along streambanks may need state and federal permits. Discuss the project with the Iowa DNR
  and the U.S. Army Corps of Engineers early.

## Velocity check and protection

- Place revetment or other erosion protection at pipe outlets. Check the expected velocity at outfalls (and over
  spillways) during the 100-year, 24-hour storm. <span class="em em-essential">Essential</span>
- **Velocity:** from continuity, V = Q / A, using the routed 100-year outflow and the pipe flow area (or the crest
  width times the flow depth on a spillway).
- **Into a storm sewer or culvert:** higher pipe velocities are acceptable (for example, 15.0 fps in the 9.08 example
  and 14.3 fps in 9.09).
- **To the ground surface or a channel:** the velocity should not exceed {{ v('outfall_velocity_surface_max_fps') }}.
  Some Iowa jurisdictions have more specific outlet velocity rules. The sources differ on what velocity is
  non-erosive (C-026).
- **If the velocity is too high:**
    - Enlarge the outlet pipe, keeping the release rates by putting an orifice plate or other restriction on the
      enlarged pipe at the outlet structure, or by changing pipe size at a manhole downstream. Re-run the routing to
      confirm the allowable release rates are still met.
    - Or build an energy dissipator below the outfall, such as a [riprap apron](#riprap-aprons) or a stilling basin.
      Some dissipators (for example stilling basins) need the expected tailwater elevation, such as the stream level.
- Use FHWA HEC-14, *Hydraulic Design of Energy Dissipators for Culverts and Channels*, or Iowa SUDAS Section 7E-10
  (Rip Rap) to select the size, length, width and depth of outfall protection.

## Riprap aprons

The HEC-14 Chapter 10 riprap apron procedure suits the outlets of most storm sewer pipes; it is recommended for pipes
{{ v('dx_riprap_apron_max_pipe_in') }} in diameter or smaller (7414).

**Stone size** (HEC-14 Equation 10.4), for tailwater between 0.4D and 1.0D. If the tailwater depth is unknown, use
TW = {{ v('dx_riprap_tw_default_ratio', 'value') }}D.

\[D_{50} = 0.2\,D\left(\frac{Q}{\sqrt{g}\,D^{2.5}}\right)^{4/3}\left(\frac{D}{TW}\right)\]

where D50 = median stone size (ft); Q = design discharge (cfs); D = pipe diameter or culvert rise (ft);
TW = tailwater depth (ft); g = 32.2 ft/s².

!!! warning "Correction"

    The Engineering Technical Documents (7414) print this equation with **W** in the numerator, where it should be the
    design discharge **Q** (Q is defined but never used). The equation above uses Q, as in HEC-14. 7414 also misspells
    the procedure as "RIRAP APRON".

**Apron class.** Use the class whose D50 is at least the calculated value. It sets the apron length and depth
(HEC-14 Table 10.1, as reproduced in 7414):

| Class | Iowa DOT gradation | D50 | Apron length | Apron depth |
| --- | --- | --- | --- | --- |
| 1 | Class D or E | 5 in | 4D | 3.5 D50 |
| 2 | Class D or E | 6 in | 4D | 3.3 D50 |
| 3 | Class B | 10 in | 5D | 2.4 D50 |
| 4 | Special specification | 14 in | 6D | 2.2 D50 |
| 5 | Special specification | 20 in | 7D | 2.0 D50 |
| 6 | Special specification | 22 in | 8D | 2.0 D50 |

D = culvert rise. Classes 4 to 6 are beyond standard Iowa DOT gradations and need a special material specification.
Shape the apron to HEC-14 Figure 10.4 (below).

<figure markdown>
  ![FHWA standard detail of placed riprap at culvert outlets: plan views and sections of a flared riprap apron at a culvert with and without an end section, showing the apron length L, width 3D at the pipe widening downstream, apron depth, geotextile under the stone and the original ground line.](../assets/images/components/outfalls/riprap-apron-hec14.png){ loading=lazy }
  <figcaption>Figure 11.10-2. Placed riprap at culvert outlets (HEC-14 Figure 10.4, FHWA detail). The small table and dimensions on this detail are metric and differ from the class table above; use the class table for length and depth.</figcaption>
</figure>

??? example "Worked example: 12 in outlet pipe from underground detention *(proposed addition)*"

    The [underground detention](../detention/underground.md) example releases 6.6 cfs in the 100-year storm through a
    12 in pipe (velocity 8.4 fps). Suppose it discharges to the ground surface with unknown tailwater.

    | Input | Value |
    | --- | --- |
    | Q | 6.6 cfs |
    | D | 1.0 ft |
    | TW (unknown, so {{ v('dx_riprap_tw_default_ratio', 'value') }}D) | 0.4 ft |

    \[D_{50} = 0.2 \times 1.0 \left(\frac{6.6}{\sqrt{32.2} \times 1.0^{2.5}}\right)^{4/3} \left(\frac{1.0}{0.4}\right) = 0.2 \times 1.223 \times 2.5 = 0.61 \text{ ft} = 7.3 \text{ in}\]

    Class 2 (6 in) is too small, so use **Class 3** (D50 10 in, Iowa DOT Class B): apron length 5D = 5 ft, depth
    2.4 × 10 in = 24 in.

    This example is not in the source sections; it applies the 7414 method to the 9.13 example numbers.

## Level spreaders

A level spreader turns concentrated pipe flow into shallow sheet flow across a level lip, so it can cross a vegetated
area without eroding it. It is one of the outfall options in 9.08 to 9.11. Design guidance for level spreaders ahead of
filter strips (including the flow rate per foot of spreader) is on [Filter strips](../pretreatment/filter-strips.md).

<figure markdown>
  ![Concrete level spreader beside a pipe outlet: a long, level concrete wall with slotted openings along its base, with a band of riprap stone along the outflow side and native grasses beyond.](../assets/images/components/outfalls/level-spreader-minneapolis.jpg){ loading=lazy }
  <figcaption>Figure 11.10-3. Level spreader outlet structure at Heritage Park, Minneapolis, Minnesota. Photo courtesy of the Mississippi Watershed Management Organization (mwmo.org), as printed in 9.09.</figcaption>
</figure>

<figure markdown>
  ![A pipe discharges into a shallow grassed basin behind a long, level concrete strip. A red arrow labeled flow direction shows water spreading over the strip onto the lawn beyond.](../assets/images/components/outfalls/level-spreader-concrete-ncsu.jpg){ loading=lazy }
  <figcaption>Figure 11.10-4. Concrete level spreader with a grass basin on the upstream side. Flow enters from a pipe running parallel to the spreader, fills the basin and flows evenly across the level concrete strip. Photo courtesy of NC State University, "Urban Waterways: Level Spreader Update", as printed in 9.09.</figcaption>
</figure>

## Safety

- Pipe outfalls taller than {{ v('sh_outfall_rail_height_in') }} may need a fence or railing to reduce fall risk.
  <span class="em em-essential">Essential</span>
- Large pipe outfalls that people could enter may need a grate. See [Safety and access](../planning/principles/safety.md).
- :material-snowflake: **Winter:** Ice can build up at surface outfalls that carry base flow or meltwater, blocking the
  pipe end or spreading ice onto nearby walks and trails. Keep outfalls away from paths where icing would be a hazard,
  and check pipe ends for ice blockage after thaws. *(proposed addition)*

## Inspection and maintenance

- Inspect outfalls at least annually and after rains of {{ v('sh_inspect_rain_trigger_in') }} or more. Look for erosion
  below the outlet, undercutting, displaced or missing stone, seepage, and tunneling along the pipe.
- Repair undercut or eroded areas when observed. Clear debris from pipe ends and level spreader lips.
- Record outfall flowline elevations and the protection actually installed in the as-built records.

## Design checklist

**Essential**

- [ ] Outfall in a stable location with erosion protection (surface, swale, level spreader, storm sewer or stream).
- [ ] 100-year outfall velocity checked (V = Q / A); protection provided or pipe enlarged, with release rates re-checked.
- [ ] Railing or fence considered at pipe outfalls taller than {{ v('sh_outfall_rail_height_in') }}.

**Also check** (untagged in the sources)

- [ ] Surface discharge velocity no more than {{ v('outfall_velocity_surface_max_fps') }}, or an energy dissipator provided.
- [ ] Stream outfalls not on an outside bend, set near the normal flow elevation, clear of migration and incision.
- [ ] Riprap aprons sized with HEC-14 Eq. 10.4 (Q, not W), with class, length and depth from the class table; tailwater assumed {{ v('dx_riprap_tw_default_ratio', 'value') }}D if unknown.
- [ ] Permits checked for work in flood plains and streambanks.

**Winter** *(proposed addition)*

- [ ] Surface outfalls placed where ice buildup will not affect walks or trails.

## References

- Federal Highway Administration. *Hydraulic Design of Energy Dissipators for Culverts and Channels*, Hydraulic
  Engineering Circular No. 14, Third Edition. July 2006. (Check for a newer FHWA edition.)
- Iowa Statewide Urban Design and Specifications (SUDAS). *Design Manual*, Section 7E-10, Rip Rap.
- Iowa Department of Natural Resources. *Post-Construction Stormwater Engineering Technical Standards* (Engineering
  Technical Documents, file 7414), Outlet Revetment Protection.
- North Carolina State University. "Urban Waterways: Level Spreader Update."
- Iowa Stormwater Management Manual sections 9.08 (2021), 9.09, 9.10, 9.11 (2019) and 9.13 (2024).
