# Items for committee review

Text that needs the committee's review or approval is tinted purple on the pages of this site.
Hovering over it shows "Needs committee review". This list is built from the pages each time the
site is published, so it always matches what is highlighted.

The highlight covers:

- proposed additions (text that is not in the original manual, such as most winter and low-salt guidance);
- proposed credit methods and thresholds (natural areas, timber stand improvement, trees, disconnection);
- best-practice starting points taken from other states' manuals;
- proposed design values (no ISWMM source, or only in a spreadsheet).

Disagreements between chapters are tracked separately in the
[contradictions register](../reference/contradictions.md) and shown in orange.

## Major items for discussion

These need a decision by the full committee before the manual is final.

| Item | Why it matters | Where |
| --- | --- | --- |
| Rainwater reuse credit ([C-065](../reference/contradictions.md#c-065)) | 6.03 (2025) credits reuse from a multi-year daily simulation; 3.01 (2019) has no reuse credit. The committee needs to decide whether 6.03's method is the official credit and how it fits the Unified Sizing Criteria. The calculator does not credit rainwater tanks or cisterns; rain barrels with a slow drain are an optional lot practice (lead, 2026-12-14). | [Rainwater harvesting](../reuse/rainwater-harvesting.md#credit-toward-the-unified-sizing-criteria), [Calculator methods](../tools/calculator-methods.md#rainwater-reuse) |
| Iowa cost data | The cost ranges on the cost page are national and Minnesota data, many 10 to 25 years old. Iowa bid tabulations and maintenance records are needed before the ranges can be used with confidence for Iowa projects. The committee is asked to help collect them. | [Cost and life-cycle](../planning/principles/cost.md#cost-ranges-by-practice) |
| Channel design and SUDAS | Needs a deeper committee discussion (lead, 2026-12-11). The draft leaves conventional open channels, roadside ditches, storm sewers and culverts to the SUDAS Design Manual and keeps only vegetated conveyance, lining stability and outfalls. The 2009 channel types and drop structures (old Chapter 15 Section 1) were not carried forward. Questions: is that the right split; what SUDAS does not cover that this manual should (for example, regenerative conveyance, channels in green infrastructure); and how the two manuals stay consistent. | [Conveyance overview](../conveyance/index.md#where-sudas-governs) |
| Bioretention (infiltrates) versus biofiltration (underdrained or lined) | The calculator's "Retains volume?" choice is close to this distinction: a practice that soaks water into the ground versus one that filters it and releases it through an underdrain. Should the manual use the two terms throughout, with different credit, siting and testing rules for each? This ties to the media mix options (open item [C-018](../reference/contradictions.md#c-018)), internal water storage below a raised underdrain, and when that stored water counts as infiltration. | [Bioretention](../filtration/bioretention.md), [Calculator methods](../tools/calculator-methods.md#practices) |

## Other discussion items

| Item | Question | Where |
| --- | --- | --- |
| Flood criteria symbols ([C-101](../reference/contradictions.md#c-101)) | 3.01 uses Qp (overbank) and Qf (extreme), from the Georgia manual; 9.08 and 9.13 use Qf (overbank) and Qe (extreme), so Qf means different storms in different chapters. The draft uses Qp and Qf (lead, 2026-12-18). Keep them, or switch to Qf and Qe throughout? | [Unified Sizing Criteria](../hydrology/unified-sizing-criteria.md), [Glossary](../reference/glossary.md) |
| Rain garden soil test safety factor | Should the homeowner soil test rate be divided by a safety factor before sizing? The page follows the Iowa rain garden guide, which does not divide it. Small test holes tend to read faster than the soil under a whole garden. | [Rain gardens](../filtration/rain-gardens.md#simple-soil-test) |
| Shallow rain gardens on slow soils | Should shallow rain gardens be allowed on soils that drain 0.25 to 0.5 in/hr? The page follows the Iowa guide minimum of 0.5 in/hr. | [Rain gardens](../filtration/rain-gardens.md#simple-soil-test) |
| Typical design storms | Keep the old 2.02 typical return periods (storm sewers 2 to 10 years, culverts 25 to 50 years, 5-minute minimum duration) on the rainfall page, labeled "SUDAS and local codes govern", or remove them and point only to SUDAS? Two sources for the same values can drift apart. | [Iowa design rainfall](../hydrology/rainfall.md#choosing-a-design-storm) |
| Developer-built lot practices | Should the manual credit rain gardens, rain barrels and permeable patios that the developer builds on each lot? If so, how is upkeep assured once the lots are sold (deed restriction, HOA covenant, city inspection), and should rain barrels count at all, since they only help if emptied between storms? The calculator offers this as a proposed credit in step 5. | [Calculator methods](../tools/calculator-methods.md#lot-practices) |
| Restored soil credit in larger storms | The calculator credits restored soil in larger storms only through its lower curve number (lead, 2026-12-14: keep for now; conservative). Should roof runoff onto restored lawn also earn credit for detention sizing, either with the TR-55 Figure 2-4 curve number adjustment or by carrying the soil's spare storage into each storm? Also: the 50% impervious rule gives restoration about four times more credit in the water quality storm than the curve number would. | [Calculator methods](../tools/calculator-methods.md#soil-credits-by-storm), [Disconnection](../site-design/disconnection.md#curve-number-for-larger-storms) |
| Calculator construction and long-term checklist | The calculator lists, for each credit a design claims, what to check before and during construction, at completion and after completion. Items for the committee: how long new trees must survive before replacement is no longer required; how lot practices (rain barrels, patios) built by the developer stay in place once the lots are sold; whether the list should match a city's inspection forms. | [Calculator methods](../tools/calculator-methods.md#checklist) |
| Wet-ground check of the 100-year storm (calculator, proposed) | An optional check runs the 100-year storm with curve numbers raised to wet-ground values (NRCS antecedent moisture condition III), as after back-to-back storms. For the 10-acre example the detention estimate rises from 49,100 to about 74,500 cf. Should the manual ask for this check, and should it ever be required? | [Calculator methods](../tools/calculator-methods.md#large-storms) |
| Practice retention on detention storage (calculator, proposed) | Practices that soak in or reuse water reduce the detention estimate by the volume they keep, in the 2- to 10-year storms only; none in the 25- to 100-year storms, where they are taken as full. Is the 10-year cutoff right, and should infiltration rate or drawdown limit the credit further? | [Calculator methods](../tools/calculator-methods.md#detention) |
| Tree and disconnection storage in channel protection (calculator, proposed) | Tree interception and the WQv held in restored soil from disconnection reduce the 1-year runoff to hold for channel protection. For the 10-acre example the volume drops from 25,233 to 20,731 cf. On by default; a switch on the Assumptions tab turns it off. Should the manual allow it? | [Calculator methods](../tools/calculator-methods.md#channel-protection) |
| Soil group for disturbed or unknown soils (proposed) | Where Web Soil Survey shows Urban land, Udorthents or no group, or the site was graded or filled, and no investigation set the group: assume group C (not restored) or B (restored with verification). Are these the right placeholders, and should the manual require an investigation instead? | [Site evaluation](../infiltration/site-evaluation.md#disturbed-soils) |
| Water quality by pollutant removal | Some cities accept a pollutant model (for example WinSLAMM, 80% removal of suspended solids) instead of the WQv volume. Should the manual allow it, and when? The calculator shows the volume accounting and lets the engineer note another model's result beside it; the city decides (lead, 2026-12-14). | [Water quality volume](../hydrology/water-quality-volume.md), [Calculator methods](../tools/calculator-methods.md#practices) |
| Smart salting training | Which winter training programs should the manual point to (APWA and ISWEP offer programs), and should Iowa develop its own program for plow operators, property managers and contractors? | [Winter operations](../planning/principles/winter.md#smart-salting-training) |

{{ committee_review_register() }}
