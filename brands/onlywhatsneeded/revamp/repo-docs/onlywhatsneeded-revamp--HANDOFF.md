# Handoff — Only What's Needed Revamp

_Last updated: 2026-11-05_

## Where we are
**V2 in build (W0 c1c048f; W1 product accepted at 33/40, d2b535e; W2 Shop All accepted at 33/40, cedbb00; W3 home PASS 35/40, 49fdcab; W4 pitch pack 62c7294 (PITCH.md, BEFORE-AFTER.md V2, audit/lighthouse/v2-summary.md, audit/after-v2/, IMPLEMENTATION ~75 dev-days). Next: Sarthak reviews V2 by eye at 390 first, then pitch the brand.)** Owner rated V1 5/10 and named The Whole Truth as the bar. Three audits + the phone motion gate are in `audit/report/V1-*.md`, `research/twt-teardown.md`, `audit/motion-parity/`. The V2 plan is `design/V2-PLAN.md` (approved 2026-11-03 with 5 decisions, see below). W0 built: type scale/tokens, `stamp` / `store-card` / `trust-strip` / `sticky-bar` components, lazy bag drawer + search, header rewrite, shop bars, badge-free cut-outs (`preview/scripts/cutouts-v2.mjs`), footer `<details>` with the 15 client inputs. W0 gates: build OK, snap clean, parity home 0.94 / collection 2.13 / product 0.92 (all PASS). Placeholder lines above the footer: home 3, collection 2, product 6. JS gz: home 63, collection 63 (+9.4 Flip on first filter), product 72.

| Stage | State |
|---|---|
| 0 Intake (folder, repo, engine copy) | ✅ |
| 1 Crawl + live baseline | ✅ Next.js adapter, 7 products, Lighthouse (mobile 52–64, desktop NO_LCP on home and product) |
| 2 Scaffold (pick pages, new-client) | ✅ shop-all, whey-protein-2 | |
| 3–5 Audit, research, direction + motion plan | ✅ audit 47 issues, 11 refs (9 award), Front of Pack + motion plan | |
| Owner gate: approve direction | ✅ Front of Pack; democracy + blue whey; live-text numbers with footnotes; system body font; build locally | |
| 6 Build loop | ✅ home 27→30→31→32 (extra round), Shop All 28→31→32, product 30→31→32 | |
| 7 Pitch pack | ✅ preview Lighthouse mobile 90/91/97, desktop 100, a11y 100; PITCH.md, IMPLEMENTATION.md (~53 dev-days), BEFORE-AFTER.md | |
| 8 Owner review + refine | 🔄 V1 = 5/10 → V2 approved; W0 ✅ c1c048f; W1 product ✅ d2b535e (owner accepted 33/40 after 2 rounds: CRO 18/20, facts pass, parity 1.21, LH mobile 97 / a11y 100; phone stamp beat to revisit at owner review); W2 Shop All ✅ cedbb00 (owner accepted 33/40: feel 5, mobile 3 from a phone filter-landing bug; CRO 19/20, facts pass, parity 1.36); W3 home ✅ 49fdcab (35/40 PASS: brand 5, mobile 5, facts 5; CRO 20/20; LH mobile 96 / a11y 100; parity 1.3); W4 pitch pack ✅ 62c7294 → owner review by eye, phone first | |
| 9 Feed learnings back to Revamp-Engine | |

## Next steps
0b. Open from W3 (polish, not blocking): desktop Unfold end frame leaves ~360 px empty blue above the pouch; chapter index bar hides logo/bag after the hero (add logo + bag, desktop Order now); phone Unfold 10 % label soft; ch-04 odometer digits bleed while rolling; ~60 px empty in tiles 03/05 and ~200 px blue band before ch-04 at 390. Concentrate group = cocoa packs only, labelled "· Cocoa" (unflavoured 26g stays under Whey).
0a. Open from W2 (revisit at owner review): phone filter tap from inside the grid lands the first result ~130 px under the sticky rail (scroll target ignores rail/header/collapse offsets); sticky bar says "+ 1 kg whey" while Plant is filtered; 0.4 s scroll-to-grid reads as a jump; blank white cards in grid row 2 while revealing at 1440; settled chip header at 1440 is dense. Engine: motion-parity misses moments in the first ~500 px of a phone scroll and crashes on a URL path as page name.
0. (done in W2) Carry from W1 into W2: shared store card sends size "24g · 1 kg" (use the pack size from the title, like the PDP) and has no data-track on Shop All/home quick-add; FAQ row should read "See 10 more questions (answers to come)" (13 distinct, one cancel question repeats); small links (View results, All FAQs, ¹) under 44 px; header "Vote" collides with the dot pill at 1440; Pairs shaker image blurry. Phone Seven Stamps beat reads as a glitch (critic): revisit at owner review.
1. W1 product V2 (V2-PLAN §5): builder → critic ∥ fact-checker ∥ CRO reviewer (20-item checklist, ★ blocking) ∥ parity gate → fix ≤ 2 rounds; commit with the four scores. Then W2 Shop All, W3 home, W4 pitch pack V2. Ship bar: rubric ≥ 34 (no dimension < 4), CRO ≥ 17/20 with ★ met, parity PASS, ≤ 1 placeholder line per component and none above the footer where a fact exists, Lighthouse mobile ≥ 85, fact pass.
2. W1 must-knows from W0: PDP tile 1 → `cutout('hero')` 1600 w then re-measure `PACK_STRIP` in `lib/stamps.js`; Seven Stamps → `stamp()` component; title Archivo not mono; bars write DOM only on change (per-scroll writes caused 30 s screenshot stalls); video-poster-1-fork crop generated but not wired; shaker needs a client PNG (bundles compose pouch + V1 shaker crop).
3. Request the 15 client inputs (V2-PLAN §9) in parallel.
4. Stage 9 after V2: feed research (incl. the TWT teardown as a category UX table), prerender plugin, stamp/flap/card helpers and the CRO reviewer into the engine.

## Decisions made
- 2026-11-03 V2: full V2 on all 3 pages; whey-blue panel behind the pouch at frame 0; **keep the small ¹ marks visible** (dashed placeholders fold into the footer); split "Add to bag | Buy now" bar on PDP + slim "Shop protein" bar on home/Shop All; request the 15 client inputs now, build in parallel. All local, no cloud session.

## Gotchas
- V1 lesson: rubric 32/40 + Lighthouse 90+ still read 5/10. Audit by eye and by CRO checklist before calling a page done. The rubric needs a visible-impact row.
- Competitor captures (`research/twt/capture/js`, `slices`) are gitignored (24 MB). Study only.
- The preview server for audits: `npx vite preview clients/onlywhatsneeded/preview --port 4400 --strictPort` (vite's `--root` flag doesn't exist).
- Not Shopify: a Next.js platform (Mosaic Wellness). Crawl data comes from `__NEXT_DATA__` (`engine/crawl/nextdata.js`). Template leftovers (hair gummies, ashwagandha) are NOT facts.
- Lighthouse: use system Chrome (`CHROME_PATH=/Applications/Google Chrome.app/...`); the Playwright Chromium fails.
- Run B writes `IMPLEMENTATION.md` (widget map), not the Shopify doc.
- Don't AI-upscale label crops: an upscaler would redraw the label text.
