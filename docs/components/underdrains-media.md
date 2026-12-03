# Underdrains, aggregates and media

Bioretention cells, planters, tree trenches, bioswales, sand filters, permeable pavement and
infiltration trenches are built from the same layers: an engineered soil mix or sand, a thin choker
stone, a stone storage layer, and often a perforated underdrain, sometimes with internal water
storage. This page will state those materials and rules once, so every practice page links here and
the numbers always match. It is for designers, specification writers, contractors and plan reviewers.

!!! warning "Not yet written as one page"
    The rules below are scattered across 7.04 (2024, current), 7.06 (2020), 7.07 (2016), Chapter 8
    (2019, current), old Chapter 6 sand filters (2009) and the Design Standards Specifications (2023),
    and several values disagree. The outline lists what this shared page should contain and flags the
    open values. Until it is written, use the practice page and its source. Where an older chapter
    conflicts with a current one, the current chapter governs.

## What the updated section should cover

### Engineered soil media (bioretention family)

| Item | Value | Status |
| --- | --- | --- |
| Sand share (washed concrete sand, Iowa DOT 4110 Gradation 1) | {{ v('bio_media_sand_pct') }} | Adopted |
| Topsoil (A-horizon) share, maximum | {{ v('bio_media_topsoil_max_pct') }} | Adopted |
| Compost share, maximum | {{ v('bio_media_compost_max_pct') }} | Open (C-018): the 7.07 example uses 20% |
| Media depth, cells | {{ v('bio_media_depth_range_in') }} | Open (C-018) |
| Media depth, planters and trenches with trees | {{ v('bio_media_depth_trees_range_in') }} | Open (C-018) |
| Design conductivity of the media | {{ v('bio_media_k_ft_day') }} | Adopted |

- KEEP from 7.06 (2020): topsoil clay under 25% (ribbon test), organic matter 3% or more; never
  over 40% topsoil; compost tests (TMECC) and organic matter 40-60%; "Is compost necessary?"
  guidance; alternative mixes (trees and shrubs 50/40/10; nutrient-sensitive waters 85/15/0).
- KEEP from 7.04 (2024): the planter and tree mix (45-55% sand, 35-45% topsoil, 0-10% compost).
- SETTLE: bioswale media depth (6-12 in in 7.07); dry swale filter soil (60-80% sand with compost in
  the 2023 specifications) and the phosphorus leaching risk from compost (C-018).
- ADD: media acceptance testing before delivery (gradation, organic matter, phosphorus) and in-place
  checks. Link [Construction and protection](../planning/principles/construction.md).
- :material-snowflake: **Winter:** media with enough sand to drain before freezing; how chloride
  affects soil structure (sodium dispersion) and plants; why not to add more compost to "fix"
  salt damage. *(proposed addition)*

### Filter sand (sand filters)

- One sand specification: Iowa DOT 4110 Gradation 1 (specifications, 7.06) vs "Fine Aggregate
  No. 10" and ASTM C33 (2009 sand filters) (C-040). Sand filter conductivity (3.5 ft/day in 2009) vs
  bioretention media.

### Aggregates

- One table of aggregate uses with Iowa DOT section and gradation and the ASTM size: storage stone
  (No. 2, No. 57), choker (No. 8 or 3/8 in chip, 2-3 in thick), bedding (No. 8), filter aggregate,
  underdrain envelope. From the 2023 specifications and Chapter 8.
- Storage stone design porosity {{ v('stone_porosity') }} (open, C-015: 0.30-0.40 across chapters).
- Stone depth below bioretention media {{ v('bio_stone_depth_min_in') }} (open, C-035: the IDALS
  workbooks default to 9 in).
- UPDATE: drop "non-crushed limestone" and "septic rock" (7.05, 2009); use clean, washed crushed stone.

### Underdrains

| Item | Value | Status |
| --- | --- | --- |
| Minimum underdrain diameter | {{ v('underdrain_min_diameter_in') }} | Open (C-019): 4, 6 or 8 in across 7.04, 7.06, 7.07, Ch 8 and specifications |
| Underdrain coverage of the filter area | {{ v('underdrain_coverage_pct') }} | Adopted |
| Permeable pavement subdrain spacing | {{ v('pp_subdrain_spacing_ft') }} | Adopted (Ch 8) |

- KEEP: underdrain flow \( Q = k A_f / 86{,}400 \); pipe set 3 in above the stone base; cleanouts and
  observation ports; outlet control (orifice cap) linked to [Outlet structures](outlets.md); when an
  underdrain is required (permeable pavement below {{ v('pp_underdrain_threshold_in_hr') }}; other
  practices open, C-033).
- SETTLE terms: "underdrain" vs "subdrain" (C-110); pipe material (AASHTO M252 is polyethylene, not PVC).
- :material-snowflake: **Winter:** outlets above the receiving water and protected from ice;
  rodent guards; daylighted outlets with enough grade to drain before freezing.

### Internal water storage (IWS)

- KEEP the 7.06 method: IWS volume \( V_{IWS} = D_{IWS} \cdot A_f \cdot n \); hydraulic residence time
  \( HRT = V_{IWS} / (3600\,Q) \) with a target of {{ v('iws_hrt_target_hr') }} (proposed); at least
  {{ v('iws_unsaturated_media_min_in') }} of unsaturated media above the IWS (proposed); wood chip or
  bark carbon source; stratified layers; five outlet variants.
- KEEP :material-snowflake: **Winter:** the 7.06 weep hole so the upturned outlet does not freeze.
- UPDATE: compute the release rate instead of typing it (IDALS workbook issue, C-092).

### Geotextiles and liners

- Where fabric is used and where it should not be (clogging at the media-stone interface); liners
  for hotspots, karst and foundations (7.04: liner within 10 ft of a basement).

### Specifications

- Link each item to [Specifications and details](../plans/specifications.md) and renumber the 2023
  specifications to the new outline (C-117).

## What the current text says

- 7.06 (2020): media 18-30 in of 75-90% sand, 0-25% topsoil, 0-10% compost; choker 2-3 in of 3/8 in
  chip; at least 12 in of 1-2 in stone with porosity 0.35-0.40; underdrain at least 8 in, 3 in above
  the base; IWS residence time 6-8 hr.
- 7.04 (2024, current): planters and trenches with trees 36-60 in of 45-55% sand; underdrain 4 in
  minimum (8 in where cameras are used); porosity 0.30 and 0.35 in different examples.
- 7.07 (2016): media 6-12 in; underdrain 6 in minimum (8 in recommended); stone drains in 24 hr.
- Chapter 8 (2019, current): No. 2 storage stone with porosity 0.35; subdrains 6 in minimum.
- Specifications (2023): bioretention and bioswale soil 75-90% sand, 0-10% organic, 0-25% A-horizon
  soil, placed in 8-12 in lifts; dry swale 60-80% sand plus compost; 4 in pipe unless noted (6 in
  collectors and 4 in laterals for pavements).
- Sand filters (2009): 18 in washed medium sand; underdrain 6 in (surface) or 4 in (perimeter) in
  Iowa DOT No. 3 stone.

## Updates needed

- Write the shared page and remove the restated rules from each practice page.
- Committee decisions needed: media mix and depth (C-018), underdrain diameter (C-019), stone
  porosity (C-015), stone depth (C-035), sand specification (C-040).
- Specifications conflict with Chapter 8 on underdrains and bedding; check against current SUDAS and
  defer where SUDAS covers a material.

## Related pages

- [Bioretention](../filtration/bioretention.md), [Planters and tree trenches](../filtration/planters-tree-trenches.md), [Bioswales](../conveyance/bioswales.md)
- [Sand and media filters](../filtration/sand-filters.md), [Permeable pavement](../infiltration/permeable-pavement.md), [Infiltration trenches](../infiltration/trenches.md)
- [Specifications and details](../plans/specifications.md)
