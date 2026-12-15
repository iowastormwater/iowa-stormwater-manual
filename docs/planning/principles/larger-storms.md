# Larger storms and changing rainfall

Every practice will someday see a storm bigger than the one it was sized for. This page covers safe
overflow paths, checks beyond the 100-year storm, and the move from NOAA Atlas 14 to Atlas 15.
It applies to every project and explains flood risk for councils and the public.

!!! warning "Not yet updated"
    This is a new section. The proposed outline below shows what it will cover. Related rules are
    now scattered through 3.01 (2019), 9.04 (2021), 9.12 (2019) and the old 1.02 (2009). Where an old
    chapter conflicts with a current one, the current chapter governs.

## Proposed outline

1. **Design for failure as well as the design storm**: show where water goes when a practice is full,
   clogged or frozen, including ice-covered inlets and rain on frozen ground.
2. **Overflow paths and freeboard**: one set of overland flow and freeboard rules, with easements,
   linked from every practice. <span class="cr">*Proposed addition:* openings next to a swale, overflow route or
   practice (window and egress wells, basement windows, walkout and garage doors) need a curb, raised rim or wall
   above the drainage grade and flow depth, or other protection, and the lowest opening at least
   {{ v('structure_freeboard_100yr_ft') }} above the 100-year high water. Houses are designed after the subdivision,
   so this is checked lot by lot ([safety](safety.md#openings-next-to-flow-paths)).</span>
3. **Spillways**: auxiliary spillway design storms for detention and storage practices.
4. **Beyond the 100-year storm**: a stress test with the 500-year storm, or a future-climate depth.
5. **Rainfall data: Atlas 14 now, Atlas 15 next**: who decides when to adopt Atlas 15, current vs
   future estimates, and which pages and calculators change.
6. **Downstream and cumulative effects**: detention timing and volume; link the downstream assessment.
7. **Snowmelt and spring floods**: rain on snow and frozen ground as an Iowa flood driver.
8. **Safety in large storms**: deep water and fast flow; link [safety and access](safety.md).

## What the current text says

- 3.01 (2019): design for the 25-, 50- and 100-year storms (Qf: {{ v('qf_storms_yr') }}) and review the
  500-year overflow path. "Events larger than the 100-year will occur."
- 3.01 (2019): lowest openings of structures at least {{ v('structure_freeboard_100yr_ft') }} above the
  100-year water level near practices and overland flow paths, and
  {{ v('structure_freeboard_floodplain_ft') }} in FEMA floodplains or where the watershed is over 80 ac.
- Auxiliary spillway design storm: {{ v('aux_spillway_design_storm_yr') }}. 9.04 (2021) and 9.12 (2019)
  require small basins and retrofits to pass the 500-year storm without overtopping (open
  contradiction; the forebay rule in 5.04 differs).
- (2009 text, old 1.02) Rainfall seldom matches the design storm. At critical locations, give
  protection beyond the design level: overland flow between houses and in backyards, enclosed sewers
  where one plugged inlet floods property, lot-scale detention.
- Adopted rainfall is NOAA Atlas 14 (central Iowa 100-year, 24-hour:
  {{ v('rainfall_24hr_100yr_central_in') }}). Bulletin 71 and TP-40 values in old chapters are no
  longer used. No chapter mentions Atlas 15 or future rainfall.

## Main updates needed

- Write the page; it is listed as a design principle but has no source text.
- 500-year check (lead, 2026-12-10): for safety, on all projects. Practices are not sized for it; check that it
  bypasses them safely and follows an overflow path that keeps water away from buildings.
- Committee decision: how and when to adopt Atlas 15, and whether to use a future-climate factor
  before then.
- Resolve the open contradiction on auxiliary spillway design storms.
- Add snowmelt and rain on frozen ground (Iowa's spring floods).

??? info "Detailed notes for the writers"
    **Failure and winter**

    - Every practice page should show where water goes when the practice is full, frozen or clogged.
    - :material-snowflake: **Winter:** frozen outlets and ice-covered inlets make overflow paths carry
      water in smaller storms; rain on snow and frozen ground can produce large runoff from modest
      rainfall.

    <span class="cr">**Beyond the 100-year storm**</span>

    - Stress test: run the 500-year storm (or a future-climate depth once Atlas 15 is adopted) and
      show where water goes, which structures flood, and whether embankments overtop.

    **Atlas 15**

    - Atlas 15 will replace Atlas 14 and is expected to include future-climate estimates.
    - Every rainfall depth is stored once, in `data/values/`, so pages and calculators change
      together. See [Iowa design rainfall](../../hydrology/rainfall.md).

    **Downstream**

    - Detention timing can raise peaks downstream; volume reduction helps. Link
      [downstream assessment](../../hydrology/downstream-assessment.md).

## Related pages

- [Iowa design rainfall](../../hydrology/rainfall.md)
- [Unified Sizing Criteria](../../hydrology/unified-sizing-criteria.md)
- [Downstream hydrologic assessment](../../hydrology/downstream-assessment.md)
- [Embankments and spillways](../../components/embankments.md)
- [Safety and access](safety.md)
- [Winter operations and low-salt design](winter.md)
