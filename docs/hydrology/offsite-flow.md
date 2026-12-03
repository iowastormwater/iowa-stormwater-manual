---
title: Off-site flow
description: How to size stormwater practices that receive runoff from areas upstream of the site (Scenarios A, B and C), with a worked example.
---

# Off-site flow

Runoff often enters a site from land upstream. Sometimes that runoff has already been treated; often it has not.
Site-scale practices have usually not been required to manage off-site runoff. But how that runoff is routed through
or around a site's practices changes how well they work. A practice that ignores it may be too small to treat the
site's own runoff or to meet its release rates.

This page explains the choices and how to set allowable release rates in each case. It is for designers and
reviewers of sites with run-on from upstream. The criteria themselves are on
[Unified Sizing Criteria](unified-sizing-criteria.md); direct discharge and multiple discharge points are under
[Special cases](unified-sizing-criteria.md#special-cases) there.

!!! abstract "At a glance"

    | Upstream area | Rev and WQv | CPv allowable release | Qp and Qf allowable release |
    | --- | --- | --- | --- |
    | **A.** Developed, already managed to the USC | Size for the site only | Adjusted volume: upstream **natural** + site **proposed** | **Natural** rate for the whole watershed at the practice |
    | **B.** Developed, not managed | Size for site **and** upstream (strongly recommended), or treat site runoff before it mixes | Whole watershed (site + upstream), at least {{ v('cpv_drawdown_min_hr') }} drawdown (strongly recommended) | Upstream **existing** + site **natural** |
    | **C.** Undeveloped (often cropland) | Do not route upstream runoff through WQ practices <span class="em em-advisory">Advisory</span> | Check two cases. **Future:** as Scenario A. **Current:** upstream **existing** + site **natural** | **Future:** natural rate, whole watershed. **Current:** upstream **existing** + site **natural** |

## First choice: route off-site runoff around the practices

Where possible, carry off-site runoff through or around the site so it bypasses the site's practices. Use a swale,
pipe or other conveyance to an outlet point of the project. For example, where a concentrated flow path crosses the
site, keep it in a swale with a buffer and place the site's practices outside the buffer on either side.

<figure markdown>
  ![Plan view: a stream in a green buffer runs diagonally across a tan development site, under a road. Two small practices sit beside the buffer, one on each side, receiving runoff from the site but not from the stream.](../assets/images/hydrology/offsite-flow/bmps-offline-from-drainageway.png){ loading=lazy }
  <figcaption>Figure 4.11-1. Practices placed off-line from the main drainageway, which carries upstream flow through the site.</figcaption>
</figure>

If that is not practical, size the site's practices for the off-site runoff using the scenario that fits. In every
scenario, runoff from upstream properties should be able to pass through the site's practices at the rate it enters
the site. Reducing upstream flow below that rate (for example, the whole-watershed rates and sizing below) is strongly
recommended, not required.

## Scenario A: upstream area developed and already managed

The upstream area drains through practices that fully meet the Unified Sizing Criteria.

- **Rev and WQv:** size site practices for the area inside the project limits only. If the upstream practices are
  sized properly, little surface runoff should come from upstream in these storms.
- **CPv:** use the CPv method (see [Estimating detention storage](../detention/storage-estimating.md)) with an
  **adjusted flow volume** to find the unit peak discharge \( q_u \) used to read the outflow-to-inflow ratio. The
  adjusted volume is the hydrograph for the **upstream** area in **natural** conditions plus the hydrograph for the
  **site** area draining directly to the practice in **proposed** conditions.
- **Qp and Qf:** base the release rate on the locally adopted criteria for the **entire watershed** at the practice
  (normally the natural-condition rate for the whole watershed). No off-site data are needed.
- Route the storms through the design to confirm it meets the release rates and other practice limits, such as
  maximum high-water depths.

## Scenario B: upstream area developed but not managed

The upstream area does not drain through practices that fully meet the Unified Sizing Criteria.

- **Rev and WQv:** sizing site practices for the site **and** the unmanaged upstream area is strongly recommended. If they are not enlarged,
  they will fill and overflow in storms smaller than the WQv storm, and untreated water will leave the site.
  Alternatively, design practices that treat the site's runoff before it mixes with upstream flow.
- **CPv:** computing the allowable outflow for the **entire watershed** (site plus upstream), based on a drawdown of
  at least {{ v('cpv_drawdown_min_hr') }}, is strongly recommended. This needs more storage than a practice sized for the site alone; without it,
  outflow would be too high.
- **Qp and Qf:** base the release rate on the locally adopted criteria for the site area the practice serves. Add the
  site's **natural** hydrographs to the upstream area's **existing** hydrographs to get the allowable rates.
- Route the storms through the design to confirm release rates and other practice limits.

## Scenario C: upstream area undeveloped

The upstream area is not yet developed (often row crops).

- **Rev and WQv:** do not route runoff from undeveloped areas through practices designed for these storms. Sediment
  from cropland, and later from construction sites, can ruin them. Design practices that treat the site's runoff
  before it mixes with upstream flow. <span class="em em-advisory">Advisory</span>
- **CPv and larger storms:** analyze two cases.
    - **Future condition:** practices have been built to manage the upstream area once it develops.
    - **Current condition:** nothing manages the upstream area, which has the land uses that exist at the time of
      design.

| | Future condition | Current condition |
| --- | --- | --- |
| **CPv** | Extended detention with at least {{ v('cpv_drawdown_min_hr') }} drawdown. Use the CPv method with an adjusted flow volume (upstream **natural** + site **proposed**), as in Scenario A. | Allowable rate = upstream **existing** hydrograph + site **natural** hydrograph. |
| **Qp and Qf** | Locally adopted criteria for the **entire watershed** at the practice: normally the same-storm natural rate for the whole watershed (some jurisdictions also cap it at the existing 5-year rate). | Locally adopted criteria for the site area served: upstream **existing** hydrograph + site **natural** hydrograph. |

The multi-stage outlet designed for the future condition restricts flow more, so in the current condition water may
flow over the auxiliary spillway in larger storms. Set the auxiliary spillway length and elevation to keep releases
below the allowable rates, and check freeboard between the 100-year high water and the top of the dam (at least
{{ v('dam_freeboard_ft') }}). See [Embankments, spillways and dam safety](../components/embankments.md).

### Design procedure for Scenario C

**Step 1. Preliminary design of the future upstream basin.**

1. Build a TR-55 model of the upstream, off-site watershed to get the data needed to estimate storage.
2. Find the allowable release rates for the future upstream basin and estimate the storage it needs (see
   [Estimating detention storage](../detention/storage-estimating.md)).
3. Make a preliminary basin design that meets them. A future basin will not match it exactly, but a design that
   meets the release rates should approximate its performance.

**Step 2. Preliminary design of the site basin.**

1. Build TR-55 models for:
    - natural and existing conditions for the **entire watershed** at the proposed basin;
    - proposed conditions for the **site area** draining directly to the basin.
2. Add the outflow from the **upstream basin** (Step 1) to the **site area** proposed flows to get the projected
   **future** inflow to the basin.
3. Find the allowable release rates for the site basin and estimate its storage.
4. Make a preliminary design of the site basin that meets them.

**Step 3. Recheck the site basin for current conditions.**

1. Recalculate the allowable outflow: **upstream existing** hydrograph + **site natural** hydrograph.
2. Calculate the inflow: **upstream existing** hydrograph + **site proposed** hydrograph.
3. Route the combined inflow through the basin and compare outflows with the allowable rates. Adjust the design as
   needed.

Show the scenario used, and how off-site flows adjust the allowable release rate, in the release rate summary of the
[stormwater management plan](../plans/stormwater-management-plan.md) (with the upstream off-site conditions and
hydrologic summary tables).

??? example "Worked example: Scenario C, central Iowa (3.01)"

    **Setting.** Central Iowa (NOAA Atlas 14, Region 5). The local jurisdiction requires extended detention of the CPv
    storm, and recommends release rates for larger storms no greater than the natural rate for the same storm **or** the existing
    5-year rate. An 80-acre site receives runoff from 80 acres of cropland upstream. All soils are HSG B.

    | Area | Land use | Area | Impervious | Soil quality restoration | CN | Tc |
    | --- | --- | --- | --- | --- | --- | --- |
    | Upstream 1 (future) | Mixed single-family, multifamily and commercial | 40 ac | 65% | Yes | 85 | 17.0 min |
    | Upstream 2 (future) | Mostly single-family, some townhomes | 40 ac | 45% | Yes | 78 | 17.0 min |
    | Upstream 1 + 2 (existing) | Row crop, good condition | 80 ac | 0% | n/a | 74 | 31.9 min |
    | Upstream 1 + 2 (natural) | Meadow, good condition | 80 ac | 0% | n/a | 58 | 97.4 min |
    | Site (proposed) | Mixed uses | 80 ac | 65% | Yes | 85 | 21.8 min |
    | Site (existing) | Row crop, good condition | 80 ac | 0% | n/a | 74 | 31.9 min |
    | Site (natural) | Meadow, good condition | 80 ac | 0% | n/a | 58 | 97.4 min |
    | Upstream + site (natural) | Meadow, good condition | 160 ac | 0% | n/a | 58 | 128.6 min |

    Runoff from upstream areas 1 and 2 joins before entering the site.

    **Step 1. Future upstream basin.**

    | Storm | Rainfall (in) | Natural peak (cfs) | Existing peak (cfs) | Future developed peak (cfs) | Future developed volume (cf) |
    | --- | --- | --- | --- | --- | --- |
    | 1-year | 2.67 | 2.5 | 44 | 106 | 318,000 |
    | 2-year | 3.08 | 5.2 | 62 | 137 | 408,000 |
    | 5-year | 3.81 | 12 | 99 | 194 | 598,000 |
    | 10-year | 4.46 | 21 | 134 | 248 | 737,000 |
    | 25-year | 5.44 | 38 | 190 | 330 | 986,000 |
    | 50-year | 6.26 | 54 | 239 | 399 | 1,200,000 |
    | 100-year | 7.12 | 73 | 292 | 472 | 1,428,000 |

    For the 1-year (CPv) to 10-year storms the natural peak is below the existing 5-year peak (99 cfs), so the
    natural rate governs. The CPv allowable rate (2.1 cfs) comes from the CPv extended detention method, not from the
    natural peak.

    | Storm | Allowable outflow \( q_o \) (cfs) | Inflow \( q_i \) (cfs) | \( q_o/q_i \) | \( V_s/V_r \) | Runoff \( V_r \) (cf) | Storage \( V_s \) (cf) | \( V_s \times \) {{ v('detention_storage_fs', 'value') }} (cf) |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | 1 | 2.1 | 106 | 0.02 | 0.655 | 318,000 | 208,306 | 239,600 |
    | 2 | 5.2 | 137 | 0.04 | 0.631 | 408,000 | 257,465 | 296,100 |
    | 5 | 12 | 194 | 0.06 | 0.601 | 598,000 | 359,177 | 413,100 |
    | 10 | 21 | 248 | 0.08 | 0.573 | 737,000 | 422,435 | 485,800 |
    | 25 | 38 | 330 | 0.12 | 0.539 | 986,000 | 531,308 | 611,000 |
    | 50 | 54 | 399 | 0.14 | 0.518 | 1,200,000 | 621,015 | 714,200 |
    | 100 | 73 | 472 | 0.15 | 0.498 | 1,428,000 | 711,271 | 818,000 |

    The preliminary upstream basin (a wet pond or wetland, normal pool at elevation 100) has a dam crest at 107. Its
    outlet: an 8-in orifice at 100.00 (stage 1, CPv), a 4-ft rectangular weir at 102.00 (stage 2), a 4-ft weir at
    103.75 (stage 3), an 8-ft weir at 104.50 (stage 4), all in a 4 ft × 4 ft intake draining to a 33-in culvert, plus
    a 30-ft broad-crested auxiliary spillway at 105.50. Weir coefficients: {{ v('weir_c_rectangular', 'value') }}
    rectangular, {{ v('weir_c_broad_crested', 'value') }} broad-crested.

    | Storm | Allowed (cfs) | Outflow (cfs) | High water (ft) | Storage above pool (cf) |
    | --- | --- | --- | --- | --- |
    | 1-year (CPv) | 2.1 | 2.1 | 101.93 | 232,000 |
    | 2-year | 5.2 | 4.1 | 102.26 | 279,000 |
    | 5-year | 12 | 11 | 102.72 | 348,000 |
    | 10-year | 21 | 19 | 103.15 | 420,000 |
    | 25-year | 38 | 35 | 103.79 | 546,000 |
    | 50-year | 54 | 53 | 104.26 | 653,000 |
    | 100-year | 73 | 69 | 104.73 | 771,000 |

    **Step 2. Site basin, future conditions.**

    | Storm | Rainfall (in) | Natural peak, 160 ac (cfs) | Existing peak, 160 ac (cfs) | Future inflow peak (cfs) ¹ | Future inflow volume (cf) | Adjusted volume for estimating (cf) ² |
    | --- | --- | --- | --- | --- | --- | --- |
    | 1 | 2.67 | 4.3 | 72 | 118 | 614,000 | 456,000 |
    | 2 | 3.08 | 8.9 | 103 | 149 | 788,000 | 572,000 |
    | 5 | 3.81 | 21 | 163 | 206 | 1,138,000 | 840,000 |
    | 10 | 4.46 | 35 | 222 | 258 | 1,464,000 | 1,100,000 |
    | 25 | 5.44 | 62 | 315 | 347 | 1,974,000 | 1,520,000 |
    | 50 | 6.26 | 88 | 397 | 423 | 2,413,000 | 1,900,000 |
    | 100 | 7.12 | 118 | 484 | 505 | 2,880,000 | 2,300,000 |

    1. Site area (80 ac) runoff plus projected outflow from the upstream basin.
    2. Upstream **natural** hydrograph plus site **proposed** hydrograph. Using the total future inflow volume in the
       estimate could overestimate storage because of the upstream basin's detention. Because the upstream basin also
       makes the estimate less accurate, expect more iterations than usual to refine the stage-storage-discharge
       relationship.

    Again the natural rate is below the existing 5-year rate (163 cfs) for all storms, so it governs. The estimated
    storage (\( V_s \times \) {{ v('detention_storage_fs', 'value') }}) ranges from 343,500 cf (CPv, allowable 2.4 cfs)
    to 1,132,400 cf (100-year, 118 cfs).

    The preliminary site basin (normal pool 100, dam crest 107) has an 8-in orifice at 100.00, a 6-ft weir at 102.50,
    a 6-ft weir at 103.75 and a 12-ft weir at 104.50 in a 6 ft × 6 ft intake draining to a 36-in pipe, and a 30-ft
    broad-crested auxiliary spillway at 105.50.

    **Step 3. Recheck for current conditions, and compare.**

    | Storm | Current inflow (cfs) | Current allowed (cfs) | Current outflow (cfs) | Current high water (ft) | Future inflow (cfs) | Future allowed (cfs) | Future outflow (cfs) | Future high water (ft) |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | 1-year (CPv) | 153 | 44 | 3.7 | 102.64 | 118 | 2.4 | 2.3 | 102.23 |
    | 2-year | 200 | 63 | 8.8 | 102.95 | 149 | 8.9 | 5.3 | 102.76 |
    | 5-year | 290 | 102 | 25 | 103.56 | 206 | 21 | 14 | 103.19 |
    | 10-year | 373 | 140 | 54 | 104.21 | 258 | 35 | 26 | 103.61 |
    | 25-year | 502 | 203 | 108 | 105.28 | 347 | 62 | 54 | 104.20 |
    | 50-year | 612 | 258 | 202 | 106.00 | 423 | 88 | 84 | 104.74 |
    | 100-year | 729 | 319 | 319 | 106.63 | 505 | 118 | 118 | 105.39 |

    The first routing met every release rate except the 100-year storm, which overtopped the dam in the current
    condition. The auxiliary spillway was changed to **40 ft long at elevation 105.00** (from 30 ft at 105.50). The dam
    crest may need to be raised above 107.00 to keep at least {{ v('dam_freeboard_ft') }} of freeboard above the
    100-year high water (106.63).

    In the long term the basin will not overtop the auxiliary spillway in the 100-year storm. But until the upstream
    area develops, the outlet cannot pass all the undetained off-site flow, so the auxiliary spillway will flow in
    storms approaching the 25-year. High water in the current condition may slightly exceed the depth guidelines, but
    not enough to cause significant maintenance problems.

!!! warning "Correction"

    - 3.01 Table 3.01-15 (current vs future) lists the future 50-year outflow as **54 cfs**. The future-conditions
      performance table (3.01 Table 3.01-6-12) gives **84 cfs**, which fits the 88 cfs allowed rate. The table above
      uses 84 cfs.
    - 3.01 Table 3.01-6-3 lists the upstream natural 1-year peak as 2.5 cfs, while the allowable CPv outflow in Table
      3.01-6-4 is 2.1 cfs. Both are right: the CPv rate comes from the extended detention method, not the natural
      peak. The note above the table says so.
    - 3.01 labels a volume column "(cfs)"; volumes are in cubic feet. Scenario C Step 2B says "allowable release rates
      for **future** basin" where it means the **site** basin.

## How 1.05 summarizes the scenarios

1.05 (Stormwater Management Plan) lists the hydrographs to combine for each scenario. They agree with 3.01:

| Scenario | CPv | Qp and Qf |
| --- | --- | --- |
| A | Upstream **natural** volume + site **developed** volume; developed peak rate for the entire watershed | **Natural** rate for the entire watershed (no off-site data needed) |
| B | Upstream **existing** rate and volume + site **developed** rate and volume; developed peak rate for the entire watershed | Upstream **existing** rate + site **natural** rate |
| C, current | Upstream **existing** rate + site **natural** rate | Upstream **existing** rate + site **natural** rate |
| C, future | Upstream **natural** volume + site **developed** volume; developed peak rate for the entire watershed | **Natural** rate for the entire watershed (no off-site data needed) |

Some jurisdictions also require larger-storm releases to stay below the existing 5-year rate. Check the local
ordinance. Upstream characteristics may change over time; where they will, look at both existing and future
conditions.

- :material-snowflake: **Winter:** Cropland upstream (Scenario C) can send large volumes of sediment-laden snowmelt
  over frozen ground in early spring. Keep this flow away from site water quality practices, and make sure the bypass
  swale or pipe is sized and not blocked by snow or ice. *(proposed addition)*

## Related pages

- [Unified Sizing Criteria](unified-sizing-criteria.md)
- [Estimating detention storage](../detention/storage-estimating.md)
- [Storage routing](../components/storage-routing.md)
- [Outlet structures](../components/outlets.md)
- [Stormwater management plan](../plans/stormwater-management-plan.md)
- [Downstream hydrologic assessment](downstream-assessment.md)

## References

- Iowa DNR. *Iowa Stormwater Management Manual*, Section 3.01 Unified Sizing Criteria, 3.01-5.C and 3.01-6. 2019.
- Iowa DNR. *Iowa Stormwater Management Manual*, Section 1.05 Stormwater Management Plan, Part III.G. 2020.
