---
title: Water quality volume and small storms
description: How to calculate the water quality volume (WQv), the runoff coefficient Rv, the adjusted curve number and the WQv peak flow. Every practice page links here.
---

# Water quality volume and small storms

The water quality volume (WQv) is the runoff a site must capture and treat to protect water quality. It is the
runoff from the {{ v('wq_rainfall_in') }} water quality storm. The method for calculating it is given
here only; practice pages link here.

Use this page to:

- calculate the WQv for a site or the area draining to a practice;
- apply the rule for open space without healthy topsoil;
- find the adjusted curve number and peak flow for the water quality storm, which you need to size diversions,
  swales and bioswales.

The criterion itself, and how to show a site meets it, are on [Unified Sizing Criteria](unified-sizing-criteria.md).
Try the [Site design and BMP calculator](../tools/bmp-calculator.md).

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Design storm** | {{ v('wq_rainfall_in') }} of rain. About {{ v('wq_storm_exceedance_pct') }} of rain events in Iowa are this size or smaller. |
    | **Runoff coefficient** | \( R_v = {{ v('rv_intercept', 'value') }} + {{ v('rv_slope', 'value') }}\, I \), with \( I \) = percent impervious |
    | **Volume** | \( WQv\ (\text{cf}) = 43{,}560 \times P \times R_v \times A / 12 \), with \( A \) in acres |
    | **Unrestored open space** | Open space with less than {{ v('sqr_min_depth_in') }} of topsoil or soil quality restoration counts as {{ v('unrestored_open_space_impervious_pct') }} impervious |
    | **Peak flow** | Use an adjusted curve number for the WQv storm (standard curve numbers underestimate small-storm runoff) |
    | **Units** | Report WQv in cubic feet |
    | **Rev credit** | If a site retains its full [recharge volume (Rev)](unified-sizing-criteria.md#recharge-volume-rev-runoff-reduction), its WQv is met |

!!! tip "Start with the site"

    Restoring soil, keeping existing woods and disconnecting roofs reduce these volumes. In the 10-acre residential
    [example](../site-design/index.md#what-it-adds-up-to), they cut the WQv left for downstream
    practices by 58% and the Rev by 63% ([step by step](../tools/calculator-example.md)). Try your own site in the [Site design and BMP calculator](../tools/bmp-calculator.md).

## The water quality storm

Most rain in Iowa falls in small storms, and those storms produce most of the year's runoff and pollution. The WQv
targets them. Practices sized for the {{ v('wq_rainfall_in') }} storm capture and treat all the runoff from about
{{ v('wq_storm_exceedance_pct') }} of storms and the first, dirtiest part of the runoff from larger storms. Practices
that treat the WQv can typically be expected to reduce total suspended solids (TSS) by about
{{ v('usc_tss_reduction_pct') }}.

The {{ v('wq_rainfall_in') }} depth comes from an analysis of daily rainfall at one gauge (Ames). A statewide
re-analysis with current data is recommended. See the open issues below.

## Calculating the WQv

**Step 1. Percent impervious, \( I \).** Find the impervious share of the site or the area draining to the practice,
written as a percentage (for 73% impervious, \( I = 73 \)).

Open spaces with compacted soil or too little organic matter to grow good vegetation without heavy watering make
runoff even in small storms. So **areas without at least {{ v('sqr_min_depth_in') }} of topsoil or
[soil quality restoration](../site-design/soil-quality-restoration.md) count as {{ v('unrestored_open_space_impervious_pct') }}
impervious**:

\[
I_{effective} = I + U \times \frac{ {{ v('unrestored_open_space_impervious_pct', 'value') }} }{100}
\]

where \( U \) is the open space without the minimum topsoil or restoration, as a percentage of the area. Open space
that does have it counts as pervious. If none of the open space is restored, \( U = 100 - I \).

**Step 2. Runoff coefficient (Schueler's "short-cut method", 1987).**

\[
R_v = {{ v('rv_intercept', 'value') }} + {{ v('rv_slope', 'value') }}\, I
\]

**Step 3. Water quality volume.**

\[
WQv\ (\text{cf}) = \frac{43{,}560 \times P \times R_v \times A}{12}
\]

- \( P \) = {{ v('wq_rainfall_in') }} (water quality storm depth)
- \( A \) = area in acres
- The runoff depth over the area is \( Q_a = P \times R_v \) (watershed-inches).

??? example "Worked examples (3.01)"

    **Example 1.** 1 acre, 73% impervious, open space with at least {{ v('sqr_min_depth_in') }} of topsoil:

    \[R_v = 0.05 + 0.009 \times 73 = 0.7070\]

    \[WQv = \frac{43{,}560 \times 1.25 \times 0.7070 \times 1}{12} = 3{,}208 \text{ cf}\]

    **Example 2.** The same acre, but the open space has less than {{ v('sqr_min_depth_in') }} of topsoil:

    \[I_{effective} = 73 + (100 - 73) \times 0.50 = 86.5\]

    \[R_v = 0.05 + 0.009 \times 86.5 = 0.8285\]

    \[WQv = \frac{43{,}560 \times 1.25 \times 0.8285 \times 1}{12} = 3{,}759 \text{ cf}\]

    Restoring the topsoil cuts the WQv by 551 cf, or 15%.

### Quick reference table

Use this table for preliminary design and for checking plans. Calculate final designs with the equations above,
using the actual post-development conditions.

<span id="table-4-4-1"></span>

| Impervious | Rv | WQv per acre (cf) | Adjusted CN for the WQv storm |
| --- | --- | --- | --- |
| 0% | 0.050 | 227 | 73 |
| 5% | 0.095 | 431 | 77 |
| 10% | 0.140 | 635 | 80 |
| 15% | 0.185 | 839 | 82 |
| 20% | 0.230 | 1,044 | 85 |
| 25% | 0.275 | 1,248 | 86 |
| 30% | 0.320 | 1,452 | 88 |
| 35% | 0.365 | 1,656 | 89 |
| 40% | 0.410 | 1,860 | 90 |
| 45% | 0.455 | 2,065 | 92 |
| 50% | 0.500 | 2,269 | 93 |
| 55% | 0.545 | 2,473 | 93 |
| 60% | 0.590 | 2,677 | 94 |
| 65% | 0.635 | 2,881 | 95 |
| 70% | 0.680 | 3,086 | 96 |
| 75% | 0.725 | 3,290 | 97 |
| 80% | 0.770 | 3,494 | 97 |
| 85% | 0.815 | 3,698 | 98 |
| 90% | 0.860 | 3,902 | 98 |
| 95% | 0.905 | 4,106 | 99 |
| 100% | 0.950 | 4,311 | 99 |

Table 4.4-1. Rv, WQv per acre and adjusted curve number for the {{ v('wq_rainfall_in') }} storm (3.01 Table 3.01-2.2).
"Impervious" is the effective percentage after applying the open-space rule.

!!! warning "Correction"

    3.01 shows "–" for Rv and WQv at 0% impervious. The equation gives Rv = 0.05 and 227 cf per acre, filled in above.
    All other rows check against the equations.

### Credit for runoff reduction

- Volume retained by practices for the [Rev](unified-sizing-criteria.md#recharge-volume-rev-runoff-reduction)
  counts toward the WQv. If the full Rev is retained, the WQv for that area is met.
- Pretreatment practices can earn part of the WQv as credit; see [Pretreatment](../pretreatment/index.md).
- Other credits (soil restoration, trees, natural areas, reuse) are on [Credits for site design](credits.md).

## Adjusted curve number and WQv peak flow

The WQv is a volume, but some designs need a peak flow or a hydrograph for the water quality storm:

- sizing a [flow splitter or diversion](../components/flow-splitters.md) that sends the WQv to an
  [off-line practice](../planning/choosing-practices.md);
- designing [grass swales](../pretreatment/grass-swales.md) and [bioswales](../conveyance/bioswales.md), which must
  pass the WQv peak at a limited velocity.

Standard NRCS curve numbers underestimate runoff volume and peak rate for rain under about
{{ v('usc_nrcs_small_storm_limit_in') }}. Using them can undersize a diversion, so much of the runoff bypasses
treatment, or undersize a swale. Instead, back-calculate a curve number from the WQv runoff depth (Pitt, 1994) and use
it with the TR-55 peak discharge method.

**Step 1. Adjusted curve number.** With \( P \) = {{ v('wq_rainfall_in') }} and \( Q_a = P \times R_v \)
(watershed-inches):

\[
CN = \frac{1000}{10 + 5P + 10Q_a - 10\left(Q_a^2 + 1.25\, Q_a P\right)^{0.5}}
\]

This comes from the NRCS curve number runoff equation (NEH-4; TR-55 Chapter 2). The last column of Table 4.4-1 gives
the result for each impervious percentage.

**Step 2. Time of concentration.** Compute Tc with the TR-55 methods. See [Time of concentration](time-of-concentration.md).

**Step 3. Peak discharge.** Run TR-55 with the adjusted CN, the Tc, the area and the {{ v('wq_rainfall_in') }} rainfall
to get the WQv peak flow. Enter the adjusted CN by hand.

!!! tip "Keep two models"

    The adjusted curve numbers are only for the water quality storm. For the 1-year to 100-year storms, use the
    standard TR-55 curve numbers (or a custom CN for the actual impervious layout). One way: build the watershed model
    with standard curve numbers, save a copy, and enter the adjusted CNs in the copy for the WQv storm only.

??? example "Worked example: WQv peak flow for a 5-acre commercial site (3.02, legacy text)"

    | Input | Value |
    | --- | --- |
    | Area | 5 ac: 1.2 ac flat roof, 3.4 ac parking, 0.4 ac open space |
    | Impervious | (1.2 + 3.4) / 5 = 92% |
    | Time of concentration | 10 min (0.17 hr) |

    \[R_v = 0.05 + 0.009 \times 92 = 0.878 \approx 0.88\]

    \[Q_a = 0.88 \times 1.25 = 1.1 \text{ watershed-inches}\]

    \[WQv = \frac{1.25 \times 0.88 \times 5 \times 43{,}560}{12} = 19{,}965 \text{ cf}\]

    \[CN = \frac{1000}{10 + 5(1.25) + 10(1.1) - 10\left(1.1^2 + 1.25 \times 1.1 \times 1.25\right)^{0.5}} = 98.6 \Rightarrow \text{use } 98\]

    TR-55 with CN 98, Tc 10 min, 5 ac and 1.25 in of rain gives:

    | Result | Value |
    | --- | --- |
    | WQv peak flow | 6.7 cfs |
    | Runoff volume reported by TR-55 | 1.018 watershed-inches (close to the 1.1 from the Rv method) |
    | Unit peak discharge \( q_u \) | 841.6 csm/in |

!!! warning "Correction"

    - 3.02 prints the example WQv as **19,995 ft³**. With Rv = 0.88 it is **19,965 cf** (19,920 cf with Rv = 0.878).
    - 3.02 prints the adjusted CN equation with a misplaced bracket and the exponent shown as "1". The equation above
      is the standard form; it reproduces the 98.6 in the example and the CNs in Table 4.4-1.
    - 3.02 reports WQv in acre-feet. This manual reports it in cubic feet (1 ac-ft = 43,560 cf).

## Winter and the water quality storm

<div class="cr" markdown>

- :material-snowflake: **Winter:** Frozen or saturated ground behaves almost like pavement, so snowmelt and early
  spring rain can make far more runoff from lawns and open space than the WQv method assumes. Practices should pass
  these flows safely through their overflow even if they cannot treat all of them.
- :material-snowflake: **Winter:** WQv practices remove sediment and some nutrients, but not dissolved chloride from
  road and parking lot salt. Reduce salt at the source. See
  [Winter operations and low-salt design](../planning/principles/winter.md).

</div>

## Other small-storm methods (legacy 3.02 material)

3.02 Small Storm Hydrology (old Chapter 3 Section 6, partly updated December 2023) also contains material that the
current sections do not use. It is summarized here so nothing is lost. **It is legacy content and is not part of the
Unified Sizing Criteria.**

- **Channel protection (CPv) release rate method (3.02 §C).** This part was rewritten in 2023 to match 3.01. It is
  the step-by-step method for the allowable CPv release rate (unit peak discharge, ratio of outflow to inflow for a
  24-hour drawdown, storage-to-runoff ratio, orifice size) and the {{ v('min_orifice_in') }} minimum orifice. It now
  lives on [Estimating detention storage](../detention/storage-estimating.md) and
  [Outlet structures](../components/outlets.md); the criterion is on
  [Unified Sizing Criteria](unified-sizing-criteria.md#channel-protection-volume-cpv).
- **Maximized water quality capture volume (WQCV) (3.02 §D to §F).** A capture-volume method from ASCE/WEF (1998),
  Urbonas and others (1990, 1995) and Roesner and others (1991), based on rainfall and runoff studies in Orlando,
  Cincinnati, Denver and six other U.S. cities. It sizes a detention basin at the "knee of the curve" of runoff capture
  efficiency, using a runoff coefficient and a mean storm depth (P6; {{ v('mean_storm_depth_in') }} in 2.02). Its
  3.02 example (a 280-acre area in West Des Moines) gives a much smaller volume than the WQv. The manual never says
  when it may be used instead of the WQv. **Use the WQv.** The committee may drop the WQCV method or keep it as
  background only.
- **Rainfall frequency.** 3.02 compares Ames (90% of daily rainfall at or below 1.25 in) with Cincinnati
  (90% below 0.8 in) and quotes a central Iowa 2-year, 24-hour depth of 2.91 in. That is a Bulletin 71 value; the
  current NOAA Atlas 14 value is {{ v('rainfall_24hr_2yr_central_in') }}. See [Iowa design rainfall](rainfall.md).

## Related pages

- [Unified Sizing Criteria](unified-sizing-criteria.md): all five criteria and how to show compliance
- [Site design and BMP calculator](../tools/bmp-calculator.md)
- [Soil quality restoration](../site-design/soil-quality-restoration.md)
- [Credits for site design](credits.md)
- [Curve number and TR-55](curve-number-tr55.md)
- [Flow splitters and diversions](../components/flow-splitters.md)
- [Iowa design rainfall](rainfall.md)

## References

- Iowa DNR. *Iowa Stormwater Management Manual*, Section 3.01 Unified Sizing Criteria. 2019.
- Iowa DNR. *Iowa Stormwater Management Manual*, Section 3.02 Small Storm Hydrology (partly updated). 2023.
- Pitt, R. *Small Storm Hydrology.* University of Alabama at Birmingham, 1994.
- Schueler, T. *Controlling Urban Runoff: A Practical Manual for Planning and Designing Urban BMPs.* Metropolitan
  Washington Council of Governments, 1987.
- USDA NRCS. *National Engineering Handbook*, Section 4, Hydrology (NEH-4). 1985.
- USDA NRCS. *Urban Hydrology for Small Watersheds* (TR-55). 1986.
- ASCE and WEF. *Urban Runoff Quality Management.* 1998.
- Roesner, L.A., Burgess, E.H., and Aldrich, J.A. "The hydrology of urban runoff quality management." 1991.
- Urbonas, B., Guo, J., and Tucker, L.S. "Optimization of stormwater quality capture volume." 1990.
