---
title: Detention retrofits and hybrids
description: Rules for practices in series, hybrid designs (bioretention in detention, pavers over subsurface storage, wetland and wet pond blends) and retrofits of older detention basins.
---

# Detention retrofits and hybrids

Many sites use more than one practice, or combine two practice types in one footprint. Many older basins also do
little for the small, frequent storms that cause most channel erosion. This page sets the rules for three situations:

- **Practices in series:** several practices that together treat the water quality volume (WQv).
- **Hybrid designs:** two practice types combined in one footprint, such as bioretention inside a detention basin.
- **Retrofits:** upgrading existing detention basins.

It comes from 9.12 (2019). The rules for practices in series apply to **every** practice in the manual, not just
detention.

!!! info "Related pages"

    - Urban flood storage and recreation in detention basins (multi-use depth limits): see
      [Dry and extended dry detention](dry-detention.md).
    - Design of each practice: [stormwater wetlands](wetlands.md), [wet ponds](wet-ponds.md),
      [dry detention](dry-detention.md), [underground detention](underground.md),
      [bioretention](../filtration/bioretention.md), [permeable pavement](../infiltration/permeable-pavement.md).
    - Water quantity in a series is checked with routing models of the whole system: see
      [Storage routing](../components/storage-routing.md).

## Practices in series

Using several practices in a row (a "treatment train") is a recommended approach. But no single practice should be
overloaded: an undersized practice performs worse, looks worse and needs more frequent maintenance.

### Design rules

When several practices together meet a water quality goal:

- **Minimum share.** Size each practice to manage at least {{ v('treatment_min_pct_wqv') }} of the WQv of the area that
  drains directly to it, plus any WQv not treated by practices upstream. <span class="em em-target">Target</span>
  Whether a practice that treats a smaller share earns credit is up to the local jurisdiction; check local codes. IDALS
  workbooks 7382 and 8946 handle it differently (no credit, or the full WQv and flow passed to the next practice).
- **No over-treatment trading.** A practice may not claim more than {{ v('treatment_max_pct_wqv') }} of the WQv of its
  own upstream area, or WQv already managed by a practice upstream. Extra treatment in one area cannot make up for too
  little treatment in another. <span class="em em-essential">Essential</span>
- **Pretreatment** sized for every area that has not already passed through pretreatment or treatment upstream.
  <span class="em em-essential">Essential</span> See [Pretreatment](../pretreatment/index.md).
- **Off-site runoff.** Bypass untreated off-site runoff around the series, or size the practices to manage it.
  <span class="em em-target">Target</span> See [Off-site flow](../hydrology/offsite-flow.md).
- **Entry velocities.** Show that points where water enters each practice will not erode: velocity no more than
  {{ v('bio_entrance_velocity_max_fps') }} in the 10-year storm and {{ v('dx_series_entry_velocity_100yr_fps') }} in the
  100-year storm. <span class="em em-essential">Essential</span>
- **Connections.** Show the capacity of the inlets, pipes or surface overflow paths that connect the practices for the
  1-year through 100-year storms. <span class="em em-target">Target</span>
- **Total.** Together the practices treat 100% of the site's WQv. Where runoff leaves the last practice, confirm every
  Unified Sizing Criteria element required by the jurisdiction is met. <span class="em em-essential">Essential</span>
- <span class="cr">:material-snowflake: **Winter:** In a series, the first practice takes most of the winter sand and the highest salt
  concentrations. Make it the one that is easiest to clean out and that tolerates salt (for example a forebay or sump,
  not a bioretention cell).</span>

### Documentation

For a series of water quality practices, submit:

1. Calculations showing each practice treats at least {{ v('treatment_min_pct_wqv') }} of the WQv of its direct
   drainage area, plus any WQv left untreated upstream.
2. Pretreatment sizing calculations.
3. Entry velocity calculations for the 10-year and 100-year storms.
4. Capacity calculations for the inlets, pipes or overflow paths connecting the practices, for the 1-year through
   100-year storms (as needed).
5. A summary table showing the share of the WQv each practice treats, totaling 100% (example below).

??? example "Example WQv compliance table (9.12 Table 9.12-2-1)"

    | Practice | Area | Impervious | Rv | WQv of own area | Untreated WQv from upstream | Total WQv to practice | WQv treated | % treated | Untreated WQv passed on | Downstream practice |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | Green roof | 0.50 ac | 100% | 0.950 | 2,155 cf | 0 | 2,155 cf | 1,724 cf | 80% | 431 cf | Bioretention cell 2 |
    | Bioretention cell 1 | 2.00 ac | 50% | 0.500 | 4,538 cf | 0 | 4,538 cf | 2,723 cf | 60% | 1,815 cf | Bioretention cell 2 |
    | Bioretention cell 2 | 1.00 ac | 50% | 0.500 | 2,269 cf | 2,246 cf | 4,515 cf | 3,160 cf | 70% | 1,354 cf | Stormwater wetland |
    | Stormwater wetland | 20.00 ac | 65% | 0.635 | 57,626 cf | 1,354 cf | 58,981 cf | 58,981 cf | 100% | 0 | Discharge from site |

    WQv = Rv × {{ v('wq_rainfall_in') }} × area. Every practice treats at least 30% of what reaches it, and the
    wetland treats the rest, so the site's full WQv (66,588 cf) is treated. All values check.

!!! warning "Correction"

    9.12 prints the minimum share as "{30%}", with editing braces left in, in the documentation list. The same rule
    appears without braces in the design rules. The minimum is {{ v('treatment_min_pct_wqv') }}, as a recommendation;
    credit below it is a local decision.

## Hybrid designs

### Bioretention within detention

Bioretention cells can sit inside the footprint of a dry or extended dry detention basin, and a bioretention cell can
itself have detention storage above it. The soil media must be protected from compaction by long-standing deep water,
and extended detention must drain quickly enough to protect the plants.

- Keep ponding depths above the level surface of the bioretention cell within these limits:
  <span class="em em-essential">Essential</span>

    | Storm | Recommended depth | Allowable depth |
    | --- | --- | --- |
    | WQv | {{ v('bio_ponding_wqv_in') }} | |
    | CPv | {{ v('bio_ponding_cpv_rec_in') }} | {{ v('bio_ponding_cpv_max_in') }} |
    | 10-year | {{ v('dx_bio_ponding_10yr_rec_in') }} | {{ v('bio_ponding_10yr_max_in') }} |
    | 100-year | {{ v('dx_bio_ponding_100yr_rec_in') }} | {{ v('bio_ponding_100yr_max_in') }} |

- **Do not over-detain the CPv.** Release it at no less than {{ v('bio_release_min_pct_allowable') }} of the maximum
  allowable CPv release rate, so drawdown is not stretched over several days, which makes it hard to keep a diverse
  planting. Review the modeled water levels during drawdown and choose plants for the expected depth and duration of
  flooding. <span class="em em-target">Target</span>
- Likewise, use multi-stage outlets that release the 2-year through 100-year storms at no less than
  {{ v('bio_release_min_pct_allowable') }} of the allowable rates, to meet the Unified Sizing Criteria while limiting how
  long deep water stands. <span class="em em-target">Target</span>
- Select plants with care where flooding is deeper or longer. See
  [Native landscaping and vegetation](../planning/vegetation.md).

!!! warning "Correction"

    9.12 ends this rule with an unwritten placeholder: "Note plant selection resource based on inundation levels and
    duration." The link above to the vegetation page stands in for it. The WQv ponding depth here differs from the
    bioretention section (C-025).

### Permeable pavers with subsurface detention

Extra stone, or stormwater chambers, below permeable pavement can detain larger storms. Chambers can reduce the depth or
footprint of the stone. When pairing permeable pavement with subsurface detention:

- **All WQv flow passes through the pavement surface.** The exception: roof drains may be piped directly to the
  subsurface stone or chambers. Size the pavement surface area to meet this on
  [Permeable pavement](../infiltration/permeable-pavement.md). <span class="em em-essential">Essential</span>
- **Decide how larger storms enter the storage**, either: <span class="em em-essential">Essential</span>
    - a larger pavement area that can take in these storms; or
    - another entry: surface inlets that catch flow beyond the pavement's capacity and send it into a chamber system or
      distribution pipes in the stone. Chambers may be needed as a manifold so water enters the stone fast enough to
      avoid surcharging upstream.
- **Multi-stage outlet** on the subsurface storage that limits releases to the allowable rates.
  <span class="em em-essential">Essential</span> Design guidance for the storage and outlet is on
  [Underground detention](underground.md).
- <span class="cr">:material-snowflake: **Winter:** Plowed snow piled on permeable pavement clogs it with sand and grit, and its
  meltwater carries chloride into the stone. Keep snow storage off the paver area.</span>

!!! warning "Correction"

    9.12 refers to "Section 8.01" for paver sizing. Permeable pavement is Section 8 in the current manual (now
    [Permeable pavement](../infiltration/permeable-pavement.md)).

### Wetland and wet pond combinations

**Case 1: separate practices**, divided by an earthen berm, dam or ridge. A pipe connection and an auxiliary spillway
are usually needed to pass water from the upstream practice to the downstream one.

- Size the upstream pond or wetland to manage at least {{ v('treatment_min_pct_wqv') }} of the WQv of its direct
  drainage area, plus any WQv not treated upstream. <span class="em em-essential">Essential</span>
- The downstream practice manages the rest of the WQv. <span class="em em-essential">Essential</span>
- Design each practice by its own page ([wetlands](wetlands.md), [wet ponds](wet-ponds.md)).
- Route the combined system to show outflows are below the allowable rates. <span class="em em-essential">Essential</span>

**Case 2: blended, not separate.** The two sets of rules conflict: a wetland allows no more than
{{ v('dx_wetland_pool_zones_max_pct') }} of its pool area deeper than {{ v('shallow_zone_depth_ft') }}, while a wet pond
allows no more than {{ v('pond_shallow_area_max_pct') }} of its pool area in shallow zones. A blend can fall between.

- Set the required pool volume (shallow plus deep pool volume) from the share of the pool surface deeper than
  {{ v('shallow_zone_depth_ft') }}: <span class="em em-essential">Essential</span>
    - {{ v('dx_wetland_pool_zones_max_pct') }} or less: at least {{ v('wetland_pool_wqv_multiple', 'value') }} × WQv
      (follow the [wetland](wetlands.md) rules).
    - {{ v('dx_blend_pond_threshold_pct') }} or more: at least {{ v('pond_pool_wqv_multiple', 'value') }} × WQv (follow
      the [wet pond](wet-ponds.md) rules).
    - In between: add 10% of the WQv for each {{ v('dx_blend_step_pct') }} step in the deeper share (Table 9.12-3.2,
      below).
- Mark separate wetland and wet pond zones on the plans, and design each zone by its own page.

??? example "Table 9.12-3.2: required pool volume for blended designs"

    | Share of pool surface deeper than 1.5 ft | Pool volume, at least this share of the WQv |
    | --- | --- |
    | Below 35% | 100% (wetland rules) |
    | 35% | 100% |
    | 40% | 110% |
    | 45% | 120% |
    | 50% | 130% |
    | 55% | 140% |
    | 60% | 150% |
    | 65% | 160% |
    | 70% | 170% |
    | 75% | 180% |
    | 80% | 190% |
    | 85% | 200% |
    | Above 85% | 200% (wet pond rules) |

    9.12 does not say how to treat values between rows. Until the committee decides, use the next row up (for 47%,
    use 50% → 130%). The wetland and wet pond workbooks (7412, 7413) contain an interpolation formula.

!!! info "What counts as \"shallow\""

    9.12 and the wetland workbook split shallow and deep at {{ v('shallow_zone_depth_ft') }}. The wet pond section uses
    a 1-3 ft safety bench, and the wet pond workbook defaults to 3 ft (C-106). The table above uses
    {{ v('shallow_zone_depth_ft') }}.

## Retrofits of existing detention

Many older basins were sized without considering small storms. They often have a single-stage outlet too large to
control small storms, and not enough storage for the 100-year storm. Retrofitting can shift a basin from being
marginally effective in rare storms to working well in frequent ones. 9.12 notes that most Iowa rainfall events are
smaller than the CPv storm ({{ v('dx_events_below_cpv_pct') }} by its figure, uncited; see C-048), so managing them
well gives the biggest reduction in flash flooding and channel erosion in urban watersheds.

Retrofits are divided by drainage area at {{ v('retrofit_large_site_ac') }}.

<span class="cr">A city or county with many older basins can rank them for upgrades or conversion to wetlands as part of a
[green infrastructure program](../stormwater-in-iowa/city-gi-program.md#fit-gi-into-existing-plans-and-codes).</span>

### Small-scale retrofits ({{ v('retrofit_large_site_ac') }} or less)

These serve a single site or development. They can be adapted to provide extended detention of the CPv, or to treat
water quality.

1. **Can it be adapted?** Check whether the basin's shape and topography allow water quality features, such as a
   bioretention cell or a stormwater wetland (see [Hybrid designs](#hybrid-designs)).
2. **Model the existing basin** with TR-55, using its existing storage and outlet, for storms from the WQv event to the
   {{ v('dx_retrofit_model_storm_yr') }}, 24-hour storm. Existing basins often show little reduction in small storms and
   may overtop in longer, larger storms.
3. **Review the outlet.** Is it single-stage or multi-stage?
4. **Design a multi-stage outlet.**
    - A smaller low stage may be needed to provide extended detention of the WQv or CPv, or to reduce peak flows as much
      as possible. <span class="em em-target">Target</span>
    - Check whether this storm can be held without overtopping the basin, and adjust the outlet to prevent overtopping.
      <span class="em em-target">Target</span>
5. **Control larger storms** with higher stages. Meeting the Unified Sizing Criteria is encouraged but often not
   feasible in older, undersized basins.
    - Pass the {{ v('dx_retrofit_primary_small_yr') }} storm through the primary spillway (outlet pipe) without
      overtopping. <span class="em em-target">Target</span>
    - Larger storms may overtop the basin. Provide a well-defined auxiliary spillway
      {{ v('aux_spillway_below_crest_ft') }} below the crest of the rest of the dam or grading.
      <span class="em em-essential">Essential</span>
    - Check flow spread and velocity over the auxiliary spillway so the {{ v('aux_spillway_design_storm_yr') }} storm
      stays within the defined spillway. Decide on erosion protection from how often it will overflow and how fast.
      <span class="em em-essential">Essential</span> See [Embankments, spillways and dam safety](../components/embankments.md).
6. **Review how the basin's function changes.**
    - How do outflows change in each storm? Will higher outflows in large storms harm property or structures
      downstream?
    - How do high water levels in the basin change? Will flood risk rise for structures, property or vehicles in or
      upstream of the basin? <span class="em em-essential">Essential</span>
    - Then decide whether the retrofit is advisable.

### Large-scale retrofits ({{ v('retrofit_large_site_ac') }} or more)

These serve several sites or a region. They can be adapted into extended dry detention basins, stormwater wetlands or
wet ponds. The steps are the same as for small retrofits, with these differences:

1. **Is there room** to convert the basin to [extended dry detention](dry-detention.md), a
   [stormwater wetland](wetlands.md) or a [wet pond](wet-ponds.md)? Design by the applicable page.
2. Model from the WQv event to the {{ v('dx_retrofit_model_storm_yr') }} storm, and review the outlet, as above.
3. A smaller low stage may be needed to try to provide extended detention of the WQv or CPv, or to maximize peak
   reductions. Adjust the outlet to prevent overtopping. <span class="em em-target">Target</span>
4. Pass the {{ v('dx_retrofit_primary_large_yr') }} storm through the primary spillway without overtopping.
   <span class="em em-target">Target</span> Provide a well-defined auxiliary spillway
   {{ v('aux_spillway_below_crest_ft') }} below the crest, and check that the {{ v('aux_spillway_design_storm_yr') }}
   storm stays within it, with erosion protection as needed. <span class="em em-essential">Essential</span>
5. **Flood risk.** Retrofits must not substantially increase the risk of flooding buildings upstream of or around the
   basin. At this scale this is often what decides whether a retrofit is possible.
   <span class="em em-essential">Essential</span>

**For all retrofits**

- Raising a dam, changing a spillway or changing how a dam operates can require a DNR dam permit. See
  [Dam safety permits](../components/embankments.md#dam-safety-permits).
- <span class="cr">:material-snowflake: **Winter:** Older basins are often used for snow storage. A retrofit adding bioretention, a
  wetland or a small low-flow orifice should include a snow storage plan that keeps plowed snow off the new features,
  and a freeze-resistant low stage.</span>

!!! note cr "Additional guidance"
    9.12 has no figures, no construction or maintenance guidance and no case studies. The committee may want to add
    before-and-after retrofit examples (the urban flood storage retrofit figure in 9.10 is one candidate), schematics of
    the hybrid designs and a series flow chart. The {{ v('dx_retrofit_model_storm_yr') }} storm check also needs a
    rainfall source; see [Larger storms and changing rainfall](../planning/principles/larger-storms.md).

## Design checklist

**Practices in series**

- [ ] Each practice manages at least {{ v('treatment_min_pct_wqv') }} of its direct WQv plus any untreated upstream WQv. *(Target)*
- [ ] No practice claims more than {{ v('treatment_max_pct_wqv') }} of its upstream WQv, or WQv treated upstream. *(Essential)*
- [ ] Pretreatment for all areas not already pretreated. *(Essential)*
- [ ] Off-site runoff bypassed or included in sizing. *(Target)*
- [ ] Entry velocities no more than {{ v('bio_entrance_velocity_max_fps') }} (10-year) and {{ v('dx_series_entry_velocity_100yr_fps') }} (100-year). *(Essential)*
- [ ] Connection capacity shown for the 1- to 100-year storms. *(Target)*
- [ ] 100% of the site WQv treated; all required USC elements met where runoff leaves the site. *(Essential)*
- [ ] WQv compliance table submitted.

**Hybrids**

- [ ] Ponding over bioretention within the recommended / allowable depths. *(Essential)*
- [ ] Releases from bioretention-in-detention at least {{ v('bio_release_min_pct_allowable') }} of the allowable rates. *(Target)*
- [ ] Pavers over subsurface detention: all WQv passes through the pavement (roof drains excepted); larger storms have a defined entry; multi-stage outlet. *(Essential)*
- [ ] Separate pond and wetland: upstream practice at least {{ v('treatment_min_pct_wqv') }} of its WQv; downstream practice the rest; combined routing meets allowable rates. *(Essential)*
- [ ] Blended pond and wetland: pool volume from Table 9.12-3.2; wetland and pond zones shown separately. *(Essential)*

**Retrofits**

- [ ] TR-55 model of the existing basin from the WQv event to the {{ v('dx_retrofit_model_storm_yr') }} storm.
- [ ] Multi-stage outlet; low stage for extended detention where possible; no overtopping in that storm. *(Target)*
- [ ] Primary spillway passes the {{ v('dx_retrofit_primary_small_yr') }} storm (small) or {{ v('dx_retrofit_primary_large_yr') }} storm (large) without overtopping. *(Target)*
- [ ] Auxiliary spillway {{ v('aux_spillway_below_crest_ft') }} below the crest, holding the {{ v('aux_spillway_design_storm_yr') }} storm, with erosion protection as needed. *(Essential)*
- [ ] Changes in downstream flows and upstream high water reviewed; no substantial increase in flood risk to buildings. *(Essential)*

<div class="cr" markdown>

**Winter**

- [ ] First practice in a series is the easiest to clean and most salt tolerant.
- [ ] Snow storage plan keeps snow off pavers, bioretention and new low-flow features.

</div>

## References

- Iowa Stormwater Management Manual, Section 9.12, *Stormwater Detention Combinations and Retrofits* (December 2019).
- Center for Watershed Protection. *Urban Subwatershed Restoration Manual Series: Urban Stormwater Retrofit Practices*,
  Version 1.0. August 2007. (Cited in 9.08; a useful retrofit reference.)
