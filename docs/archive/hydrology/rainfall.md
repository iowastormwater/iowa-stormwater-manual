# Iowa design rainfall

!!! info "Retired page"
    This is the legacy version of Iowa design rainfall, based on 2.02 (re-issued 2023), retired on 2026-12-10 when the page was merged with the rainfall lookup. The merged page is [Iowa design rainfall](../../hydrology/rainfall.md). Kept here, with the original text, for the committee's review; it can be restored.
    See [Structure changes](../../review/structure-changes.md).

Design rainfall depths and intensities for every page and calculator in the manual. Designers look
up the storm they must design for; reviewers check the numbers.

!!! tip "Look up current rainfall depths"
    Use the [Iowa design rainfall lookup](../../hydrology/rainfall.md#rainfall-lookup) for NOAA Atlas 14 depths for any Iowa county. The
    tables in the old text below have known errors.

!!! warning "Not yet updated"
    This section still relies on the old text (2.02; data from 2013-2015, re-issued 2023). The
    proposed outline below shows what the updated section will cover. Where the old text conflicts
    with a current chapter, the current chapter governs. NOAA Atlas 14 is the adopted rainfall
    source; Bulletin 71 and TP-40 values in other old chapters are no longer used.

## Proposed outline

1. **Rainfall data**: NOAA Atlas 14 Volume 8 depths and intensities for Iowa's nine climate sections,
   stored once with source and date, with the table errors fixed.
2. **Rainfall lookup tool**: NOAA Atlas 14 depths by county (Atlas 15 when published), being added at
   [rainfall lookup](../../hydrology/rainfall.md#rainfall-lookup). Every other calculator will use it.
3. **Regional averages or point values**: whether designers may or must use NOAA point values.
4. **Design storms and risk**: return period and annual chance in plain words, with a small
   calculator.
5. **Typical design return periods**: storm sewers, culverts and detention, deferring conveyance to
   SUDAS.
6. **Rainfall distribution**: which NRCS distribution to use with Atlas 14.
7. **Atlas 15 and changing rainfall**: a version box and the adoption plan.
8. **Snowmelt and rain on snow**: Atlas 14 depths are rainfall only; frozen ground and spring melt are
   separate risks.

## Values in use

Central Iowa (Section 5) 24-hour depths, NOAA Atlas 14:

| Storm | Depth |
| --- | --- |
| 1-year | {{ v('rainfall_24hr_1yr_central_in') }} |
| 2-year | {{ v('rainfall_24hr_2yr_central_in') }} |
| 10-year | {{ v('rainfall_24hr_10yr_central_in') }} |
| 100-year | {{ v('rainfall_24hr_100yr_central_in') }} |
| Water quality storm (statewide) | {{ v('wq_rainfall_in') }} |

## What the current text says

- (2015 tables) Depths are averages of Atlas 14 values at county seats in each of nine climate
  sections (from SUDAS 2015). Statewide 100-year 24-hour depths range from 7.12 in (Section 5) to
  7.99 in (Section 7, southwest); central Iowa 500-year is 9.37 in.
- (old text) Water quality storm: at Ames (1960-2006), 90.6% of storms over 0.1 in are 1.25 in or
  less, so 1.25 in is used statewide. This moves to [water quality volume](../../hydrology/water-quality-volume.md).
- (old text) Typical return periods: storm sewers 2- to 10-year (5-year most common), culverts 25- to
  50-year, detention per the [Unified Sizing Criteria](../../hydrology/unified-sizing-criteria.md). Minimum duration
  for storm sewers 5 minutes.
- (old text) Use the NRCS Type II 24-hour distribution in Iowa (open issue with Atlas 14).
- (old text) Use continuous simulation for systems over 1 square mile and regional detention.

## Main updates needed

- **High priority.** This is the data foundation for every calculator, it has known table errors, and
  Atlas 15 is coming.
- Fix the table errors (see detailed notes).
- Committee decisions: rainfall distribution with Atlas 14; regional averages vs point values.
- Commission a multi-station water quality storm analysis with current data (open issue; it rests on
  one Ames gauge).
- Plan the move to Atlas 15 with [larger storms](../../planning/principles/larger-storms.md).
- Fix dead links and old names ("Soil Conservation Service" is now NRCS).

??? info "Detailed notes for the writers"
    **Data**

    - NOAA Atlas 14 Volume 8 (2013) supersedes Bulletin 71 (1992). Keep the regional depth and
      intensity tables (5-minute to 10-day, 1- to 500-year).
    - Store every depth once in `data/values/` with source version and date.
    - <span class="cr">Lookup tool: click a county or map point, get depth and intensity for any duration and return
      period, download CSV.</span>

    **Design storms**

    - Rewrite the Poisson table as plain "chance in N years" statements.
    - Atlas-14-based NRCS distributions exist; confirm which to use with NRCS Iowa (open issue).
    - Link continuous simulation to [modeling software](../../hydrology/index.md#which-software-fits).

    **Water quality storm** (move to [water quality volume](../../hydrology/water-quality-volume.md))

    - Check whether the 90th percentile storm has grown (open issue).
    - Period of record differs between 2.02 and 3.02. Mean storm depth 0.62 in (Ames) vs 0.57 in
      (Des Moines) (open issue).

    **Atlas 15**

    - Version box: "Atlas 14 Volume 8 (2013); will be replaced by Atlas 15".

    <span class="cr">**Winter** :material-snowflake:</span>

    - Note snowmelt and rain on snow as separate risks; link [winter](../../planning/principles/winter.md).

    **Table errors** (superseded on conversion)

    - The Section 8 1-hour row repeats the 30-minute row from the 5-year column on.
    - Section 5 30-minute 50-year value printed "234" (2.34).
    - Section 2 6-hour 10-year "3.6"; a misaligned Section 7 intensity; the note points to the wrong
      table.

    **Cleanup**

    - Dead links: NCDC, Iowa Mesonet climodat, NRCS directives, the old PFDS address. A missing heading
      on the abstraction text.
    - Other old chapters still use Bulletin 71 depths (rational, hydrographs, LID hydrology); those
      drop out under the lead's rule.

## Related pages

- [Water quality volume and small storms](../../hydrology/water-quality-volume.md)
- [Larger storms and changing rainfall](../../planning/principles/larger-storms.md)
- [Hydrology overview and method selection](../../hydrology/index.md)
- [Unified Sizing Criteria](../../hydrology/unified-sizing-criteria.md)
- [Design values register](../../reference/design-values.md)

<!-- ORIGINAL-TEXT:START (generated; do not edit by hand) -->

## Original text (unedited)

Click below to open the text of the original section.

!!! warning "Unedited text from the original manual"
    This is the text of the original section, pulled in automatically so reviewers can see where
    the content lands in the new structure. It has **not** been edited, checked or reorganized, and
    it may contain extraction errors. Tables, equations and figures do not convert well, and some
    table values and figure labels are left out on purpose (only text confirmed visible on the page
    is kept). Use the **PDF page** links to see the original page. Numbers here are not linked to the
    [design values register](../../reference/design-values.md), and contradictions in this text are
    tracked in the [contradictions register](../../reference/contradictions.md).

??? quote "From 2.02 Rainfall and Runoff Analysis (2009 text)"

    [Open the original PDF](https://www.iowadnr.gov/media/7385/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/7385/download?inline#page=1)*

    ##### Chapter 3 - Section 2 Rainfall and Runoff Analysis

    ##### A. Introduction

    1\. The first step in any hydrologic analysis is an estimation of the rainfall that will fall on the site for a given time period. The amount of rainfall can be quantified with the following characteristics: a. Duration (hours). Length of time over which rainfall (storm event) occurs. b. Depth (inches). Total amount of rainfall occurring during the storm duration. c. Intensity (inches per hour). Depth divided by the duration.

    2\. A design event is used as a basis for determining the design of a new urban storm water management project or evaluating an existing project. It is presumed that the project will function properly if it can accommodate the design event at full capacity. For economic reasons, some risk of failure is allowed in selection of the design event. This risk is usually related to return period.

    3\. The frequency of a rainfall event is the recurrence interval of storms having the same duration and volume (depth). This can be expressed either in terms of exceedance probability or return period. a. Exceedance probability. Probability that a storm event having the specified duration and volume will be

    exceeded in one given time period, typically one year. b. Return period. Average length of time between events that have the same duration and volume.

    ##### Table C3-S2-1: Occurrence Probabilities for Poisson Distribution

    AEP\*  
    Time Period (years)  
    1  
    2  
    5  
    10  
    25  
    50  
    100  
    500

    Return Period (years)

    1  
    63%  
    86%  
    99%  
    100%  
    100%  
    100%  
    100%  
    100%  
    2  
    50%  
    39%  
    63%  
    92%  
    99%  
    100%  
    100%  
    100%  
    100%  
    5  
    20%  
    18%  
    33%  
    63%  
    86%  
    99%  
    100%  
    100%  
    100%  
    10  
    10%  
    10%  
    18%  
    39%  
    63%  
    92%  
    99%  
    100%  
    100%  
    25  
    4%  
    4%  
    8%  
    18%  
    33%  
    63%  
    86%  
    98%  
    100%  
    50  
    2%  
    2%  
    4%  
    10%  
    18%  
    39%  
    63%  
    86%  
    100%  
    100  
    1%  
    1%  
    2%  
    5%  
    10%  
    22%  
    39%  
    63%  
    99%  
    500  
    0.2%  
    0.2%  
    0.4%  
    1%  
    2%  
    5%  
    10%  
    18%  
    63%  
    \*AEP -- Annual Exceedance Probability  
    Probability Values Determined by Use of a Poisson Distribution, With Values Shown Being the Chance of Seeing One  
    or More Such Event During a Given Period  
    Thus, if a storm event with a specified duration and volume has a 1% chance of occurring in any given year, then it has  
    an exceedance probability of 0.01, and a return period of 100 years.  
    Urban stormwater projects are designed based on storm runoff, so a runoff event must be selected for design. However,  
    runoff data are usually not available to determine the discharge-return period or runoff volume-return period for design.  
    Rainfall data is available in various formats for a number of gauge stations across Iowa.  
    Summary data can be accessed at: http://mesonet.agron.iastate.edu/climodat/index.phtml. Hourly (TD3240) and 15-  
    minute (TD3260) rainfall data are available from the National Climate Data Center: http://www.ncdc.noaa.gov/cdo-  
    web/search for the National Weather Service Coop recording gauge stations in Iowa. Most all of the Coop stations in  
    Iowa have a minimum of 60 years of hourly rainfall data, and many have 100 years on record. A rainfall record is  
    converted to runoff using a rainfall-runoff model. Two methods are available: a continuous simulation approach, and the  
    single-event design storm approach. For the continuous simulation method, a chronological record of rainfall for the  
    area of interest is used as input to a rainfall-runoff model of the urban watershed being considered. The output can then  
    be used as a chronological record of runoff to determine the maximum runoff peak and total volume for a selected  
    design period. The Storm Water Management Model (SWMM v.5, EPA) and HEC-HMS (Hydraulic Engineering Center,

    *[PDF page 2](https://www.iowadnr.gov/media/7385/download?inline#page=2)*

    USACE) are examples of models with continuous simulation capability. Both of these programs are available as public domain software programs. The software programs define the format for importing the rainfall data.

    In the single-event design storm method, a rainfall record is analyzed to obtain a rainfall-return period relationship. Next, the storm event corresponding to a design return period is identified as the design storm. This design storm is then used as input to a mathematical rainfall-runoff model (i.e. Rational method, NRCS WinTR-55), and the resulting output is adopted as the design runoff (peak rate and/or volume). The single-event design storm method is the most commonlyused method for smaller urban catchments and urban developments. For assessment of larger urban stormwater systems (&gt;1 mi2) and regional detention basins, a continuous simulation method is recommended.

    The design storm can be described as a return period, rainfall depth, average rainfall intensity, rain duration, or a time distribution of rainfall. Rainfall intensity refers to the time rate of rainfall (in/hr). The intensity will vary over the duration of the event, and a plot of rainfall intensity vs. time is called a hyetograph. The total depth of rainfall is the depth to which the rain would accumulate if it stayed in place where it fell. The average intensity is the total rainfall depth divided by the storm duration. Rain intensity will exhibit spatial variation, but is usually not considered for small urban watersheds (&lt;2000 acres).

    The selection of the return period for design will depend on the relative importance of the facility being designed, cost (economics), desired level of protection, and damages resulting from a failure. Typical design return periods for storm sewer conveyance in Iowa (inlets and piping) vary from 2-10 years, with 5 years being most common. For culverts, design periods of 25-50 years are typical, depending on the type and level of service for the roadway. For detention basins, 25-100 years are common. Additional specific design storm criteria for stormwater quality and quantity management are covered in later sections of this manual.

    The design storm duration also depends on the type of project. For peak discharge design of urban storm sewers and culverts, the design storm should be the one that results in the largest peak discharge for a given return period. For urban areas with a mix of pervious and impervious area, as the imperviousness increases, the time of concentration will decrease, and the peak runoff rate will increase. The shorter Tc will result in a higher rainfall intensity, and will give the highest peak discharge. As will be covered later in the Rational method for determining peak runoff rate, duration, and subsequently the rainfall intensity used for input, is dependent on the time of concentration for the catchment configuration. For storm sewer design, a minimum duration of 5 minutes is typically specified.

    For development of runoff hydrographs using unit hydrograph methods, a storm duration much longer than the time of concentration is selected. For the NRCS methods for unit hydrograph development, the duration of the storm will be almost twice the time of concentration.

    As described later in this manual, the design storm for management of stormwater quality is defined as the rainfall depth representing the 90% cumulative probability annual rainfall depth - this is the depth of rainfall that represents 90% of the rainfall events, based on a cumulative occurrence frequency. These will be the rainfall events with a recurrence interval of 3-4 months and generally will be less than 1.25 inches in depth. This water quality design storm is used to determine the water quality volume (WQv) for sizing stormwater quality BMPs. Additional details are provided in Chapter 3 - Section 6 Small Storm Hydrology. The water quality design storm depth is determined using a cumulative frequency analysis of 24-hour precipitation event totals for the period of record for a local area. The rainfall events with a depth of less than 0.1 inches are excluded from the analysis, since these very seldom produce measurable runoff. The individual events are then grouped by depth intervals of 0.2 inches, and the frequency of depth occurrence tabulated to determine the cumulative rainfall depth occurrence until all of the rainfall events in the period of record are included. The smaller rainfall events are more frequent (smaller return period) while the larger storms more infrequent (smaller number) and have a larger return period.

    For example, 90% of the annual rainfall events recorded at the NWS Coop rainfall gauge in Ames, Iowa for the period of record from 1960-2006, are less than or equal to 1.25 inches (computation based only on those rainfall events that generate measurable runoff; rainfall events less than 0.1 inch were subtracted from the total for calculation of occurrence frequency. For all rainfall events in the total period of record (100 years for most stations in Iowa), the 90%

    *[PDF page 3](https://www.iowadnr.gov/media/7385/download?inline#page=3)*

    occurrence depth is 1 inch or less.

    A rainfall analysis for the NWS Coop gauge on the southwest edge of Ames was performed for the period of record 1960-2006. The results are summarized in Table C3-S2-2. Rainfall data for all of the NWS Coop sites in Iowa is available from the National Climate Data Center (NCDC) http://www.ncdc.noaa.gov/cdo-web/search. The data is available in 24hour totals recorded at 15-minute and 1-hour intervals. The frequency analysis is completed by first identifying the individual rainfall events by a separation interval (in this case, 6 hours). This means that each rainfall event is separated from the next measurable rainfall by the selected interval. The individual rainfall events are then grouped into discrete depth categories, as shown in the tabulated data for Ames. The number of events in each depth category are totaled, and the depth class total is divided by the total number of rainfall events for the period of record. For the 1960-2006 period of record, there were 3,362 events with more than 0.1 inches of precipitation. Rainfall depths less than 0.1 inches usually do not produce any measurable runoff, so when these events are subtracted from the total, there are 1,999 rainfall events with greater 0.1 inches depth. The cumulative frequency is computed by dividing the cumulative number of events at each depth category by the total number of events (1,999) to provide a percent frequency of occurrence for each depth range.

    For the Ames data, 90.6% of the rainfall events (greater than 0.1 inch) had a depth of 1.25 inches or less. This is termed the “90% cumulative occurrence frequency,” and is the rainfall depth recommended for determining the WQv for Iowa. Also note, for the rainfall frequency for Ames, that the average annual rainfall for the period 1960-2006 was 31.58 inches, and the mean rainfall depth (P6) is 0.62 inches. The mean rainfall depth, P6, is used in the calculation of the water quality capture volume (WQCV) for sizing extended detention storage for water quality improvement. The WQv is one of the unified sizing criteria discussed in Chapter 2 and used throughout this manual for the sizing of stormwater quality BMPs. The method for WQCV is discussed in more detail in Chapter 3 - Section 6 Small Storm Hydrology.

    ##### Table C3-S2-2: Rainfall summary for Ames, IA for the period 1960-2006

    *(Figure or table text: Cumulative Percent; Rainfall Depth; Cumulative; Annual Rainfall in; of Annual Average; (inches); Number of Events; Frequency; Frequency Class)*

    ##### Rainfall

    0.01-0.10 1363

    0.11-0.25 651 32.57%

    0.26-0.50 596 62.38%

    0.51-0.75 262 75.49%

    0.76-1.00 182 84.59%

    1.01-1.25  
    120  
    90.60%  
    69.7%

    1.26-1.50  
    73  
    94.25%  
    78.4%

    1.51-1.75  
    37  
    96.10%  
    83.8%

    1.76-2.00  
    32  
    97.70%  
    89.0%

    2.01-3.00  
    35  
    99.45%  
    96.3%

    3.01-4.00  
    8  
    99.85%  
    98.7%

    4.01-5.00  
    1  
    99.90%  
    99.0%

    5.01-6.00  
    2  
    100.00%  
    100.0%

    &gt;6.00 0

    Annual Average Precipitation

    Total Events &gt; 0.01

    Total Events &gt; 0.10 Mean Storm Depth 0.62- inches

    *[PDF page 4](https://www.iowadnr.gov/media/7385/download?inline#page=4)*

    ##### B. Rainfall frequency analysis

    In April 2013, the National Oceanic and Atmospheric Administration (NOAA) released “Atlas 14: Precipitation-Frequency Atlas of the United States, Volume 8.” Volume 8 of this publication covers the Midwestern States, including Iowa, and supersedes “Bulletin 71: Rainfall Frequency Atlas of the Midwest” (1992) as the most current precipitation data available.

    The Atlas 14 results are provided through NOAA’s Precipitation Frequency Data Server (http://hdsc.nws.noaa.gov/hdsc/pfds/). Based upon user input, the online database generates a precipitation-frequency estimate (PFE) for an individual location from the historical records of approximately 280 precipitation recording stations across the State of Iowa.

    The location-specific PFE attribute of Atlas 14 means that precipitation-frequency estimates could be generated for each community or even each individual project, resulting in hundreds or even thousands of PFE’s across Iowa. This situation would be both inefficient for designers and impractical for reviewers.

    To avoid this dilemma, regional intensity-duration-frequency (IDF) tables corresponding to the nine Iowa climatic sections in Bulletin 71 were developed. Utilizing Atlas 14, PFE’s were obtained at each county seat. The county values within each climatic section were then averaged to represent the section as a whole. The resulting IDF values for each climatic section are provided in Table C3-S2-3 and Table C3-S2-4.

    01 - Northwest  
    04 - West Central  
    07 - Southwest  
    02 - North Central  
    05 - Central  
    08 - South Central  
    03 - Northeast  
    06 - East Central  
    09 - Southeast  
    Figure C3-S2-1: Climatic Sectional Codes for Iowa\*

    *[PDF page 5](https://www.iowadnr.gov/media/7385/download?inline#page=5)*

    Table C3-S2-3: Sectional mean rainfall amounts for storm duration of 5 minutes to 10 days and return period (recurrence interval)

    ##### of 1 to 500 years in Iowa (see Figure C3-S2-1, Iowa Map)

    Rainfall depth (inches) for given storm duration and return period

    Section 1 - Northwest Iowa

    10-day  
    7-day  
    4-day  
    3-day

    10-day  
    7-day  
    4-day  
    3-day

    Section 3 - Northeast Iowa

    10-day  
    7-day  
    4-day  
    3-day

    *[PDF page 6](https://www.iowadnr.gov/media/7385/download?inline#page=6)*

    10-day  
    7-day  
    4-day  
    3-day

    10-day  
    7-day  
    4-day  
    3-day  
    234

    10-day  
    7-day  
    4-day  
    3-day

    *[PDF page 7](https://www.iowadnr.gov/media/7385/download?inline#page=7)*

    10-day  
    7-day  
    4-day  
    3-day

    10-day  
    7-day  
    4-day  
    3-day

    10-day  
    7-day  
    4-day  
    3-day

    *[PDF page 8](https://www.iowadnr.gov/media/7385/download?inline#page=8)*

    Source: Iowa SUDAS Design Manual (2015), based on NOAA Atlas 14

    Table C3-S2-4: Sectional mean rainfall intensity for storm periods of 5 minutes to 6 hours and return period (recurrence interval)

    ##### of 1 to 500 years in Iowa (see Figure C3-S2-1, Iowa Map)

    Rainfall intensity (inches/hour) for given duration and return period

    *(Figure or table text: Section 1 - Northwest; Section 2 - North Central; Section 3 - Northeast Iowa; Section 4 - West Central)*

    *[PDF page 9](https://www.iowadnr.gov/media/7385/download?inline#page=9)*

    Source: Iowa SUDAS Design Manual (2015), based on NOAA Atlas 14

    \*Two items of note:

    1\. When storm durations are needed for periods between those that are listed, they should be calculated by linear interpolation between the two surrounding values.

    *[PDF page 10](https://www.iowadnr.gov/media/7385/download?inline#page=10)*

    2\. Values for rainfall intensity for storm durations in excess of 6 hours can be calculated by using the rainfall depths listed in Table C3-S2-2 by dividing the listed rainfall depth (in inches) for a given storm event by the storm duration length (in hours).

    NRCS TR-20 and TR-55 methods and other models which simulate rainfall and runoff response over a designated period of time generalize the rainfall data taken from the I-D-F curves and create rainfall distributions for various regions of the country. Such methods typically use rainfall depth values which can be found in Table C3-S2-3.

    The Rational Method typically uses the values for rainfall intensity from Table C3-S2-4 with storm duration based on time of concentration or an optimum storm duration. For use with the rational method, it is recommended to linearly interpolate between the table values when storm duration intervals fall between the listed values.

    The initial task for the designer is to determine which rainfall values are appropriate to use in a hydrologic analysis for a given project. Refer to the limitations of the procedures described later in this section. When hydrographs are necessary for detention, retention or other runoff determinations, NRCS methods (or an alternate method approved by the local jurisdiction) should be used. Use of the Rational Method should be limited to storm sewer network or culvert design in small drainage areas (less than 20 acres), where only a peak flow value is needed to analyze the capacity of the proposed system to convey the design event.

    These methods are empirical and the designer must stay within the bounds of the assumptions and restrictions relevant to the method being used. The belief that short, very intense storms generate the greatest need for stormwater management often leads designers to use the Rational Method for stormwater management design since this method is based on short-duration storms. However, the NRCS 24-hour storm is also appropriate for short duration storms since it includes short storm intensities within the 24-hour distribution. The Rational Method may also be more sensitive to selection of runoff coefficients and times of concentration, which may lead to calculated lower peak flow events when compared to the NRCS method.

    The selection of an appropriate time distribution for the design rainfall event must also be considered. The design objective is to select a runoff event of a particular frequency. A particular rainfall frequency may not always produce a runoff event with an identical frequency, for example, a smaller rainfall depth occurring in a very short period may actually produce a larger peak runoff than a larger rainfall event spread more uniformly over the event duration. As the size of the watershed decreases and the imperviousness increases, the selection of the distribution becomes critical. Larger and less impervious watersheds will often attenuate the large pulses of rainfall and smooth out the runoff hydrographs. This rainfall distribution criterion is inherent in the governing assumption in the Rational Method that the duration be equal to the time of concentration, and the watershed be fairly homogeneous in land use.

    ##### C. NRCS 24-hour storm distribution

    The NRCS 24-hour storm distribution curve was derived from the National Weather Bureau's Rainfall Frequency Atlases of compiled data for areas less than 400 square miles, for durations up to 24 hours, and for frequencies from 1-100 years. Data analysis resulted in four regional distributions:

    - Type I and Ia for use in Hawaii, Alaska, and the coastal side of the Sierra Nevada and Cascade Mountains in California, Washington, and Oregon

    - Type II distribution for most of the remainder of the United States (including Iowa)

    - Type III for the Gulf of Mexico and Atlantic coastal areas. The Type III distribution represents the potential impact of tropical storms which can produce large 24-hour rainfall amounts.

    Iowa and all of the upper Midwest fall under the Type II rainfall distribution. For a more detailed description of the development of dimensionless rainfall distributions, refer to the USDA Soil Conservation Service’s National Engineering Handbook (NRCS NEH), Part 630, Section 4 - http://directives.sc.egov.usda.gov/viewerFS.aspx?hid=21429.

    The NRCS 24-hour storm distributions are based on the generalized rainfall depth-duration-frequency relationships collected for rainfall events lasting from 30 minutes up to 24 hours. Working in 30- minute increments, the rainfall depths are arranged with the maximum rainfall depth assumed to occur in the middle of the 24-hour period. The next

    *[PDF page 11](https://www.iowadnr.gov/media/7385/download?inline#page=11)*

    largest 30-minute incremental depth occurs just after the maximum depth; the third largest rainfall depth occurs just prior to the maximum depth, etc. This continues with each decreasing 30-minute incremental depth until the smaller increments fall at the beginning and end of the 24-hour rainfall (see Figure C3-S2-2).

    The length of the most intense rainfall period contributing to the peak runoff rate is related to the time of concentration (Tc) for the watershed. In a hydrograph created with NRCS procedures, the duration of rainfall that directly contributes to the peak is about 170 percent of the Tc. For example, the most intense 8.5-minute rainfall period would contribute to the peak discharge for a watershed with a Tc of 5 minutes; the most intense 8.5-hour period would contribute to the peak for a watershed with a 5-hour Tc. To avoid the use of different sets of rainfall intensities for each drainage area size, a set of synthetic rainfall distributions having “nested” rainfall intensities was developed. The set maximizes the rainfall intensities by incorporating selected short duration intensities within those needed for longer durations at the same probability level. For the size of the drainage areas for which NRCS usually provides assistance, a storm period of 24 hours was chosen for the synthetic rainfall distributions. The 24-hour storm, while longer than that needed to determine peaks for these drainage areas, is appropriate for determining runoff volumes. Therefore, a single storm duration and associated synthetic rainfall distribution can be used to represent not only the peak discharges, but also the runoff volumes for a range of drainage area sizes.

    ##### Figure C3-S2-2: NRCS 24-hour rainfall distributions

    Source: NRCS, 1986

    The NRCS Urban Hydrology for Small Watersheds (WinTR-55) prompts the user to enter the rainfall distribution type (I, Ia, II, or III), and then computes the direct surface runoff volume in inches and the peak runoff rate using the applicable 24-hour rainfall distribution.

    There are numerous excellent texts and handbooks that describe the use of rainfall data to generate a design storm for the design of drainage systems (e.g., ASCE, 1994; Chow, 1964; NRCS, 1985). For low-impact development (LID) hydrology, a unique approach has been developed to determine the design storm based on the basic philosophy of LID. This approach is described in Chapter 3 - Section 8 Low-Impact Development (LID) Hydrology.

    *[PDF page 12](https://www.iowadnr.gov/media/7385/download?inline#page=12)*

    Rainfall abstractions include the physical processes of interception of rainfall by vegetation, evaporation from land surfaces and the upper soil layers, transpiration by plants, infiltration of water into soil surfaces, and storage of water in surface depressions. Although these processes can be evaluated individually, simplified hydrologic modeling procedures typically consider the combined effect of the various components of rainfall abstraction. The rainfall abstraction can be estimated as a depth of water (inches) over the total area of the site. This depth effectively represents the portion of rainfall that does not contribute to surface runoff. The portion of rainfall that is not abstracted by interception, infiltration, or depression storage is termed the excess rainfall or runoff. The rainfall abstraction may change depending on the configuration of the site development plan. Of particular concern is the change in impervious cover. Impervious areas prevent infiltration of water into soil surfaces, effectively decreasing the rainfall abstraction and increasing the resulting runoff. Post- development conditions, characterized by higher imperviousness, significantly decrease the overall rainfall abstraction, resulting not only in higher excess surface runoff volume, but also a rapid accumulation of rainwater on land surfaces.

    In the Rational method the runoff coefficient (C) determines the amount of rainfall converted to runoff (Chapter 3 - Section 4 Rational Method). In the NRCS method, a curve number (CN) is used to determine the direct runoff volume and rate based on the land use and soil type. The NRCS runoff CN method is described in detail in the NRCS National Engineering Handbook (NEH) Part 630 and a summary is provided in Chapter 3 - Section 5 NRCS TR-55 Methodology of this manual.

<!-- ORIGINAL-TEXT:END -->
