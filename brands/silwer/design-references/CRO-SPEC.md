# Silwer: conversion spec

> Status: §1–4 (Live site, Facts) filled by the auditor, 2026-11-21. "In the new page" (§4) and §5 filled by the art director, 2026-11-21, for the recommended concept A "Part by Part" (draft until the owner approves `DESIGN-DIRECTION.md`). Section names refer to `DESIGN-DIRECTION.md` §5 ("Home 3" = home table row 3). The builder builds every row; the CRO reviewer checks every row, every round.
> Rules and the full element list: `library/conversion/PAGE-ESSENTIALS.md`, `library/conversion/PATTERNS.md`. Checklist: `engine/templates/CRO-CHECKLIST.md`. Audit: `audit/report/` (issue IDs `H-n`, `C-n`, `P-n`, sitewide `S-n` in `home.md`). Measurements: `audit/cro-probe/*-live.json`, `audit/cro-probe/manual-checks-live.json`.

**Goal.** The preview works as a **store that converts** on a phone, not only as a concept. This is the bar we pitch.

**Hard rules**
- Facts come only from `source/`. A missing fact is a visible `[needs client input]` tag and a line in §2.
- Nothing invented: no reviews, ratings, counts, stock, countdowns, "bestseller" badges or urgency.
- Policies stay honest and sit near the buy action, including a no-returns or final-sale rule.
- The approved design is not redesigned for conversion. CRO elements are built in the same visual language.
- The preview is a mock store: the bag drawer works; Checkout shows "not in this preview".

## 1. Verified facts to use

| Fact (verbatim or a short form) | Source file |
|---|---|
| Shipping: "Standard Delivery is free, with no minimum order value, and arrives within 5 to 7 working days." Express Delivery Rs. 199, 3 to 4 working days; "Both are available on prepaid and Cash on Delivery orders." "We currently ship within India only." | `source/content/pages__faq.md`, `pages__shipping-policy.md` |
| Dispatch or delivery time: Standard "ship confirmed orders within 3 (three) working days"; Express "within 1 (one) working day"; tracking details sent on dispatch. Express charge non-refundable once shipped | `pages__shipping-policy.md` |
| Returns / exchange / cancel: "return or exchange within 10 days of delivery", product "unused, unworn, and in its original packaging", tags intact; "free reverse pickup from your address (no cost to you, for all serviceable pin codes)"; refunds "within 5-7 business days" after QC; exchange to a different size or colour of the same product; cancelled before shipping → Express charge refunded | `pages__return-refund-policy.md`, `pages__faq.md` |
| Warranty: "90-day limited warranty covering manufacturing defects" (sole separation, stitching, adhesive, hardware); not wear and tear or misuse | `pages__warranty-policy.md`, `pages__faq.md` |
| Payment methods (COD only if stated): COD offered with "an additional cash handling charge of Rs. 199"; COD ₹199 non-refundable; live product pages: "COD* & UPI Available", "Secure Checkout", footnote "*COD on eligible orders. ₹199 convenience charge applies." Buy Now runs through GoKwik checkout | `pages__faq.md`, `pages__shipping-policy.md`, `products__silwer-active-ink-blue.md`, `audit/cro-probe/live-dom-390.json` |
| Contact (WhatsApp, email, phone): hello@silwer.in · +91-8130346990 (WhatsApp: "WhatsApp us at 8130346990"; header link `wa.me/918130346990`) · Monday to Friday, 10am – 6pm · Mymoai Care Private Limited, 704, 7th Floor, Palm Court, Mehrauli Gurgaon Road, Sector 16, Gurgaon, Haryana 122007 | `pages__contact-us.md`, `pages__return-refund-policy.md`, `audit/cro-probe/live-dom-390.json` |
| Ratings and review counts shown on the live site (2026-11-20/21): Active Ink Blue 5.0 · 6 reviews (6 × 5★) · Active Ice Blue 5.0 · 6 · Active Lime White 5.0 · 5 · Ease Castle Grey 4.7 · 11 (9 × 5★, 1 × 4★, 1 × 3★; contains repeats, see §2) · Ease Kohl Black 5.0 · 1. Ink Blue verbatim reviews: Vikasmalhotrapathankot, SS, Vanita, Anuupam, Shaurya srivastava, Anonymous | `content/collections__all.md`, `content/products__silwer-*.md`, `audit/cro-probe/product-live.json` |
| Founder, press, social reach (with the date seen): founders Pranjal Singh (strategy and growth), Pravaal Singh (product and operations), Saahil Chopraa (brand and communications), no photos verified. Experts quoted verbatim: Dr. Rahul Tiwari (biomechanist, PhD Sports Science), Apurva Kulkarni (sports and exercise medicine specialist), Dr. Swaroop Patel (MBBS, MS, orthopaedic surgeon). Social: Instagram `@wearesilwer`, Facebook, LinkedIn (no follower counts in source). Press: none in source | `pages__our-story.md`, `home.md`, `navigation.json` |
| Offers that exist (bundles, subscription, wallet, gifting): announcement bar "Use code FIRST500 to get ₹500 off your order" (seen 2026-11-21; terms not in source). Active MRP ₹5,999 → ₹5,499 (8 % off, real compare-at). Ease ₹4,299, no MRP. No bundles, subscription, wallet or gifting in source. Waitlists: women's range "dropping soon" (Notify Me), Everyday and Arrive "Sign Up for Pre-Orders" | `audit/before/*.png`, `products.json`, `audit/cro-probe/live-dom-390.json` |
| Catalogue: 5 men's products, sizes UK/India 6–11. Active (Ink Blue, Ice Blue, Lime White) ₹5,499, all sizes available; Ease Castle Grey ₹4,299 (7, 8, 9 available), Ease Kohl Black ₹4,299 (6–10 available). Types: "Men's Walking & Jogging Shoes" (Active), "Men's Walking" (Ease) | `products.json`, `source/missing.md` hand notes |
| Active specs: weight (UK 8) 310 g · stack 25 mm · heel-to-toe drop 5 mm · ground-contact 85 % · collar 60 mm · toe spring 18 mm · heel spring 12 mm · "Elastic lacing for easy entry" | `products__silwer-active-ink-blue.md` |
| Ease specs: weight (size 8) 240 g · stack 25 mm · drop 4 mm · contact area 90 % · collar 60 mm · toe spring 15 mm · heel spring 10 mm · "Hook-and-loop strap, one hand easy sticky strap" | `products__silwer-ease-castle-grey.md` |
| Materials (Active): engineered jacquard mesh upper, bamboo fabric inner lining, open-cell foam footbed, high-elastic EVA midsole, TPR tread. Tiles: "Outsole TPR rubber · Midsole High-elastic EVA · Insole Open-cell PU, Natural fabric lined · Upper Engineered jacquard mesh · Lacing Set once, step in · Lining Superior lycra · Heel counter Firm, shaped support" (naming conflicts in §2) | `products__silwer-active-ink-blue.md` |
| Care: "Hand wash only. Air dry. Brush off mud and clean gently with a damp cloth." Made in India; designed and marketed by Mymoai Care Private Limited; manufactured by RKD Products Pvt Ltd, Noida | product `content/` files |
| Size and fit (all that exists): "Silwer shoes fit true to size. If you are between sizes or have a wider foot, we recommend sizing up." FAQ: "Try shoes on later in the day… look for a thumb's width of space at the toe." | `products__silwer-active-ink-blue.md`, `pages__faq.md` |
| Medical line: "we're a footwear brand, not a medical provider, so we're not able to make claims about specific conditions." | `pages__faq.md` |

## 2. Not available: placeholders and client questions

These need a visible `[needs client input]` in the preview and a client question. (The lead session should copy them into `source/missing.md`; this pass writes only `audit/` and this file.)

| # | Missing fact | Where it is needed | Client question |
|---|---|---|---|
| 1 | Size chart: foot length (cm) per UK/India size 6–11; width guidance | P6, footwear add-on | "Can you share the size chart with foot length in cm for each size, and how wide the toe box is?" |
| 2 | FIRST500 terms: minimum order, expiry, first order only, combinable with MRP discount | S1, P5, H7 | "What are the terms of FIRST500?" |
| 3 | Payment methods beyond COD and UPI (cards, net banking, wallets, EMI) | P12, S6 | "Which payment methods does checkout accept?" |
| 4 | Store-wide rating, pairs sold, customer count, press, awards | H6 (never invent) | "Is there any figure you want to publish (pairs sold, customers)?" |
| 5 | Founder photos and permission; expert photo permission | H8, H6 | "May we show founder and expert photos?" |
| 6 | Customer photos with reviews (reviews export) | P15 | "Can you export reviews with photos from the reviews app?" |
| 7 | Castle Grey review repeats: "Goyalmayank" × 2 + "mayank goyal" same text; two near-identical "ordered it for my father. He is 68" | P15, cards | "Can you remove the duplicate reviews?" |
| 8 | Ease MRP: live shows "MRP ₹0 · 0% off" | P5, cards | "Confirm Ease has no MRP (we will show ₹4,299 only)." |
| 9 | One heel-drop line (Active "5 mm" vs "up to 5 mm" vs interview "5 to 6mm"); stride stat "after 60" (home) vs "after 50" (Body Science) | P14, H5 | "Which wording is correct?" |
| 10 | Material names: lining bamboo vs lycra vs bamboo-lycra; insole open-cell PU vs high-elastic EVA | P14 | "Confirm the bill of materials." |
| 11 | "India's first footwear for the seasoned", "~500 million people over 40", "leading podiatrists… clinically backed" | H1, H5, C header | "Can you support these claims, or should we drop them?" |
| 12 | What is in the box (spare laces, insoles, bag) | P14 | "What comes in the box?" |
| 13 | Weight for sizes other than 8 | P14 | optional |
| 14 | Launch timing and prices for the women's range, Everyday and Arrive | S10, H3 | "Any dates or prices we may show?" |
| 15 | Newsletter and WhatsApp consent wording | H10, S5 | "What consent line should the sign-up carry?" |
| 16 | Whether live per-size stock ("8 left") may be shown | P6 | Default: do not show (never as urgency) |
| 17 | Pincode serviceability for free reverse pickup and Express | P11 | "Is there a pincode list or an API from your courier?" |

## 3. Live-site baseline

`node engine/tools/cro-probe.js silwer --live` (2026-11-21) → `audit/cro-probe/*-live.json`, plus hand checks in `audit/cro-probe/manual-checks-live.json`. Scores use the 20-point checklist.

| Page | CRO /20 | ★ items failed | Buy button on a phone | Sticky CTA | Pop-up in 8 s | Elements missing · partial |
|---|---|---|---|---|---|---|
| Home | 10.5 | 2, 5, 9, 19 | none on the page; SHOP MEN at 632 px; 0 prices in 14.5 screens | none | none | missing H2, H4, H8, H9 · partial H1, H3, H6, H7, H10, H11 |
| Collection | 12.5 | 1, 9, 19 | none (cards are links); first price 1,151 px | none | none | missing C5, C6, C8, C9 · partial C1, C2, C3, C4 (C7 n/a) |
| Product | 13 | 9, 19 | fixed Add to Cart / Buy Now bar 771–844 px from scroll 0; price under it; sizes 1,074 px | yes, always on | none | missing P7, P9, P11, P16 · partial P5, P6, P8, P10, P12, P17, P18, P19 |

Shell (every page): missing S10 · partial S1, S2, S3, S4, S6, S7, S8, S9.

**The three numbers for the pitch:**
1. **On a phone the price is hidden:** ₹5,499 sits at 771 px, exactly under the 73 px buy bar (771–844); the sizes start at 1,074 px (1.3 screens), and size 11 and "Size guide" are cut off at the screen edge (`manual-checks-live.json`, `product-live-first-screen-390.jpg`, `product-live-picker-390.jpg`).
2. **28.1 MB for one look at the catalogue:** 23.6 MB is autoplay video at 1080p, including a clip that is hidden (0 × 0) on phones but still streams (`live-collection-mobile.json` `total-byte-weight`).
3. **14.5 phone screens, zero prices on home:** besides SHOP MEN, the first-screen button is SHOP WOMEN, for a range not on sale (`home-live.json`, `manual-checks-live.json`).

## 4. Must-have elements

Status: ✅ have · ◐ partial · ✗ missing · n/a with a reason. Every row from `PAGE-ESSENTIALS.md` gets a line.

### Every page
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| S1 | Announcement bar | ◐ one static 11 px line "Use code FIRST500 to get ₹500 off your order"; no delivery or returns promise; no terms | `pages__faq.md`, `pages__shipping-policy.md`, `pages__return-refund-policy.md`; FIRST500 terms `[needs client input]` | Shell · Announcement bar: one static 14 px line "Free delivery · 10-day returns, free pickup ›"; tap opens the **Our promises** sheet (free standard delivery 5–7 working days, Express ₹199 3–4 days, 10-day return or exchange with free pickup, COD +₹199, 90-day warranty, FIRST500 `[terms: needs client input]`). No auto-rotation (calm until touched) |
| S2 | Header: search, account, bag | ◐ logo, 4 items (Collections, Body Science, Our Story, Blog), WhatsApp, account, bag; no visible search; icons 32 × 32; menu button unnamed | `navigation.json` | Shell · Header: `logo-1.svg`; Shop (Active 3 · Ease 2 · All 5), Body Science ↗, Our Story ↗, Journal ↗; search, WhatsApp, account (toast), bag with live count; every icon 48 px and named |
| S3 | Bag drawer | ◐ `#cart-drawer`: "Your Cart (n)", Subtotal, "Taxes & shipping calculated at checkout", Checkout, View full cart; no policy line; not exercised (live cart never touched) | `products.json`, `pages__shipping-policy.md`, `pages__return-refund-policy.md` | Shell · Bag drawer (`lib/bag.js` restyled): line item on its series-ground tile, colour + size, stepper, remove, subtotal; policy line "Free delivery in 5–7 working days · 10-day return or exchange, free pickup" + "COD available: +₹199"; Checkout → toast |
| S4 | Search | ◐ overlay built (`#sso-input`, "Search for shoes, styles, foot care…"), no visible button to open it at 390 or 1440 | `products.json` (5 products) | Shell · Search: visible 48 px header icon on every page; overlay over the 5 products, the two series and "Size guide" / "Delivery & returns" |
| S5 | Contact path | ✅ header WhatsApp `wa.me/918130346990` on every page (no prefilled text); email and phone in product "Other Information"; contact page | `pages__contact-us.md`, `pages__return-refund-policy.md` | Shell · WhatsApp with prefilled text ("Hi Silwer, I have a question about sizing") in the header, beside the product buy block (Product 1) and in the footer; email, phone and hours in the footer |
| S6 | Footer: policies, contact, payment marks | ◐ policies (Return & Refund, Warranty, FAQs, Contact, Shipping, Privacy, Terms), social, email sign-up; no payment marks; no email or phone; Everyday and Arrive listed unmarked | `navigation.json`, policy pages; payment list `[needs client input]` | Shell · Footer: contact block, Help (policy pages ↗), Shop + a marked "Coming soon" line, Pay line "UPI and Cash on Delivery (+₹199) · Secure checkout · `[other methods: needs client input]`", social, the open-questions block |
| S7 | Sticky phone bar | ◐ product only (from scroll 0; covers the price); none on home or collection | `audit/cro-probe/*-live.json` | Shell · Sticky phone bar: home and collection "Shop Active · ₹5,499 / Ease · ₹4,299" once the hero/header block leaves; product = Product 12 (appears only after the main Add to bag leaves, so never over the price); hidden over the footer and dialogs |
| S8 | Page title and description | ◐ home ✅, product ✅, collection ✗ ("Products \| Silwer", no meta) | `pages.json` | Home and product keep the live title and meta; collection gets "Men's Walking Shoes for 40+ \| Silwer Active & Ease" + a specific meta and OG image; one H1 per page; modal titles are not headings (S-13) |
| S9 | Events | ◐ GTM (Google tags loaded twice), Meta pixel, Clarity, PostHog, GoKwik; no `data-track` on CTAs | `audit/lighthouse/live-*-mobile.json` `third-party-summary`; names in `design/MEASUREMENT.md` | `data-track` on every CTA, quick add, form and WhatsApp link, names from `MEASUREMENT.md` (`lib/track.js`) |
| S10 | Honest links | ✗ SHOP WOMEN (`aria-disabled`, links to Body Science), Everyday and Arrive tiles and footer links unmarked before the tap | `collections.json` (Everyday 0, Arrive 0) | Live-site links (Body Science, Our Story, Journal, policies) marked ↗ before the tap; Everyday, Arrive and the women's range appear only as "Coming soon · Notify me" (toast), never as shop links; the other four product pages are built in the preview |

### Home
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| H1 | Hero: product, category in live text, CTA, proof | ◐ "Elevating the 40+ lifestyle", "For the Seasoned.", "footwear" in the sub-line, SHOP MEN; secondary SHOP WOMEN leads nowhere; no proof line; no price or count; 4-slide rotating photo | `home.md`; proof candidates: "After 18 months and 8 versions" (`pages__our-story.md`), expert lines (`home.md`) | Home 1 · Hero, **The Teardown**: eyebrow "Men's walking shoes · 40+", H1 "For the Seasoned.", sub "Our feet evolve with time. So should our footwear.", "Shop Active · ₹5,499" + "Shop Ease · ₹4,299", proof "After 18 months and 8 versions · Active Ink Blue ★ 5.0 (6 reviews)". One static LCP image, no slideshow, no Shop Women, no music pill |
| H2 | Trust strip under the hero | ✗ feature ticker only | §1 shipping, returns, COD, warranty rows | Home 2 · Trust strip: Free delivery · 5–7 working days · 10-day return or exchange · free pickup · Cash on Delivery · +₹199 · 90-day warranty · manufacturing defects |
| H3 | Shop by category / which one is mine | ◐ 4 series tiles, 2 with 0 products; no counts or prices | `collections.json`; Active "Built for movement. Made for more.", Ease "Opens wide on top. Adapts to you." (`home.md`) | Home 3 · Choose your pair: Active (3 colours, ₹5,499, elastic lacing) and Ease (2 colours, ₹4,299, hook-and-loop strap) tiles on their own grounds, deep-linked to the filtered collection; Everyday · Arrive · Women's as one marked "Coming soon" line |
| H4 | Product rail with quick add | ✗ no product cards on home | `products.json` (5), ratings §1 | Home 4 · "All five pairs": the 5 cards with price, real rating + count, quick add (size sheet), "Shop all 5 →" |
| H5 | What makes it different | ✅ 4 body-science stats, 7 features, comparison table | `home.md`, `pages__bodyscience.md` (stat sources) | Home 1 The Teardown (parts with numbers) · Home 5 The Silwer Lining (five parts, each with its sourced reason) · Home 8 Compare table verbatim (segmented control on phones) |
| H6 | Proof block | ◐ 3 expert interviews, 11 named quotes (≥ 6 prototype testers, unlabelled), no ratings | `home.md`; per-product ratings §1 | Home 7 · Real walks · Real words: per-product ratings row verbatim, 3 buyer reviews with their product, 3 experts verbatim with credentials · Home 6 tester notes labelled "Tester · prototype pair" |
| H7 | Offers that exist | ◐ FIRST500 in the bar only; no bundles, subscription or gifting exist | announcement bar; terms `[needs client input]` | None shown: FIRST500 is left out of the preview until the client gives its terms (owner decision 3, 2026-11-21); no bundles, subscription or gifting exist |
| H8 | Founder or story | ✗ on home (founders on Our Story only) | `pages__our-story.md`; photos `[needs client input]` | Home 6 · Version 8: "After 18 months and 8 versions, this is how we got there.", the three founders by name and role, one line `[Founder photos: needs client input]`, Our Story ↗ |
| H9 | FAQ | ✗ on home (FAQ page has 10 questions) | `pages__faq.md` | Home 9 · FAQ: 5 questions with the FAQ page's own answers (who it is for, size, delivery, returns, COD) |
| H10 | Email or WhatsApp capture | ◐ "Join the walk." email, placeholder only, 16 × 16 submit, no consent line | `home.md`; consent `[needs client input]` | Home 10 · "Join the walk.": labelled email field, 48 px button, consent line `[wording: needs client input]`, toast on submit |
| H11 | Closing CTA | ◐ "Every mile deserves better feet." + SHOP THE COLLECTION; no proof beside it | `home.md` | Home 11 · "Every mile deserves better feet." + "Shop Active · ₹5,499" / "Shop Ease · ₹4,299" + proof beside (policy line, ★ 5.0 (6) on Ink Blue) |

### Collection
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| C1 | H1, count, one-line description | ◐ H1 "Every mile deserves better feet." + sub-line; no count; no "shoes", "men's" or "40+" in live text | `collections__all.md`, `products.json` (5) | Collection 1 · H1 "Every mile deserves better feet.", eyebrow "5 styles · men's walking shoes", line "Men's walking shoes for 40+ in two series: Active ₹5,499 and Ease ₹4,299." |
| C2 | Filters and sort | ◐ colour, size, price, in stock; sort; sticky bar; price range shows ₹0 or ₹2,750 – ₹5,499 (real: ₹4,299 and ₹5,499) | `products.json` | Collection 2 · sticky chips All 5 · Active 3 · Ease 2; Filters sheet (colour, size with in-stock counts, in stock, price chips "₹4,299 · Ease (2)" / "₹5,499 · Active (3)"); sort; clear-all |
| C3 | Product cards | ◐ image + hover image, name, colour, price, real MRP and % off (Active), rating + count, tappable; no quick add, no differentiator | `products.json`, `collections__all.md` | Collection 3 · the card component: image + hover image, name, type, price, real MRP for Active only, rating + count, one differentiator, quick add → size sheet with sold-out sizes greyed |
| C4 | First card in the first phone screen | ◐ image top at 687 px; name and price at 1,151 px | `collection-live-first-screen-390.jpg` | Collection 3 · first two cards' name and price at about 568–618 px of 844 (map in §5) |
| C5 | Trust strip | ✗ | §1 | Collection 4 · one-line trust strip after the first card row |
| C6 | Help choosing | ✗ tabs only | Active vs Ease specs §1; closures "Elastic lacing" vs "Hook-and-loop strap" | Collection 5 · **Side by Side**: Active vs Ease part by part and number by number, ending in "Shop Active · ₹5,499" / "Shop Ease · ₹4,299" |
| C7 | Bundles | n/a: no bundles or packs exist | `collections.json`, `products.json` | n/a: no bundles or packs exist (`collections.json`, `products.json`) |
| C8 | Next step | ✗ ends on "How a Silwer is Engineered" and the footer | `collections.json` (Active, Ease) | Collection 7 · Next step: size help (guide sheet + WhatsApp), Body Science ↗, two priced buy buttons |
| C9 | Recently viewed | ✗ | — | Collection 8 · Recently viewed rail from the session (hidden when empty) |

### Product
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| P1 | Breadcrumb | ✅ Home / Active / Silwer Active — Ink Blue, one line | `collections.json` | Product 1 · "Home / Active / Ink Blue", one line |
| P2 | Gallery with zoom | ✅ 14 images, swipe + thumbnails, lightbox; image 1 is the Ink Blue pair (file named `w-ice_2_copy.jpg`) | `products.json` images | Product 1 · 14 images, tile 1 = the pair on sage, swipe + dots + "1 / 14", tap to zoom; the exploded view is tile 9. **Product fix round 2:** 10 photos per pair ("1 / 10"): the brand's infographic cards whose baked-in text makes a body-outcome claim or contradicts a spec (exploded views, Wide Toe Box, Low Heel Drop, Steadier landings) are left out until the client answers `source/missing.md` row 21 |
| P3 | Title | ✅ "SILWER ACTIVE — INK BLUE" + "Men's Walking & Jogging Shoes" | `products.json`, product content | Product 1 · H1 "Silwer Active — Ink Blue" + "Men's Walking & Jogging Shoes", above the gallery |
| P4 | Rating linked to reviews | ✅ 5.0 · 6 reviews → `#reviews` (under the bar at load) | product content | Product 1 · "★ 5.0 · 6 reviews" on the price row → `#reviews` |
| P5 | Price, per-unit price, offer | ◐ ₹5,499, MRP ₹5,999, 8 % off, "Inclusive of all taxes"; covered by the bar at load; no offer line | `products.json` | Product 1 · ₹5,499 · MRP ₹5,999 struck · 8 % off · "Inclusive of all taxes"; no FIRST500 anywhere (owner decision 3, 2026-11-21: left out until the client gives its terms) |
| P6 | Variant picker, size guide | ◐ 3 photo swatches; sizes 6–11 (all in stock); size 11 and "Size guide" clipped at 390 and 360; guide = one fit sentence | `products.json`; chart `[needs client input]` | Product 1 · 3 photo swatches; sizes 6–11 in one row at 390 and 360 px; "Size guide" in full words; fit line verbatim under the sizes; guide sheet with chart `[needs client input]` |
| P7 | Quantity | ✗ | — | Product 1 · 48 px quantity stepper beside Add to bag |
| P8 | Add to bag + Buy now | ◐ ADD TO CART (outline) + BUY NOW (lime, GoKwik); no price on the button; drawer not exercised | — | Product 1 · "Add to bag · ₹5,499" (reads "Choose your size" until a size is set) opens the drawer; "Buy now" secondary (toast) |
| P9 | P3–P8 in the first phone screen | ✗ price covered, colour 888 px, sizes 1,074 px, no quantity | `manual-checks-live.json` | Product 1 · all inside 844 px: price row at about 182–214 px, sizes 580–628, Add to bag 676–728, policy line 790–834 (map in §5); no bar at load |
| P10 | Policy line under the button | ◐ 9 px icon row at 1,646 px: Free delivery · 10-day easy returns · COD* & UPI · Secure checkout | §1 | Product 1 · "Free delivery in 5–7 working days · 10-day return or exchange, free pickup · COD +₹199" directly under the buttons |
| P11 | Delivery: pincode, dispatch, fee, COD | ✗ no pincode, no days; COD fee only at the page bottom | `pages__shipping-policy.md`, `pages__faq.md` | Product 2 · pincode check: Standard free 5–7 working days, Express ₹199 3–4 days, COD +₹199, dispatch within 3 / 1 working days; serviceability `[needs client input]` |
| P12 | Payment marks | ◐ "COD* & UPI available", "Secure checkout" (text icons) | §1; full list `[needs client input]` | Product 2 · "UPI and Cash on Delivery · Secure checkout · `[other methods: needs client input]`" |
| P13 | Highlights | ✅ "The Active Essential": 4 highlights with icons | product content | Product 3 · "The Active Essential" + its 4 highlights with line icons |
| P14 | Description and details | ✅ description + Design, Material, Specifications, Other Information (accordions, 16 px headers) | product content | Product 4 **Measured** (specs drawn on the side profile) · 5 "Made to last, part by part." (7 tiles verbatim) · 6 Details (Design, Material, Size & fit, Care, What's in the box, Other information) · 7 Compare |
| P15 | Reviews block | ✅ rating bars, 6 dated verbatim reviews, sort/filter; no photos; CTA typo "Share you Experience!" | product content | Product 8 · 5.0 · 6 reviews, star bars, the 6 reviews verbatim, "Write a review" (toast); photos `[needs client input]` |
| P16 | Product FAQ | ✗ | `pages__faq.md` (sizing, delivery, returns, COD, conditions disclaimer) | Product 9 · 5 questions with the FAQ's own answers (size, delivery, returns, COD, conditions disclaimer) |
| P17 | Cross-sell and bundles | ◐ "Explore more from the collection": 4 cards with price, no rating, no quick add; no bundles exist | `collections.json` | Product 10 · Ice Blue, Lime White, Castle Grey, Kohl Black as cards with rating + quick add; no bundles exist |
| P18 | Sticky buy bar on phones | ◐ always on; no price, no size state; covers the price at load | `manual-checks-live.json` | Product 12 · thumb, "Ink Blue · UK 8" (or "Choose your size"), ₹5,499, Add to bag; appears only after the main button leaves; follows the picker |
| P19 | Share, recently viewed, help | ◐ share sheet (Copy link, WhatsApp, Facebook, X, Pinterest, Email) ✓, header WhatsApp ✓; no recently viewed; no help line by the buy block | `pages__contact-us.md` | Product 1 · share sheet + "Questions about fit? WhatsApp us" beside the buy block · Product 11 recently viewed |

### Category add-ons (footwear)
| Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|
| Size guide with measurements | ◐ modal with one sentence, no chart; FAQ promises "Each product page includes a size chart" | `products__silwer-*.md`, `pages__faq.md`; chart `[needs client input]` | Product 6 Size & fit + the size-guide sheet from Product 1: UK/India 6–11, foot length (cm) `[needs client input]`, fit line, FAQ tip |
| Fit note | ◐ "Silwer shoes fit true to size. If you are between sizes or have a wider foot, we recommend sizing up." hidden behind a clipped 11 px link | product content | Product 1, directly under the size row, verbatim |
| Width / toe-box room | ◐ claims only ("foot-shaped toe box"); no width figure or width options | product content; width `[needs client input]` | Product 6: the brand's toe-box line verbatim + width `[needs client input]`; Home 5 toe-box card |
| Materials | ✅ Material accordion + seven material tiles (naming conflicts, §2 #10) | product content | Product 5 seven tiles verbatim + Product 6 Material; one line `[confirm lining and insole: client question 10]` |
| Care | ◐ verbatim care line inside "Other Information" | product content | Product 6 Care, verbatim |
| How to put on (hands-free entry) | ✅ "Lacing: Set once, step in"; "Elastic lacing for easy entry" (Active); "Hook-and-loop strap, one hand easy sticky strap" (Ease); home: "Adjust the laces just once… slip them on every morning without bending down." | product content, `home.md` | Product 3 "Lacing: Set once, step in" with the Quick-Entry Collar photo; Home 3 (Ease strap); Collection 5 |
| Weight | ✅ 310 g (UK 8) Active · 240 g (size 8) Ease | product content | Product 4 Measured: "Weight (UK size 8): 310 g" |
| Model's size | n/a: no model or wearer size stated in source | — | n/a: no model or wearer size in source |
| Discreet packaging | n/a: not relevant to footwear here, not stated | — | n/a: not stated, not relevant here |
| What's in the box | ✗ not stated | `[needs client input]` | Product 6 `[needs client input]` |

## 5. First phone screen (390 × 844), per page

Filled by the art director, 2026-11-21, for concept A "Part by Part" (`DESIGN-DIRECTION.md` §5). If the owner picks B or C the content stays; only the hero stage changes.

| Page | What (live text) | For whom | Proof | Primary CTA (wording) | What must be inside 844 px |
|---|---|---|---|---|---|
| Home | Eyebrow "Men's walking shoes · 40+", H1 "For the Seasoned.", sub "Our feet evolve with time. So should our footwear.", the Active Ink Blue assembled on its sage panel | Men 40+, and their children buying for them ("ordered it for my father. He is 68", `products__silwer-ease-castle-grey.md`) | "After 18 months and 8 versions · Active Ink Blue ★ 5.0 (6 reviews)" | **"Shop Active · ₹5,499"** (secondary "Shop Ease · ₹4,299") | Promise bar, header with search and bag, eyebrow, H1, sub, the shoe, both priced CTAs, proof line |
| Collection | Eyebrow "5 styles · men's walking shoes", H1 "Every mile deserves better feet.", "Men's walking shoes for 40+ in two series: Active ₹5,499 and Ease ₹4,299." | Same | Each card's rating verbatim ("★ 5.0 (6)") | Card quick add "+" → size sheet → **"Add to bag · ₹5,499"** | H1, count, the series line, sticky chips + Filters + Sort, the first two cards with image, name, price and rating |
| Product | H1 "Silwer Active — Ink Blue", "Men's Walking & Jogging Shoes" | Same | "★ 5.0 · 6 reviews" on the price row | **"Add to bag · ₹5,499"** (reads "Choose your size" until set) + "Buy now" | Breadcrumb, title, type, rating, price + MRP + 8 % off + "Inclusive of all taxes", gallery, colour swatches, sizes 6–11 in one row + "Size guide", fit line, quantity, Add to bag, Buy now, policy line. No sticky bar at load |

**Pixel maps at 390 × 844** (CSS px from the top; 14 px is the smallest text anywhere)

Home
```
  0– 36  Promise bar  "Free delivery · 10-day returns, free pickup ›"            14 px, tap → promise sheet
 36– 92  Header       menu · logo · search · WhatsApp · bag                       48 px targets
108–128  Eyebrow      "Men's walking shoes · 40+"                                  15 px, moss
134–238  H1           "For the / Seasoned."                                        Archivo 50 px, 2 lines
246–296  Sub          "Our feet evolve with time. So should our footwear."         17 px, 2 lines
308–608  Sage panel   assembled Active Ink Blue (LCP, one static image)            390 × 300, radius 20
624–672  CTAs         [Shop Active · ₹5,499] lime   [Shop Ease · ₹4,299] outline   48 px capsules
684–724  Proof        "After 18 months and 8 versions · Active Ink Blue ★ 5.0 (6 reviews)"   15 px
736–844  Room for the teardown + "Scroll to take it apart"                         14 px
```
On scroll the CTA pair docks at the bottom of the stage for the whole teardown; the trust strip follows the hero runway (130 svh). At 390 × 664 the panel scales to `clamp(200px, 36svh, 300px)` so both CTAs stay inside the screen.

Collection
```
  0– 92  Promise bar + header
100–122  Eyebrow      "Shop all · 5 styles · men's walking shoes"                 14–15 px
126–196  H1           "Every mile deserves / better feet."                         Archivo 32 px
202–246  Line         "Men's walking shoes for 40+ in two series: Active ₹5,499 and Ease ₹4,299."   17 px
256–304  Sticky chips All 5 · Active 3 · Ease 2 · Filters · Sort                   48 px
314–336  Series head  "Active · lace-up, set once · 3 colours"                     15 px
344–563  Card images  Ice Blue | Ink Blue on sage, quick-add "+" 48 px in the corner   175 × 219
568–592  Names        "Active — Ice Blue" | "Active — Ink Blue"                    17 px
596–618  Prices       ₹5,499 · MRP ₹5,999 · 8 % off                                 mono 17 / 15 px
622–642  Ratings      ★ 5.0 (6) | ★ 5.0 (6)                                         15 px
646–666  Differentiator "Lace-up, set once"                                         14 px
680–844  Row 2: Lime White + an "Active or Ease? Compare ↓" tile (jumps to Side by Side)
```

Product
```
  0– 36  Promise bar
 36– 92  Header
 96–118  Breadcrumb   "Home / Active / Ink Blue"                                   14 px, one line
122–154  H1           "Silwer Active — Ink Blue"                                   Archivo 26 px
156–176  Type         "Men's Walking & Jogging Shoes"                               15 px
182–214  Price row    ₹5,499 · MRP ₹5,999 · 8 % off      ★ 5.0 · 6 reviews → #reviews   24 / 15 px
216–234  "Inclusive of all taxes"                                                   14 px
242–492  Gallery      tile 1 = pair on sage, dots + "1 / 14", swipe, tap to zoom    390 × 250
500–548  Colour       "Colour: Ink Blue"  [Ink] [Ice] [Lime] photo swatches          48 × 48
556–576  Size label   "Size (UK / India)"                         "Size guide"      15 px, 48 px tap area
580–628  Sizes        6  7  8  9  10  11  (one row; 54 px each at 390, 50 px at 360)  48 px tall
632–668  Fit line     "Silwer shoes fit true to size. If you are between sizes or have a wider foot, we recommend sizing up."  14 px
676–728  Buy row      [−  1  +] 128 px   [Add to bag · ₹5,499] lime capsule          52 px
736–784  Buy now      [Buy now] outline capsule                                     48 px
790–834  Policy line  "Free delivery in 5–7 working days · 10-day return or exchange, free pickup · COD +₹199"   15 px, 2 lines
```
The sticky buy bar (Product 12) is absent at load and appears only once the main Add to bag has scrolled out above, so it can never cover the price (live issue P-1). On short phones (product fix round 2, owner rule "readable on short screens") the gallery gives up height (`clamp(150px, 100svh − 498px, 250px)`, tighter steps at ≤ 700 px tall) so the sizes, the fit line and Add to bag are inside the first screen at 390 × 664 (buy row 598–650) and 360 × 640 (572–624); the policy line may fall below there. Under 390 px wide the rating moves onto the "Inclusive of all taxes" line, so the price row stays one line. 390 × 844 is unchanged.

## 6. Ship bar

Design rubric ≥ 32/40 with no dimension below 3 · **CRO ≥ 17/20 with every ★ item met** · phone motion gate PASS · fact check pass · at most one placeholder line per component above the footer · Lighthouse mobile ≥ 85.
