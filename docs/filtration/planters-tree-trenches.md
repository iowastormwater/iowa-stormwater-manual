---
title: Stormwater planters and tree trenches
description: Concrete planter boxes filled with bioretention media, and tree trenches with structural cells or structural soils, that treat runoff from streets, sidewalks, parking lots and roofs in dense urban areas.
---

# Stormwater planters and tree trenches

Stormwater planters and tree trenches treat runoff where there is little green space: along streets, in downtowns and
in parking lots. Both hold soil below the surface that filters runoff and supports healthy trees and plants.

- A **stormwater planter** is a concrete box, precast or cast in place, filled with layers like a
  [bioretention cell](bioretention.md): mulch, engineered soil and stone. Runoff enters at the surface, ponds briefly,
  then soaks through the layers.
- A **tree trench** has no box and no surface ponding. Runoff is caught in an inlet and piped into the soil through a
  perforated pipe set just below the surface, or soaks in through permeable pavement. Structural cells or structural
  soils hold up the pavement above the roots without compacting the soil.

They mainly address the recharge volume (Rev) and water quality volume (WQv). They are too small for the larger-storm
criteria, but they do reduce the runoff rate reaching downstream practices. The soil volume guidance for trees can be
used for any street tree, not only stormwater practices.

<figure markdown>
  ![A brick-paved walk running between a row of young trees on the left and a long, narrow stormwater planting of tall native grasses and flowers on the right, in front of a modern brick building.](../assets/images/filtration/planters-tree-trenches/planters-along-walk.jpg){ loading=lazy }
  <figcaption>Figure 8.4-1. Trees and a linear planting treating runoff from a walk and adjacent paving.</figcaption>
</figure>

!!! info "Name of this practice"

    The DNR web page lists section 7.04 as "Tree Filter Systems". The document itself is titled "Stormwater Planters
    and Tree Trenches", and its page headers say "Tree and Planter Systems". This page uses the document title. See
    the contradictions register (C-104).

!!! abstract "At a glance"

    | | |
    | --- | --- |
    | **Function** | [Filtration](index.md), with infiltration where soils allow. Filters runoff through soil and stone and supports trees. |
    | **Unified Sizing Criteria** | WQv and Rev. Each practice should treat at least {{ v('treatment_min_pct_wqv') }} of the WQv routed to it; whether a smaller share earns credit is a local decision. Larger storms: no meaningful storage, but lower peak flows downstream. Trees also earn a small canopy interception credit. |
    | **Typical uses** | Street rights-of-way, downtown sidewalks, parking lots and plazas, roof downspouts next to buildings, linear rows of street trees. |
    | **Site limits** | Planter box about {{ v('rp_planter_footprint_pct_imp') }} of the impervious area treated; tree trench footprint {{ v('tree_trench_footprint_pct_imp') }}. Needs depth to a storm sewer for the underdrain, {{ v('gw_separation_ft') }} to seasonal high groundwater (or a liner), and early utility coordination. |
    | **Relative cost** | Higher than surface bioretention per area treated. Inlet sumps cost more than curb cuts; structural cells cost more than structural soils. See [Cost](#cost). |
    | **Maintenance effort** | Frequent in the first year (inspect after each rain of {{ v('rp_inspect_rain_in') }} or more), then regular: pretreatment cleanout, mulch, weeding, plant care and pavement cleaning. |
    | **Winter performance** | <span class="cr">Salt and other deicers in runoff and snowmelt can harm plants; some studies show salt is flushed through tree trenches by early spring rains. Plowed snow can block curb cuts and inlets. Winter sand loads the pretreatment area.</span> |

## When to use it

**Types and how they compare**

| | Stormwater planter | Tree trench |
| --- | --- | --- |
| **Structure** | Concrete planter box | No box; surface can match the surrounding pavement |
| **How water enters** | At the surface, through a curb cut, inlet sump or flume, into a ponding area | Through an inlet and an elevated perforated drain, or through permeable pavement |
| **Footprint** | Smaller for the same treatment volume | Larger; set by the soil volume the trees need |
| **Plants** | Trees, shrubs, native grasses and wildflowers | Trees |
| **Maintenance** | Sediment and debris are visible at the surface | Fewer inlets can serve several trees; maintenance is mostly at inlets and cleanouts |
| **Safety** | Ponding and drop-offs at the box edge | No surface ponding; may be safer for pedestrians |

Stormwater planters have been used on many Iowa projects. Tree trenches are newer to Iowa but are used elsewhere in the
United States, Canada and Europe.

<figure markdown>
  ![Cross-section of a planter box between a street curb and a sidewalk. A sump inlet structure at the curb feeds an entry flume into the planter. Inside the concrete walls are a ponding area, mulch, bioretention soil mix, choker aggregate, storage aggregate and an underdrain near the bottom.](../assets/images/filtration/planters-tree-trenches/planter-section-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-2. Stormwater planter. 1 precast or cast-in-place concrete wall; 2 entry flume; 3 ponding area; 4 sump inlet structure (or curb cut); 5 mulch; 6 bioretention soil mix; 7 choker aggregate; 8 storage aggregate; 9 underdrain.</figcaption>
</figure>

<figure markdown>
  ![Cross-section of a tree trench under a sidewalk. An inlet structure at the curb feeds water into structural soils or cells below a concrete or paver surface and subbase. Choker and storage aggregate layers and an underdrain lie at the bottom.](../assets/images/filtration/planters-tree-trenches/tree-trench-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-3. Tree trench. 1 concrete or paver surface; 2 subbase aggregate; 3 structural soils or cells; 4 choker aggregate; 5 storage aggregate; 6 underdrain.</figcaption>
</figure>

**Best fits**

- Dense urban areas where green space is scarce, especially linear spaces in street rights-of-way and parking lots.
- Places where trees are wanted anyway. The same soil that supports the tree stores and filters runoff.
- Small drainage areas, alone or in series with other practices (see [Special cases](#special-cases)).

**Less suited**

- Large drainage areas or the larger-storm criteria, unless paired with other practices.
- Steep streets, unless planters are stepped or a curb bump-out is added (see [Topography](#site-feasibility)).

**Not covered here: proprietary "green inlets"**

Some companies sell inlet boxes with pretreatment and soil for a plant. They usually hold only enough soil for plants up
to large-shrub size and should not be used to grow trees. While 7.04 was written, concerns were raised about past
performance and promised infiltration rates (for example, units in Cedar Falls), so they are not covered. Local
jurisdictions should review the maker's design materials, specifications and test results before accepting one as a
water quality practice. See [Proprietary filters](proprietary-filters.md).

## Design criteria

Badges show the [design emphasis level](../about/emphasis-levels.md) given in 7.04. Items without a badge are
guidance that 7.04 does not tag.

**Design process** (7.04): 1. site evaluation and planning; 2. divide the site into drainage subareas and size
preliminarily; 3. size the water entry and subsurface storage; 4. prepare the planting plan and choose tree species;
5. develop the maintenance plan; 6. fit the practice into the site's stormwater plan.

### Site feasibility

**Soils and drainage**

- Planters and tree trenches can be built in any soil. Most trees will not tolerate long-saturated roots, so the
  system must drain.
- Provide an underdrain in most cases. Omit it only where subsoil percolation after construction is shown to drain the
  whole system within {{ v('rp_subsoil_drain_hr') }}. <span class="em em-essential">Essential</span>

**Space**

- Planter box: typically about {{ v('rp_planter_footprint_pct_imp') }} of the impervious area treated.
- Tree trench: set by the area and depth of soil the trees need; often {{ v('tree_trench_footprint_pct_imp') }} of the
  impervious area treated. These are planning estimates; detailed calculations set the actual size.

**Topography**

- The surface inside a planter box must be level. On slopes, plan how to handle the grade difference to the
  surroundings; several planters, trenches or stepped cells may be needed. Gutter slope also makes it harder to catch
  flow at a curb cut or inlet.
- In tree trenches on slopes, less of the soil and stone can store water, because storage only reaches the overflow
  elevation at the lowest point. A curb bump-out may be needed at the lowest inlet to catch the design flow.
  <span class="em em-caution">Caution</span>

<figure markdown>
  ![A tree in a planter box behind a black metal railing along a sloping street, with a sidewalk and a commercial building behind.](../assets/images/filtration/planters-tree-trenches/tree-trench-railing-steep-slope-ames.jpg){ loading=lazy }
  <figcaption>Figure 8.4-4. Tree trench on a steep slope, with a railing. Ames, Iowa.</figcaption>
</figure>

**Outfall**

- The storm sewer must be deep enough for the underdrain to connect. The local jurisdiction may require extra drop
  between the underdrain and the downstream pipe so high flows do not back up into the system. A surface inlet in the
  planter may serve as the large-storm overflow.

**Utilities**

- Locate and survey all existing utilities before or early in design. Coordinate early with utility owners to reduce
  conflicts, understand future maintenance needs, and agree on horizontal and vertical clearances. Relocate utilities
  before construction where needed. The practice can bridge over a utility that is deep enough not to be affected by
  tree installation. <span class="em em-essential">Essential</span>

**Groundwater**

- Provide at least {{ v('gw_separation_ft') }} between the bottom of the planter or trench and the seasonal high
  water table. Where this cannot be met, line the sides and bottom with a low-permeability geotextile up to the point
  where the separation is met. <span class="em em-essential">Essential</span>
- Check with the local jurisdiction for limits on infiltrating practices in wellhead protection areas. See
  [Groundwater protection](../planning/principles/groundwater.md). <span class="em em-essential">Essential</span>

**Buildings**

- Where the planter or trench is within {{ v('rp_basement_liner_ft') }} of a foundation with a basement or other
  occupied space below grade, line the sides and bottom with an impermeable geotextile up to the point where that
  distance is met. Geotechnical or structural engineers may recommend more protection or larger setbacks.
  <span class="em em-essential">Essential</span>
- Set trees far enough from buildings for the mature canopy, and choose species for the space available.
  <span class="em em-essential">Essential</span>

<figure markdown>
  ![Plan view of a planter next to a building wall, with a tree canopy drawn over it. Dimension shows 10 feet from the building to the planter, with a note that an impermeable liner is needed when closer.](../assets/images/filtration/planters-tree-trenches/setback-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-5. Building setback: 1 building; 2 impermeable liner where the planter is less than {{ v('rp_basement_liner_ft') }} from a building with a basement; 3 tree canopy grows clear of the building.</figcaption>
</figure>

**Salt and snow**

- :material-snowflake: **Winter:** Some plants are sensitive to runoff and snowmelt with salt and other deicers.
  Where heavy deicer use is expected, choose plants using the guidance in
  [Native landscaping and vegetation](../planning/vegetation.md). <span class="em em-target">Target</span>
- :material-snowflake: **Winter:** Limit salt on permeable pavement near trenches and planters. Some studies show that
  high salt concentrations are flushed through tree trenches by early spring rains. See
  [Winter operations and low-salt design](../planning/principles/winter.md).
- <span class="cr">:material-snowflake: **Winter:** Do not plan snow storage on planters, tree trenches or their inlets. Snow piles
  block curb cuts, bury plants, compact soil and concentrate salt in the meltwater that enters the practice. Mark
  planter edges and inlets so plow crews can avoid them, and protect walls and curbs from plow blades.</span>

**Pedestrian safety**

- Ponding depth and slopes can leave a {{ v('rp_grade_difference_in') }} drop from the pavement to the planter soil.
  Small railings or fences can keep people from stepping or falling in. <span class="em em-target">Target</span>
- Along parking stalls, set the planter back far enough for car doors to open and passengers to get out.
  <span class="em em-target">Target</span>
- Where parallel parking is allowed, set planter boxes at least {{ v('rp_curb_setback_parallel_in') }} behind the back
  of curb. <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** Railings and curbs at planter edges also guide pedestrians when snow hides the
  edge.</span>
- See [Safety and access](../planning/principles/safety.md).

**Local requirements**

- Consult the local review authority early. Local rules may cover sight distance, plant restrictions and utility
  protection, and may decide whether these practices suit a location. <span class="em em-essential">Essential</span>

### Water entry

- Whatever entry method is used, it must let the peak flow from the design storm enter the practice and pass into the
  subsurface storage. Usually the design storm is the water quality storm ({{ v('wq_rainfall_in') }}). See
  [Sizing](#sizing). <span class="em em-essential">Essential</span>

**Curb cuts**

- A curb opening lets gutter flow from a street or parking lot into the planter. Best at a low point, where all runoff
  is funneled in; on a sloped gutter some flow bypasses.
- Set the opening at least {{ v('rp_curb_cut_drop_in') }} below the adjacent gutter so flow slopes into the practice.
  <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** Plowed snow and ice can close curb cuts, so meltwater runs past the practice. Keep
  openings clear after plowing, and expect less capture in winter.</span>

<figure markdown>
  ![A narrow concrete planter along a curb. At the entry, where street water flows in, a small rock-filled concrete box slows the flow; flowering plants grow beyond.](../assets/images/filtration/planters-tree-trenches/curb-cut-entry-coralville.jpg){ loading=lazy }
  <figcaption>Figure 8.4-6. Curb cut entry from a street into a stormwater planter. Coralville, Iowa.</figcaption>
</figure>

**Inlet sump structures**

- An inlet set at the gutter, not connected to the storm sewer, acts as a pretreatment sump. Water rises until it
  reaches a pipe, opening or flume into the planter, or (for tree trenches) the elevated perforated drain.
- Sumps cost more than curb cuts but keep the planter cleaner and need much less maintenance. Curb cuts let more
  sediment and debris into the planter.
- The sump can be a modified SUDAS SW-507 or SW-501 inlet. See [Pretreatment](#pretreatment) and
  [Catch basin sumps](../pretreatment/catch-basin-sumps.md).

<figure markdown>
  ![Cross-section of a curb intake with a deep sump below the gutter inlet. An opening in the back wall leads to the planter box ponding area or a flume.](../assets/images/filtration/planters-tree-trenches/sw507-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-7. Sump inlet (modified SUDAS SW-507): 1 curb intake; 2 inlet from gutter; 3 pretreatment sump storage depth; 4 opening to planter box; 5 planter box ponding area (or flume to ponding area).</figcaption>
</figure>

**Elevated perforated drain**

A perforated pipe set high in the soil carries water from an inlet sump or roof drain into the trench (or planter)
soil.

- Provide at least {{ v('rp_elevated_drain_cover_in') }} of soil cover over the pipe, and keep it below any subbase or
  compacted subgrade under adjacent pavement. <span class="em em-target">Target</span>
- Set it as high as possible, so water passes through as much soil as possible before reaching the underdrain.
  <span class="em em-target">Target</span>
- Protect the inlet end with a removable grate rodent guard (similar to SUDAS Figure 4040.233).
  <span class="em em-target">Target</span>
- Provide a cleanout at the ends of the perforated drain for inspection and cleaning.
  <span class="em em-target">Target</span>
- Roof drains connected to the elevated drain need a bypass for larger storms so the downspout or roof drain cannot
  surcharge (see [Roof drain connections](#special-cases)).

**Permeable pavement or infiltration trench**

- Place permeable pavement over the structural cells or soils, or connect it hydraulically, so water passes through
  the aggregate under the pavers into the planter or trench. <span class="em em-essential">Essential</span>
  See [Permeable pavement](../infiltration/permeable-pavement.md).
- A rock infiltration trench can also carry flow to the planter surface or the trench's elevated drain.

<figure markdown>
  ![A young tree in a sidewalk planting area paved with permeable pavers, next to a street with a light-rail train beyond.](../assets/images/filtration/planters-tree-trenches/tree-trench-permeable-pavers.jpg){ loading=lazy }
  <figcaption>Figure 8.4-8. Tree trench installed under permeable pavers.</figcaption>
</figure>

### Pretreatment

- Use pretreatment to capture the heaviest sediment and debris before it reaches the planter or trench. Without it,
  sediment clogs the soil and the practice stops infiltrating and treating runoff. The method depends on how water
  enters. <span class="em em-essential">Essential</span>
- Size pretreatment to store at least {{ v('pretreat_small_practice_pct_wqv') }} of the target WQv.
  <span class="em em-target">Target</span>
- Space is often too tight for that. Where storage is smaller, expect to inspect and clean the pretreatment area more
  often. <span class="em em-caution">Caution</span>
- <span class="cr">:material-snowflake: **Winter:** Winter sand is often the largest sediment load at street inlets, and much of it
  arrives with spring melt. Plan a cleanout right after snowmelt.</span>

These shares ({{ v('pretreat_small_practice_pct_wqv') }} for sumps and other pretreatment,
{{ v('pretreat_micro_forebay_pct_wqv') }} for micro-forebays) match the
[pretreatment sizing table](../pretreatment/index.md#pretreatment-volume-by-downstream-practice).

**Inlet sumps**

- Set the sump invert {{ v('rp_sump_inlet_depth_ft') }} below the point where flow enters the practice. The first
  flush enters the sump, and heavy sediment settles where it can be removed. A pipe from the sump usually connects to
  an elevated drain; a surface opening is usually set near the ponding elevation of the planter.
- A trash screen over a surface overflow opening keeps floatables out. Keep at least
  {{ v('rp_trash_screen_min_spacing_in') }} clear between bars. <span class="em em-target">Target</span> Screens can
  also be left off, and floatables removed from the planter surface.

<figure markdown>
  ![A concrete curb inlet with a round cast-iron lid set into a sidewalk, with two small rectangular openings in its side that spill into a planter of daylilies.](../assets/images/filtration/planters-tree-trenches/sw507-sump-inlet-coralville.jpg){ loading=lazy }
  <figcaption>Figure 8.4-9. SUDAS SW-507 inlet modified with a sump, and two small openings that overflow into the planter. Coralville, Iowa.</figcaption>
</figure>

**Edger with openings (micro-forebay)**

- Inside the planter or trench, build an edger or short curb as a flow stop just past the entry. Cut small vertical
  openings so water enters the ponding area slowly.
- Set the top of the edger at least {{ v('rp_edger_drop_in') }} below the curb cut.
- Between the curb cut and the edger, use pavers, articulated blocks, articulated mats or another solid surface. Heavy
  sediment collects here and is removed with a scoop or shovel.
- Micro-forebays hold less, so target {{ v('pretreat_micro_forebay_pct_wqv') }} of the WQv, and inspect and clean
  them often. <span class="em em-target">Target</span> See [Sediment forebays](../pretreatment/forebays.md).

<figure markdown>
  ![Plan view of a micro-forebay. Water from a curb opening crosses a stabilized entry into a stabilized forebay area, then passes through small openings in an edger into the planter box.](../assets/images/filtration/planters-tree-trenches/microforebay-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-10. Micro-forebay at a planter entry: 1 curb opening; 2 stabilized water entry; 3 stabilized forebay area; 4 edger with small openings.</figcaption>
</figure>

<figure markdown>
  ![A rusted steel edger plate forms a small pretreatment area just inside a curb cut, ahead of a planting of grasses and flowers.](../assets/images/filtration/planters-tree-trenches/metal-edger-forebay-des-moines.jpg){ loading=lazy }
  <figcaption>Figure 8.4-11. Metal edger used as a pretreatment area at a curb cut. Des Moines, Iowa.</figcaption>
</figure>

**Permeable pavement**

- The pavement surface itself acts as pretreatment. Clean it on schedule and replace the stone chips between pavers so
  it keeps infiltrating. See [Permeable pavement](../infiltration/permeable-pavement.md).

### Ponding area (planters)

- Where water enters at the surface, provide a level ponding area, at one elevation end to end and side to side.
- Set the ponding surface so that at full ponding depth the water is at or below the adjacent gutter or entry point.
- Ponding depth typically ranges {{ v('rp_ponding_range_in') }}. Planters often use shallower ponding to reduce the
  drop from the surrounding pavement; the minimum is {{ v('rp_ponding_min_in') }}, less than for a typical
  bioretention cell. <span class="em em-target">Target</span>

### Planter box structure

- The box is usually a raised curb around the ponding area, or a hardscape edge flush with the surroundings.
- Walls can extend down to the bottom of the storage layers, cast in place or precast. Openings in the walls let water
  and roots move into adjacent structural cells or soils.
- Where trees are planted in the box, make the wall openings tall and wide enough for roots to grow freely into enough
  soil, structural cells or structural soil around the box (see [Tree soil volume](#tree-soil-volume)). Opening size
  depends on the root pattern of the species.

### Soil media and aggregate layers

!!! note "Shared with bioretention"

    Media, aggregate, underdrain and internal water storage details are shared with [bioretention](bioretention.md).
    They are given here for now and will move to
    [Underdrains, aggregates and media](../components/underdrains-media.md) once the bioretention section is updated.
    7.04 does not cover internal water storage.

- Inside the box, use a bioretention cross-section: hardwood mulch, modified (engineered) soil, choker aggregate and
  storage aggregate. The mix depends on whether the planter supports trees or shrubs.
- **Choker aggregate:** 1/2 in stone, Iowa DOT Section 4125 Gradation No. 20 (ASTM D448 Size 7), or 3/8 in stone,
  Iowa DOT Section 4125 Gradation No. 21 (ASTM D448 Size 8).
- **Storage aggregate:** Iowa DOT Section 4115 Gradation No. 3, Class 2 durability crushed stone (ASTM D448 Size 57).

**Table 8.4-1. Planter box modified soil layer** (7.04 Table 7.04-1-1)

| | No trees or shrubs | With trees or shrubs |
| --- | --- | --- |
| Sand | {{ v('bio_media_sand_pct') }} | {{ v('rp_media_trees_sand_pct') }} |
| Topsoil | 0-{{ v('bio_media_topsoil_max_pct') }} | {{ v('rp_media_trees_topsoil_pct') }} |
| Compost | 0-{{ v('bio_media_compost_max_pct') }} | {{ v('rp_media_trees_compost_pct') }} |
| Depth of modified soil layer | {{ v('bio_media_depth_range_in') }} | {{ v('bio_media_depth_trees_range_in') }} |

!!! info "Media mix under review"

    7.04 cites the 2020 bioretention section (Table C5-S4-7) as the source, but that table gives 50% sand, 40% topsoil
    and 10% compost for cells with trees, not the ranges above. The 2023 Specifications give another mix. See C-018.

<figure markdown>
  ![Cross-section of a planter box between two concrete walls. From top: ponding area, mulch, a thick bioretention soil mix, a thin choker aggregate layer, and storage aggregate with an underdrain set a little above the bottom.](../assets/images/filtration/planters-tree-trenches/planter-layers-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-12. Planter layers: 1 wall; 2 ponding area; 3 mulch; 4 bioretention soil mix; 5 choker aggregate; 6 storage aggregate; 7 underdrain; 8 underdrain set {{ v('rp_underdrain_above_bottom_in') }} above the bottom of the storage aggregate.</figcaption>
</figure>

### Structural cells

Structural cells are modular, usually proprietary frames that carry pavement loads while holding uncompacted soil
inside. They extend rooting and storage space beyond a planter or under a sidewalk, and can be shaped around utilities
with careful layout.

- Base the subsurface storage in structural cells on the manufacturer's recommendations.
  <span class="em em-essential">Essential</span>
- This manual does not endorse any product. Review options with the local jurisdiction. Examples include Silva Cells
  (DeepRoot), RootSpace (GreenBlue Urban) and Stratavault (Citygreen).
- Items for product selection or specifications <span class="em em-essential">Essential</span>:
    - Support AASHTO H-20 loads and any local requirements.
    - Designed and tested for growing tree roots and for filtering, detaining or retaining rainwater.
    - Each cell or stack structurally independent, so stacks can be removed later for utility work.
    - Roots and water can move between cells, at the edges of the system and into surrounding soil.

<figure markdown>
  ![Cross-section of structural cells under pavement. Columns of soil cell units hold planting soil, with an open void space at the top for ponding, an elevated perforated drain near the top, and choker and storage aggregate with an underdrain at the bottom.](../assets/images/filtration/planters-tree-trenches/cells-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-13. Structural cells: 1 concrete or paver surface; 2 subbase; 3 8 in ponding depth (void space); 4 soil cell units; 5 elevated perforated drain; 6 31 in planting soil; 7 3 in choker aggregate; 8 9 in storage aggregate; 9 underdrain at least {{ v('rp_underdrain_above_bottom_in') }} above the bottom of the storage aggregate (dimensions from 7.04 Example 3).</figcaption>
</figure>

<figure markdown>
  ![Workers on a city street setting black plastic structural cell frames in an excavation along a curb.](../assets/images/filtration/planters-tree-trenches/structural-cells-construction.jpg){ loading=lazy }
  <figcaption>Figure 8.4-14. Structural cells under construction.</figcaption>
</figure>

### Structural soils

Structural soils are rock-based mixes compacted to support pavement while roots grow through the soil in the voids
between stones. They let roots spread under paving next to a planter or trench.

- Stone is uniformly graded and crushed or angular, for porosity, compaction and load transfer. Pores are large
  enough for roots. Stone must not crush significantly during compaction.
- Soil holds enough nutrients and water for trees. A tackifier can keep soil evenly spread in the voids.
- Permeable geotextiles often keep fines from road or sidewalk base out of the structural soil. Under permeable pavers,
  the choker course can do this instead.
- Compact to {{ v('rp_structural_soil_compaction_pct') }} of Standard Proctor density, placed in lifts, with
  geotechnical compaction testing.

**Table 8.4-2. Structural soils for tree trenches** (7.04 Table 7.04-1-2)

| Type | Median stone size | Soil | Tackifier | Approximate porosity |
| --- | --- | --- | --- | --- |
| CU-Soil (Cornell University) | 1 in (0.5-1.5 in; 20-40 mm)\* | Gravel < 5%, sand 20-45%, silt 20-50%, clay 20-40%; CEC > 10; pH 5.5-6.5; organic content 2-5% by dry weight | Hydrogel (coated potassium propenoate-propenamide copolymer) | {{ v('rp_cu_soil_porosity') }} |
| B.C. Soil | 75 mm (60-80 mm) | Sand 45-55%, silt 25-35%, clay 0-10%, silt + clay 25-45%; pH 6.0-7.0; organic content 15-20%\*\* | Stabilizer | {{ v('rp_bc_soil_porosity') }} |
| Stockholm method | 4-6 in (100-150 mm) | Nutrient-retaining soil | | {{ v('rp_stockholm_soil_porosity') }} |

\* Larger or smaller stones are accepted if no more than 10% are above or below the range. \*\* City of Vancouver, B.C.
specification.

**Cells or soils?**

- Cells hold more soil in the same space. About {{ v('rp_structural_soil_aggregate_pct') }} of a structural soil's
  volume is sand or stone, so structural soils need a larger area to give a tree the same soil. Soils do not need the
  purchase and installation of load-bearing cells.
- Structural soils can be dug up and replaced with little loss during later utility work. Cells are likely to be
  damaged and need replacement.

<figure markdown>
  ![Close-up of a structural soil mix: angular gray stones coated and bound with dark soil.](../assets/images/filtration/planters-tree-trenches/structural-soil-mix.jpg){ loading=lazy }
  <figcaption>Figure 8.4-15. Example of a structural soil mix.</figcaption>
</figure>

### Underdrains, outlets and overflows

**Underdrains** (also see the note under [Soil media and aggregate layers](#soil-media-and-aggregate-layers))

- Underdrains are usually needed; the only exception is highly permeable subsoil (see
  [Site feasibility](#site-feasibility)).
- Use perforated pipe at least {{ v('underdrain_min_diameter_in') }} in diameter, of a material allowed by SUDAS
  Section 4040. Where larger cleaning or camera equipment is wanted, use at least
  {{ v('rp_underdrain_camera_diameter_in') }}. Use solid pipe for risers, cleanouts and sections beyond the aggregate.
  <span class="em em-target">Target</span>
- Set the underdrain at least {{ v('rp_underdrain_above_bottom_in') }} above the bottom of the storage layer so water
  can freely enter it. <span class="em em-target">Target</span>
- Provide a cleanout (SUDAS Section 4040) at the upstream end of each underdrain.
  <span class="em em-target">Target</span>
- Make bends with a radius of at least {{ v('rp_underdrain_bend_radius_ft') }}, and/or put a cleanout near the bend so
  the pipe downstream can be reached. <span class="em em-target">Target</span>
- Inside a planter, set the cleanout lid {{ v('rp_cleanout_above_ponding_in') }} above the ponding surface so it is
  easy to find. Cleanout types differ in the planter and in adjacent paving. <span class="em em-target">Target</span>
- <span class="cr">:material-snowflake: **Winter:** Set underdrain outlets and orifice caps where they will not freeze shut, such as
  inside a storm structure below frost.</span>

**Outlet control**

- The underdrain usually connects to a downstream storm inlet. It may need a cap with an orifice to give the desired
  hydraulic retention time. Put the orifice inside a storm structure or other place where it can be reached for
  maintenance. <span class="em em-target">Target</span>
- Put an orifice cap on any underdrain larger than {{ v('rp_orifice_cap_pipe_threshold_in') }} so the system does not
  drain too fast. In most installations the typical minimum orifice of {{ v('min_orifice_in') }} applies. An orifice as
  small as {{ v('rp_orifice_min_no_surface_in') }} may be used on underdrains that take no direct surface flow.
  <span class="em em-target">Target</span> See [Outlet control](#outlet-control-orifice) under Sizing.

<figure markdown>
  ![End view and side view of a PVC underdrain with a threaded cap; a small orifice is drilled in the center of the cap.](../assets/images/filtration/planters-tree-trenches/orifice-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-16. Orifice control on an underdrain outlet: 1 PVC underdrain; 2 threaded PVC cap; 3 drilled or cut orifice, sized by the designer.</figcaption>
</figure>

**Overflows**

- Where water enters through a curb cut or inlet sump, that entry is usually the overflow: once the planter is full,
  more runoff stays in the gutter and goes to the next practice or inlet.
- Where the entry is at a low point in a street or parking lot, provide another inlet or surface overflow route in or
  near the practice for larger storms. Design it to meet local storm sewer capacity and flood protection requirements.
  <span class="em em-essential">Essential</span> See [Designing for larger storms](../planning/principles/larger-storms.md).

<figure markdown>
  ![A precast concrete planter box under construction, set in gravel, with a green overflow riser inside and a row of small holes along the top of the wall.](../assets/images/filtration/planters-tree-trenches/overflow-inlet-coralville.jpg){ loading=lazy }
  <figcaption>Figure 8.4-17. Overflow inlet in a planter box during construction. Small holes in the box let water move into adjacent rock storage. Coralville, Iowa.</figcaption>
</figure>

### Maintenance access

- Identify, with the party responsible for maintenance, a clear path for maintenance vehicles and equipment to the
  planter or trench. Adjacent streets, walks or parking usually serve. <span class="em em-essential">Essential</span>
  See [Maintenance and ownership](../planning/principles/maintenance.md).

### Irrigation

- Avoid plants that need permanent irrigation. Permanent irrigation keeps the soil wet and reduces the capacity to
  treat runoff.
- Temporary irrigation is often needed to establish trees and plants, and may be useful on phased projects where the
  roof or paving that will supply the practice is not built yet.

### Electrical and lighting

Lighting and outlets can be included, but must allow for ponding for a few hours after storms and for the effects of
light on plants. Include or consult a lighting designer or electrical engineer to develop details and specifications.
<span class="em em-target">Target</span>

- Put fixtures and outlets above the ponding depth, with protection against solids and water entry. Placing fixtures
  above the ponding depth also widens the choice of fixtures.
- Use time-clock controls to turn off up-lighting of trees after a set time.
- Consider the wavelength of light for tree health.
- Put remote drivers outside areas where water collects; locate them to serve several planters while keeping runs
  short.
- Consider the effects of other lighting, including pole- and bench-mounted lights.
- More guidance is in [Lighting guidance](#lighting-guidance) below.

### Special cases

- **Adjacent permeable pavement.** Not required, but a way to treat more runoff than the planter or trench surface can
  accept.
- **Hybrid systems.** Tree trenches, permeable pavers, planter boxes, underground infiltration and native landscaping
  can be combined, sometimes sharing underground storage. The designer must understand the purpose of each element to
  combine them well.
- **Practices in series.** Planters and trenches are small; several may be needed. If one practice cannot hold its
  share of the WQv, the excess goes to the next practice downstream. Practices upstream can also reduce the volume a
  planter must treat. See [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) and
  [Detention retrofits and hybrids](../detention/retrofits.md).
- **Roof drain connections.** Roof water can go to the planter surface or straight into the storage layers through an
  elevated drain. If below the surface, make sure the target flow can leave the drain pipe fast enough to enter the
  storage, and give larger storms a bypass. <span class="em em-essential">Essential</span> Keep at least
  {{ v('rp_roof_drain_cover_in') }} of cover below paving over a subsurface roof drain connection. A manhole with a
  diversion weir set at the storage depth can split flow, with the large-storm overflow to the storm sewer.

<figure markdown>
  ![Cross-section of a building wall with an exterior downspout. A pipe below the pavement carries roof water to elevated perforated drains in a planter; a downspout outlet above grade handles large storms.](../assets/images/filtration/planters-tree-trenches/roofdrain-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-18. Roof downspout connection: 1 planter or tree trench; 2 exterior downspout; 3 downspout outlet for large-storm overflow; 4 subsurface roof drain connection (at least {{ v('rp_roof_drain_cover_in') }} of cover below paving); 5 options for elevated perforated drain locations; 6 underdrain.</figcaption>
</figure>

## Sizing

Size for the water quality volume left after [site design credits](../site-design/index.md); the [calculator](../tools/bmp-calculator.md) shows both.

Check two things: (1) the design flow can **enter** the practice, and (2) the practice can **store** the volume to be
treated. A future [planter and tree trench calculator](../tools/index.md) would chain these steps.

### Water entry

- To earn credit for all or part of the WQv, the practice must capture the peak flow from the water quality storm and
  route it to the storage layers. The same applies to any larger design storm.
  <span class="em em-essential">Essential</span>
- **Peak flow.** Compute the WQv peak flow to the inlet with TR-55 software, using the adjusted curve number for the
  water quality storm (see [Water quality volume](../hydrology/water-quality-volume.md) and
  [Curve number and TR-55](../hydrology/curve-number-tr55.md)). Add any bypass flow from upstream.
- **Curb cuts and inlets.** Find the share of the flow the inlet captures with SUDAS Design Manual Section 2C-3. Only
  the captured share (and the same share of the WQv) can be counted as entering the practice; the rest goes to the
  next practice downstream. Check the opening from a sump to the planter as an orifice and as a weir, and use the
  smaller capacity (see [Hydraulics](../components/hydraulics.md)).
- **Elevated perforated drains.** If the drain's capacity is less than the WQv peak flow from the inlet or roof drain,
  count only the drain's capacity as entering the practice; the excess goes downstream.
  <span class="em em-essential">Essential</span> Required pipe length:

\[ L = \frac{Q}{B \times C_d \times A_o \times \sqrt{2 g h}} \]

where Q is the design flow (cfs); B = {{ v('rp_perf_clogging_factor', 'value') }} (the share of openings counted as
open in soil; see the correction below); \(C_d\) = {{ v('orifice_cd', 'value') }}; \(A_o\) is the perforation open
area per foot of pipe (sf/ft, from the pipe maker); g = 32.2 ft/s²; and h = {{ v('rp_perf_head_fraction', 'value') }}
× pipe diameter (ft).

- **Permeable pavement.** Size the paver area to accept the WQv peak flow at the long-term surface rate of
  {{ v('pp_surface_infil_rate_in_hr') }}. If the pavers accept only part of the peak, count only that part; the rest
  goes downstream. <span class="em em-essential">Essential</span>

\[ A_{pp} = \frac{Q \times 3600 \text{ s/hr} \times 12 \text{ in/ft}}{ {{ v('pp_surface_infil_rate_in_hr', 'value') }} \text{ in/hr} } \]

### Storage in the planter

Size the ponding area with the bioretention filter-area equation (see [Bioretention](bioretention.md)):

\[ A_f = \frac{WQv \times d_f}{k \times (h_f + d_f) \times t_f} \]

where \(A_f\) is the ponding (filter) area (sf); \(d_f\) the depth of the filter bed (ft), from the surface to the
underdrain flowline; k = {{ v('bio_media_k_ft_day') }}; \(h_f\) the average ponding depth (ft), half the maximum; and
\(t_f\) = {{ v('bio_filter_time_day') }}. The WQv treated by the ponding area is credited to the storage directly
below it.

### Storage in structural cells, structural soils and aggregate

\[ V = \sum A \times D \times \eta \]

for each layer: footprint A (sf), depth D (ft) and porosity η (Table 8.4-2 for structural soils; the maker's data for
cells; {{ v('stone_porosity') }} for storage stone). Count this storage only if all of these hold
<span class="em em-essential">Essential</span>:

- A water entry method (permeable pavers, elevated perforated drain) is sized to deliver runoff directly to these
  layers.
- The design does not rely on water passing through the planter's ponding area. The filter-area equation assumes the
  storage below a planter is about the same size as its ponding area, so the ponding area cannot convey enough flow to
  a larger footprint.
- Only storage above the underdrain counts, unless subsoil percolation is measured by an approved test **and**
  calculations show the storage below the underdrain drains into the subsoil within {{ v('rp_subsoil_drain_hr') }}.
  The same applies to systems without underdrains.

### Tree soil volume

Trees need enough rootable soil to grow and stay healthy, whether or not they are part of a stormwater practice.

- Provide the soil volume in Table 8.4-3, typically to a depth of {{ v('rp_tree_soil_depth_ft') }} below finished
  grade. <span class="em em-ideal">Ideal</span>
- These volumes are goals for adequate soil, not a requirement for each tree or a reason to plant fewer trees.
  <span class="em em-ideal">Ideal</span>
- Count only soil within {{ v('tree_soil_within_ft') }} of the tree. Where trees are closer together than that, use
  the shared volumes and do not count the soil between two trees twice.
- Structural soil counts only for its soil share: divide the needed soil volume by the soil fraction (for a mix that
  is 30% soil, 1 cf of soil needs 1 / 0.30 = 3.33 cf of structural soil). Structural cells need no reduction.

<figure markdown>
  ![Plan view of a tree at the center of a large green circle. Two example soil zones are drawn around the trunk: a long, narrow 8 by 45 foot rectangle and a 20 by 20 foot square. The circle marks 50 feet from the tree, beyond which soil is not counted.](../assets/images/filtration/planters-tree-trenches/soilvol-detail.png){ loading=lazy }
  <figcaption>Figure 8.4-19. Ways soil volume can be laid out around a tree: 1 an 8 ft × 45 ft zone; 2 a 20 ft × 20 ft zone; 3 do not count soil more than {{ v('tree_soil_within_ft') }} from the tree.</figcaption>
</figure>

**Table 8.4-3. Target soil volume by tree size** (7.04 Table 7.04-2-1; source MnDOT 2013)

| Tree size (see [tree list](#tree-list)) | Individual tree | Per tree, soil shared by several trees |
| --- | --- | --- |
| Small | {{ v('tree_soil_small_individual_cf') }} | {{ v('rp_tree_soil_small_shared_cf') }} |
| Medium | {{ v('rp_tree_soil_medium_individual_cf') }} | {{ v('rp_tree_soil_medium_shared_cf') }} |
| Medium-large | {{ v('rp_tree_soil_mlarge_individual_cf') }} | {{ v('rp_tree_soil_mlarge_shared_cf') }} |
| Large | {{ v('tree_soil_large_individual_cf') }} | {{ v('rp_tree_soil_large_shared_cf') }} |

If the soil is short, the extra area needed is:

\[ \text{Additional area (sf)} = \frac{\text{volume shortfall (cf)}}{\text{soil depth (ft)} \times \text{soil fraction}} \]

### Outlet control (orifice)

Use the methods on [Water quality volume](../hydrology/water-quality-volume.md) to find the release rate that drains
the system over {{ v('rp_drawdown_hr') }} in the design storm (usually the WQv storm). Then size the orifice:

\[ A = \frac{Q_a}{C \sqrt{2 g h}} \]

where A is the orifice area (sf), \(Q_a\) the allowable release (cfs), C = {{ v('orifice_cd', 'value') }}, and h the
head from the orifice centroid to the top of the storage (ft). Respect the minimum orifice sizes under
[Outlet control](#underdrains-outlets-and-overflows).

### Worked examples

All examples use one street-side drainage area: 3,000 sf (0.0689 ac), 100% impervious, draining to a sump inlet in
front of a downtown building.

??? example "Example 1. Inlet capture"

    **Peak flow.** TR-55 (Hydraflow Hydrographs): adjusted CN 99, Tc 5 min, Type II, {{ v('wq_rainfall_in') }}
    24-hour storm, 1-minute steps. **Q = 0.126 cfs.**

    **WQv.** Rv = 0.95. \( WQv = 0.95 \times 1.25 / 12 \times 0.0689 \text{ ac} = 0.00682 \text{ ac-ft} = 297 \text{ cf} \).

    **Capture.** SUDAS 2C-3 calculations (given) show the inlet captures 85% of the WQv peak.

    | | To the planter (85%) | Bypass to the next practice (15%) |
    | --- | --- | --- |
    | Peak flow | 0.107 cfs | 0.019 cfs |
    | WQv | 252 cf | 45 cf |

??? example "Example 2. Planter ponding area"

    Cross-section: 3 in ponding; 3 in mulch; 18 in modified soil; 3 in choker; 9 in storage aggregate above the
    underdrain flowline. WQv = 297 cf (no bypass assumed; with Example 1's bypass it would be 252 cf).

    \( h_f = 3 / 2 = 1.5 \text{ in} = 0.125 \text{ ft} \); \( d_f = 3 + 18 + 3 + 9 = 33 \text{ in} = 2.75 \text{ ft} \)

    \[ A_f = \frac{297 \times 2.75}{2 \times (0.125 + 2.75) \times 1} = 142 \text{ sf} \]

    A 6 ft × 24 ft ponding area (144 sf) works.

??? example "Example 3. Structural cells around a smaller planter"

    Same drainage area, but a tree trench with a 6 ft × 12 ft (72 sf) planter and structural cells around it.
    Planter section: 3 in mulch, 48 in modified soil (for a tree), 3 in choker, 9 in storage above the underdrain:
    \( d_f = 63 \text{ in} = 5.25 \text{ ft} \).

    \[ WQv_{planter} = \frac{A_f \times k \times (h_f + d_f) \times t_f}{d_f} = \frac{72 \times 2 \times (0.125 + 5.25) \times 1}{5.25} = 147 \text{ cf} \]

    The remaining 297 − 147 = **150 cf** (51%) must be stored in the cells and delivered by another entry method (an
    elevated drain sized for 51% of the peak; see Example 10).

    Cells (one product, 3-high system): 8 in void layer, η = {{ v('rp_cell_void_porosity', 'value') }}; 31 in planting
    soil, η = {{ v('rp_cell_soil_porosity', 'value') }}; 9 in aggregate above the underdrain, η = 0.30.

    \[ V = A \times [(0.667 \times 0.92) + (2.583 \times 0.25) + (0.75 \times 0.30)] = 1.484 \text{ ft} \times A \]

    \( A = 150 / 1.484 = 101 \text{ sf} \). Cells 3.5 ft wide around three sides of the box:
    3.5 × 13 + 2 × 3.5 × 10.5 = **119 sf**. Check: void 73 cf + soil 77 cf + aggregate 27 cf = 177 cf in the cells,
    plus 147 cf in the planter = **324 cf** ≥ 297 cf.

??? example "Example 4. Structural soils around the same planter"

    Count only storage below the ponding depth and above the underdrain flowline: 43 in (3.583 ft) of structural soil
    and 9 in (0.75 ft) of aggregate (η = {{ v('stone_porosity', 'value') }}).

    | | CU-Soil (η = {{ v('rp_cu_soil_porosity', 'value') }}) | B.C. Soil (η = {{ v('rp_bc_soil_porosity', 'value') }}) |
    | --- | --- | --- |
    | Storage per sf | 3.583 × 0.26 + 0.75 × 0.35 = 1.194 ft | 3.583 × 0.33 + 0.75 × 0.35 = 1.445 ft |
    | Area for 150 cf | 150 / 1.194 = 126 sf | 150 / 1.445 = 104 sf |
    | Layout around three sides | 4 ft wide: 4 × 13 + 2 × 4 × 11 = 140 sf | 3.5 ft wide: 119 sf |
    | Check | Soil 130 cf + aggregate 36 cf + planter 147 cf = 313 cf | |

??? example "Example 5. Soil volume for a tree in Example 4"

    Planter: 72 sf × 4 ft = 288 cf. Structural soil (CU, 30% soil as 7.04 assumes): 119 sf × 3.583 ft × 0.30 =
    128 cf. **Total 416 cf**, not enough for a small tree ({{ v('tree_soil_small_individual_cf') }}).

    For a medium tree: (980 − 416) / (3.583 × 0.30) = **525 sf** more structural soil, for 119 + 525 = 644 sf in all
    (288 + 692 = 980 cf).

    | Tree size | Target (cf) | Shortfall (cf) | Extra structural soil area (sf) |
    | --- | --- | --- | --- |
    | Medium | {{ v('rp_tree_soil_medium_individual_cf', 'value') }} | 564 | 524 |
    | Medium-large | {{ v('rp_tree_soil_mlarge_individual_cf', 'value') }} | 784 | 730 |
    | Large | {{ v('tree_soil_large_individual_cf', 'value') }} | 1,004 | 935 |

    With structural cells no soil-fraction reduction applies, so the area needed is much smaller.

??? example "Example 6. Linear tree trench: soil volume"

    An 8 ft wide verge between sidewalk and street, 4 ft of modified soil, trees 30 ft apart (so soil is shared):
    30 × 8 × 4 = **960 cf per tree**, more than the {{ v('rp_tree_soil_large_shared_cf') }} a large tree needs when
    soil is shared. If short, widen the verge or add structural soil or cells under adjacent paving.

??? example "Example 7. Linear tree trench: WQv storage"

    If an inlet and elevated perforated drain spread WQv runoff along the trench in Example 6, each tree's 240 sf of
    trench stores: 240 × 4 × 0.33 + 240 × 0.75 × 0.35 = **380 cf** (soil plus 9 in of aggregate above the underdrain).

??? example "Example 8. Permeable pavers as the entry"

    The 3,000 sf now drains only from the street; another 1,824 sf drains to an 8 ft wide strip of permeable pavers in
    the verge. TR-55 (same assumptions as Example 1): Q = 0.076 cfs.

    \[ A_{pp} = \frac{0.076 \times 3600 \times 12}{10} = 328 \text{ sf} \]

    The pavers are 70 ft × 8 ft = 560 sf, more than enough. The WQv can be stored under the pavers (design per
    [Permeable pavement](../infiltration/permeable-pavement.md)), or the pavers can pass water to structural soils,
    cells or the planter soil. Connect the pavers hydraulically to those layers: directly through continuous aggregate
    and soil, or with a paver underdrain tied into the elevated drain.

??? example "Example 9. Opening from an inlet sump into a planter"

    Opening 3 ft wide × 3 in tall, bottom 3 in below the gutter. WQv peak 0.126 cfs.

    \[ \text{Orifice: } Q = 0.60 \times (3 \times 0.25) \times \sqrt{2 \times 32.2 \times 0.125} = 1.28 \text{ cfs} \]

    \[ \text{Weir: } Q = 3.3 \times 3 \times 0.25^{1.5} = 1.24 \text{ cfs} \]

    Head is half the opening height (1.5 in) for the orifice and the full height (3 in) for the weir. The weir gives
    the lower capacity, still far above 0.126 cfs, so the opening is large enough.

??? example "Example 10. Elevated perforated drain length"

    6 in N-12 HDPE pipe with 1.0 sq in (1/144 sf) of open area per foot; h = 0.75 × 6 in = 4.5 in = 0.375 ft.

    \[ L = \frac{0.126}{0.25 \times 0.60 \times \frac{1}{144} \times \sqrt{2 \times 32.2 \times 0.375}} = 25 \text{ ft} \]

    For Example 3, where only 51% of the flow goes to the cells: Q = 0.126 × 0.51 = 0.064 cfs, so **L = 13 ft** of
    drain within the cell or soil footprint. The inlet to the drain can be set in the planter above the soil but below
    the ponding depth, or in a catch basin, with enough capacity for the design flow.

??? example "Example 11. Underdrain capacity and orifice"

    Head from the ponding surface to the underdrain center: 3 + 48 + 9 − 4 = 56 in = 4.67 ft. Underdrain 24 ft long
    along the planter.

    \[ Q = 24 \times 0.25 \times 0.60 \times \frac{1}{144} \times \sqrt{2 \times 32.2 \times 4.67} = 0.43 \text{ cfs} \]

    That is about 3.4 times the WQv inflow, so water would drain as fast as the media allows. To hold water longer,
    7.04 targets a release of 25% of the WQv peak inflow (0.126 × 0.25 = 0.0315 cfs):

    \[ A = \frac{0.0315}{0.60 \sqrt{2 \times 32.2 \times 4.67}} = 0.0030 \text{ sf}; \quad D = \sqrt{4A/\pi} = 0.062 \text{ ft} = 0.74 \text{ in} \]

    Put the cap inside a storm inlet or manhole where it can be removed to clear blockages.

!!! warning "Correction"

    - **Example 9:** 7.04 leaves the opening area out of the orifice equation and prints **1.70 cfs**. With the 0.75 sf
      area, the orifice capacity is **1.28 cfs**. The weir result (printed 1.23, computed 1.24 cfs) still governs, and
      the conclusion does not change.
    - **Example 5:** the CU-Soil footprint from Example 4 is 140 sf, but Example 5 uses 119 sf (the B.C. Soil
      footprint). With 140 sf the structural soil holds 150 cf of soil, the total is 438 cf, and a medium tree needs
      about 504 sf more, not 525 sf. The 30% soil fraction for CU-Soil is assumed; Table 7.04-1-2 does not give it.
    - **Example 4:** the text counts 43 in of structural soil, but the figure is labeled 31 in.
    - **Example 3:** 150 / 1.484 = 101 sf (printed 102); the layer volumes are 73, 77 and 27 cf (printed 73, 76 and
      26), for a total of 324 cf (printed 322). The conclusion does not change.
    - **Example 6:** 7.04 says the large-tree volume is "950 square feet"; it is 950 cubic feet.
    - **Example 7:** the soil in Example 6 is modified (tree bioretention) soil, for which 7.04 gives η = 0.30, but the
      calculation uses B.C. Soil (0.33). With 0.30 the storage is 351 cf per tree.
    - **Example 11:** the 0.74 in orifice is smaller than the {{ v('rp_orifice_min_no_surface_in') }} minimum that 7.04
      itself allows for underdrains without direct surface flow; use at least that size. 7.04 prints 0.42 cfs and
      "3.5 times" (0.43 cfs and 3.4 computed). The head uses Example 3's 48 in soil but the 24 ft length of Example 2's
      planter, and the 25% release target is not explained.
    - **Perforated pipe equation:** 7.04 defines B as the "portion of openings blocked by soil (0.25)" but multiplies by
      it, which treats 25% of openings as open (75% blocked). The examples are conservative; the definition is
      reworded above.

!!! info "Storage porosity under review"

    Example 3 uses 0.30 for the storage aggregate and Example 4 uses 0.35. Other current sections use 0.35. See C-015.

## Vegetation and materials

- Plant planters with species suited to bioretention, which drains fast. See
  [Native landscaping and vegetation](../planning/vegetation.md).
- Choose trees suited to the soil, groundwater and planned ponding. With underdrains, trees should tolerate
  well-drained soils. Also consider sun, air pollution and traffic.
- Space overstory trees no closer than about {{ v('rp_overstory_tree_spacing_ft') }} center to center; smaller trees
  may be closer.
- Consider each species' suitability now and in a changing climate, availability from nurseries, and the diversity of
  the local tree canopy. Landscape architects, foresters or other experts may help select species.
- :material-snowflake: **Winter:** Choose salt-tolerant trees and plants where deicers will be used (see
  [Salt and snow](#site-feasibility)). The tree list below does not rate salt tolerance;
  <span class="cr">a salt tolerance column should be added</span>.

### Tree list

**Table 8.4-4. Recommended trees for stormwater planters and tree trenches** (7.04 appendix; adapted from the
Minnesota Stormwater Manual tree species list)

Size classes by mature height: small {{ v('rp_tree_small_height_ft') }}, medium {{ v('rp_tree_medium_height_ft') }},
large more than {{ v('rp_tree_large_height_ft') }}. Growth rate: S slow, M moderate, R rapid.

!!! danger "Caution: maples are listed although the notes say they were removed"

    The notes under the 7.04 tree list say maples were removed because Iowa already has a high share of maples, and the
    Iowa DNR suggests using them in a more limited way. Yet red maple and Freeman maple are the first two entries. This
    page shows the list as printed, with those rows marked. The committee needs to decide whether to delete them
    (C-041).

??? info "Tree list (49 species)"

    | Scientific name | Common name | Height (ft) | Canopy (ft) | Size | Growth |
    | --- | --- | --- | --- | --- | --- |
    | *Acer rubrum* ² (see caution) | Red maple | 68 | 35 | Large | R |
    | *Acer* × *freemanii* ² (see caution) | Freeman maple | 60 | 40 | Large | R |
    | *Alnus incana* ssp. *rugosa* ¹ ² | Speckled alder | 25 | 10 | Small | R |
    | *Alnus maritima* | Seaside alder | 20 | 20 | Small | M |
    | *Amelanchier* spp. ² | Juneberry, serviceberry | 20 | 15 | Small | M |
    | *Betula nigra* 'Cully' and 'BNMFT' ¹ ² | Heritage and Dura-Heat river birch | 50 | 30 | Large | R |
    | *Betula populifolia* ² | Gray birch | 25 | 30 | Small | R |
    | *Carpinus betulus* ² | European hornbeam | 30 | 30 | Medium | S |
    | *Carpinus caroliniana* ² | American hornbeam | 30 | 20 | Medium | S |
    | *Catalpa speciosa* ² | Northern catalpa | 60 | 25 | Large | R |
    | *Celtis occidentalis* ² | Common hackberry | 60 | 60 | Large | R |
    | *Cercis canadensis* ² | Eastern redbud | 30 | 25 | Small | S |
    | *Cladrastis kentukea* ² | Yellowwood, Kentucky yellowwood | 40 | 20 | Large | M |
    | *Crataegus crus-galli* var. *inermis* ² | Thornless cockspur hawthorn | 30 | 25 | Small | M |
    | *Crataegus phaenopyrum* ² | Washington hawthorn | 30 | 25 | Small | M |
    | *Ginkgo biloba* ² | Ginkgo (male only) | 80 | 30 | Large | S |
    | *Gleditsia triacanthos* var. *inermis* ² | Thornless common honeylocust | 70 | 40 | Medium | R |
    | *Gymnocladus dioicus* ² | Kentucky coffeetree | 100 | 30 | Large | S |
    | *Hamamelis virginiana* | Common witchhazel | 25 | 20 | Small | M |
    | *Larix decidua* ³ | European larch | 99 | 30 | Large | M |
    | *Larix laricina* ¹ | Tamarack | 80 | 20 | Large | R |
    | *Liquidambar styraciflua* | Sweet gum | 80 | 40 | Large | R |
    | *Maackia amurensis* ² | Amur maackia | 30 | 15 | Small | |
    | *Malus* spp. ² | Crabapple | 30 | 20 | Small | M |
    | *Nyssa sylvatica* | Black tupelo | 50 | 25 | Medium | M |
    | *Ostrya virginiana* ² | American hophornbeam, ironwood | 45 | 20 | Medium | S |
    | *Phellodendron amurense* ² | Amur corktree | 45 | 25 | Medium | |
    | *Populus deltoides* ¹ ² | Eastern cottonwood | 100 | 50 | Large | R |
    | *Prunus sargentii* ² | Sargent cherry | 40 | 25 | Medium | R |
    | *Prunus virginiana* ² | Chokecherry | 30 | 18 | Small-medium | R |
    | *Pyrus fauriei* 'Westwood' ² | Korean Sun pear | 12 | 15 | Small | M |
    | *Pyrus ussuriensis* ² | Ussurian pear, Chinese pear | 25 | 15 | Small | S |
    | *Quercus bicolor* ² | Swamp white oak | 100 | 60 | Large | R |
    | *Quercus macrocarpa* ² | Bur oak | 90 | 60 | Large | S |
    | *Quercus rubra* ² | Red oak | 81 | 40 | Large | M |
    | *Salix babylonica* | Weeping or Babylon willow | 70 | 70 | Medium | R |
    | *Salix nigra* ¹ | Black willow | 100 | 35 | Large | R |
    | *Sorbus alnifolia* ² | Korean mountainash | 50 | 30 | Medium | M |
    | *Sorbus americana* ³ | American mountainash | 40 | 15 | Medium | M |
    | *Sorbus* × *hybrida*, *Sorbus* × *thuringiaca* ² | Oak-leaf mountainash | 35 | 26 | Medium | |
    | *Syringa reticulata* ² | Japanese tree lilac | 30 | 25 | Medium | M |
    | *Taxodium distichum* ² | Common baldcypress | 70 | 40 | Large | M |
    | *Tilia americana* ² | Basswood | 100 | 35 | Large | M |
    | *Tilia cordata* ² | Littleleaf linden | 100 | 35 | Large | M |
    | *Tilia* × *euchlora* ² | Crimean linden, Caucasian lime | 60 | 20 | Large | M |
    | *Tilia tomentosa* | Silver linden | 70 | 40 | Large | R |
    | *Ulmus* hybrids ² | Elm hybrids | 70 | 40 | Large | R |

    Sources: ¹ Shaw and Schmidt 2003; ² Bassuk et al. 2009; ³ USDA NRCS Plants Database. Also Missouri Botanical
    Garden, NC State, Cornell and Morton Arboretum plant databases.

    **Removed from the list (7.04 notes):** ash (emerald ash borer); aspen (climate change projections); European
    alder (invasive potential); shagbark hickory (limited nursery availability near Iowa); and maples (see caution
    above). If used, maples, aspen and shagbark hickory count as large trees.

!!! warning "Correction"

    - Spelling corrected from 7.04: *Ginkgo* (printed "Gingko"), *Quercus macrocarpa* ("macropcarpa"), *Gleditsia
      triacanthos* ("tricanthos"), *Alnus maritima* ("maritimia"), yellowwood ("yellowood").
    - Some size classes do not match the height ranges: yellowwood (40 ft) and river birch (50 ft) are listed as
      large; honeylocust and weeping willow (70 ft) as medium; Korean Sun pear (12 ft) is below the small range. These
      are shown as printed. The committee or a forester should also check hardiness in Iowa for baldcypress, sweet gum
      and Korean Sun pear. *(review note)*

## Construction

General construction requirements (SWPPP and NPDES General Permit No. 2 coverage when the project disturbs one acre or
more, perimeter controls and site exits, observation, walk-through, acceptance and permit records) are on
[Construction and protection](../planning/principles/construction.md). Items specific to planters and tree trenches:

**Protection**

- Divert runoff away from the planter or trench during construction and excavation. Block the water entry while soils
  upstream are disturbed. Keep construction runoff off any permeable pavement.
- There are usually no erosion controls inside the practice. Pretreatment is sized for post-construction loads, not
  construction sediment; inspect it and remove sediment regularly while construction continues upstream.
- Avoid driving equipment on the excavation footprint.

**Sequence** (adapt to the project; new development and retrofits in existing rights-of-way differ)

1. Recheck utility locations just before construction; pothole where needed to confirm position and depth.
2. Install other underground utilities first, including the storm sewer that the underdrains connect to, and extend
   connections to the practice footprint.
3. Install temporary diversions to keep stormwater out of the footprint.
4. Excavate the planter box or trench, including subsurface storage.
5. Install conduits and electrical provisions, and any pretreatment inlet sumps.
6. Build deep planter box walls or curbs (cast in place or precast). Precast sections save time; verify utilities
   before designing them so openings and shapes fit, and use as few "typical" panels as possible to cut cost. Openings
   can let roots reach adjacent storage, cells or soil. Shallow curbs can wait (step 9).
7. Install adjacent storage aggregate, structural cells or soils: aggregate up to the underdrain; underdrains and
   their connections, including to the storm sewer and any overflow inlets; the rest of the storage and soil, left
   loosely compacted, with trees and shrubs set at the right depth; pretreatment areas; mulch and smaller plants.
   Follow the maker's guidelines for proprietary systems. For deep boxes, wait to fill the box itself until step 11.
8. Install permeable pavers next to the box, if any.
9. For shallow-curb planters, install the storage layers before the curb.
10. Install adjacent paving. Protect permeable pavement from tracking and washed sediment; store no materials
    (including mulch and landscaping) on or near it.
11. For deep boxes, fill the box only after upstream areas are fully stabilized, following step 7.
12. Install remaining electrical items, plants, trees and mulch.
13. Remove temporary diversions.
14. Install railings and pedestrian safety items.
15. Finish, clean up and inspect.
16. Water and maintain plants through the warranty or establishment period.

**Observation** (owner's representative, frequently)

- Topsoil stripping, stockpiling and re-spreading done as specified.
- Each layer (excavation, aggregate, soil, mulch) observed and photographed before the next is placed.
- Rough grading matches plan elevations; compaction test results provided (often by a geotechnical engineer).
- Storm sewer and structures at the planned dimensions, locations and elevations, with proper installation, trench
  compaction and compaction around structures. Keep them free of sediment and check again at the final walk-through.
- Excavation for boxes and storage matches the planned depth, width and length within tolerance; ponding depth
  verified; installation follows the specified sequence.
- Lighting and electrical equipment have the correct materials, seals and elevations.
- Adjacent permeable or other paving built as specified.
- Trees, shrubs and plants installed properly; mulch type and depth as specified.

**Record documentation** (for record drawings)

- Horizontal and vertical limits of the subsurface storage.
- Underdrain position and elevation at every change in alignment or grade.
- Rim, invert and flowline elevations of inlet sumps, storm structures, pipes and other utilities.
- Top elevation around the planter box, and the surface elevation inside it.
- Plants installed, with their condition recorded (photos or video) at the start and end of the warranty. Warranty
  per SUDAS or the project specifications.

<figure markdown>
  ![Long precast concrete planter walls set in a trench excavation beside a street, with soil piles and construction equipment behind.](../assets/images/filtration/planters-tree-trenches/precast-planters-la-crosse.jpg){ loading=lazy }
  <figcaption>Figure 8.4-20. Precast planter boxes being installed. La Crosse, Wisconsin.</figcaption>
</figure>

## Operation and maintenance

General maintenance guidance (plans, ownership, disposal) is on
[Maintenance and ownership](../planning/principles/maintenance.md).

**Responsibility:** establish during design who is responsible for routine and long-term maintenance, and give that
party a maintenance plan. Without maintenance, the practice infiltrates and filters less, and the plants may not
survive. <span class="em em-essential">Essential</span>

**Short-term:** the contract should set the warranty period and establishment care. At minimum, water trees, shrubs
and plants thoroughly at planting and regularly without rain through the first growing season.

| Activity | Schedule |
| --- | --- |
| Inspect pretreatment for sediment and debris; remove them. Check for erosion at inflow points and repair. | After each rain of {{ v('rp_inspect_rain_in') }} or more in the first year; then adjust to what you observe |
| Remove and replace annual plants. Inspect trees and shrubs for insect or disease damage. | Seasonally, as applicable |
| Clean the surface of any permeable pavement (see [Permeable pavement](../infiltration/permeable-pavement.md)). | At least {{ v('pp_sweep_per_yr', 'value') }} times a year |
| Inspect storm inlets and outlets for sediment and debris; remove as needed. | At least {{ v('rp_inlet_inspections_per_yr', 'value') }} times a year |
| Inspect mulch; replenish; remove weeds. | At least monthly in the growing season |
| Cut native forbs and wildflowers to {{ v('rp_native_cut_height_in') }} and remove the cuttings. | Yearly, in the dormant winter period |
| Monitor vegetation and replant as needed. | Yearly, after the short-term period |
| <span class="cr">:material-snowflake: **Late fall:** remove leaves from sumps, curb cuts and planter surfaces; check overflows and orifice caps are open; mark planter edges and inlets for plow crews.</span> | Before the first snow |
| <span class="cr">:material-snowflake: **Spring:** remove winter sand and grit from pretreatment areas and planter entries; check plants and walls for salt and plow damage; flush or replace mulch heavily loaded with sand.</span> | Right after snowmelt |

<figure markdown>
  ![Autumn leaves filling a small concrete sump at the entry to a planted stormwater planter.](../assets/images/filtration/planters-tree-trenches/leaves-in-sump-la-crosse.jpg){ loading=lazy }
  <figcaption>Figure 8.4-21. Fall leaves collected in a sump and needing removal. La Crosse, Wisconsin, five years after installation.</figcaption>
</figure>

## Signage

Signs are optional. They can explain the purpose and benefits of the practice to the public, and warn maintenance
staff against harmful practices such as broadcast herbicide on native plantings. See the shared guidance on
[design principles](../planning/principles/index.md).

<figure markdown>
  ![An educational sign on a post beside a planted stormwater feature, with diagrams and text explaining how the system works.](../assets/images/filtration/planters-tree-trenches/educational-sign-la-crosse.jpg){ loading=lazy }
  <figcaption>Figure 8.4-22. Educational sign. Western Technical College, La Crosse, Wisconsin.</figcaption>
</figure>

## Cost

7.04 gives no cost figures. It notes that inlet sumps cost more than curb cuts but reduce maintenance inside the
planter; structural cells cost more per unit than structural soils but hold more soil per unit of volume; and standard
precast planter panels reduce cost. Cost data is planned; see [Cost and life-cycle](../planning/principles/cost.md).

## Credits

- **WQv and Rev:** the volume stored in the ponding area, soil, structural cells or soils and aggregate above the
  underdrain (see [Sizing](#sizing)), limited to the share of the WQv that the water entry can actually deliver.
  <span class="em em-essential">Essential</span>
- **Minimum treatment:** size each practice to treat at least {{ v('treatment_min_pct_wqv') }} of the WQv allowed to
  enter it. <span class="em em-target">Target</span> 7.04 (citing 9.12) makes this a condition for any credit.
  Whether a smaller share earns credit is up to the local jurisdiction; check local codes. The IDALS workbooks handle
  it differently: 7382 gives no credit below the minimum, and 8946 passes the full WQv and flow to the next practice.
  See [Practices in series](../detention/retrofits.md#practices-in-series).
- **Excess volume** that a practice cannot hold goes to the next practice downstream.
- **Larger storms:** no meaningful storage, but peak flows to downstream practices are reduced.
- **Tree canopy interception:** below.

See [Credits for site design](../hydrology/credits.md) for the manual-wide discussion of credits, including trees
outside planters and trenches.

### Tree canopy interception credit

A tree whose trunk center is within {{ v('tree_credit_max_distance_ft') }} of impervious surface can earn a small WQv
credit, if it has adequate soil volume (see [Tree soil volume](#tree-soil-volume)).

\[ \text{Credit (cf)} = \frac{I_c \text{ (in)}}{12} \times \text{canopy area (sf)} \]

where \(I_c\), the interception depth, is {{ v('tree_ic_conifer_in') }} for conifers and
{{ v('tree_ic_deciduous_in') }} for deciduous trees.

**Table 8.4-5. Canopy interception credit per tree** (7.04 appendix A; adapted from the Minnesota Stormwater Manual)

| Tree size | Canopy area | Conifer credit (cf) | Deciduous credit (cf) |
| --- | --- | --- | --- |
| Small | {{ v('tree_canopy_small_sf') }} | 11 | 4 |
| Medium | {{ v('rp_tree_canopy_medium_sf') }} | 16 | 6 |
| Medium-large | {{ v('rp_tree_canopy_mlarge_sf') }} | 20 | 7 |
| Large | {{ v('tree_canopy_large_sf') }} | 24 | 8 |

- If the area under the tree drains to a water quality practice, deduct the credit from the volume assigned to that
  practice. If not, apply it against the WQv of the area that would otherwise leave the site untreated.
- The credit is small; designers may skip it.

!!! warning "Correction"

    7.04 defines \(I_c\) in feet but tabulates it in inches (0.40 and 0.14), with two columns both headed "Ic (inches)"
    and no conifer/deciduous labels. The credits in the table only work with inches divided by 12, as written above.
    The appendix also numbers its equation and tables "7.02-8-1", "7.02-8-2", "7.08-2" and "Equation 7.08-2-1", and its
    lighting exhibits "7.02-8-x"; the 7.04 checklist sends readers to "Table 7.04-2-3" for soil volumes, which are in
    Table 7.04-2-1 (Table 8.4-3 here). See C-097 and C-112.

## Design checklist

Regenerated from the tagged criteria above. Use it to review plans.

**Essential**

- [ ] Underdrain provided, unless subsoil is shown to drain the system within {{ v('rp_subsoil_drain_hr') }}.
- [ ] Utilities located and surveyed; utility owners consulted on conflicts, maintenance and clearances.
- [ ] At least {{ v('gw_separation_ft') }} to seasonal high groundwater, or a low-permeability liner up to that level.
- [ ] Impermeable liner where within {{ v('rp_basement_liner_ft') }} of a foundation with a basement or occupied space below grade.
- [ ] Trees set back from buildings for the mature canopy; species chosen for the space.
- [ ] Local limits on infiltrating practices in wellhead protection areas checked.
- [ ] Local requirements (sight distance, plants, utilities) checked with the review authority.
- [ ] Water entry passes the design peak flow into the subsurface storage.
- [ ] Permeable pavers over, or hydraulically connected to, the cells or soils.
- [ ] Pretreatment provided.
- [ ] Structural cell storage based on the manufacturer's recommendations.
- [ ] Structural cells: H-20 loads; designed for roots and stormwater; stacks independent; roots and water can move between cells and into surrounding soil.
- [ ] Overflow inlet or surface overflow path meets local storm sewer and flood protection requirements.
- [ ] Maintenance vehicle path identified with the responsible party.
- [ ] Roof drains connected to an elevated drain have a bypass for larger storms.
- [ ] WQv credit only for flow the practice can capture and route to storage.
- [ ] Elevated drain sized; only its capacity counted; excess assigned downstream.
- [ ] Paver area sized; only the captured share counted; excess assigned downstream.
- [ ] Storage in cells or soils counted only with a sized entry, not through the ponding area, and only above the underdrain (unless tested and shown to drain within {{ v('rp_subsoil_drain_hr') }}).
- [ ] Party responsible for maintenance named; maintenance plan provided.

**Target**

- [ ] Plants chosen with salt and deicer use in mind.
- [ ] Railings or fences where needed to keep pedestrians out.
- [ ] Planter set back from parking stalls for car doors.
- [ ] Planter at least {{ v('rp_curb_setback_parallel_in') }} behind the back of curb where parallel parking is allowed.
- [ ] Curb cut at least {{ v('rp_curb_cut_drop_in') }} below the gutter.
- [ ] Elevated drain with at least {{ v('rp_elevated_drain_cover_in') }} of soil cover, below paving subbase.
- [ ] Elevated drain set as high as possible.
- [ ] Removable grate rodent guard on the elevated drain inlet.
- [ ] Cleanouts at the ends of the elevated drain.
- [ ] Pretreatment stores at least {{ v('pretreat_small_practice_pct_wqv') }} of the WQv ({{ v('pretreat_micro_forebay_pct_wqv') }} for micro-forebays).
- [ ] Trash screen bars at least {{ v('rp_trash_screen_min_spacing_in') }} apart.
- [ ] Ponding surface level; ponding depth {{ v('rp_ponding_range_in') }}.
- [ ] Underdrain at least {{ v('underdrain_min_diameter_in') }} ({{ v('rp_underdrain_camera_diameter_in') }} for cameras), SUDAS 4040 materials.
- [ ] Underdrain at least {{ v('rp_underdrain_above_bottom_in') }} above the bottom of the storage layer.
- [ ] Cleanout at the upstream end of each underdrain.
- [ ] Underdrain bends with at least {{ v('rp_underdrain_bend_radius_ft') }} radius, or a cleanout near the bend.
- [ ] Cleanout lids in the planter {{ v('rp_cleanout_above_ponding_in') }} above the ponding surface.
- [ ] Orifice cap, where used, inside a structure where it can be maintained.
- [ ] Lighting designer or electrical engineer consulted.
- [ ] Orifice cap on underdrains over {{ v('rp_orifice_cap_pipe_threshold_in') }}; orifice at least {{ v('min_orifice_in') }} ({{ v('rp_orifice_min_no_surface_in') }} without direct surface flow).

**Ideal**

- [ ] Tree soil extends {{ v('rp_tree_soil_depth_ft') }} below finished grade.
- [ ] Soil volume per tree meets Table 8.4-3.

**Caution**

- [ ] On slopes, a curb bump-out at the lowest inlet if needed to capture the design flow.
- [ ] Where pretreatment storage is small, more frequent inspection and cleaning planned.

<div class="cr" markdown>

**Winter**

- [ ] No snow storage on planters, trenches or inlets; edges and inlets marked for plow crews.
- [ ] Underdrain outlets and orifice caps protected from freezing.
- [ ] Spring cleanout of winter sand in the maintenance plan.

</div>

??? info "How this checklist differs from the 7.04 appendix"

    - The appendix lists 20 Essential, 20 Target, 2 Ideal and 2 Caution items, and no Advisory items. All are kept.
    - Appendix Essential item 5 (tree setback from buildings) has no tag in the 7.04 body text; it is tagged Essential
      here to match the appendix. Target item 10 combines the 5% and 2.5% pretreatment rules; they are one item here.
    - Ideal item 2 refers to "Table 7.04-2-3"; the soil volumes are in Table 7.04-2-1 (Table 8.4-3 here).
    - The winter items are new.

## References

- Bassuk, N., et al. 2009. *Recommended Urban Trees: Site Assessment and Tree Selection for Stress Tolerance.* Urban
  Horticulture Institute, Cornell University, Ithaca, NY.
- Cornell Woody Plant Database. <https://woodyplants.cals.cornell.edu/home>
- Dirr, M. 1998. *Dirr's Hardy Trees and Shrubs: An Illustrated Encyclopedia.* Timber Press, Portland, OR.
- Kestrel Design Group, with W. Hunt, R. Winston (North Carolina State University), D. Stenlund (MnDOT) and J. Urban.
  2013. *Report for Design/Schematic Level Specifications for Soils and Tree Planting.* Minnesota Department of
  Transportation.
- Minnesota Pollution Control Agency. *Minnesota Stormwater Manual*: Types of tree BMPs; Tree species list,
  morphology; Calculating credits for tree trenches and tree boxes. <https://stormwater.pca.state.mn.us/>
- Missouri Botanical Garden Plant Finder. <https://www.missouribotanicalgarden.org/PlantFinder/plantfindersearch.aspx>
- Morton Arboretum plant database. <https://mortonarb.org/plant-and-protect/trees-and-plants/>
- NC State Extension Plant Toolbox. <https://plants.ces.ncsu.edu/>
- Shaw, D., and R. Schmidt. 2003. *Plants for Stormwater Design: Species Selection for the Upper Midwest.* Minnesota
  Pollution Control Agency.
- City of Stockholm. 2009. *Planting Beds in the City of Stockholm: A Handbook.*
- City of Toronto. *Specification for Tree Planting Solutions in Hard Boulevard Areas.*
- Toronto and Region Conservation Authority, et al. 2021. *Stormwater Tree Trench: Low Impact Development Planning and
  Design Fact Sheet.*
- Sustainable Technologies Evaluation Program. *Stormwater Tree Trenches* and *Flow through Perforated Pipe*, LID SWM
  Planning and Design Guide. <https://wiki.sustainabletechnologies.ca/wiki/Stormwater_Tree_Trenches>
- USDA NRCS PLANTS Database. <https://plants.usda.gov>
- Vega, O. 2018. *Application of Stormwater Tree Trenches in the City of Vancouver.* City of Vancouver, Green
  Infrastructure Implementation Branch.
- Iowa Statewide Urban Design and Specifications (SUDAS): Design Manual Section 2C (inlets); Specifications Section
  4040 (subdrains).

## Lighting guidance

??? info "Electrical and lighting guidance (7.04 appendix B)"

    Lighting without proper shielding and controls can disrupt the natural day-night cycle of plants. This can reduce
    flowering and foliage, shorten life span, raise stress from air pollution and drought, and disrupt pollinators.
    Night lighting also disrupts nocturnal insects and animals, reducing pollination.

    **Up-lighting trees: do**

    - Consider the species and how it looks through the year (for example, in winter); add controls to turn lighting
      off when foliage is less attractive.
    - Allow fixtures to move and be re-aimed as the tree grows. About {{ v('rp_uplight_offset_in') }} from the tree base
      is a starting point; adjust for the species and root structure.
    - Use fixtures with an ingress protection (IP) rating suited to the outdoor location.
    - Consider vandalism; use tamper-resistant mounting where needed.
    - Use time-clock controls that turn lighting off after a reasonable curfew.
    - Consider wavelength: trees are most sensitive to blue light. Limit both spectrum and duration of exposure.
    - Design enclosures for remote drivers and respect maximum run lengths to fixtures.
    - Shield fixtures to cut glare and focus light on the target.

    **Up-lighting trees: don't**

    - Light trees without controls, or leave them lit all night.
    - Put drivers where water collects. Use properly NEMA-rated enclosures for all electrical connections, and don't
      seal drivers in air-tight boxes they are not rated for.
    - Use dry-location drivers outdoors.
    - Shine light straight up into the sky (sky glow).

    **Pedestrian light poles: do**

    - Space poles evenly for uniform light and less shadow from trees.
    - Use optics and shielding to limit light trespass onto neighbors, walks and planting beds.
    - Set pole height with city recommendations and light-level standards.
    - Limit glare and upward light.
    - Dim lights when areas are vacant and after curfew.
    - Use fixtures with a suitable IP rating.

    **Pedestrian light poles: don't**

    - Raise light output to fix uniformity; review optics and efficacy instead.
    - Install poles without lighting controls or proper bases.
    - Place poles inside planters or tree trenches if it can be avoided. If unavoidable, set footings above the
      ponding depth and have a structural engineer check the base for the soil.
    - Put receptacles on poles where water often collects.

    Resources listed in 7.04: Purdue Extension FNR-FAQ-17; BBC Future (2023) on light pollution and plants;
    University of Washington horticulture library, "Night light and plant growth"; Smithsonian Magazine on light
    pollution and insects; NCBI PMC8386932; DarkSky International.
