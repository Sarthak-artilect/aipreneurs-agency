# Handoff — Sarthak Dhama (portfolio and services site)

_Last updated: 2026-12-25 17:20_

## Where we are
**V1 "the room" is live:** https://sarthak-dhama-v1.vercel.app (private, noindex). Built 2026-12-25 from the owner's brief "Portfolio Website — V1 Reverse-Engineered Build": the vivektiwari.com concept (a painted room you pan and zoom; objects open a desktop, cards, a lab) rebuilt with Sarthak's content. Notes, reverse-engineering table, placeholders and screenshots: `clients/sarthak-dhama/design/v1-room/`.

The earlier gate (sell plan, looks A/B/C of 2026-11-29) is superseded by this brief; V2 (story, journey, deeper positioning) comes after the owner reacts to V1.

| Piece | Where |
|---|---|
| Source | `clients/sarthak-dhama/preview/` (`index.html`, `src/{main,room,os,cards,data,scene,lib}.js`, `src/styles.css`, `public/`) |
| Content | `src/data.js`, ported from `intake/content/*.ts`, `timeline.md`, `newsletter.md` |
| Door / frame coordinates | `src/scene.js` (painting px, 5504 × 3072) |
| Hero art | `public/img/room/room.webp` (3840 w) + `room-1920.webp`; source PNG `intake/room-hero-source.png` (git-ignored) |
| Deploy folder | `clients/sarthak-dhama/deploy/sarthak-dhama-v1/` (git-ignored except `vercel.json`) |

## How to run / ship
- Dev: `cd clients/sarthak-dhama/preview && node ../../../node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4530`
- Build: `node engine/tools/preview.js build sarthak-dhama` → `preview/dist`
- Ship: copy `dist/.` into `deploy/sarthak-dhama-v1/`, then `vercel deploy --prod --yes --scope articlect` from that folder (CLI logged in as sarthak-artilect; repo git email `sarthak@artilect.ai`)
- Screenshots: `node /path/to/shoot-site.cjs <url> <outdir>` with `NODE_PATH=$PWD/node_modules` (Playwright, Mac Chrome); the script used today is recorded in `design/v1-room/V1-ROOM.md` §5

## Open for the owner
1. React to V1 (desktop and phone): the room, the desktop, the laptop thread, the pegboard, the lab.
2. WhatsApp number → `person.whatsapp` in `src/data.js` (Book a call then opens WhatsApp).
3. Newsletter: 3 or 4 sent; may the institutions be named in My path.
4. V2 brief: story, journey, personal narrative.

## Not done / not tested
Real phones, Safari, Firefox, screen readers; a phone-specific painting; a live "lock screen" on the monitor; the lamp as a light switch.
