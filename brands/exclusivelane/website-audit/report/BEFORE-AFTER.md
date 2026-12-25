# ExclusiveLane: before and after

Live site exclusivelane.com (measured 2026-11-21) against the built preview (stage 6 final, commit `7c5fe62`, measured 2026-11-24). Paths are relative to `clients/exclusivelane/`. Every number below names its file.

**Read this first.**
- **Preview numbers are local runs.** The production build (`node engine/tools/preview.js build exclusivelane`) was served from this laptop with `npx vite preview` and measured with Lighthouse 12.8.2 and system Chrome, simulated throttling (mobile = the default Moto G profile on slow 4G, desktop = `--preset=desktop`), one run at a time. They are not from a hosted URL.
- **Live numbers** are the same Lighthouse version and settings against exclusivelane.com, one run per page and form (`audit/lighthouse/live-summary.md`). All six live runs carried Lighthouse's "page loaded too slowly to finish" warning: read them as ± 5 points, and the 19.6 s collection figure as "very slow" rather than exact.
- **Machine load.** The first Lighthouse batch (15:05–15:14 IST) ran while another job on this laptop (two video renders) held the load average at 100–250; its home runs read 2.11 / 2.13 / 3.18 s. Everything was re-run at 15:14–15:20 (load average 53 → 16), and that second batch is the one saved and reported. Both batches are listed in `audit/lighthouse/preview-runs.json`.
- **The preview is not a store.** It is a private, `noindex` concept build: no Shopify, no checkout (Checkout and Buy now show a "not in this preview" toast), no apps, no analytics tags. The live pages carry about 2 MB of third-party script (pickrr checkout widget ≈ 967 KB on every page, Google Tag Manager ≈ 511 KB, Judge.me ≈ 233 KB on the product page, Facebook ≈ 215 KB: `audit/lighthouse/live-summary.md`). So part of the speed gap below is the new design and part is the missing apps; §1.2 separates the two.

## 1. Speed (Lighthouse)

Mobile preview = the median of 3 runs by LCP (all three listed); desktop = 1 run. "Weight" is the bytes transferred. "Requests" counts network requests; the preview's count leaves out its inline `data:` image placeholders (13 / 17 / 11 per page), the live count (from `live-summary.md`) includes its 3–5.

| Page | Form | | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS | Weight | Requests |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | mobile | live | 52 | 84 | 68 | 75 | 6.1 s | 810 ms | 0.002 | 3.4 MB | 144 |
| | | **preview** | **98** (99, 98, 97) | **100** | **96** | 58 | **2.30 s** (2.15, 2.30, 2.39) | **29 ms** (35, 29, 104) | **0.000** | **0.57 MB** | **36** |
| Home | desktop | live | 90 | 80 | 70 | 75 | 1.5 s | 20 ms | 0.004 | 3.6 MB | 142 |
| | | **preview** | **100** | **100** | **100** | 58 | **0.56 s** | **0 ms** | 0.057 | **0.88 MB** | **50** |
| Collection | mobile | live | 60 | 85 | 68 | 75 | 19.6 s | 380 ms | 0.05 | 3.7 MB | 147 |
| | | **preview** | **98** (97, 98, 100) | **100** | **96** | 58 | **2.23 s** (2.42, 2.23, 1.64) | **3 ms** (0, 3, 4) | **0.003** | **0.54 MB** | **41** |
| Collection | desktop | live | 76 | 84 | 70 | 75 | 5.0 s | 20 ms | 0.004 | 4.3 MB | 149 |
| | | **preview** | **100** | **100** | **100** | 58 | **0.70 s** | **0 ms** | 0.005 | **0.76 MB** | **66** |
| Product | mobile | live | 61 | 75 | 68 | 75 | 6.6 s | 440 ms | 0.003 | 3.5 MB | 181 |
| | | **preview** | **98** (98, 98, 98) | **100** | **96** | 58 | **2.26 s** (2.27, 2.26, 2.26) | **1 ms** (75, 1, 4) | **0.000** | **0.48 MB** | **23** |
| Product | desktop | live | 76 | 71 | 70 | 75 | 3.1 s | 30 ms | 0.064 | 3.6 MB | 178 |
| | | **preview** | **100** | **100** | **100** | 58 | **0.55 s** | **0 ms** | **0.000** | **0.38 MB** | **31** |

**Spread of the 3 mobile runs:** performance 97–100 on every page; LCP 2.15–2.39 s (home), 1.64–2.42 s (collection: one run in each batch reads 1.64 s, Lighthouse's simulation is bimodal on this page), 2.26–2.27 s (product); TBT 0–104 ms; CLS 0.000–0.003 in all nine runs. Earlier build-loop medians on the same code (`HANDOFF.md`): home 2.27, collection 2.27, product 2.26 s. Every mobile run of the saved batch is under Google's 2.5 s "good" line for LCP ([web.dev/articles/lcp](https://web.dev/articles/lcp)).

**Other categories, preview.** Accessibility 100 on every page and form (live 71–85). Best practices 100 on desktop and 96 on phones, where the one failing check is the logo (below). **SEO reads 58 on every preview page only because the preview is deliberately `noindex`** ("Page is blocked from indexing") and the local `vite preview` server answers `/robots.txt` with the page's HTML ("robots.txt is not valid"). Neither is a page problem; both go at launch. Live SEO is 75 on every page.

Reports: `audit/lighthouse/preview-<page>-mobile.json` (median run: home run 2, collection run 2, product run 2 of the second batch), `preview-<page>-desktop.json`, and every run's numbers in `audit/lighthouse/preview-runs.json`. Live: `audit/lighthouse/live-<page>-<form>.json`. Earlier build-loop files (`preview-home-mobile-devtools.json`, `preview-collection-mobile-devtools.json`) are kept as they were.

### 1.1 What changed against live (phone)

| | Home | Collection | Product |
|---|---|---|---|
| Main photo appears (LCP) | 6.1 → **2.3 s** (3.8 s sooner) | 19.6 → **2.2 s** (17.4 s sooner) | 6.6 → **2.3 s** (4.3 s sooner) |
| First text appears (FCP) | 3.05 → **1.14 s** | 3.06 → **1.61 s** | 2.37 → **1.28 s** |
| Main-thread work (simulated phone) | 16.9 → **2.2 s** | 2.9 → **1.5 s** | 4.0 → **0.6 s** |
| Page frozen by scripts (TBT) | 810 → **29 ms** | 380 → **3 ms** | 440 → **1 ms** |
| Page jumps while loading (CLS) | 0.002 → **0.000** | 0.05 → **0.003** | 0.003 → **0.000** |
| Weight | 3.4 → **0.57 MB** (6 × lighter) | 3.7 → **0.54 MB** (7 ×) | 3.5 → **0.48 MB** (7 ×) |
| Requests · third-party requests | 144 → **36 · 0** | 147 → **41 · 0** | 181 → **23 · 0** |

FCP and main-thread work: the `first-contentful-paint` and `mainthread-work-breakdown` audits of the same files (live: `live-<page>-mobile.json`). What the preview loads on a phone (home, transfer size): 391 KB images, 64 KB script (the page code and, after first paint, GSAP + ScrollTrigger), 71 KB fonts (Anek Devanagari, Mukta, Courier Prime, self-hosted), 13 KB CSS, 22 KB HTML. No third-party request on any page.

### 1.2 The honest gaps

| Gap | What we see | Why | What closes it |
|---|---|---|---|
| **Apps are not in the preview** | 0 third-party requests (live: pickrr ≈ 967 KB, GTM ≈ 511 KB, Judge.me ≈ 233 KB, Facebook ≈ 215 KB, shiprocket.in ≈ 70 KB, Clarity, Interakt, otpless, Cloudflare: `audit/lighthouse/live-product-mobile.json`) | The preview is a static concept build | The Shopify build adds back what earns its place: the checkout widget and Judge.me on intent, pixels through Customer Events, PageFly and the speed-score app removed (`SHOPIFY-IMPLEMENTATION.md` §4). Re-run Lighthouse on the dev theme with the real apps before launch |
| **Render delay is most of the LCP** | Of the phone LCP, render delay is 1.17 s of 2.30 s on home (51 %), 1.10 s of 2.23 s on the collection (49 %) and 1.68 s of 2.26 s on the product page (74 %); the simulated server response is about 0.45–0.49 s and the photo's own download 0.13–0.17 s (`largest-contentful-paint-element` in the median files) | One render-blocking stylesheet (13 KB) and the two preloaded font files on a simulated slow-4G phone; the photo itself is in the HTML and preloaded | Already under Google's 2.5 s "good" line on every page; inline more first-screen CSS in the theme |
| **Local, not hosted** | Simulated throttling on this laptop | No real network or CDN in the loop | Hosted numbers will move a little; Shopify's CDN serves the images |
| **SEO reads 58 on the preview** | Two failing checks: "Page is blocked from indexing" and "robots.txt is not valid" | The preview is `noindex` on purpose, and `vite preview` answers `/robots.txt` with the page's HTML. Neither is a page problem | Both go at launch, when Shopify serves the real robots.txt and the theme drops `noindex`. Live SEO is 75 on every page |
| **Best practices 96 on phones** | One failing check, "Serves images with low resolution": the logo | The store's logo exists only as an 80 × 60 px file, shown at its native size (`design/DESIGN-DIRECTION.md` §2) | The vector logo (client question 15) |
| **Home desktop CLS 0.057** (live 0.004) | One shift of the hero copy block (`div.hl-copy`) at 1350 × 940 | Lighthouse names the cause "Web font loaded": Mukta 600, Courier Prime 400 and the Anek width file load with `swap` and no preload (the font plan in `design/DESIGN-DIRECTION.md` §4.12), and the copy re-centres in the sticky stage. Phones read 0.000 | Under Google's 0.1 "good" line, so not a fault. In the theme: metric-matched fallbacks for those three files, or a fixed height for the copy block (`preview-home-desktop.json` → `layout-shifts`) |

Against the direction's targets (`design/DESIGN-DIRECTION.md` §4.12: Lighthouse mobile ≥ 85 on all three pages): met on every page.

## 2. Conversion

CRO score out of 20 against `engine/templates/CRO-CHECKLIST.md`. Live: the auditor's scores (`design/CRO-SPEC.md` §3, `audit/report/SUMMARY.md`). Preview: the `revamp-cro-reviewer`'s final score in the build loop (`HANDOFF.md` "Home: final", "Collection: final", "Product: final"), plus `node engine/tools/cro-probe.js exclusivelane` re-run on the final build on 2026-11-24 (`audit/cro-probe/<page>.json`; live: `<page>-live.json`, 2026-11-21).

| Page | CRO live | CRO preview (by round) | ★ items failed, live | ★ items failed, preview | Design rubric (by round) | Facts | Phone motion gate |
|---|---|---|---|---|---|---|---|
| Home | 9.5 / 20 | 20 → 19.5 → **19.5 / 20** | 1, 2, 5, 9, 11, 19 | none | 30 → 33 → **35 / 40** | pass | pass |
| Collection | 10 / 20 | 19.5 → 19.5 → **19.5 / 20** | 2, 5, 9, 11, 19 | none | 31 → 33 → **34 / 40** | pass | pass |
| Product | 9.5 / 20 | 19.5 → 20 → **20 / 20** | 1, 2, 9, 11, 19 | none | 29 → 32 → **34 / 40** | pass | pass |

The half point home and collection keep off 20 is a reviewer judgement on polish, not a missing element: every ★ item is met and every must-have element is in place (home 21/21, collection 18/18, product 35/35: `HANDOFF.md`).

### 2.1 The three phone numbers per page (390 × 844; the first screen ends at 844 px)

Live: `design/CRO-SPEC.md` §3 and `audit/report/SUMMARY.md` (from `audit/cro-probe/*-live.json`, a read-only tap test and `audit/lighthouse/live-*.json`). Preview: `audit/cro-probe/<page>.json`, `audit/after/phone-checks.json` (first-screen positions and the same read-only three-point tap test on each sticky bar, on the final build) and the Lighthouse medians above.

| Page | # | Live | Preview | Preview source |
|---|---|---|---|---|
| Product | 1 | "+ Add to cart" at **1,139 px = 1.35 screens** down; price at 709 px, then **three expired Diwali codes** (879–1,047 px); no visible H1 | **"Add to bag · ₹999" at 605 px = 0.7 screens**, 220 × 52 px; ₹999 at 564 px; H1 at 470 px; "67 reviews · 34 five-star, 33 four-star" at 525 px; no codes | `cro-probe/product.json` (`phone.buyCta`, `price`, `h1`), `after/phone-checks.json` (`product.reviews`) |
| | 2 | The sticky "BUY NOW" bar sits **under the WhatsApp chat window: 3 of 3 tap points open the chat** | The sticky bar "Add to bag · ₹999" (771–844 px when on) carries the price; **3 of 3 tap points land on its own button**; no chat bubble, no overlay in 8 s | `after/phone-checks.json` (`product.stickyTap`), `cro-probe/product.json` (`phone.sticky`, `overlay`) |
| | 3 | Size, weight, capacity and box contents **closed at 2,023 px (2.4 screens)**, while "FREE RETURNS + FREE SHIPPING" and "Ships in 24 Hours" sit at 1,331 / 1,366 px | The verbatim policy line ("Free shipping in India on prepaid orders · COD shipping flat ₹49 · Return or replacement if damaged, wrong or different…") at **721–782 px, inside the first screen**; the highlights **open at 1,262 px (1.5 screens)** | `after/phone-checks.json` (`product.policy`, `product.highlights`); live: `audit/report/product.md` |
| Home | 1 | First headline **"The Great Indian Decor Sale!"** (341 px, in the hero image), 13 days after Diwali, with codes ELDW05 / 08 / 12; the page's H1 "Handcrafted In India" at 535 px | H1 **"We bring India's craft lanes to your home." at 139 px**; no sale, no code | `cro-probe/home.json` (`phone.h1`); live: `cro-probe/home-live.json` |
| | 2 | First price at 1,266 px, first Add to cart at **1,387 px (1.6 screens)**; **no sticky bar** in 7.8 screens; **no shipping, returns or COD line** anywhere | **"Shop spice boxes · from ₹999" at 347 px**; the return rule and payment line at 449–486 px (free shipping and COD in the announcement bar above the header); the best-seller's **"+ Add" at 569 px** (0.67 screens), ₹999 at 596 px; a sticky bar "Shop spice boxes · from ₹999", 3 of 3 tap points on its button | `cro-probe/home.json` (`phone.anyCta`, `buyCta`, `price`, `sticky`), `after/phone-checks.json` (`home.trust`, `home.stickyTap`) |
| | 3 | Main image at **6.1 s**, **16.9 s** of main-thread work, Lighthouse mobile 52 | Main image at **2.3 s**, **2.2 s** of main-thread work, Lighthouse mobile **98** | §1 |
| Collection | 1 | The **Filter button sits under the WhatsApp chat**: 3 of 3 tap points land on the chat | The phone bar "Filter & sort · 20 boxes" (771–844 px), **3 of 3 tap points on its own button**; "Which box is mine?" chips and Filter & sort at **320–364 px**, in the first screen; tapping "9 spices" (4 boxes) leaves "4 of 20 boxes · ₹999–₹1,699" | `after/phone-checks.json` (`collection.stickyTap`, `collection.chooser`) |
| | 2 | First spice-box photo paints at **19.6 s** | **2.2 s** | §1 |
| | 3 | Title promises **"Up to 30% Off"** while the 20 cards show **36–55 % off**; 13 of 20 show no rating | H1 "Spice Boxes" at 150 px with "20 boxes · ₹999–₹3,499"; **no MRP and no % off anywhere** until the client confirms the MRP (owner decision 3a); the verbatim review count on the 7 boxes the live site shows one for; first "+ Add" at 736 px | `cro-probe/collection.json` (`phone.h1`, `buyCta`), `preview/src/sections/coll-grid/section.js` (header comment); live: `audit/report/collection.md` |

### 2.2 What else the probe measured

| | Live (home · collection · product) | Preview (home · collection · product) |
|---|---|---|
| Sticky bar on phones | none · a sort + Filter bar with Filter under the chat · "BUY NOW Extra 3% Off on Prepaid Orders" under the chat | "Shop spice boxes · from ₹999" · "Filter & sort · 20 boxes" · "Add to bag · ₹999" (on while the main button is off screen) |
| Tap targets under 44 px | 10 · 9 · 18 | **0 · 0 · 0** |
| Bag opens with line, quantity, subtotal, checkout | not tested on live (read-only) | yes · yes · yes (mock bag; Checkout says "not in this preview") |
| Tracked elements (`data-track`) · event names | 0 · 0 · 0 (the live site tracks through GTM, which this count does not see) | 83 · 28 / 71 · 19 / 38 · 20 (`design/MEASUREMENT.md`) |
| `[needs client input]` tags above the footer | n/a | 1 · 0 · 3 (open client questions, shown on purpose) |
| Horizontal overflow at 390 px | none | none |
| Pop-up in the first 8 s | none | none |
| Phone page length | 7.8 · 6.7 · 5.9 screens | 15.7 · 9.8 · 10.9 screens (home includes the sticky runway of Into the Lane, product the runway of Hand-made for home-made) |

Files: `audit/cro-probe/<page>-live.json` (2026-11-21) and `audit/cro-probe/<page>.json` (2026-11-24, this build).

### 2.3 What we can and cannot claim

- **Claimable:** the positions, sizes, scores and speed numbers above, each with its file.
- **Not claimable:** any change in add-to-bag rate, conversion rate or revenue. The live baseline for those (Shopify Analytics, GA4) is with the client only, and client question 14 asks whether Shopify Analytics still records sessions with the speed-score app installed. Nothing here estimates them.

## 3. Screens

| Page | Before (live) | After (preview) |
|---|---|---|
| Home | `audit/before/home-mobile.png`, `home-desktop.png`, `home-mobile-reduced.png` | `audit/after/home-mobile.png`, `home-desktop.png`, `home-mobile-reduced.png` |
| Collection | `audit/before/collection-mobile.png`, `collection-desktop.png`, `collection-mobile-reduced.png` | `audit/after/collection-mobile.png`, `collection-desktop.png`, `collection-mobile-reduced.png` |
| Product | `audit/before/product-mobile.png`, `product-desktop.png`, `product-mobile-reduced.png` | `audit/after/product-mobile.png`, `product-desktop.png`, `product-mobile-reduced.png` |

`-reduced` = the same page with reduced motion on (the end frame of every animation). After shots: `node engine/tools/snap.js exclusivelane` on the final build, copied from `audit/preview-shots/` (git-ignored). A full-page capture cannot scroll a sticky runway, so the home and product phone shots show a plain band where Into the Lane and Hand-made for home-made play; the frames below show them.

**Signature moments** (`audit/after/moments/`, captured from the final build at 390 × 844 @2× and 1440 × 900):

| Moment | Frames |
|---|---|
| Into the Lane (home) | `home-into-the-lane-390-{0,45,100}.jpg`, `home-into-the-lane-1440-{0,45,100}.jpg`: frame 0 (H1, best-seller, ₹999, + Add) · the street with its boards · the "Pick a lane" crossroads |
| Which box is mine? (collection) | `collection-which-box-{390,1440}-before.jpg` → `-after-9.jpg`: the full shelf, then the "9 spices" chip tapped (4 of 20 boxes) |
| Hand-made for home-made (product) | `product-hand-made-{390,1440}-{0,50,100}.jpg`: the workshop near and the kitchen far · the box on the lane · the kitchen near, the box at rest on it, the phrase in full ink |
