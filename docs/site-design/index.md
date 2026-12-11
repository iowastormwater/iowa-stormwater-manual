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

| Practice | What it does | What it earns | Status of the credit method |
| --- | --- | --- | --- |
| [Soil quality restoration](soil-quality-restoration.md) | Loosens compacted soil and restores topsoil and organic matter on lawns and open space | **Rev and WQv:** restored open space counts as pervious, not {{ v('unrestored_open_space_impervious_pct') }} impervious. **Soil storage credit:** storage above {{ v('wq_rainfall_in') }} treats runoff from adjacent roofs and pavement. **Curve number:** lower CN for open space. | Open-space rule: current (3.01). Soil storage credit: 7.03 (2016), also used in 5.03 (2024). Curve number: spreadsheet only, two methods, **proposed** |
| [Natural area preservation and restoration](natural-areas.md) | Keeps woods, prairie, wetlands and stream buffers out of grading; restores turf, cropland and degraded woods, including timber stand improvement | **Rev and WQv:** counts as 0% impervious and exempt from the open-space rule. **Curve number:** natural cover by condition (woods, meadow). | **Proposed** for committee review; uses the manual's existing equations and TR-55 curve numbers |
| [Tree planting and preservation](trees.md) | Canopy catches rain; roots and soil take up and store water | **WQv:** a volume per tree, deducted from the downstream practice | Canopy method near pavement: current (7.04, 2024). Flat per-tree method and preserved trees: **proposed** |
| [Impervious area disconnection](disconnection.md) | Sends roof and pavement runoff across restored or natural ground instead of into pipes | **Rev and WQv:** runoff held in the soil counts, using the soil storage credit. **Curve number:** TR-55 disconnected-impervious adjustment. | Soil storage credit: 7.03 / 5.03. Disconnection rules and CN adjustment: **proposed** |

Table 1. Site design practices and the credit each earns.

## Example: a 10-acre residential site { #what-it-adds-up-to }

A farmed 10-acre site in Polk County becomes 27 houses on 1/4-acre lots (9 ac, soil group B). A 0.6-acre woodlot and
a 1-acre creek corridor (soil group C, pasture today) stay out of grading. Conventional development grades the woods
to lawn and leaves the lawns compacted. The site design:

- keeps the woodlot (with timber stand improvement), the wetland and the stream buffer;
- restores 4.5 ac of lawn with {{ v('sqr_target_depth_in') }} of topsoil at 5% organic matter, converts 0.7 ac to
  prairie, and plants 40 trees near streets and drives;
- sends back-yard downspouts and part of each driveway across restored lawn (40,500 sf onto 1.24 ac), and collects
  roof water from four homes in 300-gallon tanks for garden watering.

| | Conventional | Site design | Change |
| --- | --: | --: | --: |
| Effective impervious cover | 61% | 33% | |
| Water quality volume (WQv) | 27,163 cf | 15,933 cf | 41% less |
| WQv left for practices after site design | 27,163 cf | 11,432 cf | **58% less** |
| Recharge volume (Rev) left for practices | 21,022 cf | 7,839 cf | **63% less** |
| Curve number (today: 76.3) | 84.4 | 73.9 | 10.5 points |
| 10-year runoff, 4.36 in of rain | 98,845 cf | 67,397 cf | 32% less |
| 10-year detention storage estimate | 29,000 cf | 13,000 cf | 55% less |

Restored lawn counts as pervious instead of {{ v('unrestored_open_space_impervious_pct') }} impervious, and its spare
soil storage holds the WQv of the disconnected roofs and drives (4,008 cf); the trees earn 493 cf. Street runoff
still needs a practice. The tanks, curb-cut bioretention along the streets and a bioretention cell in the common area treat 5,458 cf, leaving
5,974 cf. Each step, input and result is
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
