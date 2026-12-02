# Group F: Detention practices (9.08 to 9.14) and the Chapter 9 design review checklists

Reviewer scope: 7373 (9.08), 7374 (9.09), 7375 (9.10), 7376 (9.11), 7377 (9.12), 8932 (9.13), 7378 (9.14 Glossary), plus Excel 7412, 7407, 7413 and 7411.

**Note on format:** every PDF in this group is NEW-format, meaning committee-updated in 2019–2025. The group has no OLD-format document. Three Excel checklists and one documentation checklist (IDALS, 2020–2021) go with the PDFs.

**Method for the redundancy figures:** I split each text into overlapping 8-word sequences ("shingles"), after replacing section numbers such as "9.09" with a placeholder. I then measured how much of each document's shingle set appears verbatim in the others, for the whole document, page by page, and by major part. Text cut-off: an 8-word identical run counts as duplicated. The scripts are in `fscripts/` (shingle.py, pages.py, parts.py). I also ran a line diff (`diff`) between 9.09, 9.10 and 9.11 so I could read only the passages unique to 9.10 and 9.11.

---

## Look/branding (NEW format, first opened: 9.08, file 7373)

- **Cover:** a deep royal-blue top block (about 40% of the page) with a thin pale-cyan band under it. The title reads "IOWA STORM WATER MANAGEMENT MANUAL" in white condensed caps (Bebas Neue). The section number and title ("9.08 STORMWATER WETLANDS") sit in blue caps on white. The old DNR logo is at the bottom centre. Made in InDesign 16 (2021).
- **Interior pages:** a two-column grid. The main text is Helvetica Neue (regular/condensed). A wide pale-cyan right sidebar on odd pages (left on even pages) holds blue "NOTE", "REMINDER" and "REFER TO CHECKLIST" call-outs.
- **Header:** a running header in small caps: "IOWA STORM WATER MANAGEMENT MANUAL | SECTION 9 DETENTION PRACTICES". The page number is centred at the bottom.
- **Emphasis badges:** inline labels in bold blue italic caps: *ESSENTIAL*, *TARGET* and *ADVISORY*. The table of contents says: "Refer to the glossary for words in bold black text. Some items of emphasis are listed in bold blue text."
- **Tables:** a purple/lavender header row with banded grey rows. Captions are in blue caps above the table, numbered "TABLE 9.08-2-1".
- **Figures:** captioned in blue caps ("FIGURE 9.08-1-10: TOPOGRAPHIC ZONES…"). They are a mix of rendered 3-D perspective illustrations, plan/section schematics and many field photos. Equations are often embedded as images (for example the orifice equation), so they are lost in text extraction.
- **9.09 to 9.12 (2019):** same template, stamped "ISSUED 12.31.2019".
- **9.14 Glossary (2021):** same cover but set in Calibri/Myriad. The running header is broken ("IOWASTORMWATERMANAGEMENTMANUAL", "SECTION 9 DETENTION PRAC-TICES").
- **9.13 (2024/25):** a different look.
  - It uses the new state "IOWA" wordmark DNR logo and Calibri throughout (InDesign 20.2).
  - It spells the title "IOWA STORMWATER MANAGEMENT MANUAL" (one word) on the cover but "STORM WATER" in the running headers.
  - Its emphasis system is expanded to ESSENTIAL / TARGET / IDEAL / ADVISORY / CAUTION.
  - The visual identity is drifting. The web build should use one style and one badge vocabulary.
- **Numbering is inconsistent:**
  - 9.08: "TABLE 9.08-2-1"
  - 9.09 to 9.11: "TABLE 9.09-2.1"
  - 9.13: "Table 9.13-2-1"
  - Several places have "FIgure" typos.

---

### 9.08 Stormwater Wetlands (file 7373; old Ch 8 Sec 1 + Sec 2, "October 2009")

**Status**
- NEW-format. The PDF was created June 2021 and modified Jan 2022. The embedded checklist screenshot is dated 1/6/2022.
- Resources cited: FEMA 2005, DNR TB-16 (1990), DNR Form 542-1014 (2017), NRCS 658 (2015), CWP 2007. No "ISSUED" stamp.
- 68 pages, of which pp. 59–66 are the appendix checklist reproduced as images.

**Purpose & outline**

Design guidance for constructed stormwater wetlands that treat WQv in a permanent pool with microtopography and provide CPv extended detention plus overbank/extreme flood control.

- 9.08-1 Design
  - A Summary (design process overview, key maintenance)
  - B Applications (USC; site feasibility)
  - C Major design elements
  - D Design criteria (general background/setbacks; pretreatment; wetland topography and geometric layout; outlet structure; outlet pipe and outfall protection; dam and auxiliary spillway; maintenance access; safety features; landscaping)
  - E Special cases (flood plains; stream morphology)
- 9.08-2 Sizing calculations: A 11-step procedure; B design example (80 ac, Region 8)
- 9.08-3 Construction: E&SC/SWPPP; 12-step sequencing; observation; as-built
- 9.08-4 Maintenance: establishment years 1, 2–3; routine schedule
- 9.08-5 Signage
- 9.08-6 Resources
- Appendix: checklist images

**Key technical content**

*Applications and siting*
- Best for watersheds of 10 ac or more (smaller allowed if >65% impervious), on HSG C/D soils, or with base flow or high groundwater.
- Space needed: 3–5% of the drainage area for WQv; 6–12% for extreme-flood control.

*Water quality and channel protection*
- WQv (1.25 in) must fit in the permanent pool at 1× WQv or more.
- In retrofits, up to 50% of WQv may be handled as extended detention (24-hour drawdown or longer, rise of 1.5 ft or less). The text discourages this.
- CPv: the 1-yr, 24-hr storm released over 24 hours or more.

*Maximum rise above the permanent pool (Table 9.08-1-1)*

| Storm | Preferred | Allowable |
|---|---|---|
| CPv | 2.0 ft | 2.5 ft |
| 10-yr | 3 ft | 4 ft |
| 100-yr | 5 ft | 6 ft |

- Spillway/outlet velocity: below 10 fps up to the 100-yr storm. Use a TRM or armoring if the spillway overtops at the 10-yr storm or more often.

*Setbacks*
- A 25 ft buffer from the 100-yr high water and from the dam toe, plus:
  - 10 ft to the property line
  - 25 ft to buildings
  - 50 ft to septic systems
  - 100 ft to wells (250 ft if the watershed has hotspots)
- Maintain 2 ft separation to the seasonal high water table over an aquifer or with hotspots. Line the wetland in karst.
- Allow at least 3 ft of pool drawdown.

*Pretreatment*
- A forebay (or equivalent) at every inflow, holding 10% of WQv (about 0.1 in per impervious acre).
- The forebay is no deeper than 4 ft, physically separated from the wetland, with access, a depth marker and dewatering.
- Pretreatment may be omitted for sub-areas under 0.25 ac that are already stabilized.
- If construction will happen upstream, add 3,600 cf per disturbed acre.

*Depth zones*
- Deep pool: 36 in or deeper, no more than 25% of pool surface area.
- Shallow pool: 18–36 in. Shallow plus deep pools together no more than 35% of the pool area.
- Low marsh: 6–18 in. High marsh: under 6 in.
- The low- and high-marsh areas should differ by no more than 20% of the pool area.
- Marsh volume at least 25% of the permanent pool. Page 13 says "of the permanent pool" but pages 26 and 41 and the checklist say "of WQv", which is inconsistent.
- Above the pool: a semi-wet (ED) zone, a detention zone and a 25 ft buffer.

*Microtopography*
- Flow path at least 3× the straight-line distance.
- Berms at least 1 ft above the pool, with 4:1 slopes.
- Perimeter 6:1 between the pool and the CPv high water.
- Check dams within 0.25 ft of the pool level, keyed into berms.
- CPv velocity between berms under 5 fps.
- Safety bench 10 ft wide, 0–2 ft deep, around the deep pool.
- Contours drawn at 0.5 ft intervals.
- Use low-ground-pressure equipment and SQR outside the deep pool.

*Outlet*
- A multi-stage outlet with subsurface withdrawal. An in-line water-level control (stop-log) structure is preferred.
- Use a knife valve rather than a gate valve.
- Minimum openings of 3 in.
- Seepage control follows FEMA 2005 (filter diaphragms/chimney filters, cradles, waterstops; not seepage collars).

*Dam*
- Contains the 100-yr storm with 1 ft of freeboard.
- Crest at least 10 ft wide. Slopes 3:1 or flatter (4:1 recommended).
- Auxiliary spillway at least 1.5 ft below the crest, at one end of the dam and not on fill.
- No woody vegetation within 25 ft of the embankment toe.

*Maintenance access*
- Path at least 12 ft wide, cross-slope 8% or less (5% preferred), within an easement.

*Sizing procedure (11 steps), Ch 3 Sec 6 small-storm method*
- WQv = (0.05 + 0.009·I) × 1.25 in × A. Open space with less than 4 in of SQR counts as 50% impervious.
- Adjusted CN for WQv modelling.
- qu → qo/qi (Fig. C3-S6-1) → Vs/Vr = 0.683 − 1.43(qo/qi) + 1.64(qo/qi)² − 0.804(qo/qi)³, with a ×1.15 safety factor.
- Allowable release = lesser of the natural (meadow) peak for the same event and the existing 5-yr peak.
- Orifice equation Q = CA√(2gh) with C = 0.6. Note the submerged-head convention.
- Weirs: C = 3.33 (rectangular), 2.6 (broad-crested).
- Dam-permit screening with Form 542-1014 thresholds: 50 ac-ft/5 ft; 18 ac-ft permanent/5 ft; 10 mi²; within 1 mile of a city 10 ac-ft and 10 ft.
- Outfall velocity V = Q/A (10 fps if discharging to the surface; HEC-14 / SUDAS 7E-10).

*Construction*
- 12-step sequence: demolition → topsoil → rough grade → structures → liner → microtopography → check dams/habitat → SQR 8 in → roughening → landscaping → staged filling (wait at least 2 weeks) → 3-year establishment contract.

*Maintenance*
- Year 1: mow at 8 in or higher, at least 3×/yr.
- Years 2–3: 12 in or higher; burns from year 3.
- Forebay cleanout at half full or every 5 years.
- Full sediment removal when the pool loses about 25% of its volume (every 10–20 years).

**Figures/tables/equations/tools**
- About 20 numbered figures, 22 numbered tables and many photos (93 embedded images).
- About 10 worked equations, some as images.
- The design example is long (pp. 28–46) and largely reproduces generic small-storm and routing methods.
- **Calculator candidates:**
  - WQv / effective impervious with SQR
  - Adjusted CN
  - CPv qo/qi → Vs estimate
  - Allowable-release selector
  - Forebay split
  - Wetland zone-balance checker (deep/pool/marsh percentages from stage-area data)
  - Orifice/weir sizer
  - Dam-permit screener
- **Redraw:** Table 9.08-1-1, Fig. 9.08-1-4 and Fig. 9.08-1-10 (zones) as clean SVG.
- The checklist images (pp. 59–66) should be removed and replaced with a link to the live tool or spreadsheet.

**Redundancy**
- 17% of its text is verbatim in 9.09–9.11.
- The sizing example uses the same 80-acre Region 8 watershed, Tc, CN and TR-55 tables as 9.09, 9.10 and 9.11 (20–27% of their sizing parts match 9.08).
- Construction (E&SC, sequencing, observation) and the establishment-maintenance prose are about 25–39% identical to the pond docs.
- Dam/seepage/auxiliary spillway, maintenance access, safety, setbacks, floodplain and stream morphology repeat in all four docs.

**Outdated / issues**
- **Old-numbering cross-references:**
  - "Chapter 2" (USC), "Chapter 3, Section 6" (small storm), "Chapter 3 Section 5"
  - "8.1.D", "Section 8.1.E" (old Ch 8)
  - "Chapter 5, Section 8" for SQR, which is wrong in both systems (old Ch5 Sec6, now 7.03)
  - "Chapter 9, Section 4 / Table C9-S4-1" (now 5.03)
  - "see Chapter 7" for dam safety
  - "specification sections of the ISWMM" for plant lists, which do not exist as such (should point to 11 Native Landscaping)
- Table 9.08-1-1 is mis-captioned "EXAMPLE PROJECT TIME OF CONCENTRATION DATA" (it is the high-water depth criteria).
- A footnote cites "see page 15".
- The marsh-volume criterion is inconsistent (25% of pool vs 25% of WQv).
- **Dated references:**
  - DNR TB-16 (1990)
  - Strecker 1990
  - CWP NPRPD v3 (2007)
  - "jurisdictional" wetland language (pre-Sackett 2023)
- The Region 8 rainfall depths (1-yr 2.77 in … 100-yr 7.98 in) are not cited. Verify them against the 2.02 rainfall source and say so.
- No climate/future-rainfall sensitivity check.

**Cross-cutting coverage**
- Construction sequencing, establishment and long-term O&M, safety, soils/SQR and liners are strong.
- Cost appears only as "grading costs may be elevated".
- Winter is mentioned only as lower winter pollutant removal and fish refuge.
- Nothing on chloride/salt (wetlands receiving road salt: vegetation stress, chloride accumulation, density stratification). No climate content. No accessibility content beyond trails.
- Mosquito and goose management are only briefly mentioned (geese only).

**Recommendations**
- Place under **Storage/Detention → Wet practices → Constructed stormwater wetland** (also cross-listed under Treatment).
- Keep the committee's criteria, but:
  - Move the generic hydrology walk-through (WQv, adjusted CN, CPv estimation, allowable release, orifice/weir) to the shared methods pages (3.01/3.02/9.02/9.04) and keep a short wetland-specific example: zone balance, forebay split, permanent pool ≥ WQv.
  - Move the shared blocks listed in the group summary (dam/spillway, outfalls, access, safety, setbacks, construction E&SC and observation, establishment maintenance, floodplain/stream morphology) to shared pages.
- **Add:**
  - Chloride/winter guidance (salt-tolerant plant zones, chloride monitoring, keep snow storage out of the forebay/marsh)
  - Mosquito management
  - Cost and lifecycle O&M cost
  - Credit for WQv/TP/TN removal (link to the BMP comparison calculator)
- Fix the marsh-volume ambiguity.

**Update priority:** Medium. The content is sound and recent. The main work is de-duplication, fixing cross-references and adding salt/winter guidance.

---

### 9.09 Traditional Dry Detention (file 7374; old Ch 7 Sec 2 part)

**Status**
- NEW-format, "ISSUED 12.31.2019".
- 44 pages (text ends at p. 42; no Resources section and no checklist appendix, although Step 12 says "Complete design checklists at the end of this section").

**Purpose & outline**

Flood-control-only dry basins that do NOT meet Rev/WQv/CPv on their own.

- 9.09-1 Layout and design
  - A Summary
  - B Application/USC
  - C Site feasibility
  - D Setbacks
  - E Design elements (pretreatment, basin shape, pilot channels, basin floor, perimeter slopes, outlet structures, temporary storage, dam/auxiliary spillway, outfalls)
  - E (sic, duplicate letter) Maintenance, access and safety
  - F Landscaping
  - G Design alternatives ("None are detailed")
  - H Special cases
- 9.09-2 Sizing: 12 steps + example
- 9.09-3 Construction
- 9.09-4 Maintenance
- 9.09-5 Signage

**Key technical content**

*Depth limits (Table 9.09-1.1)*

| Storm | Preferred | Allowable |
|---|---|---|
| 10-yr | 3 ft | 4 ft |
| 100-yr | 5 ft | 6 ft |

- Measured above the lowest outlet stage.

*Siting*
- No soil restrictions. No size minimum.
- 6–12% of the drainage area for extreme-flood storage.

*Setbacks* (from the 100-yr high water or dam toe)
- 25 ft buildings, 10 ft property line, 50 ft septic, 100 ft wells.

*Pretreatment*
- 10% of WQv, required "even for facilities that aren't managing the WQv".
- Omit for areas under **0.50 ac** already stabilized. 9.08 says 0.25 ac, so the two sections are inconsistent.
- Dry forebay detail: 8 in perforated riser, filter aggregate, articulated mat check dam.

*Basin geometry*
- L:W at least 2:1.
- Pilot channels at 0.5% or steeper, never concrete. Options: infiltration trench, wet swale, articulated mat, bioswale, amended swale.
- Floor at 1.5% or more for turf, 0.5% or more for native vegetation.
- 6:1 below the CPv level, 4:1 recommended, 3:1 maximum. Avoid walls.

*Dam*
- Crest at least 10 ft wide, or 6 ft if the basin can be reached from pavement.
- 0.1 ft crown. Slopes 3:1 (4:1 preferred).
- 1 ft freeboard. Auxiliary spillway crest at least 1.5 ft below the dam crest, level along the dam.
- May need flowage easements.

*Outfalls*
- Level spreaders (Minneapolis and NC State photos), seepage control per FEMA, stilling basin.

*Maintenance path*
- At least 12 ft wide, 8%/5% cross-slope.
- Optional if every point is within 40 ft of an equipment staging point.

*Sizing example*
- Same 80 ac watershed.
- Preliminary outlet design: 33 in culvert, 13→12 in orifice, 4 ft and 12 ft weirs.
- Forebay berm check with a broad-crested weir (C = 2.6) gives 4.0 fps.
- Final outfall velocity 14.3 fps (acceptable into a storm sewer; surface discharge must be 10 fps or less).

**Figures/tables/equations/tools**
- About 21 figures (perspective, setbacks, pilot-channel cross-sections, typical features, dam crest/auxiliary spillway, construction-stage plans A/B, post-construction checks) and 11 tables. 184 embedded images.
- **Calculator candidates:**
  - Storage estimator (shared)
  - Footprint estimate (Table 9.09-2.7)
  - Orifice/weir sizer
  - Forebay berm velocity
  - Dam/spillway geometry checks
- Pilot-channel and dam-crest details should become reusable SVG detail sheets shared with 9.10.

**Redundancy**
- The most redundant section in the manual.
- 51.5% of its 8-word sequences appear verbatim in 9.10 and 47.9% in 9.11. **63% appear in at least one of 9.08/9.10/9.11.**
- By part:

| Part | Shared with both 9.10 and 9.11 | Shared with either |
|---|---|---|
| Layout & design | 34% | 64% |
| Sizing | 28% | 47% |
| Construction | 76% | 89% |
| Maintenance | 78% | 90% |

- Pages over 90% identical: pp. 6, 9, 34, 37, 38, 39, 41, 42, 43.
- 9.09 and 9.10 differ mainly in the CPv stage, the depth table and 9.10's "Design alternatives".

**Outdated / issues**
- **Copy-paste errors from 9.08:**
  - "dam … (wetland primarily created through excavation)" (Step 7)
  - "The total storage is 42.0 acre-feet" while the same step computes 27.75 ac-ft
  - "Recharge Volume … above the permanent pool" (dry basin)
  - Table 9.09-2.9 titled "Iterations 2-4" but showing iterations 1–2
  - Text referencing "Table C8-1" (old chapter 8)
  - "2-year CPv orifice" (CPv is the 1-yr event)
- Leftover layout placeholders in the text: "#1", "#7a", "#7b", "#14".
- Duplicate letter "E." headings. Typos "Maintenace", "overfow" ("fl" ligature lost).
- Dated references: "IDNR TB-16 (December 1990)" and FEMA 2005.
- No Resources section. The checklist is not appended although the text says it is.

**Cross-cutting coverage**
- Construction, O&M, safety and SQR are good.
- Winter/salt: none (dry basins are common snow-storage sites).
- Cost: one mention.
- Climate: none.
- It openly says traditional dry detention cannot meet WQv/CPv. That raises the question of whether it should remain a full stand-alone BMP.

**Recommendations**
- Merge 9.09 and 9.10 into one "Dry detention basins" page with two variants: (a) peak-flow-only, retrofit or legacy; (b) extended dry detention (recommended).
- Traditional dry detention becomes a short variant tab or call-out ("does not satisfy WQv/CPv; pair with…") rather than a 44-page section.
- Add snow storage / salt guidance (keep snow piles out of basins or provide a dedicated pad, and accept chloride-laden meltwater only with salt-tolerant vegetation).

**Update priority:** Medium–High. The content is not outdated technically, but it is the biggest de-duplication win and the example has visible errors.

---

### 9.10 Extended Dry Detention (file 7375; old Ch 7 Sec 2 part)

**Status**
- NEW-format, ISSUED 12.31.2019 (2019 template). 46 pages.

**Purpose & outline**

Same as 9.09, plus a first outlet stage that releases CPv over 24 hours or longer (95% or greater peak reduction).
- Headings mirror 9.09, with an added **G Design Alternatives: Recreational features within basin; Urban flood storage retrofits**.
- Sizing: 12 steps + "Calculation design example".

**Key technical content**

*Depth limits*
- Table 9.10-1.1: CPv 2.0/2.5 ft, 10-yr 3/4 ft, 100-yr 5/6 ft.
- Table 9.10-1.2, recreation (fields above the 5-yr high water): CPv 3/3.5, 5-yr 4/5, 10-yr 5/6, 100-yr 7/8 ft.
- Table 9.10-1.3, urban flood-storage retrofits: CPv 3/3.5, 10-yr 6/7, 100-yr 10/12 ft, with signage or fencing.
- These are the manual's only quantified rules for multi-use detention. Keep them and generalize them to a "Multi-use detention" shared page.

*Outlet*
- CPv orifice. If the orifice is under 4 in, use a threaded cap with a centre-drilled hole, and keep grate openings smaller than the orifice.
- Optional pilot-channel subdrain at the outlet. Hickenbottom intake.

*Sizing example*
- CPv qo = 3.2 cfs.
- 8 in orifice after 8 iterations. Final release rates are well below the allowable rates (100-yr 43 vs 95 cfs). The text notes the basin could be downsized.

**Figures/tables/equations/tools**
- About 21 figures (including the recreation plan Fig. 9.10-1-16 and the before/after flood-basin retrofit Fig. 9.10-1-17, both useful) and 17 tables. 202 embedded images.
- **Calculator candidates:** the same as 9.09 plus a "multi-use depth selector".

**Redundancy**
- 59.6% of the text is shared with 9.09/9.11/9.08 (47.6% with 9.09 alone).
- Construction: 74% shared with both other pond docs, 86% with either. Maintenance: 77%/91%.
- Pages 98–100% identical to sibling docs: 36, 44, 45.
- Only pp. 17–19 (design alternatives) and parts of the sizing example are unique.

**Outdated / issues**
- **Hidden stray text:** page 19 (printed p. 17/18) contains invisible text, an unrelated personal note (not reproduced here) placed twice at the top-left. It does not render, but it is extracted by text tools and would be indexed by site search. **Strip it during conversion and tell DNR so the PDF can be fixed.**
- **Calculation and copy errors:**
  - In the Step 8 example the 100-yr pipe head uses "102.0 (CPv target high-water)" instead of 105.
  - "3.46 cfs … (< 3.2 cfs, NOT OK)" (the comparison sign is wrong).
  - Table 9.10-2.12 is titled "Iterations 2-4" but shows 1–7. Table 9.10-2.14 is labelled "Iteration 8" with the column header "(Iteration #7)".
  - "Table C8-3/C8-4/C8-6" old labels.
  - "* Wetland footprint included in this area".
  - "the permanent pool" used for a dry basin.
  - The forebay is said to create a "permanent pool" (it is dry).
  - The Table 9.10-1.2 footnote marker mismatches ("*" vs "**").
  - Typos "seperately", "wier".
- The Region 8 rainfall is uncited (as in 9.08).

**Cross-cutting coverage**
- Same as 9.09.
- Recreation and public access are a plus.
- Signage for rapidly rising water is a safety plus.
- No winter/salt, cost or climate content.

**Recommendations**
- This becomes the primary "Dry detention basin (extended detention)" page in the merged 9.09/9.10.
- Elevate "Recreational features" and "Urban flood storage retrofits" into the shared multi-use and retrofit pages, together with 9.12.
- Replace the 8-iteration narrative with an interactive routing demo.

**Update priority:** Medium–High. The hidden text and calculation errors need fixing before publication. Merging with 9.09 is high value.

---

### 9.11 Wet Detention Ponds (file 7376; old Ch 7 Sec 3)

**Status**
- NEW-format, ISSUED 12.31.2019. 47 pages.

**Purpose & outline**

Permanent-pool ponds providing WQv (2× WQv dead storage), CPv extended detention and flood control, plus amenity, fishing and habitat ("triple bottom line").
- Headings as in 9.09, plus: Temporary storage; Pond shape/size; Pool depth and slopes; Safety bench/pond edge; Shoreline erosion protection; Fishing nodes; Subsurface habitat improvements.
- Outlet options: preferred water-level control structure; alternative upturned pipe.

**Key technical content**

*Siting and water quality*
- Drainage area at least 10 ac. Watershed:pond area at least 12:1 (20:1 preferred). 5–12% of the drainage area needed.
- WQv: permanent pool at least **2× WQv** (wetlands use 1× WQv; 9.12 Table 9.12-3.2 interpolates between them).
- Rev not met.
- 2 ft groundwater separation over aquifers or with hotspots. Liners on HSG A/B soils or karst.

*Pool depth*
- Design depth 12 ft or more, so that 8–10 ft remains after sediment.
- At least 25% of the area deeper than 8 ft (**10 ft in the northern two tiers of counties**, to keep an unfrozen fish refuge in winter).
- Average 8–10 ft, maximum 15–30 ft.
- DNR does not stock ponds shallower than 10 ft. Stock only in coordination with DNR.
- 4–6 ft depths near the inlets. Bottom slopes 3:1 or flatter.

*Safety bench*
- Narrow ("fishing") option: 4–6 ft wide at 2–3 ft depth.
- Wide ("wetland edge") option: 6–10 ft at 1–2 ft depth.
- Shallow area no more than 15% of the pool.
- 3:1 shoreline up to 1.5 ft above the pool.

*Slopes and access*
- 8:1 within 20 ft of the pool.
- 6:1 over at least 40% of the band between the 10-yr and 100-yr high water.
- Multiple walkable access points (ESSENTIAL).
- Fishing nodes. Habitat features (Nebraska Pond Management 2006). Soil logs and revetment where wind fetch causes waves.

*Outlet*
- First stage draws water from 3–4 ft below the pool (cooler, less floatable debris, keeps dissolved oxygen in the pond).
- Bar spacing 3 in; horizontal bars on area intakes to prevent fish passage.

*Depth limits*
- Same as dry ED (CPv 2/2.5, 10-yr 3/4, 100-yr 5/6 ft).

*Construction*
- Adds liner, habitat features, and staged filling using stop logs (wait 2–3 weeks).

**Figures/tables/equations/tools**
- About 23 figures (bench cross-sections Figs. 9.11-1-7/8, grates, two outlet options, construction stage, water-level control use) and 13 tables. 145 embedded images.
- **Calculator candidates:**
  - Pool-volume ≥ 2×WQv check
  - Shallow ≤ 15% and deep (>8/10 ft) ≥ 25% from stage-area data (already in checklist 7413)
  - Watershed:pond ratio
  - County-tier depth rule (map lookup)

**Redundancy**
- 47% of the text is shared with 9.09/9.10/9.08.
- Layout/design: only 24% shared with both siblings; the pond-specific design content is mostly unique.
- Construction 59%/63%, maintenance 67%/72%.
- Pages over 85% identical: 17, 31, 36, 37, 44, 45.

**Outdated / issues**
- **Copy-paste errors:**
  - "Consider the Application and Feasibility criteria in Section 9.10-1" (should be 9.11-1).
  - "Maintain compliance … Table 9.09-1.1".
  - "wetland primarily created through excavation".
  - "Major construction operations to create constructed wetlands".
  - "all of the watershed area enters the wetlands".
  - The forebay design says the forebay will "drain dry … equal to the pilot channel" (wet ponds have no pilot channel, and 9.11 asks for wet forebays).
  - Table 9.11-2.11 (dead storage) includes a "+1.0 ft / 101.0" row.
  - 100-yr high water is given as 105.79, 105.71 and 105.35 in different places.
  - "Step 3a/3b" vs later "Step 4" duplicates.
  - "food risk" for "flood risk" (lost ligatures).
- The fish-stocking and northern-tier depth rule should cite the current DNR Fisheries guidance.
- No reference list.

**Cross-cutting coverage**
- Winter: only the fish-refuge depth.
- Salt: none. Chloride stratification in ponds is a known Upper Midwest problem (it prevents spring turnover and causes fish kills, which the text attributes only to shallow depth). Needs adding.
- Safety and public access are strong.
- Algae/HABs, geese, mosquitoes and thermal impacts are thin or absent (thermal only in an outlet note).
- No cost or climate content.

**Recommendations**
- Place under **Storage/Detention → Wet practices → Wet pond**.
- Keep the pond-specific geometry (depth, bench, fish, shoreline). Move the shared blocks out.
- **Add:**
  - Chloride/winter-salt guidance (stratification, monitoring, limit salt sources)
  - Nutrient/HAB and goose management
  - Aeration/fountain guidance (common HOA question)
  - An HOA-facing O&M summary page
- Fix the forebay copy error.

**Update priority:** Medium. The core is sound. Add salt/HAB and fix the errors.

---

### 9.12 Stormwater Detention Combinations and Retrofits (file 7377; no previous chapter)

**Status**
- NEW-format, ISSUED 12.31.2019. 13 pages. Text only; two images (both probably logos).

**Purpose & outline**

Rules for BMPs in series, hybrid designs and retrofits of older detention.
- 9.12-1 Overview
- 9.12-2 Practices in series: A parameters; B documentation
- 9.12-3 Hybrid designs: A bioretention within detention; B permeable pavers with subsurface detention; C wetland/wet pond combinations
- 9.12-4 Retrofit opportunities: A small-scale (40 ac or less); B larger-scale (40 ac or more)

**Key technical content**

*Practices in series*
- Each BMP manages at least **30%** of the WQv of its direct drainage area plus any untreated remainder from upstream.
- No BMP may satisfy more than 100% of the WQv of its contributing area (no over-treatment trading).
- Bypass off-site runoff.
- Entry velocity 5 fps or less at the 10-yr storm and 10 fps or less at the 100-yr storm.
- Demonstrate conveyance capacity for the 1–100-yr events.
- 100% of the site WQv treated in total.
- Example compliance table (Table 9.12-2-1): green roof → bioretention → wetland.

*Ponding over bioretention (Table 9.12-3.1)*

| Event | Recommended | Allowable |
|---|---|---|
| WQv | 9 in | – |
| CPv | 18 in | 24 in |
| 10-yr | 24 in | 30 in |
| 100-yr | 48 in | 60 in |

- Release at no less than 50% of the allowable rate to avoid "over-detention" of vegetation.

*Pavers with subsurface detention*
- The WQv must pass through the paver surface (roof drains may go direct).
- Larger storms enter via a larger paver area or surface inlets with a chamber manifold.
- A multi-stage outlet is required.

*Wetland/pond combinations*
- Case 1: separate practices; the upstream one takes at least 30% of WQv.
- Case 2: blended. Table 9.12-3.2 scales the required pool volume from 100% of WQv (35% or less of the area deeper than 1.5 ft) to 200% (85% or more), in 10% steps per 5% of area.

*Retrofits*
- TR-55 modelling from the WQv event to the **500-yr** storm.
- Add multi-stage outlets.
- Pass the 10-yr storm (small sites) or the 25-yr storm (large sites) through the primary spillway.
- Auxiliary spillway 1.5 ft below the crest that passes the 500-yr storm.
- Evaluate upstream flood-risk changes.
- "98% of all rainfall events in Iowa fall below the CPv level".

**Figures/tables/equations/tools**
- 3 tables, no figures. It badly needs schematics: series flow chart, hybrid cross-sections, before/after retrofit (9.10 Fig. 9.10-1-17 could be reused).
- **Calculator candidates:**
  - "BMP treatment train WQv allocator" (implements Table 9.12-2-1 and the 30%/100% rules)
  - "Pond/wetland hybrid pool-volume interpolator" (Table 9.12-3.2; already embedded in 7412/7413 formulas)

**Redundancy**
- Essentially none verbatim (1%).
- Conceptually overlaps 9.01-2F "Hybrids and stormwater retrofits", 9.10-G "Urban flood storage retrofits", 9.13 (WQv via isolator rows and upstream BMPs) and 8 (permeable pavers).
- Its WQv-in-series rules are manual-wide (they apply to bioretention, pavers and so on) and belong in 3.01 / 4.03.

**Outdated / issues**
- **Editorial placeholders left in:**
  - "{30%}" in braces
  - "Note plant selection resource based on inundation levels and duration." (an unwritten reference)
  - Empty pp. 4 and 11
- "Refer to Section 8.01" (permeable pavement is "8" in the new map).
- The 98%-of-events statistic conflicts with 9.13's glossary ("Over 90% of all rainfall events … ≤ 1.25 in") and has no source.
- **"Shallow" is defined three ways:**
  - 9.12: deeper than 1.5 ft
  - 9.11: the safety bench, 1–3 ft
  - 7413 checklist: 3 ft default
- Retrofit sizing to the 500-yr storm has no rainfall source.

**Cross-cutting coverage**
- Retrofit flood risk is covered.
- No O&M, cost, winter/salt, climate or construction content.

**Recommendations**
- Split it:
  - (a) "Treatment trains / BMPs in series" → a shared design-principles page (near 3.01/4.03) used by every BMP.
  - (b) "Hybrid designs" → sub-pages under the relevant BMPs (bioretention-with-detention under 7.06; pavers-with-detention under 8/9.13; wetland-pond blend under wet practices).
  - (c) "Detention retrofits" → a "Retrofitting existing detention" page in the Storage/Detention function, merged with 9.10-G.
- Add retrofit case studies and before/after figures.
- Add climate stress testing (the 500-yr check is a good start).

**Update priority:** Medium. It is short and recent but unfinished (placeholders). High value as shared principles.

---

### 9.13 Underground Detention (file 8932; no previous chapter)

**Status**
- NEW-format. Cover stamp "ISSUED 9/24/2024"; PDF created Oct 2025.
- Newest branding (new DNR "IOWA" logo, Calibri). 53 pages.
- Has its own glossary (16 terms), resources and a "Key Design Parameter Checklist" appendix listing ESSENTIAL/TARGET/CAUTION items with page numbers.

**Purpose & outline**

Pipe, chamber, vault and aggregate storage under parking or buildings, mainly for CPv and flood control. WQv is possible via isolator rows. Rev is possible via aggregate below the outlet.
- 9.13-1 Layout & design: A Summary; B Applications/feasibility; C USC; D Design elements (inflow capacity, pretreatment, access, depth, storage, outlet, catastrophic overflow, manufacturer's recommendations, subsoil infiltration advisory/UIC); E Special cases (Rev; WQv)
- 9.13-2 Calculations: procedure + 3 examples (no upstream BMPs; 60% WQv upstream; Rev)
- 9.13-3 Construction
- 9.13-4 Maintenance
- 9.13-5 Signage
- 9.13-6 Glossary
- 9.13-7 Resources
- 9.13-8 Appendix checklist

**Key technical content**

*General requirements*
- Seasonal high water table at least 2 ft below the lowest storage element (or use an impermeable liner).
- Inflow paths must pass the 100-yr peak into the system.
- Pretreatment of 10% of WQv. The isolator row counts if upsized. Catch-basin sump at least 24 in at the isolator-row entry. HDS or valve for fueling and hotspot sites.
- Manholes at the inflow, outflow, diversion and both ends of each isolator row (vacuum-truck access).
- Cover per manufacturer or SUDAS.
- Storage aggregate: Iowa DOT 4122 Gr. 13 / AASHTO M43 #2, porosity 0.35.
- 100-yr high water below the base of any pavement or bedding layer above.
- Weir-wall multi-stage outlet. Catastrophic overflow path.
- EPA Class V UIC caution when infiltrating.

*WQv via isolator rows*
- The entire WQv is diverted into the isolator row (pipes or chambers only; surrounding aggregate voids do not count). Outflow only through perforations, then aggregate.
- Woven geotextile under open-bottom chambers.
- Cites 80% or greater TSS removal (WinSLAMM/Pitt 2019; NJCAT 2020).

*Rev*
- Aggregate depth below the outlet = Rev / (footprint × 0.35), drained within 24 hours. Required percolation rate = depth × 12 / 24 (example: 1.57 ft → 0.79 in/hr).

*Examples (Region 5, 2.5 ac, 75% impervious, HSG C, 8 in SQR)*
- WQv 8,224 cf. CPv qo 0.16 cfs (qo/qi 0.02 "off chart").
- Isolator length per product: SC-740 6.4 cf/lf → 1,414 lf; MC-4500 24.5 cf/lf → 369 lf.
- Diversion orifice and weir sizing.
- Final storage 32% above the estimate, so the section recommends a **30–40% safety factor** for underground systems (curved tops store less volume at high head), with a graphic comparing them to a dry basin.
- 3 in minimum orifice accepted even when it exceeds the CPv allowable rate.

*Maintenance*
- Inspect the isolator row 4× in year 1, then 2×/yr.
- Clean at 10% of capacity.
- PFAS caution for sediment disposal.

**Figures/tables/equations/tools**
- About 30 unnumbered schematics (diversion structure, outlet weir wall, isolator-row layout, storage-efficiency comparison) and 17 numbered tables.
- 12 numbered equations, several embedded as images and missing from the text.
- 328 embedded images (illustrations split into many pieces).
- **Calculator candidates:**
  - Isolator-row length by product
  - Diversion orifice/weir
  - Rev aggregate depth and required percolation
  - Underground safety-factor storage estimate
  - Outlet velocity
- **Brand names:** StormTech SC-740/MC-4500 and ChamberMax appear. On the web, present them as generic "example product data" with a disclaimer, or let users enter cf/lf.

**Redundancy**
- Only 5.5% verbatim overlap with the pond docs. It is written fresh.
- It **repeats the full CPv estimation method** (Qa, qu, Fig. C3-S6-1, Vs/Vr polynomial), the allowable-release logic and the off-site/direct-discharge sidebar, all of which belong in 3.02/3.01/9.02. Examples 1 and 2 repeat Steps 1–5 almost verbatim with each other.
- Its 16-term local glossary duplicates 9.14 and about 10 other section glossaries.

**Outdated / issues**
- **Inconsistent terminology:**
  - USC symbols: 9.13 uses "Overbank (Qf), Extreme (Qe)"; 9.09/9.10 use "Overbank (Qp) and Extreme (Qf)"; 9.08 uses "(Qf, Qe)". Conflicting symbols for the same criteria.
  - Emphasis categories now include IDEAL and CAUTION, and ADVISORY is redefined as "practices … that should be avoided", whereas 9.08–9.11 use ADVISORY for advice.
  - Minimum orifice: 3 in here vs "avoid orifices < 4 in" in 9.09/9.10. Reconcile.
- Typos "Verefication", "Rechage", "WQv = Rv × P" used for the Rev formula.
- The issue date (9/2024) and the PDF date (10/2025) differ.

**Cross-cutting coverage**
- Construction sequencing (sediment during construction), O&M and access are strong.
- Cost: "more expensive", without numbers.
- Safety: confined-space entry is not mentioned and should be.
- Winter/salt: chloride-laden runoff infiltrating via Rev aggregate is a groundwater concern. Not addressed.
- Climate: none.

**Recommendations**
- Place under **Storage/Detention → Subsurface storage** (also referenced by Infiltration for the Rev option and by Pavers).
- Trim the hydrology repetition to links. Keep Examples 1/2/3 as compact worked cases or as an interactive calculator.
- Adopt its "Key Design Parameter Checklist" format manual-wide.
- Add confined-space safety and chloride/UIC guidance for winter runoff.

**Update priority:** Low. It is new. The only work is editorial alignment and linking.

---

### 9.14 Glossary (file 7378; no previous chapter)

**Status**
- NEW-format template, created Dec 2021. 6 pages.
- Calibri, with broken running headers ("IOWASTORMWATERMANAGEMENTMANUAL", "DETENTION PRAC-TICES").

**Is it manual-wide?**

**No.** It is a Chapter 9 (wetlands/ponds) glossary written alongside the 2021 rewrite of 9.08. Evidence:
- Its headers say "SECTION 9 DETENTION PRACTICES".
- Definitions are framed around "a wetland or pond" (allowable/preferred high water depth, temporary storage, dewatering, permanent pool, microtopography, emergent/floating/submerged vegetation, prairie remnants, savanna, ecological lift).
- It lacks the manual's core terms: WQv, CPv, Rev, USC, CN, Tc, TR-55, SQR credit, hotspot, pretreatment, isolator row, infiltration rate, bioretention, permeable pavement and so on.
- Meanwhile about 12 other sections carry their own embedded glossaries: 4883, 7655, 7656, 7657, 7658, 7659, 7660, 7661, 8932, 9759, each with about 7–20 terms. Best Management Practice, HSG, impervious cover, pretreatment, Tc, CN and SQR are defined over and over.

**Term count:** **66 entries**:
- 16 on p. ii
- 13 on p. iii
- 13 on p. iv
- 15 on p. v
- 9 on p. vi

**Issues**
- **Alphabetical order and abbreviations:** "Natural conditions" is filed after "Prairie remnants". Abbreviation-first entries ("CF", "ED", "BMP") are mixed with full-word entries.
- **Wrong or weak definitions:**
  - "Stormwater rate: The volume of water passing…" (this is a rate, not a volume).
  - "Storm event recurrence interval: Annual probability…" (conflates recurrence interval with probability; the AEP vs return period distinction is needed).
  - "Impervious area … gravel roads and drives" (conflicts with practice-specific credits elsewhere).
  - "Jurisdictional wetlands … hydraulically connected … regulated to the USACE" (out of date after Sackett v. EPA (2023) and the 2023 WOTUS rule; also "regulated to" should be "regulated by").
  - SQR → "Chapter 5, Section 6" (old numbering).
- **Inconsistent with other sections:** the WQv definition differs from the 9.13 glossary's "over 90% of events" and 9.12's 98%.

**Recommendation: replace with one manual-wide linked glossary**

1. *Build a single data file* (`glossary.yml`). Each entry has:
   - `term`
   - `aliases` (for example "ED", "extended detention", "dry ED")
   - `abbr`
   - `short` (a one-sentence plain-language definition for hover)
   - `long` (technical definition, units, equation link)
   - `see_also`
   - `defined_in` (canonical section)
   - `audiences` (engineer/public)
   - `status` (reviewed/needs-review)

   Seed it by merging 9.14 (66 terms), the about 12 embedded section glossaries (about 150 more entries, roughly 60–80 unique after de-duplication), and an abbreviations list (WQv, CPv, Rev, Qp/Qf/Qe, USC, HSG, CN, Tc, SQR, AEP, TRM, HDS, UIC, SWPPP, NPDES, TB-16…). Expect about 200–250 unique terms manual-wide.
2. *Reconcile conflicts once* in that file: the Qp/Qf/Qe symbols, the 90% vs 98% statistic, impervious area, shallow/deep definitions, and ESSENTIAL/TARGET/IDEAL/ADVISORY/CAUTION.
3. *Auto-link at build time:*
   - The PDFs already flag glossary words in **bold black**, so the converter can turn those spans into `[[term]]` markup.
   - Alternatively, a build plugin can auto-match the first occurrence of each term or alias per page (skipping headings, code and equations) and wrap it in `<abbr>`/`<dfn>` with a link to `/glossary/#term`.
4. *Hover and focus popovers:*
   - Show `short` plus a "More" link. Use accessible markup (`aria-describedby`, keyboard focus, touch tap) with no external JS dependency (CSS + small vanilla JS).
   - Print view expands definitions as footnotes. The PDF export appends a per-chapter mini-glossary generated from the same file.
5. *Glossary page features:*
   - A–Z index, filter by category (hydrology, vegetation, structures, regulatory), and search integration.
   - For each term, "Used in" backlinks generated from the auto-link pass. This also reveals inconsistent usage.
   - Per-term "Suggest an edit" link.
6. Drop the "9.14" number. The glossary becomes back matter (for example "Appendix G – Glossary") and is not a detention section.

**Update priority:** High, as infrastructure. It is cheap and powers site-wide hover definitions.

---

### Excel Design Review Checklists 7412 (Stormwater Wetlands), 7407 (Dry / Dry ED Detention), 7413 (Wet Detention Ponds)

**Status**
- Issued by IDALS: 7407 and 7413 on 3 Aug 2020; 7412 on 8 Mar 2021 (the 9.08 PDF shows a 1/6/2022 version).
- Built for "projects which are receiving funding requiring review by the State's urban conservationists".
- Each has 8 sheets with identical architecture:
  - DISCLAIMER
  - CL_1 Site Screening
  - CL_2 Design Summary (auto-checks with "OK"/"!")
  - DE_1 Watershed Info (data entry)
  - Step 3 Hydrology
  - Step 4 Pretreatment
  - Step 5–7 Final Storage Volumes
  - Step 9 Results
- Pages are numbered to print as a submittal.

**Calculations embedded (all calculator candidates)**

*DE_1 Watershed*
- Natural CN from meadow by HSG (A 30, B 58, C 71, D 78).
- Existing and proposed weighted CN by HSG × cover. The SQR tiers are hard-coded:

| Cover | A | B | C | D |
|---|---|---|---|---|
| Open space ≥ 8 in SQR | 39 | 61 | 74 | 80 |
| Open space 4–8 in SQR | 49 | 69 | 79 | 84 |
| Open space < 4 in SQR | 68 | 79 | 86 | 89 |
| Row crop C+CR good | 64 | 74 | 81 | 85 |
| Impervious | 98 | 98 | 98 | 98 |
| "Other areas" (user-defined) | 92 | 92 | 92 | 92 |

- Effective impervious fraction = (impervious + ½ × open space with < 4 in SQR + optional "other") / area.
- Rv = 0.05 + 0.009·I. WQv = Rv × 1.25 in × A × 43,560/12, adjusted for "other areas".
- Adjusted CN for WQv = 1000 / [10 + 5P + 10Q − 10(Q² + 1.25QP)^0.5].
- This **is the SQR credit mechanism the project lead asked for**, already in formula form. It should become a reusable web component used by every BMP and by the BMP comparison calculator.

*Step 3 Hydrology*
- User pastes TR-55 peak and volume for WQv and the 1–100-yr storms (natural, existing, developed).
- ED metrics: Qa (watershed-in), qu (csm/in).
- qo/qi read manually from Fig. C3-S6-1 (a picture of the chart is pasted in the sheet). **Digitizing this curve** would remove the only manual lookup.
- qo = ratio × qi.
- Allowable release for 2–100-yr = MIN(natural same event, existing 5-yr) with a manual override. Local policy is hard-coded.
- Vs/Vr polynomial, Vs, Vs × 1.15 rounded to 100 cf.

*Step 4 Pretreatment*
- Required = 10% × (WQv − WQv treated upstream), minus credits from other practices.
- Up to 3 forebays with average-end-area stage-storage. Capacity ratio checked against 1 or more.

*Step 5–7 Storage*
- Temporary storage stage-storage (average end area, 1 ft increments) in ac-ft.
- **Wetland (7412):** permanent-pool storage with depth-zone tagging (high marsh 0–0.5 ft, low marsh 0.5–1.5 ft, pool more than 1.5 ft), then:
  - Marsh volume / WQv ≥ 25%
  - Low − high marsh area ≤ 20%
  - Deep pool ≤ 25%
  - Total pool ≤ 35%
  - Required pool volume `IF(pool area ≥ 85%, 2, IF(≥ 35%, 2 − (0.85 − x)·2, 1)) × WQv`, which implements 9.12 Table 9.12-3.2
  - Permanent pool "ED" flag when ≥ 50% of WQv
- **Wet pond (7413):** dead storage; safety-bench depth input (default 3 ft); shallow-area fraction (pool area minus area at the bench elevation) ≤ 15%; deep area (> 8 ft) ≥ 25%; required pool volume `IF(shallow ≤ 15%, 2, IF(≤ 65%, 2 − (x − 0.15)·2, 1)) × WQv`.

*CL_2 Design Summary checks*
- Allowed vs predicted outflow per event.
- High water above the outlet or pool: CPv ≤ 2.5 ft, 10-yr ≤ 4 ft, 100-yr ≤ 6 ft.
- Dam crest ≥ 1 ft above the 100-yr high water; auxiliary spillway ≥ 1.5 ft below the crest.
- Slopes: ≥ 6:1 below CPv; overall ≥ 4:1 (3:1 flagged "/"); wetland berms ≥ 4:1; wet pond ≥ 8:1 within 20 ft and ≥ 6:1 below the 10-yr high water.
- L:W ≥ 2 (ponds); flow path / straight line ≥ 3 (wetland).
- Max pool depth ≥ 10 ft (pond); 10 ft safety bench Y/N.
- Pond:watershed area ratio; total storage in ac-ft (for the Form 542-1014 dam check).
- Document submittal Y/N list.

*Step 9 Results*
- Performance table (allowed/out/high water/max temporary storage in cf and watershed-in) and metrics table: % rainfall stored, peak delay, peak reduction %, final/initial storage ratio. These are the same metrics shown in 9.08 Table 9.08-2-21 and 9.13 Tables 9.13-2-8 and 2-15.

**Issues found**
- **The dry checklist (7407) reuses wet-pond labels:** "Initial Planning - Wet Detention Pond Elements" (CL_1), "Wet Detention Pond Performance Table / Metrics Table" (Step 9), "Normal pool elevation" (CL_2, manual-entry label).
- **The wet pond CL_2 shallow-area check is wrong:** it tests `≤ 0.25` while the label says "< 15%" (the Step 5–7 sheet correctly uses 0.15).
- **Max pool depth check (≥ 10 ft) does not match the text:** 9.11 asks for a 12 ft or deeper design depth and ≥ 8 ft (10 ft in the northern tiers) over 25% of the area.
- **Example data left in templates:** 7407 has natural meadow area 80 ac, WQv 61 cfs / 205,900 cf, and row-crop area 1 ac; 7413 has row crop 0.5 ac.
- **The "shallow" definition differs from 9.12 (1.5 ft) and 9.08.**
- `=TODAY()` date fields change on every open, which is bad for a record of submission.
- The wetland and pond sheets use different pool-volume formulas, both derived from 9.12, but with different "shallow" definitions.
- The 9.09/9.10/9.11 PDFs say "design checklists at the end of this section", but only 9.08 has them (as images).

**Web recommendation**
- Turn the three workbooks into **one "Detention practice design checker"** web app with a practice-type selector (dry, dry ED, wetland, wet pond, underground). It would share:
  - the Watershed/CN/SQR/WQv module
  - a hydrology input table (paste from HydroCAD/Hydraflow/WinTR-55 CSV)
  - an ED estimator with the digitized qo/qi curve
  - an allowable-release policy selector (ISWMM default vs local rule)
  - a forebay and stage-storage editor (paste contour areas)
  - practice-specific geometry checks
  - a results summary
- Output: a printable/PDF submittal report and JSON for reuse. Keep a downloadable XLSX for offline users.
- Later, add an in-browser storage-indication routing engine so the iteration tables in 9.08–9.13 become live demos.

**Update priority:** High. These are the most direct path to "more advanced than Minnesota". Fix the label and check bugs now.

---

### Excel Supporting Documentation Checklist (file 7411)

**Status**
- IDALS, issue date 01/05/2021. Two sheets:
  - "Programs": for grant programs, with check columns for Concept / 30% / 60% / 90% pre-bid / Bid set; green shading marks required items.
  - "Jurisdiction review": Submitted / OK columns.
- No formulas.

**Content**
- **Plan elements:**
  1. Completed BMP checklist spreadsheet (by sheet)
  2. Concept plan
  3. Contract documents (cover, quantities, layout and control, grading, SWPPP schematic, storm plan and profile, landscaping with separate bid items per seed mix, establishment and maintenance specs, details)
  4. Project manual
  5. Cost estimate
- **Calculations and supporting documentation (15 items):**
  - Watershed properties and watershed:practice ratio, CN, Tc, Rev/WQv/pretreatment, rainfall depths
  - Model input/output: hydrographs for the 1/5/10/100-yr storms; stage-storage and stage-discharge; weir/orifice coefficients; upstream detention; outflow hydrographs; storage-vs-time graph; maximum storage in watershed-inches and % of runoff stored; allowable-discharge calculations; off-site flow adjustments per 3.01-5
  - Drainage maps, soils/geotech, routing schematic, storm sewer calculations, wetland/stream information, floodplain maps, permits (floodplain, dam, 404, NPDES), maintenance plan, past studies
- Refers to 1.05 and 9.03-3.

**Redundancy**
- Overlaps 1.05 Stormwater Management Plan / Template (7366, 7418) and the 9.03-3 documentation requirements.
- It is generic: it applies to bioretention and pavers too (similar workbooks exist: 7408–7410, 8944–8946).

**Recommendation**
- Make it a manual-wide **"Submittal checklist" interactive page** under 1.05 (Plan and submittal). Users pick the review stage (30/60/90/bid) and audience (grant program vs local review); the page filters the items, which can be ticked, saved locally and exported to PDF.
- Link it from every BMP page instead of attaching it to Chapter 9.

**Update priority:** Medium. The content is fine; the main change is where it lives in the structure.

---

## Group summary

### (1) Proposed placement in a function-based outline

- **Foundations / design principles (shared pages, linked from every practice):**
  - "Design emphasis levels" (one badge set: Essential / Target / Advisory (+ Caution); retire "IDEAL" or define it once)
  - "Treatment trains and BMPs in series" (from 9.12-2)
  - "Allowable release rates, off-site flow, direct discharge" (from 9.08/9.09/9.13 examples → 3.01)
  - "Extended detention / CPv storage estimation" (→ 3.02 / 9.02)
  - "Multi-use detention (recreation, urban flood storage)" (9.10-G)
  - "Submittal checklist" (7411 → 1.05)
  - "Glossary" (9.14 + all section glossaries → back matter)
- **Storage / Detention function:**
  - Overview & selection (9.01)
  - Methods: 9.02 storage estimation, 9.03 routing, 9.04 outlets, 9.05 water balance, 9.06 channel routing, 9.07 downstream assessment
  - **Shared detention components** (new pages built from 9.08–9.11 duplicates):
    - Forebays: link to 5.04
    - Embankments, auxiliary spillways and dam-safety permitting (TB-16 / Form 542-1014 screener)
    - Multi-stage outlets, grates and water-level control structures
    - Outfalls and energy dissipation
    - Maintenance access and safety features
    - Setbacks and siting (floodplains, stream migration)
    - Construction, E&SC and observation for basins
    - Establishment and long-term maintenance of vegetated basins (or link to 11 Native Landscaping)
    - Signage
  - **Practices** (each about 30–50% of its current length):
    - Dry detention basin (merged 9.09 + 9.10; variants: peak-only, extended detention)
    - Wet pond (9.11)
    - Constructed stormwater wetland (9.08; cross-listed under Treatment)
    - Underground detention (9.13)
    - Hybrid designs (9.12-3, as sub-pages of the relevant BMPs)
    - Retrofitting existing detention (9.12-4 + 9.10-G urban flood storage)
- **Tools:** Detention design checker (7407/7412/7413 combined) and the calculators listed in (4).

### (2) Top redundancies (quantified)

- 9.09, 9.10 and 9.11 together hold about 44,600 words. **36% of that text is verbatim duplicate** (31% when 9.08 is included). After de-duplication about 28,400 words remain, before the shared blocks are moved out.
- Pairwise: 51.5% of 9.09 is in 9.10; 47.9% of 9.09 is in 9.11; 41.4% of 9.10 is in 9.11. Overall 63% of 9.09, 57% of 9.10 and 45% of 9.11 is found in a sibling.
- Most duplicated parts: **Construction** (74–76% identical across all three for 9.09/9.10; 59% for 9.11) and **Maintenance** (67–78% identical across all three).
- These blocks are near-identical in all four documents (9.08–9.11):
  - SWPPP/NPDES
  - Exterior/interior protection
  - Construction sequencing
  - Observation
  - As-built
  - Establishment years 1 and 2–3
  - Routine maintenance table
  - Sediment disposal
  - Seepage control (FEMA list)
  - Dam crest / auxiliary spillway rules
  - Maintenance path (12 ft, 8%/5%)
  - Safety bullets (grates, 48 in outfall rail)
  - Setbacks
  - Floodplain exceptions
  - Stream migration 4:1 buffer
  - Signage
- **The sizing example is duplicated 4×:** the same 80-ac Region 8 watershed, Tc, CN, WQv, TR-55 tables and CPv estimation (20–27% of each sizing part matches 9.08). 9.13 repeats the CPv estimation and allowable-release method once more.
- **About 13 separate mini-glossaries** define BMP, HSG, impervious, SQR, Tc, CN and pretreatment repeatedly.
- The three Excel checklists share about 80% of their structure and formulas.

### (3) Top gaps / new content needed

1. **Winter operations and salt:** essentially absent from all detention practices. "Salt" and "chloride" appear zero times across 9.08–9.13. Needed:
   - Snow storage siting (keep it out of basins and forebays, or design for it)
   - Chloride stratification and fish kills in ponds
   - Salt-tolerant planting zones in wetlands and basins
   - Frozen outlet and ice-jam design (submerged and reverse-slope intakes, which partly exist)
   - Chloride and groundwater risk when infiltrating (9.13 Rev)
   - A link to the planned winter-management cost-benefit calculator
2. **Cost and lifecycle O&M cost** for each practice (only qualitative mentions now).
3. **Climate / larger-storm stress tests:** current rainfall source citation (Atlas 14 / Iowa region tables need verifying), a 500-yr or future-climate check (9.12 already mentions the 500-yr), and the auxiliary-spillway sizing basis.
4. **Water quality credits** (TSS/TP/TN removal) for each practice, feeding the BMP comparison calculator. This includes the SQR credit, which already exists as the CN/effective-impervious rules in the checklists.
5. **Pond-specific issues:** harmful algal blooms, geese, mosquitoes, aeration, thermal impacts, HOA-facing O&M summaries.
6. **Safety:** confined-space entry (underground), ice safety signage (ponds), accessibility (ADA-compliant paths to fishing nodes and trails).
7. **Figures for 9.12** (no figures at all). The Resources sections are missing from 9.09–9.11.

### (4) Interactive tool opportunities (ranked)

1. **Detention design checker** (replaces 7407/7412/7413): watershed/SQR/WQv → ED estimator → allowable release → forebay → stage-storage → zone/geometry checks → submittal PDF.
2. **WQv + SQR effective-impervious + CN module:** reusable site-wide and the basis for SQR and tree-preservation credits.
3. **CPv extended-detention estimator** with a digitized Fig. C3-S6-1 (qu → qo/qi) and the Vs/Vr polynomial. Safety factor 1.15 for surface basins, 1.3–1.4 for underground.
4. **Orifice / weir / outlet-velocity sizer**, with submerged-head guidance and a minimum orifice size (3 vs 4 in, reconciled).
5. **Simple storage-indication routing playground:** turns the 5–8-iteration tables in 9.08–9.11 into a live demo.
6. **Dam permit screener** (Form 542-1014 thresholds, decision tree) and dam crest/auxiliary spillway geometry checker.
7. **Treatment-train WQv allocator** (9.12 Table 9.12-2-1, 30% and 100% rules) and the **pond–wetland pool-volume interpolator** (Table 9.12-3.2).
8. **Underground tools:** isolator-row length by product cf/lf, diversion structure, Rev aggregate depth and required percolation rate.
9. **Multi-use depth selector** (9.10 Tables 1.1–1.3) and **space-required estimator** (3–5% / 5–12% / 6–12% of watershed).
10. **Interactive submittal checklist** (7411) by review stage.

### (5) Cross-cutting themes observed

- **Covered well everywhere:** construction sequencing with SWPPP/NPDES GP2, establishment (3-year native vegetation contract) and long-term O&M schedules, safety features (benches, grates, rails), maintenance access, SQR (8 in topsoil, < 4 in counted as 50% impervious), setbacks, floodplain/stream migration, dam safety (FEMA/TB-16).
- **Weak or missing:** winter/salt (absent), cost (absent), climate (absent), accessibility (only trails), water quality credits (only cited databases), public/HOA communication (signage only).
- **Terminology and criteria to unify:**
  - USC flood symbols: Qp/Qf vs Qf/Qe
  - Emphasis categories: IDEAL and CAUTION added in 9.13; ADVISORY redefined
  - Pretreatment omission threshold: 0.25 vs 0.50 ac
  - "Shallow" depth: 1.5 ft vs bench 1–3 ft vs 3 ft
  - Marsh volume basis: % of pool vs % of WQv
  - Minimum orifice: 3 vs 4 in
  - Share of events below WQv/CPv: 90% vs 98%
  - Section-numbering formats: 9.08-2-1 / 9.09-2.1
  - "Storm Water" vs "Stormwater"
- **Cross-references still use OLD numbering** throughout 9.08–9.11 ("Chapter 3, Section 6", "C3-S6-1", "Table C8-x", "8.1.D", "Chapter 5, Section 8", "C9-S4-1"). The web build needs a cross-reference map (old → new IDs) and link validation.

### (6) Surprising findings

- **Hidden personal note in a published PDF:** 9.10 (file 7375, page 19) contains invisible text, twice: an unrelated personal note (not reproduced here). It does not render but is extractable and searchable. Strip it during conversion and flag it to DNR.
- **Wetland-to-pond copy errors persist two years after issue:**
  - The dry basin example is "created through excavation" as a "wetland"
  - 42.0 ac-ft is quoted for a 27.75 ac-ft basin
  - The wet pond forebay "drains dry to the pilot channel"
  - A 100-yr head is computed from the CPv elevation
  - Leftover layout tags (#7a, #14) and editorial placeholders ("{30%}", an unwritten plant-resource note)
- **The "9.14 Glossary" is not a manual glossary.** It is a 66-term wetlands/pond glossary filed as a detention section, while about 12 other sections maintain their own glossaries.
- **Several sections tell readers to use checklists "at the end of this section"** that only exist as separate IDALS Excel files. Those workbooks contain the most rigorous, formula-level statement of the criteria, including the SQR→CN credit table and the pond–wetland pool-volume interpolation, which no PDF states as clearly.
- **9.13 (2024/25) uses a new DNR logo, font and emphasis system.** The manual is already visually inconsistent across committee updates.
