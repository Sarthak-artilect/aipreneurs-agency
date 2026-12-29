# Handoff — Sarthak Dhama (portfolio and services site)

_Last updated: 2026-12-29 evening (SD-003 rework)_

## Where we are
**V3 (job SD-003), reworked, is on the review link:** https://sarthak-dhama-v1-review.vercel.app (private, noindex, Vercel project `sarthak-dhama-v1-review`). **V1 production is untouched:** https://sarthak-dhama-v1.vercel.app (tag `v1-room-live`). The owner rejected the first SD-003 delivery from a screenshot (two chairs, PS5, video outside the TV, floating screenshots…). **Confirmed root cause:** the browser, not the painting. The SD-003 deploy overwrote the same `/img` and `/media` URLs that SD-001 had served with a one-year `immutable` cache, so the owner's browser kept the old V1.1 painting and film under the new V3 overlays (reproduced pixel for pixel: `design/sd-003/shots/root-cause-stale-cache.jpg`). Fix: versioned asset folders (`/img/room-v3/`, `/media/v3/`), old URLs deleted (404), `must-revalidate` on `/img` + `/media`. In the same rework, 0 credits: a fourth frame composited onto the desktop painting, the wall panel and pegboard sticker repainted, a taller phone painting (whole room width at 390 and 320), the yellow dots replaced by illumination + one-time labels, a developer diagnostics overlay (`?geo=1`), the TV film fitted exactly to the screen quad, the Creative Lab viewer and rail fixed, a touch "‹ Back" pill, and a clip inventory of the film (`design/sd-003/FILM-INVENTORY.md`). An independent reviewer agent inspected the deployed site four times (fresh browser contexts, its own captures); every blocker it raised was fixed and redeployed, and its verdict is in `design/sd-003/SD-003.md` §10. Report (§7 root cause, §8–8d rounds, §9 Gate C, §11 optional spends), QA scripts, screenshots and recordings: `clients/sarthak-dhama/design/sd-003/`. Credits: 7,374 of the 8,500 cap (none in the rework). Checkpoint tags: `v1.1-review-sd001`, `v3-review-sd003` (first delivery).

| Piece | Where |
|---|---|
| Source | `clients/sarthak-dhama/preview/` (`index.html`, `src/{main,room,os,cards,data,scene,lib,audio,story,lab}.js`, `src/{styles,story,lab}.css`, `public/`) |
| Content | `src/data.js` (projects, `brands`, `film` with `idle`, `gallery` with `frame` cuts, `lab`, `story`); facts from `intake/content/*.ts`; the three LIVE statuses follow the owner's word of 2026-12-29 |
| Geometry | `src/scene.js`: `desk` (5468 × 3072) and `phone` (3072 × 6650) scenes, measured on the paintings (`design/sd-003/GEOMETRY.md`) |
| Hero art | **Versioned folder** `public/img/room-v3/`: `room.webp` + `room-1920.webp` (desktop, four frames), `room-phone.webp` + `room-phone-720.webp` (phone, 3072 × 6650 tall painting), `character.webp` / `character-phone.webp` (breathing cut-outs); sources `intake/room-v3/` (`room-final-4frames.png` is the desktop painting, `room-phone-final-tall.png` the phone painting; `GENERATION.md` has prompts, scores, ledger). Never reuse an old public URL for changed content (see `design/sd-003/SD-003.md` §7) |
| TV film | `public/media/v3/work-film{,-720}.mp4`, `work-film-poster.jpg`, `tv-idle.mp4/.jpg`; project `intake/film/` (FILM.md with the v1 critique, EDL.json, build.py); clip inventory `design/sd-003/FILM-INVENTORY.md` |
| Creative Lab | `src/lab.js`, `src/lab.css`, `public/media/lab/` (silent reel excerpts + posters), `public/img/lab/` |
| Story Time | `src/story.js`, `src/story.css`, `public/media/v3/story/` (film 1080 + 720, poster); production `clients/sarthak-dhama/story/film/` (shots.json, SHOTS, PROMPTS, EDL, QA, LEDGER, MANIFEST, transcript; clips in `shots/`), sheets `story/character/` |
| Audio | `public/media/room-jazz.mp3` only (chime removed) |
| Deploy folders | `clients/sarthak-dhama/deploy/sarthak-dhama-v1/` (production) and `deploy/sarthak-dhama-v1-review/` (review); git-ignored except `vercel.json` (review: `immutable` only for `/assets/`, `/img` + `/media` `max-age=0, must-revalidate`) |
| Diagnostics | `?geo=1` (or `window.__sd.geo(true)`) draws every door box, screen quad with corner coordinates, frame aperture, pin, TV quad, character box and the camera home over the painting; off otherwise. QA scripts in `design/sd-003/qa/` (README there; all take `URL=` and `OUT=`) |

## How to run / ship
- Dev: `cd clients/sarthak-dhama/preview && node ../../../node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4530`
- Build: `node engine/tools/preview.js build sarthak-dhama` → `preview/dist`
- Ship (review): `rsync -a --delete --exclude vercel.json --exclude .vercel preview/dist/ deploy/sarthak-dhama-v1-review/`, then `vercel deploy --prod --yes --scope articlect` from that folder. Production (`deploy/sarthak-dhama-v1/`) only when the owner promotes V1.1 (CLI logged in as sarthak-artilect; repo git email `sarthak@artilect.ai`)
- Screenshots and smoke test: Playwright (Mac Chrome) with `NODE_PATH=$PWD/node_modules`; the SD-003 run clicked every door, played the TV film and Story Time to the end, loaded every hash fresh and after a hash change, at 1920 / 1440 / 1280 / 768 / 390 / 320 and with reduced motion (`design/sd-003/SD-003.md`). Seeking in the films needs a Range-capable static server (python `http.server` has none).

## Open for the owner
1. Open the review link in a fresh browser (or hard-reload: the first look was a stale-cache hybrid), desktop and phone, score it against the SD-003 rubric, then say whether it replaces V1 on the production link.
2. Optional spends (consolidated in `design/sd-003/SD-003.md` §11): blink frame ≈ 75; Story Time retries of c06-s01 / c07-s02; a different premium Burj photograph; a full room regeneration only if the actual V3 (fresh browser) still does not please.
3. Confirm in writing the three LIVE statuses taken on your word (Artilect site, content production, Green Soul agents) so the intake file can be updated to match.
4. Supply the official Green Soul and Amazon Ads marks (typeset placeholders today), the WhatsApp number (`person.whatsapp`), and whether "88 point" means anything (nothing on file).

## Not done / not tested
Real phones, Safari, Firefox, screen readers; the blink frame; Opus Edge in the TV film (store returned 402 at record time; its page now hangs in the fourth frame above the monitor on the desktop painting and in a frame on the phone painting); no genuine recording of an AI agent / automation exists for the film (only three site scrolls in `intake/captures/`).
