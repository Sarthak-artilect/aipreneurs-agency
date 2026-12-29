# Handoff — Sarthak Dhama (portfolio and services site)

_Last updated: 2026-12-29 13:10_

## Where we are
**V1.1 (job SD-001) is on a separate review link:** https://sarthak-dhama-v1-review.vercel.app (private, noindex, Vercel project `sarthak-dhama-v1-review`). **V1 production is untouched:** https://sarthak-dhama-v1.vercel.app (tag `v1-room-live`). Everything SD-001 asked for is in the review build: new room painting facing the viewer with every hotspot re-measured, the monitor as a real Work dashboard (brands, roles, captures, statuses), the two-pane laptop thread, the TV's silent "About my work" film cut from real captures and five real reels, the PS5 intro on the TV screen, optional original jazz (off by default), four real frames, and the mug opening SD-002's Story Time player (animatic with a scratch voice, labelled). Notes, test table, placeholders and before/after screenshots: `clients/sarthak-dhama/design/v1-room/SD-001.md` + `shots-sd001/`.

**Job SD-002 (Story Time)** ran in parallel and is PARTIAL: script, character spec, storyboard, shot prompts, credit estimate (≈ 4,580 Magnific credits) and the free animatic are in `clients/sarthak-dhama/story/`; the animated film waits on the owner's approval. Result files live in the agency repo (`collaboration/tasks/SD-001-result.md`, `SD-002-result.md`).

| Piece | Where |
|---|---|
| Source | `clients/sarthak-dhama/preview/` (`index.html`, `src/{main,room,os,cards,data,scene,lib,audio,story}.js`, `src/{styles,story}.css`, `public/`) |
| Content | `src/data.js` (projects with `brand`, `brands`, `film`, `gallery`, `consoleIntro`, `story`), ported from `intake/content/*.ts`; statuses LIVE for the Artilect site, content production and the Green Soul agents follow the owner's chat decision of 2026-12-29, not the intake file |
| Door / frame coordinates | `src/scene.js` (painting px, 5504 × 3072, measured on the V2 painting) |
| Hero art | `public/img/room/room.webp` (3840 w) + `room-1920.webp`; source PNGs `intake/room-v2/` (git-ignored; GENERATION.md kept) |
| Film | `public/media/work-film{,-720}.mp4`, `work-film-poster.jpg`; project `intake/film/` (EDL.json, build.sh, FILM.md; segments git-ignored); captures `intake/captures/` (stills; mp4/png git-ignored) and web copies `public/img/captures/` |
| Audio | `public/media/room-jazz.mp3`, `ps5-chime.mp3` (original, procedural; `intake/audio/`) |
| Story Time | `src/story.js`, `src/story.css`, `public/media/story/`, docs `clients/sarthak-dhama/story/` |
| Deploy folders | `clients/sarthak-dhama/deploy/sarthak-dhama-v1/` (production) and `deploy/sarthak-dhama-v1-review/` (review); git-ignored except `vercel.json` |

## How to run / ship
- Dev: `cd clients/sarthak-dhama/preview && node ../../../node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4530`
- Build: `node engine/tools/preview.js build sarthak-dhama` → `preview/dist`
- Ship (review): `rsync -a --delete --exclude vercel.json --exclude .vercel preview/dist/ deploy/sarthak-dhama-v1-review/`, then `vercel deploy --prod --yes --scope articlect` from that folder. Production (`deploy/sarthak-dhama-v1/`) only when the owner promotes V1.1 (CLI logged in as sarthak-artilect; repo git email `sarthak@artilect.ai`)
- Screenshots and smoke test: Playwright (Mac Chrome) with `NODE_PATH=$PWD/node_modules`; the SD-001 run clicked every door, loaded every hash fresh and after a hash change, at 1440 / 390 / 320 and with reduced motion (`design/v1-room/SD-001.md`)

## Open for the owner
1. Review V1.1 on the review link (desktop and phone), then say whether it replaces V1 on the production link.
2. Decide the SD-002 film: script wording, character design, cel-anime style, budget tier (≈ 4,580 credits), Rohit's OK for his page visuals, final voice.
3. Confirm in writing the three LIVE statuses taken on your word (Artilect site, content production, Green Soul agents) so the intake file can be updated to match.
4. Supply the official Green Soul and Amazon Ads marks (typeset placeholders today), the WhatsApp number (`person.whatsapp`), and whether "88 point" means anything (nothing on file).

## Not done / not tested
Real phones, Safari, Firefox, screen readers; a phone-specific painting; Opus Edge in the film (store returned 402 at record time); the dusk Burj photo (Premium stock, above the credit cap).
