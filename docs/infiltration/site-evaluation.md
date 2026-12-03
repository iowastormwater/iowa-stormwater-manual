# Site evaluation and soil testing

This page is the single place for deciding whether a site can infiltrate runoff, how many soil tests
to run, and what infiltration rate to design with. Every infiltration and filtration practice links
here instead of repeating its own screening rules. It is written for designers, geotechnical
engineers and the city staff who review their soil reports.

!!! warning "Not yet updated"
    This section still relies on the 2009 text (7.01 §E-F) and the Wisconsin-based 7.02 text
    (revised 2025 but not converted). The outline below lists what the updated section should cover.
    Until it is written, use the adopted values in the table below, and the original text below or
    the original PDF with care. Where it conflicts with a current chapter, the current chapter governs.

## Adopted siting values

These values were settled by the lead's rule of 2026-12-02 (where a 2009-era chapter disagrees with a
committee-updated chapter, the current chapter governs). They come from Chapter 8 Permeable Pavement
(2019), 7.04 Stormwater Planters and Tree Trenches (2024), 9.08-9.09 (2019-2021) and 9.13 (2024).
Use them now, even though the rest of this page is still an outline. Values marked with a flag are
still open for the committee.

| Siting item | Value | Status and basis |
| --- | --- | --- |
| Separation from practice bottom to seasonal high groundwater or bedrock | {{ v('gw_separation_ft') }} | Adopted (C-001). Older 7.01, 7.05 and 7.08 said 4 ft. |
| Setback from a private water supply well | {{ v('setback_private_well_ft') }} | Adopted (C-002). Older text said 50 ft or 250 ft. |
| Setback from a public (municipal) water supply well | {{ v('setback_public_well_ft') }} | Adopted (C-002). |
| Setback from wells where the drainage area has hotspots | {{ v('setback_well_hotspot_ft') }} | Adopted (C-002, from 9.08). |
| Setback from septic tanks and drain fields | {{ v('setback_septic_ft') }} | Adopted. |
| Setback from surface water | {{ v('setback_surface_water_ft') }} | Adopted. |
| Setback from building foundations | {{ v('setback_foundation_ft') }} | Open (C-017): 10 ft or 25 ft. |
| Setback from property lines | {{ v('setback_property_line_ft') }} | Open (C-017): 10 ft or 5 ft. |
| Steepest contributing site slope | {{ v('infil_max_site_slope_pct') }} | Open (C-013). |
| Measured rates: safety factor | Divide by {{ v('infil_safety_factor') }} | Adopted (C-004). Replaces the 0.5 multiplier (7.01) and the 2.5-8.5 correction factors (7.02). |
| Minimum infiltration rate without an underdrain | {{ v('infil_min_rate_in_hr') }} | Open (C-033). Permeable pavement needs an underdrain below {{ v('pp_underdrain_threshold_in_hr') }}. |
| Longest drawdown time | {{ v('infil_drawdown_max_hr') }} | Open (C-014). |

**Design infiltration rates for unmeasured soils** (Chapter 8 Table C8-S1-2; adopted, C-003). Use
these only for planning or where testing is not required. Field-measured rates, divided by the safety
factor above, govern final design.

| Hydrologic soil group | Typical textures | Design rate |
| --- | --- | --- |
| A | Gravels, sandy gravels | {{ v('o2_infil_design_rate_hsg_a_gravel_in_hr') }} |
| A | Sand, loamy sand, sandy loam | {{ v('o2_infil_design_rate_hsg_a_sand_in_hr') }} |
| B | Silty sands | {{ v('infil_design_rate_hsg_b_in_hr') }} |
| B | Loam, silt loam | {{ v('infil_design_rate_loam_in_hr') }} |
| C | Sandy clay loam | {{ v('o2_infil_design_rate_hsg_c_in_hr') }} |
| D | Clay loam, silty clay loam, sandy clay, silty clay, clay | {{ v('o2_infil_design_rate_hsg_d_in_hr') }} |

!!! note "Check before relying on the setbacks"
    The well setbacks should be checked against current Iowa well-siting rules (Iowa Administrative
    Code 567) and any local wellhead protection plan before the updated page is published.
    *(proposed addition)*

## What the updated section should cover

### Purpose and scope

- One page for every infiltration and filtration practice: [trenches](trenches.md),
  [basins](basins.md), [permeable pavement](permeable-pavement.md),
  [bioretention](../filtration/bioretention.md), [rain gardens](../filtration/rain-gardens.md),
  [planters and tree trenches](../filtration/planters-tree-trenches.md),
  [bioswales](../conveyance/bioswales.md) and [underground detention](../detention/underground.md).
- KEEP the four-step structure from 7.02: (1) desktop screening, (2) field verification, (3) testing at
  each practice location, (4) soil and site evaluation report. Tie each step to a plan stage
  (Step 1 before the preliminary plat, Step 2 before the final plat).

### Step 1: Desktop screening and exclusions

- One harmonized table of exclusions and setbacks (the adopted table above), stated once.
- KEEP the 7.02 exclusions: karst ({{ v('karst_setback_upslope_ft') }} upslope,
  {{ v('karst_setback_downslope_ft') }} downslope; proposed), channels draining to karst, closed
  remediation sites within {{ v('remediation_site_exclusion_ft') }} (proposed), fill soils.
- KEEP the 7.01 soil screening: no HSG D for infiltration; clay over {{ v('infil_max_clay_pct') }}
  (proposed) is unsuitable because of low rates and frost heave.
- ADD hotspots, wellhead protection areas, contaminated soils and brownfields, with a link to
  [Groundwater protection](../planning/principles/groundwater.md).
- ADD :material-snowflake: **Winter:** screen out locations that will receive snow storage or
  heavily salted runoff where groundwater is shallow or a drinking water source is near. Chloride is
  not removed by soil and moves to groundwater. Prefer lined or underdrained practices there.
  *(proposed addition)*
- ADD a screening map layer list: Web Soil Survey, Iowa Geological Survey karst and depth-to-bedrock
  maps, private and public well databases, DNR contaminated sites. *(proposed addition)*

### Step 2: Field verification

- KEEP soil descriptions per the USDA Field Book (texture, Munsell color, redoximorphic features for
  seasonal high water, structure, compaction).
- KEEP: thaw frozen soil before describing or testing it.
- ADD :material-snowflake: **Winter:** do not run infiltration tests in frozen ground; note the
  season of any water-table reading, and confirm seasonal high water from redox features rather than
  a single winter or late-summer reading. *(proposed addition)*

### Step 3: Testing at each practice

- One table of required borings, pits and tests by practice and size. UPDATE 7.02 Table C5-S8-1:
  rename Wisconsin step numbers, and ADD rows for infiltration basins and permeable pavement (both
  missing). Current counts are open (C-016): trench one per {{ v('test_count_trench_per_lf') }}
  (minimum 2), bioretention one per {{ v('test_count_bioretention_per_lf') }} (minimum 2), basin
  {{ v('test_count_basin') }} in-hole tests.
- Name the test methods: ASTM D3385 double-ring infiltrometer, ASTM D8152 modified Philip-Dunne,
  Guelph permeameter and borehole (in-hole) tests. Replace "a current ASTM standard". Remove the
  ASTM D5084 reference (a lab test, not a field test).
- KEEP the 7.02 field test details as one option: casing {{ v('test_depth_below_bottom_in') }} below
  the practice bottom, {{ v('test_presoak_hr') }} presoak, four 1-hour readings (both proposed).
- Design rate: the adopted HSG table above for unmeasured soils; measured rates divided by
  {{ v('infil_safety_factor') }}. Explain plainly why a safety factor is needed (clogging and
  compaction over time) and that the old 7.02 layer-ratio correction factors no longer apply.
- ADD a groundwater mounding check for large infiltration areas (basins, large trenches, permeable
  pavement over large footprints): name a method (Hantush; the USGS mounding spreadsheet) and when
  it is required.
- ADD a design-rate calculator: texture or HSG, optional measured rates, output design rate and
  number of tests. See [Tools](../tools/index.md).

### Step 4: Soil and site evaluation report

- A downloadable report template and review checklist (site map, boring logs, test results, design
  rate, separation and setback checks, mounding result).

### After construction

- Link to [Construction and protection of practices](../planning/principles/construction.md) for
  protecting infiltration areas from compaction, and ADD acceptance testing of the finished practice
  (a post-construction infiltration test). *(proposed addition)*

## What the current text says

- 7.01 (2009) screening: HSG A-C only; 4 ft to water table and bedrock; 25 ft from buildings; 100 ft
  from wells; no fill; slopes under 15%; three in-hole conductivity tests for basins, each at least
  0.5 in/hr. **Replaced:** separation is now {{ v('gw_separation_ft') }} and well setbacks follow the
  adopted table.
- 7.01 (2009) point system (Swedish, 1983): under 20 points unsuitable, 20-30 suitable, over 30 good.
- 7.01 (2009) measured rates multiplied by 0.5 (Bouwer). **Replaced** by divide by
  {{ v('infil_safety_factor') }}.
- 7.02 (revised 2025) exclusions: slopes over 20%; within 250 ft of a private well or 1,000 ft of a
  municipal well; 300 ft upslope or 100 ft downslope of karst; less than 2 ft to groundwater or
  bedrock; closed remediation sites within 500 ft. **Replaced:** the private well setback is now
  {{ v('setback_private_well_ft') }}.
- 7.02 Table C5-S8-1: rain gardens need only Step 2 data; trenches one test per 100 lf (minimum 2),
  with a pit, 15-ft borings and a mounding check for trenches serving over 2,000 sq ft of impervious
  area; bioretention one per 50 lf (minimum 2); swales one per 1,000 lf (minimum 2). No basin row.
- 7.02 Table C5-S8-2 unmeasured rates (loam 0.24, sandy loam 0.5 in/hr) and Table C5-S8-3 correction
  factors (2.5 to 8.5). **Replaced** by the Chapter 8 HSG table above.
- 7.02 field test: 5 in by 30 in casing set 24 in below the practice bottom; 24-hour presoak; four
  1-hour readings. Soil pH 6.5 or more and organic matter over 1% suggested for pollutant removal.

## Updates needed

- **Lead priority (7.02).** Rewrite for Iowa and merge with 7.01 §E-F.
- Remove untranslated Wisconsin references: "Steps 1l and 1m", "1i3, 1i4, 1i5", "Step B", the
  3- and 5-foot fines exemptions, and "Design manual reference 2E-4, 2E-2, 2I-3" (SUDAS chapters,
  unexplained). Tables are called "Table 1/2/3" in the text but labeled C5-S8-1 to -3. "Hantuch"
  should be Hantush.
- 7.01 errors (C-087, superseded): Table C5-S1-1 columns do not match their values; the point table
  gives bare ground 5 points (likely 0); silt loam is HSG B in the text and C in the table. 7.01
  refers to "Chapter 5, section 7" for final site evaluation; it is 7.02, now this page (C-114).
- Settle the open items with the committee: foundation and property-line setbacks (C-017), slope
  (C-013), minimum rate (C-033), drawdown time (C-014), test counts (C-016).
- Add an Iowa groundwater mounding method; none is given though 7.02 requires a mounding check.
- Add chloride and winter guidance (see above) and link [Winter operations and low-salt design](../planning/principles/winter.md).
- Redraw the field test figure; add the report template and the calculator.

## Related pages

- [Infiltration overview](index.md)
- [Groundwater protection](../planning/principles/groundwater.md)
- [Soil health and soil quality restoration](../planning/soil-health.md)
- [Permeable pavement](permeable-pavement.md) (source of the adopted values)
- [Design values register](../reference/design-values.md) and [Contradictions register](../reference/contradictions.md)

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

??? quote "From 7.02 Soils Testing Requirements for Infiltration Practices (revised 2025)"

    [Open the original PDF](https://www.iowadnr.gov/media/8643/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/8643/download?inline#page=1)*

    Chapter 5- Section 8 Soils Testing Requirements for Infiltration Practices

    (Note: The following procedures are adapted from the Wisconsin DNR Conservation Practice Standard 1002, and are recommended for use along with the design guidance provided in Chapter 5, section 1 for confirming the suitability of site soils for infiltration practices.)

    ##### A. Definition

    The requirements in this section define the site evaluation procedures to:

    1\. Perform an initial screening of a development site to determine its suitability for infiltration.

    2\. Evaluate each area within a development site that is selected for infiltration.

    3\. Prepare a site evaluation report.

    ##### B. Purpose

    1\. Establish methodologies to characterize the site.

    2\. Establish requirements for siting an infiltration device and the selection of design infiltration rates.

    3\. Define requirements for a site evaluation report that ensures appropriate areas are selected for infiltration and an appropriate design infiltration rate is used.

    ##### C. Conditions where practice applies

    These requirements are intended for development sites being considered for stormwater infiltration devices. Additional site location requirements may be imposed by other stormwater infiltration device technical standards.

    ##### D. Criteria

    The site evaluation consists of four steps for locating the optimal areas for infiltration and properly sizing infiltration practices. Steps 1 and 2 are completed as soon as possible in the approval process.

    Step 1: Initial screening

    Step 2: Field verification of information collected in Step 1

    Step 3: Evaluation of specific infiltration areas

    Step 4: Soil and site evaluation reporting

    The steps should coincide, as much as possible, for when the information is needed to determine the following:

    Potential for infiltration on the site Optimal locations for infiltration devices Final design of the infiltration device(s)

    1\. Step 1: Initial screening. The initial screening identifies potential locations for infiltration devices. The purpose of the initial screening is to determine if installation is limited by any of the general restrictions for infiltration practices (Chapter 5, section 1), and to determine where field work is needed for Step 2. Optimal locations for infiltration are verified in Step 2. Information collected in Step 1 will be used to explore the potential for multiple infiltration areas versus relying on a regional infiltration device. Smaller infiltration devices dispersed around a development are usually more sustainable than a single regional device that is more likely to have maintenance and groundwater mounding problems. The initial screening should determine the following: a. Site topography and slopes greater than 20%. b. Site soil infiltration capacity characteristics as defined in NRCS county soil surveys. c. Soil parent material. d. Regional or local depth to groundwater and bedrock. Use seasonally high groundwater information where

    available. e. Distance to sites identified as closed remediation sites within 500 feet from the perimeter of the

    development site. f. Presence of endangered species habitat. g. Presence of floodplains and flood fringes. h. Location of hydric soils based on the USDA county soil survey and wetlands within or adjacent of the project

    area. Sites where the installation of stormwater infiltration devices would not be recommended due to the

    *[PDF page 2](https://www.iowadnr.gov/media/8643/download?inline#page=2)*

    potential for groundwater contamination as described below: An area within 250 feet of a private well.

    ii. An area within 1000 feet of a municipal well.

    iii. An area within 300 feet upslope or 100 feet downslope of karst features.

    iv. A channel with a cross-sectional area equal to or greater than 3 ft2 that flows to a karst feature.

    v. An area where the soil depth to groundwater or bedrock is less than 2 feet.

    vi. Potential impact to adjacent property.

    vii. A point system for initial evaluation of a site for infiltration practices is presented in Chapter 5, section 1.

    2\. Step 2: Field verification of the initial screening. a. Field verification is required for areas of the development site considered suitable for infiltration. This

    includes verification of Steps 1a, 1b, 1c, 1d, 1i3, 1i4 and 1i5.

    b. Sites should be tested for depth to groundwater, depth to bedrock and percent fines information to verify

    any exemption and exclusion found in Steps 1l and 1m. The following is a description of the percent fines expected for each type of soil textural classification: Several textural classes are assumed to meet the percent fines limitations for both 3- and 5-foot soil layers. These classifications would include the sandy loams, loams, silt loams, and all the clay textural classifications. Coarse sand is the only soil texture that, by definition, will not meet the limitations for a 3-foot soil layer consisting of 20% fines. Other sand textures and loamy sands may need the percent fines level verified with a laboratory analysis.

    c. Borings and pits should be dug to verify soil infiltration capacity characteristics and to determine depth to

    groundwater and bedrock.

    d. The following information should be recorded for Step 2:

    The date or dates the data was collected.

    ii. A legible site plan/map that is presented on paper that is no less than 8 ½ x 11 inches in size and:

    Is drawn to scale or fully-dimensional Illustrates the entire development site Shows all areas of planned filling and/or cutting Includes a permanent vertical and horizontal reference point Shows the percent and direction of land slope for the site or contour lines. Highlight areas with slopes over 20%. Shows all floodplain information that is pertinent to the site Shows the location of all pits/borings included in the report Location of wetlands as field delineated and surveyed Location of karst features, private wells within 100 feet of the development site, and public wells within 400 feet of the development site

    Thickness, in inches or decimal feet Munsell soil color notation Soil mottle or redox feature color, abundance, size, and contrast USDA soil textural class with rock fragment modifiers Soil structure, grade size, and shape Soil consistence, root abundance, and size Soil boundary Occurrence of saturated soil, groundwater, bedrock, or disturbed soil

    *[PDF page 3](https://www.iowadnr.gov/media/8643/download?inline#page=3)*

    3\. Step 3: Evaluation of specific infiltration areas. This step is to determine if locations identified for infiltration devices are suitable for infiltration, and to provide the required information to design the device. A minimum number of borings or pits should be constructed for each infiltration device (Table 1). The following information should be recorded for Step 3:

    a. All the information under Step 1.

    Is drawn to scale or fully dimensional Illustrates the location of the infiltration devices Shows the location of all pits and borings Shows distance from device to wetlands

    c. An analysis of groundwater mounding potential is required as per Table 1. The altered groundwater level,

    based on mounding calculations, must be considered in determining the vertical separation distance from the infiltration surface to the highest anticipated groundwater elevation. References include, but are not limited to Bouwer (1999), Guo (1998, 2001), Hantuch (1967).

    d. One of the following methods should be used to determine the design infiltration rate:

    Infiltration rate not measured. Table 2 should be used if the infiltration rate is not measured. Select the design infiltration rate from Table 2 based on the least-permeable soil horizon 5 feet below the bottom elevation of the infiltration system.

    ii. Measured infiltration rate. The tests should be conducted at the proposed bottom elevation of the

    infiltration device. Infiltration rates should be evaluated using a method for assessment of in-situ saturated hydraulic conductivity that follows a current ASTM standard.

    e. Procedure for infiltration test column.

    Install casing (solid 5-inch diameter, 30-inch length) to 24 inches below proposed BMP bottom (see Figure C5-S8- 1).

    ii. Remove any smeared soiled surfaces, and provide a natural soil interface into which water may

    percolate. Remove all loose material from the casing. Upon the tester’s discretion, a 2-inch layer of coarse sand or fine gravel may be placed to protect the bottom from scouring and sediment. Fill casing with clean water to a depth of 24 inches, and allow to pre-soak for 24 hours.

    iii. After 24 hours, refill casing with another 24 inches of clean water, and monitor water level (measured

    drop from the top of the casing) for 1 hour. Repeat this procedure (filling the casing each time) three additional times, for a total of four observations or until there is no measurable change in the readings. Upon the tester’s discretion, the final field rate may either be the average of the four observations, or the value of the last observation. The final rate should be reported in inches per hour.

    iv. May be done through a boring or open excavation.

    v. The location of the test should correspond to the BMP location.

    vi. Upon completion of the testing, the casings should be immediately pulled, and the test pit should be

    backfilled.

    *[PDF page 4](https://www.iowadnr.gov/media/8643/download?inline#page=4)*

    ##### Figure C5-S8-1. Infiltration testing requirements

    The measured infiltration rate should be divided by a correction factor selected from Table 3. The correction factor adjusts the measured infiltration rates for the occurrence of less- permeable soil horizons below the surface and the potential variability in the subsurface soil horizons throughout the infiltration site.

    A less-permeable soil horizon below the location of the measurement increases the level of uncertainty in the measured value. Also, the uncertainty in a measurement is increased by the variability in the subsurface soil horizons throughout the proposed infiltration site.

    To select the correction factor from Table 3, the ratio of design infiltration rates must be determined for each place an infiltration measurement is taken. The design infiltration rates from Table 2 are used to calculate the ratio. To determine the ratio, the design infiltration rate for the surface textural classification is divided by the design infiltration rate for the least-permeable soil horizon. For example, a device with loamy sand at the surface and a least-permeable layer of loam will have a design infiltration rate ratio of about 6.8 and a correction factor of 4.5. The depth of the least-permeable soil horizon should be within 5 feet of the proposed bottom of the device or to the depth of a limiting layer.

    Table C5-S8-1. Evaluation requirements specific to proposed infiltration devices

    *(Figure or table text: Minimum drill/test depth required; BMP type Design manual; below the infiltration surface; reference; Tests required1; Minimum number of borings/pits required; (bottom of BMP))*

    Rain garden  
    2E-4  
    Pits or borings  
    NA2  
    5 feet or depth to limiting layer,  
    whichever is less.

    2E-2 Pits or borings

    5 feet or depth to limiting layer, whichever is less

    Infiltration trenches (&lt;2000 ft2 impervious drainage area)

    1 test/100 linear feet of  
    trench with a minimum of  
    2, and sufficient to  
    determine variability

    *[PDF page 5](https://www.iowadnr.gov/media/8643/download?inline#page=5)*

    *(Figure or table text: Minimum drill/test depth required; BMP type Design manual; below the infiltration surface; reference; Tests required1; Minimum number of borings/pits required; (bottom of BMP))*

    Infiltration trenches (&gt;2000 ft2 impervious drainage area)

    2E-2  
    Pits or borings  
    Mounding  
    potential

    1 pit required and an  
    additional 1 pit or boring  
    per 100 linear feet of  
    trench, and sufficient to  
    determine variability

    Pits to 5 feet or depth to limiting  
    layer  
    Borings to 15 feet or depth to  
    limiting layer

    Bioretention systems 2E-4 Pits or borings

    5 feet or depth to limiting layer, whichever is less

    1 test per 50 linear feet of  
    device with a minimum of  
    2, and sufficient to  
    determine variability

    2I-3 Pits or borings

    5 feet or depth to limiting layer, whichever is less

    Swales used for infiltration (dry or enhanced swale)

    1 test per 1000 linear feet  
    of swale with a minimum  
    of 2, and sufficient to  
    determine variability

    1Continuous soil borings should be taken using a bucket auger, probe, split-spoon sampler, or Shelby tube. Samples shall have a minimum 2-inch diameter. Soil pits must be of adequate size, depth, and construction to allow a person to enter and exit the pit and complete a morphological soil profile description. 2Information from Step 2 is adequate to design rain gardens.

    4\. Step 4: Soil and site evaluation report contents. The site’s legal description and all information required in Steps 2 and 3 should be included in the Soil and Site Evaluation Report. These reports are completed prior to the construction plan submittal.

    Table C5-S8-2. Design infiltration rates for soil textures receiving stormwater

    ##### Soil Texture1

    ##### Design infiltration rate without

    measurement2 (inches/hr)  
    Coarse sand or coarser  
    3.60  
    Loamy coarse sand  
    3.60  
    Sand  
    3.60  
    Loamy sand  
    1.63  
    Sandy loam  
    0.5  
    Loam  
    0.24  
    Silt loam  
    0.13  
    Sandy clay loam  
    0.11  
    Clay loam  
    0.09  
    Silty clay loam  
    0.063  
    Sandy clay  
    0.05  
    Silty clay  
    0.04  
    Clay  
    0.02

    1Use sandy loam design infiltration rates for fine sand, loamy fine sand, very fine sand, and loamy fine sand soil textures. 2Infiltration rates represent the lowest value for each textural class presented in Table 2 of Rawls, 1998.

    Table C5-S8-3. Total correction factors divided into measured infiltration rates

    Ratio of design infiltration rates1  
    Correction factor  
    1  
    2.5  
    1.1 to 4.0  
    3.5  
    4.1 to 8.0

    *[PDF page 6](https://www.iowadnr.gov/media/8643/download?inline#page=6)*

    Ratio of design infiltration rates1  
    Correction factor  
    8.1 to 16.0  
    6.5  
    16.1 or greater  
    8.5

    1Ratio is determined by dividing the design infiltration rate (Table

    2\) for the textural classification at the bottom of the infiltration BMP by the design infiltration rate (Table 2) for the textural classification of the least permeable soil horizon. The least permeable soil horizon used for the ratio should be within five feet of the bottom of the BMP facility or to the depth of the limiting layer.

    ##### E. Additional considerations

    Additional recommendations relating to design that may enhance the use of, or avoid problems with infiltration practices, but are not required to ensure its function are as follows:

    1\. Groundwater monitoring wells can be used to determine the seasonal high groundwater level. Large sites considered for infiltration basins may need to be evaluated for the direction of groundwater flow.

    2\. Cation exchange capacity (CEC) of the soil can indicate the number of available adsorption sites. Sandy soils have limited adsorption capacity and a CEC ranging from 1-10 meq/100g. Clay and organic soils have a CEC greater than 20, and have a high adsorption rate.

    3\. Soil organic matter and pH can be used to determine adsorption of stormwater contaminants. A pH of 6.5 or greater is optimal. A soil organic content greater than 1 percent will enhance adsorption. (See SUDAS Section 2E- 5).

    4\. One or more areas within a development site may be selected for infiltration. A development site with many areas suitable for infiltration is a good candidate for a dispersed approach to infiltration. It may be beneficial to contrast regional devices with onsite devices that receive runoff from one lot or a single source area within a lot, such as rooftop or parking lot.

    5\. Stormwater infiltration devices may fail prematurely if there is: a. An inaccurate estimation of the design infiltration rate b. An inaccurate estimation of the seasonal high water table c. Excessive compacting or sediment loading during construction d. No pretreatment for post-development and lack of maintenance e. No construction erosion should enter the infiltration device. This includes erosion from site grading, as well

    as homebuilding and construction. If possible, rope off areas selected for infiltration during grading and construction. This will preserve the infiltration rate and extend the life of the device.

    6\. The development site should be checked to determine the potential for archeological sites. This search may be conducted by state staff for projects required or funded by the state.

    7\. Slopes 20% or greater are inappropriate for some infiltration devices.

    8\. Expect to complete the preliminary design work (Steps 1 through 3) before the approval process (platting). Once required information is compiled, the initial design work for an infiltration device can begin.

    9\. The approval process requirements for development sites vary across the state, and may also vary within the jurisdiction, depending on the type of project (residential/commercial) or number of lots being developed. The timing of Steps 1, 2, and 3 will need to be adjusted for the type of approval process. Step 1 should be completed before the preliminary plat, and Step 2 should be completed before the final plat is approved. For regional infiltration BMP facilities, and for BMPs constructed on public right-of-ways, public land or jointly-owned land,

    Step 3 should be completed before the final plat approval.

<!-- ORIGINAL-TEXT:END -->
