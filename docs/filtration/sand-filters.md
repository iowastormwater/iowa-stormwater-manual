# Sand and media filters

Sand filters treat runoff by settling it in a chamber and then passing it through a bed of sand
before it leaves through an underdrain. They suit small, highly paved sites (parking lots, fueling
areas, dense downtown blocks) where there is no room or no suitable soil for vegetated practices. This
page covers the surface, perimeter and underground variants, for designers, reviewers and the
facility owners who maintain them.

!!! warning "Not yet updated"
    This section still relies on the 2009 text (old Chapter 6, numbered 10.01-10.03). The outline
    below lists what the updated section should cover. Until it is written, use the original text
    below or the original PDF with care, and do **not** copy the 2009 worked example: it has
    calculation errors that undersize pipes (see Updates needed). Where it conflicts with a current
    chapter, the current chapter governs.

## What the updated section should cover

### At a glance

- Function (filtration; WQv; no Rev unless it exfiltrates), typical uses (ultra-urban sites,
  hotspots with a liner, retrofits), site limits (head needed, drainage area), cost, maintenance
  effort and winter performance. A table comparing surface, perimeter and underground filters.

### When to use it

- KEEP: highly impervious sites; small drainage areas by variant (open, C-040: surface 2-10 ac,
  perimeter 2 ac, underground about 1 ac); enough head; build only after the site is stabilized;
  hotspots must not exfiltrate (lined filter).
- UPDATE: exfiltration screening links to [Site evaluation](../infiltration/site-evaluation.md)
  (separation {{ v('gw_separation_ft') }}, adopted).
- ADD: when [bioretention](bioretention.md) or a [proprietary filter](proprietary-filters.md) is the
  better choice. ADD enhanced media (for example iron-enhanced sand for dissolved phosphorus) as an
  option to research.
- ADD :material-snowflake: **Winter:** sand filters do not remove chloride; winter traction sand and
  plowed snow clog the sand surface. Keep snow storage away from the filter and its drainage area, or
  provide pretreatment sized for winter sand. *(proposed addition)*

### Design criteria

Tag each criterion with an [emphasis level](../about/emphasis-levels.md).

- KEEP: offline design with a bypass for larger storms (link
  [Flow splitters and diversions](../components/flow-splitters.md)); total storage at least 0.75 WQv;
  sedimentation chamber at least 25% of WQv (surface) or 50% (perimeter and underground); sand depth
  18 in; filter drains within 40 hr.
- UPDATE: one bypass design storm (10-year vs 25-year, C-040); one sand specification, from
  [Underdrains, aggregates and media](../components/underdrains-media.md) (Iowa DOT 4110 Gradation 1
  vs "Fine Aggregate No. 10", C-040).
- KEEP site-specific items: liners in karst and for aquifer protection; 24 hr drain time for
  coldwater streams.
- KEEP and update safety: fencing, locked grates; ADD confined-space entry for vaults (link
  [Safety and access](../planning/principles/safety.md)).
- ADD :material-snowflake: **Winter:** set the filter bed or vault below the frost line or insulate
  it; keep the underdrain outlet free-draining and protected from ice; plan for a frozen-condition
  bypass.

### Sizing

- KEEP the filter area by Darcy's law, \( A_f = \dfrac{WQv \cdot d_f}{k\,(h_f + d_f)\,t_f} \) with
  the 2009 sand \( k \) of 3.5 ft/day (field values 0.5-2.7 ft/day; compare the bioretention media
  {{ v('bio_media_k_ft_day') }}). Check whether one \( k \) should apply to all sand media.
- KEEP the sedimentation area (Camp-Hazen) with the **corrected** coefficients (see Updates needed);
  link [Forebays](../pretreatment/forebays.md), which use the same settling method.
- Link the WQv peak to [WQv](../hydrology/water-quality-volume.md), and orifices and weirs to
  [Outlet structures](../components/outlets.md).
- A new, checked worked example and a sand filter calculator (WQv, diversion, filter area,
  sedimentation area, volume split, head check). See [Tools](../tools/index.md).

### Vegetation and materials

- Sand, underdrain stone and pipe from the shared [media and aggregates](../components/underdrains-media.md) page.
- Grass cover on surface filters: link the [plant database](../planning/vegetation.md).
  :material-snowflake: **Winter:** salt-tolerant turf on surface filters next to salted pavement.

### Construction

- KEEP: build after the site is stabilized; watertightness test for vaults. ADD: protect the sand
  from sediment until the site is stable; as-built elevations.

### Operation and maintenance

- KEEP the 2009 table (remove sediment when the chamber is 50% full or holds 6 in; replace the top
  2-3 in of sand when ponding lasts over 48 hr, typically every 3-5 years; maintenance agreement;
  underground: check the water level quarterly, remove oil about every 6 months). Remove duplicate rows.
- :material-snowflake: **Winter:** spring removal of traction sand from the sedimentation chamber
  and filter surface; keep grates and the bypass clear of ice; follow a low-salt plan for the
  drainage area. Link [Winter operations and low-salt design](../planning/principles/winter.md).

### Cost, credits and checklist

- ADD cost ranges (the 2009 text says only "relatively costly"); credits; checklist.

## What the current text says

- Removal rates used for design: TSS 80%, TP 50%, TN 25%, fecal coliform 40%, metals 50% (2009 text).
- Not for residential use; surface filter up to 10 ac, perimeter up to 2 ac, underground about 1 ac
  (5 ac maximum); site slope 6% or less; head 5 ft (surface) or 2-3 ft (perimeter) (2009 text).
- 2 ft to seasonal high water table when exfiltrating; HSG A soils for exfiltration; no exfiltration
  from hotspots (2009 text).
- Offline; bypass storm 10-year (25-year in one step); storage at least 0.75 WQv; sedimentation
  chamber 25% of WQv (surface) or 50% (perimeter, underground) (2009 text).
- Filter area by Darcy's law with k = 3.5 ft/day, filter time 40 hr or less, sand 18 in (24 in or
  less), average head half the maximum (6 ft or less) (2009 text).
- Sand: washed medium sand with 3 in topsoil; underdrain 6 in (surface) or 4 in (perimeter)
  perforated pipe at 1% or more in Iowa DOT No. 3 stone (2009 text).
- Underground filter: baffle, flow spreader, 6 in Schedule 40 underdrain, ventilation grate, vault
  watertightness test (2009 text).

## Updates needed

!!! warning "Correction: errors in the 2009 worked example (C-073)"
    - The orifice calculations use g = 62.2 ft/s^2; it should be 32.2 ft/s^2. With the correct value
      the low-flow pipe needs about 9-10 in (not 8 in) and the outlet pipe about 18 in (not 15 in).
    - Equation C6-S2-4 should read \( A_s = 0.0081 \cdot WQv \), not 0.081, and the settling
      velocities are swapped (0.0004 fps gives 0.066 for under 75% impervious; 0.0033 fps gives
      0.0081 for 75% or more).
    - The head \( h_s \) is computed with 40 sq ft instead of about 402-416 sq ft; \( V_f \) uses
      \( d_f \) = 2 ft for a 1.5 ft design; "(1/2 ft/in)" should be 1/12; "0.004" should be 0.04.

    These corrections come from the review notes and the register; recheck them when the example is
    rebuilt.

- Other errors: Step 5b cites the sand gradation table for diversion; "Table 2F-3-1" numbering from
  another manual; AASHTO M252 is polyethylene, not PVC; Iowa DOT No. 3 stone given two sizes (C-040).
- Old Rv tables and old CPv and overbank definitions: replace with links to the
  [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).
- "SUDAS 9040 for filter media" likely wrong (9040 is erosion and sediment control): verify.
- Removal rates from 1996-2000: update to the International Stormwater BMP Database.
- Merge S1 and S3 (near-duplicate descriptions); move diversion text to
  [Flow splitters](../components/flow-splitters.md).
- Gaps: winter (none in the source), cost, confined-space safety. Redraw the 1996 CWP schematics.

## Related pages

- [Biofiltration and filtration overview](index.md)
- [Proprietary filters](proprietary-filters.md)
- [Flow splitters and diversions](../components/flow-splitters.md)
- [Outlet structures](../components/outlets.md)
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

??? quote "From Old Ch 6 Secs 1-3 Sand Filters (2009)"

    [Open the original PDF](https://www.iowadnr.gov/media/7398/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/7398/download?inline#page=1)*

    #### Design Standards Chapter 6- Filtration Practices

    Chapter 6- Section 1 Sand Filter

    Chapter 6- Section 2 Design of Surface and Perimeter Sand Filter

    Chapter 6- Section 3 Underground Sand Filter

    *[PDF page 2](https://www.iowadnr.gov/media/7398/download?inline#page=2)*

    ##### Chapter 6- Section 1 Sand Filter

    ##### BENEFITS

    ##### Low = &lt;30%   Medium = 30-65%   High = 65-100%

    Low Med High

    *(Figure or table text: Suspended Solids; Nitrogen; Phosphorous; Metals; Bacteriological; Hydrocarbons)*

    Description: A sand filter is a multi-chamber structure designed to treat stormwater runoff through filtration, using a sediment forebay and a sand bed as its primary filter media. In some cases, a third chamber may be used to collect filtered runoff. Typically, an underdrain is used to return the filtered runoff to the conveyance system.

    Typical uses: High-density/ultra-urban location where available land is restricted, such as a receiving area for runoff from an impervious site.

    ##### Advantages/benefits:

    Stormwater filters have their greatest applicability for small development sites – drainage areas of up to 5 surface acres. Good for highly impervious areas. Good retrofit capability. Good for areas with extremely limited space. Can provide runoff quality control, especially for smaller storms; generally provide reliable rates of pollutant removal through careful design and regular maintenance. No restrictions on soils at installation site if filtered runoff is returned to the conveyance system.

    ##### Disadvantages/limitations:

    High maintenance burden. Not recommended for areas with high sediment content in stormwater or areas receiving significant clay/silt runoff. Relatively costly. Possible odor problems. Porous soil required at site, if filtered runoff is to be exfiltrated back into the soil. Not recommended for residential developments due to higher maintenance burden.

    ##### Maintenance requirements:

    Inspect for clogging – rake first inch of sand. Remove sediment from forebay/chamber. Replace sand filter media as needed.

    ##### A. Description

    Sand filters are structural stormwater controls that capture and temporarily store stormwater runoff and pass it through a filter bed of sand. Most sand filter systems consist of two or three chambered structures. The first chamber is a sediment forebay or sedimentation chamber, which removes floatables and heavy sediments. The second is the main filtration chamber, which removes additional pollutants by filtering the runoff through a sand bed. A third chamber is sometimes utilized to collect the filtered runoff. The filtered runoff is typically returned to the conveyance system by an underdrain, though it can also be partially or fully exfiltrated into the surrounding soil in areas with porous soils. Because they have

    *[PDF page 3](https://www.iowadnr.gov/media/7398/download?inline#page=3)*

    C6-S1 - Sand Filter

    few site constraints besides head requirements, sand filters can be used on development sites where the use of other structural controls may be precluded. However, sand filter systems can be relatively expensive to construct and install.

    There are three sand filter system design variants: the surface sand filter, perimeter sand filter, and underground sand filter. Descriptions of these filter systems are provided below:

    1\. Surface sand filter. The surface sand filter is a ground-level open-air surface structure that consists of a pretreatment sediment forebay and a filter bed chamber (

    2\. Figure C6-S1- 1 and

    3\. Figure C6-S1- 2). This system is typically used to treat drainage areas 2-10 acres in size and is typically located off-line. Surface sand filters can be designed as an excavation with earthen embankments or as a concrete or block structure. A flow splitter is used to divert the first flush of runoff into an off-line sedimentation chamber. The chamber may be either wet or dry, and is used for pre-treatment. Coarse sediments drop out as the runoff velocities are reduced. Runoff is then distributed into the second chamber, which consists of 18-24inch deep sand filter bed and temporary runoff storage above the bed. Pollutants are trapped or strained out at the surface of the filter bed. The filter bed surface may have optional sand or grass cover. A series of perforated pipes located in a gravel bed collect the runoff passing through the filter bed, and return it into the stream or channel at a downstream point. If underlying soils are permeable, and groundwater contamination unlikely, the bottom of the filter bed may have no lining, and all or part of the filtered runoff may be allowed to exfiltrate into the soil.

    4\. Perimeter sand filter. The perimeter sand filter is an enclosed filter system typically constructed just below grade in a vault along the edge of an impervious area such as a parking lot (

    5\. Figure C6-S1- 3). First developed by Shaver and Baldwin (1991), the system consists of two parallel trench-like chambers installed along the perimeter of a parking lot. This system is usually used to treat drainage areas up to 2 acres in size, and consists of a sedimentation chamber and a sand bed filter. Runoff flows into the first chamber through a series of inlet grates located along the top of the control. The first trench provides pre-treatment through sedimentation in a shallow permanent pool of water before the runoff spills into the second trench, which consists of an 18-inch deep sand layer. During a storm event, runoff is temporarily detained above the normal pool and sand layer. When both chambers fill up to capacity, excess parking lot runoff is routed to a bypass drop inlet. The remaining runoff is filtered through the sand, collected by underdrain piping, and delivered to a protected outflow point.

    6\. Underground sand filter. The underground sand filter is intended primarily for extremely space-limited and high-density areas. In this design, the sand filter is placed in a three-chamber underground vault (either on-line or off-line) accessible by manholes or grate openings (

    7\. Figure C6-S1- 4). The initial chamber, a sedimentation (pre-treatment) chamber, temporarily stores runoff and utilizes a wet pool to capture sediment. The sedimentation chamber is connected to the sand filter chamber by a submerged wall that protects the filter bed from oil and debris. The filter bed is 18- 24 inches deep and may have a protective screen of gravel or permeable geotextile to limit clogging. During a storm, the water quality volume (WQv) is temporarily stored in both the first and second chambers. Flows in excess of the filter's capacity are diverted through an overflow weir. The sand filter chamber also includes an underdrain system with inspection and cleanout wells. Perforated drain piping under the sand filter bed extends into a third chamber that collects filtered runoff.

    *[PDF page 4](https://www.iowadnr.gov/media/7398/download?inline#page=4)*

    C6-S1 - Sand Filter

    ##### Figure C6-S1- 1: Surface sand filter (earthen structure)

    Source: Adapted from Claytor & Schueler, CWP, 1996

    *[PDF page 5](https://www.iowadnr.gov/media/7398/download?inline#page=5)*

    C6-S1 - Sand Filter

    ##### Figure C6-S1- 2: Surface sand filter (concrete structure)

    Source: Adapted from Claytor & Schueler, CWP, 1996

    *[PDF page 6](https://www.iowadnr.gov/media/7398/download?inline#page=6)*

    C6-S1 - Sand Filter

    ##### Figure C6-S1- 3: Perimeter sand filter

    Source: Adapted from Claytor & Schueler, CWP, 1996

    *[PDF page 7](https://www.iowadnr.gov/media/7398/download?inline#page=7)*

    C6-S1 - Sand Filter

    ##### Figure C6-S1- 4: Underground sand filter

    Source: Adapted from Claytor & Schueler, CWP, 1996

    ##### Figure C6-S1- 5: Surface sand filter

    *[PDF page 8](https://www.iowadnr.gov/media/7398/download?inline#page=8)*

    C6-S1 - Sand Filter

    ##### Figure C6-S1- 6: Perimeter sand filter

    ##### B. Stormwater management suitability

    Sand filter systems are designed primarily as off-line systems for stormwater quality (i.e., the removal of stormwater pollutants) and will typically need to be used in conjunction with another structural control to provide downstream channel protection, overbank flood protection, and extreme flood protection, if required. However, under certain circumstances, filters can provide limited runoff quantity control, particularly for smaller storm events.

    1\. Water quality. In sand filter systems, stormwater pollutants are removed through a combination of gravitational settling, filtration, and adsorption. The filtration process effectively removes suspended solids and particulates, biochemical oxygen demand (BOD), fecal coliform bacteria, and other pollutants. Surface sand filters with a grass cover have additional opportunities for bacterial decomposition, as well as vegetation uptake of pollutants, particularly nutrients. See Pollutant Removal Capabilities for planning and design purposes.

    2\. Channel protection. For smaller sites, a sand filter may be designed to capture the entire channel protection volume, CPv, in either an off-line or on-line configuration. Given that a sand filter system is typically designed to completely drain over 40 hours, the requirement of extended detention of the 1-year, 24-hour storm runoff volume will be met. For larger sites or where only the WQv is diverted to the sand filter facility, another structural control must be used to provide CPv extended detention.

    3\. Overbank flood protection. Another structural control must be used in conjunction with a sand filter system to reduce the post-development peak flow of the 25-year storm (Qp) to pre-development levels (detention).

    4\. Extreme flood protection. Sand filter facilities must provide flow diversion and/or be designed to safely pass extreme storm flows and protect the filter bed and facility.

    ##### C. Pollutant removal capabilities

    The following design pollutant removal rates are conservative average pollutant reduction percentages for design purposes derived from sampling data, modeling, and professional judgment. In a situation where a removal rate is not deemed sufficient, additional controls may be put in place at the given site in a series or treatment train approach.

    Total suspended solids – 80%  
    Total phosphorous – 50%  
    Total nitrogen – 25%  
    Fecal coliform – 40%  
    Heavy metals – 50%  
    D. Application and feasibility

    1\. General feasibility. a. Suitable for Residential Subdivision Usage – no b. Suitable for High Density/Ultra Urban Areas – yes

    *[PDF page 9](https://www.iowadnr.gov/media/7398/download?inline#page=9)*

    C6-S1 - Sand Filter

    c. Regional Stormwater Control – no

    2\. Physical feasibility – physical constraints at project site. a. Drainage area. 10 acres maximum for surface sand filter; 2 acres maximum for perimeter sand filter. b. Space required. Function of available head at site. c. Site slope. No more than 6% slope across filter location. d. Minimum head. Elevation difference needed at a site from the inflow to the outflow: 5 feet for surface sand

    filters; 2-3 feet for perimeter sand filters. e. Minimum depth to water table. For a surface sand filter with exfiltration (earthen structure), 2 feet are

    required between the bottom of the sand filter and the elevation of the seasonally high water table. f. Soils. No restrictions; Group A soils generally required to allow exfiltration (for surface sand filter earthen

    structure). g. Other constraints/considerations. Aquifer protection: do not allow exfiltration of filtered hotspot runoff into

    groundwater.

    ##### E. Planning and design criteria

    The following criteria are to be considered minimum standards for the design of a sand filter facility:

    1\. Application and site feasibility criteria. Sand filter systems are well-suited for highly impervious areas where land available for structural controls is limited. Sand filters should primarily be considered for new construction or retrofit opportunities for commercial, industrial, and institutional areas where the sediment load is relatively low, such as parking lots, parking ramps, driveways, loading docks, gas stations, garages, airport runways/taxiways, and storage yards. Sand filters may also be feasible and appropriate in some multi-family or higher density residential developments.

    2\. Initial selection criteria. a. Is the filter appropriate for the type of development being considered? b. Do site conditions such as space consumption, available head, cost, or maintenance consideration favor the

    use of the proposed design? c. How effective is the stormwater filter design in removing the key pollutants of concern?

    The following physical constraints should be evaluated to ensure the suitability of a sand filter facility for meeting stormwater management objectives on a site or development:

    3\. Location and siting. a. Surface sand filters should have a contributing drainage area of 10 acres or less. The maximum drainage area

    for a perimeter sand filter is 2 acres. b. Minimum head. Elevation difference needed at a site from the inflow to the outflow: 5 feet for surface sand

    filters; 2-3 feet for perimeter sand filters. c. Minimum depth to water table. For a surface sand filter with exfiltration (earthen structure), 2 feet are

    required between the bottom of the sand filter and the elevation of the seasonally high water table. d. Soils. No restrictions; HSG A soils generally required to allow exfiltration (for surface sand filter earthen

    structure) e. Pre-treatment. Any disturbed areas within the sand filter facility drainage area should be identified and

    stabilized. Sites with less than 50% imperviousness or high clay/silt sediment loads must not use a sand filter without adequate pre-treatment due to potential clogging and failure of the filter bed. Filtration controls should only be constructed after the construction site is stabilized.

    f. Hydraulic loading.

    1\) Quantity. Surface sand filters are generally used in an off-line configuration where water is diverted to the filter facility through the use of a flow diversion structure and flow splitter. Likewise, flow greater than the capacity of the surface sand filter is diverted to other controls or downstream using a flow diversion structure or flow splitter.

    2\) Flow pattern. Sand filter systems are designed for intermittent flow and must be allowed to drain and reaerate between rainfall events. They should not be used on sites with a continuous flow from

    *[PDF page 10](https://www.iowadnr.gov/media/7398/download?inline#page=10)*

    C6-S1 - Sand Filter

    groundwater, sump pumps, or other sources.

    g. Perimeter sand filters are typically sited along the edge, or perimeter, of an impervious area such as a parking

    lot.

    ##### F. Flow regulation

    1\. Since sand filters are designed to provide treatment for the WQv only, they should be located off- line from the primary conveyance/detention system.

    2\. Sand filters should be located where they can intercept as much of the site impervious area as possible and where discharge to the primary conveyance system is feasible.

    3\. Off-line designs are recommended for sand filter systems to avoid mixing with larger storm events which are likely to re-suspend settled solids within the sedimentation chamber, scour the filter bed, or otherwise compromise the pollutant removal effectiveness of these facilities.

    4\. The design objective is to capture and divert the WQv to the sand filter and bypass larger storms to the downstream storm drainage system or receiving water. WQv is computed based on the methods identified in Chapter 2 and Chapter 3.

    5\. In most Iowa jurisdictions, the enclosed conveyance systems are sized for the 5-10 year storm event. Open channel systems may be sized for larger events. A flow diversion structure must be able to accommodate these larger flows as well as the water quality storm.

    6\. Two methods for diverting the WQv include computing a peak discharge (Qp) for the water quality storm (See Chapter 3, section 7), and

    a. Using an isolation/diversion structure upstream and within the drainage network as shown in b. Figure C6-S1- 7. c. Incorporating the isolation/diversion structure within the treatment practice itself as shown in d. Figure C6-S1- 6.

    7\. The preferred method for accomplishing a diversion is within the treatment practice itself, where the overflow (or bypass) weir elevation is set equal to the design WQv elevation within the adjacent practice. This method ensures larger inflows will overflow the bypass weir, thus minimizing mixing within the BMP. It is also a more reliable capture technique than reliance on computed Qp to size the diversion structure.

    8\. It is still necessary to compute the Qp to size the intake slots or openings. The openings directing runoff to the treatment practice should be slightly oversized to ensure that the entire WQv is treated.

    9\. In many cases, however, it is not possible to maintain the necessary geometry and elevations to locate the isolation/diversion structure within the treatment practice itself. An alternative technique for isolation/diversion within the drainage network is described in

    *[PDF page 11](https://www.iowadnr.gov/media/7398/download?inline#page=11)*

    C6-S1 - Sand Filter

    10\. Table C6-S1- 1.

    *[PDF page 12](https://www.iowadnr.gov/media/7398/download?inline#page=12)*

    C6-S1 - Sand Filter

    Table C6-S1- 1: Design procedures for diversion of WQv within the drainage network

    ##### STEPS

    ##### CALCULATION

    ##### 1

    Peak discharge (Qp) for WQv is computed based on the methods presented in Chapter 2 and Chapter 3.

    ##### 2

    Qp for the bypass storm is computed (most jurisdictions use the 10-year frequency storm). Use the Rational Formula or NRCS WinTR-55.

    ##### 3

    Size diversion slots/openings or pipe utilizing the orifice equation: 𝑄= 𝐶𝐴(2𝑔ℎ)0.5

    ##### 4

    Size overflow weir for bypass storm using the weir equation: 𝑄= 𝐶𝐿ℎ3 2 ⁄ Size the outfall pipe, if provided, using the orifice equation (to check inlet condition flow capacity) and Manning’s equation to check friction losses.

    Source: Claytor and Schuler, 1996

    ##### Figure C6-S1- 7: Isolation/diversion structure

    Source: Claytor and Schueler, 1996

    *[PDF page 13](https://www.iowadnr.gov/media/7398/download?inline#page=13)*

    ##### Chapter 6- Section 2 Design of Surface and Perimeter Sand Filter

    ##### A. Physical specifications and geometry

    1\. Surface sand filter. a. The entire treatment system (including the sedimentation chamber) must temporarily hold at least 75% of the

    WQv prior to filtration. b. Figure C6-S2- 1 illustrates the distribution of the treatment volume (0.75 WQv) among the various

    components of the surface sand filter, including:

    1\) Vs – volume within the sedimentation basin

    2\) Vf – volume within the voids in the filter bed

    3\) Vf-temp – temporary volume stored above the filter bed

    4\) As – the surface area of the sedimentation basin

    5\) Af – surface area of the filter media

    6\) hs – height of water in the sedimentation basin

    7\) hf – average height of water above the filter media

    8\) df – depth of filter media

    ##### Figure C6-S2- 1: Surface sand filter volumes

    Source: Claytor and Schueler, 1996

    c. The basin bottom should be nearly level to facilitate sedimentation. d. e. Figure C6-S2- 2 shows a typical inlet pipe from the sedimentation chamber to the filter media basin for a

    surface sand filter. f. The filter area is sized based on the principles of Darcy’s Law. A coefficient of permeability (k) of 3.5 ft/day

    for sand should be used. The filter bed is typically designed to completely drain in 40 hours or less.

    *[PDF page 14](https://www.iowadnr.gov/media/7398/download?inline#page=14)*

    ##### Figure C6-S2- 2: Surface sand filter perforated inlet standpipe

    Source: Claytor and Schueler, 1996

    g. The filter media consists of an 18-inch layer of clean washed medium sand (meeting ASTM C-33 concrete

    sand or Iowa DOT Fine Aggregate Size No. 10) on top of the underdrain system. A typical sand media gradation is shown in

    *[PDF page 15](https://www.iowadnr.gov/media/7398/download?inline#page=15)*

    h. Table C6-S2- 1. i. Three inches of topsoil are placed over the sand bed. Permeable filter fabric is placed both above and below the sand bed to prevent clogging of the sand filter and the underdrain system. j. Figure C6-S2- 3 illustrates a typical media cross section.

    *[PDF page 16](https://www.iowadnr.gov/media/7398/download?inline#page=16)*

    *(Figure or table text: Table C6-S2- 1: Sand medium specification; US Sieve Number % Passing; 4 95-100; 8 70-100; 16 40-90; 30 25-75; 50 2-25; 100 &lt;4; 200 &lt;2)*

    ##### Figure C6-S2- 3: Typical sand filter media cross sections

    Source: Claytor and Schueler, 1996

    k. The filter bed is equipped with a 6-inch perforated PVC pipe (AASHTO M252) underdrain in a gravel layer.

    The underdrain must have a minimum grade of ⅛ inch per foot (1% slope). Holes should be ⅜-inch diameter and spaced approximately 6 inches on center. Gravel should be clean washed aggregate with a maximum diameter of 3.5 inches, a minimum diameter of 1.5 inches, and a void space of about 40% (Iowa DOT No. 3

    *[PDF page 17](https://www.iowadnr.gov/media/7398/download?inline#page=17)*

    stone). Aggregate contaminated with soil shall not be used. l. The structure of the surface sand filter may be constructed of impermeable media such as concrete, or through the use of excavations and earthen embankments. When constructed with earthen walls/embankments, filter fabric should be used to line the bottom and side slopes of the structures before installation of the underdrain system and filter media.

    2\. Perimeter sand filter. a. The entire treatment system (including the sedimentation chamber) must temporarily hold at least 75% of the

    WQv prior to filtration. b. Figure C6-S2- 4 illustrates the distribution of the treatment volume (0.75 WQv) among the various

    components of the perimeter sand filter, including:

    1\) Vw – wet pool volume within the sedimentation basin

    2\) Vf – volume within the voids in the filter bed

    3\) Vf-temp – temporary volume stored above the filter bed

    4\) As – the surface area of the sedimentation basin

    5\) Af – surface area of the filter media

    6\) hf – average height of water above the filter media (1/2 htemp)

    7\) df – depth of filter media

    c. The sedimentation chamber is sized to at least 50% of the computed WQv.

    d. The filter area is sized based on the principles of Darcy’s Law. A coefficient of permeability (k) of 3.5 feet per

    day for sand should be used. The filter bed is typically designed to completely drain in 40 hours or less.

    e. The filter media consists of a 12-18 inch layer of clean washed medium sand (meeting ASTM C-33 concrete

    sand or Iowa DOT Fine Aggregate Size No. 10) on top of the underdrain system. f. Figure C6-S2- 3 illustrates a typical media cross section.

    g. The perimeter sand filter is equipped with a 4-inch perforated PVC pipe (AASHTO M 252) underdrain in a

    gravel layer. The underdrain must have a minimum grade of ⅛ inch per foot (1% slope). Holes should be ⅜inch diameter and spaced approximately 6 inches on center. A permeable filter fabric is placed between the gravel layer and the filter media. Gravel is a clean washed aggregate with a maximum diameter of 3.5 inches, a minimum diameter of 1.5 inches, and a void space of about 40% (Iowa DOT No. 3 stone). Aggregate contaminated with soil shall not be used.

    ##### Figure C6-S2- 4: Perimeter sand filter volumes

    Source: Claytor and Schueler, 1996

    ##### B. Pre-treatment/inlets

    1\. Pre-treatment of runoff in a sand filter system is provided by the sedimentation chamber.

    2\. Inlets to surface sand filters should be provided with energy dissipators. Exit velocities from the sedimentation chamber must be non-erosive.

    *[PDF page 18](https://www.iowadnr.gov/media/7398/download?inline#page=18)*

    3.

    4\. Figure C6-S2- 2 and

    5\. Figure C6-S2- 5 show typical inlet configurations from the sedimentation basin to the filter media basin for the surface sand filter.

    ##### Figure C6-S2- 5: Perimeter sand filter

    Source: Adapted from Claytor & Schueler, CWP, 1996

    ##### C. Outlet structures

    Outlet pipe is to be provided from the underdrain system to the facility discharge. Due to the slow rate of filtration, outlet protection is generally unnecessary (except for auxiliary overflows and spillways).

    ##### D. Auxiliary spillway

    An auxiliary or bypass spillway is included in the surface sand filter to safely pass flows that exceed the design storm flows. The spillway prevents filter water levels from overtopping the embankment and causing structural damage. The auxiliary spillway should be located so that downstream buildings and structures will not be impacted by spillway discharges.

    *[PDF page 19](https://www.iowadnr.gov/media/7398/download?inline#page=19)*

    ##### E. Maintenance access

    Adequate access must be provided for all sand filter systems for inspection and maintenance, including the appropriate equipment and vehicles. Access grates to the filter bed need to be included in a perimeter sand filter design. Facility designs must enable maintenance personnel to easily replace upper layers of the filter media.

    ##### F. Safety features

    Surface sand filter facilities can be fenced to prevent access. Inlet and access grates to perimeter sand filters may be locked.

    ##### G. Landscaping

    Surface sand filters can be designed with a vegetated cover to aid in pollutant removal and to reduce clogging. The vegetation should be capable of withstanding frequent periods of inundation and drought.

    ##### H. Additional site-specific design criteria and considerations

    1\. Physiographic factors. Local terrain design constraints: a. Low relief. Use of surface sand filter may be limited by low head. b. High relief. Filter bed surface must be level. c. Karst. Use poly-liner or impermeable membrane to seal bottom of earthen surface sand filter or use

    watertight structure.

    2\. Soils. No restrictions.

    3\. Special downstream watershed considerations. a. Coldwater fishery stream. Evaluate for stream warming; use shorter drain time (24 hours). b. Aquifer protection. Use poly-liner or impermeable membrane to seal bottom of earthen surface sand filter or

    use watertight structure; no exfiltration of filter runoff into groundwater.

    ##### I. Design procedures

    1\. Step 1. Compute runoff control volumes from the unified stormwater sizing criteria. a. Calculate the water quality volume (WQv), channel protection volume (CPv), overbank flood protection

    volume (Qp), and the extreme flood volume (Qf). b. Details on the unified stormwater sizing criteria and hydrologic calculations are found in Chapter 2 and

    Chapter 3.

    2\. Step 2. Determine if the development site and conditions are appropriate for the use of a surface or perimeter sand filter. Consider the Application and Feasibility criteria in Chapter 6, section 1.

    3\. Step 3. Confirm local design criteria and applicability. a. Consider any special site-specific design conditions/criteria. (See Chapter 6, section 1). b. Check with local jurisdiction officials or other agencies to determine if there are any additional restrictions

    and/or surface water or watershed requirements that may apply.

    4\. Step 4. Compute WQv peak discharge (Qwq). (See Chapter 3, section 7). The peak rate of discharge for water quality design storm is needed for sizing of off-line diversion structures (see Chapter 3, section 7). a. Using WQv, compute CN. b. Compute time of concentration using NRCS WinTR-55 method. c. Determine appropriate unit peak discharge from time of concentration. d. Compute Qwq from unit peak discharge, drainage area, and WQv.

    5\. Step 5. Size flow diversion structure, if needed. a. A flow regulator (or flow splitter diversion structure) should be supplied to divert the WQv to the sand filter

    *[PDF page 20](https://www.iowadnr.gov/media/7398/download?inline#page=20)*

    facility. b. Size low flow orifice, weir, or other device to pass Qwq. (See

    *[PDF page 21](https://www.iowadnr.gov/media/7398/download?inline#page=21)*

    c. Table C6-S2- 1).

    6\. Step 6. Size filtration basin chamber. a. The filter area is sized using the following equation (based on Darcy’s Law):

    ##### Equation C6-S2- 1

    𝐴𝑓= (𝑊𝑄𝑣)(𝑑𝑓)/\[(𝑘)(ℎ𝑓+ 𝑑𝑓)(𝑡𝑓)\]

    Where: Af = surface area of filter bed (ft2) df = filter bed depth (typically 18-in, no more than 24-in k = coefficient of permeability of filter media (ft/day); use 2-3.5 ft/day for sand hf = average height of water above filter bed (ft); (½ hmax ; varies based on site; hmax is typically ≤6 ft tf = design filter bed drain time (days); (1.67 days or 40 hrs is recommended maximum)

    b. The “k” values for sand were computed by the City of Austin staff based on field observation and actual

    performance of previously installed sand filters. The values ranged from approximately 0.5-2.7 ft/day, with an average value of 1.5 ft/day. These values are substantially lower than those quoted in textbooks (Hwang, 1981), but allow for clogging associated with accumulated sediments. With an appropriately-sized sedimentation basin (as described above), a value of k = 2-3.5 ft/day is recommended (City of Austin, TX, 1988). See Table C6-S2- 2 for “k” values for alternative media.

    Table C6-S2- 2: Coefficient of permeability values for stormwater filter media

    Filter Media  
    Coefficient of  
    Permeability (k, ft/day)  
    Sand  
    3.5

    Peat/sand 2.75

    Compost 8.7 Source: Claytor and Schueler, CRC, 1996)

    c. Set preliminary dimensions of filtration basin chamber. d. See Chapter 6, section 1 and SUDAS Specifications manual Section 9040 for filter media criteria.

    7\. Step 7. Size sedimentation chamber. a. Surface sand filter.

    1\) The sedimentation chamber is sized to at least 25% of the computed WQv and has a length-to-width ratio of at least 2:1.

    2\) Inlet and outlet structures should be located at opposite ends of the chamber.

    3\) The Camp-Hazen equation is used to compute the required surface area:

    *(Figure or table text: Equation C6-S2- 2; ) × 1𝑛(1 −𝐸); 𝐴𝑠= −(𝑄𝑜; 𝑉𝑝)*

    Where:  
    As = sedimentation surface area (ft2)  
    Qo = rate of outflow = capture volume release over a 24-h period  
    Vp = particle settling velocity (ft/sec)  
    E = trap efficiency  
    Assuming:  
    90% trap efficiency

    *[PDF page 22](https://www.iowadnr.gov/media/7398/download?inline#page=22)*

    particle settling velocity (fps) = 0.0033 fps for imperviousness &lt;75% particle settling velocity (fps) = 0.0004 fps for imperviousness 75% average of 24-hour holding period

    Then:

    ##### Equation C6-S2- 3

    𝐴𝑠= (0.066) × (𝑊𝑄𝑣)𝑓𝑡2𝑓𝑜𝑟 𝐼&lt; 75%

    ##### Equation C6-S2- 4

    𝐴𝑠= (0.081) × (𝑊𝑄𝑣)𝑓𝑡2𝑓𝑜𝑟 𝐼≥75% (I = imperviousness)

    4\) Removal of discrete particles by gravity settling is primarily a function of surface loading (the rate of outflow divided by the basin surface area) and is independent of basin depth. A minimum basin depth of 3 feet is recommended to minimize particle re-suspension and turbulence effects. Therefore, surface area is the primary design parameter for sedimentation affecting removal efficiency (E). E is also a function of particle size distribution. Silt-sized particles are used as the target particle size for sedimentation basin design (i.e., &lt;20 microns).

    5\) For sites with imperviousness &gt;75%, which have a higher percentage of coarse-grained sediments (Shaver and Baldwin, 1991), the target capture particle is approximately 40 microns.

    6\) Set preliminary dimensions of sedimentation chamber.

    b. Perimeter sand filter. The sedimentation chamber should be sized to at least 50% of the computed WQv. Use

    same approach as for surface sand filter.

    8\. Step 8. Compute the minimum filter volume, Vmin. a. Typical design for filtration and infiltration practices is to capture and retain the WQv. However, for sand

    media filters, where pervious areas are intentionally limited, the runoff for the WQv can be a sizable quantity, and complete storage is often not feasible or is cost- prohibitive. Therefore, although the WQv is used to size minimum surface areas for both the sedimentation and filter bed chambers, a volume of three-quarters of the WQv is maintained as the minimum storage volume required. b. Storing three-quarters of the WQv versus 100% of WQv is justified since the sedimentation chamber is

    continually draining into the filter bed during the course of a storm event. Only short duration, high intensity storms are likely to exceed the three quarters WQv threshold.

    ##### Equation C6-S2- 5

    𝑉𝑚𝑖𝑛= 0.75𝑊𝑄𝑣

    9\. Step 9. Compute storage volumes within the entire facility and determine sedimentation chamber orifice size. a. Surface sand filter. The overall design is based on fitting the structure to the existing site and remaining

    within the sizing limits. Based on past experience, 75% of the WQv must fit within the three basic compartments in the sand filter: sedimentation chamber, head above the sand bed, and saturated pore spaces within the sand bed as indicated below:

    ##### Equation C6-S2- 6

    𝑉𝑚𝑖𝑛= 0.75𝑊𝑄𝑣= 𝑉𝑠+ 𝑉𝑓−𝑡𝑒𝑚𝑝

    1\) Compute Vf = water volume within filter bed/gravel/pipe = Af x df x n (n = porosity = 0.4 for most applications).

    2\) Compute Vf-temp = temporary storage volume above the filter bed = 2 x hf x Af

    3\) Compute Vs = volume within the sedimentation chamber = Vmin - Vf - Vf-temp

    4\) Compute hs= height in sedimentation chamber = Vs/As

    *[PDF page 23](https://www.iowadnr.gov/media/7398/download?inline#page=23)*

    5\) Check that hs and hf match with the available head at the site and other dimensions fit – adjust as necessary in design iterations until all dimensions fit the available space.

    6\) Size orifice from sediment chamber to filter chamber to release Vs within 24 hours at average release rate with 0.5 hs as average head.

    7\) Design outlet structure with perforations allowing for a safety factor of 10.

    8\) Size distribution chamber to spread flow over filtration media – level spreader weir or orifices.

    b. Perimeter sand filter. Computation for the perimeter sand filter generally follows the procedure for the

    surface sand filter; the volume calculations change as noted below:

    1\) Compute Vf = water volume within filter bed/gravel/pipe = Af x df x n (n = porosity = 0.4 for most applications).

    2\) Compute Vw = wet pool storage volume = As x 2-ft minimum

    3\) Compute Vtemp = temporary storage volume = Vmin - (Vf + Vw)

    4\) Compute htemp = temporary storage height = Vtemp/(Af + As)

    5\) Check htemp 2 x hf ; otherwise, decrease hf and re-compute; check dimensions against available head and area and change as required in design iterations until all site dimension fit.

    6\) Size distribution slots from sediment chamber to filter chamber using the orifice equation.

    10\. Step 10. Design inlets, pre-treatment facilities, underdrain system, and outlet structures.

    a. Surface Sand Filter.

    1\) Dry detention basin.

    2\) Minimum volume = 0.75 x WQv : split between volume within filter bed (voids), volume above filter bed, and volume within pre-treatment chamber.

    3\) Perforated standpipe with orifice sized to release volume (within sedimentation basin) over 24-hour duration (

    4\) Figure C6-S2- 6. Note: The size and number of perforations depends on the release rate needed to achieve 24-hour detention.

    5\) Overflow weir within the sedimentation chamber is set at design treatment volume, sized to pass ⅔ of WQv peak flow. Overflow weir within sand bed chamber set at design treatment volume, sized to pass ⅓ of WQV peak flow. This ensures at least partial treatment for flows exceeding 0.75 x WQv.

    6\) Permanent sediment trap: Since the sedimentation basin is dry, a permanent sediment trap is recommended. This consists of a small storage area to trap incoming sediment and remove this from the basin flow regime. It is recommended that the sediment trap volume be equal to 10% of the sedimentation basin volume. Water collected in the trap is conveyed directly to the flow distribution vault (

    7\) Figure C6-S2- 6).

    b. Perimeter sand filter.

    1\) Wet retention basin.

    2\) Wet volume (Vw) = As x depth; (2' minimum depth permanent pool storage).

    3\) Total minimum volume = 0.75 x WQv: Split between volume within filter bed (voids), wet volume within sedimentation chamber, volume above wet volume, and volume above sand bed.

    4\) Elevation of overflow weir to outlet chamber set at top of dry storage elevation (0.75 x WQv), sized to pass 100% of incoming 10 year design flow.

    *[PDF page 24](https://www.iowadnr.gov/media/7398/download?inline#page=24)*

    ##### Figure C6-S2- 6: Sediment trap configuration

    Source: Adapted from Claytor and Schueler, CWP, 1996

    2\. Step 11. Compute overflow weir sizes. a. Surface sand filter.

    1\) Size overflow weir at elevation hs in sedimentation chamber (above perforated stand pipe) to handle surcharge of flow through filter system from 25-year storm (see example).

    2\) Plan inlet protection for overflow from sedimentation chamber and size overflow weir at elevation hf in filtration chamber (above perforated stand pipe) to handle surcharge of flow through filter system from 25-year storm (see example).

    b. Perimeter sand filter. Size overflow weir at end of sedimentation chamber to handle excess inflow, set at

    WQv elevation.

    *[PDF page 25](https://www.iowadnr.gov/media/7398/download?inline#page=25)*

    c.

    ##### J. Inspection and maintenance requirements

    ##### Table C6-S2- 3: Typical maintenance activities for sand filters

    ##### Maintenance Activity

    ##### Schedule

    Ensure that contributing area, facility, inlets and outlets are clear of debris.

    Ensure that the contributing area is stabilized and mown, with clippings removed.

    Remove trash and debris.

    Monthly

    Ensure that the filter surface is not clogging (also check after significant storms).

    Minimize oil/grease/sediment entry to system.

    If permanent water level (perimeter sand filter), ensure against leaks.

    Ensure sediment chamber &lt;50% full/sediment depth &lt;6", or remove sediment.

    Ensure drainage time &lt;48 hours, or remove & replace top layers of filter media.

    Ensure no cracking or deterioration of concrete.

    Ensure no cracking or deterioration of concrete.

    Inspect grates (perimeter sand filter).

    Inspect grates (perimeter sand filter).

    Annually

    Inspect inlets, outlets and overflow spillway to ensure good condition.

    Repair or replace any damaged structural parts.

    Stabilize any eroded areas.

    Ensure that flow is not bypassing the facility.

    Ensure no noticeable odors detected outside facility.

    Rake surface of filter bed.

    As needed Replace clogged filter fabric.

    Source: WMI, 1997; Pitt, 1997

    1\. A record should be kept of the dewatering time for a sand filter to determine if maintenance is necessary.

    2\. When the filtering capacity of the sand filter facility diminishes substantially (i.e., when water ponds on the surface of the filter bed for more than 48 hours), then the top layers of the filter media (topsoil and 2-3 inches of sand) will need to be removed and replaced. This will typically need to be done every 3-5 years for low sediment applications, more often for areas of high sediment yield or high oil and grease.

    3\. Removed sediment and media usually disposed of in a landfill.

    4\. Regular inspection and maintenance is critical to the operation of the sand filters. Responsibility for maintenance of the sand filter system must be assigned to a responsible authority through a legally binding and enforceable maintenance agreement. The maintenance agreement is executed as a condition of plan approval.

    *[PDF page 26](https://www.iowadnr.gov/media/7398/download?inline#page=26)*

    ##### Table C6-S2- 4: Design procedures – sand filters

    Preliminary Hydrologic Calculations  
    1a  
    Compute WQv requirements  
    Design rainfall  
    P=  
    inches  
    Total drainage area for site  
    AT=  
    acre  
    Impervious area  
    Aimpa=  
    acre  
    % impervious area  
    Imp=  
    %  
    Compute runoff coefficient: 𝑅𝑣= 0.05 + \[0.009(𝐼𝑚𝑝%)\]  
    Rv=  
    Compute WQv (𝑊𝑄𝑣= 𝑅𝑣𝑃𝐴/12)  
    WQv=  
    acre-ft  
    ft3  
    1b  
    Compute CPv  
    CPv=  
    acre-ft  
    Compute average release rate: 24-hr duration  
    ft3/s  
    Compute Qp25  
    ft3/s  
    Sand Filter Design  
    2  
    Is the use of sand filter appropriate?  
    Low point in development area=  
    ft  
    Low point at stream invert=  
    ft  
    Total available head=  
    ft  
    Average depth, hf=  
    ft  
    3  
    Confirm local design criteria and applicability  
    4  
    Compute WQv peak discharge (Qwq): WinTR-55  
    See Chapter 3, section 7  
    Compute curve number (CN)  
    CN=  
    Compute time of concentration (Tc)  
    Tc=  
    hours  
    Compute Qwq  
    Qwq=  
    ft3/s  
    5  
    Size flow diversion structure  
    A=  
    ft2  
    Low-flow orifice – orifice equation  
    diameter=  
    inches  
    Overflow weir – weir equation  
    length=  
    ft  
    6  
    Size filtration bed chamber  
    Compute area from Darcy’s Law  
    Af=  
    ft2  
    Using length-to-width ratio (2:1)  
    length=  
    ft  
    7  
    Size sedimentation chamber  
    Compute area from Camp-Hazen equation  
    As=  
    ft2  
    Using W from Step 5, compute length  
    length=  
    ft  
    8  
    Compute Vmin  
    ft3  
    9  
    Compute filter component volumes  
    Surface Sand Filter  
    Volume within filter bed  
    Vf=  
    ft3  
    Temporary storage above filter bed  
    ft3  
    Sedimentation chamber (remaining volume)  
    Vs=  
    ft3  
    Height in sedimentation chamber  
    hs=  
    ft  
    Perforated standpipe – orifice equation  
    A=  
    ft2  
    Perimeter Sand Filter  
    Compute volume in filter bed  
    Vf=  
    ft3  
    Compute wet pool storage  
    Vw=  
    ft3

    *[PDF page 27](https://www.iowadnr.gov/media/7398/download?inline#page=27)*

    Compute temporary storage  
    Vtemp=  
    ft3  
    ft  
    10  
    Compute overflow weir sizes  
    Compute overflow – orifice equation  
    Q=  
    ft3/s  
    Weir length from sedimentation basin – weir equation  
    length=  
    ft  
    Weir length from filtration chamber – weir equation  
    length=  
    ft  
    K. Design example  
    Sand Filter.

    1\. Base site data. a. Given: 2.2-acre site (see b. Figure C6-S2- 7) c. Light industrial-zoned (predominately building & parking)

    1\) 0.90 acre paved  
    2\) 0.04 acre sidewalk  
    3\) 0.38 acre flat roof  
    4\) 0.02 acre filter practice  
    5\) 0.86 acre pervious

    c. %𝐼𝑚𝑝𝑒𝑟𝑣𝑖𝑜𝑢𝑠= \[

    0.90+0.004+0.38+0.02 2.2 \] × 100 = 61% \* Note: impervious area &lt;75%, use Equation C6-S2- 3 to size sedimentation chamber area (for I &gt;75% use Equation C6-S2- 4).

    ##### Figure C6-S2- 7: Bucketsville distribution center site plan

    Source: Story County, Iowa

    2\. Compute WQv. a. P = 1.25 inches rainfall (from Chapter 2 and Chapter 3) b. From Tables C2-S1-2 and C2-S1-3 in Chapter 2:

    1\) Flat roofs: Rv = 0.86

    2\) Large impervious area: Rv = 0.98

    *[PDF page 28](https://www.iowadnr.gov/media/7398/download?inline#page=28)*

    3\) Small imp. area (streets): Rv = 0.74

    4\) Filter surface area: Rv = 1.00

    5\) Pervious areas (silty soils): Rv = 0.13

    *(Figure or table text: c. Weighted 𝑅𝑣=; 2.2; 𝑅𝑣= 0.88 + .03 + 0.33 + 0.02 + 0.11; 2.2 = 0.63; 𝑊𝑄𝑣= 𝑅𝑣𝑃= 0.63 × 1.25𝑖𝑛= 0.78 𝑖𝑛𝑐ℎ𝑒𝑠; 𝑊𝑄𝑉= 0.78𝑖𝑛× 2.2𝑎𝑐× 1; 12 = .14𝑎𝑐𝑟𝑒−𝑓𝑡)*

    𝑊𝑄𝑣= .14𝑎𝑐−𝑓𝑡× 43,560 𝑓𝑡2 𝑎𝑐  
    ⁄  
    \= 6,098𝑓𝑡3  
    d. Compute maximum head available (see site elevation sketch –  
    e. Figure C6-S2- 8)

    1\) Low point in street = Elv 46.5 (subtract 2 feet to pass Q10 discharge) = Elev. 44.5

    2\) Invert @ storm drain system = Elev. 36.5

    3\) Invert out of filter bed = Elev. 37.0

    4\) Top of filter bed = Elev. 39.3

    5\) Allowable depth (2 x hf) = 44.5 – 39.3 = 5.2 ft, use 2hf = 5 ft

    ##### Figure C6-S2- 8: Bucketsville distribution center site profile

    1000

    3\. Compute WQv Peak Discharge (Qwq). From Chapter 3, section 7 and Modified NRCS WinTR-55 procedure. a. 𝐶𝑁=

    \[10+5𝑃+10𝑄10−10(𝑄𝑎2+1.25𝑄𝑎𝑃)

    P = rainfall depth for water quality storm – 1.25 inches Qa = runoff volume, inches (equal to P x Rv)

    b. 𝐶𝑁=

    1000 \[10+5(1.25)+10(.78)−10(.78")2+1.25(0.78)(1.25)\]0.5

    *[PDF page 29](https://www.iowadnr.gov/media/7398/download?inline#page=29)*

    c. CN = 94.94 Use CN = 95

    d. Use Tc = 0.1 hour

    e. Compute Qwq using WinTR-55 using modified CN and Tc:

    WinTR-55 results for modified CN = 95 and Tc = 0.1 hr: For 1.25-inch rainfall, qu = 768 csm/in Qwq = 2.64 ft3/sec

    f. Compute 1-yr, 2-yr, and 10-yr peak discharge using conventional WinTR-55 procedure:

    1\) For 61% impervious, B soils, CN=98 for Imp and CN=61 for open space  
    2\) CN = 84  
    3\) Use Tc = 0.1 hr  
    4\) WinTR-55 results:

    *(Figure or table text: Design Storm; Peak discharge,; Unit discharge,; Runoff Volume; (inches); Event; Q (cfs))*

    qu (csm/in)  
    1-yr  
    0.943  
    3.45  
    1002.51

    2-yr  
    1.426  
    4.89  
    1422.78

    10-yr  
    2.590  
    8.82  
    2563.12

    4\. Size flow diversion structure (see

    5\. Figure C6-S2- 9).

    a. Size low-flow pipe to pass Qwq of 2.64 ft3/sec with 1.5 feet of head

    1\) 𝑄= 𝐶𝐴(2𝑔ℎ)0.5

    2\) 2.64 𝑓𝑡3 𝑠𝑒𝑐 ⁄ = 0.6𝐴\[2(62.2 𝑓𝑡𝑠𝑒𝑐2)(1.5𝑓𝑡\] ⁄ 0.5

    3\) A = 0.322 ft2 = 0.785d2 (d = diameter)

    4\) d = 0.64 ft = 7.68 in  Use 8-inch diameter pipe

    b. 10-year overflow elevation = 44.3 feet

    c. Set low-flow orifice invert elevation @ 44.3 −\[1.5 + ((0.5 × 8”)(1/12 𝑓𝑡𝑖𝑛))\] = 42.47 ⁄

    d. Set low-flow orifice invert elevation @ 42.5 feet

    e. Compute overflow elevation in diversion structure (weir equation)

    1\) 10-year peak flow = 8.82 cfs  
    2\) 𝑄= 𝐶𝐿ℎ  
    3 2  
    ⁄  
    3\) 8.82𝑐𝑓𝑠= 3.1 × 5.0𝑓𝑡× ℎ  
    3 2  
    ⁄  
    4\) h = 0.69 ft  
    5\) Overflow elevation = 44.3 + 0.69 = 45 ft

    f. Size outlet pipe with 2 feet of head

    1\) 𝑄= 𝐶𝐴(2𝑔ℎ)0.5  
    2\) 8.82𝑐𝑓𝑠= 0.6𝐴\[2(62.2 𝑓𝑡𝑠𝑒𝑐2)(2𝑓𝑡\]  
    ⁄  
    0.5  
    3\) A = 0.932 ft2 = 0.785d2  
    4\) D = 1.09 ft = 13.08 inches   Use 15-inch RCP outlet pipe  
    5\) Set invert @𝐸𝑙𝑒𝑣. 44.9 −\[2𝑓𝑡+ ((0.5 × 15")(1/2 𝑓𝑡𝑖𝑛))\] = 42.27𝑓𝑡  
    ⁄  
    Use 42.3 ft

    *[PDF page 30](https://www.iowadnr.gov/media/7398/download?inline#page=30)*

    *(Figure or table text: Figure C6-S2- 9: Flow diversion structure; 6\. Size sand filter bed.; Equation C6-S2- 7; (𝑊𝑄𝑣)(𝑑𝑓); 𝐴𝑓=; \[(𝑘)(ℎ𝑓+ 𝑑𝑓)(𝑡𝑓)\])*

    𝐴𝑓=  
    (6,098𝑓𝑡3)(1.5𝑓𝑡)  
    \[(3.5 𝑓𝑡𝑑  
    ⁄ )(2.5𝑓𝑡+ 1.5𝑓𝑡)(40 ℎ𝑟24ℎ𝑟𝑑  
    ⁄  
    ⁄  
    )\]

    𝐴𝑓= 393𝑓𝑡2 = 16𝑓𝑡× 24.5𝑓𝑡  
    Use: 16𝑓𝑡× 26𝑓𝑡= 416𝑓𝑡2  
    Where:  
    df = 1.5 ft  
    hf = 2.5 ft  
    k = 3.5 ft/day (See Table C6-S2- 2)  
    t = 40 hours

    7\. Size the sedimentation chamber. Use Camp-Hazen Equation (for I &lt;75%):

    ##### Equation C6-S2- 8

    𝐴𝑠= (0.066 𝑓𝑡  
    ⁄  
    )(𝑊𝑄𝑣𝑓𝑡2)  
    𝐴𝑠= (0.066 𝑓𝑡  
    ⁄  
    )(6,098𝑓𝑡3) = 402𝑓𝑡2

    *(Figure or table text: 402𝑓𝑡2; For 16-foot width,; 16𝑓𝑡= 25.12𝑓𝑡; Use: 16𝑓𝑡× 26𝑓𝑡= 416𝑓𝑡2)*

    *[PDF page 31](https://www.iowadnr.gov/media/7398/download?inline#page=31)*

    8\. Compute:

    ##### Equation C6-S2- 9

    𝑉𝑚𝑖𝑛= 0.75(6.098𝑓𝑡3) = 4,574𝑓𝑡3

    9\. Compute individual component volumes within the filtration structure.

    a. Compute volume within the filter bed (𝑉𝑓): 𝑉𝑓= 𝐴𝑓𝑑𝑓𝑛

    𝑉𝑓= 416𝑓𝑡2 × 2𝑓𝑡× 0.4 = 332𝑓𝑡3

    b. Compute temporary storage above the filter bed (𝑉𝑓−𝑡𝑒𝑚𝑝): 𝑉𝑓−𝑡𝑒𝑚𝑝= 2ℎ𝑓𝐴𝑓

    𝑉𝑓−𝑡𝑒𝑚𝑝= 2 × 2.5𝑓𝑡× 416𝑓𝑡2 = 2080𝑓𝑡3

    c. Compute remaining volume for sedimentation chamber (𝑉𝑠): 𝑉𝑠= 𝑉𝑚𝑖𝑛−𝑉𝑓−𝑉𝑓−𝑡𝑒𝑚𝑝

    𝑉𝑠= 4,574𝑓𝑡3 −(332𝑓𝑡3 + 2080𝑓𝑡3) = 2,162𝑓𝑡3

    d. Compute height in sedimentation chamber (ℎ𝑠): ℎ𝑠=

    𝑉𝑠 𝐴𝑠

    ℎ𝑠= 2,162𝑓𝑡3

    40𝑓𝑡2 = 5.38𝑓𝑡

    5.38 ft &gt; available head of 5.2 ft

    Increase length of sedimentation chamber to 28𝑓𝑡: 𝐴𝑠= 16𝑓𝑡× 28𝑓𝑡= 448𝑓𝑡2

    ℎ𝑠= 2,162𝑓𝑡3

    448𝑓𝑡2 = 4.82𝑓𝑡

    Use ℎ𝑠= 5.0𝑓𝑡

    ℎ𝑠= 5.0𝑓𝑡 (ℎ𝑠&gt; 2ℎ𝑓 𝑎𝑛𝑑 ℎ𝑠&gt; 3𝑓𝑡

    5.0 ft is less than available head of 5.2 ft  OK

    10\. Compute overflow weir sizes.

    a. From sedimentation chamber (size to pass ⅔ of WQv peak discharge)

    𝑄𝑤= 𝐶𝐿ℎ3 2  
    ⁄  
    0.67 × 2.64𝑐𝑓𝑠= 3.1𝐿(1𝑓𝑡)3 2  
    ⁄  
    𝐿= 0.57𝑓𝑡  
    Use 𝐿= 0.6𝑓𝑡  
    b. From filter bed chamber (size to pass ⅓ of WQv peak discharge)

    𝑄𝑤= 𝐶𝐿ℎ3 2  
    ⁄  
    0.33 × 2.64𝑐𝑓𝑠= 3.1𝐿(0.2𝑓𝑡)3 2  
    ⁄

    *[PDF page 32](https://www.iowadnr.gov/media/7398/download?inline#page=32)*

    𝐿= 3.14𝑓𝑡

    Use 𝐿= 3.2𝑓𝑡

    Figure C6-S2- 10: Plan and profile of surface sand filter design example

    *[PDF page 33](https://www.iowadnr.gov/media/7398/download?inline#page=33)*

    ##### Chapter 6- Section 3 Underground Sand Filter

    ##### BENEFITS

    ##### Low = &lt;30%   Medium = 30-65%   High = 65-100%

    Low Med High

    *(Figure or table text: Suspended Solids; Nitrogen; Phosphorous; Metals; Bacteriological)*

    ##### Hydrocarbons

    Description: Multi-chamber structure designed to treat stormwater runoff through filtration, using a sediment forebay and a sand bed as its primary filter media. In some cases, a third chamber collects filtered runoff. Typically, an underdrain is used to return the filtered runoff to the conveyance system. Typical Uses: High density/ultra-urban location where available land is restricted, such as a receiving area for runoff from an impervious site.

    ##### Advantages/benefits:

    Stormwater filters have their greatest applicability for small development sites – drainage areas of up to 5 surface acres. Good for highly impervious areas; good retrofit capability – good for areas with extremely limited space. Can provide runoff quality control, especially for smaller storms; generally provide reliable rates of pollutant removal through careful design and regular maintenance. High removal rates for sediment, BOD, and fecal coliform bacteria. Precast concrete shells available, which decreases construction costs. No restrictions on soils at installation site, if filtered runoff is returned to the conveyance system.

    ##### Disadvantages/limitations:

    Intended for space-limited applications. High maintenance requirements. Not recommended for areas with high sediment content in stormwater, or areas receiving significant clay/silt runoff. Relatively costly. Possible odor problems. Porous soil required at site, if filtered runoff is to be exfiltrated back into the soil. Not recommended for residential developments due to higher maintenance burden.

    ##### Maintenance requirements

    Inspect for clogging – rake first inch of sand. Remove sediment from forebay/chamber.

    ##### A. Description

    The underground sand filter is a design variant of the sand filter located in an underground vault designed for

    land use or ultra-urban applications where there is not enough space for a surface sand filter or other control. It is intended primarily for extremely space- limited and high-density areas. In this design, the sand in a three-chamber underground vault accessible by manholes or grate openings ( Figure C6-S3- 2). The vault can be either on- line or off-line in the storm drain system. Of the three chambers, the initial chamber is a sedimentation (pre-treatment) chamber that temporarily stores runoff and utilizes a wet pool to capture sediment. The sedimentation chamber is connected to the sand filter chamber by a submerged wall that protects the filter bed from oil and debris. The filter bed is 18-24 inches deep, and may have a protective screen of gravel or permeable

    *[PDF page 34](https://www.iowadnr.gov/media/7398/download?inline#page=34)*

    C6-S3 - Underground Sand Filter

    geotextile to limit clogging. During a storm, the water quality volume (WQv) is temporarily stored in both the first and second chambers. Flows in excess of the filter's capacity are diverted through an overflow weir. The sand filter chamber also includes an underdrain system with inspection and cleanout wells. Perforated drain piping under the sand filter bed extends into a third chamber that collects filtered runoff. Flows beyond the filter capacity are diverted through an overflow weir.

    Due to its location below the surface, underground sand filters have a high maintenance burden and should only be used where adequate inspection and maintenance can be ensured. For this reason, the underground is considered a limitedapplication structural BMP.

    ##### B. Pollutant removal capabilities

    Underground sand filter pollutant removal rates are similar to those for surface and perimeter sand filters (see Chapter 6, section 1).

    ##### C. Design criteria

    1\. Underground sand filters are typically used on highly impervious sites of 1 acre or less. The maximum drainage area that should be treated by an underground sand filter is 5 acres.

    2\. Maintain a minimum of 2-foot separation from seasonal high groundwater level and the bottom of the filter.

    3\. Use a three-chamber system as shown in

    4\. Figure C6-S3- 1,

    5\. Figure C6-S3- 2, and

    6\. Figure C6-S3- 3.

    7\. Initial chamber serves as sedimentation (pre-treatment) to temporarily store runoff and utilizes a wet pool to capture sediment. One foot of sediment storage is recommended.

    8\. Underground filter components: Wet retention basin Wet volume: (Vw) = As x depth (3 feet deep, minimum permanent pool storage) Total minimum volume: Vmin = 0.75 x WQv Vmin split between volume within filter bed (voids), wet volume within sedimentation chamber, volume above wet volume, and volume above sand bed.

    9\. Overflow weir elevation (in filter chamber) set at design treatment volume, sized to pass ⅔ of WQv peak flow.

    10\. Flows above the filter capacity are diverted through an overflow weir.

    11\. Consult the design criteria for the perimeter sand filter (see Chapter 6, section 2) for the rest of the underground filter sizing and design steps.

    *[PDF page 35](https://www.iowadnr.gov/media/7398/download?inline#page=35)*

    C6-S3 - Underground Sand Filter

    ##### Figure C6-S3- 1: Underground sand filter volumes

    Source: Claytor and Schueler, 1996

    12\. Sedimentation chamber connected to the sand filter by a submerged wall that protects the filter bed from oil and debris. It should extend 1 foot above and below the design flow water level, and be spaced a minimum of 5 feet horizontally from the inlet. In the event of plugging, provide for bypass of flows. Access must be provided to both sides of the baffle.

    13\. A maximum of 6 inches between the top of the flow spreader and the top of the sand bed is recommended to reduce sand disturbance. A flow spreader or pipe and manifold system (minimum pipe diameter of 8 inches) can be used.

    14\. Filter bed is typically 18-24 inches deep; may have a protective screen of gravel or permeable geotextile on top to limit clogging (King County, 1998).

    15\. The sand filter chamber also includes an underdrain system with inspection and cleanout wells. Perforated drainpipes under the sand filter bed extend into a third chamber that collects filtered runoff. Internal diameters of underdrain piping are a minimum of 6 inches and two rows of ½-inch holes spaced a maximum of 6 inches apart longitudinally, with rows 120 degrees apart (set with holes downward). Maximum perpendicular separation between feeder pipes is 15 feet. All piping is Schedule-40 PVC or greater wall thickness.

    16\. Drain rock is a clean washed ¾-inch to 1.5-inch rock or limestone aggregate (Iowa DOT #3), free of silt and clay fines and organic material.

    17\. To prevent anoxic conditions, a minimum of 24 ft2 of ventilation grate is provided for each 250 ft2 of sand bed area.

    18\. The underground vault should be tested for water tightness prior to placement of filter layers.

    19\. Underground sand filters are typically constructed on-line, but can be constructed off-line. For off-line construction, the overflow between the second and third chambers is not included.

    20\. Adequate maintenance access must be provided to the sedimentation and filter bed chambers: a. At grade access panels are provided for the entire length of the sand bed. b. A dewatering valve is provided just above the sand bed. To assist with maintenance of the sand filter, an inlet

    shut-off/bypass valve is provided. c. Cleanout wyes with caps or junction boxes are provided at both ends of the collector pipes. Cleanouts must

    *[PDF page 36](https://www.iowadnr.gov/media/7398/download?inline#page=36)*

    C6-S3 - Underground Sand Filter

    extend to the surface of the filter. A valve box is provided for access to the cleanouts. Access for cleaning all underdrain piping is provided.

    ##### D. Inspection and maintenance requirements

    Table 2F-3- 1: Typical maintenance activities for underground sand filters

    ##### Maintenance Activity

    ##### Schedule

    Monitor water level in sand filter chamber  
    Quarterly and following  
    large storm events  
    Sedimentation chamber should be cleaned out when the  
    sediment depth reaches 12-inches  
    As needed

    Remove accumulated oil and floatables in sedimentation chamber

    As needed (typically every 6 months) Source: Claytor and Schuler, CRC, 1996

    Additional inspection and maintenance requirements for underground filters are similar to those for surface sand filter facilities (Chapter 6, section 2).

    *[PDF page 37](https://www.iowadnr.gov/media/7398/download?inline#page=37)*

    C6-S3 - Underground Sand Filter

    ##### Figure C6-S3- 2: Underground sand filter

    Source: Adapted from Claytor & Schueler, CRC, 1996

    *[PDF page 38](https://www.iowadnr.gov/media/7398/download?inline#page=38)*

    C6-S3 - Underground Sand Filter

    ##### Figure C6-S3- 3: Underground sand filter components

    Source: Adapted from Claytor & Schueler, CRC, 1996

<!-- ORIGINAL-TEXT:END -->
