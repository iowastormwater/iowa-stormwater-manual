---
title: Storage and detention overview
description: What stormwater detention does, how detention practices meet the Unified Sizing Criteria, how the types compare, and what to settle before design.
---

# Storage and detention overview

Stormwater detention is the temporary storage of runoff to lower the peak rate of flow leaving an area. Runoff is
collected where there is room to hold it, and an outlet structure limits how fast it is released downstream. Because
water flows out more slowly than it flows in, the water level rises during the storm. Once outflow is larger than
inflow, the level falls again (drawdown).

This part of the manual covers practices whose main job is storage: dry and extended dry detention basins, wet ponds,
stormwater wetlands, underground detention, and hybrids and retrofits. This page explains why detention is needed,
compares the practice types and lists what to settle before design starts.

<figure markdown>
  ![Line chart of flow rate (cfs) against time (minutes) for a 1-year storm. Inflow to the basin spikes to about 105 cfs; the extended detention outflow stays near the bottom of the chart and is spread over a much longer time.](../assets/images/detention/index/hydrograph-cpv-inflow-outflow.png){ loading=lazy }
  <figcaption>Figure 9.1-1. Inflow and outflow for a basin designed to the Unified Sizing Criteria, during the channel protection (CPv, 1-year) storm. Extended detention cuts the peak by more than {{ v('db_cpv_peak_reduction_pct') }} and releases the water over a long period.</figcaption>
</figure>

<figure markdown>
  ![Line chart of flow rate against time for the 100-year storm. Inflow peaks near 494 cfs; outflow peaks near 90 cfs and recedes more slowly.](../assets/images/detention/index/hydrograph-100yr-inflow-outflow.png){ loading=lazy }
  <figcaption>Figure 9.1-2. The same basin during the 100-year storm. Outflow is still far below inflow, but the percentage reduction is smaller than for the CPv storm. For every storm, the goal is a peak rate and hydrograph shape closer to natural conditions.</figcaption>
</figure>

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | Storage. Lowers peak flow rates downstream; some types also treat water quality or provide extended detention of small storms. |
    | **Unified Sizing Criteria** | Most detention practices can meet the channel protection (CPv) and flood criteria (Qp, Qf). Only some meet the water quality volume (WQv), and few reduce runoff volume (Rev). See [the comparison table](#how-detention-practices-meet-the-unified-sizing-criteria). |
    | **Practices** | [Dry and extended dry detention](dry-detention.md), [wet ponds](wet-ponds.md), [stormwater wetlands](wetlands.md), [underground detention](underground.md), [retrofits and hybrids](retrofits.md). [Infiltration basins](../infiltration/basins.md) can also detain. |
    | **First step** | [Estimate the storage needed](storage-estimating.md) early, so enough land is set aside. |
    | **Shared components** | [Outlet structures](../components/outlets.md), [embankments and spillways](../components/embankments.md), [outfalls](../components/outfalls.md), [storage routing](../components/storage-routing.md). |
    | **Winter** | <span class="cr">Basins are often used for snow storage, and ponds and wetlands collect salty meltwater. Plan for both from the start (see [Planning](#site-location-and-properties)).</span> |

## Why detention is needed

New roofs, drives, parking lots and streets, and soil compacted by grading, let less rain soak in. More of each storm
runs off, and it runs off more often. Pavement, gutters, storm sewers and engineered swales also move water faster,
so more of the runoff reaches a given point at once and the peak flow rises.

The change is largest for small, frequent storms. Large storms change too, but by a smaller percentage. Tables 9.1-1
and 9.1-2 show this for an 80-acre site that changes from natural (prairie) to agricultural to a mix of single- and
multi-family housing. The same site is used as the worked example on
[Dry and extended dry detention](dry-detention.md#sizing).

**Table 9.1-1. Runoff volume for the 80-acre example site** (increase is compared to natural conditions)

| Condition | Tc (min) | CN | 1-year volume (cf) | Increase | 10-year volume (cf) | Increase | 100-year volume (cf) | Increase |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Natural | 95 | 58 | 59,000 | | 298,000 | | 898,000 | |
| Agricultural | 38 | 74 | 221,000 | 275% | 623,000 | 109% | 1,417,000 | 58% |
| Developed | 22 | 83 | 364,000 | 517% | 846,000 | 184% | 1,715,000 | 91% |

**Table 9.1-2. Peak flow rate for the 80-acre example site**

| Condition | Tc (min) | CN | 1-year peak (cfs) | Increase | 10-year peak (cfs) | Increase | 100-year peak (cfs) | Increase |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Natural | 95 | 58 | 3 | | 26 | | 95 | |
| Agricultural | 38 | 74 | 42 | 1300% | 131 | 404% | 303 | 219% |
| Developed | 22 | 83 | 106 | 3433% | 249 | 858% | 494 | 420% |

<figure markdown>
  ![Line chart for the 1-year storm comparing three hydrographs. The developed condition peaks near 105 cfs, agricultural near 42 cfs and natural only a few cfs.](../assets/images/detention/index/hydrograph-cpv-land-use.png){ loading=lazy }
  <figcaption>Figure 9.1-3. Peak flow from developed, agricultural and natural conditions during the CPv (1-year) storm.</figcaption>
</figure>

<figure markdown>
  ![Line chart for the 100-year storm. The developed condition peaks near 494 cfs, agricultural near 303 cfs and natural near 95 cfs.](../assets/images/detention/index/hydrograph-100yr-land-use.png){ loading=lazy }
  <figcaption>Figure 9.1-4. The same comparison for the 100-year storm. The increase is still large, but smaller in percentage terms.</figcaption>
</figure>

Without detention, streams and storm sewers below a site get flashy flows more often. The results are channel erosion
and flash flooding that damage public and private property and infrastructure, followed by sediment problems and poor
water quality. Repairing eroded channels after the fact is expensive and disruptive: work is often near homes, trees
must come out and there is little room for equipment. It is far better to deal with these effects when the land use
changes. **Every project should review these effects and plan for the detention it needs.**

<figure markdown>
  ![A small creek behind a row of two-story homes. The near bank has collapsed into a vertical wall of bare soil several feet high, with debris and rocks in the channel below the back yards.](../assets/images/detention/index/streambank-erosion-central-iowa.jpg){ loading=lazy }
  <figcaption>Figure 9.1-5. Streambank and channel erosion caused by hydrologic change in an urbanizing area in central Iowa.</figcaption>
</figure>

!!! info "Two versions of the 80-acre example"

    Tables 9.1-1 and 9.1-2 come from the same model as the examples in 9.09, 9.10 and 9.11 (rainfall for Iowa
    "Region 8", one composite curve number of 83). 9.02 uses a second version of the 80-acre site, near Primghar
    (northwest Iowa rainfall, five sub-areas), so its numbers differ (for example, a 1-year developed volume of
    291,890 cf instead of 364,000 cf). Both are correct for their inputs. On this website each version is labeled:
    [Estimating detention storage](storage-estimating.md) uses the Primghar version, and the detention practice pages
    use the Region 8 version shown here. (Contradictions register: C-080.)

## How detention practices meet the Unified Sizing Criteria

The criteria are defined once on [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md). Each practice
page shows how that practice applies them. For detention:

- **Recharge volume (Rev):** reduce the volume of runoff from the {{ v('rev_depth_in') }} storm with practices that
  infiltrate, capture and reuse, or evaporate water. <span class="em em-target">Target</span>
- **Water quality volume (WQv):** capture and treat the runoff from the {{ v('wq_rainfall_in') }} storm. This treats
  runoff from about {{ v('wq_storm_exceedance_pct') }} of Iowa rainfall events.
  <span class="em em-essential">Essential</span> Some detention practices handle small, frequent storms much better
  than others. A practice chosen for detention may need to be paired with another practice to meet the Rev and WQv.
- **Channel protection volume (CPv):** lower the peak outflow from the {{ v('cpv_storm_return_yr') }}, 24-hour storm to
  more natural levels, to protect downstream channels from erosion. Most detention practices can do this with
  extended detention that drains the CPv over at least {{ v('cpv_drawdown_min_hr') }}.
  <span class="em em-essential">Essential</span>
- **Overbank and extreme flood protection (Qp and Qf):** limit peak rates for the {{ v('qp_storms_yr') }} and
  {{ v('qf_storms_yr') }} storms to natural rates (or the local standard). This lowers the risk of storm sewer
  surcharge, flooding and damage downstream. Detention practices do this with temporary storage behind an outlet that
  limits the release rate. 2-year storm: <span class="em em-essential">Essential</span> 5-year through 100-year storms:
  <span class="em em-target">Target</span> *(strongly recommended)*

<figure markdown>
  ![Collapsed, undercut streambank below a detention outlet: large broken limestone riprap sits loose on bare soil and a torn fabric liner hangs into the eroded hole.](../assets/images/detention/index/bank-erosion-overtopping.jpg){ loading=lazy }
  <figcaption>Figure 9.1-6. Bank erosion caused by a detention basin that overtops often.</figcaption>
</figure>

**Table 9.1-3. Which detention practices address each part of the Unified Sizing Criteria**

| Practice | Rev | WQv | CPv | Qp | Qf |
| --- | :-: | :-: | :-: | :-: | :-: |
| [Infiltration basins](../infiltration/basins.md) | PR | PR | PR | PO | PO |
| [Constructed stormwater wetlands](wetlands.md) | PO | PR | PO | PO | PO |
| [Traditional dry detention](dry-detention.md) | NA | NA | NA | PR | PR |
| [Extended dry detention](dry-detention.md) | NA | NA | PR | PR | PR |
| [Wet ponds](wet-ponds.md) | PO | PR | PR | PR | PR |
| [Combinations of water quality and quantity practices](retrofits.md) | PR | PR | PR | PR | PR |
| [Underground chamber systems](underground.md) | AD | AD | PR | PR | PR |
| [Detention retrofits](retrofits.md) | AD | AD | AD | AD | AD |

PR = primary application. PO = possible application. AD = may be adapted to address. NA = not typically applicable,
or little effect.

!!! info "Wet ponds and Rev"

    Table 9.1-3 lists Rev as a possible application for wet ponds. [Wet ponds](wet-ponds.md) (9.11) says a wet pond
    does not reduce runoff volume and must be paired with other practices for Rev, unless evaporation from the pool is
    counted with a [water balance](../components/water-balance.md). Treat Rev from a wet pond as the exception, not
    the rule.

## Types of detention practices

Large storms in Iowa have usually been handled with basins and ponds that did nothing for runoff volume or water
quality. Many other options can work together to meet the whole set of criteria. Table 9.1-4 compares them; details
are on each practice page.

**Table 9.1-4. Comparison of detention practice types**

| Type | What it is | Best suited when | Main limits |
| --- | --- | --- | --- |
| [Stormwater wetland](wetlands.md) | Constructed shallow marsh with deep and shallow zones; storage above the marsh for larger storms | A permanent pool is wanted; the watershed and soils (or groundwater) can sustain it; long-term vegetation management is planned; room for pretreatment | Needs ongoing management of plants and invasive species |
| [Traditional dry detention](dry-detention.md) | Basin that drains completely; outlet sized only for large storms | Rev, WQv and CPv are not required or are met by other practices; turf is preferred; no permanent pool wanted | Does not treat water quality or protect channels on its own |
| [Extended dry detention](dry-detention.md) | Dry basin with a small first-stage outlet that drains the CPv over at least {{ v('cpv_drawdown_min_hr') }} | CPv and larger storms need control; native vegetation in the low areas with planned maintenance | Not a water quality practice; needs pairing for Rev and WQv |
| [Wet pond](wet-ponds.md) | Pond with a permanent pool; storage above the pool | Amenity in a park or open space; the watershed, soils or groundwater can sustain the pool | Rev not met; some jurisdictions do not accept it for WQv |
| [Underground detention](underground.md) | Pipes, chambers or vaults below grade | Small sites, redevelopment, no space above ground; owner commits to inspection and cleanout | No treatment unless adapted; hidden maintenance |
| [Hybrids and retrofits](retrofits.md) | Water quality practices combined with detention, or upgrades of existing basins | Meeting more of the criteria than one practice can alone; improving old basins | Design must protect the nested practice from deep, frequent ponding |
| [Infiltration basin](../infiltration/basins.md) | Large, flat-bottomed basin on permeable or amended soils | Soils can infiltrate the design volume; no permanent pool wanted | Designed as an infiltration practice |

### Stormwater wetlands

A constructed wetland is graded so water follows a long path through a mix of shallow and deep areas. Low berms and
shallow pockets (microtopography) can form a "stormwater maze" that lengthens the flow path in most storms. The volume
above the wetland gives temporary detention in larger storms.

Stormwater wetlands are built for stormwater management. **Do not use existing or natural wetlands to meet the
stormwater requirements of a development or redevelopment.**

They can manage the WQv, CPv, Qp and Qf, and can be a park amenity or resource where a permanent pool is wanted. They
need a watershed large enough to keep the pool, high groundwater or soils that hold water, planned management of
plant diversity and invasive species, and room for pretreatment so shallow areas do not fill with sediment. Design:
[Constructed stormwater wetlands](wetlands.md).

<figure markdown>
  ![Watercolor-style illustration of a stormwater wetland: winding channels of open water through dense marsh plants and wildflowers, with a path and trees along the far edge.](../assets/images/detention/index/illustration-wetland.jpg){ loading=lazy }
  <figcaption>Figure 9.1-7. A stormwater wetland.</figcaption>
</figure>

### Traditional dry detention

Dry basins are depressions, made by excavation or by building a dam, that hold runoff for a short time during large
storms. They have no permanent pool. The floor slopes to a pipe outlet or storm inlet, and the surface is usually
native vegetation or turf. Swales may carry concentrated flow across the basin from the inlets to the outlet. Flatter
areas higher in the basin can serve recreation (playing fields, open space); these are usually set above the
{{ v('db_rec_above_storm_yr') }} high water.

Dry basins have been used for decades, mainly to prevent flash flooding in large, infrequent storms.

- As traditionally designed, they lack features to treat water quality or to provide extended detention of the CPv.
  They are not expected to remove pollutants at the level of a water quality practice. Pair them with other practices
  to meet local requirements for Rev, WQv and CPv. <span class="em em-advisory">Advisory</span>
- Some older sizing methods (such as the modified rational method) may have left basins with too little storage, so
  they overtop in large storms. See [Rational method](../hydrology/rational-method.md). Review the design of existing
  dry basins upstream when designing a new practice downstream. <span class="em em-advisory">Advisory</span>

Use when Rev, WQv and CPv are not required or are handled by other practices, when turf is preferred, when no
permanent pool is wanted, or when upper parts of the basin will hold athletic fields, trails or other recreation.
Design: [Dry and extended dry detention](dry-detention.md).

<figure markdown>
  ![Three-dimensional illustration of a grassy, teardrop-shaped dry basin with a winding pilot channel running down its floor to an outlet at the narrow end.](../assets/images/detention/index/illustration-dry-detention.png){ loading=lazy }
  <figcaption>Figure 9.1-8. A dry detention basin.</figcaption>
</figure>

### Extended dry detention

A dry basin can be fitted with a multi-stage outlet whose first stage releases the {{ v('cpv_storm_return_yr') }},
24-hour storm slowly, over at least {{ v('cpv_drawdown_min_hr') }}. This mimics natural hydrology in small storms and
lowers the risk of channel erosion downstream. The outflow rate must be cut sharply, often by more than
{{ v('db_cpv_peak_reduction_pct') }} of the inflow peak. That figure only describes typical performance; the actual
release rate comes from the [CPv procedure](../hydrology/water-quality-volume.md).

Because they pond more often after small storms, these basins have wetter soils in the bottom. Areas flooded in the
1-year storm are usually planted with native perennials (prairie grasses and forbs) suited to those conditions. The
floor may be too wet to mow turf; a mix of wet mesic and upland native plants usually works better.

- Dry ED basins still lack features that infiltrate, absorb, settle or biologically treat runoff to the level needed.
  They can meet the CPv, but extended drawdown of the WQv is **not** recommended as a way to treat water quality. Pair
  them with other practices for Rev and WQv. <span class="em em-advisory">Advisory</span>

Use when Rev and WQv are not required or are handled by other practices, when the CPv or larger storms must be
managed, and when native vegetation is preferred in the low areas with planned maintenance. Upper areas can hold
fields or trails. Design: [Dry and extended dry detention](dry-detention.md).

<figure markdown>
  ![Three-dimensional illustration of a dry extended detention basin: the lower floor is shown in a darker green for native wet-tolerant plants, with a meandering pilot channel to the outlet.](../assets/images/detention/index/illustration-dry-ed.png){ loading=lazy }
  <figcaption>Figure 9.1-9. A dry extended detention basin.</figcaption>
</figure>

### Wet ponds

Wet ponds hold a permanent pool of water. Like dry basins, they have long been used for large storms, and the design
can be adapted for small storms. The permanent pool can meet the WQv if its volume is at least
{{ v('pond_pool_wqv_multiple', 'value') }} times the WQv. The temporary storage above the pool can provide extended
detention of the CPv and detention of the Qp and Qf storms. With good siting and gentle perimeter grading, a wet pond
can be an amenity in public or private open space.

- Some local jurisdictions require the WQv to be met with infiltration practices. There, a wet pond cannot be used for
  the WQv. <span class="em em-advisory">Advisory</span>

Use when Rev is not required or is handled by other practices, in parks and open space where a permanent pool is
wanted, and where the watershed, soils or high groundwater can sustain the pool. Design: [Wet ponds](wet-ponds.md).

<figure markdown>
  ![Three-dimensional illustration of a wet pond with a large blue permanent pool, a light-colored safety bench ringing the edge, a path along one side and an outlet at the narrow end.](../assets/images/detention/index/illustration-wet-pond.png){ loading=lazy }
  <figcaption>Figure 9.1-10. A wet detention pond.</figcaption>
</figure>

### Underground detention

Underground systems use pipes, chambers or vaults to create storage below grade. On their own they work like dry ED
basins: they lack filtration, settling or other ways to remove pollutants to the level of a stand-alone water quality
practice. <span class="em em-advisory">Advisory</span>

They can be adapted. An aggregate layer below the chambers can infiltrate the Rev or WQv into the surrounding soil, or
the system can be paired with a water quality practice (for example, permeable pavement over the chambers, or
bioretention upstream). A multi-stage outlet can manage the WQv, CPv, Qp and Qf. They are most often used on small
sites and redevelopment where there is no room above ground, and only where the owner has arranged for inspections and
removal of sediment and debris. Design: [Underground detention](underground.md).

<figure markdown>
  ![Two cross-sections of underground storage surrounded by stone: the upper one shows three arch-shaped plastic chambers, the lower one three round corrugated pipes.](../assets/images/detention/index/illustration-underground.png){ loading=lazy }
  <figcaption>Figure 9.1-11. Underground storage: arch chambers (top) and corrugated pipes (bottom).</figcaption>
</figure>

### Hybrids and retrofits

**Hybrids** combine water quality practices with detention so together they meet more of the criteria than either
alone. The water quality practice can sit inside the detention basin or upstream of it. Plan and design it so deep or
frequent ponding and fast flows do not compact or erode it. Examples:

- Bioretention on small sites with enough storage above it to detain larger storms.
- Bioretention cells or bioswales nested inside a larger regional dry ED basin.
- Permeable pavers over an underground chamber system.
- Green roofs and bioretention upstream of a traditional dry basin.
- Underground chambers with an aggregate infiltration layer.

**Retrofits** usually adapt existing dry or wet basins to meet more of the criteria. Examples are adding a multi-stage
outlet so small storms are managed, converting an undersized basin into bioretention, or converting a dry basin into
a wet pond or stormwater wetland. Old basins that seem to have too little storage for large storms could be adapted to
manage mainly the WQv or CPv. Any conversion must check both small and large storms so it does not harm nearby or
downstream properties. Design: [Detention retrofits and hybrids](retrofits.md).

<figure markdown>
  ![Illustration of a dry ED basin with two bioretention cells and a bioswale inside its footprint, forebays at the inlets, and the 100-year high-water line drawn around the basin.](../assets/images/detention/index/illustration-hybrid.png){ loading=lazy }
  <figcaption>Figure 9.1-12. One hybrid: bioretention cells treating smaller drainage areas, placed inside a dry detention basin that serves a larger area.</figcaption>
</figure>

### Infiltration basins

Infiltration basins have a large, flat floor on soils with high permeability, or on amended soils. The flat grade
lengthens retention and absorption. They can also detain runoff, but they are infiltration practices, so their design
is on [Infiltration basins](../infiltration/basins.md). Use them where existing or engineered soils can infiltrate the
design volume, where turf or native vegetation is preferred, and where no permanent pool is wanted.

<figure markdown>
  ![Three-dimensional illustration of a basin with a broad, flat brown floor and grassy side slopes, with an outlet at the narrow end.](../assets/images/detention/index/illustration-infiltration-basin.png){ loading=lazy }
  <figcaption>Figure 9.1-13. An infiltration basin.</figcaption>
</figure>

## Planning before design

Designers too often start sizing before deciding what the practice is for. Review the questions below early, during
planning and site selection. General planning steps are on [Site planning and better site design](../planning/better-site-design.md) and
[Choosing practices](../planning/choosing-practices.md).

### Early site design questions

- How will stormwater be managed early in site design? Review drainage patterns. Is there off-site water to manage
  (see [Off-site flow](../hydrology/offsite-flow.md))? Do terrain or soils favor one part of the site?
- Reduce the need for stormwater management through [better site design](../planning/better-site-design.md).
- Can several practices in series (a [treatment train](../planning/choosing-practices.md)) meet the goals?
- Can practices be placed to be more accessible or attractive? Gentler perimeter slopes, paths for public use and
  maintenance, and well-chosen, well-kept vegetation can turn a stormwater feature into a site amenity.
- How will the practice be maintained? Who is responsible, what work is needed, where will pretreatment be, what
  equipment is needed, and how much room is needed to reach and work on the site? See
  [Maintenance and ownership](../planning/principles/maintenance.md).

### Goals and objectives

Decide what the practice must achieve before choosing a type for a location.

- Which parts of the Unified Sizing Criteria must it meet: water quality, quantity or both? Will it meet them alone
  or as one of a series? Are there site reasons to go beyond the criteria, or reasons some parts are exempt?
- Is there a local watershed plan or other watershed goals to consider?
- Is public or private recreational access wanted?
- What maintenance level will the goals require?
- Can the practice provide more than one benefit?

Designers have sometimes settled too early on a particular practice for a site. The result can be a practice that,
by its nature or the space available, cannot meet the parts of the criteria that matter most there.

### Site or regional scale, and ownership

Detention can serve one site or a common plan of development (site or development scale), or a larger area with
several developments (regional). The benefits and challenges of each scale are discussed on
[Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md).

Site-scale practices are most often owned and maintained by the property owner or a homeowners association. A local
jurisdiction may choose to build a detention area into a public park or open space in or next to the development; it
is not required to accept this. Regional facilities are usually beyond one owner: either a private group funded by
several owners (such as an HOA) or the local jurisdiction takes them on.

Questions to answer:

- Will the facility serve one site or development, or a larger watershed?
- Does the local jurisdiction have added requirements?
- Who will own and maintain the facility after construction? Will it be in a public park or other open space? What is
  the vision for its maintenance, who will carry it out, and what access paths must be reserved for equipment?

### Service area

To design a practice you need to know the watershed it serves and its properties, and which draining areas are not
the builder's responsibility.

- For what area must the practice meet each part of the criteria?
- Does water enter from areas upstream of that area? How is it managed there, and how does that affect the design?
- What are the total watershed size, soil types and impervious cover when everything is fully developed?

Prepare a detailed map of watersheds and sub-watersheds for the models. Include a refined version in the
[stormwater management plan](../plans/stormwater-management-plan.md).

### Site location and properties

- What land uses are proposed in, around and upstream of the practice, and downstream? Is more development planned
  upstream? How do those timelines relate to when the practice will be built?
- What are the slopes and surface conditions in and around the site?
- Are there wetlands, habitat or other resources nearby?
- Is the site near a stream, or in a flood-prone area on FEMA flood insurance rate maps?
- What vegetation is wanted in and around the practice?
- Has a [preliminary storage estimate](storage-estimating.md) been made? It shows how much land to set aside.
- <span class="cr">:material-snowflake: **Winter:** Where will snow from nearby streets and parking go? Dry basins are often used for
  snow storage. Decide early whether that is allowed, and if so, set a dedicated storage pad above the CPv high water,
  away from the outlet, forebays and native planting zones. Meltwater from snow piles and salted pavement is high in
  chloride, which harms native plants and can build up in the bottom of ponds and wetlands. Reducing salt use on the
  drainage area is the only real control. See [Winter operations and low-salt design](../planning/principles/winter.md).</span>
- <span class="cr">Check the effect of the project downstream; see [Downstream hydrologic assessment](../hydrology/downstream-assessment.md).</span>

### Public access and aesthetics

Wet ponds and stormwater wetlands can be the centerpiece of a park or open space. Dry and ED basins can provide room
for recreation and native plantings. Trails and walking paths can open these areas to the public, who may see only
the pond where they fish, the natural area where they birdwatch or the field where they play. Building stormwater
facilities that serve more than water quality and quantity is always encouraged.

Careful grading and site selection make the surface approachable and usable. Steep slopes around the perimeter limit
public access and hurt the appearance. Each practice page gives details.
<span class="em em-advisory">Advisory</span> See also [Safety and access](../planning/principles/safety.md).

### Vegetation and maintenance

The right permanent vegetation depends on the practice. Choose seed and plants for the expected sunlight and soil
moisture; one mix for every zone will likely fail. Plans should map the planting zones and the mix or plants for each.
Stage the work so permanent vegetation goes in after construction, or is protected from it.

The first few growing seasons need establishment work. After that, routine maintenance controls weeds, makes repairs
and keeps plant diversity and appearance. Plan room for equipment to reach and move around each practice when the
practice is selected; this goes a long way toward keeping invasive and aggressive species out. See
[Native landscaping and vegetation](../planning/vegetation.md).

### Online and offline systems

Most detention is **online**: all runoff from the area passes through it. Some is **offline**:

- A dry ED basin designed mainly for the CPv can let larger storms bypass it. This needs a diversion structure that
  sends low flows to the practice and lets larger flows pass; see
  [Flow splitters and diversions](../components/flow-splitters.md).
- Where a waterway with a larger watershed crosses a site, practices treating smaller areas can sit on either side of
  it, so flow from the larger watershed does not pass through them.

## Design approaches to avoid

These approaches keep detention from treating runoff quality and quantity in small storms. Avoid them.

### 1. Passive detention

Runoff is piped through the storm sewer to the site outlet, where a restriction such as an
orifice plate makes water back up out of an intake into a surface depression during large storms. Runoff from
small storms leaves the site directly, with no chance to reduce volume or remove sediment and debris.
<span class="em em-advisory">Advisory</span> Passive detention can be used where a practice only needs to detain
large storms and small storms and water quality are handled by other practices.

<figure markdown>
  ![A mowed lawn depression next to a parking lot with a small concrete intake in the middle of the grass. Water from the parking lot reaches it only by pipe.](../assets/images/detention/index/passive-detention-parking.jpg){ loading=lazy }
  <figcaption>Figure 9.1-14. Passive detention. Water from the parking area enters an inlet and flows below ground to the basin outlet, where a restriction controls large storms. Water only reaches the basin surface when the downstream pipe is full and backs up.</figcaption>
</figure>

<figure markdown>
  ![Wide view of a mowed lawn park with a shallow depression and a pergola, used as passive detention.](../assets/images/detention/index/passive-detention-denver.jpg){ loading=lazy }
  <figcaption>Figure 9.1-15. Passive detention at Sunset Park, Denver, Colorado (photo: Google Maps, as printed in 9.01).</figcaption>
</figure>

### 2. Low-flow flumes and directly connected impervious areas

Concrete flumes between storm sewer segments prevent
infiltration and remove the chance to treat water quality or manage small storms. Almost any storm sends runoff
from pavement straight to the storm sewer or stream. Flumes also crack and heave, wash lawn clippings and debris
downstream, and grow algae that makes them slippery and unsafe. <span class="em em-advisory">Advisory</span>

<figure markdown>
  ![A concrete low-flow flume running down the middle of a grassy detention area to a pipe outlet, with algae and debris on the concrete.](../assets/images/detention/index/low-flow-flume.jpg){ loading=lazy }
  <figcaption>Figure 9.1-16. A low-flow flume. No filtration or absorption happens in small storms.</figcaption>
</figure>

### 3. Short-circuited flow paths

When runoff enters a basin almost where it leaves, there is little chance for
absorption, infiltration or treatment. Bring water in as far from the outlet as possible. Pipe outlets, flumes and
other concentrated inflows should enter at least {{ v('db_inlet_outlet_distance_ratio', 'value') }} times the
practice width from the outlet, where feasible. For example, a pipe entering a 30 ft wide basin should be at least
60 ft from the outlet. <span class="em em-advisory">Advisory</span>

<figure markdown>
  ![A square concrete outlet structure in a lawn with a curb opening beside it; runoff from the parking lot drops straight into the structure.](../assets/images/detention/index/flow-path-shortcutting.jpg){ loading=lazy }
  <figcaption>Figure 9.1-17. Short-circuiting. Water leaves the parking area through a curb opening and enters the outlet structure directly, bypassing the detention area beside it.</figcaption>
</figure>

### 4. No early planning, too little space

When stormwater is considered late, practices get squeezed into spaces
that are too small. Maintenance access becomes difficult, the public is kept out, and the practice becomes an
eyesore. <span class="em em-advisory">Advisory</span>

<figure markdown>
  ![A detention area next to a school, enclosed by stepped concrete block retaining walls with tall grasses on the floor.](../assets/images/detention/index/retaining-walls.jpg){ loading=lazy }
  <figcaption>Figure 9.1-18. Retaining walls used to fit more storage into a small footprint. The walls limit access and make maintenance harder.</figcaption>
</figure>

<span class="cr">:material-snowflake: **Winter:** A short-circuited or passive system also sends salty snowmelt straight downstream.
Where meltwater passes through vegetation and soil, some of the sediment and grit from winter sanding is caught,
although chloride is not.</span>

!!! warning "Correction"

    9.01 lists sections that are named or numbered differently in the current manual: "9.12 Detention Retrofits and
    Hybrid BMPs" and "9.13 Underground Chamber Systems" (now [Detention retrofits and hybrids](retrofits.md) and
    [Underground detention](underground.md)); "9.15 References and Resources" (never issued); infiltration basins in
    "Section 7.09" (they were 7.08; now [Infiltration basins](../infiltration/basins.md)); and diversion structures in
    "Section 7.07" (7.07 is bioswales; diversions are now [Flow splitters and diversions](../components/flow-splitters.md)).
    The links on this page are corrected. (Contradictions register: C-114.)

## Related pages

- [Estimating detention storage](storage-estimating.md)
- [Dry and extended dry detention](dry-detention.md) · [Wet ponds](wet-ponds.md) · [Constructed stormwater wetlands](wetlands.md) · [Underground detention](underground.md) · [Detention retrofits and hybrids](retrofits.md)
- [Storage routing](../components/storage-routing.md) · [Outlet structures](../components/outlets.md) · [Embankments, spillways and dam safety](../components/embankments.md) · [Outfalls and energy dissipation](../components/outfalls.md) · [Water balance](../components/water-balance.md)
- [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) · [Downstream hydrologic assessment](../hydrology/downstream-assessment.md)
- [Design principles in every practice](../planning/principles/index.md)
