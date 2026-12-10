---
title: Sediment forebays
description: Small dry or wet basins at the inflow to a pond, wetland, detention basin, infiltration basin or bioretention cell that trap coarse sediment where it is easy to remove. Includes micro-forebays at curb cuts.
---

# Sediment forebays

A sediment forebay is a small basin where concentrated flow enters a stormwater practice. It slows the water so heavier
sediment settles out before the runoff reaches the main treatment area. That keeps sediment in one confined place that
maintenance equipment can reach, instead of spread across a whole pond, wetland or basin.

How a forebay is designed and built depends on the practice it protects: a **dry forebay** drains between storms; a
**wet forebay** holds a permanent pool; a **micro-forebay** is a small stabilized depression at a curb cut ahead of a
bioretention cell or planter.

<figure markdown>
  ![A wet forebay: a small pool in tall grass, separated from a larger lake beyond, with a black metal fence in the foreground.](../assets/images/pretreatment/forebays/wet-forebay-ankeny.jpg){ loading=lazy }
  <figcaption>Figure 5.4-1. Wet forebay upstream of Vintage Lake, Prairie Trail development. Ankeny, Iowa.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Pretreatment](index.md). Settles coarse sediment at concentrated inflows. Less sediment also means less phosphorus reaching ponds and wetlands. |
    | **Unified Sizing Criteria** | Pretreatment only. Not a stand-alone water quality practice; no meaningful help with the larger-storm criteria. |
    | **Typical uses** | Dry and wet detention basins, wet ponds, stormwater wetlands, infiltration basins. Micro-forebays ahead of bioretention, planters and bioswales. |
    | **Sizing** | At least {{ v('pretreat_forebay_pct_wqv') }} of the WQv not treated upstream; micro-forebays {{ v('pretreat_micro_forebay_pct_wqv') }}. |
    | **Relative cost** | Removing sediment from a forebay costs less than dredging a whole basin, pond or wetland. See [Cost](#cost). |
    | **Maintenance effort** | Inspect at least {{ v('pt_forebay_inspections_per_year') }} (more in the first year). Remove sediment when {{ v('forebay_cleanout_pct_full') }} full, typically every {{ v('pt_forebay_cleanout_interval_yr') }}. |
    | **Winter performance** | <span class="cr">Forebays catch much of the winter sand. Wet forebay pools freeze, and salty melt water can collect in the bottom. Chloride passes through.</span> |

## When to use it

**Best fits**

- **Dry and wet detention basins, infiltration basins and constructed stormwater wetlands.** A forebay is usually the
  best pretreatment option at concentrated inflows to these practices. See [Dry detention](../detention/dry-detention.md),
  [Wet ponds](../detention/wet-ponds.md), [Stormwater wetlands](../detention/wetlands.md) and
  [Infiltration basins](../infiltration/basins.md).
- **Small infiltration practices.** Smaller forebays near the entry points of stormwater planters,
  [bioretention cells](../filtration/bioretention.md) and [bioswales](../conveyance/bioswales.md) keep heavy sediment from
  clogging the surface or burying plants, so the practice keeps infiltrating longer. See
  [Micro-forebays](#micro-forebays-for-small-infiltration-practices).

**Limits**

- Forebays are designed only as pretreatment. They improve water quality by removing heavier suspended pollutants, but
  they are not a stand-alone water quality practice, and they do not reduce runoff rates enough to address the other
  [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).

**Key pollutants**

- Coarse sediment and debris, and the phosphorus and other pollutants attached to sediment particles.
- <span class="cr">:material-snowflake: **Winter:** Forebays do not remove dissolved chloride. Reduce salt at the source; see
  [Winter operations and low-salt design](../planning/principles/winter.md).</span>

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 5.04. Items without a badge are guidance
that 5.04 does not tag.

### Access

- Provide a clear path, with legal right of access, so the party responsible for maintenance can reach the forebay.
  <span class="em em-essential">Essential</span>
    - Larger forebays need a path designed for the maintenance equipment. Small forebays near planters and bioretention
      cells may not need a separate path if crews can work from adjacent drives, parking stalls or streets.
- Make the forebay visible from the access route, so it is easy to see when it needs cleaning.
- Give the path access to the forebay's inlet and outlet and along at least one side. Some forebays need access on more
  than one side so sediment can be removed efficiently. <span class="em em-target">Target</span>
    - Make the path at least {{ v('access_path_width_ft') }} wide, with a cross slope of no more than
      {{ v('access_path_cross_slope_max_pct') }} ({{ v('pt_access_path_cross_slope_pref_pct') }} preferred).
      <span class="em em-target">Target</span>
    - The path can be as simple as a route kept clear of trees and brush, or as built-up as a stone or paved surface.
      <span class="em em-target">Target</span>
    - <span class="cr">:material-snowflake: **Winter:** Do not use the access path or the forebay itself for snow storage. Plowed snow
      blocks the path and dumps its sand and salt straight into the forebay.</span>

General access, ownership and maintenance-agreement guidance is on
[Maintenance and ownership](../planning/principles/maintenance.md) and [Safety and access](../planning/principles/safety.md).

<figure markdown>
  ![Plan of a forebay at the head of a pond. An access path runs from an adjacent road along the side of the forebay and continues around the pond, with a second path on the other side for larger forebays.](../assets/images/pretreatment/forebays/access-path.png){ loading=lazy }
  <figcaption>Figure 5.4-2. Access path. 1: route to an adjacent road or drive. 2: path beside the forebay. 3: possible connection to a maintenance path around the pond, wetland or basin. 4: a second path may be needed to clean larger forebays. 5: in some cases the route can cross an earth embankment or articulated block spillway. 6: adjacent road or drive. 7: inflow point.</figcaption>
</figure>

### Dry forebays

For dry and extended dry detention basins and infiltration practices, design the forebay to hold water only for a
short time after a storm. Use its shape and depth to lengthen the time runoff stays in it, so more sediment settles.

- Make it as deep as needed to hold the pretreatment volume. <span class="em em-target">Target</span>
- A depth of less than {{ v('forebay_max_depth_ft') }} makes maintenance easier. <span class="em em-ideal">Ideal</span>
- A flume of concrete, articulated concrete block mats or vegetated concrete block mats, from the inlet to the outlet,
  makes a good main sediment collection point. Sediment is easier to remove, with less damage to vegetation.
  <span class="em em-ideal">Ideal</span>
    - Slope the flume at least {{ v('pt_forebay_flume_slope_min_pct') }} toward the outlet
      ({{ v('pt_forebay_short_flume_slope_min_pct') }} if it is shorter than {{ v('pt_forebay_short_flume_ft') }}).
    - Slope the vegetated area toward the flume or outlet at least {{ v('pt_forebay_veg_slope_min_pct') }}.
- Without a flume, slope the bottom toward the outlet at least {{ v('pt_forebay_dry_bottom_slope_min_pct') }}.
  <span class="em em-target">Target</span>

<figure markdown>
  ![Section and plan of a dry forebay. A concrete flume runs along the bottom from the entry to the outlet, with vegetated side areas sloping toward it, an embankment separating it from the downstream practice, and a maintenance path alongside.](../assets/images/pretreatment/forebays/dry-forebay.png){ loading=lazy }
  <figcaption>Figure 5.4-3. Example dry forebay, section and plan. 1: depth. 2: flume. 3: slope to outlet. 4: entry. 5: physical separation from the downstream practice. 6: downstream practice. 7: vegetated area sloped toward the flume. 8: scour protection at the entry and at the outlet to the basin. 9: maintenance access path.</figcaption>
</figure>

### Wet forebays

For wet ponds and stormwater wetlands, design the forebay to hold a permanent pool.

- Size the permanent pool to hold the pretreatment volume. <span class="em em-target">Target</span>
- Make the forebay {{ v('forebay_wet_depth_range_ft') }} deep, from the permanent pool to the deepest point.
  <span class="em em-ideal">Ideal</span>
- Keep the bottom fairly level; it may be flat. <span class="em em-target">Target</span>
- A bottom of concrete or articulated concrete block mats makes sediment easier to remove.
  <span class="em em-ideal">Ideal</span>
- Without a hard bottom, include a depth marker so crews know when they reach the original bottom and should stop
  digging. <span class="em em-target">Target</span>
- If the pond or wetland outlet can lower the water for maintenance, provide a way to draw down the forebay too, such as
  a pipe with a gate valve or a water level control structure. A revetment separation lets water drain through the
  voids between stones without a separate pipe. <span class="em em-ideal">Ideal</span>
- <span class="cr">:material-snowflake: **Winter:** Ice reduces the pool's storage, and settling slows under ice. Dense, salty melt water
  can sink and stay in the bottom of a wet forebay into summer. Expect more sediment to pass during the spring melt and
  plan a cleanout check afterward.</span>
- <span class="cr">Wet forebays are {{ v('forebay_wet_depth_range_ft') }} deep next to maintenance paths. See
  [Safety and access](../planning/principles/safety.md) for benches, slopes and signs near open water.</span>

<figure markdown>
  ![Section and plan of a wet forebay with a level bottom and a permanent pool, separated from a larger pond by a berm with a spillway, with scour protection at the entry and spillway and a maintenance path.](../assets/images/pretreatment/forebays/wet-forebay.png){ loading=lazy }
  <figcaption>Figure 5.4-4. Example wet forebay, section and plan. 1: depth. 2: concrete bottom (option). 3: level bottom. 4: entry. 5: physical separation from the downstream practice. 6: downstream practice. 7: depth marker (option). 8: scour protection at the entry. 9: scour protection at the spillway over the separation. 10: maintenance path.</figcaption>
</figure>

### Storage

Ahead of dry and wet basins and stormwater wetlands:

- Provide storage in the forebay for at least {{ v('pretreat_forebay_pct_wqv') }} of the water quality volume that is
  not treated by upstream water quality practices. <span class="em em-target">Target</span>
- In a wet forebay, provide that storage in the permanent pool. <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** Where the drainage area is sanded heavily in winter, consider more than the minimum
  storage, or plan more frequent cleanouts.</span>

The same {{ v('pretreat_forebay_pct_wqv', 'value') }}% share applies ahead of detention basins, wetlands, bioretention
and infiltration practices. See the [pretreatment sizing table](index.md#pretreatment-volume-by-downstream-practice).

### Shape

- Make the flow path through the forebay longer than its widest width; longer is better. This keeps runoff in the
  forebay longer and settles more sediment. <span class="em em-target">Target</span>
- Shape the forebay so maintenance equipment can reach the sediment from the access path.
  <span class="em em-ideal">Ideal</span>

### Scour protection at the inlet

Where a pipe or channel discharges into the forebay, protect the area where flow spreads out and erosion is greatest,
with revetment stone, transition mats, vegetated concrete mats or articulated concrete mats. See the Iowa SUDAS Design
Manual, Sections 7E-10 (riprap), 7E-21 (flow transition mats) and 7E-27 (rock chutes and flumes), and
[Outfalls and energy dissipation](../components/outfalls.md).

### Physical separation

Separate the forebay from the downstream practice, for example with a berm or short dam of earth or revetment stone.

- If earth is used, make the top wide enough that it will not wash out when overtopped.
  <span class="em em-target">Target</span>
- If revetment stone is used, use stone rated similar to "A Freeze" quality (Iowa DOT Standard Specification Section
  4130, as referenced by SUDAS Section 9040). <span class="em em-target">Target</span>
    - Class D revetment (IDOT and SUDAS) is not recommended. <span class="em em-advisory">Advisory</span>
    - :material-snowflake: **Winter:** The freeze-thaw rating matters because the separation sits at the waterline,
      where stone is wetted and frozen many times each winter.

<figure markdown>
  ![Two sections. Top: an earth berm separating the forebay from the downstream practice, with a level crest. Bottom: a revetment stone berm doing the same.](../assets/images/pretreatment/forebays/physical-separation.png){ loading=lazy }
  <figcaption>Figure 5.4-5. Physical separation. Top: earth berm. Bottom: revetment berm. 1: forebay. 2: crest. 3: berm.</figcaption>
</figure>

### Side slopes

- Slopes around the forebay, below and above the water surface, should be no steeper than
  {{ v('forebay_side_slope_max_h') }}. <span class="em em-essential">Essential</span>
- Slopes above the water may need to be flatter to suit the access path or the side slope rules of the practice the
  forebay protects.

!!! info "Checklist wording reverses the side slope rule"

    The 5.04 appendix says slopes "should not be less than 3:1", which would allow steeper slopes. The body text says
    "not steeper than 3:1". This page follows the body ([C-036](../reference/contradictions.md#c-036)).

### Outlet to the downstream practice

The outlet depends on the separation used and whether the forebay is wet or dry. Options A to D are for dry forebays;
Options A to C can also be used for wet forebays; Option E is for wet forebays.

**Option A: dry forebay, earth embankment with a perforated riser**

- Use a perforated riser of PVC, HDPE or corrugated metal pipe as the primary outlet. Opening number and size can vary,
  but no single opening should be larger than {{ v('pt_riser_opening_max_in') }} in diameter. Do not wrap the riser
  with fabric, except as extra temporary sediment protection during construction.
  <span class="em em-ideal">Ideal</span>
- Leave the top of the riser open, set above the depth needed for the pretreatment volume. The pretreatment storage is
  provided below the top opening. <span class="em em-target">Target</span>
- Surround the riser with {{ v('pt_clean_stone_size_in') }} clean aggregate (IDOT Gradation 3) to keep the openings from
  clogging and to capture more sediment. <span class="em em-target">Target</span>
    - <span class="cr">:material-snowflake: **Winter:** Stone around a riser can fill with sand and freeze solid. Check it each spring and
      replace clogged stone.</span>
- Connect the riser to a pipe through the embankment. Size the pipe and the open riser top so that at least the WQv
  peak flow ({{ v('wq_rainfall_in') }}, 24-hour storm) passes without overtopping the auxiliary spillway.
  <span class="em em-target">Target</span>
- Give the embankment an auxiliary spillway wide enough to pass storms up to the
  {{ v('pt_forebay_spillway_storm_yr') }}, 24-hour storm with a crest velocity under {{ v('nonerosive_velocity_fps') }}.
  <span class="em em-target">Target</span>
    - Set the level spillway crest at least {{ v('pt_forebay_spillway_drop_in') }} below the rest of the embankment
      crest, or lower if needed to keep the {{ v('pt_forebay_spillway_storm_yr') }} storm within the spillway.
      <span class="em em-target">Target</span>
    - Consider the velocity, slope and drop on the downhill side of the embankment, and provide scour protection with
      turf reinforcement mats (TRMs), vegetated concrete mats or articulated concrete block mats.
      <span class="em em-essential">Essential</span>
        - Extend the protection up the spillway side slopes to the embankment crest, and at least
          {{ v('pt_spillway_protection_crest_ft') }} along the crest on each side. <span class="em em-ideal">Ideal</span>
        - Start it at least {{ v('pt_spillway_protection_upstream_ft') }} below the spillway crest on the forebay side,
          and carry it at least {{ v('pt_spillway_protection_toe_ft') }} past the toe of slope on the downhill side.
          <span class="em em-ideal">Ideal</span>
        - These are minimums. Site conditions will often call for more; evaluate the type and extent of protection for
          each site. <span class="em em-ideal">Ideal</span>

See [Embankments, spillways and dam safety](../components/embankments.md) for general spillway design.

<figure markdown>
  ![Two sections through a dry forebay earth embankment. A perforated riser surrounded by clean stone stands in the forebay, connected to an outflow pipe through the embankment. A lowered auxiliary spillway crest sits in the embankment.](../assets/images/pretreatment/forebays/option-a-riser.png){ loading=lazy }
  <figcaption>Figure 5.4-6. Option A: earth embankment with a perforated riser. 1: perforated riser. 2: open top of riser set above the depth that stores the pretreatment volume. 3: {{ v('pt_clean_stone_size_in') }} clean aggregate. 4: outflow pipe. 5: auxiliary spillway crest. 6: crest of the rest of the embankment. 7: bottom of forebay.</figcaption>
</figure>

**Option B: dry forebay, earth embankment with a skimmer**

- A floating skimmer can be the primary outlet. It rises and falls with the water and draws from the surface, where the
  water carries less sediment.
- Provide the pretreatment storage below the auxiliary spillway.
- Connect the skimmer to a pipe through the embankment. Size the skimmer and pipe to pass the WQv peak flow. Larger
  storms raise the water until it spills over the auxiliary spillway or another outlet.
  <span class="em em-target">Target</span>
- The Option A spillway and scour protection guidance also applies.
- <span class="cr">:material-snowflake: **Winter:** A skimmer can freeze in place or be lifted by ice. Check that it moves freely after
  thaws.</span>

**Option C: dry forebay, earth embankment with a stone weeper**

A stone weeper is a check dam of open-graded stone (less than {{ v('pt_weeper_fines_max_pct') }} fines) built as a
section of the embankment.

- Provide the pretreatment storage below the auxiliary spillway.
- Build the face of the weeper with smaller stone ({{ v('pt_clean_stone_size_in') }} clean aggregate, IDOT Gradation 3)
  to restrict flow through the larger erosion stone or Class E revetment that makes up the rest of the weeper.
- Shape the earth embankment above the weeper with an auxiliary spillway that meets the Option A guidance.
  <span class="em em-target">Target</span>
- Design the weeper to pass the WQv peak flow through the smaller face stone without overtopping the auxiliary
  spillway. <span class="em em-target">Target</span> See the [stone weeper example](#sizing).
- Key the stone at least {{ v('pt_weeper_key_in') }} into the soil below and at the sides of the weeper.
  <span class="em em-ideal">Ideal</span>

<figure markdown>
  ![Two sections of a stone weeper in an earth embankment. Section A-A shows the weeper set into the embankment below a lowered spillway crest, keyed into the soil. Section B-B shows a trapezoidal stone dam with a layer of 1-inch clean stone on its upstream face and larger stone behind.](../assets/images/pretreatment/forebays/option-c-stone-weeper.png){ loading=lazy }
  <figcaption>Figure 5.4-7. Option C: earth embankment with a stone weeper. 1: {{ v('pt_clean_stone_size_in') }} clean stone. 2: edges of stone may be sloped. 3: auxiliary spillway crest. 4: crest of the rest of the embankment. 5: bottom of forebay. 6: larger stone (Class E revetment or erosion stone). 7: key stone at least {{ v('pt_weeper_key_in') }} into the soil.</figcaption>
</figure>

**Option D: dry forebay with a stone embankment**

- Build the whole embankment as a stone weeper, as in Option C. Provide the pretreatment storage below the auxiliary
  spillway.
- Build part of the weeper as an auxiliary spillway that meets the Option A guidance.
  <span class="em em-target">Target</span>

**Option E: wet forebay with an earth or rock embankment**

The overflow spillway can be the main way water leaves a wet forebay. The whole embankment can also be built as a stone
weeper, as in Option D.

- Set the crest of the overflow spillway {{ v('pt_forebay_overflow_crest_in') }} below the permanent pool expected in
  the forebay (see the correction below). <span class="em em-ideal">Ideal</span>
- Make the spillway wide enough to pass storms up to the {{ v('pt_forebay_spillway_storm_yr') }}, 24-hour storm with a
  crest velocity under {{ v('nonerosive_velocity_fps') }}. <span class="em em-target">Target</span>
- Set the level spillway crest at least {{ v('pt_forebay_spillway_drop_in') }} below the rest of the embankment crest,
  or lower if needed to keep the {{ v('pt_forebay_spillway_storm_yr') }} storm within the spillway.
  <span class="em em-target">Target</span>
- Consider the velocity, slope and drop on the downhill side of the embankment, and provide scour protection with
  revetment stone, vegetated concrete mats or articulated concrete block mats.
  <span class="em em-essential">Essential</span>

<figure markdown>
  ![Two sections of a wet forebay. Section A-A: the forebay pool against an earth or revetment berm whose spillway crest sits just below the pool. Section B-B: a rock embankment with a spillway notch at least 12 inches below the embankment crest.](../assets/images/pretreatment/forebays/option-e-wet-forebay.png){ loading=lazy }
  <figcaption>Figure 5.4-8. Option E: wet forebay with an earth embankment (top) or rock embankment (bottom). 1: wet forebay. 2: revetment or earth berm. 3: forebay spillway crest, labeled "set 0-6 in below permanent pool of forebay" in 5.04. 4: crest of the rest of the embankment. 5: bottom of forebay.</figcaption>
</figure>

!!! warning "Correction: Option E spillway crest"

    5.04 says to set the overflow spillway crest "between 0 and 6 inches below the permanent pool elevation expected to
    be sustained within the forebay". A spillway crest sets the permanent pool, so it cannot sit below it. The likely
    meaning, and common practice for wet forebays in ponds, is that the forebay and the pond share one permanent pool,
    and the **top of the separating berm is 0 to 6 in below that shared pool**, so the pool level is set by the pond's
    outlet. Use that reading until the committee confirms ([C-100](../reference/contradictions.md#c-100)).

### Forebays elevated above the downstream practice

Where the forebay sits higher than the practice below it, pay more attention to how it overflows and to erosion between
the forebay and the practice.

- Design the auxiliary or overflow spillway for at least the {{ v('pt_forebay_spillway_storm_yr') }}, 24-hour peak
  flow. <span class="em em-essential">Essential</span>
- Preferably, size it to pass the {{ v('pt_elevated_spillway_pref_storm_yr') }}, 24-hour peak flow without overtopping
  the rest of the embankment. <span class="em em-ideal">Ideal</span>
- If the {{ v('pt_elevated_spillway_pref_storm_yr') }} storm is expected to overtop the embankment outside the
  spillway, check the velocities across the crest and down the slope for erosion.
  <span class="em em-essential">Essential</span>
    - The embankment may need protection with TRMs, revetment stone, vegetated concrete mats or articulated concrete
      block mats.

See [Larger storms and changing rainfall](../planning/principles/larger-storms.md). Basin auxiliary spillways elsewhere
in the manual use larger design storms ([C-039](../reference/contradictions.md#c-039)).

<figure markdown>
  ![Two sections of a forebay set above a downstream pond. Water spills from the forebay over an embankment spillway and down a protected slope into the pond.](../assets/images/pretreatment/forebays/elevated-forebay.png){ loading=lazy }
  <figcaption>Figure 5.4-9. Elevated forebay. 1: forebay above the downstream practice. 2: earth embankment. 3: downstream practice. 4: spillway crest, carrying at least the {{ v('pt_forebay_spillway_storm_yr') }} peak within the spillway. 5: scour protection on the downslope side. 6: crest of the rest of the embankment. 7: extend scour protection up the sides of the spillway and along the crest as needed.</figcaption>
</figure>

### Micro-forebays for small infiltration practices

Small "micro-forebays" are used at curb cuts and other concentrated inflows to small infiltration practices, such as
bioretention cells and stormwater planters, and in small retrofits.

- Build the micro-forebay as a small depression at the entry point, with a bottom stabilized by a concrete slab, metal
  surface or paver blocks. <span class="em em-essential">Essential</span>
- Flow out of the micro-forebay can be restricted with open-graded stone, paver blocks or edgers of concrete, metal or
  composite. <span class="em em-target">Target</span>
    - Give the edger small openings so the forebay drains into the practice. Set the top of the edger so the whole peak
      flow of the design storm (usually the WQv storm) can still enter the practice.
      <span class="em em-target">Target</span>
- Because micro-forebays are small and shallow, the recommended storage is reduced to
  {{ v('pretreat_micro_forebay_pct_wqv') }} of the WQv the practice treats. <span class="em em-target">Target</span>
    - Provide more storage when possible. <span class="em em-ideal">Ideal</span>
- With less storage than other forebays, micro-forebays must be cleaned more often to protect the practice.
  <span class="em em-essential">Essential</span>
    - For this reason, [catch basin sumps](catch-basin-sumps.md) or other pretreatment may protect the practice better.
      Sumps ahead of planters and tree trenches are sized for {{ v('cbs_volume_pct_small_infiltration') }} of the WQv.
      See the [pretreatment sizing table](index.md#pretreatment-volume-by-downstream-practice).
- <span class="cr">:material-snowflake: **Winter:** Curb-cut micro-forebays take the sand and slush plowed along the gutter. Ice or
  packed snow at the curb opening sends water past the practice. Keep the opening clear and clean the forebay right
  after snowmelt.</span>

<figure markdown>
  ![Two plan views of a micro-forebay at a curb opening into a planter box. Water enters through the curb opening, crosses a stabilized area, and passes through an edger with small openings into the planter.](../assets/images/pretreatment/forebays/micro-forebay.png){ loading=lazy }
  <figcaption>Figure 5.4-10. Micro-forebay. 1: curb opening. 2: stabilized water entry into the planter box. 3: stabilized forebay area. 4: edger with small openings.</figcaption>
</figure>

## Sizing

A forebay is a share of the WQv, so [site design credits](../site-design/index.md) upstream make it smaller; the [calculator](../tools/bmp-calculator.md) shows both.

**Procedure**

1. **Define the drainage area** the forebay pretreats: total area, impervious cover, soil type and the level of soil
   quality restoration (or existing soil quality).
2. **Find the WQv and the WQv peak flow**, and the pretreatment volume for the type of forebay
   ({{ v('pretreat_forebay_pct_wqv') }}, or {{ v('pretreat_micro_forebay_pct_wqv') }} for micro-forebays) from the
   [pretreatment sizing table](index.md#pretreatment-volume-by-downstream-practice). See
   [Water quality volume](../hydrology/water-quality-volume.md).
3. **Estimate the size, length and depth** of the forebay, then design the final shape and volume.
4. **Choose wet or dry, and the physical separation.**
5. **Choose the outlet** and design its parts, as they apply: riser pipe, outlet pipe, stone weeper, auxiliary and
   overflow spillways, and embankment elevation and width.
6. **Design scour protection at the inlet.**
7. **Design scour protection at the outlets**: pipe outlets, spillway slope and toe, and embankment slope and toe.

??? example "Worked example: forebay for a 10-acre residential area"

    Part of a residential development drains through a storm sewer to a forebay ahead of a water quality and quantity
    practice.

    **Step 1. Drainage area**

    | Input | Value |
    | --- | --- |
    | Area | 10 ac (about 660 ft × 660 ft) |
    | Impervious cover | 4.00 ac (40%) |
    | Time of concentration | 10 min (given; calculate it in practice) |
    | Hydrologic soil group | C |
    | Soil quality restoration | 8 in of topsoil stripped and respread, 5% organic matter |
    | Curve number, larger storms | 84 (40% impervious at 98; 60% open space with 8 in SQR at 74) |

    **Step 2. WQv and WQv peak flow** (method: [Water quality volume](../hydrology/water-quality-volume.md))

    | Result | Value |
    | --- | --- |
    | Rv | 0.05 + 0.009 × 40 = 0.410 |
    | WQv | 0.410 × {{ v('wq_rainfall_in') }} = 0.513 watershed-in → **18,604 cf** |
    | Adjusted curve number | 90 |
    | WQv peak flow (TR-55, Hydraflow Hydrographs, 1-minute time step) | **7.9 cfs** |
    | Runoff volume from the same run | 17,927 cf (close to 18,604 cf, which confirms the adjusted CN; design with 18,604 cf) |

    Pretreatment volume: 18,604 cf × {{ v('pretreat_forebay_pct_wqv', 'value') }}% = **1,861 cf**.

    **Step 3A. Dry forebay** (target depth 3 ft, twice as long as wide, 4:1 side slopes)

    - Middle contour (1.5 ft above the bottom): 1,861 cf ÷ 3 ft = 620.3 sf.
    - Width w = √(620.3 ÷ 2) = 17.6 ft, use 18 ft. Middle contour 18 ft × 36 ft = 648 sf.

    | Elevation above bottom | Dimensions | Area | Incremental storage | Cumulative storage |
    | --- | --- | --- | --- | --- |
    | 0 ft | 6 ft × 24 ft | 144 sf | | 0 |
    | 1 ft | 14 ft × 32 ft | 448 sf | 296 cf | 296 cf |
    | 2 ft | 22 ft × 40 ft | 880 sf | 664 cf | 960 cf |
    | 3 ft | 30 ft × 48 ft | 1,440 sf | 1,160 cf | **2,120 cf** |

    2,120 cf is more than the 1,861 cf needed. Prepare the final design from this preliminary layout; more natural
    shapes are encouraged.

    **Step 3B. Wet forebay** (target depth 4 ft, twice as long as wide, 3:1 side slopes)

    - Middle contour (2 ft above the bottom): 1,861 cf ÷ 4 ft = 465.3 sf.
    - w = √(465.3 ÷ 2) = 15.3 ft, use 15.5 ft. Middle contour 15.5 ft × 31 ft = 480.5 sf.

    | Elevation above bottom | Dimensions | Area | Incremental storage | Cumulative storage |
    | --- | --- | --- | --- | --- |
    | 0 ft | 3.5 ft × 19 ft | 66.5 sf | | 0 |
    | 1 ft | 9.5 ft × 25 ft | 237.5 sf | 152 cf | 152 cf |
    | 2 ft | 15.5 ft × 31 ft | 480.5 sf | 359 cf | 511 cf |
    | 3 ft | 21.5 ft × 37 ft | 795.5 sf | 638 cf | 1,149 cf |
    | 4 ft | 27.5 ft × 43 ft | 1,182.5 sf | 989 cf | **2,138 cf** |

    The permanent pool holds 2,138 cf, more than the 1,861 cf needed.

    **Stone weeper outlet** (Option C or D). The weeper must pass the WQv peak, Q = 7.9 cfs:

    \[Q = \frac{h^{3/2} \, W}{\left(\dfrac{L}{D} + 2.5 + L^2\right)^{1/2}}\]

    | Symbol | Meaning | Value |
    | --- | --- | --- |
    | Q | Design flow through the weeper | 7.9 cfs |
    | h | Ponding height against the weeper | 2 ft (designer's choice) |
    | W | Width (length along the dam) of the weeper | solve |
    | L | Flow path length through the most restrictive layer | 1 ft (1 in clean stone layer) |
    | D | Average stone diameter of that layer | 1/12 ft |

    With W = 11 ft:

    \[Q = \frac{(2)^{3/2} \times 11}{(12 + 2.5 + 1)^{1/2}} = \frac{2.828 \times 11}{3.937} = 7.9 \text{ cfs}\]

    An 11 ft wide stone weeper passes the WQv peak flow. Source of the equation: Dane County, Wisconsin, stormwater
    manual.

!!! warning "Correction"

    - **Dry forebay bottom area.** 5.04's Table 5.04-2-1 assumes the bottom area is 0 sf ("sloped to outlet point") and
      gets 2,048 cf. With 4:1 slopes, the 18 ft × 36 ft middle contour gives a 6 ft × 24 ft (144 sf) bottom, and the
      volume is 2,120 cf. Both exceed 1,861 cf, so the conclusion does not change. The table above uses the 144 sf
      bottom ([C-100](../reference/contradictions.md#c-100)).
    - **Wet forebay width.** 5.04 shows w = √(466 ÷ 2); the area just computed is 465.3 sf. The result (15.3 ft, use
      15.5 ft) is unchanged.
    - **Leftover label.** 5.04 page 24 prints "New Example:" above the stone weeper example, a draft label. Removed.
    - **Symbol.** 5.04 defines W as the "total length of the dam"; in the example it is the width of the weeper section
      measured along the dam.

!!! note cr "Additional guidance"
    A forebay calculator (pretreatment volume by downstream practice, stage-storage for a rectangular forebay from width,
    length ratio, depth and side slopes, a stone weeper width solver and a spillway check) is planned. The same
    stage-storage engine would serve the detention pages. See [Tools and calculators](../tools/index.md).

## Construction

General construction requirements (SWPPP and NPDES General Permit No. 2 coverage when the project disturbs one acre or
more, perimeter and interior erosion and sediment controls, topsoil and grading checks, seeding checks, walk-through,
punch list and letter of acceptance) are on [Construction and protection](../planning/principles/construction.md).
Items specific to forebays:

**Sequencing**

- Forebays are usually built during rough grading, as part of a larger project, to the specified length, width and
  depth.
- **Build the forebay control structure or spillway early**, so the forebay protects the downstream practice during
  construction. The forebay can also serve as a dewatering point, bypassing smaller storm flows around the downstream
  practice.
- Prepare the seedbed around the forebay before permanent seeding. Install specified RECPs or TRMs after seeding; if
  they must go in earlier, prepare the seedbed and seed a temporary cover crop first. Permanent seeding rates may need
  to be increased when seeding over RECPs and TRMs.
- Forebays are sized for sediment from a fully stabilized site. During construction, runoff carries much more sediment,
  so remove sediment at intervals.
- **Near the end of construction, remove the accumulated sediment** so the forebay starts the post-construction phase
  with nearly its full capacity. Areas disturbed by sediment removal may need to be mulched or reseeded more than once.

<figure markdown>
  ![Aerial view of a new development under construction: a wet forebay and a larger pond beside a new road, with bare graded land and farm fields around them.](../assets/images/pretreatment/forebays/wet-forebay-construction-wdm.jpg){ loading=lazy }
  <figcaption>Figure 5.4-11. Wet forebay during site construction. West Des Moines, Iowa.</figcaption>
</figure>

**Observation** (by the owner's representative, frequently)

- Bypass pipes or channels, if runoff bypasses the forebay during construction, are built as designed.
- If the forebay collects water that is pumped around a downstream pond or wetland during construction, the pump
  diversion is in place and working.
- Pipes, structures and paved surfaces leading to the forebay are built to the planned dimensions, locations and
  elevations, with proper installation and trench compaction.
- The forebay is built to the planned dimensions, location and elevations, with any specified surface material.
- The embankment and outlet (pipes, spillway) are built to the planned dimensions, locations and elevations.
- Soil quality restoration around the forebay, surface roughening and seedbed preparation are complete before seeding.

**As-built records**

- Spot elevations of the forebay bottom and the crests of the embankment and spillway. The designer may require a
  topographic survey to verify grading and capacity.
- Flowline elevations of pipes and structures entering or leaving the forebay.

<figure markdown>
  ![A wet forebay in a new residential development, separated from a larger pond by a stone embankment. Vegetated concrete mats line the sides of the embankment and the bank in the foreground.](../assets/images/pretreatment/forebays/stone-embankment-clive.jpg){ loading=lazy }
  <figcaption>Figure 5.4-12. Wet forebay separated from the downstream pond by a stone embankment. Vegetated concrete mat provides maintenance access and scour protection at the sides of the embankment. Clive, Iowa.</figcaption>
</figure>

## Operation and maintenance

**Access:** keep the access path clear (see [Access](#access)). For micro-forebays and other small forebays, sediment
may be removed with shovels, small equipment or vacuum trucks. Keep a clear route from sidewalks, drives or streets for
wheelbarrows, wagons, small equipment or trucks to get close enough to do the work.

**Responsibility:** identify the party responsible for routine and long-term maintenance during design.
<span class="em em-essential">Essential</span> Without maintenance, the forebay stops trapping sediment, and the
downstream practice will need more frequent maintenance or repair.

| Activity | Schedule |
| --- | --- |
| **During construction (as applicable)** | |
| Reconnect any diversion used to bypass practices during construction. | After construction. |
| Remove accumulated sediment from the forebay. | As needed, at least when {{ v('forebay_cleanout_pct_full') }} of the sediment capacity is filled, and when major construction ends. |
| **Post-construction** | |
| Look for sediment buildup and erosion. Check entry points for erosion. | At least annually and after storms of {{ v('wq_rainfall_in') }} or more. |
| Inspect the sediment collection areas. | At least {{ v('pt_forebay_inspections_first_year') }} in the first year, then at least {{ v('pt_forebay_inspections_per_year') }}. More often if sediment buildup is often seen. |
| Remove sediment. | When {{ v('forebay_cleanout_pct_full') }} of the collection capacity is filled. Typically every {{ v('pt_forebay_cleanout_interval_yr') }}. |
| Inspect stone, mats and other materials; replace as needed. | At least annually. Can be coordinated with sediment removal. |
| Stone weeper: inspect the stone. If the smaller stone is clogged with sediment, remove and replace it so the voids pass flow again. | At least annually. |
| Remove debris. | When observed. |
| Repair undercut or eroded areas in or around the forebay. | When observed. |
| Maintain the surrounding perennial vegetation. | Annually, as specified. |
| <span class="cr">:material-snowflake: **Spring:** inspect after snowmelt; remove winter sand from flumes, micro-forebays and stone faces; check skimmers and risers for ice damage.</span> | Right after snowmelt. |
| <span class="cr">:material-snowflake: **Late fall:** clear leaves and debris from risers, skimmers and micro-forebay edgers.</span> | Before the first snow. |

**Sediment disposal**

- Sediment from forebays that do not drain designated hotspots is not currently considered toxic or hazardous. It can be
  land-applied or taken to a permitted landfill. Testing may be required when a hotspot drains to the forebay. Sediment
  removed during construction goes as the approved SWPPP directs.
- Guidance on PFAS ("forever chemicals") is evolving and may need to be addressed as more federal or state guidance is
  issued. See [Maintenance and ownership](../planning/principles/maintenance.md).

<figure markdown>
  ![A wet forebay with a pipe outfall and headwall, separated from a larger pond, with mown and unmown grass on the banks.](../assets/images/pretreatment/forebays/wet-forebay-grays-station.jpg){ loading=lazy }
  <figcaption>Figure 5.4-13. Wet forebay upstream of the Gray's Station constructed stormwater wetland. Des Moines, Iowa.</figcaption>
</figure>

## Signage

<span class="cr">Signs are not required for pretreatment. Optional educational or maintenance signs are covered in the shared guidance
on [design principles](../planning/principles/index.md). Wet forebays next to paths may need safety signs; see
[Safety and access](../planning/principles/safety.md).</span>

## Cost

5.04 gives no cost data. It notes that removing sediment from a forebay costs less than dredging an entire basin, pond
or wetland. Cost data is planned; see [Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **WQv:** forebays are pretreatment, not a stand-alone water quality practice. The general pretreatment credit, up to
  {{ v('pretreat_credit_cap_pct_wqv') }} of the WQv passing through, is explained in
  [Sizing and credit](index.md#sizing-and-credit).
- **Larger storms:** none.

## Design checklist

Regenerated from the tagged criteria above. Use it to review plans.

**Essential**

- [ ] Clear path with legal right of access for the maintenance party.
- [ ] Side slopes, above and below water, no steeper than {{ v('forebay_side_slope_max_h') }}.
- [ ] Scour protection on the downhill side of the embankment and spillway (Options A and E).
- [ ] Elevated forebays: spillway carries at least the {{ v('pt_forebay_spillway_storm_yr') }} peak; velocities checked where the {{ v('pt_elevated_spillway_pref_storm_yr') }} storm overtops the embankment.
- [ ] Micro-forebays: small depression with a stabilized bottom (concrete, metal or pavers).
- [ ] Micro-forebays: cleaning schedule reflects their small storage.
- [ ] Party responsible for routine and long-term maintenance identified.

**Target**

- [ ] Access path reaches the inlet, outlet and at least one side; at least {{ v('access_path_width_ft') }} wide; cross slope no more than {{ v('access_path_cross_slope_max_pct') }}.
- [ ] Dry forebay deep enough for the pretreatment volume; bottom sloped at least {{ v('pt_forebay_dry_bottom_slope_min_pct') }} to the outlet if there is no flume.
- [ ] Wet forebay permanent pool holds the pretreatment volume; bottom fairly level; depth marker if no hard bottom.
- [ ] Storage at least {{ v('pretreat_forebay_pct_wqv') }} of the WQv not treated upstream.
- [ ] Flow path longer than the forebay's widest width.
- [ ] Earth separation wide enough not to wash out; revetment rated similar to "A Freeze" quality.
- [ ] Option A: riser top open, above the pretreatment depth; {{ v('pt_clean_stone_size_in') }} clean stone around it; riser and pipe pass the WQv peak without overtopping the spillway.
- [ ] Auxiliary spillway passes the {{ v('pt_forebay_spillway_storm_yr') }} storm at under {{ v('nonerosive_velocity_fps') }}; crest at least {{ v('pt_forebay_spillway_drop_in') }} below the embankment.
- [ ] Option B: skimmer and pipe pass the WQv peak.
- [ ] Options C and D: stone weeper passes the WQv peak without overtopping the auxiliary spillway; auxiliary spillway meets Option A.
- [ ] Micro-forebays: outflow restricted by stone, pavers or an edger; the full design peak can still enter the practice; storage at least {{ v('pretreat_micro_forebay_pct_wqv') }} of the WQv.

**Ideal**

- [ ] Dry forebay less than {{ v('forebay_max_depth_ft') }} deep.
- [ ] Flume from inlet to outlet, at least {{ v('pt_forebay_flume_slope_min_pct') }} ({{ v('pt_forebay_short_flume_slope_min_pct') }} if under {{ v('pt_forebay_short_flume_ft') }}); vegetated area sloped at least {{ v('pt_forebay_veg_slope_min_pct') }} to it.
- [ ] Wet forebay {{ v('forebay_wet_depth_range_ft') }} deep; hard bottom; drawdown provision where the pond can be drawn down.
- [ ] Forebay shaped so equipment can reach the sediment from the access path.
- [ ] Riser openings no larger than {{ v('pt_riser_opening_max_in') }}; no fabric wrap.
- [ ] Spillway scour protection extends {{ v('pt_spillway_protection_crest_ft') }} along the crest, from {{ v('pt_spillway_protection_upstream_ft') }} below the crest to {{ v('pt_spillway_protection_toe_ft') }} past the toe, or more as the site needs.
- [ ] Stone weeper keyed at least {{ v('pt_weeper_key_in') }} into the soil.
- [ ] Option E: overflow crest set as described (see the correction).
- [ ] Elevated forebays: spillway passes the {{ v('pt_elevated_spillway_pref_storm_yr') }} storm without overtopping the embankment.
- [ ] Micro-forebays: more than the minimum storage where possible.

**Advisory**

- [ ] No Class D revetment.

<div class="cr" markdown>

**Winter**

- [ ] No snow storage on the access path or in the forebay.
- [ ] Maintenance plan includes a spring inspection and sand removal after snowmelt.
- [ ] Curb openings to micro-forebays kept clear of ice and plowed snow.

</div>

??? info "How this checklist differs from the 5.04 appendix"

    - Essential item 2 says slopes "should not be less than 3:1", reversing the body's "not steeper than 3:1"
      ([C-036](../reference/contradictions.md#c-036)). The body is used.
    - The appendix page references are about one page off from the printed pages.
    - Ideal item 1 reads "a depth of less than four (4) is recommended" (unit missing). Feet is used.
    - The body tags the earth-berm top width as Target; the appendix lists it as Target item 9. Same here.
    - 5.04 uses Ideal and Advisory, which the other pretreatment sections do not. Caution is defined but not used.

## References

- Dane County, Wisconsin. Stormwater manual (source of the stone weeper equation, as cited in the 5.04 text; not in
  the 5.04 reference list).
- Faircloth Skimmer (manufacturer website). <https://fairclothskimmer.com/> Shown as an example
  only, not an endorsement. (5.04 spells the name "Fairloth".)
- Iowa Department of Transportation. *Standard Specifications*, Section 4130 (revetment stone).
- Iowa Statewide Urban Design and Specifications (SUDAS). *Design Manual*, Sections 7E-10, 7E-21 and 7E-27;
  *Standard Specifications*, Section 9040. <https://iowasudas.org/>
