# Product page audit: Silwer Active, Ink Blue

`https://silwer.in/products/silwer-active-ink-blue` · audited 2026-11-21 · phone 390 × 844 first, then 1440.

Evidence keys: **probe** = `audit/cro-probe/product-live.json` · **hand** = `audit/cro-probe/manual-checks-live.json` · **LH** = `audit/lighthouse/live-product-mobile.json` · **shots** = `audit/before/product-*.png`, `audit/cro-probe/product-live-*.jpg` · **src** = `source/content/products__silwer-active-ink-blue.md`.
Issue IDs use a hyphen (`P-1`); must-have element IDs from `PAGE-ESSENTIALS.md` do not (`P1`). Sitewide issues `S-n` are listed in `home.md`.

## At a glance

| | Score | Note |
|---|---|---|
| **CRO (live)** | **13 / 20** | ★ failed: 9 (forms), 19 (bag flow, judged from the page) |
| Lighthouse mobile / desktop | 42 / 72 | LCP 6.4 s, **TBT 1,620 ms**, CLS 0.034, 4.4 MB, 492 requests |
| Desktop buy block | in the first screen | price at 354 px, Add to Cart at 750 px (probe desktop) |
| Phone buy block | **split** | buttons fixed at the bottom from scroll 0, but the price sits under them and the sizes start at 1,074 px |

## The first phone screen, measured (hand, `product-live-first-screen-390.jpg`)

```
   0 ┬ announcement bar  "Use code FIRST500 to get ₹500 off your order" (11 px)
  35 ┼ header: menu · logo · WhatsApp · account · bag (icons 32 × 32)
 116 ┼ breadcrumb  HOME / ACTIVE / SILWER ACTIVE — INK BLUE
 166 ┼ MEN'S WALKING & JOGGING SHOES   (share button)
 196 ┼ H1  SILWER ACTIVE — INK BLUE
 237 ┼ ┌ gallery image 1 (445 px tall) ┐
 682 ┼ └───────────────────────────────┘ thumbnails
 771 ┼ ███ ₹5,499 (28 px) is HERE … under the fixed bar ███  ← ADD TO CART | BUY NOW (771–844)
 836 ┼ ★ 5.0 · 6 reviews (also under the bar)
 844 ┴ end of the first screen
 888   Color: Ink Blue (3 photo swatches)
1074   Sizes 6 7 8 9 10 [11 cut off]   SIZE GU[IDE cut off]
1646   trust icons, 9 px: Free delivery · 10-day easy returns · COD* & UPI · Secure checkout
8712   "*COD on eligible orders. ₹199 convenience charge applies." (12 px, page bottom)
```

The cro-probe reported the price at 771 px "in the first screen". It is technically inside 844 px but **covered**: `elementFromPoint(100, 790)` at scroll 0 returns the bar's Add to Cart button (hand). A visitor sees the name, the photo and two buttons, not the price, and has to scroll 347 px to see the whole size row.

## Purpose

Turn a 40+ man (or his son or daughter buying for him: "Bought these for my husband", "buying another pair for my dad", src reviews) into a buyer of the right size. The page must answer three doubts fast: *what does it cost, will it fit a foot that has widened, what if it doesn't*.

## Content and voice

| What | Verdict | Evidence |
|---|---|---|
| Voice | Strong, warm, specific. "Slowing down isn't part of the plan." "Seven parts, each made in a material we chose over a cheaper one. This is where the price of your pair goes." | src |
| Specs | Best in class for the category: weight 310 g (UK 8), stack 25 mm, drop 5 mm, contact area 85 %, collar 60 mm, toe spring 18 mm, heel spring 12 mm, closure | src "Specifications" |
| Materials | Present, but the lining and insole are named three different ways: "bamboo fabric inner lining" (Material) vs "Lining: Superior lycra" (tiles) vs "lined with bamboo-lycra" (Anatomy); insole "open-cell PU" (tiles) vs "high-elastic EVA insoles" (Anatomy) | src |
| Heel drop | "Heel-to-toe drop: 5 mm" (spec) vs "up to 5 mm" (Anatomy) on the same page; home interview says "around 5 to 6mm" | src, `home.md` |
| Size and fit | One sentence in a modal: "Silwer shoes fit true to size. If you are between sizes or have a wider foot, we recommend sizing up." No chart, although the FAQ says "Each product page includes a size chart" | hand `sizeGuideModalText`, `pages__faq.md` |
| Care | Good line ("Hand wash only. Air dry. Brush off mud…"), hidden in "Other Information" | src |
| Who it is for | Not on the page above the fold; meta says "an active life after 45", home says "40+" | `pages.json` |
| Typos | Review button reads "Share you Experience!" | hand |

## Visual design

| Works | Costs |
|---|---|
| Bright cream ground, ink type, lime accent; sage-mint studio photos on one baseline; 14 images incl. on-foot shots with callouts | 9–12 px uppercase labels everywhere: 52 of 111 visible text nodes are under 14 px (hand `smallTextShare`); trust row at 9 px; CTA labels 11 px |
| Desktop: sticky info column, the full buy block (price, sizes, colour, buttons, trust icons) in the first 900 px (`product-desktop.png`) | Phone: the gallery (445 px) and the header stack push the buy block below the bar |
| "Made to last, part by part" material tiles and the "Silwer Anatomy" list make the price feel earned | Long page: 10.4 phone screens; the reviews start at 5,201 px |

Fit for tier: premium-practical, credible, not clinical. The redesign should keep this level of polish (see `SUMMARY.md` keep-list).

## UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| Path to cart (phone) | Add to Cart (outline) and Buy Now (solid lime, GoKwik) are always on screen in a 73 px fixed bar. The in-page buttons are `display:none` on phones | probe `sticky`, hand |
| Price | Under the bar at load; not on the bar; not on the button | hand |
| Size | Sizes 6–11 at 1,074–1,118 px; **size 11 and "Size guide" cut off** at 390 and 360 (fieldset 396 px wide, x 16–412) | hand, `product-live-picker-390.jpg`, `-360.jpg` |
| Pre-size state | The phone Buy Now is active (`aria-disabled="false"`) before a size; desktop Buy Now looks disabled until a size. "Select a size to continue." exists but is hidden. Not tapped (read-only rule) | hand `atc` |
| Quantity | No stepper | hand |
| Trust | Real rating 5.0 · 6 reviews under the price, linked to `#reviews` ✓. Trust row at 1,646 px in 9 px; no delivery time anywhere; the COD asterisk's condition is 7,000 px away | hand |
| Reviews | Summary bars, 6 dated verbatim reviews (Oct–Nov 2026), sort/filter; no photos | `product-mobile.png` |
| Urgency | None invented ✓. Live "13 left … 8 left" counts exist in the DOM per size but stay hidden ✓ | hand `stockCounts` |
| Cross-sell | "Explore more from the collection": 4 cards with price, no rating, no quick add | src |
| Contact | WhatsApp in the header (`wa.me/918130346990`, no prefilled text); share sheet with WhatsApp | live-dom |
| Pop-ups | None within 8 s ✓ | probe `pop-up` |

## Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | "Silwer Active Ink Blue – Men's Walking & Jogging Shoes" | ✅ specific |
| Meta description | "Designed specifically for an active life after 45, with a foot-shaped fit, stable cushioning, easy entry and breathable mesh…" | ✅ |
| Canonical | self | ✅ |
| OG image | `w-ice_2_copy.jpg` | ◐ right picture (Ink Blue pair, checked by eye in `product-live-first-screen-390.jpg`), misleading file name |
| H1 | one: "SILWER ACTIVE — INK BLUE" | ✅ |
| Headings | modal headings ("The wait is almost over.", "Size Guide", "Your Cart (0)") are H2s; `heading-order` fails on `h3.font-semibold` | ◐ LH `heading-order` |
| Alt text | 0 of 77 images missing alt; descriptive ("pair shown at a three-quarter angle, deep blue mesh upper…") | ✅ LH `image-alt` pass |
| Structured data | Product (sku, offer ₹5,499, InStock, `MerchantReturnPolicy` 10 days free return, `shippingDetails`) + BreadcrumbList ✓, **plus a second Product** with `aggregateRating` 5.00 / 6 and no `offers` | ◐ duplicate entity |
| Internal links | breadcrumb → Active; swatches → Ice Blue, Lime White; cross-sell to all 4 others | ✅ |

## Performance (LH mobile, simulated Moto G)

| Metric | Value | Note |
|---|---|---|
| Performance | 42 (desktop 72) | |
| LCP | 6.4 s | gallery image 1 (`w-ice_2_copy.jpg`); phases: TTFB 615 ms, load delay 2,590 ms, load 245 ms, **render delay 2,913 ms** |
| TBT | **1,620 ms** | script boot-up 6.0 s, main-thread 10.9 s |
| CLS | 0.034 | ✓ |
| Weight / requests | 4.4 MB / 492 | DOM 1,541 elements |
| Third parties (blocking) | Google Tag Manager 1,186 ms, Facebook 304 ms, Clarity 148 ms, PostHog 135 ms, Shopify 77 ms | `third-party-summary` |
| Duplicate tags | `G-3W3YNW7LB2` loaded twice (direct and via GTM, 196 KiB each); `AW-…` and `GT-…` likewise | `total-byte-weight` |
| Unused JS | 989 KiB | `unused-javascript` |
| Console | 5 × "serviceworker must be a dictionary in your web app manifest" | `errors-in-console` |
| Accessibility | 87: 30 contrast failures, unnamed menu and lightbox buttons, unnamed account link | `color-contrast`, `button-name`, `link-name` |

## Conversion baseline: 13 / 20

| # | Item | Score | Evidence |
|---|---|---|---|
| 1 ★ | 5-second test | 1 | Type line + H1 at 166–224 px; buttons visible |
| 2 ★ | One primary action | 1 | Buy Now solid lime, Add to Cart outline |
| 3 | CTA first screen + sticky | 1 | Fixed bar from scroll 0 to the end (probe) |
| 4 | CTA states the outcome | 0.5 | "ADD TO CART" / "BUY NOW", no price |
| 5 ★ | Proof within one scroll of the ask | 1 | 5.0 · 6 reviews at 836 px, linked to `#reviews` |
| 6 | Objections where they arise | 0.5 | Materials, specs, care ✓; no size chart, no delivery time, care hidden |
| 7 | Price before the ask | 0.5 | Price exists at 771 px but is covered by the bar at load |
| 8 | Risk reversal near the action | 0.5 | Returns icon at 1,646 px, 9 px, far from the bar |
| 9 ★ | Forms minimal and honest | 0.5 | Footer email: placeholder as label, 16 × 16 submit, no consent line |
| 10 | Contact paths real | 1 | Header WhatsApp; email and phone in "Other Information" |
| 11 ★ | Nothing invented | 1 | Real rating, real MRP (`products.json` compare-at 5,999), stock counts hidden |
| 12 | Navigation short | 0.5 | 4 items + bag + account; no visible search (S-1) |
| 13 | Cards sell | 0.5 | Cross-sell cards: price only, no rating, no quick add |
| 14 | Essentials in the first phone screen | 0.5 | Name + buttons in; price covered; picker at 1,074 px; no quantity |
| 15 | Speed | 0 | Mobile 42, LCP 6.4 s |
| 16 | Thumb zone | 0.5 | Bar in the lower area ✓; 15 targets < 44 px (accordion headers 16 px tall, Size guide 73 × 18, header icons 32 × 32) |
| 17 | Findability | 1 | 5-product catalogue; breadcrumb, swatches, cross-sell |
| 18 | No dead ends | 0.5 | Size 11 clipped; footer Everyday/Arrive links unmarked (S-7) |
| 19 ★ | Bag flow (from the page) | 0.5 | Drawer `#cart-drawer` with subtotal + Checkout, but "Taxes & shipping calculated at checkout" and no returns line; analytics present, no `data-track` |
| 20 | Funnel accessibility | 0.5 | LH a11y 87; 30 contrast fails; unnamed controls |

## Must-have elements (PAGE-ESSENTIALS, product)

| ID | Element | Live | Note |
|---|---|---|---|
| P1 | Breadcrumb | ✅ | one line at 390 |
| P2 | Gallery | ✅ | 14 images, swipe + thumbnails, lightbox |
| P3 | Title | ✅ | + type line |
| P4 | Rating | ✅ | linked to `#reviews` |
| P5 | Price | ◐ | MRP and 8 % off real; covered on load; no offer line |
| P6 | Variant picker, size guide | ◐ | swatches ✓; size 11 and guide link clipped; guide has no measurements |
| P7 | Quantity | ✗ | |
| P8 | Add + Buy now | ◐ | both present; no price on the button |
| P9 | P3–P8 in 844 px | ✗ | price covered, sizes at 1,074 px |
| P10 | Policy line under the button | ◐ | 9 px icon row at 1,646 px |
| P11 | Delivery check | ✗ | no pincode, no days, no COD fee near the ask |
| P12 | Payment marks | ◐ | "COD* & UPI available", "Secure checkout" text only |
| P13 | Highlights | ✅ | "The Active Essential": 4 with icons |
| P14 | Description and details | ✅ | in 4 accordions |
| P15 | Reviews block | ✅ | no photos; CTA typo |
| P16 | Product FAQ | ✗ | |
| P17 | Cross-sell | ◐ | no rating, no quick add; no bundles exist |
| P18 | Sticky buy bar | ◐ | always on; no price, no size state; covers the price |
| P19 | Share, recently viewed, help | ◐ | share ✓, header WhatsApp ✓, no recently viewed |
| Footwear | Size guide with measurements | ◐ | fit sentence only |
| Footwear | Fit note | ◐ | in the modal, behind a clipped 11 px link |
| Footwear | Materials | ✅ | conflicting names (P-10) |
| Footwear | Care | ◐ | inside "Other Information" |

## Issues

| ID | Sev | Problem (evidence) | Fix |
|---|---|---|---|
| P-1 | Critical | On a phone the price (771–808 px) and rating (836–860) sit under the fixed 73 px buy bar (771–844); sizes start at 1,074 px = 1.3 screens (hand, `product-live-first-screen-390.jpg`) | Gallery at about half the screen with dots; title, rating, price, colour and the size row inside 844 px; bar reads "Add to cart · ₹5,499" and shows the chosen size |
| P-2 | Critical | Size picker 396 px wide in a 390 px screen: size 11 shows 34 of 56 px, "SIZE GU…"; at 360 px size 11 is gone, "SIZ" (hand, `product-live-picker-390.jpg`, `-360.jpg`) | `fieldset { min-width: 0 }`; sizes as a 3 × 2 or 6-column grid that fits 360; "Size guide" as a full 44 px link |
| P-3 | High | Size guide has no measurements, though the FAQ promises a chart and home says feet widen "a full-size up by your 60s" | Chart UK/India 6–11 with foot length in cm `[needs client input]`; keep the fit line; add the FAQ tip "try later in the day… a thumb's width at the toe" |
| P-4 | High | TBT 1,620 ms; GTM blocks 1,186 ms; Google tags loaded twice; 989 KiB unused JS (LH) | See S-5; lazy-load the reviews widget; trim the DOM (1,541 nodes) |
| P-5 | High | No delivery promise near the ask; trust row 9 px at 1,646 px; COD fee only at the page bottom | One line under the price/size: "Free delivery in 5–7 working days · 10-day return or exchange, free pickup · COD +₹199" (verbatim facts, `pages__shipping-policy.md`, `pages__faq.md`) |
| P-6 | Medium | Bag drawer says "Taxes & shipping calculated at checkout" and has no returns line (live-dom) | "Free standard delivery · 10-day returns" in the drawer |
| P-7 | Medium | No pincode check, no quantity stepper | Pincode check that states 5–7 days free / Express ₹199 3–4 days and COD ₹199; stepper beside the button |
| P-8 | Medium | Details in 4 accordions with 16 px-tall headers; care and maker hidden | Specs as an open table; 48 px rows |
| P-9 | Medium | Buy Now active before a size on phones, disabled-looking on desktop; the "Select a size" message is hidden | Bar label "Choose your size" until a size is set, then "Add to cart · ₹5,499"; tapping it scrolls to the sizes |
| P-10 | Medium | Material names conflict (bamboo / lycra / bamboo-lycra lining; PU vs EVA insole); drop 5 mm vs "up to 5 mm" (src) | Client confirms one bill of materials; one drop line per product |
| P-11 | Medium | Two Product JSON-LD entities; the second has no `offers` (live-dom) | Merge rating into the theme's Product block |
| P-12 | Low | LCP / OG file named `w-ice_2_copy.jpg` for Ink Blue (shows the right shoe) | Rename to `silwer-active-ink-blue-three-quarter.jpg` |
| P-13 | Low | "Share you Experience!" | "Write a review" |
| P-14 | Low | No product FAQ; no "who it is for" line in the first screen | 4–6 questions from `pages__faq.md` (sizing, delivery, returns, COD, conditions disclaimer); "Made for feet after 40" sub-line |
