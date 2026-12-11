# Modeling software

!!! info "Retired page"
    Retired from the menu on 2026-12-11. Its content now lives on [Choosing a hydrology method and software](../../hydrology/index.md). Kept here for the committee's review; it can be restored.
    See [Structure changes](../../review/structure-changes.md).

Most stormwater designs are now modeled in software rather than by hand. This page will list the
acceptable programs and the settings they must use, so results are consistent across the
state. Designers use it to set up models; reviewers use it as a checklist.

!!! warning "Not yet updated"
    This is a new section. The proposed outline below shows what it will cover. Scattered statements
    are now in 3.01 (2019), 9.03 (2019) and the old hydrology text (re-issued 2023). Where an old
    chapter conflicts with a current one, the current chapter governs.

## Proposed outline

1. **Acceptable software**: any program that runs the NRCS methods or an accepted equivalent,
   software-neutral.
2. **Which program fits which job**: simple sites, multi-pond systems, continuous simulation and 2-D
   overland flow.
3. **Required settings**: one table every model must follow.
4. **Routing**: links to storage and channel routing and the downstream assessment.
5. **Credits in models**: how to enter site design credits so they carry into the detention model.
6. **What to submit**: model files and a filled-in settings summary.
7. **Snowmelt and frozen ground**: which programs can model them, and when it is worth the effort.
8. **Keeping current**: current versions with a "last checked" date.

## Values in use

| Setting | Requirement | Source |
| --- | --- | --- |
| Rainfall depths | NOAA Atlas 14 from [Iowa design rainfall](../../hydrology/rainfall.md) (not TP-40 or Bulletin 71) | Lead's rule; 2.02 |
| Rainfall distribution | To be decided: NRCS Type II or the Atlas-14-based NRCS distribution (open issue) | 2.02; 2.05 |
| Hydrograph time step | {{ v('time_step_small_min') }} for subareas under 10 ac; {{ v('time_step_large_min') }} otherwise | 3.01; 9.03 |
| Minimum Tc | {{ v('tc_min_min') }} (open issue) | [Time of concentration](../../hydrology/time-of-concentration.md) |
| Unit hydrograph peak rate factor | {{ v('peak_rate_factor') }} (proposed) | 2.06 |
| Initial abstraction | {{ v('ia_ratio', 'value') }} S | 2.05 |
| Natural condition | Meadow in good condition, CN cap per the [Unified Sizing Criteria](../../hydrology/unified-sizing-criteria.md) | 3.01 |
| Stage-storage interval | {{ v('stage_storage_interval_ft') }} | 9.03 |
| Water quality storm | Do not model the {{ v('wq_rainfall_in') }} storm with the standard CN; use the adjusted CN | [Water quality volume](../../hydrology/water-quality-volume.md) |

## How models build a hydrograph

<div class="cr" markdown>

*Carried over from 2.06 (legacy) for committee review. The hand methods in 2.06 (the TR-55 tabular method, its
worksheets and example) are not carried forward; use software.*

A hydrograph shows how runoff rises and falls during a storm. Detention, channel protection and downstream checks
need the whole hydrograph, not only the peak. Programs that use the NRCS method build it from a **unit hydrograph**:
the runoff from 1 in of excess rain spread evenly over the subarea in one time step. The program finds the excess
rain in each time step with the [curve number method](../../hydrology/curve-number-tr55.md), scales the unit hydrograph by it, lags
each piece by its time step, and adds the pieces together.

The NRCS unit hydrograph peak is

\[ q_p = \frac{K\,A\,Q}{t_p}, \qquad t_p = \frac{D}{2} + 0.6\,T_c \]

where \(q_p\) is the peak (cfs), \(K\) the peak rate factor ({{ v('peak_rate_factor', 'value') }} for Iowa,
proposed), \(A\) the area (sq mi), \(Q\) the excess rain (1 in), \(t_p\) the time to peak (hr), \(D\) the
time step (hr) and \(T_c\) the [time of concentration](../../hydrology/time-of-concentration.md) (hr). The lag, about
\(0.6\,T_c\), is the time from the center of the excess rain to the peak. The triangular form of the unit
hydrograph has a base of \(8/3\) times the time to peak; 2.06 prints "3/8" (C-078).

Checks for reviewers:

- The time step meets the table above. 2.06 also gives a ratio of time step to time to peak of
  {{ v('uh_dt_tp_ratio') }} as a check.
- The peak rate factor is left at {{ v('peak_rate_factor', 'value') }} unless the jurisdiction approves another
  value.
- Subareas are small enough that one Tc describes each of them, and the routing between them is shown (storage
  routing for basins; [channel routing](../../hydrology/downstream-assessment.md#channel-routing) for long reaches).

</div>

## What the current text says

- 3.01 (2019): any software that runs the TR-20/TR-55 methods may be used. Subareas under 10 acres
  need a 1-minute time step (open contradiction with other time-step guidance).
- Old 2.05 (re-issued 2023) describes WinTR-55 version 1.0.08 (2004) with TP-40 (1961) rainfall;
  replaced by NOAA Atlas 14.
- Old 2.02: continuous simulation (SWMM5, HEC-HMS) is recommended for systems over
  {{ v('continuous_sim_area_sqmi') }} and regional detention.
- Old 9.06 (channel routing, re-issued 2023): WinTR-20 and HEC-HMS route flows through channel reaches with the
  Muskingum-Cunge method. The method is summarized, with corrected equations, on
  [Downstream hydrologic assessment](../../hydrology/downstream-assessment.md#channel-routing).
- Old 9.07 names HEC-1 and TR-20, which are superseded.

## Main updates needed

- Write the page; no source text exists.
- Committee decisions: rainfall distribution, minimum Tc and time step (open issues).
- Check current NRCS releases of WinTR-55 and WinTR-20 and how they load Atlas 14 depths and
  distributions (confirm with NRCS Iowa).

??? info "Detailed notes for the writers"
    <div class="cr" markdown>

    **Which program fits**

    - WinTR-55 for simple sites within its limits; WinTR-20 or HEC-HMS for larger or multi-pond
      systems; SWMM or HEC-HMS for continuous simulation, systems over 1 square mile and regional
      detention; 2-D models for complex overland flow. Include commercial packages built on these.

    </div>

    **Routing**

    - Link [storage routing](../../components/storage-routing.md),
      [channel routing](../../hydrology/downstream-assessment.md#channel-routing) and the
      [downstream assessment](../../hydrology/downstream-assessment.md), which uses the same models.

    <div class="cr" markdown>

    **Credits in models**

    - How to enter SQR curve numbers, disconnection, preserved areas, tree credits and
      volume-reduction practices in each program, so credits from the [credits](../../hydrology/credits.md) page carry
      into the detention model.

    </div>

    **Submittals**

    - Version, settings table, subarea map, input tables, results for each design storm. Link the
      [stormwater management plan](../../plans/stormwater-management-plan.md).

    <span class="cr">**Winter** :material-snowflake:</span>

    - Event models do not represent snowmelt or frozen ground. Continuous SWMM or HEC-HMS with
      snowmelt can.

## Related pages

- [Curve number and TR-55](../../hydrology/curve-number-tr55.md)
- [Iowa design rainfall](../../hydrology/rainfall.md)
- [Storage routing](../../components/storage-routing.md)
- [Downstream hydrologic assessment](../../hydrology/downstream-assessment.md)
