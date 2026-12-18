---
title: Stormwater management plan
description: What a stormwater management plan contains, who prepares and seals it, the standard tables and appendices, and how it ties to the construction plans. Includes the Word template.
---

# Stormwater management plan

A stormwater management plan is the design report for a project's stormwater practices and conveyance. It
describes the project, the site before and after, the methods used to size storm sewers, culverts and best management
practices (BMPs), and the results. Reviewers working for the local jurisdiction use it to decide whether the proposed
improvements generally comply with local requirements.

This page sets a standard order and content so reviewers find the same information in the same place in every plan.
The same format also serves agencies that review projects for grant funding.

!!! info cr "Project plan or city program plan?"
    This page is about a project's plan. Cities with an MS4 permit also keep a "stormwater management plan" for their
    whole stormwater program. That one is described on [Regulations and permits: MS4 programs](../stormwater-in-iowa/regulations.md#ms4-programs).
    A project plan feeds the city's post-construction program (MCM 5): see
    [What the city needs after construction](#what-the-city-needs-after-construction).

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **When** | Any project that designs stormwater management practices or conveyance. Jurisdictions may require one with large-scale master plans, preliminary plats, site plans or construction documents. |
    | **Who prepares it** | A licensed professional engineer, the Engineer of Record, who signs, dates and seals it. |
    | **Who reviews it** | The local jurisdiction, under its own review process, plus any agency funding the project. |
    | **Contents** | Ten parts (I to X), up to 19 standard tables, and appendices A to K. See [Plan contents](#plan-contents). |
    | **Template** | [Download the stormwater management plan template (Word)](https://www.iowadnr.gov/media/7418/download), Iowa DNR, 2020. |
    | **Does not replace** | Other federal, state or local permits: dam construction, floodplain, NPDES, local construction site erosion and sediment control (COSESCO), Section 404 and others. |
    | **Winter** | <span class="cr">Not covered in 1.05. This page adds snow storage, salt-sensitive practices and winter maintenance as plan items.</span> |

## Preparing and reviewing the plan

### The Engineer of Record

The stormwater management plan is prepared by the Engineer of Record for the project. The engineer:

- Performs all analyses by accepted methods, such as those in this manual, [SUDAS](https://iowasudas.org) and other
  standards the local jurisdiction or review authority accepts for the project type.
- Verifies that all data used are correct, fit the site, and match local requirements and the guidance in this manual,
  SUDAS and other applicable standards.
- Attaches a **cover sheet** with at least:
    1. Project name, address and city or county (local jurisdiction).
    2. Any project ID number assigned by the jurisdiction.
    3. The firm or agency preparing the report.
    4. The owner or client who authorized the report.
    5. The engineer's signed, dated and sealed certification, complying with Iowa Administrative Code 193C-6.1(542B).
       Draft or preliminary versions need not be signed if the page with the seal is clearly marked "PRELIMINARY".
- Includes a **table of contents** listing the parts below and every appendix.
- Addresses **every** heading in the outline. If a heading does not apply, says so, with a short reason where useful.
- Puts detailed calculations and supporting information in **appendices** attached to the plan.

!!! info "Wording"

    1.05 says the plan "shall be prepared by the Engineer of Record" and uses "will" for the engineer's duties.
    Elsewhere the manual calls itself a guideline, not a standard. How firm this wording should be is an open
    question for the committee (C-061). Local ordinances decide what is required.

### Review by the jurisdiction

- Each jurisdiction or review agency sets its own process to receive and review stormwater management plans.
- The review checks whether the plan is consistent with locally adopted design standards and requirements. It is
  **not** full acceptance of the improvement plans, alignments, grades or other design elements.
- The Engineer of Record keeps sole responsibility for the project design and every calculation in the plan.

### Rounding

Round reported routing results to a sensible number of significant digits. This is up to the designer; suggested:

- **Flow rates (cfs):** {{ v('cp_round_flow_rule') }}.
- **Volumes (cf):** {{ v('cp_round_volume_rule') }}.

## Plan contents

Organize the plan in this order unless the local jurisdiction changes it.

- If more than one table of a type is needed, add a letter (Table 1a, 1b, and so on).
- For a site draining to more than one location or BMP, give separate tables for the watershed draining to each.

The blank tables below match 1.05. The [Word template](#template) holds the same tables with example entries.

### I. Project description

- The project and its purpose.
- A summary of the local stormwater management requirements.
- Whether the project considers future development in the watershed: are the practices meant to manage runoff from
  future phases, or will more practices be built later? How far were existing upstream or downstream practices
  considered?
- How runoff from upstream off-site areas is handled: is it detained, or are adjustments made to pass it through the
  practice?

??? info "Table 1.05-3.1. Site areas (one column per outfall)"

    | Parameter | Unit | Watershed #1 | Watershed #2 |
    | --- | --- | --- | --- |
    | On-site area | ac | | |
    | Upstream off-site area | ac | | |
    | Direct discharge area | ac | | |

### II. Summary of project impacts

A short summary of the expected changes in hydrology and the practices used to reduce harm. Complete Table 1.05-3.2
from the project calculations; it draws on later parts of the plan. "Required" values come from the jurisdiction's
application of this manual, adjusted for upstream off-site flow and direct discharge (see Parts III.G, IV.B and V.C).

??? info "Table 1.05-3.2. Stormwater management summary (one per BMP)"

    | Storm | Item | Required | Provided |
    | --- | --- | --- | --- |
    | Rev | Recharge volume | | |
    | WQv | Water quality volume | | |
    | CPv (1-year) | Maximum peak release rate (at outlet) | | |
    | | Maximum storage, site watershed total (watershed-in) | | |
    | | High-water elevation in the BMP | | |
    | 10-year | Maximum peak release rate (at outlet) | | |
    | | Maximum storage, site watershed total (watershed-in) | | |
    | | High-water elevation in the BMP | | |
    | 100-year | Maximum peak release rate (at outlet) | | |
    | | Maximum storage, site watershed total (watershed-in) | | |
    | | High-water elevation in the BMP | | |
    | | Auxiliary spillway elevation | | |
    | | Crest of dam elevation | | |

    For the watershed area treated by the BMP. Allowable release rate calculations are in Part V.C.

    The table summarizes only the CPv, 10-year and 100-year storms. Table 1.05-3.16 covers all of them.

### III. Pre-project site conditions

**A. Soils**

1. **Soil types and hydrologic soil groups.** Describe site soils, including drainage. Use the best information
   available (geotechnical reports or county soil maps). Put soil maps in Appendix F. Complete Table 1.05-3.3.
2. **Depth to water table.** Seasonal groundwater levels, which affect grading, buildings and infiltration practices.
3. **Hydric soils.** Any areas or soil types with hydric properties.
4. **Soils for infiltration practices.** Tests or information used to estimate subsoil infiltration rates; estimated
   infiltration and percolation rates or hydraulic conductivity of surface and subsurface soils; any sandy soils with
   high percolation rates. See [Infiltration site evaluation](../infiltration/site-evaluation.md).
5. **Bedrock or karst.** Depth to bedrock or karst, from soil surveys or geotechnical reports.

??? info "Table 1.05-3.3. Site soil properties"

    | Soil classification | Area (ac) | Hydrologic soil group |
    | --- | --- | --- |
    | | | |
    | Site total | | |

**B. Site vegetation.** Existing surface cover (farmstead, row crops, woodland, native prairie, savanna and so on).
For woodland or prairie, describe it (volunteer growth, small trees, mature trees, invasive species, restored prairie,
historic prairie remnant). Note any information on wetlands (National Wetlands Inventory maps, delineation report).

**C. Topography and drainage.** Slopes, ridgelines and drainage patterns. Note critical or unstable slopes. Some
jurisdictions have sensitive-area or slope ordinances that this part should answer. Topographic maps may go in
Appendix E.

**D. Streams and floodplains**

1. Perennial or intermittent streams and concentrated flow paths through the work area.
2. **Receiving water:** the first named stream or waterbody downstream, and its approximate distance.
3. **FEMA flood map:** map number, revision date and flood zone, from the
   [FEMA Flood Map Service Center](https://msc.fema.gov/portal/home). Attach maps in Appendix H. DNR mapping
   resources are also available.
4. Expected floodplain protection or stream buffer requirements.
5. Grading, obstructions or changes in these areas, with any mitigation or permits, including state or local
   floodplain construction permits. Along a perennial stream or river, consider historic aerial photos to review past
   stream locations (Appendix H).

**E. Historic (natural) site conditions.** Describe them, and the curve numbers or other loss parameters used for the
natural condition, per the [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) or local ordinance.

**F. Existing site conditions.** Land uses and impervious cover, especially anything that drives the choice of loss
parameters. See [Curve number and TR-55](../hydrology/curve-number-tr55.md) and
[Soil health](../planning/principles/soil-health.md). Details in Appendices A and E. Complete Table 1.05-3.4, one per watershed
where the site drains to more than one outlet or BMP.

??? info "Table 1.05-3.4. Existing site conditions"

    | Parameter | Unit | Watershed #1 |
    | --- | --- | --- |
    | Total site area | ac | |
    | Row crop agriculture | ac | |
    | Woodland | ac | |
    | Natural | ac | |
    | Lawns or open spaces | ac | |
    | Impervious surfaces | ac | |
    | Impervious | % | |
    | Weighted curve number (or other loss parameter) | | |
    | Time of concentration | min | |

**G. Contributing off-site drainage.** Describe the watersheds where flow enters the site, and any practices in them.
Complete Table 1.05-3.5. Upstream conditions may change over time, so both existing and future conditions may be
needed to understand how a practice will work right after construction and later. Off-site flow can change the
allowable release from the site's practices; the method is on [Off-site flow](../hydrology/offsite-flow.md).

??? info "Table 1.05-3.5. Upstream off-site conditions"

    Separate tables may be needed for existing and future conditions.

    | Parameter | Unit | Watershed #1 | Watershed #2 |
    | --- | --- | --- | --- |
    | Total area | ac | | |
    | Row crop agriculture | ac | | |
    | Woodland | ac | | |
    | Natural | ac | | |
    | Lawns or open spaces | ac | | |
    | Impervious surfaces | ac | | |
    | Impervious | % | | |
    | Weighted curve number (or other loss parameter) | | | |
    | Time of concentration | min | | |

??? info "Off-site scenarios A, B and C: what to use for allowable release rates"

    Scenarios are defined in 3.01-5.C; see [Off-site flow](../hydrology/offsite-flow.md).

    | Scenario | CPv | Qp and Qf |
    | --- | --- | --- |
    | **A** | Natural upstream off-site volume + developed on-site volume (for the CPv release rate); developed peak rate for the entire watershed. | Natural rate for the entire watershed (no off-site information needed). |
    | **B** | Existing upstream off-site rate and volume + developed on-site rate and volume; developed peak rate for the entire watershed. | Existing upstream off-site rate + natural rate for on-site areas. |
    | **C** | Current: existing upstream off-site rate + natural rate for on-site areas. Future: natural upstream off-site volume + developed on-site volume; developed peak rate for the entire watershed. | Current: existing upstream off-site rate + natural rate for on-site areas. Future: natural rate for the entire watershed. |

    Some jurisdictions add other rules for larger storms, such as not exceeding the 5-year existing rate. Check the
    local ordinance (see the open issue on release rates, C-006).

Enter the model results for upstream off-site areas in Table 1.05-3.6, one per detention BMP or point of discharge.
Use them to calculate the allowable release rate (Part V.C; details in Appendix C).

??? info "Table 1.05-3.6. Upstream off-site hydrologic summary"

    | Storm | Rainfall (in) | Natural peak (cfs) | Natural volume (cf) | Existing peak (cfs) | Existing volume (cf) | Developed peak (cfs) | Developed volume (cf) |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | WQv | {{ v('wq_rainfall_in', 'value') }} | | | | | | |
    | CPv (1-year) | | | | | | | |
    | Qp (2-year) | | | | | | | |
    | Qp (5-year) | | | | | | | |
    | Qp (10-year) | | | | | | | |
    | Qf (25-year) | | | | | | | |
    | Qf (50-year) | | | | | | | |
    | Qf (100-year) | | | | | | | |

    1.05 marks the "Developed" heading with an asterisk but gives no footnote. For off-site areas it presumably means
    future developed conditions (see Scenario C).

**H. Other site issues.** Other sensitive resources, water quality issues or downstream conveyance limits considered in
the design.

!!! note cr "Natural resource inventory"
    1.04 (2024) asks for a **natural resource inventory** early in design, but 1.05 (2020) has no place for it. Part III
    is the natural home: soils, slopes, wetlands, floodplains, streams and their past paths, existing woodland and
    prairie, and cultural resources. DNR's Natural Resource Inventory example maps (file 7415) show what to collect.
    See [Site planning and better site design](../planning/better-site-design.md).

### IV. Proposed site conditions

**A. Overall site.** Describe the proposed conditions, including planned soil management and restoration, which sets
the curve numbers for open space (see [Soil health](../planning/principles/soil-health.md)). Details in Appendices A and E.
Complete Table 1.05-3.7, one per watershed where needed.

- <span class="cr">:material-snowflake: **Winter:** Show where plowed snow will be stored and where its meltwater goes. Keep snow
  storage off stormwater practices that are damaged by sand or salt, and say which practices are salt-sensitive. See
  [Winter operations and low-salt design](../planning/principles/winter.md).</span>

??? info "Table 1.05-3.7. Proposed site conditions"

    | Parameter | Unit | Watershed #1 | Watershed #2 |
    | --- | --- | --- | --- |
    | Total site area | ac | | |
    | Woodland | ac | | |
    | Natural | ac | | |
    | Lawns or open spaces | ac | | |
    | Impervious surfaces | ac | | |
    | Impervious | % | | |
    | Curve number (or other loss parameter) | | | |
    | Time of concentration | min | | |

!!! note cr "Soil management plan"
    1.04 (2024) and 3.01 ask for a **soil management plan** showing which areas are protected and how disturbed soils
    are restored. 1.05 has no appendix for it. Add it as an appendix (or attach it to Appendix A, where the open-space
    curve numbers are justified). See [Soil quality restoration](../site-design/soil-quality-restoration.md). Use the
    [Topsoil management plan](../tools/topsoil-management-plan.md) for the topsoil part.

**B. Direct discharge areas.** Describe any parts of the site that leave without passing through a practice. The
allowable release from on-site practices may need to be reduced to offset them (see
[Off-site flow](../hydrology/offsite-flow.md) and 3.01-5.A). Summarize the calculation in Part V.C; details in
Appendix C. Complete Table 1.05-3.8.

??? info "Table 1.05-3.8. Direct discharge summary"

    | Parameter | Unit | Area #1 | Area #2 |
    | --- | --- | --- | --- |
    | Direct discharge area | ac | | |
    | Woodland | ac | | |
    | Natural | ac | | |
    | Lawns or open spaces | ac | | |
    | Impervious surfaces | ac | | |
    | Impervious | % | | |
    | Curve number (or other loss parameter) | | | |
    | Time of concentration | min | | |

### V. Stormwater modeling

**A. Models used.** List the software. Detention routing models should use NRCS TR-55 computational methods unless the
jurisdiction approves another model. See [Storage routing](../components/storage-routing.md) and
[Choosing a hydrology method and software](../hydrology/index.md#which-software-fits).

**B. Parameters**

1. **Time of concentration:** the method used ([Time of concentration](../hydrology/time-of-concentration.md)).
   Details in Appendices A or C.
2. **Precipitation:** the rainfall depths and distribution used for detention and conveyance
   ([Iowa design rainfall](../hydrology/rainfall.md)). Complete Table 1.05-3.9.
3. **Rainfall losses:** the loss method and parameters ([Rational method](../hydrology/rational-method.md),
   [Curve number and TR-55](../hydrology/curve-number-tr55.md)). Complete Tables 1.05-3.10 and 1.05-3.11 as needed.

??? info "Tables 1.05-3.9 to 1.05-3.11. Rainfall and losses"

    **Table 1.05-3.9. Design rainfall**

    | Storm | Rainfall (in) |
    | --- | --- |
    | 1-year | |
    | 2-year | |
    | 5-year | |
    | 10-year | |
    | 25-year | |
    | 50-year | |
    | 100-year | |
    | 500-year | |

    **Table 1.05-3.10. Hydrologic model rainfall losses**

    | Surface cover | Runoff loss coefficient |
    | --- | --- |
    | Natural conditions | |
    | Row crop agriculture | |
    | Open spaces | |
    | Impervious surfaces | |

    **Table 1.05-3.11. Rational method runoff coefficients**

    | Surface cover | C value |
    | --- | --- |
    | Open spaces | |
    | Row crop agriculture | |
    | Impervious surfaces | |

**C. Release rate calculations.** For each site or subwatershed, summarize how the allowable release rate was
found: usually the local requirement, adjusted for upstream off-site flow (Part III.G) and direct discharge (Part IV.B).
Say which off-site scenario applies. Details in Appendix C. Complete Table 1.05-3.12 for each detention practice.

??? info "Table 1.05-3.12. Release rate calculation summary"

    | Storm | Allowable release for on-site areas (cfs) | Adjustment for upstream off-site areas (cfs) | Deduction for direct discharge from on-site areas (cfs) | Adjusted allowable release from the practice (cfs) |
    | --- | --- | --- | --- | --- |
    | 1-year (CPv) | | | | |
    | 2-year | | | | |
    | 5-year | | | | |
    | 10-year | | | | |
    | 25-year | | | | |
    | 50-year | | | | |
    | 100-year | | | | |

### VI. Stormwater management approaches

**A. Recharge volume.** Describe the structural and non-structural practices used to meet local recharge volume (Rev)
requirements ([Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md)). Complete Table 1.05-3.13. Details in
Appendix B.

**B. Water quality volume.** Describe the practices used to meet local water quality volume (WQv) requirements
([Water quality volume](../hydrology/water-quality-volume.md)). If the same practices serve Rev, refer to Part VI.A.
Complete Table 1.05-3.14. Details in Appendix B.

- <span class="cr">:material-snowflake: **Winter:** Note which water quality practices receive plowed snow or salty runoff, and how they
  are protected (salt-tolerant plants, pretreatment for winter sand, low-salt maintenance).</span>

??? info "Tables 1.05-3.13 and 1.05-3.14. Rev and WQv summaries"

    **Table 1.05-3.13. Recharge volume summary**

    | BMP type or identification | Recharge volume retained by BMP (cf) |
    | --- | --- |
    | | |
    | Recharge volume retained by BMPs (cf) | |
    | Site recharge volume target (cf) | |
    | % of site recharge volume retained | |

    **Table 1.05-3.14. Water quality volume summary**

    | BMP type or identification | Water quality volume treated by BMP (cf) |
    | --- | --- |
    | | |
    | Water quality volume treated by BMPs (cf) | |
    | Site water quality volume requirement (cf) | |
    | % of site water quality volume treated | |

**C. Detention practices.** Describe the practices that provide extended detention of the channel protection volume
(CPv) or control overbank and extreme floods (Qp and Qf). See [Storage and detention](../detention/index.md). Details in
Appendix C. For each detention practice or point of discharge, complete:

- **Table 1.05-3.15**, hydrologic summary: flow into the practice before detention.
- **Table 1.05-3.16**, compliance review: allowable release (matching Table 1.05-3.12), proposed outflow, water level
  and highest temporary storage.
- **Tables 1.05-3.17 and 1.05-3.18**, stage-storage: permanent pool ("dead" storage; omit if there is no permanent
  pool) and temporary ("live") storage.
- **Table 1.05-3.19**, outlet control: each stage of the outlet. See [Outlet structures](../components/outlets.md).

??? info "Tables 1.05-3.15 to 1.05-3.19. Detention summaries"

    **Table 1.05-3.15. Hydrologic summary** (flow into the practice, before detention)

    | Storm | Rainfall (in) | Natural peak (cfs) | Natural volume (cf) | Existing peak (cfs) | Existing volume (cf) | Developed peak (cfs) | Developed volume (cf) |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | WQv | {{ v('wq_rainfall_in', 'value') }} | | | | | | |
    | CPv (1-year) | | | | | | | |
    | Qp (2-year) | | | | | | | |
    | Qp (5-year) | | | | | | | |
    | Qp (10-year) | | | | | | | |
    | Qf (25-year) | | | | | | | |
    | Qf (50-year) | | | | | | | |
    | Qf (100-year) | | | | | | | |

    Developed: flow into the proposed practice, before detention release control.

    **Table 1.05-3.16. Stormwater compliance review**

    | Storm | Allowable release rate (cfs) | Proposed outflow (cfs) | Water surface elevation (ft) | Highest temporary storage (cf) | Highest temporary storage (watershed-in) |
    | --- | --- | --- | --- | --- | --- |
    | 1-year (CPv) | | | | | |
    | 2-year | | | | | |
    | 5-year | | | | | |
    | 10-year | | | | | |
    | 25-year | | | | | |
    | 50-year | | | | | |
    | 100-year | | | | | |

    Storage above the permanent pool or the lowest basin surface. Watershed-inches: see
    [Storage routing](../components/storage-routing.md#documentation-for-review).

    **Table 1.05-3.17. Permanent pool stage-storage** (below the permanent pool only)

    | Elevation (ft) | Contour area (sf) | Incremental volume (cf) | Cumulative volume (cf) |
    | --- | --- | --- | --- |
    | | | | |

    **Table 1.05-3.18. Temporary stage-storage** (temporary detention only)

    | Elevation (ft) | Contour area (sf) | Incremental volume (cf) | Cumulative volume (cf) |
    | --- | --- | --- | --- |
    | | | | |
    | Total permanent pool storage (cf) | | | |
    | Combined permanent pool and temporary storage (cf) | | | |

    **Table 1.05-3.19. Outlet control**

    | Control stage | Elevation | Size | Type | Notes |
    | --- | --- | --- | --- | --- |
    | 1 | | | | |
    | 2 | | | | |
    | 3 | | | | |
    | 4 | | | | |
    | 5 | | | | |
    | 6 | | | | Auxiliary spillway |
    | 7 | | | | Dam crest |

### VII. Stormwater conveyance design

Describe the methods used to size culverts, storm sewers, inlets and channels. Details in Appendices A, D and E.

### VIII. Downstream analysis

If a downstream routing analysis is required, describe the findings. See
[Downstream hydrologic assessment](../hydrology/downstream-assessment.md).

- If no downstream conveyance limits are found, a downstream assessment may not be required (unless the jurisdiction
  asks). This can be the case when (1) post-project release rates meet the CPv extended detention guidelines, and
  (2) peak releases for the Qp and Qf storms are below those from the on-site area with curve number
  {{ v('natural_cn_local_cap', 'value') }} and natural-condition Tc. 1.04 (2024) states the waiver differently; see the
  open issue C-068. If an analysis is required, summarize it here and put the calculations in Appendix C.

### IX. Other relevant information

Anything else relevant, including a summary of past studies used as a basis for the report. Attach PDF copies
(Appendix K).

### X. Appendices

| Appendix | Contents |
| --- | --- |
| **A. Subarea land use calculations** | How land uses (open space and impervious cover) give the loss parameters for existing and post-project conditions. Calculations for each routing subarea (usually curve numbers) and for sizing inlets and pipes (curve numbers or rational C). Time of concentration may go here, or in Appendix C if computed in the model. |
| **B. Rev and WQv calculations** | How the Rev and WQv requirements were calculated from Appendix A, with sizing calculations for each structural and non-structural practice. See [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md). |
| **C. Hydrograph model input and output** | Model inputs and resulting outputs, as listed on [Storage routing: documentation for review](../components/storage-routing.md#documentation-for-review). Highlight key values in text output: areas, curve numbers, Tc, network connections, stage-storage-discharge, outlet controls, peaks and volumes. Include allowable release calculations with off-site and direct discharge adjustments, and any downstream analysis. |
| **D. Storm sewer, intake and culvert calculations** | Pipe, culvert and inlet sizing. Where the system will not carry the design storm without surcharge, a pressure-flow (hydraulic grade line) model may be required. Erosion protection at pipe outfalls. Inlet sizing and spacing along streets, including gutter spread. Calculations for minimum protection elevations (MPEs) of structures near channels, inlets or BMPs. Analysis of swales, channels and catastrophic overflow paths to set 100-year easements or check the need for erosion protection. Follow local requirements and SUDAS. |
| **E. Watershed and drainage maps** | No larger than {{ v('cp_swmp_map_max_size') }}, at a measurable scale. Watershed and subwatershed boundaries and the Tc flow path. Areas draining to each BMP and to each inlet or culvert (separate maps if clearer). Pre- and post-project boundaries and topography. Off-site areas entering the site (separate sheet if large). Labels consistent with the storm network numbering on the plans and with the routing model; area and loss parameter labeled for each subarea. Post-project maps show catastrophic overflow paths at all low points and how flow above inlet or pipe capacity is carried through the site. |
| **F. Soil maps or geotechnical information** | NRCS Web Soil Survey maps showing the parameters used (HSG, depth to groundwater, erodibility), and relevant parts of geotechnical reports. |
| **G. Wetland information** | National Wetlands Inventory map, wetland delineation report or similar. |
| **H. Floodplain maps** (if needed) | FIRM excerpt if the site is in a Special Flood Hazard Area. Historic aerial photos used to evaluate stream migration. |
| **I. Permit documentation** | Evidence that required federal or state permits (floodplain, dam construction, Section 404) are being pursued or have been obtained. See [Regulations and permits](../stormwater-in-iowa/regulations.md). |
| **J. Maintenance plan** | <span class="cr">Maintenance plans for the BMPs, as the jurisdiction or funding source requires. See [Maintenance and ownership](../planning/principles/maintenance.md). :material-snowflake: **Winter:** include winter tasks: snow storage locations, spring sediment cleanout, outlet ice checks and the salt-reduction practices the owner will follow.</span> |
| **K. Past related studies** | PDF copies of past studies used as a basis for the plan. |
| <span class="cr">**L. Practice inventory and as-built certification**</span> | <span class="cr">One row per practice in the inventory sheet below, and the as-built certification once construction is complete. See [What the city needs after construction](#what-the-city-needs-after-construction).</span> |

!!! note cr "Minimum content of the maintenance plan"
    1.05 asks only that a maintenance plan be attached. A minimum list would make plans easier to review: the
    responsible party and contact, legal access, an inspection and maintenance schedule for each practice, the
    winter items above, sediment disposal, and how records are kept. The shared list belongs on
    [Maintenance and ownership](../planning/principles/maintenance.md).

## What the city needs after construction

<div class="cr" markdown>

Cities with an MS4 permit must make sure the practices in an approved plan are built and kept working over the
long term (MCM 5; see [MS4 programs](../stormwater-in-iowa/regulations.md#ms4-programs)). Most do this by keeping an
inventory of public and private practices, requiring as-built certification, recording maintenance agreements, and
inspecting. A project plan that hands the city this information in a standard form saves the city from rebuilding it
later from plan sheets. Cities without an MS4 permit need the same information to enforce maintenance agreements.

The plan should give the city:

1. **A practice inventory sheet** (Appendix L): one row per practice, in the format below, so the city can load it
   into its inventory.
2. **The maintenance plan** (Appendix J) and the recorded maintenance agreement, covenant or easement, with its
   recording reference. See [Maintenance and ownership](../planning/principles/maintenance.md#agreements-and-maintenance-plans).
3. **As-built certification** after construction: [record drawings](../planning/principles/construction.md#record-drawings-as-builts)
   and the engineer's statement that each practice was built as approved, or a list of the differences. Submit
   it on the schedule the jurisdiction sets.
4. **Changes to the approved plan** made during construction, submitted for review before the change is built, as
   the jurisdiction's procedure requires. Update the inventory sheet to match.
5. <span class="cr">*Proposed addition:* **Minimum lowest opening elevations** for lots next to flow paths, swales,
   practices and basins, so building permits and lot inspections can check window wells, walkouts and other openings
   lot by lot ([openings next to flow paths](../planning/principles/safety.md#openings-next-to-flow-paths)).</span>

??? info "Practice inventory sheet (one row per practice)"

    | Field | Example entry |
    | --- | --- |
    | Practice ID (matching the plan sheets and Table 1.05-3.2) | BMP-1 |
    | Practice type (use the names in this manual) | Wet pond with forebay |
    | Location (address or lot, and latitude and longitude of the outlet) | Outlot A |
    | Drainage area and impervious area treated (ac) | |
    | Criteria the practice meets (Rev, WQv, CPv, Qp, Qf) | WQv, CPv, Qp, Qf |
    | Owner and party responsible for maintenance, with contact | Homeowners association |
    | Maintenance agreement or easement recording reference | |
    | Access route to the practice | |
    | Construction completed; as-built certification date | |
    | Inspection frequency set in the maintenance plan | |
    | :material-snowflake: Snow storage restrictions and salt-sensitive components | No snow storage on bench; native plantings |

</div>

## Plan integration

The stormwater management plan may call for design information on the preliminary plat, site plan or construction documents. Those documents
should:

1. Label and number culverts, storm structures and pipes the same way as the stormwater management plan's calculations and maps. Structure
   types, pipe slopes, lengths and sizes match the stormwater management plan.
2. Detail every stormwater control structure. Sizes and elevations of each control stage match the stormwater management plan summary and
   model input.
3. Show erosion protection at pipe outfalls, labeled with area, depth, quantity and material.
4. Show the expected 100-year high-water contour on the grading plan, to define overflow paths and the extent of
   surface water flowage or drainage easements. Show and label required easements.
5. Set finished floor or minimum protection elevations for structures or lots near regulatory floodplains or projected
   100-year high water.
6. Show and label Special Flood Hazard Area boundaries from the FIRM.
7. <span class="cr">:material-snowflake: Show snow storage areas on the site or grading plan.</span>

## Template

[:material-file-word: Download the stormwater management plan template (Word, Iowa DNR, 2020)](https://www.iowadnr.gov/media/7418/download){ .md-button }

The template follows the outline above, part for part. Its conventions:

- Grey boxes (†): text to edit.
- Orange text (‡): example responses to replace or delete. These are a useful teaching set, for example sample
  ordinance requirements, soils tables, off-site scenarios and an outlet-stage table.
- Blue text (††): directions for completing tables, to delete when done.
- The engineer adds the cover sheet and table of contents.

!!! warning "Known issues in the template"

    - The template numbers its tables 1 to 18; 1.05 numbers them 1.05-3.1 to 1.05-3.19 (1.05 has a separate
      rational-method table). This page uses the 1.05 numbers (C-120).
    - Some example entries contain errors: Table 7's example values are shifted by one row, Table 6 has "1,210,00",
      Table 2's example rows say watershed-inches but hold cubic feet, blank Table 12 is pre-filled, and Appendix G
      still carries a draft note ("need to discuss") (C-089). Check example values before reusing them.
    - The template has no section for the natural resource inventory or the soil management plan (see the proposed
      additions above).

    Plan: generate the template and an online plan form from the same source as this page, so they cannot drift
    apart.

## Corrections

!!! warning "Correction"

    1.05 has leftover references from an earlier draft. On this page:

    - "Relevant information from Table 6" means Table 1.05-3.6.
    - "Part V.3" (direct discharge) means Part V.C.
    - "Table 1.05-17 may be omitted" means Table 1.05-3.17.
    - Appendix C says the required model information "is detailed in ISWMM Section 9.03-7". There is no 9.03-7; the
      list is the documentation list in 9.03-3, now on [Storage routing](../components/storage-routing.md#documentation-for-review) (C-113).
    - "NDPES" is NPDES. "COSESCO" is a local construction site erosion and sediment control ordinance or permit.
    - Tables 1.05-3.1 and 1.05-3.4 are both titled "Existing Site Conditions"; Table 1.05-3.1 is a site area summary
      and is retitled above.

!!! note cr "Voluntary practices"
    A practice an HOA or homeowner adds voluntarily on land that is already built out, such as a rain garden in a
    common area, generally has no regulatory requirement and needs no stormwater management plan. See
    [For HOA boards and property owners](../stormwater-in-iowa/hoa-guide.md#required-practices-and-voluntary-additions).

!!! question "For the committee"

    - **Storms in Table 1.05-3.2.** The summary covers only the CPv, 10-year and 100-year storms. Should it list all
      Unified Sizing Criteria storms, or say why not?

## References

- Iowa Department of Natural Resources. *Stormwater Management Plan Template* (Word). 2020.
- Iowa Department of Natural Resources. *Natural Resource Inventory Example Maps.* 2021.
- Iowa Administrative Code 193C-6.1(542B), engineer's seal and certification.
- FEMA Flood Map Service Center: <https://msc.fema.gov/portal/home>.
- USDA NRCS Web Soil Survey: <https://websoilsurvey.nrcs.usda.gov>.
