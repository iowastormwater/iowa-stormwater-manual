# CLAUDE.md: Iowa Stormwater Management Manual web edition

Instructions for Claude (and anyone else) working in this repository. Read this first, then
PROJECT_LOG.md for current status. Update both at the end of every session.

## What this project is

Converting the Iowa Stormwater Management Manual (ISWMM, Iowa DNR) from ~68 PDF/Word/Excel files
into a web "wiki book" (MkDocs Material, hosted on GitHub Pages). The project lead is exploring this
with permission and will bring it back to a larger committee. The Minnesota Stormwater Manual
(stormwater.pca.state.mn.us) is the model, but this edition should go further (built-in
calculators, single-source design values, hover glossary, status labels).

The project lead is new to GitHub: explain any GitHub step they must take in detailed, numbered steps.
Before building something significant, check the project lead's instructions are complete; they
prefer to give instructions first and react to a concrete prototype.

## Project lead's instructions (2026-12-02)

- **Purpose:** bring the existing manual into a format that is easier to update and use.
- **Audience:** engineers, city staff, IDALS staff, DNR, developers, builders, regulators,
  legislators, and sometimes the public (e.g., HOA boards). Use technical language but avoid jargon;
  plain, straightforward wording, not academic writing.
- **Old vs new chapters:** the manual has new (committee-updated) chapters and old (2009-era)
  chapters. Mark old ones clearly; they need updating. Track this in `data/pages.yml`.
- **New chapters:** were worked on by a large committee. Keep all main points and ideas;
  streamlining, improving and reducing repetition are fine. No wholesale changes to the ideas.
- **Old chapters and new content:** summarize, update and improve. New content is needed (see the
  priority list in PROJECT_LOG.md). Updates are also needed as new research comes out.
- **Structure:** reorganization is badly needed. Background -> design principles -> practices by
  function (pretreatment, conveyance, infiltration, filtration, storage, reuse) with BMPs as
  subsections. Numbering convention can change later.
- **Redundancy:** say things once and link to them.
- **Cross-cutting principles are baked in, not tacked on.** Winter operations and designing for low
  salt use must be part of each practice's siting, design criteria, materials/vegetation and
  maintenance (marked inline with `:material-snowflake: **Winter:**`), not a paragraph at the end.
  Same approach for maintenance, construction protection, soil health, groundwater, larger storms,
  safety and cost.
- **Contradictions:** must be addressed, and values must be easy to change consistently across the
  whole book. Every design number lives once in `data/values/*.yml` and is inserted with
  `{{ v('id') }}`. Every contradiction is listed in `data/conflicts.yml`.
- **Rule for contradictions (2026-12-02):** where an old (2009-era) chapter disagrees with a new,
  committee-updated chapter, default to the new chapter (record it in `decision` with
  `resolved_by: rule`). Errors only in old chapters are superseded. Disagreements between new
  chapters, or between a chapter and the IDALS spreadsheets/templates, stay open for the committee.
- **Credits:** develop methods for soil quality restoration, timber stand improvement, tree planting
  and natural areas, building on the lead's TR-55 BMP Comparison Calculator.
- **Features wanted:** search, linked glossary, interactive calculators, downloadable PDFs,
  suggest-an-edit.
- **Branding:** use the look of the updated (2024) chapters: DNR blue #2A3E92, cyan #00ADEF, pale
  blue #D8F1F9, condensed all-caps headings, Iowa DNR logo. Approved by the lead.
- **Visibility:** the site may be public; the content is not sensitive.
- **State law (2026-12-03):** never name the 2024 law. Items it affects (topsoil preservation, compaction,
  placement and depth; release rates for the 5- to 100-year storms stricter than the existing 5-year rate;
  requiring more than pass-through of off-site flow) are written as "strongly recommended", never required.
  Everything else stays as written.
- **Site layout (2026-12-03):** the site should work like the finished product; draft-only material
  (contradictions register, questions, status dashboard) lives in the Draft Review tab.

## How the site works

- `mkdocs.yml`: navigation and theme. `main.py`: macros (status banner, open issues, registers,
  `v()`); runs during the build.
- `data/pages.yml`: number, status, former numbers and source files for every page. The status
  banner, dashboard and old-to-new lookup come from here. Change status here, not on pages.
- `data/values/*.yml`: design values. `data/conflicts.yml`: contradictions. `data/glossary.yml`:
  glossary and hover definitions. See `data/README.md` for formats.
- Retiring or moving a page: keep the old file in `docs/archive/` (same subpath, notice at top, out of the menu),
  add a `redirect_maps` entry in `mkdocs.yml`, and log it on `docs/review/structure-changes.md`.
- `scripts/check_data.py` runs before every build; `scripts/make_outline_pages.py` creates outline
  pages for new entries in pages.yml (never overwrites).
- Pushing to `main` builds and publishes via `.github/workflows/deploy.yml` (`mkdocs build --strict`).
- `scripts/original-text/`: imports the unedited original text (visible text only) into pages between ORIGINAL-TEXT markers. Converting a page means replacing that block with converted content.
- Local preview: `pip install -r requirements.txt && mkdocs serve`.

## Rules for converting a section

1. Work from the **visible** PDF pages (render with `pdftoppm`), not raw `pdftotext` output: several
   PDFs (5.02-5.05, 9.10, 1.04) contain hidden or duplicated text in their text layer. Never publish
   hidden text from the PDFs.
2. Follow the practice template in `scripts/make_outline_pages.py`; see
   `docs/pretreatment/catch-basin-sumps.md` as the worked example.
3. Every design number goes through `{{ v('id') }}`. Add new values to `data/values/`.
4. Tag criteria with emphasis badges: `<span class="em em-essential">Essential</span>` (also
   em-target, em-ideal, em-advisory, em-caution).
5. Mark anything not in the source as "Proposed addition". Flag errors in a Correction or Caution
   box rather than silently fixing them in legacy content.
6. Link shared material (WQv, construction, maintenance, setbacks) instead of repeating it.
7. Update `data/pages.yml` (web: converted), PROJECT_LOG.md and `docs/about/whats-new.md`.

## Two page formats (lead, 2026-12-03)

- **Current sections** (committee-updated content exists): full conversion in the format of
  `docs/pretreatment/catch-basin-sumps.md`. Remove the ORIGINAL-TEXT block once converted.
- **Not-yet-updated sections** (legacy, partly updated, planned): an outline of what the updated
  section should cover, highlighted yellow (banner and menu, automatic from `data/pages.yml`
  status). Structure: H1; one-paragraph purpose; `!!! warning "Not yet updated"` box;
  `## What the updated section should cover` (template headings with specific bullets: keep /
  update / add, winter and low-salt woven in); `## What the current text says` (short summary of
  the main rules so the page is usable now, labeled legacy); `## Updates needed` (outdated sources,
  errors, gaps, research); `## Related pages`. The unedited original text stays below, collapsed.

## Questions for the lead

Keep a running list in `docs/review/questions.md` and a table of the lead's decisions in `docs/review/decisions.md` (both in the Draft Review tab). When a choice is the lead's to
make, use a sensible default, note it there, and keep working.

## Writing style

Plain and direct. Short sentences. Numbers with units. No academic phrasing. Write for a city
engineer and an HOA board member at the same time.

Avoid AI-style phrasing (lead, 2026-12-03), across the whole site, the calculators and emails:
- No counting or framing phrases ("six short steps", "in one place", "here's how", "the short version").
- No selling or narrating ("what it's worth", "the payoff", "see how much", "powerful", "simply",
  "easily", "key", "real", "not just X but Y", "whether you're X or Y").
- No rhetorical structures: rhythm triads, colon reveals ("The result: ..."), sentences that restate
  the previous one, signposting ("Note that", "It's worth noting"), closing summary sentences.
- Sparing bold. UI hints are one short sentence, or none if the label is clear.
- Say what the thing is or does, then stop.

## Calculator usability (lead, 2026-12-15)

- Keep the tool streamlined, easy to understand and straightforward to use, for an engineer who is new to it.
- Main path visible; optional and advanced items in collapsed sections with clear labels. More complex topics go
  behind a drop-down. Results first, then detail. A section opens by itself when it needs attention.
- Use drop-downs, tooltips (title text) and links to the methods page instead of long hints. Hints are one short
  sentence or none. Consistent labels and units.
- Remove nothing: place inputs, results and options where they belong.
- No meta remarks about the user or the tool in public text ("most users don't need this", "you can skip this",
  "for experienced users"). Say what the thing is or does, then stop.
- Check every output after a change: screen, phone width, printed report (PDF) and spreadsheet. Run the table
  alignment check (header cells line up with their columns) and look at each PDF page. Do not reuse an existing
  class name for a new element.

## Sources

- Original files: https://www.iowadnr.gov/environmental-protection/water-quality/stormwater-program/iswmm-manual
  (file ids in `data/sources.yml`; link pattern https://www.iowadnr.gov/media/<id>/download?inline).
- Full review notes for every original file: `reference/review-notes/A.md` ... `G.md`.
- Organization recommendations (Claude Doc): https://claude.ai/artifact/US2xhBbndBxL2S5s24KNZo
- Lead's BMP Comparison Calculator summary: https://claude.ai/artifact/6b4z4on1GuGmVNFm4Sb47c
