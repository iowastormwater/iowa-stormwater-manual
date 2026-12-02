---
hide:
  - navigation
  - toc
---

<div class="iswmm-hero" markdown>

# Iowa Stormwater Management Manual

**Web edition: an early prototype for review.**

</div>

This is a working prototype of the Iowa Stormwater Management Manual (ISWMM) as a website instead of
a set of PDFs. It is not an official Iowa DNR publication, and nothing here changes the current
manual. The goal is a manual that is easier to use and easier to keep up to date.

## What to look at

1. **The organization.** Use the menus at the top. The manual is reorganized from background, to
   planning and design principles, to practices grouped by what they do (pretreatment, conveyance,
   infiltration, filtration, detention, and capture and reuse). Most pages are outlines for now.
   Each one links to the original PDF section it comes from.
2. **One finished sample page:** [Catch basin sumps and inserts](pretreatment/catch-basin-sumps.md).
   This is what every practice page would look like once converted. Winter operations and low-salt
   design are built into the design criteria and maintenance, not added at the end.
3. **The contradictions**, explained below.

Every page has a colored label at the top showing whether its content is **Current** (updated by
the committee in 2019-2025), **Legacy** (carried over from 2009 and due for an update), **Draft**
or **Planned** (still to be written).

## Why some numbers are flagged in orange

The manual's chapters were written at different times, from 2009 to 2025, by different groups. As
a result, they don't always agree. For example:

- The required separation between the bottom of an infiltration practice and groundwater is
  **4 ft** in the 2009 chapters and **2 ft** in the newer ones.
- The setback from a private well is **50, 100 or 250 ft**, depending on which chapter you read.
- Some chapters use current NOAA Atlas 14 rainfall; others still use rainfall data from the 1960s and 1990s.

In a stack of separate PDFs, these differences are easy to miss. In a website they can't stay
hidden, because each design number is stored in **one place** and shown everywhere it is used.
That way, a decision made once updates the whole manual.

The review found **{{ counts().conflicts }} contradictions and errors**.

- **{{ counts().resolved }} are resolved by a simple rule:** where an older (2009-era) chapter
  disagrees with a newer, committee-updated chapter, the newer chapter governs. The groundwater
  separation above is now {{ v('gw_separation_ft') }} everywhere. Errors that exist only in the older
  chapters will go away as those chapters are rewritten.
- **{{ counts().fixes }} are errors in the newer material** (calculation mistakes, broken references,
  spreadsheet bugs). They don't need a decision; they will be corrected as each page is converted.
- **{{ counts().unresolved }} still need a decision.** These are places where two newer chapters
  disagree with each other, where a chapter disagrees with the design spreadsheets and templates, or
  where only the older chapters cover a topic.
  Until each one is decided, the number shown is a placeholder, **highlighted in orange** wherever it
  appears. Hover over it to see the other values in use, or click it to see where each one comes from.

Each page lists its own open issues at the bottom. All of them are in the
[contradictions register](reference/contradictions.md), with where each value appears and a
recommendation.

## What needs to be decided

For each open item, someone needs to pick one value (or one method) for the whole manual. The
[contradictions register](reference/contradictions.md) lists them by topic, starting with the design
criteria that affect the most projects. Once a decision is made, it is entered once and every page
updates.

## Coming from the PDF manual?

Search for an old section number (for example "7.06") or use the
[old-to-new section number lookup](reference/section-numbers.md).

<img class="iswmm-logo" src="assets/images/iowa-dnr-logo.png" alt="Iowa Department of Natural Resources">

*Adapted from the Iowa Stormwater Management Manual, Iowa Department of Natural Resources. Working draft.*
