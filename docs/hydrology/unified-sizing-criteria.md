---
title: Unified Sizing Criteria
description: The five criteria (Rev, WQv, CPv, Qp, Qf) used to size stormwater practices in Iowa, and how to show a design meets them.
---

# Unified Sizing Criteria

The Unified Sizing Criteria (USC) are the five measures this manual uses to check that stormwater practices are big
enough. Designers use them to size practices. Reviewers use them to check that a plan does what it claims.

Three criteria deal with the small, frequent storms that cause most water quality problems and most stream erosion.
Two deal with larger storms and flooding. Together they replace the old approach of controlling only the peak flow of
one design storm.

This page states the criteria and how to show compliance. Method details are on linked pages:
[water quality volume](water-quality-volume.md), [off-site flow](offsite-flow.md),
[estimating detention storage](../detention/storage-estimating.md) and [storage routing](../components/storage-routing.md).
Local adoption choices are on [For local jurisdictions](../stormwater-in-iowa/jurisdictions.md).

!!! abstract "At a glance"

    | Criterion | Storm | Goal | Compliance is shown by |
    | --- | --- | --- | --- |
    | **Recharge volume (Rev)** (runoff reduction) | {{ v('rev_depth_in') }} of rain on impervious area | Keep runoff on site: infiltrate, reuse or hold it in soil. | Volume retained by practices, used or drained within {{ v('rev_drawdown_hr') }} |
    | **Water quality volume (WQv)** | {{ v('wq_rainfall_in') }} storm | Capture and treat runoff from about {{ v('wq_storm_exceedance_pct') }} of rain events. | Volume treated by practices |
    | **Channel protection volume (CPv)** | {{ v('cpv_storm_return_yr') }}, 24-hour storm | Protect downstream channels from erosion. | Peak release rate low enough to give at least {{ v('cpv_drawdown_min_hr') }} of extended detention |
    | **Overbank flood protection (Qp)** | {{ v('qp_storms_yr') }} storms | Avoid surcharging storm sewers and small-stream flooding. | Peak release rate at or below the allowable rate |
    | **Extreme flood protection (Qf)** | {{ v('qf_storms_yr') }} storms | Avoid flood damage downstream. | Peak release rate at or below the allowable rate, plus safe overflow paths |

    The recommended allowable rate for Qp and Qf is the peak rate from the site in its **natural condition** for the
    same storm, unless the local jurisdiction sets another basis. For the 5-year through 100-year storms this is
    strongly recommended rather than required. See [Allowable release rates](#allowable-release-rates).


!!! tip "Start with the site"

    Restoring soil, keeping existing woods and disconnecting roofs reduce these volumes. In the 10-acre residential
    [example](../site-design/index.md#what-it-adds-up-to), they cut the WQv left for downstream
    practices by 58% and the Rev by 63% ([step by step](../tools/calculator-example.md)). Try your own site in the [Site design and BMP calculator](../tools/bmp-calculator.md).

!!! tip "Other ways to comply"
    Some cities and counties may offer alternatives to site-by-site compliance, such as a local design storm
    of record, a city- or watershed-wide model that developers plug into, or regional facilities funded by a
    fee in lieu. See [Alternative compliance approaches](../stormwater-in-iowa/alternative-approaches.md).

## Why the criteria matter

The biggest change when land develops is **more runoff volume**. Roofs, pavement and compacted soil turn rain that
used to soak in into runoff. That extra volume erodes streams, raises flood risk and leaves less water to recharge
shallow groundwater and feed streams in dry weather. The largest changes, by percentage, come from the smallest and
most frequent storms.

1.04 shows this for a 40-acre single-family site in central Iowa (HSG B soils, 40% impervious, NOAA Atlas 14
rainfall, NRCS TR-55 model):

| Condition | Curve number | 1-year runoff volume ({{ v('rainfall_24hr_1yr_central_in') }}) | 1-year peak rate | 100-year runoff volume ({{ v('rainfall_24hr_100yr_central_in') }}) |
| --- | --- | --- | --- | --- |
| Natural (prairie or savanna, modeled as meadow), Tc 73.8 min | 58 | 25,000 cf | 1.4 cfs | 361,000 cf |
| Existing (row-crop agriculture), Tc 25.6 min | 74 | 103,000 cf | 25 cfs | 607,000 cf |
| Developed, 4 in of topsoil on open space (open space CN 69), Tc 17.0 min | 81 | 153,000 cf | 51 cfs | 706,000 cf |
| Developed, 8 in of topsoil on open space (open space CN 61) | 76 | 115,000 cf | not given | not given |

What this means:

- In the 1-year storm, the developed site makes about 50% more runoff than the farm field (50,000 cf, or 374,000
  gallons) and more than five times the natural runoff. Its peak rate is double the farm field and 36 times the
  natural rate.
- In the 100-year storm, runoff is 16% higher than the farm field (99,000 cf, or 741,000 gallons).
- Placing 8 inches of topsoil instead of 4 cuts the 1-year runoff by 25% (38,000 cf). The increase over the
  farm field drops from about 50% to 12%.
- Detention ponds that control only peak rates do not remove the extra volume. On larger rivers, where floods last
  days or weeks, that volume still adds to flooding. Subdrains and footing drains reduce groundwater recharge further.

**Reducing runoff volume should be the first priority.** Start with [better site design](../planning/better-site-design.md)
and [soil health](../planning/principles/soil-health.md), then size practices for what is left.

??? info "A second example from 3.01: a 20-acre site, peak rates"

    3.01 models a 20-acre area: natural prairie (CN 58, Tc 41.7 min), agriculture (CN 74, Tc 22.4 min), and
    post-development with 18 acres of single-family homes (40% impervious, HSG B, CN 76 with 8 in of soil quality
    restoration) and a 2-acre park (CN 61), Tc 16.1 min.

    | Storm | Natural peak | Agricultural peak | Post-development peak |
    | --- | --- | --- | --- |
    | 1-year | 0.79 cfs | 13 cfs | 18 cfs |
    | 10-year | 9.8 cfs | 41 cfs | 53 cfs |
    | 100-year | 37 cfs | 96 cfs | 118 cfs |

    The post-development 1-year peak is close to the natural **25-year** peak. Without soil quality restoration, the
    1-year peak would be about 36 cfs, closer to the natural 100-year peak. The 1-year runoff volume rises from
    12,100 cf (natural) to 54,800 cf (post-development).

    The rainfall depths in this example (2.63 in for the 1-year storm, 7.48 in for the 100-year) are not labeled
    in 3.01 and do not match central Iowa. See the open issue on unlabeled rainfall depths below.

**Pretreatment** is not one of the five criteria, but every practice needs it. Pretreatment catches coarse sediment,
trash and debris before they clog a practice, fill its storage or block its outlet. See
[Pretreatment](../pretreatment/index.md).

## Recharge volume (Rev): runoff reduction

Rev is the volume of runoff a site should keep from leaving as surface runoff. 1.04 (2024) calls this criterion
**runoff reduction**: the goal is not only groundwater recharge but using every practical method to reduce runoff
volume. It is met by:

- [Soil quality restoration](../site-design/soil-quality-restoration.md), with runoff from roofs and pavement directed onto the
  restored open space.
- [Rainwater harvesting and reuse](../reuse/rainwater-harvesting.md).
- Infiltration practices, and permeable pavement with raised subdrains, that hold a set volume to soak into the
  subsoil or stay in the soil or aggregate for plants to use.
- Other methods approved by the local jurisdiction.

### How much

\[
Rev\ (\text{cf}) = {{ v('rev_impervious_factor', 'value') }} \times \text{impervious area (sf)} \times \frac{\text{recharge depth (in)}}{12}
\]

- The manual default recharge depth is {{ v('rev_depth_in') }}. {{ v('rev_impervious_factor', 'value') }} is the
  runoff coefficient for impervious surfaces.
- The {{ v('rev_depth_in') }} depth is the manual default. It depends on the local jurisdiction, which may set its
  goal as retaining a smaller storm, such as {{ v('usc_rev_local_depth_in') }} (1.04;
  [Local options in the criteria](../stormwater-in-iowa/jurisdictions.md#local-options-in-the-criteria)). Whatever the local rule, designers should reduce runoff as much as they can; it is the first line of
  defense.
- Sites, or parts of sites, with less than {{ v('sqr_min_depth_in') }} of topsoil or
  [soil quality restoration](../site-design/soil-quality-restoration.md) count as {{ v('unrestored_open_space_impervious_pct') }}
  impervious when computing Rev. Compacted or poor soils make runoff even in small storms.

### Rules

- Show that practices reach the Rev **to the maximum extent possible**. Saying nothing is possible is not
  acceptable. Almost every site can use soil quality restoration, rainwater reuse or other ways to capture, use or
  infiltrate water.
- **If a site (or subwatershed) fully retains the Rev for the {{ v('rev_depth_in') }} storm, the WQv for that same
  area is met.** No further water quality practices are needed for it. <span class="cr">*Proposed addition:* water that soaks in or is reused
  carries no pollutants downstream, while WQv practices treat and release it; the Rev also covers the first inch of
  roof and pavement runoff, where most pollutants come from.</span>
- If the full Rev cannot be reached, add practices for the WQv. Any volume reduction achieved counts toward the WQv.
- Volume only counts toward Rev if it is used or drains away (into subsoil, by plant uptake or evaporation) within
  {{ v('rev_drawdown_hr') }}.

!!! warning "Infiltrating on difficult sites"

    <span class="em em-caution">Caution</span> Take care when infiltrating into subsoil on sites with contaminated soils, karst, high water tables, or in dense
    urban areas. Even there, green roofs, soil quality restoration and rainwater reuse can reduce runoff volume.
    Infiltration practices can also be used with a liner, set up to keep part of the soil and aggregate saturated.
    See [Groundwater protection](../planning/principles/groundwater.md).

**What counts toward Rev**

| Practice | Volume credited |
| --- | --- |
| [Rainwater harvesting and reuse](../reuse/rainwater-harvesting.md) | Volume expected to be used on site within a typical {{ v('rev_drawdown_hr') }} period |
| [Soil quality restoration](../site-design/soil-quality-restoration.md) | Volume held by the restored soil |
| [Bioretention](../filtration/bioretention.md), [tree trenches and planters](../filtration/planters-tree-trenches.md) | Aggregate below the subdrain that can drain into the subsoil within {{ v('rev_drawdown_hr') }}, plus water held in the voids of the soil and aggregate by internal water storage |
| [Infiltration trenches](../infiltration/trenches.md) and [bioswales](../conveyance/bioswales.md) | Aggregate below the subdrain that can drain within {{ v('rev_drawdown_hr') }} |
| [Permeable pavement](../infiltration/permeable-pavement.md) | Aggregate below the subdrain that can infiltrate within {{ v('rev_drawdown_hr') }} |
| [Wet ponds](../detention/wet-ponds.md) and [wetlands](../detention/wetlands.md) | Volume lost to evapotranspiration, shown by a [water balance](../components/water-balance.md) |

Size each practice for its own WQv. But if the site as a whole retains the full Rev, no more practices are needed for
the rest of the site's WQv.

- <span class="cr">:material-snowflake: **Winter:** Infiltration and soil storage slow down or stop when the ground is frozen, and
  snowmelt can deliver several weeks of runoff at once. Do not count on Rev practices during a thaw; make sure
  overflows work when the surface is frozen. Water that infiltrates carries road salt (chloride) with it, so limit
  salt in areas draining to infiltration practices. See [Winter operations and low-salt design](../planning/principles/winter.md).</span>

Credits for soil restoration, trees, natural areas and reuse are being collected on
[Credits for site design](credits.md).

??? example "Worked examples: Rev required and Rev achieved (3.01 Examples 1 to 3)"

    **Example 1. Rev required for 1 acre of impervious cover (43,560 sf)**

    \[Rev = {{ v('rev_impervious_factor', 'value') }} \times 43{,}560 \text{ sf} \times \frac{1 \text{ in}}{12} = 3{,}449 \text{ cf}\]

    **Example 2. A site that meets the full Rev with several practices**

    | Area | Description |
    | --- | --- |
    | A | 2 ac, 60% impervious (buildings, sidewalks), draining to 0.8 ac of open space with 8 in of soil quality restoration at 5% organic matter ({{ v('sqr_storage_8in_5pct_in') }} of water storage). |
    | B | 1 ac, 70% impervious, draining to bioretention cell 1. Cell footprint = 5% of the impervious area drained; 12 in of aggregate below the subdrain; internal water storage in 24 in of aggregate and modified soil; porosity 30%. |
    | C | 2 ac of permeable pavement area, 90% impervious. Permeable surface = 1/3 of the paved parking area; 10 in of aggregate below the subdrain; porosity 30%. |
    | D | 1 ac, 40% impervious, draining to bioretention cell 2. Footprint = 15% of the impervious area drained; 13 in of aggregate below the subdrain plus 24 in of internal water storage; porosity 30%. |

    Storage provided:

    - Soil quality restoration: 0.8 ac × 43,560 sf/ac × 2.22 in / 12 = 6,447 cf (more than the 4,138 cf needed).
    - Bioretention cell 1: 0.035 ac = 1,525 sf × 3 ft (internal water storage) × 0.30 = 1,372 cf.
    - Permeable pavement: 0.60 ac = 26,136 sf × 0.833 ft × 0.30 = 6,534 cf (more than the 6,207 cf needed).
    - Bioretention cell 2: 0.060 ac = 2,614 sf × 3.083 ft × 0.30 = 2,418 cf.

    | Practice | Area (ac) | Impervious | Rev of its area (cf) | From upstream (cf) | Total to practice (cf) | Retained (cf) | Retained | Passed downstream (cf) | Flows to |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | Soil quality restoration | 2.00 | 60% | 4,138 | 0 | 4,138 | 4,138 | 100% | 0 | Bioretention cell 1 |
    | Bioretention cell 1 | 1.00 | 70% | 2,414 | 0 | 2,414 | 1,372 | 57% | 1,042 | Bioretention cell 2 |
    | Permeable pavement | 2.00 | 90% | 6,207 | 0 | 6,207 | 6,207 | 100% | 0 | Bioretention cell 2 |
    | Bioretention cell 2 | 1.00 | 40% | 1,379 | 1,042 | 2,421 | 2,418 | about 100% | 3 | Leaves site |

    The deepest aggregate layer to drain is 13 in. To drain it in {{ v('rev_drawdown_hr') }}, the subsoil must
    infiltrate at least 13 in / 72 hr = 0.18 in/hr. If site soils can do that, the full Rev is met.

    **Example 3. Poor soils: the Rev cannot be fully met**

    Same site, but the subsoil is assumed not to infiltrate. The aggregate below the subdrains is left out of the
    bioretention cells (only the 24 in of internal water storage counts), and the permeable pavement has only 3 in
    of aggregate below its subdrain, which gets no credit.

    | Practice | Rev of its area (cf) | From upstream (cf) | Total to practice (cf) | Retained (cf) | Retained | Passed downstream (cf) |
    | --- | --- | --- | --- | --- | --- | --- |
    | Soil quality restoration | 4,138 | 0 | 4,138 | 4,138 | 100% | 0 |
    | Bioretention cell 1 (1,525 sf × 2 ft × 0.30) | 2,414 | 0 | 2,414 | 915 | 38% | 1,499 |
    | Permeable pavement | 6,207 | 0 | 6,207 | 0 | 0% | 6,207 |
    | Bioretention cell 2 (2,614 sf × 2 ft × 0.30) | 1,379 | 7,706 | 9,085 | 1,568 | 17% | 7,518 |

    | Whole site (6.00 ac, 68% impervious) | Volume | Depth over the site |
    | --- | --- | --- |
    | Rev target | 14,139 cf | 0.65 in |
    | Retained | 6,621 cf (47%) | 0.30 in |
    | Leaves site | 7,518 cf (53%) | 0.35 in |

    The site falls short of the Rev, so practices must be added or sized for the WQv of the unmet part.

!!! warning "Correction"

    - 3.01 reports the retained volumes in the Example 2 and 3 side calculations in "SF". They are cubic feet (cf).
    - Example 2, bioretention cell 2: 2,614 sf × 3.083 ft × 0.30 = **2,418 cf**, not 2,421 cf. The cell retains
      all but about 3 cf of its Rev, which does not change the conclusion.
    - Example 2: 13 in / 72 hr = **0.18 in/hr** (3.01 prints 0.183).
    - Example 3: total to bioretention cell 2 is 1,379 + 7,706 = **9,085 cf** (3.01 prints 9,086, a rounding
      difference). All other values check.

## Water quality volume (WQv)

The WQv is the runoff from the {{ v('wq_rainfall_in') }} water quality storm. About {{ v('wq_storm_exceedance_pct') }}
of rain events in Iowa are this size or smaller, so practices sized for it capture and treat most of the runoff from a
site. Practices that treat the WQv can typically be expected to reduce total suspended solids (TSS) by about
{{ v('usc_tss_reduction_pct') }}.

How to calculate the WQv, the runoff coefficient Rv, the rule for unrestored open space, the adjusted curve number
and the WQv peak flow are on one page: **[Water quality volume](water-quality-volume.md)**. Try the
[Site design and BMP calculator](../tools/bmp-calculator.md).

- Compliance is shown by designing practices for the WQv and showing, with calculations, how the practices together
  treat it. See [Showing compliance](#showing-compliance).
- Where local watershed problems call for it (for example bacteria, nitrogen or phosphorus impairments), choose
  practices known to remove those pollutants. See [Choosing practices](../planning/choosing-practices.md).
- Use several practices in a [treatment train](../planning/choosing-practices.md) so that if one fails, runoff does
  not leave the site untreated.
- Credit volume already retained for the Rev toward the WQv.

## Channel protection volume (CPv)

Under natural conditions very little rain becomes runoff. After development, small storms make much more runoff and
much higher peaks. Urban streams then carry high flows more often and for longer, and the banks erode. Most bank and
channel erosion along small urban streams comes from these frequent storms. Stream designers often treat a
{{ v('usc_channel_forming_storm_yr') }} storm as the channel-forming event that sets a stable channel's width and depth.

<figure markdown>
  ![A tall, eroded creek bank with tree roots exposed. A concrete manhole riser stands fully exposed on the bank above the water.](../assets/images/hydrology/unified-sizing-criteria/goose-creek-davenport.jpg){ loading=lazy }
  <figcaption>Figure 4.3-1. Goose Creek, Davenport (about 5 square miles). The area developed in the 1950s, with more growth upstream in the late 1990s. The stream has cut down, widened and moved; a manhole that was almost fully buried when built now stands more than 10 feet above the channel (photo early 2020s).</figcaption>
</figure>

<figure markdown>
  ![A steep, raw dirt bank about the height of a house drops from back yards to a rocky stream. Houses with decks sit at the top of the bank.](../assets/images/hydrology/unified-sizing-criteria/fourmile-creek-tributary-des-moines.jpg){ loading=lazy }
  <figcaption>Figure 4.3-2. Tributary to Fourmile Creek, Des Moines (about 500 acres). Built in the late 1990s and early 2000s with detention basins that did not control small storms. Within 10 years the stream was eroding next to new homes; the homeowners' association raised dues to pay for stream repairs and pond dredging.</figcaption>
</figure>

<figure markdown>
  ![A deeply cut stream channel with broken rock in the bottom and a large concrete pipe exposed across the channel.](../assets/images/hydrology/unified-sizing-criteria/beaver-creek-tributary-johnston.jpg){ loading=lazy }
  <figcaption>Figure 4.3-3. Tributary to Beaver Creek, Johnston (about 370 acres). By 2008 the stream had cut down to a 24-inch sanitary sewer trunk main. In 2011 large storms washed out another section of sewer and manholes, sending sewage into the creek and requiring months of bypass pumping.</figcaption>
</figure>

Other Iowa examples in 1.04: Little Walnut Creek in Urbandale has a 15-foot eroded bank 30 to 40 years after
development started; a tributary to Walnut Creek in Clive went from about 1 foot deep and 2 feet wide when the area
was platted to about 15 feet deep and 40 feet wide.

### Criteria

1.04 sets channel protection as three complementary measures:

1. **Extended detention of the CPv storm.** Hold the {{ v('cpv_storm_return_yr') }}, 24-hour storm and release it
   over at least {{ v('cpv_drawdown_min_hr') }}. This cuts the frequency, size and duration of near-bankfull flows.
   The CPv is the storage needed to keep the outflow at or below the extended detention release rate.
2. **Velocity control and energy dissipation.** Use velocity control, energy dissipation, streambank stabilization
   and erosion prevention wherever needed in the drainage system. See [Outfalls and energy dissipation](../components/outfalls.md).
3. **Stream buffers** on the development site. See [Stream buffers](#stream-buffers).

Notes:

- The CPv rainfall depth varies across Iowa. See [Iowa design rainfall](rainfall.md).
- As an alternative to a detention basin, the CPv can be met by enlarging water quality practices: use the CPv runoff
  volume in place of the WQv in their sizing.
- Practices must also meet their own CPv limits, such as the allowable ponding depth (for basins, at most
  {{ v('cpv_ponding_max_ft') }} above the lowest outlet). See each practice page.
- A local jurisdiction may choose not to enforce the CPv for sites that discharge directly into a lake (1.04 gives
  Easter Lake in Des Moines as an example), where lower small-storm peaks will not affect any stream channel.

### How to meet it

Compliance is shown by the **release rate**, not by a storage volume. The final routing must show that the peak
outflow in the CPv storm does not exceed the allowable release rate that gives a {{ v('cpv_drawdown_min_hr') }}
drawdown.

1. Model pre- and post-development runoff hydrographs with software that runs the NRCS TR-20 or TR-55 methods.
2. Find the allowable peak outflow that gives the extended drawdown (ratio of outflow to inflow from the unit peak
   discharge). **This rate is the compliance measure.**
3. Make a **preliminary** estimate of storage to get an early idea of the basin's volume and surface area. This
   estimate is not used to show compliance.
4. Design the practice and its outlet, then route the CPv storm through it to confirm the peak outflow.

The step-by-step procedure (ratio chart, storage estimate, orifice size) is on
[Estimating detention storage](../detention/storage-estimating.md); final routing is on
[Storage routing](../components/storage-routing.md). The smallest orifice and what to do when the computed orifice is
smaller are on [Outlet structures](../components/outlets.md) (currently {{ v('min_orifice_in') }}).

- *Full drawdown within {{ v('cpv_drawdown_max_hr') }} is recommended in the Engineering Technical Documents template
  but is not stated in 3.01 (proposed).*
- <span class="cr">:material-snowflake: **Winter:** Small CPv orifices are the first part of an outlet to freeze or clog with ice and
  debris. Use trash racks and outlet designs that keep the orifice below the ice and let water reach the next stage
  if it blocks. See [Outlet structures](../components/outlets.md).</span>

## Overbank flood protection (Qp)

The Qp criterion is meant to:

- **Prevent local flash flooding from surcharged storm sewers.** Most jurisdictions size new storm sewers for the 5-
  or 10-year storm; some older systems were built for the 2-year. Runoff from new development should not exceed the
  capacity of the pipes downstream.
- **Reduce overbank flooding in small urban watersheds** in these moderate storms.

It needs practices with enough temporary storage to hold peak release rates to the allowable rates below. To show
compliance, the final routing shows the release rate from the site for each storm, compared with the natural-condition
rate for the same storm (or the local requirement). For the 2-year storm the release rate should not exceed the
natural-condition rate. For the 5- and 10-year storms, holding the release to the natural-condition rate is strongly
recommended.

| Storm | Recommended release rate not to exceed |
| --- | --- |
| 2-year | 2-year peak rate, natural conditions |
| 5-year | 5-year peak rate, natural conditions |
| 10-year | 10-year peak rate, natural conditions (some jurisdictions also check against the 5-year peak rate for existing conditions) |

- Do not use the modified rational method for preliminary or final design of detention storage.
  <span class="em em-advisory">Advisory</span>

## Extreme flood protection (Qf)

The Qf criterion covers the largest storms, up to and beyond the 100-year storm. The goal is to prevent higher peak
rates from development, so that downstream property and infrastructure are not damaged and the area flooded in the
100-year storm does not grow. The natural-condition rates below are strongly recommended.

| Storm | Recommended release rate not to exceed |
| --- | --- |
| 25-year | 25-year peak rate, natural conditions |
| 50-year | 50-year peak rate, natural conditions |
| 100-year | 100-year peak rate, natural conditions |

Some jurisdictions also check that these release rates do not exceed the 5-year peak rate for existing conditions.

- Do not use the modified rational method for preliminary or final design of detention storage.
  <span class="em em-advisory">Advisory</span>
- Some communities set standards for even larger storms, such as the 500-year. These usually require a safe overflow
  path that avoids buildings, or buildings set a given height above the high water. See [Overland flow](#overland-flow-and-floodplains).
- <span class="cr">Check the 500-year storm on every project for safety. Practices are not sized for it, and small
  practices cannot hold it. Show where it goes: a safe bypass around or over each practice, and an overflow path to
  the street or a channel that keeps water away from buildings.</span>
- Developments must also meet the National Flood Insurance Program, administered by FEMA and the Iowa DNR. See
  [Regulations and permits](../stormwater-in-iowa/regulations.md).
- A jurisdiction may relax Qp and Qf where every downstream conveyance and receiving water can carry the peak from
  the development without flood damage (for example, a site just upstream of a large pond or lake). A downstream
  analysis may be required to justify it.

**Why not the old "100-year out at the 5-year rate" rule?** Some Iowa jurisdictions have required the 100-year
outflow to stay below the existing 5-year peak, so that pipes sized for the 5-year storm would not surcharge. Many of
those basins were sized with the modified rational method or similar methods that likely gave less storage than the
methods in this manual, and few controlled the small, frequent storms that make most of the yearly runoff.
The same-storm natural-condition rule is usually stricter than the 5-year existing rule for storms smaller than the
50-year; the 5-year existing rule may be stricter for the 50- and 100-year storms.

Jurisdictions may strongly recommend stricter release rates where downstream storm sewers, channels or basins are
short of capacity.

## Allowable release rates

**Natural conditions** are "meadow in good condition", with a time of concentration that fits that land use, on the
site's own hydrologic soil groups (HSG). **Existing conditions** are the land uses and site conditions just before the
proposed development.

| HSG | Curve number, meadow in good condition |
| --- | --- |
| A | {{ v('cn_meadow_hsg_a') }} |
| B | {{ v('cn_meadow_hsg_b') }} |
| C | {{ v('cn_meadow_hsg_c') }} |
| D | {{ v('cn_meadow_hsg_d') }} |

1. Find the share of the site in each HSG.
2. Weight the meadow curve numbers by those shares.
3. If the weighted value is above the maximum, use the maximum. Whatever the soils, the natural condition should use
   no more than CN {{ v('natural_cn_max') }}, which limits release rates to about what HSG C soils would produce.
4. A jurisdiction may strongly recommend a stricter cap. A cap of CN {{ v('natural_cn_local_cap') }} sets release rates similar to
   HSG B soils. It is recommended where the need to reduce downstream flooding is greatest: areas with frequent
   flooding, or homes close to the floodplain. It can apply to a watershed or the whole jurisdiction.

The current default basis is: {{ v('release_rate_basis') }}. Whether the 5-year existing check is the manual default
or a local option is an open issue.

The time of concentration method for natural conditions also controls the allowable rate. See
[Time of concentration](time-of-concentration.md).

??? info "Choosing the cap: CN 58 vs CN 71 (3.01 appendix, based on the Ankeny stormwater management study)"

    3.01 estimated detention storage (with the [9.02 estimating method](../detention/storage-estimating.md)) to meet
    every storage criterion from the CPv to the 100-year storm, for watersheds of 2.5 to 640 ac, HSG B and C soils,
    25% to 85% impervious, with and without soil quality restoration, and basin slopes of 2% and 4%. It compared
    release rates based on CN 58 with release rates based on CN 71 for HSG C soils.

    **Main finding.** Using CN 58 adds little land. The area flooded by the 100-year storm grows by about 1% to 14%,
    which is less than 0.1% to 0.8% of the area draining to the basin. Increases were largest for small watersheds
    and for watersheds with more open space. Meanwhile, release rates drop sharply.

    **Why.** The CPv drives the basin footprint. The CPv release rate depends on the ratio of outflow to inflow
    needed for a 24-hour drawdown, not on soil type, so the natural-condition cap does not change it. CPv basins need
    about 2% to 8% of the watershed (more for small and highly impervious watersheds). Once that footprint is set,
    the stricter cap needs only 0.6 to 1.7 ft more water depth in the larger storms.

    | Watershed (ac) | Increase in 100-year flooded area, CN 58 vs 71 (range of cases) | Share of watershed needed for CPv (range) |
    | --- | --- | --- |
    | 2.5 | 8.4% to 13.3% | 3.9% to 7.7% |
    | 5 | 7.7% to 13.4% | 3.6% to 7.3% |
    | 10 | 7.1% to 13.6% | 3.3% to 6.9% |
    | 20 | 5.6% to 11.3% | 3.1% to 6.5% |
    | 40 | 4.3% to 9.3% | 2.9% to 6.3% |
    | 80 | 3.2% to 6.0% | 2.9% to 6.3% |
    | 160 | 2.3% to 5.5% | 2.8% to 6.1% |
    | 320 | 1.8% to 2.7% | 2.7% to 5.9% |
    | 640 | 1.2% to 1.9% | 2.6% to 5.7% |

    **Difference in release rates.** With CN 71, allowable outflow is about 180% to 220% higher in the 10-year storm
    and about 90% to 115% higher in the 100-year storm. For example, for an 80-acre watershed in central Iowa, the
    allowable 10-year release is 21.3 cfs with CN 58 and 66.9 cfs with CN 71. Differences are larger for the 2- and
    5-year storms (not studied) and for HSG D soils.

    The study used the lag equation for Tc (97.4 min for CN 58 and 69.5 min for CN 71). The main finding holds only
    where site grades allow basin high water to rise by the amounts above. Assumed basin shape: about twice as long
    as wide, 6:1 side slopes below the CPv level and 4:1 above.

## Multi-stage outlets

A basin that meets both water quality and flood criteria usually needs an outlet with several stages. Large weirs and
pipes cannot restrict small storms enough for extended detention; small openings cannot pass the allowable flow in
large storms.

- The **lowest stage** is a small orifice, perforated riser or small pipe that controls the CPv.
- **Higher stages** (larger openings, weirs on the front and sides of the intake) take over as water rises in larger
  storms.
- The outlet structure usually discharges to a pipe or culvert that may be the final control in the largest storms.
- Most storage practices also have a separate **auxiliary spillway** that defines the overflow path for very large
  storms.

<figure markdown>
  ![Top, side and front views of a box intake. Stage 1 is a small pipe or orifice at the bottom of the front face, stage 2 a weir on the front of the intake, stage 3 weirs on the sides, with an outfall pipe leaving the base and an emergency spillway in the embankment.](../assets/images/hydrology/unified-sizing-criteria/multi-stage-outlet-features.png){ loading=lazy }
  <figcaption>Figure 4.3-4. Features of a multi-stage outlet (3.01 Figure 3.01-2.5-A).</figcaption>
</figure>

<figure markdown>
  ![Four side views of the same basin and outlet. Dry weather: no water. Up to the CPv storm: water stands low and leaves only through the small orifice. Overbank storms: water reaches the weir on the intake. Extreme storms: water may pass over the auxiliary spillway while still meeting release rates.](../assets/images/hydrology/unified-sizing-criteria/multi-stage-outlet-operation.png){ loading=lazy }
  <figcaption>Figure 4.3-5. A multi-stage outlet at different storm levels (3.01 Figure 3.01-2.5-B).</figcaption>
</figure>

Outlet design details are on [Outlet structures](../components/outlets.md) and
[Embankments, spillways and dam safety](../components/embankments.md).

## Which practices address which criteria

Practices work in different ways. Some are better at water quality, some have more storage for flood control.

| Practice | Rev | WQv | CPv | Qp | Qf |
| --- | --- | --- | --- | --- | --- |
| [Green roofs](../reuse/green-roofs.md) ¹ | Primary | Primary | Possible | Reduces | Reduces |
| [Rainwater harvesting](../reuse/rainwater-harvesting.md) ¹ | Primary | Primary | Possible | Reduces | Reduces |
| [Soil quality management and restoration](../site-design/soil-quality-restoration.md) ¹ | Primary | Primary | Reduces | Reduces | Reduces |
| [Native landscaping](../planning/vegetation.md) ¹ | Primary | Primary | Reduces | Reduces | Reduces |
| [Tree filter systems](../filtration/planters-tree-trenches.md) ¹ | Primary | Primary | Reduces | Reduces | Reduces |
| [Infiltration trenches](../infiltration/trenches.md) ¹ | Primary | Primary | Possible | Reduces | Reduces |
| [Bioretention](../filtration/bioretention.md) | Primary | Primary | Possible | Adaptable | Adaptable |
| [Bioswales](../conveyance/bioswales.md) ² | Primary | Primary | Reduces | Little or none | Little or none |
| [Infiltration basins](../infiltration/basins.md) | Primary | Primary | Primary | Possible | Possible |
| [Permeable pavement](../infiltration/permeable-pavement.md) ³ | Primary | Primary | Possible | Adaptable | Adaptable |
| [Constructed stormwater wetlands](../detention/wetlands.md) | Little or none | Primary | Possible | Possible | Possible |
| [Traditional dry detention](../detention/dry-detention.md) | Little or none | Little or none | Little or none | Primary | Primary |
| [Extended dry detention](../detention/dry-detention.md) | Little or none | Little or none | Primary | Primary | Primary |
| [Wet ponds](../detention/wet-ponds.md) | Little or none | Primary | Primary | Primary | Primary |
| Combinations of water quality and quantity practices | Primary | Primary | Primary | Primary | Primary |
| [Detention retrofits](../detention/retrofits.md) | Adaptable | Adaptable | Adaptable | Adaptable | Adaptable |

**Primary** = primary use. **Possible** = possible use. **Adaptable** = may be adapted to address it.
**Reduces** = may reduce the requirement or partly address it. **Little or none** = not usually applicable.

1. These practices can reduce runoff or lower curve numbers, which shrinks the storage needed for flood control.
2. Bioswales carry runoff from larger storms but usually lack the volume to reduce peak rates much.
3. Permeable pavement may need underground detention chambers to meet Qp and Qf.

## Where practices go and who owns them

Every development should have a defined stormwater strategy: where practices will be, who will own them and who will
maintain them. Criteria not assigned to a downstream regional facility should be met at the site, unless the local
jurisdiction exempts them.

<figure markdown>
  ![A planted bioretention cell with an overflow structure in a small commercial site, with people inspecting it.](../assets/images/hydrology/unified-sizing-criteria/site-scale-bioretention.jpg){ loading=lazy }
  <figcaption>Figure 4.3-6. Site scale: a bioretention and detention practice at a small commercial site.</figcaption>
</figure>

<figure markdown>
  ![A large wet detention pond with a fountain and an outlet structure, surrounded by turf and new buildings.](../assets/images/hydrology/unified-sizing-criteria/regional-wet-pond.jpg){ loading=lazy }
  <figcaption>Figure 4.3-7. Regional: a wet detention pond managing runoff from several developments covering hundreds of acres.</figcaption>
</figure>

| | Site or development scale | Regional management area |
| --- | --- | --- |
| **Benefits** | Treats runoff closest to the source; most effective at quality and quantity if built and maintained well. Treatment trains handle more pollutants, and other practices pick up the slack if one fails. Saves on pipes, culverts and channels. Fits into private landscaping. | Fewer practices to build, inspect and maintain. Can be built on a separate site, before, during or after upstream development. Fewer parties need vegetation and maintenance expertise. Economy of scale. Maintenance access on public land or on easements over a private outlot. Can double as a park or natural area with trails. |
| **Challenges** | Many practices to build, inspect and maintain. Hard to protect practice areas during construction on small sites. Relies on private owners to build and maintain, and on many parties having the skills. Jurisdictions may need maintenance agreements and easements (entry, access routes). Hard to keep practices on single-family lots as owners change. No assurance that homeowners' associations will fund maintenance. Off-site runoff complicates sizing ([Off-site flow](offsite-flow.md)). | Less use of treatment trains, so correct installation and maintenance matter more. Usually relies on public ownership or a private association larger than one HOA. May need larger pipes to bring runoff to it. Funding and land: how to pay for it, or set land aside, before or during upstream development. Public staff need the time, training and money for maintenance, including native vegetation. |

Hybrids also work. For example, each commercial site meets the water quality criteria on site, while ponds and
wetlands on public land or common areas meet the quantity criteria.

**Public or private ownership.** Public bodies rarely take on site-scale practices. Public ownership suits regional
areas that serve many parcels, giving permanent access for recreation and maintenance. It also suits practices on a
stream or concentrated flow path with a large drainage area, where maintenance needs and the hazard if the practice
fails are greater. Consider nearby trails, greenbelts and other public uses. See
[Maintenance and ownership](../planning/principles/maintenance.md).

## Overland flow and floodplains

Storms larger than the 100-year storm can and will happen. They will exceed the capacity of storm sewers and
detention basins.

**Overland flow**

- Use auxiliary spillways to define where water goes when a storm exceeds a practice's capacity. Direct flow away
  from buildings and infrastructure, toward a concentrated flow path.
- Place the part of each concentrated overland flow path across private property that the 100-year storm floods
  inside an easement, so buildings and grading cannot block it.
- Elevate or protect buildings next to detention practices or concentrated flow paths to at least
  {{ v('structure_freeboard_100yr_ft') }} above the 100-year high water.
- Protect buildings next to streams with FEMA-mapped floodplains, or in watersheds larger than
  {{ v('usc_freeboard_watershed_ac') }}, to {{ v('structure_freeboard_floodplain_ft') }} above the 100-year high water.
- Review where water would go in a {{ v('usc_overflow_review_storm_yr') }} storm. Make sure the flow path is well
  defined and buildings are outside the area it floods (recommended). See
  [Larger storms and changing rainfall](../planning/principles/larger-storms.md).
- <span class="cr">:material-snowflake: **Winter:** Do not use overflow paths or auxiliary spillways for snow storage. Snow piles and
  ice can block them during a rain-on-snow event, when frozen ground already makes runoff high.</span>

**Floodplain management**

Wide floodplains with room to store water slow floods down. Filling them raises flood depths and speeds the flood
crest downstream.

- Avoid development or fill in areas the 100-year storm floods, as far as possible.
- Follow local, state and federal floodplain rules. See [Regulations and permits](../stormwater-in-iowa/regulations.md).
- Local ordinances should set protection for new or existing buildings in the floodplain: flood protection
  elevations, allowed uses and floodproofing methods.

### Stream buffers

Keep buffers along streams and other major concentrated flow paths. Buffers keep floodplain width and habitat, give
water quality benefits, protect streamside property from flooding, and leave room to reach the stream for repairs.
Public ownership or easements are recommended. Width varies by site; set it to include the items below.

<figure markdown>
  ![Cross-section of a stream valley with houses on both sides. Labels show the stream, expected stream movement, a slope projected from the lowest creek elevation to the surface, a past stream location, a trail or access path, the area flooded by the 100-year storm, a 5-foot setback zone, the recommended buffer width and the minimum building setback.](../assets/images/hydrology/unified-sizing-criteria/stream-buffer-elements.jpg){ loading=lazy }
  <figcaption>Figure 4.3-8. Elements of a stream buffer. Source: RDG; Walnut Creek Watershed Master Plan (as printed in 3.01, which labels the slope 4-to-1).</figcaption>
</figure>

| Feature within or next to the buffer | Public ownership | Private ownership |
| --- | --- | --- |
| Stream width (bottom width or wetted area at normal base flow) | Yes | Yes |
| Expected or past stream movement (meanders) | Yes | First-order streams or larger |
| Stable slope projected from the lowest creek elevation (toe of bank) to the ground above the bank: {{ v('usc_buffer_slope_projection_h') }} | Yes | Yes |
| Reserved path for access and maintenance | At least one side. First-order streams or larger: both sides; consider a paved or improved surface on one side. | At least one side. First-order streams or larger: both sides preferred; consider a paved or improved surface on one side where the public has access. |
| Area flooded by the 100-year storm (some jurisdictions use the 500-year) | Yes | Yes |
| Extra {{ v('usc_buffer_extra_setback_ft') }} setback inside the easement beyond all items above | Yes | First-order streams or larger |
| Building setback outside the buffer easement | Yes | First-order streams or larger |

- The 100-year conveyance should include any regulatory FEMA floodplain or floodway.
- **Access path** (1.04): at least {{ v('usc_buffer_access_path_width_ft') }} wide, cross slope no more than
  {{ v('access_path_cross_slope_max_pct') }} ({{ v('usc_access_cross_slope_pref_pct') }} or less recommended),
  longitudinal slope no more than {{ v('access_path_long_slope_max_pct') }}. Wider if larger equipment is needed. Paths
  on both sides may be wise along larger streams. Mow the path to keep out trees and brush
  ({{ v('usc_buffer_path_mowing') }}). In older neighborhoods, crews often must work around houses, fences and sheds; reserve the
  path now.
- Plant the buffer with deep-rooted, site-appropriate, erosion-resistant native vegetation. See
  [Native landscaping and vegetation](../planning/vegetation.md).
- For small drainage paths on private property, buffer elements may be reserved in an easement.
- For first-order or larger streams that stay on private property, keep the buffer in an area where occupied
  buildings are not allowed (recommended).
- <span class="cr">:material-snowflake: **Winter:** Do not push snow from streets or parking into stream buffers. Salt-laden snowmelt
  harms buffer plants and goes straight to the stream.</span>

!!! info "Buffer slope differs between 3.01 and 1.04"

    3.01 (2019, Table 3.01-3.3 and Figure 3.01-3.4) projects the stable slope at **4:1 maximum** from the lowest creek
    elevation. 1.04 (2024) says **3 (horizontal) to 1 (vertical)** from the toe of the bank. Both are current
    chapters, so the committee needs to choose. This page shows the newer 1.04 value as a proposed value.

For more on stream restoration and buffers, see the DNR Iowa River Restoration Toolbox.

## Downstream analysis

Detention can delay a site's peak so that it lines up with peaks from other areas ("peak matching"). The combined
flow downstream can then rise even though the site's own peak did not. 1.04 recommends a downstream hydrologic
analysis to the point where the site is {{ v('downstream_ten_pct') }} of the drainage area. When it can be waived is
an open issue. See [Downstream hydrologic assessment](downstream-assessment.md).

## Showing compliance

The designer shows the local jurisdiction how the locally adopted parts of the USC are met. Submit a narrative with
supporting calculations showing that pre- and post-development models are built correctly and practices are sized
properly, plus pre- and post-project drainage maps showing the area draining to each practice and its
characteristics. The report format is on [Stormwater management plan](../plans/stormwater-management-plan.md).

**Rev and WQv**

1. Identify the site-scale practices used for the required volume, and any regional or other off-site practices used
   for the rest.
2. Give a narrative and calculations showing each practice is designed for its share.
    - If a regional practice is used, show it has capacity for this site and every other area it serves.
    - If several practices are used, give a summary table of each one's share.

| Example: Rev | Volume |
| --- | --- |
| Bioretention cell A | 2,000 cf |
| Bioretention cell B | 3,000 cf |
| **Total provided** | **5,000 cf** |
| Total required | 4,700 cf |

| Example: WQv | Volume |
| --- | --- |
| Bioretention cell A | 2,000 cf |
| Bioretention cell B | 3,000 cf |
| Bioswale | 5,000 cf |
| Regional stormwater wetland (share shown for this parcel) | 10,000 cf |
| **Total provided** | **20,000 cf** |
| Total required | 19,500 cf |

**CPv**

1. Identify the site-scale or regional practices used for the CPv.
2. Give final routing results showing the peak outflow in the CPv storm does not exceed the allowable release rate for
   a {{ v('cpv_drawdown_min_hr') }} extended drawdown.

**Qp and Qf**

1. Identify the site-scale or regional practices used for these storms.
2. Give final routing results showing the peak outflow in each storm does not exceed the allowable release rate set by
   the local jurisdiction.

For CPv, Qp and Qf, give a summary table for each practice that provides temporary storage:

| Storm | Allowable release rate (cfs) | Adjustment for upstream flows (cfs) | Target release rate (cfs) | Post-development release rate (cfs) | Peak volume stored (watershed-inches) ¹ | High water elevation (ft) ² |
| --- | --- | --- | --- | --- | --- | --- |
| 1-year (CPv) | | | | | | |
| 2-year | | | | | | |
| 5-year | | | | | | |
| 10-year | | | | | | |
| 25-year | | | | | | |
| 50-year | | | | | | |
| 100-year | | | | | | |

1. Converting peak storage to a depth over the area served is a useful check: does the volume stored look reasonable
   for the rainfall depth?
2. Shows how deep water will stand. Practice pages give maximum depths for keeping vegetation and land uses healthy.

**Software.** Any software running the TR-20 or TR-55 methods may be used. Where subareas are smaller than
{{ v('usc_time_step_subarea_ac') }}, compute hydrographs at intervals of {{ v('time_step_small_min') }} or less; for
larger subareas {{ v('time_step_large_min') }} intervals may be used. See [Choosing a hydrology method and software](index.md#values-in-use).

**Overland flow and floodplains.** Describe how the design meets the
[overland flow and floodplain](#overland-flow-and-floodplains) items, and give the jurisdiction the required easements.

## Special cases

Look beyond the site boundary. Runoff enters and leaves most sites at several places.

### Direct discharge

In the past, runoff that bypassed a detention basin was often offset by lowering the basin's allowed outflow. That
does not work for water quality: no amount of extra treatment of one area makes up for a sizable area leaving the site
untreated in the WQv storm. CPv release rates are also so small that they cannot be cut enough to offset bypassing
areas.

- Keep impervious areas that leave the site without treatment (direct discharge) as small as possible. Some are
  unavoidable, such as near entrances and along site edges.
- Open space may leave the site directly without water quality treatment if soil quality restoration has been
  applied.
- Each jurisdiction should set a policy on how much of a site may bypass site practices. See
  [For local jurisdictions](../stormwater-in-iowa/jurisdictions.md).

### Multiple discharge points

Where a site drains to several outlets, meet the USC at each one. Divide the calculations into separate watersheds and
design practices for every discharge point.

### Runoff from upstream (off-site flow)

How to size practices that receive runoff from areas upstream of the site (Scenarios A, B and C), with a worked
example, is on [Off-site flow](offsite-flow.md).

## Related principles

- **Groundwater:** see the infiltration caution under [Rev](#rules) and [Groundwater protection](../planning/principles/groundwater.md).
- **Larger storms:** see [Overland flow](#overland-flow-and-floodplains) and
  [Larger storms and changing rainfall](../planning/principles/larger-storms.md). All examples on this page use NOAA
  Atlas 14 rainfall and will need updating when Atlas 15 is adopted.
- **Maintenance:** pretreatment, access paths and ownership: [Maintenance and ownership](../planning/principles/maintenance.md).
- **Cost:** the CN-cap study above shows the land cost of stricter release rates is small.
  [Cost and life-cycle](../planning/principles/cost.md).

## Compliance checklist

**Advisory**

- [ ] The modified rational method is not used for preliminary or final design of detention storage.

**Caution**

- [ ] Infiltration on sites with contaminated soils, karst, high water tables or in dense urban areas is justified, or lined and designed to keep layers saturated.

**Also check** (untagged in 3.01 and 1.04)

- [ ] Stormwater strategy defined: which criteria are met at the site and which by regional practices.
- [ ] Rev calculated ({{ v('rev_impervious_factor', 'value') }} × impervious area × the adopted depth), with unrestored open space counted as {{ v('unrestored_open_space_impervious_pct') }} impervious, and met to the maximum extent possible.
- [ ] Volume credited to Rev is used or drains within {{ v('rev_drawdown_hr') }}.
- [ ] WQv calculated and treated; summary table shows each practice's share; regional practices shown to have capacity.
- [ ] CPv: final routing shows peak outflow at or below the rate for a {{ v('cpv_drawdown_min_hr') }} extended detention of the {{ v('cpv_storm_return_yr') }}, 24-hour storm.
- [ ] Qp and Qf: final routing shows release rates at or below the adopted allowable rates; natural-condition CN capped as adopted.
- [ ] Summary table for each storage practice (release rates, storage, high water).
- [ ] Direct discharge areas minimized and within local policy; each discharge point analyzed separately.
- [ ] Off-site flow handled by the correct scenario ([Off-site flow](offsite-flow.md)).
- [ ] Auxiliary spillways direct overflow away from buildings; 100-year overland paths on private property in easements.
- [ ] Buildings at least {{ v('structure_freeboard_100yr_ft') }} above the 100-year high water next to practices and flow paths, and {{ v('structure_freeboard_floodplain_ft') }} next to mapped floodplains or watersheds over {{ v('usc_freeboard_watershed_ac') }}.
- [ ] {{ v('usc_overflow_review_storm_yr') }} overflow path reviewed.
- [ ] Stream buffers include all elements in the buffer table, with an access path.
- [ ] Velocity control and energy dissipation where needed downstream.

<div class="cr" markdown>

**Winter**

- [ ] Overflow paths, spillways and buffers are not used for snow storage.
- [ ] CPv orifices protected from ice and debris, with a path to the next stage if blocked.
- [ ] Salt use limited in areas draining to infiltration practices counted for Rev.

</div>

!!! warning "Correction"

    - 3.01 (2019) says the USC serve "minimum guidelines #2, #3, #4, #5 and #7" of 1.04. Those are the old numbers.
      In 1.04 (2024) they are #2 Runoff reduction (Rev), #3 Stormwater pollutant reductions (WQv), #4 Stream channel
      protection (CPv), #5 Overbank flood protection (Qp) and #6 Extreme flood protection (Qf). #7 is now the
      downstream analysis. This page links criteria by name.
    - 3.01 Table 3.01-2.5 (extreme flood protection) is titled "Overbank Flood Protection Criteria Summary". It covers
      Qf.
    - 3.01 calls the submittal a "Stormwater Management Report"; 1.04 and 1.05 call it a stormwater management plan
      (SWMP). This page uses the plan name.

## References

- Iowa DNR. *Iowa Stormwater Management Manual*, Section 3.01 Unified Sizing Criteria. 2019.
- Iowa DNR. *Iowa Stormwater Management Manual*, Section 1.04 Stormwater Management Criteria. 2024.
- Iowa DNR. Iowa River Restoration Toolbox.
- RDG. *Walnut Creek Watershed Master Plan* (stream buffer figure).
- City of Ankeny. Stormwater management study (basis of the 3.01 natural-condition CN appendix).
- Schueler, T. *Controlling Urban Runoff: A Practical Manual for Planning and Designing Urban BMPs.* Metropolitan
  Washington Council of Governments, 1987.
- USDA Natural Resources Conservation Service. *Urban Hydrology for Small Watersheds* (TR-55). 1986.
