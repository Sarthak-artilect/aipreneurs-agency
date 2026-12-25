# MidNight Angels by PC: conversion spec

> Status: draft, 2026-11-15. §1–4 (Live site, Facts) filled by the auditor (stage 3). The art director fills "In the new page" and §5 (stage 5; filled 2026-11-15, concept "Sleep to Slay", sections in `DESIGN-DIRECTION.md` §5). The builder builds every row; the CRO reviewer checks every row, every round.
> Rules and the full element list: `library/conversion/PAGE-ESSENTIALS.md`, `library/conversion/PATTERNS.md`. Checklist: `engine/templates/CRO-CHECKLIST.md`. Audit: `audit/report/`.

**Goal.** The preview works as a **store that converts** on a phone, not only as a concept. This is the bar we pitch.

**Hard rules**
- Facts come only from `source/`. A missing fact is a visible `[needs client input]` tag and a line in §2.
- Nothing invented: no reviews, ratings, counts, stock, countdowns, "bestseller" badges or urgency.
- Policies stay honest and sit near the buy action, including a no-returns or final-sale rule.
- The approved design is not redesigned for conversion. CRO elements are built in the same visual language.
- The preview is a mock store: the bag drawer works; Checkout shows "not in this preview".
- Do not call the brand plus-size: the data shows an extended size range (S–3XL on T-shirt PJs; size facet up to 6XL on the collection).

## 1. Verified facts to use

All paths under `source/`. Quote verbatim where marked with quotes.

| Fact (verbatim or a short form) | Source file |
|---|---|
| Shipping: "Get FREE SHIPPING on all prepaid orders." (cart drawer) · "We offer free shipping PAN India on STANDARD PREPAID ORDERS." (policy) · "SHIPPING CHARGES ARE EXTRA DURING SALE PERIOD." · international shipping extra by weight; FAQ: "Our website ships WORLDWIDE." | `content/home.md` (cart text), `content/policies__shipping-policy.md`, `content/pages__faqs.md` |
| COD: **conflict, see §2.** Cart: "FREE SHIPPING on COD orders above 2000/-". Policy: "Shipping charges on COD (Cash On Delivery) are extra 150/- per total order within India." FAQ: "Shipping Charges are extra for COD" (sale T&C) | `content/home.md`, `content/policies__shipping-policy.md`, `content/pages__faqs.md` |
| Dispatch or delivery time: "Standard Shipping time is 5-7 working days." "Express Shipping time is 2-3 working days." "ORDERS PLACED DURING ANY WEBSITE WIDE SALE SHIPPING TIME IS 12-15 WORKING DAYS APPROX." Personalised items "may take 3-4 days longer to dispatch". Couriers: Delhivery, Blue Dart, DTDC, Amazon Courier | `content/policies__shipping-policy.md`, `content/pages__faqs.md` |
| Returns / exchange: "EASY EXCHANGE/RETURN available within 15 days" (cart). Returns within 15 days of delivery; refund "in the form of STORE CREDIT only (with time limit of 6 months). We don't have cash refunds available." Deduction "100/- … PER PRODUCT". Exchange for size only, ₹100 per product for reverse pickup and new shipment. No exchange or return on Sale, 999 Club, personalised, already-exchanged items. Product page currently marks exchange "[CURRENTLY UNAVAILABLE]" and returns "[AVAILABLE]". Unboxing video needed for damaged items | `content/home.md`, `content/policies__refund-policy.md`, `content/products__pretty-gangsta-tshirt-pjs-by-pc.md` |
| Cancel: "NO CANCELATION WILL BE ENTERTAINED." "Order once placed, it cannot be changed under any circumstance." (sale T&C) | `content/policies__shipping-policy.md`, `content/pages__faqs.md` |
| Payment methods (COD only if stated): COD is offered (shipping policy, cart). Card/UPI marks: footer shows "Payment methods" icons, not itemised in the crawl → `[needs client input]` | `content/policies__shipping-policy.md`, `content/home.md` |
| Contact: Phone / WhatsApp +91 7428384525 (Mon–Sat 10:00am–7:00pm) and +91 8851202616; email help@midnightangelsbypc.com (orders), info@midnightangelsbypc.com (footer); bulk: bulk@midnightangelsbypc.com or WhatsApp +91 9871584456; size help on WhatsApp +91 9871584456 (FAQ); Instagram @midnightangelsbypc; address Night Angels By PC, 2nd Floor, Khasra No. 507, Village Khandsa Road, Sector-37, 122004 Gurugram HR (walk-ins by appointment) | `content/pages__contact-us.md`, `navigation.json` footer, `content/pages__faqs.md` |
| Ratings and review counts shown on the live site: product "Pretty Gangsta": "5.0" · "1 review"; review by "Roshini", 06/21/2026, title "Just received these stunners", text "Amazing amazing amazing, what a bomb collection..completely in love bought all 6 new designs. Please keep launching more and more." Other T-shirt PJs cards: Sardines 7, Baddie 4, Mon Cheri 3, BE HOT 3, Pasta Club 3, Lucky 2, Amalfi 1, Soft Girl Era 1. **Do not use "214 reviews"** (same count on 19 unrelated home cards, see §2) | `content/products__pretty-gangsta-tshirt-pjs-by-pc.md`, `content/collections__all-sleepwear-women.md`, `content/home.md` |
| Founder, press, social reach: EST. 2017; founded by sisters Parina Chugh and Punya Chugh; "Featured on Season 2 of SHARK TANK INDIA"; "Started with only 1500/- rupees"; "over 100K+ happy and fun customers" (brand's own claim; product page badge "1 LAC+ Happy Angels"); "MADE IN INDIA"; "entirely handmade"; MIDNIGHT ANGELS BY PC®. Celebrity: only as the collection names state ("SPOTTED in Bigg Boss House", collection "Worn in Bigg Boss House", 8 products). Follower count: not in source | `content/pages__about-us.md`, `navigation.json`, `collections.json`, product content |
| Offers that exist: codes on the offers page: "FLAT150" (flat 150 off 1st order), "WINTER" (15% off Classic, Embroidered or Bomber Tracksuits), "VELVET" (10% off Velvet Nightwear), "XMAS" (10% off Christmas PJs), "DRESSES" (10% off); "not applicable on sale or stock clearance", "cannot be combined". Personalisation (₹250 add-on product, WhatsApp 9560474940 for custom); bachelorette / pyjama-party bulk orders via WhatsApp +91 9871584456; gift cards (collection `gift-cards`); matching sets: Family, Mom & Baby, Couple, Kids. Pretty Gangsta has a kids twin: "Pretty Gangsta - Kids - Tshirt PJs by PC", ₹1,299–₹1,499, sizes 2–12 | `content/pages__special-offers-discount-codes.md`, `content/pages__personalisation…md`, `content/home.md`, `products.json` |
| Product facts (Pretty Gangsta): ₹1,799; sizes S, M, L, XL, 2XL, 3XL all in stock; "Material: Pure Cotton lycra (top) \| Cotton Rayon (bottom)"; "Color: Light Cream (Top) Red (Bottom)"; round neck T-shirt, half sleeve; "Pyjamas: Full with pockets."; "MODEL IS WEARING SIZE SMALL"; "WASHING: HAND WASH ONLY"; 12 photos; highlights "Premium Soft Fabrics", "Exclusive Hand Drawn Designs", "No Shrinkage / No Colour Bleed", "15 days Easy Returns"; size chart in body inches (S chest 32–34 / waist 26–28 … 3XL chest 52–54 / waist 36–38; pyjama length 38–40; "PYJAMAS HAVE ELASTIC ON WAIST"). Manufactured & marketed by Night Angels by PC, Gurugram; country of origin India | `products.json`, `content/products__pretty-gangsta-tshirt-pjs-by-pc.md`, `content/pages__sizing-chart-tshirt-pjs-women-nightwear.md` |
| Collection facts (All Sleepwear (Women)): 77 products, all in stock, ₹1,450–₹3,500; types Printed Nightwear 58, Velvet 10, Satin 7, Nightwear 1, Pyjama Nightwear 1; size facet S–XL 77, 2XL 75, 3XL 75, 4XL 66, 5XL 20, 6XL 15; Tshirt PJs by PC collection 16 products | `content/collections__all-sleepwear-women.md`, `collections.json`, hand notes in `missing.md` |

## 2. Not available: placeholders and client questions

Also added to `source/missing.md` → "Client questions from the audit".

- **COD rule:** cart says free COD shipping above ₹2,000; the shipping policy says ₹150 extra on every COD order. Which is current? Until answered, the preview says only "Free shipping on prepaid orders" and tags COD `[needs client input]`.
- **Returns wording:** is "Easy returns" still accurate, given store credit only, ₹100 deduction per product, and exchange marked "[CURRENTLY UNAVAILABLE]" on the product page? The preview line will state "15-day returns as store credit" unless the client gives other wording.
- **"214 reviews":** the same count shows on 19 unrelated home cards (velvet, satin, couple, sweatshirt, bomber). Are reviews grouped across products? Not used in the preview.
- **Review export:** only one review is visible for Pretty Gangsta. A Judge.me export (with photos) is needed for any proof block beyond verbatim visible reviews.
- **Payment methods:** which marks (UPI, cards, net banking, wallets) to show; the crawl has only "Payment methods" icons.
- **One support contact:** which WhatsApp number and which email should be the single support path (the site uses 4 numbers and several emails, one on another domain: info@nightangelsbypc.com).
- **Dispatch time vs delivery time:** the site gives delivery windows (5–7 working days standard); is there a dispatch-within-N-days promise? Pincode check data: none.
- **Model height** for the fit note (only "MODEL IS WEARING SIZE SMALL" is stated).
- **"Limited Edition drop":** is there a run size? Not used until confirmed.
- **Founder photo** and a verbatim founder line for home; Shark Tank episode link or clip the client is happy to show.
- **Instagram follower count** (with a date) if they want reach as proof.
- **Email capture consent wording** and whether to show `FLAT150` as the sign-up reward.
- **Size charts per line:** the store has many sizing pages; which applies to the printed shirt sets, satin and velvet? The preview's size sheet shows the verbatim T-shirt PJs charts (women, kids) and "Size chart: [needs client input]" for every other line.
- **Sale and customised returns:** Sale and customised items: return as store credit (refund policy) or no return at all (return form)? The product page row "15-day returns as store credit (not on Sale or customised)" and the footer sale line carry a visible `[confirm]` until answered.
- **Shipping policy refresh:** the policy still mentions Covid-19 and lockdowns; does the client want it rewritten?

## 3. Live-site baseline

`node engine/tools/cro-probe.js midnightangelsbypc --live` → `audit/cro-probe/*-live.json` (2026-11-15). Scores use the 20-point checklist; full scoring in `audit/report/<page>.md`.

| Page | CRO /20 | ★ items failed | Buy button on a phone | Sticky CTA | Pop-up in 8 s | Elements missing · partial |
|---|---|---|---|---|---|---|
| Home | **8.5** | 1, 2, 5, 9, 11, 19 | none; first CTA "VIEW ALL" at 1,536 px (headline: empty `<h1>` at 55 px; price 712 px) | no | no | missing H1 H2 H3 H5 H8 H9 H11 · partial H4 H6 H7 H10 |
| Collection | **10.5** | 2, 5, 19 | none, no quick add (H1 155 px; price 596 px; first card 311 px) | no | no | missing C5 C6 C7 C8 C9 · partial C1 C2 C3 |
| Product | **10** | 1, 2, 19 | "Add to cart" at **1,093 px** (1.3 screens); no `<h1>`, name ≈ 680 px; price 782 px | no | no modal; floating video tile over the title | missing P1 P9 P10 P11 P12 P16 P18 · partial P2 P3 P4 P8 P14 P17 P19 |

Lighthouse mobile (all three): Perf 31–32, LCP 18.6–31.1 s, TBT 1,150–1,300 ms, 7.1–7.2 MB (`audit/lighthouse/live-summary.md`).

**The three numbers for the pitch:**
1. On a phone, "Add to cart" sits at 1,093 px, below the 844 px screen (1.3 screens down), and a video tile covers the product name.
2. The main picture takes 18.6–31.1 seconds to appear on a phone (good is under 2.5 s); every page downloads 7.1–7.2 MB.
3. The home page is 11.6 phone screens long; its first button ("VIEW ALL") arrives at 1,536 px, and neither home nor the collection has an "Add" button.

## 4. Must-have elements

Status: ✅ have · ◐ partial · ✗ missing. Every row from `PAGE-ESSENTIALS.md` gets a line. A row may be dropped only with a reason.

### Every page
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| S1 | Announcement bar | ◐ rotates "FREE SHIPPING ON PREPAID", "As Seen On SHARK TANK INDIA🦈", "Easy Returns Available"; "Easy Returns" overstates store-credit returns | `content/home.md`, `policies__refund-policy.md` || Shell · Announcement bar: "Free shipping on all prepaid orders" · "As Seen On SHARK TANK INDIA" · "15-day returns as store credit" [confirm]; changed by tap/swipe, no autoplay; "Easy Returns Available" dropped |
| S2 | Header: search, account, bag | ◐ logo, search, account, bag present; menu has 56 links in two desktop rows | `navigation.json` || Shell · Header: logo-1.webp; 7 items (For Her 77 · T-shirt PJs by PC 16 · Matching Sets · Kids 49 · For Him · Christmas PJs 6 · Meet the Founders); search, account toast, bag with live count |
| S3 | Bag drawer | ◐ Dawn cart drawer with subtotal, notes and the policy lines (not exercised on the live site; no cart actions taken) | `content/home.md` (cart text), `content/cart.md` || Shell · Bag drawer "the folded sheet" (starter lib/bag.js): lines, size, qty, remove, subtotal, "Free shipping on all prepaid orders", COD line [needs client input], returns line [confirm], twin suggestion, Checkout toast |
| S4 | Search | ✅ header search | `products.json` (252 products) || Shell · Search overlay over products.json (251, add-on excluded); "Popular" = real collection names |
| S5 | Contact path | ◐ WhatsApp bubble on every page; 4 phone numbers and several emails across pages | `pages__contact-us.md`, `pages__faqs.md`, `navigation.json` footer || Shell · One WhatsApp +91 7428384525 (Mon–Sat 10–7) with a prefilled message: footer + PDP help line; no floating bubble over content. Single-contact choice is a client question |
| S6 | Footer: policies, contact, payment marks | ◐ policies, phone, email, Facebook, Instagram, "Payment methods" icons; no open-questions block | `navigation.json` footer || Shell · Footer (sheet cream): Shop, Help (policies, FAQs, return request), Contact (WhatsApp, help@, Gurugram address, Instagram, Facebook), payment marks [needs client input], one open-questions block |
| S7 | Sticky phone bar | ✗ none on any page (probe `sticky: null`) | — || Shell · Sticky bar: home + collection "Shop women's PJs · 77" + bag after the hero CTA leaves; PDP row 13 split bar "Add to bag · ₹1,799 / Buy now" |
| S8 | Page title and description | ◐ home title brand-twice + generic meta; collection meta missing; product H1 = size-chart title; OG = logo on home and collection | `pages.json` || Shell · Meta: specific titles and descriptions per page, product photo as OG, product name the only H1 on the PDP, cart labels not headings |
| S9 | Events | ✗ no `data-track` (probe `tracked.count = 0`); GTM, Meta pixel and Clarity load | `design/MEASUREMENT.md`, Lighthouse `third-party-summary` || Shell · data-track names from design/MEASUREMENT.md on every CTA, add, form and WhatsApp link |
| S10 | Honest links | ✅ n/a on the live site (no unbuilt links; probe `unbuiltLinks: 0`) | — || Shell · Unbuilt links marked; "Not in this preview" toast; never leaves for the live site |

### Home
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| H1 | Hero: product, category in live text, CTA, proof | ✗ image-only carousel ("NEW LAUNCH OUT NOW" inside the image), empty H1, no CTA | `pages__about-us.md` (proof), `collections.json` (77 for her), `products.json` || Home 1 · The Get-Up hero: H1 "We make printed PJs for women, and matching sets for the whole family.", proof line, CTA "Shop women's PJs · 77", price chip "Pretty Gangsta · ₹1,799 · Add +" |
| H2 | Trust strip under the hero | ✗ rotating bar only | `policies__shipping-policy.md`, `policies__refund-policy.md`, cart text in `content/home.md` || Home 2 · Woven-label trust strip: free shipping on prepaid · delivered in 5–7 working days · 15-day returns as store credit [confirm] · MADE IN INDIA |
| H3 | Shop by category / which one is mine | ✗ menu only (FOR HER / FOR HIM / FOR KIDS) | `navigation.json`, `collections.json` (all-sleepwear-women 77, tshirt-pjs-by-pc 16, family-matching-pyjama-sets, mom-baby, new-kids-collection, men-plain-nightwears) || Home 3 · "Which one is mine?" 6 pillow tiles with counts: For Her 77 · T-shirt PJs 16 · Family 18 · Couple 17 · Kids 49 · For Him 12 |
| H4 | Product rail with quick add | ◐ 14 rails, prices, no quick add | `products.json`, `collections.json` || Home 4, 5, 7 · SLEEP rail (6 at-home sets), SLAY look + rail (16 T-shirt PJs ₹1,799), MATCH pairs; every card has quick add → size sheet → bag drawer |
| H5 | What makes it different | ✗ not on home (hand-drawn prints, "entirely handmade", "MADE IN INDIA", fabrics) | `pages__about-us.md`, product highlights || Home 6 · The print studio: "Exclusive Hand Drawn Designs", "entirely handmade", "Pure Cotton lycra (top) \| Cotton Rayon (bottom)", "No Shrinkage / No Colour Bleed", S–3XL |
| H6 | Proof block | ◐ "As Seen On Shark Tank" block renders empty; pooled "214 reviews" | `pages__about-us.md`, product review content || Home 1 proof line + Home 9 founders band: Shark Tank India Season 2 (verbatim), "100K+" as the brand's claim, Roshini's verbatim review; replaces the empty grey box; no "214 reviews" |
| H7 | Offers that exist | ◐ sale badges on cards; codes only on a hidden page | `pages__special-offers-discount-codes.md` || Home 8 · Offers band: FLAT150 first-order code with its small print [confirm live], bulk/bachelorette WhatsApp line (said once), personalisation (₹250); Home 7 Make it a Match pairs |
| H8 | Founder or story | ✗ footer one-liner only | `pages__about-us.md` || Home 9 · "1500/-" founders band: Parina and Punya Chugh, sisters, EST. 2017, "Started with only 1500/- rupees"; founder photo [needs client input] |
| H9 | FAQ | ✗ | `pages__faqs.md` || Home 10 · FAQ, 5 Q&As verbatim (size, delivery time, international, tracking, returns) |
| H10 | Email or WhatsApp capture | ◐ one email field, "Submit", no consent line, reward not stated | `content/home.md`, offers page || Home 11 · Capture: "Get Exclusive Offers & Discounts", one email field, "Notify me", consent line [needs client input], success toast; FLAT150 reward only if the owner says so |
| H11 | Closing CTA | ✗ ends on capture + footer | — || Home 12 · Closing CTA "Sleep in it. Slay in it.": "Shop women's PJs · 77" + "Shop T-shirt PJs · ₹1,799" |

### Collection
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| C1 | H1, count, one-line description | ◐ "Collection: All Sleepwear (Women)", "77 Products", no description | `collections.json` || Collection 1 · H1 "For Her: All Sleepwear", "77 sets · ₹1,450–₹3,500", one fact line (lines + sizes S–3XL, some to 6XL); "Collection:" prefix dropped |
| C2 | Filters and sort | ◐ Availability, Price, Product type, Size with counts; 9 sorts; messy type values; no fabric; drawer on phones | `content/collections__all-sleepwear-women.md`, `products.json` || Collection 3 · Size S–6XL with counts, grouped Line, price bands, 4 sorts; phone bottom sheet, desktop sticky rail |
| C3 | Product cards | ◐ image, name, price, stars; no quick add, no variant line | `products.json` || Collection 5 · store-card: daylight image, short print name, line label, price, size range, live review count only, quick add "+", print-window second image |
| C4 | First card in the first phone screen | ✅ first card at 311 px | Lighthouse LCP element || Collection 5 · first card image starts ≈ 350 px on a 390 × 844 phone (header kept ≤ 160 px) |
| C5 | Trust strip | ✗ | policy files || Collection 4 · Woven-label trust line under the filters: prepaid free shipping · 15-day store-credit returns [confirm] · 5–7 working days |
| C6 | Help choosing | ✗ | product types: Printed 58 · Velvet 10 · Satin 7; Tshirt PJs 16 || Collection 2 · The Wardrobe Switch chips: All 77 · T-shirt PJs 16 · Printed sets · Satin 7 · Velvet 10, each with its verbatim fabric line |
| C7 | Bundles | ✗ no bundle products in this collection; candidate: matching sets (women's + kids twin) from `products.json` | `products.json`, `collections.json` || Collection 6 · "Twin with your mini" pairs (Pretty Gangsta, Amalfi, Sardines, Baddie, Mon Cheri, Soft Girl Era + kids twins), both prices, no bundle saving claimed (none exists) |
| C8 | Next step | ✗ pagination then footer | `collections.json` || Collection 7 · End tiles: Family Matching (18) · Couple (17) · Kids (49) + back to top; "Load more" after 24 |
| C9 | Recently viewed | ✗ | — || Collection 8 · localStorage recently-viewed rail, hidden when empty |

### Product
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| P1 | Breadcrumb | ✗ | `collections.json` || Product 1 · "For Her / Tshirt PJs by PC / Pretty Gangsta" |
| P2 | Gallery with zoom | ◐ 12 photos with zoom; no dots on a phone; ≈ 440 px tall | `products.json` (images) || Product 2 · All 12 photos, daylight first; phone snap rail ≈ 325 px tall with dots; tap to zoom |
| P3 | Title | ◐ H2, half covered by a video tile on a phone | `products.json` || Product 3 · H1 "Pretty Gangsta" + "Tshirt PJs by PC"; nothing floats over it |
| P4 | Rating linked to reviews | ◐ stars + "See all reviews"; count not beside the stars on a phone; stars in the list render as boxes | product content ("5.0", "1 review") || Product 3 · "★ 5.0 · 1 review" under the title, linked to the reviews block |
| P5 | Price, per-unit price, offer | ✅ Rs.1,799 at 782 px; no offer line | `products.json` || Product 3 · ₹1,799 (no offer line: none on this product) |
| P6 | Variant picker, size guide | ✅ S–3XL pills, "Sizing Chart", "NOT SURE ABOUT THE SIZE? (CHAT WITH US)" | `products.json`, `pages__sizing-chart-tshirt-pjs-women-nightwear.md` || Product 3 · S–3XL pills, "Size guide" sheet with the verbatim chart, "Model wears S" |
| P7 | Quantity | ✅ stepper | — || Product 3 · quantity stepper beside the button |
| P8 | Add to bag + Buy now | ◐ "Add to cart" outlined (secondary look), "Buy it now" solid; no price on the button | — || Product 3 · solid "Add to bag · ₹1,799" (primary) + outline "Buy it now" |
| P9 | P3–P8 in the first phone screen | ✗ button at 1,093 px | probe || Product 3 · name, rating, price, sizes, qty, Add to bag, policy line all inside 844 px (§5) |
| P10 | Policy line under the button | ✗ Shark Tank card under the button; "15 days Easy Returns" tile ≈ 500 px lower; real terms in an accordion | `policies__refund-policy.md`, product content || Product 3 · under the button: "Free shipping on all prepaid orders · 15-day returns as store credit" [confirm] + "Delivered in 5–7 working days" |
| P11 | Delivery: pincode, dispatch, fee, COD | ✗ | `policies__shipping-policy.md`, `pages__faqs.md` (COD rule in §2) || Product 8 · Delivery: standard 5–7 / express 2–3 working days, free prepaid shipping, COD [needs client input]. Pincode check dropped: no serviceability data in source/ |
| P12 | Payment marks | ✗ footer icons only | `[needs client input]` || Product 3 · one payment-marks line [needs client input] (COD named once confirmed) |
| P13 | Highlights | ✅ four icon tiles | product content || Product 6 · four woven-label highlights verbatim; "15 days Easy Returns" shown as store-credit wording until confirmed |
| P14 | Description and details | ◐ fabric, colour, fit, pockets, care present but collapsed | `products.json` || Product 7 · Details open, all verbatim: material, colour, print, neck, sleeve, pockets, model size, hand wash only, size chart inline, manufacturer, origin |
| P15 | Reviews block | ✅ "5.0 · 1 review", verbatim review by Roshini | product content || Product 9 · "5.0 · 1 review", Roshini verbatim; nothing more |
| P16 | Product FAQ | ✗ | `pages__faqs.md` (size, delivery, exchange answers) || Product 10 · Product FAQ (size, delivery, international, exchange) verbatim |
| P17 | Cross-sell and bundles | ◐ generic rails; no kids twin | `products.json` (pretty-gangsta-kids-tshirt-pjs-by-pc ₹1,299–₹1,499) || Product 5 · Make it a Match: + Mini = Pretty Gangsta Kids ₹1,299–₹1,499, own size, "Add both to bag"; Product 11 rail of the other 15 T-shirt PJs |
| P18 | Sticky buy bar on phones | ✗ | — || Product 13 · phone bar: size, "Add to bag · ₹1,799", "Buy now"; appears once the main button leaves |
| P19 | Share, recently viewed, help | ◐ chat link by the sizes and WhatsApp bubble; no share, no recently viewed | `pages__contact-us.md` || Product 4 · "Not sure about the size? Chat with us" (WhatsApp), Share; Product 12 recently viewed |

### Category add-ons (nightwear)
| Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|
| Size guide with measurements | ✅ body measurements in inches, behind a link | `pages__sizing-chart-tshirt-pjs-women-nightwear.md` || Product 3 size-guide sheet + Product 7 inline chart (body inches S–3XL, verbatim note) |
| Fit note | ◐ "MODEL IS WEARING SIZE SMALL", in the accordion; no model height | `products.json` || Product 3 "Model wears S"; model height [needs client input] |
| Fabric and care | ◐ "Pure Cotton lycra (top) \| Cotton Rayon (bottom)", "HAND WASH ONLY", in the accordion | `products.json` || Product 7 open details: "Pure Cotton lycra (top) \| Cotton Rayon (bottom)", "WASHING: HAND WASH ONLY" |
| Model's size | ◐ stated, hidden | `products.json` || Product 3 next to the size pills ("Model wears S") |
| Discreet packaging | n/a (not stated in source) | — || Dropped: not stated in source/ |
| Matching-set twin (brand-specific) | ✗ not linked from the product | `products.json`, collection `mom-baby` || Product 5 Make it a Match (kids twin); Home 7 MATCH chapter; Collection 6 |

## 5. First phone screen (390 × 844), per page

| Page | What (live text) | For whom | Proof | Primary CTA (wording) | What must be inside 844 px |
|---|---|---|---|---|---|
| Home | H1 "We make printed PJs for women, and matching sets for the whole family." over the Get-Up stage (kinetic SLEEP, Pretty Gangsta flat-lay) | Women first; the line names the family sets (kids, couples) | "As Seen On SHARK TANK INDIA · EST. 2017 · MADE IN INDIA" under the H1; the trust strip's first labels peek at the bottom | "Shop women's PJs · 77" (solid); secondary link "Matching sets for kids & couples →" | Announcement 0–32 · header 32–88 · word + stage 88–448 with the price chip "Pretty Gangsta · ₹1,799 · Add +" · H1 (3 lines) 460–560 · proof 568–592 · CTA 604–656 · secondary 668–692 · trust strip from ≈ 720. Live: empty H1, first button at 1,536 px |
| Collection | H1 "For Her: All Sleepwear" + "77 sets · ₹1,450–₹3,500" + one fact line (T-shirt PJs, printed, satin, velvet; S–3XL, some to 6XL) | Women | Trust line "Free shipping on all prepaid orders · 15-day returns as store credit [confirm] · 5–7 working days"; review counts on cards where the store shows them | Quick add "+" on each card (size sheet → bag); the Wardrobe Switch chips choose a line | Header 0–88 · breadcrumb + H1 + count + line 88–248 · switch chips 256–300 · Filter/Sort bar 304–348 · trust line 352–380 · first two cards from ≈ 392: images to ≈ 616, name, price and "+" to ≈ 690 · the next row peeks. Live: no add button anywhere, price at 596 px |
| Product | H1 "Pretty Gangsta" + "Tshirt PJs by PC", gallery of the worn set | Women (S–3XL; "Model wears S") | "★ 5.0 · 1 review" under the title; policy line under the button | "Add to bag · ₹1,799" (solid) + "Buy it now" (outline) | Header 0–88 · breadcrumb 88–112 · gallery rail 116–441 with dots · name + rating 450–490 · price 494–522 · size label + pills 530–598 · qty + Add to bag 608–660 · Buy it now 668–716 · policy line 724–764 · delivery line 768–788 · payment line 792–812. Sticky bar takes over after. Live: Add to cart at 1,093 px, title under a video tile |

## 6. Ship bar

Design rubric ≥ 32/40 with no dimension below 3 · **CRO ≥ 17/20 with every ★ item met** · phone motion gate PASS · fact check pass · at most one placeholder line per component above the footer · Lighthouse mobile ≥ 85.
