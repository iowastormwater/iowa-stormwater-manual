---
title: Site design practices
description: Practices that keep runoff from forming - soil quality restoration, natural areas, trees and impervious disconnection - and the credit they earn toward the Rev and WQv.
---

# Site design practices

These practices come first because they work before any runoff exists. Healthy soil, woods, prairie and trees soak up
small storms where the rain lands; disconnected roofs and pavement send their runoff onto that ground instead of into a
pipe. Each one earns credit toward the
[recharge volume (Rev)](../hydrology/unified-sizing-criteria.md#recharge-volume-rev-runoff-reduction) and the
[water quality volume (WQv)](../hydrology/water-quality-volume.md), and lowers the curve number for larger storms. What
they handle, a bioretention cell, pond or detention basin downstream does not have to be built for.

Plan them at the concept stage, with the [natural resource inventory](../planning/better-site-design.md) and the soil
management plan. Choose the downstream practices after.

| Practice | What it does | What it earns | Status of the credit method |
| --- | --- | --- | --- |
| [Soil quality restoration](soil-quality-restoration.md) | Loosens compacted soil and restores topsoil and organic matter on lawns and open space | **Rev and WQv:** restored open space counts as pervious, not {{ v('unrestored_open_space_impervious_pct') }} impervious. **Soil storage credit:** storage above {{ v('wq_rainfall_in') }} treats runoff from adjacent roofs and pavement. **Curve number:** lower CN for open space. | Open-space rule: current (3.01). Soil storage credit: 7.03 (2016), also used in 5.03 (2024). Curve number: spreadsheet only, two methods, **proposed** |
| [Natural area preservation and restoration](natural-areas.md) | Keeps woods, prairie, wetlands and stream buffers out of grading; restores turf, cropland and degraded woods, including timber stand improvement | **Rev and WQv:** counts as 0% impervious and exempt from the open-space rule. **Curve number:** natural cover by condition (woods, meadow). | **Proposed** for committee review; uses the manual's existing equations and TR-55 curve numbers |
| [Tree planting and preservation](trees.md) | Canopy catches rain; roots and soil take up and store water | **WQv:** a volume per tree, deducted from the downstream practice | Canopy method near pavement: current (7.04, 2024). Flat per-tree method and preserved trees: **proposed** |
| [Impervious area disconnection](disconnection.md) | Sends roof and pavement runoff across restored or natural ground instead of into pipes | **Rev and WQv:** runoff held in the soil counts, using the soil storage credit. **Curve number:** TR-55 disconnected-impervious adjustment. | Soil storage credit: 7.03 / 5.03. Disconnection rules and CN adjustment: **proposed** |

Table 1. Site design practices and the credit each earns.

## What it adds up to

A 10-acre residential site on HSG B soil, central Iowa. 3.5 acres (35%) will be roofs, streets and drives; 6.5 acres
are lawns and open space, including 1 acre of existing woods. Two layouts:

- **Conventional:** the woods are cleared and graded with the rest; topsoil is stripped and not replaced (less than
  {{ v('sqr_min_depth_in') }} on the lawns).
- **Site design:** the 1-acre woods is preserved (fenced during construction, held in an outlot); the other 5.5 acres
  get {{ v('sqr_target_depth_in') }} of restored topsoil at 5% organic matter. Then 1.2 acres of roofs are disconnected
  onto 2.0 acres of that restored lawn, as sheet flow on slopes under {{ v('sqr_adjacent_max_slope_pct') }}.

**Water quality volume** ([method](../hydrology/water-quality-volume.md))

| | Conventional | Site design |
| --- | --- | --- |
| Effective impervious, \(I\) | \(35 + 65 \times 0.50 = 67.5\%\) | 35% (restored and preserved open space counts as pervious) |
| \(R_v = 0.05 + 0.009\,I\) | 0.6575 | 0.365 |
| WQv \(= 43{,}560 \times 1.25 \times R_v \times 10 / 12\) | **29,834 cf** | **16,562 cf** (44% less) |

**Roof disconnection** ([soil storage credit](soil-quality-restoration.md#soil-storage-credit-for-adjacent-impervious-area))

| Step | Calculation | Result |
| --- | --- | --- |
| Excess storage in the restored lawn | \(0.28 \text{ in/in} \times 8 \text{ in} - 1.25 \text{ in}\) | 0.97 in |
| Roof area 2.0 ac of lawn can treat | \(2.0 \text{ ac} \times 0.97 / 1.1875\) | 1.63 ac, more than the 1.2 ac of roofs |
| Roof WQv held in the soil | \(1.2 \times 43{,}560 \text{ sf} \times 1.1875 \text{ in} / 12\) | 5,173 cf |
| Roof Rev held in the soil | \(0.95 \times 1.2 \times 43{,}560 \text{ sf} \times 1 \text{ in} / 12\) | 4,138 cf |

**What is left for downstream practices**

| | Conventional | Site design with roof disconnection | Change |
| --- | --- | --- | --- |
| Rev required \(= 0.95 \times\) effective impervious area \(\times\) 1 in | \(0.95 \times 6.75 \text{ ac} \times 43{,}560 / 12 = 23{,}277\) cf | \(0.95 \times 3.5 \text{ ac} \times 43{,}560 / 12 = 12{,}070\) cf | 48% less |
| Rev still to be retained downstream | 23,277 cf | \(12{,}070 - 4{,}138 = 7{,}932\) cf | **66% less** |
| WQv still to be treated downstream | 29,834 cf | \(16{,}562 - 5{,}173 = 11{,}389\) cf | **62% less** |
| Composite curve number (TR-55 condition method) | \((3.5 \times 98 + 6.5 \times 79) / 10 = 86\) | \((3.5 \times 98 + 5.5 \times 61 + 1.0 \times 60) / 10 = 74\) | 12 points |
| 1-year, 24-hour runoff ({{ v('rainfall_24hr_1yr_central_in') }}) | 1.38 in, 50,200 cf | 0.71 in, 25,600 cf | about half |
| 10-year, 24-hour runoff ({{ v('rainfall_24hr_10yr_central_in') }}) | 2.97 in, 107,700 cf | 1.94 in, 70,500 cf | about a third less |

The downstream bioretention (or other water quality practice) shrinks from 29,834 cf to 11,389 cf: **18,445 cf** that
does not have to be built or maintained. At roughly 1.5 ft of effective storage depth (ponding plus water held in the
media and stone), that is about 12,000 sf, or 0.28 acre, of bioretention. If the remaining 7,932 cf of Rev is retained
by infiltrating practices, the site's whole WQv is met.

??? info "Assumptions and checks"

    - WQv and Rev use the manual's current equations and the {{ v('unrestored_open_space_impervious_pct') }} open-space
      rule. Roofs: their WQv is \(R_v = 0.95\) over 1.2 ac; the small WQv from rain on the receiving lawn itself
      (0.05 × 2.0 ac) is held by the first {{ v('wq_rainfall_in') }} of its own storage and is left in the site total,
      so the result is slightly conservative.
    - Soil storage: 7.03 Table C5-S6-6, 5% organic matter = {{ v('sd_sqr_awc_5pct_in_per_in') }} of soil. Soil storage
      held for 2.0 ac: \(2.0 \times 43{,}560 \times 0.97 / 12 = 7{,}042\) cf, more than the roof WQv of 5,173 cf.
    - Curve numbers: impervious {{ v('cn_impervious', 'value') }}; unrestored open space "poor"
      ({{ v('sqr_cn_poor_hsg_b', 'value') }}); open space with {{ v('sqr_target_depth_in') }} restored "good"
      ({{ v('sqr_cn_good_hsg_b', 'value') }}); preserved woods "fair" ({{ v('sd_cn_woods_fair_hsg_b', 'value') }}).
      Composite CNs 85.7 and 73.9, rounded. With timber stand improvement moving the woods to "good"
      ({{ v('sd_cn_woods_good_hsg_b', 'value') }}), the composite is 73.4. The curve-number method for restored soil is
      an open issue ([C-063](../reference/contradictions.md#c-063)); the calculator's alternative method gives
      somewhat lower values.
    - Runoff depths: NRCS runoff equation with \(I_a = 0.2S\); volumes over 10 ac. Peak flows and detention need the
      full TR-55 analysis.
    - The bioretention footprint uses an assumed 1.5 ft storage depth for illustration only; size the actual practice
      on its own page.

Try your own site in the [Site design and BMP calculator](../tools/bmp-calculator.md).

## Pages in this part

- [Soil quality restoration](soil-quality-restoration.md): protecting healthy soil, the eight restoration methods,
  verification, and the open-space, soil storage and curve-number credits.
- [Natural area preservation and restoration](natural-areas.md): woods, prairie, wetlands and stream buffers;
  converting turf or cropland to prairie; timber stand improvement.
- [Tree planting and preservation](trees.md): the 7.04 canopy credit, a flat per-tree credit, and preserved trees.
- [Impervious area disconnection](disconnection.md): roofs and pavement draining across restored ground.

Related: [Credits for site design](../hydrology/credits.md) (every credit rule in one list),
[Better site design and natural areas](../planning/better-site-design.md),
[Soil health](../planning/soil-health.md),
[Native landscaping and vegetation](../planning/vegetation.md).
