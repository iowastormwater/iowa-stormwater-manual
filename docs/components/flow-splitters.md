# Flow splitters and diversions

A flow splitter sends the water quality flow to an offline practice and lets larger flows bypass it.
This page is for designers of offline bioretention, sand filters, separators and proprietary
filters, and the reviewers who check them.

!!! warning "Not yet updated"
    This section still relies on the 2009 text (old Chapter 6 sand filters, §F diversion) and the
    diversion step in 5.05 Hydrodynamic Devices (2024). The proposed outline below shows what the
    updated section will cover. Where the old text conflicts with a current chapter, the current
    chapter governs.

## Proposed outline

1. **Online or offline**: what each means, when offline is required or preferred, and a comparison
   table by practice.
2. **Design flow**: the WQv peak flow for the diversion, from the WQv page, and the larger storm the
   bypass must carry.
3. **Splitter types**: weir walls, orifices and pipes, and manufactured splitter structures, with
   simple figures.
4. **Sizing**: the orifice and weir equations from Outlet structures, and a required recheck that
   the flow into the practice stays at or below its rated capacity at the bypass high water level.
5. **Winter and maintenance**: openings sized to stay open when iced, a bypass that works when the
   practice is frozen, and access for cleaning debris and spring traction sand.
6. **Construction**: plug the diversion until the drainage area is stabilized.
7. **Worked example and calculator**: a checked Iowa example and a diversion designer with the
   automatic recheck.

## Key points from the current text

- The water quality flow should be computed with the WQv peak flow method on
  [Water quality volume](../hydrology/water-quality-volume.md); shortcut methods can undersize a
  diversion so much of the runoff bypasses treatment.
- Orifice and weir coefficients are adopted on [Outlet structures](outlets.md): orifice
  \( C_d \) {{ v('orifice_cd') }}, rectangular weir {{ v('weir_c_rectangular') }}.
- 5.05 (2024) designs the unit offline with a diversion weir and a low-flow opening (Design Example 1:
  10 in opening, weir set at 2.25 ft). Its example ends with more flow through the unit than its
  rating; see the correction on [Hydrodynamic separators](../pretreatment/hydrodynamic-separators.md).
- The 2009 sand filter text sends the WQv to the filter offline and bypasses the 10-year storm (one
  step says 25-year; open, C-040).

## Main updates needed

- Write one shared page that replaces the diversion text in old Chapter 4 S3-F, the 2009 sand
  filters, 7.06 and 7.07, and 5.05 Step 4.
- Add the post-bypass recheck as a required step.
- Settle the bypass design storm (C-040).
- Build the diversion designer and redraw the splitter figures.

??? info "Detailed notes for the writers"
    - Old Chapter 4 S3 Figures C4-S3-2 to C4-S3-5 show online and offline layouts and three
      Sacramento flow splitters; redraw them.
    - The 7.06 online/offline table is copied into 7.07; replace both with a link here.
    - Practices that link here: [Bioretention](../filtration/bioretention.md),
      [Sand and media filters](../filtration/sand-filters.md),
      [Proprietary filters](../filtration/proprietary-filters.md),
      [Hydrodynamic separators](../pretreatment/hydrodynamic-separators.md).
    - Designer: WQv peak flow in, orifice and weir sizes out, with the automatic recheck against the
      practice's rated flow. See [Tools](../tools/index.md).
    - :material-snowflake: **Winter:** check that ice and plowed snow cannot block the low-flow
      opening and force all flow to bypass. *(proposed addition)*

## Related pages

- [Outlet structures](outlets.md)
- [Water quality volume](../hydrology/water-quality-volume.md)
- [Hydrodynamic separators](../pretreatment/hydrodynamic-separators.md)
- [Shared design components](index.md)
