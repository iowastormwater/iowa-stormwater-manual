# Project log

Running record of status, decisions and work sessions. Newest entries first in each section.
Updated at the end of every session.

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

Defaults are in use until answered. Grouped by topic; the most consequential first in each group.
Section numbers in brackets are the original ISWMM sections.

### Big-picture and process
1. **Old text on not-yet-updated pages:** keep it below the outline, collapsed? *Default: keep, collapsed.*
2. **Merging sections:** 9.09 + 9.10 into one dry detention page; 7.01 + 7.02 into one site evaluation page? *Default: yes.*
3. **Borderline sections:** 7.02 and 3.02 treated as not updated; 11 Native Landscaping converted in full? *Default: yes.*
4. **Review point:** all current sections converted, then review? *Default: yes (done).*
5. **Section numbers:** new numbers (9.3) are easy to confuse with old (9.03). Keep, change, or drop? *Default: keep for now.*
6. **2024 Iowa legislation:** which law limits local post-construction requirements (1.04 doesn't name it; project notes say SF 455), and what does it allow? *Default: placeholder boxes on Legal status, Jurisdictions and Regulations pages.*
7. **Emphasis labels:** should "Advisory" mean "avoid" everywhere (as in 3.01, 5.0x, 9.13), not "advice" (9.08-9.11)? *Default: yes.* For Ch 8, which has no tags: "must" = Essential, "should" = Target (or Advisory)? *Default: Target.*
8. **New content written from scratch:** winter/ice safety text, low-salt guidance and other "proposed additions" are clearly marked. OK to keep them as proposals for committee review? *Default: yes.*
9. **Vendor names and third-party photos** (6.03, 7.04, 9.13, 5.05, components): keep with credits and a "not an endorsement" note? *Default: keep.*
10. **Which web calculator should be built first?** *Default: WQv/USC suite, then bioretention.*

### Credits and calculators
11. **Credits calculator:** your BMP Comparison Calculator credits 10/20 cf per tree vs 7.04's ~4-24 cf; lowers CN by 8 or 13 points for SQR vs the checklists' TR-55 poor/fair/good. Which approach? What exactly did the reviewer ask for on water quality?
12. **Spreadsheet-only rules** (50% rule for unrestored open space, 30% minimum treatment, 10% pretreatment, 1.15/1.2 storage factor, SQR curve numbers): write them into the manual text? *Default: shown as proposed values.*
13. **Rain barrels:** add guidance and any credit? *Default: proposed-addition note only.*
14. **Swale and filter strip WQv credit (C-060):** *Default: pretreatment only; no volume credit except SQR in strips.*

### Hydrology and sizing
15. **Rainfall:** which distribution goes with Atlas 14 depths; may designers use NOAA point values instead of regional averages? How and when to adopt Atlas 15?
16. **500-year check:** all projects or detention only?
17. **Stream buffer slope:** 3:1 (1.04) or 4:1 (3.01)? *Default: 3:1.*
18. **Retire old methods** (TR-55 tabular method, PGC LID charts, 3.02 WQCV method) to an archive? *Default: yes (summarized as legacy).*
19. **Note the Ia = 0.05S research?** *Default: keep 0.2S with a note.*
20. **Old 3.01 20-acre example:** keep (collapsed; rainfall unlabeled, C-047)? *Default: keep collapsed.*
21. **Small projects:** simplified stormwater management plan without a PE seal (e.g., HOA rain gardens)?
22. **Routing example** on Storage routing uses an illustrative inflow (labeled): OK, or build one from an Iowa TR-55 hydrograph?

### Practices
23. **Pretreatment share:** 10% vs 5% (C-005, C-021). *Default: left open.*
24. **Smallest orifice (C-023):** 3 in or 4 in? *Default: page shows both.*
25. **Wet ponds:** 6:1 slopes below the 10-yr or the CPv high water? *Default: 10-yr.*
26. **Extended detention as the default for new dry basins?** *Default: proposed.* Keep traditional dry detention as a full variant or a short call-out? *Default: full variant.*
27. **Wetlands:** marsh volume basis % of pool or % of WQv (C-027)? marsh balance by pool area or marsh area? how does the 5 ft deeper area relate to the 36 in deep pool? *Defaults: % of pool; pool area.*
28. **9.12 Table 9.12-3.2:** interpolate or step up? *Default: step up.* **9.04 "major structure"** is undefined: define it?
29. **Permeable pavement:** observation wells required (Detail 7B "shall") or recommended (text)? *Default: required.* Conveyance threshold 5-yr or 10-yr? *Default: 10-yr.*
30. **Salt policy:** firm "no salt" in wellhead areas for infiltration practices and permeable pavement, or "use as little as possible"? Should the manual set a salt-spray zone width for plantings?
31. **5.05 bypass example fix:** move up to the larger unit? *Default: yes.* Meaning of the 5.04 Option E crest?
32. **SUDAS permissible-velocity tables:** keep (collapsed, "SUDAS governs") or move to Open channels? *Default: keep.*
33. **Red and Freeman maple** on the 7.04 tree list? *Default: shown with a caution.*
34. **Rain gardens:** residential rules of thumb; is a homeowner percolation test enough?
35. **Proprietary filters:** acceptance protocol NJDEP/NJCAT, TAPE, or both?
36. **Open channels:** keep the Type I-III criteria or defer fully to SUDAS? **Channel routing:** under shared components or conveyance?
37. **Shared pages:** move the recreation/retrofit depth tables and native establishment tasks from Dry detention to shared pages?
38. **Maintenance:** keep the 2009 maintenance agreement and O&M plan text (incl. 5-year record retention) as "legacy guidance"?

### Native landscaping (11)
39. Native-planting soil restoration: no compost or certified weed-free compost (C-030)? Nurse-crop rate and seeding windows (C-042)?
40. Table 11-8-3 lists the woodland mix (#14) as best for saturated and emergent wetlands: intended? Are seed rates pure live seed? "Early spring planting... expect a reduction": late spring?
41. Mixes #5 and #6 don't add up to their printed totals: check against the source spreadsheets?

### Other
42. **References:** one bibliography with automatic citations? *Default: yes (proposed).*
43. **Cost data:** source (member cities' bid tabs?), design life and discount rate for life-cycle comparisons?
44. **Specifications:** move into SUDAS over time? **Dam permit thresholds:** quote or just link to the DNR rule?

## Open items

- [x] Make the repository public and turn on GitHub Pages (done 2026-12-02).
- [ ] Committee reaction to the prototype structure and the sample page.
- [ ] Committee decisions on each contradiction (see the contradictions register on the site).
- [ ] SF 455 / 2024 legislation content (no section of the manual names it).
- [ ] Ask DNR for source files (InDesign, original figures and photos).
- [ ] Decide whether new section numbers (e.g. 9.3) are too easily confused with old ones (e.g. 9.03).
- [ ] **Credits calculator (later work item, lead 2026-12-02):** develop the site credit / BMP comparison calculator for the web edition, building on the lead's TR-55 BMP Comparison Calculator. Incorporate water quality, as a reviewer requested (details to get from the lead: pollutant loads such as TSS, TP and TN? removal credits? WQv compliance?).
- [ ] Reconcile the lead's BMP Comparison Calculator assumptions with the manual (tree credit 10/20 cf vs 7.04's ~4-24 cf; CN point reductions vs poor/fair/good tables).

## Update priorities (from the lead, 2026-12-02)

Winter management with cost/benefit calculator; 12 Regenerative Conveyance (step pools); 7.02 Soils
testing for infiltration; 7.08 Infiltration basins; 7.05 Infiltration trenches; 7.06 Bioretention
into the new version; 9.07 Downstream hydrologic assessment; bioswale design spreadsheet tool; 3.01
Unified Sizing Criteria (SF 455 implications, off-site flow, more examples); 2.05 NRCS TR-55; 3.02
Small storm hydrology. Not exhaustive.

## Phased plan

0. Skeleton (done as prototype). 1. Foundations: shared pages, foundation calculators, committee
settles contradictions. 2. Convert the 23 current sections. 3. Lead's priority items. 4. Remaining
legacy and new pages.

## Decisions

| Date | Decision | By |
| --- | --- | --- |
| 2026-12-02 | Contradictions: where an old chapter disagrees with a new committee-updated chapter, the new chapter governs; old-only errors are superseded | Lead |
| 2026-12-02 | Site may be public; content is not sensitive | Lead |
| 2026-12-02 | Use DNR branding from the 2024 chapters | Lead |
| 2026-12-02 | Start with a clickable prototype to react to | Lead |
| 2026-12-02 | Winter/low-salt design woven into each practice's design principles, not a separate section | Lead |
| 2026-12-02 | Single-source design values with a contradictions list | Lead |
| 2026-12-02 | Platform: MkDocs Material on GitHub Pages, repository iowastormwater/iowa-stormwater-manual | Claude (proposed), lead agreed to GitHub |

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
- Note: Material for MkDocs reaches end of life May 2027; its maintained successor is Zensical (reads mkdocs.yml). Plan a migration in 2027.
