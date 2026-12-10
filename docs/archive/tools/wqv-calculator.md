# WQv calculator (demo)

!!! info "Retired page"
    Retired from the menu on 2026-12-10. Its content now lives on [Site design and BMP calculator](../../tools/bmp-calculator.md). Kept here for the committee's review; it can be restored.
    See [Structure changes](../../review/structure-changes.md).

This demo calculates the water quality volume (WQv) for a site. It reads its numbers from the
[design values register](../../reference/design-values.md), as the text does, so a change to the water
quality storm depth there updates this calculator and every page.

{{ values_json('wq_rainfall_in', 'rv_intercept', 'rv_slope', 'unrestored_open_space_impervious_pct', 'sqr_min_depth_in') }}

<div class="calc" id="wqv-calc" markdown="0">
  <label for="wqv-imp">Impervious area (acres)</label>
  <input id="wqv-imp" type="number" min="0" step="0.01" value="1.2">
  <label for="wqv-sqr">Open space with soil quality restoration of at least the minimum depth (acres)</label>
  <input id="wqv-sqr" type="number" min="0" step="0.01" value="0.5">
  <label for="wqv-nosqr">Open space without soil quality restoration (acres)</label>
  <input id="wqv-nosqr" type="number" min="0" step="0.01" value="0.3">
  <div class="calc-out" id="wqv-out" aria-live="polite"></div>
  <p class="calc-note" id="wqv-basis"></p>
</div>

## Method

The calculator follows the Unified Sizing Criteria (3.01):

1. Open space without at least {{ v('sqr_min_depth_in') }} of soil quality restoration counts as
   {{ v('unrestored_open_space_impervious_pct') }} impervious.
2. Percent impervious: \( I = 100 \times \dfrac{A_{imp} + f \, A_{unrestored}}{A_{total}} \)
3. Runoff coefficient: \( R_v = {{ v('rv_intercept', 'value') }} + {{ v('rv_slope', 'value') }} \, I \)
4. Water quality volume: \( WQv = \dfrac{P \, R_v \, A}{12} \), with \( P = \) {{ v('wq_rainfall_in') }},
   \( A \) in acres and WQv in acre-feet (× 43,560 for cubic feet).

!!! note "Demo"
    This is a demonstration of how calculators will work. It has not been checked against the
    manual's worked examples yet. Planned calculators will include validation tests that reproduce
    those examples.
