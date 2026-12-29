# Handoff — Sarthak Dhama (portfolio and services site)

_Last updated: 2026-12-30 (SD-003 round 6: PS5, console boot + gaming sequence, cleaned copy, Rohit photo, jazz v2, discovery hints)_

## Where we are
**V3 round 6 (job SD-003 "final experience polish & PlayStation integration") is on the review link:** https://sarthak-dhama-v1-review.vercel.app (private, noindex, Vercel project `sarthak-dhama-v1-review`, script `assets/home-DHieHi02.js`). **V1 production is untouched:** https://sarthak-dhama-v1.vercel.app. This round (645 credits; 8,019 of the 8,500 cap over the job): a PS5 inpainted into the round-5 masters under a protected mask (new folder `public/img/room-v4/`, night pictures re-derived with the same light map), TV/PS5 click → drawn console boot → a silent 14.7 s original Vice-City-flavoured sequence (`tv-ps5.mp4`) → ambient settle; visitor-facing production commentary removed; Dubai and agency frames simplified; Rohit's photograph replaced with the owner's `~/Downloads/Rohit DP.jpg` (no "Rohit latest" file existed); jazz replaced by a Lyria 3 Pro loop with a rewritten Web Audio engine (off by default, session memory, ducked in Story Time); rotating discovery hints + the caption "Make yourself at home. Everything has a story."; keyboard, lights, Story Time and all round-5 fixes kept. Story Time is **still open** until ChatGPT's subtitle track is integrated (reference package in the private Drive folder https://drive.google.com/drive/folders/1v2LAO1-LthXKf3FRecGAV7pcgMouS33m). Report: `design/sd-003/SD-003.md` §13; independent review pass 7 in `design/sd-003/shots/review-pass7/`.

| Piece | Where |
|---|---|
| Source | `clients/sarthak-dhama/preview/` (`index.html`, `src/{main,room,os,cards,data,scene,lib,audio,story,lab}.js`, `src/{styles,story,lab}.css`, `public/`) |
| Content | `src/data.js` (projects, `brands`, `film` with `idle`, `gallery` with `frame` cuts, `lab`, `story`); facts from `intake/content/*.ts`; the three LIVE statuses follow the owner's word of 2026-12-29 |
| Geometry | `src/scene.js`: `desk` (5468 × 3072) and `phone` (3072 × 6650) scenes, measured on the paintings (`design/sd-003/GEOMETRY.md`) |
| Hero art | **Versioned folder** `public/img/room-v4/` (round 6): `room.webp` + `room-1920.webp` (desktop, four frames + PS5), `room-phone.webp` + `room-phone-720.webp` (phone, 3072 × 6650 tall painting + PS5 shelf), the night pictures and night cut-outs; the day cut-outs `character.webp` / `character-phone.webp` stay in `room-v3/`. Sources `intake/room-v3/round6/` (`room-final-4frames-ps5.png`, `room-phone-final-tall-ps5.png`, masks, `PS5.md`; the large PNGs are git-ignored, local only), light map `intake/room-v3/night/`, `GENERATION.md` has the earlier prompts, scores, ledger. Never reuse an old public URL for changed content (see `design/sd-003/SD-003.md` §7) |
| TV film | `public/media/v3/tv-ps5{,-720}.mp4`, `tv-ps5-poster.jpg` (round 6 gaming sequence; the console boot and the ambient rest state are drawn in `room.js`); stills + `build.sh` in `intake/film/ps5/`; the round-5 `tv-selected` film moved to `intake/film/tv-selected/`; inventory `design/sd-003/FILM-INVENTORY.md` |
| Creative Lab | `src/lab.js`, `src/lab.css`, `public/media/lab/` (silent reel excerpts + posters), `public/img/lab/` |
| Story Time | `src/story.js`, `src/story.css`, `public/media/v3/story/` (`story-film-v2` 1080 + 720, poster, sheet; subtitles: `story.subtitles` in `data.js`, renderer in `story.js`); production `clients/sarthak-dhama/story/film/` (shots.json, SHOTS, PROMPTS, EDL, QA, LEDGER, MANIFEST, transcript; clips in `shots/`), sheets `story/character/` |
| Audio | `public/media/v3/room-jazz-v2.mp3` (round 6 Lyria loop; `intake/audio/round6/MUSIC.md`), engine `src/audio.js` (Web Audio gapless loop, fades, `sessionStorage['sd-music']`, `sd:media` ducking) |
| Deploy folders | `clients/sarthak-dhama/deploy/sarthak-dhama-v1/` (production) and `deploy/sarthak-dhama-v1-review/` (review); git-ignored except `vercel.json` (review: `immutable` only for `/assets/`, `/img` + `/media` `max-age=0, must-revalidate`) |
| Diagnostics | `?geo=1` (or `window.__sd.geo(true)`) draws every door box, screen quad with corner coordinates, frame aperture, pin, TV quad, character box and the camera home over the painting; off otherwise. QA scripts in `design/sd-003/qa/` (README there; all take `URL=` and `OUT=`) |

## How to run / ship
- Dev: `cd clients/sarthak-dhama/preview && node ../../../node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4530`
- Build: `node engine/tools/preview.js build sarthak-dhama` → `preview/dist`
- Ship (review): `rsync -a --delete --exclude vercel.json --exclude .vercel preview/dist/ deploy/sarthak-dhama-v1-review/`, then `vercel deploy --prod --yes --scope articlect` from that folder. Production (`deploy/sarthak-dhama-v1/`) only when the owner promotes V1.1 (CLI logged in as sarthak-artilect; repo git email `sarthak@artilect.ai`)
- Screenshots and smoke test: Playwright (Mac Chrome) with `NODE_PATH=$PWD/node_modules`; the SD-003 run clicked every door, played the TV film and Story Time to the end, loaded every hash fresh and after a hash change, at 1920 / 1440 / 1280 / 768 / 390 / 320 and with reduced motion (`design/sd-003/SD-003.md`). Seeking in the films needs a Range-capable static server (python `http.server` has none).

## Open for the owner
1. Open the review link in a fresh browser, desktop and phone; watch the hints, click the PS5, try the switch with the console in view, turn the music on; confirm `Rohit DP.jpg` was the intended photograph; confirm the licence of the Lyria track and the four stills under the Freepik/Magnific account terms; then say "promote" or list changes.
1b. Story Time subtitles: ChatGPT writes the track from the Drive reference folder; send the `.vtt`/`.srt` back and it goes into `public/media/v3/story/` + `story.subtitles`; then Story Time is validated and closed.
2. Optional spends (consolidated in `design/sd-003/SD-003.md` §11): blink frame ≈ 75; Story Time retries of c06-s01 / c07-s02; a different premium Burj photograph; a full room regeneration only if the actual V3 (fresh browser) still does not please.
3. Confirm in writing the three LIVE statuses taken on your word (Artilect site, content production, Green Soul agents) so the intake file can be updated to match.
4. Supply the official Green Soul and Amazon Ads marks (typeset placeholders today), the WhatsApp number (`person.whatsapp`), and whether "88 point" means anything (nothing on file).

## Not done / not tested
Real phones, Safari, Firefox, screen readers; the blink frame; Opus Edge in the TV film (store returned 402 at record time; its page now hangs in the fourth frame above the monitor on the desktop painting and in a frame on the phone painting); no genuine recording of an AI agent / automation exists for the film (only three site scrolls in `intake/captures/`).
