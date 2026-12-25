# Before / after: live store vs Seven Swipes preview

Lighthouse 12.8.2, system Chrome headless (`--headless=new`), default settings, the same method as `audit/lighthouse/live-summary.md`: **mobile** = Lighthouse default (Moto G Power, simulated slow 4G, 4× CPU slowdown, 412 px); **desktop** = `--preset=desktop`. Run 2026-11-16 unless marked.

- **Live:** shop.recodestudios.com. Home from 2026-11-15 (`live-home-*.report.json`); collection and product run 2026-11-16 (`live-collection-*`, `live-product-*`), one run each.
- **Preview:** `npm run build -- recode`, served with `npx vite preview` on localhost:4173 (`preview-<page>-<device>.json` / `.html`). Each mobile page ran twice. Kept: home run 2 (90; run 1 scored 91, LCP 3.4 s, TBT 18 ms; we kept the lower one); collection and product run 1 (both runs were identical: 81 / 81 and 86 / 86).

## The table

| Page | Device | | Perf | FCP | LCP | TBT | CLS | A11y | Best pr. | SEO* | JS (transfer) | Total weight | Requests |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | Mobile | Live | **11** | 5.0 s | 7.5 s | 5,073 ms | 0.319 | 78 | 71 | 83 | 4,765 KiB | 8,893 KiB | 475 |
| | | Preview | **90** | 2.2 s | 3.3 s | 7 ms | 0.001 | 100 | 100 | 58* | 82 KiB | 317 KiB | 20 |
| Home | Desktop | Live | **48** | 2.0 s | 2.0 s | 168 ms | 0.570 | 77 | 74 | 75 | 5,273 KiB | 9,130 KiB | 646 |
| | | Preview | **99** | 0.7 s | 0.8 s | 0 ms | 0.001 | 100 | 100 | 58* | 87 KiB | 296 KiB | 19 |
| Collection | Mobile | Live | **24** | 7.7 s | 63.9 s † | 3,853 ms | 0.078 | 74 | 71 | 75 | 5,559 KiB | 10,399 KiB | 713 |
| | | Preview | **81** | 3.1 s | 4.1 s | 0 ms | 0.001 | 98 | 100 | 58* | 33 KiB | 613 KiB | 31 |
| Collection | Desktop | Live | **60** | 0.7 s | 13.9 s | 187 ms | 0.012 | 75 | 74 | 75 | 5,382 KiB | 9,247 KiB | 690 |
| | | Preview | **97** | 0.8 s | 1.1 s | 0 ms | 0.002 | 98 | 100 | 58* | 33 KiB | 1,025 KiB | 50 |
| Product | Mobile | Live | **30** | 3.3 s | 17.8 s | 2,409 ms | 0.050 | 75 | 71 | 75 | 6,184 KiB | 9,697 KiB | 720 |
| | | Preview | **86** | 2.4 s | 3.7 s | 0 ms | 0.002 | 100 | 100 | 58* | 34 KiB | 486 KiB | 24 |
| Product | Desktop | Live | **62** | 0.7 s | 4.4 s | 200 ms | 0.024 | 80 | 74 | 75 | 6,186 KiB | 9,754 KiB | 763 |
| | | Preview | **97** | 0.8 s | 1.2 s | 0 ms | 0.001 | 100 | 100 | 58* | 34 KiB | 1,407 KiB | 59 |

\* **SEO 58 on the preview is on purpose.** The only two failing checks are `is-crawlable` (the preview carries `noindex,nofollow` so a concept never competes with the real store in Google) and `robots-txt` (the local server has none). Every other SEO check passes. On Shopify neither applies.

† **Live collection LCP 63.9 s:** the largest thing Lighthouse saw paint on a phone was a **popup image** (`dynamic_for_mobile`), not a product. Time to interactive on live phones: 66 s (home), 64 s (collection), 64 s (product); preview: 3.3 s, 4.2 s, 3.8 s.

### Other numbers worth showing

| | Live home (mobile) | Preview home (mobile) |
|---|---|---|
| Third-party vendors | 36 (47 on desktop) | 1 (Google Fonts) |
| DOM nodes | 6,654 | 757 |
| Speed Index | 17.2 s | 2.2 s |
| Layout shift sources | fraud marquee, category grid, Judge.me medals, queue overlay | none above 0.002 |

## Read this honestly: the conditions are not identical

| Difference | Effect on the comparison |
|---|---|
| Preview runs on **localhost**; live runs on Shopify's CDN over the real internet | Lighthouse's simulated throttling (150 ms RTT, 1.6 Mbps on mobile) is applied to both, so the gap is mostly real, but a live server adds real TTFB variance the preview never sees. |
| Live carries **36 apps**: checkout (Shopflo, Cashfree, Razorpay), reviews (Judge.me), chat, loyalty, pixels, GTM | The preview has **none** of them. A Shopify build keeps at least Judge.me, GTM and the checkout scripts, so expect the real theme to land below these preview numbers. The point stands: the theme is not what makes the store slow; the apps are (`SHOPIFY-IMPLEMENTATION.md` §4 plans which go). |
| Preview is a static build of 3 pages; live is a full store with cart, account and search | The bag, search and Quick Add are mocks in the preview (search loads a lazy catalogue file). |
| Live runs are one run each; live home is from the day before | Live scores move a lot run to run with that many third parties; treat them as "about", not exact. |

## Why the preview is not 95+ on mobile yet

**Update 2026-11-16, fonts self-hosted** (`preview-<page>-mobile-selfhosted-fonts.json`, performance only, 2 runs each, identical): home **99** (LCP 2.1 s), collection **87** (LCP 4.1 s, FCP 1.3 s), product **93** (LCP 3.2 s). All three now pass the ≥ 85 mobile budget. The table above is the earlier run with Google Fonts.

**Update 2026-11-26, sell-path pass** (`preview-home-mobile-pm-pass.json`, `preview-home-desktop-pm-pass.json`, `preview-collection-mobile-pm-pass.json`; median of 3): the hero no longer holds the scroll and 8 bestseller cards now sit on screens 1–2. Home mobile **95** (runs 95 / 95 / 92; FCP 1.5 s, LCP 2.9 s, TBT 20 ms, CLS 0.021, 457 KiB, 27 requests). Home desktop **100** (LCP 0.7 s, CLS 0, TBT 0 ms). Collection mobile **87** (LCP 4.0 s, CLS 0). The first build of the pass scored 85 on home: one bestseller picture was 1000 × 1499 px (163 KB) and the grid cards loaded eagerly. Resizing that picture to 480 px wide (23 KB) and lazy-loading the cards below the first row brought it back to 95.

Before that fix the preview passed the budget on home (≥ 85: **90**) and product (**86**), and was **4 points under it on collection (81)**. The cause is the same on all three pages: LCP "render delay" of 3.0 to 3.6 s, with zero load delay and almost no JS work (TBT 0 to 18 ms).

| Cause | Evidence (Lighthouse `render-blocking-resources`) | Fix in the Shopify build |
|---|---|---|
| **Fonts from Google Fonts**: a render-blocking stylesheet on a third origin, then the font files on a fourth | ≈ 850 ms of the delay on every page | Self-host the two families as woff2 Latin subsets, preload them, `size-adjust` fallbacks (already in the direction §4.10; the preview kept Google Fonts for speed of building) |
| **CSS chain**: `main.css` + page CSS block the first paint | ≈ 150 + 300 ms | Inline the first-screen CSS in Liquid; section CSS loads with each section |
| **Client-side rendering below the fold**: everything after the first section is built by JS after load | Not on the LCP path (the H1, the Sunday crayon, the first card and the first packshot are prerendered as static HTML), but it adds main-thread work at load on 4× CPU | On Shopify every section is server-rendered Liquid; JS only adds motion |
| **Collection shows 23 cards at once** with card images sized for desktop | 613 KiB on mobile vs 317 KiB on home | `image_url` widths + `sizes` per card; lazy below the first two rows |

## What the measurements prove for the pitch

| Before (live) | After (preview) |
|---|---|
| Home on a phone: score **11**, page usable at **66 s** | Score **95** after the sell-path pass (99 before it moved the bestsellers up), largest picture painted at **2.9 s** |
| **5 s** of blocked main thread on a phone | **20 ms** |
| **8.9 MB** and **475** requests to open the home page | **457 KB** and **27** requests |
| Layout jumps (CLS 0.32 phone, 0.57 desktop) | Effectively none (0.021 phone, 0 desktop) |
| Home on a phone: **3.8 screens** of scrolling before the first product with a price; **0** products in the first 3 screens | **0.2 screens**; **10** products with a price and Add to bag in the first 3 screens |
| Accessibility 74–80 | 98–100 |
