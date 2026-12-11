# Runoff hydrographs

!!! info "Retired page"
    Retired from the menu on 2026-12-10. The unit hydrograph concepts now live on [Choosing a hydrology method and software](../../hydrology/index.md#how-models-build-a-hydrograph). The hand methods are not carried forward. Kept here for the committee's review; it can be restored.
    See [Structure changes](../../review/structure-changes.md).

A hydrograph shows how runoff rises and falls during a storm. Detention, channel protection and
downstream checks all need hydrographs, not only a peak flow. Understanding the unit hydrograph
behind the NRCS method helps designers set up models correctly and reviewers check them.

!!! warning "Not yet updated"
    This section still relies on the old text (2.06; re-issued 2023 without content changes). The
    proposed outline below shows what the updated section will cover. Where the old text conflicts
    with a current chapter, the current chapter governs. Use NOAA Atlas 14 depths, not the Bulletin
    71 values the old text names.

## Proposed outline

1. **What a hydrograph is**: plain-language concepts, with an interactive hyetograph-to-hydrograph
   animation.
2. **The unit hydrograph**: one inch of excess rain, scaled and added up for each time step.
3. **The NRCS unit hydrograph**: the dimensionless and triangular forms, and the peak rate factor.
4. **Time step**: why it matters, and the required values.
5. **Use software**: WinTR-20, HEC-HMS, SWMM or equivalent; hand methods are retired.
6. **Routing**: links to channel and storage routing.
7. **Snowmelt**: snowmelt and rain-on-snow hydrographs are longer and larger in volume, and when a
   continuous or snowmelt model is warranted.

## What the current text says

- (old text) Unit hydrograph peak \( q_p = 484\,A\,Q / t_p \) (A in square miles), with
  \( t_p = 0.6\,T_c + D/2 \), about 2/3 Tc; D = 0.133 Tc; so \( q_p = 726\,A\,Q / T_c \).
- Peak rate factor {{ v('peak_rate_factor') }} for Iowa (proposed; the old text gives a range of
  300-600).
- (old text) The ratio of unit duration to time to peak should be 0.2-0.25.
- Time step: {{ v('time_step_small_min') }} for subareas under 10 acres, {{ v('time_step_large_min') }}
  otherwise (see [modeling software](../../hydrology/index.md#values-in-use)).
- Replaced by a current chapter: design depths from Bulletin 71; NOAA Atlas 14 is adopted.

## Main updates needed

- Low-medium priority: mostly obsolete hand methods that can be cut.
- Delete the TR-55 tabular method as design guidance (NRCS retired the manual tables) and archive the
  worksheets and the Hickory Hills example.
- Move routing to [channel routing](../components/channel-routing.md) and
  [storage routing](../../components/storage-routing.md).
- Redraw the figures (about 2,100 image fragments).
- Fix equation and text errors (superseded on conversion).

??? info "Detailed notes for the writers"
    **Old tabular method** (to be archived)

    - Recommended for manual multi-subarea work, limited to travel time of 3 hr or less, Tc of 2 hr or
      less, and subarea ratios under 5.
    - Example: "Hickory Hills", Dallas County, peak 965 cfs at hour 13.

    **Errors** (superseded on conversion)

    - Triangular unit hydrograph time base "3/8" of time to peak (should be 8/3); a missing "+" in the
      runoff equation; "=" for "+" in the lagged hydrograph; wrong column header, table and figure
      numbers; "Type 11" for Type II.
    - The running header wrongly reads "C3-S6 Small Storm Hydrology" after the first page.
    - Cross-references to old routing and detention sections.

    <div class="cr" markdown>

    **Tools**

    - Hyetograph-to-hydrograph animation for teaching.

    </div>

    <span class="cr">**Winter** :material-snowflake:</span>

    - Note when a continuous or snowmelt model is warranted; link
      [winter](../../planning/principles/winter.md).

## Related pages

- [Curve number and TR-55](../../hydrology/curve-number-tr55.md)
- [Choosing a hydrology method and software](../../hydrology/index.md)
- [Storage routing](../../components/storage-routing.md)
- [Channel routing](../components/channel-routing.md)
- [Time of concentration](../../hydrology/time-of-concentration.md)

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

??? quote "From 2.06 Runoff Hydrograph Determination (2009 text)"

    [Open the original PDF](https://www.iowadnr.gov/media/7390/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/7390/download?inline#page=1)*

    ##### Chapter 3 - Section 7 Runoff Hydrograph Determination

    ##### A. Introduction

    The runoff discharge hydrograph is a graph of discharge rate versus time, where the discharge is in units of volume/time (i.e., ft3/sec, acre-ft/day). The runoff hydrograph can also be expressed as might be defined for a stage-discharge relationship for a stream channel of floodway (i.e., the discharge rating curve for a channel cross section). The shape of the storm hydrograph is related to the rainfall hyetograph (intensity vs. time) and the combined effects of the storage in the watershed or channel. The watershed and channel storage effects smooth out much of the variation evident in the storm hyetograph. The runoff hydrograph increases in magnitude shortly after the start of the rainfall event and reaches a peak after the maximum rainfall intensity has occurred.

    For the design of storm sewers and culverts, the required pipe or culvert diameter is typically based on based on conveyance capacity for the peak discharge, and a hydrograph is not typically used for the analysis. As a watershed becomes more urbanized, the impact of more impervious area, decreased potential for infiltration, and loss of natural depression storage will change the response to rainfall and thus the shape (peak and time base) of the resulting runoff hydrograph. When routing runoff through a stream reach or where detention storage will be used, an inflow (upstream) hydrograph must be determined.

    ##### B. Unit hydrographs

    The unit hydrograph is defined as the hydrograph of direct runoff that results from 1 inch of excess rainfall generated uniformly over the watershed at a constant rate during a specified time. A T-hour (or T-minute) hydrograph is the hydrograph resulting from a storm with a continuous rainfall excess of 1 inch over the duration to T-hours (or Tminutes). Another common unit hydrograph used in urban hydrology is the dimensionless unit hydrograph. The ordinates of the dimensionless unit hydrograph are expressed as ratios of the peak discharge (q/qp) and the time axis (abscissa) is given as ratios of the time to the time to peak (t/tp), where qp is the discharge rate at the time to peak, tp.

    In hydrograph analysis, the storm hyetograph (rainfall input function) is converted to the direct runoff hydrograph (output) in common design practice using a unit hydrograph (transfer function). In an event-based model such as the NRCS method (WinTR-55 and WinTR-20), the rainfall hyetograph for the design rainfall event is based on the CN method and the application of the NRCS 24-hour rainfall distribution (Chapter 3 - Section 2 Rainfall and Runoff Analysis). The NRCS dimensionless unit hydrograph (1985) is frequently used in practice, is well-documented, and is recommended for design of BMPs included in this manual. In development of the method, a large number of actual watersheds were evaluated and then made dimensionless by dividing all discharge ordinates by the peak discharge and the time values by the time to peak. An average of these dimensionless unit hydrographs (UH) was computed. The time-base of the dimensionless UH is approximately five times the time to peak, and approximately ⅜ of the total volume occurred before the time to peak. The inflection point on the recession limb occurs at about 1.7 times the time to peak, and the hydrograph has a curvilinear shape. The curvilinear hydrograph can be approximated by a triangular UH with similar characteristics. The average dimensionless curvilinear UH and triangular UH are illustrated in Figure C3-S7-1. While the time base of the triangular UH is only ⅜ of the time to peak (5 for the dimensionless UH), the area under the rising limb of both UH’s is the same (37.5%). The discharge ratios for the NRCS dimensionless UH are given in Table C3-S7-1.

    *[PDF page 2](https://www.iowadnr.gov/media/7390/download?inline#page=2)*

    Figure C3-S7-1: Relationship of storm, unit, and direct runoff hydrographs

    Source: McCuen, 1989

    ##### Figure C3-S7-2: NRCS dimensionless unit hydrograph

    Source: NRCS, 1985

    *[PDF page 3](https://www.iowadnr.gov/media/7390/download?inline#page=3)*

    ##### Table C3-S7-1: Ratios for the NRCS dimensionless UH and mass curve

    *(Figure or table text: Time ratios; Discharge ratios; t/tp; q/qp)*

    Mass curve  
    ratios Qa/Q  
    0  
    0.000  
    0.000  
    0.1  
    0.030  
    0.001  
    0.2  
    0.100  
    0.006  
    0.3  
    0.190  
    0.012  
    0.4  
    0.310  
    0.035  
    0.5  
    0.470  
    0.065  
    0.6  
    0.660  
    0.107  
    0.7  
    0.820  
    0.163  
    0.8  
    0.930  
    0.228  
    0.9  
    0.990  
    0.300  
    1.0  
    1.000  
    0.375  
    1.1  
    0.990  
    0.450  
    1.2  
    0.930  
    0.522  
    1.3  
    0.860  
    0.589  
    1.4  
    0.780  
    0.650  
    1.5  
    0.680  
    0.700  
    1.6  
    0.560  
    0.751  
    1.7  
    0.460  
    0.790  
    1.8  
    0.390  
    0.822  
    1.9  
    0.330  
    0.849  
    2.0  
    0.280  
    0.871  
    2.2  
    0.207  
    0.908  
    2.4  
    0.147  
    0.934  
    2.6  
    0.107  
    0.953  
    2.8  
    0.077  
    0.967  
    3.0  
    0.055  
    0.977  
    3.2  
    0.040  
    0.984  
    3.4  
    0.029  
    0.989  
    3.6  
    0.021  
    0.993  
    3.8  
    0.015  
    0.995  
    4.0  
    0.011  
    0.997  
    4.5  
    0.005  
    0.999  
    5.0  
    0.000  
    1.000  
    Source: NRCS, 1985  
    The area under a hydrograph equals the volume of direct runoff (Q), which for a UH is 1 inch. The runoff volume is  
    related to the geometry of the triangular UH by:

    *[PDF page 4](https://www.iowadnr.gov/media/7390/download?inline#page=4)*

    ##### Equation C3-S7-1

    𝑄= 1 2 ⁄ 𝑞𝑝(𝑡𝑝+ 𝑡𝑟)

    Where: tp and tr = time to peak and recession time, respectively qp = peak discharge

    (Note that in the definition of the unit hydrograph, the time of concentration is defined as the time from beginning of excess rainfall to the inflection point on the recession limb of the hydrograph.)

    The term for qp then becomes:

    \]

    𝑞𝑝= 𝑄

    𝑡𝑝  
    ⁄  
    \[  
    2

    *(Figure or table text: 1 + 𝑡𝑟 𝑡𝑝; and; Equation C3-S7-2; 𝑞𝑝= 𝐾𝑄; 𝑡𝑝)*

    (K replaces term in brackets)

    For units of qp in ft3/sec, tp in hours, and Q in inches, it is necessary to divide qp by the area, A, in mi2 and multiply the righthand side of Equation C3-S7-2 by the constant 645.3; since tr = 1.67 tp, the following equation for qp is:

    ##### Equation C3-S7-3

    𝑄𝑝= 484𝐴𝑄

    𝑡𝑝

    The constant 484, or peak rate constant, defines a unit hydrograph with ⅜ of its area under the rising limb. As the watershed slope becomes very steep (mountainous), the constant in Equation C3-S7-2 can approach a value of ~600. For flat, swampy areas, the constant may decrease to a value ~300. For applications in Iowa, use of the constant 484 is recommended unless specific watershed runoff data indicates a different value is warranted. The default dimensionless UH in WinTR-55 uses a value of 484; however, there is an option in WinTR-55 for a custom UH defined by the designer or the jurisdiction.

    The time to peak in Equation C3-S7-3 can be expressed in terms of the duration of unit rainfall excess and the time of concentration. In Figure C3-S7-2:

    *(Figure or table text: Equation C3-S7-4; 𝑇𝑐+ 𝐷= 1.7𝑡𝑝 and:; Equation C3-S7-5; 𝐷; 2 + 0.6𝑇𝑐= 𝑡𝑝; then:; 𝐷= 0.133𝑡𝑐 and:)*

    *[PDF page 5](https://www.iowadnr.gov/media/7390/download?inline#page=5)*

    ##### Equation C3-S7-6

    𝑡𝑝= 𝐷

    2 + 0.6𝑇𝑐= 2 3 ⁄ 𝑇𝑐

    Expressing Equation C3-S7-3 in terms of Tc instead of tp gives:

    ##### Equation C3-S7-7

    𝑞𝑝= 726𝐴𝑄

    𝑇𝑐

    ##### Example 1:

    Determine the triangular UH for a 240-acre watershed that has been developed into residential land use with ¼-acre parcels. The post-developed CN is 80 for the predominantly HSG-C soils. The estimated Tc is 1.12 hours. For 1 inch of rainfall excess, Equation C3-S7-7 provides a discharge of:

    𝑞𝑝=  
    726(240𝑎𝑐)(1𝑖𝑛)  
    (640 𝑎𝑐𝑚𝑖2  
    ⁄  
    )(1.12ℎ𝑟) = 243 𝑓𝑡3 𝑠𝑒𝑐  
    ⁄

    The time to peak is:

    𝑡𝑝= 2 3 ⁄ 𝑇𝑐= 0.75ℎ𝑟

    and the time base of the UH is:

    𝑡𝑏= 8 3 ⁄ 𝑡𝑝= 2ℎ𝑟

    The resulting triangular UH is shown in Figure C3-S7-3.

    ##### Figure C3-S7-3: Triangular UH for Example 1

    The NRCS curvilinear UH can be determined for the Example 1 using the values in Table C3-S7-2. The curvilinear UH will be approximated for selected values of t/tp; the WinTR-55 and WinTR-20 computer programs use all of the values shown in Table C3-S7-1. For selected values of t/tp, the curvilinear UH is computed in Table C3-S7-2 and shown in Figure C3-S7- 4.

    *[PDF page 6](https://www.iowadnr.gov/media/7390/download?inline#page=6)*

    ##### Table C3-S7-2: Calculation of NRCS dimensionless UH for Example 1

    t/tp  
    q/qp  
    t (hr)  
    q (ft3/sec)

    0.0  
    0.000  
    0.000  
    0.0  
    0.2  
    0.100  
    0.150  
    24.3  
    0.4  
    0.310  
    0.300  
    75.3  
    0.6  
    0.660  
    0.450  
    160.4  
    0.8  
    0.930  
    0.600  
    226.0  
    1.0  
    1.000  
    0.750  
    243.0  
    1.2  
    0.930  
    0.900  
    226.0  
    1.4  
    0.780  
    1.050  
    189.5  
    1.6  
    0.560  
    1.200  
    136.1  
    1.8  
    0.390  
    1.350  
    94.8  
    2.0  
    0.280  
    1.500  
    68.0  
    2.2  
    0.207  
    1.650  
    50.3  
    2.4  
    0.147  
    1.800  
    35.7  
    2.6  
    0.107  
    1.950  
    26.0  
    2.8  
    0.077  
    2.100  
    18.7  
    3.0  
    0.055  
    2.250  
    13.4  
    3.4  
    0.029  
    2.550  
    7.0  
    3.8  
    0.015  
    2.850  
    3.6  
    4.0  
    0.011  
    3.000  
    4.5  
    0.005  
    3.375  
    1.2  
    5.0  
    0.000  
    3.750  
    0.0

    ##### Figure C3-S7-4: NRCS curvilinear UH for Example 1

    Although the triangular and curvilinear hydrographs have the same qp and tp, the time bases are different and the portion of the curvilinear hydrograph near the peak is higher than that of the triangular hydrograph. Both the triangular and curvilinear hydrographs can be considered D-hour, with D computed by Equation C3-S7-5:

    𝐷= 0.133𝑇𝑐= 0.149ℎ𝑟= 9𝑚𝑖𝑛

    The unit hydrograph would be reported on an interval of 0.15 hours (9 min) and all computations performed at that

    *[PDF page 7](https://www.iowadnr.gov/media/7390/download?inline#page=7)*

    interval. The time step, d, for the UH would be 9 min for this example (0.15 hr) - the ratio of d/tp should be in the range of 0.2-0.25. WinTR-55 and WinTR-20 allow computation down to 0.1 hr.

    The procedures above can be performed manually using an Excel spreadsheet for preparation of the unit hydrograph table, as well as the graphical form of the unit hydrograph. The computations in WinTR-55 are completed using the TR- 20 model using the NRCS 24-hour Type II rainfall distribution and the standard NRCS dimensionless UH as described above. Upon completion of the WinTR-55 analysis, the final runoff hydrograph data is accessed in WinTR-55 under the TR-20 report menu.

    ##### C. Application of the unit hydrograph method

    To complete the total direct runoff hydrograph (DRH) for a specified storm event (i.e. 10-year, 24-hour duration) the hyetograph for the design rainfall frequency and duration is computed using the NRCS Type II rainfall distribution, then used with the unit hydrograph to prepare the final total runoff hydrograph for the specified storm event for the watershed. This process in which the design storm hyetograph is combined with the transfer function (dimensionless UH) is called convolution.

    1\. The standardized NRCS Type II storm, 24-hour storm distribution is selected.

    2\. The design storm depth is determined from the Iowa rainfall tables (Bulletin 71), based on the return period being modeled. Combined with the rainfall distribution, this specifies the cumulative rainfall depth at all times during the storm.

    3\. The unit hydrograph has a linear relationship. Two important assumptions are: a. The base time of the direct runoff hydrograph resulting from a rainfall excess of a given duration is constant

    regardless of the amount of the rainfall excess. b. The ordinates of the direct runoff hydrograph resulting from a rainfall excess of a given duration are directly

    proportional to the total amount of rainfall excess.

    4\. Based on the time of concentration, the storm is divided into bursts of equal duration. For each burst, the NRCS runoff equation and the average curve number are used to determine the portion of that burst that will appear as runoff. The duration can be calculated from the Tc or the tp as indicted above. By definition, a rainfall excess with duration of 2 hours and a constant intensity of ½ in/hr will produce a direct runoff hydrograph (DRH) that is equivalent to UH2. With the linearity principle of the UH method, a rainfall excess with a duration of 2 hours and a constant intensity of ¾ in/hr will produce a DRH = 1.5UH2. The coefficient 1.5 in front of UH2 is equal to the depth of rainfall excess in inches (¾ in/hr for 2 hrs = 1.5 in). A rainfall excess with a duration of 3 hours and constant intensity of ⅔ in/hr will produce a DRH = 2UH3.

    5\. The NRCS UH, in conjunction with the time of concentration, is used to determine how the runoff from a single burst is distributed over time. The first burst of rainfall excess of duration D is multiplied by the ordinates of the unit hydrograph (UH), the UH is then translated a time length of D, and the next burst of rainfall excess by the UH. The principle of superposition is used to determine the DRH resulting from the composite rainfall excess hyetographs. After the UH has been translated for all bursts of rainfall excess of duration D, the results of the multiplications are summed for each time interval. The process of multiplication, translation, and addition is the means of deriving a design runoff hydrograph from the rainfall excess and UH. The result is a complete runoff hydrograph for a single burst. The individual hydrographs are added together for all bursts in the storm, yielding the complete runoff hydrograph for the storm.

    Example: A rainfall excess with constant intensity of 1 in/hr for the first 2 hours and a constant intensity of ¾ in for the next 2 hours. The depth rainfall produces during the first 2 hours is (1 in/hr)(2 hr) = 2 inches. The direct runoff is expressed as 2UH2. The depth of rainfall excess for the second 2-hour period (burst) is (¾ in/hr)(2 hr) = 1.5 inches, and will result in a direct runoff of 1.5UH2. However, since the second burst of rainfall excess is delayed 2 hours with respect to time zero, the resulting direct runoff is also delayed. The composite direct runoff resulting from the composite rainfall excess is:

    𝐷𝑅𝐻= 2𝑈𝐻2 + 2ℎ𝑜𝑢𝑟𝑠 𝑙𝑎𝑔𝑔𝑒𝑑 1.5𝑈𝐻2

    Example: The ordinates of a 3-hour unit hydrograph, UH3, for a watershed are listed in column 2 of Table C3-S7-3. The

    *[PDF page 8](https://www.iowadnr.gov/media/7390/download?inline#page=8)*

    rainfall hyetograph is summarized in Figure C3-S7-6.

    1\. Determine the depth of the rainfall excess produced during the first, second, and third 3-hour periods (3 bursts at 3-hour duration). For the first time interval (0-3 hours), the depth is (⅙ in/hr)(3 hrs) = 0.5 inch. For the second time interval (3-6 hours) the depth is (3/6 in/hr)(3 hr) = 1.5 inches. Between hours 6 to 9, the depth is (2/6 in/hr)(3 hr) = 1 inch.

    𝐷𝑅𝐻= 0.5𝑈𝐻3 + 3ℎ𝑜𝑢𝑟 𝑙𝑎𝑔𝑔𝑒𝑑 1.5𝑈𝐻3 = 6ℎ𝑜𝑢𝑟𝑠 𝑙𝑎𝑔𝑔𝑒𝑑 1.0𝑈𝐻3

    2\. Summary calculations are in Table C3-S7-3. The values for the UH3 are in Column 2. Column 3 is determined by multiplying column 2 by 0.5 inch. Column 4 is determined by multiplying column 2 by 1.5 in. The values in column 5 are determined by lagging the entries of column 4 by 3 hours. Column 6 is obtained by lagging the entries of column 2 (1 UH3) by 6 hours. The final ordinate values for the DRH in Column 7 are the sum of Columns 3, 5, and 6.

    *(Figure or table text: Table C3-S7-3: Example UH to DRH translation; (1); (7) DRH; t (hrs))*

    (2)

    ##### UH3

    (cfs/in)

    (3) 0.5UH3 (cfs)

    (4) 1.5UH3 (cfs)

    (cfs)

    (5)  
    3-hrs Lagged  
    1.5UH3  
    (cfs)

    (6)  
    6-hrs Lagged  
    1.5UH3  
    (cfs)

    0  
    0  
    0.0  
    0.0  
    0.0  
    0.0  
    0.0

    1  
    40  
    20.0  
    60.0  
    0.0  
    0.0  
    20.0

    2  
    80  
    40.0  
    120.0  
    0.0  
    0.0  
    40.0

    3  
    120  
    60.0  
    180.0  
    0.0  
    0.0  
    60.0

    4  
    160  
    80.0  
    240.0  
    60.0  
    0.0  
    140.0

    5  
    200  
    100.0  
    300.0  
    120.0  
    0.0  
    220.0

    6  
    175  
    87.5  
    262.5  
    180.0  
    0.0  
    267.5

    7  
    150  
    75.0  
    225.0  
    240.0  
    40.0  
    355.0

    8  
    125  
    62.5  
    187.5  
    300.0  
    80.0  
    442.5

    9  
    100  
    50.0  
    150.0  
    262.5  
    120.0  
    432.5

    10  
    75  
    37.5  
    112.5  
    225.0  
    160.0  
    422.5

    11  
    50  
    25.0  
    75.0  
    187.5  
    200.0  
    412.5

    12  
    25  
    12.5  
    37.5  
    150.0  
    175.0  
    337.5

    13  
    0  
    0.0  
    0.0  
    112.5  
    150.0  
    262.5

    14  
    0  
    0.0  
    0.0  
    75.0  
    125.0  
    200.0

    15  
    0  
    0.0  
    0.0  
    37.5  
    100.0  
    137.5

    16  
    0  
    0.0  
    0.0  
    0.0  
    75.0  
    75.0

    17  
    0  
    0.0  
    0.0  
    0.0  
    50.0  
    50.0

    18  
    0  
    0.0  
    0.0  
    0.0  
    25.0  
    25.0

    ##### Figure C3-S7-5: Rainfall excess hyetograph for UH/DRH example

    *[PDF page 9](https://www.iowadnr.gov/media/7390/download?inline#page=9)*

    For the NRCS dimensionless hydrograph developed in Figure C3-S7-5, and a Tc of 1.12 hours, the burst duration is 9 minutes, so a 24-hour storm will consist of 160 bursts. If each burst involves a unit hydrograph of 30 coordinates, then 4800 coordinates must be summed to produce the composite hydrograph. While the computations can be completed using a spreadsheet model, a manual convolution can be somewhat time-consuming.

    When using the WinTR-55 model, the full runoff hydrograph convolution is calculated using the TR-20 computations as described above, and the hyetograph for each storm frequency is automatically generated using the standard NRCS 24hour rainfall distribution. A manual shortcut method of hydrograph generation was derived by the NRCS. This simplified tabular method is summarized as follows, and is described in full detail in Technical Release 55 (TR-55). A summary of the NRCS Tabular method follows.

    ##### D. Watershed routing (hydrograph determination)

    Watershed routing is used when the watershed basin has multiple sub-basins and it is desired to add hydrographs together from each of the sub-basins to determine the combined hydrograph at critical points. Common critical points are at control conveyance structures where an inflow hydrograph is required to route the discharges through structures. The most common structure where an inflow hydrograph is required is a stormwater detention basin (Chapter 3 - Section 10 Channel and Storage (Reservoir) Routing for detention basin storage routing procedures). The WinTR-55 model will calculate the full runoff hydrograph for a single watershed or a watershed with up to 10 sub-areas, and complete the watershed routing to provide a complete runoff hydrograph at the watershed outlet or point of design. The NRCS tabular hydrograph method described below is recommended for the manual determination of peak discharge and routing of hydrographs for watersheds with multiple sub-areas.

    ##### E. Tabular hydrograph method

    The TR-55 tabular hydrograph method is used for computing discharges from rural and urban areas, using the time of concentration (Tc) and travel time (Tt) from a sub-area as inputs. The NRCS TR-55 methodology can determine peak flows from areas of up to 5.5 square miles (2000 acres), provide a hydrograph for times of concentration of up to 2 hours, and estimate the required storage for a specified outflow. The tabular method can develop partial composite flood hydrographs at any point in a watershed by dividing the watershed into homogeneous sub-areas. In this manner, the method can estimate runoff from non-homogeneous watersheds. The method is especially applicable for estimating the effects of land use change in a portion of a watershed. It can also be used to estimate the effects of proposed structures.

    1\. Use of the tabular hydrograph method. The tabular hydrograph method is based upon a series of unit discharge hydrographs that were developed by the NRCS in the late 1970s. The tabular data was developed by computing hydrographs for 1 square mile of drainage area for selected Tc’s and routing them through stream reaches with the range of Tt’s indicated. The Modified Att-Kin method for reach routing, formulated by NRCS in the late 1970s, was used to compute the tabular hydrographs. A CN of 75 and rainfall amounts generating appropriate Ia/P ratios were used. The resulting runoff estimate was used to convert the hydrographs into cubic feet per second per square mile per inch of runoff (csm/in). The full set of tabular data for the Type II rainfall distribution consists of 10 individual tables for the entire range of Tc, Tt, and Ia/P values. Figure C3-S7-6 is the tabular data for Type II rainfall distribution, Tc = 0.75 hour, travel times of 11.0 to 26.0 hrs, and Ia/P ratios of 0.1, 0.3, and 0.5. The full set of tables can be obtained at: http://www.nrcs.usda.gov/wps/portal/nrcs/detailfull/national/water/?cid=stelprdb1042901; the tabular data is contained in Chapter 5, of the 1986 TR-55 (version 2.31) user manual.

    a. The input data needed to develop a flood hydrograph include:

    1\) 24-hour rainfall (in)

    2\) Appropriate rainfall distribution (I, IA, II, or III)

    3\) Curve Number (CN)

    4\) Time of Concentration, Tc (hr)

    5\) Travel Time, Tt (hr)

    6\) Drainage area, Am (mi2)

    *[PDF page 10](https://www.iowadnr.gov/media/7390/download?inline#page=10)*

    b. The process for developing a hydrograph using the tabular method is described below. The results of each

    step are recorded in Worksheet 1 in order to develop a summary of basic watershed data by subarea. The steps are as follows:

    1\) Subdivide the watershed into areas that are relatively homogeneous and have convenient routing reaches. Enter the name of each subarea in the first column.

    2\) Determine the drainage areas of each subarea in square miles and enter the values in the Drainage Area, Am column.

    3\) Calculate the time of concentration (Tc) for each reach in hours. (Chapter 3 - Section 3 Time of Concentration). Enter the values for each subarea in the Tc column.

    4\) Determine the travel time (Tt) for each reach in hours. (Chapter 3 - Section 3 Time of Concentration). Record the values in the Tt column.

    5\) Record the downstream reaches through which the runoff from each upstream area flows in the column labeled “Downstream Sub-area Names.”

    6\) Calculate the cumulative travel times, through each downstream reach, for each sub-area to the point of interest and enter the result in the ΣTt column.

    7\) Determine the 24-hour rainfall depth (P) for the desired storm event (Chapter 3 - Section 2 Rainfall and Runoff Analysis). Enter the value in column P.

    8\) Determine a weighted curve number (CN) for each subarea and enter in column “CN.”

    9\) Calculate the total runoff (Q) in inches, for each sub-area, computed from CN and rainfall (P) utilizing the NRCS runoff equation:

    ##### Equation C3-S7-8

    𝑄= (𝑃−0.2𝑆)2

    𝑃0.8𝑆

    Where:  
    Q = Runoff (in)  
    P = Rainfall (in)  
    S = Potential maximum retention after runoff begins (in)  
    and:

    ##### Equation C3-S7-9

    𝑆= (1000

    𝐶𝑁) −10

    10\) Multiply columns Am and Q to determine the total volume of runoff for each subarea. Enter results in column AmQ.

    11\) Determine the initial abstraction (Ia). The initial abstraction is all losses before runoff begins. It includes water retained in surface depressions, water intercepted by vegetation, evaporation, and infiltration. Ia is highly variable, but generally is correlated with soil and cover parameters. Through studies, Ia was found to correlate with the Curve Number as indicated in Table C3-S7-2.

    12\) Calculate Ia/P for each subarea and enter in the last column. If the ratio for the rainfall distribution of interest is outside the range shown in Figure C3-S7-6, use the limiting value.

    13\) Now that the drainage basin’s sub-area properties have been summarized in Worksheet 1, a composite flood hydrograph may be determined utilizing Worksheet 2 and the appropriate values from Figure C3- S7-6.

    14\) An assumption in development of the tabular hydrographs is that all discharges for a stream reach flow at the same velocity. By this assumption, the sub-area flood hydrographs may be routed separately and added at the reference point.

    15\) Compute the hydrograph coordinates for Worksheet 2 for the selected total reach travel times using the appropriate tabular data sheet for the sub-area Tc and Ia/P. The actual Ia/P values can be rounded to the closest value in the tables (0.1, 0.3, 0.5), or one may use interpolation. The flow at any time is:

    *[PDF page 11](https://www.iowadnr.gov/media/7390/download?inline#page=11)*

    ##### Equation C3-S7-10

    𝑞= 𝑞𝑡𝐴𝑚𝑄

    Where: q = hydrograph coordinate (ft3/s) at hydrograph time, t qt = tabular hydrograph unit discharge from Figure C3-S7-6 (csm/in) Am = drainage area of individual subarea (mi2) Q = runoff (in)

    Since the timing of peak discharge changes with Tc and Tt, interpolation of peak discharge for Tc and Tt values is not recommended. Interpolation may result in an estimate of peak discharge that would be invalid because it would be lower than either of the hydrographs. Therefore, round the actual values of Tc and Tt to values presented in the tabular data (Figure C3-S7-6). Perform this rounding so that the sum of the selected table values is close to the sum of actual Tc and Tt. An acceptable procedure is to select the results of one of three rounding operations:

    - Round Tc and Tt separately to the nearest table value and sum

    - Round Tc down and Tt up to nearest table value and sum

    - Round Tc up and Tt down to nearest table value and sum.

    Transfer the necessary information for each subarea from Worksheet 1 over to Worksheet 2 (Tc, ΣTt, Ia/P, and AmQ). Enter a consecutive series of hydrograph times from Figure C2-S7-7. Review the unit discharges in the tables for the various combinations of Tc and Tt, and make a rough estimate of when the peak flow for the composite section will occur. This value should be in the middle of the time range entered in the worksheet.

    16\) For each subarea and hydrograph time, identify the table of hydrograph data (i.e. Figure C3-S7-6) for the appropriate values of Tc, Tt, and Ia/P, and find the corresponding unit discharge in csm/in. Multiply this value by the value shown in the AmQ column, and record the result in the worksheet as the discharge for that sub-area at the selected hydrograph time. Repeat this process for each hydrograph time and subarea. Upon completion, sum each of the time columns to obtain the composite hydrograph at the outlet.

    17\) Review the values for the composite hydrograph. Ensure that the values rise, reach a maximum, and then begin to fall to ensure that the time range selected includes the peak discharge.

    2\. Tabular method limitations. The tabular method is used to determine peak flows and hydrographs within a watershed. However, its accuracy decreases as the complexity of the watershed increases. If you want to compare present and developed conditions of a watershed, use the same procedure for estimating Tc for both conditions. Use the NRCS WinTR-55 (Chapter 3 - Section 5 NRCS TR-55 Methodology) or the WinTR-20 program models instead of the tabular method, if any of the following conditions applies:

    - Tt is greater than 3 hours (largest Tt in tabular hydrograph data)

    - Tc is greater than 2 hours (largest Tt in tabular hydrograph data)

    - Drainage areas of individual subareas differ by a factor of 5 or more

    - The entire composite flood hydrograph or entire runoff volume is required for detailed flood routings. The hydrograph based on extrapolation (tabular method) is only an approximation of the entire hydrograph. Use the full WinTR-55 or WinTR-20 hydrograph routing for determining inflow hydrograph for detention storage routing design.

    - The time of peak discharge must be more accurate than that obtained through the tabular method.

    The composite flood hydrograph should be compared with actual stream gage data where possible. The instantaneous peak flow value from the composite flood hydrograph can be compared with data from USGS curves of peak flow versus drainage area.

    *[PDF page 12](https://www.iowadnr.gov/media/7390/download?inline#page=12)*

    Table C3-S7-4: Ia values for runoff curve numbers  
    Curve  
    number  
    Ia  
    Curve  
    number  
    Ia  
    Curve  
    number  
    Ia  
    Curve  
    number  
    Ia

    40  
    3.000  
    55  
    1.636  
    70  
    0.857  
    85  
    0.353  
    41  
    2.878  
    56  
    1.571  
    71  
    0.817  
    86  
    0.326  
    42  
    2.762  
    57  
    1.509  
    72  
    0.778  
    87  
    0.299  
    43  
    2.651  
    58  
    1.448  
    73  
    0.740  
    88  
    0.273  
    44  
    2.545  
    59  
    1.390  
    74  
    0.703  
    89  
    0.247  
    45  
    2.444  
    60  
    1.333  
    75  
    0.667  
    90  
    0.222  
    46  
    2.348  
    61  
    1.279  
    76  
    0.632  
    91  
    0.198  
    47  
    2.255  
    62  
    1.226  
    77  
    0.597  
    92  
    0.174  
    48  
    2.167  
    63  
    1.175  
    78  
    0.564  
    93  
    0.151  
    49  
    2.082  
    64  
    1.125  
    79  
    0.532  
    94  
    0.128  
    50  
    2.000  
    65  
    1.077  
    80  
    0.500  
    95  
    0.105  
    51  
    1.922  
    66  
    1.030  
    81  
    0.469  
    96  
    0.083  
    52  
    1.846  
    67  
    0.985  
    82  
    0.439  
    97  
    0.062  
    53  
    1.774  
    68  
    0.941  
    83  
    0.410  
    98  
    0.041  
    54  
    1.704  
    69  
    0.899  
    84  
    0.381  
    Source: TR-55: Urban Hydrology for Small Watersheds, USDA/NRCS

    *[PDF page 13](https://www.iowadnr.gov/media/7390/download?inline#page=13)*

    ##### Worksheet 1: Subarea Properties

    Source: TR-55: Urban Hydrology for Small Watersheds, USDA/NRCS

    *[PDF page 14](https://www.iowadnr.gov/media/7390/download?inline#page=14)*

    ##### Worksheet 2: Composite Hydrograph Development

    Source: TR-55: Urban Hydrology for Small Watersheds, USDA/NRCS

    *[PDF page 15](https://www.iowadnr.gov/media/7390/download?inline#page=15)*

    Figure C3-S7-6: Tabular hydrograph discharge for Tc =0.75 hr and rainfall distribution Type II

    Source: NRCS TR-55 Urban Hydrology for Small Watersheds, Version 2.31, 1986

    *[PDF page 16](https://www.iowadnr.gov/media/7390/download?inline#page=16)*

    ##### F. Design example

    ##### Watershed Hydrograph Routing

    A new residential development, Hickory Hills, is proposed being proposed for a rural site in Dallas County, IA. A map of the local watershed in shown in Figure C3-S7-7 with the development site located in subareas 5, 6, and 7.

    ##### Figure C3-S7-7: Watershed sub-areas for tabular hydrograph Example

    Source: Adapted from NRCS TR-55, 1986, version 2.31 user manual, Chapter 5

    Compute the peak discharge for the watershed outlet for the developed condition. The basic subarea data for the watershed is entered into Worksheet 2, and is shown in Worksheet 3. The subarea data for Tc, the summation of travel time to the outlet for each subarea, and Ia/P values, and the AmQ values have been transferred over to Worksheet 2 shown in Worksheet 4.

    Entry of the hydrograph discharge values in Worksheet 2 is determined as follows:

    1\. For subarea 6 and using the tabular data in Figure C3-S7-6 for Tc = 0.75 hr, Tt of 0, and Ia/P value of 0.1 (rounded up).

    2\. The unit peak discharge is 424 csm/in and occurs at the hydrograph time (t) of 12.6 hour. The unit peak discharge is multiplied times the AmQ value for subarea 6 to complete the calculation of the runoff discharge in ft3/sec for this time. The final computed value is 411 ft3/sec. The remaining hydrograph values for subarea 6 for the other hydrograph times are completed. In this example, the same data sheet can be used for subarea 4 which has a Tc of 0.75 hour. However, for this subarea, the travel time is 1.5 hour; the hydrograph peak for subarea 4 is 207 ft3/sec, and occurs at time 14 hours. (For the hydrograph data for the remaining subareas is obtained from the additional tabular data sheets for rainfall distribution Type 11 and additional Tc’s). The values in this example are extracted from those sheets to provide a complete routing for this example.

    3\. The individual discharges are summed for each hydrograph time to give the final composite runoff hydrograph for the watershed. The total peak discharge at the outlet is 965 ft3/sec, and occurs at 13 hours.

<!-- ORIGINAL-TEXT:END -->
