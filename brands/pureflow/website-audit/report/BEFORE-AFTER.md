# PureFlow: before / after

Live site `pureflowtape.com` vs the concept preview **"Wide Open"** (home, the shop page "Breathe · Sleep · Recover", the Pro Nasal Strips page). Measured 2026-11-15 (live) and 2026-11-16 (preview build after commit `ac0e835`).

## Scorecard

| Page | Design rubric /40 (bar 32) | CRO /20 (bar 17, every ★ met) live → preview | Facts check | Phone motion parity |
|---|---|---|---|---|
| Home | **33** | 10.5 → **20** | pass | PASS (ratio 1.18) |
| Shop page | **32** | 12 → **20** | pass | PASS (1.96) |
| Product | **33** | 8 → **20** | pass | PASS (1.82) |

Sources: CRO live = `../../design/CRO-SPEC.md` §3; CRO preview and design = the build-loop reviews (commits `facda28`, `268f577`, `a7d5eac` + polish `ac0e835`); parity = `../motion-parity/*.json`.

## Speed and quality (Lighthouse 12.8.2)

| Page | Form | Perf | LCP | CLS | TBT | A11y | Best pr. | Requests | Weight |
|---|---|---|---|---|---|---|---|---|---|
| Home | mobile | 43 → **96** | 14.6 s → **2.4 s** | 0 → 0.001 | 500 → **21 ms** | 93 → **100** | 75 → **100** | 557 → **33** | 4.9 MB → **0.33 MB** |
| Home | desktop | 60 → **100** | 3.8 s → **0.45 s** | 0 → 0.018 | 10 → **0 ms** | 93 → **100** | 74 → **100** | 449 → **33** | 4.4 MB → **0.30 MB** |
| Shop page | mobile | 42 → **99** | 4.2 s → **2.0 s** | 0.363 → **0** | 480 → **17 ms** | 96 → **100** | 71 → **100** | 543 → **40** | 4.3 MB → **0.38 MB** |
| Shop page | desktop | 55 → **100** | 2.9 s → **0.51 s** | 0.264 → **0.005** | 10 → **0 ms** | 97 → **100** | 70 → **100** | 440 → **43** | 3.6 MB → **0.41 MB** |
| Product | mobile | 26 → **100** | 11.5 s → **1.7 s** | 0.525 → **0** | 340 → **6 ms** | 93 → **100** | 71 → **100** | 401 → **32** | 2.8 MB → **0.35 MB** |
| Product | desktop | 39 → **100** | 6.7 s → **0.40 s** | 0.339 → **0** | 80 → **0 ms** | 93 → **100** | 74 → **100** | 485 → **30** | 10.5 MB → **0.31 MB** |

Good = LCP under 2.5 s, CLS under 0.1, TBT under 200 ms.

**Update 2026-11-26, after the sell-path pass** (hero unpinned, pictured finder tiles, range as a grid; `../lighthouse/preview-home-mobile-2026-11-26.json`, performance only, one run): home mobile **98**, LCP **2.1 s**, CLS 0.001, TBT 20 ms, 36 requests, 0.37 MB. The row above is the 2026-11-16 build.

| How it was measured | Live | Preview |
|---|---|---|
| Runs | **1 run per page and form.** Every live run carried Lighthouse's warning *"The page loaded too slowly to finish within the time limit. Results may be incomplete."* Read as ± 5 points | **Median of 3** per page and form (desktop 3 runs were within 0–1 point and ≤ 82 ms LCP of each other) |
| Files | `../lighthouse/live-<page>-<form>.json`, `../lighthouse/live-summary.md` | `../lighthouse/preview-<page>-<form>.json` |
| Server | Shopify, real network | `vite preview` on this laptop (`npm run build -- pureflow`), simulated throttling |
| SEO | 92 (one failure: Shopify's `robots.txt` directives) | **58, on purpose:** the preview is `noindex` (`is-crawlable`), and the local server answers `/robots.txt` with the home page (`robots-txt`). Neither applies on the real store |

The mobile LCP that is left (home 2.4 s) is the hero headline and pouch waiting for fonts and CSS on a throttled 4G profile; the hero, the shop page's first card row and the product's buy block are already prerendered into the HTML.

## Conversion: what a phone shopper meets (390 × 844, `engine/tools/cro-probe.js`)

| Page | Measure | Live | Preview |
|---|---|---|---|
| Home | Headline | The `<h1>` is the logo, **no words** | **"Breathe better. Live better."** at 146 px |
| Home | First button | "Shop Now" at **814 px** of an 844 px screen (cut by the fold) | **"Shop Pro Nasal Strips · from ₹749"** at **531 px**, price inside the button |
| Home | Desktop first screen (1440 × 900) | no headline, no price, no button | headline, price and button all in view |
| Home | Sticky bar after the first screen | none | yes (the hero button docks into it) |
| Shop page | Headline | **"Home page"** | **"Breathe · Sleep · Recover"** at 147 px |
| Shop page | First price · first add | price at 672 px; first "Add to cart" at **1,438 px** (cards above it say "Choose options") | **₹749 at 577 px**; **"+ Add" at 624 px** (0.7 screens) |
| Shop page | Sticky bar | none | yes |
| Product | Price | **875 px**: just below the first screen | **₹749 at 492 px** |
| Product | Add to cart / bag | **1,443 px = 1.7 screens down** | **"Add to bag · ₹749" at 733 px**: inside the first screen |
| Product | Sticky buy bar | **none**, for about 18 screens of page below the button | **"Add to bag · ₹749"** follows the shopper |
| Product | Page length | 19.8 screens | 13.8 screens |
| All | Tap targets under 44 px | home 4, product 2 | 0 |
| All | Tap on add opens a bag with line, quantity, subtotal, checkout | not tested on live (read-only) | yes, on all three pages (mock bag) |
| All | Tracked buy actions (`data-track` → `dataLayer`) | 0 found on buttons (site-wide tags only) | home 40 · shop 35 · product 18 elements |

Files: live `../cro-probe/<page>-live.json` (2026-11-15) · preview `../cro-probe/<page>.json` (2026-11-16).
Probe note: the live price text reads "Rs.999" because the probe picks the struck compare-at price; the selling price is ₹749 on both sites and the position is right.

| Page length note | |
|---|---|
| Home is longer in the preview (17.3 vs 9.5 phone screens) | It adds trust facts, the finder, the range, the test, proof, offers and an FAQ that the live home does not have. The sticky bar keeps the ask on screen the whole way |

## Screens

| Page | Live (before) | Preview (after) |
|---|---|---|
| Home | [phone](../before/home-mobile.png) · [desktop](../before/home-desktop.png) | [phone](../after/home-mobile.png) · [desktop](../after/home-desktop.png) |
| Home hero, opening frames | — | [phone and desktop, 8 frames after load](../motion-parity/home.jpg) (2026-11-26; the hero no longer holds the scroll, so the old scroll frames are gone) |
| Shop page | [phone](../before/collection-mobile.png) · [desktop](../before/collection-desktop.png) | [phone](../after/collection-mobile.png) · [desktop](../after/collection-desktop.png) |
| Product | [phone](../before/product-mobile.png) · [desktop](../before/product-desktop.png) | [phone](../after/product-mobile.png) · [desktop](../after/product-desktop.png) |
| Reduced motion | `../before/*-mobile-reduced.png` | `../after/*-mobile-reduced.png` |

Page shots are from `engine/tools/snap.js` on 2026-11-16. The hero scroll frames are from the build loop (2026-11-15), before the final polish commit, which only changed the chip on scroll-back. The live product phone shot wraps after 16,380 px (no footer).

## Honest caveats

| Caveat | What it means |
|---|---|
| The preview is a mock store | Bag, search, pincode check and subscription prices run in the browser. No Shopify cart, checkout, reviews app or subscription app is connected |
| Checkout is not live | Nothing after "Checkout" was measured. The real checkout is Shopify's and does not change |
| No apps or tags in the preview | The live store loads Google, Meta, Clarity, Bing and 7–8 app extensions. The real theme will add some back; budget and order in `../../SHOPIFY-IMPLEMENTATION.md` |
| Local server | No CDN distance and no Shopify server time (the live product page had 1.5 s of server time). Throttling is simulated |
| Single live runs | Live scores are one run each with a "loaded too slowly" warning: ± 5 points, and a slower page may be under-measured |
| Field data will differ | Real phones have browser bars (less than 844 px of screen), slower CPUs and real networks. Google's field data (CrUX) is the number to watch after launch |
| No conversion data | These are page measurements, not sales. Whether more people buy needs live data and an A/B test (`../../PITCH.md`) |
