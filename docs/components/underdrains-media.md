# Underdrains, aggregates and media

Bioretention, planters, tree trenches, bioswales, sand filters, permeable pavement and infiltration
trenches share the same layers: soil mix or sand, choker stone, storage stone, and often an
underdrain. This page states those rules once for designers, specification writers, contractors and
reviewers.

!!! warning "Not yet updated"
    This section still relies on text spread across 7.04 (2024), 7.06 (2020), 7.07 (2016),
    Chapter 8 (2019), old Chapter 6 sand filters (2009) and the Design Standards Specifications
    (2023), and several values disagree. The proposed outline below shows what the updated section
    will cover. Where an older chapter conflicts with a current one, the current chapter governs.

## Proposed outline

1. **Engineered soil media**: mixes for cells, planters and trees; topsoil and compost tests;
   acceptance testing; media that drains before freezing and how salt affects soil and plants.
2. **Filter sand**: one sand specification and conductivity for sand filters.
3. **Aggregates**: one table of stone uses with Iowa DOT and ASTM gradations, porosity and depths.
4. **Underdrains**: diameter, coverage, placement, cleanouts, outlet control, when one is required,
   and outlets that drain before freezing and stay clear of ice.
5. **Internal water storage (IWS)**: volume, residence time, carbon source, outlet variants and the
   frost weep hole.
6. **Geotextiles and liners**: where fabric helps or clogs; liners for hotspots, karst and
   foundations.
7. **Specifications**: links to each specification, renumbered to the new outline.

## Values in use

**Engineered soil media (bioretention family)**

| Item | Value | Status |
| --- | --- | --- |
| Sand share (washed concrete sand, Iowa DOT 4110 Gradation 1) | {{ v('bio_media_sand_pct') }} | Adopted |
| Topsoil (A-horizon) share, maximum | {{ v('bio_media_topsoil_max_pct') }} | Adopted |
| Compost share, maximum | {{ v('bio_media_compost_max_pct') }} | Open (C-018): the 7.07 example uses 20% |
| Media depth, cells | {{ v('bio_media_depth_range_in') }} | Open (C-018) |
| Media depth, planters and trenches with trees | {{ v('bio_media_depth_trees_range_in') }} | Open (C-018) |
| Design conductivity of the media | {{ v('bio_media_k_ft_day') }} | Adopted |

**Underdrains**

| Item | Value | Status |
| --- | --- | --- |
| Minimum underdrain diameter | {{ v('underdrain_min_diameter_in') }} | Open (C-019): 4, 6 or 8 in across 7.04, 7.06, 7.07, Ch 8 and specifications |
| Underdrain coverage of the filter area | {{ v('underdrain_coverage_pct') }} | Adopted |
| Permeable pavement subdrain spacing | {{ v('pp_subdrain_spacing_ft') }} | Adopted (Ch 8) |

## What the current text says

- 7.06 (2020): media 18-30 in; choker 2-3 in of 3/8 in chip; at least 12 in of 1-2 in stone with
  porosity 0.35-0.40; underdrain at least 8 in, 3 in above the base; IWS residence time 6-8 hr.
- 7.04 (2024, current): planter and tree mix 45-55% sand, 35-45% topsoil, 0-10% compost, 36-60 in
  deep; underdrain 4 in minimum (8 in where cameras are used).
- Chapter 8 (2019, current): No. 2 storage stone with porosity 0.35; subdrains 6 in minimum; an
  underdrain is required below {{ v('pp_underdrain_threshold_in_hr') }}.
- Storage stone porosity {{ v('stone_porosity') }} (open, C-015) and stone depth below media
  {{ v('bio_stone_depth_min_in') }} (open, C-035).
- Underdrain flow \( Q = k A_f / 86{,}400 \). IWS volume \( V_{IWS} = D_{IWS} \cdot A_f \cdot n \);
  residence time target {{ v('iws_hrt_target_hr') }} with at least
  {{ v('iws_unsaturated_media_min_in') }} of unsaturated media above (both proposed).
- 7.04: liner where the practice is within 10 ft of a basement.

## Main updates needed

- Write the shared page and remove the restated rules from each practice page.
- Committee decisions needed: media mix and depth (C-018), underdrain diameter (C-019), stone
  porosity (C-015), stone depth (C-035), sand specification (C-040).
- Specifications conflict with Chapter 8 on underdrains and bedding; check against current SUDAS
  and defer where SUDAS covers a material.
- Add media acceptance testing and winter guidance.

??? info "Detailed notes for the writers"
    <span class="cr">**Media.** Keep from 7.06: topsoil clay under 25% (ribbon test), organic matter 3% or more;
    never over 40% topsoil; compost tests (TMECC) and organic matter 40-60%; "Is compost
    necessary?" guidance; alternative mixes (trees and shrubs 50/40/10; nutrient-sensitive waters
    85/15/0). Settle bioswale media depth (6-12 in in 7.07), dry swale filter soil (60-80% sand
    with compost in the 2023 specifications) and the phosphorus leaching risk from compost (C-018).
    Acceptance: gradation, organic matter and phosphorus before delivery, plus in-place checks; link
    [Construction and protection](../planning/principles/construction.md). :material-snowflake:
    **Winter:** chloride and sodium dispersion; do not add more compost to "fix" salt damage.</span>

    **Filter sand.** Iowa DOT 4110 Gradation 1 (specifications, 7.06) vs "Fine Aggregate No. 10"
    and ASTM C33 (2009 sand filters) (C-040). Sand filter conductivity 3.5 ft/day (2009) vs
    bioretention media. 2009 sand filters: 18 in washed medium sand; underdrain 6 in (surface) or
    4 in (perimeter) in Iowa DOT No. 3 stone.

    **Aggregates.** One table from the 2023 specifications and Chapter 8: storage stone (No. 2,
    No. 57), choker (No. 8 or 3/8 in chip, 2-3 in thick), bedding (No. 8), filter aggregate,
    underdrain envelope. Porosity ranges 0.30-0.40 across chapters (7.04 uses 0.30 and 0.35 in
    different examples). The IDALS workbooks default to 9 in of stone. Drop "non-crushed limestone"
    and "septic rock" (7.05, 2009); use clean, washed crushed stone.

    **Underdrains.** Cleanouts and observation ports; outlet control (orifice cap) on
    [Outlet structures](outlets.md); when other practices need an underdrain follows the most recent guidance for each practice (C-033). Settle
    "underdrain" vs "subdrain" (C-110); AASHTO M252 is polyethylene, not PVC. 7.07 (2016): 6 in
    minimum (8 in recommended); stone drains in 24 hr. Specifications (2023): 4 in pipe unless noted
    (6 in collectors and 4 in laterals for pavements). :material-snowflake: **Winter:** outlets
    above the receiving water, rodent guards, enough grade to drain before freezing.

    **IWS.** Keep the 7.06 method: wood chip or bark carbon source; stratified layers; five outlet
    variants; the weep hole so the upturned outlet does not freeze. Compute the release rate instead
    of typing it in (IDALS workbook issue, C-092).

    **Specifications.** 2023 bioretention and bioswale soil: 75-90% sand, 0-10% organic, 0-25%
    A-horizon soil, placed in 8-12 in lifts. Link each item to
    [Specifications and details](../plans/specifications.md) and renumber the 2023 specifications
    to the new outline (C-117).

## Related pages

- [Bioretention](../filtration/bioretention.md), [Planters and tree trenches](../filtration/planters-tree-trenches.md), [Bioswales](../conveyance/bioswales.md)
- [Sand and media filters](../filtration/sand-filters.md), [Permeable pavement](../infiltration/permeable-pavement.md), [Infiltration trenches](../infiltration/trenches.md)
- [Specifications and details](../plans/specifications.md)
