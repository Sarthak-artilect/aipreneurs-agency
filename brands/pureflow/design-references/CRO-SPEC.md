# PureFlow: conversion spec

> Status: draft, 2026-11-15. The auditor fills §1–3 and the "Live site" and "Facts" columns of §4 (stage 3). The art director fills "In the new page" and §5 (stage 5). The builder builds every row; the CRO reviewer checks every row, every round.
> Rules and the full element list: `library/conversion/PAGE-ESSENTIALS.md`, `library/conversion/PATTERNS.md`. Checklist: `engine/templates/CRO-CHECKLIST.md`.
> Stage 3 done 2026-11-15: §1–3 and the "Live site" and "Facts" columns of §4 are filled. Stage 5 (art director, 2026-11-15, draft): "In the new page" and §5 filled against DESIGN-DIRECTION "Wide Open"; section numbers refer to its §5 tables.

**Goal.** The preview works as a **store that converts** on a phone, not only as a concept. This is the bar we pitch.

**Hard rules**
- Facts come only from `source/`. A missing fact is a visible `[needs client input]` tag and a line in §2.
- Nothing invented: no reviews, ratings, counts, stock, countdowns, "bestseller" badges or urgency.
- Policies stay honest and sit near the buy action, including a no-returns or final-sale rule.
- The approved design is not redesigned for conversion. CRO elements are built in the same visual language.
- The preview is a mock store: the bag drawer works; Checkout shows "not in this preview".

## 1. Verified facts to use

Paths are relative to `clients/pureflow/`. Each fact was checked against the file named.

| Fact (verbatim or a short form) | Source file |
|---|---|
| Shipping: "Shipping charges for your order will be calculated and displayed at checkout." No free-shipping threshold is stated. | `source/content/policies__shipping-policy.md` |
| Dispatch or delivery time: "All orders are processed within 1–2 business days (excluding weekends and holidays)". "Minimum Delivery Time: 2 business days · Maximum Delivery Time: 10 business days." Tracking number by email; allow 48 hours. Pre-orders when stock is sold out. | `source/content/policies__shipping-policy.md` |
| Returns / exchange / cancel: "To initiate a return, please begin the process within 5 days of receiving your order." · "Returned item should be sealed, if the return item is opened/used we will not accept it." · The customer pays return shipping and a restocking fee unless the item is defective or it was the brand's error · "We do not accept return of partial orders." · Damaged or broken on arrival: replacement, with photo proof · Cancel by email before dispatch · Refunds go to the original payment method; COD refunds through UPI. | `source/content/policies__refund-policy.md` |
| Subscription: "Subscribe and Save Extra 15%" (strips and tape). "Customers may cancel their subscription up to 4 working days before the renewal date", through WhatsApp. | `source/content/products__pureflow-nasal-strips.md`; `source/content/policies__refund-policy.md` |
| Warranty: "PureFlow Deep Sleep Pillow is covered by a 1 Year Limited Warranty from the date of purchase" (manufacturing defects only). | `source/content/policies__refund-policy.md` |
| Payment methods (COD only if stated): "UPI · VISA · MasterCard" beside Add to cart on strips and tape. "COD available" is stated on the Junior strips page only. | `source/content/products__pureflow-nasal-strips.md`; `source/content/products__pureflow-junior-nasal-strips.md` |
| Contact (WhatsApp, email, phone): WhatsApp +91-7009562473, "(No calling available)". Email pureflowtape@gmail.com. Instagram `instagram.com/pureflowtape`. | `source/content/pages__contact.md`; `source/content/policies__shipping-policy.md`; `source/navigation.json` |
| Ratings and review counts shown on the live site: Pro strips "5012 reviews" · classic strips 4412 · Mouth Tape 1204 · Deep Sleep Pillow 1187 · Junior strips 940 · Deep Sleep Mask 490 · Recovery Body Lotion 368 · Purple Grid Pillow 248 · Shark Sleep Bundle none. | `source/content/products__*.md` |
| Average rating, Pro strips: "4.8/5" (5 stars 82 %, 4 stars 18 %, 3 to 1 stars 0 %). Read from the screenshot, not in `source/`: confirm before use. | `audit/before/product-mobile.png` (y ≈ 8,640–9,000) |
| Founder, press, social reach (with the date seen): No founder is named anywhere. "As Seen on Shark Tank India", Season 5; the outcome is not on the site. Press logos shown without links (seen 2026-11-15): Startup Analyst, Josh Talks, The Times of India, Financial Express, Hindustan Times, Zee Business. No follower count was captured. | `source/content/home.md`; `audit/before/home-desktop.png`; `source/missing.md` |
| Experts quoted on the site: Dr. Satish K. Bhalgat (Obstructive Sleep Apnea Specialist), Dr. Abhinav Garg (MD, PGD Endocrinology (UK)), Dr. Richa S Gupta (ENT Specialist), Hritwik Seth (Wellness Expert). Verbatim only; the live quotes contain typos. | `source/content/home.md` |
| The brand's own test (36 adults): +38.5 % peak nasal inspiratory flow · +28.4 % minimum nasal cross-sectional area · −27.8 % nasal resistance · 97.2 % attached after 8 hours · 0 moderate or severe skin reactions. Stated limits: internal, "not a clinical trial, was not independently conducted, and has not been peer reviewed". | `source/content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md` |
| Offers that exist (bundles, subscription, wallet, gifting): packs of 10, 20, 30 and 90 · Subscribe and Save 15 % · "The Holy Combo" collection (Pro strips + Mouth Tape, no bundle price) · Shark Sleep Bundle ₹1,699 (compare-at ₹3,499), "Get Free Noise Isolating Earbuds!" | `source/products.json`; `source/collections.json`; `source/content/products__diwali-sleep-bundle.md` |
| Pro strips, prices: 10 strips ₹749 · 20 strips ₹1,049 · 30 strips ₹1,399 · 90 strips ₹3,299, in Black and Transparent; all 8 variants in stock. Per strip, computed: ₹74.90 · ₹52.45 · ₹46.63 · ₹36.66. | `source/products.json` |
| Pro strips, product facts: materials "Ultra Strong single spring band", "Soft hypoallergenic non-woven fabric" · use: clean and dry nose, remove the backing, place across the bridge of the nose · for sleep and exercise · "can be used by anyone over 5 years of age". | `source/content/products__pureflow-nasal-strips.md` |
| Safety, verbatim: nasal strips "Do not use if you are under 5 years of age", "Do not use if you have severely sunburned nose"; wear "a maximum of 8-10 hours for hygiene purposes". Mouth tape: not below 10 years, plus the full list on the FAQ page. | `source/content/pages__faq.md`; `source/content/products__pureflow-mouth-tape.md` |
| Quality wording: facility "ISO-certified", manufacturer "follows RoHS guidelines", "officially registered medical devices in India". No number is shown. | `source/content/pages__faq.md` |
| Catalogue: 9 products, 6 collections (3 are campaign pages). Shop page = `frontpage` (9). Sold out: Recovery Body Lotion; Purple Grid Pillow, Adult / 1 Pillow. | `source/products.json`; `source/collections.json` |

## 2. Not available: placeholders and client questions

Each line is a `[needs client input]` in the preview and a question for the brand. The same list is in `source/missing.md`.

| # | Missing or in conflict | Why it matters |
|---|---|---|
| 1 | Founder names, story, photo, team | No About page; H8 has nothing to show |
| 2 | Source for "up to 47% more oxygen with every breath" | It conflicts with the brand's own test; do not use it |
| 3 | CDSCO registration or licence number; ISO certificate holder | "CDSCO Approved" cannot stand alone |
| 4 | Sources for "INDIA'S #1 NASAL STRIPS", "INDIA'S #1 MOUTH TAPE", "ASIA'S ONLY PRO NASAL STRIPS", "India's Only Sleep & Recovery Brand", "trusted by millions", "80,000+ satisfied users" | Superlatives without evidence |
| 5 | Source of "9,000+ bought last month" style badges and the "BEST SELLER" mark on the 90-pack | Counts and bestseller marks need data |
| 6 | Review export, and confirmation of the average rating per product | Only counts are in `source/`; "4.8/5" was read from a screenshot; the page shows 0 % for 3, 2 and 1 stars |
| 7 | Shipping fee and any free-shipping threshold | The home meta description says "Free shipping across India"; the policy says charges are shown at checkout |
| 8 | COD: every product or Junior only | Stated on one page |
| 9 | Refund time: "7-10 business days" or "up to 28 days" | Both are in the policy |
| 10 | A trial or money-back guarantee | None exists. Never invent one |
| 11 | Delivery estimate by pincode; where the dated delivery strip gets its dates | The strip shows the policy's best case |
| 12 | Wear time: "12+ Hour Hold" (product page) or "a maximum of 8-10 hours" (FAQ) | Safety copy must agree |
| 13 | Per-day price: which pack and condition | "Rs. 31 per Day" fits only the 90-pack with the subscription |
| 14 | Dimensions, pack contents, skin and removal guidance | Not on the site |
| 15 | Press article links | Logos only |
| 16 | Doctor and expert consent, affiliations, and permission to fix typos | Health endorsements |
| 17 | Rights to the Shark Tank judges' photo and the Hyrox mark; the names of the three people in the hero | Third-party likeness and marks |
| 18 | Code SHARK5: discount value and end date | Seen in the before shots only |
| 19 | "Frequently bought together" prices and the "Earn ₹100" referral terms | Set by apps, not in `source/` |
| 20 | Source and consent for the Junior page's "Parents are saying" cards | Typed into the page; one name also appears on the home review wall |
| 21 | Consent wording for email or WhatsApp capture | H10 |
| 22 | Company name, address, GSTIN | Footer identity |
| 23 | Stock levels; Instagram follower count; analytics baselines | Not public |
| 24 | Status of `/products/purerest-by-pureflow` | Linked from 4 pages, not in the catalogue |

## 3. Live-site baseline

`node engine/tools/cro-probe.js pureflow --live` → `audit/cro-probe/*-live.json` (run 2026-11-15, read-only). Scores use the 20-point checklist; item-by-item evidence is in `audit/report/<page>.md`. **M** = measured · **I** = inferred from a screenshot.

| Page | CRO /20 | ★ items failed | Buy button on a phone | Sticky CTA | Pop-up in 8 s | Elements missing · partial |
|---|---|---|---|---|---|---|
| Home | 10.5 | 1, 2, 5, 9, 11 (each 0.5) | No buy button found. First button "Shop Now" at 814 px, cut by the fold (M) | none (M) | none (M) | 5 · 5 (of 11) |
| Collection | 12 | 1, 5, 9 (each 0.5) | First card's "Choose options" about 711–758 px (I). First "Add to cart" at 1,438 px = 1.7 screens (M) | none (M) | none (M) | 4 · 4 (of 9) |
| Product | 8 | 1 (0.5), 2 (0), 9 (0.5), 11 (0) | 1,443 px = 1.7 screens down; price at 875 px (M) | none (M) | none (M) | 6 · 9 (of 19) |
| Shell | | | | | | 1 · 8 (of 10) |

Notes: ★ item 19 is scored 1 on every page from the markup (cart drawer, tags); the live cart was not used. The probe matches "Add to cart", not "Choose options". Its price text "Rs.999" is the struck compare-at price; the position is right. Lighthouse (single runs, ± 5): mobile performance 43 home · 42 collection · 26 product.

**The three numbers for the pitch:**
1. On a phone, Add to cart on the Pro strips page sits **1.7 screens down** (1,443 px on an 844 px screen). `product-live.json` → `phone.screensToBuy`, `phone.buyCta.y`
2. No buy bar follows the shopper: **about 18 screens** of page lie below that button. `product-live.json` → `phone.sticky` = null; (`phone.pageHeight` 16,713 − 1,443 − 49) ÷ 844
3. On the home page the headline is the logo (no words) and the first button starts at **814 px of an 844 px screen**. `home-live.json` → `phone.h1.text` = "", `phone.anyCta.y`

## 4. Must-have elements

Status: ✅ have · ◐ partial · ✗ missing. Every row from `PAGE-ESSENTIALS.md` gets a line. A row may be dropped only with a reason.

### Every page
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| S1 | Announcement bar | ◐ One message, a code: "Shark Sale - Use code SHARK5"; a Shark Tank ticker under the header | Processing and delivery lines: `source/content/policies__shipping-policy.md`. Subscription line: `source/content/products__pureflow-nasal-strips.md`. SHARK5 is not in `source/` (§2 #18). No free-shipping fact || Shell · Announcement bar: 3 verbatim facts (1–2 business days processing · Subscribe and Save Extra 15% · As Seen on Shark Tank India S5); phone shows one with tap arrows, no auto-rotation; SHARK5 left out until value known |
| S2 | Header: search, account, bag | ◐ Logo, search, bag. Account icon on desktop only. Hamburger at every width; 5 links, no shop link; "Nasal Strips" opens the classic strip | `source/navigation.json`; `source/collections.json` (frontpage 9 · deep-sleep-collection 4 · the-holy-combo 2) || Shell · Header: logo tile, 6 links (Shop all · Nasal Strips → Pro · Mouth Tape · Deep Sleep · Find yours · Is this safe?), search, account toast, bag count |
| S3 | Bag drawer | ◐ Drawer markup on every page ("Your cart", "Estimated total", "Check out"); no policy line. Not used | `source/products.json`; policy line from `source/content/policies__shipping-policy.md` and `policies__refund-policy.md` || Shell · Bag drawer (starter `lib/bag.js`): flow seam, lines, qty, remove, subtotal, policy line, subscription terms when chosen, "shipping calculated at checkout" |
| S4 | Search | ✅ Header icon. Not used | `source/products.json` (9 products) || Shell · Search overlay over the 9 products (name, from price, review count) |
| S5 | Contact path | ◐ "Contact Us" opens a policy page with the WhatsApp number; no button on pages | `source/content/pages__contact.md` (WhatsApp +91-7009562473, "No calling available"); email in `source/content/policies__shipping-policy.md` || Shell · WhatsApp +91-7009562473 prefilled, "chat only, no calls" + email: PDP help line, FAQ end, footer (no floating bubble) |
| S6 | Footer: policies, contact, payment marks | ◐ Policy links, Instagram, blog. No contact details, payment marks or company identity | `source/navigation.json` (footer); UPI, VISA, MasterCard from `source/content/products__pureflow-nasal-strips.md`; COD only as stated (§2 #8) || Shell · Footer on mist: policies, contact, UPI · VISA · MasterCard (COD after Q #8), Instagram, blog, open-questions block |
| S7 | Sticky phone bar | ✗ None on any page (`phone.sticky` = null, M) | — || Shell · Sticky bar: home/collection "Shop Pro strips · from ₹749" + "Find yours" (hero CTA docks into it); PDP step-aware "Add to bag · ₹[selected]" |
| S8 | Page title and description | ◐ Titles are specific. Home H1 is the logo; shop H1 is "Home page"; home description is 260 chars with a shipping claim; product title is all caps with "FIX FOR…" | `source/pages.json` || Home title "PureFlow | Nasal Strips & Mouth Tape for Sleep and Workouts"; H1 in live text on every page; shop H1 "Breathe · Sleep · Recover" (owner decision); product title without "FIX FOR…"; home description without the free-shipping claim |
| S9 | Events | ◐ Google, Meta, Clarity and Bing tags load; per-button events not verified | `design/MEASUREMENT.md`; `audit/lighthouse/live-home-mobile.json` || Shell · `data-track` on every CTA, chip, quick add, WhatsApp link and form (names in MEASUREMENT.md) |
| S10 | Honest links | ◐ `/products/purerest-by-pureflow` on 4 pages; hidden "Add your product video URL" text; quiz and 3 other pages have no inbound link | `source/pages.json` (`internal_links`) || Shell · "↗ live site" marker on links outside the preview; purerest link replaced by Mouth Tape; quiz linked from home and shop |

### Home
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| H1 | Hero: product, category in live text, CTA, proof | ◐ Shark Tank photo with text baked in (alt empty). H2 "As Seen on Shark Tank India"; "nose strips" only in body copy. "Shop Now" at 814 px, cut by the fold. Desktop: no headline or button | `source/content/home.md` (hero copy; "From Nasal strips and Mouth tape to Sleep and Recovery essentials"); `source/products.json`; images in `source/assets/` || Home 1 · Hero "Wide Open": eyebrow "Nasal strips · Mouth tape", H1 "Breathe better. Live better.", verbatim sub, Shark Tank + 5012 reviews proof, "Shop Pro Nasal Strips · from ₹749" + quiz link; pouch `products/pureflow-nasal-strips-10.webp` |
| H2 | Trust strip under the hero | ✗ | `source/content/policies__shipping-policy.md` (1–2 business days to process, 2–10 to deliver); payment marks and WhatsApp as in §1; returns rule in `policies__refund-policy.md` || Home 2 · Trust strip: 4 mono readouts (processed 1–2 business days · delivered 2–10 · returns within 5 days, sealed only · UPI · VISA · MasterCard) |
| H3 | Shop by category / which one is mine | ✅ Symptom finder, 9 cards to product pages. Labels include medical conditions; button "Fix Now". A 5-question quiz exists with no inbound link | `source/content/home.md`; `source/content/pages__fix-your-breathing-quiz.md`; `source/collections.json` || Home 3 · "Which one is yours?": 4 tiles in the quiz's Q1 words → its 4 results, packshots, from price, review count; quiz link. No symptom photos, no condition names, no "Fix Now" |
| H4 | Product rail with quick add | ◐ 6 cards under "Featured collection": image, name, compare-at, price, "Choose options". No rating. "View all" | `source/products.json`; `source/collections.json` (frontpage order); counts in `source/content/products__*.md` || Home 4 · "The range": 6 store cards (per-strip readout, review count, brand-words chip, quick add) + "Shop all 9 →" |
| H5 | What makes it different | ✗ Only on the product page | `source/content/products__pureflow-nasal-strips.md` (materials, comparison rows); the 36-person test article; `source/content/pages__faq.md` || Home 5–8 · Chapters PERFORM / BREATHE / RECOVER (FAQ verbatim, product materials) + "Measured, not promised" test readouts with limits |
| H6 | Proof block | ◐ 4 expert quotes, press logos without links, a review wall of pillow reviews. No aggregate rating | `source/content/home.md`; counts in `source/content/products__*.md`; rating only in a screenshot (§2 #6) || Home 8–9 · Test readouts, Shark Tank stamp, review counts per product, 4 expert quotes verbatim (no photos, no press logos until links) |
| H7 | Offers that exist | ◐ Code SHARK5 and the Junior "New launch" card. No subscription, combo or bundle | `source/products.json`; `source/collections.json` (the-holy-combo); `source/content/products__diwali-sleep-bundle.md` || Home 10 · Offers: Subscribe and Save 15% with terms, The Holy Combo ₹1,448 (computed, no saving claimed), Shark Sleep Bundle ₹1,699 with contents |
| H8 | Founder or story | ✗ | Nothing in `source/` (§2 #1) || Home 11 · "In our words": test-article line verbatim + one "[needs client input]" line for founders (Q #1) |
| H9 | FAQ | ✗ None on home | `source/content/pages__faq.md` (9 questions and two disclaimers) || Home 12 · FAQ: 6 verbatim questions from `pages__faq.md` + delivery and returns |
| H10 | Email or WhatsApp capture | ◐ "Subscribe to PureFlow News", one email field, no consent line | `source/content/home.md`; consent wording missing (§2 #21) || Home 13 · "Subscribe to PureFlow News": one field (email or WhatsApp), consent "[needs client input]" (Q #21), toast |
| H11 | Closing CTA | ✗ Ends on reviews, flags, newsletter | — || Home 14 · Closing passage "Every breath counts" + "Shop Pro Nasal Strips · from ₹749" + proof line |

### Collection
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| C1 | H1, count, one-line description | ◐ H1 "Home page"; "9 products"; a description without category words | `source/collections.json` (frontpage: description, 9 handles) || Collection 1 · H1 "Breathe · Sleep · Recover" (owner decision), "Nasal strips, mouth tape, sleep and recovery · 9 products", description verbatim |
| C2 | Filters and sort | ◐ Availability and Price; 8 sort options; no type filter | `source/products.json` (types and tags are empty; group by product: strips ×3, tape, pillows ×2, mask, lotion, bundle) || Collection 2 · Chips All 9 · Nasal Strips 3 · Mouth Tape 1 · Deep Sleep 4 · Bundles 1; sort Featured / price / most reviewed; in-stock toggle; sticky rail with Clear |
| C3 | Product cards | ◐ Image, name, compare-at, price, one button. No rating, variant line, per-unit price or differentiator | `source/products.json`; counts in `source/content/products__*.md`; compare-at errors in `source/missing.md` || Collection 4 · Store cards: packshot + hover image, name, variant line, from price, strike only where compare-at is higher, per-strip readout, review count, brand-words chip, quick add sheet; sold-out states |
| C4 | First card in the first phone screen | ✅ Price at 672 px (M); button about 711–758 px (I) | — || Collection 1–4 · Header ≤ 120 px channel; first row of 2 cards complete (price + add) by about 600 px |
| C5 | Trust strip | ✗ | `source/content/policies__shipping-policy.md`, `policies__refund-policy.md` || Collection 3 · Mono trust line under the chips |
| C6 | Help choosing | ✗ Three strips with near-identical names; quiz not linked | `source/content/products__pureflow-nasal-strips.md`, `products__pureflow-nasal-strips-classic.md`, `products__pureflow-junior-nasal-strips.md`; quiz page || Collection 5 · "The line-up": Pro vs classic vs Junior in a cyan band (price, per strip, colours, material, age, reviews) + home finder tiles |
| C7 | Bundles | ◐ Shark Sleep Bundle as a plain card (₹1,699, compare-at ₹3,499); Holy Combo not linked | `source/products.json`; `source/collections.json`; `source/content/products__diwali-sleep-bundle.md` || Collection 6 · The Holy Combo (₹1,448 computed) + Shark Sleep Bundle cards |
| C8 | Next step | ✗ Ends on press logos, flags, newsletter | `source/collections.json` (deep-sleep-collection, the-holy-combo) || Collection 7 · "Find yours in 5 questions" + Deep Sleep and The Holy Combo links |
| C9 | Recently viewed | ✗ | — || Collection 8 · Session rail |

### Product
| ID | Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|---|
| P1 | Breadcrumb | ✗ Markup only | `source/collections.json` || Product 1 · "Shop all / Nasal Strips / Pro" |
| P2 | Gallery with zoom | ◐ 19 media, swipe with dots, modal zoom. First image loads late through an app; alts are index numbers | `source/products.json` (20 images); `source/assets/manifest.json` || Product 2 · Gallery: 9 Black tiles / 3 Transparent (file list in DESIGN-DIRECTION §5), swipe dots, zoom, written alts; 280 px on phones |
| P3 | Title | ✅ "PUREFLOW PRO NASAL STRIPS" at 729 px (M) | `source/products.json` || Product 2 · "PUREFLOW PRO NASAL STRIPS" |
| P4 | Rating linked to reviews | ◐ Stars and "5012 reviews" under the title; "4.8/5" only in the reviews block | Count: `source/content/products__pureflow-nasal-strips.md`. Rating not in `source/` (§2 #6) || Product 2 · "5012 reviews" linked to the reviews block; stars only after the client confirms the average (Q #6) |
| P5 | Price, per-unit price, offer | ◐ ₹749 with ₹999 struck, at 875 px (M). Pack prices on tiles; "% OFF" as image text. No per-strip price | `source/products.json` (prices, compare-at ₹999 · ₹1,999 · ₹2,999 · ₹8,999; per strip in §1) || Product 2 · ₹749, ₹999 struck, "₹74.90 per strip"; per-strip on every pack tile; subscription price computed in the picker |
| P6 | Variant picker, size guide | ✅ Colour (Black, Transparent) and pack tiles (10, 20, 30, 90); all in stock. One size, no guide | `source/products.json` || Product 2 · Colour Black / Transparent (swaps gallery and surface) + 4 pack tiles with price and per-strip; one size, no guide needed |
| P7 | Quantity | ✗ | — || Product 2 · Quantity stepper beside the button |
| P8 | Add to bag + Buy now | ◐ "Add to cart" (outline) at 1,443 px (M) and "Buy it now" (solid); no price on the button | — || Product 2 · One primary "Add to bag · ₹749" → drawer; "Buy now" as a text link below the first screen |
| P9 | P3–P8 in the first phone screen | ✗ Only the title | `audit/cro-probe/product-live.json` || Product 2 · Title to policy line inside 844 px (budget in §5) |
| P10 | Policy line under the button | ✗ | `source/content/policies__refund-policy.md`; `policies__shipping-policy.md` || Product 2 · "Processed in 1–2 business days · Returns within 5 days, sealed packs only" |
| P11 | Delivery: pincode, dispatch, fee, COD | ◐ Dated strip (Ordered · Order Ready · Delivered) about 3,000 px down. No pincode, fee or COD | `source/content/policies__shipping-policy.md`; COD in §2 #8 || Product 2 · Pincode field answering with the policy text: delivered in 2–10 business days, shipping calculated at checkout, COD "[needs client input]" |
| P12 | Payment marks | ✅ UPI, VISA, MasterCard above the button | `source/content/products__pureflow-nasal-strips.md` || Product 2 · UPI · VISA · MasterCard under the button |
| P13 | Highlights | ◐ "Instant Relief: Feel the effect in 3 secs"; "Dynamic Lift Design", "Sweat-Proof Adhesive Matrix", "47% More Oxygen Per Breath" | Same file (comparison rows: "Optimised Contoured Pro Shape", "Hypoallergenic", "Comfortable, Lightweight & Reinforced") || Product 3 · Five verbatim chips (spring band, non-woven fabric, Contoured Pro Shape, Hypoallergenic, Comfortable, Lightweight & Reinforced); no 47 %, no 12+ |
| P14 | Description and details | ◐ Slogan-led description; How to use, When to wear, Material used, Age restrictions. No dimensions, pack contents or care | Same file; gaps in §2 #14 || Product 7 · Accordions verbatim (How to use, When to wear, Material used, Age); strips per pack; dimensions and contents "[needs client input]" |
| P15 | Reviews block | ✅ Summary, distribution, photo reviews, filters, "Write a review", question form | Count in the product file; no export in `source/` || Product 8–9 · "5012 reviews" summary, app slot, Write a review toast; expert quotes verbatim; no fake quotes or bars |
| P16 | Product FAQ | ◐ 4 accordions; the safety FAQ is on another page | `source/content/pages__faq.md` (Nasal Strip FAQ: 4 questions and one disclaimer) || Product 10 · 4 nasal strip FAQs + "Who should not use Nasal Strip?" verbatim |
| P17 | Cross-sell and bundles | ◐ "Frequently bought together": 5 rows, 4 pre-ticked, "Claim Combo Offer! • Rs.4,830 Rs.5,395", directly under the buttons | `source/collections.json` (the-holy-combo); combo prices are app-set (§2 #19) || Product 11 · The Holy Combo with Mouth Tape, unticked, ₹1,448 for the 10-packs, quick add |
| P18 | Sticky buy bar on phones | ✗ | — || Product 14 · Sticky "Add to bag · ₹[selected]" from the moment the button leaves; follows the picker |
| P19 | Share, recently viewed, help | ✗ | `source/content/pages__contact.md` || Product 2 and 13 · WhatsApp help line and share near the buy block; recently viewed rail |

### Category add-ons
Category: wellness devices and strips (`PAGE-ESSENTIALS.md`). The last two rows are auditor additions for this brand.

| Element | Live site | Facts (source file) | In the new page (section) |
|---|---|---|---|
| How it works in 3 steps | ◐ One paragraph ("Next-Gen Nasal Tech") built on the 47 % claim | `source/content/products__pureflow-nasal-strips.md` ("How to use?"); the 36-person test article || Product 5 · Three verbatim How-to-use steps beside "Layer by layer" (cropped render `-19`); no 47 % |
| Who it is for and not for | ◐ "Designed for sleep, workouts and everyday breathing support"; only the age line | `source/content/pages__faq.md` ("Who is PureFlow for?", "Who should not use Nasal Strip?") || Product 6 · FAQ "Who is PureFlow for?" + "Who should not use Nasal Strip?" verbatim, side by side |
| How to apply | ✅ "How to use?" accordion | `source/content/products__pureflow-nasal-strips.md` || Product 5 + 7 · Steps and the How to use accordion |
| Pieces per pack and per-night cost | ◐ Packs and prices shown; "Rs. 31 per Day" fits one case | `source/products.json` (per strip in §1) || Product 2 · Pack tiles show strips per pack and per-strip price (₹74.90 → ₹36.66); "₹31.16 per strip" only with "90-pack + Subscribe and Save" |
| Safety notes verbatim | ◐ Age only; "12+ Hour Hold" here against "a maximum of 8-10 hours" in the FAQ | `source/content/pages__faq.md` || Product 6 · Age, sunburned nose, "a maximum of 8-10 hours for hygiene purposes"; Home 7 mouth-tape age line; no 12+ hour claim |
| Test and regulatory evidence beside the claim | ◐ "CDSCO Approved" without a number; the test article is not linked | The 36-person test article; `source/content/pages__faq.md` || Product 4 · "The narrowest point": test numbers to scale with limits in the card; Product 7 quality wording verbatim, registration number "[needs client input]"; Home 8 |
| Subscription terms beside "Subscribe and Save" | ✗ Terms are only in the refund policy | `source/content/policies__refund-policy.md` || Product 2 + 12 · Terms line under the picker when chosen; repeated in the bag |

## 5. First phone screen (390 × 844), per page

| Page | What (live text) | For whom | Proof | Primary CTA (wording) | What must be inside 844 px |
|---|---|---|---|---|---|
| Home | Eyebrow "Nasal strips · Mouth tape"; H1 "Breathe better. Live better."; sub "Designed for sleep, workouts and everyday breathing support" (both verbatim, Pro page) | People who want easier breathing in sleep and workouts (the sub) | "As Seen on Shark Tank India · Season 5" + "5012 reviews" | **"Shop Pro Nasal Strips · from ₹749"**; secondary link "Not sure? Find yours in 5 questions" | Header 88 · eyebrow + H1 + sub ≤ 288 · cyan passage with the pouch (180 px, product visible) ≤ 480 · proof line ≤ 520 · primary button ends ≤ 600 · finder link ≤ 640 · trust strip starts ≤ 700. On scroll the button docks as a quick-add chip and never leaves the screen |
| Collection | H1 "Breathe · Sleep · Recover" (owner decision); "Nasal strips, mouth tape, sleep and recovery · 9 products" | Description verbatim: "…breathe better, sleep deeper and recover stronger" | Review counts on every card; mono trust line under the chips | Card quick add "+" (opens the pack sheet); sticky "Shop Pro strips · from ₹749" | Header 88 · breadcrumb + H1 + line ≤ 240 (ESSENTIALS channel ≤ 120 px) · chips ≤ 290 · trust line ≤ 320 · first row of 2 cards with image, name, price, per-strip, reviews and "+" complete by ≈ 600 · second row begins |
| Product | "PUREFLOW PRO NASAL STRIPS" | Sleep and workouts (shown in the gallery and Highlights, below) | "5012 reviews" under the title | **"Add to bag · ₹749"** (one primary; subscription is a choice inside the picker) | Header 88 · breadcrumb ≤ 112 · gallery 280 (≤ 392) · title ≤ 430 · reviews ≤ 456 · price + per strip ≤ 492 · colour ≤ 532 · pack tiles 2-line ≤ 604 · One-time / Subscribe and Save 15 % ≤ 648 · qty + button 52 px ≤ 712 · policy line (2 × 14 px) ≤ 756. 88 px spare on 844; on 390 × 664 the sticky bar carries the button |

## 6. Ship bar

Design rubric ≥ 32/40 with no dimension below 3 · **CRO ≥ 17/20 with every ★ item met** · phone motion gate PASS · fact check pass · at most one placeholder line per component above the footer · Lighthouse mobile ≥ 85.
