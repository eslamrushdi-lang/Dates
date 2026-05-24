# ARCHIVAL DATE REVEAL — After Effects Production Blueprint

> Cinematic "classified archive" date reveal for a historical / mystery YouTube channel.
> Reference look: dark sepia archival background · left timeline with radar node · central
> gold-outlined panel reading **"12 مارس 1977"** · small **ملف أرشيفي / ARCHIVE FILE** label ·
> red **سري للغاية / CLASSIFIED** stamp on aged paper.
>
> Build it once, reuse it for any date via the MOGRT controls (Section 12). An ExtendScript
> auto-builder that scaffolds this exact structure lives in `assets/Archival-Date-Reveal_Builder.jsx`.

Timing in this guide is given in **frames @ 25 fps** with the **@30 fps** equivalent in
brackets. Total animation length: **6 s = 150 f @25 / 180 f @30**.

---

## 1. CREATIVE DIRECTION SUMMARY

**One line:** A classified archive file being *opened* — a timeline locks onto a moment in
history, a dossier panel powers up, and the date is revealed like a redacted record going public.

| Pillar | Direction |
|---|---|
| **Visual style** | Dark sepia/brown archival; layered aged documents, handwriting, a vintage car photo, soft depth blur; thin gold technical UI floating over it. |
| **Motion language** | Restrained and weighted. Things *settle* into place, they don't bounce. One hero move at a time (line → node → panel → date → label → stamp). No simultaneous chaos. |
| **Mood** | Cinematic, investigative, premium, quietly tense. "A secret is about to be shown." |
| **Pace** | Slow-in/slow-out, generous holds, long final read of the date. |
| **Intended use** | Recurring intro/lower-third date card across many episodes. Editable date + accent + labels via Essential Graphics. |

**Hard rules (do NOT violate):**
- Not flashy gaming/HUD graphics. No neon, no glitch-spam, no sci-fi grid flythroughs.
- Not modern-corporate clean. It must feel *aged and analog underneath the UI*.
- Gold is an **accent**, never a fill. Texture supports the story; it never buries the type.
- Motion blur is allowed on travel moves; never let it smear the readable date.

---

## 2. FULL LAYER STRUCTURE

Top comp holds only precomps + global treatment. Everything that can be reused or isolated is a precomp.
(The full copy-ready tree is also in `assets/layer-naming-sheet.md`.)

```
COMP: ARCHIVAL_DATE_REVEAL_MAIN  (1920×1080 · 25fps · 6s)
│
├── 01_GRADE              (Adjustment Layer)   ── Curves + Lumetri, final color
├── 02_VIGNETTE           (Adjustment Layer)   ── radial darkening
├── 03_GRAIN              (Solid 50% grey, Overlay) ── Add Grain / Noise, jitter expr
├── 04_LIGHT_SWEEP        (Solid, Add)         ── one slow diagonal highlight pass
│
├── 05_STAMP_pre          [PRECOMP]  CLASSIFIED stamp (background dressing)
├── 06_PANEL_pre          [PRECOMP]  hero panel + date + archive label
├── 07_TIMELINE_pre       [PRECOMP]  line + ticks + radar node + "1977"
├── 08_BG_pre             [PRECOMP]  documents / photos / paper, blurred + parallax
│
├── 90_MASTER_CTRL        (Null)     ── all global sliders/color/checkbox controls
└── 99_AUDIO              (Folder of placeholder audio layers)

──────────────────────────────────────────────────────────────
PRECOMP: 08_BG_pre  (1920×1080)
├── bg_dust_overlay        (footage/solid, Screen)
├── bg_photo_car           (still, blurred, slow push)
├── bg_paper_right         (still — receives the stamp)
├── bg_documents_layered   (still group)
└── bg_base_gradient       (solid, radial sepia)

PRECOMP: 07_TIMELINE_pre  (build at full frame so it can align to panel)
├── tl_year_1977           (text "1977")
├── tl_node_radar          (shape: 2 rings + dot + sweep)
├── tl_ticks               (shape: repeated tick marks)
├── tl_line_glow           (duplicate of line, blurred, Add)
└── tl_line                (shape, Trim Paths)

PRECOMP: 06_PANEL_pre
├── ui_top_detail          (shape: dashes/marks at top edge)
├── lbl_archive_box        (shape: small gold-outline box)
│   ├── lbl_icon_file       (shape: document icon)
│   ├── txt_archive_ar      (text "ملف أرشيفي")
│   └── txt_archive_en      (text "ARCHIVE FILE")
├── txt_date               (text "12 مارس 1977" — year colored gold)
├── panel_grid             (shape: faint inner grid, low opacity)
├── panel_stroke           (shape: gold outline, cut corners, Trim Paths)
└── panel_fill             (shape: dark semi-transparent body)

PRECOMP: 05_STAMP_pre
├── stamp_distress         (texture matte, Stencil/Alpha)
├── stamp_txt_en           (text "CLASSIFIED")
├── stamp_txt_ar           (text "سري للغاية")
└── stamp_frame            (shape: red rotated rectangle)
```

**Naming convention:** `NN_AREA_role` for top comp, `area_role` inside precomps. Numbers
prefix render order so the panel never accidentally falls behind the grain. Lock and label-color
each precomp group (BG = brown, Panel = gold, Timeline = teal, Stamp = red).

---

## 3. COMP SETTINGS

| Setting | Value | Notes |
|---|---|---|
| Resolution | **1920 × 1080** | 16:9 master. Square-pixel. |
| Frame rate | **25 fps** primary | Documentary/PAL feel. Provide a 30 fps duplicate if your channel publishes 30/60. |
| Duration | **6 s (0:00–0:06)** = 150 f | Reveal ~0–4.5 s, hold ~4.5–6 s. Extendable for longer holds. |
| Title/Action safe | **Title 90% / Action 93%** | Keep panel + date inside title-safe. |
| Background color | Comp BG black; real BG comes from `08_BG_pre`. | |
| Color management | Project working space **sRGB IEC61966-2.1** (or Rec.709 if your pipeline is video-first). Keep linearize-on import OFF unless your whole pipeline is linear. | Consistency matters more than which space. |
| MOGRT-ready? | **Yes** — single self-contained master comp, no missing footage, fonts embeddable or substituted. | See Section 12. |

**Common mistake:** building at 30 fps then conforming to 25 later — your eased curves shift and
overshoots get mushy. Pick the rate first.

---

## 4. DESIGN SPECIFICATIONS

### A. Background (`08_BG_pre`)
- **Texture:** layered scans — one handwriting page, one typed "report" page, 1–2 historical
  photos, one vintage car photo. Desaturate toward sepia (Hue/Sat: Saturation −55, Lightness −10).
- **Blur:** foreground docs **Gaussian/Camera Lens Blur 6–12 px**; keep one mid layer at ~3 px so
  there's a depth gradient. The hero panel sits over the most-blurred zone for separation.
- **Vignette:** separate adjustment layer (`02_VIGNETTE`) — radial mask, feather 300–400 px,
  inner exposure 0, edges **−1.2 to −1.6 EV**. Corners ~35% darker than center.
- **Grain/noise:** `03_GRAIN` solid → **Add Grain** (Intensity 0.3–0.5, Size 0.9) or Noise 3–5%.
  Blend **Overlay** or **Soft Light**, layer opacity 12–18%.
- **Lighting:** warm key from upper-left. Add a soft **CC Light Sweep** or a masked gradient solid
  (Add, 8–12% opacity) that drifts once across the frame (Section 7).
- **Color temp:** push shadows brown-black, highlights warm amber. Avoid pure white anywhere except
  the date text and stamp red.

### B. Timeline (`07_TIMELINE_pre`)
- **Line stroke:** **2–3 px**, color off-white/pale-gold `#D9C9A3` at ~70% opacity. Add a blurred
  duplicate (`tl_line_glow`, Gaussian 6 px, Add, 25%) for a faint inner light — *not* a neon glow.
- **Ticks:** small vertical marks **8–14 px tall**, **1.5 px** wide, spaced **~28 px**. Build one
  tick group, use a **Repeater** to step them along the line. Vary 2–3 ticks taller (decade marks).
- **Radar node:** concentric rings — outer ring Ø **~44 px** (1.5 px stroke), inner ring Ø **~22 px**,
  solid **dot Ø 8 px** gold `#E6B873`. Add a thin **sweep arm** (a 1-px radial line that rotates once)
  for the "scanning/locking" feel. Subtle, slow.
- **Year label `1977`:** small caps tracking, sits just above the node, off-white, ~22 px.

### C. Main panel (`06_PANEL_pre`)
- **Dimensions:** ~**46% of frame width (≈880 px)** × **38% height (≈410 px)**, positioned
  center-right (so the timeline reads into its left edge and the stamp lives top-right of frame).
- **Fill:** near-black `#0E0B08` at **62–72% opacity**. Add a hair of inner noise (3%) so it doesn't
  look like flat CSS.
- **Outline:** **1.5–2 px** gold `#C9A24B`. **Cut/angled corners** on at least two corners
  (chamfer ~24 px) — do this with the **Rounded/Bevel via path points**, not Round Corners.
- **Inner grid:** faint square grid `#FFFFFF` at **4–6% opacity**, ~48 px cells, masked to fade at
  panel edges. This is the "technical document" texture.
- **Top edge UI detail:** a short row of tick dashes + 1–2 tiny brackets at the top-left of the panel.
  Minimal. This sells "interface" without going HUD.

### D. Main date text (`txt_date`)
- **Content:** `12 مارس 1977`. **Year `1977` colored gold** `#E6B873`; day + month off-white `#F2ECE0`.
- **Hierarchy:** day/year large and equal weight; month slightly smaller is optional. Keep on **one
  line**, centered in the panel, big and readable (cap height ≈ 26–32% of panel height).
- **Tracking:** Arabic 0 to −10 (don't break joins); Latin year +20 to +40.
- **Weight:** Bold / Black for presence, but a clean geometric Bold — not a decorative display face.
- **RTL note:** set paragraph direction Right-to-Left; type the Arabic in a proper Arabic-shaping
  field. For the gold year, either color the run inline or stack a separate `txt_year` layer aligned
  to the year glyphs (more MOGRT-safe — see Section 12).

### E. Archive label box (`lbl_archive_box`)
- **Proportions:** small rounded-rect, ~**230 × 78 px**, anchored to the panel's lower area.
- **Padding:** 16–18 px internal; icon column ~40 px on the (visually leading) side.
- **Icon:** simple document/file glyph, gold stroke 1.5 px, no fill. Keep it line-art.
- **Text hierarchy:** line 1 Arabic `ملف أرشيفي` (gold or off-white, ~20 px);
  line 2 `ARCHIVE FILE` (smaller ~13 px, letter-spaced +120, muted `#A9986E`).

### F. Classified stamp (`05_STAMP_pre`)
- **Placement:** upper-right, **on the paper area**, rotated **−12° to −16°**.
- **Color:** faded archival red `#9E3B2E`.
- **Opacity:** 55–70%. Blend **Multiply** (so paper texture shows through) — this is what makes it
  read as *ink on paper* not a sticker.
- **Distress:** use a grunge/scratch texture as an **alpha matte (Stencil Alpha)** so the ink looks
  cracked and uneven. Text: `سري للغاية` over `CLASSIFIED`, both inside a thin double rectangle.
- It is **background dressing** — never animate it more than a subtle settle + parallax.

---

## 5. COLOR PALETTE

Full table also in `assets/color-palette.md`.

| Role | HEX | Use |
|---|---|---|
| Background black-brown | `#0E0B08` | deepest shadows, panel fill |
| Sepia base | `#1E1813` | mid background |
| Warm document brown | `#3A2E22` | document midtones |
| Gold accent (lines/UI) | `#C9A24B` | panel stroke, label outline, ticks |
| Gold bright (year/node) | `#E6B873` | the year "1977", node dot, highlights |
| Off-white date | `#F2ECE0` | day + month text |
| Muted parchment | `#A9986E` | secondary labels (ARCHIVE FILE) |
| Pale line | `#D9C9A3` | timeline stroke |
| Classified red | `#9E3B2E` | stamp ink |
| Overlay warm light | `#FFCF8A` | light sweep / Add overlays (low opacity) |
| Vignette | `#000000` | edge darkening |

Keep total saturated color to gold + the single red. Everything else is neutral warm.

---

## 6. FONT RECOMMENDATIONS

You need an **Arabic display face + a Latin companion**. Three pairings:

**Option 1 — Easy to find (free / Google + Adobe Fonts):**
- Arabic: **Cairo** (Bold/Black) or **Tajawal** (Bold) — clean geometric, great for numerals + RTL.
- Latin: **Oswald** or **Barlow Condensed** (Medium/SemiBold) for `ARCHIVE FILE` / `CLASSIFIED`.
- Vibe: modern, legible, safe everywhere.

**Option 2 — Premium cinematic look:**
- Arabic: **GE Dinar One** *or* a **29LT** face (e.g. 29LT Zarid Display / 29LT Bukra) — refined,
  editorial, "documentary title" energy.
- Latin: **Founders Grotesk / Söhne / Neue Haas Grotesk** (or Adobe's **Acumin Pro Condensed**).
- Vibe: serious, expensive, restrained.

**Option 3 — Archival/editorial flavor:**
- Arabic: **Aref Ruqaa** (for stamp/label flavor) paired with **Almarai** (Bold) for the date.
- Latin: a slab/typewriter like **Courier Prime** *only* for the stamp & report flavor; keep the
  date Latin numerals geometric.

**Notes:** Use a Black/Bold weight for the date, Regular/Medium for secondary labels. For the stamp,
condensed all-caps reads most "official". Confirm any Arabic face shapes the date correctly before
committing (test `مارس`).

---

## 7. ANIMATION PLAN (second-by-second)

Total 6 s. Frames @25 [/@30].

| Time | Frames | What happens |
|---|---|---|
| **0:00–0:24** | 0–24 [0–29] | **BG in.** Background fades up from black + a slow 1–2% push-in (parallax begins). Faint dust drifts. |
| **0:10–0:40** | 10–40 [12–48] | **Timeline draws in** from the left (Trim Paths). Ticks reveal progressively as the line passes them. |
| **0:34–0:52** | 34–52 [40–62] | **Node activates.** Rings scale up from 0 with overshoot-free ease, dot pops, sweep arm makes one rotation. `1977` label fades up above it. |
| **0:46–1:18** | 46–78 [55–94] | **Panel reveals.** Gold stroke draws (Trim Paths) → fill fades to target opacity → inner grid fades in at 5%. Top-edge UI dashes tick on. |
| **1:10–1:46** | 70–110 [84–132] | **Date appears.** Masked linear wipe reveal L-better-R (respect RTL) + 8% scale settle. Year `1977` gets a 2-frame gold "ink set" brighten as it lands. |
| **1:40–2:06** | 100–126 [120–151] | **Archive label box** scales/fades in (subtle), icon draws, two text lines stagger by 3 f. |
| **2:00–2:20** | 120–140 [144–168] | **Stamp settles** with a tiny scale-down "press" + slight rotation, then a 1-frame opacity flicker (ink hit). Parallax only after. |
| **2:10–6:00** | 130–150 [156–180] | **Hold + life.** Everything settled. Continuous: BG parallax, grain jitter, one slow light sweep across 2:10–4:30, occasional 1-frame UI flicker on the top-edge dashes. Long clean read of the date. |

Feel: *line locks on → node confirms → dossier powers up → record revealed → filed/stamped → hold.*

---

## 8. EXACT ANIMATION TECHNIQUES

**Global easing:** default to **Easy Ease** then shape in the Graph Editor — slow-out/slow-in,
~70–85% influence on the settling side. Travel moves can be sharper out, soft in.

- **Timeline line (`tl_line`):** Shape layer + **Trim Paths** → animate **End 0%→100%**, ease in.
  Add 2 f of *trailing* by offsetting `tl_line_glow` End by +1 f.
- **Ticks (`tl_ticks`):** built with a **Repeater**. Reveal by animating a **Linear Wipe** (transition
  completion) traveling left→right, timed to the line's leading edge. Cheaper than per-tick keys.
- **Radar node:** ring **Scale 0→100%** with *no overshoot* (this is precision, not bounce); dot
  Scale 0→120→100 over 4 f (tiny pop). **Sweep arm:** rotation 0→360° once, ease-out, then fade.
- **Panel stroke:** Trim Paths End 0→100% (start from a corner). **Panel fill:** Opacity 0→target
  with Easy Ease, *starting 4 f after* the stroke begins (stroke leads, fill follows).
- **Inner grid / top UI:** simple Opacity fades; UI dashes can use a quick Linear Wipe.
- **Date text:** **Masked wipe** — a rectangle mask on the text layer animating from covering→clear.
  For RTL, wipe so glyphs appear in reading order (right side first). Add a parented 8% Scale settle
  (1.08→1.00, ease in). Optional per-character via Animator + Range Selector if you want a typed feel
  (keep it fast, ≤10 f total, or it reads cheap).
- **Year "ink set":** a 2-frame Levels/Exposure bump on `txt_year` as it lands (brighten then settle).
- **Archive box:** Scale 1.06→1.00 + Opacity, ease in. Text lines: Opacity + 6 px Position rise,
  staggered 3 f.
- **Stamp:** Scale 1.15→1.00 over 5 f (the "press"), 1-frame Opacity dip then back (ink hit),
  then leave it. Parallax via the master controller, not its own keys.
- **Motion blur:** ON comp-wide; safe on line draw, node, stamp press, scale settles. The date's
  final resting frames must be razor sharp — if blur lingers, shorten the settle.
- **Overshoot rule:** overshoot is for *physical/organic* moves (stamp press, dot pop). UI elements
  that represent *precision* (line lock, rings, panel) get **no overshoot** — they decelerate clean.
- **Expressions vs keyframes:** keyframe all the hero reveals (you want art-directed timing). Reserve
  expressions for ambient life (grain jitter, flicker, parallax) and for MOGRT control links.

**Graph Editor cheats:** for the panel/date settles, drag the incoming handle far right (high
influence) so it glides to a stop. For travel-ins, pull the outgoing handle to ~10% influence for a
quick launch.

---

## 9. EXPRESSIONS

All of these are in `assets/expressions.md` too, with paste locations. Master controls live on the
`90_MASTER_CTRL` null (add via Effect ▸ Expression Controls).

**a) Master null setup** — add to `90_MASTER_CTRL`:
- Color Control → `Accent Gold`
- Color Control → `Accent Gold Bright`
- Slider Control → `Panel Opacity` (0–100)
- Checkbox Control → `Stamp On`
- Slider Control → `Flicker Amount` (0–100)
- Slider Control → `Parallax` (px)

**b) Link panel fill opacity** — paste on `panel_fill` ▸ Opacity:
```javascript
thisComp.layer("90_MASTER_CTRL").effect("Panel Opacity")("Slider");
```

**c) Link an accent color** — paste on any gold stroke ▸ Stroke Color / Fill Color:
```javascript
thisComp.layer("90_MASTER_CTRL").effect("Accent Gold")("Color");
```

**d) Stamp on/off** — paste on `05_STAMP_pre` ▸ Opacity (keeps a base value, multiplies by toggle):
```javascript
base = 65; // your stamp opacity
toggle = thisComp.layer("90_MASTER_CTRL").effect("Stamp On")("Checkbox");
base * toggle;
```

**e) Subtle UI flicker** — paste on `ui_top_detail` (or any UI bit) ▸ Opacity:
```javascript
amt = thisComp.layer("90_MASTER_CTRL").effect("Flicker Amount")("Slider")/100;
base = value;
seedRandom(index, true);
flick = (random() < 0.04*amt) ? (1 - random()*0.6*amt) : 1; // rare dim flicks
base * flick;
```

**f) Grain jitter** — paste on `03_GRAIN` ▸ Position (makes static grain feel alive):
```javascript
seedRandom(index, true);
amp = 4; // px
[ value[0] + wiggle(12, amp)[0]-value[0], value[1] + wiggle(12, amp)[1]-value[1] ];
// simpler: wiggle(12, 4)
```

**g) BG parallax** — paste on `08_BG_pre` ▸ Position:
```javascript
p = thisComp.layer("90_MASTER_CTRL").effect("Parallax")("Slider");
t = time/thisComp.duration; // 0..1
value + [ -p*t, -p*0.4*t ];
```

**h) Auto-resize the archive label box to its text** — paste on the box shape's **Size** property
(Rectangle Path ▸ Size), assuming a text layer `txt_archive_ar` in the same comp:
```javascript
src = thisComp.layer("txt_archive_ar");
r = src.sourceRectAtTime(time, false);
padX = 90; padY = 36; // includes icon column
[ r.width + padX, r.height + padY ];
```
> Pair with a matching expression on the box **Position** if you want it to track the text anchor.
> For the panel-to-date auto-fit, use the same `sourceRectAtTime` pattern reading `txt_date`.

**Common mistake:** `sourceRectAtTime` ignores stroke width and is per-line — for multi-line label
text, measure the larger of the two text layers or wrap them in a precomp and measure that.

---

## 10. EFFECTS & TEXTURES (keep subtle)

| Need | Effect | Settings |
|---|---|---|
| Grain | **Add Grain** (or Noise) | Intensity 0.3–0.5, Soft Light/Overlay, 12–18% |
| Glow | **Glow** on `tl_line_glow` / node only | Threshold high, Radius small, 15–25%. Never on date. |
| Vignette | Adjustment + radial mask, or **Lumetri ▸ Vignette** | −1.2 to −1.6 |
| Blur (depth) | **Camera Lens Blur** / Gaussian on BG layers | 3–12 px graded |
| Light sweep | **CC Light Sweep** or masked gradient solid (Add) | one slow pass, 8–12% |
| Texture/paper | grunge stills as **Multiply** / alpha mattes | for panel + stamp |
| Displacement | **Displacement Map** using a paper texture, tiny amount | ≤4 px, optional, on stamp/date for "printed" feel |
| Scan lines | thin tile (Soft Light, 5%) | optional, very faint, on panel only |
| Chromatic edge | tiny RGB split on the whole comp | ≤1 px, optional cinematic finish |

Rule of thumb: if a viewer *notices* the effect, dial it back 30%.

---

## 11. SOUND DESIGN (matched to Section 7 timing)

| Time | Cue | Character |
|---|---|---|
| 0:00 | **Low cinematic hum / drone** in | sets tension, runs under the whole piece |
| 0:10–0:40 | **Soft whoosh** + faint **paper rustle** | as the line draws and BG settles |
| 0:34–0:52 | **UI tick / locating beep** (soft, analog) | node activation, 1–2 ticks max |
| 0:46–1:18 | **Mechanical "open" / dossier slide** | panel powering up |
| 1:10 | **Subtle riser** resolving on the date | lands as the year sets |
| 2:00 | **Stamp hit** (firm, woody thud + ink) | the press at 2:00–2:06 |
| 2:10→ | hum continues, occasional **archival click** | life during the hold |

Mix: hum −20 LUFS bed, transients (stamp/tick) punch +6–8 dB above bed but never harsh. Place audio
in the `99_AUDIO` folder/layers as placeholders so editors can swap.

---

## 12. BUILD IT AS A TEMPLATE (MOGRT)

**Editable items to expose in Essential Graphics (EGP):**

| Control | Type | Drives |
|---|---|---|
| **Full date** (`12 مارس 1977`) | Source Text | `txt_date` |
| **Year (gold)** | Source Text *or* color run | `txt_year` (recommended separate layer) |
| **Year accent color** | Color → `Accent Gold Bright` | year + node |
| **UI/line accent color** | Color → `Accent Gold` | strokes/ticks/label |
| **Archive label AR** | Source Text | `txt_archive_ar` |
| **Archive label EN** | Source Text | `txt_archive_en` |
| **Timeline year (small)** | Source Text | `tl_year_1977` |
| **Stamp on/off** | Checkbox → `Stamp On` | `05_STAMP_pre` |
| **Panel opacity** | Slider → `Panel Opacity` | `panel_fill` |
| **Parallax amount** | Slider → `Parallax` | `08_BG_pre` |

**How:** Window ▸ Essential Graphics → set Master Comp → drag each property/Source Text/Expression
Control onto the panel → rename clearly (group with EGP headings: *Text · Colors · Options*). Set
slider min/max. Export ▸ **Export as Motion Graphics Template** (.mogrt). Choose "embed fonts" if
licensing allows, otherwise document required fonts in the README.

**Arabic alignment safety:**
- Paragraph direction RTL on every Arabic layer; alignment **center** so longer/shorter dates stay
  centered in the panel.
- Set the text layer **anchor point to its center** (use the auto-resize/centering expression) so a
  longer date grows symmetrically and never clips the panel.
- Prefer a **separate `txt_year`** layer over an inline colored run — inline color runs sometimes
  drop when text is edited in Premiere's EGP, but a separate layer keeps the gold reliable.
- Test with a long date (`23 سبتمبر 1992`) and a short one (`3 مايو 60`) before shipping.

---

## 13. BEST PRACTICAL BUILD METHOD

- **BG as its own precomp** — yes. It's heavy (blur + textures) and you'll reuse/swap it. Pre-render
  a proxy if scrubbing gets slow.
- **One master-controller null** — yes (`90_MASTER_CTRL`). All colors/opacity/toggles live there so
  the MOGRT wiring is one place and nothing is buried in precomps.
- **Split the date?** Keep the *date* as **one line** for layout, but use a **separate `txt_year`**
  layer for the gold (reliability + independent "ink set" animation). So: `txt_date` (day+month) +
  `txt_year`, aligned. This is the sweet spot between "one editable field" and "reliable gold".
- **Timeline vs panel — separate precomps.** They animate independently and the timeline must read
  *into* the panel; separate comps keep timing edits clean.
- **Project hygiene:** color-label folders (BG/Panel/Timeline/Stamp/Audio), lock background layers,
  Reduce Project before delivery, collect files, no orphan footage. Pre-comp anything with >2 effects.

---

## 14. FINAL DELIVERY CHECKLIST

- [ ] **Readability:** date legible at 50% scale and on a phone; gold year clearly distinct.
- [ ] **Cinematic polish:** vignette + grade present; no flat CSS-looking panel; gold reads as accent.
- [ ] **Texture balance:** grain/paper visible but never fighting the type; stamp reads as ink.
- [ ] **Motion smoothness:** all hero moves eased (no linear pops); date sharp on rest; motion blur
      not smearing the read; one-thing-at-a-time pacing holds.
- [ ] **Timing:** reveal complete by ~2:20, clean hold to 6:00; audio cues land on motion.
- [ ] **Template:** all EGP controls work; long + short dates tested; Arabic RTL centered; fonts
      embedded/documented; stamp toggle works.
- [ ] **Export readiness:** no missing footage/fonts; ProRes 422 HQ master + H.264 review; .mogrt
      tested in a clean Premiere project.
- [ ] **Reusability:** swap date/labels/colors in <60 s with no layout break.

---

## 15. OPTIONAL VARIATIONS (same brand)

**1. More archival / paper-heavy** — push paper/handwriting layers forward, lower panel opacity to
~50%, ink-stain edges, heavier grain, stamp larger and more prominent. Gold dimmer. Motion even
slower. Feels like a physical file on a desk.

**2. More sleek documentary UI** — cleaner BG (more blur, less clutter), crisper gold lines, add a
thin top "filing reference" code (e.g. `REF · 1977-0312`), tighter/faster eases, minimal grain.
Feels like a modern Netflix-doc title.

**3. More "classified investigation"** — emphasize the timeline + node (longer scan/lock sequence),
add a faint redaction-bar reveal on the date, blink the CLASSIFIED stamp once, add a low red accent
pulse. Most tense of the three — still no neon/HUD.

---

## BUILD ORDER (do it in this sequence)

1. **Comp + folders + naming** (Section 2/3). Drop in the master null.
2. **Background precomp** — textures, blur, grade, vignette. Get the *mood* right first.
3. **Panel precomp** — fill, stroke, grid, top UI. Static, perfect, *then* animate.
4. **Date type** — `txt_date` + `txt_year`, fonts, hierarchy, centered.
5. **Archive label box** — with auto-resize expression.
6. **Timeline precomp** — line, ticks (Repeater), radar node, year label.
7. **Stamp precomp** — last; it's dressing.
8. **Animate** in Section-7 order: BG → line → node → panel → date → label → stamp → hold.
9. **Global treatment** — grain, light sweep, final grade pass.
10. **Audio** placeholders → **MOGRT** controls → test long/short dates → export.

---

## FAST VERSION (quick execution, ~1–2 hrs)
- Run `assets/Archival-Date-Reveal_Builder.jsx` to scaffold comp + named layers + master null.
- Drop one BG image (blurred + vignette adjustment + grain). Skip multi-layer depth.
- Panel: fill + gold stroke (Trim Paths) + date (`txt_date`/`txt_year`) only. Skip inner grid.
- Timeline: single Trim-Paths line + node rings + `1977`. Skip Repeater ticks.
- Animate just: line → panel stroke → date wipe → label fade. One light sweep, grain on.
- Stamp as a single PNG, Multiply, one settle. Wire date + colors to EGP. Done.

## PREMIUM VERSION (best final result)
- Full layered BG with graded depth blur + dust footage + camera 1–2% parallax via null.
- Panel with chamfered corners, faint grid, inner noise, animated top-edge UI ticks.
- Date: separate gold year with "ink set" brighten + optional 1-px chromatic finish.
- Timeline: Repeater ticks revealed by linear wipe + rotating radar sweep arm + decade marks.
- Stamp: distress alpha-matte, Multiply, press + ink-flicker, parallax.
- Full expression rig on master null, all EGP controls, audio cues placed to timing, ProRes master.
- Tested across 5 real dates; .mogrt validated in clean Premiere.
