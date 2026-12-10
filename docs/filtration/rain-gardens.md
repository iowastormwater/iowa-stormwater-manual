# Rain gardens

A rain garden is a small, shallow planted bed that catches runoff from a roof, driveway or lawn and
lets it soak in; it is the simple, residential form of [bioretention](bioretention.md). This page is
for homeowners, HOA boards and landscapers, and for the city staff and designers who review them.

!!! warning "Not yet updated"
    This is a new section. The homeowner soil test and the note on small projects below are written;
    the rest of the page is an outline of what the section will cover. Until it is written, use
    [Bioretention](bioretention.md) for engineered cells and the *Iowa Rain Garden Design and
    Installation Guide* (see [References](#references)) for homes. Where any source conflicts with a
    current chapter, the current chapter governs.

## Small projects on built-out lots

<div class="cr" markdown>

A rain garden that a homeowner or HOA adds to a lot that is already built out is voluntary. No state
or local stormwater rule requires it, and it does not need a stormwater management plan or an
engineer-sealed design. Use this page and the Iowa rain garden guide.

Before you build:

- Call 811 (Iowa One Call) at least 2 working days before you dig, including the soil test holes.
  Buried gas, electric, cable and phone lines are common in yards.
- Do the [simple soil test](#simple-soil-test).
- Keep the garden at least {{ v('setback_foundation_ft') }} from a house foundation and downhill from
  it, {{ v('setback_private_well_ft') }} from a private well and {{ v('setback_septic_ft') }} from a
  septic system.
- Check HOA covenants, and ask the city before working in the street right-of-way (the strip between
  the sidewalk and the curb). Some cities offer cost-share for rain gardens; see the
  [HOA guide](../planning/hoa-guide.md).

A rain garden that is part of a new development or redevelopment, or that a site plan counts toward
the [Unified Sizing Criteria](../hydrology/water-quality-volume.md), is designed like
[bioretention](bioretention.md) and tested by the [Site evaluation](../infiltration/site-evaluation.md)
method.

</div>

## Simple soil test

<div class="cr" markdown>

A rain garden works only if water soaks into the soil under it within about a day. This test checks
that by timing how fast water drains from a hole dug where the garden will go. It is the percolation
test in the Iowa rain garden guide, with a presoak and a measured reading added.

**When to test.** Test between spring thaw and fall freeze-up, on a day without rain.
:material-snowflake: **Winter:** Do not test frozen or partly frozen soil; frozen soil gives a false
fail. Wait until the ground has thawed all the way down. Do not test where snow has been piled. If
the soil is very dry after a drought, the presoak in step 4 matters more; do not skip it.

**You need** a shovel or clamshell posthole digger, a ruler or tape measure, a straight stick or board
longer than the hole is wide, a garden hose or buckets of water, and a watch.

1. **Call 811** at least 2 working days before you dig.
2. **Pick the spots.** Dig {{ v('rg_test_holes_min') }} holes inside the planned garden, one near the
   uphill edge and one near the downhill edge. For a garden larger than
   {{ v('rg_test_large_area_sqft') }}, such as an HOA common-area garden, dig
   {{ v('rg_test_holes_large') }} or more, spread across the area.
3. **Dig each hole** about {{ v('rg_test_hole_width_in') }} across and {{ v('rg_test_hole_depth_in') }}
   deep from the existing ground. Remove the sod first. As you dig, look at the soil. Note any layer
   that is sticky clay, gray or mottled (spotted gray and orange), or rock. Scrape the sides of the
   hole with a trowel if the shovel smeared them smooth.
4. **Presoak.** Fill each hole with {{ v('rg_test_water_depth_in') }} of water and let it drain.
   If water is still standing after {{ v('rg_presoak_max_hr') }}, the spot fails; skip to
   [If the soil fails](#if-the-soil-fails).
5. **Refill and measure.** After the presoak water is gone, and within the same day or the next
   morning, fill the hole again with {{ v('rg_test_water_depth_in') }} of water. Lay the stick across
   the top of the hole and measure from the stick down to the water. Write down the time.
6. **Measure again** after 1 hour. If the water dropped less than 1 inch, measure again at 4 hours.
7. **Work out the rate.** Rate (inches per hour) = drop in inches ÷ hours. Example: the water dropped
   3 inches in 4 hours, so the rate is 0.75 in/hr. Use the slowest hole.

If water flows into the hole from the sides or bottom, groundwater is too close to the surface for a
rain garden at that spot.

**What the result means**

| Measured rate (slowest hole) | What to do |
| --- | --- |
| Faster than {{ v('rg_test_rate_fast_in_hr') }} (12 inches gone in about 1.5 hours) | Very sandy soil. Build the garden, and mix compost into the bottom so it holds water long enough for the plants and soil to filter it. See [Soil health](../planning/soil-health.md). |
| {{ v('rg_test_rate_good_in_hr') }} or more | Good. Build the garden at the smaller size for well-drained soil in the Iowa rain garden guide. |
| {{ v('rg_test_rate_min_in_hr') }} to {{ v('rg_test_rate_good_in_hr') }} | Acceptable. Build the garden at the larger size for slower soil in the Iowa rain garden guide. |
| {{ v('rg_test_rate_shallow_in_hr') }} to {{ v('rg_test_rate_min_in_hr') }} | Slow. See [If the soil fails](#if-the-soil-fails). A shallow garden can still work. |
| Slower than {{ v('rg_test_rate_shallow_in_hr') }}, or presoak water still there after {{ v('rg_presoak_max_hr') }} | Not a rain garden spot. See [If the soil fails](#if-the-soil-fails). |

### If the soil fails

Try these in order:

1. **Move the garden.** Test another spot. Soil can change a lot within a yard, and low spots where
   water already stands for days are often the worst places.
2. **Build a shallow garden** (for rates from {{ v('rg_test_rate_shallow_in_hr') }} to
   {{ v('rg_test_rate_min_in_hr') }}). Keep the ponding depth to {{ v('rg_shallow_ponding_max_in') }} or
   less so the water is gone within about a day, make the garden larger to hold the same runoff, and
   use deep-rooted native plants that tolerate wet soil.
3. **Loosen and amend the soil.** If the slow layer is compacted topsoil or fill from home
   construction, loosen the bottom of the garden, mix in compost, then test again. See
   [Soil health](../planning/soil-health.md). This does not help when the slow layer is dense clay
   below the depth you can dig.
4. **Use a different practice.** A native planting bed without a ponding area, a
   [rain barrel](../reuse/rainwater-harvesting.md), or turning a downspout out onto a wide lawn area
   all keep some runoff on the lot. A garden with an underdrain pipe is
   [bioretention](bioretention.md) and needs design help; ask the county Soil and Water Conservation
   District.

??? info "Why this test (for designers and reviewers)"
    - The lead decided on 2026-12-10 that a homeowner test is enough for residential rain gardens,
      using the best simple test that research supports.
    - The test is the percolation test in the Iowa rain garden guide (2008; 3rd edition 2021): two
      holes, 12 inches of water, a second fill after the first drains, and a minimum of 0.5 in/hr.
      Three changes come from research. A measured drop over a known time replaces judging drain time
      only. The slowest hole governs, because rates vary widely across one small area (Minnesota
      Stormwater Manual; Welker et al. 2025). The hole goes about a foot below the garden bottom and
      the digger notes any dense layer, because a restrictive layer under the topsoil made one
      Minnesota rain garden drain far slower than predicted (Asleson et al. 2009).
    - Small hole tests let water out the sides as well as the bottom, so they tend to read higher than
      the rate under a full garden (San Diego County BMP Design Manual, Appendix D; the Minnesota
      Stormwater Manual does not accept borehole percolation tests for design). The Iowa guide sizing
      holds the whole runoff from the {{ v('wq_rainfall_in') }} water quality rain at once, which gives a margin, so the homeowner rate
      is not divided by the {{ v('infil_safety_factor') }} safety factor used for engineered practices.
    - Single-ring and Modified Philip-Dunne infiltrometer tests give better numbers; the geometric mean
      of six spot tests matched garden-wide rates in five rain gardens (Welker et al. 2025). Use them,
      or the [Site evaluation](../infiltration/site-evaluation.md) method, for HOA gardens a designer
      sizes, gardens counted in a site plan, and post-construction checks.

</div>

## What the updated section should cover

1. **At a glance**: add a summary of what a rain garden does (soaks in small, frequent storms, Rev
   and part of the WQv) at downspouts, driveways and HOA common areas; cost, upkeep and winter
   performance; an "Is a rain garden right for my yard?" box that links the
   [soil test](#simple-soil-test).
2. **When to use it**: add soils that drain (from the soil test), setbacks in plain words, when to
   use bioretention instead (tight soils, larger drainage areas, commercial sites, an underdrain).
   :material-snowflake: No garden where snow is piled or where salty driveway meltwater flows in.
3. **Design criteria**: add ponding depth, side slopes, a level bottom, a protected inlet, an
   overflow away from buildings, and a drain time of about a day. :material-snowflake: The inlet and
   overflow must work when frozen; keep the overflow path clear of snow piles.
4. **Sizing**: add a homeowner table (garden area as a share of roof or paved area, by soil test
   result and depth), updating the Iowa rain garden guide factors; a designer method; a small
   calculator.
5. **Vegetation and materials**: add native plants by zone and by sun and shade, mulch, soil
   amendment. :material-snowflake: Salt-tolerant species near driveways, walks and streets; leave
   stems standing over winter.
6. **Construction**: add homeowner steps from layout to watering. Do not dig or compact the bottom
   when the soil is wet. Call 811.
7. **Operation and maintenance**: add a seasonal checklist for owners and HOAs.
   :material-snowflake: Keep snow piles off, use less salt on nearby walks, and clear sand and leaves
   in spring.
8. **Cost**: add typical cost per square foot, self-built and contractor-built.
9. **Credits**: add Rev and WQv for site plans; local cost-share programs.
10. **Design checklist**: add one page for review of residential rain gardens.

## What the current text says

Legacy summary; the original manual has no rain garden design section.

- 7.01 (2009) lists rain gardens as an infiltration practice; 7.06 (2020) describes cells that rely
  solely on soils with good percolation, with no sizing or criteria.
- 7.02 (revised 2025): rain gardens need only field verification data, not borings.
- Adopted values that apply: separation {{ v('gw_separation_ft') }}; private well
  {{ v('setback_private_well_ft') }}; septic {{ v('setback_septic_ft') }}; foundation
  {{ v('setback_foundation_ft') }} (open, C-017); measured rates divided by
  {{ v('infil_safety_factor') }} (engineered practices).
- Design rates for unmeasured soils: HSG A {{ v('o2_infil_design_rate_hsg_a_sand_in_hr') }}, HSG B
  loam {{ v('infil_design_rate_loam_in_hr') }} ([Site evaluation](../infiltration/site-evaluation.md)).

## Updates needed

- Write the section (new content), for designers and for homeowners and HOAs.
- Set simple residential sizing rules and confirm them with the committee.
- Review and link existing Iowa rain garden guidance. The current edition is the 3rd edition
  (Iowa Stormwater Education Partnership, March 2021); its sizing factors and test steps need to be
  checked against this page.
- ~~Decide whether rain gardens need any soil test beyond a homeowner percolation test.~~ Decided
  2026-12-10: a homeowner test is enough; see [Simple soil test](#simple-soil-test).

??? info "Detailed notes for the writers"
    - <span class="cr">Homeowner soil test for owners (written above); adopted design rates and the
      Site evaluation method for designers. Call Iowa One Call before digging.</span>
    - Use [bioretention](bioretention.md) instead for tight soils, larger drainage areas, commercial
      sites, or where an underdrain is needed.
    - Design values for ponding, slopes and inlet protection are new content, to be set by the
      committee. Drawdown rule: [Site evaluation](../infiltration/site-evaluation.md) (open, C-014);
      the garden should drain fast enough not to breed mosquitoes.
    - Sizing: homeowner table derived from the adopted design rates and WQv; designer method is the
      [WQv](../hydrology/water-quality-volume.md) or Rev volume divided by ponding depth, checked
      against drawdown. Calculator inputs: roof area, soil test rate, depth; output: area. See
      [Tools](../tools/index.md).
    - <span class="cr">Plants from the [plant database](../planning/vegetation.md); soil amendment where compacted
      ([Soil health](../planning/soil-health.md)). :material-snowflake: Leave stems standing over
      winter for habitat and snow catch; use less salt on nearby walks; replace salt-damaged plants
      with tolerant species.</span>
    - Construction steps: locate, call before digging, lay out, dig and level, amend, plant, mulch,
      water. Do not build while soil is wet.
    - Maintenance: watering in the first two years, weeding, mulch, clearing the inlet and overflow,
      replacing plants.

## Related pages

- [Bioretention](bioretention.md)
- [Biofiltration and filtration overview](index.md)
- [Site evaluation and soil testing](../infiltration/site-evaluation.md)
- [Native landscaping and vegetation](../planning/vegetation.md)
- [HOA guide](../planning/hoa-guide.md)
- [Rainwater harvesting](../reuse/rainwater-harvesting.md) (rain barrels overflow to rain gardens)

## References

- Asleson, B.C., R.S. Nestingen, J.S. Gulliver, R.M. Hozalski and J.L. Nieber. "Performance
  Assessment of Rain Gardens." *Journal of the American Water Resources Association* 45(4):
  1019-1031. 2009.
- Iowa Stormwater Education Partnership. *Iowa Rain Garden Design and Installation Manual.* 2008.
  <https://www.iowadnr.gov/media/4255/download>
- Iowa Stormwater Education Partnership. *Iowa Rain Garden Design and Installation Guide*, 3rd ed.
  March 2021. <https://iowastormwater.org/wp-content/uploads/Iowa-Rain-Garden-Design-and-Installation-Guide-Third-Edition-Web-March-2021.pdf>
- Minnesota Pollution Control Agency. "Determining soil infiltration rates." *Minnesota Stormwater
  Manual.* <https://stormwater.pca.state.mn.us/determining_soil_infiltration_rates>
- Missouri Botanical Garden. "Is a Rain Garden Right for Your Site?" *Rainscaping Guide.*
- County of San Diego. *BMP Design Manual*, Appendix D, Approved Infiltration Rate Assessment
  Methods. September 2020.
- Welker, A., J. Press, K. Sample-Lord and V. Smith. "Estimation of Rain Garden Field Hydraulic
  Conductivity Based on Spot Infiltration Tests." *Water* 17(3): 418. 2025.
