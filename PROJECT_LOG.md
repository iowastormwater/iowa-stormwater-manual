# Project log

Running record of status, decisions and work sessions. Newest entries first in each section.
Updated at the end of every session.

## Status

| Area | Status |
| --- | --- |
| Organization recommendations | Done (Claude Doc, 2026-12-02); lead's first comments received |
| Site skeleton (all pages, status labels, links to PDFs) | Done (prototype) |
| Design values register and contradictions register | First version: 232 design values; 120 contradictions: 29 resolved by the lead's rule (newer chapters govern), 23 errors to fix during conversion, 68 need a committee decision |
| Glossary with hover definitions | First version: 249 terms (25 with hover off) |
| Sample converted page | 5.06 Catch basin sumps and inserts (5.6) |
| Demo calculator | WQv calculator |
| Publishing (GitHub Pages) | Live at https://iowastormwater.github.io/iowa-stormwater-manual/ (repository public; Pages source = GitHub Actions) |
| Original text import | Done 2026-12-02: unedited visible text of 49 pages' source sections (1,328 PDF pages) pulled in under each outline (web status "imported") |
| Phase 1 (foundations) onward | Not started |

## Questions for the lead (running list)

Defaults in use until answered. Newest at the bottom.

1. **Old text on not-yet-updated pages:** keep the unedited original text below the outline (collapsed), or remove it and link to the PDF? *Default: keep, collapsed.*
2. **Merging sections:** combine 9.09 + 9.10 into one dry detention page, and 7.01 + 7.02 into one site evaluation and testing page? *Default: yes.*
3. **Borderline sections:** treat 7.02 (revised 2025, old format) and 3.02 (partly updated 2023) as not updated (yellow outline), and convert 11 Native Landscaping (2024 draft 3) in full? *Default: yes.*
4. **Review point:** convert all current sections, then review (vs. one chapter first)? *Default: all, then review.*
5. **Section numbers:** new numbers (e.g., 9.3 Dry detention) are easy to confuse with old ones (e.g., 9.03 Storage routing). Keep, change, or drop numbers from titles? *Default: keep for now.*
6. **Credits calculator:** your BMP Comparison Calculator credits 10/20 cf per tree; 7.04 gives about 4-24 cf per tree. It lowers CN by 8 or 13 points for soil restoration; the IDALS checklists use TR-55 poor/fair/good. Which approach should the manual use? Also: what exactly did the reviewer ask for on water quality?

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
- Note: Material for MkDocs reaches end of life May 2027; its maintained successor is Zensical (reads mkdocs.yml). Plan a migration in 2027.
