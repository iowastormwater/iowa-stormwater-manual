# Water balance

A water balance checks whether a wet pond, a stormwater wetland or a cistern will hold enough water
through dry months. It adds up what comes in (rain, runoff, baseflow) and what goes out (infiltration,
evaporation, plant use, overflow, and for cisterns, water use) month by month. This page is for
designers of permanent-pool practices and harvesting systems.

!!! warning "Not yet updated"
    This section still relies on the 2009-era text (9.05, old Chapter 3 Section 13, re-issued 2023).
    The outline below lists what the updated section should cover. Until it is written, use the
    original text below or the original PDF with care. Where it conflicts with a current chapter, the
    current chapter governs. Rainwater harvesting has its own current daily simulation in
    [Rainwater harvesting](../reuse/rainwater-harvesting.md) (6.03, 2025).

## What the updated section should cover

### When a water balance is needed

- [Wet ponds](../detention/wet-ponds.md) and [stormwater wetlands](../detention/wetlands.md) (to keep
  the permanent pool and planting zones wet); cisterns ([Rainwater harvesting](../reuse/rainwater-harvesting.md));
  any practice with a liner question.

### The method

- KEEP the basic equation \( \Delta V = (P + R + B_f) - (I + E + E_t + O) \) and each term, in plain words.
- UPDATE runoff: use Rv from the [WQv](../hydrology/water-quality-volume.md) page
  (Rv = {{ v('rv_intercept', 'value') }} + {{ v('rv_slope', 'value') }} x I) and fix the reversed
  definition ("ratio of rainfall to runoff").
- KEEP infiltration by Darcy's law with a gradient of 1.0 for bottoms and 0.5 for sides steeper than
  4:1; link [Site evaluation](../infiltration/site-evaluation.md) for rates.
- ADD: a design condition (for example a dry year or a 1-in-10 drought) and an acceptable drawdown
  tied to wetland planting zones. *(proposed addition; committee to set)*
- ADD: one method shared with harvesting, where demand replaces evapotranspiration.
- :material-snowflake: **Winter:** ice cover stops evaporation; frozen soils stop infiltration;
  snowmelt is a large spring inflow; a pool lowered in fall for ice should still protect plants.
  *(proposed addition)*

### Data

- Iowa monthly precipitation and lake evaporation from current sources (Iowa Environmental Mesonet;
  NOAA NCEI), with working links. Note that Iowa pan evaporation data cover May to September only.

### Example and tool

- An Iowa worked example (monthly, average and dry year) and a monthly water balance calculator
  (drainage area, Rv or curve number, pool stage-storage, soil or liner, station). See [Tools](../tools/index.md).

## What the current text says

- A water balance should be done for wet ponds and constructed wetlands; a rigorous balance is
  beyond the scope of the manual (old text).
- Change in pool volume = inflows (rain, runoff, baseflow) minus outflows (infiltration,
  evaporation, evapotranspiration, overflow) (old text).
- Runoff Q = 0.9 x P x Rv; the 0.9 accounts for the 8-9% of storms under 0.1 in that make no runoff;
  WinTR-55 can be used instead (old text).
- Infiltration I = A x Kh x Gh, with Gh = 1.0 for bottoms and 0.5 for sides steeper than about 4:1 (old text).
- Monthly evaporation for Iowa from pan data (May-September); wetland evapotranspiration is poorly
  documented; overflow ignored for average conditions (old text).

## Updates needed

- Fix the reversed Rv definition; define Q/P; "two other methods have been proposed" but one is given.
- Update links (Mesonet climodat path changed; "National Climatic Data Center" is now NCEI; a likely
  dead Iowa agriculture climatology link) and the old "Chapter 5" reference (now
  [Site evaluation](../infiltration/site-evaluation.md)).
- Gaps: no example, no design condition, no drawdown target, no winter, no climate variability.

## Related pages

- [Wet ponds](../detention/wet-ponds.md) and [Stormwater wetlands](../detention/wetlands.md)
- [Rainwater harvesting](../reuse/rainwater-harvesting.md)
- [Rainfall](../hydrology/rainfall.md)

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

??? quote "From 9.05 Water Balance Calculations (2009 text)"

    [Open the original PDF](https://www.iowadnr.gov/media/7394/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/7394/download?inline#page=1)*

    ##### Chapter 3 - Section 13 Water Balance Calculations

    ##### A. Introduction

    Water balance calculations help determine if a drainage area is large enough or if it has the right characteristics to support a permanent pool of water during average or extreme conditions. A water balance calculation should be completed for wet detention basins (stormwater ponds) and constructed stormwater wetland design. The details of a rigorous water balance are beyond the scope of this manual. However, a simplified procedure is described to provide an estimate of permanent pool viability and point to the need for more rigorous analysis. Water balance can also be used to help establish planting zones in a wetland design.

    ##### B. Basic equations

    Water balance is defined as the change in volume of the permanent pool resulting from the total Inflow, minus the total outflow (actual or potential):

    ##### Equation C3-S13-1

    ∆𝑉= ∑𝐼𝑛𝑓𝑙𝑜𝑤−∑𝑂𝑢𝑡𝑓𝑙𝑜𝑤

    Where: ∆V = change in the permanent pool (ac-ft) ∑ Inflow = sum of all inflows over a period of time ∑ Outflow = sum of all outflow over a period time, including losses to infiltration and evaporation

    The inflows consist of rainfall (P), runoff (R), and baseflow (Bf) into the pond. The outflows consist of infiltration (I), evaporation (E), evapotranspiration (Et), and surface overflow (O) out of the pond or wetland. These changes are reflected in Equation C3-S13-2:

    ##### Equation C3-S13-2

    ∆𝑉= \[𝑃+ 𝑅+ 𝐵𝑓\] −\[𝐼+ 𝐸+ 𝐸𝑡+ 𝑂\]

    1\. Rainfall (P). Monthly values are commonly used for calculation of values over a season. Rainfall is the direct amount falling on the surface of the pond for the time period being studied. Historical monthly rainfall totals are available for most all locations in Iowa in various formats for a number of gauge stations across Iowa and summary data can be accessed at http://mesonet.agron.iastate.edu/climodat/index.phtml. Hourly (TD3240) and 15 minute (TD3260) rainfall data are available from the National Climate Data Center at http://www.ncdc.noaa.gov/cdo- web/search for the NWS Coop recording gauge stations in Iowa. The office of the State of Iowa climatologist is another source of monthly rainfall and other climate data (i.e. temperature, evaporation, etc.) http://www.iowaagriculture.gov/climatology.asp.

    2\. Runoff (R). Runoff is equivalent to the rainfall for the period times the efficiency of the watershed, which is equal to the ratio of runoff to rainfall. In lieu of gauge information, Q/P can be estimated one of several ways. The best method would be to perform long-term simulation modeling using rainfall records and a watershed model. Two other methods have been proposed.

    The ratio of runoff to rainfall volume for a particular storm can be determined using Equation C3-S13-3. It is assumed that if the average storm that produces runoff has a similar ratio, then the Rv value can serve as the ratio of rainfall to runoff. Not all storms produce runoff in an urban setting.

    Typical initial losses (often called initial abstractions) are normally taken between 0.1 and 0.2 inches. For Iowa, about 8-9% of all storms in a year are less than 0.1 inches. Thus, a factor of 0.9 can be applied to the calculated Rv value to account for storms that produce no runoff. Equation C3-S13-3 reflects this approach. Total runoff volume is then simply the product of runoff depth (Q) times the drainage area to the pond.

    Page 149 September 2023

    *[PDF page 2](https://www.iowadnr.gov/media/7394/download?inline#page=2)*

    Iowa Storm Water Management Manual C3-S13 - Water Balance Calculations

    ##### Equation C3-S13-3

    𝑄= 0.9𝑃𝑅𝑣

    Where: P = precipitation (in) Q = runoff volume (in) Rv = volumetric runoff coefficient for the watershed

    The WinTR-55 program can be used to model a range of storms using the CN method to predict the individual storm runoff. These values can be plotted by rainfall depth and applied to monthly rainfall to create a monthly runoff model.

    Most stormwater ponds and wetlands have little, if any, baseflow, as they are rarely placed across perennial streams. If so placed, baseflow must be estimated from observation or through theoretical estimates. Methods of estimation and baseflow separation can be found in most hydrology textbooks.

    3\. Infiltration (I). Infiltration is a very complex subject and cannot be covered in detail here. More detailed information is included in Chapter 5, including data on nominal infiltration rates and soil water capacity. The amount of infiltration depends on soils, water table depth, rock layers, surface disturbance, the presence or absence of a liner in the pond, and other factors. The infiltration rate is governed by the Darcy equation as:

    ##### Equation C3-S13-4

    𝐼= 𝐴𝐾ℎ𝐺ℎ

    Where: I = infiltration (ac-ft/day) A = cross-sectional area through which the water infiltrates (ac) Kh = saturated hydraulic conductivity or infiltration rate (ft/day) Gh = hydraulic gradient = pressure head/distance

    Gh can be set equal to 1.0 for pond bottoms and 0.5 for pond sides steeper than about 4:1. Infiltration rate can be established through testing, though not always accurately.

    4\. Evaporation (E). Evaporation is from an open lake water surface. Evaporation rates are dependent on differences in vapor pressure, which in turn depend on temperature, wind, atmospheric pressure, water purity, and shape and depth of the pond. It is estimated or measured in a number of ways, which can be found in most hydrology textbooks. Monthly evaporation data for Iowa is available from the National Climate Data Center (NCDC) at http://www.ncdc.noaa.gov/cdo-web/search. In Iowa, evaporation data is reported as monthly averages for May through September, and as 10-day averages for the last days of April and first days of October. Evaporation data is not recorded between October 11 and April 20, due to sub- freezing weather conditions.

    5\. Evapotranspiration (Et). Evapotranspiration consists of the combination of evaporation and transpiration by plants. The estimation of Et for crops in Iowa is well-documented and has become standard practice. However, for wetlands, the estimating methods are not documented, nor are there consistent studies to assist the designer in estimating the demand wetland plants would put on water volumes. Estimating Et only becomes important when wetlands are being designed, and emergent vegetation covers a significant portion of the pond surface. In these cases, conservative estimates of lake evaporation should be compared to crop-based Et estimates, and a decision made. Crop-based Et estimates can be obtained from typical hydrology textbooks or from the websites mentioned above. The climate website at Iowa State University in the Department of Agronomy can provide additional information: http://mesonet.agron.iastate.edu/climodat/index.phtml.

    6\. Overflow (O). Overflow is considered as excess runoff. In water balance design, overflow is either not considered, since the concern is for average values of precipitation; or is considered lost for all volumes above the maximum pond storage. Obviously, for long-term simulations of rainfall runoff, large storms would play an important part in pond design.

    Page 150 September 2023

<!-- ORIGINAL-TEXT:END -->
