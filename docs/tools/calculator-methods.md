# Calculator methods and equations

This page lists the equations, methods and assumed values used by the
[Site design and BMP calculator](bmp-calculator.md), with the source of each. It describes what the calculator code
does (calculator version 2026-12-16). Where the code and a manual page differ, a Caution box says so.

Worked numbers come from the 10-acre example ("Load example (10-acre site)" in the calculator), explained step by
step on [Calculator worked example (10-acre site)](calculator-example.md). It is a farmed site in Polk County:
"Homes", one site area of 10 ac of 1/4-acre lots on HSG B soil (straight row crops, good condition, today) with
0.6 ac of woods kept (fair, with timber stand improvement). 4.5 ac of lawn is restored to 8 in at 5%
organic matter, 0.4 ac is converted to prairie, 40 trees are planted and 6 kept, and all downspouts (66,000 sf of roofs)
are disconnected onto 1.855 ac of restored lawn. Street runoff goes to
bioretention, and a bioretention cell in the common area takes part of the lots. Times of concentration are 29.3 min today and 14.6 min after
development. Methods the example does not use have a short hand example.

## How the calculator works { #how-the-calculator-works }

The calculator runs three scenarios: existing (pre-development), a post-development alternative, and a second
alternative. On the Guided design tab these are "Existing", "Before site design" (the same development with natural areas
graded to lawn and no soil restoration, trees or disconnection) and "This design". Amounts required before site design are
labeled "Required before site design". The guided tab has no math
of its own: it turns the answers into the same three scenarios the Advanced tab uses and runs them through the same
functions, so both tabs give the same numbers. Each scenario is one drainage area with one time of concentration
and one outlet. Runoff is not routed through ponds or pipes. Results are screening estimates for planning and for
comparing site designs, not a permit design.

## Units and conversions { #units }

Areas are in acres (ac) or square feet (sf), rain and storage depths in inches (in), and volumes in cubic feet (cf).
The equations below show the units of each term. These constants are unit conversions:

| Number | What it is | Units |
| --- | --- | --- |
| 43,560 | square feet in 1 acre | sf/ac |
| 12 | inches in 1 foot (a depth in inches ÷ 12 = feet) | in/ft |
| 3,630 | cubic feet in 1 in of water over 1 ac: 43,560 ÷ 12 | cf/(ac·in) |
| 7.48 | gallons in 1 cubic foot | gal/cf |
| 0.2266 | pounds of pollutant in 1 in of runoff over 1 ac at 1 mg/L | lb/(in·ac·mg/L) |

## Rainfall { #rainfall }

The calculator computes the 24-hour storms for the 1- to 500-year return periods, plus an optional storm of record.

| Item | What the calculator uses | Source |
| --- | --- | --- |
| Depths | 24-hour depths for the county chosen (NOAA Atlas 14, same data as the [rainfall lookup](../hydrology/rainfall.md#rainfall-lookup)), or the built-in central Iowa set, or depths typed in | NOAA Atlas 14 Vol. 8 |
| Built-in central Iowa set (default) | 1-yr {{ v('rainfall_24hr_1yr_central_in') }}, 2-yr {{ v('rainfall_24hr_2yr_central_in') }}, 10-yr {{ v('rainfall_24hr_10yr_central_in') }}, 100-yr {{ v('rainfall_24hr_100yr_central_in') }}; 5-yr 3.81 in, 25-yr 5.53 in, 50-yr 6.40 in, 200-yr 7.95 in, 500-yr 9.29 in | Register (1-, 2-, 10- and 100-yr); ISWEP calculator (others) |
| Storm shape | NRCS Type II (default). Types I, IA and III and the NRCS Atlas 14 shapes MSE3 (more intense) and MSE4 (less intense) can be chosen on the Advanced tab | TR-55 Appendix B; NEH 630 Ch. 4 |

Rainfall factors (Assumptions tab, all off by default) change each storm depth:

\[ P_{used} = P \times F_{climate} \times \left(1 + \frac{U_{storm}}{100}\right) \times F_{proposed} \]

| Variable | Meaning | Default |
| --- | --- | --- |
| \(P\) | 24-hour depth for the storm (in) | from the county |
| \(F_{climate}\) | multiplier on every scenario | 1.0 |
| \(U_{storm}\) | percent added to that return period (presets are illustrative) | 0% |
| \(F_{proposed}\) | extra multiplier on post-development scenarios only | 1.0 |

!!! note "Built-in central Iowa depths"

    The 1-, 2-, 10- and 100-year depths are the register's central Iowa values (`rainfall_24hr_*_central_in`,
    [Iowa design rainfall](../hydrology/rainfall.md), 2.02 Table C3-S2-3). The calculator loads them from the register,
    so a committee change carries through. The register has no 5-, 25-, 50-, 200- or 500-year central Iowa value, so
    those stay at the calculator's values (NOAA Atlas 14 Vol. 8, central Iowa point). Choose the county for a real
    site, as the 10-acre example does (Polk County: 1-yr 2.66 in, 2-yr 3.05 in, 10-yr 4.36 in, 100-yr 6.89 in).

## Site areas (subwatersheds) and impervious area { #site-areas }

A site area is a part of the site, like a subwatershed, with one soil group, one land cover today and one
development type. A site that is the same throughout is one area; a new area is added where one of these changes.
Each area gets its own curve number and impervious area, and each drains to one outlet. The calculator is for new
development on land that is not built on today; redevelopment is not yet included. The guided tab splits each area
into parts:

\[ A_{dev} = A - A_{kept} \qquad A_{imp} = \frac{I_{type}}{100} \times A_{dev} \qquad A_{lawn} = A_{dev} - A_{imp} - A_{prairie} \]

| Variable | Meaning | Units |
| --- | --- | --- |
| \(A\) | site area | ac |
| \(A_{kept}\) | woods, prairie and stream buffer kept out of grading | ac |
| \(I_{type}\) | impervious percentage for the development type, or the impervious area typed in | % |
| \(A_{prairie}\) | lawn and open space converted to native prairie | ac |

Impervious percentages by development type (NRCS TR-55 Table 2-2a, editable on the Assumptions tab): residential
1/8 ac lots 65%, 1/4 ac 38%, 1/3 ac 30%, 1/2 ac 25%, 1 ac 20%, 2 ac 12%; commercial 85%; industrial 72%.

### Residential lots: roofs, streets and drives { #lot-split }

TR-55 does not say whether its lot percentages include streets. The calculator assumes they do and splits the
impervious area:

\[ A_{ROW} = A_{dev} \times \frac{s_{ROW}}{100} \qquad N_{lots} = \text{round}\!\left(\frac{A_{dev} - A_{ROW}}{a_{lot}}\right) \]

\[ A_{roofs} = \min\!\left(A_{imp},\ \frac{N_{lots} \times R\ (\text{sf})}{43{,}560\ \text{sf/ac}}\right) \qquad A_{streets} = \min\!\left(A_{ROW} \times \frac{s_{paved}}{100},\ A_{imp} - A_{roofs}\right) \]

\[ A_{drives} = A_{imp} - A_{roofs} - A_{streets} \]

| Variable | Meaning | Default |
| --- | --- | --- |
| \(s_{ROW}\) | share of the developed land in street right-of-way | 20% (assumed) |
| \(a_{lot}\) | lot size of the development type | 1/8 to 2 ac |
| \(R\) | roof area per house or lot | 2,200 sf (assumed) |
| \(s_{paved}\) | share of the right-of-way that is paved | 60% (assumed) |

For other areas, roofs can be typed in, and the rest of the impervious area counts as drives, walks and parking.

Example (hand, matches a Validation test): 10 ac of 1/4-acre lots, nothing kept. \(A_{imp} = 0.38 \times 10 = 3.8\)
ac; right-of-way 2.0 ac; lots \(= 8.0 / 0.25 = 32\); roofs \(= 32 \times 2{,}200 / 43{,}560 = 1.62\) ac; streets
\(= 2.0 \times 0.60 = 1.20\) ac; drives, walks and parking \(= 3.80 - 1.62 - 1.20 = 0.98\) ac.

10-acre example, Homes: 10 ac less 0.6 ac of woods kept = 9.40 ac developed. \(A_{imp} = 0.38 \times 9.40 = 3.57\)
ac; right-of-way 1.88 ac; lots \(= 7.52 / 0.25 = 30.1\), rounded to 30; roofs \(= 30 \times 2{,}200 / 43{,}560 = 1.52\)
ac; streets \(= 1.88 \times 0.60 = 1.13\) ac; drives, walks and parking 0.93 ac; lawn and open space
\(9.40 - 3.57 - 0.40 = 5.43\) ac after 0.4 ac of prairie conversion.

!!! caution "Use care: development type and lot split"

    The TR-55 percentages are national averages for typical layouts. The right-of-way share (20%), paved share (60%)
    and roof area (2,200 sf) are assumed values with no Iowa data. Check them against the plan; change them on the
    Assumptions tab, or enter the impervious area measured from the plan.

## Curve numbers { #curve-numbers }

Each part of each scenario gets a curve number (CN) from NRCS TR-55 Table 2-2 for its cover and soil group. The
scenario CN is the area-weighted average:

\[ CN_{composite} = \frac{\sum CN_i \, A_i}{\sum A_i} \]

Roofs and pavement are CN {{ v('cn_impervious', 'value') }}. Lawn is TR-55 open space.

### Natural areas and woods { #natural-areas }

Woods, prairie and stream buffer kept out of grading earn credit two ways (*proposed*; conditions on
[Natural areas](../site-design/natural-areas.md#conditions-to-earn-the-credit)):

1. **Water quality and recharge volume:** they count as 0% impervious, where, before site design, they would have been
   graded to lawn that counts as {{ v('unrestored_open_space_impervious_pct') }} impervious. The arithmetic is the
   same as for native plantings, below.
2. **Larger storms:** they keep a lower curve number. Kept prairie and stream buffer use TR-55 meadow in good
   condition. Woods use the condition chosen in step 2 (HSG B: poor {{ v('sd_cn_woods_poor_hsg_b', 'value') }}, fair
   {{ v('sd_cn_woods_fair_hsg_b', 'value') }}, good {{ v('sd_cn_woods_good_hsg_b', 'value') }}); with timber stand
   improvement, the woods use the good condition after development
   ([natural areas](../site-design/natural-areas.md#curve-numbers-for-larger-storms)).

### Native plantings (prairie conversion) { #native-plantings }

*Proposed credit.* Step 2, "Turf or cropland converted to native prairie (ac)", is the part of the developed area
planted to native prairie or meadow instead of lawn. It earns credit two ways.

**1. Water quality volume and recharge volume.** The planting counts as pervious (0% impervious). Without it, the
same area would be lawn that is not restored, which ISWMM counts as {{ v('unrestored_open_space_impervious_pct') }}
impervious. So each acre of planting takes half an acre off the effective impervious area.

\[ \Delta A_{imp} = A_{native} \times \tfrac{ {{ v('unrestored_open_space_impervious_pct', 'value') }} }{100} \]

The WQv runoff coefficient is \(R_v = {{ v('rv_intercept', 'value') }} + {{ v('rv_slope', 'value') }}\,I\) (I in
percent), so one acre of impervious area carries \({{ v('rv_slope', 'value') }} \times 100 = 0.9\) in of runoff per
inch of rain. The reductions are:

\[ \Delta WQv = 0.9 \times {{ v('wq_rainfall_in', 'value') }}\ \text{in} \times \Delta A_{imp}\ (\text{ac}) \times 3{,}630\ \tfrac{\text{cf}}{\text{ac·in}}
\qquad \Delta Rev = {{ v('rev_impervious_factor', 'value') }} \times {{ v('rev_depth_in', 'value') }}\ \text{in} \times \Delta A_{imp} \times 3{,}630 \]

| Per acre of native planting | Value |
| --- | --: |
| Effective impervious area removed | 0.5 ac |
| WQv: 0.9 × 1.25 in × 0.5 ac × 3,630 | 2,042 cf |
| Rev: 0.95 × 1 in × 0.5 ac × 3,630 | 1,724 cf |

10-acre example, 0.40 ac of planting in the homes area: WQv 2,042 × 0.40 = 817 cf and Rev 1,724 × 0.40 = 690 cf.
These are the "Converted to native prairie" lines in step 6. A planting in a site area that is not developed earns
nothing here, because that area is the same in every scenario.

Restored lawn also counts as pervious, so for these two volumes a planting earns the same as soil quality restoration
on the same area. The difference is in larger storms.

**2. Larger storms (curve number).** The planting uses TR-55 meadow in good condition:

| Cover | A | B | C | D |
| --- | --: | --: | --: | --: |
| Native planting (meadow, good) | {{ v('cn_meadow_hsg_a', 'value') }} | {{ v('cn_meadow_hsg_b', 'value') }} | {{ v('cn_meadow_hsg_c', 'value') }} | {{ v('cn_meadow_hsg_d', 'value') }} |
| Restored lawn (open space, good) | {{ v('cn_open_space_good_hsg_a', 'value') }} | {{ v('cn_open_space_good_hsg_b', 'value') }} | {{ v('cn_open_space_good_hsg_c', 'value') }} | {{ v('cn_open_space_good_hsg_d', 'value') }} |
| Lawn not restored (open space, poor) | {{ v('cn_open_space_poor_hsg_a', 'value') }} | {{ v('cn_open_space_poor_hsg_b', 'value') }} | {{ v('cn_open_space_poor_hsg_c', 'value') }} | {{ v('cn_open_space_poor_hsg_d', 'value') }} |

The calculator weights these by area into the site curve number, then runs the storms ([runoff](#runoff)). To see
the size of the effect, runoff from the 0.40 ac on its own (soil group B, \(Q = (P - 0.2S)^2 / (P + 0.8S)\),
\(S = 1000/CN - 10\)):

| Storm | Lawn not restored (79) | Restored lawn (61) | Native planting (58) | Planting vs lawn not restored |
| --- | --: | --: | --: | --: |
| 1-year, 2.66 in | 0.95 in | 0.25 in | 0.17 in | 1,122 cf less |
| 10-year, 4.36 in | 2.26 in | 1.00 in | 0.84 in | 2,068 cf less |

That lower runoff carries into the channel protection volume, the peak flows and the detention estimate.

**What the credit needs:** the seed mix and seeding dates on the plans, native cover established by the end of the
third growing season, and no mowing as turf or conversion back to lawn (construction and long-term checklist;
[Natural areas](../site-design/natural-areas.md#restoring-prairie-and-meadow)).

### Existing wetlands { #wetlands }

<div class="cr" markdown>
The calculator does not model existing wetlands (lead's decision, 2026-12-10). Wetlands need more complex
engineering than a screening tool can give, and they may be protected by federal and state law. Placing fill in a
regulated wetland, or dredging it, needs a Clean Water Act Section 404 permit from the U.S. Army Corps of Engineers
and a Section 401 water quality certification from Iowa DNR. Local rules may also apply. Leave existing wetlands out of
the drainage areas you enter, or ask a qualified engineer. See
[Natural areas](../site-design/natural-areas.md#when-to-use-it). Constructed stormwater wetlands are still available
as a practice type.
</div>

### Soil restoration curve number { #restoration-cn }

Methods choice on the Advanced tab.

| | Default: TR-55 condition (IDALS checklists; [7.03](../site-design/soil-quality-restoration.md#curve-number-reduction)) | Alternative: CN credit (ISWEP calculator) |
| --- | --- | --- |
| Lawn, no restoration | open space, poor | textbook open space, good, one soil group worse (compaction) |
| Lawn, 4 to 8 in | open space, fair | textbook cover minus {{ v('sd_cn_credit_fair_pts', 'value') }} points |
| Lawn, 8 in or more | open space, good | textbook cover minus {{ v('sd_cn_credit_good_pts', 'value') }} points |
| HSG B values | 79 / 69 / 61 | 74 / 53 / 48 |

For a TR-55 lot cover (used on the Advanced tab), the two methods work on the pervious part of the lot:

\[ \text{Condition: } CN = \text{round}\big(f_{imp} \times 98 + (1 - f_{imp}) \times CN_{open}\big) \qquad \text{Credit: } CN = CN_{table} - \text{round}\big(c \times (1 - f_{imp})\big) \]

where \(f_{imp}\) is the lot's impervious fraction, \(CN_{open}\) the poor, fair or good open space CN and \(c\) the
credit in points. Neither method goes below CN 30. On the Advanced tab, unticking "decompacted" drops a sub-area one
soil group (A to B, B to C, C to D) under either method.

Example (10-acre, default method):

| Scenario | Calculation | CN |
| --- | --- | --: |
| Existing | \((0.6 \times 60 + 8.4 \times 78 + 0.7 \times 71 + 0.3 \times 74) / 10\) | 76.3 |
| Before site design | \((3.19 \times 98 + 5.81 \times 79 + 0.7 \times 71 + 0.3 \times 74) / 10\) | 84.4 |
| This design | \((3.19 \times 98 + 4.5 \times 61 + 0.31 \times 79 + 0.4 \times 58 + 0.6 \times 55 + 1.0 \times 71) / 10\) | 73.9 |

Woods fair 60 today and good 55 after timber stand improvement; HSG C meadow (buffer, prairie) 71 and good
pasture 74; HSG B meadow (prairie) 58. With the CN credit method the before-site-design and design values are 81.5 and
67.9.

!!! caution "Caution: open questions on curve numbers"

    - The committee has not chosen between the two soil restoration methods
      ([C-063](../reference/contradictions.md#c-063)).
    - The guided tab models lots as separate roof, pavement and lawn parts, not with the TR-55 lot CN. Unrestored lawn
      is "poor" (default method), so the result is a little higher than the TR-55 lot table, which assumes good lawn.
    - The disconnection CN adjustment on [Impervious area disconnection](../site-design/disconnection.md#curve-number-for-larger-storms)
      (TR-55 Figure 2-4) is not applied. Disconnection changes the WQv and Rev only.
    - The pre-development CN is the land cover entered. The calculator does not apply the natural-condition CN cap
      ({{ v('natural_cn_max') }}) used for allowable release rates.

!!! caution "Use care: natural areas and soil restoration"

    - The natural area credit (0% impervious, meadow and woods curve numbers) and the good-condition CN after timber
      stand improvement are proposed and have no Iowa monitoring behind them. Confirm the areas will be protected
      and the woods condition with a forester.
    - The two restoration methods give different curve numbers (HSG B, 8 in: 61 or 48). Run the site with each
      (Methods card on the Advanced tab) to see how much the result depends on the choice.

## Runoff depth and volume { #runoff }

NRCS runoff equation (TR-55 Chapter 2; [Curve number and TR-55](../hydrology/curve-number-tr55.md)):

\[ S = \frac{1000}{CN} - 10 \qquad I_a = {{ v('ia_ratio', 'value') }}\,S \qquad Q = \frac{(P - I_a)^2}{P - I_a + S} \ \text{ for } P > I_a,\ \text{else } 0 \]

\[ V\ (\text{cf}) = Q\ (\text{in}) \times A\ (\text{ac}) \times 3{,}630\ \tfrac{\text{cf}}{\text{ac·in}} \]

| Variable | Meaning | Units |
| --- | --- | --- |
| \(S\) | potential maximum retention | in |
| \(I_a\) | initial abstraction | in |
| \(P\) | storm depth | in |
| \(Q\) | runoff depth | in |
| \(A\) | scenario area | ac |
| 3,630 | cubic feet in 1 in of water over 1 ac: 43,560 sf/ac ÷ 12 in/ft | cf/(ac·in) |

The CN is the composite for the whole scenario (not run part by part).

Example (this design, 1-year): \(S = 1000/73.88 - 10 = 3.54\) in; \(I_a = 0.71\) in;
\(Q = (2.66 - 0.71)^2 / (2.66 - 0.71 + 3.54) = 0.70\) in; \(V = 0.695 \times 10 \times 3{,}630 = 25{,}200\) cf.

| Scenario | 1-yr runoff | 10-yr runoff | 100-yr runoff |
| --- | --: | --: | --: |
| Existing | 0.81 in, 29,300 cf | 2.04 in, 74,200 cf | 4.19 in, 152,200 cf |
| Before site design | 1.26 in, 45,900 cf | 2.72 in, 98,800 cf | 5.08 in, 184,200 cf |
| This design | 0.70 in, 25,200 cf | 1.86 in, 67,400 cf | 3.93 in, 142,800 cf |

## Time of concentration { #time-of-concentration }

Time of concentration (Tc) is entered for today and after development. "Help me calculate this" adds up the
travel times along the longest flow path with the NRCS velocity method (TR-55 Chapter 3;
[Time of concentration](../hydrology/time-of-concentration.md)).

**Sheet flow:**

\[ T_t = \frac{0.007\,(n L)^{0.8}}{P_2^{0.5}\, s^{0.4}} \]

**Shallow concentrated flow:**

\[ V = 16.135\, s^{0.5} \ \text{(unpaved)} \qquad V = 20.328\, s^{0.5} \ \text{(paved)} \qquad T_t = \frac{L}{3600\, V} \]

**Channel or pipe flow (Manning):**

\[ V = \frac{1.49}{n}\, R^{2/3}\, s^{0.5} \qquad T_t = \frac{L}{3600\, V} \]

\[ T_c = \sum T_t \ge T_{c,min} = {{ v('tc_min_min', 'value') }} \text{ min} \]

| Variable | Meaning | Units |
| --- | --- | --- |
| \(T_t\) | travel time of the segment | hr |
| \(n\) | Manning's roughness (sheet flow: TR-55 Table 3-1, e.g. dense grass 0.24) | |
| \(L\) | segment length | ft |
| \(P_2\) | 2-year, 24-hour rainfall | in |
| \(s\) | slope | ft/ft |
| \(V\) | velocity | ft/s |
| \(R\) | hydraulic radius (pipe flowing full: diameter ÷ 4) | ft |

### Sheet flow length limit { #sheet-flow-limit }

The calculator limits sheet flow to {{ v('sheet_flow_max_ft') }} by default, in the Advanced tab's Tc helper and in
the guided walk-throughs. Sheet flow entered beyond that length is counted as unpaved shallow concentrated flow at the
same slope.

- **Source of the default:** the design values register, `sheet_flow_max_ft` (*proposed*), from the legacy 2.03 text
  and the Engineering Technical Documents. The design template in the Engineering Technical Documents uses 50 ft
  for developed lawn.
- **Why not 300 ft:** TR-55 (1986) allows sheet flow up to 300 ft. Later NRCS guidance (NEH 630 Chapter 15) and many
  state manuals limit it to 100 ft, because on developed sites sheet flow rarely stays sheet flow that far before it
  gathers in rills, gutters and swales. A long sheet flow length gives a long Tc and a low peak flow, which is not
  conservative.
- **Override:** "Longest sheet flow (ft)" on the Assumptions tab ("Time of concentration" card) changes the limit for
  both the Tc helper and the walk-throughs. Use a longer length only with site evidence, such as a long, even, graded
  slope. The tool uses 300 ft at most.

Example (hand): 100 ft of sheet flow over dense grass (\(n = 0.24\)) at 2% with \(P_2 = 3.06\) in:
\(T_t = 0.007 (0.24 \times 100)^{0.8} / (3.06^{0.5} \times 0.02^{0.4}) = 0.243\) hr = 14.6 min. Then 400 ft of
unpaved shallow flow at 2%: \(V = 16.135 \times 0.02^{0.5} = 2.28\) ft/s, \(T_t = 2.9\) min. Then 300 ft of
pipe (\(n = 0.013\), \(R = 0.25\) ft, 1%): \(V = 4.55\) ft/s, \(T_t = 1.1\) min. \(T_c = 18.6\) min.
If 300 ft of sheet flow is entered, the calculator gives 14.6 min for the first 100 ft plus 1.5 min for the other
200 ft as shallow flow (16.1 min). Counted as 300 ft of sheet flow, the same path would take 35.1 min.

10-acre example (Polk County, \(P_2 = 3.05\) in): today 100 ft of sheet flow over crop residue (\(n = 0.17\), 1.5%)
12.4 min, 900 ft of unpaved shallow flow at 1% 9.3 min and 600 ft of grassed waterway (\(n = 0.05\), \(R = 0.5\) ft,
0.5%) 7.5 min, \(T_c = 29.3\) min. After development 60 ft of lawn (\(n = 0.24\), 2%) 9.7 min, 350 ft of gutter at
1.5% 2.3 min and 900 ft of 18 in pipe at 1% 2.5 min, \(T_c = 14.6\) min.

!!! caution "Caution: sheet flow length"

    - Sheet flow: {{ v('sheet_flow_max_ft') }} by default (register, *proposed*); TR-55 allows 300 ft. The legacy 2.03
      text and the Engineering Technical Documents differ as well.
    - Use care: Tc drives the peak flows and the detention estimate. Check the flow path on a contour map and confirm
      the sheet flow length and minimum Tc with the local reviewer.

!!! note "Minimum time of concentration"

    The calculator uses the register's minimum Tc, {{ v('tc_min_min') }} (`tc_min_min`, from the Engineering Technical
    Documents; the legacy 2.03 text uses 6 min, [C-011](../reference/contradictions.md#c-011)). It applies to the Tc
    boxes, the Advanced tab's Tc helper, the guided walk-throughs and the engine.

## Peak flow { #peak-flow }

Peak flows come from the SCS dimensionless unit hydrograph, convolved with the runoff from each time step of the
24-hour storm (NRCS NEH 630 Ch. 16; TR-55 Chapter 4 is kept only as a fallback).

\[ D = \begin{cases} {{ v('time_step_small_min', 'value') }} \text{ min} & A < 10 \text{ ac} \\ \min\big({{ v('time_step_large_min', 'value') }},\ \max(1,\ \lfloor 0.29\, T_c \rfloor)\big) \text{ min} & A \ge 10 \text{ ac} \end{cases} \qquad T_p = \frac{D}{2} + 0.6\, T_c \qquad q_p = \frac{ {{ v('peak_rate_factor', 'value') }}\, A_m}{T_p} \]

1. Spread the 24-hour depth over time with the chosen storm shape (cumulative fraction at each step).
2. Find the cumulative runoff \(Q\) at each step with the runoff equation above; the increment is that step's
   excess rainfall.
3. Build the unit hydrograph (peak \(q_p\) for 1 in of runoff, shape from the SCS dimensionless table).
4. Add up excess × unit hydrograph for every step (convolution). The peak flow is the largest ordinate.

| Variable | Meaning | Units |
| --- | --- | --- |
| \(D\) | time step | min (converted to hr in \(T_p\)) |
| \(A\) | drainage area of the scenario | ac |
| \(T_c\) | time of concentration (in the \(D\) formula, in minutes) | hr |
| \(T_p\) | time to peak of the unit hydrograph | hr |
| \(A_m\) | area | sq mi (ac ÷ 640) |
| {{ v('peak_rate_factor', 'value') }} | peak rate factor | |
| \(q_p\) | unit hydrograph peak | cfs per in of runoff |

Example (10-acre, Type II):

| Scenario | Tc | 1-yr peak | 10-yr peak | 100-yr peak |
| --- | --: | --: | --: | --: |
| Existing | 29.3 min | 6.7 cfs | 17.9 cfs | 36.8 cfs |
| Before site design | 14.6 min | 15.1 cfs | 32.0 cfs | 57.9 cfs |
| This design | 14.6 min | 7.9 cfs | 22.2 cfs | 46.7 cfs |

The example site is 10 ac, so \(D = 2\) min. For this design, \(T_p = 1/60 + 0.6 \times 0.243 = 0.163\) hr and
\(q_p = 484 \times 0.0156 / 0.163 = 46.5\) cfs per inch.

!!! note "Time step"

    The calculator uses a {{ v('time_step_small_min') }} time step for drainage areas under 10 ac, as
    [Estimating detention storage](../detention/storage-estimating.md#procedure) and 3.01 ask (register
    `time_step_small_min`; 9.02 uses 20 ac, [C-032](../reference/contradictions.md#c-032)). Larger areas keep the
    earlier rule: 1 to {{ v('time_step_large_min') }} (`time_step_large_min`), no more than 0.29 Tc.

## Detention storage estimate { #detention }

For each storm, the storage needed to bring the post-development peak down to the outlet's allowable release
([Outlets and allowable release](#outlets)), from the TR-55 Chapter 6 storage curve as given in 9.02, Equation
9.02-3-1 ([Estimating detention storage](../detention/storage-estimating.md#procedure)):

\[ r = \frac{q_o}{q_i} \ (\text{limited to } 0 \text{ to } 0.9) \qquad \frac{V_s}{V_r} = C_0 + C_1 r + C_2 r^2 + C_3 r^3 \]

\[ V_{storage} = \text{round}_{100}\big(\tfrac{V_s}{V_r} \times V_r \times SF - V_{trees} - V_{kept}\big) \]

| Variable | Meaning | Value or units |
| --- | --- | --- |
| \(q_o\) | allowable on-site release for the storm | cfs |
| \(q_i\) | post-development peak | cfs |
| \(V_r\) | post-development runoff volume | cf |
| \(C_0 \ldots C_3\), Type II, III, MSE3, MSE4 | {{ v('db_vsvr_a', 'value') }}, −{{ v('db_vsvr_b', 'value') }}, {{ v('db_vsvr_c', 'value') }}, −{{ v('db_vsvr_d', 'value') }} | register (9.02) |
| \(C_0 \ldots C_3\), Type I and IA | 0.660, −1.76, 1.96, −0.730 | TR-55 Chapter 6 |
| \(SF\) | safety factor | {{ v('detention_storage_fs') }} |
| \(V_{kept}\) | volume kept by practices that soak in or reuse water (credited retained volume; none for a practice whose drawdown is longer than {{ v('cpv_drawdown_max_hr') }}), in storms up to the {{ v('practice_credit_detention_max_yr') }} storm only (*proposed*, lead 2026-12-15: conservative; they are taken as full in larger storms). Practices that drain through an underdrain or outlet get none | cf |
| \(V_{trees}\) | tree credit, in storms up to the {{ v('tree_credit_detention_max_yr') }} storm only; none in the 100-year and larger storms (*proposed*, lead 2026-12-15: the canopy fills early in a large storm, so err on the conservative side). Woods kept, prairie and restored soil still lower the curve number in every storm | cf |

No storage is needed when \(q_i \le q_o\). MSE3 and MSE4 have no published coefficients, so they use the Type II set.

Example (10-acre, this design, 10-year, natural condition): \(r = 5.94 / 23.61 = 0.252\);
\(V_s/V_r = 0.683 - 1.43(0.252) + 1.64(0.252)^2 - 0.804(0.252)^3 = 0.414\);
\(0.414 \times 71{,}605 = 29{,}650\) cf; \(\times 1.15 = 34{,}100\) cf; less 493 cf of tree credit and the 5,833 cf kept by
the two bioretention cells (no underdrains), rounded: 27,800 cf. Required before site design: 56,700 cf. The largest storage over the 2- to 100-year storms is the estimate shown
(54,500 cf, the 100-year storm, with no tree credit).

!!! note "Detention constant: 0.683"

    The calculator uses the manual's constant, {{ v('db_vsvr_a', 'value') }} (register `db_vsvr_a`, from 9.02), and
    loads it from the register. TR-55 Chapter 6 prints 0.682. The difference is about 0.1% of the runoff volume
    (80 cf in the example above). One validation test still checks the TR-55 value against its own hand calculation.

!!! caution "Caution: detention estimate"

    - **Release rate.** The basis is chosen for each outlet in step 1 ([Outlets and allowable release](#outlets)).
      The manual's basis is {{ v('release_rate_basis') }}
      ([Allowable release rates](../hydrology/unified-sizing-criteria.md#allowable-release-rates)). Check the local
      rule.
    - **Trees.** Subtracting the tree credit from detention storage is an ISWEP calculator method; no manual section
      gives it. The calculator subtracts it in the 2- to {{ v('tree_credit_detention_max_yr') }} storms only, not in the
      100-year and larger storms (*proposed*, lead 2026-12-15), because the canopy fills early in a large storm.
      The safety factor applies before the tree credit is subtracted.
    - The safety factor is under committee review ([C-024](../reference/contradictions.md#c-024)).
    - Use care: this is a screening estimate for each outlet. Size the basin by routing the storms through the
      outlet, and check which storms and release rates the local rule requires.
    - The Advanced tab's detention section still compares with the Existing scenario.

## Outlets and allowable release { #outlets }

**Outlets.** Step 1 starts with one outlet. **Add an outlet** where part of the site drains to another point, such
as another pipe, a channel or a property line. Each site area then gets a "Drains to" choice, and each practice row
an "Outlet" choice. With two or more outlets:

- each outlet is run on its own: its site areas and practices, and its own times of concentration (outlet 1 uses the
  step 1 boxes and their walk-throughs);
- a practice linked to a practice at another outlet is run as leaving the site;
- disconnection goes with the area it drains onto; trees are split by each outlet's share of the site area;
- the WQv, Rev and runoff volumes stay site totals; peak flows are shown for each outlet, because peaks at
  different outlets do not add; detention is the sum of the outlets.

**Allowable release basis**, chosen for each outlet:

| Choice | Allowable on-site release for each storm, 2- to 100-year |
| --- | --- |
| Natural condition (manual; the default with no city chosen) | Peak of the outlet's site areas as meadow in good condition on their own soil groups, same storm and today's Tc. The area-weighted curve number is capped at CN {{ v('natural_cn_max') }} (register `natural_cn_max`; the IDALS templates use 58, open conflict [C-009](../reference/contradictions.md#c-009)) |
| Land cover today | Peak of the Existing scenario for the same storm |
| City or county rule (the default with a city chosen) | The preset's rule. City of Coralville: the 5-year meadow peak for the 5- to 100-year storms; 2-year not checked |
| Enter the rates myself | The rates typed for each storm; a storm left blank is not checked |

**Off-site flow** (optional, for each outlet): land upstream that drains across the site. It is run as it is
today with its own area, soil group, cover and Tc.

- Passed through (default): its peak is added to the allowable release and to the peak at the outlet. The
  detention estimate is for the site's own runoff.
- Detained with the site's runoff: the storage is sized for both runoff volumes to the site's allowable rate.

The overflow line adds the 100-year on-site and off-site peaks, which is conservative when the two peaks arrive at
different times.

**Strongly recommended rates.** Rates for the 5- to 100-year storms below the outlet's existing 5-year peak, and
detaining off-site flow beyond passing it through, are marked SR: strongly recommended, not required. The
outlet note then gives the detention to the required rates only: those storms held to the existing 5-year peak,
and off-site flow passed through.

**What this design still needs.** The summary and the report list what is left: the WQv still to treat with rough
practice sizes (as in step 5), the Rev still to keep, and for each outlet the 1-year runoff to infiltrate or hold
for 24 hours (outlets with developed land), the detention estimate and the 100-year flow for the overflow route.

### Practice design details { #practice-details }

**Pretreatment ahead of it:** each practice row in step 5 asks for the pretreatment that comes before the practice
(a choice from the list, "Other" with the pretreatment typed in, or "None needed"). It is asked of every practice
except pretreatment rows themselves, rain barrels and the lot practices that take roof runoff. A pretreatment row in
the Practices table that drains to the practice also counts. When it is left blank, step 5 and the report say so
(lead, 2026-12-16). It does not change any credit.

Optional, under "Design details" in each practice row: footprint (sf), storage depth (ft, ponding plus
the void space of media and stone as an equivalent depth of water), underdrain (none, underdrain, or underdrain with
a raised outlet), infiltration rate (in/hr) and where it came from, drawdown time (hr), and who
maintains it. They do not change any credit. The calculator checks them and prints them, with the pretreatment, in
the report and the spreadsheet.

| Check | Note shown |
| --- | --- |
| Pretreatment ahead of it not chosen | Choose the pretreatment ahead of it, or None needed |
| Volume entered more than footprint × storage depth | The volume cannot fit |
| No underdrain, Retains volume No | Choose Yes if the water soaks in |
| Underdrain (no raised outlet), Retains volume Yes | Only storage below the underdrain or a raised outlet soaks in |
| Retains volume, no underdrain, rate below {{ v('infil_min_rate_in_hr') }} | Below the minimum without an underdrain |
| Retains volume, drawdown over {{ v('infil_drawdown_max_hr') }} | Drawdown too long |

With no drawdown time entered and no underdrain, the drawdown is estimated as storage depth × 12 ÷ rate (marked
"about"). In the construction and long-term checklist, a practice type that retains volume without a rate from a
field or lab test gets "Infiltration rate tested at the practice location before final design", and the
pretreatment and the party that maintains it are named.

### Planned or existing detention basin { #planned-basin }

Optional, in each outlet's box in step 1, for a basin downstream that was built with capacity for this site, or a
basin design to test: the storage below the emergency spillway (for an existing basin, the storage set aside for this
site), and the peak release at the outlet from a routed design for any storm. The outlet table in the summary then
adds the basin release and a status for each storm.

| Entered | Release used for each storm |
| --- | --- |
| Routed release for the storm | The release entered |
| Storage only | Screening estimate: the [storage curve](#detention) solved for the outflow that the storage gives, \(V_s = (V_{planned} + V_{trees}) / SF\), with \(V_{trees}\) only in the 2- to 50-year storms. Marked "est." |

The estimate stays within the curve's range, \(r\) = 0.1 to 0.9. Storage that holds more than the curve needs at
\(r\) = 0.1 shows "≤" that release. Storage too small for \(r\) = 0.9 shows "n/a". Off-site flow passed through
is added to the release; off-site flow detained is part of the inflow.

Status for each storm: **Meets** (at or below the allowable release), **Meets required rate** with SR (above a
strongly recommended rate, at or below the required rate), or **Over by** the difference. The storage entered is
also compared with the screening estimate. A routed release that meets governs over that comparison.

When every outlet that needs detention has a basin entered, the overbank (2- to 10-year) and extreme flood (25- to
100-year) rows of "Where this design stands" show the basin result instead of "Detention about … (estimate)", and
the needs list says whether the basin meets.

Example (10-acre example, storage only): 40,000 cf meets the allowable release in the 2- to 10-year storms and the
required rate in the 25-year storm, but the estimated 50-year release is 19.06 cfs against 14.70 cfs, and the storage
is 14,500 cf less than the 54,500 cf estimate. 55,000 cf meets every storm.

## Disturbed or unknown soils { #disturbed-soils }

The soil group helper in step 1 adds two answers: "Urban land, Udorthents or no group shown" and "Site already graded,
filled or built on". It then asks whether the area will be restored:

| Answer | Soil group set | Shown as |
| --- | --- | --- |
| Not restored, or not known | {{ v('disturbed_unrestored_hsg') }} (*proposed*) | assumed: disturbed, not restored |
| Restored and verified (step 3) | {{ v('disturbed_restored_hsg') }} (*proposed*); restored lawn also counts in good condition | assumed: disturbed, restored and verified |
| A field investigation found the group | the group the user chooses | as entered |

The basis is kept with the area (and in the design file). It shows under the soil group in step 1 and the report, in
a spreadsheet column, and adds the checklist row "Soil investigation confirms the soil group used". Changing the soil
group by hand clears it. See [disturbed or unknown soils](../infiltration/site-evaluation.md#disturbed-soils).

## Where each outlet drains { #receiving-water }

An optional box in each outlet records the receiving water (storm sewer, ditch or drainage district tile, stream,
lake or pond, wetland, sinkhole or karst area), the drainage area at the receiving point (typed from
[USGS StreamStats](https://streamstats.usgs.gov/ss/); the calculator does not connect to it), and whether the water is
impaired, with its pollutant of concern. The summary, report, spreadsheet and design file show it.

Site share = outlet area ÷ (drainage area × 640 ac per sq mi). Above {{ v('downstream_ten_pct') }}, the 10% point is
farther downstream and a [downstream assessment](../hydrology/downstream-assessment.md), where the local authority
asks for one, runs at least to the first tributary junction beyond it; at or below, it ends at the first junction
at or beyond the receiving point. Below 5% a note says that detention near the bottom of a large watershed can delay
the site's peak until the main stream peaks (a reminder, not a rule). Each receiving water type adds a short note:
sewer capacity, drainage district permission and capacity, stream and floodplain permits, phosphorus and sediment
for lakes, wetland water supply and permits, and no concentrated infiltration near sinkholes.

## Large storms and safety { #large-storms }

For each outlet, step 6 has a "Large storms and safety" section, collapsed unless something needs attention.

**Where water is held:** each practice that drains to the outlet and the detention basin entered, with volume, watershed inches,
storage depth and drawdown time where entered. Watershed inches = volume ÷ (drainage area × 3,630 cf per acre-inch),
over the practice's own drainage area or, for the basin, the outlet's area. The overflow route carries the 500-year
peak with no detention.

| Check | Flag |
| --- | --- |
| Basin storage against the outlet's 100-year runoff | Note when the basin holds more than the runoff |
| Drawdown of a practice or the basin | Longer than {{ v('cpv_drawdown_max_hr') }}: it may still be full when the next storm comes |
| DNR dam permit (embankment height, flood storage plus permanent pool) | Embankment {{ v('dx_dam_permit_height_ft') }} or taller with {{ v('dx_dam_permit_total_storage_acft') }} in all (emergency spillway), {{ v('dx_dam_permit_total_storage_no_spillway_acft') }} (no spillway), or {{ v('dx_dam_permit_permanent_storage_acft') }} of permanent pool |
| Emergency spillway capacity | Less than the {{ v('aux_spillway_design_storm_yr') }} peak ([C-039](../reference/contradictions.md#c-039), open) |

Flood storage is counted above any permanent pool and above the extended detention volume, which may still be full
from an earlier storm. The detention basin box takes the flood storage, drawdown time, spillway capacity, embankment
height and permanent pool.

**Wet ground** (*proposed*, step 1 check box): the 100-year storm with each curve number raised to its wet-ground
value, as after back-to-back storms:

\[ CN_{wet} = \frac{23\, CN}{10 + 0.13\, CN} \]

(NRCS antecedent moisture condition III, NEH 630 Chapter 10; Chow, Maidment and Mays 1988). The 10-acre example goes
from CN 75.4 to 86.0; its 100-year peak from 48.4 to 59.5 cfs and its detention estimate from 54,500 to about
79,100 cf. Shown for comparison; it does not change the requirement table.

The overflow row of "Where this design stands" gives the 100- and 500-year peaks, and reads "Emergency spillway
smaller than the 500-year peak" when the spillway entered is too small.

**Checklist rows for every design:** conveyance into, out of and between practices (pipes, inlets and channels sized
for their design storm, swales and their overflow, safe flow depth and speed); overflow routes and easements
(emergency spillway, armoring if it flows in the {{ v('dx_spillway_armor_storm_yr') }} storm, embankment crest
{{ v('dam_freeboard_ft') }} above the 100-year high water); flood elevations (lowest openings at least
{{ v('structure_freeboard_100yr_ft') }} above the 100-year high water, {{ v('structure_freeboard_floodplain_ft') }} in a
FEMA floodplain or where more than {{ v('usc_freeboard_watershed_ac') }} drains there); and openings next to flow paths,
checked lot by lot ([safety](../planning/principles/safety.md#openings-next-to-flow-paths)). The tool cannot know
elevations, so these are items for the engineer to compute and show on the plans. Bioretention rows add the ponding
limits ({{ v('bio_ponding_10yr_max_in') }} in the 10-year, {{ v('bio_ponding_100yr_max_in') }} in the 100-year storm);
wet pond and wetland rows add the safety bench ({{ v('safety_bench_width_ft') }}).

## Saved design file and comparison { #saved-file }

**Save design** (step 6) downloads a file with every input: site areas, outlets and detention basin, site design
measures, practices and their design details, project information, the walk-through and lot practice boxes, and any
value changed on the Assumptions tab. It also records the calculator version, the date and the main results. The file
is written in the browser and stays on the user's computer until they send it.

**Open design** fills the calculator from a saved file and recalculates with the current version. If the file was
saved with another version, a note says so and whether the results differ.

**Compare with an earlier file** lists, for the design on screen and an earlier saved file:

- inputs changed (each site area, outlet, practice and setting by name), earlier and now;
- results changed (the summary results for this design, each Unified Sizing Criteria status and the detention basin
  result), earlier and now.

The list appears in step 6 and as "Changes since the last submittal" after "Where this design stands" in the report and
the spreadsheet. A result can change because of a design change or, between calculator versions, a method change;
the note gives both versions.

## Requirement summaries { #requirement-summaries }

Step 6 and page 1 of the report open with one summary for each requirement. Each starts from the amount
**required before site design**: the same lots and streets, with the woods graded, the soil not
restored and no trees or disconnection. ISWMM computes WQv and Rev from impervious cover, so site design lowers
them; that drop is listed as a reduction. Totals are the same as computing the design's own WQv and Rev; only the
presentation differs (lead decision, 2026-12-15).

**Water quality volume and recharge volume:** required, then *reduced by site design* (one line for each measure),
*treated by practices* (WQv) or *soaked in or reused by practices* (Rev, only practices that keep water), then what
remains. For the 10-acre example:

| WQv | cf | Rev | cf |
| --- | --: | --- | --: |
| Required | 29,981 | Required | 23,402 |
| Soil quality restoration, 4.50 ac | 9,188 | Soil quality restoration | 7,759 |
| Woods preserved, with timber stand improvement, 0.60 ac | 1,225 | Woods preserved | 1,035 |
| Converted to native prairie, 0.40 ac | 817 | Converted to native prairie | 690 |
| Disconnection: downspouts directed to restored soil | 6,531 | Disconnection | 5,225 |
| Trees | 493 | Trees | 493 |
| Bioretention along the streets | 5,033 | Bioretention along the streets (no underdrain) | 5,033 |
| Bioretention in the common area | 800 | Bioretention in the common area (no underdrain) | 800 |
| **Remaining to treat** | **5,893** | **Remaining to keep** | **2,367** |

The site design reduction (29,981 − 18,751 = 11,230 cf of WQv) is split among the measures by the lawn area each
turns pervious, because WQv (\(P \times R_v \times A\), with \(R_v\) linear in impervious percent) and Rev
(\(0.95 \times\) impervious area \(\times 1\) in) are linear in effective impervious area. Each acre that would have
been unrestored lawn changes the same amount, so the split is exact and does not depend on order. Areas not
developed are the same in every scenario and add nothing.
<!-- Rev-meets-WQv rule off for now (lead, 2026-12-21): If practices keep the full Rev, the line "Met by keeping the full recharge volume" shows the rest of the WQv met under ISWMM 3.01. -->

### Channel protection { #channel-protection }

Required before site design (1-year runoff), reduced by site design, soaked in or reused by practices, remaining to hold
24 hours or infiltrate.

\[ CPv_{remaining} = V_{1yr,conv} - (V_{1yr,conv} - V_{1yr,design}) - V_{trees} - V_{soil,disc} - V_{kept} \]

| Term | Meaning | Example |
| --- | --- | --: |
| \(V_{1yr,conv} - V_{1yr,design}\) | less 1-year runoff from the lower curve number (restored soil, woods preserved, prairie) | 21,620 cf |
| \(V_{trees}\) | tree interception (the [tree credit](#trees)) | 493 cf |
| \(V_{soil,disc}\) | WQv held in restored soil from roofs directed onto it ([disconnection](#soil-storage-routed)), only when the layout meets the limits | 6,531 cf |
| \(V_{kept}\) | volume kept by practices that soak in or reuse water (the two bioretention cells) | 5,833 cf |

The tree and soil storage terms are *proposed* (lead, 2026-12-15) and can be turned off on the Assumptions tab
("Channel protection: count tree and disconnection storage"). The soil storage is computed for the
{{ v('wq_rainfall_in') }} water quality storm, so counting it in the larger 1-year storm is conservative. For the example
the remaining volume is 49,389 − 21,620 − 493 − 6,531 − 5,833 = 14,912 cf (21,937 cf with the switch off). The same
remaining volume is used in the needs list and the city check.

**Peak flows and detention:** for the 2- to 10-year and 25- to 100-year storms (governing storm of each group, each
outlet): allowable release, detention required before site design, reduced by site design and practices, remaining,
and the basin result. For the example: 56,700 − 28,900 = 27,800 cf and 78,600 − 24,100 = 54,500 cf. The
overflow line gives the 100- and 500-year peaks.

The spreadsheet lists the same lines; the earlier status table ("Where this design stands", below) stays in the
spreadsheet and in the saved design file.

## Review summary and checklist { #review-summary }

**Project information** (step 1, optional, collapsed): location or parcel, applicant, engineer and stage (concept,
preliminary or final plan). Shown at the top of the printed report and the spreadsheet. Nothing leaves the browser.

**Where this design stands** (spreadsheet and design file; on screen and in the report it is replaced by the
[requirement summaries](#requirement-summaries)): the manual's Unified Sizing Criteria.

| Criterion | This design | Status |
| --- | --- | --- |
| Recharge volume (Rev) | Rev kept by site design and practices | Meets, or short by the Rev still to keep |
| Water quality volume (WQv) | WQv treated or held | Meets, or short by the WQv still to treat |
| Channel protection (CPv) | 1-year runoff left after infiltration, at outlets with developed land | Meets, or extended detention for that volume |
| Overbank flood (Qp), 2- to 10-year | Peaks against the allowable release | Meets, or the largest detention estimate for those storms at each outlet, summed; the required part when some rates are strongly recommended |
| Extreme flood (Qf), 25- to 100-year | Same, for those storms | Same |
| Overflow and the 500-year check | 100-year peak at each outlet | Show the overflow route on the plans |

With a city chosen, the city's table follows. The report then gives the outlet tables, what the design still needs,
and **values changed from the defaults** (methods and assumed values), so a reviewer checks those first.

### Construction and long-term checklist { #checklist }

The calculator is a planning step, so the checklist opens with the planning estimates to check against the final
plans before final design and approval (lead, 2026-12-21): the impervious area, the roof area, drainage areas, soils
and flow paths, and the practice and detention sizes, with the design rerun on the measured values. The list of what
the design still needs ends with the same reminder. Then comes one row for each credit the design claims, with what
to check before and during construction, at completion and after completion; a credit not claimed adds no row. The
conveyance, overflow and flood safety rows close the list. Shown collapsed in step 6 and in full in the report and the
spreadsheet.

| Credit claimed | Checks (summary) |
| --- | --- |
| Soil quality restoration | Topsoil management plan and the method's step; topsoil depth, compaction and organic matter checked before seeding, as agreed with the jurisdiction (preserved areas under Methods 1 and 2: kept intact); lots built later checked too |
| Natural areas kept | Fenced before grading; protection recorded; management plan (timber stand improvement when claimed) |
| Converted to native prairie | Seed mix on plans; cover established by the third season; not converted back to turf |
| Disconnection | Downspouts and grading on lot plans; downspouts onto restored lawn; not reconnected |
| Trees | Landscape plan; planted as shown; survival and replacement (time frame: committee item) |
| Each practice type | Protected during construction; as-built volume and drawdown; maintenance agreement. Rain barrels: slow drain; owner upkeep (committee item) |
| Detention | Outlet as designed; as-built storage and spillway; sediment and outlet upkeep |

See also [What the city needs after construction](../plans/stormwater-management-plan.md#what-the-city-needs-after-construction).

**Water quality by another model** (optional, step 6): for cities that accept a pollutant model such as
WinSLAMM. The model and result are added as a line to the summary and the report; the volumes are still shown.

## Recharge and water quality volumes { #recharge-and-water-quality-volumes }

### Effective impervious area { #effective-impervious }

[Water quality volume](../hydrology/water-quality-volume.md#calculating-the-wqv), 3.01. Developed open space (lawn) without at least {{ v('sqr_min_depth_in') }} of restored soil counts as
{{ v('unrestored_open_space_impervious_pct') }} impervious. Natural cover and restored lawn count as pervious.
The {{ v('unrestored_open_space_impervious_pct') }} rule is from ISWMM 3.01 (2019) and the IDALS design checklists
([design values register](../reference/design-values.md)): open space with compacted soil, or too little organic
matter to grow good vegetation without heavy watering, makes runoff even in small storms. The manual sets one
share for all such lawn; it does not vary with soil group or how badly the soil is compacted.

\[ I = \frac{100 \times \big(A_{imp} + \tfrac{ {{ v('unrestored_open_space_impervious_pct', 'value') }} }{100}\, A_{unrestored}\big)}{A} \qquad R_v = {{ v('rv_intercept', 'value') }} + {{ v('rv_slope', 'value') }}\, I \]

**Water quality volume:**

\[ WQv\ (\text{cf}) = R_v \times P_{WQ}\ (\text{in}) \times A\ (\text{ac}) \times 3{,}630\ \tfrac{\text{cf}}{\text{ac·in}} \qquad P_{WQ} = {{ v('wq_rainfall_in', 'value') }} \text{ in} \]

**Recharge volume (default: ISWMM 3.01,
[Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md#recharge-volume-rev-runoff-reduction)):**

\[ Rev\ (\text{cf}) = {{ v('rev_impervious_factor', 'value') }} \times \frac{I\ (\%)}{100} \times A\ (\text{ac}) \times 43{,}560\ \tfrac{\text{sf}}{\text{ac}} \times \frac{d\ (\text{in})}{12\ \text{in/ft}} \]

with \(d\) = {{ v('rev_depth_in') }} (manual default) or {{ v('usc_rev_local_depth_in') }} (local option on the
Advanced tab).
<!-- Rev-meets-WQv rule off for now (lead, 2026-12-21): If the volume kept on site (soaked in or reused) is at least the Rev, the WQv for that area is met. -->

| Method (Advanced tab) | Recharge | Retention target |
| --- | --- | --- |
| Default: ISWMM 3.01 | Rev as above | Rev |
| Alternative: calculator's original method | \(R_v \times 0.5 \text{ in} \times A\ (\text{ac}) \times 3{,}630\ \tfrac{\text{cf}}{\text{ac·in}}\) | runoff reduction volume RRv \(= R_v \times 1.0 \text{ in} \times A\ (\text{ac}) \times 3{,}630\ \tfrac{\text{cf}}{\text{ac·in}}\) |

Example (10-acre):

| | Before site design | This design |
| --- | --: | --: |
| Effective impervious | \(3.57 + 0.5 \times 6.43 = 6.79\) ac, 67.9% | \(3.57 + 0.5 \times 0.93 = 4.04\) ac, 40.4% |
| \(R_v\) | 0.661 | 0.413 |
| WQv | \(0.661 \times 1.25\ \text{in} \times 10\ \text{ac} \times 3{,}630\ \tfrac{\text{cf}}{\text{ac·in}} = 29{,}981\) cf | 18,751 cf |
| Rev | \(0.95 \times 0.679 \times 10\ \text{ac} \times 43{,}560\ \tfrac{\text{sf}}{\text{ac}} \times \tfrac{1\ \text{in}}{12\ \text{in/ft}} = 23{,}402\) cf | 13,918 cf |

Unrestored lawn: all 6.43 ac before site design (the woods and the prairie area graded to lawn), 0.93 ac in this design.

**Water quality peak flow** (Results tab;
[Adjusted curve number](../hydrology/water-quality-volume.md#adjusted-curve-number-and-wqv-peak-flow)). The
calculator back-calculates a CN from the WQv runoff depth \(Q_a = P_{WQ} \times R_v\) (Pitt, 1994):

\[ CN_{adj} = \frac{1000}{10 + 5P + 10Q_a - 10\sqrt{Q_a^2 + 1.25\, Q_a P}} \]

and runs the unit hydrograph above with that CN, the scenario Tc and the {{ v('wq_rainfall_in') }} storm. It is a
gross value (no credits). This design: \(Q_a = 0.439\) in, \(CN_{adj} = 88.8\), peak 5.2 cfs.

!!! caution "Caution: recharge and water quality volumes"

    - The Rev factor and depths are under committee review ([C-008](../reference/contradictions.md#c-008)).
    - Use care: counting unrestored lawn as {{ v('unrestored_open_space_impervious_pct') }} impervious is a manual
      rule, not a measurement, and it makes most of the gap between before site design and this design. The value is on
      the Assumptions tab ("Water Quality").
    - The manual runs the adjusted CN with the TR-55 peak discharge method. The calculator uses the unit hydrograph
      and the storm shape chosen, which can give a somewhat different peak.

### Restoration method and steps { #sqr-method }

Step 3 first asks which restoration method the plans use, from
[Table 3.7.1-1](../site-design/soil-quality-restoration.md#table-3-7-1-1) (7.03): Method 1 (preserve a
healthy profile), 2 (preserve permeable soil), 3 (till compacted topsoil), 4 (strip, stockpile and respread), 5
(respread plus tillage), 6 (topsoil and compost blend) or 7 (engineered profile). Method 8 is for existing lawns on
built sites, so it is not offered.

The restored profile (topsoil plus tillage depth) is taken as {{ v('sqr_target_depth_in') }} or more, the goal of every
method; there is no depth box (lead, 2026-12-18). Where {{ v('sqr_target_depth_in') }} cannot be reached on a site, the
restoration is agreed on with the jurisdiction.

For this credit the plans follow the manual's method and [specifications](../plans/specifications.md) (7.03). Five
boxes list the steps the plans include:

1. the method's own step (for Method 4: topsoil stripped before grading, stockpiled with erosion controls, and
   respread after all grading and trenching, and tilled as needed to an {{ v('sqr_target_depth_in') }} profile);
2. a soil management plan showing the restored areas, method, topsoil depth and any compost;
3. soil work done when the soil is not wet or frozen, and restored areas kept free of traffic and stockpiles;
4. topsoil depth, compaction and organic matter checked on the restored areas before seeding
   ([verification](../site-design/soil-quality-restoration.md#verification));
5. restoration requirements and checks agreed on with the jurisdiction.

Methods 1 and 2 keep soil that is not disturbed, so boxes 3 and 4 are not shown for them.

Restored lawn is counted (as pervious, with its curve number and soil storage) once a method is chosen and its boxes
are ticked (*proposed*). Until then step 3 says so and the lawn counts as unrestored. The method and the confirmation
are listed in the report, the spreadsheet and the checklist. A design file saved before the method choice existed
opens as Method 4 with the boxes ticked if it restores lawn.

## Soil storage credit { #soil-storage-credit }

Restored topsoil holds water. The first {{ v('wq_rainfall_in') }} is used by rain falling on it; storage beyond that
can hold runoff from roofs and pavement that sheet-flows across it
([7.03 Part G](../site-design/soil-quality-restoration.md#soil-storage-credit-for-adjacent-impervious-area)).

\[ S_{soil} = \frac{S_8}{8} \times d \qquad E = \max(0,\ S_{soil} - {{ v('wq_rainfall_in', 'value') }}) \]

\[ A_{imp,max}\ (\text{sf}) = A_{restored}\ (\text{sf}) \times \frac{E\ (\text{in})}{ {{ v('sqr_adjacent_divisor_in', 'value') }}\ \text{in} } \qquad V_{soil}\ (\text{cf}) = A_{restored}\ (\text{sf}) \times \frac{E\ (\text{in})}{12\ \text{in/ft}} \]

| Variable | Meaning | Units |
| --- | --- | --- |
| \(S_8\) | storage of an 8 in profile as printed in 7.03 Table C5-S6-6 (for silt loam; for silty clay loam, or a per-inch value changed on the Assumptions tab, \(S_8 = 8c\)) | in |
| \(c\) | storage per inch of soil, by texture and organic matter (table below) | in/in |
| \(d\) | restoration depth: 4 in for "4 to 8 in", 8 in for "8 in or more" | in |
| \(E\) | excess storage | in |
| \(A_{restored}\) | restored lawn that receives the runoff | sf |
| {{ v('sqr_adjacent_divisor_in') }} | runoff from impervious surface in the WQv storm (\(0.95 \times 1.25\)) | in |

Storage per inch (silt loam, 7.03 Table C5-S6-6; the Assumptions tab also offers silty clay loam):

| Organic matter | 1% | 2% | 3% | 4% | 5% | 6% | 7% | 8% |
| --- | --: | --: | --: | --: | --: | --: | --: | --: |
| Silt loam (in/in) | {{ v('sqr_avail_water_1pct_in_per_in', 'value') }} | 0.17 | 0.20 | 0.24 | 0.28 | 0.31 | 0.35 | {{ v('sqr_avail_water_8pct_in_per_in', 'value') }} |
| Silty clay loam (in/in) | 0.09 | 0.12 | 0.15 | 0.18 | 0.20 | 0.23 | 0.26 | 0.287 |

A 4 in depth never has excess storage, so it earns no soil storage credit (it still makes lawn count as pervious).

**Soil storage method (Advanced tab).**

| Default: routed ([disconnection](../site-design/disconnection.md#what-it-earns), *proposed*) | Alternative: all surplus storage (ISWEP calculator) |
| --- | --- |
| Excess storage counts only for roofs and pavement entered as disconnected onto it, up to the WQv of that area (see [Disconnection](#disconnection)) | Excess storage in every restored area counts, as if roofs drained onto all of it: \(V = E \times A_{restored,pervious} \times 3{,}630\) (ac) |

### Rain on the soil and runoff routed to it { #soil-storage-routed }

Restored soil is credited in two separate ways.

1. **Rain that falls on the restored soil.** This is credited under either method. Restored lawn counts as pervious
   for the WQv and Rev instead of {{ v('unrestored_open_space_impervious_pct') }} impervious
   ([effective impervious area](#effective-impervious)), and its curve number drops for the larger storms
   ([soil restoration curve number](#restoration-cn)). The first {{ v('wq_rainfall_in') }} of the soil's storage is
   set aside for this rain, so it is not counted twice.
2. **Storage beyond that first {{ v('wq_rainfall_in') }}.** This spare storage can only hold water that comes from
   somewhere else. By default (routed) it is credited only for roofs and pavement entered as draining across the
   restored soil, up to the WQv of those surfaces. Spare storage in a lawn that no roof or pavement drains to does not
   reduce runoff from other parts of the site. The alternative (all surplus storage, the ISWEP calculator's method)
   credits all spare storage, as if every restored area received runoff.

Example (hand): 0.5 ac (21,780 sf) of lawn restored with 8 in of silt loam at 5% organic matter, which stores 2.22 in.

- Rain on the lawn: the {{ v('wq_rainfall_in') }} that falls on it fits in the soil. The lawn counts as 0% impervious
  instead of {{ v('unrestored_open_space_impervious_pct') }}, so its WQv drops from
  \(0.50 \times 1.25\ \text{in} / 12\ \text{in/ft} \times 21{,}780\ \text{sf} = 1{,}134\) cf to \(0.05 \times 1.25\ \text{in} / 12\ \text{in/ft} \times 21{,}780\ \text{sf} = 113\) cf. Its open
  space curve number (HSG B) drops from {{ v('sqr_cn_poor_hsg_b', 'value') }} to
  {{ v('sqr_cn_good_hsg_b', 'value') }}. Both methods give this.
- Spare storage: \(2.22 - 1.25 = 0.97\) in, or \(21{,}780\ \text{sf} \times 0.97\ \text{in} / 12\ \text{in/ft} = 1{,}761\) cf. That is enough for the WQv
  of \(21{,}780\ \text{sf} \times 0.97\ \text{in} / 1.1875\ \text{in} = 17{,}791\) sf of roofs and pavement.
- Routed (default): 10,000 sf of roof drains across the lawn. Roof WQv \(= 0.95 \times 1.25\ \text{in} \times 10{,}000\ \text{sf} / 12\ \text{in/ft} =
  990\) cf, less than 1,761 cf, so the credit is 990 cf. With no roof or pavement routed to the lawn, the credit for
  spare storage is 0 cf.
- All surplus storage: the credit is 1,761 cf whether or not any runoff reaches the lawn.

Example (10-acre): \(S_{soil} = 2.22\) in (8 in at 5%, [Table 3.7.1-2](../site-design/soil-quality-restoration.md#table-3-7-1-2)); \(E = 0.97\) in; the 1.855 ac receiving lawn can take
\(80{,}804\ \text{sf} \times 0.97\ \text{in} / 1.1875\ \text{in} = 66{,}004\) sf of roof and holds \(80{,}804\ \text{sf} \times 0.97\ \text{in} / 12\ \text{in/ft} = 6{,}532\) cf.

### How the restored soil credits fit together { #soil-credits-by-storm }

Restored soil earns credit in three ways. Each storm uses only one method, so nothing is counted twice.

| Storm | Method the calculator uses | Restored soil credit |
| --- | --- | --- |
| Water quality storm ({{ v('wq_rainfall_in') }}) | Rv and effective impervious area | Restored lawn counts as pervious instead of {{ v('unrestored_open_space_impervious_pct') }} impervious ([effective impervious area](#effective-impervious)); spare storage holds runoff from disconnected roofs and pavement ([soil storage credit](#soil-storage-credit)) |
| 1- to 100-year storms (runoff, peaks, detention) | Curve number | Lower curve number for the restored lawn ([soil restoration curve number](#restoration-cn)) |

The {{ v('wq_rainfall_in') }} set aside for rain on the lawn itself applies only in the water quality storm. In larger
storms the soil's benefit for its own rain is in its lower curve number. The spare storage that could hold roof runoff
is not carried into larger storms.

The two methods give different amounts of credit for the same rain. For {{ v('wq_rainfall_in') }} of rain on HSG B lawn:

| | Effective impervious rule (WQv) | Curve number |
| --- | --- | --- |
| Lawn, no restoration | counts as {{ v('unrestored_open_space_impervious_pct') }} impervious: \(R_v = 0.50\), runoff \(0.50 \times 1.25\ \text{in} = 0.63\) in | CN 79: runoff 0.15 in |
| Lawn, restored 8 in or more | pervious: \(R_v = 0.05\), runoff 0.06 in | CN 61: runoff 0 in (rain is less than \(I_a = 1.28\) in) |

So in the water quality storm, restoration earns about four times more credit than the curve number alone would give.
The effective impervious rule is the manual's (3.01), not a measurement.

Not credited:

- **Larger storms, roof runoff onto restored lawn.** Neither the TR-55 Figure 2-4 adjustment for impervious area that
  drains onto pervious ground ([disconnection](../site-design/disconnection.md#curve-number-for-larger-storms)) nor
  the spare storage is applied in the 1- to 100-year storms.
- **Depth and organic matter beyond 8 in.** The curve number is "open space, good" whatever the depth or organic
  matter. Deeper or richer topsoil earns more soil storage credit in the water quality storm only.

The project lead chose to keep this setup (2026-12-14). It is conservative for detention sizing and still gives credit
in larger storms through the lower curve number. Whether to add large-storm credit for roof runoff onto restored lawn
is listed on [Items for committee review](../review/committee-review.md).

!!! note "Soil storage: profile totals from the manual"

    The calculator uses the profile totals in
    [Table 3.7.1-2](../site-design/soil-quality-restoration.md#table-3-7-1-2) of Soil quality restoration
    (7.03 Table C5-S6-6), which come from unrounded per-inch values: 8 in of silt loam at 5% organic matter stores
    2.22 in, not \(0.28 \times 8 = 2.24\) in. The soil storage credit, the disconnection capacity and the step 3 text all
    use it.

!!! caution "Use care: soil texture and organic matter"

    Storage per inch assumes silt loam. Organic matter (4% by default) is an assumed value with no Iowa data; each 1%
    changes the storage by about 0.03 to 0.04 in per inch. Test the topsoil after placement and enter the measured
    organic matter and texture on the Assumptions tab.

## Disconnection { #disconnection }

Roofs disconnected onto restored lawn (*proposed*,
[Impervious area disconnection](../site-design/disconnection.md#what-it-earns)) are credited with the soil storage of
the receiving lawn, only when "the layout meets the limits" is ticked:

\[ WQv_{disc}\ (\text{cf}) = 0.95 \times 1.25\ \text{in} \times A_{disc}\ (\text{sf}) \times \frac{1}{12\ \text{in/ft}} \qquad Rev_{disc}\ (\text{cf}) = 0.95 \times d\ (\text{in}) \times A_{disc}\ (\text{sf}) \times \frac{1}{12\ \text{in/ft}} \]

\[ WQv_{held} = \min(WQv_{disc},\ V_{soil}) \qquad Rev_{held} = \min(WQv_{held},\ Rev_{disc}) \]

with \(A_{disc}\) in sf. Disconnected roofs cannot be more than the area's roofs. The calculator credits roofs only
(lead, 2026-12-16): driveways, walks, parking and streets are not counted as disconnected. Driveways stay in the
WQv as pavement; they are not added to the street drainage.

Limits shown in step 4 (all *proposed*): receiving slope {{ v('sqr_adjacent_max_slope_pct') }} or less; no more than
{{ v('sd_disc_roof_max_sf_per_downspout') }} of roof per downspout, released at least
{{ v('sd_disc_foundation_offset_ft') }} from the foundation, with at least {{ v('sd_disc_min_flow_length_ft') }} of
pervious flow path. The calculator does not check them; the user ticks the box.

Example (10-acre): 66,000 sf of roofs (all downspouts) onto 1.855 ac.
\(WQv_{disc} = 0.95 \times 1.25\ \text{in} \times 66{,}000\ \text{sf} / 12\ \text{in/ft} = 6{,}531\) cf, no more than the 6,532 cf the lawn holds, so all
of it is held. \(Rev_{held} = 0.95 \times 1\ \text{in} \times 66{,}000\ \text{sf} / 12\ \text{in/ft} = 5{,}225\) cf. With the 493 cf tree credit, WQv left for
practices: \(18{,}751 - 6{,}531 - 493 \approx 11{,}726\) cf. Rev left: \(13{,}918 - 5{,}225 - 493 = 8{,}200\) cf.

### Walk-through estimate { #disconnection-estimate }

"Help me calculate this" in step 4.

\[ A_{roof} = N \times R \times \frac{p}{100} \qquad N_{ds} = N \times n_{ds} \times \frac{p}{100} \]

with \(N\) buildings (filled from the lots in step 1), \(R\) roof area per building, \(p\) share of downspouts to
lawn and \(n_{ds}\) downspouts per building. The receiving lawn has two options:

- **Calculated to hold the runoff (the default;** lead 2026-12-18): each downspout gets the restored lawn
  whose spare storage holds the WQv of its roof, and a box confirms the layout has it, with at least
  {{ v('sd_disc_min_flow_length_ft') }} of flow path:

  \[ A_{receiving} = N_{ds} \times \frac{R}{n_{ds}} \times \frac{0.95 \times 1.25\ \text{in}}{E} \]

  with \(E\) the spare storage of the restored soil (0.97 in for 8 in at 5% organic matter).
- **Measured on the grading plan:** \(A_{receiving} = L_{path} \times w \times N_{ds}\), with \(L_{path}\) the flow path from
  the splash block downhill to where the water reaches a swale, inlet, pavement or the lot line, and \(w\) the spread
  width (10 ft below a splash block by default, or the length of a level spreader).

The receiving area is capped at the restored lawn. Example (hand, matches a Validation test, measured): 20 houses
× 2,200 sf × 50% = 22,000 sf of roof; 20 × 4 × 50% = 40 downspouts; 25 ft × 10 ft × 40 = 10,000 sf of receiving
lawn. 10-acre example (calculated): 30 lots × 2,200 sf × 100% = 66,000 sf; 550 sf of roof per downspout needs
\(550 \times 0.95 \times 1.25 / 0.97 = 673\) sf; 120 downspouts × 673 sf = 80,799 sf = 1.855 ac.

!!! caution "Use care: disconnection"

    The credit and its limits are proposed. The calculator does not check slope, flow path or downspout spacing; it
    trusts the box. Roof area, downspouts, share to lawn, spread width and flow path start from assumed values with no
    Iowa data. Measure them from the grading plan (Assumptions tab, "Assumed values").

## Trees { #trees }

**Default: canopy interception** (IDALS; 7.04 appendix A;
[Tree canopy interception credit](../filtration/planters-tree-trenches.md#tree-canopy-interception-credit)):

\[ V_{tree}\ (\text{cf}) = \frac{I_c\ (\text{in})}{12\ \text{in/ft}} \times A_{canopy}\ (\text{sf}) \]

| Variable | Value |
| --- | --- |
| \(I_c\), deciduous | {{ v('tree_ic_deciduous_in') }} |
| \(I_c\), conifer | {{ v('tree_ic_conifer_in') }} |
| \(A_{canopy}\) at maturity | small {{ v('tree_canopy_small_sf') }}, medium {{ v('rp_tree_canopy_medium_sf') }}, medium-large {{ v('rp_tree_canopy_mlarge_sf') }}, large {{ v('tree_canopy_large_sf') }} |

The calculator credits planted trees anywhere on the site (lead, 2026-12-18; C-152). 7.04 limits its credit to trees
within {{ v('tree_credit_max_distance_ft') }} of roofs or pavement; give each tree enough soil volume either way.

**Alternative: flat credit per tree** (ISWEP calculator, *proposed*): {{ v('sd_tree_flat_deciduous_cf') }} per new
deciduous tree and {{ v('sd_tree_flat_evergreen_cf') }} per new evergreen, any size, anywhere on the site.

**Preserved trees** (both methods, *proposed*): {{ v('sd_tree_flat_preserved_cf') }} per tree outside the kept
woods.

The tree credit counts toward the WQv and the Rev, and is subtracted from the detention storage estimate in the 2- to
50-year storms only ([detention](#detention)).

Example (hand): 10 medium deciduous trees and 4 medium conifers, plus 6 preserved trees. Canopy method:
\(10 \times 0.14/12 \times 490 + 4 \times 0.40/12 \times 490 = 57.2 + 65.3 = 122.5\) cf, plus \(6 \times 20 = 120\)
cf = 243 cf. Flat method: \(10 \times 10 + 4 \times 20 + 120 = 300\) cf. 10-acre example (canopy method): 30
medium-large deciduous \(30 \times 0.14/12 \times 600 = 210\) cf, 10 medium evergreens 163 cf, 6 kept trees 120 cf;
493 cf.

!!! caution "Caution: trees"

    [Tree planting and preservation](../site-design/trees.md#preserved-trees) offers two options for preserved
    trees (flat, or the canopy method with the measured crown). The calculator uses the flat value under both tree
    methods.

    Use care: the calculator does not check soil volume. Count only trees with enough soil, and use the mature canopy
    of the species planted.

## Rainwater reuse { #rainwater-reuse }

The calculator does not credit rainwater tanks or cisterns (lead, 2026-12-14). Rain barrels with a slow drain are an
optional [lot practice](#lot-practices). How the manual credits reuse is a major open item for the committee
([C-065](../reference/contradictions.md#c-065); see
[Rainwater harvesting](../reuse/rainwater-harvesting.md#credit-toward-the-unified-sizing-criteria)).

## Practices accounting { #practices }

Each practice row has a type, the whole area draining to it (including areas that pass through upstream practices),
the impervious share of that area, the volume it provides below its overflow, whether it keeps the water (soaks in or
reuses it) and which practice it drains to. Practices are taken upstream first. For each practice \(i\):

\[ WQv_i\ (\text{cf}) = R_v(I_i) \times {{ v('wq_rainfall_in', 'value') }} \times A_i\ (\text{ac}) \times 3{,}630\ \tfrac{\text{cf}}{\text{ac·in}} \qquad \text{remaining}_i = WQv_i - \text{treated upstream} \]

\[ \text{credit}_i = \min(V_i,\ \text{remaining}_i) \qquad \text{pretreatment: credit}_i \le \tfrac{ {{ v('pretreat_credit_cap_pct_wqv', 'value') }} }{100}\, WQv_i \]

- <span id="retains-volume"></span>**Retains volume?** Yes when the water soaks into the ground (no underdrain) or is reused. No when an underdrain
  or outlet releases the treated water (filter and discharge). Only a Yes practice counts toward the Rev, and in the
  [city check](#city-check) only Yes practices count as infiltration.
- **Stone below a raised underdrain** ([internal water storage](../filtration/bioretention.md#6-bioretention-cell-design-option-internal-water-storage)):
  this storage soaks in only if the native soil below drains it, as shown by infiltration tests
  ([site evaluation](../infiltration/site-evaluation.md)), and the practice is not lined. Count only the storage
  below the underdrain outlet as Yes, entered as its own row (same drainage area, set to drain to the main row),
  and only where the tests show the soil drains it within the practice's drawdown time. Otherwise it is No. The
  volume above the outlet stays in the main row as No.
- A practice that keeps water adds \(\min(V_i, \text{remaining}_i)\) to the volume kept toward the Rev.
<!-- Rev-meets-WQv rule off for now (lead, 2026-12-21):
- If a practice that keeps water (with what is kept upstream) holds the full Rev of its area
  (0.95 × I/100 × A × 43,560 × d / 12), its credit is the whole remaining WQv.
-->
- A practice that treats less than {{ v('treatment_min_pct_wqv') }} of its WQv gets a note. It is still credited.
- <span id="pretreatment-cap"></span>**Pretreatment** practices (forebays, filter strips, grass channels and similar):
  credit no more than the cap above. Cap: 5.01 ([Pretreatment](../pretreatment/index.md#how-credit-works)); sections disagree
  ([C-060](../reference/contradictions.md#c-060)).
- <span id="wet-pond-credit"></span>**Wet ponds and constructed wetlands.** The volume entered is the permanent pool. The pool must be at least
  {{ v('pond_pool_wqv_multiple', 'value') }} × the WQv it treats ([Wet ponds](../detention/wet-ponds.md); register
  `pond_pool_wqv_multiple`), so \(V_i\) above is the pool ÷ {{ v('pond_pool_wqv_multiple', 'value') }}. The pool
  treats by displacement and settling: each storm pushes out water that has already settled. It is not empty
  storage, so a wet pond never counts toward the Rev. A constructed wetland's pool needs only
  {{ v('wetland_pool_wqv_multiple', 'value') }} × WQv, so its pool counts in full. Before 2026-12-15 the calculator
  credited a wet pond's pool in full.

### Whole site { #whole-site }


\[ WQv_{soil+trees} = \min(V_{soil} + V_{trees},\ WQv) \qquad WQv_{practices} = \min\big(\textstyle\sum \text{credit}_i,\ WQv - WQv_{soil+trees}\big) \]

\[ \text{kept} = Rev_{held} + V_{trees} + \textstyle\sum \text{kept}_i \qquad \text{if kept} \ge Rev:\ \text{WQv met} \]

The WQv still to treat is what is left after soil, trees and practices.

Example (hand, matches Validation tests): 1 ac of parking (100% impervious), WQv \(= 0.95 \times 1.25\ \text{in} \times 1\ \text{ac} \times 3{,}630\ \tfrac{\text{cf}}{\text{ac·in}}
= 4{,}311\) cf, Rev \(= 0.95 \times 1\ \text{in} \times 43{,}560\ \text{sf} / 12\ \text{in/ft} = 3{,}449\) cf. A forebay (600 cf) drains to bioretention
(3,000 cf, does not keep water). Forebay credit \(= \min(600, 0.10 \times 4{,}311) = 431\) cf. Bioretention
credit \(= \min(3{,}000, 4{,}311 - 431) = 3{,}000\) cf (70% of its WQv). Still to treat: 880 cf.
<!-- Rev-meets-WQv rule off for now (lead, 2026-12-21): If the cell infiltrates 3,500 cf instead, it keeps more than the 3,449 cf Rev, so the WQv is met. -->

### Practices the developer builds on lots { #lot-practices }

<div class="cr" markdown>

**Proposed credit for committee review** (lead, 2026-12-11). Step 5 has a collapsed box, "Practices the developer
builds on lots (optional)". It takes the number of lots (filled from step 1 for residential lots) and, per lot, rain
barrels (number and gallons each) with the roof area draining to them and whether they have a slow drain, a
permeable patio or walk area, and the roof area to a rain garden. Rain gardens are listed last: developers rarely
build them, and owners usually add them after the lots are sold (lead, 2026-12-11). "Add these as practice rows"
adds ordinary rows to the Practices table, all set to retain volume, with \(n\) lots:

| Practice | Area draining to it | Impervious | Volume |
| --- | --- | --- | --- |
| Rain barrels (slow drain only) | \(n \times\) roof area to the barrels | 100% | \(\min(n \times \text{barrels} \times \text{gal} \div 7.48\ \text{gal/cf} \times c_b,\ WQv)\) |
| Permeable pavement | \(n \times\) patio area | 100% | WQv of that area |
| Rain garden | \(n \times\) roof area | 100% | WQv of that area |

**Rain barrels.** A barrel is credited only if it has a slow drain: a small always-open outlet or drip line that
empties it onto lawn or a planting bed between storms. Without one, no row is added, and the box says why. With one,
the credit \(c_b\) is 50% of the barrel volume (assumed value
`CONFIG.lotPractices.barrelCreditPct`, editable on the Assumptions tab and listed in the report), still capped at the
WQv of the roof the barrels drain. Reasons: barrels are often full or disconnected when it rains; manuals differ, and
some give no credit; a slow drain keeps space free for the next storm; 50% allows for barrels that are full or
removed.

**Roof area budget.** The box shows the roofs from step 1, less the roofs disconnected in step 4, less the roofs entered for barrels and rain gardens, and updates as you type. If the roofs entered are
more than the roof area left after step 4, the button is disabled with the reason and no rows are added. If step 4
disconnection is raised after the rows exist so that the roofs no longer fit, a warning shows in step 5, the summary
and the report. The same roof is never counted twice.

Example (Validation tests, 10-acre example with half the downspouts disconnected): 30 lots × 2,200 sf = 66,000 sf of
roofs, less 33,000 sf disconnected,
leaves 33,000 sf. Per lot, two 55-gallon barrels with a slow drain on 500 sf of roof:
\(30 \times 2 \times 55 / 7.48 \times 0.50 = 221\) cf (below the 1,484 cf WQv of 15,000 sf of roof). 400 sf of roof
to a rain garden: 0.2755 ac, volume \(0.95 \times 1.25 \times 0.2755 \times 3{,}630 = 1{,}188\) cf. Roof left:
\(33{,}000 - 15{,}000 - 12{,}000 = 6{,}000\) sf. With 700 sf to the rain garden (15,000 + 21,000 = 36,000 sf in all)
the button is disabled.

Open for the committee: homeowner upkeep is not assured once lots are sold, and whether rain barrels earn any credit.
See [Committee review](../review/committee-review.md).

</div>

### WQv by source { #wqv-by-source }

Step 5, an estimate. Because \(R_v = a + bI\), the WQv splits into a part for each impervious
source and a part for the rest:

\[ WQv_{source} = WQv \times \frac{100\, b\, A_{source}}{a A + 100\, b\, A_{eff}} \]

where \(A_{eff}\) is the effective impervious area (ac); lawn and other pervious ground get the remainder. Sources:
roofs (connected, disconnected), streets, drives, walks and parking, and impervious area not split by type.
10-acre example: \(a A + 100 b A_{eff} = 0.5 + 0.9 \times 4.04 = 4.13\); streets
\(18{,}751 \times 0.9 \times 1.13 / 4.13 = 4{,}606\) cf; disconnected roofs 6,187 cf (no roofs stay connected); drives,
walks and parking 3,793 cf; lawn and other pervious ground 4,164 cf.

### Street runoff { #street-runoff }

Step 5. "Add a practice for the street right-of-way" adds a practice row: area = street right-of-way, impervious
share = paved street ÷ right-of-way (60% with the defaults), volume = the WQv of that area, type bioretention (changed
in the row).
Driveways are not included (lead, 2026-12-16). 10-acre example: 1.88 ac at 60%, \(R_v = 0.59\),
\(0.59 \times 1.25 \times 1.88 \times 3{,}630 = 5{,}033\) cf.

!!! caution "Caution: minimum treatment"

    [Credits for site design](../hydrology/credits.md) states that a practice must treat at least
    {{ v('treatment_min_pct_wqv') }} of its WQv to earn any credit. The calculator still credits it and shows a note,
    because the rule is under review ([C-062](../reference/contradictions.md#c-062)).

!!! caution "Use care: practices and WQv by source"

    - The pretreatment cap ([C-060](../reference/contradictions.md#c-060)) and the minimum treatment rule are open.
      Check the rule the local reviewer applies (Methods card on the Advanced tab).
    - The WQv by source is a proportional split, not a separate runoff calculation for each surface, and the street
      share depends on the assumed right-of-way and paved shares. Use it to plan where practices go, not to size
      them.

## Pollutant loads { #pollutant-loads }

Annual loads of total suspended solids (TSS), total phosphorus (TP) and total nitrogen (TN), for comparing scenarios.
The calculator uses the Simple Method (Schueler, 1987) with a runoff ratio from each scenario's own 1-year CN runoff,
so cover, soil restoration and trees change the result:

\[ R_v = \frac{Q_{1yr} - V_{trees}\ (\text{cf}) / (3{,}630\ \tfrac{\text{cf}}{\text{ac·in}} \times A\ (\text{ac}))}{P_{1yr}\ (\text{in})} \qquad L\ (\text{lb/yr}) = 0.2266 \times P_{annual} \times P_j \times R_v \times C \times A \]

| Variable | Meaning | Default |
| --- | --- | --- |
| \(P_{annual}\) | annual rainfall | 35.0 in (central Iowa, approximate) |
| \(P_j\) | share of storms that make runoff | 0.9 |
| \(C\) | event mean concentration | TSS 80 mg/L, TP 0.26 mg/L, TN 2.00 mg/L |
| 0.2266 | unit conversion: 1 in of runoff over 1 ac at 1 mg/L carries 0.2266 lb (3,630 cf × 28.32 L/cf ÷ 453,592 mg/lb) | lb/(in·ac·mg/L) |

Example (this design): \(R_v = (0.695 - 493/36{,}300) / 2.66 = 0.256\); TSS \(= 0.2266 \times 35 \times 0.9 \times
0.256 \times 80 \times 10 = 1{,}463\) lb/yr. Existing 1,735 lb/yr; before site design 2,715 lb/yr. TP: 5.6, 8.8 and
4.8 lb/yr.

!!! caution "Caution: pollutant loads"

    - The textbook Simple Method uses \(R_v = 0.05 + 0.009 I\). The calculator's runoff-based \(R_v\) is an ISWEP
      calculator method; the textbook version is kept only for the Validation tests.
    - The concentrations are typical mixed urban values with no Iowa data behind them yet.

## Assumptions { #assumptions }

Every assumed value and default, where it is set, where it comes from, and its status. Assumed values have no Iowa
data behind them yet: each is a starting value set by engineering judgment for committee review, and the Source column
gives the reasoning. Replace them with the numbers from the plans. "Manual value" means it is in the
[design values register](../reference/design-values.md) and loads into the calculator from there. Assumptions tab
groups are in quotes.

| Value | Default | Where in the tool | Source | Status |
| --- | --- | --- | --- | --- |
| Water quality storm | {{ v('wq_rainfall_in') }} | "Unified Sizing & Topsoil (ISWMM)" | 3.01; 1.04 | Manual value |
| \(R_v\) intercept and slope | {{ v('rv_intercept', 'value') }}, {{ v('rv_slope', 'value') }} | "Unified Sizing & Topsoil (ISWMM)" | 3.01 | Manual value |
| Unrestored open space counted as impervious | {{ v('unrestored_open_space_impervious_pct') }} | "Water Quality" | 3.01; IDALS checklists | Manual value |
| Restoration depth for open space to count as pervious | {{ v('sqr_min_depth_in') }} | fixed | 3.01; IDALS checklists | Manual value |
| Rev factor | {{ v('rev_impervious_factor', 'value') }} | "Unified Sizing & Topsoil (ISWMM)" | 3.01 | Manual value (C-008) |
| Rev depth, manual and local option | {{ v('rev_depth_in') }}; {{ v('usc_rev_local_depth_in') }} | Methods card (Advanced tab) | 3.01; 1.04 | Manual value (C-008) |
| Original method depths: Rev, RRv | 0.5 in, 1.0 in | "Unified Sizing & Topsoil (ISWMM)" | ISWEP calculator | Alternative method |
| Soil restoration CN method | TR-55 condition | Methods card | IDALS checklists; 7.03 | Manual value (C-063) |
| CN credit, 4 to 8 in and 8 in or more | {{ v('sd_cn_credit_fair_pts', 'value') }} and {{ v('sd_cn_credit_good_pts', 'value') }} points | "Soil Quality Restoration" | ISWEP calculator | Proposed |
| Lowest restored CN | 30 | "Soil Quality Restoration" | ISWEP calculator | Assumed (no Iowa data yet) |
| Open space CN, HSG B: poor, fair, good | {{ v('sqr_cn_poor_hsg_b', 'value') }}, {{ v('sqr_cn_fair_hsg_b', 'value') }}, {{ v('sqr_cn_good_hsg_b', 'value') }} | fixed (TR-55) | TR-55 Table 2-2a | Manual value (C-063) |
| Impervious % by development type | 65, 38, 30, 25, 20, 12, 85, 72 | "Jurisdiction Options" | TR-55 Table 2-2a | Manual value (TR-55) |
| Soil texture | silt loam | "Unified Sizing & Topsoil (ISWMM)" | 7.03 Table C5-S6-6 | Manual value |
| Organic matter | 4% (Assumptions tab); 5% in the 10-acre example | "Unified Sizing & Topsoil (ISWMM)"; step 3 | 7.03 | Assumed (no Iowa data yet) |
| Storage per inch, silt loam 1% and 8% | {{ v('sqr_avail_water_1pct_in_per_in') }}; {{ v('sqr_avail_water_8pct_in_per_in') }} | "Unified Sizing & Topsoil (ISWMM)" | 7.03 Table C5-S6-6 | Manual value |
| Rain reserved on restored soil | {{ v('wq_rainfall_in') }} | fixed | 7.03 | Manual value |
| Impervious runoff depth in WQv storm | {{ v('sqr_adjacent_divisor_in') }} | fixed | 7.03 Table C5-S6-8 | Proposed |
| Soil storage method | routed | Methods card | disconnection page | Proposed |
| Tree method | canopy interception | Methods card | 7.04 | Manual value |
| \(I_c\) deciduous, conifer | {{ v('tree_ic_deciduous_in') }}; {{ v('tree_ic_conifer_in') }} | "Newly Planted Trees" | 7.04 | Manual value |
| Canopy area, small to large | {{ v('tree_canopy_small_sf') }}, {{ v('rp_tree_canopy_medium_sf') }}, {{ v('rp_tree_canopy_mlarge_sf') }}, {{ v('tree_canopy_large_sf') }} | "Newly Planted Trees" | 7.04 | Manual value |
| Tree distance to roofs or pavement | {{ v('tree_credit_max_distance_ft') }} (7.04) | not used: trees anywhere on the site count (C-152) | 7.04 | Manual value |
| Flat tree credit: deciduous, evergreen, preserved | {{ v('sd_tree_flat_deciduous_cf') }}, {{ v('sd_tree_flat_evergreen_cf') }}, {{ v('sd_tree_flat_preserved_cf') }} | "Newly Planted Trees" | ISWEP calculator | Proposed |
| Pretreatment credit cap | {{ v('pretreat_credit_cap_pct_wqv') }} | Methods card | 5.01 | Manual value (C-060) |
| Minimum treatment (note only) | {{ v('treatment_min_pct_wqv') }} | Methods card | 9.12; 7.04; IDALS spreadsheets | Manual value (C-062) |
| Detention storage coefficients, Type II | {{ v('db_vsvr_a', 'value') }}, −{{ v('db_vsvr_b', 'value') }}, {{ v('db_vsvr_c', 'value') }}, −{{ v('db_vsvr_d', 'value') }} | "Detention Storage Coefficients" | 9.02; TR-55 Ch. 6 | Manual value |
| Detention safety factor | {{ v('detention_storage_fs') }} | "Detention Storage Coefficients" | 9.02 | Manual value (C-024) |
| Largest storm with practice retention on detention storage | {{ v('practice_credit_detention_max_yr') }} | "Detention Storage Coefficients" | Lead decision 2026-12-15 | Proposed |
| Largest storm with the tree credit on detention storage | {{ v('tree_credit_detention_max_yr') }} | "Detention Storage Coefficients" | Lead decision 2026-12-15 | Proposed |
| Peak rate factor | {{ v('peak_rate_factor', 'value') }} | fixed | 2.06; NEH 630 | Manual value |
| Built-in central Iowa rainfall, 1-, 2-, 10-, 100-yr | {{ v('rainfall_24hr_1yr_central_in') }}, {{ v('rainfall_24hr_2yr_central_in') }}, {{ v('rainfall_24hr_10yr_central_in') }}, {{ v('rainfall_24hr_100yr_central_in') }} | "Hydrology values from the manual" | 2.02; register | Manual value |
| Minimum Tc | {{ v('tc_min_min') }} | "Hydrology values from the manual" | register `tc_min_min` | Manual value (C-011) |
| Time step | {{ v('time_step_small_min') }} under 10 ac; up to {{ v('time_step_large_min') }} otherwise | "Hydrology values from the manual" | 3.01; 9.03 | Manual value (C-032) |
| Soil storage, 8 in profile | Table 2 totals (2.22 in at 5%) | "Hydrology values from the manual" | 7.03 Table C5-S6-6 | Manual value |
| Longest sheet flow (Tc helper and walk-throughs) | {{ v('sheet_flow_max_ft') }} | "Time of concentration" (override, 300 ft at most) | 2.03; Engineering Technical Documents; register | Proposed |
| Storm shape | Type II | Advanced tab, Site Parameters | ISWMM | Manual value |
| Rainfall factors | 1.0, 0%, 1.0 | "Rainfall Adjustment Factors" | none | Assumed (no change) |
| Annual rainfall | 35.0 in | "Water Quality (pollutant loads)" | ISWEP calculator | Assumed (no Iowa data yet) |
| \(P_j\) | 0.9 | "Water Quality (pollutant loads)" | Schueler (1987) | Assumed (no Iowa data yet) |
| Event mean concentrations | TSS 80, TP 0.26, TN 2.00 mg/L | "Water Quality (pollutant loads)" | ISWEP calculator | Assumed (no Iowa data yet) |
| TSS removal expected of WQv practices | {{ v('usc_tss_reduction_pct') }} | "Water Quality (pollutant loads)" | 3.01; 1.04 | Manual value (C-057) |
| Roof area per house or lot | 2,200 sf | "Assumed values (no Iowa data yet)" | Judgment: about the footprint of a one-story house with an attached two-car garage; a two-story house of the same floor area has a smaller roof | Assumed (no Iowa data yet) |
| Downspouts per building | 4 | "Assumed values (no Iowa data yet)" | Judgment: one at each corner of a simple gable or hip roof | Assumed (no Iowa data yet) |
| Share of downspouts to lawn | 50% | "Assumed values (no Iowa data yet)" | Judgment: the two back-yard downspouts of four; front downspouts usually discharge toward the driveway or walk | Assumed (no Iowa data yet) |
| Spread width per downspout | 10 ft | "Assumed values (no Iowa data yet)" | Judgment: width of the fan of water below a splash block on lawn at 2 to 6% slope | Assumed (no Iowa data yet) |
| Flow path across lawn | 25 ft | "Assumed values (no Iowa data yet)" | The shortest flow path the disconnection limits accept ({{ v('sd_disc_min_flow_length_ft') }}), so the default is the least that earns credit | Assumed (no Iowa data yet) |
| Street right-of-way share of lot land | 20% | "Assumed values (no Iowa data yet)" | Judgment: a typical share of a residential subdivision in streets; TR-55 lot percentages are commonly read to include local streets and walks | Assumed (no Iowa data yet) |
| Paved share of right-of-way | 60% | "Assumed values (no Iowa data yet)" | Arithmetic for common sections: a 60 ft right-of-way with a 31 ft street and two 5 ft sidewalks is 68% paved; 50 ft with a 26 ft street and one walk is 62% | Assumed (no Iowa data yet) |

## City requirement check (prototype) { #city-check }

<div class="cr" markdown>

In step 1, "City or county code" can be set to a city. The summary and the printed report then add a table that
compares the amounts required before site design and this design with that city's requirements. Each row is labeled with the
city's code section. The check uses the same TR-55 runs as the rest of the calculator; it does not change the
manual's methods or credits. Only the City of Coralville is set up so far, from Chapter 159 (Ord. 2014-1005), checked on
2026-12-10 against the adopted ordinance and the city's current final plan checklist.

| City of Coralville requirement | How the calculator checks it |
| --- | --- |
| Applies at 1 acre or more disturbed (159.03) | Developed area: site areas less natural areas kept and areas left as they are. Sites under 1 acre are not addressed for now; this will follow the city's new ordinance. |
| WQv of 1.25 in managed by infiltration (159.08(2)) | WQv less soil storage and practices set to "retains" (infiltrate). Practices that filter and discharge do not count. |
| 1-year, 24-hour storm infiltrated or held 24 hours (159.08(3)) | The scenario's 1-year runoff volume less the volume practices infiltrate. |
| 5- to 100-year peaks no higher than the 5-year pre-development peak, meadow in good condition (159.08(4), 159.05(19)) | Each outlet is rerun with its sub-areas as meadow in good condition (same soil groups, the "today" time of concentration). Its 5-year peak, plus off-site flow passed through, is the cap for every storm at that outlet. Detention storage is the [outlet estimate](#outlets) to that cap, summed over the outlets. A cap below the existing 5-year peak is strongly recommended, not required; the row then also gives the detention to the required rates. |
| 100-year overflow route (159.08(6)) | The 100-year peak is shown. |
| Topsoil preserved and reapplied (159.08(1), (7)); stream buffers 30 or 50 ft (159.08(8)) | Shown when the design includes soil quality restoration or a stream buffer. |

Because every storm is held to the 5-year meadow rate, the 10- to 100-year peaks of even an undeveloped meadow are
above the cap. Most developed sites need detention or routed infiltration for those storms.

Pre-development condition: Ch. 159 (159.05(19)) says meadow in good condition, and the calculator follows it. In
practice the City of Coralville uses the site's existing condition, which gives higher limits. Rates below the existing
5-year peak are therefore marked strongly recommended. This is an open item to settle with the city.

Open items for the City of Coralville: the pre-development condition (above), how the "greater of" wording in
159.05(19) applies (the calculator uses meadow for every storm), and whether the cap applies at an
outlet that drains only undisturbed land, such as a creek corridor that flows straight to the creek. Redevelopment follows the
city's 2016 redevelopment policy and is not checked.

</div>

## Validation { #validation }

The Validation tab ("Run Validation Tests") checks the calculator against:

- TR-55 runoff, retention, initial abstraction and composite CN examples;
- unit hydrograph peaks from a professional stormwater report, and the MSE3 and MSE4 storm shapes;
- both soil restoration CN methods and the effective impervious rule;
- the 3.01 WQv examples, the adjusted CN table, the Rev (manual and local depth) and "Rev kept, WQv met";
- soil storage (profile totals from Table 3.7.1-2), disconnection (full and partial), the detention estimate (with the
  TR-55 and the manual's constant) and its safety factor, and both tree methods;
- the built-in central Iowa rainfall against the register, the minimum Tc, the 1-minute time step under 10 ac (and
  its run time), and the Assumptions tab's list of these values;
- practices and treatment trains (pretreatment cap, upstream credit), design values loaded from the register, and
  the site design savings;
- the earlier 10-acre example kept as a fixed case (WQv, Rev, CN, runoff), development types and the lot split, the
  guided walk-throughs and the WQv by source;
- the 10-acre example as loaded (WQv, the walk-throughs and street practice it fills, no warnings, no wetland), and
  Clear;
- the rainwater reuse credit formulas kept for the committee (6.03: 50% used gives 71.8% of the roof WQv; screening
  estimate), not offered in the tool;
- the city requirement check for Coralville (meadow CN, the 5-year cap, WQv still to infiltrate, detention estimate,
  when Chapter 159 applies, and a meadow cap at each of two outlets);
- outlets and allowable release: the natural condition with the CN cap, land cover today, rates entered by the user,
  the strongly recommended marking, off-site flow passed through or detained, the split of areas, practices and trees
  between two outlets, the summary rows, the example's single outlet, adding an outlet and removing one;
- the wet pond pool credited at half (pool ≥ 2 × WQv) and a constructed wetland pool in full;
- the tree credit on detention storage through the 50-year storm and none in the 100-year;
- the practice design details: footprint × depth, the minimum rate, the drawdown estimate, the checklist rows and
  the report table, and the entries kept on save and reload;
- channel protection with the tree and disconnection storage switch on (14,912 cf) and off (21,937 cf);
- requirement summaries: the WQv and Rev lines add up to the totals and the example's figures;
- disturbed soils: group C not restored, B restored, the report mark and the checklist row;
- where the outlet drains: the site share and the 10% point, guidance by type, the impaired water note;
- practice retention on detention: the 10-year estimate drops by the volume kept and the 25- to 100-year
  estimates do not change;
- large storms and safety: the 500-year peak, drawdown and spillway flags, the overflow row, the wet-ground run and
  the four safety rows of the checklist;
- the saved design file: compare lists the changed practice volume and the WQv status, the report has the changes
  section, and opening the file restores every input and result;
- the detention basin check: storage only (40,000 cf short, 55,000 cf meets), routed releases with a rate that meets
  the required rate only (SR), and the entries kept on save and reload;
- the checklist rows for the example's credits, none for credits not claimed, and the WQv status in the
  requirement table;
- street runoff choices never adding a rain garden, and the lot practices rows and volumes (rain barrels only with a
  slow drain, at 50% and with the WQv cap; permeable patio; rain garden), the roof area budget, the disabled button
  when the roofs do not fit, and the warning when step 4 disconnection grows after the rows exist;
- the "Inputs changed" notice on the Advanced and Results tabs, shown after a change and cleared by Calculate &
  Compare.

On 2026-12-16 the result was **233/233 tests passed**.

## Related pages { #related-pages }

- [Site design and BMP calculator](bmp-calculator.md)
- [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md) and
  [Water quality volume and small storms](../hydrology/water-quality-volume.md)
- [Curve number and TR-55](../hydrology/curve-number-tr55.md),
  [Time of concentration](../hydrology/time-of-concentration.md), [Iowa design rainfall](../hydrology/rainfall.md)
- [Estimating detention storage](../detention/storage-estimating.md)
- [Soil quality restoration](../site-design/soil-quality-restoration.md),
  [Impervious area disconnection](../site-design/disconnection.md),
  [Tree planting and preservation](../site-design/trees.md),
  [Natural area preservation and restoration](../site-design/natural-areas.md),
  [Rainwater harvesting](../reuse/rainwater-harvesting.md)
- [Credits for site design](../hydrology/credits.md), [Design values register](../reference/design-values.md),
  [Contradictions register](../reference/contradictions.md)
