# Draft review

This tab is for reviewers of the draft web edition. The rest of the site shows how the finished
manual would work. This tab shows what is still unsettled: open questions, contradictions between
the original chapters, and the status of every page. It would not be part of the finished manual.

!!! info "This is a draft"
    This site is a working draft of the Iowa Stormwater Management Manual (ISWMM) as a website. It is
    not an official Iowa DNR publication, and it does not change the current manual. Content
    questions and known errors are still being worked through.

## How the draft is put together

- **Sections updated by the committee (2019-2025)** are converted to the web format. Their ideas and
  criteria are kept; wording is streamlined and repeated text is replaced with links to shared pages.
  Errors found in their worked examples are corrected in place and shown in **Correction** boxes.
- **Sections not yet updated** (mostly 2009 text) are highlighted **yellow**, in the menu and at the
  top of the page. Each has an outline of what the updated section should cover, a short summary of
  what the current text says, a list of updates needed, and the original text (collapsed) below.
- **Items for committee review**, such as winter and low-salt guidance the original sections don't have, proposed
  credit methods and proposed design values, are tinted purple. Hovering shows "Needs committee review". They are
  listed on [Items for committee review](committee-review.md).
- Every page shows its source: the original section number and a link to the original PDF.

## Page status labels

Each page has a colored box under its title. It shows how current the **source content** is and how far the
**web conversion** has gone. The [status dashboard](../reference/status-dashboard.md) lists every page.

### Source status

| Label | Meaning |
| --- | --- |
| <span class="dv-badge dv-badge--current">Current</span> | Committee-updated content exists. The web version keeps its ideas and may streamline the wording. |
| <span class="dv-badge dv-badge--partly-updated">Partly updated</span> | Some of the source was updated after 2009; the rest is legacy. |
| <span class="dv-badge dv-badge--legacy">Legacy</span> | Carried over from the 2009 manual and scheduled for update. Where it conflicts with the [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md), those govern. |
| <span class="dv-badge dv-badge--draft">Draft</span> | New or revised content under review. Not adopted. |
| <span class="dv-badge dv-badge--planned">Planned</span> | No source content exists yet. The page is an outline. |

### Web status

| Label | Meaning |
| --- | --- |
| Outline | The page shows its planned structure and links to the original PDF. |
| Imported | The original text is pulled in, unedited, below the outline, so reviewers can see where it lands. Not yet converted or checked. |
| Converted | The content has been converted for the web and is awaiting committee review. |
| Reviewed | Converted and approved. |

### Rules for converting pages

- **Legacy pages** are converted as they are. Obvious errors are flagged in a Caution box rather
  than silently fixed, so reviewers can see every change.
- **Current pages** keep all of the committee's main points. Wording may be streamlined, and repeated
  material is replaced with links to shared pages.
- **Additions** that are not in the source are marked "Proposed addition" until approved.
- **Numbers** come from the [design values register](../reference/design-values.md), never typed into the page.

All statuses are kept in one file, `data/pages.yml`.

## Why some numbers are flagged in orange

The original chapters were written at different times, from 2009 to 2025, by different groups, and
they don't always agree. In the web edition each design number is stored once and shown everywhere
it is used, so one decision updates the whole manual.

The review found **{{ counts().conflicts }} contradictions and errors**:

- **{{ counts().resolved }} are resolved by a rule:** where an older (2009-era) chapter
  disagrees with a newer, committee-updated chapter, the newer chapter governs. For example, the
  separation to groundwater is now {{ v('gw_separation_ft') }} everywhere (older chapters said 4 ft).
- **{{ counts().fixes }} are errors in the newer material** (calculation mistakes, broken references,
  spreadsheet bugs). They need correcting, not a decision.
- **{{ counts().unresolved }} need a committee decision**: places where two newer chapters disagree,
  where a chapter disagrees with the design spreadsheets or templates, or where only older chapters
  cover a topic. Until each is decided, the number shown is a placeholder, highlighted in orange
  wherever it appears. Hover over it to see the other values; click it to see their sources.

Each page lists its open review items at the bottom. All of them are in the
[contradictions register](../reference/contradictions.md).

## Review pages

- [Questions for the project lead](questions.md): choices waiting on a decision, with the default in use.
- [Decisions made](decisions.md): what has been decided so far.
- [Contradictions register](../reference/contradictions.md): every disagreement and error, with recommendations.
- [Project status dashboard](../reference/status-dashboard.md): the status of every page.
- [Items for committee review](committee-review.md): proposed additions, credit methods and design values.
- [Structure changes](structure-changes.md): pages moved, merged or retired, and why.
- [Old-to-new section numbers](section-numbers.md): where each section of the PDF manual now lives.

## How to comment

Send comments to the project lead. Comments can be general ("the organization should...") or about a
specific page; for a page, include its title or web address.
