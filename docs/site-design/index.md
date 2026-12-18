---
title: Site design practices
description: Practices that keep runoff from forming - soil quality restoration, natural areas, trees and impervious disconnection - and the credit they earn toward the Rev and WQv.
---

# Site design practices

These practices come first because they keep runoff from forming. Healthy soil, woods, prairie and trees soak up small
storms where the rain lands; disconnected roofs and pavement send their runoff onto that ground instead of into a pipe.
Each one earns credit toward the
[recharge volume (Rev)](../hydrology/unified-sizing-criteria.md#recharge-volume-rev-runoff-reduction) and the
[water quality volume (WQv)](../hydrology/water-quality-volume.md), and lowers the curve number for larger storms. Runoff
they hold does not need a practice downstream.

Plan them at the concept stage, with the [natural resource inventory](../planning/better-site-design.md) and the soil
management plan. Choose the downstream practices after.

<span id="table-3-7-1"></span>

| Practice | What it does | What it earns | Status of the credit method |
| --- | --- | --- | --- |
| [Soil quality restoration](soil-quality-restoration.md) | Loosens compacted soil and restores topsoil and organic matter on lawns and open space | **Rev and WQv:** restored open space counts as pervious, not {{ v('unrestored_open_space_impervious_pct') }} impervious. **Soil storage credit:** storage above {{ v('wq_rainfall_in') }} treats runoff from adjacent roofs and pavement. **Curve number:** lower CN for open space. | Open-space rule: current (3.01). Soil storage credit: 7.03 (2016), also used in 5.03 (2024). Curve number: spreadsheet only, two methods, **proposed** |
| [Natural area preservation and restoration](natural-areas.md) | Keeps woods, prairie, wetlands and stream buffers out of grading; restores turf, cropland and degraded woods, including timber stand improvement | **Rev and WQv:** counts as 0% impervious and exempt from the open-space rule. **Curve number:** natural cover by condition (woods, meadow). | **Proposed** for committee review; uses the manual's existing equations and TR-55 curve numbers |
| [Tree planting and preservation](trees.md) | Canopy catches rain; roots and soil take up and store water | **WQv:** a volume per tree, deducted from the downstream practice | Canopy method near pavement: current (7.04, 2024). Flat per-tree method and preserved trees: **proposed** |
| [Impervious area disconnection](disconnection.md) | Sends roof and pavement runoff across restored or natural ground instead of into pipes | **Rev and WQv:** runoff held in the soil counts, using the soil storage credit. **Curve number:** TR-55 disconnected-impervious adjustment. | Soil storage credit: 7.03 / 5.03. Disconnection rules and CN adjustment: **proposed** |

Table 3.7-1. Site design practices and the credit each earns.

## Example: a 10-acre residential site { #what-it-adds-up-to }

A farmed 10-acre site in Polk County (soil group B) becomes 30 houses on 1/4-acre lots. A 0.6-acre woodlot stays
out of grading. Conventional development grades the woods to lawn and leaves the lawns compacted. The site design:

- keeps the woodlot, with timber stand improvement;
- restores 4.5 ac of lawn with {{ v('sqr_target_depth_in') }} of topsoil at 5% organic matter, converts 0.4 ac to
  prairie, and plants 40 trees near streets and drives;
- sends back-yard downspouts across restored lawn (33,000 sf of roof onto 1.38 ac).

| | Conventional | Site design | Change |
| --- | --: | --: | --: |
| Effective impervious cover | 68% | 40% | |
| Water quality volume (WQv) | 29,981 cf | 18,751 cf | 37% less |
| WQv left for practices after site design | 29,981 cf | 14,992 cf | **50% less** |
| Recharge volume (Rev) left for practices | 23,402 cf | 10,812 cf | **54% less** |
| Curve number (today: 76.9) | 85.8 | 75.4 | 10.4 points |
| 10-year runoff, 4.36 in of rain | 103,624 cf | 71,605 cf | 31% less |
| Detention estimate, to the allowable release | 78,600 cf | 54,500 cf | 31% less |

Restored lawn counts as pervious instead of {{ v('unrestored_open_space_impervious_pct') }} impervious, and its spare
soil storage holds the WQv of the disconnected roofs (3,266 cf); the trees earn 493 cf. Street runoff
still needs a practice. Bioretention along the streets and a bioretention cell in the common area treat 5,833 cf, leaving
9,159 cf. Each step, input and result is
explained on [Calculator worked example (10-acre site)](../tools/calculator-example.md). In the calculator, click
"Load example (10-acre site)".

Try your own site in the [Site design and BMP calculator](../tools/bmp-calculator.md).

## Pages in this part

- [Soil quality restoration](soil-quality-restoration.md): protecting healthy soil, the eight restoration methods,
  verification, and the open-space, soil storage and curve-number credits.
- [Natural area preservation and restoration](natural-areas.md): woods, prairie, wetlands and stream buffers;
  converting turf or cropland to prairie; timber stand improvement.
- [Tree planting and preservation](trees.md): the 7.04 canopy credit, a flat per-tree credit, and preserved trees.
- [Impervious area disconnection](disconnection.md): roofs and pavement draining across restored ground.

Related: [Credits for site design](../hydrology/credits.md),
[Site planning and better site design](../planning/better-site-design.md),
[Soil health](../planning/principles/soil-health.md),
[Native landscaping and vegetation](../planning/vegetation.md).
