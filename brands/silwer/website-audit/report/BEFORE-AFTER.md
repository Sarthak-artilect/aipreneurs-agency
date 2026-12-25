# Silwer: before / after

Live site `silwer.in` vs the concept preview **"Part by Part"**: home, the catalogue `/collections/all`, and the Active Ink Blue product page (one template for all five pairs). Measured 2026-11-21 (live) and 2026-11-22 (preview build at commit `f6ea3b2`).

## Scorecard

| Page | Design rubric /40 (bar 32) by round | CRO /20 (bar 17, every ★ met) live → preview | Facts check | Phone motion parity |
|---|---|---|---|---|
| Home | 34 · 35 · final **33** | 10.5 → **20** | pass | PASS (ratio 0.79) |
| Catalogue | 31 · 33 · final **34** | 12.5 → **20** | pass | PASS (1.66) |
| Product (Ink Blue + 4 colours) | 32 · 33 · final **35** | 13 → **20** | pass | PASS on all 5 (0.62–0.95) |

- Product final CRO review covered all 5 product pages: must-haves **29 / 29** (P1–P19, S1–S10), **0** tap targets under 44 px.
- Calm check: **0 frames and 0 DOM writes at rest** on every page (`preview/scripts/calm-check.mjs`).
- Sources: CRO live = `../../design/CRO-SPEC.md` §3; design, CRO and facts per round = build-loop commits (home `3af16e1`, `d990539`, `8382df7`, close-out `c8959fa` · catalogue `a7e64e8`, `68eb685`, `fbee3a0` · product `addc6ed`, `dace504`, `f6ea3b2`); parity = `../motion-parity/*.json`.

## Speed and quality (Lighthouse 12.8.2)

| Page | Form | Perf | LCP | CLS | TBT | A11y | Best pr. | Requests | Weight |
|---|---|---|---|---|---|---|---|---|---|
| Home | mobile | 35 → **99** | 31.8 s → **2.0 s** | 0 → 0.005 | 920 → **13 ms** | 86 → **100** | 75 → **100** | 371 → **36** | 6.7 MB → **0.46 MB** |
| Home | desktop | 93 → **100** | 1.0 s → **0.5 s** | 0.002 → **0** | 0 → 0 ms | 86 → **100** | 78 → **100** | 384 → **32** | 7.0 MB → **0.40 MB** |
| Catalogue | mobile | 63 → **99** | 4.3 s → **2.1 s** | 0.002 → **0** | 520 → **0 ms** | 82 → **100** | 75 → **100** | 376 → **41** | 28.1 MB → **0.49 MB** |
| Catalogue | desktop | 90 → **100** | 1.0 s → **0.5 s** | 0.003 → **0** | 0 → 0 ms | 87 → **100** | 78 → **100** | 384 → **42** | 30.1 MB → **0.50 MB** |
| Product | mobile | 42 → **99** | 6.4 s → **2.0 s** | 0.034 → **0** | 1,620 → **7 ms** | 87 → **100** | 75 → **100** | 492 → **28** | 4.4 MB → **0.29 MB** |
| Product | desktop | 72 → **100** | 1.4 s → **0.4 s** | 0.001 → **0** | 480 → **0 ms** | 86 → **100** | 78 → **100** | 491 → **34** | 5.6 MB → **0.48 MB** |

Good = LCP under 2.5 s, CLS under 0.1, TBT under 200 ms. Preview weights are Lighthouse's KiB in MB (453, 395, 480, 485, 279, 468 KiB).

| How it was measured | Live | Preview |
|---|---|---|
| Runs | **1 run per page and form.** Every live run carried *"The page loaded too slowly to finish within the time limit. Results may be incomplete."* Read as ± 5 points; 31.8 s means "very slow", not an exact figure | **Median of 3** per page and form; all 3 runs were identical |
| Files | `../lighthouse/live-<page>-<form>.json`, `../lighthouse/live-summary.md` | `../lighthouse/preview-<page>-<form>.json` |
| Server | Shopify, real network | `vite preview` on this laptop (`npm run build -- silwer`), simulated throttling |
| SEO | 100 · 92 · 100 (catalogue: no meta description) | **58, on purpose:** the preview is `noindex`, and the local server answers `/robots.txt` with HTML. Neither applies on the real store |

The phone LCP that is left (2.0–2.1 s) is the hero still, the first card and the first gallery photo waiting on a throttled 4G profile; all three are already in the served HTML.

## Conversion: what a phone shopper meets (390 × 844, `engine/tools/cro-probe.js`)

| Page | Measure | Live | Preview |
|---|---|---|---|
| Home | Headline | "For the Seasoned." with 6 rotating words inside the same H1 | **"For the Seasoned."** at 150 px, eyebrow "Men's walking shoes · 40+" |
| Home | First button | SHOP MEN at 632 px, no price; beside it SHOP WOMEN, a range not on sale | **"Shop Active · ₹5,499"** at 635 px + "Shop Ease · ₹4,299" |
| Home | Prices · proof near the ask | **0 prices in 14.5 screens**; no proof in the first two screens | price in both buttons; "Active Ink Blue ★ 5.0 (6 reviews) · After 18 months and 8 versions" at 695 px |
| Home | Sticky bar | none (about 5,500 px without a shop button) | yes, after the Teardown |
| Catalogue | Headline | at 339 px, under a text-less autoplay video | at 140 px + "Men's walking shoes for 40+ in two series: Active ₹5,499 and Ease ₹4,299." |
| Catalogue | First price · first add | ₹5,499 at **1,151 px**; no buttons (first "Shop" is the footer at 6,457 px) | ₹5,499 at **637 px**; quick add "+" at **394 px** (0.5 screens) |
| Catalogue | Help choosing · sticky bar | tabs only · none | Side by Side · yes |
| Product | Price | ₹5,499 at 771 px, **under the 73 px buy bar** | **₹5,499 at 190 px**, rating at 184 px |
| Product | Sizes | start at **1,074 px**; size 11 shows 34 of 56 px; "SIZE GU…" cut off | **596–644 px**, all six in one row, "Size guide" in full |
| Product | Add to bag | fixed bar from load, no price on it; in-page buttons hidden on phones | **688 px** in the page: "Choose your size" → "Add to bag · ₹5,499"; Buy now 746 px; the bar appears only after it scrolls away |
| Product | Policy line · delivery | 9 px icons at 1,646 px; COD fee at 8,712 px; no pincode | **798–842 px**, "… · COD +₹199"; delivery card with PIN check (mock) |
| Product | Page length | 10.4 screens | 10.9 screens |
| All | Tap targets under 44 px | home 11 · catalogue 5 · product 15 | 0 |
| All | Bag from the page | drawer exists, not exercised (read-only); no add on home or catalogue | opens with line, quantity, subtotal, checkout on all three (mock bag) |
| All | Tracked buy actions (`data-track` → `dataLayer`) | 0 (site-wide tags only) | home 34 · catalogue 56 · product 71 elements |
| All | Pop-up within 8 s | none | none (kept) |

Files: live `../cro-probe/<page>-live.json` + `../cro-probe/manual-checks-live.json` (2026-11-21) · preview `../cro-probe/<page>.json` and `product-<colour>.json` (2026-11-22).

| Probe note | |
|---|---|
| Live product price | The probe lists 771 px as "in the first screen"; `elementFromPoint(100, 790)` returns the bar's button, so a shopper does not see it (hand check) |
| Preview product positions | Sizes, Add to bag and the policy line are a Playwright read at 390 × 844 on 2026-11-22; the probe's own buy button is "Buy now" (746 px) |
| Preview home H1 | The probe reads "For the Seasoned." four times: the Teardown adds four `aria-hidden` strips for the slice. The served HTML has one H1 line |

## Screens

| Page | Live (before) | Preview (after) |
|---|---|---|
| Home | [phone](../before/home-mobile.png) · [desktop](../before/home-desktop.png) | [phone](../after/home-mobile.png) · [desktop](../after/home-desktop.png) |
| Home hero, the Teardown | — | [phone 0 %](../after/hero-mobile-0.png) → [25](../after/hero-mobile-25.png) → [50](../after/hero-mobile-50.png) → [75](../after/hero-mobile-75.png) → [100 %](../after/hero-mobile-100.png) · [desktop 0 %](../after/hero-desktop-0.png) → [100 %](../after/hero-desktop-100.png) |
| Catalogue | [phone](../before/collection-mobile.png) · [desktop](../before/collection-desktop.png) | [phone](../after/collection-mobile.png) · [desktop](../after/collection-desktop.png) |
| Product | [phone](../before/product-mobile.png) · [desktop](../before/product-desktop.png) | [phone](../after/product-mobile.png) · [desktop](../after/product-desktop.png) |
| Reduced motion | `../before/*-mobile-reduced.png` | `../after/*-mobile-reduced.png` |

Page shots: `engine/tools/snap.js` on 2026-11-22. Hero frames: Chrome, 1440 × 900 (1×) and 390 × 844 (2×), 1.5 s settle per frame; 0 % is the load frame after the opening Settle. Full-page captures show the Teardown's scroll runway as an empty band under the hero, and Measured without its lines: both draw with scroll, so a single capture cannot show them.

## Honest caveats

| Caveat | What it means |
|---|---|
| The preview is a mock store | Bag, search and the PIN check run in the browser. No Shopify cart, GoKwik checkout or Judge.me reviews app is connected |
| No apps or tags in the preview | The live store loads Google Tag Manager (two tags), Facebook, Clarity, PostHog, GoKwik and Judge.me. The real theme adds some back; plan in `../../SHOPIFY-IMPLEMENTATION.md` |
| Local server | No CDN distance and no Shopify server time (live TTFB about 0.6 s). Throttling is simulated |
| Tap a part on Ice Blue and Lime White | Shows the Ink Blue layers, labelled "Shown in Ink Blue": their white midsoles cannot be keyed from the grey photo ground. The client's layered files would fix it (`source/missing.md` row 18) |
| Founder and expert photos | Placeholders (`[needs client input]`) until the client confirms use |
| Product page length on phones | About 10.9 screens (live 10.4). It adds Measured, the delivery card, compare and an FAQ; the sticky buy bar keeps the ask on screen |
| og:image | Relative paths in the preview; they need an absolute URL at deploy |
| Smoothness on his screens | Frame rate at 2× on the MacBook Air (1470 × 840) and on the 4K monitor at 30 Hz still needs a check by hand |
| Single live runs, field data | Live scores are one run each (± 5). Real phones have browser bars, slower CPUs and real networks: watch Google's field data (CrUX) after launch |
| No conversion data | These are page measurements, not sales. Whether more people buy needs live data and an A/B test (`../../PITCH.md`) |
