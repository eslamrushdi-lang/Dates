# Expressions — Archival Date Reveal

Copy-paste ready. Master controls live on the `90_MASTER_CTRL` null
(add via **Effect ▸ Expression Controls**). Alt/Option-click the stopwatch of the target
property, then paste.

---

## 0. Master null — controls to add (on `90_MASTER_CTRL`)
- Color Control → **Accent Gold**
- Color Control → **Accent Gold Bright**
- Slider Control → **Panel Opacity** (0–100)
- Checkbox Control → **Stamp On**
- Slider Control → **Flicker Amount** (0–100)
- Slider Control → **Parallax** (px)

---

## 1. Panel fill opacity ← master
Paste on `panel_fill` ▸ **Opacity**:
```javascript
thisComp.layer("90_MASTER_CTRL").effect("Panel Opacity")("Slider");
```

## 2. Accent color ← master
Paste on any gold **Stroke Color** / **Fill Color** (use "Accent Gold Bright" for year/node):
```javascript
thisComp.layer("90_MASTER_CTRL").effect("Accent Gold")("Color");
```

## 3. Stamp on/off
Paste on `05_STAMP_pre` ▸ **Opacity** (base value × toggle):
```javascript
base = 65; // your stamp opacity
toggle = thisComp.layer("90_MASTER_CTRL").effect("Stamp On")("Checkbox");
base * toggle;
```

## 4. Subtle UI flicker
Paste on `ui_top_detail` (or any UI element) ▸ **Opacity**:
```javascript
amt  = thisComp.layer("90_MASTER_CTRL").effect("Flicker Amount")("Slider")/100;
base = value;
seedRandom(index, true);
flick = (random() < 0.04*amt) ? (1 - random()*0.6*amt) : 1; // rare dim flicks
base * flick;
```

## 5. Grain jitter
Paste on `03_GRAIN` ▸ **Position** (makes static grain feel alive):
```javascript
wiggle(12, 4); // freq 12/s, amplitude 4px
```

## 6. Background parallax ← master
Paste on `08_BG_pre` ▸ **Position**:
```javascript
p = thisComp.layer("90_MASTER_CTRL").effect("Parallax")("Slider");
t = time / thisComp.duration; // 0..1 over the comp
value + [ -p*t, -p*0.4*t ];
```

## 7. Auto-resize the archive label box to its text
Paste on the box shape's **Rectangle Path ▸ Size** (reads `txt_archive_ar` in same comp):
```javascript
src  = thisComp.layer("txt_archive_ar");
r    = src.sourceRectAtTime(time, false);
padX = 90;  // includes icon column
padY = 36;
[ r.width + padX, r.height + padY ];
```

## 8. Center a text layer on its own content (RTL-safe growth)
Paste on a text layer ▸ **Anchor Point** so longer/shorter dates stay centered:
```javascript
r = thisLayer.sourceRectAtTime(time, false);
[ r.left + r.width/2, r.top + r.height/2 ];
```

## 9. Radar sweep arm — one rotation then stop
Paste on `tl_node_radar` sweep group ▸ **Rotation** (starts at t0, change to your in-point):
```javascript
t0 = 1.4;   // start time (s)
dur = 0.8;  // one sweep duration
t = clamp((time - t0)/dur, 0, 1);
ease(t, 0, 1) * 360;
```

---

### Notes / gotchas
- `sourceRectAtTime` ignores stroke width and measures per text block; for the two-line label,
  measure the wider line or wrap both lines in a precomp and measure that.
- Keep `seedRandom(index, true)` so flicker/grain are deterministic per render.
- After wiring colors to the master null, the EGP color pickers should drive everything in one place.
