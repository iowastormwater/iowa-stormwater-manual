# Stormwater BMP Comparison Tool — Source Code

A browser-based screening tool that compares a pre-development site against two
post-development alternatives. For each scenario it reports runoff, peak flow, the gap to
pre-development, a screening detention volume, required water-quality volumes, and annual
pollutant loads. Hydrology follows USDA NRCS TR-55 and the SCS unit hydrograph; water quality
follows the Schueler Simple Method and the Iowa Stormwater Management Manual (ISWMM).

It is a planning and comparison tool, not a permit-grade routed model.

## Running it

Open `index.html` in a web browser. There is nothing to install and no build step. Chart.js and
the Montserrat/Inter fonts load from the internet, so charts and fonts need a connection.

## Checking the math

Open the **Validation** tab and click **Run Validation Tests**. It checks the engine against
published TR-55 examples, routed peaks from a professional stormwater report, and hand
calculations for the water-quality and detention methods. All tests should pass.

## Files

Plain JavaScript (ES5), loaded in this order. Each file adds to one shared object, `TR55`.

| File | What it does |
| --- | --- |
| `js/tr55-data.js` | Reference tables (curve numbers, roughness, coefficients) and `TR55.CONFIG`, every editable assumption in one place |
| `js/tr55-engine.js` | Core TR-55 equations: curve number, runoff depth, time of concentration, graphical peak method (backup) |
| `js/tr55-hydrograph.js` | SCS unit hydrograph convolution and rainfall distributions; this is the peak-flow method the app uses |
| `js/bmp.js` | Soil Quality Restoration credit and compaction penalty applied to curve numbers |
| `js/water-quality.js` | Pollutant loads, Unified Sizing volumes (Rev / RRv / WQv), topsoil storage credit |
| `js/detention.js` | TR-55 Chapter 6 detention storage screening |
| `js/canopy-credit.js` | Tree credit estimators |
| `js/ui.js` | Builds the page, reads inputs, renders results and charts, Assumptions panel, validation tests |
| `js/main.js` | Startup and the Calculate button |
| `css/style.css` | Styling (ISWEP look: header, hero band, pill tabs, cards) |
| `img/` | ISWEP logos used in the header, footer and browser tab |

## Where the assumptions live

All tunable values (soil-restoration credits, pollutant concentrations, detention coefficients,
safety factor, tree credits, rainfall adjustments) are in `TR55.CONFIG` in `js/tr55-data.js`.
Users can also edit them in the app on the **Assumptions & Settings** tab, which ends with a
worked example computed live from the current settings.

A separate document lists every equation with its source.
