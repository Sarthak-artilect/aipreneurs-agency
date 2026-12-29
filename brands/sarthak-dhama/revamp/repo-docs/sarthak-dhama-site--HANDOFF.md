# Handoff — Sarthak Dhama (portfolio and services site)

_Last updated: 2026-12-29 16:00_

## Where we are
**V3 (job SD-003) is on the review link:** https://sarthak-dhama-v1-review.vercel.app (private, noindex, Vercel project `sarthak-dhama-v1-review`). **V1 production is untouched:** https://sarthak-dhama-v1.vercel.app (tag `v1-room-live`). SD-003 supersedes SD-001/SD-002: a new front-facing painting with Sarthak seated in the gaming chair (plus a 9:16 phone painting), every hotspot and aperture measured from scratch (`design/sd-003/GEOMETRY.md`), the Creative Lab on the laptop (PS5 removed), the re-cut 47.8 s silent TV film with an idle loop, the dusk Burj in a frame, and Story Time as a real 109 s silent animated short opened from the mug. Report, QA table, rubric, credits (7,374 of the 8,500 cap) and open points: `clients/sarthak-dhama/design/sd-003/SD-003.md` (+ `shots/`, `recordings/`). Checkpoint before the job: tag `v1.1-review-sd001`.

| Piece | Where |
|---|---|
| Source | `clients/sarthak-dhama/preview/` (`index.html`, `src/{main,room,os,cards,data,scene,lib,audio,story,lab}.js`, `src/{styles,story,lab}.css`, `public/`) |
| Content | `src/data.js` (projects, `brands`, `film` with `idle`, `gallery` with `frame` cuts, `lab`, `story`); facts from `intake/content/*.ts`; the three LIVE statuses follow the owner's word of 2026-12-29 |
| Geometry | `src/scene.js`: `desk` (5468 × 3072) and `phone` (3072 × 5504) scenes, measured on the paintings (`design/sd-003/GEOMETRY.md`) |
| Hero art | `public/img/room/room.webp` + `room-1920.webp` (desktop), `room-phone.webp` + `room-phone-720.webp` (phone), `character.webp` / `character-phone.webp` (breathing cut-outs); sources `intake/room-v3/` (`room-final-3frames.png` is the desktop painting; `GENERATION.md` has prompts, scores, ledger) |
| TV film | `public/media/work-film{,-720}.mp4`, `work-film-poster.jpg`, `tv-idle.mp4/.jpg`; project `intake/film/` (FILM.md with the v1 critique, EDL.json, build.py) |
| Creative Lab | `src/lab.js`, `src/lab.css`, `public/media/lab/` (silent reel excerpts + posters), `public/img/lab/` |
| Story Time | `src/story.js`, `src/story.css`, `public/media/story/` (film 1080 + 720, poster, sheet); production `clients/sarthak-dhama/story/film/` (shots.json, SHOTS, PROMPTS, EDL, QA, LEDGER, MANIFEST, transcript; clips in `shots/`), sheets `story/character/` |
| Audio | `public/media/room-jazz.mp3` only (chime removed) |
| Deploy folders | `clients/sarthak-dhama/deploy/sarthak-dhama-v1/` (production) and `deploy/sarthak-dhama-v1-review/` (review); git-ignored except `vercel.json` |

## How to run / ship
- Dev: `cd clients/sarthak-dhama/preview && node ../../../node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4530`
- Build: `node engine/tools/preview.js build sarthak-dhama` → `preview/dist`
- Ship (review): `rsync -a --delete --exclude vercel.json --exclude .vercel preview/dist/ deploy/sarthak-dhama-v1-review/`, then `vercel deploy --prod --yes --scope articlect` from that folder. Production (`deploy/sarthak-dhama-v1/`) only when the owner promotes V1.1 (CLI logged in as sarthak-artilect; repo git email `sarthak@artilect.ai`)
- Screenshots and smoke test: Playwright (Mac Chrome) with `NODE_PATH=$PWD/node_modules`; the SD-003 run clicked every door, played the TV film and Story Time to the end, loaded every hash fresh and after a hash change, at 1920 / 1440 / 1280 / 768 / 390 / 320 and with reduced motion (`design/sd-003/SD-003.md`). Seeking in the films needs a Range-capable static server (python `http.server` has none).

## Open for the owner
1. Review V3 on the review link (desktop and phone) against the SD-003 rubric, then say whether it replaces V1 on the production link.
2. Optional spends: the blink frame (≈ 75 credits); Story Time retries of c06-s01 and c07-s02 (the two 7/10 shots).
3. Confirm in writing the three LIVE statuses taken on your word (Artilect site, content production, Green Soul agents) so the intake file can be updated to match.
4. Supply the official Green Soul and Amazon Ads marks (typeset placeholders today), the WhatsApp number (`person.whatsapp`), and whether "88 point" means anything (nothing on file).

## Not done / not tested
Real phones, Safari, Firefox, screen readers; the blink frame; Opus Edge in the TV film (store returned 402 at record time; its page hangs in a frame on the phone painting only); the 320 × 568 hero copy covers much of the room.
