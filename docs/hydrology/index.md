# Choosing a hydrology method and software

Which hydrology method to use for each design purpose (the rational method, TR-55 or a computer
model), which program fits the job, and the settings every model must use. Designers use it to pick
a method and set up a model; reviewers use it to check that the right method and settings were used.

!!! warning "Not yet updated"
    This section still relies on the old text (2.01; re-issued 2023 without content changes). The
    software guidance is new: scattered statements are now in 3.01 (2019), 9.03 (2019) and the old
    hydrology text. The tables below can be used now; the rest of the page is an outline of what the
    updated section will cover. Where an old chapter conflicts with a current one, the current
    chapter governs.

## Which method to use

| Purpose | Method | Page |
| --- | --- | --- |
| Water quality volume (WQv) and recharge (Rev) | Small storm hydrology, Rv | [Water quality volume](water-quality-volume.md) |
| Peak flow for small conveyance (pipes, inlets, culverts) | Rational method, area up to {{ v('rational_max_area_ac') }} | [Rational method](rational-method.md) |
| Runoff volume and peak for larger storms | NRCS curve number and TR-55 | [Curve number and TR-55](curve-number-tr55.md) |
| Hydrographs for detention, CPv, Qp, Qf | NRCS unit hydrograph in modeling software | [How models build a hydrograph](#how-models-build-a-hydrograph) |
| Storage design | Never the Rational or Modified Rational method | [Estimating detention storage](../detention/storage-estimating.md) |
| Large or complex systems, regional detention | Continuous simulation (SWMM, HEC-HMS) | [Which software fits](#which-software-fits) |
| <span class="cr">Ungaged streams, larger watersheds</span> | <span class="cr">USGS regression equations and StreamStats</span> | Not yet covered |

## Which software fits

<div class="cr" markdown>

*Proposed for committee review. Any program that runs the NRCS methods or an accepted equivalent may be used;
commercial packages built on these programs are included.*

| Job | Programs |
| --- | --- |
| Simple sites within its limits | WinTR-55 |
| Larger sites, multi-pond systems | WinTR-20 or HEC-HMS |
| Continuous simulation, systems over {{ v('continuous_sim_area_sqmi') }}, regional detention | SWMM or HEC-HMS |
| Complex overland flow | 2-D models |

</div>

## How models build a hydrograph { #how-models-build-a-hydrograph }

<div class="cr" markdown>

*Carried over from 2.06 (legacy) for committee review. The hand methods in 2.06 (the TR-55 tabular method, its
worksheets and example) are not carried forward; use software.*

A hydrograph shows how runoff rises and falls during a storm. Detention, channel protection and downstream checks
need the whole hydrograph, not only the peak. Programs that use the NRCS method build it from a **unit hydrograph**:
the runoff from 1 in of excess rain spread evenly over the subarea in one time step. The program finds the excess
rain in each time step with the [curve number method](curve-number-tr55.md), scales the unit hydrograph by it, lags
each piece by its time step, and adds the pieces together.

The NRCS unit hydrograph peak is

\[ q_p = \frac{K\,A\,Q}{t_p}, \qquad t_p = \frac{D}{2} + 0.6\,T_c \]

where \(q_p\) is the peak (cfs), \(K\) the peak rate factor ({{ v('peak_rate_factor', 'value') }} for Iowa,
proposed), \(A\) the area (sq mi), \(Q\) the excess rain (1 in), \(t_p\) the time to peak (hr), \(D\) the
time step (hr) and \(T_c\) the [time of concentration](time-of-concentration.md) (hr). The lag, about
\(0.6\,T_c\), is the time from the center of the excess rain to the peak. The triangular form of the unit
hydrograph has a base of \(8/3\) times the time to peak; 2.06 prints "3/8" (C-078).

Checks for reviewers:

- The time step meets the [values in use](#values-in-use). 2.06 also gives a ratio of time step to time to
  peak of {{ v('uh_dt_tp_ratio') }} as a check.
- The peak rate factor is left at {{ v('peak_rate_factor', 'value') }} unless the jurisdiction approves another
  value.
- Subareas are small enough that one Tc describes each of them, and the routing between them is shown (storage
  routing for basins; [channel routing](downstream-assessment.md#channel-routing) for long reaches).

</div>

## Values in use

Settings every model must use.

| Setting | Requirement | Source |
| --- | --- | --- |
| Rainfall depths | NOAA Atlas 14 from [Iowa design rainfall](rainfall.md) (not TP-40 or Bulletin 71) | Lead's rule; 2.02 |
| Rainfall distribution | To be decided: NRCS Type II or the Atlas-14-based NRCS distribution (open issue) | 2.02; 2.05 |
| Hydrograph time step | {{ v('time_step_small_min') }} for subareas under 10 ac; {{ v('time_step_large_min') }} otherwise | 3.01; 9.03 |
| Minimum Tc | {{ v('tc_min_min') }} (open issue) | [Time of concentration](time-of-concentration.md) |
| Unit hydrograph peak rate factor | {{ v('peak_rate_factor') }} (proposed) | 2.06 |
| Initial abstraction | {{ v('ia_ratio', 'value') }} S | 2.05 |
| Natural condition | Meadow in good condition, CN cap per the [Unified Sizing Criteria](unified-sizing-criteria.md) | 3.01 |
| Stage-storage interval | {{ v('stage_storage_interval_ft') }} | 9.03 |
| Water quality storm | Do not model the {{ v('wq_rainfall_in') }} storm with the standard CN; use the adjusted CN | [Water quality volume](water-quality-volume.md) |

## What the updated section should cover

1. **Basic ideas**: keep what controls runoff and the main processes (interception, depression
   storage, infiltration, rainfall excess), in short form.
2. **Small storms and large storms**: keep the idea that water quality problems come from frequent
   small storms and flooding from rare large ones.
3. **Method and software choice**: keep the two tables above as one decision; add an interactive
   "which method?" helper and the USGS regression equations (or drop them).
4. **Methods and the Unified Sizing Criteria**: update which method serves Rev, WQv, CPv, Qp and Qf.
5. **Design storms and rainfall**: link Iowa design rainfall and larger storms.
6. **Required settings**: keep the values table; settle the open issues.
7. **Routing**: link storage and channel routing and the downstream assessment.
8. **Credits in models**: add how to enter site design credits so they carry into the detention
   model.
9. **What to submit**: add model files and a filled-in settings summary.
10. **Winter hydrology**: add snowmelt, rain on snow and frozen ground, which acts almost like
    pavement, and which programs can model them. :material-snowflake:
11. **Keeping current**: add current program versions with a "last checked" date.
12. **Terms**: move definitions to the glossary with hover text.

## What the current text says

- (old text) Endorsed methods: Rational, NRCS TR-55/WinTR-55, USGS regression equations, small-storm
  methods (WQv), LID hydrology and water balance.
- (old text) Rational method up to 160 acres for planning and 60 acres for final design; Modified
  Rational up to 20 acres. These limits disagree with other chapters (open issue).
- Replaced by a current chapter: the Modified Rational method is not used for any detention design
  (3.01, 2019).
- (old text) TR-55 for drainage areas up to 2,000 acres; TR-20 above that.
- (old text) Small storms are under about 1-1.5 in; "minor" storms are 2- to 10-year; "major" storms
  are over 10-year.
- Replaced by a current chapter: overbank control is the {{ v('qp_storms_yr') }} storms held to the
  natural rate (3.01, 2019; 1.04, 2024), not "Qp5".
- 3.01 (2019): any software that runs the TR-20/TR-55 methods may be used. Subareas under 10 acres
  need a 1-minute time step (open contradiction with other time-step guidance).
- Old 2.05 (re-issued 2023) describes WinTR-55 version 1.0.08 (2004) with TP-40 (1961) rainfall;
  replaced by NOAA Atlas 14.
- Old 2.02: continuous simulation (SWMM5, HEC-HMS) is recommended for systems over
  {{ v('continuous_sim_area_sqmi') }} and regional detention.
- Old 9.06 (channel routing, re-issued 2023): WinTR-20 and HEC-HMS route flows through channel reaches with the
  Muskingum-Cunge method. The method is summarized, with corrected equations, on
  [Downstream hydrologic assessment](downstream-assessment.md#channel-routing).
- Old 9.07 names HEC-1 and TR-20, which are superseded.

## Updates needed

- Medium priority: short and conceptual, but its conflicting area limits spread into other pages.
- Set one area limit for the Rational method (open contradiction).
- Committee decisions: rainfall distribution, minimum Tc and time step (open issues).
- Explain the USGS regression equations (link StreamStats and the current Iowa USGS report) or drop
  them.
- Write the software guidance; no source text exists for it.
- Check current NRCS releases of WinTR-55 and WinTR-20 and how they load Atlas 14 depths and
  distributions (confirm with NRCS Iowa).
- Add winter hydrology and larger storms.
- Move repeated definitions (also in 2.03, 2.04 and 2.06) to the glossary.

??? info "Detailed notes for the writers"
    **Criteria mapping**

    - Rev, WQv, CPv for the {{ v('cpv_storm_return_yr') }} storm, Qp for the {{ v('qp_storms_yr') }}
      storms, Qf for the {{ v('qf_storms_yr') }} storms. The 2009 table (Table C3-S1-1) still shows
      "Qp5".
    - Link [Unified Sizing Criteria](unified-sizing-criteria.md).

    **Tools**

    - <span class="cr">"Which method?" helper: inputs are area, purpose (peak, volume or storage) and imperviousness;
      output is the method, the program and links.</span>

    **Routing**

    - Link [storage routing](../components/storage-routing.md),
      [channel routing](downstream-assessment.md#channel-routing) and the
      [downstream assessment](downstream-assessment.md), which uses the same models.

    <div class="cr" markdown>

    **Credits in models**

    - How to enter SQR curve numbers, disconnection, preserved areas, tree credits and
      volume-reduction practices in each program, so credits from the [credits](credits.md) page carry
      into the detention model.

    </div>

    **Submittals**

    - Version, settings table, subarea map, input tables, results for each design storm. Link the
      [stormwater management plan](../plans/stormwater-management-plan.md).

    **Definitions**

    - Travel time, time of concentration, hydrograph, unit hydrograph, peak discharge and runoff
      volume go to the [glossary](../reference/glossary.md).

    <span class="cr">**Winter** :material-snowflake:</span>

    - Infiltration credits do not hold when the ground is frozen; spring runoff can exceed design
      assumptions. Link [winter](../planning/principles/winter.md).
    - Event models do not represent snowmelt or frozen ground. Continuous SWMM or HEC-HMS with
      snowmelt can.

    **Rainfall**

    - Link [Iowa design rainfall](rainfall.md) (NOAA Atlas 14 now, Atlas 15 next) and
      [larger storms](../planning/principles/larger-storms.md).

    **Cleanup**

    - "Water balance" is listed as a method but covered only in
      [water balance](../components/water-balance.md).
    - Stale cross-references ("Section 2C-7", "Figure C3-S6-3").

## Related pages

- [Iowa design rainfall](rainfall.md)
- [Unified Sizing Criteria](unified-sizing-criteria.md)
- [Water quality volume and small storms](water-quality-volume.md)
- [Time of concentration](time-of-concentration.md)
- [Curve number and TR-55](curve-number-tr55.md)
- [Storage routing](../components/storage-routing.md)
- [Downstream hydrologic assessment](downstream-assessment.md)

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

??? quote "From 2.01 Overview of Stormwater Hydrology (2009 text)"

    [Open the original PDF](https://www.iowadnr.gov/media/7381/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/7381/download?inline#page=1)*

    ##### Chapter 3 - Section 1 General Information for Stormwater Hydrology

    ##### A. Introduction

    Urban stormwater hydrology includes the information and procedures for estimating flow peaks, volumes, and time distributions of stormwater runoff. The analysis of these parameters is fundamental to the design of stormwater management facilities, such as storm drainage systems for conveyance of surface runoff and structural stormwater controls for quality and quantity. In the hydrologic analysis of a development site, there are a number of variable factors that affect the nature of stormwater runoff from the site. Some of the factors that must be considered include:

    - Rainfall amount and storm distribution

    - Drainage area size, shape, and orientation

    - Ground cover and soil type

    - Slopes of terrain and stream channel(s)

    - Antecedent moisture condition

    - Storage potential (floodplains, ponds, wetlands, reservoirs, channels, etc.)

    - Watershed development potential

    - Characteristics of the local drainage system

    The typical hydrologic processes of interest in urban hydrology are related to:

    - Precipitation and losses (rainfall abstractions)

    - Determination of peak flow rate

    - Determination of total runoff volume

    - Runoff hydrograph (flow vs. time)

    - Stream channel hydrograph routing and combining of flows

    - Reservoir (storage) routing

    The practice of urban stormwater hydrology is not an exact science. While the hydrologic processes are wellunderstood, the necessary equations and boundary conditions required to solve them are often quite complex. In addition, the required data is often not available. There are a number of empirical hydrologic methods that can be used to estimate runoff characteristics for a site or drainage subbasin; the methods presented in this section have been selected to support hydrologic site analysis for the design methods and procedures included in this manual:

    - Rational method

    - NRCS Urban Hydrology for Small Watersheds (TR-55, 1986; WinTR-55, 2003)

    - US Geological Survey (USGS) regression equations

    - Small storm hydrology methods (water quality treatment volume - WQv and water quality capture volume calculations)

    - Low-impact development (LID) hydrologic methods

    - Water balance calculations

    These methods have been included since the applications are well-documented in urban stormwater hydrology design practice, and have been verified for accuracy in duplicating local hydrologic estimates for a range of design storms. The applicable design equations, nomographs, and computer programs are readily available to support the methods.

    Table C3-S1-1 lists the hydrologic methods and circumstances for their use in various analysis and design applications. Table C3-S1-2 includes some limitations on the use of several of the methods.

    1\. The Rational method is recommended for small, highly-impervious drainage areas, such as parking lots and roadways draining into inlets and gutters: a. Planning level calculations up to 160 acres. b. Detailed final design for peak runoff calculations of smaller homogeneous drainage areas of up to 60 acres. 2. The NRCS Urban Hydrology for Small Watersheds (WinTR-55) has wide application for existing and developing urban watersheds up to 2000 acres. 3. The USGS regression equations are recommended for drainage areas with characteristics within the ranges

    *[PDF page 2](https://www.iowadnr.gov/media/7381/download?inline#page=2)*

    given for the equations. The USGS equations should be used with caution when there are significant storage areas within the drainage basin, or where other drainage characteristics indicate that general regression equations might not be appropriate.

    ##### Table C3-S1-1: Applications of hydrologic methods

    *(Figure or table text: Method Rational; method; NRCS Method; USGS Equations)*

    Water  
    Quality  
    Volume  
    Water quality volume (WQv)  
    ✓  
    Channel protection volume (Cpv)  
    ✓  
    Overbank flood protection (Qp5)  
    ✓  
    ✓  
    Extreme flood protection (Qf)  
    ✓  
    ✓  
    Storage facilities  
    ✓  
    ✓  
    Outlet structures  
    ✓  
    ✓  
    Gutter flow and inlets  
    ✓  
    Storm sewer piping  
    ✓  
    ✓  
    ✓  
    Culverts  
    ✓  
    ✓  
    ✓  
    Small ditches  
    ✓  
    ✓  
    ✓  
    Open channels  
    ✓  
    ✓  
    ✓  
    Energy dissipation  
    ✓  
    ✓

    ##### Table C3-S1-2: Limitations of hydrologic methods

    Method  
    Size  
    Limitations  
    Comments

    Rational ≤160 acres

    Method can be used for estimating peak flows and the design of small site or subdivision storm sewer systems. Should not be used for storage design.

    NRCS  
    0-2000 acres  
    Method can be used for estimating peak flows and hydrographs for all  
    design applications. Can be used for low-impact development hydrologic  
    analysis.  
    USGS  
    regression  
    Method can be used for estimating peak flows for all design  
    applications.

    Water quality

    Methods used for calculating the water quality volume (WQv): (1) Simplified method, (2) NRCS CN method, (3) water quality capture volume method.

    ##### B. Definitions

    1\. Travel time (Tt) and time of concentration (Tc). Travel time is the time it takes for water to travel from one location to another in a watershed. Tt is a component of the time of concentration, Tc, which is the time for runoff to travel from the hydraulically most distant point of the watershed to a point of interest within the watershed. Tc is computed by summing all the travel times for consecutive components of the drainage conveyance system.

    2\. Infiltration. Infiltration is the process through which precipitation enters the soil surface and moves through the upper soil profile.

    3\. Depression storage. Depression storage is the natural depressions within the ground surface and landscape that collect and store rainfall runoff, either temporarily or permanently.

    4\. Interception. Interception is the storage of rainfall on foliage and other intercepting surfaces, such as vegetated pervious areas, during a rainfall event.

    5\. Rainfall excess. After interception, depression storage, and infiltration have been satisfied, rainfall excess is the remaining water available to produce runoff.

    *[PDF page 3](https://www.iowadnr.gov/media/7381/download?inline#page=3)*

    6\. Hyetograph. A hyetograph is a graph of the time distribution of rainfall over a watershed (rainfall intensity (in/hr) or volume vs. time).

    7\. Hydrograph. A hydrograph is a graph of the time distribution of runoff from a watershed.

    8\. Unit hydrograph. The hydrograph resulting from 1 inch of rainfall excess generated uniformly over the watershed, at a uniform rate, for a specified period of time. There are several types of unit hydrographs. The use of unit hydrographs to create direct runoff hydrographs is discussed in more detail in Section 2C-7. An example of the NRCS dimensionless unit hydrograph and the relationships to the other components presented above is shown in Figure C3-S1-1.

    9\. Peak discharge. The peak discharge (peak flow) is the maximum rate of flow of water passing a given point during or after a rainfall event (or snowmelt).

    10\. Runoff volume. The runoff volume represents the volume of rainfall excess generated from the watershed area. The runoff volume is often expressed in watershed-inches or acre-feet. The runoff volume for a rainfall event can also be represented by the area under the runoff portion of the hydrograph.

    Figure C3-S1-1: NRCS dimensionless curvilinear unit hydrograph and equivalent triangular hydrograph

    ##### C. Concepts

    The hydrologic concepts of interest with respect to the design of BMPs are closely related to the design objectives of the BMP. Design of BMPs can be focused on peak discharge control, volume control, water quality management, pollutant removal, groundwater recharge, thermal control, or a combination of two or more of these objectives. Each control objective has somewhat different hydrologic parameter requirements that will need to be addressed in the design of the BMP to achieve these objectives.

    The addition of water quality considerations in the design of BMPs adds a new dimension to the hydrologic considerations for traditional BMP design. Prior to the introduction of water quality considerations, hydrologic design methods were focused on flood event hydrology focused on storms typically ranging from the 2-year (bank-full), 5-year to 10-year (storm drainage conveyance storm), to the 100-year (floodplain storm). Water quality considerations require a shift from flood events to annual rainfall volumes and the associated pollutant loads. Concepts such as the rainfall frequency spectrum and small storm hydrology become important when designing for water quality. These, along with traditional concepts, are summarized below.

    1\. Large versus small storm hydrology. Traditional practice in stormwater management has focused on flood events ranging from the 2-year to the 100-year storm. The increased emphasis on addressing the quality of urban stormwater has resulted in the realization that small storms (i.e. &lt;1-1.5 inches of rainfall) dominate watershed hydrologic parameters typically associated with water quality management issues and BMP design.

    *[PDF page 4](https://www.iowadnr.gov/media/7381/download?inline#page=4)*

    These small storms are responsible for most annual urban runoff and groundwater recharge. Likewise, with the exception of eroded sediment, they are responsible for most pollutant wash-off from urban surfaces. Therefore, the small storms are of most concern for the stormwater management objectives of ground water recharge, water quality resource protection, and thermal impacts control. Medium storms, defined as storms with a return frequency of 6 months to 2 years, are the dominant storms that determine the size and shape of the receiving streams. These storms are critical in the design of BMPs that protect stream channels from accelerated erosion and degradation. For example, the problem with traditional detention BMPs is not the BMPs themselves, but the design guidance for BMP outlet flow control that usually does not take into account the geomorphologic character of the receiving stream.

    The larger, more infrequent storms have traditionally been used for the design of stormwater conveyance facilities such as storm sewers and detention basins for peak discharge control; to prevent local overbank flooding on urban streams and flooding of structures located in the floodplains of stream channels. These storms have a return frequency of 2-100 years. For traditional urban drainage design, the 2-10-year storm events are termed “minor storms,” and those with a recurrence interval &gt;10 years are called “major storms.” In this case, minor storms should not be confused with the concept of small storm hydrologic events as described above. Although the larger storms may contain significant pollutant loads for a single runoff event, the contribution to the annual average pollutant load is really quite small due to the infrequency of occurrence. In addition, longer periods of recovery are available to receiving waters between larger storm events.

    Most rainfall events are much smaller than the design storms used for urban drainage models. In any given area, most frequently recurrent rainfall events are small (less than 1 inch of daily rainfall). Additional details and procedures are included in Chapter 3 - Section 2 Rainfall and Runoff Analysis.

    A detailed discussion of small storm hydrology is presented in Chapter 3 - Section 6 Small Storm Hydrology.

    2\. Rainfall frequency spectrum. A rainfall frequency spectrum (RFS), defined as the distribution of all rainfall events (see example in Figure C3-S6-3), is a useful tool placing in perspective many of the relevant hydrologic parameters. Represented in this distribution is the rainfall volume from all storm events ranging from the smallest, most frequent events in any given year; to the largest, most extreme events, such as the 100-year frequency event, over a long duration.

    The RFS consists of classes of frequencies, often broken down by return period ranges. Four principal classes are typically targeted for control by stormwater management practices. The two smallest, or most frequent, classes are often referred to as water quality storms, for which the control objectives are groundwater recharge, pollutant load reduction, and to some extent, control of channel-erosion-producing events. The two larger, or less frequent, classes are typically referred to as quantity storms, for which the control objectives are channel erosion control, overbank control, and flood control.

    The runoff volume is the most important hydrologic variable for water quality protection and design because water quality is a function of the capture and treatment of the mass load of pollutants. The runoff peak rate is the most important hydrologic variable for drainage system design and flooding analysis. Water quality facilities are designed to treat a specified quantity or volume of runoff for the full duration of a storm event, as opposed to accommodating only an instantaneous peak at the most severe portion of a storm event. To design effective BMPs and evaluate water quality impacts in urban watersheds, it is necessary to predict the following hydrologic processes:

    - Amount and distribution of rainfall volume

    - Amount of rainfall that contributes to runoff volume, i.e., rainfall volume minus abstractions

    ##### D. Methods of runoff estimation

    The Rational method (Chapter 3 - Section 4 Rational Method) or approved alternatives may be used in both the minor and major storm runoff computations for relatively uniform basins in land use and topography, which generally have less than 160 acres (The American Society of Civil Engineers Water Environment Federation, “Design and Construction of

    *[PDF page 5](https://www.iowadnr.gov/media/7381/download?inline#page=5)*

    Urban Stormwater Management Systems,” 1992 edition, states that the Rational method is not recommended for drainage areas much larger than 100-200 acres).

    The averaging of the significantly different land uses through the runoff coefficient of the Rational method should be minimized where possible. For basins that have multiple changes in land use and topography, or are larger than 160 acres, or both; the design storm runoff should be analyzed by other methods such as unit hydrographs or computer applications. These basins should be broken down into subbasins of like uniformity and routing methods applied to determine peak runoff at specified points. For drainage areas less than 160 acres and when routing is needed, the Modified Rational method is an acceptable method for drainage areas up to 20 acres.

    If the Rational method is not used, TR-55, Urban Hydrology for Small Watersheds (NRCS) (Chapter 3 - Section 5 NRCS TR- 55 Methodology), may be used for drainage areas up to 2000 acres. For areas larger than 2000 acres, TR-20 or an approved alternative may be used. When computer programs are used for design calculation, it is important to understand the assumptions and limits for the maximum and minimum drainage area or other limits before it is selected.

<!-- ORIGINAL-TEXT:END -->
