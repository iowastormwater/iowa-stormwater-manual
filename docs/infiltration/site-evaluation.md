# Site evaluation and soil testing

This is the single page for deciding whether a site can infiltrate runoff, how many soil tests to
run and what infiltration rate to design with. It is for designers, geotechnical engineers and the
city staff who review soil reports; every infiltration and filtration practice links here.

!!! warning "Not yet updated"
    This section still relies on the 2009 text (7.01 §E-F) and the Wisconsin-based 7.02 text
    (revised 2025 but not converted). The proposed outline below shows what the updated section
    will cover. Until then, use the adopted values below. Where the old text conflicts with a
    current chapter, the current chapter governs.

## Proposed outline

1. **Purpose and scope**: one page for every infiltration and filtration practice, in four steps
   tied to plan stages.
2. **Step 1: Desktop screening**: one table of exclusions and setbacks, soil screening, hotspots,
   wellhead areas, karst, contaminated soils, map sources, and screening out snow storage and
   salted runoff near shallow groundwater or wells.
3. **Step 2: Field verification**: USDA soil descriptions and seasonal high water from redox
   features, with no testing in frozen ground.
4. **Step 3: Testing at each practice**: one table of borings, pits and tests by practice and size;
   named test methods; design rate and safety factor.
5. **Groundwater mounding**: when a mounding check is required and which method to use.
6. **Design-rate calculator**: texture or measured rates in, design rate and number of tests out.
7. **Step 4: Soil and site evaluation report**: a report template and review checklist.
8. **After construction**: protecting infiltration areas from compaction and acceptance testing.

## Values in use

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
| Minimum infiltration rate without an underdrain | {{ v('infil_min_rate_in_hr') }} | Most recent guidance for each practice (C-033): permeable pavement needs an underdrain below {{ v('pp_underdrain_threshold_in_hr') }}; other infiltration practices use this minimum until their sections are updated. |
| Longest drawdown time | {{ v('infil_drawdown_max_hr') }} | Follow the most recent section for each practice; times may differ by practice (C-014). |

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
    <span class="cr">The well setbacks should be checked against current Iowa well-siting rules (Iowa Administrative Code 567) and any local
    wellhead protection plan before the updated page is published.</span>

## What the current text says

- 7.01 (2009): HSG A-C only; no fill; three in-hole tests for basins, each at least 0.5 in/hr. Its
  4 ft separation, setbacks and 0.5 multiplier are replaced by the values above.
- 7.02 (2025) exclusions still in force: karst ({{ v('karst_setback_upslope_ft') }} upslope,
  {{ v('karst_setback_downslope_ft') }} downslope), closed remediation sites within
  {{ v('remediation_site_exclusion_ft') }}, and fill soils (proposed). Its 250 ft private well
  setback is replaced.
- Clay over {{ v('infil_max_clay_pct') }} is unsuitable because of low rates and frost heave
  (2009 text, proposed).
- Test counts (open, C-016): trench one per {{ v('test_count_trench_per_lf') }} (minimum 2),
  bioretention one per {{ v('test_count_bioretention_per_lf') }} (minimum 2), basin
  {{ v('test_count_basin') }} in-hole tests; rain gardens need only field data; swales one per
  1,000 lf (minimum 2). Trenches serving over 2,000 sq ft of impervious area also need a pit,
  15-ft borings and a mounding check (7.02).
- 7.02 field test: 5 in by 30 in casing set {{ v('test_depth_below_bottom_in') }} below the
  practice bottom; {{ v('test_presoak_hr') }} presoak; four 1-hour readings (proposed). Thaw frozen
  soil before testing.
- Soil pH 6.5 or more and organic matter over 1% are suggested for pollutant removal (7.02).

## Main updates needed

- **Lead priority (7.02).** Rewrite for Iowa and merge with 7.01 §E-F.
- Settle the open items with the committee: setbacks (C-017), slope (C-013), test counts (C-016).
- Add an Iowa groundwater mounding method; 7.02 requires a check but gives none.
- Remove untranslated Wisconsin references and name the test methods.
- Add chloride and winter guidance, linked to [Winter operations and low-salt design](../planning/principles/winter.md).
- Add the report template and the design-rate calculator; redraw the field test figure.

??? info "Detailed notes for the writers"
    **Scope.** Practices served: [trenches](trenches.md), [basins](basins.md),
    [permeable pavement](permeable-pavement.md), [bioretention](../filtration/bioretention.md),
    [rain gardens](../filtration/rain-gardens.md),
    [planters and tree trenches](../filtration/planters-tree-trenches.md),
    [bioswales](../conveyance/bioswales.md) and [underground detention](../detention/underground.md).
    Keep the four 7.02 steps; Step 1 before the preliminary plat, Step 2 before the final plat.

    **Step 1.** State the adopted table once. Exclude channels draining to karst. <span class="cr">Add hotspots,
    wellhead protection areas, contaminated soils and brownfields, with a link to
    [Groundwater protection](../planning/principles/groundwater.md). Map layers: Web Soil Survey,
    Iowa Geological Survey karst and depth-to-bedrock maps, private and public well databases, DNR
    contaminated sites. :material-snowflake: **Winter:** chloride is not
    removed by soil; prefer lined or underdrained practices near shallow groundwater or wells.</span>

    <span class="cr">**Step 2.** Soil descriptions per the USDA Field Book (texture, Munsell color, redoximorphic
    features, structure, compaction). :material-snowflake: Note the season of any water-table
    reading; do not rely on a single winter or late-summer reading.</span>

    **Step 3.**

    - Update 7.02 Table C5-S8-1: rename Wisconsin step numbers and add rows for infiltration basins
      and permeable pavement (both missing).
    - Test methods: ASTM D3385 double-ring infiltrometer, ASTM D8152 modified Philip-Dunne, Guelph
      permeameter and borehole (in-hole) tests. Replace "a current ASTM standard". Remove ASTM D5084
      (a lab test, not a field test).
    - Explain plainly why a safety factor is needed (clogging and compaction over time) and that the
      7.02 layer-ratio correction factors (Table C5-S8-3) and unmeasured rates (Table C5-S8-2: loam
      0.24, sandy loam 0.5 in/hr) no longer apply.
    - Mounding: name a method (Hantush; the USGS mounding spreadsheet) and when it is required for
      basins, large trenches and large permeable pavement.
    - Calculator: see [Tools](../tools/index.md).

    **Report.** Site map, boring logs, test results, design rate, separation and setback checks,
    mounding result.

    <span class="cr">**After construction.** Link [Construction and protection of practices](../planning/principles/construction.md);
    add a post-construction infiltration test.</span>

    **Replaced 2009 and 2025 rules (for reference):** 7.01: 25 ft from buildings, 100 ft from
    wells, slopes under 15%, and a Swedish 1983 point system (under 20 points unsuitable, 20-30
    suitable, over 30 good). 7.02: slopes over 20%, 1,000 ft from a municipal well, less than 2 ft
    to groundwater or bedrock.

    **Corrections:**

    - Wisconsin leftovers: "Steps 1l and 1m", "1i3, 1i4, 1i5", "Step B", the 3- and 5-foot fines
      exemptions, and "Design manual reference 2E-4, 2E-2, 2I-3" (SUDAS chapters, unexplained).
      Tables are called "Table 1/2/3" in the text but labeled C5-S8-1 to -3. "Hantuch" should be
      Hantush.
    - 7.01 (C-087, superseded): Table C5-S1-1 columns do not match their values; the point table
      gives bare ground 5 points (likely 0); silt loam is HSG B in the text and C in the table.
    - 7.01 refers to "Chapter 5, section 7" for final site evaluation; it is 7.02, now this page
      (C-114).

## Disturbed or unknown soils { #disturbed-soils }

<div class="cr" markdown>

*Proposed addition.* Web Soil Survey maps the soil that formed naturally. On a site that has been graded, filled or
built on, that soil may be stripped, compacted, mixed or buried, and the mapped group may no longer apply.

- **Signs in Web Soil Survey:** map units named "Urban land", "Udorthents", or cut and fill. These are often given no
  hydrologic soil group, or a wide range. Check the map unit, not only the color on the map. The mapped soil around
  the site is a clue to what lies under any fill.
- **Records:** historical aerial photos, past grading and site plans, utility records, and geotechnical reports for
  nearby buildings and roads show where cuts, fills, buildings and pavement were.
- **Field checks:** test pits or a hand auger for topsoil depth, texture, fill, rubble and signs of a high water
  table; a rod penetrometer for compacted layers.
- **Setting the group:** NRCS calls for an onsite investigation of disturbed soils (National Engineering Handbook
  Part 630, Chapter 7). TR-55 (1986), Appendix A, assigns a group from the texture of a disturbed profile.
- **When it is not known:** assume a slower group, {{ v('disturbed_unrestored_hsg') }}, in poor condition, and give no
  infiltration credit until the rate is tested at the practice location and depth. Plan for an underdrain.
- **Restored soil:** where the design restores the soil ([soil quality restoration](../site-design/soil-quality-restoration.md))
  and the work is verified, the restored area may use group {{ v('disturbed_restored_hsg') }}, or the group its
  texture supports, in good condition.
- **Show the basis:** list, for each area, what the map showed, what the records and field checks found, and the
  group and condition used.

Both assumed groups are placeholders for the committee. The calculator's soil group helper offers them and marks
the area "assumed" in the report.

</div>

## Related pages

- [Infiltration overview](index.md)
- [Groundwater protection](../planning/principles/groundwater.md)
- [Soil quality restoration](../site-design/soil-quality-restoration.md)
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
