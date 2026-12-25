# Underneat Revamp

Concept redesign of **Underneat** (https://underneat.in, lingerie and shapewear, Shopify): brand URL → crawl and assets → audit → design direction → animated working preview → pitch.

Private repo: the brand owns its images and copy. Run instructions for the cloud sessions are in `clients/underneat/CLOUD-BRIEF.md`.

## Status

| Step | State |
|---|---|
| Crawl, assets, gaps | ✅ `clients/underneat/source/` (66 products, 953 images, `missing.md`) |
| Live baseline | ✅ `audit/before/` screenshots, `audit/lighthouse/live-summary.md` |
| Preview scaffold | ✅ `clients/underneat/preview/` (home, `collections/shapewear`, `products/strapless-butt-lifting-bodysuit`) |
| Audit, research, design direction | ✅ `audit/report/`, `research/`, `design/` (Nine to Nine) |
| Owner approval of direction | ✅ 2026-10-26 |
| Build loop + pitch pack | ✅ home 33, collection 33, product 31 /40; `PITCH.md`, `SHOPIFY-IMPLEMENTATION.md`, `audit/report/BEFORE-AFTER.md` |

## Commands

```bash
npm ci && npx playwright install chromium
npm run dev -- underneat                          # live preview
npm run build -- underneat                        # static build -> clients/underneat/preview/dist
node engine/tools/snap.js underneat home          # build, serve, screenshot 1440 / 390 / 390 reduced-motion
node engine/tools/shoot.js <outDir> name=https://url
node engine/tools/contact-sheet.js clients/underneat/source
node engine/crawl/index.js https://underneat.in --slug underneat   # re-crawl (not needed; output is committed)
```

## Layout

| Piece | Where |
|---|---|
| Client config: pages, routes, research file | `clients/underneat/client.json` |
| Crawl output (web images committed, originals local only) | `clients/underneat/source/` |
| Design direction + rubric | `clients/underneat/design/` |
| Preview (Vite + vanilla JS + GSAP + Lenis), sections mirror Shopify OS 2.0 | `clients/underneat/preview/` |
| Crawler, screenshot tools, starter, templates | `engine/` |
| Agents: builder, critic (scores /40), fact checker | `.claude/agents/revamp-*.md` |
| Full loop / one page by hand | `.claude/workflows/revamp-loop.js` · `/revamp-page underneat <page>` |

## Rules

- Never invent product facts, claims, reviews or testimonials. Missing facts become visible `[needs client input]` placeholders.
- Every fact keeps its source. Ratings are quoted only verbatim from `source/`.
- A preview is not a store: cart, checkout and inventory belong to the delivery track.
