---
title: Cost and life-cycle
description: Published construction and maintenance cost ranges for common stormwater practices, what drives cost, a life-cycle cost method, and a calculator with editable design life and discount rate.
---

# Cost and life-cycle

<div class="cr" markdown>

What a practice costs to build is only part of its cost. Routine maintenance, repairs and rebuilding can cost as
much again over its life. This page gives published cost ranges for common practices, the main things that drive
cost, and a method and calculator for comparing options over their whole life. Developers, city budget staff, HOA
boards and grant programs can use it to choose practices they can afford to keep working.

</div>

!!! warning "Draft cost data"
    Iowa has little published cost data for stormwater practices. Most numbers below come from Minnesota, national and
    New Hampshire studies, and many are 10 to 25 years old. Each row shows its source and the year of its dollars.
    Use them for planning and for comparing options, not for budgets or bids. Get local prices for a project budget.

## Cost ranges by practice

<div class="cr" markdown>

Costs are in the dollars of the year shown. They are not adjusted for inflation; use the
[inflation helper](#adjust-an-older-cost-for-inflation) to bring a number forward. Construction costs leave out land,
design, permitting and contingency unless noted.

| Practice | Construction cost | Annual maintenance | Source (dollar year) |
| --- | --- | --- | --- |
| Rain garden, basic (residential) | {{ v('cost_raingarden_basic_usd_sf') }} | Mostly owner labor | Iowa Rain Garden Guide (2021) |
| Rain garden, enhanced | {{ v('cost_raingarden_enhanced_usd_sf') }} | Mostly owner labor | Iowa Rain Garden Guide (2021) |
| Bioretention | {{ v('cost_bioretention_usd_cf') }} of WQv (models); {{ v('cost_bioretention_collected_usd_cf') }} average of built projects | {{ v('cost_om_pct_bioretention') }} of construction cost; {{ v('cost_maint_unh_bioretention_usd_ac_yr') }} of impervious area treated | Minnesota Stormwater Manual (2010; built projects, year not stated); USEPA (1999); UNH Stormwater Center (2016) |
| Permeable pavement | {{ v('cost_permeable_iowacity_usd_sf') }} (permeable pavers, Iowa City); {{ v('cost_permeable_collected_usd_cf') }} of WQv average of built projects | Vacuum sweeping at least once a year; see [Permeable pavement](../../infiltration/permeable-pavement.md) | University of Iowa IISC study (about 2015); Minnesota Stormwater Manual (year not stated) |
| Infiltration trench | {{ v('cost_infil_trench_usd_cf') }} of WQv | Up to {{ v('cost_om_pct_infil_trench') }} of construction cost | Minnesota Stormwater Manual (2010); USEPA (1999) |
| Infiltration basin | No current range found | {{ v('cost_om_pct_infil_basin') }} of construction cost | USEPA (1999) |
| Sand filter | {{ v('cost_sand_filter_usd_cf') }} of WQv | No current range found | Minnesota Stormwater Manual (2010) |
| Wet pond | {{ v('cost_wet_pond_usd_cf') }} of WQv | {{ v('cost_om_pct_pond') }} of construction cost; forebay clean-out every {{ v('cost_pond_forebay_cleanout_yr') }} | Minnesota Stormwater Manual (2010); USEPA (1999) |
| Dry detention basin | {{ v('cost_dry_pond_usd_cf') }} of storage | Less than {{ v('cost_om_pct_dry_pond') }} of construction cost | Minnesota Stormwater Manual (2010); USEPA (1999) |
| Constructed wetland | {{ v('cost_wetland_usd_cf') }} of WQv | {{ v('cost_om_pct_wetland') }} of construction cost | Minnesota Stormwater Manual (2010); USEPA (1999); Weiss et al. (2007) |
| Grass swale | {{ v('cost_swale_usd_sf') }} | {{ v('cost_om_pct_bioretention') }} of construction cost | USEPA (1997 dollars, published 1999) |
| Filter strip | {{ v('cost_filter_strip_usd_sf') }} (existing vegetation to sod) | Mowing; see [Filter strips](../../pretreatment/filter-strips.md) | USEPA (1997 dollars, published 1999) |
| Tree trench (integrated with street work) | {{ v('cost_tree_trench_usd_tree') }} | No current range found | Minnesota Stormwater Manual case studies (about 2009-2013) |
| Rainwater harvesting (storage only) | {{ v('cost_cistern_usd_gal') }} of storage | Pumps, filters and controls: see [Rainwater harvesting](../../reuse/rainwater-harvesting.md) | Minnesota Stormwater Manual, Twin Cities survey (2016) |
| Soil quality restoration (aeration, compost, overseeding) | {{ v('sd_sqr_m8_cost_per_sf') }} | None beyond normal lawn care | Polk County program bids (2022) |
| Native planting, seed only | {{ v('veg_mix_cost_range_usd_ac') }} | Prairie vs. turf: {{ v('cost_prairie_maint_usd_ac_yr') }}; 20-year total {{ v('cost_prairie_20yr_usd_ac') }} | This manual, 3.4 (2024); Chicago-region sourcebook (undated); USEPA Greenacres (late 1990s) |
| Hydrodynamic separator | {{ v('cost_hds_usd_cfs') }} of treatment capacity | About {{ v('cost_hds_cleanout_usd_yr') }} per structure for cleaning | USEPA fact sheet (1999) |

Maintenance cost across practices, from one New Hampshire study that tracked labor and costs on each system, ranged
from {{ v('cost_maint_unh_usd_ha_yr') }} of impervious cover treated (vegetated swale low, retention pond high; Houle
et al. 2013).

Add {{ v('cost_design_contingency_pct') }} to construction cost for design, permitting and contingency (Minnesota
Stormwater Manual). Add land cost where the practice takes land that could otherwise be sold or built on. Ponds and
wetlands are cheap per cubic foot but use the most land; Weiss, Gulliver and Erickson (2007) found constructed wetlands
the least costly to build and maintain, but only where land was available.

</div>

### Adjust an older cost for inflation

<div class="cr" markdown>

Multiply the old cost by the ratio of a construction cost index now to the index in the source's dollar year. This page
uses the Engineering News-Record Construction Cost Index (ENR CCI): {{ v('cost_enr_cci_2005', 'value') }} in 2005,
{{ v('cost_enr_cci_2010', 'value') }} in 2010 and {{ v('cost_enr_cci_2026_03', 'value') }} in March 2026. A local index, recent Iowa bid prices or the Iowa DOT bid item averages
are better where available.

<div class="calc" id="lcc-inflation" markdown="0">
  <label for="lcc-inf-cost">Cost in the source's dollar year ($)</label>
  <input id="lcc-inf-cost" type="number" min="0" step="any" value="10">
  <label for="lcc-inf-then">Cost index in the source's dollar year</label>
  <input id="lcc-inf-then" type="number" min="0" step="any">
  <label for="lcc-inf-now">Cost index now</label>
  <input id="lcc-inf-now" type="number" min="0" step="any">
  <div class="calc-out" id="lcc-inf-out" aria-live="polite"></div>
</div>

</div>

## What drives cost

<div class="cr" markdown>

- **Size and economy of scale.** Cost per cubic foot treated falls as practices get larger. Small practices cost more
  per unit; ponds and wetlands serving large areas cost the least per unit.
- **New construction or retrofit.** Retrofits cost more: utilities to move, pavement to remove and replace, tight
  access, and traffic control.
- **Soils.** Practices on clay soils need underdrains, more excavation and engineered media. Wossink and Hunt (2003)
  found bioretention cost much more per acre treated on soils other than sand.
- **Underdrains, liners and structures.** Pipe, outlet structures, curb cuts and grates add a large share of cost in
  small practices.
- **Pavement type.** Permeable pavers cost more than porous asphalt or pervious concrete, and all cost more than
  standard pavement. The stone base also stores and treats runoff, so compare against standard pavement plus the
  practice it replaces.
- **Plants and establishment.** Plugs and shrubs cost more than seed; seed takes longer to establish and needs weed
  control for the first years. See [Native landscaping and vegetation](../vegetation.md).
- **Pretreatment.** Good pretreatment adds construction cost and saves maintenance and rebuild cost later.
- **Construction protection.** Practices damaged by construction sediment or compaction may need to be rebuilt before
  they start working. See [Construction](construction.md).
- **Access for maintenance.** A practice that equipment cannot reach costs more to maintain every year.
- :material-snowflake: **Winter:** count spring removal of winter sand from sumps, forebays and pavements, repair of
  plow damage to edges and curbs, and replacement of plants killed by salt. Count savings too: a porous asphalt lot in
  New Hampshire needed up to {{ v('cost_porous_asphalt_salt_savings_pct') }} less salt than a standard asphalt lot for
  equal or better surface conditions (Houle 2008). Pervious concrete did not show the same savings in that study. See
  [Winter operations and low-salt design](winter.md).

</div>

## Life-cycle cost method

<div class="cr" markdown>

Life-cycle cost puts all costs over a practice's life into today's dollars (present value), so options with
different construction and maintenance costs can be compared.

1. **Pick one analysis period for every option.** The default is {{ v('cost_analysis_period_yr') }}. If a practice
   needs rebuilding inside that period, include the rebuild as a major maintenance cost.
2. **List the costs.** Construction (with design, permitting and contingency), land, routine annual maintenance,
   periodic major maintenance (for example forebay clean-out or new media), and any annual savings.
3. **Use today's prices for all costs** (constant dollars) and a real discount rate, which already removes inflation.
4. **Discount future costs to present value.** For a real discount rate \( r \) and analysis period \( N \) years:
    - Routine annual cost \( A \): \( PV = A \times \dfrac{1-(1+r)^{-N}}{r} \)
    - Major maintenance cost \( M \) every \( T \) years, before the end of the period:
      \( PV = \sum_{k} \dfrac{M}{(1+r)^{kT}} \) for \( kT < N \)
    - Life-cycle cost = construction + PV of annual costs + PV of major maintenance - PV of annual savings
5. **Convert to an equivalent annual cost** to compare options with different lives, or to set a maintenance budget
   or reserve: \( EAC = PV \times \dfrac{r}{1-(1+r)^{-N}} \)
6. **Divide by the benefit** to compare practices that treat different amounts: cost per cubic foot of water quality
   volume (WQv), per impervious acre treated, or per pound of sediment or phosphorus removed.
7. **Check the result at a higher discount rate** ({{ v('cost_discount_rate_high_pct') }}). If the cheapest option
   changes, the decision depends on how much weight future maintenance gets, and the owner should know that.

</div>

### Default discount rate and design life

<div class="cr" markdown>

**Discount rate: {{ v('cost_discount_rate_real_pct') }} real.** Comparing practices that do the same job is a
cost-effectiveness analysis. Federal guidance (OMB Circular A-94, Appendix C) sets the rates for cost-effectiveness
analysis each year from Treasury yields. The 2026 real rate for 20- and 30-year analyses is
{{ v('cost_discount_rate_real_pct') }}. This rate is updated each year; change the value in the
[design values register](../../reference/design-values.md#cost_discount_rate_real_pct) and the page and calculator
follow. For reference, the federal rate for water resources project planning for fiscal year 2026 is
{{ v('cost_water_resources_rate_pct') }}, and OMB's base rate for benefit-cost analysis of public investments is
{{ v('cost_discount_rate_high_pct') }}. A city may also use its own borrowing rate minus expected inflation.

**Design life.** Use the life of the part that has to be rebuilt, and maintain the practice so it reaches that life.

| Practice type | Planning design life | Basis |
| --- | --- | --- |
| Bioretention, rain gardens, swales, filter strips | {{ v('cost_life_vegetated_yr') }} before media or soil is rebuilt | Toronto STEP life-cycle study (2013); Weiss et al. (2005) |
| Permeable pavement surface | {{ v('cost_life_permeable_yr') }}; base lasts longer | Published life-cycle studies |
| Infiltration trenches and basins | {{ v('cost_life_infiltration_yr') }}; shorter without pretreatment | Proposed |
| Ponds, wetlands, dry detention | {{ v('cost_life_pond_yr') }} with sediment removal | US Army LID cost tool |
| Precast structures (manufactured devices, sumps, concrete cisterns) | {{ v('cost_life_structure_yr') }} | Proposed |

</div>

## Life-cycle cost calculator

<div class="cr" markdown>

Enter costs in today's dollars. The example is a {{ v('cost_calc_example_size_sf') }} bioretention cell; replace the
numbers with your own.

</div>

{{ values_json('cost_discount_rate_real_pct', 'cost_discount_rate_high_pct', 'cost_analysis_period_yr', 'cost_calc_example_size_sf', 'cost_calc_example_capital_usd', 'cost_calc_example_annual_usd', 'cost_calc_example_major_usd', 'cost_calc_example_major_interval_yr', 'cost_enr_cci_2010', 'cost_enr_cci_2026_03') }}

<div class="calc lcc" id="lcc-calc" markdown="0">
  <label for="lcc-capital">Construction cost, including design, permitting, contingency and land ($)</label>
  <input id="lcc-capital" type="number" min="0" step="any">
  <label for="lcc-annual">Routine maintenance ($ per year)</label>
  <input id="lcc-annual" type="number" min="0" step="any">
  <label for="lcc-major">Major maintenance or rebuild ($ each time)</label>
  <input id="lcc-major" type="number" min="0" step="any">
  <label for="lcc-interval">Years between major maintenance (0 for none)</label>
  <input id="lcc-interval" type="number" min="0" step="1">
  <label for="lcc-savings">Annual savings, such as less salt or mowing ($ per year)</label>
  <input id="lcc-savings" type="number" min="0" step="any" value="0">
  <label for="lcc-life">Design life or analysis period (years)</label>
  <input id="lcc-life" type="number" min="1" max="200" step="1">
  <label for="lcc-rate">Real discount rate (%)</label>
  <input id="lcc-rate" type="number" step="any">
  <label for="lcc-size">Practice size (optional, for cost per unit)</label>
  <div class="lcc-size-row">
    <input id="lcc-size" type="number" min="0" step="any">
    <select id="lcc-unit" aria-label="Unit of practice size">
      <option>sf of practice</option>
      <option>cf of WQv treated</option>
      <option>impervious acre treated</option>
    </select>
  </div>
  <p><button type="button" class="md-button" id="lcc-reset">Reset to example</button></p>
  <div class="calc-out" id="lcc-out" aria-live="polite"></div>
</div>

<div class="cr" markdown>

Major maintenance happens at the end of each interval that falls before the end of the analysis period. Construction
happens at year 0. Annual costs and savings happen at the end of each year.

</div>

## Assumptions

<div class="cr" markdown>

- Cost data are shown in the dollars of their source year and are not adjusted for inflation.
- Construction costs in the table do not include land, design, permitting or contingency unless noted. Add
  {{ v('cost_design_contingency_pct') }} for design, permitting and contingency.
- The calculator uses constant (today's) dollars and a real discount rate. Do not add inflation to future costs.
- Default real discount rate: {{ v('cost_discount_rate_real_pct') }} (OMB Circular A-94 Appendix C, 2026, 20- and
  30-year real rate). Sensitivity check: {{ v('cost_discount_rate_high_pct') }}.
- Default analysis period: {{ v('cost_analysis_period_yr') }} for every option compared.
- No salvage value is counted at the end of the analysis period.
- Construction is paid at year 0; annual costs at the end of each year; major maintenance at the end of each interval.
- The calculator example ({{ v('cost_calc_example_size_sf') }} bioretention cell) uses
  {{ v('cost_calc_example_capital_usd') }} for construction (midpoint of the Iowa Rain Garden Guide enhanced range),
  {{ v('cost_calc_example_annual_usd') }} for routine maintenance (within the USEPA range of
  {{ v('cost_om_pct_bioretention') }} of construction cost), and
  {{ v('cost_calc_example_major_usd') }} every {{ v('cost_calc_example_major_interval_yr') }} for new mulch, the top
  layer of media and replanting. The major maintenance figure is an estimate with no published Iowa source.
- Costs per cubic foot are per cubic foot of water quality volume or storage, as the source reports.

</div>

## Cost in the original manual

- Old Chapter 4 (2009) Table C4-S3-7 rates practices only as low, moderate or high capital cost and maintenance
  burden. This was the only cost information in the practice chapters.
- Old 1.02 (2009) covers funding for city-owned practices: escrow, stormwater utility, and developer-built,
  city-maintained practices. See [Maintenance and ownership](maintenance.md).
- 7.03 (2016) says soil quality restoration "may increase development costs", with no numbers.
- 1.04 (2024) says better site design can lower development costs, without numbers.
- The Ankeny study in 3.01 (2019) found that capping the natural-condition curve number at
  {{ v('natural_cn_local_cap', 'value') }} adds only a small share to basin area, because channel protection drives
  the footprint.

## Who pays when

<div class="cr" markdown>

The developer usually pays for construction. The owner, HOA or city pays for maintenance and rebuilding for the rest
of the practice's life, which is most of the life-cycle cost for many practices. A maintenance agreement, reserve fund
or stormwater utility fee should cover the equivalent annual cost from the calculator. See
[Maintenance and ownership](maintenance.md) and, for HOAs, [For HOA boards and property owners](../hoa-guide.md).

</div>

## Gaps and updates needed

<div class="cr" markdown>

- **Iowa construction costs.** Collect recent bid tabulations from member cities, Iowa DOT and SUDAS projects, Iowa
  SRF sponsored projects, and IDALS urban water quality cost-share projects, by practice and size.
- **Iowa maintenance costs.** Ask cities and HOAs for maintenance records (hours, equipment, disposal) by practice.
- **Missing practices.** No current published range was found for infiltration basins, sand filter maintenance, tree
  trench maintenance, underground detention, green roofs or bioswales in Iowa.
- **Dated sources.** Most of the national data are from 1997 to 2016. Replace them with Iowa data as it is collected.
- **Committee decisions.** Confirm the default discount rate, analysis period and planning design lives.
- **Links.** Each practice's "At a glance" card and "Cost" section should link here instead of repeating numbers.
- **Calculator.** Link it to practice sizes from the [site design and BMP calculator](../../tools/bmp-calculator.md),
  and add the winter cost-benefit comparison described on [Winter operations and low-salt design](winter.md).

</div>

## Sources

<div class="cr" markdown>

- Iowa Stormwater Education Partnership. *Iowa Rain Garden Design and Installation Guide*, 3rd ed. (2021).
- University of Iowa, Iowa Initiative for Sustainable Communities. *Sustainable Stormwater Treatment in Iowa City:
  Permeable Pavement and Bioretention* (about 2015).
- Polk County soil quality restoration program bids (2022), via this manual, 3.3.
- Minnesota Pollution Control Agency. *Minnesota Stormwater Manual*: Summary of BMP construction costs from estimator
  models; Summary of construction cost data collected; cost-benefit pages for infiltration, ponds, wetlands and
  harvest and use; case studies for tree trenches; operation and maintenance of stormwater ponds.
- Weiss, P.T., J.S. Gulliver and A.J. Erickson. *The Cost and Effectiveness of Stormwater Management Practices*.
  MnDOT report 2005-23 (2005); and "Cost and pollutant removal of storm-water treatment practices," *Journal of Water
  Resources Planning and Management* 133(3): 218-229 (2007).
- USEPA. *Preliminary Data Summary of Urban Storm Water Best Management Practices*, EPA-821-R-99-012 (1999).
- USEPA. *Storm Water Technology Fact Sheet: Hydrodynamic Separators*, EPA 832-F-99-017 (1999).
- USEPA. *Green Landscaping: Greenacres* (late 1990s), reporting Applied Ecological Services estimates.
- Houle, J.J., et al. "Comparison of maintenance cost, labor demands, and system performance for LID and conventional
  stormwater management," *Journal of Environmental Engineering* 139(7) (2013).
- University of New Hampshire Stormwater Center. *Breaking Through: 2016 Report*.
- Houle, K.M. *Winter Performance Assessment of Permeable Pavements*. MS thesis, University of New Hampshire (2008).
- Wossink, A. and W. Hunt. *The Economics of Structural Stormwater BMPs in North Carolina* (2003).
- Sustainable Technologies Evaluation Program. *Assessment of Life Cycle Costs for Low Impact Development Stormwater
  Management Practices* (2013).
- U.S. Army Corps of Engineers. *Cost-Estimation Tool for Low-Impact Development*, PWTB 200-1-135.
- Office of Management and Budget. Circular A-94 and Memorandum M-26-09, *2026 Discount Rates for OMB Circular No.
  A-94* (2026); Memorandum M-25-23 (2025).
- Bureau of Reclamation. "Change in Discount Rate for Water Resources Planning," *Federal Register*, January 27, 2026.
- Engineering News-Record. Construction Cost Index history and March 2026 cost indexes.
- Water Research Foundation. *BMP and LID Whole Life Cost Models, Version 2.0* (2009): spreadsheet models for
  site-specific life-cycle cost estimates (not used for the numbers on this page).

</div>

## Related pages

- [Maintenance and ownership](maintenance.md)
- [Choosing practices](../choosing-practices.md)
- [Better site design and natural areas](../better-site-design.md)
- [Soil health and soil quality restoration](../soil-health.md)
- [Native landscaping and vegetation](../vegetation.md)
- [Winter operations and low-salt design](winter.md)
- [For HOA boards and property owners](../hoa-guide.md)
