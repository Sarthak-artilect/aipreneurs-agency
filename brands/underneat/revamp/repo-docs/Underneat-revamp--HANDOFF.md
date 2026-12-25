# Handoff — Underneat Revamp

_Last updated: 2026-10-26_

## Where we are
**Stage 4: Run B done (2026-10-26, cloud), pitch pack on `main`.** Next: Sarthak reviews the preview and the pitch, then the founder walkthrough.

| Run B output | Result |
|---|---|
| Home | 33/40, fact-check pass. Local polish pass: 33 → 33 + final text fixes (founder portrait, verbatim H1, returns in trust strip) |
| Collection (shapewear) | 33/40, fact-check pass, ship-ready (32 → 30 → 33) |
| Product (strapless bodysuit) | **34/40**, fact-check pass, ship-ready after the local polish pass (31 → 33 → 34): finished reviews band, Add to bag above the fold at 390, new `pdp-nine` 9 AM/9 PM band |
| Lighthouse preview vs live | desktop perf 98–99, a11y 96–100, 0 console errors; **mobile perf 73–78 (target 85)**, caused by client-side rendering + Google Fonts; see `audit/report/BEFORE-AFTER.md` |
| Pitch pack | `clients/underneat/PITCH.md`, `SHOPIFY-IMPLEMENTATION.md` (≈ 29 dev-days), `audit/after/*.png` |

| Run A output | Where |
|---|---|
| A1 audit: home, collection, product, founder SUMMARY | `clients/underneat/audit/report/` |
| A2 research: 13 references, 12 patterns (live fetches blocked, all claims cite search results) | `clients/underneat/research/lingerie-shapewear-references.md` |
| A3 direction **Nine to Nine** (draft) + rubric rows 1-2 | `clients/underneat/design/` |

| Done | Where |
|---|---|
| Crawl: 66 products (63 real), 55 collections, 953 product images, 12 product pages, policies, 20 blog articles | `clients/underneat/source/` |
| Gaps + client questions (materials missing on 54 products, ₹0 items, ratings rule) | `source/missing.md` |
| Live screenshots 1440 + 390 | `clients/underneat/audit/before/` |
| Live Lighthouse: mobile perf 71/74/71, a11y 86/82/89 (home / collection / product); JS errors on every page | `audit/lighthouse/live-summary.md` |
| Preview scaffold: home, `collections/shapewear`, `products/strapless-butt-lifting-bodysuit` (builds clean) | `clients/underneat/preview/` |
| Cloud brief with the Run A and Run B prompts | `clients/underneat/CLOUD-BRIEF.md` |

## Next steps
1. ✅ Direction approved: Nine to Nine with the cream→cocoa shift · founder band with a photo slot · fit finder shows the size first (no phone gate).
2. ✅ Run B done. **Sarthak:** review `PITCH.md` + the preview (`npm run dev -- underneat`). Polish pass done locally (2026-10-26). Remaining LOW/MED critic notes: product source captions read like a wireframe (pdp-nine, pdp-reviews, pdp-details), the faint pdp-nine clock rule on desktop, the washed-out 'Shape it right' graphic on desktop, a bad crop on the nipple-cover pair card, a tiny founder portrait on home (file is only 330×440), 'Low/Mid' vs source 'Light/Medium' compression wording. Client must confirm the founder photo (identified by the live filename Kusha_JPG.jpg).
3. Client questions to carry into the pitch: shipping threshold ₹999 vs ₹1000, delivery 7–8 vs 2–4 days, plus DESIGN-DIRECTION §6.

## Decisions made
- Direction approved: Nine to Nine, founder band with photo slot, fit finder size-first (Sarthak, 2026-10-26).
- One folder + one repo per brand (Sarthak, 2026-10-26). The engine is copied in, not shared.
- Pages chosen from the data: the Shapewear collection (23 products) and the Strapless Butt Lifting Bodysuit (41 photos, the most-reviewed piece on the live site). Run A may change them with a stated reason.
- The live site's ratings may be shown only verbatim from `source/`.

## Gotchas
- **Playwright in cloud (fixed):** the container can't download Chromium 1193. `engine/tools/launch.js` now falls back Chrome → bundled → preinstalled `/opt/pw-browsers/chromium*`; `shoot.js` and `hero-states.js` use it. Override with `PW_CHROMIUM_PATH`. If the setup script's `playwright install` fails, the run can continue.
- Cloud sessions commit to a `claude/*` branch, not `main`. Merge (ff) locally or tell the run to push to `main`.
- Real price floor is ₹399 (three tapes), not ₹499. New client questions are in DESIGN-DIRECTION §6.
- `Agent` with `isolation: remote` from a local session ran on this Mac and does not use cloud credits. Launch from claude.ai/code.
- The gh account must be Sarthak-artilect. AIPRENEURS07 gets "Repository not found".
