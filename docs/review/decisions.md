# Decisions made

Decisions made by the project lead so far, newest first. Open choices are on
[Questions for the project lead](questions.md); each shows the default in use until it is decided.

| Date | Decision | Where it shows on the site |
| --- | --- | --- |
| 2026-12-10 | Items that need committee review are tinted purple, with a "Needs committee review" note on hover, instead of notes and labels in the text. One version for everyone; the highlight comes off later. | All pages; [Items for committee review](committee-review.md) |
| 2026-12-10 | Downspout disconnection limits (1,000 sf of roof per downspout, 25 ft flow path, 5 ft from the foundation) are included as best-practice starting points, highlighted for committee review. | [Impervious area disconnection](../site-design/disconnection.md#roof-downspouts) |
| 2026-12-10 | Pretreatment sizing: one table by downstream practice type: {{ v('pretreat_forebay_pct_wqv') }} of the WQv ahead of ponds, basins, bioretention and infiltration; {{ v('pretreat_small_practice_pct_wqv') }} for sumps ahead of planters and tree trenches (5.06, 7.04); {{ v('pretreat_micro_forebay_pct_wqv') }} for micro-forebays ahead of planters and small cells (5.04, 7.04). Site conditions may warrant a different amount, and in some cases a swale or filter strip can serve as pretreatment (C-005, C-021). | [Pretreatment volume by downstream practice](../pretreatment/index.md#pretreatment-volume-by-downstream-practice) |
| 2026-12-10 | Minimum treatment (30% rule): full credit with a warning. The manual recommends each practice treat at least {{ v('treatment_min_pct_wqv') }} of its WQv; whether a smaller share earns credit is a jurisdictional determination, so check local codes (C-062). | [Practices in series](../detention/retrofits.md#practices-in-series), [Credits for site design](../hydrology/credits.md), [Planters and tree trenches](../filtration/planters-tree-trenches.md#credits), calculator warning |
| 2026-12-10 | Natural area and timber stand improvement thresholds (minimum size and width, invasive woody cover, ground cover) are a good starting point; flag them for further review or approval by the committee. | [Natural areas](../site-design/natural-areas.md), [Design values](../reference/design-values.md) |
| 2026-12-10 | Calculator: the built-in central Iowa rainfall uses the manual's values. | Calculator |
| 2026-12-10 | Calculator: minimum time of concentration 5 min. | Calculator |
| 2026-12-10 | Calculator: 1-minute time step for small drainage areas. | Calculator |
| 2026-12-10 | Calculator: detention storage coefficient 0.683, per the manual. | Calculator |
| 2026-12-10 | Calculator: soil storage computed the manual's way. | Calculator |
| 2026-12-10 | Always document values like these in the calculator's Assumptions tab or on the page. | Calculator, Assumptions tab |
| 2026-12-10 | Next step: keep building and work through the open questions. | [Questions for the lead](questions.md) |
| 2026-12-07 | Calculator output: a printable report and a spreadsheet export for reviewers. No save-and-reopen project file yet. | Calculator |
| 2026-12-07 | Calculator defaults follow the manual and IDALS: TR-55 poor / fair / good open space for soil restoration curve numbers, and the 7.04 canopy method for trees. The tool labels these as the IDALS default; the calculator's original methods stay as secondary options, documented with their source. | [Site design and BMP calculator](../tools/bmp-calculator.md) |
| 2026-12-07 | Make the calculator easy for anyone: where a value has no default, offer an optional "help me choose" walk-through; add small optional helpers throughout. | Calculator |
| 2026-12-07 | Calculator purpose: a starting point to explore scenarios early in site planning. Cities may ask developers to run it and review the output, and IDALS may use it to evaluate projects and grant viability, so results must be reviewable. Later: jurisdiction presets (pick a city or county to load its requirements) and GIS. | [Site design and BMP calculator](../tools/bmp-calculator.md) |
| 2026-12-07 | Pre-development condition and other regulatory targets are site- and jurisdiction-dependent: the user chooses them; the tool sets no default and makes no recommendation. | Calculator, guided mode |
| 2026-12-07 | Values with no Iowa data (house roof size, downspouts, reuse drawdown and similar) use stated assumptions, listed on the calculator's Assumptions tab, with a manual override. | Calculator, Assumptions tab |
| 2026-12-03 | Make site design a major emphasis, shown through numbers rather than repetition: a new Site design practices group first under Practices (soil quality restoration, natural area preservation and restoration incl. timber stand improvement, trees, disconnection); proposed credit methods for committee review; a "What site design saved" readout and a guided "design the site first" mode in the calculator; light pointers on practice pages; an Iowa worked example. | [Site design practices](../site-design/index.md) |
| 2026-12-03 | Calculator: follow ISWMM 3.01 for the recharge volume (Rev = 0.95 × impervious area × 1 in; full Rev retained meets the WQv), with the calculator's original method as an option. Offer both soil restoration methods (curve number credit, or TR-55 poor/fair/good) and both tree methods (flat per tree, or the 7.04 canopy method), clearly explained. Add a practices table so the tool accounts for the WQv practice by practice. | [Site design and BMP calculator](../tools/bmp-calculator.md) |
| 2026-12-03 | Add a rainfall lookup tool using NOAA Atlas 14 depths (Atlas 15 when published). | [Tools](../tools/index.md) |
| 2026-12-03 | The lead's BMP comparison calculator will be adapted for the site. It must account explicitly for the water quality volume (runoff from the water quality storm) and how BMPs treat it. | [Credits for site design](../hydrology/credits.md) |
| 2026-12-03 | Make room in the Unified Sizing Criteria for alternative approaches a city may offer: design storm of record, city- or watershed-wide model, regional facilities and fee in lieu. | [Alternative compliance approaches](../hydrology/alternative-approaches.md) |
| 2026-12-03 | Not-yet-updated sections get a short proposed outline, streamlined, with detailed notes collapsed. | Yellow pages |
| 2026-12-03 | The site should work like the finished product; draft material lives in this Draft Review tab. | Home page, this tab |
| 2026-12-03 | Do not name the 2024 state law. Items it affects are written as strongly recommended, not required: topsoil preservation, compaction, placement and depth; release rates for the 5- to 100-year storms; handling of off-site flow beyond pass-through. Everything else stays as written. | [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md), [For local jurisdictions](../stormwater-in-iowa/jurisdictions.md), practice pages |
| 2026-12-03 | Convert every committee-updated section in the sample page format; give every other section an outline, highlighted yellow. | All pages |
| 2026-12-03 | Keep a running list of questions and a table of decisions. | This tab |
| 2026-12-02 | Contradictions: where an old (2009-era) chapter disagrees with a newer committee-updated chapter, the newer chapter governs. Errors only in old chapters are superseded. | [Contradictions register](../reference/contradictions.md) |
| 2026-12-02 | Every design number is stored once and shown everywhere it is used; contradictions are listed. | [Design values](../reference/design-values.md) |
| 2026-12-02 | Winter operations and low-salt design are woven into each practice's design, not added at the end. | Practice pages |
| 2026-12-02 | Reorganize by function: background, design principles, then practices grouped by what they do. | Site menus |
| 2026-12-02 | Use the look of the 2024 committee-updated chapters (DNR colors and logo). | Whole site |
| 2026-12-02 | The site may be public; the content is not sensitive. | |
| 2026-12-02 | Build on GitHub Pages (MkDocs Material); repository iowastormwater/iowa-stormwater-manual. | |
