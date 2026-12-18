# Time of concentration

Time of concentration (Tc) is how long runoff takes to travel from the farthest point of a drainage
area to the outlet. It sets the rainfall intensity in the Rational method and the hydrograph shape in
TR-55, so it strongly affects peak flows and allowable release rates. Designers compute it; reviewers
check the flow path and inputs.

!!! warning "Not yet updated"
    This section still relies on the old text (2.03; re-issued 2023 without content changes). The
    proposed outline below shows what the updated section will cover. Where the old text conflicts
    with a current chapter, the current chapter governs.

## Proposed outline

1. **Method**: the NRCS velocity method, with Tc as the sum of sheet, shallow concentrated and channel
   or pipe travel times.
2. **Sheet flow**: kinematic wave equation, TR-55 roughness table and a maximum length.
3. **Shallow concentrated and channel flow**: velocity equations and Manning's equation, with one
   shared Manning's n table.
4. **Natural-condition Tc and minimum Tc**: the velocity method for both natural and developed conditions, and a
   {{ v('tc_min_min') }} minimum (lead, 2026-12-18; [C-011](../reference/contradictions.md#c-011)).
5. **Lag method**: not recommended for stormwater design; note why (it was built for larger rural watersheds).
6. **Choosing the flow path**: pre- and post-development paths, disconnected impervious areas and how
   site design lengthens Tc.
7. **Tc calculator**: build segments, pick roughness, Iowa 2-year rainfall filled in, printable
   worksheet.
8. **Worked example**: using an Iowa 2-year, 24-hour depth.
9. **Limits**: frozen ground shortens Tc; snowmelt cannot be estimated this way.

## What the current text says

- (old text) The NRCS velocity method is adopted. Other methods need approval.
- (old text) Sheet flow: \( T_t = 0.007 (nL)^{0.8} / (P_2^{0.5} S^{0.4}) \), with L no more than
  {{ v('sheet_flow_max_ft') }} and n from TR-55 (for example, smooth surfaces 0.011, dense grass 0.24,
  woods with light underbrush 0.40, dense underbrush 0.80).
- (old text) Shallow concentrated flow: \( V = 16.1345\,s^{0.5} \) unpaved and \( V = 20.3282\,s^{0.5} \)
  paved (ft/s, s in ft/ft). Each segment \( T_t = L / (3600\,V) \).
- (old text) Minimum Tc 0.1 hr (6 min). The Engineering Technical Documents use {{ v('tc_min_min') }}, the
  minimum this manual now uses (C-011).
- (old text) Lag method: \( T_c = L_{lag} / 0.6 \), limited to 1-2,000 acres, curve numbers 40-98,
  slopes 0.5-64% and urban area of 10% or less.

## Main updates needed

- Medium-high priority: the method is sound, but the errors and the calculator make it worth doing
  early.
- Decided (lead, 2026-12-18; C-011): the velocity method for the natural (meadow) condition as well as developed
  conditions, and a {{ v('tc_min_min') }} minimum. The lag equation (used in a 3.01 study and allowed by the
  Engineering Technical Documents for natural conditions) is not recommended for stormwater design.
- Redo the example with Iowa rainfall (it uses the national P2 of 3.6 in; Iowa 2-year, 24-hour depths
  are 2.92-3.20 in).
- Fix equation and reference errors (superseded on conversion).
- Add guidance for LID and disconnected sites, very small sites and frozen ground.

??? info "Detailed notes for the writers"
    **Method**

    - Channels use Manning's equation with a large n table (from SUDAS/FHWA). Move it to one shared
      reference used by conveyance and swale pages ([hydraulics](../components/hydraulics.md)).
    - Replace "the Engineer needs to be contacted" (SUDAS wording) with "the local jurisdiction".

    <div class="cr" markdown>

    **Flow path**

    - Longer, rougher flow paths from [better site design](../planning/better-site-design.md) raise Tc
      and lower peaks.

    </div>

    <div class="cr" markdown>

    **Calculator**

    - Segments (sheet, shallow, channel, pipe), roughness from a list, 2-year rainfall from
      [Iowa design rainfall](rainfall.md). Replaces the nomograph, the worksheets and most of the text.

    </div>

    **Worked example**

    - For central Iowa use {{ v('rainfall_24hr_2yr_central_in') }}.

    <span class="cr">**Winter** :material-snowflake:</span>

    - On frozen ground, sheet and shallow flow move faster (smoother, no infiltration) and Tc shortens.
      The lag method already states that snowmelt and rain on frozen ground cannot be estimated.

    **Errors** (superseded on conversion)

    - The sheet-flow equation shows "Ps" but defines P2; wrong table numbers for n and CN; garbled lag
      equation symbols; wrong equation numbers.
    - Dead EFH-2 link; typos ("Pen channels", "filed inspection", "slop"); a repeated sentence on
      tillage.

## Related pages

- [Rational method](rational-method.md)
- [Curve number and TR-55](curve-number-tr55.md)
- [Choosing a hydrology method and software](index.md)
- [Iowa design rainfall](rainfall.md)
- [Hydraulics](../components/hydraulics.md)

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

??? quote "From 2.03 Time of Concentration (2009 text)"

    [Open the original PDF](https://www.iowadnr.gov/media/7386/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/7386/download?inline#page=1)*

    ##### Chapter 3 - Section 3 Time of Concentration

    ##### A. Introduction

    The time of concentration (Tc) is used in numerous equations to calculate discharge, particularly with the Rational method, WinTR-55, and WinTR-20. In most watersheds, it is necessary to add the many different time of concentrations resulting from different field conditions that runoff flows through to reach the point of investigation. Water moves through a watershed as sheet flow, shallow concentrated flow, swales, open channels, street gutters, storm sewers, or some combination of these. This section describes the many conditions and corresponding solutions that need to be considered when estimating the total time of concentration (Tc) (sum of runoff travel time).

    There are also many methods utilized to estimate the time of concentration. Examples are the Kinematic Wave Method, Kirpich formula, Kerby formula, and the NRCS Velocity Method. The NRCS Velocity Method is one of the most common, is easily understood, has continuity with many computer programs, and is considered as accurate as other methods. It is for these reasons the NRCS Velocity Method is used in this manual. If there is a desire to use a different method in determining the time of concentration, the Engineer needs to be contacted for approval.

    ##### B. Definition

    The time of concentration is defined as the time required for water falling on the most remote point of a drainage basin to reach the outlet where remoteness relates to time of travel rather than distance. Probably a better definition is that it is the time after the beginning of rainfall excess when all portions of the drainage basin are contributing simultaneously to flow at the outlet.

    Using an appropriate value for time of concentration is very important, although it is hard sometimes to judge what the correct value is.

    The time of concentration is often assumed to be the sum of two travel times (Tt). The first is the initial time required for the overland flow, and the second is the travel time in the conveyance elements (open channels, street gutters, storm sewers, etc.).

    ##### C. Factors affecting time of concentration

    1\. Surface roughness. One of the most significant effects of urban development on flow velocity is a decrease in retardance to flow. That is, undeveloped areas with very slow and shallow overland flow through vegetation become modified by urban development; the flow is then delivered to streets, gutters, and storm sewers that transport runoff downstream more rapidly. Travel time through the watershed is generally decreased.

    2\. Channel shape and flow patterns. In small non-urban watersheds, much of the travel time results from overland flow in upstream areas. Typically, urbanization reduces overland flow lengths by conveying storm runoff into a channel as soon as possible. Since channel designs have efficient hydraulic characteristics, runoff flow velocity increases and travel time decreases.

    3\. Slope. Slopes may be increased or decreased by urbanization, depending on the extent of site grading or the extent to which storm sewers and street ditches are used in the design of the water management system. Slope will tend to increase when channels are straightened and decrease when overland flow is directed through storm sewers, street gutters, and diversions.

    ##### D. Estimating time of concentration (NRCS velocity method)

    1\. Travel time. Travel time (Tt) is the time it takes water to travel from one location to another in a watershed. Tt is a component of time of concentration (Tc), which is time for runoff to travel from the hydraulically most distant point of the watershed to a point of interest within the watershed. Tc is computed by summing all the travel times for consecutive components of the drainage conveyance system.

    Tc influences the shape and peak of the runoff hydrograph. Urbanization usually decreases Tc, thereby increasing the peak discharge. But Tc can be increased as a result of:

    - Ponding behind small or inadequate drainage systems, including storm drain inlets and road culverts

    *[PDF page 2](https://www.iowadnr.gov/media/7386/download?inline#page=2)*

    - Reduction of land slope through grading

    - Lengthening the flow path

    - Decreasing the impervious area and/or reducing the directly connected impervious area in the catchment Travel time (Tt) is the ratio of flow length to flow velocity:

    ##### Equation C3-S3-1

    𝑇𝑡= 𝐿 3600𝑉

    Where: Tt = travel time (hours) L = flow length (ft) V = average velocity (ft/s) 3600 = conversion factor from seconds to hours

    Time of concentration (Tc) is the sum of Tt values for the various consecutive flow segments:

    ##### Equation C3-S3-2

    𝑇𝑐= 𝑇𝑡1 + 𝑇𝑡2 + 𝑇𝑡3 … … 𝑇𝑡𝑚  
    Where:  
    Tc = time of concentration (hr)  
    Tt = travel time for a flow component  
    m = number of flow segments

    2\. Sheet flow. Sheet flow is flow over plane surfaces (parking lots, farm fields, lawns). It usually occurs in the headwater of streams. With sheet flow, the friction value (Manning’s n) is an effective roughness coefficient that includes the effect of rain drop impact; drag over the plane surface; obstacles such as litter, vegetation, crop ridges, and rocks; and erosion and transportation of sediment. These n values are for very shallow flow depths of about 0.1 foot. Table C3-S2-1 gives Manning’s n values for sheet flow for various surface conditions.

    For sheet flow of less than 100 feet, use Manning’s kinematic solution (Overton and Meadows, 1976) to compute Tt;

    ##### Equation C3-S3-3

    Where: Tt = travel time (hours) n = Manning’s roughness coefficient (Table C3-S2-2) L = flow length (ft) P2 = the 2-year, 24-hour rainfall (inches) S = slope of hydraulic grade line (land slope, ft/ft)

    This simplified form of Manning’s kinematic solution is based on the following:

    - Shallow steady uniform flow

    - Constant intensity of rainfall excess (that part of a rain available for runoff)

    - Rainfall duration of 24 hours

    - Minor effect of infiltration on travel time

    *[PDF page 3](https://www.iowadnr.gov/media/7386/download?inline#page=3)*

    ##### Table C3-S3-1: Roughness coefficients (Manning’s n) for sheet flow

    Surface Description  
    n1  
    Smooth surfaces (concrete, asphalt, gravel or bare soil)  
    0.011  
    Fallow (no residue  
    0.05  
    Cultivated Soils:

    Residue cover &lt;20%  
    0.06  
    Residue cover &gt;20%  
    0.17  
    Grass:

    Short grass prairie  
    0.15  
    Dense grasses2  
    0.24  
    Bermuda grass  
    0.41  
    Range (natural)  
    0.13  
    Woods3:

    Light underbrush  
    0.40  
    Dense underbrush  
    0.80

    1The n values are a composite of information compiled by Engman (1986). 2Includes species such as weeping lovegrass, bluegrass, buffalo grass, blue grama grass, and native grass mixtures. 3When selecting n, consider cover to a height of about 0.1ft. This is the only part of the plant cover that will obstruct sheet flow.

    3\. Shallow concentrated flow (urban/suburban areas). After a maximum of 100 feet, sheet flow (gutter, swales, etc.) usually becomes shallow concentrated flow. The average velocity (V) for this flow can be determined from Figure C3-S3-1, in which average velocity is a function of watercourse slope and type of channel surface. For slopes less than 0.005 ft/ft, use equations given below for Figure C3-S3-1. Tillage can affect the direction of shallow concentrated flow. Flow may not always be directly down the watershed slope if tillage runs across the slope. After determining average velocity in Figure C3-S3-1, use Equation C3-S3-4 to estimate travel time for the shallow concentrated flow segment.

    Figure C3-S3-1 (average velocities for estimating travel time for shallow concentrated flow): Unpaved V = 16.1345(𝑠𝑠)0.5 Paved V = 20.3282(𝑠𝑠)0.5

    Where: V= average velocity (ft/s) s = slope of hydraulic grade line, (watercourse slope, ft/ft)

    These two equations are based on the solution of Manning’s equation (Equation C3-S3-4) with different assumptions for n (Manning’s roughness coefficient) and r (hydraulic radius, ft). For unpaved areas, n is 0.05 and r is 0.4; for paved areas, n is 0.025 and r is 0.2.

    Tillage and vegetation surfaces can affect the direction of shallow concentrated flow. Flow may not always be directly down the watershed slope if tillage runs across the slope. After determining average velocity (V) in Figure C3-S3-1, use Equation C3-S3-1 to estimate travel time for the shallow concentration flow segment.

    *[PDF page 4](https://www.iowadnr.gov/media/7386/download?inline#page=4)*

    ##### Figure C3-S3-1: Shallow concentrated flow

    Source: NRCS Urban Hydrology for Small Watersheds, v 2.1, 1986

    4\. Open channels (open swales, ditches, and storm sewer piping under gravity flow). Open channels are assumed to begin where surveyed cross section information has been obtained, where channels are visible on aerial photographs, or where blue lines (indicating streams) appear on United States Geological Survey (USGS) quadrangle sheets. Manning’s equation or water surface profile information can be used to estimate average flow velocity. Average flow velocity is usually determined for bankfull elevation.

    Manning’s equation is:

    ##### Equation C3-S3-4

    2  
    3𝑆  
    1  
    2

    𝑉= 1.49𝑅

    𝑛

    Where: V = average velocity (ft/s) R = hydraulic radius (ft) and is equal to A/WP

    *[PDF page 5](https://www.iowadnr.gov/media/7386/download?inline#page=5)*

    A = cross sectional flow area (ft2) WP = wetted perimeter (ft) s = slope of the hydraulic grade line (channel slope, ft/ft) n = Manning’s roughness coefficient for open channel flow (Table C3-S3-2)

    Manning’s n values for open channel flow can be obtained from standard textbooks such as Chow (1959) or Linsley et al. (1982). After average velocity is computed using Equation C3-S3-3 and Equation C3-S3-4, Tt for the channel segment can be estimated using Equation C3-S3-1.

    5\. Reservoirs or lakes. Sometimes it is necessary to estimate the velocity of flow through a reservoir or lake at the outlet of a watershed. This travel time is normally very small and can be assumed as zero.

    ##### 6\. Limitations:

    a. Manning’s kinematic solution should not be used for sheet flow longer than 100 feet. Equation C3-S3-3 was

    developed for use with the four standard rainfall intensity-duration relationships. b. In watersheds with storm sewers, carefully identify the appropriate hydraulic flow path to estimate Tc.

    Storm sewers generally handle only a small portion of a large event. The rest of the peak flow travels by streets, lawns, and so on, to the outlet. Consult a standard hydraulics textbook to determine average velocity in pipes for either pressure or non-pressure flow. c. The minimum Tc used in WinTR-55 is 0.1 hour.

    ##### E. Estimating time of concentration (NRCS lag method)

    1\. In rural/suburban area drainage basins where a large segment of the area is rural in character and has long hydraulic length, the potential for retention of rainfall on the watershed increases along with travel time. Under these conditions, the NRCS watershed lag equation is used since it includes most of the factors to estimate travel time, and thus, time of concentration. The lag time (T1) is really a weighted time of concentration for each segment of the watershed. It is related to the physical properties of a watershed such as area, length, and slope. The NRCS developed an empirical relationship between lag and time of concentration:

    *(Figure or table text: Equation C3-S3-5; 𝑇𝑐= 𝐿; 0.6; The NRCS equation to estimate lag is:; Equation C3-S3-6)*

    Where: Tc = time of concentration (hr) l = hydraulic length of watershed (ft) L = basin lag (hr) S = (1000/CN)-10 where CN = NRCS curve number (Table C3-S3-2) Y = average watershed land slope (percent)

    2\. Hydraulic length of watershed. Watershed lag is a function of the hydraulic length of the watershed, the potential maximum retention of rainfall on the watershed and the average land slope of the watershed. The potential retention, S, is a function of the runoff curve number.

    The hydraulic length of the watershed, L, is the length from the point of design along the main channel to the ridgeline at the upper end of the watershed. At one or more points along its length moving upstream, the main channel may appear to divide into two channels. The main channel is then defined as that channel which drains the greater tributary drainage area. This same definition is used for all further upstream channel divisions until

    *[PDF page 6](https://www.iowadnr.gov/media/7386/download?inline#page=6)*

    the watershed ridgeline is reached.

    Since many channels meander through their floodplains, and since most designs are based on floods which exceed channel capacity, the proper channel length to use is actually the length along the valley; i.e., the channel meanders should be ignored.

    The average watershed land slope, Y, is just that and is estimated using one of the two methods described on the following two pages. These pages were excerpted from a user’s guide to TR-55 prepared by the state office of NRCS in Iowa.

    a. Computing average watershed slope. Average watershed slope is a variable, which is usually not readily

    apparent. Therefore, a systematic procedure for finding slope is desirable. Several observations or map measurements are commonly needed. Reasonable care should be taken in determining this parameter as peak discharge and hydrograph shape are sensitive to the value used for watershed slope. Best hydrologic results are obtained when the slope value represents a weighted average for the area. Two methods for computing slope are demonstrated in example exercises below. Remember, watershed slope is not the same as stream gradient. b. Watershed lag. The lag equation was developed for rural areas and thus overestimates lag and Tc in urban

    areas for two reasons. First, the increased amount of impervious area permits water from overland flow sources and side channels to reach the main channel at a much faster rate than under natural conditions. Second is the extent to which a stream (usually the major watercourse in the watershed) has been changed over natural conditions to allow higher flow velocities. The lag time can be corrected for the effects of urbanization by using Figure C3-S3-3 and Figure C3-S3-4. The amount of modification to the hydraulic flow length must usually be determined from topographic maps or aerial photographs following a filed inspection of the drainage area. c. Estimating lag and time of concentration. Figure C3-S3-2 may be used to estimate lag, and Equation C3-S3-3

    to estimate time of concentration. The NRCS EFH-2 Computer program is a Windows program which computed runoff and peak discharge. Peak discharges are determined using the lag equation. The program will compute the time of concentration, and the nomograph in Figure C3-S3-2 is not used. The NRCS EFH-2 program can be downloaded at: http://www.nrcs.usda.gov/wps/portal/nrcs/detailfull/national/water/?cid=stelprdb1042921. The limitations of the lag method for determining time of concentration, runoff volume, and peak rate are listed below. d. Limitations for using the NRCS lag method for Tc and runoff determination:

    1\) The watershed drainage area must be greater than 1 acre, and less than 2,000 acres. If the drainage area is outside these limits, another procedure such as WinTR-55 or WinTR-20, Project Formulation- Hydrology, should be used to estimate peak discharge.

    2\) The watershed should have only one main stream. If more than one exists, the branches must have nearly equal Tc’s.

    3\) The watershed must be hydrologically similar; i.e., able to be represented by a weighted CN. Land use, soils, and cover are distributed uniformly throughout the watershed. The land use must be primarily rural. If urban conditions are present and not uniformly distributed throughout the watershed, or if they represent more than 10% of the watershed, then WinTR-55 or other procedures must be used.

    4\) If the computed Tc is less than 0.1 hour, use 0.1 hour. If the computed Tc is greater than 10 hours, peak discharge should be estimated by using the NRCS National Engineering Handbook (NEH) Part 630 procedures, which are automated in the WinTR-20 computer program.

    5\) When the flow length is less than 200 feet or greater than 26,000 feet, use another procedure to estimate Tc. WinTR-55 provides an alternative procedure for estimating Tc and peak discharge.

    6\) Runoff and peak discharge from snowmelt or rain on frozen ground cannot be estimated using these procedures. The NEH Part 630 provides a procedure for estimating peak discharge in these situations.

    7\) If potholes constitute more than one-third of the total drainage area, or if they intercept the drainage, the procedures in NEH Part 630 should be used.

    8\) When the average watershed slope is less than 0.5%, a different unit hydrograph shape can be used.

    9\) When the weighted CN is less than 40, or more than 98, use another procedure to estimate peak

    *[PDF page 7](https://www.iowadnr.gov/media/7386/download?inline#page=7)*

    discharge.

    10\) When the average watershed slope is greater than 64%, or less than 0.5%, use another procedure to estimate Tc. An alternative procedure is shown in WinTR-55 for estimating Tc and peak discharge.

    ##### Method One

    Select locations that represent the slopes found in the watershed. Near each selected place measure the inclination along a line perpendicular to the contours. Weight the slope for each location by the area it represents. The following data has been taken from the watershed shown below.

    End Elevation  
    Slope  
    Prop. Of  
    Watershed  
    Product

    ##### Slope

    Line  
    High  
    Low  
    Distance  
    (Pct)  
    (Pct)  
    (Pct x Pct)

    AA  
    860  
    820  
    780  
    5  
    25  
    1.25  
    BB  
    845  
    810  
    1070  
    3  
    35  
    1.05  
    CC  
    840  
    800  
    800  
    5  
    25  
    1.25  
    DD  
    820  
    790  
    460  
    7  
    15  
    1.05  
    Sum of Products = Weighted Average Watershed Slope  
    4.60  
    Use 5%

    Method Two  
    In this method, each sample location represents the same proportion of the  
    watershed. Select the locations by overlaying the map with a grid system.  
    The watershed slop perpendicular to contours through each intersection of  
    grid lines is determined as in Method One and the average for all  
    intersections is considered to be watershed slope. The watershed used as an  
    example for this method is the same watershed as above. A grid system with  
    numbered intersections is shown in the figure. Tabulations below  
    demonstrate use of this procedure.  
    Location  
    1  
    2  
    3  
    4  
    5  
    6  
    7  
    8  
    Sum  
    Slope (%)  
    6  
    8  
    6  
    7  
    5  
    10  
    3  
    6  
    51  
    The Weighted Average Watershed Slop is the arithmetic average, 6.4%. Use  
    6%.  
    The two answers are not identical. Due to the greater number of sample  
    locations used in Method Two, perhaps the answer of 6% watershed slope is  
    more accurate.  
    When sub-areas of a watershed have widely varying slopes, this may justify  
    separate analyses by sub-areas and use of the hydrograph method for  
    hydrologic data at the watershed outlet. With other parameters held  
    constant, a slope variation of 10% affects peak discharge approximately 3-  
    4%. A 20% change in slope is reflected by a 6-8% change in the peak rate.

    *[PDF page 8](https://www.iowadnr.gov/media/7386/download?inline#page=8)*

    ##### Figure C3-S3-2: NRCS curve number method for estimating lag (L)

    *[PDF page 9](https://www.iowadnr.gov/media/7386/download?inline#page=9): table of contents, not imported.*

    *[PDF page 10](https://www.iowadnr.gov/media/7386/download?inline#page=10): table of contents, not imported.*

    *[PDF page 11](https://www.iowadnr.gov/media/7386/download?inline#page=11)*

    ##### Manning’s n range

    ##### Manning’s n range

    4\. Dense brush, high stage ............................0.10-0.14 b. With heavy growth of sprouts ............... 0.06-0.08

    8\. Heavy stand of timber, a few down trees, little undergrowth: a. Flood depth below branches ................. 0.10-0.12 b. Flood depth reaches branches .............. 0.12-0.16

    C. Major streams (surface width at flood stage more than

    100 ft.): Roughness coefficient is usually less than for minor streams of similar description on account of less effective resistance offered by irregular banks of vegetation on banks. Values of n may be somewhat reduced. Follow recommendation in publication cited, if possible. The value of n for larger streams of most regular section, with no boulders or brush, may be in the range of 0.028-0.033.

    ##### F. Design example

    ##### Time of concentration

    Example: The sketch below shows a watershed. The problem is to compute Tc at the outlet of the watershed (point D). The 2-year 24-hour rainfall depth is 3.6 inches. All three types of flow occur from the hydraulically most distant point (A) to the point of interest (D). To compute Tc, first determine Tt for each segment from the following information:

    Segment AB: Sheet flow Dense grass Slope (s) = 0.01 ft/ft Length (L) = 100 ft

    Segment BC: Shallow concentrated flow Unpaved s = 0.01 ft/ft L = 1400 ft

    Segment CD: Channel flow Manning’s n = .05 Flow area (a) = 27 ft2 Wetted perimeter (pw) = 28.2 ft s = 0.005 ft/ft L = 7300 ft

    *[PDF page 12](https://www.iowadnr.gov/media/7386/download?inline#page=12)*

    ##### Worksheet 1: Time of Concentration (Tc) or Travel Time (Tt)

    *[PDF page 13](https://www.iowadnr.gov/media/7386/download?inline#page=13)*

    ##### Worksheet 2: Time of Concentration (Tc) or Travel Time (Tt)

<!-- ORIGINAL-TEXT:END -->
