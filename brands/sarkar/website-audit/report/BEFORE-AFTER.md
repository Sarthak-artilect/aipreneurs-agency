# SARKAR: before and after

Live site vs the concept preview. Same tool, same settings: Lighthouse 12.8.2, simulated throttling, mobile = default Moto G profile, desktop = `--preset=desktop`.
Live: `audit/lighthouse/live-*.json` (2026-10-26, see `live-summary.md`). Preview: `audit/lighthouse/preview-*.json` (production build served with `vite preview`, cloud session, 2026-10-27: home after Run C, collection and product after Run D). Mobile preview runs were repeated 3 times per page and the median run (by LCP) is saved; the range is given below.
Screenshots: `audit/before/` (live) and `audit/after/` (preview), at 1440 px, 390 px, and 390 px with reduced motion.

## Scores

| Page | Form | Performance | Accessibility | Best practices | SEO\* |
|---|---|---|---|---|---|
| Home | mobile | 41 → **95** | 91 → 92 | 93 → 96 | 92 → 58\* |
| Home | desktop | 75 → **100** | 85 → 96 | 74 → 100 | 92 → 58\* |
| Collection | mobile | 74 → **98** | 93 → 92 | 93 → 96 | 100 → 58\* |
| Collection | desktop | 79 → **100** | 89 → 97 | 74 → 96 | 100 → 58\* |
| Product (Orion) | mobile | 66 → **97** | 77 → 92 | 93 → 100 | 92 → 58\* |
| Product (Orion) | desktop | 69 → **100** | 75 → 97 | 70 → 100 | 92 → 58\* |

\* SEO drops only because the preview is deliberately private: `noindex,nofollow` and no `robots.txt` (the two failing SEO checks on every page, and nothing else). A live theme would not carry these.

## Core numbers

| Page | Form | LCP (main content visible) | Layout shift (CLS) | Blocking time | Page weight |
|---|---|---|---|---|---|
| Home | mobile | 13.1 s → **2.4 s** (3 runs: 2.3–2.6 s) | 0.945 → **0** | 90 → 190 ms | 2,089 → **465 KiB** |
| Home | desktop | 2.8 s → **0.5 s** | 0 → 0 | 30 → 20 ms | 10,952 → **465 KiB** |
| Collection | mobile | 5.8 s → **2.0 s** (2.0–2.1 s) | 0.001 → 0 | 40 → 120 ms | 2,155 → **304 KiB** |
| Collection | desktop | 2.0 s → **0.5 s** | 0 → 0 | 10 → 0 ms | 5,798 → **396 KiB** |
| Product | mobile | 16.1 s → **2.0 s** (1.9–2.9 s) | 0 → 0 | 70 → 160 ms | 3,568 → **484 KiB** |
| Product | desktop | 3.4 s → **0.6 s** | 0 → 0 | 50 → 20 ms | 33,210 → **761 KiB** |

Also fixed: the live product page's mobile crash ("Maximum call stack size exceeded") and its 1,467 px-wide desktop overflow. The preview logs no console errors and has no horizontal overflow at 1440 or 390 px on any page (`snap.js`, 2026-10-27).

## Phones: what changed in Run C

The first preview (Run B) was 3–4× faster than the live site on phones but missed the 2.5 s target (home 3.9 s, collection 3.5 s, product 4.8 s). Run C closed the gap without changing the design:

| Cause in Run B | Fix in Run C |
|---|---|
| Fonts loaded from Google at runtime: the stylesheet blocked rendering for ~850 ms on every page, and the home and collection LCP is the H1 text, which waited for Unbounded | Unbounded, Hanken Grotesk and Martian Mono are self-hosted (~110 KB of woff2 in total), the two first-screen files are preloaded, and matched-metric fallback fonts mean the swap doesn't shift the layout |
| Each page's first-screen CSS arrived as a separate request | It is inlined into the page HTML at build; only one small stylesheet (6 KB gzipped) still blocks rendering |
| Product LCP was a 298 px Orion cut-out found late | The cut-out is preloaded at high priority as a 480w/720w pair, and the gallery has 800 px copies |

What still varies, honestly: home lands at 2.3–2.6 s across runs, around the 2.5 s line; product's median is 2.0 s but one run in three reached 2.9 s; collection holds at 2.0–2.1 s. The remaining cost is the prototype's JavaScript: one 92 KB (gzipped) bundle with the animation library and product data is evaluated before first paint. A Shopify theme renders every section as HTML on the server and loads the animation library after first paint, which removes that cost.

**Update 2026-11-26, after the sell-path pass** (home hero no longer holds the scroll; Shop All opens on The Four; all runs on one laptop, `vite preview`, Lighthouse 12.8.2 mobile, median of 3; files in `../lighthouse/pm-accept-r3-2026-11-26/`):

| Page | Score | Main content visible (LCP) | Weight |
|---|---|---|---|
| Home, phone | **96** | 2.7 s (H1) | 0.49 MB |
| Home, laptop | **100** | 0.6 s | 0.53 MB |
| Shop All, phone | **94** | 2.5 s (Regal bottle) | — |
| Orion, phone | **94** | 2.9 s | 0.45 MB |

The 2026-10-27 numbers above came from a cloud session. On this laptop the last committed build, before any pass change, also measures Orion at 94 / 2.9 s (`baseline-head-product-mobile-2.json`), so the product page did not get slower; the difference is the machine. Shop All was 88 / 3.4 s mid-pass, when its first cards were drawn by script; they are now in the HTML.

## Accessibility notes

Desktop is 96–97 on all pages; mobile is 92 on all pages. Two checks remain: some icon buttons without an accessible name (`button-name`, mobile) and a few low-contrast labels (`color-contrast`). Both are small fixes for the theme build.

## Screenshots

| Page | Before (live) | After (preview) |
|---|---|---|
| Home | `audit/before/home-desktop.png`, `home-mobile.png` | `audit/after/home-desktop.png`, `home-mobile.png`, `home-mobile-reduced.png` |
| Collection | `audit/before/collection-desktop.png`, `collection-mobile.png` | `audit/after/collection-desktop.png`, `collection-mobile.png`, `collection-mobile-reduced.png` |
| Product | `audit/before/product-desktop.png`, `product-mobile.png` | `audit/after/product-desktop.png`, `product-mobile.png`, `product-mobile-reduced.png` |

Note on the home shots (retaken 2026-11-26 after the sell-path pass): the hero no longer holds the scroll. Its first frame is the finished state (all four pieces, prices and Add to Cart), and the persona sequence plays only on "Tap to play". Frames of the tap play are in `audit/motion-parity/home.jpg`. The older `audit/after/home-hero-{desktop,mobile}-0000…1000.png` show the retired scroll-played version and are kept for the record only.
