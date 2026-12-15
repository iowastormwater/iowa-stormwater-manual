---
title: Calculator worked example (10-acre site)
description: The 10-acre example in the site design and BMP calculator, step by step, with what was entered, what the calculator shows and what each result means.
---

# Calculator worked example (10-acre site)

This page follows the 10-acre example in the [Site design and BMP calculator](bmp-calculator.md) through each step of
the Guided design tab. For each step it lists what was entered and why, what the calculator shows, and where the
method is explained on [Calculator methods and equations](calculator-methods.md). Open the calculator and click
**Load example (10-acre site)** to follow along. The example fills every step and runs each "Help me calculate this"
walk-through and its button, as a user would. **Clear** empties the form.

[Open the calculator :material-open-in-new:](calculator-app/index.html){ .md-button .md-button--primary target="_blank" }

The numbers below come from the calculator (version 2026-12-10) with its default methods and assumed values. If a
method or an assumed value on the Assumptions tab is changed, the numbers change too.

## The site

A 10-acre farm field at the edge of a town in Polk County, planned for houses on 1/4-acre lots. Most of the site is
loam (soil group B) in row crops. A 0.6-acre woodlot stands at one corner. A creek crosses the low end, with about
1 acre of pasture and wet ground along it on heavier soil (soil group C). The plan keeps the woodlot and the creek
corridor, restores the lawns, plants street trees, sends back-yard downspouts and driveways across lawn, and treats
street runoff in curb-cut bioretention.

## Step 1. Site { #step-1-site }

| Entry | Homes | Creek corridor | Why |
| --- | --- | --- | --- |
| Area | 9 ac | 1 ac | The two parts differ in soil, cover today and use |
| Soil group | B | C | NRCS Web Soil Survey |
| Land cover today | Cultivated, straight row, good | Pasture, good | Row crops with residue left; lightly grazed pasture |
| Development type | Residential, 1/4-acre lots (38%) | Not developed (kept as is) | The creek corridor is not built on |

County: Polk (24-hour rainfall 1-yr 2.66 in, 2-yr 3.05 in, 10-yr 4.36 in, 100-yr 6.89 in). Roof area per lot:
2,200 sf (the assumed value).

**Time of concentration.** Both boxes were filled by "Help me calculate this" and **Use this Tc**:

| Flow segment | Today (farm field) | After development |
| --- | --- | --- |
| Sheet flow | 100 ft over crop residue (n = 0.17) at 1.5%: 12.4 min | 60 ft over lawn (n = 0.24) at 2%: 9.7 min |
| Shallow concentrated flow | 900 ft unpaved at 1%: 9.3 min | 350 ft of street gutter (paved) at 1.5%: 2.3 min |
| Channel or pipe flow | 600 ft of grassed waterway at 0.5% (n = 0.05, R = 0.5 ft): 7.5 min | 900 ft of 18 in pipe at 1% (n = 0.013, R = 0.375 ft): 2.5 min |
| **Time of concentration** | **29.3 min** | **14.6 min** |

Sheet flow is limited to {{ v('sheet_flow_max_ft') }} by default (changeable on the Assumptions tab) and uses the
2-year rainfall (3.05 in).

**What the calculator shows.** For Homes: 38% × 8.40 ac developed (9 ac less the 0.6 ac of woods kept in step 2)
= 3.19 ac of impervious area. About 27 lots: 8.40 ac less 20% for street right-of-way, divided by 1/4 ac. Roofs about
1.36 ac (27 × 2,200 sf), streets 1.01 ac (60% of the 1.68 ac right-of-way), drives, walks and parking 0.82 ac. The
creek corridor is the same in all three scenarios. Site total: 3.19 ac impervious (32%).

With only step 1 filled, the tally would show 27,629 cf of water quality volume (WQv) to treat and 21,415 cf of
recharge volume (Rev) to keep, the same as conventional development.

**Outlets and allowable release.** The site drains to two points:

| Outlet | Drains | Time of concentration | Allowable release | Off-site flow |
| --- | --- | --- | --- | --- |
| Pond (north) | Homes | 29.3 min today, 14.6 min after (the boxes above) | Natural condition (manual default) | 2 ac of cropland to the west (soil group B, Tc 15 min), passed through |
| Creek corridor | Creek corridor | 12 min both | Natural condition | None |

The creek corridor sheet-flows straight to the creek, so it has its own outlet and no basin. With no city chosen, the
allowable release is the manual's natural condition: meadow in good condition on the outlet's soils (CN 58 for
Homes, 71 for the creek corridor), same storm.

[How this is calculated: site areas](calculator-methods.md#site-areas) ·
[lot split (assumed values)](calculator-methods.md#lot-split) ·
[time of concentration (sheet flow limit proposed)](calculator-methods.md#sheet-flow-limit) ·
[outlets and allowable release](calculator-methods.md#outlets)

## Step 2. Protect what's there { #step-2-protect }

| Entry | Value | Why |
| --- | --- | --- |
| Woods kept (Homes) | 0.6 ac | The woodlot is fenced before grading and held in an outlot |
| Stream buffer kept (Creek corridor) | 0.7 ac | Buffer along both banks |
| Woods condition today | Fair | Grazed in the past; some leaf litter |
| Timber stand improvement | Yes | Removing honeysuckle and buckthorn and replanting moves the woods toward good condition |

Each kept area is at least {{ v('sd_na_min_area_ac') }} and {{ v('sd_na_min_width_ft') }} wide, the proposed minimum
for credit.

**What the calculator shows.** Kept out of grading: 1.30 ac. Developed area: 8.40 ac (3.19 ac impervious, 5.21 ac of
lawn and open space). Keeping these areas out of grading lowers the WQv by about 1,691 cf and the Rev by about
1,428 cf compared with grading them to lawn. Part of that drop comes from fewer lots: the lot percentage applies only
to the land that is developed.

Natural areas count as 0% impervious. In the conventional comparison the woods are graded to lawn. The buffer is in
the creek corridor, which is not developed, so it is the same in all three scenarios.

The calculator does not model existing wetlands. If a site has them, leave them out of the areas entered; they may
need federal and state permits ([wetlands](calculator-methods.md#wetlands)).

With steps 1 and 2 filled, the tally would show 25,938 cf to treat (conventional 27,163 cf) and 19,988 cf of Rev to
keep (conventional 21,022 cf).

[How this is calculated: natural areas and woods (proposed)](calculator-methods.md#natural-areas) ·
[effective impervious area](calculator-methods.md#effective-impervious)

## Step 3. Restore { #step-3-restore }

| Entry | Value | Why |
| --- | --- | --- |
| Lawn restored (Homes) | 4.5 of 4.81 ac | All lawn except the strips beside foundations and walks that cannot be loosened |
| Restored topsoil depth | {{ v('sqr_target_depth_in') }} or more | Topsoil stockpiled during grading and put back on loosened subsoil |
| Organic matter | 5% | Compost mixed into the topsoil |
| Converted to native prairie | 0.4 ac (Homes), 0.3 ac (Creek corridor) | A common area in Homes; the rest of the creek pasture |
| New deciduous trees | 30, medium-large | One street tree per lot, plus three at the common area |
| New evergreen trees | 10, medium | Along the north edge, near the street |
| Existing trees kept outside the woods | 6 | Fence-line trees left in back yards |

Trees are counted only where the trunk is within {{ v('tree_credit_max_distance_ft') }} of roofs or pavement (7.04
canopy method).

**What the calculator shows.** Restored lawn counts as pervious instead of
{{ v('unrestored_open_space_impervious_pct') }} impervious. Its topsoil stores 2.22 in (8 in of soil at 5% organic matter, about
{{ v('sd_sqr_awc_5pct_in_per_in') }}; the profile total from
[Table 2](../site-design/soil-quality-restoration.md#soil-storage-credit-for-adjacent-impervious-area)), 0.97 in more than the {{ v('wq_rainfall_in') }} that falls on it, so it can take runoff from roofs
and pavement in step 4. With steps 2 and 3, the WQv is 11,230 cf (41%) lower than conventional development.

Tree credit: 30 × {{ v('tree_ic_deciduous_in') }} ÷ 12 × {{ v('rp_tree_canopy_mlarge_sf') }} = 210 cf for the deciduous
trees, 10 × {{ v('tree_ic_conifer_in') }} ÷ 12 × {{ v('rp_tree_canopy_medium_sf') }} = 163 cf for the evergreens, and 6 × {{ v('sd_tree_flat_preserved_cf') }} = 120 cf for the trees kept, 493 cf in all.

With steps 1 to 3 filled, the tally would show 15,440 cf to treat and 11,045 cf of Rev to keep.

[How this is calculated: effective impervious area](calculator-methods.md#effective-impervious) ·
[soil storage (assumed organic matter)](calculator-methods.md#soil-storage-credit) · [trees](calculator-methods.md#trees)

## Step 4. Reduce { #step-4-reduce }

**Disconnection.** The walk-through was filled and **Use this estimate** set the boxes:

| Walk-through entry | Value | Why |
| --- | --- | --- |
| Buildings or lots | 27 | Filled from step 1 |
| Roof area per building | 2,200 sf | Filled from step 1 |
| Downspouts per building | 4 | Assumed value |
| Downspouts pointed to lawn | 50% | The two back-yard downspouts |
| Driveways that drain to lawn | 27 × 400 sf | The part of each driveway that slopes to the side yard |
| Flow path length | 50 ft | Splash block to the back lot line |
| Width per downspout | 20 ft | Water spreads across the back yard |
| Limits | All four ticked | Released {{ v('sd_disc_foundation_offset_ft') }} from the foundation; slopes {{ v('sqr_adjacent_max_slope_pct') }} or less; no crossing of walks or drives; driveway edges meet the strip limits |

The walk-through checks two limits from the numbers: 550 sf of roof per downspout (at most
{{ v('sd_disc_roof_max_sf_per_downspout') }}) and a 50 ft flow path (at least {{ v('sd_disc_min_flow_length_ft') }}).
It fills 29,700 sf of roofs (27 × 2,200 sf × 50%), 10,800 sf of drives, and 1.24 ac of receiving lawn
(50 ft × 20 ft × 54 downspouts), and ticks "The layout meets these limits". The lawn strips beside the driveways are
not added to the 1.24 ac; the downspout paths alone hold all of it.

**What the calculator shows.** 1.24 ac of lawn with 0.97 in of spare storage can take up to 44,121 sf of roofs and
pavement. The 40,500 sf is within that, so its WQv (4,008 cf) and Rev (3,206 cf) are held in the soil. Roofs still
connected: 0.68 ac.

With steps 1 to 4 filled, the tally shows 11,432 cf to treat and 7,839 cf of Rev to keep.

[How this is calculated: disconnection (proposed)](calculator-methods.md#disconnection) ·
[walk-through (assumed values)](calculator-methods.md#disconnection-estimate)

## Step 5. Treat what's left { #step-5-treat }

After site design, practices must treat 11,432 cf of WQv and keep 7,839 cf of Rev.

**Where the WQv comes from** (this design, an estimate):

| Source | Area (ac) | WQv (cf) |
| --- | --: | --: |
| Roofs, connected | 0.68 | 2,784 |
| Roofs, disconnected onto restored lawn | 0.68 | 2,784 |
| Streets | 1.01 | 4,116 |
| Drives, walks and parking, connected | 0.57 | 2,338 |
| Drives, walks and parking, disconnected | 0.25 | 1,013 |
| Lawn and other pervious ground | 6.81 | 2,898 |
| **Total** | **10.00** | **15,933** |

Streets make about 4,116 cf (26%) of the WQv. Street runoff goes to the storm sewer, so a practice that receives it
must treat it.

| Entry | Value | Why |
| --- | --- | --- |
| Street runoff goes to | Curb-cut bioretention or tree trenches along the street | Cells in the terrace at curb cuts, with a sump ahead of each for winter sand |
| Practice 1: bioretention | 1.68 ac at 60% impervious, 4,498 cf, does not keep water | Added by the street choice. "Use 4,498 cf as the volume" set the volume to the WQv of the right-of-way |
| Practice 2: bioretention | 1.0 ac at 30% impervious, 800 cf, does not keep water | In the common area (HOA land); takes front yards and front roofs of nearby lots. Bioretention, since developers rarely build rain gardens; owners add those later |

The street practice's own WQv (4,498 cf) is larger than the streets' share above (4,116 cf). The practice drains the
whole right-of-way, grass terrace included, and its WQv uses the runoff coefficient of that area. The common-area
cell provides 55% of its 1,452 cf WQv, more than the {{ v('treatment_min_pct_wqv') }} minimum, so no note appears.

**What the calculator shows.** Practices treat 5,298 cf (4,498 cf of street bioretention, 800 cf of common-area
bioretention). Neither bioretention cell keeps water, so none counts toward the Rev.
Still to treat: 6,134 cf. The rough sizes for the rest are about 4,090 sf of
bioretention or 5,112 sf of infiltration trench. The tally reads 6,134 cf still to treat (conventional 27,163 cf) and
7,839 cf of Rev still to keep (conventional 21,022 cf). Site design handles 58% of the conventional WQv and
practices 20%.

[How this is calculated: practices accounting](calculator-methods.md#practices) ·
[WQv by source (estimate)](calculator-methods.md#wqv-by-source) ·
[street runoff (assumed values)](calculator-methods.md#street-runoff)

## Results { #results }

The Summary step compares three scenarios. Existing is the site today. Conventional is the same 27 lots with the
woods graded to lawn, no soil restoration, trees or disconnection. This design is the plan above. The creek
corridor is the same in all three.

| Result | Existing | Conventional | This design |
| --- | --: | --: | --: |
| Water quality volume (WQv) | | 27,163 cf | 15,933 cf |
| Recharge volume (Rev) | | 21,022 cf | 11,539 cf |
| Volume practices must treat | | 27,163 cf | 11,432 cf |
| Recharge volume practices must keep | | 21,022 cf | 7,839 cf |
| Still to treat after practices | | 27,163 cf | 6,134 cf |
| Curve number | 76.3 | 84.4 | 73.9 |
| 1-year runoff volume (2.66 in of rain) | 29,344 cf | 45,902 cf | 25,233 cf |
| 10-year runoff volume (4.36 in of rain) | 74,159 cf | 98,845 cf | 67,397 cf |
| 1-year peak flow, Pond (north) | 6.3 cfs | 14.9 cfs | 7.4 cfs |
| 1-year peak flow, Creek corridor | 0.7 cfs | 0.7 cfs | 0.7 cfs |
| 10-year peak flow, Pond (north) | 16.7 cfs | 30.6 cfs | 20.6 cfs |
| 10-year peak flow, Creek corridor | 2.2 cfs | 2.2 cfs | 2.1 cfs |
| 100-year peak flow, Pond (north) | 34.2 cfs | 54.5 cfs | 43.1 cfs |
| 100-year peak flow, Creek corridor | 4.8 cfs | 4.8 cfs | 4.7 cfs |
| Detention storage to the allowable release, all outlets | | 73,000 cf | 46,200 cf |

**Water quality volume.** Runoff from the {{ v('wq_rainfall_in') }} storm that practices must capture and treat. Conventional
development counts the 5.81 ac of compacted lawn as half impervious, so its effective impervious cover is 61%. This
design restores most of the lawn and keeps the woods, so its effective impervious cover is 33% and its WQv is 41%
lower. [Method](calculator-methods.md#effective-impervious)

**Recharge volume.** The part of the WQv to soak in or reuse on site: {{ v('rev_impervious_factor', 'value') }} × effective impervious
area × {{ v('rev_depth_in') }}. It
drops 45% for the same reason as the WQv. [Method (open question)](calculator-methods.md#recharge-and-water-quality-volumes)

**Volume practices must treat.** The WQv less what the restored soil holds from the disconnected roofs and drives
(4,008 cf) and the tree credit (493 cf). Site design cut it from 27,163 cf to 11,432 cf (58%).
[Method](calculator-methods.md#whole-site)

**Recharge volume practices must keep.** The Rev less the Rev held in the soil (3,206 cf) and the tree credit
(493 cf). If practices kept all of it, the WQv would be met too. [Method](calculator-methods.md#whole-site)

**Still to treat after practices.** What is left after the street bioretention and the common-area
bioretention: 6,134 cf. The design still needs about that much more treatment, for example a larger common-area
cell or a second bioretention cell. Conventional has no practices entered, so its row repeats its WQv.
[Method](calculator-methods.md#practices)

**Curve number.** For storms larger than the WQv. Today the site is crops (78) with woods (60) and creek meadow and
pasture (71 and 74 on soil group C): 76.3. Conventional development adds 3.19 ac of roofs and pavement (98) and
compacted lawn ("poor", 79): 84.4. This design has restored lawn ("good", 61), prairie (58), woods in good condition
after timber stand improvement (55) and the creek corridor: 73.9, below today's value.
[Method (restoration method open)](calculator-methods.md#restoration-cn)

**1- and 10-year runoff.** The NRCS runoff equation with each scenario's curve number. This design makes less runoff
than the farm field today in both storms, and about a third less than conventional development in the 10-year storm.
[Method](calculator-methods.md#runoff)

**Peak flow at each outlet.** From the SCS unit hydrograph with each outlet's times of concentration. At the pond,
water arrives in 14.6 min after development instead of 29.3 min, so the peak of this design is above today's
(20.6 cfs against 16.7 cfs in the 10-year storm) even though its runoff volume is lower. The creek corridor is not
built on; its small drop comes from the 0.3 ac converted to prairie. [Method](calculator-methods.md#peak-flow)

**Allowable release and detention.** The summary has a table for each outlet:

| Storm | Allowable on-site | Off-site peak | Allowable release | Peak, this design | Peak at the outlet | Detention estimate |
| --- | --: | --: | --: | --: | --: | --: |
| 2-yr | 1.23 cfs | 2.79 cfs | 4.03 cfs | 10.17 cfs | 12.96 cfs | 18,600 cf |
| 5-yr | 3.15 cfs SR | 4.06 cfs | 7.21 cfs | 15.50 cfs | 19.56 cfs | 23,800 cf |
| 10-yr | 5.45 cfs SR | 5.25 cfs | 10.70 cfs | 20.62 cfs | 25.87 cfs | 28,200 cf |
| 25-yr | 9.60 cfs SR | 7.10 cfs | 16.70 cfs | 28.67 cfs | 35.77 cfs | 34,700 cf |
| 50-yr | 13.50 cfs | 8.66 cfs | 22.16 cfs | 35.55 cfs | 44.21 cfs | 40,200 cf |
| 100-yr | 18.03 cfs | 10.37 cfs | 28.40 cfs | 43.13 cfs | 53.49 cfs | 46,200 cf |

Detention is a TR-55 Chapter 6 screening estimate of the storage that brings the site's own peak down to the
allowable on-site rate, times the safety factor ({{ v('detention_storage_fs') }}), less the tree credit. The off-site
flow passes through. For the 10-year storm: outflow ÷ inflow = 5.45 ÷ 20.62 = 0.26, storage ÷ runoff = 0.40,
0.40 × 61,446 cf × 1.15 − 444 cf ≈ 28,200 cf. The 100-year storm governs: 46,200 cf (1.06 ac-ft), against 70,800 cf
for conventional development. The overflow route must carry 53.5 cfs (the on-site and off-site 100-year peaks).

SR marks a rate that is strongly recommended, not required: the natural-condition rates for the 5- to 25-year
storms are below the site's existing 5-year peak (12.72 cfs). Here the 100-year storm governs either way, so the
detention to the required rates only is also 46,200 cf. The creek corridor needs no detention: its peaks already
match the natural condition. [Method (screening estimate)](calculator-methods.md#detention) ·
[Outlets and allowable release](calculator-methods.md#outlets)

**What this design still needs.** The summary ends with a list: 6,134 cf of WQv still to treat (about 4,090 sf of
bioretention or 5,112 sf of infiltration trench), 7,839 cf of Rev still to keep, 23,180 cf of 1-year runoff at the
pond to infiltrate or hold for 24 hours, about 46,200 cf of detention at the pond, and overflow routes for 53.5 cfs
(pond) and 4.7 cfs (creek corridor).

## What the report and spreadsheet contain { #report-and-spreadsheet }

**Print report** and **Download spreadsheet (CSV)** on the Summary step hold the same content, for a reviewer:

- project name, location, applicant, engineer, stage, date and calculator version;
- where the design stands on each of the Unified Sizing Criteria (here: Rev short by 7,839 cf, WQv short by
  6,134 cf, extended detention for 23,180 cf, detention about 28,200 cf for the 2- to 10-year storms and 46,200 cf
  for the 25- to 100-year storms, overflow route to show);
- values changed from the defaults (none for this example);
- the construction and long-term checklist, one row for each credit claimed (restoration, natural areas kept,
  prairie, disconnection, trees, bioretention, detention);
- rainfall for Polk County and the times of concentration;
- the site areas table: area, soil group, land cover today, development type, impervious area, roofs, streets,
  drives, lots, lawn, natural areas kept, restored area and prairie conversion for Homes and Creek corridor;
- site design measures: natural areas and woods condition, restoration depth and organic matter, trees and their
  credit, disconnection with the WQv held in the soil, and the street right-of-way and where its
  runoff goes;
- the practices table with the volume credited to each;
- methods in use and assumed values, each marked default or changed. The walk-through entries typed for this site
  (50 ft flow path, 20 ft width) are not assumed values, so the list still shows the defaults (25 ft, 10 ft);
- the results table above, the table for each outlet, the list of what the design still needs, and the WQv by
  source;
- warnings (none for this example).

## Related pages { #related-pages }

- [Site design and BMP calculator](bmp-calculator.md)
- [Calculator methods and equations](calculator-methods.md)
- [Site design practices](../site-design/index.md)
- [Credits for site design](../hydrology/credits.md)
- [Water quality volume](../hydrology/water-quality-volume.md) and
  [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md)
- [Iowa design rainfall lookup](../hydrology/rainfall.md#rainfall-lookup)
