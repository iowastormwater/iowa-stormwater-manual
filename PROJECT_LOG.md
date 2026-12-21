# Project log

Running record of status, decisions and work sessions. Newest entries first in each section.
Updated at the end of every session.




## Open tasks with the lead

- **Calculator as a city submittal (lead, 2026-12-14).** Prototype for Coralville, from the 10-acre example split into
  two drainage areas: drainage areas with outlets (pre- and post-development area to each outlet), off-site flow passed
  through and added to the allowable release and the overflow check (pass-through only; more is "strongly
  recommended"), results and city check per outlet, a summary page for the city (status per requirement, one block per
  drainage area in the layout of the Shadow Creek master plan, the gap with rough practice and basin sizes). Next: a
  follow-up checklist built from the credits claimed. Water quality shown by another model (e.g. WinSLAMM) is an
  optional note beside the volume accounting, never a replacement (option A; city-dependent).
  Status 2026-12-15: outlets, allowable release basis (user choice), off-site flow, per-outlet results, the
  Coralville check per outlet, "what this design still needs" and the WinSLAMM note are built (js/guided-outlets.js).
  Status 2026-12-15 (later): requirement status table (Unified Sizing Criteria), project information and stage,
  values changed from the defaults, and the construction and long-term checklist are built.
  Built 2026-12-15 (scheduled build): saved design file and comparison, large-storm safety, practice retention on
  detention, where each outlet drains, disturbed soils, usability pass with requirement summaries. Next: lead review. Lead to review the outlets on the live site.
- **Future topic: city-wide or jurisdiction-wide model** (lead 2026-12-15): built from saved design files
  (practice inventory by subwatershed, total upstream storage, cumulative effects on streams, inspection and
  maintenance tracking from the checklists). Ties to GIS question 66; question 89 for the committee. Still open on
  the hydrology overview: explain USGS regression equations and StreamStats, link the current Iowa USGS report, and
  the 10% point finder tool.
- **Possible later step: routed results and routing.** No tool input needs a routed model; detention is the TR-55
  storage-chart estimate. Options later: (1) the engineer types in routed results (release, storage, freeboard per
  storm per basin) to fill the city table; (2) built-in routing of one basin per outlet (stage-storage from basin
  geometry, orifice and overflow weir, storage-indication routing on the existing hydrographs), checked against
  HydroCAD or hand examples. Not at the concept stage.
- **Winter operations and low-salt design (working session).** The winter page stays proposed content (outline) for
  now. It is new material and needs a lot of committee input. Plan a working session where Claude asks the lead
  questions and drafts from the answers; then the HOA, city and vegetation pages can shrink their winter sections to
  links. (Lead, 2026-12-10)
- **Jurisdiction presets in the calculator.** Show a city's code items as "City requirement (city, chapter)", separate
  from the manual's guidance; nothing more for now. Prototype: Coralville Ch. 159. Developers report using soil quality
  restoration because it is cheaper and reduces downstream practices; the tool should make that visible.
  (Lead, 2026-12-10)
  Status 2026-12-18: the calculator changes of 2026-12-10 to 2026-12-18 came from working through the tool with the
  City of Coralville (lead). They apply to the whole tool; the Coralville check reuses the same results, so it picks
  them up. When the Coralville ordinance review resumes, re-check the Ch. 159 rows against: roofs-only disconnection
  with the calculated receiving lawn, the soil restoration method and boxes (8 in profile), pretreatment ahead of each
  practice, the street right-of-way practice button, practices without underdrains keeping water, and the one-area
  example.
  Status 2026-12-11: prototype built (js/jurisdictions.js). Waiting on the lead's review and on Coralville staff
  answers: (1) how the "greater of" pre-development wording in 159.05(19) is applied; (2) which rule governs sites
  under 1 acre with more than 5,000 sf impervious (159.03 trigger vs the 43,560 sf exemption); (3) the waiver cost
  threshold per impervious acre (159.07); (4) whether the codified Ch. 159 differs from the 2014 ordinance; (5)
  whether regional (development-wide) detention for the large storms is accepted; (6) drawdown time beyond the
  24-hour extended detention.
- **Total roof area (pick back up soon; lead 2026-12-18):** residential areas take only roofs = lots × roof per lot
  (2,200 sf assumed) and an estimated lot count. Plan: an optional total roofs box for every developed area (sf or ac;
  replaces lots × roof per lot and shows the per-lot average), an optional number of lots from the plat, same checks
  (roofs within impervious area; no roof counted twice in disconnection and lot practices).
- **Merge candidates (round 3), waiting on the lead:** section lookup + status dashboard; Plans & Review and
  Reference hubs; Modeling software + Hydrology overview; Capture & reuse overview into Choosing practices.
  Listed in the Planned table on docs/review/structure-changes.md.

## 2026-12-16: one-area example, roofs-only disconnection, restoration method

- Lead: remove driveways from disconnection. The calculator now credits roofs only (pavement and "streets to
  swales" boxes removed; engine still accepts discPavedSf for older files but the form sends 0). Driveways stay in
  the WQv as pavement and are not added to the street drainage (lead: "just leave them off").
- Lead: the creek corridor confused people. The 10-acre example is now one 10-ac "Homes" area (woods 0.6 ac kept,
  4.5 ac restored, 0.4 ac prairie). New figures: WQv 29,981 conventional / 18,751 design; left after site design
  14,992; still to treat 9,159; Rev to keep 10,812; detention 33,600 (2-10 yr) and 54,500 cf (100-yr); CPv 24,011.
  Worked example, methods, site design overview and tests updated.
- Step 1: site areas explained (like subwatersheds); note that redevelopment is not yet included.
- Basin box renamed "Planned or existing detention basin" with when to use it (existing basin downstream with
  capacity for the site, or a design to test); result labels say "Detention basin".
- Step 3: restoration method (7.03 Methods 3-7, default 4) and four confirmation boxes; restored lawn is credited
  only when all are ticked (proposed). Method in the report, CSV and checklist. Older saved files with restored lawn
  open ticked.
- Assumed values: reasoning for each (engineering judgment, no Iowa data) on the Assumptions tab (tooltips and a
  collapsed list), in the CSV and in the methods Assumptions table; the report points to them.
- Step 3: depth label now "Restored topsoil profile (including tillage depth)"; organic matter hint links Table 2 and has
  a collapsed "Organic matter to expect" (typical ranges, planning only). Manual: new proposed section "Organic matter
  to expect on site" on the soil quality restoration page (ranges are general, for committee review).
- Step 3 text rewritten: "Pervious credit" (with the source of the 50% rule: ISWMM 3.01, IDALS checklists, compacted
  soil runs off in small storms) and "Room for roof runoff" in plain terms. Methods and worked example match.
- "Curb-cut" dropped: the street choice and texts name the practice type only (bioretention or tree trenches).
- Lead: no example lists in parentheses that some communities may not allow (pretreatment, street practices). Removed
  from step 5 hints, the street runoff note and the practice guidance; the choice lists themselves stay.
- Lead: each step 5 practice asks for the pretreatment ahead of it (list, Other typed in, or None needed), shown in the
  row (not in Design details); blank gives a note in step 5 and the report. Not asked of pretreatment rows, rain barrels
  or lot practices; a pretreatment row draining to the practice counts. Example: sump (street row), forebay (common area).
- 2026-12-17, lead: the street runoff drop-down is replaced by "Add a practice for the street right-of-way (x ac, y%
  paved)": adds a bioretention row with the right-of-way's WQv as volume; type is changed in the row; button hides
  while the row exists. Report lists the practice for the right-of-way.
- 2026-12-18, lead: step 3 asks for the restoration method first (Methods 1 to 7, or another method described in a
  box). Profile depth stays a choice with 8 in as the goal; where it cannot be reached, 4 to 8 in and agree with the
  jurisdiction (not prescriptive). Five required boxes (method step, soil management plan, no wet or frozen work,
  checks before seeding, agreed with the jurisdiction) so users see what they agree to. Blank form: no method.
  Older files with restored lawn open as Method 4, ticked.
- Lead: softer wording. Box header "The soil quality restoration credit includes these steps"; snow storage dropped
  (traffic and stockpiles stay); checks before seeding listed without the count; step 3 says "Restored lawn is counted
  once the steps above are ticked". Header: "For this credit, follow the manual's method and specifications (7.03).
  Tick each step the plans include"; method steps say 8 in is the goal.
- Lead: "Another method" and the profile depth box removed; the restored profile is taken as 8 in or more (the
  "Help me choose" for depth removed too). Methods 1 to 7 only.
- Lead: Methods 1 and 2 show only the method step, soil management plan and jurisdiction boxes (no soil work or
  seeding checks). Shovel holes, penetrometer and lab test wording removed from the boxes and the checklist row.
- Method steps say "to an 8 in profile"; Method 3: "The profile is tilled to 8 in." No reference to a depth box.
- Lead: tables numbered by section with link anchors (#table-x-y-z). Site design pages given numbers 3.7 to 3.7.4
  (default, questions.md item 90); their tables are now 3.7-1, 3.7.1-1 to -3, 3.7.2-1 to -3, 3.7.3-1. Anchors added
  to 3.1-1, 4.4-1, 4.5-1. Tool and methods references link to Table 3.7.1-1 and 3.7.1-2. Step 3 "Room for roof runoff"
  says "Restored soil at x% organic matter holds about y in". Figures on the site design pages still use page numbers.
- Lead: tree size helper uses Iowa examples from the Iowa DNR's Rethinking Maples (2025; iowadnr.gov media 6229):
  small serviceberry, redbud, crabapple, blue beech, pagoda dogwood; medium blackgum, ironwood, yellowwood, Ohio buckeye;
  medium-large river birch, thornless honeylocust, hackberry; large oaks, American linden, Kentucky coffeetree, ginkgo.
  Trees page: proposed additions on Iowa species and DNR grass strip widths and spacing (register sd_tree_strip_*,
  sd_tree_spacing_large_ft).
- Lead: example disconnects 100% of downspouts. Receiving lawn defaults to "Enough to hold the roof runoff
  (calculated)": per downspout roof × 0.95 × 1.25 in ÷ spare storage (673 sf for 550 sf of roof), confirmed by a box with
  at least 25 ft of flow path; "Measured on the grading plan" keeps flow path × width with brief guidance. "No snow
  storage" removed from the disconnection limits. Example now: 66,000 sf onto 1.855 ac; WQv still to treat 5,893 cf,
  Rev 8,200 cf, channel protection 20,745 cf. Lot practice tests disconnect half to leave roof for lot practices.
- Step 5 lede: "After steps 1 to 4 (protecting natural areas, restoring soil, planting trees and disconnecting roofs),
  practices must treat ..." in place of "After site design".
- Step 5 and the ledger tip explain briefly why keeping the full Rev meets the WQv, linking USC #rules; USC page adds
  a proposed-addition sentence with the reasoning.
- Lead: example practices have no underdrains (both bioretention cells keep water). Rev still to keep 2,367 cf,
  channel protection 14,912 cf, detention 2- to 10-yr 27,800 cf (16,600 required); WQv still to treat 5,893 cf.
- C-008 resolved (lead): Rev default 0.95 × impervious × 1 in (3.01), depending on the local jurisdiction (0.5 in
  local option, 1.04); register values adopted; USC page and step 5 link to Local options in the criteria.
- Contradictions settled with the lead (2026-12-18): C-014 and C-033 (most recent guidance per practice), C-037
  (corrected), C-103 (no abbreviations: "SWMP" written out across the site), C-105 (stormwater, CPv, Unified Sizing
  Criteria; published titles keep their spelling), C-137 (burns from August 1), C-152 (calculator credits trees
  site-wide; 20 ft rule removed from the tool text). Not contradictions: C-024, C-109, C-144, C-146. C-101 (Qp/Qf vs
  Qf/Qe): lead chose Qp/Qf (3.01), glossary notes 9.08/9.13 letters, listed for committee discussion. IDs are not
  renumbered (they are cited across pages and notes).
- C-009 closed (not a contradiction: 71 cap, 58 local option). C-011 (lead): velocity method for natural and
  developed conditions, 5 min minimum; lag equation not recommended for stormwater design.
- 2026-12-21, lead: the tool is a planning step. Checklist opens with "Planning estimates checked against the final
  plans (every design)": impervious area, roof area, drainage areas/soils/flow paths, practice and detention sizes;
  needs list ends with the same reminder; column header "Item"; group headings in the checklist and CSV.
- Pretreatment option renamed "Sump or modified catch basin".
- Lead: the ISWMM 3.01 rule "keeping the full Rev meets the WQv" is off in the calculator for now (each city decides,
  case by case). Switch TR55.CONFIG.methods.revMeetsWqv = false: not applied and not mentioned (step 5 text, practice
  notes, Advanced tab chart and text, ledger line). Methods and calculator pages: rule text commented out. The Rev
  itself still shows as a requirement. The USC manual page keeps the rule.
- Step 5 practice table: column lines, shaded header, cells aligned to the top (lead asked for clearer header-to-input links).
- City of Coralville check (lead): named "City of Coralville" wherever a city requirement is meant (heading, table,
  report, basis label, step 1 drop-down). Note added: in practice the city uses the existing condition as
  pre-development, not meadow (questions.md 91). Excessive-cost waiver question removed (the city has none). Sites
  under 1 acre: text removed until the new ordinance (engine still flags them, not shown).
- City requirements table: "Shown in this design" now reads "Met by this design" (topsoil); stream buffer: "Met by this design if the width matches".
- Overflow routes checklist row (lead): no fill or structures; fences only with an agreement or the city's approval.
- Openings next to flow paths: well covers removed as an option (lead: do not encourage them), in the calculator checklist and on the Safety page.
- "Conventional" renamed (lead): "Required before site design" for required amounts; "Before site design" for result columns and bars. Methods, calculator and example pages updated. The Advanced tab's generic scenario names ("Scenario 1: Conventional Post-Development") and the site design overview page are unchanged.
- Step 1 heading: "Site areas (subwatersheds)".
- Tests: 238/238.

## 2026-12-16: native plantings method written out

- Lead could not follow the native plant credit. Methods page: "Natural areas and woods" rewritten as two numbered
  parts; new "Native plantings (prairie conversion)" section with the per-acre WQv and Rev arithmetic (2,042 and
  1,724 cf per acre), the curve number table and a runoff comparison for the example. Register: TR-55 open space CNs
  (good, poor; A-D). Step 2 field and step 6 line link to it.

## 2026-12-15: method links land on the explanation

- Each practice row has "How it is credited" next to "Manual page", linking to that type's explanation on the
  methods page (wet ponds and wetlands, pretreatment, lot practices, or practices accounting); new inline anchors
  `retains-volume`, `pretreatment-cap`, `wet-pond-credit` with scroll margin under the sticky header. The methods
  page returns to the anchor after the equations render (unless the reader has scrolled). All calculator method
  links checked against the page's anchors.

## 2026-12-15: channel protection credit

- Lead: credit tree and disconnection storage toward channel protection, stated clearly, with an on/off switch.
  `CONFIG.cpvSiteStorageCredit` (Assumptions tab check box, proposed), `G.cpvSiteStorage`; used in the outlet CPv,
  ledger, needs list and Coralville check. Example 25,233 -> 20,731 cf. Committee row. Tests 233/233.

## 2026-12-15: usability pass

- Lead's rule added to CLAUDE.md ("Calculator usability"). Step 6: actions at the top; requirement summaries
  (`js/guided-ledger.js`); everything else collapsed (all results, allowable release by storm, still needs, large
  storms, checklist). Step 1: "Where the site drains" with a one-line lede; development type help collapsed.
  Advanced and Assumptions tab intros rewritten without meta remarks. Report page 1 uses the summaries. Phone layout
  checked (non-sticky ledger headers, sideways scroll for the detention table). Tests 232/232; alignment check clean.

## 2026-12-15: disturbed or unknown soils

- Manual (proposed additions): site-evaluation "Disturbed or unknown soils"; curve-number note; SQR research table
  (Gregory 2006; Pitt 2003, 2008; Olson 2010; Iowa State studies; NCDOT RP2019-06) and references; glossary Urban land,
  Udorthents, Hydrologic condition. Register: disturbed_unrestored_hsg C, disturbed_restored_hsg B (proposed;
  committee row). Calculator: soil group helper answers, area soilBasis, report and CSV, checklist row.
  Tests 231/231.

## 2026-12-15: where each outlet drains

- Optional box per outlet: receiving water, drainage area at the receiving point (typed from StreamStats), impaired
  water and pollutant. Site share against the 10% point; guidance by type. Summary, report, CSV, design file.
  Tests 230/230.

## 2026-12-15: practice retention on detention

- `practice_credit_detention_max_yr` = 10 (proposed); `TR55.Detention.practiceCreditFor`, `G.practiceKeptCf`
  (retaining practices, drawdown within the maximum). Peak check and planned basin check. Assumptions tab drop-down.
  Example unchanged. Committee-review row. Tests 229/229.

## 2026-12-15: large storms and safety

- `js/guided-safety.js`: per outlet, where water is held (volume, watershed inches, depth, drawdown), 500-year peak,
  drawdown / dam permit / spillway flags, optional wet-ground (AMC III) run of the 100-year storm (proposed;
  committee-review row). Planned basin box adds drawdown, spillway capacity, embankment height, permanent pool.
  Checklist adds conveyance, overflow routes and easements, flood elevations, openings next to flow paths (lot by
  lot); bioretention ponding limits and wet pond safety bench. Manual: safety page section "Openings next to flow
  paths", larger-storms outline and SWMP after-construction item (proposed additions). Tests 228/228.

## 2026-12-15: saved design file and comparison

- `js/guided-file.js`: Save design (JSON with inputs, boxes, changed assumptions, results, version, date), Open
  design, Compare with an earlier file (inputs and results changed; step 6, report and CSV). Tests 227/227.

## 2026-12-15: report table fix

- Checklist table headers did not line up with their columns (screen and printed report): the table reused the
  class `gd-check`, which is a flex layout for a checkbox wrapper. Renamed to `gd-checklist`. An alignment check
  (header cells against the first body row, every visible table, screen and print) found no other cases.

## 2026-12-15: tree credit and large storms

- Lead: don't credit trees too heavily in large storms; keep the credit through the 50-yr. New register value
  `tree_credit_detention_max_yr` = 50 (proposed); `TR55.Detention.treeCreditFor`. Applies to the outlet tables,
  planned basin check and Advanced tab detention. Example detention 48,600 -> 49,100 cf. Tests 226/226.

## 2026-12-15: practice design details

- Step 5 practice rows: collapsed "Design details" (footprint, storage depth, underdrain, infiltration rate and
  source, drawdown, pretreatment, maintained by). Checks: volume vs footprint × depth, underdrain vs Retains,
  minimum rate without an underdrain (C-033), drawdown over 72 hr (C-014). Report and CSV table; checklist asks
  for a rate test and names pretreatment and the maintaining party. No credit changes. Tests 225/225.

## 2026-12-15: planned basin check; example back to one outlet

- Lead: keep the 10-acre example simple, so no off-site flow and no creek corridor outlet. Example detention
  48,600 cf (conventional 72,500 cf); docs updated.
- Planned detention basin in each outlet box (storage below the emergency spillway; routed peak releases if known).
  Storage only: release solved from the TR-55 curve (r = 0.1 to 0.9), marked est. Status for each storm: meets,
  meets required rate (SR), or over by. Requirement table and needs list use it when every outlet that needs
  detention has one. Report and CSV columns added.
- Tests 224/224.

## 2026-12-15: review summary and checklist

- Step 6 and the report open with "Where this design stands" (Rev, WQv, CPv, Qp, Qf, overflow: meets, short by,
  or show on the plans). Project information box in step 1 (location, applicant, engineer, stage). Report: values
  changed from the defaults, then the construction and long-term checklist (G.checklist: one row per credit
  claimed). Committee row added for checklist items (tree replacement period, lot practice assurance).
- Tests 221/221; 222/222 after the example went back to one outlet.

## 2026-12-15: wet pond credit fixed

- Lead asked why a wet pond's permanent pool counts toward the WQv. ISWMM credits it (pool ≥ 2 × WQv,
  pond_pool_wqv_multiple; treatment by displacement and settling, never Rev). The calculator credited the pool 1:1;
  now pool ÷ 2 (TR55.WQ.poolMultiple, from the register). Street "wet pond" fill and the step 5 rough size use
  2 × the volume. Wetlands stay at 1 × WQv. Test added (219/219). Example unchanged (no wet pond).

## 2026-12-15: outlets, allowable release and off-site flow in the calculator

- New js/guided-outlets.js; step 1 "Outlets and allowable release"; areas table "Drains to"; practice rows "Outlet"
  (shown only with two or more outlets). Basis per outlet: natural condition (meadow good, CN cap natural_cn_max,
  C-009 open), land cover today, city rule, or rates entered. Off-site flow passed through or detained.
- SR marking (strongly recommended, not required) for 5- to 100-yr rates below the existing 5-yr peak and for
  detaining off-site flow; the required-only detention is shown when it differs. The law is not named.
- Summary detention now compares with the allowable release (natural condition by default), not Existing. Example:
  one outlet, no off-site flow (lead, 2026-12-15: keep it simple; first built with two outlets and off-site
  cropland). Detention 48,600 cf (conventional 72,500 cf); WQv and Rev unchanged.
- Coralville check per outlet; new open question (meadow cap at an outlet that drains only undisturbed land).
- Docs: calculator-methods #outlets, detention and peak flow examples, calculator-example, bmp-calculator,
  site-design index, README. Tests 218/218. Version 2026-12-15.

## 2026-12-14: rainwater tanks removed from the calculator

- Lead: remove rainwater harvesting from the calculator except the optional rain barrel credit. Step 4 is
  disconnection only; the Advanced type is "Rain barrels (lot practice)"; the 6.03 share-used field and the reuse
  assumed values are gone. 6.03 credit code stays in the library for C-065. Example: 6,134 cf still to treat.
  207/207 tests. Open: whether the manual's Rainwater harvesting page and its "Planned calculator" note change too.
- Methods page: units and conversions table; units on each equation term (199 expressions checked with a local
  MathJax: no errors). New section "How the restored soil credits fit together": WQv storm uses the 50% impervious
  rule and spare storage, larger storms only the lower CN; no double count; WQv credit about 4x the CN's for 1.25 in;
  not credited: roof runoff onto restored lawn in larger storms (Fig. 2-4 or spare storage), depth/OM beyond 8 in.
  Lead (2026-12-14): keep as is (conservative); committee item added.

## 2026-12-11: day 2 work

- Lead approved merges 1-3: status dashboard and old-number lookup combined (Draft Review); Reference landing page
  archived (tab opens on Glossary); Hydrology overview and Modeling software merged. #4 (drop the Capture and reuse
  overview) explained; waiting on the lead's answer.
- Committee items added: channel design and SUDAS (deeper discussion), typical design storms, bioretention vs
  biofiltration with media mix and internal water storage, smart salting training, developer-built lot practices.
- Winter page topic 1 drafted (audience, how it works with practice pages, public works planning, training). Next:
  topic 2 (Q78-Q80: snow storage on practices, sizing rule, credit for low-salt layout).
- Site planning links the topsoil management plan.
- Calculator (version 2026-12-11, 213/213 tests): Retains volume explained; rain gardens described as owner
  practices added later; developer lot practices in a collapsed box (barrels credited only with a slow drain, 50%
  of volume, capped at the roof WQv; roof budget blocks double counting); collapsible sections; Advanced tab
  "Inputs changed" notice; ISWEP logo replaces the DNR logo until DNR review.
- Defaults used in the calculator, for the lead to confirm: roof budget also subtracts the step 4 rainwater tank roof;
  barrel rows keep the under-30% note; 50% barrel credit is a calculator assumption, not in data/values.

## 2026-12-11: day 2 check-in

- Main builds and deployed (6be18fa). No lead messages overnight; round 3 merges wait for approval.
- Prepared the Coralville review list and city staff questions (Open tasks above).

## 2026-12-10 (late night): merges and Coralville prototype

- Merged The design process into Site planning and better site design (planning/better-site-design.md); HOA guide
  moved to stormwater-in-iowa/; old-to-new lookup moved to Draft Review (old numbers are backend only, lead).
- Round 2: retired 2.07, 2.06, 9.06, open channels (SUDAS deferral, discussion point); rainfall pages merged at
  hydrology/rainfall.md; infiltration overview is a short hub. Further merge candidates are in the Planned table
  on structure-changes.md.
- Calculator: js/jurisdictions.js, Coralville Ch. 159 check (198/198 tests). Open city questions listed in the
  preset. Next: more cities only after the committee sees the prototype; redevelopment policy not modeled.
- Winter session questions 75-87 in docs/review/questions.md.

## 2026-12-10 (night): structure round 1; rain gardens follow the 2021 Iowa guide

- Structure round 1 done and logged on docs/review/structure-changes.md: redirects plugin (mkdocs-redirects 1.2.2,
  pinned; 1.2.3 pulls in properdocs), anchor checks in the build, retired pages kept in docs/archive/ with a notice
  and a redirect (WQv demo calculator, page status, practices hub, old soil health page), new principle page
  planning/principles/soil-health.md, alternative approaches moved to stormwater-in-iowa/, About under Home,
  city/county group and HOA guide in Stormwater in Iowa, credits relabeled draft, legal status trimmed.
- Rain gardens: soil test and sizing table follow the 2021 Iowa guide (12/24 h readings averaged, repeat fill,
  21/14/10% and 10/7/5% sizing). A 2026 reprint exists on Box (not read; Box downloads blocked).
- Cost: 2026-dollar column; Iowa cost data is a major committee item; several ENR index values unverified (flagged).
- Coralville requirements verified (scratchpad notes); open questions for city staff listed in the lead summary.
- Next (Day 2): restructure round 2, winter Q&A questions, Coralville jurisdiction preset prototype.
- Open questions from round 1: retitle the proprietary filters page heading too? Old 7.03 points to soil quality
  restoration (OK?). Move the HOA guide file to stormwater-in-iowa/ with a redirect?

## 2026-12-10 (evening): lead's materials; more decisions

- New pages: stormwater-in-iowa/city-gi-program.md (from the lead's city GI planning guide, city unnamed),
  planning/hoa-guide.md (adapted from the ISWEP HOA toolkit; no link to it), tools/topsoil-management-plan.md
  (+ Word form built by scripts/make_topsoil_form_docx.py; rerun after value changes). SQR page: Polk County Method 8
  field guidance. Regulations: MS4 programs section. SWMP: post-construction inventory and as-builts.
- The draft MS4 permit (lead's Box, not final) shaped outlines only; never mention it on the site.
- Topsoil: quote GP2 language as background only; manual wording stays "strongly recommended".
- Calculator: sheet flow 100 ft default with override (180/180 tests).
- Decisions: 500-yr safety check on all projects; small voluntary practices need no sealed plan; salt wording and
  30 ft salt zone (recommendation).
- Running at commit time: cost data and life-cycle calculator (planning/principles/cost.md); rain garden soil test.

## 2026-12-10 (later): committee review highlight; calculator a-e; pretreatment table; 30% rule

- Committee review: one purple tint with a hover note ("Needs committee review"), CSS class `cr`
  (`<span class="cr">`, `<div class="cr" markdown>`, admonition `!!! note cr "Title"`). Proposed design values get it
  automatically. Replaced about 330 "(proposed addition)" / "(proposed)" labels and the "proposed for committee review"
  boxes. Register: `docs/review/committee-review.md`, built by the `committee_review_register()` macro in main.py from
  the pages, plus every proposed value. New text needing review: wrap it in `cr`, never add a note.
- Downspout limits kept as best-practice starting points (highlighted).
- Calculator fixes a-e (manual rainfall, 5 min Tc, 1-min step under 10 ac, 0.683, 2.22 in soil storage); 172/172 tests.
- Pretreatment: one 10% / 5% / 2.5% table in pretreatment/index.md; 30% rule is a warning and a local decision.
  C-005, C-021, C-062 resolved by the lead.
- Not converted: "*proposed*" mentions inside docs/tools/*.md (calculator documentation mirrors the app's labels).

## Status

| Area | Status |
| --- | --- |
| Organization recommendations | Done (Claude Doc, 2026-12-02); lead's first comments received |
| Site skeleton (all pages, status labels, links to PDFs) | Done (prototype) |
| Design values register and contradictions register | First version: 701 design values; 150 contradictions: 31 resolved by the lead's rule (newer chapters govern), 30 errors fixed or to fix during conversion, 89 need a committee decision |
| Glossary with hover definitions | 344 terms |
| Sample converted page | 5.06 Catch basin sumps and inserts (5.6) |
| Demo calculator | WQv calculator |
| Publishing (GitHub Pages) | Live at https://iowastormwater.github.io/iowa-stormwater-manual/ (repository public; Pages source = GitHub Actions) |
| Full build-out (2026-12-03) | 34 current pages converted in the sample format; 40 not-yet-updated pages as yellow outlines with original text collapsed; 44 questions for the lead |
| Original text import | Done 2026-12-02: unedited visible text of 49 pages' source sections (1,328 PDF pages) pulled in under each outline (web status "imported") |
| Phase 1 (foundations) onward | Not started |

## Questions for the lead (running list)

The running list lives on the site so reviewers can see it: `docs/review/questions.md` (Draft Review tab). Add new questions there.

## Open items

- [x] Make the repository public and turn on GitHub Pages (done 2026-12-02).
- [ ] Committee reaction to the prototype structure and the sample page.
- [ ] Committee decisions on each contradiction (see the contradictions register on the site).
- [x] State law limits: answered 2026-12-03 (don't name the law; affected items written as strongly recommended).
- [ ] Ask DNR for source files (InDesign, original figures and photos).
- [ ] Decide whether new section numbers (e.g. 9.3) are too easily confused with old ones (e.g. 9.03).
- [ ] **Credits calculator (later work item, lead 2026-12-02):** develop the site credit / BMP comparison calculator for the web edition, building on the lead's TR-55 BMP Comparison Calculator. Incorporate water quality, as a reviewer requested (details to get from the lead: pollutant loads such as TSS, TP and TN? removal credits? WQv compliance?).
- [ ] Reconcile the lead's BMP Comparison Calculator assumptions with the manual (tree credit 10/20 cf vs 7.04's ~4-24 cf; CN point reductions vs poor/fair/good tables).

## Update priorities (from the lead, 2026-12-02)

Winter management with cost/benefit calculator; 12 Regenerative Conveyance (step pools); 7.02 Soils
testing for infiltration; 7.08 Infiltration basins; 7.05 Infiltration trenches; 7.06 Bioretention
into the new version; 9.07 Downstream hydrologic assessment; bioswale design spreadsheet tool; 3.01
Unified Sizing Criteria (state-law implications, off-site flow, more examples); 2.05 NRCS TR-55; 3.02
Small storm hydrology. Not exhaustive.

## Phased plan

0. Skeleton (done as prototype). 1. Foundations: shared pages, foundation calculators, committee
settles contradictions. 2. Convert the 23 current sections. 3. Lead's priority items. 4. Remaining
legacy and new pages.

## Decisions

The decisions table lives on the site: `docs/review/decisions.md` (Draft Review tab). Add new decisions there.

## Session notes

### 2026-12-02

- Set up GitHub account (iowastormwater) and connected it to Claude.
- Downloaded all 68 files from the DNR ISWMM page; reviewed every file (notes in `reference/review-notes/`).
- Studied the Minnesota Stormwater Manual (notes in `reference/minnesota-model-notes.md`; its practice pages were blocked by bot protection).
- Wrote the organization and content recommendations (Claude Doc).
- Lead's feedback: weave winter into design principles; build a single-source system for values that conflict; list all contradictions; public is fine; use DNR branding; build a prototype.
- Built the prototype site: proposed structure (90 pages), status banners, design values and contradictions registers, glossary, sample page 5.6, WQv demo calculator, publishing workflow.
- Registers built from the review notes and checked against the source text; unverified items are marked "(unverified)" in data/conflicts.yml.
- Lead asked to simplify the front page for sharing and explain contradictions; done. Drafted a share email in the lead's voice (in chat; not sent).
- Imported the unedited original text into 49 pages (scripts in `scripts/original-text/`). Only text confirmed visible by OCR is kept, so hidden PDF text is excluded; this also drops some table values and figure labels (about 1,300 lines of 71,000), noted on each page. Not imported: superseded old 1.04/1.05 in the old Ch 1 PDF, the SWMP Word template, glossary 9.14 (replaced by the site glossary), spreadsheets, and image-only NRI maps. After any re-import, search docs for hidden strings before committing.
- 2026-12-03: Built out all chapters (11 parallel helpers): 34 current pages converted, 40 yellow outlines, shared construction/maintenance/safety/embankments/outfalls pages, 30 new contradictions, 95 glossary terms. Cleanup later: duplicate design-rate ids (ppx_design_rate_* vs o2_infil_design_rate_*, primary o2_); outlets.md could link 9.04-8 auxiliary spillway text to embankments.md.
- 2026-12-03 (later): Lead provided the state law text; affected items recast as strongly recommended, law not named. New homepage (finished-product look) and Draft Review tab (questions, decisions, contradictions, status). Alternative compliance approaches page. New environment "iowa-stormwater-manual" (adds NOAA HDSC and Census hosts; setup script installs MkDocs, PyMuPDF, Tesseract). Rainfall lookup tool in progress (scripts/fetch_rainfall.py builds data/rainfall/iowa_counties.json). Yellow pages being streamlined.
- Calculator requirements (lead, 2026-12-03): the lead will send her calculation tool package; adapt it for the site, use the design values register and rainfall data, and account explicitly for the water quality volume (runoff from the water quality storm) and how BMPs capture/treat it.
- Site design emphasis plan (lead approved 2026-12-03, "go for it and keep going"): (1) calculator adaptation incl. "What site design saved" readout [in progress]; (2) Site design practices group + (4) proposed credit methods [in progress]; then (1b) guided "design the site first" mode in the calculator; then (3) light pointers on practice/sizing pages + Iowa worked example on the Credits page.
- Note: Material for MkDocs reaches end of life May 2027; its maintained successor is Zensical (reads mkdocs.yml). Plan a migration in 2027.
- 2026-12-03 (end): Site design emphasis plan done. Site design practices group (`docs/site-design/`) with proposed credit methods and a 10-acre worked example; C-153, C-154 added. Calculator opens on a Guided design tab (`calculator-app/js/guided.js`): Site -> Protect -> Restore -> Reduce -> Treat what's left -> Summary, running tally, print, "Open in advanced view"; no separate math. New Methods option "Soil storage credit" (default routed: restored soil credits only impervious area routed onto it). Validation 93/93. One-line pointers on practice Sizing sections, "Start with the site" tips on USC and WQv pages. Questions 57-65 added. Next: lead reviews questions 45-65; Atlas 15 swap; dedupe design-rate ids.
- 2026-12-03 (lead): Calculator requests: NRCS developed-lot types (1/8 to 2 ac, commercial, industrial) to fill impervious area, with a manual override; multiple site areas with their own soil group and land cover [done: guided Step 1 site areas table; validation 104/104]. Future: GIS/map features (question 66).
- 2026-12-03 (lead): avoid AI-style phrasing everywhere (rule added to CLAUDE.md Writing style). Editing pass done on all converted and outline pages, the calculator and the site design pages; original text untouched; "strongly recommended" wording unchanged.

### 2026-12-07

- Calculator guided mode: optional walk-throughs for Tc (Step 1, uses the manual's 100 ft sheet flow limit), disconnection and rainwater reuse (Step 4); manual entry stays the default. Validation 116/116. Questions 67-69.
- Lead decisions: calculator is a scenario starting point that developers may submit and cities/IDALS (grants) may review; jurisdiction presets and GIS later. Pre-development condition left to the user (no default). Defaults = IDALS methods (TR-55 condition SQR, 7.04 canopy trees); original methods as options. Printable report + CSV, no save file yet. Assumed values (roof size, downspouts, 20% street right-of-way, 60% paved, 3-day reuse drawdown) listed on the Assumptions tab. Streets go straight to the sewer: no disconnection credit; Step 5 routes street runoff to a practice. Validation 146/146. Version string TR55.VERSION.
- Questions 70-74 added (jurisdiction presets, next review step, reviewable output, streets). Next: lead to decide next review step (Q71); jurisdiction presets plan; Atlas 15.
- 2026-12-07 (later): Calculator methods and equations page (`docs/tools/calculator-methods.md`, 18 sections, 13 code-vs-manual differences flagged, question 75). 3-acre example removed; 10-acre example now fills every step and walk-through; new walkthrough page `docs/tools/calculator-example.md`; example numbers updated across the site (WQv 27,163 -> 15,933 cf; 11,432 cf left after site design; 5,974 cf after practices). Fixed: street practice showed the reuse credit; lot-size helper now uses the street share like the lot count. Validation 151/151. Cache tags `?v=` on calculator files (bump each release).
- 2026-12-16: At the lead's request the calculator was taken off its public address. The app moved from
  `docs/tools/calculator-app/` to the unlisted folder `docs/tools/preview-66a8f126f48f/` (noindex; no links on the
  site). The "Open the calculator" buttons on the calculator and worked example pages, and the embedded copy, were
  replaced by an "offline while it is reviewed" note. To restore: `git mv` the folder back, update `exclude_docs` in
  mkdocs.yml, put back the two buttons and the iframe (see the commit "Take the calculator offline"), and remove the
  robots meta tag. The repository is public, so the folder can still be found by browsing GitHub.
