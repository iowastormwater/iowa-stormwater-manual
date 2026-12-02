# Notes: Minnesota Stormwater Manual as the model (studied 2026-12-02)

Site: https://stormwater.pca.state.mn.us (Minnesota Pollution Control Agency, MPCA)

## Seen directly (home, About, Finding a topic, Timeline, Glossary pages)
- History: print manual 2005 -> MediaWiki "stormwater wiki" (2012-13, v3.0) -> Drupal 11 (2025, v4.0).
  Moved off MediaWiki for security + accessibility. ~1,600 pages, 2,000+ images, 1,000+ documents.
- Navigation:
  - "Mega menu" across the top -> landing pages for broad topic areas.
  - Left sidebar menu, 2-3 nested levels (sometimes 4), shows 3 at a time; higher levels shown as breadcrumbs.
  - Site search (keyword, AND/OR, quoted phrases, -exclude).
  - Some pages reachable only by search (supporting tables, historical docs).
- Home page: welcome/what's new, "Featured content", newsletter signup, calculator download,
  "Important terminology" box, feedback request.
- Requirement levels used throughout: REQUIRED (permit/regulation), HIGHLY RECOMMENDED, RECOMMENDED.
- Callout boxes: "Information:", "Caution:", "Warning:" (styled alert boxes).
- Equations rendered with MathJax (LaTeX).
- Glossary: single page, A-Z "jump to section" bar, term + definition, some with citations [Minn. R. 7090].
- About page: what the manual IS / is NOT (not a regulation, not a substitute for professional judgment),
  how to use it, terminology, internal vs external links, printing guidance.
- Footer: About, Most visited, Finding a topic, Disclaimers, Newsletters, Glossary & appendices, feedback form.
- Image captions labeled by type ("photo", "figure", "schematic") so they are searchable.
- Legacy full PDF (v2.0, 2008) offered for download.

## From prior knowledge of the MediaWiki-era manual (not re-verified; site's bot check blocked BMP pages)
- Each BMP (e.g. Bioretention) is a family of pages: Overview, Types, Design criteria, Construction
  specifications, Operation & maintenance, Assessing performance, Calculating credits, Cost considerations,
  Case studies, Plant lists, Supporting material, MIDS calculator guidance.
- Numbered/captioned tables and figures with "link to this table/image" anchors.
- Heavy cross-linking between pages.

## Translation to an Iowa site (GitHub Pages + MkDocs Material, proposed)
- Top tabs = mega menu; left sidebar nested nav; breadcrumbs; built-in search.
- Admonition boxes for REQUIRED / HIGHLY RECOMMENDED / RECOMMENDED and Info/Caution/Warning.
- MathJax for equations; tables in Markdown; figures with numbered captions.
- Glossary page with A-Z jumps, plus hover tooltips for glossary terms in body text.
- "Edit this page" / "Report an issue" links to GitHub for the wiki-style collaboration.
- Download links to the official Iowa DNR PDFs on every page.
