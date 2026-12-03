# Site Design and BMP Calculator — Source Code

Adapted for the Iowa Stormwater Management Manual web edition from the Stormwater BMP Comparison
Calculator originally developed by the Iowa Storm Water Education Partnership (ISWEP). See
[Changes for the manual](#changes-for-the-manual-2026-12-03) below.

A browser-based screening tool that compares a pre-development site against two
post-development alternatives. For each scenario it reports runoff, peak flow, the gap to
pre-development, a screening detention volume, required water-quality volumes, and annual
pollutant loads. Hydrology follows USDA NRCS TR-55 and the SCS unit hydrograph; water quality
follows the Schueler Simple Method and the Iowa Stormwater Management Manual (ISWMM).

It is a planning and comparison tool, not a permit-grade routed model.

## Running it

On the manual site it is served at `tools/calculator-app/` and embedded on the
`tools/bmp-calculator/` page. It can also be opened straight from disk (`index.html`); then it
cannot fetch the design values or county rainfall and uses its built-in values. Chart.js and the
Roboto fonts load from the internet; without Chart.js the charts are skipped and every number is
still in the tables.

## Checking the math

Open the **Validation** tab and click **Run Validation Tests**. It checks the engine against
published TR-55 examples, routed peaks from a professional stormwater report, and hand
calculations for the water-quality and detention methods. All tests should pass.

## Files

Plain JavaScript (ES5), loaded in this order. Each file adds to one shared object, `TR55`.

| File | What it does |
| --- | --- |
| `js/tr55-data.js` | Reference tables (curve numbers, roughness, coefficients), practice types, and `TR55.CONFIG`, every editable assumption and method choice in one place |
| `js/manual-values.js` | Loads the manual's design values (`../../assets/data/design-values.json`) into `TR55.CONFIG`, and the county rainfall (`../../assets/data/iowa-rainfall-atlas14.json`) |
| `js/tr55-engine.js` | Core TR-55 equations: curve number, runoff depth, time of concentration, graphical peak method (backup) |
| `js/tr55-hydrograph.js` | SCS unit hydrograph convolution and rainfall distributions; this is the peak-flow method the app uses |
| `js/bmp.js` | Soil Quality Restoration credit and compaction penalty applied to curve numbers |
| `js/water-quality.js` | Pollutant loads, Unified Sizing volumes, topsoil storage credit, practices accounting (`practiceAccounting`, `siteAccounting`) and the site-design savings (`siteDesignSavings`) |
| `js/detention.js` | TR-55 Chapter 6 detention storage screening |
| `js/canopy-credit.js` | Tree credit estimators: flat volume and the ISWMM 7.04 canopy interception method |
| `js/ui.js` | Builds the page, reads inputs, renders results and charts, Assumptions panel, validation tests |
| `js/main.js` | Startup and the Calculate button |
| `css/style.css` | Styling (manual's DNR look: header, hero band, pill tabs, cards) |
| `img/` | ISWEP logo used in the footer credit |

## Where the assumptions live

All tunable values (soil-restoration credits, pollutant concentrations, detention coefficients,
safety factor, tree credits, rainfall adjustments, method choices) are in `TR55.CONFIG` in
`js/tr55-data.js`. Values that are in the manual's design values register are replaced on load by
the register's numbers (`TR55.Manual.MAP` lists which); the Assumptions tab shows them and flags those
still under committee review.
Users can also edit them in the app on the **Assumptions & Settings** tab, which ends with a
worked example computed live from the current settings.

A separate document lists every equation with its source.

## Changes for the manual (2026-12-03)

Following the project lead's decisions of 2026-12-03:

- **Recharge volume and WQv (default ISWMM 3.01):** Rev = 0.95 × effective impervious area ×
  1 in (local option 0.5 in); developed open space without 4 in of soil restoration counts as 50%
  impervious; keeping the full Rev meets the WQv for that area. The calculator's original method
  (Rev 0.5 in, RRv 1.0 in, both Rv-based; RRv kept meets the WQv) can still be selected.
- **Method choices on the first tab:** soil restoration curve numbers (CN credit, default; or TR-55
  poor/fair/good condition as in the IDALS checklists) and tree credit (flat volume, default; or the
  ISWMM 7.04 canopy interception method with mature size classes).
- **Practices table** on each post-development scenario: type (grouped by function, linked to its
  manual page), drainage area, impervious %, volume provided, retains (yes/no) and drains-to for
  treatment trains. Pretreatment is capped at 10% of its area's WQv (editable). Practices below 30%
  of their WQv get a note (IDALS spreadsheet rule, pending committee review). This replaces the old
  scenario-level pretreatment credit %.
- **What site design saved:** for each scenario, the drop in WQv, Rev and practice volume from soil
  restoration and trees, found by re-running the same accounting with them switched off.
- **Manual integration:** design values from the register; county rainfall selector (replaces the
  old Iowa preset; the built-in central Iowa depths are still an option); DNR look and header with a
  link back to the manual; the WQv open issues table (formerly `WQv-Open-Issues.md`) on the
  Assumptions tab, updated.
- **Validation:** 65 tests. The 43 original tests all still pass (the two legacy accounting tests are
  labelled "original method"; the detention tests pin the TR-55 coefficients, because the register
  lists 0.683 for the constant where TR-55 has 0.682). 22 new tests cover Rev per 3.01, Rev kept → WQv
  met, the original method's RRv, a forebay → bioretention treatment train, the 7.04 tree method, the
  condition soil method, the design-values override and the site-design savings.
