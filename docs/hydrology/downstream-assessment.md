# Downstream hydrologic assessment

Holding a site's peak flow to its natural rate does not always protect land downstream. Delayed
releases can line up with peaks from other streams, and extra runoff volume keeps flows high longer.
This page covers when to check downstream, how far to look (the ten-percent rule), and what to do
if there is a problem. Designers run the check; reviewers and councils use it to decide on detention,
regional facilities and waivers.

!!! warning "Not yet updated"
    This section still relies on the old text (9.07, adapted from the 2001 Georgia manual; re-issued
    2023 without content changes). The proposed outline below shows what the updated section will
    cover. Where the old text conflicts with a current chapter, the current chapter governs: the
    design storms are the ones in the [Unified Sizing Criteria](unified-sizing-criteria.md), not the
    5- or 25-year storms named in the old text.

## Proposed outline

1. **Why downstream problems happen**: timing and volume, in plain words, with an interactive timing
   demonstration.
2. **When an assessment is required**: one waiver rule and screening triggers; the policy stays in
   1.04 and 3.01.
3. **Procedure**: the Iowa ten-percent rule in six steps.
4. **Modeling**: current software, Atlas 14 depths, time step and channel routing.
5. **If downstream peaks increase**: redesign, volume reduction and other options.
6. **Worked example**: an Iowa example where detention helps and one where it raises the downstream
   peak.
7. **Limits and cumulative effects**: spring snowmelt on frozen ground, many small basins, and
   channel erosion.
8. **What to submit**: items for the stormwater management plan.

## What the current text says

- (old text) Controlling the site peak can make downstream flooding worse, because of timing and
  added volume. Detention low in a watershed can raise main-stem peaks; mid-watershed storage often
  helps most.
- (old text) Ten-percent rule: a detention facility's influence ends where the site is
  {{ v('downstream_ten_pct') }} of the total drainage area.
- Procedure, updated: (1) find allowable release rates for the {{ v('qp_storms_yr') }} and
  {{ v('qf_storms_yr') }} storms (natural condition); (2) find the 10% point (StreamStats or a
  topographic map); (3) model existing conditions to the first tributary junction **at or beyond** the
  10% point, including key existing detention; (4) model post-development; (5) compare peaks and
  timing at the outlet and each junction; (6) if peaks increase anywhere, redesign or use an option.
- (old text) Options if peaks increase: the local authority may waive overbank control (possibly with
  a fee in lieu toward regional detention or conveyance); downstream conveyance improvements; flow
  easements to the 10% point.
- (old text) If overbank control is waived, WQv, CPv and Qf still apply.
- Replaced by a current chapter: the old text names the 5-year ("Qp5") and, in Step 5, the 25-year
  storm; the current criterion is the {{ v('qp_storms_yr') }} storms at natural-condition rates
  (resolved contradiction).

## Channel routing

<div class="cr" markdown>

*Carried over, with corrected equations, from old 9.06 (Chapter 3 Section 10, re-issued 2023) for committee review.*

A flood peak gets lower and later as it moves down a channel. In a downstream assessment, route each hydrograph
through the channel reaches between the site and the ten-percent point, so peaks are compared at the right time at
each junction. WinTR-20 and HEC-HMS do this with the Muskingum-Cunge method; SWMM uses kinematic or dynamic wave
routing. See [Choosing a hydrology method and software](index.md#which-software-fits).

The Muskingum equation gives the outflow \(O_2\) at the end of each time step from the inflows \(I_1\), \(I_2\) and
the previous outflow \(O_1\):

\[ O_2 = C_0 I_2 + C_1 I_1 + C_2 O_1 \]

\[ C_0 = \frac{\Delta t - 2Kx}{2K(1-x) + \Delta t}, \quad
   C_1 = \frac{\Delta t + 2Kx}{2K(1-x) + \Delta t}, \quad
   C_2 = \frac{2K(1-x) - \Delta t}{2K(1-x) + \Delta t} \]

The three coefficients add up to 1. \(K\) is the travel time through the reach and \(x\) (0 to 0.5) weights
inflow against outflow. Muskingum-Cunge sets them from the channel:

\[ K = \frac{L}{c}, \qquad x = \frac{1}{2}\left(1 - \frac{Q_0}{T_0\,S_0\,c\,L}\right), \qquad c = m\,V_0 \]

where \(L\) is the reach length, \(V_0\) the velocity at a reference flow \(Q_0\) (from Manning's equation),
\(m\) about 5/3 for wide channels, \(T_0\) the top width at \(Q_0\) and \(S_0\) the bed slope.

- Use a time step of no more than {{ v('channel_routing_dt_max_tp') }}.
- If a coefficient comes out negative, split the reach into shorter pieces or change the time step.
- Where backwater, culverts or floodplain storage control the flow, use a hydraulic model (HEC-RAS) instead.
- :material-snowflake: **Winter:** ice in small channels and at culverts lowers capacity; snowmelt on frozen ground
  is not captured by the design storms.

!!! warning "Correction"
    The old routing section prints the Muskingum equation with \((I_2 + I_2)\); it should be \((I_1 + I_2)\). Its
    coefficient formulas are garbled and its worked example calls a triangular channel rectangular and uses 242 ft
    for a 2,420 ft reach (C-074). None of these are carried forward.

</div>

## Main updates needed

- **High priority** (9.07 is on the lead's priority list): short, borrowed, internally inconsistent,
  and in conflict with the current design storms.
- Write one waiver rule (open issue): 1.04 (2024) and 1.05 (2020) disagree.
- Replace the Georgia example; it stops at the 80-acre junction, before the 100-acre 10% point.
- Replace superseded software (HEC-1, TR-20) and add time step and Atlas 14. The routing method is above.
- Add volume reduction as the most direct fix, plus cumulative effects, channel erosion and snowmelt.
- Have each local jurisdiction confirm that waiver, fee-in-lieu and easement options fit its own
  rules.

??? info "Detailed notes for the writers"
    **Why problems happen**

    - <span class="cr">Interactive demonstration: two hydrographs; slide the detention release time and watch the
      combined peak rise or fall.</span>
    - Volume reduction (recharge and infiltration practices, soil quality restoration) fixes the
      volume problem most directly. Link [credits](credits.md).

    **When required**

    - 1.04 (2024) waives the analysis if all storms through the 100-year are held below
      natural-condition rates. 1.05 (2020) says it "may not be required" if CPv is met and Qp and Qf
      are below CN {{ v('natural_cn_local_cap', 'value') }} natural rates.
    - <span class="cr">Screening triggers, for example a site that drains to a stream with a large upstream area,
      known downstream flooding, or a local master plan.</span>

    **Modeling**

    - HEC-HMS, WinTR-20, SWMM or equivalent; a time step of {{ v('time_step_small_min') }} for small
      subareas; routing per [Channel routing](#channel-routing) above. Tc accuracy matters
      more than CN for timing.
    - <span class="cr">Tools: a "10% point finder" and a junction comparison worksheet (pre vs post peaks, pass/fail).</span>

    **Options if peaks increase**

    - Redesign the detention (often release faster, not slower); add volume reduction; downstream
      conveyance improvements with the local government; flow easements to the 10% point; regional
      detention or a fee in lieu.

    <div class="cr" markdown>

    **Cross-cutting**

    - :material-snowflake: **Winter:** spring snowmelt on frozen ground is an Iowa downstream flood
      driver and is not captured by single-event design storms.
    - Larger storms: link [larger storms and changing rainfall](../planning/principles/larger-storms.md).
    - Submittal checklist in the [stormwater management plan](../plans/stormwater-management-plan.md).

    </div>

    **Cleanup**

    - Borrowed Georgia figures need redrawing and permission.
    - The ten-percent step is also in the old routing section (C3-S10 §G); keep it only here.

## Related pages

- [Unified Sizing Criteria](unified-sizing-criteria.md)
- [Choosing a hydrology method and software](index.md)
- [Storage and detention overview](../detention/index.md)
- [For local jurisdictions](../stormwater-in-iowa/jurisdictions.md)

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

??? quote "From 9.07 Downstream Hydrologic Assessment (2009 text)"

    [Open the original PDF](https://www.iowadnr.gov/media/7395/download?inline)

    *[PDF page 1](https://www.iowadnr.gov/media/7395/download?inline#page=1)*

    ##### Chapter 3 - Section 14 Downstream Hydrologic Assessment

    ##### A. Introduction

    The purpose of the overbank flood protection and extreme flood protection criteria is to protect downstream properties from flood increases due to upstream development. The standard practice has been to control peak flow at the outlet of a site such that post-development peak discharge equals predevelopment peak discharge (usually the Qp for the 5-year storm) Stormwater detention is quite effective in preventing nuisance flooding immediately downstream of intense changes in land use. The effect of temporary storage of surface runoff on the shape of the hydrograph is pronounced and highly significant. The location and magnitude of storage in relation to the size of the watershed is important in determining the degree of peak-flow attenuation. In general, large facilities on the main- stem of the watershed and its major tributaries have a greater effect on the peak than many small facilities distributed widely through the watershed.

    In some cases, this does not always provide effective water quantity control downstream from the site, and may actually increase the flooding problems downstream. The benefits of detention in the headwaters of a watershed are minimal in the downstream end of the watershed. Beneficial results in the downstream end can often be best achieved by providing detention storage in the middle portions of the watershed. The tributary detention storage in the downstream portion of the watershed can increase peak flows in the mainstem, due to the interaction between the mainstem peak flows and the delayed release of stormwater from the upstream basins.

    The basic reasons for this have to do with the timing of the flow peaks and the total increase in volume of runoff. In addition, due to a site’s location within a watershed, there may be very little reason for requiring overbank flood control from a particular site. This discussion outlines a suggested procedure for determining the impacts of post-development stormwater peak flows and volumes on downstream flows. The procedure is recommended as part of the drainage assessment and final stormwater management plan required by the jurisdiction during project development and review.

    ##### B. Reasons for downstream problems

    1\. Flow timing. If water quantity control (detention) structures are indiscriminately placed in a watershed and changes to the flow timing are not considered, the structural control may actually increase the peak discharge downstream. The reason for this may be seen in Figure C3-S14-1. The peak flow from the site is reduced appropriately, but the timing of the flow is such that the combined detained peak flow (the larger dashed triangle) is actually higher than if no detention were required. In this case, the shifting of flows to a later time brought about by the detention pond actually makes the downstream flooding worse than if the postdevelopment flows were not detained.

    ##### Figure C3-S14-1: Example of detention timing

    Source: Georgia Stormwater Manual, 2000

    Page 151 September 2023

    *[PDF page 2](https://www.iowadnr.gov/media/7395/download?inline#page=2)*

    Iowa Storm Water Management Manual C3-S14 - Downstream Hydrologic Assessment

    2\. Increased volume. The typical impact of new development is an increase in the total runoff volume of flow. Even if the if the peak flow is effectively attenuated, the longer duration of higher flows due to the increased volume may combine with downstream tributaries to increase the downstream peak flows. Figure C3-S14-2 illustrates this concept. The figure shows the pre- and post-development hydrographs from a development site (Tributary 1). The post-development runoff hydrograph meets the flood protection criteria (i.e., the postdevelopment peak flow is equal to the predevelopment peak flow at the outlet from the site). However, the post-development combined flow at the first downstream tributary (Tributary 2) is higher than predevelopment combined flow. The increased volume and timing of runoff from the developed site increases the combined flow and flooding downstream. In this case, the detention volume would have to have been increased to account for the downstream timing of the combined hydrographs to mitigate the impact of the increased runoff volume.

    Figure C3-S14-2: Impact of increased post-development volume with detention on a downstream hydrograph

    Source: Georgia Stormwater Manual, 2001

    ##### C. The ten-percent rule

    The ten percent criterion is recommended as a flexible and effective approach for ensuring that stormwater quantity detention ponds actually attempt to maintain predevelopment peak flows throughout the system downstream. The tenpercent rule recognizes the fact that a structural control providing detention has a zone of influence downstream where its effectiveness can be felt. Beyond this zone of influence, the structural control becomes relatively small and insignificant compared to the runoff from the total drainage area at that point. Based on studies and master planning results for a large number of sites, that zone of influence is considered to be the point where the drainage area controlled by the detention or storage facility comprises 10% of the total drainage area. For example, if the structural control drains 10 acres, the zone of influence ends at the point where the total drainage area is 100 acres or greater. Typical steps in the application of the ten-percent rule are:

    1\. Determine the target peak flow for the site for predevelopment conditions.

    2\. Using a topographic map determine the lower limit of the zone of influence (10% point).

    3\. Using a hydrologic model determine the predevelopment peak flows and timing of those peaks at each tributary junction, beginning at the pond outlet and ending at the next tributary junction beyond the 10% point.

    4\. Change the land use on the site to post-development and re-run the model.

    5\. Design the structural control facility such that the overbank flood protection (25-year) post-development flow does not increase the peak flows at the outlet and the determined tributary junctions.

    6\. If it does increase the peak flow, the structural control facility must be redesigned or one of the following options considered: a. Control of the overbank flood volume (Qp5, Qp10, etc.) may be waived by the local authority, saving the

    developer the cost of sizing a detention basin for overbank flood control. In this case, the ten-percent rule saved the construction of an unnecessary structural control facility that would have been detrimental to the watershed flooding problems. An alternative may be a development fee paid to the local jurisdiction in lieu of detention. The fee would go toward alleviating downstream flooding, contribute to the cost for larger

    Page 152 September 2023

    *[PDF page 3](https://www.iowadnr.gov/media/7395/download?inline#page=3)*

    Iowa Storm Water Management Manual C3-S14 - Downstream Hydrologic Assessment

    regional detention facilities, or making channel or other conveyance improvements. b. Work with the local government to reduce the flow elevation through channel or flow conveyance structure

    improvements downstream. c. Obtain a flow easement from downstream property owners to the 10% point.

    Even if the overbank flood protection requirement is eliminated, the water quality treatment (WQv), channel protection (Cpv), and extreme flood protection (Qf) criteria will still need to be addressed.

    ##### D. Design example

    From Georgia Stormwater Manual, 2001, Figure C3-S14-3 illustrates the concept of the ten-percent rule for two sites in a watershed.

    Site A is a development of 10 acres, all draining to a wet ED stormwater pond. The overbank flooding and extreme flood portions of the design are going to incorporate the ten-percent rule. Looking downstream at each tributary in turn, it is determined that the analysis should end at the tributary marked “80 acres.” The 100-acre (10%) point is in between the 80-acre and 120-acre tributary junction points.

    The assumption is that if there is no peak flow increase at the 80-acre point, then there will be no increase through the next stream reach downstream through the 10% point (100 acres) to the 120-acre point. The designer constructs a simple HEC-1 model of the 80-acre areas using single existing condition sub-watersheds for each tributary. Key detention structures existing in other tributaries must be modeled. An approximate curve number is used since the actual peak flow is not key for initial analysis; only the increase or decrease is important. The accuracy in curve number determination is not as significant as an accurate estimate of the time of concentration. Since flooding is an issue downstream, the pond is designed (through several iterations) until the peak flow does not increase at junction points downstream to the 80-acre point.

    Site B is located downstream at the point where the total drainage area is 190 acres. The site itself is only 6 acres. The first tributary junction downstream from the 10% point is the junction of the site outlet with the stream. The total 190 acres is modeled as one basin, with care taken to estimate the time of concentration for input into the TR-20 model of the watershed. The model shows that a detention facility, in this case, will actually increase the peak flow in the stream.

    ##### Figure C3-S14-3: Schematic for ten percent rule example

    Page 153 September 2023

<!-- ORIGINAL-TEXT:END -->
