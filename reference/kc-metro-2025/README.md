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

## Step 2 notes: requirements (5601, 5602; pp. 18-53), read 2026-12-16

**Priorities (Fig. 5601-2).** 1st preserve or restore; 2nd retain on site; 3rd detain on site. Collection and
conveyance ("right sizing" pipes with overland flow paths) and maintenance are listed as necessary parts of every
design. "Volume is currency": retained volume replaces the old BMP value-rating system. Retention volume is credited
toward detention.

**Applicability (5602.1, Figs. 5602-2 and -3).** Applies to all new development and redevelopment that disturbs land.
Exceptions: (1) under 1/2 ac disturbed and under 5,000 sf impervious; (2) single-family or duplex not part of a larger
plan with lot under 1 ac or impervious under 35% of the lot; (3) sites already covered by an approved larger plan that
assumed full build-out. Two yes/no flowcharts.

**Project types (Table 5602-1).** Site development (includes roads built as part of the plan); public roadway
improvements (excludes resurfacing, trails, emergency repairs); utility improvements (exempt from retention and
detention; collection and conveyance still apply).

**Preservation and restoration (5602.3 A).** Not required except stream setbacks (Table 5604-1, separate tract,
maintained in perpetuity; waiver for small streams with functional equivalent). Natural areas in a restricted tract
are assumed to produce no runoff up to the water quality storm (Rv = 0).

RRV reductions (all use P_WQ = 1.37 in and Rv 0.95 for impervious):

| Reduction | Credit | Conditions |
| --- | --- | --- |
| Sheetflow to natural area | 100% of impervious runoff | Natural area >= 0.5 x tributary area (I + P); flow path through it >= tributary flow path, < 5% slope, < 100 ft; pretreatment and energy dissipation |
| Sheetflow to pervious area | 50% | Pervious area >= tributary impervious; flow path >= 15 ft, <= 5% slope; 90% vegetated cover |
| Downspout disconnection | 25% of roof runoff | Non-residential only; pervious area >= roof area; flow path >= 15 ft, < 2.5% slope; energy dissipation; 90% cover |
| Preserved tree | 20 cf per tree | Within the disturbed area, outside natural areas, per 5604.2 B |
| New tree | 10 cf per tree | Per 5604.3 B |

**Retention (5602.3 B).** RRV = P_WQ/12 x (0.00 N + 0.95 I + 0.25 P + Rv_x X) x PT%. Unique covers (Table 5602-4):
solar with native ground 0.40, solar with gravel 0.60, gravel overflow lots and trails 0.60, gravel primary lots 0.80,
gravel public roads 0.95, artificial turf with drainage 0.45, without 0.80, water 1.0. PT% (Table 5602-5): site
development new 85, redevelopment 40 (combined sewer 100 and 85); public roads new 40, redevelopment 20 (combined
sewer 100 and 65, may be waived if not feasible); utility 0. Retention may sit below the primary outlet of a detention
basin. Uncontrolled area: PT% is raised for the controlled area (Eq. 5602-15) so the whole-site requirement is still met.

**Detention (5602.3 C).** Site development: 2-, 10- and 100-yr storms (new); 2- and 10-yr (redevelopment). Fixed unit
release rates (Table 5602-7): 2-yr 0.20 cfs/ac (primary outlet), 10-yr 0.60 (secondary), 100-yr 3.00 (secondary plus
spillway). Public roads: no increase over existing with existing CN = 69 for 2 and 10 yr, or 1.6 cfs/ac. No exemption
for peak timing without a full watershed model. NOAA temporal distributions for detention.

**Retention-adjusted curve number (Eqs. 5602-10 to -14).** V_R in inches over the disturbed area; solve
Q - V_R = (P - 0.2 S_R)^2 / (P + 0.8 S_R) for S_R; CN_R = 1000/(S_R + 10). CN_R differs by storm. Dynamic modeling of the
retention storage is an accepted alternative.

**Procedure (5602.3 D).** Ten steps, documented in the KC Compliance Calculator; checks V_R >= RRV for each drainage
area and for the whole project. Owner need not retain or detain off-site run-on but must convey it.

**Collection (Table 5602-8).** Inlets at sumps and driver decision points; retention practices may do the collecting
(islands, medians, perimeters); gutter spread rules for roads.

**Conveyance (Table 5602-9).** Required for drainage areas of 2 ac or more; under 2 ac use lot-to-lot overland
drainage. Pipes: 10-yr with hydraulic grade at least 0.5 ft below the lowest opening or rim. Open channels: 10-yr in
banks. Crossings: 10-yr (< 45 mph) or 50-yr (>= 45 mph), with upstream and downstream checks for 2- to 100-yr.
Overflow route for the 100-yr storm with **2 ft freeboard** to building openings and operating equipment (IBC);
property not meant to carry water protected from the 2-yr storm.

**Examples (5602.5).** Renderings: parking lot, parking garage, commercial infill, residential neighborhood,
streetscape. Described as ideas, not templates.

### Comparison with ISWMM and our calculator

| Topic | KC 2025 | ISWMM / calculator now |
| --- | --- | --- |
| Water quality storm | 1.37 in | 1.25 in (one Ames gauge; re-analysis recommended) |
| Runoff coefficient | Fixed: 0.95 impervious, 0.25 pervious, 0 natural | Rv = 0.05 + 0.009 I (Schueler) |
| Required share | PT% by project type and new or redevelopment | 100% of WQv; redevelopment left to cities |
| Applicability | Thresholds and flowcharts in the manual | Left to local ordinance |
| Trees | Flat 20 cf preserved, 10 cf new | Canopy interception (about 4 to 24 cf per tree by size and type) |
| Disconnection | 25% roof (non-residential), 50% sheetflow to pervious, 100% to natural area with size and slope tests | Storage in restored soil the water flows to |
| Detention release | Fixed cfs/ac by storm | Lesser of natural and existing 5-yr rates (C-006 open) |
| Practices in larger storms | CN_R for every design storm | Practice kept volume up to the 10-yr; trees to 50-yr |
| Building openings | 2 ft above the 100-yr overflow | 1 ft (3 ft in FEMA floodplains or over 80 ac) |
| Conveyance | 10-yr pipes with 0.5 ft below openings; 2 ac threshold | Checklist item, not computed |

## Step 3 notes: preservation and restoration (5604; pp. 69-78), read 2026-12-16

**Approach.** Only stream setbacks are required. All other preservation and restoration is voluntary and earns RRV and
detention reductions. Natural areas meeting 5604 get Rv = 0 up to the water quality storm. Preserved areas that take no
site runoff can be left out of the disturbed area; those that take runoff, and all restored areas, stay in it.

**Stream setbacks (5604.1, Table 5604-1).** Communities are encouraged to adopt their own; the default applies otherwise.
Measured from top of bank (or the 2-yr bankfull flow), on each side, recorded on a plat, deed, easement or covenant.

| Drainage area | Zone 1 (streamside) | Zone 2 (preservation) | Status |
| --- | --- | --- | --- |
| 40 ac or more | 25 ft | 1% flood extent + 25 ft | Required, no exceptions (engineered channels only if natural design precludes reasonable options) |
| 20 to 40 ac | 10 ft | Greater of 50 ft from Zone 1 or 1% flood extent + 10 ft | Required; relocation allowed with functional equivalent, same setbacks and clear benefits |
| 10 to 20 ac | 5 ft | 45 ft from Zone 1 | Recommended |

Zone 1 allows only utility and road crossings. Zone 2 also allows linear utilities, trails and open-sided structures.
No clearing, grading, fill or paving in either zone without permission. Wider setbacks for unstable streams; meander belt
by a fluvial geomorphologist; geotechnical study where slopes may fail. "Preserve streams as systems, not segmented
project by project."

**Preserved natural area (5604.2 A).** Woods, grassland, wetland or other native community. Criteria: protected in
perpetuity (covenant, easement, restricted lot); each area at least 1/2 ac and 50 ft wide and long; all natural areas on
the site total at least 1 ac; fenced during construction. Areas receiving runoff: average slope at most 5%; at least
75% native species (or under 25% invasive cover); sites needing heavy invasive control count as restoration instead;
management plan with mowing no more than twice a year. Deliverables: plan with slopes and contributing area, fence and
signs, vegetation survey by a landscape architect, forester or ecologist, management plan, covenant language.

**Tree preservation (5604.2 B).** 20 cf each. DBH at least 6 in; inventory by a landscape architect, forester or
arborist (plot sampling for large sites); not invasive (need not be native); protected from construction; work in the
critical root zone needs a certified tree preservation plan.

**Restored natural area (5604.3 A).** Same protection and size rules. Soil restoration (deep tilling, compost) is
required, except where existing infiltration exceeds 0.5 in/hr, the water table or bedrock is within 1.5 ft, soils are
wet, roots of kept trees would be harmed, or slopes exceed 5%. Compost to at least 5% organic matter to 6 in depth,
with soil tests (pH, organic matter, texture). Planting by a landscape architect, forester or ecologist, at least 75%
native. Minimum sizes and spacing (shade trees 1.5 in caliper at 20 to 30 ft; shrubs #3 at 5 to 10 ft; perennials 15
in on center). Seeding cover targets: year 1 75% total (30% native); year 2 85% (50%); year 3 100% (75%). Plant
replacement for three growing seasons. No further disturbance once graded and planted. Management plan for years 1-3
and after.

**Tree planting (5604.3 B).** 10 cf each. Deciduous at least 2 in caliper, evergreen 6 ft, multi-stem 8 ft;
**1,000 cf of rootable soil per tree** to 3 ft depth (street trees with constraints: 150 sf at 3 ft); soil cells or
structural soil allowed; not invasive (state lists); watering during establishment.

### Comparison with ISWMM and our calculator

| Topic | KC 2025 | ISWMM / calculator now |
| --- | --- | --- |
| Stream setbacks | Fixed widths by drainage area (10, 20, 40 ac thresholds), required at 20 ac | Buffer built from elements (stream width, meanders, slope projection, 100-yr flood, access path, extra setback); no fixed widths or area threshold |
| Natural area minimum | 1/2 ac each, 50 ft wide, 1 ac total | 0.25 ac, 35 ft wide (proposed, for committee) |
| Native share | 75% native or under 25% invasive | TSI good condition: invasive woody cover at most 10%, ground cover at least 75% |
| Natural area credit | Rv = 0 to the WQ storm; 100% credit for runoff sent to it (area and slope tests) | Woods and prairie curve numbers by condition; ledger credit by area |
| Restored soil | Required in restored natural areas; 5% OM to 6 in | SQR its own credit; 8 in target, 4 in minimum, OM at least 2% (3-5% preferred) |
| Soil restoration exemptions | Infiltration over 0.5 in/hr, shallow water table or rock, wet soils, tree roots, slopes over 5% | Not listed as exemptions |
| Tree credit | Flat 20 cf preserved, 10 cf new; preserved DBH at least 6 in | Canopy interception by tree type and size; trunk within 20 ft of pavement |
| Tree soil | 1,000 cf per planted tree | 640 cf (small) to 1,420 cf (large) per tree pit |
| Who certifies | Named professionals for surveys, planting plans and tree plans | Forester's or ecologist's letter (default in questions.md) |
| Establishment | Year-by-year cover targets, 3-yr replacement | Native establishment tasks; no cover targets by year |
| Wetlands | Listed as natural areas | Left out of the calculator (lead, 2026-12-10) |

## Held for discussion (lead, 2026-12-16)

Raised during step 2; discuss later, before the step 9 synthesis.

1. Applicability flowchart for ISWMM and calculator step 1 (committee item).
2. Reduced retention share for redevelopment (like KC's 40%), as a committee item and an Assumptions setting.
3. Retention-adjusted curve number in place of the 10-yr practice credit cap (revisit in step 4).
4. KC's fixed release rates per acre compared with Iowa's natural-condition rule on the 10-acre example (background
   for C-006).
5. Design storm methods by place: KC offers NOAA temporal (Huff-type) distributions and recorded rainfall alongside
   nested storms. Could ISWMM and the calculator offer distributions or real storms chosen by location? Read 5603
   and Appendix C in step 4.
6. Regional models: could Iowa DNR's 2D base level engineering (BLE) models, the Iowa Flood Center's models, or city
   models feed the manual or the calculator (receiving-water checks, overflow routes, downstream effects), and is
   there something regional worth building? Ties to questions.md item 89 (city-wide model) and the open StreamStats
   to-dos.

## Proposed review steps

1. **Inventory, supplement and calculator** (done 2026-12-16).
2. **Requirements (5601, 5602; pp. 18-53)** (done 2026-12-16): applicability, project types, the runoff reduction requirement (RRV,
   PT%), collection and conveyance requirements, example applications. Compare with ISWMM's Unified Sizing Criteria
   and our step 6 summaries.
3. **Credits (5604; pp. 69-78)** (done 2026-12-16): natural area preservation and restoration, stream setbacks, trees, disconnection,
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
