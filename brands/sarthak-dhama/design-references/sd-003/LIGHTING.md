# Lights on / lights off · how the dark room is made from the same painting (SD-003, round 5, 2026-12-29)

**Rule from the owner:** lights on and lights off are the exact same room, character, objects and picture; only the lighting changes. **Method chosen:** a procedural light map over the one master painting. No text-to-image, no image-to-image, no AI relight: the dark picture is `master × F`, where F is a smooth per-pixel light factor. Geometry is therefore identical by construction, not by luck, and the hotspots, screen quads, frame apertures and pin positions in `scene.js` are the same in both states.

## Inputs (the only pictures used)
| Scene | Master painting | Character cut-out (same crop box as the day cut-out) |
|---|---|---|
| Desktop | `intake/room-v3/room-final-4frames.png` 5468 × 3072 | `intake/room-v3/character-cutout.png` box [2315, 914, 1333, 1931] |
| Phone | `intake/room-v3/room-phone-final-tall.png` 3072 × 6650 | `intake/room-v3/character-phone-cutout.png` box [1790, 3896, 1282, 1930] |

## The light map F (per pixel, computed at quarter resolution and bilinearly upsampled)
`F = tint · gamma(1.08) · (1 + Σ glow_i) · (1 − Σ dark_j) · (1 − warm_removal)`
- **tint** `[0.30, 0.33, 0.44]` with a cool cast `[0.80, 0.86, 1.00]` and floor 0.012: the room lights and ceiling spots are off; what is left is blue-grey ambient.
- **glow_i** (ellipse soft-step, centre, radii, gain, colour, falloff) — the light the screens throw: TV `[4571, 986] 1500 × 1150 ×0.85 [.62 .72 .95]` + inner `800 × 600 ×0.45`; monitor `[2056, 1273] 1000 × 640 ×0.95 [.70 .74 .86]`; desk under the monitor `[2056, 1640] 760 × 200 ×0.5`; laptop `[826, 1500] 560 × 360 ×0.6`; the character in the TV light `[2990, 1850] 600 × 1050 ×0.5 [.66 .72 .90]`.
- **warm removal**: the painted lamp pool is found by its warmth (R − B) inside `[1500, 1290] 760 × 600` and `[1400, 1700] 820 × 190` and taken down (`warm_strength 0.9, warm_darken 0.10, warm_gain 0.75, warm_base 0.05`) so the lamp reads as off without a dark blotch.
- **dark_j**: the bulb `[1470, 1179] 48 × 48` and the inside of the shade `[1430, 1255] 110 × 70` go dark.
- Phone map: the same recipe with the phone coordinates (TV `[1537, 2126] 1750 × 1300`, monitor `[1542, 4200] 1050 × 680`, laptop `[365, 4460] 560 × 380`, character `[2431, 4861] 620 × 1050`, lamp pool `[840, 4230] 620 × 520` + `[760, 4640] 660 × 170`, bulb `[819, 4070]`, shade `[780, 4150]`, ceiling spots `[512, 77]` and `[2560, 77]`).
- The character cut-out is multiplied by the crop of the **same** map, so he sits in the same light as the wall behind him.

## Outputs (all under `preview/public/img/room-v3/`, new file names, never overwriting a day asset)
`room-night.webp` 3840 w · `room-night-1920.webp` · `character-night.webp` 1000 w · `room-phone-night.webp` 1440 w · `room-phone-night-720.webp` · `character-phone-night.webp`.

## In the browser (`room.js`, `styles.css`)
- `img#artNight` sits exactly over `img#art` (same box, `position: absolute; inset: 0`) and cross-fades with `opacity` over 1.1 s; the night cut-out sits in the same `.breath` box as the day cut-out with the same breathing animation.
- `#frames` (hung pictures and pinned cards) dims with a CSS filter; two `.lit` quads (monitor quad, laptop quad: the same quads the doors use) add a soft screen-light; the ambient TV canvas and the films are untouched, so **the TV keeps playing through a switch** (checked: currentTime keeps advancing, no reload).
- Controls: the wall switch `button#lightSwitch` (plate on the bare wall, `scene.lightSwitch`, `aria-pressed`, label "Lights off / Lights on", Tab + Space/Enter) and the desk lamp door (`still: true`, so no camera move). State is kept in `sessionStorage` for the session. Reduced motion: no fade.
- Nothing else changes: camera transform, door boxes, screen quads, frame apertures, pins, caption.

## Verification on the deployed review link (`qa/lights-proof.cjs` + `qa/lights-compare.py`, 2026-12-29)
Matched stills from the same camera, UI hidden, after the glint pass; edge maps (top 6 % gradient) compared at every shift within ±3 px.

| View | Edge overlap at (0,0) | Best shift | Files (`shots/round5/lights/`) |
|---|---|---|---|
| Desktop home 1600 × 1000 | 0.725 | **dx 0, dy 0** | `desk-side-by-side.jpg`, `desk-blend-50.jpg`, `desk-edges-overlay.png` |
| Desktop zoom on Sarthak | 0.449 | **dx 0, dy 0** | `desk-zoom-*` |
| Desktop zoom on the monitor | 0.622 | **dx 0, dy 0** | `desk-mon-*` |
| Phone home 390 × 844 | 0.783 | **dx 0, dy 0** | `phone-side-by-side.jpg`, `phone-blend-50.jpg`, `phone-edges-overlay.png` |
| Phone zoom on Sarthak | 0.588 | **dx 0, dy 0** | `phone-zoom-*` |
| Phone zoom on the monitor | 0.745 | **dx 0, dy 0** | `phone-mon-*` |

The overlap is below 1.0 only because a light map changes *edge strength* (a lamp pool that disappears, a screen glow that appears), never edge *position*: the alignment peak is at zero shift in every view. In the browser the overlay geometry was also compared numerically before and after the switch (TV, monitor, character, frame, switch and every door box: identical; camera transform identical). Repeated switching recordings: `recordings/round5/light-switching-desk.mp4`, `light-switching-phone.mp4` (+ sheets).

## Round 6 (2026-12-30) · the same recipe on the round-6 masters
The PS5 (and on the phone painting its shelf) was inpainted into the **day masters** with a protected mask (`intake/room-v3/round6/PS5.md`: every pixel outside the mask byte-identical to the round-5 masters). The night pictures were then **re-derived from those new masters with the unchanged light map** (`intake/room-v3/night/render.py` + `night.py`, jobs `job-desk-r6.json` / `job-phone-r6.json`; no parameter changed), so the console is lit by the TV glow like everything else and sits at the same pixels in both states. Outputs under a **new versioned folder** `preview/public/img/room-v4/` (`room.webp`, `room-1920.webp`, `room-phone.webp`, `room-phone-720.webp`, `room-night*.webp`, `room-phone-night*.webp`, `character-night.webp`, `character-phone-night.webp`); the day character cut-outs are unchanged and stay in `room-v3/`. Proof on the live link: `shots/round6/lights-desktop/` and `lights-phone/` (`lights-compare.py`: alignment peak at zero shift), `recordings/lights.webm` (repeated switching with the camera on the console).
