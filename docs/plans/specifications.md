---
title: Specifications and details
description: What the ISWMM Design Standards Specifications (January 2023) cover, how they relate to SUDAS, a practice-by-practice summary, where they disagree with current chapters, and the download link.
---

# Specifications and details

The *Iowa Stormwater Management Manual Design Standards Specifications* are construction specifications for eight
stormwater practices, with standard detail drawings. They complement the design pages: the design page says what to
build and how big; the specification says what materials to use, how to place them, how to check the work and how to
pay for it.

This page summarizes them and links to the file. It does not reproduce them. Copy the specification text from the
source document into the project manual and edit it for the project.

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Document** | ISWMM Design Standards Specifications, Iowa DNR, January 2023. 51 pages: 8 specifications and 9 detail drawings. |
    | **Download** | [Specifications and details (PDF)](https://www.iowadnr.gov/media/7416/download?inline) |
    | **Format** | SUDAS-style, in three parts: General (including measurement and payment), Products, Execution. |
    | **Practices covered** | Infiltration trenches, bioretention, bioswales, soil quality management and restoration, dry swales, pervious concrete, porous asphalt, permeable interlocking concrete pavers. |
    | **Builds on** | [SUDAS Standard Specifications](https://iowasudas.org/manuals/specifications-manual/) and the Iowa DOT *Standard Specifications for Highway and Bridge Construction*, both as in effect when the project is bid; ASTM and AASHTO standards. |
    | **Not yet covered** | Sand filters, grass swales, filter strips, forebays, wetlands, ponds, outlet structures, green roofs, tree trenches and planters, rainwater harvesting, native seeding, step-pool conveyance. |
    | **Winter** | No winter or salt content. Cold- and hot-weather placement limits appear only for pervious concrete. |

## How the specifications relate to SUDAS

The Statewide Urban Design and Specifications program (SUDAS) publishes the standard design manual and construction
specifications most Iowa cities use. The ISWMM specifications are written as a supplement to it:

- **Same format.** Each section has Part 1 General (section includes, description, submittals, substitutions,
  delivery and handling, scheduling, special requirements, measurement and payment), Part 2 Products and Part 3
  Execution, like a SUDAS section. Pay items follow SUDAS conventions (aggregates by the ton, fabric and pavement by
  the square yard, underdrain by the linear foot, modified soil by the cubic yard, observation wells and cleanouts by
  the each, soil quality restoration by the square foot or as specified).
- **SUDAS sections referenced, not repeated:** Section 2010 (earthwork, topsoil, excavation classes), 4040 (Type 1
  subdrains, cleanouts and outlets), 7010 (concrete pavement forms and joints) and 9010 (seeding and compost).
- **Iowa DOT materials referenced:** Section 4110 Gradation No. 1 sand; 4115 Gradation No. 3 (ASTM No. 57) filter or
  subbase aggregate; 4122 Gradation No. 13 (ASTM No. 2) storage aggregate; 4125 Gradations No. 20 and 21 (ASTM No. 7 and
  No. 8) choker and bedding aggregate; 4196 engineering fabric.
- **Where they could overlap.** Chapter 8 already points designers to the SUDAS Design Manual for permeable
  interlocking pavers. If SUDAS now also specifies a practice, the ISWMM specification should cite SUDAS and keep only
  what is specific to stormwater, so Iowa does not have two different statewide specifications. *(proposed; check
  against the current SUDAS edition)*

## Practice-by-practice summary

| Specification (as headed in the 2023 file) | Design page | What it covers |
| --- | --- | --- |
| **Infiltration trenches** ("Chapter 5, Section 2") | [Infiltration trenches](../infiltration/trenches.md) | Excavation without compacting the trench bottom; filter sand base; washed river rock storage placed in lifts to a set relative density; engineering fabric over the storage layer; filter aggregate cap; observation well on a concrete pad. |
| **Bioretention system** ("Chapter 5, Section 4") | [Bioretention](../filtration/bioretention.md) | Aggregate subbase (ASTM No. 57), optional choker (No. 7 or No. 8), slotted underdrain and cleanouts, optional fabric, modified soil and hardwood mulch. Modified soil: loamy sand or sandy loam of {{ v('bio_media_sand_pct') }} sand, up to {{ v('bio_media_compost_max_pct') }} organic material and up to {{ v('bio_media_topsoil_max_pct') }} low-clay topsoil, placed in {{ v('cp_spec_media_lift_in') }} lifts and overfilled {{ v('cp_spec_media_overfill_pct') }} to settle naturally or by soaking. Mulch {{ v('cp_spec_mulch_depth_in') }} where specified. |
| **Bioswales** ("Chapter 5, Section 5") | [Bioswales](../conveyance/bioswales.md) | As bioretention, for a linear swale: underdrain, aggregate subbase, check dams, the same modified soil placed the same way, and surface stabilization. |
| **Soil quality management and restoration** ("Chapter 5, Section 6 (7.03 new format)") | [Soil health and soil quality restoration](../planning/soil-health.md) | Protection of healthy soil areas during construction (Methods 1 and 2) and restoration Methods 3 to 8: deep tillage, topsoil salvage and re-spread, topsoil plus tillage, compost substitution, building a profile with compost and sand, and a compost blanket of {{ v('cp_spec_compost_blanket_in') }} over aerated turf. Target profile {{ v('sqr_target_depth_in') }} deep at a bulk density of {{ v('sqr_bulk_density_max_g_cm3') }} or less. Verification with {{ v('sqr_shovel_tests_per_ac') }} shovel test and {{ v('sqr_penetrometer_tests_per_ac') }} rod penetrometer tests per acre, reaching {{ v('cp_spec_sqr_test_depth_in') }} below the treated depth. The soil management plan and SWPPP must be kept on site. |
| **Dry swales** ("Chapter 9, Section 3") | [Bioswales](../conveyance/bioswales.md) (no current design section) | Filter soil matrix of sand and compost over filter sand and underdrain, with control berms. |
| **Pervious portland cement concrete** ("Chapter 10, Section 2") | [Permeable pavement](../infiltration/permeable-pavement.md) | Underdrain ({{ v('cp_spec_pavement_collector_in') }} collectors and 4 in laterals by default), filter aggregate, mix design (void content {{ v('pp_min_pc_void_pct') }}, unit weight {{ v('cp_spec_pcc_unit_weight_pcf') }}), NRMCA-certified crews, a test panel, placement only between {{ v('cp_spec_pcc_placement_temp_f') }}, 7-day plastic cure, density testing. |
| **Porous hot mix asphalt** ("Chapter 10, Section 3") | [Permeable pavement](../infiltration/permeable-pavement.md) | Polymer-modified binder, mix with at least {{ v('cp_spec_hma_void_min_pct') }} air voids and {{ v('cp_spec_hma_binder_pct') }} binder, draindown and stripping tests, storage aggregate in lifts of no more than {{ v('cp_spec_storage_lift_in') }}, {{ v('pp_filter_layer_in') }} filter aggregate, placement temperatures, and no traffic for at least {{ v('cp_spec_hma_no_traffic_hr') }} after final rolling. |
| **Permeable interlocking concrete pavers** ("Chapter 10, Section 4") | [Permeable pavement](../infiltration/permeable-pavement.md) | Pavers to ASTM C936 from an approved list, edge restraints, storage aggregate in lifts of no more than {{ v('cp_spec_storage_lift_in') }}, {{ v('pp_filter_layer_in') }} filter aggregate, {{ v('cp_spec_picp_bedding_in') }} bedding, void filler, plate compaction and protection from construction traffic. |

**Standard details** (scanned drawings at the end of the file): infiltration trench; bioretention with and without
filter sand; three dry swale variants (control berm and underdrain arrangements); pervious concrete; porous asphalt;
permeable pavers. The drawings are low-resolution scans; redrawn, downloadable versions are planned. *(proposed)*

All sections share the same construction protection steps: finish grading and utilities first, install sediment
controls upstream, keep heavy equipment off the subgrade or soil media, and protect the finished practice from
construction traffic and stockpiles. These are stated once on
[Construction and protection](../planning/principles/construction.md).

## Where the specifications disagree with the design chapters

The specifications were issued after most design chapters and were never added to the section mapping. Several items
do not match. Each is tracked in the [contradictions register](../reference/contradictions.md):

| Topic | Specifications (2023) | Design chapter | Issue |
| --- | --- | --- | --- |
| Permeable pavement build-ups | No bedding under porous asphalt; no separate storage layer under pervious concrete; paver bedding {{ v('cp_spec_picp_bedding_in') }} | Chapter 8 (2019): 2 in No. 8 bedding under porous asphalt; No. 57 storage under pervious concrete; paver bedding {{ v('pp_paver_bedding_in') }} | C-028 |
| Underdrain diameter | 4 in pipe unless specified; under pavements {{ v('cp_spec_pavement_collector_in') }} collectors and 4 in laterals | Chapter 8: {{ v('pp_subdrain_min_diameter_in') }} minimum (8 in for camera inspection). 7.04 (2024): {{ v('underdrain_min_diameter_in') }} minimum | C-019 |
| Bioretention and filter media | {{ v('bio_media_sand_pct') }} sand for bioretention; 60-80% sand plus compost for dry swales | 7.04 (2024): different mix for planters with trees | C-018 |
| Compost in soil quality restoration | Compost used by default in Methods 5 to 8 | Chapter 11 (2024 draft): compost discouraged under native plantings (weed seed) | C-030 |
| Soil quality restoration test depth | {{ v('cp_spec_sqr_test_depth_in') }} below the treated depth | 7.03 (2016): 4 in below for the shovel test; Chapter 11 draft: screwdriver test | C-043 |
| Filter sand for sand filters | Iowa DOT 4110 Gradation No. 1 | 10.02 (2009): "Iowa DOT Fine Aggregate No. 10" | C-040 |
| Dry swales | A specification and three details exist | No current design section | C-118 |
| Fill compaction under permeable pavement | Fill compacted to 92% of standard Proctor density; "do not over-compact" (all three pavement sections) | Chapter 8 (2019): where a low-CBR subgrade must be compacted, at least 95% of standard Proctor | New; reported for the register |

!!! warning "Correction"

    - **Old section numbers (C-117).** Every specification is headed with an old chapter and section number ("Chapter 5,
      Section 4" and so on). The table above links each to its current page.
    - **Paver void filler.** The PICP section calls for Iowa DOT 4125 "Gradation No. 21 (AASHTO M 43/ASTM D 448,
      Size 1)". Gradation No. 21 is ASTM **No. 8**, as the same document says elsewhere and as Chapter 8 states; ASTM
      Size 1 is a 2.5 to 3.5 in stone.
    - **Pervious concrete, Part 3.2.A** says "excavating for the permeable paver system", a copy from the paver section.
    - **Infiltration trench observation well** is described as "perforated or slotted" pipe listed as "solid wall" PVC.
      Use perforated or slotted pipe of the listed materials.
    - Spelling in the source ("compliment" for complement, "MEASAUREMENT") is not carried into project manuals.

!!! note "Proposed additions"

    - **Missing specifications**, in priority order: native seeding and planting (from [Native landscaping](../planning/vegetation.md)),
      step-pool and regenerative conveyance, outlet and diversion structures, sand and media filters, tree trenches and
      planters, forebays.
    - **Shared materials tables**: one aggregates table (storage, filter, choker, bedding and filter sand, with Iowa DOT
      gradation and ASTM size) and one soil media page, used by both the specifications and the design pages. See
      [Underdrains, aggregates and media](../components/underdrains-media.md).
    - **Winter items**: no sand on permeable pavement, low-salt winter maintenance and cold-weather placement limits
      stated in each pavement specification, linked to [Winter operations](../planning/principles/winter.md).
    - **Editable downloads**: Word versions of each section for spec writers, and redrawn details (PDF and CAD).

!!! question "For the committee"

    - Should stable specifications (bioretention media, soil quality restoration, permeable pavement) move into SUDAS
      over time, with this manual keeping only stormwater-specific additions?
    - Brand-name admixtures in the pervious concrete section and the ACI 522.1 edition cited may be out of date. Who
      should keep product references current?
