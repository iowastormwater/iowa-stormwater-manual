---
title: Estimating detention storage
description: A quick, early estimate of how much detention storage a site needs, so enough land is set aside before the site plan is fixed.
---

# Estimating detention storage

Use this quick method before the site plan is fixed. It estimates how much storage a detention practice needs to
cut outflow to the allowable rates, and how much land to set aside for it at a reasonable depth.

**Do this early.** Many practices have been proposed that could not meet the
[Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) because too little space was set aside. Others
were built with steeper side slopes or deeper ponding to squeeze them in. That makes vegetation harder to establish
and maintain, makes the practice less suitable for public access, and wastes the chance to make it an amenity. An
early estimate starts site selection with a better idea of the area needed and can avoid costly redesign later.

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Purpose** | Preliminary storage volume for each design storm, to reserve land. Not the final design volume. |
    | **Inputs** | For each storm: allowable release rate (qo), proposed peak inflow (qi) and proposed runoff volume (Vr). |
    | **Method** | Storage-to-runoff ratio from the outflow-to-inflow ratio (TR-55 Type II curve), then add a safety factor of {{ v('detention_storage_fs') }}. |
    | **Next step** | Grade the basin, build the stage-storage table, and route the storms: [Storage routing](../components/storage-routing.md). |
    | **Compliance** | Is judged on the final design meeting the release rates, not on providing a set volume. |

## What you need

The method needs three things for each storm: the **allowable release rate** from the practice, the **peak inflow
rate** to it, and the **runoff volume** to it. With these, the estimate is a few lines in a spreadsheet.

### Storms to study

To check the whole range of criteria, calculate flows for:

- the channel protection storm (CPv, {{ v('cpv_storm_return_yr') }});
- the overbank storms, {{ v('qp_storms_yr') }};
- the extreme storms, {{ v('qf_storms_yr') }}.

### Allowable release rate

This is simplest when the practice manages the whole area that drains to it.

- **CPv:** the rate that gives extended detention of the CPv over at least {{ v('cpv_drawdown_min_hr') }}. Use the
  procedure on [Water quality volume and small storms](../hydrology/water-quality-volume.md).
- **All larger storms:** {{ v('release_rate_basis') }}.
    - The natural condition is meadow in good condition, on the site's soils, with the natural time of concentration.
    - The existing condition is the site as it is at the time of design. The local jurisdiction may waive the
      existing-condition check.

Rates and volumes are usually calculated with TR-55; see [Curve number and TR-55](../hydrology/curve-number-tr55.md)
and [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).

If the practice does not have to meet the criteria for all the land draining to it (for example, runoff also comes
from an undeveloped neighbor or from an older development built without enough detention), the allowable rate is
harder to set. See [Off-site flow](../hydrology/offsite-flow.md). The local jurisdiction may also set standards for
such areas.

### Inflow rates and volumes

Calculate the peak inflow and runoff volume for each storm for the **fully developed** watershed the practice will
serve. See [How models build a hydrograph](../hydrology/index.md#how-models-build-a-hydrograph) and [Storage routing](../components/storage-routing.md).
Special cases may need more analysis; see [Off-site flow](../hydrology/offsite-flow.md).

## Procedure

The estimate uses the same method as the CPv storage estimate on
[Water quality volume and small storms](../hydrology/water-quality-volume.md). It gives a close approximation of the
volume needed to meet the release rates the local jurisdiction applies, and so of the area to set aside. Plan the
rest of the site around that area.

1. **Curve numbers and times of concentration.** For each watershed or sub-watershed draining to the practice,
    calculate the NRCS curve number (CN) and time of concentration (Tc) for three conditions: natural, existing and
    proposed. In urban areas, base the CN on the actual impervious cover and open-space condition, not on a table
    value for a typical land use. See [Curve number and TR-55](../hydrology/curve-number-tr55.md) and
    [Time of concentration](../hydrology/time-of-concentration.md). If the WQv storm is modeled, use the adjusted CN
    on [Water quality volume and small storms](../hydrology/water-quality-volume.md).
2. **Rainfall.** Use the rainfall depths for the climate section of Iowa the site is in. See
    [Iowa design rainfall](../hydrology/rainfall.md).
3. **Model.** Build TR-55 models for natural, existing and proposed conditions. Use a time step of
    {{ v('time_step_small_min') }} where possible. For each storm, record the **peak flow (cfs)** and **total runoff
    volume (cf)** of the hydrograph entering the practice. Software may report volume in watershed-inches, acre-feet
    or cubic feet; convert as needed.

    !!! info "Time step"

        Most software running TR-55 methods can use this time step. The original WinTR-20 and WinTR-55 programs are
        limited to {{ v('db_wintr_step_min') }}. Do not use such software for watersheds under
        {{ v('db_coarse_step_min_area_ac') }}: the true peak can fall between time steps, so the peak flow is
        underestimated. See [Choosing a hydrology method and software](../hydrology/index.md#values-in-use).

    The natural condition sets the allowable release rate; the existing condition sets it in some cases; the proposed
    condition gives the inflow.
4. **Allowable release rate.** Set qo for each storm, as described [above](#allowable-release-rate).
5. **Storage ratio.** For each storm, find the ratio of storage volume to runoff volume:

    \[\frac{V_s}{V_r} = {{ v('db_vsvr_a', 'value') }} - {{ v('db_vsvr_b', 'value') }}\left(\frac{q_o}{q_i}\right) + {{ v('db_vsvr_c', 'value') }}\left(\frac{q_o}{q_i}\right)^2 - {{ v('db_vsvr_d', 'value') }}\left(\frac{q_o}{q_i}\right)^3\]

    where \(q_o\) is the allowable release rate (cfs), \(q_i\) is the proposed peak inflow (cfs), \(V_s\) is the
    storage volume needed (cf) and \(V_r\) is the proposed runoff volume (cf). The curve is for the NRCS Type II
    rainfall distribution used in this manual.
6. **Storage volume.** Multiply: \(V_s = (V_s/V_r) \times V_r\). Then multiply by the safety factor,
    {{ v('detention_storage_fs') }}. Extended detention of the CPv can raise the storage needed for larger storms
    slightly in final design, and experience shows this method tends to give results a little under the final
    routed volumes. The factor brings the estimate closer and leaves room in the site plan.

!!! info "Safety factor"

    9.02 says to add 15% in its text and example, but "10-15%" beside its spreadsheet figure. This page uses the
    single value in the design values register. (Contradictions register: C-024.)

You now have a preliminary storage volume for each storm. Use the practice page to find the recommended maximum
ponding depth for each storm (for example, [Dry and extended dry detention](dry-detention.md#ponding-depth)) and
set aside enough area to hold each volume within that depth. Then develop a grading plan, build the stage-storage
relationship and route the storms through the practice: see [Storage routing](../components/storage-routing.md).

!!! note cr "Additional guidance"
    - **Calculator.** The same estimate is built into the IDALS detention, bioretention and permeable pavement
      workbooks. A web calculator that reads the release-rate rule, the equation coefficients and the safety factor
      from the design values register would replace the spreadsheet screenshot printed in 9.02 (Figure 9.02-3-1) and
      keep every page consistent.
    - **Larger storms.** Consider running the estimate with the upper-bound or future rainfall on
      [Larger storms and changing rainfall](../planning/principles/larger-storms.md) to see how much more land a more
      resilient design would need.

## Dead and live storage

Estimates and routing count only the volume available for **temporary** storage: the space above any permanent pool,
or above the ground surface in a dry basin. Water below the normal pool of a pond or wetland ("dead storage") cannot
hold flood water. Ignore it when estimating or routing detention. The empty space above the pool or basin floor is
"live storage": it fills only for a time after a storm.

Dead storage can count toward the WQv for some practices; see [Wet ponds](wet-ponds.md) and
[Constructed stormwater wetlands](wetlands.md).

<span class="cr">:material-snowflake: **Winter:** In the same way, do not count space that will be taken up by stored snow or by ice
on a pond in early spring. If snow will be piled in a basin, keep the piles above the 100-year high water or add their
volume to the estimate.</span>

<figure markdown>
  ![Cross-section of a pond. The blue water below the permanent pool elevation is labeled dead storage. The band between the permanent pool and the 100-year high-water level above it is labeled live storage, temporary storage above the permanent pool.](../assets/images/detention/storage-estimating/dead-live-storage.png){ loading=lazy }
  <figcaption>Figure 9.2-1. Live storage (temporary storage above the permanent pool) and dead storage (below it). Vertical scale exaggerated 10 times.</figcaption>
</figure>

## Worked example

This example uses an 80-acre site near Primghar (northwest Iowa). It is a different version of the 80-acre site used
on the practice pages; see the note on [Storage and detention overview](index.md#why-detention-is-needed).

??? example "Worked example: preliminary storage for an 80-acre development near Primghar"

    **Step 1. Curve numbers and times of concentration** (TR-55 methods)

    | Sub-watershed | Land use | Area (ac) | Impervious | CN natural | CN existing | CN proposed | Tc natural (min) | Tc existing (min) | Tc proposed (min) |
    | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
    | 1 | Commercial | 11 | 73% | 58 | 78 | 92 | 40.3 | 18.7 | 8.2 |
    | 2 | Commercial | 9 | 73% | 58 | 78 | 92 | 37.2 | 17.3 | 7.6 |
    | 3 | Multi-family | 15 | 65% | 58 | 78 | 85 | 45.6 | 21.2 | 12.2 |
    | 4 | Single-family | 25 | 43% | 58 | 78 | 75 | 56.0 | 26.0 | 20.5 |
    | 5 | Single-family | 20 | 73% | 58 | 78 | 75 | 51.2 | 23.8 | 18.8 |
    | **Total** | | **80** | | | | | | | |

    **Step 2. Rainfall** (24-hour storm, climate section 1, northwest Iowa, as printed in 9.02)

    | Storm | 1-yr | 2-yr | 5-yr | 10-yr | 25-yr | 50-yr | 100-yr |
    | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
    | Depth (in) | 2.51 | 2.92 | 3.67 | 4.39 | 5.50 | 6.46 | 7.50 |

    **Step 3. Model results** (Hydraflow Hydrographs 2019, TR-55 method)

    | Storm | Rain (in) | Natural peak (cfs) | Natural volume (cf) | Existing peak (cfs) | Existing volume (cf) | Developed peak (cfs) | Developed volume (cf) |
    | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
    | 1-yr | 2.51 | 2.1 | 39,469 | 62 | 231,383 | 98 | 291,890 |
    | 2-yr | 2.92 | 5.7 | 72,301 | 86 | 312,296 | 127 | 378,428 |
    | 5-yr | 3.67 | 17 | 151,712 | 135 | 474,094 | 183 | 547,995 |
    | 10-yr | 4.39 | 33 | 247,189 | 184 | 641,449 | 239 | 720,598 |
    | 25-yr | 5.50 | 65 | 422,842 | 263 | 914,860 | 329 | 999,301 |
    | 50-yr | 6.46 | 97 | 596,265 | 333 | 1,161,569 | 408 | 1,248,756 |
    | 100-yr | 7.50 | 135 | 801,389 | 410 | 1,436,144 | 494 | 1,525,034 |

    **Step 4. Allowable release rates**

    The local ordinance in this example limits outflow to the lesser of the natural rate for the same storm and the
    existing 5-year rate (135 cfs).

    - **10-year:** natural 10-year peak 33 cfs < existing 5-year 135 cfs, so qo = 33 cfs. Proposed inflow qi = 239 cfs.
    - **CPv (1-year):** use the CPv procedure on
      [Water quality volume and small storms](../hydrology/water-quality-volume.md):

        \[Q_a = \frac{291{,}890 \text{ cf} \times 12}{80 \text{ ac} \times 43{,}560} = 1.01 \text{ watershed-in}\]

        \[q_u = \frac{98.1 \text{ cfs} \times 640}{80 \text{ ac} \times 1.01 \text{ in}} = 781 \text{ csm/in}\]

        From the detention time chart, for \(q_u\) = 781 csm/in and 24-hour detention, \(q_o/q_i\) = 0.025, so
        \(q_o\) = 98.1 × 0.025 = **2.5 cfs**. This is slightly more than the natural 1-year peak (2.1 cfs).

    **Step 5. Storage ratio.** For the 10-year storm, \(q_o/q_i\) = 33.3 / 239 = 0.14:

    \[\frac{V_s}{V_r} = 0.683 - 1.43(0.14) + 1.64(0.14)^2 - 0.804(0.14)^3 = 0.514\]

    | Storm | qo (cfs) | qi (cfs) | qo/qi | Vs/Vr |
    | --- | ---: | ---: | ---: | ---: |
    | 1-yr (CPv) | 2.5 | 98 | 0.025 | 0.648 |
    | 2-yr | 5.7 | 127 | 0.04 | 0.622 |
    | 5-yr | 17.3 | 183 | 0.09 | 0.562 |
    | 10-yr | 33.3 | 239 | 0.14 | 0.514 |
    | 25-yr | 64.9 | 329 | 0.20 | 0.458 |
    | 50-yr | 96.8 | 408 | 0.24 | 0.425 |
    | 100-yr | 134.5 | 494 | 0.27 | 0.399 |

    **Step 6. Storage volume.** For the 10-year storm: Vs = 0.514 × 720,598 cf = 370,141 cf (unrounded ratio).
    With the safety factor: 370,141 × {{ v('detention_storage_fs', 'value') }} = **425,700 cf**.

    | Storm | Vr (cf) | Vs/Vr | Vs (cf) | Vs × {{ v('detention_storage_fs', 'value') }} (cf) |
    | --- | ---: | ---: | ---: | ---: |
    | 1-yr (CPv) | 291,890 | 0.648 | 189,221 | 217,600 |
    | 2-yr | 378,428 | 0.622 | 235,418 | 270,700 |
    | 5-yr | 547,995 | 0.562 | 307,924 | 354,100 |
    | 10-yr | 720,598 | 0.514 | 370,141 | 425,700 |
    | 25-yr | 999,301 | 0.458 | 458,080 | 526,800 |
    | 50-yr | 1,248,756 | 0.425 | 530,814 | 610,400 |
    | 100-yr | 1,525,034 | 0.399 | 608,373 | 699,600 |

    These are the preliminary storage volumes to set aside. The ratios in the table use the unrounded qo/qi values;
    all values check to within rounding.

!!! warning "Correction"

    - The spreadsheet screenshot printed in 9.02 as Figure 9.02-3-1 (and its "10-15%" note) shows the numbers from
      the **Region 8** version of the 80-acre site (for example, a 1-year runoff volume of 364,000 cf), not the
      Primghar numbers worked in the text. It is replaced on this page by the tables above. The Region 8 numbers are
      used on [Dry and extended dry detention](dry-detention.md#sizing). (Contradictions register: C-080.)
    - 9.02 refers to "Section 2.03" for the adjusted curve number and to "Sections 2.05 and 9.03" for inflows. The
      adjusted CN is on [Water quality volume and small storms](../hydrology/water-quality-volume.md) (3.02), and
      inflow hydrographs are on [Curve number and TR-55](../hydrology/curve-number-tr55.md) and
      [Choosing a hydrology method and software](../hydrology/index.md#how-models-build-a-hydrograph). The links above are corrected.
    - Rainfall for this example is labeled "Section 1 (Northwest Iowa)" in 9.02, while the practice examples use
      "Region 8". Use the region names and tables on [Iowa design rainfall](../hydrology/rainfall.md).
      (Contradictions register: C-052.)

## Related pages

- [Storage and detention overview](index.md)
- [Storage routing](../components/storage-routing.md) · [Outlet structures](../components/outlets.md)
- [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) · [Water quality volume and small storms](../hydrology/water-quality-volume.md) · [Curve number and TR-55](../hydrology/curve-number-tr55.md)
- [Dry and extended dry detention](dry-detention.md) · [Wet ponds](wet-ponds.md) · [Constructed stormwater wetlands](wetlands.md)
