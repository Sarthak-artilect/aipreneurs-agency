# Mishmash Naturals: before and after

Live site mishmashnaturals.com (measured 2026-11-21) against the built preview (stage 6 final, commit `7985867`, measured 2026-11-23). Paths are relative to `clients/mishmashnaturals/`.

**Read this first.**
- **Preview numbers are local runs.** The production build (`npm run build -- mishmashnaturals`) was served from this laptop with `npx vite preview` and measured with Lighthouse 12.8.2 and system Chrome, simulated throttling (mobile = the default Moto G profile on slow 4G, desktop = `--preset=desktop`). They are not from a hosted URL.
- **Live numbers** are the same Lighthouse version and settings against mishmashnaturals.com, one run per page and form (`audit/lighthouse/live-summary.md`). All six live runs carried Lighthouse's "page loaded too slowly to finish" warning; read them as ± 5 points, and the 15 s figures as "very slow" rather than exact.
- **The preview is not a store.** It is a private, `noindex` concept build: no Shopify, no checkout (Checkout shows a "not in this preview" toast), no apps, no analytics tags. The live pages carry about 2.3–2.6 MB of third-party script on every page (`live-summary.md`). So the speed gap below is partly the new design and partly the missing apps; §1.2 separates the two.

## 1. Speed (Lighthouse)

Mobile preview = the median of 3 runs (all three listed); desktop = 1 run. "Weight" is the bytes transferred; "Requests" counts network requests (the preview's inline `data:` image placeholders are left out: 10 / 31 / 11 per page).

| Page | Form | | Perf | A11y | LCP | TBT | CLS | Weight | Requests |
|---|---|---|---|---|---|---|---|---|---|
| Home | mobile | live | 39 | 86 | 7.8 s | 1,540 ms | 0.011 | 15.8 MB | 584 |
| | | **preview** | **99** (99, 99, 99) | **100** | **2.2 s** (2.18 ×3) | **2 ms** (27, 2, 2) | **0.000** | **0.58 MB** | **33** |
| Home | desktop | live | 89 | 86 | 1.1 s | 10 ms | 0.028 | 15.9 MB | 566 |
| | | **preview** | **100** | **96** | **0.5 s** | **0 ms** | **0.000** | **0.55 MB** | **37** |
| Collection | mobile | live | 36 | 93 | 14.8 s | 4,200 ms | 0.000 | 6.3 MB | 545 |
| | | **preview** | **98** (98, 98, 98) | **100** | **2.3 s** (2.25 ×3) | **0 ms** | **0.000** | **0.36 MB** | **30** |
| Collection | desktop | live | 82 | 93 | 1.8 s | 14 ms | 0.175 | 6.4 MB | 541 |
| | | **preview** | **100** | **96** | **0.6 s** | **0 ms** | **0.000** | **0.41 MB** | **32** |
| Product | mobile | live | 20 | 83 | 15.3 s | 1,125 ms | **0.455** | 14.8 MB | 618 |
| | | **preview** | **99** (99, 98, 99) | **100** | **2.2 s** (2.18, 2.25, 2.18) | **0 ms** | **0.000** | **0.49 MB** | **31** |
| Product | desktop | live | 64 | 83 | 2.5 s | 8 ms | 0.276 | 16.2 MB | 614 |
| | | **preview** | **100** | **96** | **0.6 s** | **0 ms** | **0.000** | **0.52 MB** | **33** |

**Spread of the 3 mobile runs:** performance within 1 point (98–99) on every page; LCP within 0.07 s (2.18–2.25 s); TBT 0–27 ms; CLS 0.000 in all nine runs. The runs are stable.

**Other categories, preview:** best practices 100 on every page and form (live 68–74). Accessibility 100 on phones; 96 on desktop, where the one failing check is the footer's "Shop" accordion heading (`<summary class="foot__h foot__sum">`), which is smaller than the tap-size rule on desktop (live 83–93). **SEO reads 58 on every preview page only because the preview is deliberately `noindex`** ("Page is blocked from indexing") and the local preview server answers `/robots.txt` with the page HTML; both go at launch, when Shopify serves the real robots.txt. Live SEO is 83–92.

Reports: `audit/lighthouse/preview-<page>-mobile.json` (median run: home run 2, collection run 3, product run 1), `preview-<page>-desktop.json`. Earlier build-loop runs (`preview-*-mobile-1.json`, `-r2-*`, `-closeout-*`) are kept as they were.

### 1.1 What changed against live (phone)

| | Home | Collection | Product |
|---|---|---|---|
| Main photo appears | 7.8 → **2.2 s** (5.6 s sooner) | 14.8 → **2.3 s** (12.6 s sooner) | 15.3 → **2.2 s** (13.1 s sooner) |
| Page frozen by scripts (TBT) | 1,540 → **2 ms** | 4,200 → **0 ms** | 1,125 → **0 ms** |
| Page jumps while loading (CLS; "poor" from 0.25) | 0.011 → **0.000** | 0.000 → **0.000** | **0.455 → 0.000** |
| Weight | 15.8 → **0.58 MB** (27 × lighter) | 6.3 → **0.36 MB** (17 ×) | 14.8 → **0.49 MB** (30 ×) |
| Autoplay video | **8.5 MB** (5 requests) → **0** (the stall film plays only on tap, `preload="none"`) | 0 → 0 | **6.5 MB** (4 requests) → **0** |
| Requests | 584 → **33** | 545 → **30** | 618 → **31** |

What the preview loads on a phone (home): 375 kB images, 92 kB script (GSAP and the page code, compressed), 62 kB fonts (Caprasimo + Nunito, self-hosted), 23 kB CSS, 21 kB HTML. No third-party request on any page.

### 1.2 The honest gaps

| Gap | What we see | Why | What closes it |
|---|---|---|---|
| **Apps are not in the preview** | 0 third-party requests (live: GTM with two GA4 tags ≈ 1.0–1.2 MB, GoKwik + KwikPass 391 kB, Meta pixel 215 kB, pop-convert ≈ 163 kB, Flexype 152 kB, Air Reviews/Avada 184 kB on product, Clarity, mida.so) | The preview is a static concept build | The Shopify build will add some of these back. Keep the ones that earn their place (GoKwik checkout, one reviews app, pixels through Shopify Customer Events) and re-run Lighthouse on the dev theme with the real apps installed before launch (`SHOPIFY-IMPLEMENTATION.md` §5). The video and layout-jump fixes do not depend on apps. |
| **Render delay is most of the LCP** | Of the 2.2 s, about 0.45 s is the simulated server response and about 1.7 s (79–80 %) is render delay; image download is ~0 s (preloaded, in the HTML) | One render-blocking stylesheet (23 kB; Lighthouse estimates 300 ms) and the two preloaded font files on a simulated slow-4G phone | Inline the first-screen CSS in the theme. Already under Google's 2.5 s "good" line, so this is polish, not a fault. |
| **Local, not hosted** | Simulated throttling on this laptop | No real network or CDN in the loop | Hosted numbers will move a little; Shopify's CDN serves the images. |
| **Desktop accessibility 96** | One footer `<summary>` under the tap-size rule on desktop | The footer accordions are phone-first | Make the desktop footer headings plain headings (S, at build) |

Against the direction's targets (`DESIGN-DIRECTION.md` §7: mobile performance ≥ 85, accessibility ≥ 95): met on every page.

## 2. Conversion

CRO score out of 20 against `engine/templates/CRO-CHECKLIST.md`. Live: the auditor's scores (`design/CRO-SPEC.md` §3). Preview: the `revamp-cro-reviewer`'s final score in the build loop, plus `node engine/tools/cro-probe.js mishmashnaturals home collection product` re-run on the final build on 2026-11-23 (`audit/cro-probe/<page>.json`; live: `<page>-live.json`).

| Page | CRO live | CRO preview (by round) | ★ items failed, live | ★ items failed, preview | Design rubric (by round) | Facts | Phone motion gate |
|---|---|---|---|---|---|---|---|
| Home | 10.5 / 20 | 18 → 19.5 → **19.5 / 20** | 1, 2, 11, 19 | none | 32 → 35 → **36 / 40** | pass | pass |
| Collection | 11.5 / 20 | 19.5 → **19.5 / 20** | 1, 2, 11, 19 | none | 30 → **33 / 40** | pass | pass |
| Product | 11 / 20 | 20 → **20 / 20** | 2, 11, 19 | none | 31 → **33 / 40** | pass | pass |

The 30 other product pages are built from the same product template, so no product link on the three pages is a dead end.

### 2.1 The three phone numbers per page (390 × 844; the first screen ends at 844 px)

| Page | # | Live | Preview | Probe field |
|---|---|---|---|---|
| Product | 1 | Price at 777 px **under the sticky buy bar** (bar from load at 783–844 px, no price on it) | Price **₹1,998 at 524 px**, uncovered; the sticky bar appears only after the main button scrolls away, and carries the price | `phone.price.y`, `phone.sticky`; live: `live-cover-check.json` |
| | 2 | Main Add to bag at **1,399 px = 1.7 screens** down, 180 × 50 px | **"Add to bag · ₹1,998" at 652 px = 0.8 screens**, inside the first screen, 228 × 52 px | `phone.buyCta` |
| | 3 | Main photo after **15.3 s**, page jumps while loading (**CLS 0.455**), 14.8 MB | Main photo after **2.2 s**, **no jump (0.000)**, 0.49 MB | Lighthouse, §1 |
| Home | 1 | **No headline** (`<h1>`) in the first screen; "kids" never in live text there | H1 **"Kids Want To Play. Parents Want Safety." at 118 px** + "We make play-safe makeup for kids 3–14." | `phone.h1` |
| | 2 | First Add to bag at **956 px = 1.1 screens**; **two gift values** in the first screen (₹699 in the bar, ₹599 in the video) | **"Shop the set with their name · ₹2,499" at 678 px = 0.8 screens**, 358 × 52 px (opens the name sheet with Add), then "Or just the 5-piece kit · ₹1,998"; **one gift value** (₹699) | `phone.anyCta` (see note) |
| | 3 | **8.5 MB of autoplay video**, LCP 7.8 s | **No autoplay video**, LCP 2.2 s, 0.58 MB | Lighthouse, §1 |
| Collection | 1 | **0** visible filter or sort controls for 42 products (built, but hidden) | A sticky chip rail (All 31 · Makeup kits · Lips · Eyes · Cheeks · Body care · Name pouch) + "Filters" sheet with sort | `CRO-SPEC.md` C2; screens |
| | 2 | **8 of 42** entries are offer copies; two "at ₹750" items priced ₹550 | **31 real products**, no offer copies; offers shown as bundles with the computed difference | `lib/data.js` curation |
| | 3 | First Add to bag at 737 px; main thread blocked **4.2 s**; LCP **14.8 s** | First quick add at **508 px = 0.6 screens** (price at 738 px); blocked **0 ms**; LCP **2.3 s** | `phone.buyCta`, Lighthouse |

**Note on the home probe:** `cro-probe` takes the first visible "Add" button on the page as `buyCta`. On the new home the first buy action is the priced hero button ("Shop the set with their name · ₹2,499", which opens the name sheet and adds from there), so the probe's `buyCta` lands on a later "Add · ₹50" row and its `price` on the announcement bar's "₹699". The hero button is the real first buy action and is what the table reports (`phone.anyCta`).

### 2.2 What else the probe measured

| | Live (home · collection · product) | Preview (home · collection · product) |
|---|---|---|
| Sticky buy bar on phones | none · none · "Add to bag" from load, no price, covering the price | "Shop the set with their name · ₹2,499" · "Shop the 5-piece kit · ₹1,998" · "Add to bag" (after the main button) |
| Tap targets under 44 px | 11 · 4 · 33 | 0 · 0 · 0 |
| Bag opens with line, quantity, subtotal, checkout | not tested on live (read-only; a Flexype cart dialog is in the page) | yes · yes · yes (mock bag; Checkout says "not in this preview") |
| Tracked elements (`data-track`) · event names | 0 · 0 · 0 | 45 · 26 / 97 · 25 / 36 · 24 |
| `[needs client input]` tags above the footer | n/a | 3 · 0 · 2 (open client questions, shown on purpose) |
| Horizontal overflow at 390 px | none | none |
| Pop-up in the first 8 s | none | none |
| Phone page length | 8.4 · 8.0 · 11.9 screens | 14.6 · 11.5 · 12.2 screens (home includes the 260 svh scroll runway of Out of the Pouch) |

The half point home and collection keep off 20 is a reviewer judgement on polish, not a missing element; every ★ item is met.

### 2.3 What we can and cannot claim

- **Claimable:** the positions, sizes, scores and speed numbers above, each with its file.
- **Not claimable:** any change in add-to-bag rate, conversion rate or revenue. The live baseline for those (GA4 / Shopify analytics) is with the client only; nothing here estimates them.

## 3. Screens

| Page | Before (live) | After (preview) |
|---|---|---|
| Home | `audit/before/home-mobile.png`, `home-desktop.png` | `audit/after/home-mobile.png`, `home-desktop.png`, `home-mobile-reduced.png` |
| Collection | `audit/before/collection-mobile.png`, `collection-desktop.png` | `audit/after/collection-mobile.png`, `collection-desktop.png`, `collection-mobile-reduced.png` |
| Product | `audit/before/product-mobile.png`, `product-desktop.png` | `audit/after/product-mobile.png`, `product-desktop.png`, `product-mobile-reduced.png` |

`-reduced` = the same page with reduced motion on (the end frame of every animation).

**Signature moments** (`audit/after/moments/`, captured from the final build at 390 × 844 @2× and 1440 × 900):

| Moment | Frames |
|---|---|
| Out of the Pouch (home) | `home-out-of-the-pouch-390-{0,26,46,96}.png`, `home-out-of-the-pouch-1440-{0,26,46,96}.png`: load frame (name printed) · rainbow risen · first piece landed with its ingredients · buy card |
| Block by Block (collection) | `collection-block-by-block-390.png` (rows built sideways), `collection-block-by-block-1440.png` (eight towers built) |
| Into the Pouch (product) | `product-into-the-pouch-390-start.png` (pieces above the open pouch), `product-into-the-pouch-390-end.png` (closed, name printed, "Make it theirs."), `product-into-the-pouch-1440-mid.png` (pieces dropping) |
