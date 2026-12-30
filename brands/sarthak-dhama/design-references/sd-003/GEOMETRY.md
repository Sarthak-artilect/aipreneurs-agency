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

## Desktop painting · `intake/room-v3/room-final-4frames.png` · 5468 × 3072 (rework; `room-final-3frames.png` was the first delivery)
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

## Phone painting · `intake/room-v3/room-phone-final-tall.png` · 3072 × 6650 (rework: 1,146 px of wall inserted at y = 215, under the cornice; every coordinate below is in the original 5504-tall painting and sits 1,146 px lower in the tall one, as `scene.js` has it)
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

## Rework (2026-12-29, evening) · what changed in the geometry

| Item | Value | How |
|---|---|---|
| Fourth frame, desktop painting | outer **1845,520 – 2300,867** (455 × 347) · aperture **1933,597 · 285 × 196** | The top-right frame (measured outer 3206,366 – 3661,713, scan of lum < 70 along y = 541 and x = 3436) copied with its mat and its soft shadow (right/bottom band carried as a darkening ratio over the destination wall) to the wall above the monitor, centred on the monitor's x (2072), bottom 143 px above the bezel top (1010). `scratchpad qa/frame4.py`; output `room-final-4frames.png`. |
| Door `frame4` | box **1835,510 · 480 × 370** · `to: { card: 'gallery', arg: 'opus' }` · fit 0.5 | Hangs the Opus Edge capture (`frame-opus.jpg`, 900 × 625, same 1.45 ratio as the aperture). The phone painting already had four frames; unchanged. |
| Asset paths | `/img/room-v3/*`, `/media/v3/*`, `/media/v3/story/*` | Every file whose content changed under a name the SD-001 deploy had served (`room.webp`, `room-1920.webp`, `work-film*.mp4`, `work-film-poster.jpg`, `story-poster.jpg`) now lives under a versioned folder; the old names are gone (404). `vercel.json`: `immutable` only for `/assets/` (Vite hashes those); `/img` and `/media` are `max-age=0, must-revalidate`. |
| Caption | bottom-left over the rug: `left clamp(24px, 10vw, 210px)`, `bottom clamp(14px, 2.4vh, 26px)`, h1 `clamp(30px, 2.5vw, 44px)` | Clears the desk, the laptop and the plant at 1920 × 1080, 1440 × 900, 1280 × 720 and 768 × 1024; phone sizes in `styles.css` (≤ 760 px, ≤ 360 px, ≤ 640 px tall). |
| Indicators | no dots | Hover / focus-visible / one-time `.lit` pass: 1.5–2 px warm outline + soft glow + the small label. The pass runs once, 2.4 s after load, 420 ms apart, never after the first touch, never under reduced motion. |
| Diagnostics | `?geo=1` or `window.__sd.geo(true)` | An SVG in painting coordinates inside the scene (so it pans and zooms with it): cyan door boxes, magenta screen quads with the four corner coordinates, green frame apertures, yellow pins, red TV quad, orange character box, the camera home point, and an info strip (painting size, viewport, k, z, counts). Off unless asked for. Shots: `shots/geo/`. |
| Film inside the TV (deployed) | video rect = screen quad rect = `152,60 · 1149 × 782` at 1440 × 900 | `recordings/tv-playback.mp4`, log of `tv-record.cjs`. |
| Upright tablets | `narrow()` is also true when the viewport is taller than 1.08 × its width and narrower than 1100 px | 768 × 1024 takes the tall painting; the phone painting's home focus is (1536, 2450) so the TV stays in view at that aspect. |
| Wall repaint | desktop x 2478–2618 · y 1085–1548; phone x 1972–2102 · y 2870–3352; pegboard sticker x 1150–1182 · y 1138–1178 | harmonic fill from the border plus the wall's own grain (`qa/wallfix.py`); nothing else changed |
| Tall phone painting | `room-phone-final-tall.png` 3072 × 6650 | A 1,146 px band of wall inserted at y = 215 (a vertical blend between the seam rows plus the wall's grain), so the painting's aspect (0.462) matches a 390 × 844 phone and nothing is cut at the sides; every phone-scene y in `scene.js` is the measured value + 1146; home focus (1536, 3300). |

## Round 5 (2026-12-29, night) · frames remapped, a switch, a second lighting state
- **Frame subjects** (apertures unchanged): desktop centre frame above the monitor `[1933,597]–[2218,793]` = **The AiPreneurs agency** (`frame-agency.jpg`, 1200 × 825, centre crop of the the-aipreneurs-v3 hero capture); top right `[3294,443]–[3579,639]` = **Opus Edge**; the Burj and Rohit frames keep their apertures. Phone: the `aipreneurs` slot `[2501,2927]–[2824,3150]` now shows the agency; Opus keeps its slot. The School store frame leaves the wall (the School stays in the board, the TV film and the project pages).
- **Light switch plate** (CSS, not painted): desktop `lightSwitch: [3790, 1330, 78, 122]` on the bare wall between the Rohit frame and the TV; phone `[1480, 3240, 84, 132]` on the bare wall between the pegboard and the frames. Same coordinates in both lighting states.
- **Lamp door**: desktop `[1300, 1040, 300, 280]`, phone `[740, 3960, 300, 300]`, both `still: true` (no camera move). No overlap with the monitor door (`x ≥ 1620` desktop, `x ≥ 1075` phone).
- **Night layer**: `img#artNight` over `img#art`, same box; night cut-out in the same character box; `.lit` quads = monitor quad and laptop door quad. Derivation and alignment proof: `LIGHTING.md`.
- `?geo=1` now also draws the switch box (light green).

## Round 6 (2026-12-30) · the console
Paintings move to `preview/public/img/room-v4/` (same sizes; only the console region changed: desktop px 4505–4781 × 1490–1819, phone px 1187–1853 × 3430–3651 in the tall painting). No existing door, quad, aperture, pin or camera value changed. One door added:

| Door | Desktop (5468 × 3072) | Phone (3072 × 6650) | Behaviour |
|---|---|---|---|
| `ps5` "Turn on the console" | box `[4495, 1480, 300, 345]` (console 4518–4644 × 1503–1801, DualSense to x 4767) | box `[1185, 3420, 675, 235]` (console on a shelf 1200–1839 × 3444–3612, under the switch at y 3240–3372) | `to: { tv: true }` with `cam` = the TV door box, so the camera frames the **TV** (`enter()` uses `d.cam || d.box`) and the boot plays on the screen |


## Round 8: phone monitor quad corrected
The painting is unchanged. The outline of the monitor glass in the phone painting (3072 × 6650) was slightly off its bezel; before round 8 it only carried a glow, now it carries the lock screen. New quad, in `scene.js` (two places): `(1110,3973) (1951,3973) (1951,4444) (1110,4444)`. No other coordinate changed.
