# Group B: Hydrology (2.01–2.07) and Sizing Criteria (3.01, 3.02)

Reviewer: Group B. Sources: src/txt/{7381,7385,7386,7387,7388,7390,7391,7367,7389}.txt, plus the PDFs (rendered page 1 of 7381 and 7367, page 7 of 7367, and page 4 of 7389).

**Group-level finding.** Seven of the nine documents (2.01–2.07) are slices of a single OLD-format "Chapter 3 – Stormwater Hydrology" Word document. It was re-exported in October 2023 with a "September 2023" footer. Page numbers run continuously across the slices (2.01 = pp. 1–5, 2.02 = pp. 6–17, 2.03 = pp. 18–30, 2.04 = pp. 31–37, 2.05 = pp. 38–49, [S6 = pp. 50–59], 2.06 = pp. 60–77, 2.07 = pp. 78–98). They still use the old "C3-Sx" numbering and old cross-references ("Chapter 2", "Chapter 5, section 4", "Section 2C-7"). 3.02 (old C3-S6) was re-issued separately (footer "December 2023", file created Feb 2024, pages restart at 1). It is still in the old layout, but its CPv procedure has been rewritten to match 3.01. **3.01 is the only NEW-format document in the group** (issued 12.31.2019). The new numbers (2.01, 2.02…) exist only in the mapping table and in 3.01's cross-references. No document in the group carries its own new number.

**SF455.** SF455 (Iowa Senate File 455) is **not referenced anywhere** in this group. A corpus-wide grep for "455", "Senate File" and "SF455" finds only an unrelated Rv value (.455) in 3.01. Its implications for 3.01 have to come from outside the manual.

**Atlas 15.** No document mentions NOAA Atlas 15, climate change, or non-stationarity.

---

### 2.01 Overview of Stormwater Hydrology (file 7381; old Ch 3 Sec 1 "General Information for Stormwater Hydrology")

- **Status**: OLD-format. Evidence: Calibri Word layout, "Chapter 3 - Section 1" title, footer "Page 1 … September 2023" (the date is an export date, not a content revision). It cites TR-55 1986, WinTR-55 2003 and ASCE/WEF 1992. 5 pages (manual pp. 1–5).
- **Look/branding (first OLD doc)**: plain black-on-white Word document in Calibri. It has no cover, logo or colour. The bold centred title reads "Chapter 3 - Section N Title". The running header has "Iowa Storm Water Management Manual" on the left and "C3-S1 - General Information…" on the right. The footer has "Page N" centred and "September 2023" on the right. Headings are lettered (A., B., …) with numbered and lettered sub-lists. Table captions sit **above** tables ("Table C3-S1-1: …"). Figure captions sit **below** figures ("Figure C3-S1-1: …"), followed by a "Source:" line. Equations are labelled "Equation C3-S3-1" on a centred line above the equation, with a "Where:" variable list. Page numbers are continuous across the whole old chapter.
- **Purpose & outline**: Introduces urban hydrology, the methods the manual endorses, and where each applies. Outline: A. Introduction (factors; processes; method list; Tables C3-S1-1 "Applications" and C3-S1-2 "Limitations") / B. Definitions (Tt/Tc, infiltration, depression storage, interception, rainfall excess, hyetograph, hydrograph, unit hydrograph, peak discharge, runoff volume) / C. Concepts (large vs small storm hydrology; rainfall frequency spectrum) / D. Methods of runoff estimation.
- **Key technical content**:
  - Endorsed methods: Rational; NRCS TR-55/WinTR-55; USGS regression equations; small-storm methods (WQv, WQCV); LID hydrology; water balance.
  - Area limits:
    - Rational: "planning level … up to 160 acres", "detailed final design … up to 60 acres" (p. 1).
    - Modified Rational: "acceptable … up to 20 acres" when routing is needed (p. 5).
    - TR-55: up to 2,000 ac. TR-20 above 2,000 ac.
  - Table C3-S1-2 says the Rational method "Should not be used for storage design".
  - Small storms are defined as "<1–1.5 inches". Medium storms are 6-month to 2-year. "Minor" storms are 2–10-yr and "major" storms are >10-yr.
  - Table C3-S1-1 maps methods to the USC elements: WQv by the "water quality volume" methods, CPv by NRCS, "Qp5" by NRCS/USGS, and so on.
- **Figures/tables/equations/tools**: 2 tables and 1 figure (NRCS dimensionless unit hydrograph, which is duplicated in 2.06). No equations. The method-selection table could become a **"Which method do I use?" decision tool**: inputs are area, purpose (peak vs volume vs storage) and imperviousness; the output is the recommended method plus links.
- **Redundancy**:
  - The Tt/Tc definition is repeated almost verbatim in 2.03 §D.1.
  - The unit hydrograph definition and figure are repeated in 2.06 §B.
  - The small-storm and rainfall-frequency-spectrum discussion repeats 2.02 and 3.02.
  - The "minor/major storm" terminology overlaps the Qp/Qf definitions in 3.01.
  - All of these should be single glossary entries or concept pages.
- **Outdated / issues**:
  - The area limits contradict other chapters. Rational is 160/60 ac here, "<20 acres" in 2.02 p. 15, and "<160 acres" in 2.04 p. 32.
  - "Modified Rational … acceptable … up to 20 acres" for routing contradicts 3.01: "The modified rational method should not be used for preliminary OR final design of stormwater detention storage BMPs."
  - The USGS regression equations are endorsed, but no ISWMM section explains them (no equations, no link to USGS StreamStats or the Iowa SIR reports).
  - "Qp5" in Table C3-S1-1 reflects the old 5-year overbank criterion; 3.01 now uses 2/5/10-yr natural-condition rates.
  - The cross-reference "Section 2C-7" is stale (SUDAS-style numbering). Figure C3-S6-3 is cited, but the RFS figure is actually in 3.02 as C3-S6-3 (Orlando/Cincinnati), not an Iowa spectrum.
  - "Water balance calculations" is listed as a method, but no section in the group covers it (it is presumably in 9.05).
- **Cross-cutting coverage**: none. Snowmelt is mentioned once in a definition. No winter, cold-climate, O&M, cost or climate content.
- **Recommendations**: Rewrite as a short "Hydrology overview & method selection" landing page in Part 1 (Background / Design Basis). Keep the method-selection matrix, reconciled with 3.01 and with a single set of area limits. Move the definitions to the linked glossary. Add a "design storm and climate" note that links to the rainfall-data page and flags Atlas 15.
- **Update priority**: **Medium**. It is short and conceptual, but its contradictory limits propagate into the other chapters.

### 2.02 Rainfall and Runoff Analysis (file 7385; old Ch 3 Sec 2)

- **Status**: OLD-format (same template; pp. 6–17; "September 2023"). Its content dates are 2013–2015: "In April 2013, NOAA released Atlas 14 Vol 8", and the tables are sourced from "Iowa SUDAS Design Manual (2015), based on NOAA Atlas 14". 12 pages.
- **Purpose & outline**: The rainfall data source for the whole manual, plus design-storm concepts. Outline:
  - A. Introduction: duration/depth/intensity; AEP and return period (Table C3-S2-1, Poisson probabilities); continuous simulation vs single-event; typical return periods; the 90th-percentile WQ storm, with the Ames analysis in Table C3-S2-2.
  - B. Rainfall frequency analysis: Atlas 14 supersedes Bulletin 71; 9 climatic sections in Figure C3-S2-1; Table C3-S2-3 depths for 5-min to 10-day and 1–500-yr; Table C3-S2-4 intensities for 5-min to 6-hr.
  - C. NRCS 24-hour storm distribution: Types I/Ia/II/III; Iowa = Type II; Figure C3-S2-2.
  - An unheaded section on rainfall abstractions (p. 17). Its heading is missing; it was presumably "D".
- **Key technical content**:
  - **Rainfall data sources**:
    - NOAA Atlas 14 Vol 8 (2013). It "supersedes Bulletin 71 (1992)".
    - Regional IDF tables were built by averaging Atlas 14 values at each county seat within the 9 Bulletin-71 climatic sections. The tables were taken from SUDAS (2015).
    - Iowa Mesonet climodat. NCDC TD3240/TD3260 hourly and 15-minute data.
    - TP-40 is **not** mentioned here (it appears in 2.05).
  - **Iowa-specific depths**: Central Iowa (Section 5) 24-hr depths are 2.67 (1-yr), 3.08 (2-yr), 3.81 (5-yr), 4.46 (10-yr), 5.44 (25-yr), 6.26 (50-yr), 7.12 (100-yr) and 9.37 (500-yr). The statewide 100-yr 24-hr range is 7.12 (Sec 5) to 7.99 (Sec 7, SW).
  - **WQ storm**:
    - Ames NWS Coop gauge, 1960–2006, 6-hr inter-event separation, events ≤0.1 in excluded: 1,999 events. 90.6% are ≤1.25 in, so 1.25 in "is the rainfall depth recommended for determining the WQv for Iowa".
    - Mean storm depth P6 = 0.62 in. Average annual rainfall = 31.58 in.
    - If all events are included, the 90% depth is "1 inch or less".
  - Typical design return periods: storm sewers 2–10 yr (5 most common); culverts 25–50 yr; detention 25–100 yr. Minimum duration for storm sewers is 5 min.
  - Continuous simulation (SWMM5, HEC-HMS) is recommended for systems over 1 mi² and for regional detention.
  - Rational is "limited to … small drainage areas (less than 20 acres)". NRCS (or an approved alternative) is used whenever hydrographs are needed.
  - Rainfall-to-peak window ≈170% of Tc (NRCS nested storm).
- **Figures/tables/equations/tools**: 4 tables (Poisson AEP; Ames frequency; 9-section depth table of 15 durations × 8 return periods; 9-section intensity table) and 2 figures (Iowa climate-section map; NRCS 24-hr distributions). No equations. Tool ideas:
  - **Prime candidate for an interactive "Iowa Design Rainfall" tool.** Pick a county or click a map; get depth/intensity for any duration and return period with interpolation; download CSV. Better still, link or pull point values from the NOAA PFDS so users can choose "regional average (manual table)" or "point value".
  - A **Poisson risk calculator** ("chance of ≥1 exceedance in N years").
  - A WQ-storm percentile explorer by station.
  - The Iowa section map should be redrawn as an interactive SVG.
- **Redundancy**:
  - The 90th-percentile/1.25-in narrative is repeated in 2.01, 3.01 (p. 6), 3.02 (§B.1 and §D.1, which uses "1960–2004" instead of 1960–2006) and 2.07.
  - The Type II discussion is repeated in 2.05 (§A.3, §B.2) and 2.06.
  - The abstraction / C-vs-CN text repeats 2.04 and 2.05.
  - Make one "Design rainfall" page (data plus distributions) and one "Water quality design storm" page, and link to them.
- **Outdated / issues** (many are errors that would propagate into calculators):
  - **Table C3-S2-3 errors**:
    - Section 8 1-hr row = "1.29 1.51 **1.45 1.71 2.10 2.41 2.75 3.59**". From 5-yr onward it copies the 30-min row (the intensity table gives the 1-hr 5-yr value as 1.88).
    - Section 5 30-min 50-yr is printed "234" (should be 2.34).
    - Section 2 6-hr 10-yr is printed "3.6".
    - Section 7 5-min 500-yr intensity is misaligned.
    - The note says intensities beyond 6 hr come from "Table C3-S2-2". It should be C3-S2-3.
  - The tables are **regional averages of county-seat values**, which is a SUDAS 2015 simplification. Atlas 14 point values can differ, and the manual does not say whether designers may or must use PFDS point values.
  - **Atlas 15 is not mentioned**. NOAA Atlas 15 (in development and release, with climate-change-adjusted future estimates) will supersede Atlas 14. Every depth in the manual, the CPv 1-yr depths, and the curve numbers hard-coded in 3.01's examples will need re-running. **The web build should store rainfall as a single data file that every page and calculator reads**, not values typed into text.
  - The WQ storm statistic is from one station (Ames) with data ending in 2006. No statewide or multi-station analysis supports "statewide 1.25 in" (3.01 says "Statewide, approximately 90%…"). The analysis should be redone with data through at least 2024 across several stations, and changes in the 90th percentile should be checked.
  - The "Type II for Iowa" guidance is dated. With Atlas 14, NRCS developed regional (Atlas-14-derived) 24-hr distributions; the manual should state which distribution to use with Atlas 14 depths (to be confirmed with NRCS Iowa).
  - Dead or legacy links: www.ncdc.noaa.gov/cdo-web (now NCEI), mesonet.agron.iastate.edu/climodat/index.phtml (URL structure changed), directives.sc.egov.usda.gov viewer link, hdsc.nws.noaa.gov/hdsc/pfds/ (moved to hdsc.nws.noaa.gov/pfds/).
  - "USDA Soil Conservation Service's NEH" is the old agency name.
  - The heading for the rainfall-abstraction text on p. 17 is missing.
- **Cross-cutting coverage**: none. There is no winter content (snowmelt, frozen-ground runoff, rain-on-snow), no climate or "larger storms" discussion, and no cost content. The economic-risk sentence ("some risk of failure is allowed") is the only nod to cost and risk.
- **Recommendations**:
  - Split into (a) "Design Rainfall for Iowa" (data page plus tool, with a version and date stamp: "Atlas 14 Vol 8, 2013; will be replaced by Atlas 15") and (b) "Design storms & return periods" (concepts, AEP, distributions, continuous vs event).
  - Add a climate-resilience subsection: a stress-test with the 500-yr or a future-climate depth, and a "check the next larger storm" recommendation.
  - Fix the table errors before migrating the data.
- **Update priority**: **High**. It is the data foundation for every calculator, it contains numerical errors, and Atlas 15 is imminent.

### 2.03 Time of Concentration (file 7386; old Ch 3 Sec 3)

- **Status**: OLD-format (pp. 18–30; "September 2023"). The content is adapted from SUDAS and TR-55 (1986), and it cites Engman 1986, Overton & Meadows 1976 and Chow 1959. 13 pages.
- **Purpose & outline**: How to compute Tc. A. Introduction (the NRCS Velocity Method is adopted; "If there is a desire to use a different method … the Engineer needs to be contacted") / B. Definition / C. Factors (roughness, channel shape, slope) / D. NRCS velocity method (travel time; sheet flow; shallow concentrated flow; open channels; reservoirs; limitations) / E. NRCS lag method (lag equation; hydraulic length; watershed slope Methods One and Two; urban adjustment factors; EFH-2; 10 limitations) / F. Design example (with Worksheets 1–2 as images).
- **Key technical content**:
  - Tt = L/(3600V).
  - Sheet flow uses the kinematic equation Tt = 0.007(nL)^0.8/(P2^0.5 S^0.4), with L ≤ 100 ft.
  - Sheet-flow n values (Table C3-S3-1): smooth 0.011; dense grass 0.24; woods with light underbrush 0.40; woods with dense underbrush 0.80; and so on.
  - Shallow concentrated flow: V = 16.1345 s^0.5 (unpaved) and 20.3282 s^0.5 (paved).
  - Channels use Manning's equation with a large n table (Table C3-S3-2, which repeats the SUDAS/FHWA table).
  - Minimum Tc is 0.1 hr.
  - Lag method: Tc = L/0.6, with L = l^0.8(S+1)^0.7/(1900 Y^0.5). Limits: 1–2,000 ac; 200–26,000 ft; CN 40–98; slope 0.5–64%; urban area ≤10%.
  - Urbanization adjustment figures C3-S3-3 and -4.
  - Example: sheet flow 100 ft of dense grass at s = 0.01, P2 = 3.6 in; shallow flow 1,400 ft unpaved; channel 7,300 ft (n = .05, A = 27 ft², WP = 28.2 ft, s = .005).
- **Figures/tables/equations/tools**: 6 equations; 2 tables (one is a 2-page Manning's n table); 4 figures (shallow-flow nomograph, lag nomograph, two lag-adjustment charts); 2 worksheet images; 1 worked example. Tool ideas:
  - **The Tc calculator is a top-priority interactive tool**: segment builder (sheet / shallow / channel / pipe), n pick-lists, P2 auto-filled from the rainfall data by county, results table, printable worksheet. It replaces the nomograph, the worksheets and the hand example.
  - A lag-method calculator, with the urban adjustments rebuilt as equations, not charts.
  - The Manning's n table should be a single searchable data table shared with conveyance chapters (open channels, swales, pipes).
- **Redundancy**:
  - The Tt/Tc definitions repeat 2.01.
  - Tc is redefined again in 2.04 §A and §D.3, with "inlet time" phrasing.
  - The Manning's n table duplicates content that conveyance/bioswale sections and SUDAS will also need. Keep one Manning's n reference page.
- **Outdated / issues**:
  - **Equation and table references are broken or wrong**:
    - Sheet flow cites "Table C3-S2-1"/"C3-S2-2" for n; it should be C3-S3-1.
    - The equation shows "√Ps" but the variable list defines P2.
    - The text says to compute velocity with "Equation C3-S3-3 and C3-S3-4"; only C3-S3-4 applies.
    - The lag equation defines S using "CN (Table C3-S3-2)", but that table is Manning's n.
    - The lag-to-Tc relationship and the lag equation are garbled (uses "I"/"l"/"L" inconsistently).
    - It refers to "Equation C3-S3-3 to estimate time of concentration"; it should be C3-S3-5.
  - The example's P2 = 3.6 in is the national TR-55 example value, not Iowa. Iowa Atlas 14 2-yr 24-hr values are 2.92–3.20 in. Use an Iowa location.
  - "the Engineer needs to be contacted" is SUDAS language; for ISWMM it should say "local jurisdiction".
  - The text says shallow concentrated flow "may not always be directly down the slope if tillage…" twice.
  - Typos: "Pen channels", "filed inspection", "slop".
  - The EFH-2 URL is dead (old nrcs.usda.gov/wps portal).
  - **Inconsistent practice**: 3.01's appendix and examples use the **lag equation** for Tc ("the Lag Equation was used … Tc for CN=58 was 97.4 min"), while 2.03 adopts the velocity method and limits the lag method to rural watersheds. This matters for credits, because the lag method makes Tc depend on CN.
  - No guidance on Tc for LID/disconnected sites, very small sites (minimum 5 or 6 min vs 0.1 hr), or frozen or vegetated-winter conditions.
- **Cross-cutting coverage**: The lag-method limitations state that "snowmelt or rain on frozen ground cannot be estimated using these procedures". There is nothing else on winter, and no O&M, cost or climate content.
- **Recommendations**: Keep as the "Time of Concentration" method page under Hydrology Methods. Streamline the text to about 40%, letting the calculator do the work. Fix the equations and render them in MathJax. Add guidance on choosing pre- vs post-development flow paths (also needed by 2.07 LID and 3.01 natural condition). State one Tc method for "natural condition" modelling in 3.01.
- **Update priority**: **Medium–High**. The method is sound, but the errors and the calculator opportunity make it worth doing early.

### 2.04 Rational Method (file 7387; old Ch 3 Sec 4, "abbreviated")

- **Status**: OLD-format (pp. 31–37; "September 2023"). The C table is sourced from "Erie and Niagara Counties Regional Planning Board". 7 pages.
- **Purpose & outline**: Peak-flow estimation for small areas. A. Introduction (Q = CiA; Tc as "rainfall intensity averaging time") / B. Characteristics (assumptions a–g; additional factors a–i) / C. Limitations / D. Use (runoff coefficient and HSG definitions with Table C3-S4-1; composite C; intensity; area; frequency adjustment with Table C3-S4-2) / E. Design example (culvert in "Bucketsville", Sunset Ridge).
- **Key technical content**:
  - Q = Cf·C·i·A.
  - C values (Table C3-S4-1) are given by land use × HSG × return period (5, 10, 100 yr). Examples: single-family HSG-C 5-yr = 0.40; paved = 0.85–0.95.
  - Cf (Table C3-S4-2): 25-yr 1.1; 50-yr 1.2; 100-yr 1.25.
  - Limit: 160 ac.
  - Overland flow paths >100 ft (urban) or >300 ft (rural) only "after careful consideration".
  - Example: 20 ac, C = 0.37 (weighted), Tc = 6 min, i25 = 6.2 in/hr and i50 = 7.0 in/hr. Q25 = 50.5 cfs; Q50 = 62.2 cfs.
- **Figures/tables/equations/tools**: 1 equation; 2 tables; 1 site figure; 1 worksheet image; 1 worked example. Tool: **Rational method calculator** that pulls i from the rainfall table by section, duration (= Tc, from the Tc tool) and return period, with a composite-C builder and Cf. Link it to the Tc tool.
- **Redundancy**:
  - The HSG definitions are repeated in 2.05 §C. Make one "Hydrologic Soil Groups" page, linked from the soils and infiltration chapters (7.02).
  - The Tc definition is repeated a third time.
  - The rainfall-intensity instructions repeat 2.02.
- **Outdated / issues**:
  - **"Error! Reference source not found." appears 6 times** (pp. 34, 37); the links to the rainfall tables are broken.
  - The text says the tables "provide the Iowa rainfall data from **Bulletin 71**". This contradicts 2.02 (Atlas 14).
  - It says climate sections are in "Figure C3-S3-1"; they are in C3-S2-1.
  - **Example errors**:
    - The site data (2,250-ft channel, n = 0.090) do not match the flow-path figure (80 + 50 + 1,000 + 400 ft).
    - The overland C of 0.20 is computed and never used.
    - It applies a 5-min depth to a 6-min Tc (0.62 in/0.1 hr).
    - **The depths 0.62 and 0.70 in do not match the current tables** (central Iowa Atlas 14 5-min depths are 0.81 in for 25-yr and 0.92 in for 50-yr, i.e. 9.76 and 11.1 in/hr). The example appears to use Bulletin 71 data, so it **underestimates the peaks by roughly 35–40%**.
    - The HSG-C soil is described as "silt loam soil sandy soil".
  - C values have 5/10/100-yr columns **and** a Cf multiplier for 25–100-yr. It is unclear whether Cf should be applied to the 100-yr C column (risk of double counting).
  - Area limits conflict with 2.01 (60/160), 2.02 (<20 ac) and 3.01 (no Modified Rational for detention).
  - HSG list lettering is broken ("b. Group B … c. deep to deep…").
  - The C-table source (Erie & Niagara Counties, NY) is old and non-Iowa. SUDAS has an Iowa C table; consider aligning with it.
- **Cross-cutting coverage**: none. Frozen ground and winter C values are not addressed, although they could be (frozen soil behaves like impervious ground, which matters for snowmelt sizing).
- **Recommendations**: Keep as a short method page. Explicitly defer storm-sewer and culvert design to SUDAS (3.01 §3.01-7 item 14 already says ISWMM does not cover storm sewer design). Since the Rational method is really a conveyance tool, ISWMM could carry a 1-page summary that links to SUDAS plus the calculator, rather than a full chapter. Harmonize the area limit and state clearly: "Do not use the Rational or Modified Rational method for storage design."
- **Update priority**: **Medium**. It is not on the client's list, but the broken references and wrong example numbers must be fixed before web publication.

### 2.05 NRCS TR-55 Methodology (file 7388; old Ch 3 Sec 5)

- **Status**: OLD-format (pp. 38–49; "September 2023"). It references WinTR-55 "Version 1.0.08, 2004", NRCS 2002a/b and NEH-4 (1985). 12 pages.
- **Purpose & outline**: The curve number method and WinTR-55 usage. Outline:
  - A. Introduction (steps; 2,000 ac).
  - B. Equations & concepts: unit hydrograph principle; rainfall Type II (Figure C3-S5-1 map); runoff equations C3-S5-1 to -4; Figure C3-S5-2; Table C3-S5-1 runoff depths for CN 40–98 and P 1–15 in; inverse CN equation C3-S5-5 (Pitt 1994).
  - C. Runoff factor: HSG definitions; compaction; AMC; composite CN example.
  - D. Urban modifications: connected and unconnected impervious; Tables C3-S5-2 (urban), -3 (cultivated) and -4 (other agricultural); Figures C3-S5-3 and -4.
  - E. WinTR-55 for analysis: description; model overview; Table C3-S5-5 capabilities and limits; minimum data; subareas and reaches (Figure C3-S5-6, Table C3-S5-6); processes.
- **Key technical content**:
  - Q = (P − Ia)²/(P − Ia + S); Ia = 0.2S; Q = (P − 0.2S)²/(P + 0.8S).
  - Inverse CN equation for small storms.
  - Full TR-55 CN tables (urban, agricultural, woods/meadow/brush). Woods "good" = 30/55/70/77. Meadow = 30/58/71/78.
  - AMC II, except AMC III for Category I dams or high water tables.
  - Compaction: "appropriate changes should be made in the soil group selected" (qualitative only).
  - WinTR-55 limits: 25 mi²; 0.1 ≤ Tc ≤ 10 hr; up to 10 subareas and 10 reaches; 24-hr storm only; PRF 484.
  - The CN method is unreliable for P < 2–3 in (Pitt), which points the reader to 3.02 for a modified CN for the 1.25-in WQv storm.
  - WinTR-55 "uses the TP40 (1961) rainfall data as the default Iowa county rainfall depth files"; users may enter depths manually.
- **Figures/tables/equations/tools**: 5 equations; 6 tables (including 3 large CN tables); 6 figures (Type map, runoff-equation chart, two composite-CN charts, WinTR-55 diagram, sample watershed). Tool ideas:
  - **CN/runoff calculator.** Composite CN builder with land-cover pick-lists; connected/unconnected impervious (Figures C3-S5-3 and -4 replaced by equations, the same as C3-S8-1 in 2.07); runoff depth and volume; peak via the TR-55 graphical method as an optional check. This is the engine of the requested **BMP credit / comparison calculator**.
  - Table C3-S5-1 (runoff depths) and Figure C3-S5-2 become unnecessary once the calculator exists.
  - The CN tables should be stored once as data.
- **Redundancy**:
  - HSG definitions (2.04).
  - Unit hydrograph text (2.06).
  - Type II discussion (2.02, 2.06).
  - Runoff equation repeated in 2.06 (Eqs C3-S7-8 and -9) and 2.07.
  - Inverse CN equation repeated in 3.02 (Eq C3-S6-3) and represented by the "Adjusted CN" column in 3.01 Table 3.01-2.2.
  - Connected/unconnected CN repeated in 2.07 (Eq C3-S8-1).
  - All of these should be one "Curve Number Method" page.
- **Outdated / issues**:
  - **Equation error**: Eq C3-S5-4 is printed **S = 100/CN − 10** (should be 1000/CN − 10). Eq C3-S7-9 and C3-S8-4 have it right.
  - Composite CN example written as decimals ("0.85 … 0.71 … Total Weighted CN = 0.82").
  - Table C3-S5-2 lists "⅛ acre" twice (the second should be ⅓ acre, 30% impervious). The "Newly graded areas" row is shifted (77 appears in the impervious column and the D value is missing). Footnote superscripts are merged into numbers ("304" = 30 with footnote 4).
  - It cross-references "Table C3-S3-2 gives a CN of 70 for ½-acre B"; it should be C3-S5-2.
  - "Type II or Type III" in step 3 contradicts "Iowa = Type II".
  - Western desert urban rows are irrelevant to Iowa and should be deleted.
  - An "Error! Reference source not found." in the Table C3-S5-5 footnote.
  - **TP-40 (1961)** is described as the WinTR-55 default. The version cited (1.0.08, 2004) is obsolete. Current NRCS WinTR-55/WinTR-20 releases support Atlas 14 depths and NRCS's Atlas-14-based distributions; update the version and the instructions (confirm with NRCS).
  - URLs to the old NRCS portal are dead.
  - No mention of the Ia = 0.05S research (Hawkins/Woodward) or NEH 630 chapter updates. It at least deserves a note, since it strongly affects small-storm and LID credit results.
  - No mention of HEC-HMS, SWMM or other "software running TR-20/TR-55" (3.01 explicitly allows any such software and requires 1-minute hydrograph intervals for subareas under 10 ac; 2.05 does not mention this).
  - Compaction and soil restoration are treated only qualitatively. There is no CN adjustment table for disturbed, compacted or SQR-restored soils, although 3.01's examples assume one (see 3.01 below).
- **Cross-cutting coverage**: none on winter (no frozen-ground or AMC III winter guidance), cost or climate. Soils are covered only as HSG and compaction.
- **Recommendations**: This becomes the core "Curve Number Method & Modeling Software" page. Rewrite it to be software-neutral (WinTR-55, WinTR-20, HEC-HMS, SWMM and commercial packages). Specify the required settings: Atlas 14/15 depths, distribution, time step (≤1 min for small subareas, from 3.01), AMC, minimum Tc. **Add an explicit, documented CN-adjustment table for credits**:
  - compacted vs restored soils (SQR);
  - preserved woods/meadow vs disturbed;
  - tree canopy over impervious or turf;
  - impervious disconnection (C3-S8-1).
  This is what the client's TR-55-based BMP comparison calculator needs. The client listed 2.05 as an update priority.
- **Update priority**: **High**. It is on the client's list, it contains an equation error, its rainfall references are obsolete, and it is the foundation of the credit methods.

### 2.06 Runoff Hydrograph Determination (file 7390; old Ch 3 Sec 7)

- **Status**: OLD-format (pp. 60–77; "September 2023"). It cites NRCS 1985, McCuen 1989 and TR-55 v2.31 (1986). 18 pages, including two blank trailing pages (76–77). **The running header wrongly reads "C3-S6 - Small Storm Hydrology" on every page after p. 60.**
- **Purpose & outline**: Unit hydrograph theory and the TR-55 tabular method. A. Introduction / B. Unit hydrographs (dimensionless UH, Table C3-S7-1; triangular UH equations C3-S7-1 to -7; Example 1, 240 ac) / C. Application of the UH method (convolution; examples with 2-hr and 3-hr UH; Table C3-S7-3) / D. Watershed routing / E. Tabular hydrograph method (17-step procedure; limitations; Ia table C3-S7-4; Worksheets 1–2; Figure C3-S7-6 tabular sheet) / F. Design example ("Hickory Hills", Dallas County; peak 965 cfs at 13 hr).
- **Key technical content**:
  - qp = 484AQ/tp; tp = 0.6Tc + D/2 = ⅔Tc; D = 0.133Tc; qp = 726AQ/Tc (A in mi²).
  - Peak rate factor: 484 for Iowa, with a range of 300–600.
  - The d/tp ratio should be 0.2–0.25.
  - Tabular method limits: Tt ≤ 3 hr; Tc ≤ 2 hr; subarea ratio < 5.
  - Ia by CN (Table C3-S7-4).
- **Figures/tables/equations/tools**: ~10 equations; 4 tables; 7 figures; 2 worksheet images; 3 worked examples. The PDF contains about 2,100 embedded image fragments (badly exported vector graphics), so the figures need redrawing. Tool: a **UH/convolution teaching widget** (an interactive hyetograph → hydrograph animation) would be educational. Otherwise WinTR-20/HMS replaces the manual methods; **do not** build a tabular-method calculator.
- **Redundancy**:
  - The dimensionless UH figure repeats 2.01.
  - The runoff equation repeats 2.05.
  - The WinTR-55 description repeats 2.05 §E.
  - The Tc definition repeats 2.03.
- **Outdated / issues**:
  - The design depth comes "from the Iowa rainfall tables (**Bulletin 71**)", which contradicts 2.02.
  - **The TR-55 tabular method is obsolete as official guidance.** 2.05 itself says "the manual portions (graphs and tables) of the user document have been eliminated as official guidance", yet 2.06 "recommends" it for manual multi-subarea work.
  - **Equation and text errors**:
    - "the time base of the triangular UH is only ⅜ of the time to peak" should be 8/3 tp.
    - Eq C3-S7-8 has the "+" missing (P0.8S).
    - In the DRH equation "= 6 hours lagged" should be "+".
    - The Table C3-S7-3 column 6 header "6-hrs Lagged 1.5UH3" should be 1.0UH3.
    - The Ia table is cited as "Table C3-S7-2"; it is C3-S7-4.
    - "Figure C2-S7-7" and "Type 11" (i.e., Type II).
    - It refers to "Figure C3-S7-5" as the UH figure; it is the hyetograph.
  - Cross-references point to "Chapter 3 – Section 10 Channel and Storage (Reservoir) Routing" and "Section 9 Detention Storage Design", which are not in this group and have new numbers elsewhere (e.g., 9.02).
- **Cross-cutting coverage**: none.
- **Recommendations**: Condense into a 2–3-page "Hydrographs & routing concepts" page (UH principle, PRF, time step, what software does). Delete the tabular method, worksheets and the Hickory Hills example, or move them to an archived appendix. Point to WinTR-20/HMS. Merge the watershed-routing guidance with the detention routing section (9.x).
- **Update priority**: **Low–Medium**. It is mostly obsolete hand methods, so shrinking it is quick.

### 2.07 LID Hydrology (file 7391; old Ch 3 Sec 8)

- **Status**: OLD-format (pp. 78–98; "September 2023"). It is based on Prince George's County MD (1999), EPA 841-B-00-002/003 (2000) and NRCS 1986. 21 pages.
- **Purpose & outline**: The PGC (Maryland) LID hydrologic design procedure, adapted to Iowa. A. Introduction / B. Conventional vs LID (Figure C3-S8-1; distributed control; hydrologically functional landscape; IMPs) / C. LID analysis components (volume, peak, frequency/duration, water quality; Table C3-S8-1 technique matrix) / D. Process and computational procedure (data; LID CN with Table C3-S8-2 cover CNs; composite custom CN; connectivity Eq C3-S8-1; Tc; storage requirements Eqs C3-S8-2 and -3; chart series A/B/C) / E. Determination of design storm event (Eq C3-S8-4; ×1.5 factor; Steps 1–7; Examples 1–5; Table C3-S8-2 representative percentages for 3/5/7-in storms; hybrid Eqs C3-S8-5 to -8).
- **Key technical content**:
  - **Predevelopment = "meadow in good condition"**, explicitly not row crop. This is consistent with 3.01's "natural condition".
  - LID design storm = max(1.5 × P at which runoff begins from good meadow, P = 0.2(1000/CN − 10); 1-yr 24-hr). Example: CN 62 gives 1.22 in × 1.5 = 1.83 in.
  - Custom CN from discrete land covers (woods fair/good, meadow, grass, impervious).
  - Unconnected impervious: CNc = CNp + (Pimp/100)(98 − CNp)(1 − 0.5R) when impervious <30%.
  - Storage from PGC charts. BMP area = storage depth × site area / 6-in BMP depth (example: 28 ac × 0.11/6 = 0.51 ac).
  - Hybrid retention/detention X equation. Example 4: X = 68%, H = 0.51 in.
  - The WQv comparison uses Rv = 0.05 + 0.009I with P = 1.25. Rev uses the **old** method: Rev = S × Rv, with HSG-based S (B = 0.34, C = 0.17) from "Table C2-S1-4".
- **Figures/tables/equations/tools**: 8 equations; 2 tables (a technique matrix; a 3-page representative-percentage table); 9 figures (PGC charts and flowchart); 5 worked examples. Tool ideas:
  - The **custom CN / disconnection / "what predevelopment volume am I matching" calculator** is valuable and overlaps the requested credit calculator.
  - Replace the PGC chart lookups (only 2-in and 4-in Chart A are reproduced; "full set … available from Prince George's County") with direct computation: CN runoff difference for volume, and the TR-55 storage-routing relation (Eq C3-S6-4) for peak. Both are simple to compute in a browser.
- **Redundancy**:
  - LID philosophy repeats Chapter 1/4 content (it even says "Additional discussion … included in Chapter 1 and Chapter 4" twice in a row).
  - Composite and connectivity CN repeat 2.05.
  - The WQv/Rv computation repeats 3.01 and 3.02.
  - The detention storage relation (Figure C3-S8-6, curve A) repeats 3.02 Figure C3-S6-2 and 9.02.
  - **Most of what 2.07 aims to do (volume control, recharge, natural-condition release rates, SQR credit) is now done, more simply, by 3.01's USC.** 2.07 itself says "Application of the unified sizing criteria … can be considered a LID approach."
- **Outdated / issues**:
  - **Rainfall**: it says rainfall is "derived from the Midwest Rainfall Atlas (Bulletin 71) … Error! Reference source not found." (twice). It cites central Iowa 2-yr = 2.91 in, 10-yr = 4.27 in and 1-yr = 2.38 in. The current Atlas 14 values in 2.02 are 3.08, 4.46 and 2.67 in.
  - **Rev method conflicts with 3.01**: S × Rv with HSG factors (old Ch 2) vs the new Rev = 0.95 × impervious area × 1 in.
  - **Overbank criterion conflicts**: "typically the Q5 predevelopment runoff in most Iowa jurisdictions … called overbank flooding in the unified sizing criteria" vs 3.01's same-event natural-condition rates.
  - BMP links use old numbering ("Chapter 5, section 4", "Chapter 9", "Chapter 5, section 5" for SQR, which is now 7.03).
  - Embedded references to EPA example numbers ("Example 4.2", "Equations 4.5 and 4.6") were not converted.
  - Example arithmetic and labelling errors:
    - "Site BMP area = 1.1 acres, if 6-inch depth" should be 0.51 ac.
    - "(0.30)(17in)" should be 0.17.
    - "Hydrograph 8".
    - "(0,70)" and "1,22".
    - Example 3 says "Chart Series B … to maintain runoff volume" (it is peak).
    - Table C3-S8-2's caption duplicates the earlier land-cover table name.
  - Dead links: www.epa.gov/nps/lid_hydr.pdf and lowimpactdevelopment.org/publications.htm.
  - Statements such as "A 6-inch depth is the recommended maximum depth for bioretention" conflict with practice chapters (bioretention ponding is typically 6–12 in), so they should defer to the practice page.
- **Cross-cutting coverage**:
  - **Soils**: yes. It recommends designating BMP areas "off-limits for grading", applying **soil quality restoration** and native plants "for increasing the infiltration capacity of disturbed soils". However, there is **no numerical CN credit** for SQR.
  - **Trees**: preserved woods are credited only through the woods CN (fair or good), "an incentive to save more trees". There is no canopy-interception credit and no credit for tree planting, timber stand improvement or natural area preservation.
  - No winter, cost or O&M content.
- **Recommendations**:
  - Retire the PGC chart procedure as a design requirement.
  - Fold the useful pieces into: (a) the CN Method page (custom/composite CN, disconnection); (b) a new **"Volume-reduction & site-design credits"** page that defines credits as CN or volume adjustments for SQR, preserved natural areas, tree canopy and planting, disconnection and conservation design, and is computed by the same engine as the TR-55 BMP comparison calculator; (c) a short LID concept page (Background).
  - Keep the "meadow in good condition" predevelopment rationale; 3.01 already relies on it.
- **Update priority**: **Medium–High**. It is not on the client's list, but it directly conflicts with 3.01 (Rev, overbank criterion, rainfall) and it is the natural home for the credit methods the client wants.

### 3.01 Unified Sizing Criteria (file 7367; old Ch 2 Sec 1)

- **Status**: **NEW-format** (committee-updated). The cover reads "ISSUED 12.31.2019" (PDF created Dec 30, 2019). 45 pages: cover, TOC and pp. 1–43. It cross-references new section numbers (1.04, 1.05, 2.02–2.06, 3.02, 5.01–5.07, 7.03, 7.05–7.08, 8.01, 9.02, 9.03, 9.05, 9.08–9.11), some of which don't exist yet in final form.
- **Look/branding (first NEW doc)**:
  - Cover: the top ~third is a navy/royal-blue block with a thin vertical hairline. The title "IOWA STORM WATER MANAGEMENT MANUAL" is in Bebas Neue (condensed all-caps), with "IOWA" in light blue and the rest in white. Below it is a pale-blue horizontal band, then "3.01" in light blue followed by "UNIFIED SIZING CRITERIA" in navy. The Iowa DNR logo (Iowa-shaped "DNR" mark plus "IOWA DEPARTMENT OF NATURAL RESOURCES") is centred at the bottom.
  - Interior: Helvetica Neue body text. The header carries "IOWA STORM WATER MANAGEMENT MANUAL" and "CHAPTER 3.01 UNIFIED SIZING CRITERIA" in small caps, alternating left and right for facing pages, with the folio at the bottom outer corner.
  - Layout: a **two-column magazine-style layout with a wide outer margin column** that holds NOTE call-outs (blue "NOTE" labels), example annotations and photo captions. Main headings are large blue caps ("3.01-2 EVALUATION/MEASUREMENT"); sub-headings are blue small caps.
  - Tables have blue all-caps titles above them ("TABLE 3.01-2.2: …"), with blue-shaded header rows and rotated column heads.
  - Equations are labelled "EQUATION 3.01-2.3" (numbering is inconsistent: "3.01-2-1" vs "3.01-2.2").
  - Figures are captioned "Figure 3.01-2.5-A".
  - The TOC notes: "Refer to the glossary for words in bold black text. Some items of emphasis are listed in bold blue text."
  - Boxed call-outs mark compliance statements.
  - Uses the "Essential / Target / Advisory" vocabulary.
- **Purpose & outline**: Defines the five sizing criteria and how to demonstrate compliance. Outline:
  - 3.01-1 Definition & Goals: Table 3.01-1.1; pretreatment note.
  - 3.01-2 Evaluation/Measurement: A. Small storm (Rev with Examples 1–3; WQv with Table 3.01-2.2; CPv with Tables 3.01-2.3-A/B and photos); B. Large storm (Qp with Table 3.01-2.4; Qf with Table 3.01-2.5); C. Multi-stage outlet design.
  - 3.01-3 Implementation: A. BMP toolbox matrix (Table 3.01-3.1); B. Location (site vs regional, Table 3.01-3.2; private vs public); C. Overland flow & floodplain (requirements; buffers, Figure 3.01-3.4, Table 3.01-3.3).
  - 3.01-4 Compliance: narrative; Rev, WQv, CPv, Qp/Qf summary tables; overland flow.
  - 3.01-5 Special Cases: A. Direct discharge; B. Multiple discharge points; C. Inflow from beyond project limits (Scenarios A, B, C, with a 3-step procedure for C).
  - 3.01-6 Special Case Design Examples: off-site flow routing.
  - 3.01-7 Local Ordinance & Policy Guidance (14 items).
  - 3.01-8 Appendix: Setting "Natural" Condition CN Standards (Ankeny study).
- **Key technical content**:
  - **Rev**:
    - Rev (CF) = 0.95 × impervious area (SF) × 1 in / 12.
    - Meet it "to the maximum extent possible"; "Simply stating that nothing is possible, should not be viewed as acceptable."
    - **If the 1-in Rev is fully achieved, WQv is considered satisfied.** Rev reductions can be credited toward WQv.
    - Creditable practices: reuse (volume used within 72 hr); SQR (volume retained by soil, Section 7.03); bioretention and tree filters (aggregate below the subdrain, exfiltrated within 72 hr, plus internal water storage); infiltration trenches and bioswales; permeable pavement; ponds and wetlands (ET via water balance, 9.05).
    - **Caution** for contaminated soils, karst, high water tables and ultra-urban sites.
  - **SQR credit rule (margin note)**: open spaces "without adequate topsoil or soil quality restoration (SQR) applied to a depth of at least 4 inches should be treated as if they were covered by 50% impervious cover" for Rev and WQv. Example: 73% impervious becomes an effective 86.5%, so Rv goes from 0.707 to 0.8285.
  - SQR storage: 8-in SQR at 5% OM = 2.22 in of water storage (Example 2). Open space with SQR may also directly discharge without treatment (3.01-5.A note).
  - **WQv**:
    - Schueler short-cut: Rv = 0.05 + 0.009I; WQv (CF) = 43,560 × P × Rv × A / 12; **P = 1.25 in** "Statewide".
    - "A 80% reduction in TSS can typically be expected".
    - Table 3.01-2.2 gives Rv, WQv per acre and the **adjusted CN for the 1.25-in event** (e.g., 0% = 73, 40% = 90, 100% = 99).
    - A NOTE advises separate model copies with WQv CNs.
  - **CPv**:
    - Extended detention of the 1-yr 24-hr event with **≥24-hr drawdown**. The release rate (qo/qi from the 3.02 figure) is the compliance metric; storage from Steps 6–7 is only a preliminary estimate.
    - Alternative: oversize WQ BMPs to the CPv volume.
    - Hydrology-change Tables 3.01-2.3-A/B: 20 ac; natural prairie CN 58, Tc 41.7 min; ag CN 74; post CN 76 (with 8-in SQR); 1-yr peak 0.79 → 18 cfs (+2,229%). Without SQR the 1-yr peak would be 36 cfs.
  - **Qp**:
    - Release rates for the 2-, 5- and 10-yr events must not exceed the same-event **natural condition** ("meadow in good condition", CN by HSG: A 30, B 58, C 71, D 78).
    - **Max CN = 71** for natural; jurisdictions may cap at **58** (HSG B equivalent).
    - Optional check against the 5-yr existing-condition rate.
    - Advisory: no Modified Rational method for detention.
  - **Qf**: 25-, 50- and 100-yr releases at or below the natural-condition rates. It notes the historic "100-yr out ≤ 5-yr existing" rule.
  - **Multi-stage outlets**: concept and schematics.
  - **Overland flow**: easements for 100-yr paths. Structures at least 1 ft above the 100-yr HWL near BMPs or flow paths, and **3 ft above** for FEMA floodplains or watersheds over 80 ac. Review the 500-yr path.
  - **Buffers**: 4:1 stable slope projection, access path, 5-ft setback, building setback.
  - **Compliance**: summary tables per criterion. Software running TR-20/TR-55 with **1-min hydrograph intervals for subareas under 10 ac** (2-min otherwise).
  - **Off-site flow (3.01-5.C)**:
    - Scenario A (upstream already managed): size Rev/WQv for the site only. CPv uses an "adjusted flow volume" (upstream natural + site proposed). Qp/Qf use natural conditions for the whole watershed.
    - Scenario B (upstream developed and unmanaged): size Rev/WQv for site plus upstream, or treat site runoff before it mixes. CPv covers the whole watershed with a 24-hr drawdown. Qp/Qf: site natural + upstream existing.
    - Scenario C (upstream undeveloped): don't route ag runoff through WQ BMPs. Analyze both the future and current conditions. 3-step procedure.
    - Worked example: central Iowa (Region 5) Atlas 14 depths (2.67/3.08/3.81/4.46/5.44/6.26/7.12). Upstream 80 ac, CN 85/78 vs existing ag 74 vs natural 58. Site 80 ac CN 85. Storage estimation via the 9.02 Vs/Vr method ×1.15. Multi-stage outlets (8-in orifice, weirs, 30–40-ft auxiliary spillway). Performance tables for current vs future conditions.
  - **Appendix (Ankeny study)**: capping natural CN at 58 instead of 71 increases the 100-yr basin top area by only **1–14%** (less than 0.1–0.8% of the tributary area), because the **CPv drives the footprint**. CPv basins need 2–8% of the watershed. HWL rises 0.6–1.7 ft. Allowable release rates are 180–220% higher (10-yr) and 90–115% higher (100-yr) with CN 71. The **lag equation** was used for Tc.
- **Figures/tables/equations/tools**: 3 equations; ~25 tables (many example tables); ~12 figures/photos. Two photos are placeholders: "Figure 3.01-2.3, 2.4 — INSERT Photos … [TO COME]". 1,447 embedded image fragments. 3 Rev examples, 2 WQv examples, compliance table templates, a full off-site example and appendix study tables. Tool ideas:
  - **USC calculator suite**: Rev (by practice, with 72-hr drawdown check and the SQR 50%-impervious rule); WQv/Rv/adjusted CN; a CPv release-rate/storage estimator (qu → qo/qi → Vs/Vr → orifice size, the 3.02 procedure); a natural-condition CN calculator with jurisdiction cap (71/58).
  - The **Example 2/3 Rev "treatment-train" table** becomes an interactive multi-BMP accounting worksheet, with routing of unretained Rev downstream.
  - The **compliance summary tables (3.01-4.1/4.2/4.3)** become downloadable or fillable forms.
  - **Off-site flow scenario wizard** (A/B/C decision tree → which hydrographs to add).
  - **Interactive multi-stage outlet diagram** (Figures 3.01-2.5-A/B).
  - The appendix tables could be a small interactive chart (CN cap vs footprint).
- **Redundancy**:
  - The WQv derivation and 1.25-in rationale repeat 2.02, 3.02 and 2.07.
  - The CPv procedure is split between 3.01 (notes on steps) and 3.02 (the steps). Merge the procedure into one place and link it.
  - The Vs/Vr storage estimation is repeated across 3.01, 3.02 and 9.02.
  - "Site/development vs regional", ownership, and O&M agreement text overlaps Chapter 1 and likely the O&M chapters.
  - The local ordinance guidance (3.01-7) is policy, not sizing. It belongs in a "For jurisdictions / policy" section.
  - Buffer and floodplain guidance likely overlaps other chapters (e.g., 1.0x, 9.07 downstream assessment).
- **Outdated / issues**:
  - **SF455 not mentioned.** The client lists "SF455 implications" for 3.01. The document (2019) predates it. **Do not infer content**; the committee must supply what SF455 requires and whether it affects how local jurisdictions can adopt or enforce the USC. Section 3.01-7 (local ordinance guidance), the "Essential/Target/Advisory" language, and the statement that IDNR "does not enforce as requirements" the criteria are the passages most likely to be affected.
  - **Rainfall**: it never names Atlas 14 directly; it defers to 2.02, which is good. However, the CPv/hydrology-change example (Tables 3.01-2.3-A/B) silently uses **NE Iowa (Section 3)** depths (2.63/3.04/3.78/4.48/5.56/6.48/7.48), while the off-site example uses central Iowa. Label both. All examples will need re-running under Atlas 15.
  - **"Statewide" 1.25 in** rests on a single-station (Ames, through 2006) analysis in 2.02/3.02.
  - **Internal inconsistencies**:
    - Table 3.01-2.5 is titled "Overbank Flood Protection Criteria Summary" but covers Qf.
    - Equation numbering mixes "3.01-2-1" and "3.01-2.2".
    - "Table 3.01-15" should be 3.01-6-15.
    - Table 3.01-4.2 heading reads "wov … rev provided".
    - Table 3.01-6-3 has a "Volume (cfs)" unit.
    - **Table 3.01-15 (future 50-yr outflow = 54 cfs) disagrees with Table 3.01-6-12 (84 cfs).**
    - Table 3.01-6-3 natural 1-yr = 2.5 cfs, but qo = 2.1 cfs in Table 3.01-6-4 (presumably the CPv-computed value; the text should say so).
    - Scenario C Step 2B says "allowable release rates for future basin" where it means the site basin.
    - Rev Example 2 reports volumes in "SF" instead of CF.
    - Table 3.01-2.2 shows "–" for 0% Rv (the equation gives 0.05).
    - "Table 3.01-3.1" uses "Rv" as a column header where Rev is meant.
    - Typos: "upsteram", "Subusrface".
  - The Rev definition is **inconsistent with 2.07**: S × Rv with HSG factors from old Ch 2 Table C2-S1-4.
  - The **Qp/Qf definitions differ from 2.01 ("Qp5") and 2.07 ("Q5 predevelopment")**.
  - **SQR credit is implicit**:
    - The 50%-impervious rule covers *unrestored* open space only.
    - The examples assume "CN=76* … *Assumes 8" SQR"; this equals open space in good condition (CN 61 for HSG B). The non-SQR CN used to get "36 cfs" is not stated.
    - **There is no explicit rule for what CN to use with vs without SQR.** This is exactly the gap the client wants closed with an SQR credit method. Make it explicit, for example: SQR → "open space, good condition" CN; no SQR → "fair/poor" or a one-HSG shift; or the 50%-impervious treatment applied in CN space as well.
  - **No tree or natural-area credit** in the USC. Tree filter systems appear only as a Rev practice. There is no credit for preserved woodland, tree planting, timber stand improvement or canopy interception, although "removal of existing vegetation" is listed as a possible local trigger (3.01-7 item 3).
  - **Tc method**: the appendix uses the lag equation, which conflicts with 2.03's preference for the velocity method. Specify one method for "natural condition" Tc, because it controls release rates.
  - **Missing examples** (the client asks for "more examples"): there is no small-site example (1–5 ac commercial or residential); no redevelopment or partial-site example; no linear/roadway project; no example of the Rev → WQv credit chain with infiltration in HSG C/D; no WQv peak-flow diversion example (it is in 3.02); no Scenario A or B off-site example (only C); no HSG C/D natural-condition example with the 71 vs 58 cap.
  - Redevelopment thresholds and credits are left entirely to locals.
- **Cross-cutting coverage**:
  - **Soils**: strong. SQR is woven through Rev and WQv, the open-space rule, and direct discharge.
  - **O&M**: partial. Ownership and maintenance agreements; pretreatment to reduce maintenance; 3-in minimum orifice (in 3.02).
  - **Safety**: partial. Overland flow, freeboard, public access trails; nothing on safety benches or slopes.
  - **Cost**: only qualitative (economy of scale, footprint study).
  - **Construction**: protecting BMP sites "during site construction".
  - **Climate**: none beyond "review … 500-year" and "events even larger than the 100-year … can and will occur".
  - **Winter/salt**: **none**. No mention of snowmelt runoff, frozen infiltration practices (Rev reliability in winter), chloride, or salt-tolerant vegetation in SQR open spaces.
  - Karst, contaminated soils and high water table cautions are present.
- **Recommendations**:
  - Make 3.01 the **hub of Part 2 "Design Criteria"**. Split it into web pages:
    - (a) USC overview;
    - (b) Rev;
    - (c) WQv (absorbing the WQv portions of 2.02/3.02);
    - (d) CPv (absorbing the 3.02 §C procedure, so the steps live in one place);
    - (e) Qp/Qf and natural conditions (absorbing the appendix);
    - (f) Multi-stage outlets (link to the detention chapters);
    - (g) Overland flow, floodplain & buffers;
    - (h) Compliance documentation (with downloadable forms);
    - (i) Special cases & off-site flow (with a decision tree and the worked example plus new A/B examples);
    - (j) For jurisdictions: ordinance/policy guidance plus SF455 implications, written by the committee.
  - Add a **"Credits"** subsection that formally defines volume and CN credits (SQR, tree planting and preservation, natural area preservation, disconnection, reuse). Tie it to the TR-55 BMP comparison calculator.
  - Add winter notes: frozen-ground behaviour of Rev practices, snowmelt volume, chloride in infiltration (with a link to the winter page).
  - Fix the numerical inconsistencies.
- **Update priority**: **High**. It is on the client's priority list (SF455, off-site flow, more examples), and every practice chapter depends on it.

### 3.02 Small Storm Hydrology (file 7389; old Ch 3 Sec 6)

- **Status**: **Partially updated OLD-format.** It keeps the old Calibri template, "Chapter 3 - Section 6" title and "C3-S6" header, but has a footer of "December 2023" and the PDF was created 2 Feb 2024. Pages restart at 1–10, so it was issued separately from the rest of Chapter 3. §C (CPv compliance, including the 3-in minimum orifice discussion) has clearly been rewritten to match 3.01 (it uses "TR-55 software program" and refers to "page 9 of Section 9.02"). §D–F are legacy (Urbonas/Roesner 1990s). 10 pages.
- **Purpose & outline**: Small-storm methods. A. Introduction / B. WQv and peak flow (Rv; WQv; WQv peak via the Pitt modified CN → TR-55; example: 5-ac commercial, I = 92%, Rv = 0.88, WQv = 19,995 ft³, CN 98.6 → 98, Tc 10 min, Qwq = 6.7 cfs, qu = 841.6 csm/in) / C. CPv release-rate compliance method (Steps 1–10; Figure C3-S6-1 qo/qi vs qu for T = 12/24 hr; Eq C3-S6-4 Vs/Vr polynomial; orifice Eq C3-S6-5; 3-in minimum orifice; Figure C3-S6-2 TR-55 routing chart) / D. Maximized WQ capture volume (ASCE/WEF 1998; Roesner 1991 six cities; Urbonas 1990 Denver) / E. Estimating maximized WQCV (Guo & Urbonas 1995: C = 0.858i³ − 0.78i² + 0.774i + 0.04; P0 = a·C·P6; Table C3-S6-4) / F. Design example (280 ac W. Des Moines, 36% impervious, C = 0.26, P6 = 0.57 in, P0 = 0.192 in, 4.48 ac-ft, +20% for sediment = 5.38 ac-ft).
- **Key technical content**:
  - WQv = Rv × 1.25 × A/12 (ac-ft); Qa = 1.25Rv.
  - Inverse CN: CN = 1000/[10 + 5P + 10Q − 10(Q² + 1.25QP)^0.5].
  - **The NRCS method "underestimate[s] the volume and rate of runoff for rainfall events less than 2 inches"**, hence the modified CN.
  - CPv: qu from TR-55 → qo/qi (24-hr curve) → qo = (qo/qi)·qi.
  - Vs/Vr = 0.683 − 1.43(qo/qi) + 1.64(qo/qi)² − 0.804(qo/qi)³.
  - Ao = qo/(4.81 ho^0.5); C = 0.6.
  - **Minimum orifice 3 in**: exceeding the CPv rate is acceptable if HWL limits are met.
  - A full routing is required for final design.
- **Figures/tables/equations/tools**: 7 equations; 4 tables; 5 figures (qo/qi chart, TR-55 routing chart, two Roesner charts, Driscoll US map). Tool ideas:
  - **CPv calculator**: digitize the qo/qi–qu curve, apply the Vs/Vr polynomial, size the orifice, check the 3-in minimum. It pairs naturally with 3.01 and 9.02.
  - **WQv peak-flow calculator**: Rv → Qa → CN → TR-55 graphical peak, giving the diversion/bioswale design flow. The bioswale design spreadsheet tool on the client's list depends on this.
  - The WQCV (Guo–Urbonas) method could be dropped or kept as an "alternative" calculator.
- **Redundancy**:
  - The WQv equation and the 1.25-in derivation repeat 2.02, 3.01 and 2.07.
  - The inverse CN equation repeats 2.05.
  - The routing chart repeats 2.07 and 9.02.
  - The Ames 90% statement is repeated in §D.1, with a different period of record (1960–2004).
- **Outdated / issues**:
  - **Equation errors**:
    - Eq C3-S6-6 is printed in §E as "C = 0.858i³ − 0.774i + 0.004", which omits the −0.78i² term and misprints 0.04. The example uses the full form.
    - The text calls it "Equation C3-S6-1".
    - In Eq C3-S6-3 the bracket is misplaced and the exponent renders as "1" (meaning ½).
    - The Table C3-S6-3 first column reads "0.7, 0.7, 2.0"; the middle value should be 1.0.
    - "Chattanooga, TE".
  - The Des Moines example's sign of the 0.774 term differs from the published Guo–Urbonas form. Verify against the source before building a calculator.
  - **Units inconsistent with 3.01**: WQv in ac-ft here, cubic feet in 3.01.
  - **Two different "mean storm depth" values**: P6 = 0.62 in (Ames, 2.02) and 0.57 in (Driscoll 1989 map, Des Moines).
  - **The WQCV method (§D–F) conflicts conceptually with WQv**: it targets ~85th-percentile capture and gives P0 = 0.19 in vs WQv Qa = 0.37 in at 28% impervious. The manual never says when WQCV may be used instead of WQv. Recommend deleting it or demoting it to "background".
  - Data are from Orlando, Cincinnati, Denver and six non-Iowa cities (1983–1995).
  - The 2-yr central Iowa depth of 2.91 in is Bulletin 71; the current value is 3.08.
  - The "80% TSS" claim is restated without Iowa data.
  - "Figure D.10.1" is a foreign reference (a Georgia/NY manual figure).
  - TR-55 "software" is used generically.
- **Cross-cutting coverage**:
  - O&M: yes, the 3-in minimum orifice to avoid clogging, and the +20% sediment storage.
  - No winter content (e.g., ice blocking small orifices, which matters for the 3-in rule), cost or climate content.
- **Recommendations**:
  - Distribute the content: WQv basics go to the 3.01 WQv page; WQv peak flow becomes its own short method page plus calculator, linked from bioswales and diversion structures; the CPv procedure goes to the 3.01 CPv page (one procedure, one place); WQCV is deleted or archived.
  - Re-derive the Iowa WQ storm with multi-station, current data.
  - Add a winter note on orifice icing, with a link to the winter page.
- **Update priority**: **High**. It is on the client's list, the CPv method it contains is mandatory for compliance, and it has equation errors.

---

## Group summary

### (1) Proposed placement in a function-based outline

- **Part 1 – Background & Design Basis → "Hydrology"**
  - H1 Hydrology overview & method selection (2.01, slimmed; decision tool).
  - H2 Design rainfall for Iowa (2.02 data). This is a single data source for every page and calculator, with Atlas 14 now and Atlas 15 next, and a version stamp.
  - H3 Design storms, return periods & risk (2.02 concepts; Poisson tool; climate stress-test guidance).
  - H4 Small storms & the water-quality design storm (2.02 Ames analysis plus 3.02 §B.1; re-derive statewide).
  - H5 Methods:
    - H5a Time of Concentration (2.03).
    - H5b Rational Method (2.04, short; defers to SUDAS for conveyance).
    - H5c Curve Number method & modeling software (2.05 plus custom/connectivity CN from 2.07).
    - H5d Hydrographs & routing concepts (2.06, condensed; links to the detention routing page).
    - H5e WQv peak flow (3.02 §B.2).
  - H6 LID/site-design hydrology concepts (2.07 philosophy only; the PGC procedure is retired).
- **Part 2 – Design Criteria (hub = 3.01)**
  - USC overview; Rev; WQv; CPv (with the 3.02 §C procedure merged in); Qp/Qf & natural conditions (with the Ankeny appendix); multi-stage outlets; overland flow, floodplain & buffers; compliance documentation; special cases & off-site flow.
  - **Credits for volume reduction & site design** (new; SQR, trees and natural areas, disconnection, reuse).
- **Part 5 – For Jurisdictions**: ordinance/policy guidance (3.01-7), SF455 implications (to be written by the committee), Essential/Target/Advisory definitions.
- **Archive/appendix**: TR-55 tabular method, PGC LID charts, WQCV (Guo–Urbonas), hand worksheets.

### (2) Top redundancies (make each one page, link everywhere)

1. **The WQv / 1.25-in / Rv derivation** appears in 2.01, 2.02, 2.05 (footnote), 2.07, 3.01 and 3.02. Make one "Water quality design storm & WQv" page.
2. **The runoff equation and CN tables**, including the inverse CN, appear in 2.05, 2.06, 2.07, 3.01 (Table 3.01-2.2 adjusted CN) and 3.02. Make one CN page plus a data table.
3. **Tc definition and calculation** appear in 2.01, 2.03, 2.04 and 2.06.
4. **HSG definitions** appear in 2.04 and 2.05 (and certainly in soils chapter 7.02).
5. **Type II 24-hr distribution text** appears in 2.02, 2.05, 2.06 and 2.07.
6. **The CPv procedure and the Vs/Vr storage estimate** are split across 3.01, 3.02, 2.07 (Figure C3-S8-6) and 9.02.
7. **The WinTR-55 description** appears in 2.05, 2.06 and 2.07.
8. **The Manning's n table** in 2.03 will also be needed by conveyance and bioswale pages.

### (3) Top gaps / new content needed

1. **Reconcile rainfall sources.** 2.02 says Atlas 14. 2.04, 2.06 and 2.07 say Bulletin 71 (with Bulletin-71 numbers: central Iowa 1-yr 2.38, 2-yr 2.91, 10-yr 4.27 vs Atlas 14 2.67, 3.08, 4.46). 2.05 says the WinTR-55 default is TP-40 (1961). 3.02 uses 2.91. Then prepare for **Atlas 15** with a data-driven design. No document mentions Atlas 15 or climate change.
2. **Fix numerical and equation errors before migration**:
   - S = 100/CN − 10 (2.05);
   - the Section 8 1-hr row and Section 5 "234" (2.02);
   - the Guo–Urbonas equation (3.02);
   - the triangular UH "⅜" (2.06);
   - the Rational example depths (2.04);
   - 3.01 Table 3.01-15 vs 3.01-6-12;
   - about 9 "Error! Reference source not found." broken links (2.04 ×6, 2.05 ×1, 2.07 ×2);
   - wrong headers (2.06 says "C3-S6") and stale cross-references throughout.
3. **Harmonize criteria across chapters**:
   - Rational/Modified Rational area limits: 2.01 = 160/60/20 ac; 2.02 = 20 ac; 2.04 = 160 ac; 3.01 = no Modified Rational for detention.
   - Rev definition: 2.07 uses S × Rv (old Ch 2); 3.01 uses 0.95 × impervious × 1 in.
   - Overbank criterion: 2.01 "Qp5"; 2.07 "Q5 predevelopment"; 3.01 same-event natural condition, CN cap 71/58.
   - WQv units: CF (3.01) vs ac-ft (3.02).
   - Tc method for the natural condition: lag in 3.01 vs velocity in 2.03.
   - Mean storm depth P6: 0.62 vs 0.57 in.
   - Ames record period: 1960–2006 vs 1960–2004.
4. **An explicit credit method for SQR, trees and natural areas.**
   - 3.01 has a de facto SQR credit (unrestored open space counts as 50% impervious; SQR storage of 2.22 in for 8 in at 5% OM; the examples use "good condition" open-space CN with SQR). The CN rule is never stated.
   - 2.05 treats compaction only qualitatively ("appropriate changes should be made in the soil group").
   - 2.07 credits woods/meadow only through custom CN.
   - Nothing covers tree planting, canopy interception, timber stand improvement or natural-area preservation.
   - A new Credits page should define CN and volume adjustments and drive the TR-55 BMP comparison calculator.
5. **SF455**: not referenced anywhere. The committee must provide its content. Likely touch-points are 3.01-7 (local ordinance guidance), the "guideline not standard" statement, and the Essential/Target/Advisory language.
6. **More 3.01 examples**: small site, redevelopment, HSG C/D with infiltration limits, off-site Scenarios A and B, a WQv diversion peak flow, and each example labelled with its climate section.
7. **Updated Iowa WQ-storm analysis**: multi-station and post-2006, to justify "statewide 1.25 in" (or regionalize it), and to check whether the 90th percentile has risen.
8. **Software-neutral modeling guidance**: WinTR-55/20 current versions, HEC-HMS, SWMM, the 1-min time step, Atlas-14-based NRCS distributions, the Ia/S note.
9. **Delete or archive obsolete hand methods**: TR-55 tabular method, PGC LID charts, WQCV (Guo–Urbonas), worksheets.

### (4) Interactive tool opportunities (highest value first)

1. **Iowa Design Rainfall lookup**: map or county → depth and intensity for any duration and return period, with interpolation, CSV export, and links to PFDS point values. Ready for Atlas 15. Every other tool uses it.
2. **USC sizing suite**:
   - Rev accounting worksheet (multi-BMP treatment train with downstream routing of unretained volume, as in 3.01 Examples 2–3; 72-hr drawdown check; SQR 50% rule);
   - WQv/Rv/adjusted-CN calculator;
   - CPv calculator (qu → qo/qi → Vs/Vr → orifice size, with the 3-in minimum);
   - natural-condition CN calculator with jurisdiction cap (71/58);
   - Qp/Qf allowable-release summary table generator (Table 3.01-4.3 as a fillable form).
3. **CN / TR-55 runoff and BMP-credit calculator**: composite CN; connected/unconnected impervious (Eq C3-S8-1); SQR and tree/natural-area credits; pre- vs post-development runoff depth and volume for any storm; optional TR-55 graphical peak. This is the requested developer comparison calculator.
4. **Time of Concentration calculator**: segment builder; Manning's n pick-lists; P2 auto-filled from the rainfall data; lag-method alternative; printable worksheet.
5. **Rational method calculator**: linked to the Tc and rainfall tools; composite C and Cf.
6. **WQv peak-flow calculator**: for diversions and bioswales. It feeds the bioswale design spreadsheet on the priority list.
7. **Off-site flow scenario wizard** (3.01-5.C A/B/C decision tree) and **method-selection wizard** (2.01 tables).
8. Educational widgets: Poisson risk ("chance in N years"); a unit-hydrograph convolution animation; an interactive multi-stage outlet diagram showing which stage is active for each storm.

### (5) Cross-cutting themes observed

- **Winter/salt**: essentially absent from the whole group. The only mentions are "snowmelt" in a definition (2.01) and the lag-method limitation (2.03). Needed:
  - frozen-ground and snowmelt hydrology guidance (whether Rev/infiltration credits hold in winter, how to model snowmelt runoff);
  - chloride and infiltration caution in the Rev section;
  - orifice icing for the 3-in CPv orifice.
- **Climate/larger storms**: absent except 3.01's "review 500-year" and "events larger than 100-year will occur". Atlas 15 and a future-climate stress test are needed.
- **Soils**: strong in 3.01 (SQR throughout); weak elsewhere (compaction handled qualitatively in 2.05; 2.07 recommends SQR but gives no numbers).
- **O&M**: in 3.01 (ownership, maintenance agreements, pretreatment) and 3.02 (3-in orifice, sediment allowance); absent from 2.0x.
- **Cost**: qualitative only (3.01 economy of scale and footprint study; 2.07 "corresponding … costs"; 3.02 "cost-effective" capture volume).
- **Safety**: overland flow paths, freeboard (1 ft / 3 ft) and public access in 3.01; nothing else.
- **Construction**: protecting BMP areas from grading (2.07, 3.01).
- **Karst, contaminated soils, high groundwater**: one caution in 3.01 Rev.
- **Policy/jurisdiction**: concentrated in 3.01-7. The guideline-vs-standard language matters for SF455.

### (6) Surprising findings

- The seven 2.0x files are **not separate chapters**. They are page ranges of one 98-page legacy Word document. The old "Section 6" pages (50–59) were removed and replaced by the separately issued 3.02, and 2.06 still carries the "C3-S6 Small Storm Hydrology" header on every page.
- **3.01 is from December 2019**, yet it is the "new" chapter. It already references new section numbers (7.03, 9.02, 9.05…) that the hydrology chapters, re-exported in 2023, never adopted.
- **The Rational method example underestimates peaks by roughly 35–40%** relative to the manual's own Atlas 14 table, because it apparently still uses Bulletin 71 depths.
- 2.05 prints the core CN equation wrong (S = 100/CN − 10). A calculator built by transcription would be off by an order of magnitude.
- The "statewide" 1.25-in WQ storm rests on **one gauge (Ames) with data ending in 2006**. 3.02 quotes the same analysis as 1960–2004.
- The Ankeny appendix in 3.01 is a strong policy argument (capping natural CN at 58 costs only 1–14% more basin area because CPv drives the footprint). It deserves a prominent, interactive presentation for legislators and city councils.
- SF455 appears nowhere in the corpus.

---

**Note on memory:** the user memory snapshot was empty for this task, and no facts above came from memory.
