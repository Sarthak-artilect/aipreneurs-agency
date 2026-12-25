# Before / after — Lighthouse, live site vs concept preview

Both runs use Lighthouse 12.8.2 with simulated throttling (mobile = default Moto G profile, desktop = `--preset=desktop`).
- **Before:** live underneat.in, 2026-10-26 (`live-<page>-<form>.json`, summary in `../lighthouse/live-summary.md`).
- **After:** concept preview, built with `npm run build -- underneat` and served by `vite preview` on localhost, 2026-10-26 (`../lighthouse/preview-<page>-<form>.json`). Run in the cloud container with the preinstalled Chromium 153.

## Scores

| Page | Form | Perf | A11y | Best pr. | SEO* | LCP | TBT | CLS | Page weight | Console errors |
|---|---|---|---|---|---|---|---|---|---|---|
| Home | mobile | 71 → **73** | 86 → **96** | 100 → 100 | 100 → 58* | 5.8 s → **5.2 s** | 0 → 40 ms | 0 → 0 | 1,959 → **989 KiB** | 0 → 0 |
| Home | desktop | 69 → **98** | 78 → **96** | 56 → **100** | 92 → 58* | 2.4 s → **1.0 s** | 240 → **0 ms** | 0.002 → 0.065 | 9,634 → **729 KiB** | 1 → **0** |
| Collection | mobile | 74 → **77** | 82 → **100** | 100 → 100 | 100 → 58* | 5.3 s → **4.6 s** | 0 → 20 ms | 0.071 → **0** | 1,352 → **680 KiB** | 0 → 0 |
| Collection | desktop | 67 → **99** | 67 → **100** | 56 → **100** | 92 → 58* | 5.9 s → **0.9 s** | 90 → **0 ms** | 0.001 → 0.001 | 9,588 → **679 KiB** | 1 → **0** |
| Product | mobile | 71 → **78** | 89 → **100** | 100 → 100 | 100 → 58* | 6.3 s → **4.5 s** | 0 → 10 ms | 0 → 0 | 1,641 → **634 KiB** | 0 → 0 |
| Product | desktop | 86 → **99** | 77 → **100** | 56 → **100** | 100 → 58* | 1.2 s → **0.9 s** | 150 → **0 ms** | 0.097 → **0.001** | 17,830 → **664 KiB** | 4 → **0** |

\* **SEO 58 is deliberate.** The preview carries `<meta name="robots" content="noindex,nofollow">` so the concept can't be indexed; the two failing audits are `is-crawlable` and `robots-txt`. On Shopify the theme keeps the live site's indexable head, structured data and canonical tags.

Console errors: Lighthouse counted the desktop errors above. Playwright also logged the live site's `Modal` and `initialised` errors on every page (`live-summary.md`). The preview logs none in either tool.

## What improved

- **Desktop is fast now:** performance 67–86 → **98–99**; page weight down **92–96 %** (9.6–17.8 MB → 0.7 MB), mostly because the preview loads no third-party apps or tag managers.
- **Accessibility 96–100** on every page (target ≥ 95 met). Zoom is allowed, every icon button has a name, and the filter forms have labels. The one remaining failure is `color-contrast` on one eyebrow label (`p.t-eyebrow`) on home, on mobile and desktop.
- **Best practices 100** on every page; no console errors; no deprecated APIs.
- **Mobile page weight halved** (634–989 KiB vs 1.35–1.96 MB) and mobile LCP down 0.6–1.8 s.

## What didn't reach target

**Mobile performance is 73–78, below the ≥ 85 target in DESIGN-DIRECTION §7, and mobile LCP is 4.5–5.2 s (target < 2.5 s).** The reports show why:

| Cause | Evidence (mobile JSON) | Applies on Shopify? |
|---|---|---|
| Client-side rendering: `#app` is empty until the JS bundle (110 KB gzipped, including `products.json`) runs and renders the sections | LCP "render delay" is 69–90 % of LCP (3.2–4.0 s) on all three pages; the LCP image itself loads in < 30 ms | **No.** Liquid renders the HTML on the server, so the hero image is in the first response |
| Google Fonts stylesheet (Fraunces + DM Sans + DM Mono) is render-blocking | `render-blocking-resources`: the fonts CSS costs ~850 ms, main CSS ~150 ms; FCP 3.1–3.2 s | Partly. Self-host the three fonts in theme assets with `preload` + `font-display: swap`, and trim to the weights used |
| Oversized images in rails on home | `uses-responsive-images`: 449 KiB possible on home, 77–84 KiB on collection/product | Yes. Use Shopify `image_url` widths with correct `sizes` |
| CLS 0.065 on home desktop | The day→evening section and rails settling after the fonts load | Yes, small. Reserve heights for rails and use metric-matched font fallbacks |

**Bottom line for the pitch:** the redesign removes the main reasons the live site is slow (third-party weight, JS errors, oversized pages). The mobile figures above are a prototype limit: a client-rendered preview served from a dev server. The Shopify build should be measured again on a staging theme before quoting a mobile score to the founder.

## Files

`preview-home-mobile.json`, `preview-home-desktop.json`, `preview-collection-mobile.json`, `preview-collection-desktop.json`, `preview-product-mobile.json`, `preview-product-desktop.json` in `../lighthouse/`.
