# Product audit: borngood.in `/products/fragrance-detergents` (Fragrance Liquid Laundry Detergent)

Audited 2026-11-15. Read-only: nothing was added to a cart, no picker was clicked. Paths are relative to `clients/borngood/`. Phone = 390 x 844 px.
Site-wide issues S-1 to S-9 are written up in `audit/report/home.md` and apply here too.

| Evidence | File |
|---|---|
| Screenshots | `audit/before/product-mobile.png`, `product-desktop.png` |
| First phone screen with the 844 px line | `audit/report/evidence/product-phone-first-screen.jpg` |
| Probe | `audit/cro-probe/product-live.json` |
| Lighthouse | `audit/lighthouse/live-product-mobile.json`, `live-product-desktop.json` |
| Page text, tags, product record | `source/content/products__fragrance-detergents.md`, `source/pages.json`, `source/products.json` |

## 1. Purpose

| The page must | Today |
|---|---|
| Show name, price, pack choice and the button in the first phone screen | Only the name is there. Price is at about 940 px, the button at 1,204 px |
| Prove it works and is safe, next to the button | The rating, the USDA score and the lab test are all further down or inside a tab |
| Say when it arrives and what happens if it leaks | Not on the page |
| Help pick a pack | 5 sizes, no per-litre price |

Page order on a phone (5,451 px = 6.5 screens at the probe; 6,103 px once lazy content loads):

```
0     announcement bar (2 lines when the 5 L offer shows)
61    header
128   category strip
254   product photo (411 px tall)
680   H1: fragrance liquid laundry detergent
755   3-line description, "show more"
833   "Benefits of Choosing Us" + 3 icons            <- 844 px line
~940  price ₹199, MRP ₹319, (Inclusive Of All Taxes), (37% Off)
~1015 Fragrance: 2 pills
~1090 Pack Size: 5 pills
1204  Qty + ADD TO CART
~1290 product info: Key Ingredients / Offers / More Details (closed)
~1500 "plant-based fragrance liquid laundry detergent" + tabs: Benefits / Description / Key Ingredients
~2010 Customer Reviews: 4.8, 438 reviews
...   frequently asked questions (7) · ingredients (closed) · you may also like (4) · yellow text block · footer
```

## 2. Content and voice

| Finding | Evidence | Verdict |
|---|---|---|
| The opening line says what and for whom: "Packed with powerful plant-based ingredients, this formula is made safe for babies and for people with sensitive skin." | `source/content/products__fragrance-detergents.md` | Good. Keep the idea, fix the grammar ("effectively remove stains") |
| Description depth is high: why use it, USDA Certified BioBased Product 72 %, fragrance notes for both scents, cleaning efficacy (tested at Bureau Veritas), caution line | `source/products.json` `description_text` | Strong content |
| Full ingredient table: 13 ingredients, each with "derived from" and "purpose" | `source/content/products__fragrance-detergents.md` | Rare and valuable. Keep |
| Dose is stated: 40 ml (1 capful) for a normal 6 to 8 kg load, 60 ml for a heavy load; hand wash 40 ml in 4 litres | Same file | Keep. Note: the site FAQ says "6-7 kg" and "approximately 15 litres" (`pages__faqs.md`) |
| The best selling arguments are pictures in the gallery: "47% more washes" (17 against 25 washes per 1 L bottle), "why we are better", "how to bathe your clothes" | `audit/before/product-desktop.png` | Great content, locked in images with empty alt |
| Voice: "how to bathe your clothes", "Inspired by Nature. Made good with Science." | Screenshot | Keep |
| The same three benefit icons (Contemporary Fragrance, Eco Friendly, Safe For Skin) appear three times | `audit/before/product-mobile.png` | Filler above the price |
| 7 real product questions with full answers | Source file | Keep |
| "Free from sulphates, phosphates, parabens" (FAQ) sits beside an ingredient list that names "Methyl Ester Sulphonate" and "Synthetic phosphonate chemistry" | Source file | Different chemicals, but a shopper can read it as a contradiction. Client to word it |
| Information is split over 3 accordions, 3 tabs, 7 FAQs, an ingredients accordion and a closing text block; several repeat each other | Screenshot | Needs one order |

## 3. Visual design

| Area | What is there | Verdict |
|---|---|---|
| Main photo | Clean packshot on pale blue, rounded card, zoom icon, "37% Off" flag, "AS SEEN ON TV" badge | Photo is strong; two badges crowd it |
| Phone layout order | Photo, title, description, icons, then price | Price comes fifth |
| Pickers | Pills for fragrance and pack size; selected pill in beige `#e0c09e` | Clear and friendly. Keep |
| Button | Solid green, 225 x 47 px on a phone, white label | Right size; contrast 2.74 : 1 (S-5) |
| Desktop | Buy column on the right; infographic panels stacked under the photo on the left for about 6,000 px, with the right half empty in the screenshot | The right column may be sticky; a still image cannot confirm it |
| Infographics | Blue wave headers, teal icons, clear comparisons | On brand. Rebuild as live text and keep the look |
| Reviews | Judge.me widget in its own type and green | Reads as a plug-in |
| Yellow block | Centred text on yellow at the end | Heavy |
| Cross-sell | "you may also like": cards show no photo and the "% Off" flag sits on top of the name, in both the phone and desktop captures | Broken or a capture artefact: check on a device (P-8) |

## 4. UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| First phone screen | Name only. Price at about 940 px; pickers from about 1,015 px; Add to cart at 1,204 px = 1.4 screens down | Probe: `phone.h1.y = 680`, `phone.buyCta.y = 1204`, `screensToBuy = 1.4`. Price position read from the screenshot (the probe's price value is a hidden element and is not used) |
| Desktop first screen | Add to cart starts at 901 px on a 900 px screen | Probe: `desktop.buyCta.y = 901` |
| Sticky buy bar | None. The button appears once on a page 6.5 screens long | Probe: `phone.sticky = null` |
| Rating | No stars near the title. "4.8" and "438 reviews" first appear at about 2,010 px on a phone and about 7,240 px on desktop | Screenshots |
| Reviews | Real (Judge.me): 360 five-star, 63 four, 5 three, 2 two, 8 one = 438. The widget states "Some of the reviews shown are from related products the merchant grouped with this one"; fabric conditioner reviews show in this list | `source/content/products__fragrance-detergents.md`; screenshot |
| Price | ₹199 with MRP ₹319, "(Inclusive Of All Taxes)", "(37% Off)" | Screenshot; `source/products.json` |
| Per-litre price | Not shown. From the feed: 1 L ₹199 · 2 L refill ₹149.50 · 3 L can ₹126.33 · 5 L can ₹139.80 · 2 L x 2 refills ₹119.75 per litre. The 3 L can is cheaper per litre than the 5 L can | Computed from `source/products.json` |
| Offers | The "Offers" accordion repeats "5L cans from just Rs. 549/- No coupon code needed". This product's 5 L can is ₹699 | Source file; `source/products.json` |
| Pack picker | 5 sizes show for Japanese Cypress. Brazilian Rosewood has no 3 L can, 2 L refill or 2 L x 2 refills in the feed. What the page does on switching was not tested | `source/products.json` |
| Hidden pack | "1 L Bottle x 2" is priced ₹638 in the feed; two single bottles cost ₹398. It shows in pickers on other pages (cart page) | `source/products.json`; `source/content/cart.md` |
| Quantity | Stepper beside the button, labelled for screen readers | Screenshot; source file |
| Buy now | None | Screenshot |
| Under the button | "product info" accordions. No delivery time, shipping fee, COD or returns line | Screenshot |
| Delivery | No pincode check, no dispatch line | Screenshot |
| Gallery on phones | One photo, no dots, arrows or thumbnails in view, although the page holds 23 media | Screenshot; source file ("Open media 1 … 23 in modal") |
| Proof near the ask | "AS SEEN ON TV" badge only. USDA 72 % and Bureau Veritas are in the "Description" tab, which is not the open tab | Screenshot |
| Help | No WhatsApp, chat or phone line near the buy block | Screenshot |
| Breadcrumb, share, recently viewed | None | Screenshot |
| Pop-up | None in 8 s | Probe |

## 5. Technical SEO

| Item | Status | Evidence |
|---|---|---|
| Title | "Plant-Based Fragrance Liquid Detergent \| Liquid Laundry Detergent – BornGood": specific | `source/pages.json` |
| Meta description | Specific and benefit-led (stains, sensitive skin, USDA certified, baby clothes) | `source/pages.json` |
| H1 | One: "Fragrance Liquid Laundry Detergent". An H2 repeats it | `source/pages.json` |
| Headings | Cart headings come first; an H3 "Benefits of Choosing Us" breaks the order | `pages.json`; Lighthouse `heading-order` |
| OG image | A product photo (Brazilian Rosewood bottle, while the page opens on Japanese Cypress), over `http://` | `source/pages.json` |
| Canonical | Correct | `source/pages.json` |
| Alt text | 39 of 81 images have no or empty alt; the main photo's alt is empty; all 23 feed images have none | `pages.json`; Lighthouse LCP node; `source/products.json` |
| Price labels | Read aloud as "Regular price MRP: ₹ 199 Regular price MRP: ₹ 319 Sale price ₹ 199" | Source file |
| Structured data | Organization, Product. Whether the Product block carries the rating and the offer was not captured by the crawl | `source/pages.json` |
| Breadcrumb | None on the page or in the schema types | Screenshot; `pages.json` |
| Text in images | Benefits, wash count, comparison and dose guide are images | Screenshot |
| Lighthouse SEO | 85 on mobile. The desktop run scored 77 because `robots-txt` failed in that one run and passed in the other five | `audit/lighthouse/live-summary.md` |

## 6. Performance (phone, Lighthouse 12.8.2, one run)

| Metric | Value | Good is |
|---|---|---|
| Performance score | **46** (desktop 76) | 85+ |
| Largest image appears (LCP) | **3.9 s** | under 2.5 s |
| Scripts block the page (TBT) | **2,560 ms** | under 200 ms |
| Layout shift (CLS) | 0.086 | under 0.1 |
| First paint / Speed index / Interactive | 2.1 s / 18.2 s / 40.6 s | |
| Weight and requests | 5.0 MB, 557 requests, 44 hosts | |

| Cause | Number | Lighthouse audit |
|---|---|---|
| Slow first byte in this run | 2,117 ms of the 3.9 s LCP (55 %); document took 920 ms | `largest-contentful-paint-element`, `server-response-time` |
| Scripts | 174 requests, 3,198 KB; about 1,216 KB unused | `network-requests`, `unused-javascript` |
| Third-party code | Blocks 2,730 ms: Google tags 1,085 ms, Shopflo 657 ms, Facebook 535 ms, a pixel script 208 ms, Clarity 203 ms | `third-party-summary` |
| Render-blocking CSS | 4 files (`manic.css`, `slick-theme.css`, `shopflo-styles.css`, `slick.css`) | `render-blocking-resources` |
| Requests | 246 to the store, 122 to cdn.shopify.com, 43 to the checkout host | `network-requests` |
| Images | 355 KB in 48 requests: images are not the weight problem, scripts are | `network-requests` |
| Errors | `m.processData is not a function`; Tawk.to HTTP 400; blocked shop.app frame | Probe `phone.errors`; Lighthouse `errors-in-console` |

## 7. Conversion baseline: 9.5 / 20

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 px | 0.5 | Name at 680 px and a line on who it is for are in the first screen (probe). The next step is not: price and button are below |
| 2 | ★ | One primary action per screen | 1 | One solid Add to cart; pickers are plainly secondary |
| 3 | | CTA in first screen, then sticky or repeated | 0 | Button at 1,204 px; no sticky bar; never repeated |
| 4 | | CTA wording states the outcome | 0.5 | "ADD TO CART"; no price on the button |
| 5 | ★ | Proof within one scroll of every ask | 0.5 | Real rating and reviews exist but start about 760 px below the button; nothing sits at the title; certifications are in a closed tab |
| 6 | | Objections answered where they arise | 0.5 | Ingredients, dose, baby and sensitive-skin questions are answered on the page; delivery, shipping fee and returns are not |
| 7 | | Price before the ask | 0.5 | Price, MRP and tax line above the button; no per-litre price across 5 packs |
| 8 | | Risk reversal near the action | 0 | Nothing under the button |
| 9 | ★ | Forms minimal and honest | 1 | No form in the buying path (review and question forms were not opened) |
| 10 | | Contact paths real | 0.5 | Footer email and phone only |
| 11 | ★ | Nothing invented | 0.5 | Reviews real and the grouping is disclosed. "AS SEEN ON TV" unnamed; the Offers line quotes ₹549 for 5 L cans on a product whose 5 L can is ₹699 |
| 12 | | Navigation short | 0.5 | Same header as home |
| 13 | | Cards sell | 0.5 | Cross-sell cards have a count, picker, price and quick add; no photo shows in either capture |
| 14 | | Product essentials in first phone screen | 0 | Name only; price about 940 px, pickers 1,015 to 1,190 px, button 1,204 px |
| 15 | | Speed | 0 | Lighthouse mobile 46; LCP 3.9 s; TBT 2,560 ms |
| 16 | | Thumb zone | 0.5 | Main button is 47 px tall; 15 other targets under 44 px (probe); no sticky bar |
| 17 | | Findability | 0.5 | Category strip present; no breadcrumb; search hidden on phones |
| 18 | | No dead ends | 0.5 | Ends with 4 cross-sell cards, then a text block; Brazilian Rosewood lacks 3 of the 5 sizes shown (not tested) |
| 19 | ★ | Bag flow works and is measured | 1 | Judged from the page, not used: quantity stepper, Add to cart, cart drawer markup, Shopflo cart frame, analytics tags |
| 20 | | Funnel accessibility | 0.5 | Skip link to product information; labelled quantity and media buttons. Button and price contrast 2.74 : 1; zoom disabled |
| | | **Total** | **9.5 / 20** | **★ failed: 1, 5, 11** |

### Must-have elements

| ID | Element | Status | Note |
|---|---|---|---|
| S1 to S10 | Shell | as on home | S7 sticky bar missing; S10 honest links missing; S8 is good here (title, meta, H1, product OG image) |
| P1 | Breadcrumb | missing | |
| P2 | Gallery with zoom | partial | 23 media and a zoom modal; no dots or thumbnails on phones |
| P3 | Title | have | Variant is not shown as a subline |
| P4 | Rating linked to reviews | missing | The rating exists only inside the reviews block |
| P5 | Price, per-unit price, offer | partial | Price, MRP, tax line; no per-litre price; offer hidden in an accordion and wrong for this product |
| P6 | Variant picker, size guide | partial | Pills for 2 fragrances and 5 packs; no loads-per-pack guide; unavailable combinations not marked |
| P7 | Quantity | have | Stepper beside the button |
| P8 | Add to bag + Buy now | partial | Add to cart only; no price on it |
| P9 | P3 to P8 in the first phone screen | missing | Title only |
| P10 | Policy line under the button | missing | |
| P11 | Delivery: pincode, dispatch, fee, COD | missing | |
| P12 | Payment marks | partial | Footer only |
| P13 | Highlights | have | 3 icons with generic words; the stronger four are in a gallery image ("Effectively removes stains", "Safe for sensitive skin", "Makes clothes last longer", "Good for baby clothes") |
| P14 | Description and details | have | Deep; scattered over tabs and accordions |
| P15 | Reviews block | have | Judge.me: 4.8, 438 reviews, verified names, 15 questions |
| P16 | Product FAQ | have | 7 questions |
| P17 | Cross-sell and bundles | partial | 4 cards with quick add; no photos in the captures; no bundle saving |
| P18 | Sticky buy bar on phones | missing | |
| P19 | Share, recently viewed, help | missing | |

Category add-ons (home care, cleaners, consumables):

| Element | Status | Note |
|---|---|---|
| What it cleans | have | Everyday clothes, linen, towels; front load, top load, hand wash; 9 stain types named in the FAQ |
| How to use and dose | partial | 40 ml per 6 to 8 kg load. In a gallery image and the last text block; not near the button |
| Ingredients | have | 13, with source and purpose |
| Pack sizes with per-litre price | partial | 5 packs; no per-litre price |
| Refill or bundle saving | partial | Refills exist; the saving is not stated. "70% lower" plastic is in the FAQ |
| Test and certification evidence | partial | "USDA Certified BioBased Product 72%" and "tested at Bureau Veritas" in a closed tab; no certificate shown |
| Safety line | have | "Keep out of reach of children…" |

## 8. Issues

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| P-1 | Critical | **The buying block is below the first phone screen** (items 14, 3). Name at 680 px, price about 940 px, button 1,204 px = 1.4 screens down; on a 1440 x 900 laptop the button starts at 901 px. No sticky bar; the button appears once | Probe; `audit/report/evidence/product-phone-first-screen.jpg` | Photo at about half the screen with dots; then name, rating, price with per-litre price, pack pills, quantity and "Add to bag · ₹199" inside 844 px. Sticky buy bar from the moment the button leaves |
| P-2 | High | **No proof beside the ask** (★5). No stars at the title though cards on other pages have them; the 4.8 and 438 reviews start about 2,010 px down; USDA 72 % and the Bureau Veritas test sit in a closed tab | Screenshots; source file | Rating and count under the name, linked to reviews, with the grouping line kept. A proof row by the button: USDA Certified BioBased 72 %, tested at Bureau Veritas |
| P-3 | High | **No delivery or returns facts on the page** (items 8, 6). Shipping fee, dispatch time, COD and the replacement-only rule are on policy pages only | Screenshot; `source/content/policies__*.md`, `pages__faqs.md` | One policy line under the button, verbatim and honest: dispatched in 1 to 2 business days; free shipping above Rs. 299; replacement if damaged or wrong, no returns otherwise. Pincode check as a placeholder until the client supplies data |
| P-4 | High | **Five packs and no way to compare value** (item 7). Per-litre price runs from ₹119.75 to ₹199 and is not shown; the 3 L can beats the 5 L can per litre; a hidden twin pack costs ₹638 against ₹398 for two singles | Computed from `source/products.json` | Per-litre price on every pill and under the price; washes per pack from the 40 ml dose. Client confirms the 3 L and twin-pack prices |
| P-5 | High | **Claims that do not hold on this page** (★11). The Offers line promises 5 L cans "from just Rs. 549" where this 5 L can is ₹699; "AS SEEN ON TV" names nothing (S-4) | Source file; `source/products.json` | Show only offers that apply to this product. Resolve S-3 and S-4 with the client |
| P-6 | Medium | **The best arguments are hard to reach.** "47% more washes", the comparison and the dose guide are images in a phone gallery with no dots; the three generic icons repeat three times; details are spread over 9 containers | Screenshots | One order under the buy block: highlights, why it is different (live text and numbers), how to use, ingredients, reviews, FAQ, pairs with |
| P-7 | Medium | **The picker can offer packs a scent does not have.** Brazilian Rosewood has no 3 L can, 2 L refill or 2 L x 2 refills; Japanese Cypress 1 L refill is sold out. The MRP list under "More Details" leaves out the 2 L and 3 L packs | `source/products.json`; source file | Grey impossible packs before the tap; jump to the nearest pack in stock; complete MRP list |
| P-8 | Medium | **Cross-sell cards show no photo** and the discount flag covers the name, in both captures | `audit/before/product-mobile.png`, `product-desktop.png` | Check on a device. Preview: "Pairs with" cards from the same store card as the collection |
| P-9 | Medium | **Wording that invites doubt.** "Free from sulphates and phosphates" next to "Sulphonate" and "phosphonate" in the ingredient table; dose facts differ between this page (6 to 8 kg, 4 litres) and the FAQ (6 to 7 kg, about 15 litres) | Source file; `source/content/pages__faqs.md` | Client supplies one wording and one dose. The preview quotes the product page and flags the conflict |
| P-10 | Low | **SEO and accessibility.** Duplicate title heading; garbled price labels; empty alt on the main photo; no breadcrumb; OG image shows the other scent | Section 5 | One H1, clean price markup, alt from name and pack, breadcrumb with schema, OG image of the default pack |
| P-11 | Low | No Buy now, share, recently viewed or help line near the button | Screenshot | Add as secondary elements under the buy block |
