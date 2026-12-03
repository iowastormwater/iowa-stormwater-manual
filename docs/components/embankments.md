---
title: Embankments, spillways and dam safety
description: Embankment (dam) construction, crest and freeboard, auxiliary spillways, seepage control along outlet pipes, siting near streams, and when a DNR dam permit is needed.
---

# Embankments, spillways and dam safety

Most surface detention practices ([dry detention](../detention/dry-detention.md),
[wet ponds](../detention/wet-ponds.md) and [stormwater wetlands](../detention/wetlands.md)) hold water behind an
embankment (a small dam), an excavation, or both. This page states once the rules for the embankment, its auxiliary
(emergency) spillway, seepage control where pipes pass through it, siting near streams, and the state dam permit check.
Practice pages link here instead of repeating them.

The rules come from the near-identical text in 9.08 (2021), 9.09, 9.10 and 9.11 (2019), plus the auxiliary spillway
and regulatory parts of 9.04 (2021). Where the sources differ, this page says so.

!!! warning "Dam safety rules always apply"

    All embankments and spillways must be designed to State of Iowa dam safety guidelines, as applicable.
    <span class="em em-essential">Essential</span> Nothing in the manual waives any dam safety or permitting
    requirement of the State of Iowa (9.04).

## Embankment construction

- **Materials.** Build the embankment of suitable, less permeable fill, typically clay. Where the basin is
  excavated, place key trench (core) material through the excavated areas to stop seepage through or under the
  embankment. <span class="em em-essential">Essential</span>
- **Height.** Unless the practice is off-line (larger flows bypass it), make the embankment high enough to contain the
  100-year, 24-hour storm with at least {{ v('dam_freeboard_ft') }} of freeboard between the 100-year high water and
  the top of the dam. <span class="em em-essential">Essential</span> Local jurisdictions or the DNR may require more
  freeboard.
- **Crest and auxiliary spillway.** Set the dam crest at least {{ v('aux_spillway_below_crest_ft') }} above the crest
  of the auxiliary spillway. <span class="em em-essential">Essential</span>
- **Crest width.** At least {{ v('dam_crest_width_ft') }} wide everywhere. For small dry basins that can be reached
  entirely from an adjacent paved surface, {{ v('dx_dam_crest_width_small_ft') }} is allowed (9.09, 9.10).
- **Crest crown.** Rise {{ v('dx_dam_crest_crown_ft') }} from the outside edge to the center of the crest, so it
  sheds water.
- **Side slopes.** No steeper than {{ v('embankment_slope_max_h', 'value') }}:1; {{ v('dx_embankment_slope_pref_h', 'value') }}:1
  preferred (easier to mow and safer).
- **Vegetation.** Do not plant woody vegetation on the embankment, or let it grow within
  {{ v('no_woody_veg_from_toe_ft') }} of the toe of the embankment or the principal and auxiliary spillway structures.
  Roots damage the embankment and create seepage paths.
- **Even when the 100-year storm is not managed**, route it to show the high water stays at least
  {{ v('dam_freeboard_ft') }} below the dam crest (not counting the auxiliary spillway), either by bypassing large
  flows (off-line) or by flow over the auxiliary spillway (9.08).

<figure markdown>
  ![Cross-section of an embankment with a 10-foot crest, side slopes of 3:1 maximum (4:1 preferred), a 0.1-foot rise from the edge to the center of the crest, and at least 1.0 foot of freeboard between the dam crest and the 100-year high water level.](../assets/images/components/embankments/dam-crest-parameters.png){ loading=lazy }
  <figcaption>Figure 11.9-1. Dam crest parameters: {{ v('dam_crest_width_ft') }} crest, {{ v('dx_dam_crest_crown_ft') }} crown, side slopes {{ v('embankment_slope_max_h', 'value') }}:1 maximum ({{ v('dx_embankment_slope_pref_h', 'value') }}:1 preferred), and at least {{ v('dam_freeboard_ft') }} of freeboard above the 100-year high water.</figcaption>
</figure>

## Auxiliary spillways

An auxiliary (emergency) spillway gives a controlled overflow path for storms larger than the outlet's design storm,
or for when the outlet is blocked by debris or damaged. It is usually an open channel, trapezoidal in section, with an
inlet channel, a level control section and an exit channel.

### Location and layout

- Place the auxiliary spillway at one end of the dam (on the downstream side of the basin), preferably in original
  ground ("cut"), not on fill. <span class="em em-essential">Essential</span> Fill erodes more easily when overtopped.
  If it must be on fill, use a ramp spillway design (9.04).
- Keep the crest level along the centerline of the dam, so flow spreads over the longest possible width.
  <span class="em em-essential">Essential</span>
- Protect the spillway from erosion, based on the expected velocities and how often it overflows.
  <span class="em em-essential">Essential</span> If it overflows in the {{ v('dx_spillway_armor_storm_yr') }} storm or
  more often, use turf reinforcement mat, articulated concrete block or similar armoring (9.08).
- Direct the spillway to a place where downstream properties, buildings and infrastructure will not be harmed.
  <span class="em em-essential">Essential</span>
- Surface water flowage easements may be needed to keep buildings, fences and other obstructions out of the overflow
  path across downstream property. <span class="em em-essential">Essential</span>
- Use smooth horizontal and vertical transitions, with no abrupt bends in the approach or exit channels. Place the
  outlet a safe distance from the downstream toe of the embankment, and consider surface protection and energy
  dissipation at the outlet (9.04).

<figure markdown>
  ![Cross-section along a dam showing the auxiliary spillway as a notch at least 1.5 feet below the dam crest.](../assets/images/components/embankments/auxiliary-spillway-parameters.png){ loading=lazy }
  <figcaption>Figure 11.9-2. The auxiliary spillway crest is at least {{ v('aux_spillway_below_crest_ft') }} below the dam crest.</figcaption>
</figure>

<figure markdown>
  ![Section through an auxiliary spillway cut into a dam, labeled: auxiliary spillway width; spillway should be located in cut rather than fill zones; side slope 4:1 preferred (3:1 maximum); spillway elevation at least 1.5 feet below the crest of the dam.](../assets/images/components/embankments/auxiliary-spillway-details.png){ loading=lazy }
  <figcaption>Figure 11.9-3. Auxiliary spillway details (from 9.08): in cut rather than fill, side slopes {{ v('dx_embankment_slope_pref_h', 'value') }}:1 preferred ({{ v('embankment_slope_max_h', 'value') }}:1 maximum), crest at least {{ v('aux_spillway_below_crest_ft') }} below the dam crest.</figcaption>
</figure>

### Design storm and capacity

- The auxiliary spillway should operate only in storms larger than the principal spillway's design storm (typically
  larger than the 100-year storm).
- For the smaller basins this manual covers, design it to pass the {{ v('aux_spillway_design_storm_yr') }} storm
  without overtopping the dam crest (9.04; 9.12 for retrofits). Basins large enough to need DNR review may need more
  study to show they meet state dam safety rules.
- The spillway **may** be set below the 100-year high water if the flow over it is included in the routing and the
  total discharge (pipe plus spillway) does not exceed the allowable release rates (9.08). Long spillway weirs give
  little flow control, so local release rate limits can be hard to meet once a spillway overflows.
- **Velocity.** Keep flow velocities non-erosive, about {{ v('nonerosive_velocity_fps') }} on vegetated spillways, or
  reinforce the spillway (9.04). 9.08 allows up to {{ v('dx_spillway_velocity_max_fps') }} up to the 100-year storm,
  with armoring where overflow is frequent (see C-026 in the [contradictions register](../reference/contradictions.md)).
- **Flow and velocity calculations.** Treat the spillway crest as a broad-crested weir (coefficient about
  {{ v('weir_c_broad_crested', 'value') }} as a low value; see [Outlet structures](outlets.md) and
  [Hydraulics basics](hydraulics.md)). Velocity V = Q / A, where A is roughly the crest width times the flow depth.
  NRCS methods for vegetated spillways use a retardance class for the vegetation; for erosion protection in the first
  year, assume minimum retardance.

### Earthen spillway dimensions (9.04)

| Item | Criterion |
| --- | --- |
| Bottom width | At least {{ v('dx_aux_spillway_bottom_width_ft') }} |
| Crest below dam crest, non-major structures | At least {{ v('aux_spillway_below_crest_ft') }} |
| Crest below dam crest, major structures | At least {{ v('dx_aux_spillway_below_crest_major_ft') }} |
| Level control section, major structures | At least {{ v('dx_aux_spillway_level_length_ft') }} long |
| Channel slope | {{ v('dx_aux_spillway_channel_slope_pct') }} |
| Side slopes | No steeper than {{ v('embankment_slope_max_h', 'value') }}:1 ({{ v('dx_embankment_slope_pref_h', 'value') }}:1 preferred in 9.08) |

9.04 does not define a "major" structure. *(Question for the committee.)*

- :material-snowflake: **Winter:** Snowmelt and rain on frozen ground can produce large runoff volumes while the
  principal outlet is partly blocked by ice. This is one of the "outlet not working as designed" cases the auxiliary
  spillway exists for. Keep the spillway free of plowed snow piles, fences and stored material, and check armoring for
  frost heave each spring. *(proposed addition)*

## Seepage control along pipes

Water can seep along pipes that pass through an embankment. Seepage can keep a pond or wetland from holding its
pool, and in extreme cases it erodes soil along the pipe and can breach the dam. Pipe conduits through embankments
must include seepage control. <span class="em em-essential">Essential</span>

- **Do not rely on seepage collars.** They were used in the past but have proven ineffective in many situations.
- Options from the FEMA technical manual include:
    - **Filter diaphragms or chimney filters** to control internal seepage and erosion in the embankment.
    - **Concrete cradles** under circular pipes, to avoid poorly compacted soil along the underside of the pipe.
    - **Waterstop materials** at pipe joints.
- Design dams and outlet conduits to these standards, or their updated versions:
    - FEMA, *Technical Manual: Conduits through Embankment Dams* (September 2005), the most recent guidance on outlet
      conduits.
    - Iowa DNR, *Technical Bulletin No. 16: Design Criteria and Guidelines for Iowa Dams* (December 1990).
- During construction, the owner's representative should directly observe seepage protection devices and features
  as they are built, and confirm compaction around structures and pipes (see
  [Construction and protection](../planning/principles/construction.md)).

## Dam safety permits

The design and construction of stormwater ponds and wetlands must follow the current Iowa DNR Technical Bulletin 16
and the dam safety rules. A DNR permit may be needed to build a dam, modify one, draw down its water level, or remove
it. The thresholds are in 567 Iowa Administrative Code 71.3 and DNR Form 542-1014 ("Do I Need a Flood Plain Permit?
Earth Embankment Dams"). Check the DNR website for the current version.

**Height** is measured from the top of the dam to the lowest point at the downstream toe (typically the streambed).
Storage is measured at the top-of-dam elevation. You need the dam height and the stage-storage table (above and below
any permanent pool) to do this check.

A permit is needed for (as quoted in 9.04 and 9.08):

| Test | Rural areas | Urban areas |
| --- | --- | --- |
| **(a) Total storage:** permanent plus temporary storage over {{ v('dx_dam_permit_total_storage_acft') }} (over {{ v('dx_dam_permit_total_storage_no_spillway_acft') }} with no emergency spillway) **and** height of {{ v('dx_dam_permit_height_ft') }} or more | Applies | Applies |
| **(b) Permanent storage:** over {{ v('dx_dam_permit_permanent_storage_acft') }} **and** height of {{ v('dx_dam_permit_height_ft') }} or more | Applies | Applies |
| **(c) Drainage area:** any dam across a stream draining more than {{ v('dx_dam_permit_drainage_sqmi') }} | Applies | Does not apply |
| **(d) Near a city:** within {{ v('dx_dam_permit_city_distance_mi') }} of an incorporated city, **and** height of {{ v('dx_dam_permit_city_height_ft') }} or more, **and** storage of {{ v('dx_dam_permit_city_storage_acft') }} or more, **and** discharge flows through the city | Applies | Applies |
| **Low head dams** | On streams draining {{ v('dx_dam_permit_drainage_sqmi') }} or more | On streams draining {{ v('dx_low_head_dam_urban_sqmi') }} or more |
| **Modifications** | Any change beyond ordinary maintenance, or any change in operation (for example, spillway height or dimensions), if the dam exceeds the thresholds above | Same |

All conditions joined by "and" must be met for a test to require a permit. Even where no permit is needed, it is often
worth confirming with DNR staff.

??? example "Example screening (from the 9.08 design example)"

    An 80 ac urban watershed drains to a wetland that is mostly excavated. The dam is under 5 ft high. Total storage
    is 1,828,000 cf (42.0 ac-ft) and permanent storage 319,000 cf (7.3 ac-ft).

    - (a) 42.0 ac-ft is under 50 ac-ft, and the height is under 5 ft: no permit.
    - (b) 7.3 ac-ft is under 18 ac-ft, and the height is under 5 ft: no permit.
    - (c) Does not apply in urban areas (and 80 ac is far below 10 sq mi).
    - (d) Storage is over 10 ac-ft and discharge flows through the city, but the dam is under 10 ft high: no permit.

    No permit is needed. A taller dam or more storage could meet all parts of (a) or (d).

!!! warning "Correction"

    - 9.08 says to "see Chapter 7" for dam safety; that refers to the old chapter numbering. This page now holds that
      guidance (C-112).
    - The dry detention and wet pond examples (9.09, 9.11) copy this screening from 9.08 and keep wetland wording
      ("wetland primarily created through excavation"). The dry detention example also quotes "42.0 acre-feet" for a
      basin it calculates as 27.75 ac-ft (C-079). The correct figures are on those practice pages.

!!! note "Proposed addition (not in the source sections)"

    Technical Bulletin 16 dates from 1990 and the FEMA conduit manual from 2005. The committee may want to confirm the
    current DNR dam safety guidance and permit form, and list any updated federal guidance (C-067 tracks the old 2009
    threshold that these sections replace). A simple online **dam permit screener** built from the table above is
    planned for the [tools](../tools/index.md) section.

## Siting near streams and flood plains

These rules appear in 9.08 to 9.11 for every basin.

**Flood plains**

- Locate basins outside the mapped 1% annual chance (100-year) flood plain where possible. Exceptions:
    - retrofits of existing practices, or existing sites already in a flood plain;
    - on-line basins, where the stream is routed through the basin to reduce downstream peaks;
    - basins built by excavating within the flood plain, without a dam or berm that would remove the basin from the
      flood plain.
- Earthwork for dams or excavation must meet local, state and federal flood plain rules. Avoid grading that raises
  flood elevations across the flood plain.
- Basins in flood-prone areas may need more frequent or extensive maintenance. Look for evidence of deposition or
  debris during site selection; a basin in a deposition area will lose storage over time.
  <span class="em em-advisory">Advisory</span> Wet ponds should not be built where deposition is frequently observed
  (9.11).
- Work in flood plains and along streambanks likely needs state and federal permits. Discuss the project with the Iowa
  DNR and the U.S. Army Corps of Engineers early.

**Stream morphology** <span class="em em-essential">Essential</span> (9.08)

- Locate basins with enough buffer from nearby streams. Review historic aerial photos or other information to see
  how the stream has moved.
- If the stream shows active bank erosion, lateral migration or incision (downcutting), locate the basin, embankment,
  outlet and access so that movement will not reach them, or stabilize the stream.
- Set a stream migration buffer beyond any projected future movement **and** beyond a line drawn at 4:1 from the toe of
  the nearest streambank (current or future location) up to the finished surface. Widen it where migration or incision
  is expected.

## Inspection and maintenance

General schedules are on each practice page and on [Maintenance and ownership](../planning/principles/maintenance.md).
For embankments and spillways:

- Inspect the embankment, auxiliary spillway and outfall at least annually and after large storms: look for erosion,
  slumping, seepage or wet spots on the downstream face, tunneling along pipes, and woody growth.
- Remove woody vegetation within {{ v('no_woody_veg_from_toe_ft') }} of the toe and the spillway structures.
- Keep the auxiliary spillway and its downstream path clear of fences, structures and stored material.
- Fill animal burrows in the embankment promptly. *(proposed addition)*
- As-built records should include the top elevation and width of the dam crest and the auxiliary spillway crest
  elevation, confirmed by survey.

## Design checklist

**Essential**

- [ ] Embankments and spillways meet State of Iowa dam safety guidelines; permit need checked against Form 542-1014.
- [ ] Embankment of less permeable (clay) fill, or a key trench through excavated areas.
- [ ] 100-year storm contained with at least {{ v('dam_freeboard_ft') }} of freeboard (unless off-line).
- [ ] Dam crest at least {{ v('aux_spillway_below_crest_ft') }} above the auxiliary spillway crest.
- [ ] Auxiliary spillway at one end of the dam, in cut where possible; crest level along the dam centerline.
- [ ] Spillway protected against erosion for its expected velocity and frequency of overflow.
- [ ] Overflow directed away from buildings and infrastructure; flowage easements where needed.
- [ ] Seepage control on every pipe through the embankment (filters, cradles, waterstops; not seepage collars).
- [ ] Basin, embankment and outlet located clear of stream migration and incision (4:1 line from the bank toe).

**Also check** (untagged in the sources)

- [ ] Crest at least {{ v('dam_crest_width_ft') }} wide ({{ v('dx_dam_crest_width_small_ft') }} for small basins reachable from pavement), with a {{ v('dx_dam_crest_crown_ft') }} crown.
- [ ] Side slopes no steeper than {{ v('embankment_slope_max_h', 'value') }}:1 ({{ v('dx_embankment_slope_pref_h', 'value') }}:1 preferred).
- [ ] Spillway passes the {{ v('aux_spillway_design_storm_yr') }} storm without overtopping the dam.
- [ ] Earthen spillway bottom width at least {{ v('dx_aux_spillway_bottom_width_ft') }}; channel slope {{ v('dx_aux_spillway_channel_slope_pct') }}.
- [ ] Spillway velocity non-erosive or armored; armored if it overflows in the {{ v('dx_spillway_armor_storm_yr') }} storm or more often.
- [ ] No woody vegetation within {{ v('no_woody_veg_from_toe_ft') }} of the toe and spillway structures.
- [ ] Basin outside the 100-year flood plain, or one of the listed exceptions applies and flood plain permits are addressed.

**Winter** *(proposed addition)*

- [ ] Spillway and overflow path kept free of snow storage; spring inspection for frost heave and ice damage.

## References

- Federal Emergency Management Agency. *Technical Manual: Conduits through Embankment Dams: Best Practices for Design,
  Construction, Problem Identification and Evaluation, Inspection, Maintenance, Renovation and Repair.* September 2005.
- Federal Highway Administration. *Urban Drainage Design Manual*, Hydraulic Engineering Circular No. 22, Third Edition.
  September 2009. (Source of the 9.04 auxiliary spillway schematic.)
- Iowa Department of Natural Resources. *Technical Bulletin No. 16: Design Criteria and Guidelines for Iowa Dams.*
  December 1990.
- Iowa Department of Natural Resources. *Do I Need a Flood Plain Permit? Earth Embankment Dams.* Form 542-1014.
  February 2017.
- Iowa Administrative Code 567, Chapter 71.3 (dam permit thresholds).
- Iowa Stormwater Management Manual sections 9.04 (2021), 9.08 (2021), 9.09, 9.10 and 9.11 (2019).
