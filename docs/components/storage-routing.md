# Storage routing

Routing hydrographs through storage for final detention design.

!!! info "This page is an outline"
    The full text is in the original source linked in the box above. This page will be converted
    and streamlined in a later phase.

<!-- ORIGINAL-TEXT:START (generated; do not edit by hand) -->

## Original text (unedited)

!!! warning "Unedited text from the original manual"
    This is the text of the original section, pulled in automatically so reviewers can see where
    the content lands in the new structure. It has **not** been edited, checked or reorganized, and
    it may contain extraction errors. Tables, equations and figures do not convert well, and some
    table values and figure labels are left out on purpose (only text confirmed visible on the page
    is kept). Use the **PDF page** links to see the original page. Numbers here are not linked to the
    [design values register](../reference/design-values.md), and contradictions in this text are
    tracked in the [contradictions register](../reference/contradictions.md).

### From 9.03 Storage Routing for Final Detention Design (2019)

[Open the original PDF](https://www.iowadnr.gov/media/7371/download?inline)

*[PDF page 1](https://www.iowadnr.gov/media/7371/download?inline#page=1)*

#### iowa storm water

#### management manual

#### 9.03	 Storage Routing for

#### Final Design

*[PDF page 2](https://www.iowadnr.gov/media/7371/download?inline#page=2): table of contents, not imported.*

*[PDF page 3](https://www.iowadnr.gov/media/7371/download?inline#page=3)*

Section 9.01 reviews the need for stormwater detention and the types of best management practices (BMPs) that meet those goals.

Section 9.02 reviews methods to develop initial estimates of detention storage needed to provide desired rate reductions. Those methods can be used to start the design process with a better idea of how much area will be required to meet project goals. This can be done before valuable design time is spent developing site-specific grading and utility plans.

This section is dedicated to the methods to be used during creation of more detailed design plans. These methods validate the preliminary storage volume estimates and determine the actual performance of the proposed stormwater detention facility.

Stormwater detention is a rate-based standard. That is, compliance is demonstrated by showing the post-project release rate is below a maximum value established to meet project requirements.

Methods to determine allowable release rates are described in Section 2.05, 3.02 and 9.02.

*[PDF page 4](https://www.iowadnr.gov/media/7371/download?inline#page=4)*

#### 9.03-2	USE OF MODELING SOFTWARE

Given the variety of available software packages capable of performing calculations consistent with the TR-55 methodology, it is assumed that designers will rarely use techniques to manually develop runoff hydrographs in the methods described. This section is intended to review the required inputs and assumptions that typical software packages use.

#### B. MODEL TYPES

Designers are not limited to use of Win-TR55 or any specific software package. Any software running the TR-20 or TR-55 calculations may be used. Many newer software packages have incorporated options that facilitate the design process and provide output reports in formats that are easier to read. The designer should be familiar with the basis of such calculations, which are described in detail in Sections 9.03-4 and 9.04.

#### C. INPUT PARAMETERS

To properly size a detention practice, it is critical that the characteristics of the watershed that are input into the model reflect real-world conditions as closely as possible. Prior to this step, the designer should prepare a map of the watershed to define the various parameters that will need to be input into the model.  ESSENTIAL

Watershed size: Perhaps the most basic parameter, defining the areas of land draining to each practice or conveyance to be studied.

Curve Number: The curve number is the parameter that determines the portion of rainfall that is converted to runoff from a given landscape. To define this number, site soils and land cover need to be defined for the watershed area being reviewed.

a. Hydrologic Soil Group (HSG): A measure of soil types ranging from A (lowest runoff potential) to D (highest runoff potential). These parameters can be determined from soil maps prepared by the USDA for any county, or through use of the NRCS Web Soil Survey website.

Selection of Curve Numbers is discussed in greater detail in Section 2.05.

b. Land Cover: The guidance manual for NRCS TR-55 (as well as the related section of ISWMM) includes curve numbers for various land cover types, based on HSG. The curve numbers for these land uses depend on assumptions of impervious cover and the condition of open spaces within those land uses. For this reason, curve numbers should not be selected based on land type. They should be determined for each subarea based on the current (and/or future) impervious cover and the condition of the open spaces within the given area (depth of topsoil and/or soil quality restoration). The conditions used for this analysis should be based on the fully developed condition of the area the BMP is intended to serve. If the exact future impervious cover is not known for a given area, the designer should use an assumed value and provide supporting evidence for such assumptions.  ESSENTIAL

*[PDF page 5](https://www.iowadnr.gov/media/7371/download?inline#page=5)*

Calculation of Tc is discussed in greater detail in Section 2.03.

Time of concentration (Tc): This parameter is a measure of the shape and length of the watershed. It defines the time expected for runoff to pass from the most hydraulically distant point in a given subarea to the outfall point of that area. Calculation of time of concentration should be done with great care. Underestimation of Tc can lead to a higher expected flow rate. If a shorter Tc is used in calculating the natural or existing flows (often used to determine the allowable release rate from a practice), this could result in allowing water out of the practice too quickly. If a longer Tc is used, the peak flow rates might be underestimated, resulting in undersizing of detention storage or conveyance structures.

Time step for modeling: Models will compute flow rates and volumes for each time step as defined by the user. In smaller watersheds (&lt; 10 acres), a shorter interval is important, as the true peak flow rate might be missed if a longer step interval is used. Under most conditions, a calculation time step interval of 1 minute is preferred. For practices with watersheds greater than 10 acres in size, a time interval of 2 minutes may be used.  ESSENTIAL

Always 484 for central Iowa Figure 9.03-2-1: An example of a watershed data entry screen for a stormwater modeling software program.

Source: Hydraflow Hydrographs Extension

Stage vs. storage relationship of the detention area: Most software programs include a table to enter these properties. At specific elevations, the area available for temporary water storage is defined. This is most typically done in increments of 0.5 or 1.0 foot of elevation change. This information needs to be entered starting at the lowest elevation used for temporary storage. For a dry or dry ED basin, this would be the elevation of the lowest surface inlet. For wet ponds or stormwater wetlands, this would be the normal water surface elevation (permanent pool). Grading plans or contour maps are used to gather the data for this stage vs. storage relationship.

*[PDF page 6](https://www.iowadnr.gov/media/7371/download?inline#page=6)*

Storage is calculated by finding the average

area that would be inundated between two intervals of depth and multiplying that value

by that interval of depth

100-year high-water level

Permanent pool elevation

Figure 9.03-2-2: An illustration of how temporary detention storage is calculated for a wet detention pond.

Figure 9.03-2-3: An example of a stage-storage data entry screen for a stormwater modeling software program.

Source: Hydraflow Hydrographs Extension

Stage vs. discharge relationship of the outfall structure: This information is used in the routing calculations to determine the expected release rate as water levels within the practice change during a storm event. These outflow rates are typically computed by software. In more unique cases, the outfall rates may need to be computed manually or using a spreadsheet program and then input into a model.

The methods, formulas and  
parameters used to predict outflow  
rates through given types of control  
devices is discussed in greater  
detail in Section 9.04.

The designer needs to input this information carefully to ensure that the model most accurately reflects the intent of the designer. Some key advisory points related to using software programs in multi-stage design:

a. Orifices/culverts: Typically software packages provide a space to input a number of orifice or pipe controls. The designer should refer to a given software package’s user manual for specific guidance and understanding of the assumptions made by the program. Often, these packages use “Culvert A” as the primary pipe spillway out of the detention basin. This is most typically the orifice, pipe or culvert that flow must pass through when passing out of the multi-stage control devices and leaving the practice. Other culverts or orifices can be specified that control flow upstream of Culvert A. Such controls are considered to be operating

*[PDF page 7](https://www.iowadnr.gov/media/7371/download?inline#page=7)*

as “multi-stage” by the program. In such cases, “Yes” should be selected as the multi-stage option in this arrangement. Any control that conveys flow that will bypass Culvert A should have “No” selected in the multi-stage option. (This applies to both culverts and weir design options).

Figure 9.03-2-4: An example of outlet data entry screen for a stormwater modeling software program.

Source: Hydraflow Hydrographs Extension

Figure 9.03-2-5: An example of a pond data and stage-discharge graph generated by a stormwater modeling software program.

*(Figure or table text: Source: Hydraflow Hydrographs Extension; Stage-storage; relationships; Outfall design; configuration; Stage-discharge; relationships)*

*[PDF page 8](https://www.iowadnr.gov/media/7371/download?inline#page=8)*

The designer must input the correct size, shape and elevation information for each orifice or culvert, along with any required coefficients or constants.

b. Weirs/auxiliary spillways: Software packages usually provide a space to input parameters for weir controls as well. Some weirs might be the top edges of an inlet structure whose outlet is Culvert A. These weirs are most often rectangular or V-notch weirs. Auxiliary spillways usually modeled as broad-crested weirs and usually will bypass Culvert A (hence, “No” should be selected as the multi-stage option).

Figure 9.03-2-6: An example of a multi-stage outlet used for flow control at a wet detention pond.

##### Higher stage(s)

Larger storm outlet Typical configuration(s):

*(Figure or table text: weirs, pipes, orifices; Secondary inlet Hickenbottom, perforated; pipe or inlet Pipe entry w/bar grate; Pond edge protection; Flowline 3-4’ below; (as applicable); permanent pool)*

##### Primary spillway

Largest storm control Typical configuration(s):

Pipe or box conduit

##### Water level control structure

Stoplogs used to sustain pool level

##### Wqv, cpv storm outlet

Typical configuration(s):

##### Optional orifice plate

Rate control when larger primary spillway is needed

*(Figure or table text: small diameter pipe; to reduce outfall velocity; Multi-stage outlet structure; Pre-cast or cast in-place)*

##### Optional threaded cap

When cpv orifice size needs to be less than 4”. When used, opening should be drilled in center of cap.

Make sure upstream inlet or grate openings are less

(position in slope when possible for aesthetics)

than cpv orifice diameter

Watershed routing path: The designer must input the way that subareas are added or routed to the detention practice. All areas that will drain through the detention area should be added together. In some cases, channel reaches need to be input into the model to simulate the time it takes for flow from an upstream area to pass through a downstream area. Once added, the total inflow hydrograph is selected as the input flow to be routed through the correct basin.

*[PDF page 9](https://www.iowadnr.gov/media/7371/download?inline#page=9)*

#### D. MODEL OUTPUTS

Most software programs will provide output in tabular or graphical form. Graphical output is most useful for reviewing inflow/outflow vs. highwater elevation vs. time relationships for key storm events to understand the expected operation of the detention basin. Other summary data such as runoff volumes and peak flow rates from different subwatershed areas is often presented in tabular form.

This output information should be presented to the local jurisdictional review authority along with the stormwater management plan (as described within Section 3.01). Details of the information to be provided, related to stormwater detention design is included in Section 9.03-3.

Figure 9.03-2-7: An example of inflow-outflow hydrographs generated by a stormwater modeling software program.

Source: Hydraflow Hydrographs Extension

*[PDF page 10](https://www.iowadnr.gov/media/7371/download?inline#page=10)*

##### Hydrograph Summary Report

Hydraflow Hydrographs Extension for Autodesk® Civil 3D® 2019 by Autodesk, Inc. v2020

Hyd.  
Hydrograph  
Peak  
Time  
Time to  
Hyd.  
Inflow  
Total  
Hydrograph  
No.  
flow  
Peak  
volume  
hyd(s)  
strge used  
Description  
(min)  
(min)  
(cuft)  
(ft)  
(cuft)

SCS Runoff  
5.339  
33,932  
\------  
\------  
\------  
1 (commercial, pre-settle)

SCS Runoff  
4.659  
27,921  
\------  
\------  
\------  
2  (commercial, pre-settle)

SCS Runoff  
6.678  
46,272  
\------  
\------  
\------  
3 (multifamily, pre-settle)

SCS Runoff  
9.604  
77,119  
\------  
\------  
\------  
4 (single family, pre-settle)

SCS Runoff  
8.051  
61,944  
\------  
\------  
\------  
5 (single family, pre-settle)

Combine  
33.30  
247,189  
1, 2, 3,  
4, 5,  
\------  
\------  
Pre-settle

SCS Runoff  
28.11  
87,939  
\------  
\------  
\------  
1 (commercial, eg)

SCS Runoff  
24.00  
71,132  
\------  
\------  
\------  
2  (commercial, eg

SCS Runoff  
36.76  
121,069  
\------  
\------  
\------  
3 (multifamily, eg)

SCS Runoff  
53.89  
201,422  
\------  
\------  
\------  
4 (single family, eg)

SCS Runoff  
44.78  
159,888  
\------  
\------  
\------  
5 (single family, eg)

Combine  
183.58  
641,449  
9, 10, 11,  
12, 13,  
\------  
\------  
existing (row crop ag)

SCS Runoff  
59.83  
136,074  
\------  
\------  
\------  
1 (commercial, prop)

SCS Runoff  
48.95  
111,334  
\------  
\------  
\------  
2  (commercial, prop)

SCS Runoff  
58.87  
150,567  
\------  
\------  
\------  
3 (multifamily, prop)

SCS Runoff  
54.21  
179,998  
\------  
\------  
\------  
4 (single family, prop)

SCS Runoff  
45.27  
142,627  
\------  
\------  
\------  
5 (single family, prop)

Combine  
239.38  
720,598  
17, 18, 19,  
20, 21,  
\------  
\------  
proposed conditions

Estimate\_Storage.gpw Return Period: 10 Year Monday, 07 / 29 / 2019

Figure 9.03-2-8: An example of summary pages generated by a stormwater modeling software program.

Source: Hydraflow Hydrographs Extension

*[PDF page 11](https://www.iowadnr.gov/media/7371/download?inline#page=11)*

#### 9.03-3	DOCUMENTATION FOR REVIEW

The basis of design for a given stormwater detention BMP should be included in a Stormwater Management Plan (SWMP) prepared for local jurisdictional review (and other agencies with project interest). The following information should be highlighted within the narrative section of that report, and details incorporated into its appendices.  ESSENTIAL

For more information about each item and what should be included in the SWMP narrative or appendices, refer to Section 1.05.

Subwatershed properties (or Land Use Calculations) in tabular form identifying the soil type, impervious cover and land uses in each subwatershed area (for both existing and post-developed conditions). This should include properties for off-site, upstream watershed areas (SWMP, Appendix A).

Details of calculation of curve numbers (or other rainfall loss parameters) as the basis of their selection consistent with preferred design assumptions listed within Section 2.05. Include software input/ output, spreadsheets or other calculations used in an appendix to the Stormwater Management Plan (SWMP, Appendix A).

Details of calculations of time of concentration, consistent with preferred design assumptions. Include software input/output, spreadsheets or other calculations used for Tc in an appendix to the Stormwater Management Plan (SWMP, Appendix A or C).

Include calculations of Recharge Volume (Rev) and Water Quality Volume (WQv) as applicable (SWMP, Appendix B).

Rainfall depths for reviewed storms (WQv, 1-, 5-, 10-, 25-, 50- and 100-year events) consistent with prescribed values for the site location. Use values for the appropriate region of the state as listed within Section 2.02. Models for 24-hour storms should indicate that a Type-II rainfall distribution was used (SWMP, Appendix C).

Provide documentation of model inputs and outputs (SWMP, Appendix C). This should include the following information, for natural, existing and post-developed conditions:

a. A summary of volumes and peak rates of flow for all events listed in item #5 above. These summaries should include this information for each watershed area that feeds into the detention area(s) and the routing output of flows leaving each basin.

b. Watershed model input documenting the following for each subwatershed area for each condition:

i. Watershed area (in acres)

ii. Curve number

iii. Time of concentration (in minutes)

What is included with the SWMP  
should demonstrate the “chain of  
information” for model inputs and  
outputs that shows that confirms  
the assumed watershed properties  
were input into the model and that  
the actual output from the model  
matches the values reported in the  
SWMP.

c. Graphical versions of the inflow hydrographs for the 1-, 5-, 10- and 100-year storm event should be provided. For other events modeled, a tabular summary of volumes and peak flow rates listed in item #6a above is sufficient detail for review.

*[PDF page 12](https://www.iowadnr.gov/media/7371/download?inline#page=12)*

d. For each detention practice, document stormwater detention area properties, including the following:

i.

##### BMP characteristics (pond, wetland, basin, etc.):

01\.	 Stage-storage volume relationship of the BMP area. No less than 1-foot intervals. More frequent intervals may be required for some BMP types (refer to applicable ISWMM section).

02\.	 Stage-discharge relationship of BMP outlet. Calculations should identify all stages of outflow design (riser pipe, orifice, weir, discharge pipe, overflow spillway, etc.) and include characteristics of each (elevation, size, etc.) that match plan dimensions.

- Calculations should include either detailed calculations of flow through each outlet stage, or graphical representation of stage-discharge relationship from calculation output from the software package used.

- The calculations should note whether the flow from a given stage is routed through the primary spillway (multi-stage) or a secondary overflow.

03\.	 Weir and/or orifice coefficients that account for energy loss (resistance to flow).

04\.	 Include information related to sub-items 01 though 03 above for assumptions about existing stormwater management facilities that are expected to have flow passing through the proposed site or practice(s).

05\.	 If performing routing calculations manually or via spreadsheet tools, refer to Section 9.04. Methods, assumptions and calculations used in routing should be consistent with these sections, except as amended by local jurisdictions.

ii. Target allowable peak discharge from the reservoir (for each event to be considered).

iii. Routing output results:

01\.	 Outflow hydrograph from routing output identifying flow rate (in cfs) versus time, the peak flow rate, time of occurrence of peak flow in relation to the rainfall event. For analyses involving the 1-, 10- and 100-year events identified in this report, provide a numeric or graphic representation of the entire outlet hydrograph through the duration of the storm event.

02\.	 A graph of storage volume or elevation versus time for the 1-, 10- and 100-year &#123;design&#125; events. Review drawdown for extended detention of small storms (minimum 24-hour drawdown after storm event, maximum 72-hour drawdown).

03\.	 Identify maximum storage volume and water surface elevation for each event reviewed.

04\.	 For each event, calculate the maximum storage volume in watershed-inches (equivalent depth of water over the area served by the basin) and as a percentage of total runoff (maximum storage volume divided by total runoff volume).

Equation 9.03-3-1

*[PDF page 13](https://www.iowadnr.gov/media/7371/download?inline#page=13)*

Drainage maps identifying watershed (and subwatersheds) areas. Flow paths and land uses for both natural, existing and post-development conditions should be identified. Clearly identify drainage boundaries, areas and flowpaths on the drainage maps. Label subwatershed areas clearly with numbers or letters that correspond to identification of subareas. This naming system should be reflected in other calculations and data so that the design assumptions are easily reviewed (SWMP, Appendix E).

Soil maps or geotechnical reports supporting selection of hydrologic soil group (HSG) categories (A through D). The NRCS Web Soil Survey website is the preferred source for initial soil information. This site starts by site selection at the state and county level, then allows you to focus down to an individual site area. The specific site boundary can be selected, allowing the user to navigate through a variety of soils information.

Older county soil maps and other sources of information may not be updated as frequently as the NRCS Web Soil Survey website:

websoilsurvey.nrcs.usda.gov

Where soils are listed as “urban” assume:

The soil map data is based on general assumptions of soil properties based on local observations. If soil borings are completed during the design process, the geotechnical report should be used to address whether the soil types listed on the Web Soil Survey site are accurate for a given site. This information should be used to adjust the HSG groups used for final design, as appropriate. In addition, geotechnical reports may be needed to support design of pond liner elements.

For models with multiple subareas, where hydrographs are to be combined with or routed through downstream areas or basins, provide a flow chart, schematic plan or map that identifies how separate hydrographs have been routed or combined. This will help clarify how models were built to route flows from various areas through proposed management practices.

HSG B soil for natural  
HSG D soil for developed  
\-OR-  
Conduct geotechnical explorations  
to classify soil types based on soil  
samples collected from the site.

### From Old Ch 3 Sec 10 Channel and Reservoir Routing (2009 text)

[Open the original PDF](https://www.iowadnr.gov/media/7392/download?inline)

*[PDF page 1](https://www.iowadnr.gov/media/7392/download?inline#page=1)*

##### Chapter 3 - Section 10 Channel and Storage (Reservoir) Routing

##### A. Introduction

Flood routing is the process of calculating the passage of the runoff hydrograph through a conveyance system. If the system is a channel, the flood routing is called a channel (stream flow) routing. If the system is a reservoir, the terms storage routing or reservoir routing are applied.

##### B. Channel routing

Channel flow elements in urban watersheds include gutters, ditches, swales, and sewers. During a rainfall event, unsteady flow will occur in these conveyance elements. Channel routing is the term applied to methods of accounting for the effects of channel storage on the runoff hydrograph as the hydrograph moves through the channel reach. The input and output functions for the channel routing procedure consists of the runoff hydrographs for upstream and downstream sections of a channel. These two functions are related by a channel routing procedure used to translate and attenuate the upstream runoff hydrograph into a downstream hydrograph. The routing procedure has two components - the routing method and the physical channel characteristics of the stream reach. The channel characteristics (slope, roughness, cross section, vegetation, etc.) can generally be quantified from visual and engineering surveys so the routing method becomes the primary design tool. Where existing measured hydrograph data exists for a channel reach, the coefficients for the routing function can be determined. However, for most design situations, the measured hydrograph data is not available. In this case, the upstream hydrograph is synthesized using methods discussed in Chapter 3 - Section 7 Runoff Hydrograph Determination, and the resulting downstream runoff hydrograph is computed. Two general approaches are used for solving the unsteady flow problem in channels - hydrologic and hydraulic. The hydrologic approach is based on the storage concept while the hydraulic approach uses principles of mass and momentum conservation. The Muskingum method is used for the hydrologic approach, while the kinematic wave method is used for the hydraulic transformation. The Muskingum method and the related Muskingum-Cunge modification are presented in this manual as the preferred methods for channel routing.

1\. Muskingum method. For the Muskingum routing, the hydrologic storage equation for a channel reach is:

𝐼−𝑂= 𝑑𝑆

𝑑𝑡~ ∆𝑆

∆𝑡

I and O are the inflow and outflow rates respectively during the incremental time, ∆t S is volume of water in storage in the channel reach

For the hydrographs shown in Figure C3-S10-1, the continuity equation can be expressed in terms of the inflow (upstream) and outflow (downstream) at two times, t1 and t2, separated by the time increment ∆t = t2-t1.

The numerical form of the routing equation is expressed in Equation C3-S10-1:

𝑆2 −𝑆1

∆𝑡  
\= 1 2  
⁄ (𝐼2 + 𝐼2) −1 2  
⁄ (𝑂1 + 𝑂2)

Assuming the inflow hydrograph is known for all t, and the initial outflow and storage, O1 and S1 are known at time t, then Equation C3-S10-2 has two unknowns. To use the routing equation, a second relationship is needed. The inflow storage is related to the inflow rate and the outflow storage to the outflow rate, as follows:

*[PDF page 2](https://www.iowadnr.gov/media/7392/download?inline#page=2)*

##### Equation C3-S10-2a

𝑆𝑖= 𝐾𝐼𝑛

##### Equation C3-S10-2b

𝑆𝑖= 𝐾𝑂𝑛

i and o subscripts refer to inflow and outflow n is an exponent

Figure C3-S10-1: Schematic of upstream and downstream flood hydrographs

A weighting factor is assigned to account for the relative effect of the inflow and outflow on storage, and then:

##### Equation C3-S10-2c

𝑆= 𝑥𝑆𝐼+ (1 −𝑥)𝑆𝑜

Combining Equation C3-S10-2a through Equation C3-S10-2c gives the relationship between S, I and O (n is commonly determined to be 1) as:

𝑆= 𝐾\[𝑠𝐼+)1 −𝑥)𝑂\]

K = travel time constant x = weighting factor between 0 and 1.0

When Equation C3-S10-3 is substituted into Equation C3-S10-2 and rearranged to solve for O2, the following expression results:

*(Figure or table text: 𝑂2 = 𝐶0𝐼2 + 𝐶1𝐼1 + 𝐶2𝐼1 and:; Equation C3-S10-5a; 𝐶0 = 0.5∆𝑡−𝐾𝑥; 𝐾(1 −𝑥) 0.5∆𝑡)*

*[PDF page 3](https://www.iowadnr.gov/media/7392/download?inline#page=3)*

*(Figure or table text: Equation C3-S10-5b; 𝐶1 = 0.5∆𝑡−𝐾𝑥; 𝐾(1 −𝑥) + 0.5∆𝑡; Equation C3-S10-5c; 𝐶2 = \[𝐾(1 −𝑥) −0.5∆𝑡\]; 𝐾(1 −𝑥) + 0.5∆𝑡)*

Equation C3-S10-4 is the Muskingum routing equation and C0, C1 and C2 are the routing weighting factors.

𝐶0 + 𝐶1 + 𝐶2 = 1.0

Given an inflow hydrograph, an initial flow condition, a chosen time interval (tp/∆t ≥5), and routing parameters K and x, the routing coefficients can be calculated in Equation C3-S10-5a through Equation C3-S10-5c and the outflow hydrograph from Equation C3-S10-4. The routing parameters K and x are related to flow and channel characteristics, K being interpreted as the travel time of the flood wave from upstream to downstream end of the channel reach; K is therefore a function of channel length and flood wave speed. The parameter x accounts for the storage portion of the routing - for a given flood event, there is a value of x for which the storage in the calculated outflow hydrograph matches the measured outflow hydrograph. In the Muskingum method, x is used as a weighting factor and restricted to a range of values of 0.0 to 0.5. At x &gt; 0.5, the outflow hydrograph becomes greater than the inflow hydrograph (hydrograph amplification). At K = ∆t and x = 0.5, the outflow hydrograph retains the same shape as the inflow and is just translated downstream a time equal to K. For x= 0, the Muskingum routing reduced to a linear reservoir routing.

The K and x parameters in the Muskingum method are determined by calibration using streamflow records. The detailed procedure for the calibration is discussed in McCuen (1989).

2\. Muskingum-Cunge method. An alternative, but related method to the Muskingum procedure, is the Muskingum- Cunge method, which uses a kinematic wave (conservation of mass/momentum) approach. The main advantage of the Muskingum-Cunge method is that the routing coefficients are evaluated from physical channel characteristics and can be determined without existing flood hydrograph data. In the method, for a channel section, it is assumed that:

𝑄= 𝑒𝐴𝑚  
Q = discharge, cfs  
A = flow area, ft2  
e, m = constant parameters

The relationship in Equation C3-S10-6 can be obtained from a stream channel rating curve. A rating curve can be prepared using the Manning formula. For certain shapes of channels (i.e. triangular, trapezoidal, parabolic), the Manning formula will yield constant values for e and m. For other x-sectional shapes, e and m will change with discharge, and average values will need to be used. To apply the Muskingum-Cunge model, first choose a reference flow condition represented by:

Q0 = reference discharge, cfs T0 = top width of the flow at Q0, ft V0 = cross-sectional average velocity at Q0, fps A0 = flow area at Q0, ft2

*[PDF page 4](https://www.iowadnr.gov/media/7392/download?inline#page=4)*

The reference discharge can be chosen as the base flow rate, the peak flow of the inflow hydrograph, or the average inflow rate. Form these reference conditions and the channel characteristics, the Muskingum constants K and x are determined from:

𝐾= 𝐿

𝑋= 0.5 \[1 −

S0 = longitudinal slope of the channel, ft/ft L = length of the channel reach, ft

Using these values of K and x, the coefficients C0, C1, and C2 can be calculated, and the Muskingum Equation C3- S10-4 is used to route the hydrograph. If the reference discharge is updated every time step, the accuracy of the method is improved by using variable routing coefficients.

##### Example channel routing (Muskingum-Cunge)

A channel reach has a length, L = 2420 ft, slope, So = 0.001 ft/ft, and a Manning roughness coefficient of n = 0.05. The channel is rectangular in shape with a side slope of 5:1 (H:V). The channel geometry is shown in Figure C3- S10-2.

##### Figure C3-S10-2: Schematic for Muskingum-Cunge routing example

a. Using Figure C3-S10-2, the flow area, A, wetted perimeter, P, and the hydraulic radius, R, are expressed as:

*(Figure or table text: 𝐴= (𝑦)(10𝑦) = 5𝑦2; 𝑃= 2𝑦(1 + 25)0.5 = 10.2𝑦; 𝑅= 𝐴; 𝑃= 0.49𝑦)*

b. Substituting these into the Manning formula:

𝑄= 1.49𝑛\[𝐴𝑅2 3

𝑄= (1.49

0.05)(5𝑦2)(0.49𝑦)2 3 ⁄ (0.001)1 2 ⁄

𝑄= 2.928𝑦8 3 ⁄

*[PDF page 5](https://www.iowadnr.gov/media/7392/download?inline#page=5)*

and since

𝐴= 5𝑦2

𝑄= 0.343𝐴4 3 ⁄ Therefore, using Equation C3-S10-6:

𝑒= 0.343𝑓𝑡1 3 ⁄ /𝑠𝑒𝑐 And m = 4/3.

c. An inflow hydrograph for a small watershed is tabulated in Table C3-S10-1. Complete the routing through

the channel described above. A time increment of ∆t = 0.5 hours and a reference discharge of 10 cfs (base flow) will be used. d. To begin the solution, first determine T0 and V0. Using the reference discharge of Q = 10 cfs:

*(Figure or table text: 3 4 ⁄; \= 12.55𝑓𝑡2; 𝐴0 = ( 10; 0.343); 0.5 = 1.58𝑓𝑡; 𝑦0 = (12.55𝑓𝑡2; ); 𝑇0 = (10)(1.58) = 15.8𝑓𝑡)*

𝑉0 = 10𝑐𝑓𝑠 12.55𝑓𝑡2 = 0.797𝑓𝑝𝑠

From Equation C3-S10-7 and Equation C3-S10-8:

𝐾=  
\[(4 3)(0.797𝑓𝑝𝑠)\]  
⁄  
\= 2277𝑠𝑒𝑐= 0.632ℎ𝑟

𝑋= 0.5 &#123;1 −\[

10𝑐𝑓𝑠  
15.8𝑓𝑡  
(0.001)(4 3  
⁄ )(0.797𝑓𝑝𝑠)(242𝑓𝑡)\]&#125; = 0.377

e. Next compute C0, C1, and C3 from Equation C3-S10-5a through Equation C3-S10-5c:

𝐶0 = 0.0182

𝐶1 = 0.7585

𝐶2 = 0.2233

The routing is completed using the routing Equation C3-S10-4, and the results are listed in Table C3-S10-1.

*[PDF page 6](https://www.iowadnr.gov/media/7392/download?inline#page=6)*

*(Figure or table text: t1 (hr); t2 (hr); I1 (cfs); I2 (cfs); O1 (cfs); O2 (cfs))*

##### Table C3-S10-1: Results for Muskingum-Cunge routing example

##### Time

##### Step (1)

*(Figure or table text: (2); (3); (4); (5); (6))*

(7)  
0.5  
10.0  
10.09  
0.5  
1.0  
10.09  
13.99  
1.0  
1.5  
13.99  
18.75  
1.5  
2.0  
18.75  
23.70  
2.0  
2.5  
23.70  
28.50  
2.5  
3.0  
28.50  
25.69  
3.0  
3.5  
25.69  
21.18  
3.5  
4.0  
21.18  
16.29  
4.0  
16.29  
11.40  
5.0  
11.40  
10.31  
5.0  
5.5  
10.31  
10.07  
5.5  
6.0  
10.07  
10.02

In the WinTR-55 and WinTR-20 computer models, the Muskingum-Cunge method is used to perform the routing of the channel reaches in the watershed. A full inflow hydrograph is computed for each watershed, and the hydrograph is routed along the reach, then added to subsequent reaches as the combined hydrographs are conveyed downstream to the watershed outlet or designated point of design. If the reach contains a storage structure (pond), storage routing is performed using the procedures discussed below (storage-indication routing).

##### C. Storage (reservoir) routing

Storage routing is similar in concept to channel routing. The inflow hydrograph to the detention basin corresponds to the hydrograph at the upstream location, and the hydrograph for the outflow from the basin corresponds to the downstream hydrograph. The variables involve with storage routing are:

- Input (upstream hydrograph

- Outflow (downstream) hydrograph

- Stage-storage volume relationship

- Physical characteristics of the outlet facility (i.e., weir length, riser pipe diameter, orifice diameter, number of outlet stages, length of the discharge pipe, etc.)

- Energy loss (weir and orifice) coefficients

- Storage volume versus time relationship

- Depth (stage) - discharge relationship

- Target peak discharge allowed from the reservoir (Chapter 3 - Section 9 Detention Storage Design)

- Volume and time for extended detention

In most standard detention design scenarios, the inflow hydrograph will usually be derived from a design storm model as discussed in previous sections. The outflow hydrograph will not be known, although a target peak discharge, such as the predevelopment peak rate discharge, can be developed from existing watershed conditions for the design storm of interest (usually the Q5). The stage- storage relationship for the proposed site can be developed, and values for the loss coefficients for the various types of outlets can be determined. The design problem is to determine:

- The type and physical characteristics of the outlet structure

- The storage volume vs, time relationship

- The depth-discharge relationship

The storage routing equation is based on the conservation of mass. The inflow (I), outflow (O), and storage (S) are related by:

*[PDF page 7](https://www.iowadnr.gov/media/7392/download?inline#page=7)*

𝐼𝑛𝑓𝑙𝑜𝑤(𝐼) −𝑂𝑢𝑡𝑓𝑙𝑜𝑤(𝑂) = ∆𝑆

∆𝑡

∆S is the change in storage during time increment ∆t

Both I and O vary with time and are defined by the inflow and outflow hydrographs. Equation C3-S10-9 can be rewritten as:

𝐼∆𝑡−𝑂∆𝑡= ∆𝑆

Adding the subscripts 1 and 2 for sequential time steps, Equation C3-S10-9 is rewritten as:

1 2 ⁄ (𝐼1 + 𝐼2)∆𝑡−1 2 ⁄ (𝑂1 + 𝑂2)∆𝑡= 𝑆2 −𝑆1

While values for I1, I2, O1, and S1 are known at any time t, values for O2 and S2 are unknown. Equation C3-S10-10 is rearranged to so that the known parameters are placed on the left side of the equation and the unknown parameters on the right side:

1 2 ⁄ (𝐼1 + 𝐼2)∆𝑡+ (𝑆1 −1 2 ⁄ 𝑂1∆𝑡) = (𝑆2 −1 2 ⁄ 𝑂2∆𝑡)

Equation C3-S10-11 is one equation with two unknowns (S2 and O2), and another equation is needed for a solution. In storage routing, the outflow-storage relationship is used for the other equation. The outflow-storage function is expressed as a stage-storage-discharge relationship.

##### D. Stage-storage relationship

A stage-storage curve defines the relationship between the depth of water and the associated storage volume in a storage facility. An example is shown in 3. The volume of storage can be calculated by using simple geometric formulas expressed as a function of depth.

##### Figure C3-S10-3: Stage-storage curve

The storage volume for natural basins may be developed using a topographic map and the double-end area, frustum of a pyramid, prismoidal, or circular conic section formulas. The double-end area formula is expressed as:

*[PDF page 8](https://www.iowadnr.gov/media/7392/download?inline#page=8)*

𝑉1,2 = \[𝐴1 + 𝐴2

\] 𝑑

V1,2 = storage volume (ac-ft) between elevations 1 and 2 A1 = surface area at elevation 1 (ac) A2 = surface area at elevation 2 (ac) d = change in elevation between points 1 and 2 (ft)

An example is illustrated using Figure C3-S10-3. The area within the contour lines in Figure C3-S10-3 is planimetered (or determined using a CADD program) with the storage at any depth increment ∆h (∆d) equal to the product of the average area and the depth increment.

∆𝑆= \[𝐴1 + 𝐴2

\] ∆𝑑

The results for Figure C3-S10-3 are summarized in Table C3-S10-2. The stage-storage relationship was computed and is shown in tabular form in Table C3-S10-2 and in Figure C3-S10-4.

Figure C3-S10-4: Example for deriving stage-storage relationship from topographic map

Source: McCuen, 1989

*[PDF page 9](https://www.iowadnr.gov/media/7392/download?inline#page=9)*

##### Table C3-S10-2: Stage-storage data for Figure C3-S10-3

*(Figure or table text: Area within; Average; Change in; Depth; Contour elevation; contour elevation; Contour Interval (ft); (ft); Storage (acre-ft); area (acres); Storage (acre-ft); (acres))*

0.00  
0.10  
0.10  
0.20  
0.10  
0.46  
0.92  
0.72  
1.02  
1.25  
2.50  
1.78  
3.52  
2.32  
4.64  
2.86  
8.16  
3.58  
7.15  
4.29  
15.31  
4.81  
9.68  
5.33  
24.93  
5.89  
11.77  
6.44  
36.70  
7.35  
14.70  
8.26  
51.40  
Calculation formulas for other excavated geometric volumes area are listed below:

1\. Frustrum of a pyramid formula. The frustum of a pyramid formula is expressed as:

𝑉=

𝑑 3\[𝐴1 + (𝐴1 + 𝐴2)0.5 + 𝐴2\]

V = volume of frustum of a pyramid (ft3) d = change in elevation between points 1 and 2 (ft) A1 = surface area at elevation 1 (ft2) A2 = surface area at elevation 2 (ft2)

2\. Prismoidal formula. The prismoidal formula for trapezoidal basins is expressed as:

𝑉= 𝐿𝑊𝐷+ (𝐿+ 𝑊)𝑍𝐷2 + 4 3  
⁄ 𝑍2𝐷3  
V = volume of trapezoidal basin (ft3)  
L = length of basin at base (ft)  
W = width of basin at base (ft)  
D = depth of basin (ft)  
Z = side slope factor, ratio of horizontal to vertical

3\. Circular conic section formula. The circular conic section formula is:

*[PDF page 10](https://www.iowadnr.gov/media/7392/download?inline#page=10)*

𝑉= 1.047𝐷(𝑅1

2 + 𝑅2 2 + 𝑅1𝑅2)

𝑉= 1.047𝐷(3𝑅1

2 + 3𝑍𝐷𝑅1 + 𝑍2𝐷2)

R1, R2 = bottom and surface radii of the conic section (ft) D = depth of basin (ft) Z = side slope factor, ratio of horizontal to vertical

##### E. Stage-discharge relationship

A stage-discharge curve defines the relationship between the depth of water and the discharge or outflow from a storage facility. An example stage-discharge curve is shown in Figure C3-S10-5. A typical storage facility has two outlets or spillways: a principal outlet and a secondary (or emergency) outlet. The principal outlet is designed with a capacity sufficient to convey the design flows without allowing flow to enter the emergency spillway. A pipe culvert, weir, or other appropriate outlet can be used for the principal spillway or outlet.

##### Figure C3-S10-5: Example stage-discharge curve

The stage-discharge relationship can be computed for various values of h once the physical characteristics of the weir or orifice are defined. For multiple stage outlets, both sets of dimensions and loss coefficients for the weir and orifice will be required.

Equation C3-S10-16 can be used to calculate the stage-discharge (H vs Q) relationship for a sharp-crested weir of length L.

𝑄= 3.3𝐿𝐻1.5

Q has units of cfs L and H are in units of feet

For the example shown in Table C3-S10-3 and using a weir length of 1.5 ft, the stage-discharge data is computed. Table C3-S10-4 contains the computed data for both the stage-storage and stage-discharge relationships. For this example, the invert (crest) elevation of the weir is set 4 feet up from the bottom elevation (i.e. there will be a permanent pool in this structure). Discharge through the outlet begins at depth just over 4 feet, and reaches a maximum rate of 180 cfs at a depth (stage) of 15 feet.

*[PDF page 11](https://www.iowadnr.gov/media/7392/download?inline#page=11)*

Table C3-S10-3: Stage-storage and stage-discharge results for example site

*(Figure or table text: Average; Contour; Change in; Depth; Interval; Contour elevation; (ft))*

##### Storage

##### (acre-ft)

##### Discharge

Area  
within  
contour  
elevation

*(Figure or table text: area (acres); (ft); Storage (acre-ft); (acres))*

0.00  
0.00  
0.00  
0.10  
0.10  
0.00  
0.20  
0.10  
0.00  
0.46  
0.92  
0.00  
0.72  
10.2  
0.00  
1.25  
2.50  
0.00  
1.78  
3.52  
4.95  
2.32  
4.64  
14.00  
2.86  
8.16  
25.72  
3.58  
7.15  
39.60  
4.29  
15.31  
55.34  
4.81  
9.62  
72.75  
5.33  
24.93  
91.68  
5.89  
11.77  
112.01  
6.44  
36.70  
133.65  
7.35  
14.70  
156.53  
8.26  
51.40  
180.59  
F. Storage-indication routing  
The routing equation below is used to derive the downstream hydrograph O2 when the stage-storage- discharge  
relationship is known. The stage-storage-discharge relationship is used to derive the storage-indication curve, which is  
the relationship between O and (S + O∆t/2).

2 (𝐼1 + 𝐼2)∆𝑡+ (𝑆1 −1 2 𝑂1∆𝑡) = (𝑆2 −1 2 𝑂1∆𝑡)

Given the storage-discharge curve, O vs S, the following four-step procedure is used to develop the storage-indication curve.

- Select a value of O.

- Determine the corresponding value of S from the storage-discharge curve.

- Use the values of S and O to compute (S + O∆t/2).

- Plot a point on the storage-indication curve) versus (S + O∆t/2).

The steps are repeated for a sufficient number of values for O to define the storage-indication curve.

The objective of the storage-indication method is to derive the outflow hydrograph. Five data sources are required as follows:

- Storage-discharge relationship (based on site geometry)

- Storage-indication curve

- Inflow hydrograph (from hydrograph synthesis or computer output)

- Initial values of the storage and outflow rate.

- Routing increment (∆t ≥ tp/5); tp = 2/3 Tc

*[PDF page 12](https://www.iowadnr.gov/media/7392/download?inline#page=12)*

The outflow hydrograph is the main output of interest for most design cases. However, the storage function, S vs. t, can also be determined from the storage-indication method. As a check on the final design, one may want to know the storage (and hence water surface elevation) as a function of time. The following five steps can be sued to derive the outflow hydrograph with the storage-time function as a by-product.

- Determine the average inflow: 0.5∆t(I1 + I2)

- Compute S1 - 1/2O1∆t

- Using Equation C3-S10-17 and the values from Steps 1 and 2, compute S2 + 1/2O2∆t

- Using the value computed in Step 3, determine O2 from the storage-indication curve

- Use O2 with the storage-discharge relationship to obtain S2

The five steps are repeated for the next time-increment using I2, O2, and S2 as the new values of I1, O1, and S1, respectively. The process is solved iteratively until the entire outflow hydrograph is compiled. Once the stage-storagedischarge relationships and the storage-indication curve data are determined and plotted, a mathematical expression can be developed for each and used in a spreadsheet computation to speed the process.

The procedure is an iterative solution and does involve a number of calculation steps. The procedure may also need to be repeated over several trial calculations should the outlet configuration need to be modified to meet a peak discharge limitation. WinTR-55 and WinTR-20 contain the storage-indication routing procedure to assist with the design of detention structures. The advantage of the computer models is the speed at which the designed can check several trial sizes of outlet structures to achieve the correct level of control.

##### Table C3-S10-4: Table of values for storage indication curve\*

##### Contour

*(Figure or table text: Change in; Depth; Storage; Interval; Outlet Discharge, O; S + O2∆t/2 2S/∆t+O; (ft); Storage (acre-ft); (ft3); (ft); Storage (acre-ft); (ft3/sec))*

0.00  
0.00  
0.10  
0.00  
0.10  
4,356  
0.00  
0.92  
0.00  
1.02  
4,431  
0.00  
2.50  
0.00  
3.52  
153,3351  
5.0  
154,816  
4.64  
14.0  
8.16  
355,450  
25.7  
363,166  
1,211  
7.15  
39.6  
15.31  
666,904  
55.3  
683,506  
2,278  
9.62  
72.7  
24.93  
1,085,951  
91.7  
1,113,453  
3,712  
11.77  
112.0  
36.70  
1,598,652  
133.7  
1,638,747  
5,462  
14.70  
156.5  
51.40  
2,238,984  
180.6  
2,293,161  
7,644  
\* Storage indication () calculated for a time-increment of 10 minutes  
As another alternative, predetermined solutions to the reservoir routing problem are available for quick estimation of  
the peak outflow rates from single and double outlet detention basins (Akan, 1989, 1990). The procedures are not  
included in this manual.  
The emergency spillway is sized to provide a bypass for floodwater during a flood that exceeds the design capacity of the

*[PDF page 13](https://www.iowadnr.gov/media/7392/download?inline#page=13)*

principal outlet. This spillway is designed taking into account the potential threat to downstream areas if the storage facility were to fail. The stage-discharge curve should take into account the discharge characteristics of both the principal spillway and the emergency spillway. For more details, see Chapter 3 - Section 12 Detention Basin Outlet Structures.

##### G. Detention design procedure with storage routing

Compute inflow hydrograph for the 2-year, 10-year, and 100-year design storms using WinTR-55. Both predevelopment and post-development hydrographs are required for the 2-year and 10-year design storms. Only the post-development hydrograph is needed for the 100-year design storm.

1\. Perform preliminary calculations to evaluate detention storage requirements for the post- development hydrographs in Step 1. A general assumption is that if the 2-year and 10-year storage requirements are met, runoff from intermediate storms will be controlled as well.

2\. Determine the physical dimensions necessary to detain the estimated volume determined in Step 2, including a minimum of 1 foot freeboard for the 100-year design storm. From the selected shape, determine the maximum depth in the pond.

3\. Select the type of outlet and size the outlet structure. The estimated peak stage will occur for the estimated peak stage calculated in Step 2. The outlet structure is sized to convey the allowable discharge at this stage.

4\. Perform the storage-indication routing calculation using the runoff hydrographs from Step 1 to check the preliminary design using the storage routing procedure. If the routed post-development peak discharges from the 2-year and 10-year design events exceed the predevelopment discharges, or if the peak stage varies significantly from the estimated peak stage in Step 4, revise the estimated volume and repeat Step 3.

5\. Complete a routing for the 100-year design storm through the basin and determine requirements for a secondary spillway and check for minimum freeboard.

6\. Evaluate downstream effects of the detention basin outflow to ensure the routed hydrograph does not increase downstream flooding. The outflow hydrograph from the storage basin is routed through the downstream channel until a confluence point is reached. The recommended criteria for locating the confluence point is where the drainage area being analyzed represents 10% of the total drainage area.

7\. Evaluate the outlet structure exit flow velocity, and provide channel and bank stabilization if the velocity will cause channel degradation and erosion.

As noted in the discussion of the storage routing procedures, a significant number of modifications in storage estimates, outlet structure configurations, and routing iterations may be necessary to achieve a suitable design. For outlet structures controlling multiple design storm runoff events, the following general sizing criteria is provided (Debo and Reese, 2002): a. Generally, for the 2-year and 10-year design storms, the 10-year runoff volume will determine the size of the

detention basin, while the 2-year storm peak control requirement will determine the size of the minimum outlet configuration. b. Size the detention volume for the basin for the 10-year storm. The 2-year storm is then routed through the

basin, and the 2-year outlet structure is sized. If 2-year control is not required, then check the outlet sizing for the 5-year storm. c. In the case where multiple outlets are provided for WQv and Cpv, the lower orifice outlet for the Cpv will

also convey a portion of the outflow. d. The depth of the storage when the 2-year (or 5-year) is routed through the basin, then establishes the invert

or weir elevation for the 10-year storm outlet. The 10-year through 50-year events are then routed through both outlets.

##### H. Design example

##### Example detention basin design with routing

<!-- ORIGINAL-TEXT:END -->
