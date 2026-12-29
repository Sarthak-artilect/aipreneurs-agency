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
