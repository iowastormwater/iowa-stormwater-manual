---
title: Impervious area disconnection
description: Send roof and pavement runoff across restored lawn or natural areas as sheet flow instead of into gutters and pipes, and how that is credited toward the Rev, WQv and curve number.
---

# Impervious area disconnection

A roof whose downspouts empty into the storm sewer is **connected**: all its runoff leaves the site. The
same roof with its downspouts spilling onto a lawn is **disconnected**: in small storms the lawn soaks up the runoff
and nothing reaches the street. Pavement can be disconnected the same way, by draining its edge onto a strip of
restored soil or a natural area instead of into a curb and inlet.

Disconnection costs little but works only if the receiving ground can take the water, so it is paired with [soil quality restoration](soil-quality-restoration.md) or a preserved
[natural area](natural-areas.md).

!!! info "How this page was built"

    The volume credit uses the soil storage credit from 7.03 (2016), which 5.03 (2024) also applies to filter strips
    next to pavement. The curve-number adjustment for disconnected impervious area is the NRCS TR-55 method, given in
    2.05 and 2.07 (legacy). The design rules for downspouts and flow paths and the effective-impervious-area method are new.

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Site design](index.md). Turns roofs and pavement that drain to pipes into areas that drain to soil. |
    | **Unified Sizing Criteria** | Rev and WQv: the runoff held in the receiving soil. Larger storms: TR-55 disconnected-impervious curve number. |
    | **Typical uses** | House roofs onto yards; small commercial roofs onto lawns; driveways, walks, trails and parking lot edges onto lawn or native strips. |
    | **Site limits** | Receiving area restored or natural, sloped {{ v('sqr_adjacent_max_slope_pct') }} or less, with sheet flow; not toward foundations; not across walks or drives. |
    | **Relative cost** | Very low (splash blocks, downspout extensions, grading); the restored soil is the main cost. |
    | **Maintenance effort** | Low, but owners must keep downspouts disconnected and not regrade or pave the receiving area. |
    | **Winter performance** | Frozen soil takes little water; meltwater crossing a walk or drive refreezes. Plan overflow and icing paths. |

## When to use it

**Best fits**

- **Residential roofs**, especially in lot layouts where the back yard slopes away from the house.
- **Driveways and walks** that can drain sideways onto lawn.
- **Parking lot edges** without curb, draining onto a restored or native strip.
- **Trails and low-traffic roads** with grass shoulders.

**Less suited**

- **Large roofs** with a few big downspouts. Flow is too concentrated to spread; use a
  [planter](../filtration/planters-tree-trenches.md), [bioretention](../filtration/bioretention.md) or
  [rainwater harvesting](../reuse/rainwater-harvesting.md) instead.
- **Small lots** where the receiving area is too short or slopes toward a building or a neighbor.
- **Hotspots** (fueling, outdoor storage, heavy truck traffic): the runoff needs treatment first. See
  [Groundwater protection](../planning/principles/groundwater.md).
- <span class="cr">**Curbed streets.** Runoff from a curbed street goes to inlets and the storm sewer, so it cannot be disconnected.
  Treat it in practices that take street drainage: curb-cut [bioretention](../filtration/bioretention.md),
  [planters and tree trenches](../filtration/planters-tree-trenches.md), or a pond or wetland downstream. Streets
  without curb that drain to [grass swales](../pretreatment/grass-swales.md) or [bioswales](../conveyance/bioswales.md)
  are the exception.</span>
- **Very slow soils** (HSG D) and areas with a high water table: the restored topsoil still stores water, but expect
  soggy lawns if it is overloaded.

## Design criteria

Badges show the proposed [emphasis level](../about/emphasis-levels.md).

### Receiving area

- The receiving area is restored soil (at least {{ v('sqr_min_depth_in') }}; {{ v('sqr_target_depth_in') }}
  *(strongly recommended)*) or a preserved natural area with healthy soil. <span class="em em-essential">Essential</span>
  (for credit)
- Runoff stays as **sheet flow** across the area and does not gather in low spots, swales or ruts. Only the area that
  sheet flow crosses is counted. <span class="em em-essential">Essential</span> (7.03; 5.03)
- Slope of the counted area {{ v('sqr_adjacent_max_slope_pct') }} or less. <span class="em em-essential">Essential</span> (7.03)
- Grade the receiving area away from buildings. <span class="em em-essential">Essential</span>
- <span class="cr">The flow path does not cross another impervious surface before reaching the restored area, and ends at a vegetated
  area, swale or practice, not on a neighbor's property or a building. <span class="em em-essential">Essential</span></span>
- The receiving area is big enough to store the runoff (see [What it earns](#what-it-earns)).

### Roof downspouts

<div class="cr" markdown>

Best-practice starting points, based on other states' manuals:

- No more than {{ v('sd_disc_roof_max_sf_per_downspout') }} of roof to each disconnected downspout.
  <span class="em em-target">Target</span>
- Release the water at least {{ v('sd_disc_foundation_offset_ft') }} from the foundation onto a splash block, rock pad
  or small level spreader, so it leaves as sheet flow. <span class="em em-target">Target</span>
- At least {{ v('sd_disc_min_flow_length_ft') }} of pervious flow path below the release point.
  <span class="em em-target">Target</span> The soil storage check usually governs; some state manuals use longer
  paths (Maryland: 75 ft).

</div>

### Pavement edges

- Use the [filter strip](../pretreatment/filter-strips.md) rules from 5.03 (2024) for pavement draining onto a
  vegetated strip: no more than {{ v('strip_max_paved_flow_ft') }} of paved flow length, and a strip at least
  {{ v('strip_min_length_ft') }} long and at least {{ v('pt_strip_length_ratio', 'value') }} × the paved flow length.
  <span class="em em-essential">Essential</span> (5.03)
- Where flow leaves the pavement at a few points (curb cuts, low spots), spread it with a level spreader.

### Winter and safety

- <span class="cr">:material-snowflake: **Winter:** Never route roof or pavement runoff across a sidewalk, driveway, step or parking
  stall. Meltwater from roofs runs on sunny winter days and refreezes at night, making ice where people walk.
  <span class="em em-essential">Essential</span></span>
- <span class="cr">:material-snowflake: **Winter:** Downspout extensions and buried outlets can freeze shut or fill with ice. Give
  every downspout a surface overflow path away from the house for when the extension is frozen or the ground is
  frozen. <span class="em em-target">Target</span></span>
- <span class="cr">:material-snowflake: **Winter:** Do not use the receiving area for snow storage. Plowed snow piles compact the soil,
  bury the lawn in sand and concentrate salt. Pavement edges that drain onto lawn should be lined with salt-tolerant
  grass or natives (see [Tolerance for salt and ice melt](../planning/vegetation.md#tolerance-for-salt-and-ice-melt)).</span>
- Keep water from ponding near foundations, window wells and retaining walls. See
  [Safety and access](../planning/principles/safety.md).

## Construction

- Restore the receiving area as for [soil quality restoration](soil-quality-restoration.md), after all grading and
  house construction, and verify it.
- Install splash blocks, extensions or spreaders after final grading and before the lawn is seeded or sodded, so the
  water is spread from the first storm.
- Check grades: water must flow away from buildings and spread across the counted area.
- Show each disconnected downspout and its flow path on the record drawings.

## Operation and maintenance

| Activity | Schedule |
| --- | --- |
| Keep downspout extensions and splash blocks in place and pointed at the receiving area | Check spring and fall |
| Fill rills and ruts, reseed bare spots so flow stays spread | As needed |
| Do not reconnect downspouts to the storm sewer, regrade, or pave the receiving area (patios, sheds, parking) | Always |
| :material-snowflake: Clear ice dams at extension outlets; check the overflow path is open | After thaws |
| :material-snowflake: Rake out plow sand from pavement edges; reseed salt-killed turf | Spring |

!!! tip cr "For homeowners and HOA boards"
    If your downspouts empty onto the lawn, that is part of the neighborhood's stormwater system. Keep the extensions on,
    keep the lawn healthy, and check the HOA rules before adding a patio or connecting downspouts to a pipe. The
    disconnection, and the duty to keep it, should be written into the HOA documents or a recorded agreement.
    See [For HOA boards and property owners](../stormwater-in-iowa/hoa-guide.md).

## Cost

Very low: splash blocks, extensions and a little grading. Most of the cost is the restored soil, which the site
needs anyway.

## What it earns

### Rev and WQv: the soil storage credit

Disconnected runoff is credited by how much the receiving soil can hold, using the
[soil storage credit](soil-quality-restoration.md#soil-storage-credit-for-adjacent-impervious-area) (7.03; used for
filter strips in 5.03, 2024):

\[A_{imp,max} = A_{receiving} \times \frac{\text{soil storage} - {{ v('wq_rainfall_in', 'value') }} \text{ in}}{ {{ v('sqr_adjacent_divisor_in', 'value') }} \text{ in}}\]

- If the impervious area is no larger than \(A_{imp,max}\), its whole WQv is held in the soil, and so is its Rev.
- If it is larger, the volume held, \(A_{receiving} \times \text{excess} / 12\), counts toward the WQv and Rev, and the
  rest goes to a downstream practice.

<span class="cr">**Effective impervious area.** Impervious area whose WQv is fully held in the
receiving soil is left out of the impervious area used to size the downstream practice, for both the WQv and the
Rev. This gives the same answer as subtracting volumes, but is easier to show on a drainage map and to check.</span>

??? example cr "Worked example: parking lot edge"
    A parking bay 200 ft long drains sideways across 60 ft of pavement (12,000 sf) onto a 30 ft wide lawn strip
    (6,000 sf) with {{ v('sqr_target_depth_in') }} of restored topsoil at 5% organic matter, sloped 3%. The strip meets
    the 5.03 length rule: \(30 \text{ ft} \ge 0.5 \times 60 \text{ ft}\).

    | Step | Calculation | Result |
    | --- | --- | --- |
    | Excess storage | \(0.28 \times 8 - 1.25\) | 0.97 in |
    | Pavement the strip can fully treat | \(6{,}000 \times 0.97 / 1.1875\) | 4,900 sf, less than 12,000 sf |
    | Pavement WQv | \(12{,}000 \times 1.1875 / 12\) | 1,188 cf |
    | Volume held in the strip | \(6{,}000 \times 0.97 / 12\) | 485 cf (41% of the pavement WQv) |
    | Left for a downstream practice | \(1{,}188 - 485\) | 703 cf |

    To hold the whole pavement WQv, the strip would need \(12{,}000 \times 1.1875 / 0.97 = 14{,}700\) sf, about 73 ft
    wide. Or the remaining 703 cf can go to a downstream bioretention cell, which then holds 703 cf instead of
    1,188 cf (41% less).

### Curve number for larger storms

TR-55 adjusts the composite curve number when part of the impervious area is disconnected, if total impervious cover
is less than {{ v('sd_disc_cn_imp_max_pct') }} (TR-55 Figure 2-4; 2.05 and 2.07, legacy):

\[CN_c = CN_p + \frac{P_{imp}}{100}\,(98 - CN_p)\,(1 - 0.5R)\]

where \(CN_p\) is the pervious curve number, \(P_{imp}\) the percent impervious, and \(R\) the ratio of disconnected to
total impervious area. Above {{ v('sd_disc_cn_imp_max_pct') }} impervious, use the connected composite.

For a lot that is 25% impervious on HSG B soil:

| Pervious area | All connected (\(R = 0\)) | All disconnected (\(R = 1\)) |
| --- | :-: | :-: |
| Compacted lawn, not restored (\(CN_p\) = {{ v('sqr_cn_poor_hsg_b', 'value') }}) | 84 | 81 |
| Lawn with {{ v('sqr_target_depth_in') }} restored (\(CN_p\) = {{ v('sqr_cn_good_hsg_b', 'value') }}) | 70 | 66 |

Disconnection lowers the curve number 3 to 4 points; restoring the soil it drains onto lowers it 14 to 15 more. Using this adjustment
for credit is **proposed**; the open-space curve numbers are an open issue
([C-063](../reference/contradictions.md#c-063)).

- <span class="cr">:material-snowflake: **Winter:** These credits assume unfrozen soil. On frozen ground, disconnected runoff flows
  over the lawn to the street; downstream conveyance must carry it.</span>

Try your own site in the [Site design and BMP calculator](../tools/bmp-calculator.md). The calculator credits
disconnected roofs only. Driveways and walks on residential lots are taken to drain to the street, and their runoff is
treated with the street runoff ([street runoff](../tools/calculator-methods.md#street-runoff)).

## Design checklist

**Essential**

- [ ] Receiving area restored or natural, and verified.
- [ ] Sheet flow across the counted area; slope {{ v('sqr_adjacent_max_slope_pct') }} or less; graded away from buildings.
- [ ] Pavement edges meet the filter strip paved-length and strip-length rules.
- <span class="cr">[ ] No runoff routed across walks, drives, steps or parking stalls.</span>
- <span class="cr">[ ] Flow path ends at a vegetated area or practice, not a building or neighbor.</span>

<span class="cr">**Target**</span>

- [ ] No more than {{ v('sd_disc_roof_max_sf_per_downspout') }} of roof per downspout.
- [ ] Release at least {{ v('sd_disc_foundation_offset_ft') }} from the foundation onto a splash block or spreader.
- [ ] At least {{ v('sd_disc_min_flow_length_ft') }} of pervious flow path; soil storage check passes.
- [ ] Surface overflow path for frozen extensions.

<div class="cr" markdown>

**Winter**

- [ ] Snow storage kept off receiving areas.
- [ ] Salt-tolerant vegetation along pavement edges.

</div>

## References

- NRCS. *Urban Hydrology for Small Watersheds* (TR-55), Figure 2-4. 1986.
- Maryland Department of the Environment. *Maryland Stormwater Design Manual*, Chapter 5: disconnection of rooftop
  and non-rooftop runoff. 2000 (revised 2009).
- 2.07 LID Hydrology (Iowa DNR, legacy). Its disconnected-impervious method is on [Curve number and TR-55](../hydrology/curve-number-tr55.md) and [Credits for site design](../hydrology/credits.md).
