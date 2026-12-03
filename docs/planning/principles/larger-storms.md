# Larger storms and changing rainfall

Every practice will someday see a storm bigger than the one it was sized for. This page covers how
to plan for that: safe overflow paths, checks for storms beyond the 100-year, and how the manual
will move from NOAA Atlas 14 to the coming NOAA Atlas 15 rainfall. Designers and reviewers use it on
every project; councils and the public use it to understand flood risk.

!!! warning "Not yet updated"
    This is a new topic. The original manual has no section on it; related rules are scattered
    through 3.01 (2019), 9.04 (2021), 9.12 (2019) and the old 1.02 (2009). The outline below lists
    what the page should cover. Until it is written, use those sections with care. Where an old
    chapter conflicts with a current one, the current chapter governs.

## What the updated section should cover

**Design for failure, not just the design storm**

- KEEP (from old 1.02 D.2, 2009): rainfall seldom matches the design storm; at critical locations
  give protection beyond the design level. Examples: overland flow between houses and in backyards,
  enclosed sewers where one plugged inlet floods property, lot-scale detention.
- Every practice page should show where water goes when the practice is full, frozen or clogged.
  :material-snowflake: **Winter:** frozen outlets and ice-covered inlets make overflow paths carry
  water at smaller storms; rain on snow and frozen ground can produce large runoff from modest
  rainfall.

**Overflow paths and freeboard**

- One set of overland flow rules, linked from every practice: lowest openings of structures at least
  {{ v('structure_freeboard_100yr_ft') }} above the 100-year water level near practices and overland
  flow paths, and {{ v('structure_freeboard_floodplain_ft') }} in FEMA floodplains or where the watershed
  is over 80 ac (3.01). Easements
  for overland flow paths.
- Detention and storage practices: auxiliary spillway design storm {{ v('aux_spillway_design_storm_yr') }}
  (open contradiction on spillway design storms; the forebay rule in 5.04 differs).

**Beyond the 100-year storm**

- KEEP: 3.01's "review the 500-year overflow path" and "events larger than the 100-year will occur".
- ADD: a stress test: run the 500-year storm (or a future-climate depth once Atlas 15 is adopted)
  and show where water goes, which structures flood, and whether embankments overtop.
  *(proposed addition)*

**Rainfall data: Atlas 14 now, Atlas 15 next**

- The manual's adopted rainfall is NOAA Atlas 14 (see [Iowa design rainfall](../../hydrology/rainfall.md)).
- Atlas 15 will replace Atlas 14 and is expected to include future-climate estimates. Plan the move:
  who decides when the manual adopts it, whether to use current or future estimates, and which pages
  and calculators change (every rainfall depth is stored once, in `data/values/`, so they change
  together).
- Bulletin 71 and TP-40 values found in old chapters are no longer used.

**Downstream and cumulative effects**

- Link [downstream assessment](../../hydrology/downstream-assessment.md): detention timing can raise
  peaks downstream; volume reduction helps.

**Safety**

- Link [safety and access](safety.md) for deep water and fast flow during large storms.

## What the manual says now

- 3.01 (2019): design for the 25-, 50- and 100-year storms (Qf: {{ v('qf_storms_yr') }}), review the
  500-year overflow path, and keep structures {{ v('structure_freeboard_100yr_ft') }} above the 100-year
  level ({{ v('structure_freeboard_floodplain_ft') }} in FEMA floodplains or watersheds over 80 ac).
- 9.04 (2021) and 9.12 (2019): small basins and retrofits pass the 500-year storm without overtopping
  (open contradiction on the spillway design storm).
- Adopted rainfall: NOAA Atlas 14 (central Iowa 100-year, 24-hour: {{ v('rainfall_24hr_100yr_central_in') }}).
- No chapter mentions Atlas 15, climate change or future rainfall.

## Updates needed

- Write the page; it is listed as a design principle but has no source text.
- Committee decisions needed: whether to require a 500-year check on all projects or only on
  detention; how and when to adopt Atlas 15; whether to use a future-climate factor before then.
- Resolve the open contradiction on auxiliary spillway design storms.
- Add a snowmelt and rain-on-frozen-ground note (Iowa's spring floods).

## Related pages

- [Iowa design rainfall](../../hydrology/rainfall.md)
- [Unified Sizing Criteria](../../hydrology/unified-sizing-criteria.md)
- [Downstream hydrologic assessment](../../hydrology/downstream-assessment.md)
- [Embankments and spillways](../../components/embankments.md)
- [Safety and access](safety.md)
- [Winter operations and low-salt design](winter.md)
