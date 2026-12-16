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

## Guided design (first tab)

"Design the site first": a six-step walk-through for designers, reviewers and boards. A running tally at the top
shows the water quality volume still to treat and the recharge volume still to keep, against conventional
development, and updates as each input changes.

1. **Site:** name, county (fills the 24-hour rainfall), times of concentration (outlet 1; each box has an
   optional "Help me calculate this" walk-through, below), outlets (`js/guided-outlets.js`, below), and a
   **site areas** table (one row by default; "Add an area" for more, up to 8). Each site area has a name, area, soil
   group, land cover today, **development type** and impervious area (ac). Development types are "Enter impervious area
   myself", the eight NRCS TR-55 types (residential 1/8, 1/4, 1/3, 1/2, 1 and 2 ac lots, commercial,
   industrial) and "Not developed (kept as is)". A TR-55 type fills impervious area = its impervious % (Assumptions
   tab, `CONFIG.jurisdiction.imperviousPct`, read with `TR55.imperviousFor`) × the area's developed part (area minus
   natural areas kept in it); typing in the box switches the row to "Enter myself". The rest of the developed part is
   modeled as lawn (separate sub-areas, so soil restoration is credited); TR-55's lot curve numbers assume lawns in
   good condition, while unrestored lawn here is compacted, so the curve number is a bit higher than the TR-55 lot
   table. A "Not developed" area is the same in all three scenarios (prairie conversion is allowed in this design).
2. **Protect what's there** (proposed): woods, prairie and stream buffer kept out of grading, per site area
   (one compact row per area when there is more than one). Woods condition and timber stand improvement are
   site-wide. Woods with timber stand improvement use the good-condition curve number; prairie and buffer are modeled
   as meadow. Existing wetlands are not modeled (note in step 2 on Section 404 and 401 permits).
3. **Restore:** lawn restored and turf or cropland converted to prairie, per site area; restoration depth, organic
   matter (shared with the Assumptions tab) and new and preserved trees are site-wide.
4. **Reduce:** roofs and drives, walks and parking (streets only when they drain to swales) disconnected onto restored lawn in a chosen site area (proposed; credited only when
   the limits box is ticked, and only what the lawn's surplus storage holds), with an optional "Help me calculate this" walk-through (below).
5. **Treat what's left:** the remaining WQv and Rev, rough practice sizes, and the same Practices table as the
   scenario cards.
6. **Summary:** existing, conventional and this design side by side (WQv, Rev, practice volume, curve number, 1- and
   10-year runoff, peaks at each outlet, detention to the allowable release), the outlet tables, what the design
   still needs, a one-line result, **Print report**, **Download spreadsheet (CSV)** and **Open in advanced view**, which writes
   the three scenarios into the scenario cards (Pre-Development = existing, Scenario 1 = conventional, Scenario 2 =
   this design).

The guided mode has no math of its own. `js/guided.js` turns the answers into three ordinary scenarios and runs them
through `TR55.Engine.calculateScenario`, `TR55.UI.applyRainfallFactors`, `TR55.UI.computeWQ` (which calls
`TR55.WQ.scenarioAccounting`) and `TR55.UI.detentionCf`, the same functions as Calculate & Compare. It follows the
Methods card. Each site area adds its own sub-areas with its own soil group (`G.landUse` splits each area,
`G.build` assembles the scenarios; `G.normalize` also accepts the older single-area input). "Conventional" is the same
development with each area's natural areas graded to lawn, the same impervious area, no soil restoration, trees,
disconnection or reuse. Lawn that is not restored is treated as compacted: one soil group worse under the curve number
credit method, "poor" under the TR-55 condition method.

## Running it

On the manual site it is served at `tools/preview-66a8f126f48f/` (unlisted while offline for review; was `tools/calculator-app/`) and embedded on the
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
| `js/water-quality.js` | Pollutant loads, Unified Sizing volumes, topsoil storage credit, practices accounting (`practiceAccounting`, `siteAccounting`), site-design savings (`siteDesignSavings`), disconnection (`disconnectionCredit`, `soilCredit`) and the one-call `scenarioAccounting` used by both tabs |
| `js/detention.js` | TR-55 Chapter 6 detention storage screening |
| `js/canopy-credit.js` | Tree credit estimators: flat volume and the ISWMM 7.04 canopy interception method |
| `js/jurisdictions.js` | City and county code presets (prototype: Coralville Ch. 159) and the city requirement check in the guided summary and report |
| `js/ui.js` | Builds the page, reads inputs, renders results and charts, Assumptions panel, validation tests |
| `js/guided.js` | Guided design tab: stepper, running tally, summary, streets and WQv by source, and reading/writing the scenario cards |
| `js/guided-help.js` | Guided design "Help me choose" helpers (soil group, land cover, development type, woods condition, restoration depth, tree size) |
| `js/guided-report.js` | Guided design reviewer report (print) and spreadsheet (CSV), method and assumption lists |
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

Every equation, method and assumed value, with its source, is listed on the manual page
`docs/tools/calculator-methods.md` (Calculator methods and equations, `tools/calculator-methods/` on the site).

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

## Guided design and site design credits (2026-12-03)

- **Guided design tab** (above). The old Site & Scenarios tab is now "Advanced: Site & Scenarios".
- **Soil storage credit method** (new Methods choice). Default **routed**: surplus storage in restored soil is
  credited only for roofs and pavement routed onto it (`TR55.WQ.disconnectionCredit`: WQv held = min(WQv of the
  disconnected area, receiving area × surplus); Rev held = min(that, Rev of the disconnected area)), as the manual's
  soil quality restoration and disconnection pages say. **All surplus storage** is the calculator's original method.
  This changes Advanced results for scenarios with restored soil and no disconnection entered: they no longer get a
  soil storage credit unless the original method is chosen.
- **Site design credits** block on each post-development scenario card: preserved trees (proposed
  20 cf each, `sd_tree_flat_preserved_cf`) and disconnection (area, receiving restored area, its depth, limits
  box).
- **TR-55 condition method now covers lawns** ("Open space" covers): poor / fair / good by restoration depth, as in
  Method A on the soil quality restoration page. Before, it applied only to lot covers.
- `siteAccounting` takes an optional `opts.revCreditCf` (what counts toward the Rev, when it differs from the WQv
  credit). `TR55.Manual.values` keeps the whole register for text in the app; three tree values are now mapped.
- **Validation: 93 tests.** The 65 earlier tests all pass (the savings test written for the original soil storage
  credit pins that method). New: disconnection (manual's roof and parking examples), routed vs all-surplus, preserved
  trees, condition method on lawns, the 10-acre worked example on Site design practices (WQv 29,834 to 16,562 cf; left
  for practices 11,389 cf; Rev left 7,932 cf; 18,445 cf saved; curve numbers 85.7 and 73.9), and guided = advanced for
  the same inputs (each scenario, all results, to 1e-9).
- Worked example difference: the page rounds the conventional curve number (85.65) to 86 before the runoff equation;
  the calculator does not, so its conventional 1-year and 10-year runoff are 1.7% and 1.1% lower than the page (49,300
  and 106,500 cf vs 50,200 and 107,700 cf). At CN 86 the engine reproduces the page exactly. The parking-lot example
  on the disconnection page gave 495 cf held instead of 485 cf because the calculator used 0.28 in/in × 8 in = 2.24 in
  where the page uses the 7.03 table's 2.22 in (fixed 2026-12-10: the calculator now gives 485 cf).

## Site areas and development types (2026-12-03)

- **Development types:** `CONFIG.jurisdiction.imperviousPct` now holds all eight NRCS TR-55 types (1/8, 1/4, 1/3, 1/2,
  1 and 2 ac residential, commercial 85%, industrial 72%), editable on the Assumptions tab ("Impervious area by
  development type"). `TR55.UI.DEV_TYPES` and `TR55.UI.devTypeLabel` give the list and labels.
- **Site areas** in the guided mode (above). "Open in advanced view" combines sub-areas with the same cover, soil group
  and treatment into one row and may load more than the 8 rows a card allows by hand.
- **Validation: 104 tests.** New: 1/4-acre lots on 10 ac = 3.8 ac of roofs and pavement (3.04 ac with 2 ac of woods
  kept; 5.0 ac with the Assumptions tab at 50%), lots = the same roofs and pavement entered by hand, a two-area site
  (6 ac HSG B + 4 ac HSG C lots) = the Advanced tab with the same sub-areas typed in by hand (each scenario) and = Open
  in advanced view, and two areas with the same soil group = one area (each scenario).

## Help me calculate this (2026-12-07)

Following the lead's request of 2026-12-07. Every box stays the default way to enter a value. Below the time of
concentration boxes (step 1) and the disconnection and reuse boxes (step 4) is a collapsed "Help me calculate this"
walk-through. It fills the box only when the user clicks **Use this Tc** or **Use this estimate**; typing in the box
afterwards overrides it.

- **Time of concentration** (`G.tcWalk`, one each for today and after development): sheet flow (TR-55 surface roughness,
  length up to the sheet flow limit (100 ft by default, see below), slope, 2-year 24-hour rainfall of the selected county), shallow concentrated flow (paved or
  unpaved) and channel or pipe flow (Manning's n, hydraulic radius, slope). Same `TR55.Engine` functions as the Advanced
  tab's Tc helper. The filled value is at least the manual's minimum Tc (5 min, register `tc_min_min`; 6 min before 2026-12-10). Slopes are entered in percent.
- **Disconnection** (`G.discEstimate`): buildings × roof area per building (default 2,200 sf) × share of downspouts to
  lawn, plus driveways and walks × area each. Receiving lawn = flow path length (default
  `sd_disc_min_flow_length_ft`) × width per downspout (default 10 ft) × downspouts to lawn, capped at the restored lawn
  in the chosen site area. Roof per downspout and flow path length are checked against the register values; the other
  limits are checkboxes. All must pass to tick "The layout meets these limits". Driveway lawn strips are not added to the
  receiving area automatically.
- **Rainwater reuse** (`G.reuseEstimate`): roof area, tank size, area irrigated × in per week (default 1), indoor use
  (gal per day) and days of use between storms (default 3: the days after a storm during which use draws the tank down). Volume used between storms = the smallest of the tank volume, the
  roof's WQv (`TR55.WQ.wqvCf` at 100% impervious) and the use over those days. A simple estimate, labeled proposed: the
  manual's credit needs a daily simulation (C-065).
- **Validation: 116 tests.** New: Tc walk-through = the Advanced helper for the same three segments, TR-55 Example 3-1
  sheet flow (0.30 hr), the sheet flow limit, 20 houses × 2,200 sf × 50% = 22,000 sf, receiving lawn
  25 × 10 × 40 = 10,000 sf and its cap, three reuse cases, and "Use this estimate" / "Use this Tc" filling the boxes
  with the tally updating.

## Step 1 linked to step 4, trees vs woods, blank start (2026-12-07)

Following the lead's feedback of 2026-12-07.

- **Roofs vs streets, drives and walks** (`G.landUse`, per area: `lots`, `roofs`, `streets`). Residential lot types:
  lots = developed area ÷ average lot size (TR-55 lot sizes are averages; `G.LOT_AC`), rounded; roofs = lots × roof
  area per lot (step 1 box, shown when an area has lots; default from the Assumptions tab); the rest of the roofs and
  pavement is streets, drives and walks. Other areas: optional "Of which roofs (ac)" box; otherwise only the total.
- **Step 4** shows the chosen area's lots, roofs and streets and the roofs still connected. The disconnection
  walk-through fills buildings = lots and roof area per building from step 1. A box the user types in is marked
  "user edited" (`data-user`) and no longer follows step 1; emptying it hands it back. The main entry is now two boxes:
  roofs and driveways/walks/parking edges. Disconnected roofs are capped at the area's roofs and pavement at its
  streets, drives and walks (when known), then the total at its roofs and pavement. The reuse roof plus disconnected
  roofs is checked against the site's roofs when every developed area has them.
- **Trees (step 3):** labels say "outside protected woods"; one sentence says these are in addition to the woods
  credit; a reminder appears when step 2 keeps woods.
- **Blank start:** no acres, counts, times of concentration or Tc walk-through lengths and slopes; soil group, land
  cover today and development type start at "Choose…". Land cover today has no default or recommendation (local rules
  set the pre-development condition). The tally shows "Enter the site area to start." (then "Choose a development
  type") until there is enough input; the summary, Print and Open in advanced view wait for soil group, land cover and
  times of concentration. **Load example (10-acre site)** fills the example (`G.EXAMPLE`; changed later, see the last section);
  **Clear** empties the form. `G.fill` / `G.formState` read and write the whole guided form.
- **Assumed values (no Iowa data yet)** on the Assumptions tab (`CONFIG.assumed`): roof area per house or lot 2,200 sf,
  4 downspouts, 50% to lawn, 10 ft spread width, 25 ft flow path, 3 days between storms, 1 in per week irrigation. The
  walk-throughs and the roof area per lot follow them until the user types in the box.
- **Validation: 130 tests.** New: 10 ac of 1/4-acre lots = 40 lots, 2.02 ac of roofs, 1.78 ac of streets, drives and
  walks; commercial roofs entered; disconnection capped at the area's roofs (landUse and walk-through); blank start (no
  filled boxes, prompt, no NaN in steps or summary; prompt kept until a development type is chosen); step 4 prefill
  (40 then 20 lots) and the user-edited override; Load example (WQv 29,834 → 16,562 cf; 11,389 cf left; tally). The
  "Use this estimate" tests now load the example first instead of relying on page defaults.

## IDALS defaults, helpers, streets, report and spreadsheet (2026-12-07)

Following the lead's decisions of 2026-12-07.

- **Default methods** (`TR55.CONFIG`, `TR55.DEFAULT_METHODS`): soil restoration curve numbers use the TR-55 condition
  method (IDALS design checklists; 7.03: lawn is poor / fair / good open space for none / 4–8 in / 8 in or more), and
  trees use the 7.04 canopy interception method (Ic × mature canopy area, trees within `tree_credit_max_distance_ft` of
  roofs or pavement). The ISWEP calculator's methods (curve number credit 8 / 13 points; flat 10 / 20 cf per tree) stay
  as the second option. The Methods card lists the default first, labeled "(default: IDALS / ISWMM ...)", with the
  source of the alternative. The 10-acre worked example is unchanged (WQv 29,834 → 16,562 cf; 11,389 cf left; curve
  numbers 85.7 and 73.9, which the page already used). With the ISWEP methods the example's curve numbers are 82.4 and 66.7.
- **Version:** `TR55.VERSION` in `js/tr55-data.js` (2026-12-07; now 2026-12-10), printed on the report and in the spreadsheet.
- **Help me choose** (`js/guided-help.js`): collapsed helpers under the soil group, land cover today and development
  type hints (step 1), woods condition (step 2), restoration depth and tree size (step 3). Each asks a few questions and
  sets the input only when the user clicks "Use this". The land cover helper states that local rules set the
  pre-development condition and recommends no condition. A collapsed "What do the two volumes mean?" explains WQv, Rev
  and time of concentration.
- **Impervious area:** the step 1 column and the "Enter impervious area myself" option replace "roofs and pavement".
- **Streets:** TR-55 does not say whether its lot percentages include streets. For residential lot types an assumed
  20% of the developed land is street right-of-way (`CONFIG.assumed.streetSharePct`) and 60% of it is paved
  (`streetPavedPct`); lots = developed area × (1 − 20%) ÷ lot size; roofs = lots × roof area; streets = right-of-way ×
  60% (capped by the impervious area); the rest is drives, walks and parking. Total impervious stays TR-55 % ×
  developed area. Pavement disconnection (step 4) counts drives, walks and parking only, unless "Streets have no curb and
  drain to grass swales or bioswales" is ticked. Step 5 shows the WQv by source (`G.wqvBySource`, an estimate: the WQv
  split by each source's share of a × area + b × 100 × effective impervious acres) and asks where street runoff goes; a
  choice adds a Practices row for the street right-of-way (`G.setStreetDest`), with a helper that fills the street WQv
  as its volume.
- **Report and spreadsheet** (`js/guided-report.js`, step 6): **Print report** fills `#gd-report` and prints only it
  (project, date, version, rainfall, results, WQv by source, site areas, site design measures, practices, methods with
  default/changed, assumed values and every value changed from the register or the defaults, warnings; 2 pages for a
  typical site). **Download spreadsheet (CSV)** has the same sections, UTF-8 with a byte order mark for Excel. Guided tab
  only. (Save and reopen added 2026-12-15: see "Saved design file" below.)
- **Validation: 146 tests.** Pinned the ISWEP method in the three original soil restoration tests; lot tests updated
  for the street share (10 ac of 1/4-acre lots = 32 lots, 1.62 ac roofs, 1.2 ac streets, 0.98 ac drives, walks and
  parking). New: default methods are the IDALS ones and listed first; Load example curve numbers under the defaults and
  under the ISWEP methods (82.4, 66.7); flat and canopy tree credits; pavement disconnection excludes streets unless the
  box is ticked; CSV sections and WQv; a changed assumed value reported as changed; helpers leave the selects alone
  until "Use this"; the development type helper; WQv by source adds up; street runoff to bioretention adds a row for
  the right-of-way and its volume is credited; "Not treated" removes it.
- Script and CSS tags in index.html carry a `?v=` version so browsers load new files after an update; change it on each release.

## Worked example that fills every step (2026-12-07)

Following the lead's request of 2026-12-07 ("fill every step and have a page that explains the example and its
outputs").

- **`G.EXAMPLE`** is now a farmed 10-acre site in Polk County: "Homes", 9 ac of 1/4-acre lots on HSG B (crops today)
  with 0.6 ac of woods kept (fair, timber stand improvement), and "Creek corridor", 1 ac on HSG C (pasture today), not
  developed, with 0.7 ac of stream buffer and 0.3 ac converted to prairie (0.25 ac of wetland and 0.45 ac of buffer
  until 2026-12-10; same results, both modeled as meadow). 4.5 ac of lawn
  restored (8 in, 5% organic matter), 0.4 ac of prairie in a common area, 30 medium-large deciduous and 10 medium
  evergreen trees, 6 trees kept. The earlier single-area example is kept in the tests as `TR55.UI.FIXED_CASE`.
- **`G.loadExample`** fills the form with `G.fill`, then drives the walk-throughs the way a user would: it fills both
  Tc walk-throughs and clicks **Use this Tc** (29.3 and 14.6 min), fills the disconnection walk-through (27 lots from
  step 1, 4 downspouts, 50% to lawn, 27 driveways × 400 sf, 50 ft path, 20 ft width, limits ticked) and clicks **Use
  this estimate** (29,700 + 10,800 sf onto 1.24 ac), fills the reuse walk-through (4,400 sf, 1,200 gal, 6,000 sf at
  1 in per week) and clicks it (160 cf), chooses curb-cut bioretention for street runoff and uses the street WQv as
  its volume (4,498 cf), and adds bioretention in the common area (1 ac, 30%, 800 cf, does not keep water; a rain
  garden until 2026-12-11). It also answers the "Help me choose" helpers
  (`G.answerHelpers`; left closed). The development type helper is left blank: its lot rule (developed area ÷ lots,
  streets included) suggests 1/3-acre lots for 27 lots on 8.4 ac, while the lot count in step 1 takes the street
  right-of-way out first.
- Results (default methods): WQv 27,163 cf conventional, 15,933 cf this design; 11,432 cf left after site design;
  5,974 cf still to treat; Rev to keep 7,839 cf after site design, 7,679 cf after practices; curve numbers 76.3, 84.4,
  73.9; 10-year detention 29,000 and 13,000 cf (before outlets; since 2026-12-15 the detention estimate is to the allowable release at each outlet: 72,500 and 49,100 cf). Every step and result is explained on the manual page
  `docs/tools/calculator-example.md` (Calculator worked example, `tools/calculator-example/`), linked beside the Load
  example button.
- **Clear** (`G.fill` with `resetWalks`) now also resets the Tc walk-throughs (`G.resetTcWalks`), the driveway area,
  the helper answers (`G.resetHelpers`) and closes the walk-throughs. `G.fill` and `G.formState` include the tree
  sizes.
- **Fix:** the accounting rows now carry `guidedReuse`, so the guided reuse row is no longer counted as practice row 1:
  the street practice's "Credited" line, the practice note numbering and the summary list were off by one when reuse
  was entered.
- Layout: wider area-name column; shorter sheet flow surface labels; the "Streets have no curb" checkbox lines up;
  wider "Drains to" column in the guided Practices table.
- **Validation: 151 tests.** Load example tests now check the new numbers under the default methods, the boxes the
  walk-throughs fill, the street row, no warnings and no "Choose…" in any step, and Clear. The curve number and
  spreadsheet tests use the fixed case.

## Manual values for rainfall, Tc, time step, detention and soil storage (2026-12-10)

The lead's decisions of 2026-12-10. Each value is listed with its source in a new "Hydrology values from the manual"
card on the Assumptions tab (`TR55.UI.buildHydrologyBasisCard`) and on `docs/tools/calculator-methods.md`.

- **(a) Built-in central Iowa rainfall** (`TR55.IOWA_RAINFALL`, also the default depths `TR55.DEFAULT_RAINFALL`):
  1-yr 2.67, 2-yr 3.08, 10-yr 4.46 and 100-yr 7.12 in, loaded from the register (`rainfall_24hr_*_central_in`,
  entries with `rain:` in `TR55.Manual.MAP`), with these numbers as the fallback. The register has no 5-, 25-, 50-,
  200- or 500-yr value, so those keep the calculator's values (3.81, 5.53, 6.40, 7.95, 9.29 in). `main.js` refills
  the depths when the register loads and "Central Iowa" is selected.
- **(b) Minimum Tc** 5 min: `CONFIG.hydrology.tcMinMin`, from register `tc_min_min`, read through `TR55.tcMinMin()`
  by the engine (`timeOfConcentration`, `calculateScenario`), the hydrograph, the guided walk-throughs (`G.tcMin()`),
  the Tc boxes' `min` and the step 1 hint (`.tc-min-text`, `TR55.UI.showTcMin`).
- **(c) Time step** (`TR55.Hydro.timeStep`): `CONFIG.hydrology.timeStepSmallMin` (register `time_step_small_min`,
  1 min) for drainage areas under `smallAreaAc` (10 ac, 3.01); otherwise 1 to `timeStepLargeMin` (register
  `time_step_large_min`, 2 min), no more than 0.29 Tc. Nine 1-minute storms on a 9.9 ac area run in about 20 ms.
- **(d) Detention constant** 0.683 (built-in value too; register `db_vsvr_a`). TR-55 prints 0.682. One test still
  pins 0.682 for its TR-55 hand calculation.
- **(e) Soil storage** (`TR55.WQ.topsoilStorageIn`): profile totals from 7.03 Table C5-S6-6 (`CONFIG.topsoil.profile8In`,
  silt loam), so 8 in at 5% stores 2.22 in, not 2.24. Used while the per-inch value in use is the table's rounded
  value; a changed per-inch value, or silty clay loam, uses per-inch × depth. Used by the soil storage credit,
  disconnection, the step 3 sentence ("Its topsoil stores 2.22 in ..."), the Results note and the worked example.
  Register ids `sd_sqr_awc_2pct` to `7pct` are now loaded as well.
- 10-acre example: WQv, peaks, detention and the tally do not change (the site is 10 ac, so it keeps the 2-minute
  step; the disconnected 4,008 cf is still less than the lawn holds). The soil storage text changes: 2.22 in stored,
  0.97 in spare, up to 44,121 sf of roofs and pavement, 4,366 cf held at most.
- **Validation: 172 tests** (21 new, marked (a) to (e)). The disconnection parking-lot test now gives the manual's
  485 cf. Cache tags `?v=2026-12-10a`.

## Sheet flow limit, soil storage note, reuse days (2026-12-10, second set)

The lead's decisions of 2026-12-10.

- **Sheet flow limit:** 100 ft by default everywhere. `CONFIG.hydrology.sheetFlowMaxFt` (register `sheet_flow_max_ft`
  in `TR55.Manual.MAP`), read through `TR55.sheetFlowMaxFt()`, capped at TR-55's 300 ft
  (`TR55.SHEET_FLOW_TR55_MAX_FT`). `TR55.Engine.splitSheetFlow` counts sheet flow beyond the limit as unpaved shallow
  concentrated flow; `TR55.Engine.timeOfConcentration` (Advanced Tc helper) and `G.tcWalk` (walk-throughs) both use
  it. One override: "Longest sheet flow (ft)" on the Assumptions tab ("Time of concentration" card), with the
  reasoning. The "Hydrology values from the manual" card lists it; hints show the value in use (`.sheet-max-text`,
  updated by `TR55.UI.showTcMin`).
- **Soil storage credit:** no change to the method. The Methods card and the Assumptions tab's rainfall reserve hint
  now say that rain on the restored soil is credited under both options (pervious instead of 50% impervious, lower
  curve number) and that the option covers only storage beyond the first 1.25 in. Worked example on
  `calculator-methods.md#soil-storage-routed`.
- **Reuse days:** label is now "Days of use between storms" (the days after a storm during which use draws the tank
  down). No change to the method.
- **Validation:** 8 new sheet flow tests (default = register, helper splits 250 ft into 100 + 150, helper = walk-through,
  override 200 ft in both, 500 ft used as 300, the Assumptions tab input sets 150 ft and the hints, 400 ft stored as 300).
  Cache tags `?v=2026-12-10b`.

## Rainwater reuse credit and wetlands (2026-12-10, third set)

The lead's decisions of 2026-12-10.

- **Rainwater reuse (C-065, major open item for the committee):** optional "Share of harvested rain used (%), from a
  6.03 daily simulation" in step 4 (`gd-rwh-used`), in its "Help me calculate this" (`gd-re-used`) and on
  Rainwater harvesting rows of the Advanced Practices table (`.pr-used`, shown only for that type). When filled,
  `TR55.WQ.rwhCredit` gives WQv credit = roof WQv × min(100%, used % / `rwh_wqv_credit_divisor_pct`) and Rev credit =
  roof Rev × min(100%, used % / the Rev divisor for the Rev depth in use: `rp_rwh_rev_050_pct`, `_075_`, `_100_`;
  none for other depths, then WQv only). `TR55.WQ.practiceAccounting` uses it instead of the volume, and a 6.03 row
  does not also get "Rev kept, so WQv met". When empty, the volume entered is used (screening estimate). Divisors are
  in `CONFIG.rainwaterReuse` and come from the register (`TR55.Manual.MAP`). Rows carry `rwhMethod` ('6.03' or
  'screening'); step 4, the summary, the Advanced practice notes (`TR55.UI.rwhMethodNote`), the report and the CSV
  ("Rainwater reuse: Credit method") say which was used.
- **Wetlands:** no longer a natural-area choice (`wetlandAc` removed from `G.AREA_KEYS`, the step 2 inputs, the
  report and CSV). Step 2 has a note: existing wetlands are not modeled; Section 404 permit (U.S. Army Corps of
  Engineers) and Section 401 certification (Iowa DNR); leave them out or ask a qualified engineer. The example's
  0.25 ac of wetland is now stream buffer (0.7 ac in all); results are unchanged (both meadow). Constructed wetlands
  stay as a practice type.
- **Validation: 191 tests.** New: both reuse paths (50% used → 50 / 69.67 = 71.8% of the roof WQv, 142.0 cf; Rev
  136.9 cf at 1 in; cap at 100%; 0.5 in local depth; screening 120 cf; guided row; report and CSV method), and no
  wetland in the example. Cache tags `?v=2026-12-10c`.

## Retains volume, rain gardens, lot practices and collapsed sections (2026-12-11)

The lead's requests of 2026-12-11.

- **Retains volume:** the Practices table header, the "How the practices table works" text and a short note above
  each Practices table (`.pr-retains-note`, filled by `TR55.UI.refreshMethodText`) say what Yes and No mean: Yes = the
  water soaks in (no underdrain, or an underdrain raised above a stone storage layer) or is reused; No = an underdrain
  or outlet releases it. Only Yes counts toward the Rev and as infiltration in the city check.
- **Rain gardens:** `PRACTICE_TYPES` entries may carry a `hint`, shown under the type select (`.pr-type-hint`) and as
  the option's title. Rain garden: for roofs and yards on private property, not street runoff. The street choices
  (`G.STREET_DEST`) and "Add bioretention sized for what is left" never add a rain garden; a street row changed to a
  rain garden gets a warning in step 5.
- **Lot practices (proposed):** collapsed box `#gd-lots` in step 5. `G.lotPracticeRows` and `G.addLotPractices` add
  rain garden, rainwater harvesting (barrels; volume capped at the WQv of their roof) and permeable pavement rows
  (100% impervious, retain yes, `data-lot="1"`; clicking again replaces them). The number of lots follows step 1
  (`gd-lot-n` is in `G.PREFILL_IDS`).
- **Collapsed sections:** `details.card-fold` (a card whose heading is the summary) and `details.fold` (a block in a
  card), styled in `css/style.css`. `TR55.UI.foldCards` folds the Assumptions tab cards (first open; cards the user
  opened stay open on a rebuild) and the worked example. Results tab: charts, detention estimate, pollutant loads and
  detailed hydraulic parameters. Advanced tab: Tc helper, and on each scenario card the tree and site design credit
  blocks (`fold-auto`: `TR55.UI.openFilledFolds` opens them when they hold a number above zero, after "Open in
  advanced view") and the land cover tips. `TR55.UI.openFoldsWithWarnings` opens folds holding a warning (also when a
  guided step is shown).
- **Validation: 207 tests.** New: street choices never add a rain garden; lot practice rows, areas and volumes, the
  rain barrel cap, credited in full and kept, and replacing rows. Cache tags `?v=2026-12-11a`.

## Homeowner rain gardens, rain barrel credit, roof budget, stale results, ISWEP logo (2026-12-11, second round)

The lead's feedback of 2026-12-11.

- **Rain gardens are a homeowner practice:** the type hint says owners and businesses usually add them on their own lot
  after development, developers rarely build them, and they are not for street runoff. The 10-acre example's common-area
  practice (`G.EXAMPLE.morePractices`) is now bioretention (1 ac, 30%, 800 cf, retains No). Its Rev still to keep after
  practices changes from 6,879 to 7,679 cf (the 800 cf no longer counts as kept); the WQv still to treat stays 5,974 cf.
- **Lot practices box:** inputs in the order rain barrels, permeable patio or walk, rain garden (last, with "rarely built
  by developers; usually added later by the owner"). Rows are added in the same order (`rwh`, `perm-pave`,
  `rain-garden`). `G.readLots`, `G.LOT_CHECKS`.
- **Rain barrel credit (proposed):** only with the "Barrels have a slow drain to lawn or planting bed" box ticked
  (`#gd-lot-rb-drain`, off by default); otherwise no row and a message. Volume = lots × barrels × gallons ÷ 7.48 ×
  `CONFIG.lotPractices.barrelCreditPct` (50, `G.barrelCreditPct()`), capped at the WQv of the roof. Editable on the
  Assumptions tab (`#cfg-lp-barrel`, in the Assumed values card); listed in the report's assumed values when lot barrel
  rows exist (`lotPractices.` is in the report's SKIP list so it is not listed twice).
- **Roof budget:** `G.lotRoofBudget(inp, land, lots)` = roofs from step 1 (or lots × roof per lot when step 1 has no
  roofs) − roofs disconnected in step 4 − roofs to barrels (slow drain only) − roofs to rain
  gardens. Shown live in `#gd-lot-budget` (`renderLots`). When the lot roofs exceed what is left after step 4, the button
  is disabled with `#gd-lot-block` and `G.addLotPractices` adds nothing. Lot rows carry `data-lot-roof` (sf, all lots),
  kept by `G.formState`/`G.fill`; `G.read` passes their sum as `lotRoofSf`, and `G.landUse` warns when lot roofs + step 4
  roofs exceed the site roofs. The warning shows in step 5 (`#gd-prac-result`), step 4, the summary and the report.
- **Advanced tab, results out of date:** `TR55.UI.markStale` / `clearStale` / `isStale`. After a calculation
  (`TR55.UI._hasResults`), any input or change on the Advanced tab (Tc helper excepted), a click on a scenario card
  button, the county rainfall fill, Assumptions Apply or Reset, and "Open in advanced view" show `#calc-stale` beside the
  button, `#results-stale` at the top of the Results tab and the `.is-stale` button style. Calculate & Compare clears
  them. No auto-calculation. `runCalculation` in main.js is exposed as `TR55.UI.runCalculation(opts)` (`quiet`: no
  alerts; `stay`: do not switch tabs) for the validation test.
- **Retains volume wording:** stone below a raised underdrain (internal water storage) counts as Yes only where
  infiltration tests show the native soil drains it within the drawdown time and the practice is not lined; enter only
  the storage below the underdrain outlet as its own Yes row. Header title, `.practices-hint`, `.pr-retains-note` (links
  to the bioretention IWS section and infiltration site evaluation).
- **Header logo:** the ISWEP logo (`img/iswep_logo_160.png`, 44 px; 36 px on small screens) replaces the Iowa DNR logo
  for now (lead, 2026-12-11). The main site theme is unchanged.
- **Validation: 213 tests.** Changed: the example tally (7,679 cf Rev), the example practice is bioretention, the rain
  garden hint, lot practice rows on the 10-acre example (order, 50% barrel credit). New: no barrel row without a slow
  drain, roof budget, blocked button, warning when step 4 grows, the barrel credit on the Assumptions tab and in the
  report, and the "Inputs changed" notice. Cache tags `?v=2026-12-11b`.

## Rainwater tanks removed (2026-12-14)

- The lead asked that rainwater harvesting be removed from the calculator except the optional rain barrel credit.
  Step 4 is disconnection only: the "Rainwater reuse" boxes (`gd-rwh-*`), the reuse walk-through (`gd-re-*`,
  `G.reuseEstimate`, `G.readReuseHelp`, `G.useReuseHelp`, `G.reuseText`), the guided reuse practice row, its warnings,
  report rows and the roof budget's tank term are gone. Saved files that hold `rwhCf`, `rwhRoofSf` or `rwhUsedPct`
  load without error; those values are ignored.
- The Advanced Practices type `rwh` is now "Rain barrels (lot practice)" in a "Lot practices" group, with a hint to
  add it from the step 5 lot box. The 6.03 "share of harvested rain used" field (`.pr-used`) is removed. Rows note
  "Rain barrels (proposed): credited volume is the volume entered."
- Assumed values `reuseDays` and `irrigationInWk` are removed from `CONFIG.assumed` and the Assumptions tab.
- `TR55.WQ.rwhCredit` and the 6.03 branch of `TR55.WQ.practiceAccounting` stay in the library (C-065 is open), with
  their tests, but nothing in the tool sets `usedPct`.
- The 10-acre example no longer has rain tanks: still to treat 6,134 cf (was 5,974), Rev still to keep 7,839 cf (was
  7,679). Lot practice tests use a 29,700 sf roof budget after step 4.
- **Validation: 207 tests.** Removed: the reuse walk-through, guided 6.03 row and "Use this estimate" reuse tests.
  Cache tags `?v=2026-12-14`; `TR55.VERSION` 2026-12-14.


## Outlets, allowable release and off-site flow (2026-12-15)

`js/guided-outlets.js` (loaded after `guided-help.js`). Lead's decisions 2026-12-14: drainage areas and outlets
yes; the allowable release basis is a user choice with guidance for each jurisdiction; off-site flow is an input;
routing is left for later.

- `inp.outlets`: `[{ name, tcPre, tcPost, basis, rates, offAc, offHsg, offCover, offTc, offMode, planVol, planRates }]`. Outlet 1's
  times of concentration are the step 1 boxes (`gd-tc-pre`, `gd-tc-post`); with two or more outlets those inputs
  are moved into outlet 1's box and moved back when only one is left. Each site area has `outlet`; each practice
  row has an Outlet select (`.pr-outlet`, shown only with two or more outlets).
- `basis` empty = default: the city rule when a preset is chosen, else the natural condition. `G.outletBasis`.
- `G.outletInputs` splits the input per outlet; `G.outletRun` runs each outlet (one outlet: the site run as is);
  `G.peakCheck` gives the storm table and storage (`store`, `storeReq` with SR rates removed, `storeConv`);
  `G.computeAll` = `G.compute` + `out.outlets`. The Coralville check (`TR55.Jurisdictions.evaluate`) uses the
  outlets' city rates.
- SR (strongly recommended, not required): 5- to 100-year rates below the outlet's existing 5-year peak, and
  detaining off-site flow beyond pass-through (state law rule, lead 2026-12-03; the law is not named).
- Summary and report: peaks at each outlet, detention summed, an outlet table each, "What this design still needs"
  (`G.needsList`), and the optional "water quality also shown by" line (`gd-wqm-model`, `gd-wqm-result`).
- Detention in the summary now compares with the allowable release (natural condition by default), not the
  Existing scenario. The Advanced tab still compares with its Pre-Development card.
- Example: one outlet, no off-site flow (lead, 2026-12-15: keep the example simple). WQv and Rev unchanged;
  detention 49,100 cf (conventional 72,500 cf; 48,600 before the tree credit was dropped for the 100-yr storm). Two-outlet and off-site cases are covered by the tests.
- Planned basin (`planVol`, `planRates`): `G.planCheck(R)` gives the release for each storm (entered, or solved
  from the storage with `TR55.Detention.requiredStorage` by bisection, r = 0.1 to 0.9) and a status (ok, sr,
  over); `G.planVerdict(P, storms)` gives the text used in the requirement table and the needs list.
- Practice design details (guided rows only): `TR55.UI.practiceDetailHtml`, `readPracticeDetail`, `PR_DETAIL`,
  `prDetailLabel` (ui.js); stored as `practice.detail` `{ footSf, depthFt, underdrain, rate, rateSrc, drawHr, pretreat,
  owner }` and copied onto the accounting row. `G.practiceDrawdown`, `G.practiceDetailNotes` (guided-outlets.js).
  No credit changes.
- Tests: 218/218 (219 after the wet pond fix; 224 with the planned basin; 225 with practice details).

## Saved design file and comparison (2026-12-15)

`js/guided-file.js` (loaded after `guided-report.js`). **Save design** downloads `<name>-<date>.iswmm.json`:
`{ format: 'iswmm-site-design', formatVersion: 1, calculator, saved, state, boxes, config, results }`.

- `state` = `G.formState()` (every guided input, outlets with planned basin, practices with design details, project).
- `boxes` = walk-through, "Help me choose" and lot practice boxes (ids starting `gd-tcw-`, `gd-de-`, `gd-hc-`, `gd-lot-`).
- `config` = Assumptions tab values that differ from `TR55.UI._defaultConfig`, as dotted paths (`G.configChanges`).
- `results` = `G.resultList`: the summary rows for this design, the requirement table text and the planned basin
  result, kept so a later version can show what changed.
- **Open design** (`G.openDesign`): applies `config`, `G.fill(state)`, `G.fillBoxes`, then notes when the file came from
  another calculator version and whether its results differ.
- **Compare** (`G.setCompare`, `G.comparison`, `G.compareHtml`): `G.diffInputs` (readable input rows) and
  `G.diffResults`; shown in step 6 and as "Changes since the last submittal" in the report and CSV.
- Nothing is sent anywhere; the file is written and read in the browser.

## Large storms and safety (2026-12-15)

`js/guided-safety.js` (loaded after `guided-outlets.js`). `G.safetyCheck(R, inp)` returns the storage list (practices
at the outlet, planned basin, overflow route), the 100- and 500-year peaks with off-site flow, the 100-year runoff
depth and flags (drawdown over `cpv_drawdown_max_hr`, DNR dam permit thresholds `dx_dam_permit_*`, spillway below
the `aux_spillway_design_storm_yr` peak). `G.wetRun(R)` reruns the design with `G.cnWet` (AMC III) when
`inp.wetCheck`. `G.safetyHtml` (summary and report), `G.safetyChecklist` (four rows with `group: 'safety'` appended
to `G.checklist`). New outlet fields: `planDrawHr`, `planSpillCfs`, `planDamFt`, `planPoolCf`. The overflow row of
`G.requirementRows` gives the 500-year peak.

## Where each outlet drains (2026-12-15)

Outlet fields `recvType` (`G.RECEIVING`), `recvSqmi`, `impaired`, `pollutant`; box `G.receivingHtml`, notes
`G.receivingNotes(o, ac)` (site share against `downstream_ten_pct`, guidance by type, impaired water). Shown in step 1,
the outlet notes in the summary and report, the CSV outlet section and the design file.

## Usability pass and requirement summaries (2026-12-15)

- `js/guided-ledger.js`: `G.ledger(inp, out)` (WQv and Rev from required to remaining with one line per measure and
  practice; channel protection; detention per storm group and outlet; overflow) and `G.ledgerHtml` (screen with
  expandable lines, or report). Measures split the WQv and Rev reduction by the lawn area each turns pervious.
- Step 6 (`renderSummary` in guided.js): actions bar moved to the top; ledger, then collapsed sections `#gd-allres`,
  `#gd-outlets-box`, `#gd-needs-box`, `#gd-safety-box`, `#gd-check-box`; open sections and expanded lines are kept
  across updates. `G.outletsSummaryHtml(inp, out, { noTitle, noNeeds })`.
- Step 1: "Where the site drains" with `#gd-outlet-lede` (text follows the number of outlets); development type help
  in a collapsed "More about development types".
- Report page 1: "How this design meets the requirements" (ledger) replaces the status table; CSV adds the ledger
  section and keeps the status table.
- Ledger tables use non-sticky headers (`.gd-ledger th`) and scroll sideways on phones (`.gd-led-wrap`).
- Channel protection (2026-12-15): `G.cpvSiteStorage(e)` = tree credit + disconnection soil storage (WQv held) when
  `CONFIG.cpvSiteStorageCredit` (Assumptions tab `#cfg-cpv-site`) is on; subtracted in `R.wq.cpvLeft`, the ledger and
  `TR55.Jurisdictions.evaluate`.

