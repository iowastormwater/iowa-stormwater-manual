# Soil health and soil quality restoration

Healthy, uncompacted soil soaks up and holds rain, so less runoff forms in the first place. This
page covers protecting good soil during construction and restoring compacted soil afterward (soil
quality restoration, SQR), how to verify the work, and how it earns credit. Designers, contractors,
inspectors and landscape crews all use it, and it feeds the [site design credits](../hydrology/credits.md).

!!! warning "Not yet updated"
    This section still relies on the 2016 text. The outline below lists what the updated section
    should cover. Until it is written, use the original text below or the original PDF with care.
    Where it conflicts with a current chapter, the current chapter governs.

## What the updated section should cover

**Why soil matters** (short)

- KEEP: Iowa prairie soils vs farmed and urban soils; the ISU Ankeny study showing higher bulk
  density and lower organic carbon in new subdivisions (redraw the chart).
- ADD: plain statement for developers and HOA boards: healthy soil means fewer dead lawns, less
  irrigation, and smaller downstream practices.

**When to use it**

- Every site with lawn or landscaped open space. It is a site design practice, not an infiltration
  practice, and it belongs early in [the design process](index.md).
- Limits to KEEP: not on hydric soils, wet soils, or slopes where tillage would cause erosion.

**Soil management plan**

- KEEP: the 8-step process (Table C5-S6-1): investigate site soils before design, mark soils to
  protect, plan stockpiles, plan restoration methods by area, set testing and verification,
  coordinate with the SWPPP and the grading plan.
- ADD: a fill-in template and a map legend. Spell out "soil management plan" (not "SMP", which the
  2009 text used for the stormwater plan).

**Design criteria: what counts as healthy soil**

- KEEP all criteria from the 2016 text and tag them (topsoil depth, bulk density and penetrometer
  criteria as Target, strongly recommended, not Essential): topsoil (A horizon) at least
  {{ v('sqr_target_depth_in') }} deep over intact subsoil; clay under 25%; organic matter at least
  {{ v('sqr_om_min_pct') }} (3-5% preferred); bulk density at most {{ v('sqr_bulk_density_max_g_cm3') }};
  penetrometer resistance at most {{ v('sqr_penetrometer_max_psi') }} to 8 in; not hydric; at least 2 ft
  to the normal high water table.
- UPDATE: confirm the {{ v('sqr_penetrometer_max_psi') }} penetrometer limit (Minnesota uses 300 psi).

**Restoration methods**

- KEEP all eight methods as a comparison table with when to use each: 1 preserve a healthy profile;
  2 preserve HSG A/B soils that percolate at least 1 in/hr; 3 till compacted topsoil to
  {{ v('sqr_target_depth_in') }}; 4 strip, stockpile and respread; 5 respread 4-7 in plus tillage;
  6 topsoil/compost blend over tilled subsoil; 7 engineered profile with compost (and sand on clay
  soils); 8 aerate and topdress existing lawns (inferior; no credit for adjacent impervious area).
- UPDATE: compost use under native plantings conflicts with chapter 11 (see open issues). Give a
  native-planting variant (low-weed-seed compost or none).
- ADD: an interactive decision tree to replace the decision chart.

**Credits** (state here, compute on the [credits page](../hydrology/credits.md))

- KEEP: storage credit from available water by organic matter (Table C5-S6-6:
  {{ v('sqr_avail_water_1pct_in_per_in') }} at 1% organic matter up to {{ v('sqr_avail_water_8pct_in_per_in') }}
  at 8%), adjacent impervious area credit (excess storage divided by {{ v('sqr_adjacent_divisor_in') }}),
  partial credit, sheet flow only, slope at most {{ v('sqr_adjacent_max_slope_pct') }}.
- KEEP: open space without verified SQR of at least {{ v('sqr_min_depth_in') }} counts as
  {{ v('unrestored_open_space_impervious_pct') }} impervious for WQv.
- UPDATE: state the curve-number rule once (no SQR = TR-55 open space "poor"; 4 in = "fair"; 8 in =
  "good"). Today it is only in 7.03 and the IDALS checklists (open issue on SQR curve numbers).
- ADD: a parallel natural area preservation credit (protected woods and prairie keep natural cover
  curve numbers). This is the lead's requested credit work.

**Construction, verification and winter**

- KEEP: verification at {{ v('sqr_shovel_tests_per_ac') }} shovel test hole per acre and
  {{ v('sqr_penetrometer_tests_per_ac') }} penetrometer tests per acre (minimums apply on small sites),
  organic matter lab tests, delivery tickets.
- ADD: the Field Verification Form (referenced in 2016 but never published) as a download.
- :material-snowflake: **Winter:** do not till or place soil when frozen or wet; schedule restoration
  for spring or fall; salt spray and plowed snow damage restored turf along streets and walks, so
  use salt-tolerant seed mixes there and keep snow storage off restored areas (link
  [winter](principles/winter.md)). *(proposed addition)*

**Operation and maintenance**

- KEEP: annual compost topdressing optional; leave grass clippings; avoid driving on restored areas.
- ADD: owner summary for HOAs and homeowners (do not regrade, avoid heavy equipment, aerate if
  compacted).

**Cost**

- ADD: cost per acre for each method, and the savings from smaller downstream practices (the 2016
  text only says SQR "may increase development costs").

**Design checklist**

- ADD: checklist generated from the tagged criteria (healthy-soil tests, method, verification).

## What the current text says

- (2016 text) Create a soil management plan for each new development before site layout, and
  update it through design and construction, including for individual lots.
- (2016 text) A healthy soil profile has at least 8 in of topsoil over intact subsoil, clay under 25%,
  organic matter of at least 2%, bulk density of at most 1.3 g/cm³ and penetrometer resistance of at
  most 200 psi to 8 in.
- (2016 text) Eight methods, from preserving healthy soil to aerating existing lawns. Methods 1-7 can
  earn WQv credit for adjacent impervious area; Method 8 cannot.
- (2016 text) Water storage of restored soil comes from Table C5-S6-6 (Hudson 1994); for example 8 in
  at 5% organic matter holds about {{ v('sqr_storage_8in_5pct_in') }}.
- (2016 text) Storage beyond the first 1.25 in can treat runoff from adjacent impervious area (sheet
  flow, slope up to 6%, with pretreatment and verified depth and organic matter). Partial credit is
  allowed.
- (2016 text) Open space without healthy soil or SQR of at least 4 in counts as 50% impervious for
  WQv. 3.01 (2019) uses the same rule.
- (2016 text) For TR-55 modeling: no SQR = open space "poor"; 4 in or more verified = "fair";
  8 in or more = "good".
- (2016 text) Verify with one shovel test hole per acre, 10 rod penetrometer readings per acre, lab
  organic matter tests and delivery tickets.

## Updates needed

- **High priority** for the credit calculator the lead asked for, even though 7.03 is not on the
  section priority list.
- Unit errors: bulk density "80 lb/ft" should be lb/ft³; Table C5-S6-7 assumes 2 g/cm³ (about
  125 lb/ft³, too dense for subsoil). Superseded on conversion.
- Verification test depth disagrees between the shovel test (4 in below tillage) and the penetrometer
  test (2 in below the treated depth); see open issues.
- Compost use conflicts with native landscaping guidance; see open issues.
- Text errors: Figure 1/2 swapped; Method 6 "1 in + 1 in" then "spread 2 in"; scrambled sand-rate
  table headers; deep tillage "described later" but never described.
- Broken links: the SUDAS link points to soilsforsalmon.org; old Web Soil Survey URL; old cross
  references (C3-S5, C3-S6, C5-S1).
- Gaps: winter timing; cost; tree preservation and natural area credits; the Field Verification
  Form.

## Related pages

- [Credits for site design](../hydrology/credits.md)
- [Better site design and natural areas](better-site-design.md)
- [Native landscaping and vegetation](vegetation.md)
- [Construction and protection of practices](principles/construction.md)
- [Water quality volume and small storms](../hydrology/water-quality-volume.md)
- [Curve number and TR-55](../hydrology/curve-number-tr55.md)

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

??? quote "From 7.03 Soil Quality Management and Restoration (2016)"

    [Open the original PDF](https://www.iowadnr.gov/media/8642/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/8642/download?inline#page=1)*

    ##### Chapter 5- Section 6 Soil Quality Management and Restoration

    ##### BENEFITS

    ##### Low = &lt;30%   Medium = 30-65%   High = 65-100%

    Low Med High

    *(Figure or table text: Suspended Solids; Nitrogen; Phosphorous; Metals; Bacteriological; Hydrocarbons)*

    Description: Soil quality management preserves and protects intact soil profiles from land disturbing activities. These activities often significantly alter the characteristics of the soil profile. Soil quality restoration (SQR) reduces compaction, increases pore space, improves organic matter content, and re-establishes populations of soil dwelling organisms (microbes, worms, insects, etc.) on soils disturbed during construction. Recreating the original soil profile after construction is not likely to be achieved. This chapter describes methods of creating a healthy soil profile which restore the ability of the soil to absorb water after construction is completed.

    ##### Typical uses:

    - Preservation of intact soil profiles

    - Restoration of disturbed soils as part of final grading and stabilization of construction sites.

    - Incorporation into lawn care management practices on established landscapes.

    ##### Advantages/benefits:

    - Reduces stormwater runoff volume.

    - Protects water quality by infiltrating and processing pollutants in stormwater runoff.

    - Reduces the need for irrigation by increasing water holding capacity and water availability.

    - May reduce the need for fertilizers and pesticides.

    ##### Disadvantages/limitations:

    - Access to soil restoration services may be limited.

    - Access to compost may be limited.

    - May increase development costs.

    ##### Maintenance requirements:

    - Annual applications of compost amendments is recommended (but not required).

    - Lawn clippings should not be removed, as they decompose they add organic matter.

    - Pesticide use should be minimized to maintain healthy populations of earthworms, soil dwelling insects, and soil microbes.

    - Strategic use of native landscaping should be considered, as opposed to cool season grasses to maintain and enhance soil quality over time.

    #### A. Description

    Chapter 1, section 1 details how land disturbing activities generates additional surface runoff. Creation of impermeable surfaces (rooftops, pavements and other hardscapes) and compaction of soils through grading activities limit the ability of the landscape to infiltrate water during rainfall events. Grading and compaction of the landscape are the primary reasons land development activities increase the volume and rate of stormwater runoff. If soil compaction is a major component in the increase of runoff volume, then restoring soil to better allow rainfall to infiltrate and percolate through the soil profile is a key method to reduce runoff.

    *[PDF page 2](https://www.iowadnr.gov/media/8642/download?inline#page=2)*

    Prior to settlement, Iowa soil within the native tallgrass prairie landscape had an 8-10% organic matter content. Rain infiltrating into the historic landscape moved slowly through the soil profile to emerge down-gradient as cool, clean groundwater discharge that fed and maintained stable, clean streams, rivers, wetlands and lakes. A healthy soil profile with 50% pore space should be able to infiltrate anywhere from 0.6-2 inches of water per hour into the soil profile. The waterholding capacity of most prairie soils should be around 0.2 inches of water per inch of soil profile. Therefore, a soil at field capacity with 50% pore space should be able to store a minimum of 2.4 inches of rainfall in the upper 12 inches of the soil profile.

    Today, due to tillage-based agriculture and urban land development, many Iowa soils have only 4% soil organic matter (SOM) content or less. Most Iowa soils have about 2% SOM. Organic content can be even less where topsoil has been stripped and exported from development sites. Such soils have lost 60-80% or more of their ability to absorb, infiltrate, and store rainfall.

    Undisturbed soils have layers or horizons that form over hundreds of years. Prairie soils have a surface O-horizon that is thin and contains a high concentration of SOM from decayed vegetation. The next layer, the A-horizon is what many refer to as topsoil. It is rich in SOM giving it a darker color and has less clay compared to subsurface horizons. The next is the B-horizon that has a higher clay content and lighter color than the A-horizon. The C-horizon or lowest horizon consists of the parent material in which the soil has been formed such as glacial till, or wind-blown deposits. Figure C5-S6- 1 shows the differences in soil profiles between prairie, corn and urban turf. The O-horizon that once appeared in the prairie soils has been either oxidized or eroded away due to modern agricultural practices as shown beneath the corn soil profile.

    Figure C5-S6- 1: (L to R) Prairie soil profile, soils under modern agriculture and soils after urban development under turf

    grass.

    Compaction of site soils through urban development have an NRCS curve number of nearly 90 (see open space, poor condition, soil group D; Table C3-S5-2). Compare that with soils, with little to no compaction, where curve numbers of 40-60 may be expected (see open space good/fair condition, soil group A/B; same table). Consequently, heavily graded urban green space is typically “hydrologically dysfunctional,” and the ability of these landscapes to absorb and infiltrate water is extremely limited.

    Figure C5-S6- 2 provides results of research conducted in Ankeny, Iowa by Iowa State University that shows changes in soil quality indicators, bulk density and organic carbon, over time with changes in development practices. Bulk density, or the mass per given volume, is a measure of the compaction of soils. Organic carbon is related to organic matter content. Figure C5-S6- 1 shows bulk density has increased with time and organic carbon content has decreased with time. These marked changes began occurring in the 1980s onward when topsoil was being stripped and not replaced from sites and more mass grading and on-site vehicular traffic became common.

    *[PDF page 3](https://www.iowadnr.gov/media/8642/download?inline#page=3)*

    Figure C5-S6- 2: Variation of (A) bulk density (BD), (B) organic carbon (OC), (C) pH, and (D) inorganic carbon (IC) values in

    soils by period of development of Ankeny, Iowa at depths of 0-5, 5-10, and 10- 20 cm

    Source: A. Langner, Manu, A. and Nath D., SSSAJ, 2012

    The goal of soil quality management and restoration (and other infiltration-based stormwater management practices) is for urban landscapes to mimic the hydrologic functionality of the native pre-settlement landscapes, at least for the more commonly occurring small storm events. This is achieved through the protection or creation of soil profiles having at least 40% pore space, 2% (3-5% preferred) organic matter content, and a healthy population of soil microbes and other species of soil dwellers.

    To reduce the effects of SOM loss and soil compaction, minimize mass grading activities. The first step in site design should be a review of site conditions prior to preparing a conceptual layout. Topography, existing soils, including soil depth and organic matter content, drainage paths, watershed boundaries, delineated wetlands and flood hazards should all be considered before site design begins. (Refer to Part F of this section for further details)

    Soil quality is best maintained by minimizing the area impacted by construction. A designer should use the information gathered during the site review to determine ways to lay out the proposed development so the most permeable soils are

    *[PDF page 4](https://www.iowadnr.gov/media/8642/download?inline#page=4)*

    preserved and the area disturbed or compacted by construction is reduced as much as possible. A “building envelope” should be delineated to confine grading activities, construction traffic, stockpiling of materials, and other construction activities within a defined area. An additional benefit to this step could be reduced grading and infrastructure development costs.

    Where land disturbing activities are necessary, soil quality restoration (SQR) should be performed as part of final landscaping, prior to seeding or installation of sod. For single-family residential developments, this will generally be accomplished on a lot-by-lot basis after all construction activities are complete.

    Foundation and basement excavation generates soil stockpiles, which along with other building activities can compact soils on a large portion of a typical residential lot. Soil conditions worsen when basement excavated subsurface soils are spread over the lot, prior to re-spreading topsoil.

    When SQR techniques are used to counteract soil compaction, the soil profile under green space areas will be a water management and water storage resource. Locate pervious areas strategically so that stormwater runoff can be dispersed across it via sheet flow, where and when possible.

    #### B. Stormwater management suitability

    Where green space is limited, or transitioning runoff to sheet flow is not possible, another BMP will be necessary to manage stormwater runoff (ISWMM Chapter 2).

    The water quality volume (WQv) may be managed on site with significant green space, when deep tillage practices are used. The WQv is the runoff generated by a 1.25” rain event. Runoff volume reductions for larger storms can be modeled through appropriate reductions in NRCS curve numbers by accounting for open spaces with higher quality soils and vegetation.

    #### C. Pollutant removal capabilities

    Good soil quality will generally provide for the capture of most of the major pollutants of concern, and would be comparable to bioretention for pollutant removal. Hydrocarbons, bacteria, sediment, metals, and other pollutants are generally captured in the top part of the profile when runoff is infiltrated. A healthy microbial population will degrade and utilize many of the pollutants as a food source. A pollutant, such as nitrogen moving in solution could move past the root zone of turf landscapes with high percolation rates. Incorporating strategic native landscaping along with soil quality restoration is recommended for increased evapotranspiration and more nutrient uptake.

    #### D. Application and feasibility

    Some component of SQR is applicable to almost all Iowa soils. Conditions such as hydric soils and surface ponding could render SQR not feasible. A hydric soil is permanently or seasonally saturated to cause anaerobic conditions in the upper part of the soil. Development on sites with hydric soils or surface ponding is discouraged as part of Low Impact Design due to the inability to infiltrate stormwater and generally because hydric soils are unsuitable for dwellings and other structures.

    The potential infiltration and storage capacity of healthy soils makes an infiltration-based and groundwater driven hydrology feasible, which was the case back when the prairies and other native ecosystems were intact. If this type of a hydrology for 90% or more of rainfall events in Iowa can be replicated, then the potential for water quality enhancement and stabilization of stream flows seems quite feasible, as well.

    SQR methods are not to be used on areas to be covered by structures or impervious surfaces nor on nearby areas where soil compaction is necessary for structural stability.

    #### E. Planning and design criteria

    A soil management plan (SMP) should be created for each new development. It should be created and initiated before any

    *[PDF page 5](https://www.iowadnr.gov/media/8642/download?inline#page=5)*

    site layouts or designs are prepared, and it should be modified as the design process continues. Soil management plans are needed to treat landscapes as mass grading is completed and infrastructure is installed. A SMP will be needed as well for individual lots.

    ##### Table C5-S6- 1: Process for developing Soil Management Plans (SMPs)

    1\. Investigate existing site soil conditions.

    2\. Identify areas where soils and vegetation will not be disturbed on a site map or scale drawing as part of Contract Documents or site Storm Water Pollution Prevention Plan (SWPPP).

    3\. Identify areas where topsoil will be stripped and stockpiled on a site map or scale drawing.

    4\. Select which method(s) of Soil Management and Soil Quality Restoration are to be used and identify where they will be employed.

    5\. If using tillage for Soil Quality Restoration (SQR) then determine the depth of tillage and provide recommendations for suitable moisture conditions. Tillage of wet soils can cause smearing.

    6\. Determine and quantify types and amounts of materials needed to complete SQR requirements.

    7\. Specify methods for establishing permanent vegetative cover (i.e. sodding, seeding rates).

    8\. Incorporate SMP into site specific SWPPP if one is required to be implemented from initial disturbance to final stabilization.

    Step 1. Prior to site design, soils information from resources such as county soil maps, geotechnical reports or other available data should be reviewed. Identify areas expected to have higher quality soils with intact soil layers. If possible, determine the type, quality and organic content of topsoil available on site. County soil map information can be viewed through the USDA at the following link: http://websoilsurvey.nrcs.usda.gov/app/HomePage.htm

    Step 2. First and foremost, areas having higher quality soils should be protected. By minimizing land-disturbing activities, soil profiles are left intact and compaction does not occur. Compaction, which increases bulk density and reduces pore space, is a primary culprit in the creation of hydrologically dysfunctional landscapes. During preliminary site design, orient improvements to minimize disturbance of higher quality soils. Plan grading activities to avoid compacting, filling or deep tilling under the drip line of any trees that are intended to be saved.

    Step 3. Stripping and removing topsoil is another key aspect of post-construction soil quality problems. Topsoil contains organic matter that is the key to soils being able to absorb water. Soils with 2% or greater organic matter have the ability to absorb water like a sponge; lower than 2% and soils will absorb less rainfall, generating runoff quicker. Existing topsoil should be stripped, stockpiled and returned as part of final grading. Topsoil may need to be amended with compost to achieve the desired organic matter content of a minimum of 2%.

    The SMP should identify where topsoil is to be removed, stockpiled and replaced. Stockpiles may need to be stabilized with temporary seed and mulch during construction and protected by perimeter sediment control measures (identified on the SWPPP and/or grading plan).

    Step 4. Where land-disturbing activities cannot be avoided, SQR should be performed as part of final grading. Scarification and tillage should be done to a depth specified in the SMP.

    Step 5. On sites where the majority of the landscape will be left as open space, deep tillage depths may be specified to address the water quality volume treatment requirements for adjacent open space. This is described in more detail later.

    Step 6. Based on the selected method of SQR, the SMP needs to quantify the amount of materials (i.e. imported topsoil, compost, etc.) necessary to complete the work. Incorporate these quantities into the overall quantity estimate and/or bid documents for the project.

    *[PDF page 6](https://www.iowadnr.gov/media/8642/download?inline#page=6)*

    Step 7. Select the type of permanent stabilization to be provided for all disturbed areas (i.e. sodding, seeding, native turfgrass, lawn, etc.). The area where each measure is to be applied should be identified on at least one of the following: landscaping plan, seeding plan, or site schematic plan as part of the SWPPP; and quantified within the overall quantity estimate and/or bid documents for the project.

    Note: Methods of SQR and vegetation establishment included within the SMP should be considered “non-structural practices” which are required to be identified within a SWPPP, when one is prepared. If a given project meets state or local thresholds that require a SWPPP to be prepared for a given site, the SMP needs to be made part of the SWPPP, either as an attachment or incorporated into the SWPPP.

    ##### Table C5-S6- 2: SQR design components, new construction

    ##### Topsoil

    Topsoil used for SQR should contain or be amended to contain a minimum of 2% organic matter content. Topsoil depth may include the depth of topsoil with any sod that is laid.

    ##### Tillage Depth

    Do not remove or respread topsoil or perform tillage operations when soils are wet.

    Compacted soil should be tilled to a specified depth based on the SQR method to be employed at a given site. Selecting the method of SQR depends on quality and availability of topsoil, subsoil properties and if WQv is intended to be managed for adjacent impervious areas. Use ripping tillage tools for deep tillage.

    ##### Soil Moisture

    ##### Conditions

    ##### Compost Application

    Apply compost as specified in soil management plan to achieve a minimum of 2% organic matter content. Apply compost before deep tillage to incorporate organic matter into the soil profile. Refer to later portions of this section for application rates.

    ##### Sand

    Sand may be used to alter soil texture and increase infiltration/percolation rates.

    ##### Native Landscaping

    Penetrometer readings should be no greater than 200 psi to a depth of at least 8 inches.

    ##### Runoff from Adjacent

    ##### Impervious Areas

    Concentrated flows must be avoided. Disperse runoff from impervious areas across the SQR area in sheet flow, using a level spreader or other means to evenly distribute runoff across the treatment area.

    ##### Table C5-S6- 3: SQR design components, existing vegetation

    ##### Aeration

    Deep tine or deep plug aeration; do not perform aeration after a rain or on wet soils.

    ##### Compost Application

    Apply a ½-¾ inch layer of compost over aerated lawn.

    NOTE: Direct stormwater runoff toward areas with restored soil quality. Disperse runoff as much as possible to discourage concentrated flow into one area and encourage sheet flow across the entire amended area.

    #### F. Design procedures

    For all projects a SMP should be created. Refer to Part E and Table C5-S6- 1 of this chapter for guidance in developing the SMP. The SMP should detail one or more of the following methods for restoring soil quality and identify where these methods will be employed. The SMP should be included within the Storm Water Pollution Prevention Plan (SWPPP) for any site where one is required. (The SMP details methods to preserve or enhance soil health, which would be a nonstructural stormwater management practice, required to be detailed within a SWPPP.)

    *[PDF page 7](https://www.iowadnr.gov/media/8642/download?inline#page=7)*

    Topsoil, as defined in the Iowa Department of Natural Resources storm water General Permit no. 2, means the fertile, uppermost part of the soil containing significant organic matter largely devoid of debris and rocks and often disturbed in cultivation. When used in SQR methods, “significant organic matter” means the topsoil contains at least 2% organic matter. This is generally the approximate minimum amount of organic matter found in crop ground and pasture land in Iowa.

    For the purpose of this section, a healthy soil profile is defined as an A-horizon with a depth of at least 8 inches underlain by intact B- and C-horizons, meeting the following requirements:

    i. Soil from an undisturbed A-horizon with a clay content less than 25% and at least 2% organic matter content.

    ii. Soil does not have a bulk density that exceeds 80 lb/ft (1.3 gm/cm3) (Michael J Singer and Donald N Munns.

    Soils and Introduction. 1987, Macmillan Publishing Company, New York) (Edward J Plaster. Soil Science and Management. 2009, 5th Edition, Delmar, Clinton Park, New York)

    iii. A penetrometer reading of no greater than 200 psi to a depth of at least 8 inches below the surface.

    iv. Soil is not hydric and has at least 2 feet of separation from normal high water table.

    v. Soil could also have less than 8 inches of undisturbed topsoil with good structure and still meet the definition of a

    healthy soil profile if it has percolation rates of 1 inch/hour or more.

    Prior to preparing a conceptual layout or site design, review sources of information to identify soil and determine existing soil conditions by reviewing county soil maps, geotechnical reports or field visits. Areas shown as Hydrologic Soil Groups “A” or “B” are best candidates for preservation (see Chapter 3, section 5, page 4 for more information on soil groups).

    Additional studies or testing is required to verify the presence of a healthy soil profile. Geotechnical studies, coring or soil pits and percolation tests can be used to evaluate these properties. Soils determined to meet the definition of “healthy” as stated above should not require amending. Verify that at least the upper 8 inches of the soil horizon meets the definition of healthy soil.

    Consider location of identified healthy soils in initial site design. Design should layout proposed improvements to avoid disturbing or compacting healthy soils as much as possible. Final design plans and the site SMP should identify which areas are to be preserved using this method. Both the design plans and SMP should note the method of protecting these areas (i.e. construction fence, etc.) to prevent them from being disturbed or compacted by tracking or storage of materials.

    The following decision chart can be used to determine the appropriate methods to use for site conditions. Methods 1 and 2 are used to maintain a healthy soil profile when the soil is not to be disturbed. Methods 3-7 are used to recreate a healthy soil profile on areas that have been severely disturbed by construction activities. Method 8 is used on areas where construction activities have been completed in the past, stabilization has been achieved and structures are in place. Results when using method 8 are inferior to other methods and it is to be used only when the use of other methods was not possible.

    *[PDF page 8](https://www.iowadnr.gov/media/8642/download?inline#page=8)*

    Figure C5-S6- 3: Decision guide for selecting soil management and soil quality restoration methods.

    ##### Soil Management on Undisturbed Sites

    The goal is to maintain at least 8 inches of healthy soil profile.

    Method 1. Preserve existing healthy soil profile: Identify undisturbed areas where topsoil will not be disturbed and protect it from compaction.

    This method is intended to preserve areas determined to have a healthy A-horizon to a depth of at least 8 inches with a B- and C-horizon that appear to be intact. Prior to any site design, available information shall be reviewed to determine existing soil conditions. Geotechnical studies, coring, soil pits or other soil tests shall be performed on-site as needed.

    *[PDF page 9](https://www.iowadnr.gov/media/8642/download?inline#page=9)*

    Method 2. Preserve undisturbed areas that have intact A-, B- and C-horizons where the topsoil may never have developed to a depth of 8 inches but due to good soil structure and adequate porosity have a Hydrologic Soil Group of A or B and have percolation rates of 1 inch or more per hour. Sandy soils or timber soils may never have developed an 8 inch deep A- horizon but may have adequate infiltration and percolation rates to manage the WQv.

    This method is used where the soil profile has the ability to infiltrate and percolate the WQv even though the Ahorizon may not be 8 inches in depth.

    ##### Soil Quality Restoration on Disturbed Sites

    The goal is to recreate a healthy soil profile on areas that have been severely disturbed by construction activities. When tillage is performed, do not till wet soils. If ruts from medium weight equipment traffic form, the soils are too wet. Penetrometer readings of no greater than 200 psi to a depth of at least 8 inches and a minimum organic matter of 2% in the topsoil generally indicate successful SQR.

    Method 3. Eight inches or more of topsoil is present but compacted by land disturbing activities.

    This method is intended to restore at least 8 inches of compacted A-horizon soils to its previous, uncompacted, functioning state.

    ##### Procedure:

    i. Topsoil used for SQR must meet the definition of topsoil found in Part F. “Design Procedures” above.

    ii. Till disturbed, compacted area to a depth of at least 8 inches.

    Method 4. Stockpile topsoil, respread 8 inches or more of topsoil.

    This method is applied where topsoil is present at a site prior to construction but is stripped, stockpiled and respread following construction.

    ##### Procedure:

    i. Topsoil used for SQR must meet the definition of topsoil found in Part F. “Design Procedures” found above.

    ii. Site soils should be stripped and stockpiled in an approved location identified in the SMP. The SMP

    should identify the depth of the topsoil layer to be stripped and replaced. Stripping and stockpiling should occur before other site grading or construction activities are initiated to keep topsoil separate from lower horizon soils.

    iii. Soil stockpiles should be protected by appropriate erosion and sediment control measures, identified

    within the SWPPP.

    iv. Respread the topsoil after all grading and trenching activities in the area have been completed. If SQR is

    completed prior to individual lot construction, the topsoil material should be stripped prior to lot construction and respread as necessary to avoid excessive compaction and so the topsoil will remain on the surface after construction is completed.

    v. Remove large clods, roots, litter, stones larger than 1 inch (1/2 inch for residential lawns) and other

    undesirable material. After respread, avoid placement of basement spoils, fill, other materials or heavy equipment on the restored area.

    vi. Perform tillage as necessary to address excessive compaction. No not till wet soils.

    Method 5. Combination of 4-7 inches of topsoil and tillage to achieve an 8 inch soil profile depth.

    Use a combination of respread of a minimum of 4 inches topsoil and tillage to create an 8 inch thick healthy soil profile.

    ##### Procedure:

    i. Topsoil used for SQR must meet the definition of topsoil found in Part F. “Design Procedures” found above.

    *[PDF page 10](https://www.iowadnr.gov/media/8642/download?inline#page=10)*

    ii. Till or scarify the upper surface of the existing soil to a depth of 1-4 inches prior to placement of topsoil.

    Do not till wet soils.

    iii. Respread the topsoil after all grading and trenching activities in the area have been completed. If SQR is

    completed prior to individual lot construction, the topsoil material should be stripped prior to lot construction and respread as necessary to avoid excessive compaction and so the topsoil will remain on the surface after construction is completed.

    iv. Remove large clods, roots, litter, stones larger than 1 inch (½ inch for residential lawns) and other

    undesirable material. After respread, avoid placement of basement spoils, fill, other materials or heavy equipment on the restored area.

    v. Perform tillage as necessary to address excessive compaction. Do not till wet soils.

    Table C5-S6- 4: Recommended tillage, topsoil and compost depths for soil quality restoration to get 8 inches of healthy soil

    *(Figure or table text: that includes 4 inches of topsoil.; Topsoil Depth; Method Tillage Depth; (Inches); (Inches))*

    Compost  
    Depth (Inches)  
    4  
    0  
    8  
    0

    5  
    1  
    7  
    0

    5  
    2  
    6  
    0

    5  
    3  
    5  
    0

    5  
    4  
    4  
    0

    6  
    6  
    1  
    1

    7  
    8  
    0  
    2

    Method 6. Topsoil blended with compost applied as surface blanket over tilled subsoil.

    Use when there is not enough topsoil onsite and compost is readily available. Up to 3 inches of topsoil can be replaced with 1 inch of compost. Thus, the equivalent of 4 inches of topsoil can be achieved through a blend of 1 inch of topsoil and 1 inch of compost. This soil blend is spread as a surface blanket over 6 inches of tilled subsoil. Tillage is again performed to incorporate the topsoil and compost blend into the upper portion of the subsoil to a minimum total depth of 4 inches to create an 8 inch thick healthy soil profile.

    ##### Procedure:

    i. Till or scarify the upper surface of the existing soil to a depth of 6 inches prior to placement of topsoil and compost blend. Do not till wet soils.

    ii. Topsoil used for SQR must meet the definition of topsoil found in Part F. “Design Procedures” found

    above.

    iii. Spread 2 inches of topsoil and compost blend over the tilled subsoil after all grading and trenching

    activities in the area have been completed. If SQR is completed prior to individual lot construction, the topsoil and compost blend should be stripped prior to lot construction and respread as necessary to avoid excessive compaction and so the blend will remain on the surface after construction is completed.

    iv. Remove large clods, roots, litter, stones larger than 1 inch (½ inch for residential lawns) and other

    undesirable material. After respread, avoid placement of basement spoils, fill, other materials or heavy equipment on the restored area.

    v. Perform tillage to a minimum depth of 4 inches to incorporate topsoil and compost blend. Do not till wet

    soils.

    Method 7. Create an engineered healthy topsoil profile onsite where topsoil is absent by importing compost and possibly also sand. Sand alone, without the addition of a suitable amount of organic matter, cannot be used with subsoil to create a healthy soil profile. If sand is to be added with the compost, spread a suitable amount or calculate the depth of sand by volume required to change the soil texture class to that of a loam or sandy loam soil (Table C5- S1- 1 and Figure C5-S1- 4).

    *[PDF page 11](https://www.iowadnr.gov/media/8642/download?inline#page=11)*

    Use when topsoil is absent at a site prior to construction, topsoil is otherwise unavailable or when topsoil is exported because space is not available to stockpile stripped topsoil.

    ##### Procedure:

    i. Upon completion of site grading and construction activities, the area where soil is to be amended should be inspected. Remove large clods, roots, litter, stones larger than 1 inch (½ inch for residential lawns) and other undesirable material. Remove smaller rocks or gravel if they densely cover the surface in a given area.

    ii. Spread 2 inches of compost prior to tillage.

    iii. Sand may be added to change the texture of topsoil to increase infiltration and percolation rates. Refer to

    Chapter 5, section 1, Part E for additional information. If sand is to be added with the compost, spread a suitable amount or calculate the depth of sand by volume required to change the soil texture class to that of a loam or sandy loam soil (Table C5-S1- 1 and Figure C5-S1- 4). Sand should be added in a uniform layer before tillage. Refer to Table C5-S6- 5 on recommended additions based on soil texture. It is recommended to test site soils to determine actual sand application rates, which should be less than those listed in the table below. Alternatively, sand and compost can be mixed then spread and tilled.

    iv. Incorporate the compost or compost and sand blend through tillage to a minimum depth of 8 inches. If

    SQR is completed prior to individual lot construction, the engineered topsoil should be stripped prior to lot construction and respread as necessary to avoid excessive compaction and so the topsoil will remain on the surface after construction is completed.

    v. Remove large clods, lumps, roots, litter, stone larger than 1 inch (½ inch for residential lawns) and other

    undesirable material. After respread for individual lot construction, avoid placement of basement spoils, fill, other materials or heavy equipment on the restored area.

    vi. Perform tillage as necessary to address excessive compaction. Do not till wet soils.

    Table C5-S6- 5: Estimates of Sand Amendment Rates Required to Change Texture Class

    ##### Clay\*

    ##### Amendment Rate

    ##### (CY sand/CY original

    ##### Soil Texture Class

    ##### Silt\* %

    ##### Sand\*

    ##### %

    ##### %

    material)  
    Sandy Loam  
    30  
    50  
    20  
    None

    Loam  
    50  
    23  
    27  
    None

    Silt Loam  
    68  
    5  
    27  
    0.35/1.00

    Sandy Clay Loam  
    19  
    44  
    37  
    0.80/1.00

    Clay loam  
    40  
    19  
    41  
    0.50/1.00

    Silty clay loam  
    54  
    5  
    41  
    0.50/1.00

    Sandy clay  
    5  
    39  
    56  
    1.75/1.00

    Silty clay  
    40  
    5  
    55  
    1.75/1.00

    Clay  
    5  
    5  
    90  
    3.50/1.00  
    \*Based on ISWMM Figure C5-S1- 4 using percentage values for a given soil requiring  
    the greatest amount of sand amendments to make soil act as a sandy loam or loam  
    textural class Hydrologic Soil Group “B”.

    Method 8. Soil enhancement on previously developed areas can be achieved by aeration and compost applications to enable existing soils and vegetation to absorb the WQv.

    Use to improve soil quality to support existing vegetation and reduce runoff on areas already developed and built upon. This method will provide for the capacity for the landscape to absorb the WQv, but is not intended to address WQv requirements for adjacent hard surface areas. This is to be used on areas where construction activities have been completed in the past, stabilization has been achieved and structures are in place. Results are inferior to other methods and it is to be used only when the use of other methods was not possible.

    *[PDF page 12](https://www.iowadnr.gov/media/8642/download?inline#page=12)*

    ##### Procedure:

    i. Mow existing vegetation to a height of approximately 2 inches.

    ii. Aerate to a depth of 4 inches (6-8 inches preferred).

    iii. Apply ½-¾ inch compost blanket over the mowed area.

    iv. Apply seed as specified or incorporate seed into the compost blanket if using a pneumatic blower.  If a

    good stand of grass exists, seeding may be optional if the compost blanket is thin enough for established grass to grow through.

    v. Water twice daily (morning and evening) or otherwise as needed until vegetation is established.

    #### G. Water Quality Volume Management Guidelines

    The recommended approach to determining the available soil water storage is based on research conducted by Hudson (1994) that provides data on the relationship between available soil water and percent organic matter in soil. Data collected in this research included soils information on samples collected from Iowa. Hudson’s research shows that the higher the organic matter content, the greater the available storage capacity of the soil. Essentially, soils with higher organic content have greater ability to swell like a sponge, retaining more water within their pore spaces. Data from the Hudson study can be used to determine the available water storage characteristics for soils which have been preserved or where SQR techniques have been applied. This can be used to determine the depth of soil with a given organic matter content needed to manage the WQv.

    If the organic matter content of a soil is known, Table C5-S6- 6 can be used to determine the available water storage for every inch of depth for the restored or preserved soil profile. From that, it projects the available storage within soil profiles of 4, 6 and 8 inches. This table is based on the Hudson research, which included soils with a silt loam texture and a bulk density of 1.25 gm/cm3 (78.0 lb/ft3).

    Table C5-S6- 6: Amount of available water storage in healthy soil profiles based on percent organic matter content. Data is

    based on research conducted by Hudson (1994).

    Assumes bulk density of 1.25 gm/cm3 and silt loam texture. Available Water Content (AWC = Field Capacity – Permanent Wilting Point); AWC = Theta \* 100; Theta = Volumetric Water Content

    *(Figure or table text: Available; Available; Available; Available Water Storage; % SOM by weight; Water Storage (in/4; Water Storage (in/)*

    ##### Bulk

    ##### Density

    ##### (gm/cm3)

    ##### (in/6 in soil)

    ##### Water

    ##### Storage

    ##### (in/in soil)

    ##### in soil)

    8 in soil)  
    1  
    1.25  
    0.13  
    0.52  
    0.77  
    1.03

    2  
    1.25  
    0.17  
    0.66  
    1.00  
    1.33

    3  
    1.25  
    0.20  
    0.81  
    1.22  
    1.62

    4  
    1.25  
    0.24  
    0.96  
    1.44  
    1.92

    5  
    1.25  
    0.28  
    1.11  
    1.66  
    2.22

    6  
    1.25  
    0.31  
    1.26  
    1.88  
    2.51

    7  
    1.25  
    0.35  
    1.40  
    2.11  
    2.81

    8  
    1.25  
    0.39  
    1.55  
    2.33  
    3.10

    1\. To properly use this table, you will need to know the organic matter content for a given soil. Since evaluation and design will be occurring before construction the content for the future restored soils will usually be unknown. An assumed value will need to be used that is supported by actual soil data collected from the site. This value will need to be verified by post-construction testing. Care should be taken in making this assumption, as if testing shows that the assumed value has not been achieved, additional SQR measures will be needed to meet the selected value, or other BMPs will be needed downstream to address the volume of runoff not addressed by this practice.

    2\. The column in orange can be used to calculate the available water storage for a soil of any depth, by selecting the value for a given organic matter content (%SOM) and multiplying it by the depth of the soil profile in inches.

    3\. Remember that the first 1.25 inches of water storage are needed to address the volume of rainfall that falls directly

    *[PDF page 13](https://www.iowadnr.gov/media/8642/download?inline#page=13)*

    onto the preserved or restored area. When the available storage exceeds this value, there is surplus storage which can be used to manage the WQv requirements of adjacent areas, when their runoff is to be directed across the preserved or restored area. (Profiles with such conditions are highlighted in light blue in Table C5-S6- 6.) Refer to following pages for section titled “Guidance on Using Preserved or Restored Areas to Manage WQv for Adjacent Areas”.

    For example: An 8 inch soil profile known to have 6% OM has 2.51 inches of available storage. The first 1.25 inches of storage will absorb rainfall from the 1.25 inch WQv event. That means that 1.26 inches of storage remain available to absorb runoff to that soil profile from outside areas.

    Organic matter content at a given site may be unknown, or soils may either be compacted or lack adequate organic material to meet WQv requirements. In such a case, the following guidelines may be applied to use compost as a SQR technique to improve the water storage capacity of a soil profile.

    Table C5-S6- 7: Water volume managed based on disturbed soils amended with compost.

    Assume a soil bulk density of 2 gm/cm3 (120 lb/ft3) for soil material (compacted subsoil or B-horizon).

    *(Figure or table text: Soil (in)/ Compost; Weight Compost; Total Weight; % OM; Weight Soil (lb); (in); (lb); (lb))*

    Water  
    Volume  
    Managed (in)  
    7/1  
    70  
    3.7  
    73.7  
    1.5  
    1.2

    6/2  
    60  
    7.4  
    67.4  
    3.2  
    1.7

    5/3  
    50  
    11.1  
    61.1  
    5.5  
    2.4

    4/4 40 14.8 54.8 8.1 3.2

    Guidance on Using Preserved or Restored Areas to Manage WQv for Adjacent Areas: As noted previously, when it can be verified that there is storage capacity in a given soil profile which exceeds the 1.25 inch WQv rainfall depth, there is an opportunity to manage runoff from adjacent areas. Flow from upstream areas could be directed to the preserved or SQR area, in a manner which would allow that runoff to infiltrate into the healthy soil profile. This allows these areas to act as stormwater Best Management Practices (BMPs) for managing the WQv requirements for such adjacent areas.

    If this is the intent of a given design, the following requirements should be met:

    1\. Install and maintain appropriate site and perimeter controls to prevent sediment discharge from the adjacent construction areas to the BMP during construction.

    2\. After construction, provide for adequate separation between any impervious surfaces and the BMP area for a pretreatment buffer.

    3\. To act as a BMP for managing runoff from adjacent areas, runoff needs to be distributed evenly as sheet flow across the area to be counted as a BMP so it can infiltrate into the soil profile. i. For smaller applications (runoff from adjacent residential roofs, open spaces without SQR and small impervious areas) careful grading at the point of entry can be used to spread out flows.

    ii. For larger areas, it may be necessary to employ a level spreader or other structural method to convert

    concentrated flow to sheet flow or to prevent runoff from following a concentrated path of flow into the BMP.

    iii. The finished surface of the BMP area should be graded as such that flow to be treated will spread out across

    it. Flow should remain as sheet flow and not concentrate into low points or swales.

    iv. There can be larger areas preserved or where SQR is applied, but only those areas where sheet flow will pass

    over the finished surface should be counted as a BMP towards treating the WQv for adjacent areas.

    4\. To reduce flow velocity, minimize erosion and promote infiltration, the slope within the BMP area being counted toward WQv treatment should not exceed 6%.

    5\. The BMP area will need to be verified to have healthy topsoil to the desired depth and organic matter content needed to manage the WQv. Refer to Part I, “Construction Observation and Verification Requirements” within

    *[PDF page 14](https://www.iowadnr.gov/media/8642/download?inline#page=14)*

    this Chapter.

    If items 1-5 above are satisfied, the BMP area will be able to manage part or all of the WQv requirements for adjacent areas. The following table shows the relationship between the excess water storage volume in a soil profile to the size of an adjacent impervious surface which can be managed by the BMP in order to meet 100% of the WQv requirements for the adjacent impervious area. Keep in mind that open space areas without preserved healthy soils or where SQR techniques have not been applied to a depth of at least 4 inches should be treated as if they were 50% impervious (such areas will generate runoff during the WQv event which will need to be treated.

    ##### Table C5-S6- 8: Minimum BMP Area Ratios to Fully Manage WQv

    *(Figure or table text: Multiply BMP Area by This Factor to; Excess Water Storage; Determine Maximum Impervious; Volume (inches))*

    ##### Area to be Treated

    0.50 0.42

    1.00 0.84

    1.25 1.05

    1.50 1.26

    2.00 1.68

    Note the following when using Table C5-S6- 8:

    1\. Excess water storage is determined by finding the available water storage in a soil profile and subtracting 1.25 inches (the rainfall depth for the WQv event, which falls directly onto the BMP area).

    2\. Areas determined to have excess water storage volume, but that don’t meet conditions 1-5 listed prior to Table 8, should not be included as part of the BMP area used to treat runoff from adjacent areas.

    3\. Upstream open spaces where healthy soils have not been verified and preserved or where SQR techniques have not been applied should be treated as 50% impervious area.

    4\. The relationship in Table 8 may be calculated for any value, by dividing the excess water storage volume by 1.1875 inches (runoff from a impervious surface generated by the 1.25 inch WQv event).

    For example: A soil profile for a 10,000 square foot SQR area has been found to have 1.40 inches of excess storage volume.

    \= 1.40𝑖𝑖𝑖𝑖 1.1875𝑖𝑖𝑖𝑖= 1.18

    The upstream impervious area to be treated by the BMP can be up to 1.18 times as large as the BMP area. 1.18 x 10,000 SF = 11,800 SF. Therefore, the SQR area in this example can manage the WQv for 11,800 SF of upstream impervious area.

    ##### Guidance on Partial Credit for Managing WQv with These Techniques:

    In cases where a preserved or SQR area to be used as a water quality BMP does not have sufficient area to fully manage the WQv for the upstream impervious area, partial credit may be given. In such a case, other practices will need to be distributed elsewhere on site to fully meet the WQv requirements. This can be done by calculating the WQv stored by the BMP, and determining the remaining volume to be addressed by other practices.

    For example: A soil profile for a 10,000 square foot SQR area has been found to have 0.50 inches of excess storage volume. It receives runoff from 8,000 square feet of impervious surfaces, 4,000 square feet of compacted open space and 5,000 square feet of verified healthy open spaces which have been preserved.

    1\. The effective impervious area within the watershed of the SQR will be:

    *[PDF page 15](https://www.iowadnr.gov/media/8642/download?inline#page=15)*

    8000𝑠𝑠𝑠𝑠+ (4000𝑠𝑠𝑠𝑠× 50%) + (5000𝑠𝑠𝑠𝑠+ 0%) = 8000 + 2000 + 0 = 10000𝑠𝑠𝑠𝑠

    2\. Calculate the required WQv for the adjacent impervious area (refer to Chapter 3, section 6):

    𝑅𝑅𝑣𝑣= 0.05 + 0.009(𝐼𝐼) = 0.05 + 0.009(100) = 0.95 𝑊𝑊𝑊𝑊𝑊𝑊= 𝑅𝑅𝑣𝑣(1.25𝑖𝑖𝑖𝑖) = 1.1875 𝑤𝑤𝑤𝑤𝑤𝑤𝑤𝑤𝑤𝑤𝑤𝑤ℎ𝑒𝑒𝑒𝑒 𝑖𝑖𝑖𝑖𝑖𝑖ℎ𝑒𝑒𝑒𝑒

    \= 1.1875𝑖𝑖𝑖𝑖× 10000𝑓𝑓𝑓𝑓2

    ⁄ = 990𝑓𝑓𝑓𝑓3

    3\. Determine the available water storage within the SQR area to serve as the BMP:

    \= 10000𝑠𝑠𝑠𝑠× 0.50𝑖𝑖𝑖𝑖

    ⁄ = 417𝑓𝑓𝑓𝑓3

    4\. Determine the difference between available storage and required volume:

    \= 417𝑓𝑓𝑓𝑓3 −990𝑓𝑓𝑓𝑓3 = −573𝑓𝑓𝑓𝑓3 Therefore, 573 cubic feet of treatment volume would need to be provided by another practice within the site, in order to meet the site’s WQv requirements.

    Should there be found to be excess storage available within a given BMP, that surplus should not be used to offset for other impervious surfaces whose runoff leaves the site without measures to address the WQv. Having surplus storage in one area, will not offset the effects of allowing runoff from other areas to leave the site without treatment.

    #### H. Stormwater Modeling Guidelines

    Providing healthy soils through preservation or SQR techniques should reduce the amount of runoff generated from that area for all storm events. Conversely, leaving soils in a compacted condition or with a lack of organic matter will likely increase runoff volumes. This section provides guidance on how to apply these principles in stormwater modeling.

    Rainfall losses (the amount of rainfall not converted into runoff) can be estimated by the proper selection of curve numbers. These curve numbers (CNs) should be selected based on the Hydrologic Soil Group listed in the County soil survey for the given area, unless site tests indicate another soil group should be used. For open spaces they should also be selected based on the cover type and based on the criteria below:

    No Preservation or SQR Technique Implemented Use POOR condition Healthy Soils Verified to Minimum 4” Depth Use FAIR condition Healthy Soils Verified to Minimum 8” Depth Use GOOD condition

    Refer to Chapter 3, section 5 (NRCS TR-55 Methodology) to select the curve number that applies for the appropriate condition for the expected surface cover of a given area.

    #### I. Construction Observation and Verification Requirements

    ##### Methods 1-2:

    1\. Prior to construction, complete testing methods to determine organic material content in areas proposed to be preserved. Verify that the areas to be preserved are protected by construction fences or other means deemed acceptable by the jurisdictional engineer.

    2\. Throughout construction, verify that no tracking, storage of materials or other disturbance is allowed within the protected area.

    *[PDF page 16](https://www.iowadnr.gov/media/8642/download?inline#page=16)*

    ##### Methods 3-7:

    1\. Complete SWPPP management and inspections and install pollution prevention measures throughout construction (if required for a given site).

    2\. Compare site conditions with SMP.

    3\. When on-site topsoil is used, verify that the topsoil stockpile has been properly located and other site soils, debris, revetment stone or other materials are not being mixed with topsoil stockpile.

    4\. Verify surface, where SQR is to be completed, has been prepared and is free of debris, rocks larger than 1 inch in diameter (½ inch for turf grass areas) or other areas densely covered with smaller rocks and/or gravel.

    5\. Where topsoil is to be placed, observe site conditions, that the prepared surface is tilled to the required depth prior to topsoil placement and that it is not wet.

    6\. Refer also to other requirements of SUDAS Section 2010 related to the stripping, stockpiling and placement of topsoil. Verify that clods, lumps, roots, litter, other undesirable material, or stones larger than 1 inch (½ inch for turfgrass) have been removed prior to placement of any compost / sand or topsoil.

    7\. Observe that tillage is performed to the depth required. Do not allow wet soils to be tilled.

    8\. Use visual observation to determine topsoil is placed to the depth specified within the SMP.

    9\. Use visual observation and collect delivery tickets or tags to determine specified volume of compost is applied to the SQR area. Compare delivery tickets with the SMP to match delivery location, total quantity of material, product description and source of material. Any deviation from specified materials will require laboratory test results to verify that the delivered materials are equivalent to those specified.

    10\. Verify depth of amended soil and scarification by using a shovel to dig at least one test hole per acre (a minimum of one test hole on smaller sites). The test location should be randomly selected by the site observer. Test holes should extend at least 4 inches below the expected tillage depth and/or topsoil layer and be at least 1 square foot in area. The amended soils and/or topsoil layers should be easy to dig, driven solely by the weight of the observer. The soil should be darker than existing soil below. Particles of organic matter are likely to be visible. Soil that requires vigorous chipping with the shovel to penetrate properly does not meet the specification. Where topsoil has been placed, the next 2 inch depth of soil should be loose enough to penetrate with the shovel. The loosened depth may vary based on pattern of scarification, some sections of the 1 square foot hole should be loosened 2 inches below the topsoil layer. Collect samples from the test hole locations and have tests completed to determine that the organic material content assumed in design has been met or exceeded.

    11\. Use a rod penetrometer to confirm the soil is uncompacted to the desired tillage depth at a minimum of ten locations per acre (with a minimum of ten on sites less than one acre). Locate test spots by dividing the site (or each acre) in half lengthwise, then dividing each half into five nearly equal sections. Conduct the test near the middle of each section. The rod penetrometer should enter the soil through 2 inches below the amended soil depth and/or topsoil layer, driven solely by the weight of the observer. Irregular scarification or rocks in subsoils may require probing a few spots at each location.

    12\. Record the results of the shovel and penetrometer tests on a Field Verification Form to be included with Site Record Documents. If a given site does not fulfill the intent of the SMP, corrective action will need to be taken prior to site stabilization.

    13\. Perform seeding, sodding or other stabilization techniques as specified. Collect tickets or other information as needed to verify that the appropriate materials and application rates are being used.

    14\. Do not allow vehicular traffic, storage of materials or other disturbance within the SQR area during or after application of stabilization measures.

    *[PDF page 17](https://www.iowadnr.gov/media/8642/download?inline#page=17)*

    15\. Continue SWPPP management and inspections and install pollution prevention measures until final stabilization. Should surface erosion occur, repair such areas with compost or appropriate topsoil-compost blends. Hand rake and reseed as necessary.

    ##### Method 8:

    1\. Verify that existing vegetation over the identified area for SQR is mowed to a height of 2 inches.

    2\. Observe the area has been aerated to a minimum depth of 4 inches.

    3\. Observe the area has been treated with a ½”-¾” layer of compost.

    4\. Use visual observation and collect delivery tickets or tags to determine that the appropriate volume of compost is applied to the SQR area. Compare delivery tickets to match delivery location, total quantity of material, product description and source of material with SMP. Any deviation from specified materials will require laboratory test results to verify that the delivered materials are equivalent to those specified.

    5\. Perform seeding as specified.

    6\. Collect tickets or other information as needed to verify that the appropriate seed and application rates was used.

    #### J. Maintenance Requirements

    1\. Monitor weekly and after rains of 0.5 inches until vegetation is well established.

    2\. Long-term maintenance involves maintaining organic matter content. Leave lawn clippings on the yard to decompose and recycle nutrients and organic matter. Annual applications of ½-¾ inches of compost will help maintain or increase organic matter.

    #### K. Reference Information

    Soils for Salmon http://www.soilsforsalmon.org/ SUDAS http://www.soilsforsalmon.org/

    \*Hudson, Berman. 1994. Soil Organic Matter and Available Water Capacity. Journal of Soil and Water Conservation. 49(2), 189-194

<!-- ORIGINAL-TEXT:END -->
