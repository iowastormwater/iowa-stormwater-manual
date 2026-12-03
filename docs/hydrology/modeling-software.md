# Modeling software

Most stormwater designs are now modeled in software rather than by hand. This page will say which
programs are acceptable and, more importantly, which settings they must use so results are
consistent across the state. Designers use it to set up models; reviewers use it as a checklist.

!!! warning "Not yet updated"
    This is a new topic. The original manual has no section on it; scattered statements are in 3.01
    (2019), 9.03 (2019) and the old hydrology text (re-issued 2023), which still describes WinTR-55
    version 1.0.08 (2004) with TP-40 rainfall. The outline below lists what the page should cover.
    Where an old chapter conflicts with a current one, the current chapter governs.

## What the updated section should cover

**Acceptable software** (software-neutral)

- Any program that runs the NRCS (TR-20/TR-55) methods or an accepted equivalent: WinTR-55,
  WinTR-20, HEC-HMS, EPA SWMM, and commercial packages built on them. KEEP 3.01's statement that any
  such software may be used.
- When each fits: WinTR-55 for simple sites within its limits; WinTR-20 or HEC-HMS for larger or
  multi-pond systems; SWMM or HEC-HMS for continuous simulation, systems over 1 square mile and
  regional detention; 2-D models for complex overland flow. *(proposed addition)*

**Required settings** (one table that every model must follow)

| Setting | Requirement | Source |
| --- | --- | --- |
| Rainfall depths | NOAA Atlas 14 from [Iowa design rainfall](rainfall.md) (not TP-40 or Bulletin 71) | Lead's rule; 2.02 |
| Rainfall distribution | To be decided: NRCS Type II or the Atlas-14-based NRCS distribution (open issue) | 2.02; 2.05 |
| Hydrograph time step | {{ v('time_step_small_min') }} for subareas under 10 ac; {{ v('time_step_large_min') }} otherwise | 3.01; 9.03 |
| Minimum Tc | {{ v('tc_min_min') }} (open issue) | [Time of concentration](time-of-concentration.md) |
| Unit hydrograph peak rate factor | {{ v('peak_rate_factor') }} (proposed) | 2.06 |
| Initial abstraction | {{ v('ia_ratio', 'value') }} S | 2.05 |
| Natural condition | Meadow in good condition, CN cap per the [Unified Sizing Criteria](unified-sizing-criteria.md) | 3.01 |
| Stage-storage interval | {{ v('stage_storage_interval_ft') }} | 9.03 |
| Water quality storm | Do not model the {{ v('wq_rainfall_in') }} storm with the standard CN; use the adjusted CN | [Water quality volume](water-quality-volume.md) |

**Routing**

- Link [storage routing](../components/storage-routing.md) and [channel routing](../components/channel-routing.md).
  The [downstream assessment](downstream-assessment.md) uses the same models.

**Credits in models**

- How to enter site design credits (SQR curve numbers, disconnection, preserved areas, tree credits)
  and volume-reduction practices in each program, so credits computed on the [credits](credits.md)
  page carry into the detention model. *(proposed addition)*

**What to submit**

- Model files and a summary: version, settings table filled in, subarea map, input tables, results
  for each design storm. Link the [stormwater management plan](../plans/stormwater-management-plan.md).

**Winter** :material-snowflake:

- Event models do not represent snowmelt or frozen ground. Name the programs that can (continuous
  SWMM or HEC-HMS with snowmelt) and when the extra effort is worth it. *(proposed addition)*

**Keeping current**

- List current versions with a "last checked" date; software changes faster than the manual.

## What the manual says now

- 3.01 (2019): any software that runs the TR-20/TR-55 methods may be used; hydrographs for subareas
  under 10 acres need a 1-minute time step (open contradiction with other time-step guidance).
- Old 2.05 (re-issued 2023): describes WinTR-55 version 1.0.08 (2004) with TP-40 (1961) default
  rainfall; replaced by the adopted NOAA Atlas 14 depths.
- Old 2.02: continuous simulation (SWMM5, HEC-HMS) is recommended for systems over 1 square mile and
  regional detention.
- Old 9.07: names HEC-1 and TR-20, which are superseded.

## Updates needed

- Write the page; no source text exists.
- Committee decisions: rainfall distribution; minimum Tc; time step (open issues).
- Check current NRCS releases of WinTR-55 and WinTR-20 and how they load Atlas 14 depths and
  distributions (confirm with NRCS Iowa).

## Related pages

- [Curve number and TR-55](curve-number-tr55.md)
- [Runoff hydrographs](hydrographs.md)
- [Iowa design rainfall](rainfall.md)
- [Storage routing](../components/storage-routing.md)
- [Downstream hydrologic assessment](downstream-assessment.md)
