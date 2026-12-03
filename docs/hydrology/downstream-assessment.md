# Downstream hydrologic assessment

Holding a site's peak flow to its natural rate does not always protect the land downstream.
Delayed releases can line up with peaks from other streams, and extra runoff volume keeps flows high
for longer. This page explains when to check downstream, how far to look (the ten-percent rule), and
what to do if the check shows a problem. Designers run the check; reviewers, city engineers and
councils use it to decide on detention, regional facilities and waivers.

!!! warning "Not yet updated"
    This section still relies on old text (Chapter 3 Section 14, adapted from the 2001 Georgia
    manual; re-issued 2023 without content changes). The outline below lists what the updated section
    should cover. Until it is written, use the original text below or the original PDF with care.
    Where it conflicts with a current chapter, the current chapter governs: the design storms are the
    ones in the [Unified Sizing Criteria](unified-sizing-criteria.md), not the 5- or 25-year storms
    named in the old text.

!!! info "Lead's priority section"
    9.07 Downstream assessment is on the project lead's update priority list.

## What the updated section should cover

**Why downstream problems happen** (plain language, for councils and developers too)

- KEEP: the two causes: **timing** (a delayed detention peak can coincide with the main stream peak)
  and **volume** (more runoff keeps flows high longer). Detention in the lower part of a watershed can
  raise main-stem peaks; mid-watershed storage often helps most.
- ADD: an interactive timing demonstration: two hydrographs, slide the detention release time and
  watch the combined peak rise or fall. *(proposed addition)*
- ADD: volume reduction (recharge and infiltration practices, soil quality restoration) as the most
  direct fix for the volume problem. Link [Unified Sizing Criteria](unified-sizing-criteria.md) and
  [credits](credits.md).

**When an assessment is required**

- KEEP the policy in 1.04 #7 (2024) and 3.01 (2019): the policy lives there, the method lives here.
- RESOLVE the waiver rule (open issue): 1.04 (2024) waives the analysis if all storms through the
  100-year are held below natural-condition rates; 1.05 (2020) says it "may not be required" if CPv is
  met and Qp and Qf are below CN {{ v('natural_cn_local_cap', 'value') }} natural rates. Write one rule.
- ADD: screening triggers, for example a site that drains to a stream with a large upstream area,
  known downstream flooding, or a local master plan. *(proposed addition; committee choice)*

**Procedure** (Iowa version of the ten-percent rule)

1. Find the site's allowable release rates for the {{ v('qp_storms_yr') }} and {{ v('qf_storms_yr') }}
   storms (natural condition; [Unified Sizing Criteria](unified-sizing-criteria.md)).
2. Find the **10% point**: the point downstream where the site is {{ v('downstream_ten_pct') }} of the
   total drainage area. Use StreamStats or a topographic map.
3. Model existing conditions to the first tributary junction **at or beyond** the 10% point (fixes
   the old example, which stops short of it). Include key existing detention elsewhere in the
   watershed.
4. Model post-development conditions with the proposed practices.
5. Compare peaks (and timing) at the site outlet and at each tributary junction for each design storm.
6. If peaks increase anywhere, redesign, or use one of the options below.

- UPDATE: modeling with HEC-HMS, WinTR-20, SWMM or equivalent (not HEC-1 or old TR-20), NOAA Atlas 14
  depths, a time step of {{ v('time_step_small_min') }} for small subareas, and channel routing per
  [channel routing](../components/channel-routing.md). Tc accuracy matters more than CN for timing.
- ADD: a "10% point finder" and a junction comparison worksheet (pre vs post peaks, pass/fail).
  *(proposed addition)*

**If downstream peaks increase**

- Options from the old text, each to be **reviewed against current Iowa law** (the 2024 legislation
  limiting local post-construction requirements may affect fees and waivers; open issue):
  redesign the detention (often release faster, not slower); add volume reduction; downstream
  conveyance improvements with the local government; flow easements to the 10% point; regional
  detention or a fee in lieu.
- KEEP: even if overbank control is waived, WQv, CPv and Qf still apply.

**Worked example**

- ADD: an Iowa example with real drainage areas (replacing the Georgia sites A and B), showing a case
  where detention helps and one where it raises the downstream peak.

**Cross-cutting**

- :material-snowflake: **Winter:** spring snowmelt on frozen ground is a real Iowa downstream flood
  driver and is not captured by single-event design storms; note it as a limitation.
  *(proposed addition)*
- Larger storms: link [larger storms and changing rainfall](../planning/principles/larger-storms.md).
- Cumulative effects of many small basins and downstream channel erosion (CPv) checks: add a short
  discussion. *(proposed addition)*
- Submittal checklist: what to include in the [stormwater management plan](../plans/stormwater-management-plan.md).

## What the current text says

- (old text) Controlling the site peak does not always protect downstream; it can make things worse
  because of timing and added volume.
- (old text) Ten-percent rule: a detention facility's zone of influence ends where the site is 10%
  of the total drainage area.
- (old text) Six steps: set the site target peak; find the 10% point; model existing peaks and
  timing at each tributary junction from the pond outlet to the first junction beyond the 10% point;
  model post-development; design so the peak does not increase at the outlet or any junction; if it
  does, redesign or use an option.
- (old text) Options: the local authority may waive overbank control (possibly with a fee in lieu
  toward regional detention or conveyance); downstream conveyance improvements; flow easements to
  the 10% point.
- (old text) WQv, CPv and Qf must still be met if overbank control is waived.
- Replaced by a current chapter: the old text names the 5-year storm ("Qp5") and in Step 5 the
  25-year storm as the overbank storm; the current criterion is the {{ v('qp_storms_yr') }} storms
  held to natural-condition rates (resolved contradiction on the overbank design storm).
- (old text) The example (from Georgia) models with HEC-1 and TR-20, which are superseded.

## Updates needed

- **High priority** (lead's list): short, borrowed, internally inconsistent, and in conflict with
  the current design storms.
- The example stops at the 80-acre junction, before the 100-acre 10% point, although Step 3 says to
  go beyond it (superseded on conversion).
- Waiver rule differs between 1.04 and 1.05 (open issue).
- Waiver, fee-in-lieu and easement options need review against the 2024 Iowa legislation (open
  issue).
- Superseded software (HEC-1, TR-20); no mention of time step, Atlas 14 or routing method.
- No Iowa example; borrowed Georgia figures need redrawing and permission.
- The ten-percent step is also in the old routing section (C3-S10 §G); keep it only here.
- Gaps: volume reduction as the fix, cumulative effects, channel erosion, snowmelt.

## Related pages

- [Unified Sizing Criteria](unified-sizing-criteria.md)
- [Modeling software](modeling-software.md)
- [Channel routing](../components/channel-routing.md)
- [Storage and detention overview](../detention/index.md)
- [Regulations and permits](../stormwater-in-iowa/regulations.md)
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
