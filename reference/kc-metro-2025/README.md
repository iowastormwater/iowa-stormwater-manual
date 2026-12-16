# Kansas City metro regional stormwater standards (2025): review notes

Working notes for the lead's review of the Kansas City metro manual (requested 2026-12-16). Not published.

## What it is

- **APWA Kansas City Metro Chapter, Division V Section 5600, Storm Drainage Systems & Facilities, Version 2025.01**,
  approved 2025-12-10. It combines and replaces APWA 5600 (2011) and the MARC *Manual of Best Management Practices
  for Stormwater Quality* (2012): water quality and quantity in one set of standards. MARC is working on adoption by
  local governments and plans training for designers, reviewers, contractors and maintenance staff.
- Sources: [MARC stormwater management page](https://www.marc.org/environment/environment-plans/stormwater-management);
  [chapter approval news](https://marc.org/news/environment/kansas-city-apwa-chapter-approves-updates-single-set-stormwater-standards-region);
  manual PDF on the chapter site (kcmetro.apwa.org, `.../2026/01/APWA-Section-5600_Storm-Drainage-Systems-Facilities.pdf`).

## Files collected (scratch copies, not in the repo)

| File | Source | Status |
| --- | --- | --- |
| Section 5600 Version 2025.01 (the new manual, 760 pp., InDesign, text layer reads cleanly) | Lead's Box copy (the chapter site refuses automated downloads) | Downloaded 2026-12-16 |
| Supplement to Section 5600 Version 2025.01 (9 pp., 2025-11-07) | marc.org | Read (OCR) |
| KC Compliance Calculator (.xlsm) | marc2.org | Structure and lookup tables read; macros not run |
| Compliance Calculator Start-Up Guide (1 p.) | marc.org | Read |
| GSI Site Activity Plan Template (.xlsm) | marc2.org | Downloaded, not yet reviewed |
| Appendix G component details (CAD .zip) | marc2.org | Not downloaded |
| MARC "apwa-5600-stormwater-standards" PDF | marc.org | Turned out to be the 2011 version (111 pp.) |

## Step 1 findings (2026-12-16)

### Supplement: four items cities found hardest, with adoption alternatives

1. **Applicability triggers.** Alternative 1: new development under 1 ac disturbed and under 10,000 sf impervious
   exempt; redevelopment exempt with no net increase in impervious area; small single-family lots exempt.
   Alternative 2: under 1/4 ac disturbed exempt. Note that a city should not exceed 1 ac (federal MS4 rules).
2. **Rational Method.** The 2025 manual limits it to 40 ac and to the inflow to a single pipe segment (was 200 ac in
   2011). Alternatives: up to 80 ac (no more than 160 ac), single element only, no storage upstream; or not allowed.
3. **Stream setbacks.** 2025 manual starts stream buffers at 20 ac of contributing area (2011: 40 ac; widths 40 to
   120 ft by drainage area). Setbacks earn runoff reduction credit. Alternatives: keep a city's existing ordinance and
   still give the credit; or a higher drainage area threshold.
4. (Fourth item on pages not yet read in detail.)

### KC Compliance Calculator (Excel): method

Close to our calculator's approach. Per drainage area:

- **Required retention volume (RRV)** before reductions, from cover-type Rv values and a percent of the WQv to control
  (**PT%** by project type: new development 85%, redevelopment 40%, public road new 40%, road redevelopment 20%,
  utility 0%; higher factors where the site drains to a combined sewer).
- **Reductions** (subtracted from the RRV): natural area preservation or restoration, sheet flow and downspout
  disconnection, trees (20 cf per preserved tree, 10 cf per new tree).
- **Retention practices** credited at storage × a runoff reduction factor by practice and underdrain: bioretention
  infiltration 1.0, controlled release 0.8; permeable pavement 1.0 / 0.65; infiltration trench 1.0 / 0.65; wetland 0.5;
  wet detention basin 0.1; dry detention infiltration 1.0, controlled release 0.6; subsurface storage 1.0 / 0.5; green
  roof 1.0; blue roof 0.2; cistern 0.5; sheet flow to pervious 0.5; downspout disconnection 0.25; sheet flow to
  natural area 1.0. Credit capped at the WQv reaching each practice; practices in series route the bypass.
- **Material porosities:** bioretention soil 0.30, structural soil 0.40, sand 0.30, storage aggregate 0.40, choker
  0.30, open ponding 1.0.
- **Cover types with Rv and CN** (A/B/C/D): natural area Rv 0 (CN 30/55/70/77); pervious 0.25 (39/61/74/80);
  impervious 0.95 (98); also solar farm (native, gravel), gravel lots and roads, artificial turf (with and without
  underdrain), water surfaces. Assumed impervious cover by zoning for concept work (single family 40%, multifamily
  65%, industrial 85%, commercial 90%).
- **Detention:** a retention-adjusted curve number (CN_R) after retention; the sheet shows for each storm whether
  detention is still needed, then checks modeled peak outflows and maximum ponding against the overtopping elevation.
  Lookup tables include initial abstraction options (Ia = 0.2S, 0.05S).
- **Design summary:** RRV before and after reductions, retention achieved, percent WQv control for the whole site.
  Exports a PDF for submittal.

### First ideas for ISWMM and our calculator (to weigh in later steps)

- A runoff reduction factor by practice and underdrain, instead of our yes/no "Retains volume".
- Cover types we lack: solar farms, gravel lots and roads, artificial turf.
- The retention-adjusted curve number for detention: a clearer, documented way to credit practices in larger storms.
- PT% by project type, and redevelopment rules, as a model for an Iowa applicability table.
- Adoption supplement: a way to offer cities alternatives while keeping one manual.

## Structure of the 2025 manual (PDF page numbers)

| Part | Pages | Contents |
| --- | --- | --- |
| Preamble | 3-6 | Vision for resilient watersheds, Sustainable Stormwater Task Force, why APWA 5600 and the MARC BMP manual were merged |
| 5601 Introduction | 18-23 | Regional standards, applicability, project types, priorities of stormwater management, how to use the manual |
| 5602 Stormwater Management Requirements | 24-53 | Applicability, project types, runoff reduction performance requirements, collection and conveyance requirements, example applications and renderings |
| 5603 Hydrology | 54-68 | Application of methods, meteorology, runoff generation methods, Rational Method, 2D modeling, validation |
| 5604 Preservation and/or Restoration | 69-78 | Performance requirements, preservation practices, restoration practices |
| 5605 Retention and Detention | 79-138 | Performance requirements, retention and detention practices, standardized roadway retention practices |
| 5606 Components (GSI-1 to GSI-11) | 139-223 | Inlets, energy dissipation and pretreatment, area protection, permeable pavements, soil and aggregate media, liners, landscaping, piping, outlets, storage chambers, internal control |
| 5607 Collection | 224-231 | Collection requirements, roadway and parking lot inlets |
| 5608 Conveyance | 232-261 | Overflow routing, pipes, open channels, energy management, floodplain modifications, stream restoration, comprehensive stream management |
| 5609 Operations and Maintenance | 262-279 | Planning, maintenance manual, access and easements, tasks and frequencies, natural area management |
| 5610 Submittals | 280-305 | Stormwater concept analysis, drainage report, drawings, specifications, stream assessment |
| Appendix A to D | 306-335 | Definitions; guidelines for adoption; rainfall tables (depths, nested and temporal hyetographs); KC Compliance Calculator |
| Appendix E Landscaping | 336-350 | Plant matrices and information (trees, shrubs, perennials, grasses, sedges and rushes, wetland plants) |
| Appendix F Scenario examples | 351-413 | Urban mixed-use redevelopment, industrial new, multifamily redevelopment, residential new, small commercial redevelopment (2) |
| Appendix G Component details | 414-467 | Detail templates (inlets, curb cuts, splash pads, weirs, curbs and more) |
| Appendix H Construction specifications | 468-760 | GSI construction specifications |

## Proposed review steps

1. **Inventory, supplement and calculator** (done 2026-12-16).
2. **Requirements (5601, 5602; pp. 18-53):** applicability, project types, the runoff reduction requirement (RRV,
   PT%), collection and conveyance requirements, example applications. Compare with ISWMM's Unified Sizing Criteria
   and our step 6 summaries.
3. **Credits (5604; pp. 69-78):** natural area preservation and restoration, stream setbacks, trees, disconnection,
   soil. Compare with our site design credits (soil restoration, natural areas, native plantings, trees).
4. **Hydrology and detention (5603, 5605.1; pp. 54-68, 79-83):** methods and their limits, rainfall, retention-adjusted
   curve number, detention performance requirements. Compare with our hydrology, outlets and safety checks.
5. **Practices and components (5605.2 to 5606; pp. 84-223):** design criteria, runoff reduction factors, roadway
   practices, components. Compare with ISWMM's practice chapters.
6. **Collection, conveyance and streams (5607, 5608; pp. 224-261).**
7. **Maintenance and submittals (5609, 5610, Appendices D and F; pp. 262-305, 322-413):** maintenance manual,
   concept analysis, drainage report, scenario examples. Compare with our report, checklist and the stormwater
   management plan page.
8. **Appendices E, G and H (plants, details, specifications; pp. 336-760):** skim for material worth adapting.
9. **Synthesis:** recommendations for the calculator and the manual update, and items for the committee.
