# SD-003 QA scripts (Playwright, Mac Chrome; Node 26)

Run from the repo root so Playwright resolves: `cd sarthak-dhama-site && NODE_PATH=$PWD/node_modules URL=https://sarthak-dhama-v1-review.vercel.app/ OUT=/path/for/outputs node clients/sarthak-dhama/design/sd-003/qa/<script>`. Local runs need a Range-capable static server for the end-of-film tests: `python3 range-server.py preview/dist 4532` (python's plain `http.server` cannot seek).

| Script | What it checks / produces |
|---|---|
| `smoke.cjs` · `smoke-phone.cjs` | every door, TV currentTime progression, Lab rail + viewer, Story autoplay, deep links, overflow, console errors (1440 × 900 · 390 × 844 touch) |
| `shots.cjs` | opening view at 1920 / 1440 / 1280 / 768 / 390 / 320 + zoomed objects |
| `geo-shots.cjs` | the `?geo=1` diagnostics overlay at three sizes + six zooms |
| `record.cjs` · `tv-record.cjs` · `phone-record.cjs` | recordings: desktop tour + laptop, TV click → film end → room (with the video-vs-screen rect check), phone tour |
| `story-end.cjs` | Story Time autoplay → end hold → room, reopen, Esc, TV end → idle, reduced motion, phone inline |
| `stale.cjs <old.webp> <out.jpg>` | reproduces the stale-cache hybrid that caused the rejection |
| `fix-shots.cjs` · `fix2-shots.cjs` · `fix3-shots.cjs` | the per-round regression checks: 390 door bounds, Lab viewer video-inside-stage at four sizes, phone TV Back pill, travel-recap portrait, 768 glint vs caption |
| `frame4.py` · `measure.py` · `grid.py` · `wallfix.py` | painting tools: the fourth-frame composite, flood-fill aperture measurement, gridded crops, the wall-panel / sticker harmonic fill |
| `v4-check.cjs` (`URL= OUT= [PHONE=1]`) | round 5: lights off/on through the switch and the lamp (geometry of every overlay identical, camera unmoved, night art + cut-out loaded, keyboard, state kept on reload), ambient canvas, showcase film plays and survives a switch, no controls, Escape; the four frames with their content; board six LIVE cards; the Rohit page; Story Time v2 autoplay + the subtitle renderer with a local test track (the two subtitle checks fail by design on the deployment, where no track is served) |
| `lights-proof.cjs` · `lights-compare.py` | matched day/night stills from the same camera (UI hidden, after the glint), zooms on Sarthak and the monitor, a recording of repeated switching; the Python script writes side-by-side, 50 % blend and edge overlay and reports the edge-map alignment peak within ±3 px |
| `tab-scroll.cjs` (`URL= OUT=`) | round 5c, reviewer finding N1: 14 Tabs during the film and 10 in the frames close-up, desktop and phone; asserts `#room.scrollTop` stays 0, the TV rect does not move, the film keeps rolling |
| `r6-check.cjs` (`URL= OUT= [PHONE=1]`) | round 6, 34 checks: room-v4 paintings served, the PS5 door, discovery hints (first at ~2.5 s, one at a time, inside the viewport, moving on, stopped by a press and staying off, no camera move, nothing opened), no production commentary in gallery / board / desktop / project copy, Dubai and agency copy, the new Rohit assets in every view and the old ones unreferenced, PS5 click → camera on the TV → boot → silent sequence inside the screen → lights off keeps it playing → settle with the ambient canvas → Escape returns, music off by default / on after a click / remembered / resumes after a gesture on reload / off again, reduced motion, no page errors |
| `boot-frames.cjs` (`URL= OUT= [PHONE=1]`) | home shot, the console close-up lit and dark, and frames of the boot and the sequence at 0.5 / 1 / 1.5 / 2 / 2.4 / 3.2 / 6 / 10 / 14 / 17 s after the PS5 click |
| `r6-record.cjs` (`URL= OUT= [PHONE=1]`) | recordings, one context at a time: PS5 → boot → sequence → settle; the discovery hints in a fresh context then a click interrupting them; repeated light switching with the camera on the console |
| `../../intake/film/ps5/build.sh` | builds `tv-ps5.mp4` from the four stills (ffmpeg zoompan + xfade + vignette) |

