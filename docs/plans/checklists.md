---
title: Design review checklists
description: The IDALS design review checklists and calculation workbooks for bioretention, permeable pavement and detention practices, and the supporting documentation checklists. What each is for, who issued it, and where to download it.
---

# Design review checklists

The Iowa Department of Agriculture and Land Stewardship (IDALS) issued a set of Excel checklists and workbooks for
reviewing stormwater practice designs. They were built for projects that receive State of Iowa water quality funding
and are reviewed by the state's urban conservationists, but any designer or reviewer can use them. Most combine review
questions with the sizing calculations from the matching chapter of this manual, so a designer fills in one file and a
reviewer gets the same set of answers every time.

Below is what each file is for, with a link to it. The design rules themselves are on the practice pages; where
a file and a practice page disagree, the practice page shows the open issue.

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Issued by** | IDALS (2020-2023). Hosted by Iowa DNR with the manual. |
    | **Practices** | [Bioretention](../filtration/bioretention.md), [permeable pavement](../infiltration/permeable-pavement.md), [dry and dry ED detention](../detention/dry-detention.md), [wet ponds](../detention/wet-ponds.md), [stormwater wetlands](../detention/wetlands.md). |
    | **Two kinds of file** | **Supporting documentation checklists**: what to submit at each design stage (no calculations). **Design review checklists**: review questions plus calculation tabs that size the practice and flag problems. |
    | **Who fills them in** | The designer, with the submittal. The reviewer checks the answers and flags. |
    | **Planned** | Web calculators will replace the calculation workbooks. Keep using the Excel files until they do. |
    | **Winter** | None of the files asks about snow storage, salt or winter maintenance. *(gap; see below)* |

## How the files fit together

The files follow one pattern across practices:

- **Supporting documentation checklist** ("Documentation Checklist"). Two sheets:
    - *Programs*: every plan element and supporting document, with columns for the design stages (concept, 30%, 60%,
      90% or pre-bid, bid set). Shading shows which items are needed at which stage.
    - *Jurisdiction review*: the same items with "Submitted" and "OK" columns for a local reviewer.
- **Design review checklist** (calculation workbook). Tabs named by step:
    - *DISCLAIMER*: title and issue date.
    - *CL_1*: site screening or project review questions (soils, pretreatment, setbacks, hotspots, materials, plants,
      erosion control, attachments).
    - *Design calculation tabs*: DWS (design worksheet report form), WQ_1 to WQ_4 (multiple practices), Step 3 to Step 9
      (detention), IWS worksheet (internal water storage).
    - *DE tabs* (with detention): watershed information, hydrology, pretreatment, storage, and a results summary with
      "OK" or "!" flags against the criteria.
    - *CL_2*: design summary or project review (permeable pavement and detention).

For permeable pavement the two kinds pair one-to-one by project type: the documentation checklist tells the designer
which workbook tabs to submit. One generic documentation checklist (file 7411) serves the detention practices and any
other practice.

What goes in the full design report is on [Stormwater management plan](stormwater-management-plan.md). The modeling
documentation list is on [Storage routing](../components/storage-routing.md#documentation-for-review). The
documentation checklists repeat both.

## Bioretention

| File | What it is for | Issued | Download |
| --- | --- | --- | --- |
| **7383** Bioretention design review checklist, single cell | One bioretention cell sized for the WQv only (online). Tabs: CL_1 project review (26 questions), DWS report form (filter area, subdrain, media), IWS worksheet. | IDALS, Jan 12, 2023 | [Excel](https://www.iowadnr.gov/media/7383/download) |
| **7384** Bioretention design review checklist, single cell with detention | One cell that also provides detention, or an offline cell with a diversion. Adds a diversion tab (orifice and bypass weir) and DE_1 to DE_6 (watershed and curve numbers, hydrology and storage estimate, pretreatment, stage-storage, routing results). | IDALS, Jan 12, 2023 | [Excel](https://www.iowadnr.gov/media/7384/download) |
| **7382** Bioretention design review checklist, multiple cells | Up to 30 cells or practices in series (treatment train). WQ_1 to WQ_4 carry untreated WQv from each cell to the next. | IDALS, Jan 12, 2023 | [Excel](https://www.iowadnr.gov/media/7382/download) |
| **5596** Bioretention review checklist, fillable PDF | The CL_1 project review questions only, as a fillable form (DNR Form 542-1535). No calculations. | IDALS, Dec 13, 2022 | [PDF](https://www.iowadnr.gov/media/5596/download?inline) |

The calculations follow the bioretention sizing procedure (filter area equation, subdrain length, internal water
storage). See [Bioretention](../filtration/bioretention.md).

## Permeable pavement

| Project type | Supporting documentation checklist | Design review checklist (workbook) |
| --- | --- | --- |
| **Simple**: one paver area, WQv only | **7409** Paver simple. [Excel](https://www.iowadnr.gov/media/7409/download) | **8945** Simple version: CL_1 site screening, DWS report form, CL_2 project review. Not for projects managing storms larger than the WQv. [Excel](https://www.iowadnr.gov/media/8945/download) |
| **Single area with detention** | **7410** Paver single with detention. [Excel](https://www.iowadnr.gov/media/7410/download) | **8944** Standalone system version: adds routed-volume entry and DE_1 to DE_4 detention tabs. [Excel](https://www.iowadnr.gov/media/8944/download) |
| **Multiple paver areas** (treatment train) | **7408** Paver multiple. [Excel](https://www.iowadnr.gov/media/7408/download) | **8946** Multiple paver areas: WQ_1 to WQ_4 for up to 30 areas, plus DE tabs. [Excel](https://www.iowadnr.gov/media/8946/download) |

Issue dates: documentation checklists Oct 21, 2021 (7409's review sheet shows Jan 5, 2021); workbooks Sep 24, 2021.
The workbooks size the storage layer and subdrain and check the surface against the long-term infiltration rate of
{{ v('pp_surface_infil_rate_in_hr') }}. See [Permeable pavement](../infiltration/permeable-pavement.md).

## Detention practices

| File | What it is for | Issued | Download |
| --- | --- | --- | --- |
| **7407** Design review checklist, dry or dry ED detention ponds | Site screening, design summary with "OK"/"!" checks, watershed and curve numbers, hydrology and storage estimate, forebay, stage-storage, results. | IDALS, Aug 3, 2020 | [Excel](https://www.iowadnr.gov/media/7407/download) |
| **7413** Design review checklist, wet detention ponds | As 7407, plus permanent pool volume, shallow and deep area checks and safety bench. | IDALS, Aug 3, 2020 | [Excel](https://www.iowadnr.gov/media/7413/download) |
| **7412** Design review checklist, stormwater wetlands | As 7407, plus marsh zones (high marsh, low marsh, deep pool), pool volume and flow path checks. | IDALS, Mar 8, 2021 | [Excel](https://www.iowadnr.gov/media/7412/download) |
| **7411** Supporting documentation checklist | What to submit at each design stage: completed checklist tabs, plans and details, project manual, cost estimate, calculations (watershed, curve numbers, Tc, Rev, WQv, model input and output, stage-storage-discharge), maps, soils, permits, maintenance plan, past studies. Generic; fits any practice. | IDALS, Jan 5, 2021 | [Excel](https://www.iowadnr.gov/media/7411/download) |

See the detention practice pages and [Estimating detention storage](../detention/storage-estimating.md).

## Other design forms and templates

Iowa DNR also posts two forms with the manual that are not IDALS checklists. Both support the
[stormwater management plan](stormwater-management-plan.md).

- **Stormwater Management Plan Template** (Word, Iowa DNR, 2020; file 7418). The report outline from 1.05 with grey
  boxes to fill in, sample answers and the summary tables. See [Stormwater management plan: Template](stormwater-management-plan.md#template).
  [Download (Word)](https://www.iowadnr.gov/media/7418/download?inline)
- **Storm Sewer Design Tables** (Excel, Iowa DNR, forms dated 06/24/2020; file 7417). Blank report forms for the storm
  sewer, intake and culvert calculations in Appendix D of the plan. They have no built-in calculations; the designer
  types in results from other software or hand calculations. Five sheets:
    - *Storm Sewer Capacity Check* (Storm Sewer Design Report Form): one row per pipe run, with upstream and downstream
      structures, diameter, slope, length, inverts, material, Manning's n, Tc, runoff coefficient, rainfall intensity,
      drainage area, design flow, pipe-full capacity, velocity and travel time. The rational method columns can be left
      out if flows come from another method. References SUDAS Chapters 2B and 2D.
    - *Energy Grade Line Computation Sheets, Tables A and B*: energy and hydraulic grade lines at each pipe end and
      structure, with pipe losses (exit, friction, bend, contraction, expansion, junction) and structure losses.
      Adapted from FHWA HEC-22 (third edition), Figures 7-10 and 7-11; HEC-22 Chapter 7 has the instructions. Use them
      where the system will not carry the design storm without surcharge (see SUDAS Chapter 2D-2).
    - *Storm Inlet Capacity Check*, expanded and condensed versions: for each inlet, street classification, on-grade or
      low point, cross and longitudinal slopes, flow to the inlet and from upstream, gutter spread, depth and velocity,
      grate and open-throat interception, and bypass flow. References SUDAS Chapters 2B and 2C.

    Storm sewer and inlet design itself is outside the scope of this manual; follow the Iowa SUDAS Design Manual.
    [Download (Excel)](https://www.iowadnr.gov/media/7417/download?inline)

## Rules found only in the workbooks

Some rules the workbooks apply are not stated, or are stated differently, in the chapter text (C-056). Until the
committee decides, treat them as the workbooks' defaults, not as manual policy:

- **Allowable release** for the 2- to 100-year storms: {{ v('release_rate_basis') }} (C-006).
- **Treatment trains**: a practice that treats less than {{ v('treatment_min_pct_wqv') }} of its WQv gets no credit
  (7382), or passes its full WQv and flow to the next practice (8946). The manual recommends that each practice treat at least {{ v('treatment_min_pct_wqv') }} of its WQv. Whether a smaller share earns credit is up to the local jurisdiction; check local codes. See
  [Practices in series](../detention/retrofits.md#practices-in-series).
- **Open-space curve numbers by soil quality restoration depth** (HSG B shown): {{ v('sqr_cn_good_hsg_b') }} with 8 in
  or more, {{ v('sqr_cn_fair_hsg_b') }} with 4 to 8 in, {{ v('sqr_cn_poor_hsg_b') }} with less than 4 in (C-063). This
  is the workbooks' soil-health credit, and the basis of the planned [site credit methods](../hydrology/credits.md).
- **Storage safety factor** on the preliminary estimate: {{ v('detention_storage_fs') }} in the bioretention and
  detention workbooks, {{ v('pp_wb_storage_fs') }} in the permeable pavement workbooks (C-024).
- **Pretreatment**: {{ v('pretreat_forebay_pct_wqv') }} of the WQv, matching the
  [pretreatment sizing table](../pretreatment/index.md#pretreatment-volume-by-downstream-practice). Bioretention defaults also use a 9 in stone
  layer where 7.06 asks for {{ v('bio_stone_depth_min_in') }} (C-035).

## Known problems

The workbooks have calculation and labeling errors. They will be fixed when the web calculators replace them; until
then, check these by hand:

- **Permeable pavement (C-081):** storage checks in 8944 compare to an empty cell and always show "OK"; the drainage
  area ratio in 8945 and 8944 is upside down; the 8945 subdrain rate uses the WQv instead of an override volume.
- **Detention (C-082):** the wet pond shallow-area check in 7413 tests 25% though the label and 9.11 say
  {{ v('pond_shallow_area_max_pct') }}; its pool depth check is 10 ft where 9.11 asks for a {{ v('pond_design_depth_ft') }}
  design depth; 7407 uses wet-pond labels and has example data left in.
- **Bioretention (C-092):** guidance boxes cite wrong cells and a missing worksheet; text copied from the paver
  checklist; the internal water storage tab uses a typed release rate instead of the computed one.
- **All:** the "Date" field uses Excel's TODAY(), so it changes every time the file is opened. Type the submittal date
  in by hand. Several files cite old section numbers (for example "9.12-3" for high-water limits).

## Web calculators (planned)

The calculation workbooks are the clearest specifications for calculators in the whole manual. The plan is to replace
them with web tools that share one engine and print a review report in the same order as the CL_1 and CL_2 tabs, so
reviewers still get a consistent submittal:

- **Bioretention designer**: single, multiple (treatment train) and detention or diversion modes (replaces 7383, 7384,
  7382 and the 5596 form).
- **Permeable pavement sizing calculator**: simple, with detention and multiple-area modes (replaces 8945, 8944, 8946).
- **Detention design checker**: dry, dry ED, wet pond and wetland, with a stage-storage editor and results summary
  (replaces 7407, 7413, 7412).
- **Submittal checklist**: one filterable list by practice and design stage, printable (replaces 7409, 7410, 7408 and
  7411, and the documentation lists repeated in 1.05 and 9.03).

Shared modules (WQv, soil-health curve numbers, storage estimate, outlet hydraulics) will be the same ones used by the
other [tools and calculators](../tools/index.md). The Excel files stay available for offline use until the web tools are
accepted.

!!! note cr "Winter questions"
    No checklist asks where plowed snow will go, whether the practice will receive salty runoff or winter sand, or what
    winter maintenance is planned. Suggested CL_1 questions: snow storage location relative to the practice;
    salt-tolerant plants where salty runoff is expected; pretreatment sized for winter sand; outlet and overflow
    protected from ice. See [Winter operations and low-salt design](../planning/principles/winter.md).
