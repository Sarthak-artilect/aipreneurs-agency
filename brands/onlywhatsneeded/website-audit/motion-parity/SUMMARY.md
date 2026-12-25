# Phone motion parity: V2 summary

Tool: `engine/tools/motion-parity.js` (rules: `library/motion/MOBILE-PARITY.md`). It scrolls each page at 1440 and 390 (phone CPU throttled 4×), counts motion events and pixel change per section, and checks smoothness, layout shift and the reduced-motion fallback. Reports: `home.json`, `collection.json`, `product.json` (filmstrips: `*.jpg`).

## Result

| Page | Run | Phone / desktop motion (bar ≥ 0.60) | Long frames on the 4× phone (bar ≤ 10 %) | Frame p95 | CLS desktop / phone | Sideways scroll | Reduced motion: nothing hidden | Page errors | Gate |
|---|---|---|---|---|---|---|---|---|---|
| Home | 2026-11-05 | **1.30** | 0 % | 17 ms | 0 / 0 | 0 px | ✅ | none | **PASS** |
| Shop All | 2026-11-03 | **1.37** | 0 % | 33 ms | 0 / 0 | 0 px | ✅ | none | **PASS** |
| Product | 2026-11-03 | **1.21** | 1.1 % | 33 ms | 0 / 0 | 0 px | ✅ | none | **PASS** |

V1 for comparison: home 1.44 PASS, Shop All 0.62 (borderline), product **0.57 FAIL** (Seven Stamps barely moved on a phone). Shop All was recorded as 1.36 in the W2 commit; the stored report reads 1.37 (rounding between runs).

## Where the phone motion lives (pixel change per section, desktop → phone)

| Page | Moment | Desktop | Phone | Read |
|---|---|---|---|---|
| Home | Hero / The Unfold | 0.04 | 0.46 | Phone Unfold fills the screen (110 svh with tile hold) |
| Home | Our Products cards | 0.51 | 0.48 | Same feel |
| Home | "Which protein is mine?" | 0.33 | 0.55 | Same feel |
| Home | Closing band | 0.23 | 0.43 | Same feel |
| Shop All | The Colour Code (`ccode`) | 0.18 | **0** | Blind spot (below): it plays in the phone's first screen, before the first sample |
| Shop All | Grid (`shop`) | 0.41 | 0.48 | Same feel |
| Shop All | Compare | 0.09 | 0.14 | Same feel |
| Product | Seven Stamps | 0.21 | 0.14 | Phone at 67 % of desktop (V1: barely moved) |
| Product | Pairs with | 0.34 | 0.40 | Same feel |

## Known blind spot

| Gap | Effect | How it was covered |
|---|---|---|
| The phone run samples late: its first stop after 0 is at ~600–740 px (Shop All 604, product 740), so a moment inside the first ~500 px of a phone scroll is not measured | Shop All's Colour Code reads 0 on the phone although it plays | Judged by eye from frame captures (`audit/ccode/ccode-390-*.png`) and owner review; Shop All accepted at 33/40 |
| A URL path as the page name crashes the tool | Use page keys (`home`, `collection`, `product`) | Engine fix noted for stage 9 |

Ratios above 1.0 mean the phone shows more pixel change than desktop for the same scroll, not that it is "better"; the gate only guards against phones losing motion.
