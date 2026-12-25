# Silwer live-site audit: summary

Audited 2026-11-21 · pages: home `/`, catalogue `/collections/all`, product `/products/silwer-active-ink-blue` · phone 390 × 844 first.
Page reports: `home.md` (with the sitewide `S-` issues), `collection.md`, `product.md`. Measurements: `audit/cro-probe/` (`*-live.json`, `manual-checks-live.json`, first-screen shots). Lighthouse: `audit/lighthouse/`.

## For the founder (10 lines)

1. Silwer already looks and reads like a premium brand: bright, warm, specific, with real science and real people behind it.
2. The story sells the idea; the store does not yet sell the shoe on a phone.
3. On the product page the price hides under the buy buttons, and the sizes start a screen and a third down.
4. Size 11 and the size guide are cut off at the edge of the phone screen, and the guide has no measurements.
5. The home page is 14.5 phone screens long and never shows a price or a product.
6. "Shop Women" and two of the four series tiles lead to ranges that are not on sale.
7. Free delivery, 10-day returns with free pickup and the ₹199 COD fee are true and generous, but hidden in 9 px icons or policy pages.
8. Phones wait: the catalogue downloads 28 MB (mostly video), the home page a 2 MB song, and the product page freezes for 1.6 s on tracking scripts.
9. Live conversion score: home 10.5, catalogue 12.5, product 13 out of 20 (ship bar 17).
10. Most fixes are layout and loading, not new content; four need facts from you (size chart, offer terms, payment methods, review clean-up).

## Conversion baseline (live)

| Page | CRO /20 | ★ items failed | Buy button on a phone | Sticky CTA | Pop-up in 8 s | Mobile LH |
|---|---|---|---|---|---|---|
| Home | **10.5** | 2, 5, 9, 19 | no buy button; SHOP MEN at 632 px; 0 prices | none | none | 35 |
| Collection | **12.5** | 1, 9, 19 | no buttons; first price at 1,151 px | none | none | 63 |
| Product | **13** | 9, 19 | fixed bar 771–844 px from scroll 0, but the price is under it and the sizes start at 1,074 px | yes (Add to Cart / Buy Now) | none | 42 |

**Three numbers a founder will feel**

| # | Number | Evidence |
|---|---|---|
| 1 | **On a phone the price is hidden.** ₹5,499 sits at 771 px, exactly under the 73 px buy bar (771–844); the sizes start at 1,074 px (1.3 screens), and size 11 and "Size guide" are cut off at the screen edge | `manual-checks-live.json`, `product-live-first-screen-390.jpg`, `product-live-picker-390.jpg` |
| 2 | **28.1 MB for one look at the catalogue.** 23.6 MB of it is autoplay video at 1080p, including a desktop clip that is hidden (0 × 0) on phones but still streams | `live-collection-mobile.json` `total-byte-weight`, `manual-checks-live.json` |
| 3 | **14.5 phone screens, zero prices.** The home page never shows a price or a product; besides SHOP MEN, its first-screen button is SHOP WOMEN, for a range not on sale | `home-live.json`, `manual-checks-live.json` |

Backup numbers: home LCP 31.8 s (the hero photo loads in 0.35 s, then waits 28 s behind the slideshow) · a 2 MB mp3 is the largest file on home · product TBT 1,620 ms, Google Tag Manager alone 1,186 ms · 47–66 % of visible text under 14 px.

## Top 10 fixes

| Rank | Fix | Issue IDs | Impact | Effort | Needs client |
|---|---|---|---|---|---|
| 1 | Buy block in the first phone screen: title, rating, price, colour, sizes; bar reads "Add to cart · ₹5,499" with the chosen size | P-1, P-9 | ●●●●● | ●●○○○ | no |
| 2 | Size picker fits 360–390 px; full "Size guide" link; chart with foot length in cm + the fit line | P-2, P-3 | ●●●●● | ●○○○○ / chart ●●○○○ | chart: yes |
| 3 | One policy line under the price and in the bag: free delivery 5–7 working days · 10-day return or exchange, free pickup · COD +₹199; rotate the same in the announcement bar | P-5, P-6, S-6, H-9, C-5 | ●●●●○ | ●○○○○ | FIRST500 terms |
| 4 | Phones get a still image instead of 23.6 MB of video; no hidden autoplay | C-1 | ●●●●○ | ●○○○○ | no |
| 5 | Home: static hero photo, `preload="none"` on the song, no slideshow | H-1, H-2, H-11 | ●●●●○ | ●○○○○ | no |
| 6 | Home sells: product rail with prices and ratings, Active vs Ease chooser, sticky "Shop" bar; Shop Women and empty tiles out of the buy path | H-3, H-4, H-5, H-7, C-6 | ●●●●● | ●●●○○ | no |
| 7 | One tag setup: remove the duplicate Google tags, delay Clarity and PostHog | S-5, P-4 | ●●●○○ | ●●○○○ | agency access |
| 8 | Readable for 40+: 14 px floor, 16–18 px body, contrast ≥ 4.5 : 1, 48 px targets | S-2, S-3, S-4 | ●●●○○ | ●●●○○ | no |
| 9 | Fix price and review hygiene: Ease "MRP ₹0 · 0% off", price filter ₹0 / ₹2,750, Castle Grey duplicate reviews | S-8, C-4, S-9 | ●●●○○ | ●○○○○ | reviews: yes |
| 10 | Catalogue SEO and search: real title and meta, one canonical shop URL, a visible search icon | C-2, C-11, S-1 | ●●○○○ | ●○○○○ | no |

## What to keep (the redesign must preserve these)

| # | Keep | Where it lives |
|---|---|---|
| 1 | **The voice and the lines**: "For the Seasoned.", "Our feet evolve with time. So should our footwear.", "The Silwer Lining", "Every mile deserves better feet.", "Slowing down isn't part of the plan." | `home.md`, product content |
| 2 | **Bright palette**: cream, ink, lime accent; series grounds (Active sage-mint, Ease orange) | `current-tokens.json`, `contact-sheet.jpg` |
| 3 | **Photography**: consistent studio shots on colour grounds, 13–14 per product, real 40+ men outdoors; descriptive alt text | `source/assets/`, LH `image-alt` pass |
| 4 | **Specs with numbers** on every product (310 g, 25 mm stack, 5 mm drop, 85 % contact…) and the seven material tiles "Made to last, part by part" | product content |
| 5 | **Body science**: the four stats, the Body Science page with sources, and three named expert interviews | `home.md`, `pages__bodyscience.md` |
| 6 | **Honest comparison table** (Silwer / Orthopedic / Branded Sports, with "Partial" marks and "Lightweight: Yes" for all) | `home.md` |
| 7 | **Tester story**: 18 months, 8 versions, complaints fixed in the next version (label it as tester feedback) | `pages__our-story.md`, `home.md` |
| 8 | **A buy bar that never leaves the product page on phones** (keep the behaviour, fix the overlap) | `manual-checks-live.json` |
| 9 | **Real per-product ratings** with counts, dated verbatim reviews, rating linked to `#reviews`; cards with rating, colour, real MRP, hover image | product and collection |
| 10 | **Photo colour swatches** linking the three Active colours | product |
| 11 | **Restraint**: no pop-up in 8 s, no countdowns, no fake "selling fast", stock counts hidden; WhatsApp in the header on every page | probe `pop-up`, `manual-checks-live.json` |
| 12 | **Generous policies, stated plainly**: free delivery, 10-day returns with free pickup, 90-day warranty, COD fee disclosed | policy pages |
| 13 | **SEO basics already right** on home and product: specific titles and meta, canonicals, Product schema with rating, offer, return policy and shipping details; CLS ≈ 0 on every page | `pages.json`, `live-dom-390.json`, LH |
| 14 | **Desktop product layout**: the full buy block and trust icons in the first 900 px, sticky info column | `product-desktop.png` |

## Benchmark: three comfort-footwear stores on a phone

One read-only load of a product page per site, 390 × 844, 2026-11-21 (`manual-checks-live.json` → `benchmarks_390`). Positions are CSS px from the top.

| | **Silwer** (live) | **Neeman's** (India) | **Kuru** (US, comfort for foot pain) | **Orthofeet** (US, orthopedic, older buyers) |
|---|---|---|---|---|
| Price position | 771 px, **covered by the bar** | ~760 px, visible, in an offer box | **137 px**, beside the title, above the gallery | **215 px**, above the gallery |
| Rating near the title | 836 px (covered) | under the title, "4.0 (1)" | **108 px**, "(653)" | 191 px, "(11)" |
| Buy button | fixed bar from scroll 0 | fixed bar from scroll 0 | sticky after scroll | sticky after scroll |
| Size help | one-line fit note in a modal; link clipped | "SIZE CHART" link at 1,064 px | **width choice (D / 2E / X-Wide)** + "Find Your Size & Fit" at 862 px | **"Fit: True to size"** line above the sizes + "Size & Fit Chart" |
| Risk reversal | 9 px icons at 1,646 px | "Free size exchange within 7 days"; pincode check | bar: "Free Shipping • 91-day Returns & Exchanges"; "91-Day Feel Better Promise" pill | bar: "Free Shipping, Returns & 60-Day Wear Test*" |
| Interruptions | **none** ✓ | 2 countdown timers + app banner | cookie panel; "Selling fast" badge | **$15-off email pop-up over the first screen within 5 s** |

**What to take:** price and rating above or beside the photo (Kuru, Orthofeet); a fit line next to the sizes and a width answer (Orthofeet, Kuru); the returns promise in the bar on every page (all three); pincode check (Neeman's).
**What not to take:** countdown timers and "selling fast" badges (no source; banned by the facts rule), pop-ups in the first screen. Silwer's restraint is already better than all three.
Quality bar for the build: `library/benchmarks/kk/product-mobile.jpg` keeps name, price, size and both buttons in the first phone screen, with name and price in the sticky bar.

## Facts and gaps for the next stages

Verified facts, gaps and client questions: `design/CRO-SPEC.md` §1–2 (also copied into `source/missing.md` → "Client questions from the audit").
