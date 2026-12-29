# Artilect AI V1 (artilect.ai)

Review build of artilect.ai. Not connected to the live site, not deployed anywhere.

| Do | Command (in this folder) |
|---|---|
| See V1 | `cd site && python3 -m http.server 4802`, open http://localhost:4802 |
| See today's live version | `cd baseline && python3 -m http.server 4801`, open http://localhost:4801 |
| Rebuild `site/` | `python3 build.py` (needs Pillow) |
| Check every page at five widths | `node qa/check.mjs 4802` |
| Check behaviour, keyboard, form, reduced motion, accessibility | `node qa/behave.mjs` |
| Lighthouse, both builds | `qa/lh.sh`, then `node qa/lh-table.mjs` |

| Folder | Holds |
|---|---|
| `baseline/` | the live site, frozen at commit `65f9ffa`; never edited |
| `src/` | what V1 changes: `content.py` (words), `v1.css`, `v1.js`, `img/`, fonts, video |
| `site/` | the result; generated, never edited by hand |
| `docs/` | plan, claims, reference matrix, asset manifest, QA report, routes, migration and rollback |
| `evidence/` | before and after pictures, hero recording |

Rules: nothing is sent, published, deployed or pushed without the owner. New claims need a line in `docs/CLAIMS.md`.
