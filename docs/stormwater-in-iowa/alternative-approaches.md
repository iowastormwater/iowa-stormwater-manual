# Alternative compliance approaches

The [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) are written for the most common case: each
site manages its own runoff with practices on the site, sized for standard design storms. Some
cities and counties may want to offer other ways to meet the same goals. Below are options
a local jurisdiction may choose to offer. None is required by this manual. Whether an
option is available, and how it works, depends on the city or county.

!!! info cr "New section"
    This section is new. The original manual mentions some of these ideas briefly (waivers and fee in
    lieu in the 2009 downstream assessment text, and waivers in 1.04), but does not describe them.
    The headings below give the content to develop;
    each option should end up with design guidance, an Iowa example and a short "how a city sets this
    up" checklist.

!!! abstract "At a glance"

    | Option | How it differs from the standard approach | Role of the city or county | Role of the developer | Best suited to |
    | --- | --- | --- | --- | --- |
    | [Design storm of record](#design-storm-of-record) | Adds a local historical storm as an extra design check | Picks the storm and publishes its rainfall | Checks the site design against it | Areas where a known storm caused flood damage |
    | [City- or watershed-wide model](#city-or-watershed-wide-model) | The city's model replaces each site's own downstream analysis | Builds and keeps the model current | Adds the site to the model, or uses its results | Cities with a calibrated hydrologic and hydraulic model |
    | [Regional facilities and fee in lieu](#regional-facilities-and-fee-in-lieu) | A shared practice downstream replaces some on-site practices | Builds and maintains the regional practice | Pays a fee or a share of the cost | Infill and redevelopment; subwatersheds with a planned regional basin |
    | [Other approaches](#other-approaches) | Varies | Sets the rules | Varies | Credit banking, off-site mitigation, stormwater utility credits |

## Design storm of record

A **design storm of record** is an actual historical storm, usually one that caused local flooding,
used as an additional design check. It does not replace the standard NOAA Atlas 14 design storms
used for the [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md); it adds a local, recognizable
event to them.

Content to develop:

- **When it helps:** communities with a well-documented damaging storm (for example, a flood that
  residents and council members remember) where a design check against that storm is easier to
  explain than a return period.
- **How to define the storm:** rainfall depth and duration from gauges or radar, its time
  distribution, the area it covered, and how its depth compares with Atlas 14 depths (its
  approximate return period). Document the source data so every designer uses the same storm.
- **How designers use it:** typically as a check on overflow paths, freeboard and the
  [extreme flood](../hydrology/unified-sizing-criteria.md) protection (Qf) element, not as a sizing storm for water quality
  or channel protection.
- **Relationship to changing rainfall:** a storm of record can show that design storms are being
  exceeded in practice; link to [Larger storms and changing rainfall](../planning/principles/larger-storms.md).
- **Tools:** the planned site credit and BMP comparison calculator can include an optional storm of
  record alongside the standard design storms.
- :material-snowflake: **Winter:** note whether the storm fell on frozen or snow-covered ground, which
  changes runoff and may make a spring rain-on-snow event the more useful storm of record.

## City- or watershed-wide model

Some cities keep a **calibrated hydrologic and hydraulic model** of their storm sewers, channels and
detention basins. Instead of each developer studying downstream effects alone, the developer adds the
site to the city's model, and the model shows the effect on the whole system.

Content to develop:

- **What it replaces:** the site-by-site [downstream hydrologic assessment](../hydrology/downstream-assessment.md)
  (the ten-percent rule), and in some cases the choice of release rates, which the model can set by
  subwatershed based on downstream capacity.
- **Benefits:** shows cumulative effects of many developments, finds where detention helps or hurts
  (timing of peaks), lets the city plan regional practices, and gives consistent answers to every
  applicant.
- **What the city needs:** a model custodian; software and version (for example HEC-HMS, SWMM,
  PCSWMM, ICPR or similar; see [Choosing a hydrology method and software](../hydrology/index.md#which-software-fits)); calibration data; an
  update cycle; data and submittal standards (subcatchment format, curve numbers, time of
  concentration method, rainfall); and a policy on who pays for model runs.
- **What the developer submits:** site subcatchments and practices in the model's format, and the
  model results showing the required performance at specified points.
- **Limits:** a model shows peak flows and volumes; it does not replace on-site
  [water quality volume](../hydrology/water-quality-volume.md) and channel protection practices unless the city's
  policy says so.

## Regional facilities and fee in lieu

In a **fee in lieu** program, a developer pays a fee instead of building some on-site practices,
and the city or county uses the fees to build and maintain a **regional practice** that serves the
same subwatershed. A city- or watershed-wide model is often how a city sizes the regional practice and
sets the fee.

Content to develop:

- **Which criteria can be met regionally:** flood control (Qp and Qf) is the most common. Water
  quality (WQv) and channel protection (CPv) protect the stream reach right below the site, so they are
  usually kept on site or met in the same small subwatershed, upstream of the stream they protect.
- **Where it fits:** infill and redevelopment sites with little room; subwatersheds where the city has
  built, or has committed to build, a regional basin, wetland or regenerative conveyance project.
- **Setting the fee:** for example cost per cubic foot of storage or per acre of impervious area,
  including land, construction and long-term maintenance; how and when the fee is updated.
- **Timing:** the regional practice should be built before or with the development it serves, or the
  site should provide interim controls.
- **Accounting:** tracking which sites paid into which facility, the capacity left, and reporting
  (MS4 permit reporting where it applies).
- **Ownership and maintenance:** who owns and maintains the regional practice; see
  [Maintenance and ownership](../planning/principles/maintenance.md).

## Other approaches

- **Credit banking and trading:** a developer or the city builds extra treatment or storage in one
  place and sells or applies the credit elsewhere in the same watershed.
- **Off-site mitigation:** treating an equal or larger area of existing untreated development nearby
  when on-site practices are not practical.
- **Stormwater utility credits:** reduced utility fees for properties that manage runoff on site.
- **Waivers:** 1.04 lets a jurisdiction waive channel protection where a site discharges directly to
  a lake, and relax flood control where downstream capacity allows, based on a downstream analysis.
  See [For local jurisdictions](jurisdictions.md).

## How a city or county sets up an option

- Decide which criteria the option covers, and in which subwatersheds.
- Write the option into the local ordinance or policy, within state and federal law.
- Publish the technical standards designers must follow (model format, storm of record data, fee schedule).
- Review the option periodically, using what the city learns from built projects.

## Related pages

- [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md)
- [Downstream hydrologic assessment](../hydrology/downstream-assessment.md)
- [Off-site flow](../hydrology/offsite-flow.md)
- [For local jurisdictions](jurisdictions.md)
- [Credits for site design](../hydrology/credits.md)
- [Choosing a hydrology method and software](../hydrology/index.md)
