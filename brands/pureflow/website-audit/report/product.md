# PureFlow: product page audit (`/products/pureflow-nasal-strips`, Pro Nasal Strips)

Audited 2026-11-15 · live site, read-only · judged at 390 × 844 first, then 1440.

**Evidence keys:** `B/` = `audit/before/` · `L/` = `audit/lighthouse/` · `P/` = `audit/cro-probe/` · `S/` = `source/`. **M** = measured (probe or Lighthouse) · **I** = inferred from a screenshot.
**Lighthouse:** single runs; every run warned "page loaded too slowly to finish". Read scores as ± 5.
**IDs:** issues carry a hyphen (`P-1`); must-have elements do not (`P1`).

## At a glance

| | Value | Evidence |
|---|---|---|
| CRO score | **8 / 20** | table below |
| ★ items below 1 | 1 (0.5), 2 (0), 9 (0.5), 11 (0) | table below |
| Title on a phone | 729 px: the last thing inside the first screen | M · `P/product-live.json` → `phone.h1.y` |
| Price on a phone | 875 px, 31 px below the first screen | M · `phone.price.y` |
| Add to cart on a phone | **1,443 px = 1.7 screens down** | M · `phone.buyCta.y`, `phone.screensToBuy` |
| Sticky buy bar | none | M · `phone.sticky` = null |
| Page below the button | about 18 screens with no buy bar | M · (`phone.pageHeight` 16,713 − 1,443 − 49) ÷ 844 |
| Page length on a phone | 16,713 px = 19.8 screens | M · `phone.pageHeight`, `phone.screens` |
| Pop-up within 8 s | none | M · `phone.overlay` = null |
| Add to cart on desktop | 969 px on a 900 px screen | M · `desktop.buyCta.y` |
| Mobile Lighthouse | Perf 26 · LCP 11.5 s · TBT 340 ms · CLS 0.525 | M · `L/live-product-mobile.json` |

**Probe notes.**
- The probe quotes the price as "Rs.999". That is the struck compare-at price; the selling price is ₹749 (`S/products.json`). The position (875 px) is the price block's and is correct.
- `B/product-mobile.png` is 20,523 px tall, but from about y 16,380 it repeats the top of the page and the footer is missing (a capture wrap, also in the reduced-motion shot). Use the probe's length: about 20 screens, not 24.
- The 844 px screen has no browser bars. On a real phone less is visible, so these are best-case numbers.

## Purpose

| The page's job | What the visitor must do |
|---|---|
| Sell the Shark Tank product to a visitor who arrives from an ad | See name, rating, price and pack, then add to cart, without hunting |
| Answer: does it work, is it safe, which pack, when does it arrive | Pick a colour and a pack with confidence |

## Content and voice

| Works | Evidence |
|---|---|
| Pack tiles with a picture and a price on every pack (10, 20, 30, 90) | `B/product-mobile.png` y ≈ 1,030–1,310 |
| Four plain accordions: How to use, When to wear, Material used, Age restrictions | `S/content/products__pureflow-nasal-strips.md` |
| Named doctors, athlete photos, customer photo reviews, day and night use | `B/product-mobile.png` |
| Comparison tables (Pro vs other strips, Pro vs magnetic strips) | `S/content/products__pureflow-nasal-strips.md` |

| Does not work | Evidence |
|---|---|
| "up to 47% more oxygen with every breath", twice. The brand's own test on 36 adults reports +38.5 % peak nasal inspiratory flow (airflow, not oxygen), and says it was internal, not a clinical trial, not peer reviewed | `S/content/products__pureflow-nasal-strips.md`; `S/content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md` |
| "CDSCO Approved" with no registration number | same product file; `S/missing.md` |
| Unsourced lines: "ASIA'S ONLY PRO NASAL STRIPS", "9,000+ bought last month", "BEST SELLER", "Instant Relief: Feel the effect in 3 secs", magnetic strips "Rs. 100 per Day", "Causes Rashes and Pimples" | product file; `B/product-mobile.png` |
| Wear time disagrees: "12+ Hour Hold" and "Lasts 10+ hours" here; the FAQ says "a maximum of 8-10 hours" | product file; `S/content/pages__faq.md` |
| "Rs. 31 per Day" fits only the 90-pack with the 15 % subscription (3,299 × 0.85 ÷ 90 ≈ 31). The 10-pack is about ₹75 a strip | `S/products.json` |
| The description is slogans ("Feel the Flow \| Own the day"). No dimensions, no "what is in the pack", no skin or removal advice | product file |
| Materials are two phrases: "Ultra Strong single spring band", "Soft hypoallergenic non-woven fabric" | product file |

## Visual design

| Aspect | Finding | Evidence |
|---|---|---|
| First screen | Sale bar, header and two tickers ("AS SEEN ON SHARK TANK INDIA", "PRO PRO PRO") use about 265 px before the photo | I · `B/product-mobile.png` |
| Buy block | Four buttons in one view. The brightest is "Subscribe and Save Extra 15%"; "Add to cart" is a thin outline, the weakest | I · `B/product-mobile.png` y ≈ 1,350–2,150 |
| Pack tiles | Strong idea. Discounts ("30% OFF", "40% OFF", "50% OFF", "BEST SELLER") are baked into images, so they cannot be read aloud or updated with the price | I · `B/product-mobile.png` y ≈ 1,040–1,300 |
| Styles | At least five looks on one page: white theme blocks, a black delivery band, cyan "Next-Gen" cards, dark comparison tables, a dark reviews app | `B/product-mobile.png` |
| Length | About 20 phone screens. Reviews start near 8,500 px (10 screens down) | M · probe · I · `B/product-mobile.png` |
| Desktop | The left column is empty for about 1,600 px beside a long buy column | I · `B/product-desktop.png` y ≈ 900–2,500 |

## UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| Path to cart | Photo → badge → title → rating → price → colour → pack → subscribe → **Add to cart at 1,443 px** | M · probe |
| After the button | No sticky bar and no second buy button for the rest of the page | M · `phone.sticky` · I · `B/product-mobile.png` |
| Cross-sell | "Frequently bought together": 5 rows, 4 pre-ticked (Mouth Tape, Junior strips, Mask, Pillow), "Claim Combo Offer! • Rs.4,830 Rs.5,395". It sits right under the buy buttons and pushes the description down 550 px | I · `B/product-mobile.png` y ≈ 1,610–2,160 |
| Quantity | No stepper; packs stand in | `S/content/products__pureflow-nasal-strips.md` |
| Trust near the button | Payment chips (UPI, VISA, MasterCard): good. No returns, shipping cost or dispatch line | I · `B/product-mobile.png` |
| Delivery | A dated strip (Ordered Nov 15 · Order Ready Nov 16–17 · Delivered Nov 18–19) about 3,000 px down. The policy says 1–2 business days to process and 2–10 to deliver, so the strip shows the best case. No pincode, fee or COD | product file; `S/content/policies__shipping-policy.md` |
| Rating | Stars and "5012 reviews" under the title: good. The reviews block shows "4.8/5": 82 % five-star, 18 % four-star, 0 % for three, two and one | I · `B/product-mobile.png` y ≈ 860 and 8,640–9,000 |
| Safety | Only "anyone over 5 years of age". The "who should not use" list and the wear limit live on the FAQ page | product file; `S/content/pages__faq.md` |
| Help | No WhatsApp link, share button, breadcrumb or recently viewed | product file |
| Mobile basics | No overflow, no pop-up, colour and pack targets are large: good | M · `P/product-live.json` |

## Technical SEO

| Item | Finding | Evidence |
|---|---|---|
| Title | "PUREFLOW PRO NASAL STRIPS \| FIX FOR BREATHING,SNORING, SINUS – PureFlow": 71 chars, all caps, and promises a "fix" | `S/pages.json` |
| Meta description | 135 chars, specific. Says "10 hours sweat resistance" (the page says 12+) | `S/pages.json` |
| H1 | One, correct. An H2 repeats it | `S/pages.json` |
| Canonical · OG image | Self · product image: good | `S/pages.json` |
| Alt text | 15 of 100 images have none. Gallery alts are index numbers ("PUREFLOW PRO NASAL STRIPS 17") | `S/pages.json`; M · `L/` LCP element |
| Structured data | ProductGroup, VideoObject, BreadcrumbList, Organization. Whether it carries the rating was not captured. No FAQ markup | `S/pages.json` |
| Hidden text | "Add your product video URL" is in the page text but not visible in either screenshot. Icon names leak as words: "shopping_cart", "local_shipping", "card_giftcard" | `S/content/products__pureflow-nasal-strips.md`; `B/product-desktop.png` y ≈ 2,500–3,400 |
| Internal links | No link to the 36-person test, the FAQ section for strips, or back to the range. No visible breadcrumb | `S/pages.json` (`internal_links`) |
| Menu | "Nasal Strips" in the header opens the classic strip, not this page (21 inbound links here vs 42) | `S/navigation.json`; `S/pages.json` |

## Performance (Lighthouse 12.8.2, ± 5)

| Metric | Mobile | Desktop | Good |
|---|---|---|---|
| Performance | 26 | 39 | ≥ 85 |
| LCP | 11.5 s | 6.7 s | ≤ 2.5 s |
| FCP | 6.1 s | 2.8 s | ≤ 1.8 s |
| TBT | 340 ms | 80 ms | ≤ 200 ms |
| CLS | 0.525 | 0.339 | ≤ 0.1 |
| Speed Index | 16.9 s | 9.2 s | ≤ 3.4 s |
| Requests · weight | 401 · 2.8 MB | 485 · 10.5 MB | |

| Cause | Number | Audit ID |
|---|---|---|
| The main photo is inserted by a gallery app, so the browser asks for it late (73 % of LCP is load delay) | 8.5 s | `largest-contentful-paint-element` (`pwzrswiper-img-0`) |
| The whole product block jumps after first paint | 0.525 | `layout-shifts` (`main#MainContent`) |
| Server response | 1,540 ms | `server-response-time` |
| Render-blocking CSS | 5 files, 890 ms | `render-blocking-resources` |
| DOM size | 3,055 elements | `dom-size` |
| Country flags from the currency converter app | 159 of 401 requests | `network-requests` (`flagcdn.com`) |
| Off-screen images loaded up front | 1,040 KiB | `offscreen-images` |
| Icon font for three delivery icons | 126 KB | `font-display`, `network-requests` |
| A `.mov` video on desktop | 5.3 MB of 10.5 MB | `network-requests` (`product-desktop`) |
| App extensions seen | 8: gallery (ProductWiz), mega menu, Reelfy, Bitespeed, Doran reviews, ReferRush, currency converter, post-purchase upsell | `network-requests` |
| Console errors | 2–3 (currency converter and Bitespeed CORS, `shop.app` frame blocked) | `errors-in-console` |

## Conversion baseline: 20-point checklist

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test | 0.5 | Title is in the first screen at 729 px (M), but no audience line, and price and button are below it |
| 2 | ★ | One primary action | 0 | Subscribe, Add to cart, Buy it now and Claim Combo in one view; the primary is the faintest; 4 pre-ticked add-ons (I) |
| 3 | | CTA first screen, then sticky | 0 | Button at 1,443 px; no sticky bar; about 18 screens follow (M) |
| 4 | | CTA wording | 0.5 | "Add to cart", "Buy it now": clear, no price. The combo button carries its price |
| 5 | ★ | Proof near every ask | 1 | Stars, "5012 reviews" and the Shark Tank badge sit within one scroll of the button |
| 6 | | Objections answered | 0.5 | How to use, when, material, age: yes. Returns, shipping cost, per-night price, who should not use: no |
| 7 | | Price before the ask | 0.5 | Price and pack prices come before the button; no per-strip price; top price at 875 px (M) |
| 8 | | Risk reversal | 0 | Nothing under the button |
| 9 | ★ | Forms minimal and honest | 0.5 | Question form (3 fields) and newsletter: no consent line; success states not tested |
| 10 | | Contact paths | 0.5 | Menu and footer only; none near the buy block |
| 11 | ★ | Nothing invented | 0 | "47% more oxygen" contradicts the brand's own test; "CDSCO Approved" without a number; "Asia's only", "9,000+ bought last month", "Best seller" without a source |
| 12 | | Navigation short | 0.5 | 5 links, search, bag; no shop link; no breadcrumb |
| 13 | | Cards sell | 0.5 | Cross-sell rows have image, variant and price; names are cut off; rows are pre-ticked |
| 14 | | Product essentials in first screen | 0 | Only the name is inside 844 px (M) |
| 15 | | Speed | 0 | Mobile 26, LCP 11.5 s, CLS 0.525 (M) |
| 16 | | Thumb zone | 0.5 | Carousel arrows 30 × 30 (M); no sticky bar |
| 17 | | Findability | 0.5 | Search in the header; no path back to the range |
| 18 | | No dead ends | 0.5 | All 8 variants are in stock. The page ends on a question form and the footer |
| 19 | ★ | Bag flow and measurement | 1 | Add to cart, Buy it now, cart drawer markup and tags present. Judged from the page; the cart was not used |
| 20 | | Funnel accessibility | 0.5 | A11y 93; 20 contrast failures ("Sale" badge 2.7 : 1, cross-sell prices 2.5–3.5 : 1); 9 focusable items inside hidden slides |
| | | **Total** | **8** | |

### Must-have elements (`PAGE-ESSENTIALS.md`)

| ID | Element | Status | Note |
|---|---|---|---|
| P1 | Breadcrumb | ✗ missing | Markup only, nothing visible |
| P2 | Gallery | ◐ partial | 19 media, swipe with dots, zoom; loads late through an app |
| P3 | Title | ✅ have | All caps |
| P4 | Rating | ◐ partial | Stars and count under the title; "4.8/5" only in the reviews block |
| P5 | Price | ◐ partial | Price, compare-at, pack prices; no per-strip price |
| P6 | Variant picker | ✅ have | Colour and pack tiles; every choice available |
| P7 | Quantity | ✗ missing | |
| P8 | Buy buttons | ◐ partial | Both exist; Add to cart is the weakest; no price on it |
| P9 | P3–P8 in the first phone screen | ✗ missing | Only the title |
| P10 | Policy line under the button | ✗ missing | |
| P11 | Delivery | ◐ partial | Dated strip far down; no pincode, fee or COD |
| P12 | Payment marks | ✅ have | UPI, VISA, MasterCard |
| P13 | Highlights | ◐ partial | One "Instant Relief" box; three icon lines, one is the 47 % claim |
| P14 | Description and details | ◐ partial | Use, wear, material, age; no size, pack contents or care |
| P15 | Reviews block | ✅ have | Summary, photos, filters, "Write a review", questions |
| P16 | Product FAQ | ◐ partial | 4 accordions; the safety FAQ is on another page |
| P17 | Cross-sell | ◐ partial | Exists; pre-ticked and placed above the description |
| P18 | Sticky buy bar | ✗ missing | |
| P19 | Share, recently viewed, help | ✗ missing | |

### Category add-ons: wellness devices and strips

| Element | Status | Note |
|---|---|---|
| How it works in 3 steps | ◐ partial | One paragraph ("Next-Gen Nasal Tech") built on the 47 % claim |
| Who it is for and not for | ◐ partial | "sleep, workouts and everyday breathing support"; "not for" is only the age line |
| How to apply | ✅ have | "How to use?" accordion |
| Pieces per pack and per-night cost | ◐ partial | Packs and prices: yes. Per-night cost: one line that fits one pack with a subscription |
| Safety notes verbatim | ◐ partial | Age only; wear limit and exclusions are on the FAQ page |

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| P-1 | Critical | The buy path is below the first phone screen: price 875 px, Add to cart 1,443 px (1.7 screens), no sticky bar for the next 18 screens | M · `P/product-live.json` | Gallery about half the screen with dots; title, rating, price, pack and "Add to cart · ₹749" inside 844 px; split sticky bar once the button leaves |
| P-2 | Critical | "47% more oxygen" contradicts the brand's own published test; "CDSCO Approved" has no number | `S/content/products__pureflow-nasal-strips.md`; the 36-person test article | Use the test's numbers with their stated limits and link the article; registration number `[needs client input]` |
| P-3 | Critical | Phone perf 26 (± 5): LCP 11.5 s, CLS 0.525, server 1.5 s | M · `L/live-product-mobile.json` | First gallery image in the HTML with `fetchpriority="high"`; reserve heights; defer apps, reels and reviews until scroll; no `.mov` |
| P-4 | High | Four competing actions; the primary button is the faintest; add-ons are pre-ticked | I · `B/product-mobile.png` y ≈ 1,350–2,150 | One solid "Add to cart · price"; "Buy it now" secondary; subscription as a choice inside the pack picker; cross-sell lower, unticked |
| P-5 | High | No returns, shipping or dispatch line near the button; the delivery strip shows the best case | product file; `S/content/policies__shipping-policy.md`, `policies__refund-policy.md` | Verbatim line under the button: processed in 1–2 business days, delivery in 2–10; the real returns rule; COD only if the client confirms |
| P-6 | High | Safety and wear time are split and disagree (12+ hours here, 8–10 hours maximum in the FAQ) | product file; `S/content/pages__faq.md` | One "Who it is for, who should not use it" block, verbatim from the FAQ; one wear-time figure the client confirms |
| P-7 | High | Pack value is unclear: no per-strip price; "% OFF" sits in images; "Rs. 31 per Day" fits one case; compare-at ₹8,999 on a ₹3,299 pack | `S/products.json`; I · `B/product-mobile.png` | Per-strip price on every pack, computed from the listed price; strike price only where it is real; state the pack and condition beside any per-day price |
| P-8 | High | Claims without a source: "Asia's only", "9,000+ bought last month", "Best seller", "effect in 3 secs", competitor price and rash claims; the reviews block shows 0 % for 3, 2 and 1 stars across "5012 reviews" | product file; I · `B/product-mobile.png` | Verbatim or left out; the client confirms each source and the review export |
| P-9 | Medium | 20 screens, five visual styles, proof in the wrong order: reviews start 10 screens down; the test is not linked | M · probe · I · `B/product-mobile.png` | Order: buy block, 3 highlights, how it works, test numbers, doctors, reviews, FAQ, cross-sell |
| P-10 | Medium | Missing basics: breadcrumb, quantity, share, WhatsApp help, recently viewed, pack contents, dimensions | product file | Add each; dimensions and contents `[needs client input]` |
| P-11 | Medium | SEO: all-caps "fix" title, index-number alts, 15 images without alt, leaked icon names, hidden "Add your product video URL", no FAQ markup | `S/pages.json`; product file | Sentence-case title without a treatment claim; real alt text; SVG icons; remove the empty video block; FAQ markup |
| P-12 | Medium | Accessibility: 20 contrast failures, 9 focusable items in hidden slides, 30 px arrows | M · `L/` `color-contrast`, `aria-hidden-focus`; probe | Brand cyan with dark text for badges; `inert` on hidden slides; 44 px controls |
| P-13 | Low | Desktop: button below the first screen (969 px); empty left column for about 1,600 px | M · probe · I · `B/product-desktop.png` | Sticky gallery beside a shorter buy column |
| P-14 | Low | Two tickers above the product on every page | I · `B/product-mobile.png` y ≈ 170–265 | One rotating announcement bar; Shark Tank as a proof line near the title |
| P-15 | Low | The header's "Nasal Strips" opens the classic strip; the Pro's handle has no "pro" in it | `S/navigation.json`; `S/products.json` | Point the menu to the Pro; leave the URL as it is |
