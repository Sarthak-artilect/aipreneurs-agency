# Artilect AI V1 (artilect.ai)

Review build of artilect.ai. Not connected to the live site. Review link, hidden from search engines: https://artilect-ai-revamp.vercel.app (Vercel project `artilect-ai-revamp`, 2026-12-29).

| Do | Command (in this folder) |
|---|---|
| See V1 | `cd site && python3 -m http.server 4802`, open http://localhost:4802 |
| See today's live version | `cd baseline && python3 -m http.server 4801`, open http://localhost:4801 |
| Update the review link (only on the owner's word) | `deploy/review.sh` |
| Rebuild `site/` | `python3 build.py` (needs Pillow) |
| Check every page at five widths | `node qa/check.mjs 4802` |
| Check behaviour, keyboard, form, reduced motion, accessibility | `node qa/behave.mjs` |
| Check that no original service is lost | `python3 qa/parity.py` |
| Before/after pictures and loops of job 003 | `node qa/evidence-003.mjs shots`, `… loops`, then `python3 ../../qa/boards-003.py` in `evidence/art-ai-003` |
| Before/after pictures of job 004 | `node qa/evidence-004.mjs` ("before" needs the build of tag `art-ai-003` on port 4803: `node qa/evidence-004.mjs before`), then `python3 ../../qa/boards-004.py` in `evidence/art-ai-004` |
| Lighthouse, both builds | `qa/lh.sh`, then `node qa/lh-table.mjs` |

| Folder | Holds |
|---|---|
| `baseline/` | the live site, frozen at commit `65f9ffa`; never edited |
| `src/` | what V1 changes: `content.py` (words), `v1.css`, `v1.js`, `img/`, fonts, video |
| `site/` | the result; generated, never edited by hand |
| `docs/` | plan, claims, reference matrix, asset manifest, QA report, routes, migration and rollback |
| `evidence/` | before and after pictures, hero recording |

Rules: nothing is sent, published, deployed or pushed without the owner. New claims need a line in `docs/CLAIMS.md`.
