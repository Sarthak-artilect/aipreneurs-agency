# KK-001 evidence folder (2026-12-25)

| Folder / file | What |
|---|---|
| `before/` | preview home before the job: desktop 1440, phone 390, phone reduced-motion (snap.js) |
| `after/` | the same three after the job |
| `live-2026-12-25/` | the live store on 2026-12-25: home, Luna, Medusa at phone 390 (2×) and desktop 1440, first screen and full page; `shots.json` |
| `qa/` | `kk001-qa.mjs` output: `qa.json`, 320 px first screens, manifesto film at 390 / 1440 / reduced, founder clip idle and playing at 390 / 1440, bag drawer |
| `sell-probe/` | Revamp Engine sell-probe on the built home page (`home.json`, filmstrip `home.jpg`) |
| `QA-2026-12-25.md` | the QA report with actual results and untested cases |

Scripts: `engine/tools/kk001-shots.mjs`, `engine/tools/kk001-qa.mjs` (both in this repo). Rebuild: `node engine/tools/preview.js build kritika-khurana-jewels`; serve `preview/dist` on any static server for a local review.
