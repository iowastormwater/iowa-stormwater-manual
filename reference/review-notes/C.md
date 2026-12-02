# Group C analysis: Old Ch 4 (BMP intro/selection) and NEW 5.01-5.06 (Pretreatment)

Documents reviewed (all read in full; first pages and selected calculation pages rendered to check layout):
7396 (old Ch 4, Sections 1-3), 7368 (5.01), 7656 (5.02), 7657 (5.03), 7658 (5.04), 7659 (5.05), 7660 (5.06).

**Read this before converting anything in Group C.** The text layer of four NEW PDFs (5.02, 5.03, 5.04, 5.05) contains **hidden draft text** behind the printed text. This includes earlier versions of example numbers, placeholder notes, a reviewer comment, and the full text of pasted New Jersey DEP certification letters (one includes a named NJDEP staff contact and email address). None of this shows when the page is rendered, but `pdftotext` and site search would pick it up. The web conversion must be built from the rendered page or the InDesign source files, not from raw extracted text. Specifics are given under each document.

---

## Template shared by the NEW 5.0x BMP sections (5.02-5.06)

Sections 5.02-5.06 use one InDesign template. 5.01 is a shorter "overview" variant. This template is the obvious starting point for a standard BMP page template, so it is recorded exactly here.

**Front matter (every section)**
1. Cover page: "IOWA STORMWATER MANAGEMENT MANUAL" / "5.0X TITLE" / Iowa DNR logo.
2. Table of contents page with two fixed legend lines, *"Refer to the glossary for words in bold black text. Some items of emphasis are in bold blue text."*, and an `ISSUED m.dd.yyyy` stamp.

**Body (numbering pattern `5.0X-n`)**
| # | Heading as printed (TOC wording differs, in brackets) | Subsections |
|---|---|---|
| 5.0X-1 | LAYOUT AND DESIGN [TOC: "LAYOUT & DESIGN" in 5.02-5.04; "DESIGN" in 5.05-5.06] | **A. Summary**: definition paragraph, then two fixed boxed lists, **DESIGN PROCESS OVERVIEW** (5 steps) and **MAINTENANCE REQUIREMENTS** (4 steps), then a hero photo. **B. Applications**: *Most Suitable Locations*, *Key Pollutants of Concern*, *Unified Sizing Criteria* (5.06 moves USC to its own **C. Unified Sizing Criteria**). **C. (or D.) Design Elements and Criteria**: topic subheads in caps (e.g., ACCESS, CONDITION AND DEPTH, STORAGE, SHAPE, CROSS-SECTIONAL GEOMETRY, LONGITUDINAL GEOMETRY, VEGETATION, UNDERDRAINS, OUTLET...). **D. (or E.) Special Case Adaptations** (5.04, 5.05, 5.06 only). |
| 5.0X-2 | SIZING CALCULATIONS [TOC: "CALCULATIONS"] | **A. Calculation Procedure(s)**: numbered steps. **B. Design Example(s)**: worked example that follows the steps. |
| 5.0X-3 | CONSTRUCTION | **A. Pollution Prevention** (5.05: "Erosion and Sediment Control"), with sub-heads EXTERIOR PROTECTION and INTERIOR PROTECTION. **B. Construction Sequencing**. **C. Construction Observation** (bullet checklist). **D. As-Built Requirements** (5.05: "Post-Construction Documentation"). |
| 5.0X-4 | MAINTENANCE | Intro paragraph ("entity responsible ... should be identified"), Activity/Schedule table, three sediment-disposal bullets. 5.04 and 5.06 add ACCESS PATH and ACTIVITIES sub-heads. |
| 5.0X-5 | SIGNAGE RECOMMENDATIONS | One paragraph plus the same "Illustration of an educational sign." |
| 5.0X-6 | GLOSSARY | Two-column term/definition table. |
| 5.0X-7 | RESOURCES [TOC sometimes "RESOURCES AND REFERENCES"] | Reference list. In 5.03 the heading is present but the section is **empty**. |
| 5.0X-8 | APPENDIX | **KEY DESIGN PARAMETER CHECKLIST**: two fixed paragraphs (IDNR does not enforce; "guideline, rather than a standard"), the five category definitions (ESSENTIAL / TARGET / IDEAL / CAUTION / ADVISORY), then a "Quick Reference Checklist" that restates every tagged item from the body, grouped by category, with page numbers. 5.03 also has "Background Information on Vegetated Buffer Calculations". |

**Template devices**
- **Design-criteria tags**: inline coloured labels (ESSENTIAL, TARGET, IDEAL, ADVISORY) at the end of a sentence. Counts:

  | Section | ESSENTIAL | TARGET | IDEAL | ADVISORY |
  |---|---|---|---|---|
  | 5.02 | 8 | 13 | 0 | 0 |
  | 5.03 | 15 | 9 | 0 | 0 |
  | 5.04 | 10 | 26 | 15 | 2 |
  | 5.05 | 10 | 4 | 0 | 0 |
  | 5.06 | 6 | 4 | 0 | 0 |

  **CAUTION is defined in every appendix but never used.** On the web these tags should be structured data (e.g., a `{% criterion level="essential" %}` shortcode), so the appendix checklist can be **generated automatically**. Today it is retyped by hand and has drifted from the body text (examples below).
- **Margin sidebar**: a light-blue outer column holds "NOTE" boxes (cross-references, unit tips) and numbered "Sources: (1)..." notes (5.05 only). This maps directly to web callouts and footnotes.
- **Numbering**: tables "Table 5.0X-s-n" (s = part number); equations "Equation 5.0X-s-n", right-aligned. Figures are mostly **unnumbered** and titled above ("Swale Cross-Section", "Level Spreader - Option 1"), with **numbered callout legends** ("1 - Channel Bottom (4 - 8')"). Only 5.05 numbers its figures ("Figure 5.05-2-1"). Photos carry right-aligned grey captions with a location (e.g., "Ankeny, IA").
- **Worked-example style**: bullet/dash/» hierarchy with values in-line; Hydraflow Hydrographs named as the software; equations pasted in from Word (Cambria Math) or as images (5.02 Manning's equation is in Times).

**Recommended standard BMP page template for the wiki**, derived from the above with gaps filled:
0. Status banner (NEW/committee-updated vs OLD/needs-update), issue date/version, function category, "at-a-glance" card (USC credit badges, pollutant badges, drainage-area limit, space need, maintenance burden, relative cost).
1. Summary
2. Applications and limitations (suitable locations, pollutants, USC credit)
3. Design criteria (tagged), with **required cross-cutting sub-blocks**: Winter operations and salt; Safety; Soils; Larger storms/climate; Cost; Access for maintenance
4. Sizing: procedure, embedded calculator, worked example
5. Construction: only BMP-specific items; link to a shared Construction page
6. Operation and maintenance: BMP-specific schedule table; link to shared disposal/PFAS guidance
7. References
8. Auto-generated design checklist (downloadable PDF/XLSX)

Glossary, signage, the appendix disclaimer, the tag definitions, SWPPP/NPDES text and the WQv calculation steps become shared pages or components that every BMP page links to.

---

## Old Ch 4 BMP Types and Applications (file 7396): Sec 1 General Information for BMPs, Sec 2 Non-Structural Controls, Sec 3 Structural Controls → NEW 4.01 / 4.02 / 4.03

- **Status**: **OLD-format**. Word 2010 to PDF (PDF made 4/12/2016). Every page footer reads "October 28, 2009". 28 PDF pages: title page, S1 (3 p), S2 (1 p), S3 (23 p). Citations are 1987-2001 (Schueler 1987, UDFCD 1992, WEF/ASCE 1992, Clar & Green 1993, US EPA 1993c, Claytor & Schueler 1996, ASCE 1998, City of Sacramento 2000, Georgia Stormwater Manual 2001). No NEW versions of 4.01-4.03 exist (per mapping, the new slots are still filled by this file).
- **Look/branding (first OLD doc)**:
  - Plain black-and-white Word layout; Times New Roman body with Arial in places; no colour and no cover per section (one title page lists the three sections).
  - Header: "Iowa Storm Water Management Manual" on the left, "C4-S3 - Structural Controls" on the right, over a rule. Footer: "Page X of N" centred, "October 28, 2009" on the right. Pages restart at 1 for each section.
  - Section title bold and centred ("Chapter 4- Section 1 General Information for BMPs"). Outline A./1./a./1).
  - Tables and figures are captioned below in bold and centred ("Table C4-S3- 7: Selection and applicability of general application controls"), followed by a "Source: ..." line. Note the inconsistent space after the hyphen in "C4-S3- 7".
  - Figures are low-resolution raster images (8 images, about 80-110 ppi).
- **Purpose & outline**: introduces BMPs, pollutant-removal mechanisms, non-structural practices, structural BMP categories, and a screening/selection process.
  - S1: A. Description and performance of BMPs; B. Goals (peak rate, volume, pollutants); C. Pollutant removal processes (8 mechanisms: sedimentation, flotation, filtration, infiltration, adsorption, biological uptake, biological conversion, degradation).
  - S2: A. Education, recycling, source controls (11-item bullet list); B. Maintenance practices (7 bullets); EPA link.
  - S3: A. Structural BMPs (retention vs detention terminology, 8 categories after the ASCE BMP Database, USC summary); B. Structural control categories (general application / limited application / conventional detention); C. Pollutant removal capabilities; D. Selection guide (6 considerations after ASCE 1998; decision matrix); E. General application control screening process (4 criteria groups); F. Online vs offline; G. Onsite vs regional; H. Controls in series (treatment train).
- **Key technical content**:
  - USC as stated here: WQv = runoff from the first 1.25 in.; Rev "considered part of the WQv"; CPv = 24-h extended detention of the 1-yr, 24-h event; "Qp5" = 2-yr and 5-yr control (25-50 yr may be required locally); Qf = 100-yr.
  - **Internal inconsistency**: the Table C4-S3-7 notes define overbank protection as the **25-yr** event ("peak reduction of the 25-year storm event"), against Qp5 on p.2.
  - "General application" controls are *presumed to remove 80% of average annual TSS*.
  - Limited-application controls cannot meet 80% TSS individually, are hotspot or site-specific, or have high maintenance. Conventional dry detention is for quantity only and goes downstream in a treatment train.
  - Extended dry detention: 24-48 h holding of the WQ storm.
  - Practical TSS floor about 10 mg/L (UDFCD 1992).
  - Online/offline definitions; Qwq is pointed to "Chapter 3, section 7" (old numbering).
  - Regional facilities: advantages and disadvantages; EPA and USACE oppose in-stream regional facilities.
- **Figures/tables/equations/tools**: 10 tables, 8 figures, no equations.
  - Table C4-S3-1: removal processes by BMP type.
  - Tables C4-S3-2/3/4: general, limited and detention BMP lists.
  - Table C4-S3-5: EPA removal ranges.
  - Table C4-S3-6: Georgia removal percentages.
  - Table C4-S3-7: general-application selection matrix covering suitability, performance, drainage area, space, slope, head, depth to water table, residential/ultra-urban use, capital cost and maintenance burden.
  - Table C4-S3-8: limited-application screening.
  - Table C4-S3-9: watershed-area restrictions (star chart, 0-100 ac).
  - Table C4-S3-10: soil-permeability restrictions by soil texture, with minimum infiltration rates from sand 8.3 in/h to clay 0.02 in/h.
  - Figure C4-S3-1: ASCE 1998 decision flowchart (questions: soil well drained? area > 10 ac? depth to bedrock/water table > 4 ft? nutrient goal? irrigated?), ending in a dot-matrix of 9 BMP types.
  - Figures C4-S3-2 to C4-S3-5: offline/online configuration and three Sacramento flow splitters.
  - Figures C4-S3-6 to C4-S3-8: onsite vs regional; treatment train; controls in series.
  - **Check-mark glyphs in Tables 7 and 8 are lost in the text layer** (private-use font characters), so these tables must be rebuilt by hand from the rendered page.
  - **Interactive potential: this is the best source in the manual for an interactive BMP Selection Tool.** Tables 7-10, Figure 1 and the 5.01 applications/pollutant matrices together give the filter set: drainage area, HSG or measured infiltration rate, depth to water table/bedrock, slope, available space (% of impervious area), head available, USC element needed, pollutant of concern / TMDL, hotspot, residential vs ultra-urban, maintenance burden, relative cost. The data must be refreshed and extended to the current BMP list.
  - All figures need redrawing.
- **Redundancy**:
  - The USC summary duplicates 3.01 Unified Sizing Criteria.
  - Pollutant-removal processes overlap 1.01 Stormwater Basics and the "Key Pollutants" parts of every BMP section.
  - The treatment train / "controls in series" text repeats in 5.01 (planning for pretreatment), 5.05 ("Practices in Series", Design Example #3) and 5.06 Applications.
  - Online/offline and flow splitters duplicate 5.05's diversion-structure design (Step 4) and should become one "Flow splitters and offline configuration" page.
  - Onsite vs regional overlaps 1.02 Planning and Design Principles and 9.01/9.12.
  - Non-structural maintenance practices (catch basin cleaning, sweeping) overlap 5.06 and the O&M content in every section.
  - Hotspot definition is repeated in every 5.0x glossary.
- **Outdated / issues**:
  - BMP roster is from the Georgia 2001 manual. It includes practices not in the current ISWMM (organic filters, submerged gravel wetlands, alum treatment, multi-purpose detention).
  - It omits current ones: pretreatment as a category (5.01-5.06), bioswales (7.07), permeable pavement as general application (Ch 8), green roofs and rainwater harvesting (6.x), tree filters (7.04), SQR (7.03), native landscaping (11), regenerative conveyance (12), underground detention (9.13).
  - "Enhanced dry/wet swales" are listed as general-application 80% TSS practices, but the NEW 5.02 covers only pretreatment grass swales. The enhanced/dry/wet swale content from old Ch 9 Sec 3 appears to have **no current home** (see Group summary).
  - Removal tables: EPA 1993c ranges and Georgia 2001 point values (see Pollutant claims below). They are superseded by the International Stormwater BMP Database (2020 summary statistics, which 5.01/5.05 already cite).
  - Dead or aging references:
    - cwp.org "National Pollutant Removal Performance Database (2nd Edition)" (superseded).
    - The EPA "national-menu-best-management-practices" link (page reorganized).
    - bmpdatabase.org (now under WRF).
  - Old cross-references: "Chapter 2", "Chapter 3, section 7", "Chapter 7", "Chapter 1".
  - Typos and garbling: "coil erosion" (soil); "is has been included"; "larger larger projects"; list numbering broken on p.2-3 ("2. Table C4-S3- 2." appears as a list item; "Table C4-S3- 5 and / Table C4-S3- 6" split across pages).
  - "Phosphorus and aluminum" are described as cations held by CEC (phosphate is an anion, so this is technically wrong).
  - Table C4-S3-1 gives "Adsorption" as the main solids-removal process for wetlands, infiltration and biofilters (odd).
- **Cross-cutting coverage**:
  - Winter/salt: a single bullet, "Limited road salting and sanding" (S2).
  - O&M: a selection factor plus a relative "Maintenance Burden" column.
  - Cost: relative "Capital Cost" column (Low/Moderate/High) and regional-cost discussion. This is the **only cost information in the whole group**.
  - Soils: Table 10.
  - Safety, climate, accessibility: none.
- **Recommendations**:
  - Rewrite fully as the gateway to Part "Practices": **"Introduction to BMPs and BMP Selection"**, containing:
    - (a) a short plain-language explanation of removal mechanisms (link from each BMP's "Key pollutants");
    - (b) a **function-based BMP map** (pretreatment, conveyance, infiltration, filtration, storage/detention, reuse, soil and vegetation practices);
    - (c) the **interactive selection tool** built from refreshed versions of Tables 7-10 and Figure 1;
    - (d) a single treatment-train / practices-in-series page that defines the WQv credit rules once;
    - (e) one flow-splitter / online-offline page.
  - Section 2 (non-structural) should grow into a **Source Control and Pollution Prevention** page. It should cover winter salt management (Smart Salting, application-rate guidance, snow storage), and give credited non-structural practices a home: SQR, natural area preservation, tree planting / timber stand improvement, disconnection, all of which the lead wants credited.
  - Drop the Georgia/EPA removal tables or replace them with BMP Database 2020 medians and IQRs, and say clearly that ISWMM credits volume (WQv), not percent removal.
- **Update priority**: **High.** It is the entry point for selecting practices, it is 15+ years old, and its BMP list, removal data and terminology conflict with the NEW chapters.

---

## 5.01 Pretreatment Practices (file 7368; no previous chapter)

- **Status**: **NEW-format** (committee-updated). InDesign 19.4. "ISSUED 6.10.2024". 11 pages (cover, TOC, 9 numbered pages). It was issued about 4 months before 5.02-5.06 and uses older names ("Vegetative Filter Strip", "Hydrodynamic Devices") that the later sections changed.
- **Look/branding (first NEW doc)**:
  - Cover: a deep royal-blue upper block (about 40% of page), a thin pale-cyan band, then white. A thin white vertical rule and box outline frame the white title "IOWA STORMWATER MANAGEMENT MANUAL" (condensed caps). Below sit the section number "5.01" in light blue and "PRETREATMENT" in dark blue. The Iowa DNR logo is bottom centre.
  - Interior: a full-width dark-blue header bar with "IOWA STORM WATER MANAGEMENT MANUAL" and "SECTION 5.01 PRETREATMENT" in small white caps, swapping sides on odd and even pages. A light-blue outer sidebar column holds NOTE boxes.
  - Fonts: Helvetica Neue LT Std Condensed family (Lt Cn body, Md/Bd Cn headings).
  - Part headings are large blue caps ("5.01-1 GENERAL INFORMATION"); letter subheads are blue caps with a thin rule ("A. INTRODUCTION"). Body emphasis is bold blue; glossary terms are bold black.
  - Page numbers sit at the bottom outer corner.
  - Spelling differs: "STORMWATER" on the cover vs "STORM WATER" in running headers.
- **Purpose & outline**: overview and planning chapter for the pretreatment family, with one-page summaries of each pretreatment option.
  - 5.01-1 General Information: A. Introduction; B. Overview (Planning for pretreatment; Documentation with worked example); C. Applications for Stormwater Management (two matrices); D. Maintenance.
  - 5.01-2 Pretreatment Options: A-E summaries of 5.02-5.06.
  - 5.01-3 Glossary.
  - 5.01-4 References (TOC calls it "Resources").
- **Key technical content**:
  - "There should always be some level of pretreatment before stormwater water quality and quantity BMPs (especially important for infiltration based BMPs)."
  - Pretreatment is sized per sub-watershed. Practices in series can combine. Practices **cannot be oversized** to make up for untreated areas. Areas already treated need no second pretreatment.
  - **Credit rule: pretreatment can be credited against WQv, but "should not exceed 10% of the WQv volume passing through that practice."**
  - Documentation example: 60-ac subdivision split into rear yards (40 ac, 35% impervious, Rv 0.365, WQv 66,248 CF), front yards/ROW (16 ac, 60%, Rv 0.59, WQv 42,834 CF) and pond area (4 ac, 20%, Rv 0.23, WQv 4,175 CF). Required pretreatment is 10% of each. The summary table assigns filter strip, swales and forebay with percent provided. All checked: Rv = 0.05 + 0.009I and P = 1.25 in reproduce the numbers.
  - Maintenance: surface practices are inspected visually. Subsurface practices have less storage and need more frequent maintenance and opening for inspection. Proprietary products follow manufacturer guidance plus local rules. Debris goes to a permitted landfill, subject to local rules. Hotspots should have valves or stop logs to isolate spills.
- **Figures/tables/equations/tools**: 6 images (photos of a swale, a filter strip around a wetland, a forebay, an HDS installation and a La Crosse catch-basin sump; one catch-basin sump schematic). Three tables: the documentation example and two applications matrices (USC category × practice; pollutant target × practice, coded PY/PO).
  - **Interactive potential**: a "Pretreatment Plan" worksheet/calculator. The user enters subareas (area, % impervious), it computes Rv, WQv and the 10% target, the user assigns practices and volumes, and it outputs % provided and a report table to paste into the Stormwater Management Plan (ties to 1.05).
- **Redundancy**:
  - The 5.01-2 summaries of each option repeat the Summary paragraphs of 5.02-5.06 (and 5.06's sump schematic is reused verbatim). On the web, 5.01 should be the **landing page of the "Pretreatment" function group** with short cards that link out, not restated text.
  - The pollutant and USC matrices are the same kind of information as Ch 4 Tables 7-8 and should feed the single selection tool.
  - The glossary "Pretreatment" definition differs from the one in 5.02-5.06.
- **Outdated / issues**:
  - **Credit rules are not consistent across the family** (see the table in Group summary). 5.01 says pretreatment may be credited up to 10% of WQv. 5.02 says swales "are not expected to be applied toward meeting Water Quality volume". Yet 5.01's own example credits grass swales with 4,925 CF and filter strips with 1,700 CF, though 5.02/5.03 give no way to compute a "pretreatment volume" for a swale or strip.
  - The pollutant matrix column reads "Total Suspended Solids (TTS)" (typo).
  - "property sized" should be "properly sized"; also "calculaations", "courser".
  - The footnote reads "2020 International Stormwater BMP" (the word "Database" is missing).
  - The reference author is "Clay, Jane" (should be Clary, Jane).
  - TOC "5.01-4 RESOURCES" vs heading "5.01-4 REFERENCES".
  - Section titles do not match 5.03/5.05 as issued ("Vegetative Filter Strip" vs "Vegetated Filter Strips"; "Hydrodynamic Devices" vs "Hydrodynamic Separators"), and the DNR web page uses the older names.
- **Cross-cutting coverage**:
  - O&M: yes, brief.
  - Hotspot spill control: yes (a good, rare safety and contamination item).
  - Winter/salt, cost, climate, safety, construction: none. Winter sanding is a major sediment source for pretreatment, so this is a notable gap.
- **Recommendations**:
  - Make 5.01 the function-group landing page: purpose, the one credit rule, sizing summary across all pretreatment types in one table, planning/documentation worksheet, and a card per practice.
  - Add winter guidance: sanding load, spring clean-out, snow storage away from pretreatment, and the fact that chloride passes through all pretreatment.
  - Add a shared "Pretreatment volume/credit" definition that 5.02-5.06 link to.
- **Update priority**: **Medium.** The content is new and short, but it needs its credit rule reconciled with 5.02-5.06 and its naming harmonized.

---

## 5.02 Grass Swales (file 7656; old Ch 9 Sec 1, 2, 3)

- **Status**: **NEW-format**. InDesign 20.0. "ISSUED 10.16.2024" (PDF modified 12/9/2024). 25 pages (cover, TOC, 23 numbered).
- **Purpose & outline**: grass swales **as pretreatment only** (dry between events), mainly rear-yard swales.
  - 5.02-1 Layout and Design: A. Summary; B. Applications (Most suitable locations, Key pollutants, USC); C. Design Elements and Criteria (Concentrated entry points, Cross-sectional geometry, Channel longitudinal geometry, Vegetation, Utility coordination).
  - 5.02-2 Sizing Calculations: A. Procedure (8 steps); B. Design Example.
  - 5.02-3 Construction (A-D).
  - 5.02-4 Maintenance.
  - 5.02-5 Signage.
  - 5.02-6 Glossary.
  - 5.02-7 Resources.
  - 5.02-8 Appendix (checklist).
- **Key technical content**:
  - Locations: rear-yard swales in easements where tributary impervious cover is < 50% and roofs/patios drain across lawn (TARGET). In commercial/industrial areas, tributary impervious ≤ 1 ac (ESSENTIAL). Where SQR meets WQv, it may already satisfy pretreatment.
  - Concentrated entry: a sediment collection area sized to hold **5% of WQv at 1 ft depth** (example: 1 ac at 100% impervious gives WQv 4,311 CF, 5% = 216 SF, about 15 × 15 ft). Collection-area slope 0.5-1.0% toward the swale. Surface of SUDAS 9040 erosion stone, 3-6 in stone, pavers, ACBs, vegetated block mats or PCC. Recessed 2-3 in below pavement. Optional check dam or slotted board.
  - Cross-section: trapezoidal; bottom 4-8 ft; side slopes ≥ 4:1 (ESSENTIAL), 6:1 preferred; **WQv peak velocity ≤ 1 fps** (ESSENTIAL). The main channel conveys CPv; the 10-yr event conveys without erosion; the 100-yr event conveys without impact to property (ESSENTIAL).
  - Longitudinal: slope 1-4%, with an underdrain if < 2% (per SUDAS Figure 4040.231 Case A Type 1). **Minimum length = 60 s travel at the WQv velocity (L = 60 × V)**. Scour check to the 10-yr event. Optional check dams: crest no wider than the bottom, ≥ 6 in rise at the side slopes, lowest crest ≥ 12 in above the bottom.
  - Design example (1.25 ac, 80% impervious, HSG B, 8 in topsoil at 5% organic matter):
    - Rv = 0.77; WQv = 4,368 CF. Adjusted CN = 97 (from old Eq. C3-S6-3).
    - WQv peak 2.05 cfs (Hydraflow, TR-55). Collection area 20 × 12 ft (240 SF).
    - Channel: 4 ft bottom, 6:1 sides, 2% slope; Manning's n read from the variable-n vs depth chart (n = 0.12 at 6 in). V = 0.87 fps, Q = 3.0 cfs; at 5 in, V = 0.70 fps.
    - Length = 60 × 0.9 = 54 ft.
    - 10-yr check: 4.42 in (Region 6) gives 7.4 cfs; capacity 7.2 cfs at 8 in depth, n = 0.09, V = 1.4 fps.
  - Tables 5.02-2-1 and 5.02-2-2: permissible velocities copied from SUDAS 2F-2 Tables 2F-2.03 and 2F-2.04 (1947 SCS handbook data).
  - Maintenance table: weed inspection ≥ 3×/yr; inspection annually and after ≥ 1.25 in rain; collection area cleaned at 50% full; burns per Section 11.
- **Figures/tables/equations/tools**: 9 images/photos and about 8 vector schematics (collection-area plan and two profiles, swale cross-section, longitudinal slope, check dam, example watershed, collection-area footprint, design cross-section); Manning's n chart (Claytor & Schueler); 2 tables; 1 numbered equation (Manning).
  - **Interactive potential (high)**: a **grass swale calculator** (WQv/adjusted CN, collection-area size, Manning's with depth-dependent n, iterate depth to WQv peak, check V ≤ 1 fps, L = 60V, 10-yr capacity and scour against selectable SUDAS permissible velocity). The same engine would serve the lead's requested **bioswale design spreadsheet tool** (7.07).
  - The variable-n chart should be digitized into the calculator.
- **Redundancy**:
  - Template boilerplate (see list in Group summary): WQv/adjusted-CN steps, SWPPP/NPDES text, construction observation bullets, glossary, appendix disclaimer.
  - The permissible-velocity tables duplicate SUDAS 2F-2. Link to SUDAS or put them on one shared "Channel lining permissible velocity" page used by 5.02, 7.07 and 12.
  - The underdrain detail (SUDAS 4040.231) is repeated in 5.03.
- **Outdated / issues**:
  - **Hidden draft text layer**: older numbers (L = 60 × 0.86 = 51.6 ft, "at least 52 feet" vs the printed 54 ft; V 0.9 fps / Q 3.1 cfs) and a placeholder, "Place holder for illustration(s) of example cross-section(s) - #10".
  - **Visible inconsistencies**:
    - The text says V = 0.87 fps, Q = 3.0 cfs, but the calculation block directly below shows V = 0.9 fps, Q = 3.1 cfs.
    - "Q = V × A = 0.9 fps × 3.5 feet" has the wrong unit (should be sq ft); a stray "cfs" sits inside the V equation.
    - The cross-section figure legend says "Side Slopes (> 3:1; > 6:1 preferred)" vs the text's 4:1.
    - Example figure labels the watershed "1.25 acres, 100% IMP" vs 80% in the text.
    - The 10-yr capacity of 7.2 cfs is *less* than the 7.4 cfs peak, yet is called "very close" with no conclusion.
  - **Checklist drift**:
    - The underdrain-below-2% rule is TARGET in the body but listed as ESSENTIAL #5.
    - Target #8 reads "between two and four percent (1 – 4%)".
    - Cross-references to "Target Item #4" and "Essential Item #1" point to the wrong items.
    - The "100-yr" ESSENTIAL wording differs.
  - Maintenance Requirements box item 4, "Pavement Surfaces, Inlets and Plant Materials", appears copied from the permeable pavement template.
  - "Three times annual"; "Claytor and Schuler" (Schueler); TOC titles ("CALCULATIONS", "RESOURCES AND REFERENCES") do not match the headings.
  - Old cross-reference format: "Equation C3-S6-3"; "Section 2.03 (currently Chapter 3, Section 3)".
  - The 1.25 in WQv glossary claim ("Over 90% of all rainfall events in Iowa") is uncited.
  - Resources: 1947 SCS handbook, 1961 HDS-3, and a raw SUDAS CDN URL (fragile).
  - **Scope gap**: the mapping merges old Ch 9 Sec 1-3 (general info, grass swales, **dry and wet swales**) into 5.02, but 5.02 covers only pretreatment grass channels. Enhanced dry/wet swale design and the conveyance role of swales are lost, unless 7.07 Bioswales absorbs them (Group summary).
- **Cross-cutting coverage**:
  - Construction (sequencing: establish vegetation before downstream infiltration BMPs), O&M, soils/SQR, utility crossings: yes.
  - Winter/salt: **none**. Roadside and rear-yard swales receive plowed snow and salt; salt-tolerant species and snow storage are not addressed.
  - Cost: none, beyond "low-cost". Safety: none. Climate: 10-yr/100-yr checks only.
- **Recommendations**:
  - Place under **Pretreatment** and cross-link to **Conveyance** (Ch 12 Regenerative Conveyance) and 7.07 Bioswales.
  - Fix the numeric and checklist inconsistencies.
  - Build the calculator.
  - Add a winter/salt block (salt-tolerant seed mixes for roadside swales, no snow stockpiles in the swale, spring sediment and sand clean-out of the collection area).
  - Decide where enhanced dry/wet swales live.
- **Update priority**: **Medium.** It is new, but has visible calculation and checklist errors and a scope gap.

---

## 5.03 Vegetated Filter Strips (file 7657; old Ch 9 Sec 4)

- **Status**: **NEW-format**. InDesign 20.0. "ISSUED 10.16.2024" (PDF modified 12/9/2024). 30 pages (cover, TOC, 28 numbered). The title as issued is "Vegetated Filter Strips"; the DNR page and 5.01 use "Vegetative Filter Strip".
- **Purpose & outline**: filter strips as pretreatment (sheet flow from pavement, roofs via level spreader, or lawn buffers around ponds/wetlands), plus using SQR in the strip toward WQv.
  - 5.03-1: A. Summary; B. Applications; C. Design Elements (Tributary area, Typical entry points/maintenance strip, Level spreaders, Cross-sectional geometry, Longitudinal geometry, Vegetation, Underdrains, Groundwater, WQ management using SQR).
  - 5.03-2: Calculation procedures (5 items); Design examples 1A/1B, 2A/2B, 3, 4A/4B, 5.
  - 5.03-3 to 5.03-6: standard template.
  - 5.03-7 Resources: **empty**.
  - 5.03-8 Appendix: checklist plus "Background information on vegetated buffer calculations".
- **Key technical content**:
  - Strip must be "on contour" (ESSENTIAL). Natural areas should not pretreat paved surfaces. Max **60 ft of paved flow length** to a strip (ESSENTIAL).
  - Maintenance strip 3-5 ft wide of 1-4 in clean aggregate, pavers or blocks; 2-4 in drop at the pavement edge; 1-2% cross slope; edger on the downslope side.
  - Level spreader: WQv peak ≤ **0.003 cfs per ft** of strip width; ≥ 30 ft flow length below the spreader (ESSENTIAL).
  - Pond/wetland lawn buffers: 2-yr peak ≤ **0.0075 cfs/ft**, flow length ≥ 30 ft.
  - Slope 1-4%. Length ≥ 10 ft and ≥ **0.5 × paved flow length** (Table 5.03-1-1 relates pavement length 10-60 ft to cfs/ft and strip length 10-30 ft; derived from Manning's for about 5 min travel time).
  - Underdrains ≥ 4 in PVC/HDPE, placed so ≥ 10% of the strip is within 1 ft of a drain centreline, per SUDAS 4040.231. Essential where the water table is shallow.
  - SQR credit: available water storage beyond 1.25 in can treat adjacent impervious WQv. Table 5.03-1-2 (Hudson 1994; bulk density 1.25, silt loam) gives 0.13-0.39 in/in for 1-8% SOM; e.g., 2.22 in in 8 in of soil at 5% SOM.
  - Examples:
    - Strip length 20 ft and 25 ft.
    - Level spreader for an 8,000 SF roof: Q 0.46 cfs gives **153 ft**.
    - Perforated pipe length L = Q/(B·Cd·Ao·√(2gH)) gives 16 ft (B = 0.5, Cd = 0.6).
    - Pond buffer: 0.5 ac lawn, CN 74, 2-yr 3.01 in gives Q 0.84 cfs and a 112 ft wide buffer.
    - Underdrain spacing.
    - SQR: 90 × 50 ft lot, WQv 445 CF; 25 × 90 ft strip with 8 in at 5% SOM stores 182 CF, about 40% of WQv.
- **Figures/tables/equations/tools**: 5 photos and about 15 schematics (tributary area, maintenance strip plan/section, level spreader options 1-2, width, contour plan, longitudinal profile, subdrain location, example sketches); 3 tables (two are the same Hudson table); 1 equation (perforated pipe, Word math garbled in the text layer).
  - **Interactive potential**: one **filter strip calculator** (strip length from paved length; level spreader length; buffer width from 2-yr peak; perforated pipe length; underdrain count; SQR storage credit with SOM/depth lookup). The SQR storage lookup belongs in a shared **SQR credit calculator** (7.03), which the lead specifically wants.
- **Redundancy**:
  - The Hudson available-water table is reproduced twice in this section (Table 5.03-1-2 and Table 5.03-2-1, one row) and comes from 7.03 (old Table C5-S6-6). It should be single-sourced from 7.03.
  - SQR verification requirements are restated from 7.03.
  - The underdrain detail repeats 5.02.
  - Template boilerplate as above.
- **Outdated / issues**:
  - **Hidden draft text layer**: a reviewer comment, *"shouldn't the hi-lighted portion be 2/144 in this case?"*; "Equation 5.03-2-#"; a duplicate "MARGIN NOTE"; and an older example result (level spreader "112 feet", the pond-buffer number).
  - **Visible errors**:
    - Example 2A prints "Peak flow / [0.0003 (cfs/foot)] = 153 feet" (should be 0.003).
    - "A2000 PVC HDPE pipe" (A2000 is a PVC product).
    - Appendix background says "sized for **0.03** cfs per linear foot" (should be 0.003), and "See appendix for more information" while already in the appendix.
    - ESSENTIAL #8 / body text: "on contour, where the strip stays at the same elevation as you would travel across it **parallel** to flow" contradicts ESSENTIAL #1 ("perpendicular"). Parallel is wrong.
    - Underdrain rule mixes "length" and "width" ("buffers less than 20 feet in **width**"). Example 4A says "within two feet" vs the 1-ft rule.
    - Example 3 figure labels "0.50 PC" (ac) and a "194'" dimension that is unexplained.
    - Level spreader rate 0.003 in text vs 0.0032 in Table 5.03-1-1 for 60 ft.
    - Target #2 duplicates Essential #4b, with a different category.
    - Essential #10 cites "Section 5.03-3, Part A, Item 5" (should be 5.03-2).
    - Table numbering: Table 5.03-1-2 appears in Part 2.
  - **5.03-7 Resources is empty**. Hudson 1994, the "LID SWM Planning and Design Guide (sustainabletechnologies.ca)" and SUDAS are cited in the body but not listed.
  - Typos: "Chater 5", "Tempoary", "surfaced", "an edger than".
  - Old cross-references: "Section 7.03 (Currently Chater 5, Section 6)", "Table C5-S6-6".
  - The hero photo is a natural creek buffer, which the text says should not be used for pavement pretreatment (mixed message).
- **Cross-cutting coverage**:
  - Soils/SQR: strong. Groundwater: yes. O&M: yes (mow high to avoid scalping).
  - Winter/salt: **none**. Filter strips along parking lots and roads are the first landing place for plowed snow and salt. Edge drops and level spreaders can ice or be damaged by plows. Strips need salt-tolerant vegetation.
  - Cost, safety, climate: none.
- **Recommendations**:
  - Place under **Pretreatment**, with the SQR-credit portion linked to (or moved into) **Soil practices / 7.03**.
  - Rebuild the examples cleanly and fill References.
  - Add winter, plow-damage and salt guidance.
  - Make Table 5.03-1-1 and the cfs/ft rules part of a calculator.
- **Update priority**: **Medium-High.** It has the most visible numeric errors and the empty references of the group, and it links directly to the lead's SQR-credit request.

---

## 5.04 Sediment Forebays (file 7658; old Ch 3 Sec 11 Inlet Sediment Forebays)

- **Status**: **NEW-format**. InDesign 20.0. "ISSUED 10.17.2024" (PDF modified 12/9/2024). 40 pages (cover, TOC, 38 numbered). The longest and most detailed of the group, with the richest tag use (IDEAL and ADVISORY used).
- **Purpose & outline**: dry and wet forebays ahead of detention basins, wet ponds, wetlands and infiltration basins, plus "micro-forebays" at curb cuts for bioretention and planters.
  - 5.04-1: A. Summary; B. Applications; C. Design Elements (Access, Condition and depth, Storage, Shape, Scour protection at inlet, Physical separation, Side slopes, Outlet to BMP: Options A-E); D. Special Case Adaptations (elevated forebays; micro-forebays).
  - 5.04-2: Procedure (7 steps); Design examples (WQv; dry forebay; wet forebay; stone weeper).
  - 5.04-3 to 5.04-8: standard template, with Maintenance split into Access Path and Activities.
- **Key technical content**:
  - Legal access path (ESSENTIAL); 12 ft wide, cross slope ≤ 8% (5% preferred); access to inlet, outlet and at least one side.
  - Dry forebay: depth as needed, < 4 ft IDEAL. Optional concrete/ACB flume at ≥ 0.5% (1% if < 50 ft); vegetated area at ≥ 1.5% toward the flume; without a flume, bottom at ≥ 1%.
  - Wet forebay: permanent pool holds the pretreatment volume; depth 2-4 ft (IDEAL); level bottom; optional concrete bottom or depth marker; drawdown provision.
  - **Storage ≥ 10% of the WQv not treated upstream** (TARGET). **Micro-forebay 2.5% of WQv** (TARGET), with more frequent cleaning.
  - Flow length greater than width. Inlet scour protection per SUDAS 7E-10, 7E-21, 7E-27. Physical separation by earth berm, or revetment of "A Freeze" quality (IDOT 4130 / SUDAS 9040); Class D revetment ADVISORY (not recommended). Side slopes not steeper than 3:1 (ESSENTIAL).
  - Outlet options:
    - A: perforated riser (openings ≤ ½ in; no fabric wrap; 1 in clean stone, IDOT Gradation 3), sized for the WQv peak. Auxiliary spillway passes the 10-yr with crest velocity < 5 fps; crest ≥ 12 in below the embankment; TRM/ACB scour protection extending 5 ft along the crest and 5 ft past the toe.
    - B: skimmer (Faircloth).
    - C: stone weeper section in the earth embankment.
    - D: full stone embankment.
    - E: wet forebay with overflow spillway.
  - Elevated forebays: spillway passes at least the 10-yr (ESSENTIAL), 100-yr preferred.
  - Examples (10 ac, 40% impervious, HSG C, CN 84):
    - WQv 18,604 CF; adjusted CN 90; WQv peak 7.9 cfs.
    - Dry forebay: 1,861 CF at 3 ft depth, 4:1 slopes; stage-storage table gives 2,048 CF.
    - Wet forebay: 4 ft, 3:1 slopes, 2,138 CF.
    - **Stone weeper (Dane County, WI): Q = h^1.5·W / (L/D + 2.5 + L²)^0.5**, giving W = 11 ft at h = 2 ft, D = 1/12 ft, L = 1 ft.
  - Maintenance: cleaning at 50% capacity, typically every 3-10 yr; stone weeper inspected annually. Sediment-disposal note **mentions PFAS** ("guidance ... is evolving").
- **Figures/tables/equations/tools**: 8 photos (Ankeny Prairie Trail, West Des Moines, Clive, Gray's Station Des Moines) and about 20 schematics (access path, dry/wet plan and section, physical separation options, Options A-E plan/sections, elevated forebay, micro-forebay, volume schematics, stone weeper illustration and design); 3 tables; 4 equations.
  - **Interactive potential**: a **forebay sizing calculator** (WQv, target % by downstream BMP type, rectangular prismoid stage-storage from width, length ratio, depth and side slope; dry/wet), a **stone weeper width solver**, and an auxiliary-spillway check (weir/velocity). The stage-storage engine is reusable for 9.x detention.
- **Redundancy**:
  - WQv/adjusted-CN example is repeated (also 5.02, 5.05, 5.06).
  - The access-path rules (12 ft, 8%) likely repeat the 9.x pond, wetland and detention sections. They should be one shared "Maintenance access" page.
  - Spillway and scour-protection guidance overlaps 9.04 outlet design, 9.08-9.11 and SUDAS 7E.
  - The outlet Options A-D (riser with stone, skimmer) overlap construction sediment basin practice (SWPPP).
  - Template boilerplate.
- **Outdated / issues**:
  - **Hidden/leftover draft text**: "New Example:" is **visible** on printed p.24. Hidden text includes "Place holder for photos or illustrations of stone weeper parameters - #17" and "... design - #18", plus duplicate draft equations ("Using a W = 10 feet" vs the printed 11 ft).
  - **Technical inconsistency**: Option E says the spillway crest is "set between 0 and 6 inches **below** the permanent pool". The spillway crest *defines* the permanent pool, so this needs rewording (probably meant the forebay pool is 0-6 in below the main pool, or that the separation crest is 0-6 in below the permanent pool of the downstream pond).
  - Other problems:
    - The dry-forebay table assumes a bottom area of 0 SF, while 4:1 slopes from the 18 × 36 ft middle contour give a 6 × 24 ft bottom.
    - Checklist Essential #2 says slopes "should not be **less** than 3:1" vs the body's "not steeper than 3:1".
    - Checklist page references are off by about one page.
    - "W = total length of the dam" vs a W used as weeper width.
    - "Fairloth Skimmer" typo; product-specific source.
    - "auxilliary"; "would also apply to in this application".
    - "Calculate Water Quality volume" Step 3 heading reads "Design the sediment collection area" (copied from 5.02).
  - Resources list only the skimmer website. Dane County, SUDAS, IDOT and old ISWMM C3-S11 are not listed.
- **Cross-cutting coverage**:
  - O&M and access: strong. Construction: strong (use the forebay for dewatering/bypass during construction; clean out at the end). Emerging contaminants: PFAS mentioned.
  - Winter/salt: **none**, though forebays catch winter sand and need post-thaw clean-out. Ice affects stone weepers and skimmers. Chloride-laden forebay pools can stratify.
  - **Safety: none**, despite 2-4 ft deep wet pools near access paths (no safety bench, signage or slope guidance; the 3:1 maximum is steep for egress).
  - Cost: only "removal from a forebay is less costly than dredging". Climate: 10-/100-yr spillway checks only.
- **Recommendations**:
  - Place under **Pretreatment**, with a "used by" link list (dry/extended detention, wet ponds, wetlands, infiltration basins, bioretention).
  - Fix Option E and the bottom-area example; remove the "New Example" label.
  - Add safety (benches, max slopes near pools, depth markers already present) and winter clean-out.
  - Build the calculator.
- **Update priority**: **Medium.** It is solid and detailed; the fixes are targeted.

---

## 5.05 Hydrodynamic Separators (file 7659; old Ch 11 Sec 1-3)

- **Status**: **NEW-format**. InDesign 20.0. "ISSUED 9.24.2024" (PDF modified 12/9/2024). 30 pages (cover, TOC, 28 numbered). Titled "Hydrodynamic Separators" in the PDF and "Hydrodynamic Devices" on the DNR page and in 5.01. A sidebar note says the old separate hydrodynamic and gravity separator chapters are merged.
- **Purpose & outline**: selecting and sizing manufactured HDS units as pretreatment (≥ 50% TSS) or as a WQ BMP (≥ 80% TSS) using New Jersey (NJDEP/NJCAT) certification; diversion-structure design.
  - 5.05-1: A. Summary; B. Applications; C. Design Elements (General background on NJDEP/NJCAT and ASTM C1745/C1746/C1893, Flow rate/MTFR, Depth, Configuration, Structural, Outflow, Tailwater, Access); D. Special cases (Trash collection with the California 5 mm full-capture standard, Hotspots/oil, Outfall retrofits, Practices in series).
  - 5.05-2: Procedure (4 steps); Design Example #1 (pretreatment), #2 (WQ treatment), #3 (practices in series).
  - 5.05-3: A. Erosion and Sediment Control; B. Sequencing; C. Observation (adds NPDES GP2 inspector duties); D. Post-Construction Documentation.
  - 5.05-4: Maintenance.
  - 5.05-5 to 5.05-8: standard template.
- **Key technical content**:
  - **ESSENTIAL: NJCAT-verified and NJDEP-certified for ≥ 50% TSS (pretreatment) or ≥ 80% TSS (WQ BMP).** A unit need not be on NJ's "GI" list.
  - Size so the WQv peak (entire contributing area, including off-site) ≤ the certified **MTFR**.
  - Offline configuration with bypass recommended (TARGET). No future connections that exceed the MTFR (ESSENTIAL).
  - Install in the tested configuration (180° unless otherwise tested); no grate inlets unless tested (ESSENTIAL); HS-20 loading (ESSENTIAL); watertight joints; drivable access for the vacuum truck (ESSENTIAL); downstream access structure (TARGET).
  - Outfall retrofits sized on the WQv peak of the whole drainage area.
  - Example #1 (3 ac, 65% impervious, HSG B, Tc 10 min):
    - Rv 0.635, Qa 0.794 in, WQv 8,647 CF, adjusted CN 95.
    - WQv peak 3.7 cfs, which selects a First Defense Optimum 6 ft unit (MTFR 4.07 cfs, 50% TSS).
    - 10-yr: TR-55 CNw 85, 4.46 in (Region 5) gives 13.6 cfs; rational method C 0.69, i 5.08 in/h gives 10.5 cfs (23% lower).
    - Diversion orifice: 10 in at h = 2 ft gives 3.8 cfs; weir set at 2.25 ft.
    - Bypass weir: Q = 3.3·L·H^1.5, 4 ft at 0.83 ft gives 10.0 cfs.
    - Recheck: h = 3.08 ft gives **4.6 cfs through the HDS**.
  - Example #2: same site with an Aqua-Filter AF-11.18 (MTFR 3.82 cfs, 80%).
  - Example #3: reduce the WQv peak in proportion to the WQv treated upstream (60% treated gives 1.48 cfs). No double-credit. Do not reduce ≥ 1-yr peaks unless upstream detention.
  - Maintenance: inspect structure annually; inspect collection areas 2×/yr and after > 1.25 in; nutrient-targeting units cleaned after leaf drop and before spring snowmelt.
- **Figures/tables/equations/tools**: 8 photos (installation, vacuum truck, trash inside unit, educational sign); schematics (180°/90° configuration, site sketch, diversion plan and sections A-A/B-B); 2 figures that are **screenshots of NJDEP certification-letter tables** (Cascade Separator, FD Optimum, Aqua-Filter); 1 table; 7 equations (**Equation 5.05-2-4 used twice**, for WQv and for the rational method).
  - **Interactive potential**: an **HDS/MTD selector**. Compute the WQv peak, then filter a maintained table of NJDEP-certified MTDs by TSS rate and MTFR. Add a diversion orifice/weir designer with the post-bypass recheck. This only works if the device list is maintained (link to NJDEP data rather than copying).
- **Redundancy**:
  - WQv/adjusted-CN steps (three-step version) repeat 5.02, 5.04 and 5.06.
  - Diversion/flow-splitter design duplicates old Ch 4 S3-F and should be one shared page.
  - "Practices in series" and the no-double-credit rule duplicate 5.01 and Ch 4 S3-H.
  - Confined-space note duplicates 5.06.
  - The construction-inspector duty list (NPDES GP2) is generic SWPPP content that belongs in a shared construction page (likely duplicated in 7.x/8/9.x).
- **Outdated / issues**:
  - **Hidden text layer** contains full NJDEP certification-letter text: N.J.A.C. 7:8 maintenance-plan language, an NJ rational-method example ("i = 3.2 in/hr (page 5-8, Fig. 5-3 of the NJ Stormwater BMP Manual)"), a letter signature block, and **a named NJDEP staff member's email address**. It must not leak into search or extracted text.
  - **Design example flaw**: after the bypass recheck, flow through the HDS at the 10-yr event is 4.6 cfs, **greater than the selected unit's 4.07 cfs MTFR** (and the 3.82 cfs Aqua-Filter). The text only says "double check the manufacturer's specifications". The example should resize the orifice or raise the weir to keep the design-event flow ≤ MTFR or the tested maximum hydraulic rate.
  - The orifice arithmetic gives 3.7 cfs, printed as 3.8.
  - Step 2A heading says "in cubic feet" but the equation defines WQv "in acre-feet".
  - **Example #2 uses a filter-bag media filtration device (Aqua-Filter "Stormwater Filtration System with Perlite Media") as an "HDS"**. Media filters are not hydrodynamic separators. The manual has no home for manufactured filtration devices (old Ch 11 Sec 1 "Proprietary Mechanical Systems" covered them).
  - The text says the ASTM standards are "currently under development", but cites the published C1745-18, C1746-19 and C1893-23 (contradiction).
  - "New Jersey Corporation for Advances Technology" (×3); "raequire"; "flow raters"; "land used".
  - **Named commercial products** (First Defense/Hydro International, Aqua-Filter/AquaShield, Cascade Separator) raise endorsement and currency concerns. Use generic examples or a disclaimer and date-stamp.
  - The Ch 4 table says gravity (oil-grit) separators give 40% TSS and do "not" meet 80%. The new rule lets certified HDS meet WQv, so Ch 4 must be retired.
  - Example #3's proportional reduction of the WQv peak is a simplification that should be flagged as such.
- **Cross-cutting coverage**:
  - O&M: strong. Safety: confined-space note and HS-20. Construction: protect the unit until stabilized; plug the diversion.
  - Trash capture: California standard referenced.
  - Winter/salt: one line ("before spring snowmelt"). There is **nothing on chloride** (HDS units do not remove it; salt can re-mobilize or stratify sump contents) or on winter sand loads.
  - Cost: none (lifecycle and vac-truck cost would help owners). Climate: none.
- **Recommendations**:
  - Recast as **"Manufactured Treatment Devices (MTDs): Hydrodynamic Separators"** under **Pretreatment**, with an explicit note or companion page for manufactured filtration devices (under **Filtration**).
  - Fix the bypass example.
  - Replace screenshots with a generic MTFR table and a live link.
  - Strip the hidden layer.
  - Add winter/salt and owner cost/maintenance-contract guidance.
- **Update priority**: **Medium.** The policy content is current (2023-24 NJ references); the fixes are targeted but substantive (example flaw, device-type confusion).

---

## 5.06 Catch Basin Sumps and Inserts (file 7660; old Ch 11 Sec 4)

- **Status**: **NEW-format**. InDesign 19.5. "ISSUED 9.24.2024" (PDF modified 12/2/2024). 20 pages (cover, TOC, 18 numbered). The cleanest of the group: no hidden draft text found and the arithmetic checks.
- **Purpose & outline**: sumped inlets/manholes and manufactured grate inserts as pretreatment for small drainage areas (especially tree trenches, planters and bioretention).
  - 5.06-1: A. Summary; B. Applications; C. Unified Sizing Criteria; D. Design Elements (Access, Condition and depth, Storage, Shape, Outlet covers/baffles/screens, Intake inserts); E. Special cases (retrofit sump on an existing line, one sentence).
  - 5.06-2: Procedure (5 steps); Design example.
  - 5.06-3 to 5.06-8: standard template.
- **Key technical content**:
  - Pretreatment only. **WQv credit equal to the sump volume, capped at 10% of the previously unmanaged WQv** (ESSENTIAL).
  - Legal access (ESSENTIAL); confined-space note.
  - Sump depth below the outlet ≥ **12 in** (TARGET).
  - Volume ≥ **10% WQv** upstream of ponds, wetlands and basins; ≥ **5% WQv** upstream of small infiltration BMPs (TARGET).
  - Optional weep holes to drain into an adjacent rock chamber.
  - Hoods, tee sections or downturned pipes for oil and floatables; trash screens.
  - Inserts must have an overflow and follow the manufacturer (ESSENTIAL).
  - **50% clogging factor** on covers and screens for the design-flow check.
  - Sidebar: areas with < 4 in topsoil (or equivalent SQR) are treated as 50% impervious for WQv.
  - Example: 0.10 ac parking lot, WQv 431 CF, 10% = 43.1 CF. Sump depth 7.1 ft in a 2 × 3 ft SW-501 (impractical) vs **3.4 ft in a 4 ft diameter SW-401/SW-502**. 10-yr check: West Central Iowa, i = 7.88 in/h, Q = 0.75 cfs, giving 1.50 cfs with clogging.
  - Maintenance: inspect 4× in the first year then 2×/yr; clean at 50%, typically 1-2×/yr. PFAS note.
- **Figures/tables/equations/tools**: 6 photos (La Crosse, WI sump, flume to planter boxes; Fabco insert); 2 schematics (sump section, reused from 5.01, plus the 4 ft example); 1 maintenance table; 2 equations.
  - **Interactive potential**: a simple **sump depth calculator** (WQv, target % by downstream BMP type, structure shape/size picked from SUDAS standard structures, required depth, clogging-adjusted flow check).
- **Redundancy**:
  - The schematic and summary are duplicated in 5.01.
  - WQv steps, SWPPP text, construction observation, glossary and appendix boilerplate are repeated.
  - The PFAS paragraph is also in 5.04.
  - Old Ch 4 S2 lists "catch basin cleaning" as a non-structural maintenance practice; the municipal catch-basin cleaning program belongs on a shared O&M / pollution-prevention page.
- **Outdated / issues**:
  - The Maintenance text refers to "the filter or catch basin sump" (leftover from a combined filter template).
  - "Polution" in TOC; "contact documents" (contract).
  - **Sizing conflicts with 5.04**: micro-forebays ahead of bioretention/planters need 2.5% WQv; sumps for the same BMPs need 5%.
  - "Iowa Section 4" for West Central rainfall refers to SUDAS/ISWMM regions with unclear numbering (ISWMM uses Regions 1-9 elsewhere, e.g., "Region 5", "Region 6").
  - Special Case Adaptations is a one-liner.
  - Resources include a vendor website (Fabco) and the 2006 PA manual.
- **Cross-cutting coverage**:
  - O&M, access, confined space: yes. Construction: yes.
  - Winter: **none**. This matters: sumps hold a permanent pool (freezing, ice-lensing of grates), catch winter sand (the main load), and inserts clog and cause icing at inlets in winter.
  - Salt: none. Cost: none. Climate: none.
- **Recommendations**:
  - Place under **Pretreatment**.
  - Reconcile the % targets with 5.04 in the shared pretreatment sizing table.
  - Add a winter section (spring clean-out, insert removal or overflow in winter, sand loads).
  - Expand retrofit guidance (cities retrofitting existing inlets is a major use case).
  - Add municipal program-scale guidance (cleaning frequency vs. capture, link to non-structural practices).
- **Update priority**: **Low-Medium.** It is accurate and clean; mainly it needs harmonization and winter content.

---

## Pollutant-removal claims and their sources (whole group)

| Claim | Where | Source given |
|---|---|---|
| Practical TSS floor about 10 mg/L | Ch 4 S1 | UDFCD 1992 |
| Bioretention removes "up to 90% of solids, 85% of oil and grease, and 82-98% of heavy metals" | Ch 4 S1 | Implied Clar & Green 1993 (no specific citation) |
| General-application BMPs "presumed to remove 80% of the annual average TSS" | Ch 4 S3 | Georgia Stormwater Manual 2001 (implicit) |
| Removal ranges (TSS/N/P/pathogens/metals) for 10 BMP types, e.g., dry detention TSS 30-65%, porous pavement 65-100%, grassed swales 30-65% | Ch 4 Table C4-S3-5 | "Adapted from US EPA, 1993c" |
| Point design removals for 16 BMP types, e.g., ponds 80/50/30/70/50; filter strip 50/20/20/-/40; grass channel 50/25/20/-/30; gravity oil-grit separator 40/5/5; alum treatment 90/80/60/90/75 | Ch 4 Table C4-S3-6 and Table 7 | Georgia Stormwater Manual Vol. 2, 2001 |
| Pretreatment pollutant targets: TSS primary for all five; P possible for forebay, HDS, sumps; N possible for swales and strips; hydrocarbons possible for HDS; metals "some reductions ... not all types" | 5.01 matrix | International Stormwater BMP Database 2020 Summary Statistics (WRF) |
| HDS "most effective at removing debris, TSS and TP ... less effective at removal of bacteria, nitrogen and metals" | 5.05 | International Stormwater BMP Database 2020 |
| HDS ≥ 50% TSS (pretreatment) / ≥ 80% TSS (WQ BMP) at ≤ MTFR | 5.05 | NJDEP/NJCAT certification; ASTM C1745/C1746/C1893; NJ BMP Manual Ch 11.3 (2023) |
| "Some of these devices have been tested and shown to remove at least 80% TSS at certain flow rates" | 5.01 | None (see 5.05) |
| Swales: "some nutrient removals ... variable" | 5.02 | None |
| Filter strips reduce sediment and lawn fertilizer/nutrients | 5.03 | None |
| Forebays: less sediment means less phosphorus into ponds | 5.04 | None |
| WQv 1.25 in = "over 90% of all rainfall events in Iowa" | Every 5.0x glossary | None (should cite 3.01/3.02) |

**Observation**: the NEW chapters deliberately avoid percent-removal credits for pretreatment (except HDS) and credit **volume** (≤ 10% WQv). Old Ch 4 still publishes percent-removal tables from 1993/2001 that contradict this (e.g., gravity separators "No" for 80%). The wiki should state ISWMM's crediting philosophy once (volume-based WQv; certified MTDs as the exception) and present BMP Database 2020 data only as informational ranges, with a date.

---

## Group summary

### 1. Proposed placement in a function-based outline
- **Part: Introduction to Practices** (rewritten from old Ch 4):
  - BMP basics and removal mechanisms (from S1);
  - Source control and pollution prevention (from S2, expanded with winter salt management, credited non-structural practices, municipal catch-basin cleaning and sweeping);
  - **BMP Selection Tool** (from S3 Tables 7-10, Figure 1, 5.01 matrices);
  - Treatment trains and WQv crediting rules (single page);
  - Online/offline and flow splitters (single page, absorbing the 5.05 Step 4 design);
  - Onsite vs regional (or move to Planning, 1.02).
- **Function group: Pretreatment** (landing page = 5.01):
  - Grass swale pretreatment (5.02);
  - Vegetated filter strips (5.03);
  - Sediment forebays incl. micro-forebays (5.04);
  - Manufactured treatment devices: hydrodynamic separators (5.05);
  - Catch basin sumps and inserts (5.06).
- **Cross-links**:
  - 5.02 links to Conveyance (Ch 12) and 7.07 Bioswales.
  - 5.03's SQR credit links to Soil practices (7.03).
  - Manufactured media filters (the 5.05 Aqua-Filter example) belong under Filtration (Ch 10).
  - 5.04 gets "used by" links from 9.08-9.11 and 7.08.

### 2. Top redundancies, to become shared pages or components
1. **WQv / Rv / adjusted CN / TR-55 peak calculation**: worked in full in 5.01, 5.02, 5.03, 5.04, 5.05, 5.06 (and surely in 6.x-10.x). Make it one "Water Quality Volume and WQv peak flow" page plus a calculator widget; examples should only show their inputs and results.
2. **Construction boilerplate**: SWPPP over 1 acre, NPDES General Permit No. 2, Exterior/Interior Protection, and most Construction Observation bullets (topsoil, rough grading/compaction, seed rates, walk-through/punch list, letter of acceptance) and the As-Built intro are word-for-word the same in all five. Make one shared "Construction of Stormwater BMPs" page; each BMP keeps only its specific sequencing and as-built items.
3. **Appendix boilerplate**: the IDNR-not-enforcing paragraphs and the ESSENTIAL/TARGET/IDEAL/CAUTION/ADVISORY definitions are word-for-word the same ×5. Make one "How to read ISWMM design criteria" page; generate each BMP checklist automatically from tags.
4. **Glossary**: 9-11 identical terms (BMP, Curve Number, Hotspot, HSG, Impervious cover, Pretreatment, Tc, SQR, Underdrain, USC, WQv) in every section. Use one linked site glossary (also reconcile 5.01's different "Pretreatment" definition).
5. **Signage** paragraph and image ×5. Make one shared page.
6. **Sediment disposal / hotspot testing / PFAS** bullets ×5. Make one shared O&M page.
7. **Pretreatment summaries in 5.01** duplicate the 5.02-5.06 Summaries. Use cards with links.
8. **Treatment-train / practices-in-series / no-double-credit**: Ch 4 S3-H, 5.01, 5.05 Example #3, 5.06 Applications.
9. **Flow splitters / offline**: Ch 4 S3-F and 5.05 Step 4.
10. **Maintenance access path and confined-space notes**: 5.04, 5.05, 5.06 (and likely 9.x).
11. SUDAS-copied tables (permissible velocities) and details (underdrain 4040.231). Link to SUDAS.
12. "Design Process Overview" (5 steps) and "Maintenance Requirements" (4 steps) boxes: near-identical in all five (with copy-paste errors such as "Pavement Surfaces" in 5.02). Either make them BMP-specific or replace them with one standard process graphic.

### 3. Top gaps and new content needed
- **Pretreatment sizing and credit rules are inconsistent.** Put one authoritative table in 5.01:

  | Practice | Sizing rule | WQv credit |
  |---|---|---|
  | 5.02 swale entry | collection area = 5% WQv at 1 ft | swale itself: none ("not expected to be applied toward WQv") |
  | 5.03 strip | geometric (L ≥ 10 ft and ≥ 0.5 × paved length; ≤ 60 ft paved) | no volume; SQR part can count toward WQv |
  | 5.04 forebay | ≥ 10% untreated WQv | (implied ≤ 10%) |
  | 5.04 micro-forebay | ≥ 2.5% WQv | — |
  | 5.05 HDS | MTFR ≥ WQv peak; 50% (pretreatment) / 80% (WQ) certified | full WQv if 80% certified |
  | 5.06 sump | ≥ 10% (ponds/wetlands) or ≥ 5% (small infiltration BMPs) | ≤ 10% |
  | 5.01 rule | — | credit ≤ 10% of WQv through the practice |

  5.01's example credits swales and strips with volumes that their own sections give no way to calculate. Micro-forebay (2.5%) vs sump (5%) for the same downstream BMPs is unexplained.
- **Winter operations / low-salt design is missing from every pretreatment section.** The only mentions are one Ch 4 bullet ("Limited road salting and sanding") and one 5.05 maintenance line ("before spring snowmelt"). Needed content:
  - winter sand as the dominant sediment load and spring clean-out triggers;
  - keep snow storage out of swales, strips and forebays;
  - salt-tolerant vegetation for roadside swales and strips;
  - plow damage to maintenance strips, edgers and level spreaders;
  - frozen sump and forebay pools, and icing of inserts and grates;
  - chloride is not removed by any pretreatment practice (link to a Smart Salting / source-control page and the lead's winter cost-benefit calculator).
- **Other cross-cutting gaps**:
  - **Cost** (no cost data in any NEW section; only Ch 4's relative Low/Mod/High).
  - **Safety** (wet forebays 2-4 ft deep with 3:1 slopes; no benches or signage; confined space only noted).
  - **Climate/larger storms** (10/100-yr checks use regional depths of 4.42, 4.46 and 3.01 in and SUDAS intensities without naming the data source or noting future-climate allowances).
  - **Accessibility** (none).
- **Enhanced dry/wet swales (old Ch 9 Sec 3)** have no apparent home: 5.02 covers only pretreatment grass channels, while old Ch 4 lists enhanced swales as 80%-TSS practices. Confirm whether 7.07 Bioswales covers them.
- **Manufactured filtration devices / proprietary systems general info (old Ch 11 Sec 1)** have no home; 5.05 mixes a media filter into an HDS example.
- **References**: 5.03 Resources is empty; 5.04 lists only a skimmer website; many body citations are missing from reference lists. Make one global bibliography with per-page citations.
- **Old Ch 4 needs a full rewrite**: BMP roster, removal data, USC wording and cross-references are all from 2001-2009.

### 4. Interactive tool opportunities
1. **BMP Selection Tool** (highest value): rebuild Ch 4 Tables C4-S3-7/8/9/10, Figure C4-S3-1 and the 5.01 USC and pollutant matrices into a filterable selector. Inputs: drainage area, HSG or measured infiltration rate, depth to water table/bedrock, slope, space, head, land use (residential/ultra-urban/hotspot), pollutant or TMDL of concern, USC elements needed. Outputs: candidate BMPs plus required pretreatment, with links to pages. Data must be updated to the current BMP list and BMP Database 2020.
2. **WQv / adjusted CN / WQv peak calculator** (shared by every BMP page).
3. **Pretreatment Plan worksheet** (5.01): subareas, required vs provided, % table, export to the SWMP.
4. **Grass swale / bioswale channel calculator** (5.02): Manning's with depth-varying n, V ≤ 1 fps, L = 60V, 10-yr scour against SUDAS permissible velocities. Directly serves the lead's "bioswale design spreadsheet tool" request.
5. **Filter strip calculator** (5.03): strip length, level-spreader length (0.003 cfs/ft), pond-buffer width (0.0075 cfs/ft at 2-yr), perforated-pipe length, underdrain count, plus an **SQR storage credit calculator** (Hudson table; shared with 7.03 and the lead's SQR-credit request).
6. **Forebay sizing and stage-storage calculator** (5.04) with a **stone-weeper solver** and spillway check (reusable for detention).
7. **HDS/MTD selector and diversion designer** (5.05): WQv peak vs NJDEP MTFR list (linked, not copied), orifice/weir bypass sizing **with an automatic post-bypass MTFR check** (the check the printed example fails).
8. **Catch basin sump depth calculator** (5.06): SUDAS structure sizes, target %, clogging-adjusted flow.
9. **Auto-generated design checklists** (from ESSENTIAL/TARGET/IDEAL tags) as downloadable review forms, and **O&M schedule generators** per BMP.

### 5. Cross-cutting themes observed
- **Covered well in the NEW sections**:
  - Maintenance (always a table, always "identify the responsible party");
  - Construction sequencing (stabilize before infiltration BMPs; use pretreatment to protect BMPs during construction);
  - Access for maintenance;
  - SQR/soils (5.02, 5.03, 5.05, 5.06 all assume 8 in topsoil/SQR in CNs);
  - Hotspots and spills;
  - Emerging contaminants (PFAS in 5.04 and 5.06).
- **Missing**: winter/salt, cost, safety (except confined space), climate resilience, accessibility, and equity/public education (signage is only "could be provided").
- **Tag system** (ESSENTIAL/TARGET/IDEAL/ADVISORY/CAUTION): a strong, reusable idea, but applied unevenly. IDEAL is used only in 5.04, ADVISORY only in 5.04, CAUTION nowhere. Checklists have drifted from the body (5.02, 5.03, 5.04).
- **Terminology drift**: Vegetative vs Vegetated; Hydrodynamic Devices vs Separators; Sediment Forebay vs Forebays; "STORMWATER" vs "STORM WATER"; underdrain vs subdrain; maintenance strip vs maintenance edge; buffer vs filter strip; length vs width of strips.
- **Old cross-reference formats persist in the NEW sections**: "Equation C3-S6-3", "Table C5-S6-6", "currently Chapter 3, Section 3", "Currently Chater 5, Section 6". The wiki needs a numbering crosswalk and stable link IDs.

### 6. Surprising findings
- **Hidden draft text in the published NEW PDFs** (5.02, 5.03, 5.04, 5.05): placeholder notes ("Place holder for ... #10/#17/#18"), a reviewer comment ("shouldn't the hi-lighted portion be 2/144"), superseded example numbers that differ from the printed ones, and, in 5.05, whole New Jersey certification letters including an NJDEP staff email address. Text extraction, search indexing and LLM-assisted conversion will ingest this unless sources are taken from InDesign or the rendered page.
- A **visible leftover label "New Example:"** on 5.04 p.24, and visible arithmetic and typo errors in calculations (5.02 V/Q, 5.03 "0.0003", "0.03").
- The **5.05 diversion example ends with 4.6 cfs through a unit rated 4.07 cfs** without resolving it.
- The **5.05 "HDS" water-quality example is actually a media filtration device**.
- **5.03 Resources is completely empty**, and the 5.03 checklist defines "on contour" two opposite ways.
- **Old Ch 4 (2009) still carries the 4.01-4.03 slots** and publishes percent-removal tables that contradict the NEW volume-based crediting.
- Not one of the six NEW sections mentions salt, chloride or snow storage, although pretreatment practices are where winter sand and plowed snow end up.
