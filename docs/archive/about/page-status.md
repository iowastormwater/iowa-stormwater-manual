# Page status labels

!!! info "Retired page"
    Retired from the menu on 2026-12-10. Its content now lives on [Draft review: page status labels](../../review/index.md#page-status-labels). Kept here for the committee's review; it can be restored.
    See [Structure changes](../../review/structure-changes.md).

Every page has a colored box under its title that shows two things: how current the **source
content** is, and how far the **web conversion** has gone.

## Source status

| Label | Meaning |
| --- | --- |
| <span class="dv-badge dv-badge--current">Current</span> | Committee-updated content exists. The web version keeps its ideas and may streamline the wording. |
| <span class="dv-badge dv-badge--partly-updated">Partly updated</span> | Some of the source was updated after 2009; the rest is legacy. |
| <span class="dv-badge dv-badge--legacy">Legacy</span> | Carried over from the 2009 manual and scheduled for update. Where it conflicts with the [Unified Sizing Criteria](../../hydrology/unified-sizing-criteria.md), those govern. |
| <span class="dv-badge dv-badge--draft">Draft</span> | New or revised content under review. Not adopted. |
| <span class="dv-badge dv-badge--planned">Planned</span> | No source content exists yet. The page is an outline. |

## Web status

| Label | Meaning |
| --- | --- |
| Outline | The page shows its planned structure and links to the original PDF. |
| Imported | The original text is pulled in, unedited, below the outline, so reviewers can see where it lands. Not yet converted or checked. |
| Converted | The content has been converted for the web and is awaiting committee review. |
| Reviewed | Converted and approved. |

## Rules for converting pages

- **Legacy pages** are converted as they are. Obvious errors are flagged in a Caution box rather
  than silently fixed, so reviewers can see every change.
- **Current pages** keep all of the committee's main points. Wording may be streamlined, and repeated
  material is replaced with links to shared pages.
- **Additions** that are not in the source are marked "Proposed addition" until approved.
- **Numbers** come from the [design values register](../../reference/design-values.md), never typed into the page.

All statuses are kept in one file, `data/pages.yml`. The [status dashboard](../../reference/status-dashboard.md)
is generated from it.
