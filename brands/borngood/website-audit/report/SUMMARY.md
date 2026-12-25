# Born Good: live-site audit summary

Audited 2026-11-15 on borngood.in. Pages: home `/`, Clothing Care `/collections/clothing-care-laundry-products`, Fragrance Liquid Laundry Detergent `/products/fragrance-detergents`.
Read-only: crawl, screenshots, Lighthouse and the CRO probe. Nothing was added to a cart, no form was used. Paths are relative to `clients/borngood/`.
Detail and evidence: `audit/report/home.md` (also holds the site-wide issues S-1 to S-9), `collection.md`, `product.md`.

## For the founder (plain English)

1. Your products, photos, reviews and ingredient honesty are strong. The site shows 2,976 reviews; the laundry detergent alone has 438 at 4.8.
2. The site makes a phone visitor work to buy. On your best seller, Add to cart sits 1.4 screens down and the price is below the first screen too.
3. The home page opens with an offer picture, not a sentence about what Born Good is. The first button a phone visitor can tap is 1.2 screens down.
4. The Clothing Care page opens with a banner. The first product's button is 1.5 screens down.
5. It is slow on phones. Google's speed test gives 16, 25 and 46 out of 100; the main picture takes 6.9 s on home and 13.9 s on Clothing Care (good is under 2.5 s).
6. Four menu links lead to missing pages, and "Hand Wash" opens a page with no products.
7. Four different offers show at once. One of them, "5L cans from just Rs. 549", matches no product in the store.
8. Your best proof is hidden: USDA 72 % BioBased and the Bureau Veritas test sit in a closed tab; "47% more washes" is a picture. Delivery and returns facts are on no selling page.
9. Conversion score today: 9, 9 and 9.5 out of 20. A store ready to pitch scores 17 or more.
10. What stays: the packshots, the colours, the voice, the reviews, the ingredient table, the refill range.

## Scoreboard

| | Home | Clothing Care | Product |
|---|---|---|---|
| **Conversion score / 20** | **9** | **9** | **9.5** |
| ★ items failed | 1, 2, 11 | 1, 2, 11 | 1, 5, 11 |
| First button to buy, on a phone | 992 px = 1.2 screens | 1,244 px = 1.5 screens | 1,204 px = 1.4 screens |
| Sticky buy bar | none | none | none |
| Pop-up in the first 8 s | none | none | none |
| Tap targets under 44 px | 40 | 14 | 15 |
| Lighthouse mobile performance | 16 | 25 | 46 |
| Main image appears (LCP) | 6.9 s | 13.9 s | 3.9 s |
| Scripts block the page (TBT) | 2,640 ms | 1,380 ms | 2,560 ms |
| Layout shift (CLS) | 0.312 | 0.243 | 0.086 |
| Weight · requests | 5.6 MB · 402 | 4.4 MB · 359 | 5.0 MB · 557 |
| Lighthouse accessibility · SEO | 71 · 85 | 75 · 85 | 78 · 85 |
| H1 | logo only | none | yes |

★ items: 1 = 5-second test, 2 = one primary action per screen, 5 = proof within one scroll of every ask, 11 = nothing invented.
Item 19 (bag flow) was judged from what the page shows and scored as met on all three pages; the cart was not used.

## Conversion baseline

### The three numbers a founder will feel (phone, 390 x 844)

| # | Number | Probe file |
|---|---|---|
| 1 | **On the laundry detergent page, Add to cart sits 1.4 screens down** (1,204 px). The price is below the first screen as well (about 940 px, read from the screenshot) | `audit/cro-probe/product-live.json`: `phone.buyCta.y = 1204`, `phone.screensToBuy = 1.4` |
| 2 | **On Clothing Care, the first Add to cart is 1.5 screens down** (1,244 px). A banner fills the first screen; no product photo is in it | `audit/cro-probe/collection-live.json`: `phone.buyCta.y = 1244`, `phone.screensToBuy = 1.5` |
| 3 | **On the home page, nothing can be tapped to buy until 1.2 screens down** (992 px), the button is 35 px tall (a thumb needs 44), and no page has a buy bar that follows the visitor | `audit/cro-probe/home-live.json`: `phone.buyCta.y = 992`, `phone.buyCta.h = 35`, `phone.smallTargets.count = 40`, `phone.sticky = null` |

Supporting number from Lighthouse: the main picture takes 6.9 s (home) and 13.9 s (Clothing Care) to appear on a phone (`audit/lighthouse/live-summary.md`).
Probe caveat: on the product page the probe's price reading (-182 px) is a hidden element; the price position quoted here is measured on `audit/before/product-mobile.png`.

### Must-have elements missing

| Page | Missing | Partial |
|---|---|---|
| Every page | Sticky phone bar (S7), honest links (S10) | Announcement bar, header search on phones, bag drawer policy line, search, contact path, page description, events |
| Home | Founder or story (H8), FAQ (H9), email or WhatsApp capture (H10), closing CTA (H11) | Hero, trust strip, shop by category, product rail, what makes it different, offers |
| Collection | H1 + count + description (C1), filters and sort (C2), first card in the first phone screen (C4), trust strip (C5), help choosing (C6), bundles (C7), next step (C8), recently viewed (C9) | Product cards (C3) |
| Product | Breadcrumb (P1), rating at the title (P4), buy block in the first phone screen (P9), policy line under the button (P10), delivery block (P11), sticky buy bar (P18), share / recently viewed / help (P19) | Gallery, price block (no per-litre price), variant picker, buy buttons (no Buy now), payment marks, cross-sell; category add-ons: dose near the button, per-litre price, refill saving, certificate evidence |

## Top 10 fixes

| # | Fix | Issues | Impact | Effort |
|---|---|---|---|---|
| 1 | Product page: name, rating, price, pack pills, quantity and the button inside the first phone screen, plus a sticky buy bar | P-1, S-6 | High | Medium |
| 2 | Menu without dead ends: remove the 3 dead URLs (4 items), the empty Hand Wash page and sold-out links; 7 items at most | S-1 | High | Low |
| 3 | Phone speed: no third-party code in the buying path, main image loaded first, fixed carousel heights | S-2, H-2 | High | High on the live store, low in the preview |
| 4 | Home first screen: a headline in live text, one button with a count, one proof line; one static hero | H-1, H-2 | High | Medium |
| 5 | Clothing Care: H1 and count, first card in the first screen, one clean grid of 10, no "sold out" on a product in stock | C-1, C-2, C-3 | High | Medium |
| 6 | Proof and policy beside every Add to cart: rating at the title, USDA and Bureau Veritas line, a trust strip with shipping, dispatch and the replacement rule | P-2, P-3, S-7, H-3 | High | Low |
| 7 | One offer ladder that is true against the catalogue | S-3, P-5 | High | Low, needs the client |
| 8 | Value made visible: per-litre and per-wash price on cards and pills; a "which detergent is mine?" chooser | P-4, C-4, C-5, H-4 | Medium to high | Medium |
| 9 | Name the TV appearance with a date and link, or drop "As seen on TV" and "Shark approved" | S-4, C-8 | Medium | Low, needs the client |
| 10 | Readable and tappable: dark text on the brand green (or a darker green), 44 px targets, zoom allowed, alt text and H1s | S-5, S-6, S-8 | Medium | Low |

## What to keep (the redesign must preserve these)

| Keep | Why | Evidence |
|---|---|---|
| Packshots on flat pastel grounds, one scale | The strongest asset; the pack reads at card size | `audit/before/home-mobile.png`, `source/assets/` |
| Bright palette: brand green, pastel blue, pink, yellow, lilac; beige packs | Friendly and distinct; premium here means bright, not dark | `source/current-tokens.json` |
| Wordmark and tagline "HAVE A CLEAN DAY!" | Recognisable | Screenshots |
| The voice: "toxins out, goodness in", "the good feedback", "how to bathe your clothes" | Warm, a little playful | `source/content/home.md`; `audit/before/product-desktop.png` |
| Category strip with product thumbnails at the top | A real shop-by-type entry on every page | Screenshots |
| Review count on every card; 4 named testimonials with photos | Real proof (Judge.me) | `source/content/home.md` |
| Fragrance and pack pickers on collection cards | Add the right pack without opening the product | `audit/before/collection-mobile.png` |
| Pills for scent and pack on the product page; quantity beside the button | Clear choice | `audit/before/product-mobile.png` |
| Full ingredient table with "derived from" and "purpose" | Rare honesty in the category | `source/content/products__fragrance-detergents.md` |
| The facts behind the brand: USDA Certified BioBased 72 %, tested at Bureau Veritas, plastic neutral with The Disposal Company, 40 ml a load | The differentiator | `source/content/pages__about.md`, `pages__faqs.md`, `pages__plastic-neutral.md` |
| The infographic content: 25 washes a bottle against 17, "why we are better", the dose guide | Best selling arguments on the site; rebuild as live text | `audit/before/product-desktop.png` |
| The refill ladder: 1 L bottle, 2 L refill, 3 L and 5 L cans | The value and the plastic story in one | `source/products.json` |
| 7 real product questions; the honest replacement-only policy | Answers real doubts | Source files |
| Founder story in the blog: Mohit Belani, Founder & CEO, with a signed quote | The only place the founder appears | `source/content/blogs__the-good-blog__the-good-detergent.md` |
| "Also available at" Amazon, Flipkart, Blinkit, Instamart | Legitimacy; keep as proof, not as the page's last word | `audit/before/home-mobile.png` |
| No pop-up in the first 8 seconds | Rare and good | Probe |
| Product page title and meta description; canonicals | Already specific | `source/pages.json` |

## Benchmark: three strong sites in plant-based home care

Read on 2026-11-15, one or two pages each. Only what the fetched pages showed is quoted.

| | Born Good today | Koparo Clean (India) `koparoclean.com` | Blueland (US) `blueland.com` | smol (UK) `smol.com/uk` |
|---|---|---|---|---|
| First words | An offer picture; no headline | Banners with no readable text (same weakness) | "Cleaner Celebrations, Brighter Holidays" + "Shop Now" | "LOVE YOUR HOME." + "GET STARTED" |
| Proof near the top | Review counts on cards | Review counts on cards; "Trusted by Families" | "4,000,000+ Homes Have Made the Switch"; "100,000+ 5-star reviews and counting"; press logos | "Rated Excellent", Trustpilot 4.5, "10.6K+ reviews" |
| Delivery facts up front | None on selling pages | Top strip: "COD Available", "Delivers in 3-5 days" | Not beside the button | "Cancel or modify your order at any time" |
| Menu | 45 links, 4 dead | By job: Laundry & Fabric Care, Refills, Dish & Kitchen, Hand Washes, Floor, Baby, Pet | 4 items | 3 items + basket |
| Help choosing | None | "Shop by Concern: Which Mess Matters?" | Category tiles with a one-line reason; pack advice "2-4 loads per week" / "daily loads" | One starter path |
| Value line on the product | None | "From Rs." price; per-size "Sold Out" labels on the card | "refills start at $0.32/tablet"; comparison table "How We Stack Up" | "9 free washes, just cover the postage"; "24 capsule pack costs just £6.00" |
| Certifications | In a closed tab | Not found on home | Named beside the claim: EPA Safer Choice, Cradle to Cradle, Leaping Bunny | "approved by Cruelty Free International", B Corp |
| Rating at the product title | No | Product page not read (HTTP 429 twice) | "4.7 out of 5, 15,033 reviews" | Trustpilot summary |
| End of home page | Marketplace logos | FAQ "Ask Us Anything" + newsletter | Closing CTA "Start Your Journey" + email sign-up with an honest reason | Press logos + free trial CTA |
| Their weak spot (do not copy) | | Stats show "000 +" in the fetched page; discount badges that do not match the price | No shipping or returns line by the button | No ingredient list or single reviews on the product page |

What the three do that Born Good does not: a sentence in the first screen, proof with a number beside it, delivery facts before the ask, and a value line (per unit, per pack or a trial). Born Good already has more product honesty than all three (the ingredient table) and should lead with it.

## Hand-note check (`source/missing.md`)

| Lead | Result | Evidence |
|---|---|---|
| ₹0 item `gift-wrapping` | Confirmed | `source/products.json` |
| 11 products out of stock | Confirmed, same 11 handles. Two of them are in the main menu (Trial Pack, Concentrated Floor Cleaner) | `source/products.json`, `source/navigation.json` |
| 54 priced products, ₹65 to ₹1,399, all with a compare-at price | Confirmed. The compare-at price is the MRP printed on the product page | `source/products.json`; `source/content/products__fragrance-detergents.md` |
| Conflicting offers; no 5 L can at ₹549 | Confirmed. Cheapest 5 L can is ₹499, next ₹569. A fourth offer sits in the hero ("Buy any 3 Refills at ₹749!"), and the product page repeats the ₹549 line | `source/products.json`; screenshots |
| 3 menu links return 404 | 4 menu items point at 3 URLs. None of the 3 handles is in the product feed. The HTTP status itself was not re-requested by this audit | `source/navigation.json`, `source/products.json` |
| Hand Wash collection shows no cards | Confirmed by eye: banner, two headings, no products. One read-only capture of that page was taken for this | `audit/report/evidence/hand-wash-mobile.jpg`, `hand-wash-desktop.jpg`; `source/pages.json` |
| Star average is not in `source/` | Now captured for the audited product: "4.8" with "438 reviews" in both before screenshots. The histogram is in the page text (360, 63, 5, 2, 8) and works out to 4.75. The site-wide average on `/pages/reviews` is still not captured | `audit/before/product-mobile.png`, `product-desktop.png`; `source/content/products__fragrance-detergents.md` |
| The TV show is never named in page text | Confirmed for text. But the Clothing Care banner image reads "SHARK APPROVED LAUNDRY PRODUCTS!". Still no show name, episode or link | `audit/before/collection-mobile.png` |
| "No free-shipping threshold or COD statement in `source/`" | **Wrong.** The FAQ states: "Shipping is Rs. 49 for orders values less than Rs. 299 and is free for orders above Rs. 299. COD charges are extra." | `source/content/pages__faqs.md` |
| "No founder is named anywhere on the site" | **Wrong.** A blog post names "Mohit Belani (Founder & CEO)" with a signed quote and the origin story. Dated 2021; no photo found | `source/content/blogs__the-good-blog__the-good-detergent.md` |
| Delivery "5-7 working days" | Conflicts with the FAQ: "3-5 working days" | `policies__shipping-policy.md`, `pages__faqs.md` |
| "Also available at": Amazon, Flipkart, Blinkit | Confirmed, plus Instamart | `audit/before/home-mobile.png`; Lighthouse `image-alt` file names |
| Home cards show "438 reviews" for the detergent | Confirmed. The same 438 shows on the fabric conditioner: the count is pooled across grouped products, and the review widget says so | `source/content/home.md`, `products__fragrance-detergents.md` |

Could not confirm: the HTTP 404 status of the 3 menu URLs (not re-requested); whether the cart opens and works (not used); whether the desktop buy column is sticky and whether the cross-sell photos are truly missing (both read from still captures); what the pack picker does when Brazilian Rosewood is chosen (not clicked).

## Open questions for the client

Listed in `design/CRO-SPEC.md` §2 and added to `source/missing.md`: which offers are live, the TV show and link, delivery time, COD fee, checkout payment methods, WhatsApp number, certificates, founder photo and current story, review export, pincode data, and three price oddities in the feed.
