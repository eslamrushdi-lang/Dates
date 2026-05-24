# Layer & Precomp Naming Sheet — Archival Date Reveal

Copy-ready tree. Convention: `NN_AREA_role` in the top comp (number = render order),
`area_role` inside precomps. Color-label by group: BG=brown, Panel=gold, Timeline=teal,
Stamp=red, Control/Audio=grey.

```
COMP  ARCHIVAL_DATE_REVEAL_MAIN            1920x1080 · 25fps · 6s
  01_GRADE                  Adjustment   Curves / Lumetri
  02_VIGNETTE               Adjustment   radial mask darken
  03_GRAIN                  Solid 50%    Add Grain, Overlay, wiggle pos
  04_LIGHT_SWEEP            Solid        CC Light Sweep, Add
  05_STAMP_pre              Precomp      classified stamp
  06_PANEL_pre              Precomp      panel + date + label
  07_TIMELINE_pre           Precomp      line + ticks + node + year
  08_BG_pre                 Precomp      documents/photos/paper
  90_MASTER_CTRL            Null         all global controls
  99_AUDIO                  Folder       placeholder audio

PRECOMP  08_BG_pre
  bg_dust_overlay           footage/solid  Screen
  bg_photo_car              still           blur + slow push
  bg_paper_right            still           receives stamp
  bg_documents_layered      still           layered docs
  bg_base_gradient          solid           radial sepia

PRECOMP  07_TIMELINE_pre
  tl_year_1977              text   "1977"
  tl_node_radar             shape  2 rings + dot + sweep arm
  tl_ticks                  shape  Repeater tick marks
  tl_line_glow              shape  blurred dup of line, Add
  tl_line                   shape  Trim Paths

PRECOMP  06_PANEL_pre
  ui_top_detail             shape  top-edge dashes/brackets
  lbl_archive_box           shape  small gold-outline box
    lbl_icon_file           shape  document icon
    txt_archive_ar          text   "ملف أرشيفي"
    txt_archive_en          text   "ARCHIVE FILE"
  txt_year                  text   "1977"  (gold, separate layer)
  txt_date                  text   "12 مارس"  (off-white day+month)
  panel_grid                shape  faint inner grid
  panel_stroke              shape  gold outline, cut corners, Trim Paths
  panel_fill                shape  dark semi-transparent body

PRECOMP  05_STAMP_pre
  stamp_distress            texture  Stencil Alpha matte
  stamp_txt_en              text     "CLASSIFIED"
  stamp_txt_ar              text     "سري للغاية"
  stamp_frame               shape    red rotated double-rect
```

> Note: the guide sometimes shows `txt_date` as the full `12 مارس 1977` line. For the most
> MOGRT-reliable build, split into `txt_date` (day + month) + `txt_year` (gold) as shown here,
> aligned on one baseline.
