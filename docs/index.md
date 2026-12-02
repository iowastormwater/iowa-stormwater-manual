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

The review found **{{ counts().conflicts }} contradictions and errors**. Until each one is decided:

- The number shown is a placeholder, usually taken from the newest committee-updated chapter.
- It is **highlighted in orange** wherever it appears, like this: {{ v('gw_separation_ft') }}.
  Hover over it to see the other values in use, or click it to see where each one comes from.
- Each page lists its own open issues at the bottom.

All of them are listed in the [contradictions register](reference/contradictions.md), with where
each value appears and a recommendation.

## What needs to be decided

For each contradiction, someone needs to pick one value (or one method) for the whole manual. Not
all of them carry equal weight. The ones that affect the most designs are:

- Separation to groundwater and well setbacks for infiltration practices
- Design infiltration rates and the safety factor applied to soil tests
- How much pretreatment is required ahead of infiltration and bioretention
- The basis for allowable release rates from detention
- Which rainfall data to use statewide

Once a decision is made, it is entered once and every page updates.

## Coming from the PDF manual?

Search for an old section number (for example "7.06") or use the
[old-to-new section number lookup](reference/section-numbers.md).

<img class="iswmm-logo" src="assets/images/iowa-dnr-logo.png" alt="Iowa Department of Natural Resources">

*Adapted from the Iowa Stormwater Management Manual, Iowa Department of Natural Resources. Working draft.*
