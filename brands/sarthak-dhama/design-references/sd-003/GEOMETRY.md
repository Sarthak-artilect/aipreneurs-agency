# SD-003 · Geometry of the V3 paintings

Every hotspot, screen and frame aperture in `preview/src/scene.js` was measured on the painting itself, in painting pixels.
Nothing was carried over from the V2 painting.

## Method
| Step | Tool | What it gave |
|---|---|---|
| 1 | `grid.py` (PIL): gridded crops of the painting, 100 px lines, labels every 500 px | Rough position of every object, read by eye |
| 2 | `measure.py` (numpy flood fill from a seed pixel) | Exact bounds of each screen (luminance band 18–175 inside the black bezel line), each mat aperture (±28 luminance from the seed, clamped to the frame), each pegboard card (luminance > 150 inside its ink outline) |
| 3 | Extreme-point search on the flood component | The four corners of the two laptop screens (they are trapezoids, the only non-rectangular screens) |
| 4 | Overlay render of all boxes on a ⅓-size copy | Visual check of every measurement before it went into `scene.js` |
| 5 | Browser screenshots at 1920 · 1440 · 1280 · 768 · 390 · 320 and zoomed shots of every door | Check that frames, pins, the TV loop and the monitor glow sit on the paint |

Scripts: `/private/tmp/…/scratchpad/qa/{grid.py,measure.py}` at the time of the job; both are short and reproducible (see this file's numbers).

## Desktop painting · `intake/room-v3/room-final-3frames.png` · 5468 × 3072
`room-final.png` is the generated painting (4 frames). His head crossed the lower-left frame (the only mandatory gate the painting failed),
so that frame was taken off the wall in `room-final-3frames.png`: a harmonic fill of the frame and its shadow with the wall's own grain,
touching no character pixel (the cut-out's alpha was the keep-mask). 0 credits. Three frames hang on the desktop painting, four on the phone.

| Element | Measured (x, y, w, h) or quad | Notes |
|---|---|---|
| Monitor screen | 1651, 1047, 811 × 453 | rectangle, fill 1.00 |
| Monitor door box | 1620, 1010, 905 × 690 | bezel + stand |
| Laptop screen | TL 625,1382 · TR 996,1372 · BR 1028,1617 · BL 655,1637 | trapezoid |
| Laptop door box | 600, 1355, 590 × 380 | lid + base |
| TV screen | 4036, 622, 1071 × 729 | rectangle, fill 1.00 (16:9 = 1.47 as painted) |
| TV door box | 3995, 595, 1140 × 780 | bezel |
| Frame TL aperture (tall) | 2883, 454, 199 × 307 | burj |
| Frame TR aperture (landscape) | 3294, 443, 285 × 196 | aipreneurs |
| Frame BL aperture (landscape) | 2890, 978, 289 × 201 | removed (head overlap) |
| Frame BR aperture (tall) | 3386, 851, 205 × 317 | rohit-page |
| Frames door box | 2800, 370, 860 × 890 | |
| Pegboard outer | 520, 475, 800 × 715 | door box |
| Pegboard cards | 600,592,144×195 · 850,592,144×199 · 1075,587,148×197 · 602,918,149×200 · 849,908,142×193 · 1081,920,142×191 | pins 1–6 |
| Character (man + chair) | 2315, 914, 1333 × 1931 | cut-out registered pixel-exact |
| "Me" door box | 2980, 990, 480 × 900 | head and torso |
| Mug | 2460, 1540, 170 × 160 | door; steam box 2500, 1370, 110 × 190 |
| Phone on desk | 1225, 1660, 180 × 80 | |
| Notebooks | 1460, 1640, 290 × 100 | |
| Bean bag | 4140, 2216, 1245 × 856 | second door to the TV film |
| Focus | 2734, 1536 | the painting is 16:9, so it shows whole on a 16:9 screen |

## Phone painting · `intake/room-v3/room-phone-final.png` · 3072 × 5504
| Element | Measured | Notes |
|---|---|---|
| TV screen | 753, 490, 1568 × 981 | door box 740, 476, 1595 × 1010 |
| Monitor screen | 1095, 2812, 895 × 485 | door box 1075, 2795, 930 × 665 |
| Laptop screen | TL 132,3160 · TR 540,3153 · BR 599,3444 · BL 163,3469 | door box 110, 3140, 610 × 400 |
| Frame TL (tall) | 2045, 1793, 227 × 352 | burj |
| Frame TR (landscape) | 2501, 1781, 323 × 223 | aipreneurs |
| Frame BL (landscape) | 2057, 2383, 318 × 225 | opus |
| Frame BR (tall) | 2608, 2245, 223 × 347 | rohit-page |
| Frames door box | 1960, 1700, 945 × 995 | |
| Pegboard outer | 137, 1828, 895 × 802 | |
| Pegboard cards | 236,1960,157×214 · 509,1961,158×217 · 758,1956,158×214 · 236,2317,167×219 · 508,2306,156×213 · 764,2319,153×209 | |
| Character (man + chair) | 1790, 2750, 1282 × 1930 | cut-out `character-phone-cutout.png` (Magnific remove-background, 3 credits) |
| "Me" door box | 2350, 2820, 650 × 1000 | |
| Mug | 1960, 3360, 175 × 145 | steam 1995, 3190, 110 × 180 |
| Phone on desk | 755, 3470, 170 × 70 | |
| Notebooks | 980, 3430, 335 × 115 | |
| Bean bag | 1741, 4612, 1331 × 892 | |
| Focus | 1536, 2900 | a 390 × 844 screen shows 83 % of the width, centred |

## Frame assets
Apertures are tall ≈ 0.65 or landscape ≈ 1.44 on both paintings, so one set of frame cuts serves both:
`frame-burj.jpg` (centre crop), `frame-rohit.jpg` (top), `frame-aipreneurs.jpg` (page hero, top), `frame-opus.jpg` (page hero, top), 800–900 px wide.
Each is mapped onto its aperture with the same projective `matrix3d` as the screens, so it stays inside the mat at every zoom.

## Layers (front to back)
doors → screens (TV) → life (character cut-out breathing, steam, monitor sheen) → frames (hung pictures, pinned cards) → the painting.
The cut-out sits above the frames so nothing drawn on the wall can ever paint over him.
