# Infiltration basins

An infiltration basin is a shallow, flat-bottomed, grassed basin that holds runoff until it soaks
into the soil through its floor. This page is for designers and reviewers, and for the owners and
HOAs who mow and inspect basins.

!!! warning "Not yet updated"
    This section still relies on the 2009 text (7.08). The proposed outline below shows what the
    updated section will cover. Where the old text conflicts with a current chapter, the current
    chapter governs; siting values come from [Site evaluation and soil testing](site-evaluation.md).

## Proposed outline

1. **At a glance**: infiltration for WQv and Rev, plus CPv and larger storms when combined with
   detention; cost, maintenance effort and winter performance.
2. **When to use it**: soil and drainage-area limits; when to combine with detention or choose a
   sand filter or bioretention instead; no snow storage in the basin and no heavily salted runoff
   near shallow groundwater or wells.
3. **Design criteria**: flat floor, side slopes, ponding depth, drawdown, design rate, entrance
   velocity, forebay, overflow and spillway, a low-level outlet for snowmelt on a frozen floor,
   safety, mounding check and floor compaction limit.
4. **Sizing**: one storage method shared with trenches, using bottom area and storage routing; a
   new Iowa example and a basin calculator.
5. **Vegetation and materials**: Iowa-suited turf or native mixes, salt-tolerant near salted inlets.
6. **Construction**: never use as a sediment basin; bring online after the drainage area is
   stable; keep equipment off the floor; test infiltration after construction.
7. **Operation and maintenance**: the 2009 list plus ice-free inlets and outlet, spring sand
   removal, limited deicer use, and an owner and HOA summary.
8. **Cost**: construction and life-cycle cost ranges.
9. **Credits**: Rev, WQv and CPv.
10. **Design checklist**: generated from the tagged criteria.

## What the current text says

- No HSG D; no clay over {{ v('infil_max_clay_pct') }} or silt plus clay over 40% (frost heave);
  no fill (2009 text).
- Drainage area {{ v('basin_max_drainage_area_ac') }} recommended maximum; up to 50 ac when combined
  with detention (2009 text; open, C-012).
- Separation {{ v('gw_separation_ft') }} and setbacks from [Site evaluation](site-evaluation.md)
  replace the 2009 values. Design rate is the measured rate divided by {{ v('infil_safety_factor') }}.
- Side slopes 3:1 or flatter (4:1 for mowing); drawdown {{ v('infil_drawdown_max_hr') }} (open,
  C-014); floor bulk density {{ v('infil_bulk_density_max_g_cm3') }} or less (proposed).
- Entrance velocity {{ v('bio_entrance_velocity_max_fps') }} at the 10-year storm (adopted, C-020).
  Pretreatment: {{ v('pretreat_forebay_pct_wqv') }} of the WQv ([pretreatment sizing table](../pretreatment/index.md#pretreatment-volume-by-downstream-practice)).
- Winter: bypass or low-level outlet for snowmelt. Safety: fencing where needed, safety bench if
  deeper than 3 ft, signs, auxiliary spillway (2009 text).

## Main updates needed

- **Lead priority (7.08).** Convert to the new format with emphasis tags.
- Fix the example and equation errors (C-086) and the wrong "10 ft/s" exit velocity.
- Add a basin row to the testing table and a groundwater mounding method.
- Replace Bermuda grass (C-041) and update 1983-2001 removal rates.
- Add chloride and groundwater guidance, construction acceptance testing and cost.
- Redraw the 1987-era figures.

??? info "Detailed notes for the writers"
    **When to use it.** Link screening, well setbacks and slope limits to
    [Site evaluation and soil testing](site-evaluation.md). Compare with
    [Dry detention](../detention/dry-detention.md), [sand filter](../filtration/sand-filters.md) and
    [bioretention](../filtration/bioretention.md). <span class="cr">Add winter siting.</span>

    **Design criteria.**

    - Keep: flat floor, dense water-tolerant turf, forebay, overflow and auxiliary spillway, buffer.
    - Settle the inter-storm time (72 hr in 7.05 vs 96 hr in 7.08).
    - Velocity: drop "non-erosive under 10 ft/s"; use the outfall limits on
      [Outfalls](../components/outfalls.md) (C-026 open).
    - Pretreatment: {{ v('pretreat_forebay_pct_wqv') }} of the WQv from the
      [pretreatment sizing table](../pretreatment/index.md#pretreatment-volume-by-downstream-practice) (replaces the 2009 text's 25%, or 50% if the rate is over 2 in/hr). Link
      [Forebays](../pretreatment/forebays.md).
    - :material-snowflake: **Winter:** size inlet and outlet for ice; keep plowed snow out.
    - Safety (best in the 2009 chapters): link [Safety and access](../planning/principles/safety.md).
    - Mounding check for large basins (method on [Site evaluation](site-evaluation.md)).

    **Sizing.** Use bottom area in the infiltration term (the 2009 example used top area). Replace
    the truncated hydrograph method with [storage routing](../components/storage-routing.md). Link
    [WQv](../hydrology/water-quality-volume.md). Shared with [infiltration trenches](trenches.md).

    **Vegetation.** Replace "tall fescue and Bermuda grass" with cool-season or native mixes from
    [Native landscaping and vegetation](../planning/vegetation.md).

    **Construction.** The 2009 text says bring the basin online at 90% build-out. Deep-till the
    floor if compacted. Link [Construction and protection](../planning/principles/construction.md).

    **Maintenance.** Keep the 2009 list, including "do not mow when wet", forebay sediment removal,
    and tilling and reseeding when drawdown slows. Link
    [Maintenance and ownership](../planning/principles/maintenance.md).

    **Replaced or open 2009 rules:** cores to 5 ft or more below the bottom; 6-8 borings; three
    in-hole tests within 12-15 ft, each at least 0.5 in/hr (test counts open, C-016); watershed
    slope 20% or less; floor under 5%; 4 ft separation; wells 100 ft; structures 25 ft
    down-gradient; 5-25 ac for water quality only; drain within 72 hr (48 hr conservative); depth
    "1 ft or less", "under 3 ft" and 24 in in the example; maximum depth from Table C5-S3-2 (Rawls
    rates, replaced by the adopted rates).

    **Corrections (C-086, superseded):** the example's infiltration term uses top area instead of
    bottom area; the example uses the raw double-ring rate; Equation C5-S3-5 is garbled; depth
    limits disagree; Figures C5-S3-3 and -4 share a caption; the text says "trench" in places.
    "Exit velocities non-erosive (under 10 ft/sec)" is wrong for grass. "Settling velocities
    increased by the infiltration rate" is doubtful.

## Related pages

- [Infiltration overview](index.md) and [Site evaluation and soil testing](site-evaluation.md)
- [Infiltration trenches](trenches.md) (shared sizing method)
- [Dry detention](../detention/dry-detention.md) (combined infiltration and detention)
- [Forebays](../pretreatment/forebays.md)

<!-- ORIGINAL-TEXT:START (generated; do not edit by hand) -->

## Original text (unedited)

Click below to open the text of the original section.

!!! warning "Unedited text from the original manual"
    This is the text of the original section, pulled in automatically so reviewers can see where
    the content lands in the new structure. It has **not** been edited, checked or reorganized, and
    it may contain extraction errors. Tables, equations and figures do not convert well, and some
    table values and figure labels are left out on purpose (only text confirmed visible on the page
    is kept). Use the **PDF page** links to see the original page. Numbers here are not linked to the
    [design values register](../reference/design-values.md), and contradictions in this text are
    tracked in the [contradictions register](../reference/contradictions.md).

??? quote "From 7.08 Infiltration Basins (2009)"

    [Open the original PDF](https://www.iowadnr.gov/media/8639/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/8639/download?inline#page=1)*

    ##### Chapter 5- Section 3 Infiltration Basins

    ##### BENEFITS

    ##### Low = &lt;30%   Medium = 30-65%   High = 65-100%

    Low Med High

    *(Figure or table text: Suspended Solids; Nitrogen; Phosphorous; Metals; Bacteriological; Hydrocarbons)*

    Description: Infiltration basins are dry ponds constructed to allow infiltration to occur simultaneously with other treatment processes. Infiltration basins are often designed as offline or end-of-pipe BMPs to capture a defined volume of stormwater runoff volume and transform the water into groundwater flow through infiltration. Pollutants are also removed through filtration and adsorption as the water percolates through the underlying soils. A key feature of an infiltration basin is vegetation, which increases the infiltration capacity of the basin. Dense vegetation also impedes soil erosion and scouring of the basin floor. It is generally characterized as an open impoundment dedicated to infiltration, greater than 15 feet wide, with a flat earthen floor.

    Typical uses: Residential watersheds

    ##### Advantages:

    - Can be effective for removing fine sediment, trace metals, nutrients, and bacteria

    - Principle benefit is groundwater recharge and preservation of the natural water balance of the development site

    - Can be useful for controlling the WQv and often can provide for the channel protection volume (Cpv)

    - Reduce flooding

    - Reduce thermal impacts to streams

    ##### Disadvantages/limitations:

    - Not appropriate for treating significant loads of sediment and other pollutants due to potential for clogging of the basin infiltration surface

    - Potentially high failure rate due to improper siting, design, and lack of maintenance – especially if pre-treatment is not included in the overall design

    - Maintenance of effective upstream pre-treatment, a sediment forebay, and vegetation in the basin infiltration area will prolong infiltration performance and increase the interval between cleaning

    - Not recommended in karst areas, industrial parks, high-density or heavy industrial areas, chemical or pesticide storage areas, or fueling stations

    ##### Maintenance requirements:

    - Remove sediment accumulation from basin and pre-treatment areas

    - Mow and remove litter and debris

    ##### A. Description

    Infiltration basins are dry ponds constructed to allow infiltration to occur simultaneously with other treatment processes. An infiltration basin can be used for both stormwater quality and quantity controls. The storage basin is designed with a large surface area and the design water depth is kept shallow (≤1 foot). The influent point(s) to the basin are configured with energy dissipation and/or a level spreader to efficiently distribute the flow into the basin. Infiltration basins are detention ponds constructed to allow infiltration to occur simultaneously with other treatment processes. Figure C5-S3- 1 provides a typical detail for a conventional infiltration basin. Figure C5-S3- 2 illustrates a combined infiltration/detention

    *[PDF page 2](https://www.iowadnr.gov/media/8639/download?inline#page=2)*

    basin. The operating characteristics of infiltration basins are essentially the same as for dry detention, with a few significant exceptions:

    1\. Infiltration basins also remove dissolved solids in the volume of infiltrated water, whereas dry detention basins do not.

    2\. The settling velocities of the particles are increased by a value equal to the infiltration rate in the basin. The impact would be more important for the clay-sized particles than for silt, sand, and small or large aggregates.

    3\. Infiltration practices differ from typical dry basins because they have the ability to meet the groundwater recharge requirements (see Chapter 2), and therefore provide an additional element of control or performance.

    ##### B. Stormwater management suitability

    Infiltration basins are designed primarily for reduction in stormwater runoff volume, but also have high removal capability for fine particulates, metals, and bacteria. Runoff volume control can be achieved for the WQv for smaller storm events, up to the limits of the local infiltration capacity of the local soils. The runoff volume gradually infiltrates through the bottom and sides of the trench and into the subsoil, eventually reaching the water table. By diverting runoff into the soil, an infiltration trench not only treats the water quality volume, but also helps to preserve the natural water balance on a site, recharge groundwater, and preserve base flow.

    An infiltration basin can also be designed to capture and infiltrate the entire channel protection volume in either an offline or online configuration. For larger sites, or if only the WQv is diverted to the basin, another structural control must be used to provide Cpv extended detention. Since infiltration basins are similar in form to traditional dry detention basins, additional control for peak discharge reduction (overbank flooding-Qp) can be provided by adding additional depth for detention storage and including a suitably-sized outlet structure.

    ##### C. Pollutant removal capabilities

    Infiltration basins are effective in removing both soluble and fine particulate pollutants in urban runoff. Coarse-grained particulates should be removed with preliminary upstream BMPs. While the pollutant removal capability of infiltration basins can be highly variable, the removal is achieved by diverting the run off through the floor of the basin and into the soil. Table C5-S3- 1 provides estimates of removal rates for infiltration basins sized to capture the WQv.

    ##### Table C5-S3- 1: Pollutant removal rates for infiltration basins

    ##### Removal

    ##### Pollutant

    ##### rate

    ##### %

    Sediment 90%

    Total P 60-70%

    Total N 55-60%

    Metals 85-90%

    Bacteria 90% Source: US EPA, 1983; Stahre and Urbonas, 1990; ASCE, 2001

    *[PDF page 3](https://www.iowadnr.gov/media/8639/download?inline#page=3)*

    ##### Figure C5-S3- 1: Infiltration basin schematic

    Source: Schueler, 1987

    Figure C5-S3- 2: Combined infiltration and detention basin configuration

    Source: Schueler, 1987

    *[PDF page 4](https://www.iowadnr.gov/media/8639/download?inline#page=4)*

    ##### D. Application and feasibility

    The infiltration basin uses an open area or shallow depression for storage. These basins may or may not have a permanent pool. The success of infiltration basins depends on locating the basins above highly-pervious soils and properly constructing the basins to maintain the permeability of the basin floor infiltration area.

    1\. Soils. Soils are the key evaluation factor, and are initially based on an investigation of the NRCS hydrologic soils groups (HSG) at the site (see Chapter 5, section 1). Note that more detailed geotechnical tests are usually required for infiltration feasibility, and during design to confirm permeability and other factors. Infiltration basins must be built in soils with high infiltration rates.

    a. Infiltration basins are not a feasible option on sites with HSG-D soils, or any soil with clay content greater

    than 30%. Silt loams and sandy clay loams (HSG-C soils) provide marginal infiltration rates, and would not be suitable for infiltration basin application in most circumstances. Soils with a combined silt/clay percentage of over 40% by weight will likely experience frost-heave and should be avoided for infiltration basin application. A site located over fill soils that form an unstable subgrade should also be avoided.

    b. If the soils at the site pass the initial screening discussed above, an additional series of soil cores are

    collected to a depth of at least 5 feet below the proposed elevation of the basin bottom. Since soil conditions can vary substantially over a short distance, a minimum of 6-8 soil borings may be required across the site to predict future infiltration performance. The soil cores are examined for evidence of impermeable soil layers that can impede infiltration. The presence of impermeable layers may not preclude the use of a basin as long it penetrates the layers completely. Alternately, if impervious layers are present, soils can be removed and replaced with more permeable materials that penetrate to a pervious layer.

    c. At least three in-hole conductivity tests should be performed using USBR 7300-89 or Bouwer-Rice

    procedures (the latter if groundwater is encountered within the boring); two tests at different locations within the proposed basin, and the third down-gradient by no more than approximately 40-50 feet. The tests should measure permeability in the side slopes and the basin subgrade within a depth of 12-15 feet of the basin floor invert. The minimum acceptable hydraulic conductivity as measured in any of the three required test holes is 0.5 in/hr. If any test hole shows less than the minimum value, the site should be disqualified from further consideration.

    d. The results of a study of disturbed and compacted urban soils (i.e. heavy equipment) compared to

    undisturbed sites by the NRCS National Soil Mechanics Center show that as soil bulk density increases to 1.65 g/cm3, infiltration rates of the soil decrease rapidly. When the bulk density increases above 1.65 g/cm3 infiltration rates decline slowly, approaching zero. The measured infiltration rates for disturbed soils with high bulk densities were significantly lower than expected (OCSCD et al., 2001). For infiltration basin design, soil borings taken throughout the proposed site should indicate soil bulk densities in the basin bottom of ≤1.45 g/cm3, and measured permeability rates of ≥0.5 inches/hr.

    2\. Slope. Infiltration basins are not feasible if the slope of the contributing watershed is greater than 20%. Within the basin itself, a slope of less than 5% is preferable.

    3\. Water table. The bottom of the infiltration facility should be separated by at least 4 feet vertically from the seasonally high water table or bedrock layer, as documented by on-site soil testing.

    4\. Drainage area. The contributing drainage area to an individual infiltration basin practice designed solely for water quality control can range from 5-25 acres. A maximum of 10 acres is recommended for full conventional infiltration basins when all of the site criteria have been met satisfactorily and good pre-treatment is provided. For combination infiltration/detention basins, a drainage area up to 50 acres is typical. The volume to be infiltrated is determined from the WQv and/or Cpv, and the remaining volume for peak discharge control is established above the maximum depth established for infiltration. The storage volume for peak discharge control is discharged through a separate outlet structure. If the drainage area is more than 50% impervious, the space required for

    *[PDF page 5](https://www.iowadnr.gov/media/8639/download?inline#page=5)*

    infiltration may be become too large to accommodate on the site.

    5\. Head. Head is the elevation difference needed at a site (from the inflow to the outflow) to allow for gravity operation within the practice. A minimum head of 1 foot, and a maximum of 3 feet is recommended. Additional head may be required if additional storage volume for peak discharge control for Qp is provided.

    6\. Separation distances. Infiltration basins should be located a minimum of 100 feet horizontally from any water supply well. Infiltration practices should not be placed in locations that cause water problems to downgrade properties. Infiltration facilities should be setback 25 feet down-gradient from structures.

    ##### E. Planning and design criteria

    1\. Pre-treatment. A minimum of 25% of the WQv is recommended to be pre-treated prior to entry into the infiltration basin. If the infiltration rate for the underlying soils is greater than 2 in/hr, 50% of the WQv should be pre-treated prior to entry into the infiltration facility. Exit velocities from pre-treatment should be non-erosive (&lt;10 ft/sec) during the 2-year design storm. Infiltration systems can be designed using redundant methods (treatment train approach) to protect the long term integrity of the infiltration rate. The following pre-treatment techniques can be used to provide protection against premature clogging and failure:

    - Grass swale or grass filter strip

    - Sedimentation basin, sediment forebay, stilling basin, sump pit, or other acceptable measures

    - Bottom sand layer

    2\. Surface area of basin floor. The rate and quantity of ex-filtration is enhanced by increasing the surface area of the basin floor, especially as the soil infiltration rate approaches the minimum rate of 0.5 in/hr. Therefore, large and relatively shallow (&lt;3 ft) basins are preferable to basins that are small and deep. Additional surface area for the basin floor can also help compensate for diminished infiltration capacity from long-term surface clogging.

    3\. Reducing influent water velocity. Inlet conveyance channels to the basin are stabilized to prevent incoming runoff velocities from reaching erosive conditions and scouring the basin floor. Providing riprap at the inlet channels and pipe outfalls will provide effective control. The riprap will also serve to spread the incoming flow more uniformly over the surface of the basin floor to provide improved infiltration. The best approach is to avoid a riprap pilot channel, and instead terminate the riprap in the form of a wider structure to serve as a level spreader (Figure C5-S3- 1). A 20-foot filter strip combined with a riprap level spreader will provide effective sheet flow onto the basin floor.

    4\. Basin slopes. The floor of the basin is graded to have a slope close to zero. The goal in infiltration basin design is to achieve a uniform ponding depth across the entire surface of the basin. If the basin is sloped towards the outlet structure riser, or if low spots are created, the runoff volume will concentrate in small portions of the basin and reduce the infiltration effectiveness. The low spots will tend to remain under water a longer period of time, due to the limited soil infiltration capacity. Over a longer period of time, these low spots may eventually become clogged with excess sediment. The basin side slopes should be ≤3:1 to enhance vegetative stabilization. The shallower side slopes facilitate mowing, access, and improved public safety.

    5\. Establishing vegetation. A dense turf of water-tolerant grass is established on the floor and side slopes of the infiltration basin immediately after construction. The turf promotes better pollutant removal because:

    - Root penetration and thatch formation in the turf maintains and may improve the original infiltration capacity of the basin floor

    - The turf grows through the accumulated sediment and pollutant deposited in the basin, preventing resuspension during larger storm events

    - The turf assimilates soluble nutrients for growth. Plant nutrients can be effectively removed from the system if the clippings are removed during/after mowing operations

    - A dense growth of turf will prevent soil erosion and scouring of the basin floor that could reduce the overall efficiency of the basin. Ground covers such a tall fescues and Bermuda grass are generally used for this purpose.

    A dense and vigorous vegetative cover is established over the contributing pervious drainage areas before runoff

    *[PDF page 6](https://www.iowadnr.gov/media/8639/download?inline#page=6)*

    is accepted into the facility. Infiltration basin sites should not serve as a sediment control device during the site construction phase. In addition, the erosion and sediment control plan for the site must clearly indicate how sediment will be prevented from entering the infiltration site. Do not construct infiltration practices until all of the contributing drainage area has been completely stabilized.

    6\. Basin buffer. A vegetative screen around the basin to restrict direct view from adjacent properties may improve the aesthetics of the site and public acceptance of the facility. Regular mowing will prevent establishment of woody vegetation growth from the buffer area onto the basin bottom.

    7\. Maximum drain time. The depth of ex-filtration storage within the basin is adjusted to ensure it completely drains within 72 hours after the maximum design ex-filtration event. A drain time of 48 hours can be used for a more conservative design. Complete drainage is needed to maintain aerobic conditions in the unsaturated zone under the basin, to support bacteria that aid in organic pollutant removal. It is also important to completely empty the basin before the next storm. For example, the average time between storms events in Iowa in the warmer season (June to September) is 96 hours.

    8\. Sediment forebays. The long-term performance of an infiltration basin can be enhanced if sediment forebays are constructed near the inlet(s) to trap incoming sediment loads. The forebays also serve to reduce the influent velocity and provide uniform dispersal of flow into the basin area.

    9\. Winter operation. When the soil freezes, infiltration will likely cease. While some nominal infiltration may occur under partially frozen conditions, the basin will not likely treat rain or snowmelt during the winter. In this case, a bypass at the inlet can be provided for the winter season; or an accessory low-level outlet can be provided and opened to allow direct drainage of snowmelt or winter runoff.

    10\. Safety. Fencing around the basin area can be included in the final site plan if public access to the area is not desired. If the area around the basin has a recreational use, a safety shelf around the perimeter of the basin can be included for times when the basin is flooded and the design depth will exceed 3 feet. Steep slopes should be avoided (≤3:1), and signs should warn against deep water or any health risks. An auxiliary spillway is provided to safely bypass or move high flows through the basin and protect against structural failure.

    ##### F. General design

    1\. Water quality volume (WQv) is determined as described in Chapter 2, section 1 and Chapter 3, section 6.

    2\. Basin should be sized so the entire water quality volume is infiltrated within 48-72 hours.

    3\. Vegetation establishment on the basin floor may help reduce the clogging rate.

    4\. The truncated hydrograph method described later in this section can be used as an alternative analytical procedure if the infiltration basin is used to control peak discharge.

    5\. If runoff is delivered by a storm drain pipe or along the main conveyance system, the infiltration practice should be designed as an offline practice (see Figure C5-S3- 4).

    6\. Adequate stormwater outfalls should be provided for the overflow associated with the 10-year design storm event (non-erosive velocities on the downslope).

    7\. A minimum of 25% of the WQv must be pre-treated prior to entry to an infiltration facility. If the “f” for the underlying soils is greater than 2 in/hr, 50% of the WQv should be pre-treated prior to entry into an infiltration facility. This can be provided by a sedimentation basin, sediment forebay, stilling basin, sump pit, or other acceptable measures. Exit velocities from pre-treatment should be non-erosive during the 2-year design storm.

    8\. The construction sequence and specifications for each infiltration practice should be followed, as outlined in the SUDAS specifications. The longevity of infiltration practices is strongly influenced by the care taken during construction.

    9\. Groundwater separation should be at least 4 feet from the basin invert to the measured ground water elevation.

    10\. Location away from buildings, slopes, and highway pavement (greater than 25 feet) and wells and bridge structures (greater than 100 feet).

    11\. Sites constructed of fill, having a base flow or a slope greater than 15%, should not be considered.

    12\. Ensure that adequate head is available to operate flow splitter structures (to allow the basin to be offline) without ponding in the splitter structure or creating backwater upstream of the splitter.

    13\. A conveyance system should be included in the design of all infiltration basins in order to ensure that excess flow

    *[PDF page 7](https://www.iowadnr.gov/media/8639/download?inline#page=7)*

    is discharged at non-erosive velocities. The overland flow path of surface runoff exceeding the capacity of the infiltration system is evaluated to preclude erosive concentrated flow. If computed flow velocities do not exceed the non-erosive threshold, overflow may be accommodated by natural topography or grass swales (see Chapter 9). Adequate stormwater outfalls should be provided for the overflow associated with the 10-year design storm event (non-erosive velocities on the downslope).

    14\. If runoff is delivered by a storm drain pipe or along the main conveyance system, the infiltration practice should be designed as an offline practice (see Figure C5-S3- 4 for an example of an offline infiltration basin).

    ##### G. Physical specifications, geometry, and volume

    1\. Configuration of a conventional infiltration basin for water quality (WQv) treatment and a combination infiltration/detention basin for quality and quantity control are shown in Figure C5-S3- 1 and Figure C5-S3- 2, respectively.

    2\. For the design of larger infiltration basins, the routing of small baseflows and larger storm runoff volume can be problematic while still providing effective ex-filtration capacity for the small and moderate size storms. A design variant called a side-by-side infiltration basin (Figure C5-S3- 3) contains a riprap pilot channel along one margin of the basin, and extends all the way to the outlet structure riser. The pilot channel is elevated several feet above the basin floor. Baseflow is confined to the pilot channel (use an impermeable geotextile liner), and travels directly to an under-sized low-flow orifice at the base of the riser, and then discharges from the basin. Storm flow pulses are also directed though the pilot channel. Once the incoming storm flow reaches a given depth, it overflows the liner in the pilot channel and is conveyed down across the basin floor. The invert of the low-flow orifice is set from a dead storage zone down to the basin floor, thus storing the equivalent of the first flush runoff volume, and/or the WQv.

    3\. The offline design variant (Figure C5-S3- 4) is used to divert and ex-filtrate the first flush runoff volume of larger storms (&gt;1.25 inch) and the WQv design storm (≤1.25 inch) from a storm sewer or open surface channel. These may be useful for development situations where ex-filtration cannot be achieved at a downstream stormwater detention basin due to soil limitations. The design utilizes a combination of an offline sand filter and infiltration basin to treat the WQv or first flush volume. A weir is placed across a natural or man-made channel diverting runoff into an offline sand filter. After passing through the filter, runoff is collected by subdrains leading to a level vegetated infiltration basin. This design is recommended for sites which produce high sediment loads.

    *[PDF page 8](https://www.iowadnr.gov/media/8639/download?inline#page=8)*

    ##### Figure C5-S3- 3: Side-by-side infiltration basin configuration

    Source: Schueler, 1987

    *[PDF page 9](https://www.iowadnr.gov/media/8639/download?inline#page=9)*

    ##### Figure C5-S3- 4: Side-by-side infiltration basin configuration

    Source: Schueler, 1987

    ##### H. Design of infiltration basins

    There are two general types of situations where infiltration basins may be used: First is the determination of the dimensions of an infiltration basin required to provide storage and treatment of the WQv or design peak discharge (Qp). Second, site conditions may dictate the layout and capacity of the infiltration basin, and in this case, the level of control provided by such a layout might only provide partial treatment of the WQv. In the latter case, control may not be sufficient, and additional control, possibly using other acceptable BMPs, may be required. However, both cases are suitable for use when considering incorporating groundwater recharge into future development. The following procedure can be used for designing infiltration basins to meet the WQv, and the overbank flood protection (Qp) volume requirements. These methods are based on the methodology described in the Maryland Stormwater Design Manual (2000). The design procedures are based on either intercepting the WQv from the area contributing runoff, or using the truncated hydrograph method for control of the runoff from an area for either the Cpv or Qp. The design equations may be defined for either case of stormwater quality or quantity control because the volume of water (VB) stored in the individual infiltration practice may be determined from the methods described earlier.

    An alternative sizing criteria is the use of the maximized capture volume method (ASCE/WEF, 1998) described in Chapter 3, section 2.

    The design of an infiltration basin is based on the same soil textural properties and maximum allowable depth as the infiltration trench such that a feasible design is possible. However, because the infiltration basin uses an open area or shallow depression for storage, the maximum allowable depth (dmax) should meet the following criteria:

    ##### Equation C5-S3- 1

    𝑑𝑑𝑚𝑚𝑚𝑚𝑚𝑚= 𝑓𝑓𝑇𝑇𝑝𝑝

    Where: f is the final infiltration rate of the trench area (in/hr) Tp is the maximum allowable ponding time (hr)

    *[PDF page 10](https://www.iowadnr.gov/media/8639/download?inline#page=10)*

    Values of dmax for selected types and minimum infiltration rates and drain times of 48 hours and 72 hours are given in Table C5-S3- 2.

    Table C5-S3- 2: Soil types, infiltration rates and maximum storage depth for infiltration basins

    *(Figure or table text: Soil texture; NRCS; Maximum depth of; type; Minimum infiltration rate; HSG)*

    storage dmax (in)  
    f (in/hr)  
    48 hours  
    72 hours

    Sand  
    8.27  
    A  
    397  
    595

    Loamy sand  
    2.41  
    A  
    116  
    174

    Sandy loam  
    1.02  
    B  
    49  
    73

    Loam  
    0.52  
    B  
    25  
    37

    ##### Figure C5-S3- 5: Schematic of basin nomenclature

    The following design calculations assume infiltration only through the basin bottom area. Neglecting the likely infiltration through the sides of the basin will provide some additional design factor of safety.

    Three design elements must be considered when sizing an infiltration basin:

    - Required storage volume

    - Maximum basin depth

    - Basin volume

    An infiltration basin is sized to accept the design volume that enters the basin (Vr), plus the volume of rain that falls on the surface of the basin (PAB), minus the ex-filtration volume (fTAB) out of the bottom of the basin. The design volume in most cases will be the WQv determined for the drainage area (Au). Based on NRCS hydrograph analysis, the effective filling time for most infiltration basins will generally be less than 2 hours. Therefore use T = 2 hours. The volume of water

    *[PDF page 11](https://www.iowadnr.gov/media/8639/download?inline#page=11)*

    that must be stored in the basin (VB) is defined as:

    *(Figure or table text: Equation C5-S3- 2; 𝑉𝑉𝐵𝐵= 𝑉𝑉𝑟𝑟+ 𝑃𝑃𝐴𝐴𝐵𝐵; 12 −𝑓𝑓𝑓𝑓𝐴𝐴𝐵𝐵; Or; 𝑉𝑉𝐵𝐵= 𝑊𝑊𝑊𝑊𝑊𝑊+ 𝑃𝑃𝐴𝐴𝐵𝐵; 12 −𝑓𝑓𝑓𝑓𝐴𝐴𝐵𝐵)*

    Where: P is the design rainfall event (in) AB is the basin surface area (ft2) WQv (ft3)

    For most design storm events, the volume of water due to rainfall on the surface area of the basin (PAB) is small when compared to the design volume (Vr or WQv) of the basin, and may be ignored with little loss in accuracy to the final design. Likewise, the term fTAB represents the volume of water infiltrated through the basin bottom during the time inflow exceeds the outflow (fill time). For a fill time of 2 hours, this volume may be so small in relation to the runoff volume that it can be ignored without introducing significant error.

    The volume of rainfall and runoff entering the basin can be defined in terms of basin geometry. The geometry of a basin will generally be in the shape of an excavated trapezoid with a specified side slope (See Figure C5-S3- 5). The average end-area equation (Equation C5-S3- 3) is used to estimate the storage volume of the infiltration basin. The volume of a trapezoidal shaped basin may be approximated by:

    ##### Equation C5-S3- 3

    𝑉𝑉= \[(𝐴𝐴𝐵𝐵+ 𝐴𝐴𝑏𝑏)𝑑𝑑𝑏𝑏\]/2 = \[𝐿𝐿𝐿𝐿+ 𝐿𝐿𝑏𝑏𝑊𝑊𝑏𝑏)𝑑𝑑𝑏𝑏\]/2

    Where: Ab = water surface area at the design depth (ft2) AB = the bottom surface area (ft2) db = design depth (ft) L = basin top length W = basin top width LB = L-2Zdb = bottom length WB = W-2Zdb = bottom width Z = side slope ratio (W:H)

    Calculating Equation C5-S3- 2 and Equation C5-S3- 3 provides the following expression for the required bottom area of the basin (AB):

    ##### Equation C5-S3- 4

    𝐴𝐴𝐵𝐵= 2𝑉𝑉𝐵𝐵−𝐴𝐴𝑡𝑡𝑑𝑑𝑏𝑏 𝑑𝑑𝑏𝑏−2𝑃𝑃+ 2𝑓𝑓𝑓𝑓

    If a rectangular shape is used, the bottom length and width of the basin may be defined in terms of the top length and width as:

    𝐿𝐿𝐵𝐵= 𝐿𝐿−2𝑍𝑍𝑑𝑑𝑏𝑏         𝑊𝑊𝐵𝐵= 𝑊𝑊−2𝑍𝑍𝑑𝑑𝑏𝑏

    *[PDF page 12](https://www.iowadnr.gov/media/8639/download?inline#page=12)*

    Where: Z is the specified side slope ratio (i.e., Z: 1)

    Substituting the above relationships for LB and WB into Equation C5-S3- 4 provides an equation for the basin top length:

    *(Figure or table text: Equation C5-S3- 5; 2; 𝐿𝐿= \[𝑉𝑉𝐵𝐵+ 𝑍𝑍𝑑𝑑𝑏𝑏(𝑊𝑊−2𝑍𝑍𝑑𝑑𝑏𝑏)\]; 𝑊𝑊(𝑑𝑑𝑏𝑏−𝑃𝑃) −𝑍𝑍𝑑𝑑𝑏𝑏)*

    The solution of Equation C5-S3- 5 will be based on assuming an initial basin top width or a width set by the constraints of the site. The solution will iterative until the desired L/W ratio is achieved.

    ##### I. Procedures for infiltration basin design

    1\. Step 1. Determine the volume of water for storage using the methods for WQv, Cpv, or Qp, summarized in Chapter 2, section 1 and Chapter 3, section 6.

    2\. Step 2. Compute the maximum allowable basin depth (dmax) from the feasibility equation, dmax = fTp. Select the basin design depth (db) based on the depth that is the required depth above the seasonal groundwater table (4-foot minimum), or a depth less than or equal to dmax, whichever results in the smaller depth.

    3\. Step 3. Compute the basin surface area dimensions for the site soil type using C5-S3- 5. A long, narrow basin generally improves infiltration, and may influence the selection of a length-to-width ratio. A side slope steepness must be selected. An initial length or width of the basin is set, and the equation solved for the remaining dimension. If a rectangular shape is used, the basin top length (Lt) and width (Wt) must be greater than 2Zdb for a feasible solution. If Lt and Wt are not greater than 2Zdb, the bottom dimensions would be less than or equal to zero. In this case, the basin depth (db) is increased for a feasible solution.

    4\. The truncated hydrograph method for stormwater quantity management. For local overbank flooding control (Qp), the peak discharge for the post-developed hydrograph for a selected return period(s) should not exceed the peak discharge from the pre-developed hydrograph after development for stream channel erosion control and/or flood control purposes. In previous stormwater quantity management infiltration design methods, the difference between the pre-development and post-development runoff volumes was stored in the proposed infiltration structure. In most cases, this volume of runoff occurs prior to the actual hydrograph peak (see Figure C5-S3- 5), and therefore actual peak discharge control is not provided. Therefore, when considering an infiltration basin for peak discharge or stormwater quantity control, the truncated hydrograph method is used to determine the necessary infiltration storage volumes.

    The pre-development and post-development peak discharges are computed using NRCS WinTR-55 or WinTR-20 methodology. The time (T2) at which the allowable discharge occurs on the receding limb of the post-development hydrograph, as shown in Figure C5-S3- 5, is determined from the NRCS methods. The volume of runoff under the post-development hydrograph and to the left of the allowable discharge at T2 is the design storage volume (V).

    The computed infiltration storage volume, V, may be adjusted to account for the volume of water which exfiltrates from the infiltration structure during the period of time required to fill the structure. The ex-filtration volume (Ve) is the product of the minimum soil infiltration rate (ft/hr), the filling time (hr), and the surface area of the infiltration practice. The filling time (Tf) of the infiltration practice may be determined directly from the postdevelopment hydrograph, as shown in Figure C5-S3- 5. Tf is the difference between T2, where the allowable discharge occurs on the recession limb, and the time, T1, where the discharge value on the rising of the hydrograph is equal to the minimum infiltration discharge. The times T1 and T2 can be determined from the TR-20 output file after the WinTR-55 program scenario is run. The minimum discharge is equal to the minimum soil infiltration rate (expressed as ft/sec) times the surface area (ft2) of the infiltration practice.

    *[PDF page 13](https://www.iowadnr.gov/media/8639/download?inline#page=13)*

    ##### Figure C5-S3- 6: Truncated hydrograph method

    ##### J. Maintenance

    Infiltration basins are relatively high-maintenance BMPs. Infiltration basins fail for one or more of the following reasons:

    - Premature clogging with sediment

    - A design infiltration rate greater than the actual infiltration rate

    - The basin site was used for construction site erosion control (sediment trap or basin)

    - Soil was compacted during construction

    - The upland soils or the basin sides were not stabilized with vegetation, and excessive sediment was delivered to the basin

    Consideration should be given to placing the basin into operation only after 90% of the upland development site has been built out and stabilized with vegetation. The other option is to strictly enforce construction site erosion controls during the development build-out process. If the basin was designed as an offline structure, bypass the structure as excessive sediment loads are being transported from the drainage areas during development.

    The stormwater management plan includes maintenance, inspection, access, and enforcement of the operating requirements for the structure. The key elements of the plan are as follows:

    1\. An operation and maintenance plan should be prepared prior to placing the basin into operation.

    2\. Following construction, inspect the basin monthly, as well as after every major storm to ensure the basin is draining within the maximum drain time limit.

    3\. Inspect annually or semi-annually for settling, cracking, erosion, leakage, tree growth on the embankments, condition of the inlet and outlet channels, sediment accumulation in the basin bottom, and the condition of the grass turf.

    *[PDF page 14](https://www.iowadnr.gov/media/8639/download?inline#page=14)*

    4\. If the basin has a sediment forebay, determine the degree of sediment accumulation and schedule a clean-out if necessary.

    5\. The basin should be mowed at least twice a year to prevent woody growth, stimulate grass growth, and enhance nutrient removal.

    6\. Do not mow when the ground is wet to avoid compaction of the bottom soils.

    7\. Remove trash and debris at least twice a year, or more often as necessary.

    8\. If the soils were marginal for infiltration and the basin is prone to extended ponding, periodic tilling of the basin bottom and re-seeding might be necessary. Till and re-vegetate in the early fall.

    9\. Over time, an infiltration basin will accumulate sediment, and the overall infiltration rate will diminish. Deep tilling, regrading, and replanting will help to restore the original infiltration performance. When the basin is thoroughly dry, remove the top cracked layer of sediment, and till and re-seed the remaining soil. Basins can be designed with a 6-12 inch layer of sand on the bottom or a filter fabric to facilitate removal.

    10\. If the sediment is accumulating faster than the growth of the turfgrass, the pre-treatment system needs to be reevaluated. Maintenance of the pre-treatment system (sediment forebay, filter strip, grass) must occur on a regular basis to prevent heavy sediment build-up in the basin. The operating life of the pre-treatment system or inlet/bypass structure will likely be shorter than the infiltration basin, and will require occasional structural repair or equipment replacement.

    ##### K. Design example

    ##### Infiltration Basin

    An infiltration basin is proposed for a development site northwest of Sioux City, IA. The site soil conditions have been investigated and found to be appropriate for an infiltration basin. The preliminary NRCS soil survey indicated HSG-B soils, which was confirmed with a series of soil borings to verify soil texture gradation, depth to groundwater, and soil bulk densities. The pre- development condition is undeveloped, and current land use is pasture and some wooded area. The total drainage area is 6 acres. The development is a residential subdivision with ½-acre parcels. The estimated impervious area after development will be 28%.

    - Soils – 80% loam and 20% sandy loam (HSG-B)

    - Nominal infiltration rate from soil survey analysis – 0.8 in/hr

    - Depth to seasonal high groundwater – 12 feet

    - Soil cores indicate a uniform loam/sandy loam to a depth of 15 feet

    - Average of four in-situ soil permeability tests with a double ring infiltrometer indicating an average final infiltration rate of 0.96 in/hr. Initial infiltration rates averaged 2.3 in/hr.

    Determine the bottom dimensions of an infiltration basin given the following design criteria:

    - Design for drain time 72 hours

    - Maximum ponding depth will be 24 inches for the WQv

    - Design storm for WQv is 1.25 inches

    - Additional storage volume will be provided in the infiltration/detention basin for Cpv (Calculations not included in this design example)

    - The pre-development Tc was determined to be 0.42 hour

    - The post-development Tc is estimated to be 0.2 hour at full build-out

    - The goal for the L/W ratio for the basin is a minimum of 3:1

    ##### 1\. Determine WQv:

    𝑅𝑅𝑣𝑣= 0.05 + 0.009(28%) = 0.302 𝑊𝑊𝑊𝑊𝑊𝑊= 𝑅𝑅𝑣𝑣× 𝑃𝑃= (0.302)(1.25𝑖𝑖𝑖𝑖𝑖𝑖ℎ𝑒𝑒𝑒𝑒) = 0.38𝑖𝑖𝑖𝑖𝑖𝑖ℎ𝑒𝑒𝑒𝑒

    12  
    ൰× (43,560𝑓𝑓𝑓𝑓2 𝑎𝑎𝑎𝑎𝑎𝑎𝑎𝑎  
    ⁄  
    )(6𝑎𝑎𝑎𝑎𝑎𝑎𝑎𝑎) = 8,276𝑓𝑓𝑓𝑓3

    *[PDF page 15](https://www.iowadnr.gov/media/8639/download?inline#page=15)*

    ##### 2\. Determine Rev - percent volume method:

    𝑅𝑅𝑅𝑅𝑅𝑅= 𝑆𝑆𝑅𝑅𝑣𝑣𝐴𝐴

    12

    Where: Rv = 0.302 A = site area in acres S = soil-specific recharge factor (from HSG) = 0.34 (Table C2-S1- 4, for HSG-B soils)

    𝑅𝑅𝑅𝑅𝑅𝑅= (0.34)(0.302)(6𝑎𝑎𝑎𝑎)

    12 = 0.051𝑎𝑎𝑎𝑎−𝑓𝑓𝑓𝑓= 2,236𝑓𝑓𝑓𝑓3 (𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐𝑐 𝑝𝑝𝑝𝑝𝑝𝑝𝑝𝑝 𝑜𝑜𝑜𝑜 𝑡𝑡ℎ𝑒𝑒 𝑊𝑊𝑊𝑊𝑊𝑊)

    For this site, the goal is to infiltrate the entire WQv so the Rev requirement will be met.

    ##### 3\. Compute the maximum allowable depth, dmax (Equation C5-S3- 1):

    𝑑𝑑𝑚𝑚𝑚𝑚𝑚𝑚= 𝑓𝑓𝑇𝑇𝑝𝑝 dmax = 0.96 inches/hr x 72-hr = 69.12 inches = 5.76-ft

    4\. Determine the required storage volume for the basin, VB (Equation C5-S3- 4). Assume a trapezoidal basin with 3:1 side slopes. For this design, the design depth, db = 2 ft (24 inches), the desired basin L/W ratio is 3:1, and the desired basin top width (W) is 40 feet.

    5\. Desired design depth of 2 feet is less than dmax, or 5.7 feet.

    ##### 6\. Calculate storage volume required – Equation C5-S3- 2:

    𝑉𝑉𝐵𝐵= 𝑊𝑊𝑊𝑊𝑊𝑊+ 𝑃𝑃𝐴𝐴𝐵𝐵

    12 −𝑓𝑓𝑓𝑓𝐴𝐴𝐵𝐵

    (0.96𝑖𝑖𝑖𝑖ℎ𝑟𝑟 ⁄ (2ℎ𝑟𝑟)

    *(Figure or table text: (1.25𝑖𝑖𝑖𝑖)𝑊𝑊𝑊𝑊; 12𝑊𝑊𝑊𝑊; \= 8,276𝑓𝑓𝑓𝑓3 +; 12 −)*

    (0.96𝑖𝑖𝑖𝑖ℎ𝑟𝑟 ⁄ (2ℎ𝑟𝑟)

    (1.25𝑖𝑖𝑖𝑖)(40𝑓𝑓𝑓𝑓)(𝐿𝐿 𝑓𝑓𝑓𝑓)

    12(40𝑓𝑓𝑓𝑓)(𝐿𝐿 𝑓𝑓𝑓𝑓)

    12 −

    \= 8,276𝑓𝑓𝑓𝑓3 + 4.17(𝐿𝐿)𝑓𝑓𝑓𝑓3 −6.4(𝐿𝐿)𝑓𝑓𝑓𝑓3 = 8,276𝑓𝑓𝑓𝑓3 −(2.23𝑓𝑓𝑓𝑓2)(𝐿𝐿 𝑓𝑓𝑓𝑓)

    7\. Determine the length dimension for the basin using a W = 40 ft, Z = 3, and Db = 2 feet:

    𝑉𝑉𝐵𝐵= ൤𝐿𝐿𝑊𝑊+ 𝐿𝐿𝐵𝐵𝑊𝑊𝐵𝐵

    2

    From Step 6 above: 𝑉𝑉𝐵𝐵= 8,276𝑓𝑓𝑓𝑓3 −(2.23𝑓𝑓𝑓𝑓2)(𝐿𝐿 𝑓𝑓𝑓𝑓) = \[(𝐿𝐿 𝑓𝑓𝑓𝑓)(40𝑓𝑓𝑓𝑓) + (40𝑓𝑓𝑓𝑓−12𝑓𝑓𝑓𝑓)(𝐿𝐿 𝑓𝑓𝑓𝑓−12𝑓𝑓𝑓𝑓)\]/2 × 2𝑓𝑓𝑓𝑓 8,276𝑓𝑓𝑓𝑓3 −(2.23𝑓𝑓𝑓𝑓2)(𝐿𝐿 𝑓𝑓𝑓𝑓) = \[(40𝑓𝑓𝑓𝑓)(𝐿𝐿𝐿𝐿𝐿𝐿) + (28𝑓𝑓𝑓𝑓)(𝐿𝐿 𝑓𝑓𝑓𝑓) −336𝑓𝑓𝑓𝑓2\]/2 × 2𝑓𝑓𝑓𝑓 8,276𝑓𝑓𝑓𝑓3 −(2.23𝑓𝑓𝑓𝑓2)(𝐿𝐿 𝑓𝑓𝑓𝑓) = (68𝑓𝑓𝑓𝑓2)(𝐿𝐿 𝑓𝑓𝑓𝑓) −336𝑓𝑓𝑓𝑓3 (70.23𝑓𝑓𝑓𝑓2)(𝐿𝐿 𝑓𝑓𝑓𝑓) = 8,612𝑓𝑓𝑓𝑓3 L = 122.6 ft ≈ 123 ft (L/W = 3.07)

    ##### 8\. Total surface area of basin, Ab = 123 ft x 40 ft = 4,920 ft2

    *[PDF page 16](https://www.iowadnr.gov/media/8639/download?inline#page=16)*

    ##### 9\. AB = LB x WB = 111 ft x 28 ft = 3,108 ft2

    ##### 10\. Check drain time for f = 0.96 in/hr and ponding depth of 24 in:

    Tp = db/f = 24 inches/0.96 in/hr = 25 hrs

<!-- ORIGINAL-TEXT:END -->
