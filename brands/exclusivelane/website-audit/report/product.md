# Product `/products/sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058`: live-site audit

"Spice Box With Spoon In Sheesham Wood", SKU EL-005-058, Rs. 999 (MRP Rs. 1,749), "67 reviews". Audited 2026-11-21. Evidence keys:
- **shots** = `audit/before/product-mobile.png` (390 px, 2x) and `product-desktop.png`
- **probe** = `audit/cro-probe/product-live.json` (read-only)
- **measure** = extra read-only position and tap-target check on 21 Nov (elementFromPoint at three points per control; no clicks)
- **LH** = `audit/lighthouse/live-product-mobile.json` / `-desktop.json`
- **src** = `source/content/products__sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058.md`, `source/products.json`, policy pages in `source/content/`

## Purpose

| Job of this page | What the visitor needs to do |
|---|---|
| Sell the store's best-seller: a sheesham masala dabba with a glass lid, nine compartments and a spoon, often bought as a gift ("I bought this spice box as a gift for my mother") | See it, trust it (rating, reviews, policies), know the size and what is in the box, and add it to the bag on the first phone screen |

## Content and voice

| Finding | Evidence |
|---|---|
| The facts a buyer needs exist and are good: "MATERIAL: Sheesham Wood", "DIMENSIONS: (L * W * H) = (8 * 8 * 2) … Inch" / "20.3 cm x 20.3 cm x 5.1 cm", "PRODUCT WEIGHT: 721 grams", "Capacity: 50 ml", "PACKAGE CONTENT: 1 Box, 1 Spoon", "attached glass lid for easy viewing", "As this product is handcrafted there might be a slight color or design variation, which is natural and hence makes the product unique." | src |
| They sit inside a **collapsed "Description" accordion at 2,023 px** (2.4 phone screens down). Above the fold the page shows only COLOUR, MATERIAL and ART FORM lines (about 1,400 px). No care line on the page at all (the only care advice is in the collection's SEO FAQ). | measure (`Description` y 2,023), shots |
| The description is warm and gift-led ("the perfect gift for mothers and grandmothers and all of your cooking-loving loved ones") but carries encoding errors: "€˜masala-dabba€™", "8€� (L)". It calls the box "this Nine Blends" and the wood "sheesham beach wood"; the FAQ repeats "sheesham beach wood" while the spec says "Sheesham Wood". | src, `products.json` description_text |
| "Why Choose Us ?" says "10+ YEARS, 12 LAKH CUSTOMERS … delivered to more than 12 lakh customers"; the same block appears again in the page text as "more than **10 lakh** customers". "120+ ARTISANS" conflicts with About's "100 plus". | src (both blocks), `pages__about-us.md` |

## Visual design

| Finding | Evidence |
|---|---|
| The lead photo is excellent: top-down, nine spice colours, glass lid open, warm wood, the illustrated gift box behind. It should stay the hero. | shots, `products.json` images[0] |
| Phone gallery: one 388 px image at 254–642 px; no visible thumbnails or dots in the first screen although the product has 8 images. | measure (`imgs`), shots, `products.json` (8 images) |
| The buy column is crowded: price → "Inclusive of all taxes" → a bordered "BEST OFFERS FOR YOU!" box with three coupon rows → Quantity → cyan "Add to cart" → black "BUY NOW" with a green "Extra 3% Off on Prepaid Orders" tag and UPI logos → seven icon lines → share → "Why Choose Us ?" with three large round icons. | shots `product-mobile` screens 1–2 |
| Small type: 60 text elements under 14 px (SKU 11 px, "42% OFF" 12 px, coupon codes 10 px). | measure `smallText` |

## UX and conversion

### Where things sit on a 390 × 844 phone (scroll 0)

| Element | Position | In first screen? | Source |
|---|---|---|---|
| Announcement (WhatsApp number) | 0–53 px | yes | measure |
| Visible title (an **H2**; the H1 is hidden on phones) | 148 px | yes | measure (`h1all` 0×0), probe "no visible <h1>" |
| Main image | 254–642 px | yes | measure |
| Stars + "67 reviews" | 688 px | yes | measure |
| **Price Rs. 999** (MRP Rs. 1,749, "42% OFF") | **709–733 px** | yes, 41 px above the sticky bar | probe, measure |
| Expired Diwali coupon box (ELDW05 / ELDW08 / ELDW12) | 879–1,047 px | no | measure |
| Quantity + **"+ Add to cart"** | 1,107 / **1,139 px = 1.35 screens down** | no | probe |
| In-page "BUY NOW · Extra 3% Off on Prepaid Orders" | 1,197 px | no | measure |
| "FREE RETURNS + FREE SHIPPING" / "Ships in 24 Hours" | 1,331 / 1,366 px | no | measure |
| Fixed bottom bar: − 1 + and "BUY NOW" | 774–844 px, from load | yes | measure (`#stickycart`) |
| **WhatsApp chat iframe** | 80–380 × 754–834 px, z-index 999999999 | yes | measure (`#kiwi-big-iframe-wrapper`) |

**Tap test (read-only, elementFromPoint):** at the centre and both edges of the sticky "BUY NOW" (148, 789, 225×50) the top element is the chat iframe; the same for the "+" quantity button. Only "−" and the left half of the quantity field are reachable. On desktop the chat iframe also covers the centre of the sticky BUY NOW and the right part of the in-page BUY NOW at load. A phone visitor who taps the one buy button on screen opens WhatsApp chat.

| Finding | Evidence |
|---|---|
| **Promises next to the buttons that the policies do not back:** "FREE RETURNS + FREE SHIPPING" (policy: return or replacement only for damaged, wrong or different items; COD orders pay Rs 49 shipping) and "Ships in 24 Hours" (no policy states a dispatch time; delivery is 3–5 or 7–10 business days depending on the page). | measure, `policies__refund-policy.md`, `pages__shipping-returns.md`, `pages__faqs.md` |
| "BEST OFFERS FOR YOU!" lists Diwali codes ELDW05/08/12 for carts above Rs. 3,599 / 5,599 / 8,999: on a Rs. 999 item, all three need 4–9 boxes, and Diwali has passed. The box costs 168 px between price and button. | measure, src |
| Two equal primary buttons (cyan Add to cart, black BUY NOW → pickrr/Shiprocket checkout) plus the green chat bubble; the prepaid tag "Extra 3% Off on Prepaid Orders" is the only live-looking offer. | shots, probe sticky text |
| Proof is real and close: stars + "67 reviews" sit right above the price; the reviews block (breakdown 34 five-star, 33 four-star) is at 2,215 px. Missing: customer photos, verified marks, sorting by "with photos"; newest visible review is dated 03/15/2024; one review says "i got discount by using GrabOn coupon code". | measure, shots, src |
| A store-wide review carousel ("Let customers speak for us from 1342 reviews") is in the page HTML but hidden on phone and desktop; it includes "the hand-painted peacock is so detailed" and lamp, mug and dinner-set reviews. Visitors don't see it; search engines read it as this page's text. | src, measure (H2 hidden) |
| Delivery: the "Shipping information" accordion only says "For Shipping & Returns Policy -Click Here" and "For tracking your Order … click on the Whatsapp Chat Icon". No pincode check, no delivery days, no COD fee on the page. | src |
| Cross-sell "More from All Kitchen & Dining": 6 cards, 3 sold out with disabled "Sold out" buttons, none related to spice storage. "Recently viewed" heading is empty. FAQ has one question. | shots `product-desktop` lower screens, src |
| Breadcrumb "Home > Spice Box With Spoon In Sheesham Wood" skips the collection. | shots |
| Gift angle is under-used: description and a review pitch it as a gift for mothers; gift wrap (Rs. 30) exists only in the cart drawer; the illustrated gift box appears only in the photo. | src, `home.md` cart drawer |

## Technical SEO

| Item | Status | Evidence |
|---|---|---|
| Title | "Buy Sheesham Wood Square Spice Box (9 Containers) With Spoon Online – ExclusiveLane": specific, good | `pages.json` |
| Meta description | Specific ("…the top is covered with glass for a see-through effect. ⭐ Handmade…"); missing spaces after full stops | raw HTML |
| OG image | Product photo, but `http://` | `pages.json` |
| H1 | Present in HTML but **hidden on phones** (0×0); the visible title is an H2 duplicate. Google indexes the phone version. | measure, probe |
| Headings | "Customer Reviews" H2 ×4 (3 hidden), "Let customers speak for us" hidden H2; LH `heading-order` fails (coupon rows are H5) | `pages.json`, LH |
| Structured data | Product with Offer (price 999 INR, InStock, `priceValidUntil` 2026-12-01) and BreadcrumbList; **no aggregateRating**, so the 67 reviews never show as stars in search; schema description carries the mojibake | raw HTML |
| Alt text | 14 of 51 images without alt; all 8 product images have empty alt in the catalogue (the theme falls back to the title on the main image) | `pages.json`, `products.json`, measure |
| Internal links | Cross-sell links to sold-out items; breadcrumb skips the collection | shots |

## Performance (Lighthouse 12.8.2, one run)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | **61** | 76 |
| LCP | **6.6 s** (main product image) | 3.1 s |
| TBT | 440 ms | 30 ms |
| CLS | 0.003 | **0.064** |
| Weight / requests | 3.5 MB / **181** | 3.6 MB / 178 |
| Third parties | pickrr.com 967 KB · GTM 511 KB (309 ms) · **Judge.me 233 KB** · Facebook 215 KB (223 ms) · Shopify 103 KB · Shiprocket 70 KB · Clarity 30 KB | |
| Savings LH lists | Offscreen images 755 KiB · unused JS 652 KiB · image sizing 217 KiB | |
| Accessibility | **75** mobile / **71** desktop: `button-name` (quantity buttons), `color-contrast` (payment button text), `heading-order`, `target-size`, `image-alt`, `link-name`, `frame-title` | LH |

## Conversion baseline

**CRO score: 9.5 / 20.** ★ items below 1: **1, 2, 9, 11 (0), 19.**

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 | 0.5 | Name, photo, rating and price in screen 1; no audience; the only buy control on screen is covered by the chat; H1 hidden |
| 2 | ★ | One primary action per screen | 0.5 | Add to cart and BUY NOW as equal solids, plus the green chat bubble and "Copied" coupon chips |
| 3 | | CTA in first screen, then sticky | 0.5 | Sticky BUY NOW from load (good) but covered by the chat iframe |
| 4 | | CTA wording states the outcome | 0.5 | "+ Add to cart" without price; BUY NOW carries a prepaid offer |
| 5 | ★ | Proof within one scroll of every ask | 1 | Stars + "67 reviews" at 688 px, 451 px above the button |
| 6 | | Objections answered where they arise | 0.5 | Material shown; size, weight, capacity, box contents collapsed at 2,023 px; no care, no delivery days |
| 7 | | Price before the ask | 1 | Price, MRP, saving and "Inclusive of all taxes" above the button |
| 8 | | Risk reversal near the action | 0.5 | A returns line sits under the buttons, but it overstates the policy |
| 9 | ★ | Forms minimal and honest | 0.5 | "Ask a question" (Name, Email, Message, hCaptcha notice) is labelled; footer email form has no label or consent; neither submitted |
| 10 | | Contact paths real | 1 | WhatsApp line under the buttons, phone and care@exclusivelane.com in the details, chat widget |
| 11 | ★ | Nothing invented | **0** | "FREE RETURNS + FREE SHIPPING" and "Ships in 24 Hours" are not backed by policy; expired Diwali codes shown as "BEST OFFERS FOR YOU!"; "12 lakh" and "10 lakh" versions of one claim |
| 12 | | Navigation short | 0.5 | 9 top items, 221 menu links |
| 13 | | Cards sell | 0.5 | Cross-sell cards: half sold out, unrelated |
| 14 | | Product essentials in the first phone screen | 0.5 | Name 148 px and price 709 px in; in-page quantity 1,107 px and Add to cart 1,139 px out; sticky qty + BUY NOW in but blocked |
| 15 | | Speed | 0 | LH mobile 61, LCP 6.6 s |
| 16 | | Thumb zone | 0 | 18 targets under 44 px (probe); sticky BUY NOW and "+" covered (measure) |
| 17 | | Findability | 0.5 | Header search; breadcrumb skips the collection |
| 18 | | No dead ends | 0.5 | Sold-out cross-sell with disabled buttons; empty "Recently viewed" |
| 19 | ★ | Bag flow works and is measured | 0.5 | Cart drawer in the HTML; BUY NOW goes to the pickrr/Shiprocket checkout; not exercised; no `data-track`; Shopify analytics stubbed |
| 20 | | Funnel accessibility | 0 | LH a11y 75 / 71; quantity buttons unnamed; contrast fail on the payment button; H1 hidden on phones |

### Must-have elements

| ID | Element | Live | Note |
|---|---|---|---|
| P1 | Breadcrumb | partial | Skips the collection |
| P2 | Gallery with zoom | partial | 8 images exist; one visible on phone, no dots seen; photoswipe zoom markup present (LH LCP element) |
| P3 | Title | have | Visible as H2 on phone |
| P4 | Rating linked to reviews | have | Stars + "67 reviews" |
| P5 | Price, per-unit, offer | partial | Price, MRP, "YOU SAVE 42% (Rs. 750)"; offer box shows expired codes |
| P6 | Variant picker | n/a | Single variant ("Default Title") |
| P7 | Quantity | have | Stepper at 1,107 px; sticky stepper's "+" covered |
| P8 | Add to bag + Buy now | partial | Both exist; 1.35 screens down; sticky BUY NOW blocked by chat |
| P9 | P3–P8 in the first phone screen | partial | Title, rating, price in; quantity and button out (except the blocked sticky bar) |
| P10 | Policy line under the button | partial | Present but untrue as worded |
| P11 | Delivery: pincode, dispatch, fee, COD | missing | Only a policy link; "Ships in 24 Hours" unbacked |
| P12 | Payment marks | partial | UPI logos on BUY NOW only; no cards/net banking/COD line |
| P13 | Highlights | partial | Colour, material, art form, made in India; no compartments, size or glass lid |
| P14 | Description and details | partial | Complete but collapsed and garbled; no care |
| P15 | Reviews block | partial | Summary + breakdown + text; no photos, no verified marks; one coupon-site review |
| P16 | Product FAQ | partial | One question ("What is the material of wood?") with a wrong-sounding answer |
| P17 | Cross-sell and bundles | partial | Unrelated rail, half sold out; no bundle |
| P18 | Sticky buy bar on phones | partial | Present from load, blocked by chat |
| P19 | Share, recently viewed, help | partial | Share (Facebook, Twitter, Pinterest), WhatsApp bulk line; recently viewed empty |

## Issues

| ID | Severity | Problem (evidence) | Fix |
|---|---|---|---|
| P-1 | Critical | "FREE RETURNS + FREE SHIPPING" and "Ships in 24 Hours" beside the buy buttons; policies allow returns only for damaged, wrong or different items, COD pays Rs 49, and no page states a dispatch time (measure, policy pages) | Replace with verbatim policy wording: free shipping in India on prepaid orders; COD flat Rs 49; return or replacement if damaged, wrong or different from the image; dispatch and delivery days `[needs client input]` |
| P-2 | Critical | The WhatsApp chat iframe covers the sticky BUY NOW and the "+" quantity button on the phone (all tap points), and the BUY NOW on desktop (measure) | Move chat out of the bottom bar's area or into it as a small icon; hide while the buy bar shows |
| P-3 | High | Add to cart sits 1.35 screens down (1,139 px); an expired Diwali coupon box (879–1,047 px) sits between the price and the button (probe, measure) | Name, rating, price, quantity, Add to bag and the policy line inside 844 px; at most one offer line, only if live |
| P-4 | High | Size, weight, capacity, box contents and the glass lid are in a collapsed accordion at 2,023 px; no care line; no delivery days (measure, src) | Highlights under the button: "9 compartments · glass lid · sheesham wood · 20.3 × 20.3 × 5.1 cm · 721 g · box + spoon"; care line from the client |
| P-5 | High | Phone speed: LH 61, LCP 6.6 s, 181 requests; Judge.me 233 KB and pickrr 967 KB load up front (LH) | Load the checkout widget on intent; lazy-load the reviews widget below the fold; preload the main image |
| P-6 | Medium | Facts disagree on one page: "12 lakh" vs "10 lakh" customers; "120+" vs About "100 plus" artisans; "sheesham beach wood" vs "Sheesham Wood"; "42%" here vs "43% Off" on cards; garbled characters (src) | One verified figure each or `[needs client input]`; fix encoding; ask the client which wood |
| P-7 | Medium | H1 hidden on phones (visible title is an H2); 4 "Customer Reviews" H2s; Product schema without aggregateRating; product images with empty alt; http OG image (measure, raw HTML, `products.json`) | One visible H1; add aggregateRating from Judge.me; alt text per image |
| P-8 | Medium | Reviews: no photos or verified marks; newest shown from 03/15/2024; a GrabOn coupon review; a hidden store carousel in the HTML with a "hand-painted peacock" review (src, shots) | Show the 67-review summary with photo reviews first; keep only reviews that describe this box; drop the hidden store carousel |
| P-9 | Medium | Cross-sell: 3 of 6 sold out, unrelated (platter, tea sets, mugs) (shots) | "Pairs with": in-stock spice boxes, jars and oil bottles; never sold-out cards |
| P-10 | Low | Breadcrumb skips "Spice Boxes" (shots) | Home > Spice Boxes > product |
| P-11 | Low | Accessibility: unnamed quantity buttons, contrast fail on the payment button, 18 small targets, 60 text elements under 14 px (LH, probe, measure) | Labels, 4.5:1 contrast, 44 px targets, 14 px minimum |
| P-12 | Low | 8 photos, one visible on the phone without dots (shots, `products.json`) | Swipe gallery with dots and zoom; lead with the top-down nine-spice shot |
| P-13 | Low | Gift use is the main story in reviews and copy, but gift wrap (Rs. 30) and the illustrated gift box are not mentioned near the button (src, cart drawer in `home.md`) | One gifting line near the button: gift box as photographed, gift wrap Rs. 30 at checkout (confirm with client) |
