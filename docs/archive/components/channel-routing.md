# Channel routing

!!! info "Retired page"
    Retired from the menu on 2026-12-10. A corrected short method now lives on [Downstream hydrologic assessment](../../hydrology/downstream-assessment.md#channel-routing), and the software on [Choosing a hydrology method and software](../../hydrology/index.md#which-software-fits). Kept here for the committee's review; it can be restored.
    See [Structure changes](../../review/structure-changes.md).

Channel routing tracks how a flood peak gets lower and later as it moves down a channel. Designers
need it when modeling flows downstream of a site, for example in a
[downstream assessment](../../hydrology/downstream-assessment.md); this page is a reference for them and
the reviewers who check their models.

!!! warning "Not yet updated"
    This section still relies on the old text (old Chapter 3 Section 10, re-issued 2023 with no
    content changes). The proposed outline below shows what the updated section will cover. Where
    the old text conflicts with a current chapter, the current chapter governs. Several equations in
    the old text are printed wrong (C-074). Storage routing is on [Storage routing](../../components/storage-routing.md).

## Proposed outline

1. **When channel routing is needed**: downstream assessments, large sites with long channels
   between subareas, and regional detention.
2. **Software**: which programs do it (TR-20, HEC-HMS and others), kept software-neutral.
3. **Methods**: Muskingum and Muskingum-Cunge with correctly typed equations; when simple lag
   routing is enough; when a hydraulic model (HEC-RAS) is needed.
4. **Inputs and checks**: reach length, slope, Manning's n, representative cross-section, and
   checks for numerical problems.
5. **Spring flows**: snowmelt on frozen ground can drive the largest spring flows; when a
   rain-on-snow check is useful.
6. **Worked example and calculator**: a corrected Muskingum-Cunge example and a small calculator.

## What the current text says

- Muskingum coefficients C0, C1 and C2 sum to 1; x from 0 to 0.5; time step no more than the time
  to peak divided by 5 (old text).
- Muskingum-Cunge parameters: K = L / (m V0) and x = 0.5 [1 - Q0 / (T0 S0 m V0 L)] (old text).
- Route downstream to the point where the site is {{ v('downstream_ten_pct') }} of the drainage area
  ([Downstream assessment](../../hydrology/downstream-assessment.md)).
- The old detention design procedure in the same section (2- and 10-year predevelopment peaks,
  "usually the Q5") is replaced by the current Unified Sizing Criteria (C-007).

## Main updates needed

- Fix the equation errors and rebuild the worked example (C-074).
- Remove the superseded detention procedure; move the 10% check to
  [Downstream assessment](../../hydrology/downstream-assessment.md).
- Decide whether this page stays under shared components or moves to conveyance (the old 9.06 has
  no current document).
- Add the calculator.

??? info "Detailed notes for the writers"
    - Software: link [Modeling software](../../hydrology/index.md#which-software-fits). Calculator: see
      [Tools](../../tools/index.md).
    - Storage routing, stage-storage, stage-discharge and the detention procedure from the same old
      section now live on [Storage routing](../../components/storage-routing.md), [Outlet structures](../../components/outlets.md) and
      the current detention pages.
    - <span class="cr">:material-snowflake: **Winter:** rain-on-snow note.</span>
    - **Corrections (C-074, superseded):** (I2 + I2) should be (I1 + I2); garbled Muskingum
      coefficient formulas; the storage-indication equation has a sign error; the frustum formula
      is garbled; "10.2" should be 1.02; two equations share one number; the design example is
      empty. The worked example (reach 2,420 ft, slope 0.001, n = 0.05) calls a triangular channel
      "rectangular with a side slope of 5:1" and uses 242 ft instead of 2,420 ft in the x
      computation.

## Related pages

- [Storage routing](../../components/storage-routing.md)
- [Downstream assessment](../../hydrology/downstream-assessment.md)
- [Hydrographs](../hydrology/hydrographs.md)
- [Hydraulics basics](../../components/hydraulics.md)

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

??? quote "From Old Ch 3 Sec 10 Channel and Reservoir Routing (2009 text)"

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
