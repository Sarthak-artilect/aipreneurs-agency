# Born Good: before and after

Live site borngood.in (audited 2026-11-15) against the built preview (stage 6 final, measured 2026-11-16). Paths are relative to `clients/borngood/`.

**Read this first.** The preview numbers are **local runs**: the production build (`npm run build -- borngood`) served from this laptop by a small static server with gzip, measured with Lighthouse 12.8.2 and system Chrome, simulated throttling (mobile = the default Moto G profile on slow 4G, desktop = `--preset=desktop`). They are not from a hosted URL. The live numbers are the same Lighthouse version and settings against borngood.in (`audit/lighthouse/live-summary.md`, one run per page). A hosted preview adds real network time, so expect its numbers to move a little once it is deployed.

## 1. Speed (Lighthouse)

Mobile preview = median of 2 runs (with two runs the median is their mean; both runs are listed where they differ). Desktop = 1 run.

| Page | Form | | Perf | LCP | TBT | CLS | Weight | Requests |
|---|---|---|---|---|---|---|---|---|
| Home | mobile | live | 16 | 6.9 s | 2,640 ms | 0.312 | 5.6 MB | 402 |
| | | **preview** | **95.5** (95, 96) | **2.7 s** (2.8, 2.6) | **26 ms** | **0.001** | **0.28 MB** | **20** |
| Home | desktop | live | 74 | 1.2 s | 110 ms | 0.222 | 5.7 MB | 420 |
| | | **preview** | **100** | **0.7 s** | **0 ms** | **0.006** | **0.38 MB** | **28** |
| Collection | mobile | live | 25 | 13.9 s | 1,380 ms | 0.243 | 4.4 MB | 359 |
| | | **preview** | **95** (95, 95) | **2.8 s** | **0 ms** | **0.001** | **0.35 MB** | **28** |
| Collection | desktop | live | 82 | 1.4 s | 110 ms | 0.110 | 4.4 MB | 365 |
| | | **preview** | **100** | **0.8 s** | **0 ms** | **0.002** | **0.54 MB** | **41** |
| Product | mobile | live | 46 | 3.9 s | 2,560 ms | 0.086 | 5.0 MB | 557 |
| | | **preview** | **98** (98, 98) | **2.3 s** | **0 ms** | **0.000** | **0.25 MB** | **17** |
| Product | desktop | live | 76 | 1.4 s | 200 ms | 0.080 | 4.3 MB | 439 |
| | | **preview** | **100** | **0.6 s** | **0 ms** | **0.000** | **0.41 MB** | **27** |

Other categories, preview: accessibility 100 on every page and form except home desktop (96); best practices 100 mobile, 96 desktop. **SEO reads 63 on every preview page only because the preview is deliberately marked `noindex`** (Lighthouse "Page is blocked from indexing"); it is not a site fault and comes off at launch. Live SEO is 77–85.

Reports: `audit/lighthouse/preview-<page>-mobile.json` (run 1), `preview-<page>-mobile-run2.json` (run 2), `preview-<page>-desktop.json`.

### The honest gap: home and collection LCP on phones (2.7 s and 2.8 s; target under 2.5 s)

| What Lighthouse shows (mobile, run 1) | Home | Collection | Product |
|---|---|---|---|
| Server response (simulated) | 453 ms | 452 ms | 452 ms |
| Image download | 238 ms | 361 ms | 112 ms |
| **Render delay** (image is in, page has not painted it) | **2,092 ms** (75 %) | **1,970 ms** (70 %) | 1,722 ms (75 %) |
| First paint (FCP) | 1.7 s | 1.7 s | 1.7 s |
| Render-blocking CSS (one 22 KB file) | ~300 ms | ~300 ms | ~300 ms |

The hero photo is preloaded and arrives in about 0.25 s; what holds the paint back is the motion code (GSAP, ScrollTrigger, Flip, about 64 KB gzipped in the shared bundle) and the catalogue data loading and running before the first frame, plus one blocking stylesheet. Nothing here is third-party: the preview loads 0 third-party requests. This is known engine work (split the motion code so it loads after first paint, inline the critical CSS); it is not a page-design problem. Earlier runs during the build loop measured the same pages at 2.7–3.3 s, so treat 2.6–3.3 s as the range for these two pages until that work lands. The product page, which loads less motion code before paint, is already under the 2.5 s line (2.3 s).

What changed against live: the main image on Clothing Care appears **11.1 s sooner** (13.9 → 2.8 s), on home **4.2 s sooner** (6.9 → 2.7 s); scripts no longer block the page (1.4–2.6 s → 0–26 ms); nothing shifts while loading (CLS 0.24–0.31 → 0.001); each phone page is about **13–20 × lighter** (5.6 / 4.4 / 5.0 MB → 0.28 / 0.35 / 0.25 MB) and makes about **13–33 × fewer requests** (402 / 359 / 557 → 20 / 28 / 17).

## 2. Conversion

CRO score out of 20 against `engine/templates/CRO-CHECKLIST.md`. Live: the auditor's scores (`design/CRO-SPEC.md` §3). Preview: the `revamp-cro-reviewer`'s final score in the build loop, plus `node engine/tools/cro-probe.js borngood home collection product` run 2026-11-16 (`audit/cro-probe/<page>.json`).

| Page | CRO live | CRO preview | ★ items failed, live | ★ items failed, preview | Design rubric (preview) |
|---|---|---|---|---|---|
| Home | 9 / 20 | **19.5 / 20** | 1, 2, 11 | none | 33 / 40 |
| Collection | 9 / 20 | **20 / 20** | 1, 2, 11 | none | 33 / 40 |
| Product | 9.5 / 20 | **20 / 20** | 1, 5, 11 | none | 37 / 40 |

### The three phone numbers (390 × 844, first screen ends at 844 px)

| # | Number | Live | Preview | Probe field |
|---|---|---|---|---|
| 1 | Product page: Add to cart / Add to bag | 1,204 px = 1.4 screens down, 225 × 47 px, no price on it | **737 px = 0.9 screens, inside the first screen**, "Add to bag · ₹199", 213 × 52 px; price at 524 px (live: about 940 px) | `phone.buyCta.y`, `phone.price.y` in `product-live.json` / `product.json` |
| 2 | Clothing Care: first Add to cart | 1,244 px = 1.5 screens down, 143 × 35 px | **752 px = 0.9 screens, inside the first screen**, "+ add · choose pack", 157 × 48 px; first price at 676 px | `collection-live.json` / `collection.json` |
| 3 | Home: first thing to tap to buy | 992 px = 1.2 screens down, 143 × 35 px | **761 px = 0.9 screens, inside the first screen**, "Add · ₹199" on the hero buy chip, 101 × 48 px | `home-live.json` / `home.json` |

### What else the probe measured

| | Live (home · collection · product) | Preview (home · collection · product) |
|---|---|---|
| Sticky buy bar on phones | none · none · none | "shop all 43 products" · "shop all 43 products" · "Add … · ₹199" |
| Tap targets under 44 px | 40 · 14 · 15 | 0 · 0 · 0 |
| Bag opens with line, quantity, subtotal, checkout | judged from markup, not used | yes · yes · yes (mock bag; Checkout says "not in this preview") |
| Tracked elements (`data-track`) | 0 | 48 elements · 15 events · 46 · 12 · 32 · 16 |
| `[needs client input]` tags above the footer | n/a | 3 · 0 · 2 (open client questions, shown on purpose) |
| Horizontal overflow at 390 px | none | none |
| Pop-up in the first 8 s | none | none |

The half point home drops (19.5) is a reviewer judgement on polish, not a missing element; every ★ item is met.

### What we can and cannot claim

- Claimable: the positions, sizes, scores and speed numbers above, each with its file.
- Not claimable yet: any change in add-to-cart rate, conversion rate or revenue. The live baseline for those is with the client only (`design/CRO-SPEC.md` §2, "Analytics baseline"); nothing here estimates them.

## 3. Screens

| Page | Before (live) | After (preview) |
|---|---|---|
| Home | `audit/before/home-mobile.png`, `home-desktop.png` | `audit/after/home-mobile.png`, `home-desktop.png`, `home-mobile-reduced.png` |
| Collection | `audit/before/collection-mobile.png`, `collection-desktop.png` | `audit/after/collection-mobile.png`, `collection-desktop.png`, `collection-mobile-reduced.png` |
| Product | `audit/before/product-mobile.png`, `product-desktop.png` | `audit/after/product-mobile.png`, `product-desktop.png`, `product-mobile-reduced.png` |

`-reduced` = the same page with reduced motion on (the end frame of every animation).
