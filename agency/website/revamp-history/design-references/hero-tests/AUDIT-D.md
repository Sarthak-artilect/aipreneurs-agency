# Hero test D, second pass: audit (2026-11-14)

Page: `d-trio.html` (first pass kept at `d-trio-v1.html`). Measured on an Apple M5, real Chrome with the GPU on, plus WebKit 26 (Safari's engine).

## What was wrong in the first pass
| Finding | Cause | Fix |
|---|---|---|
| 12 fps while the pointer crossed the lines on a 4K screen, 6 fps during a blast; 19 and 31 fps on a MacBook Air | Canvas shadows (`shadowBlur`) on a full-screen 2D canvas at 2x, redrawn every frame | No canvas shadows (glow = wider, fainter strokes); the 2D canvas only redraws while something on it changes |
| 38 fps idle on a 4K screen | The 3D target followed the screen: 3840 x 2160 with 4x MSAA, and the bloom buffers were sized by the pixel ratio twice (`composer.addPass`) | A pixel budget (3.0 MP desktop, 1.4 MP phone) and `composer.setSize` after the passes are added |
| Nothing to catch a slow GPU | Fixed quality | Four quality levels; the scene steps down when frames run late for half a second, judged against the display's own rhythm (60, 120 or 30 Hz) |
| The loop read layout every frame | `getBoundingClientRect` after style writes | Sizes are measured once and on resize; frames only write transforms and opacity |
| The cover moved by `clip-path` | A full-screen repaint per frame | `scaleY` on a flat ember layer, `translate` on the band |
| First pass was only tested at 1440 x 900 @1x | Headless default | `tools/perf-d.mjs` runs MacBook Air @2x, 4K @2x, 1440 @1x and a phone at 4x CPU slowdown |

## Frame rate, before and after (frames per second; worst single frame in ms)
| Screen | Moment | First pass | Second pass |
|---|---|---|---|
| 4K monitor, 1920 x 1080 @2x | idle on the mark | 38 (200) | 60 (17) |
| 4K monitor | pointer across the lines | 12 (950) | 60 (33) |
| 4K monitor | hold to blast | 6 (1250) | 60 (17) |
| MacBook Air, 1470 x 840 @2x | idle on the mark | 57 (50) | 60 (17) |
| MacBook Air | pointer across the lines | 19 (517) | 59 (50) |
| MacBook Air | hold to blast | 31 (300) | 60 (17) |
| Laptop, 1440 x 900 @1x | pointer across the lines | 45 (100) | 60 (33) |
| Phone 390 x 844, CPU 4x slower | idle, scroll, film | 60 (17) | 60 (17) |
| Phone | a finger lands or lifts | one 33 ms frame | one 33 ms frame |

- Headroom: with every 3D frame drawn three times the 4K screen still holds 55 to 59 fps at full quality; at six times the scene steps down one level and holds 60.
- Load: the 3D scene boots in two tasks of about 100 ms in the first half second, behind the cover; the cover's entrance runs on the compositor and is not affected. Phone at 4x slowdown: 250 ms.
- Engine gate `motion-parity.js`: PASS (0 % long frames at 4x slowdown, p95 17 ms, was 33 ms; CLS 0; no sideways scroll; reduced motion ok; no page errors).
- WebKit 26: console clean, same picture, no dropped frames against the display. The cover can stand up to 2.5 s longer on a first visit while shaders compile.

## Reading (tools/layout-d.mjs, 20 screen sizes, 4 resting frames each)
1920 x 1080 down to 1280 x 620, tablets, phones from 430 x 932 to 320 x 568: no text under 14 px, none off screen or under the header, no text on another text or on the mark, no sideways scroll. The mark is framed inside the room the words leave free, so it cannot collide with them at any size. Tablets held upright use the phone layout.

## Other paths checked
Scrolling during the opening (the cover hurries, it does not fight), opening part-way down the page, reduced motion (no opening, no swing), no WebGL (flat ember logo), window resize.

## Not checked
A real phone in the hand, real Safari (WebKit 26 only), Lighthouse, a Windows laptop with an integrated GPU (covered only by the stress run).

## Re-run
```
cd clients/the-aipreneurs/design/hero-tests && node tools/serve.mjs . 4414
node tools/perf-d.mjs http://localhost:4414/d-trio.html out.json mba,4k,fhd,phone      # add ?stress=3 to the url for headroom
node tools/layout-d.mjs http://localhost:4414 <outDir>
node ../../../../engine/tools/motion-parity.js --out <dir> d-trio=http://localhost:4414/d-trio.html
node tools/film-d.mjs <outDir> desk|phone
```

## Third pass (2026-11-14, same day)
Changes: headline centred and arriving in three beats; the resting mark is one solid piece per chevron (the cuts show only while it breaks); shell and ember logo share one outline, bevel and edge lines; the hero gained an eyebrow, a note beside the button and four cells (three services, the team); the long lines fade out before the words and cannot be touched there.
Re-measured on the final code: 60 fps at full quality on MacBook Air @2x, 4K @2x, 1440 @1x and the slowed phone (worst single frame 33 to 67 ms during a pointer sweep); engine gate PASS (p95 17 ms at 4x slowdown); 20 screen sizes pass the reading audit, which now also fails when the 3D stage does not start or the mark is under 150 px; WebKit 26 console clean.
Switches for review: `?headline=swap` (one beat at a time instead of stacking), `?lines=0` (no long lines).

## Fourth pass (2026-11-14): new words only
Set A replaced the headings (see `research/messaging/MESSAGING-FINDINGS.md` Round 6). No animation change. Re-checked: 20 screen sizes pass the reading audit, engine gate PASS (0 % long frames, p95 17 ms). The frame audit was not re-run: only text and layout changed.

## Fifth pass (2026-11-14): owner's words, lines off by default
Main hero heading and sentence replaced with the owner's, team line removed, long lines off by default with a straight parallel variant (`?lines=parallel`). Re-checked: 20 screen sizes pass, engine gate PASS. `tools/perf-d.mjs` and `tools/film-d.mjs` now work on a page without lines; `film-d.mjs` takes a query as its fourth argument.

## Final version (2026-11-14)
Logo first on the landing page, then the headline; no lines around the logo. Full re-run on the final code: reading audit 20 of 20 sizes; engine gate PASS (0 % long frames, p95 17 ms); frame audit 60 fps at full quality on MacBook Air @2x, 4K @2x, 1440 @1x and the slowed phone (worst single frame 50 to 67 ms at the instant a blast starts on desktop); WebKit 26 console clean on desktop and phone. Still not checked: a real phone in the hand, real Safari, a Windows laptop with an integrated GPU.

## On the site (2026-11-14, evening)
Two last changes (logo arrives in the middle then moves to its corner, headline in three lines; a click on the logo blasts it and the page scrolls itself to the film), then the hero was ported into the preview app as `preview/src/sections/hero-d/` and deployed to https://the-aipreneurs-preview.vercel.app.
Checked: test page 20 of 20 sizes and gate PASS; built home page `motion-parity.js the-aipreneurs home` PASS (ratio 0.93, 0 % long frames, CLS 0, reduced motion ok, no page errors); live link loaded on desktop and phone sizes, intro, click, auto-scroll and film all run; the one console warning on the live site (a GSAP empty target in another section) was there before this deploy. Not checked on the live link: the frame audit at 2x, a real phone, real Safari, Lighthouse.

## Second deploy (2026-11-14, late)
Logo stays centred above the headline and shrinks from there on closing; every blast ends in the automatic scroll; the cursor disc shows "Scroll" across the hero screens and "Hold to blast" over the logo. Checked: test page 20 of 20 sizes; built home page gate PASS; live link loaded, opening, disc labels, hold, release, auto-scroll and film all run. Known: the disc keeps its last label until the pointer next moves.

