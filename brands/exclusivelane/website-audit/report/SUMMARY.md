# ExclusiveLane: live-site audit summary

Audited 2026-11-21 · pages: home `/`, collection `/collections/spice-boxes`, product `…/sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058` · detail in `home.md`, `collection.md`, `product.md`; conversion spec in `design/CRO-SPEC.md`.

## For the founder (plain English)

1. Your products, photos and makers are the strongest thing on the site; the theme around them hides them.
2. On a phone, the product page's Add to cart is 1.35 screens down, and the BUY NOW bar that is on screen sits under the WhatsApp chat window: tapping it opens chat, not checkout.
3. The home page still leads with a Diwali sale and three coupon codes, 13 days after Diwali.
4. The product page promises "FREE RETURNS + FREE SHIPPING" and "Ships in 24 Hours"; your policies allow returns only for damaged or wrong items and charge Rs 49 for COD.
5. No page tells a shopper shipping, COD and returns in plain words next to the button.
6. Phones wait 6–7 s for the main image (19.6 s on the spice-box shelf); a ~1 MB checkout widget loads on every page.
7. Your proof is real but buried: "67 reviews" on the best-seller, "1342 reviews" store-wide, six named karigars, founded in 2012.
8. The live pages score 9.5–10 out of 20 on our conversion checklist; the redesign is built to reach 17+.
9. Several fixes take a day on the live site (move the chat, honest policy line, drop the Diwali banner); the rest is the redesign.
10. We need a few answers from you: delivery days, return window, live offers, and a line about each karigar.

## Conversion baseline (live site, phone 390 × 844)

| Page | CRO /20 | ★ items failed | Lighthouse mobile | Three measured numbers for the pitch |
|---|---|---|---|---|
| Home | **9.5** | 1, 2, 5, 9, 11, 19 | 52 (LCP 6.1 s) | ① First headline: "The Great Indian Decor Sale!" at 341 px, 13 days after Diwali, codes ELDW05/08/12 in the hero image · ② First price at 1,266 px, first Add to cart at 1,387 px (1.6 screens); no sticky shop bar in 7.8 screens; no shipping, returns or COD line anywhere · ③ Main image at 6.1 s; 16.9 s of main-thread work |
| Collection | **10** | 2, 5, 9, 11, 19 | 60 (LCP 19.6 s) | ① The Filter button sits under the WhatsApp chat: 3 of 3 tap points land on the chat · ② First spice-box photo paints at 19.6 s · ③ Title says "Up to 30% Off"; the 20 cards show 36–55 % off; 13 of 20 show no rating |
| Product | **9.5** | 1, 2, 9, 11 (scored 0), 19 | 61 (LCP 6.6 s) | ① Add to cart at 1,139 px = 1.35 screens down; price at 709 px; three expired coupon codes in between (879–1,047 px) · ② The on-screen BUY NOW bar and its "+" are under the chat window: 3 of 3 tap points open chat · ③ Size, weight, capacity and box contents sit collapsed at 2,023 px (2.4 screens) while "FREE RETURNS + FREE SHIPPING" sits at 1,331 px |

Sources: `audit/cro-probe/*-live.json`, a read-only tap test (elementFromPoint), `audit/before/*.png`, `audit/lighthouse/live-*.json`. No pop-up appeared within 8 s on any page.

## Top 10 fixes

| # | Fix | Issue IDs | Impact | Effort |
|---|---|---|---|---|
| 1 | Move the WhatsApp chat off the buy bar and the Filter button (small icon above the bar, or a WhatsApp line inside it) | P-2, C-1, H-4 | High | Low |
| 2 | Replace "FREE RETURNS + FREE SHIPPING" and "Ships in 24 Hours" with the verbatim policy line | P-1 | High | Low |
| 3 | Remove the expired Diwali hero, coupon box and menu entries; evergreen hero in live text | H-1, P-3 | High | Low |
| 4 | Put name, rating, price, quantity, Add to bag and the policy line inside the first phone screen | P-3 | High | Medium |
| 5 | Trust strip on every page: free shipping on prepaid orders · COD flat Rs 49 · return or replacement if damaged, wrong or different · cards, UPI, net banking, COD | H-2, C-4 | High | Low |
| 6 | Phone speed: load the checkout widget and reviews on intent, eager-load the first images, size the hero; target LH ≥ 85 | H-3, C-2, P-5 | High | Medium |
| 7 | Highlights under the button: 9 compartments · glass lid · sheesham · 20.3 × 20.3 × 5.1 cm · 721 g · box + spoon | P-4 | Medium–High | Low |
| 8 | Spice-box shelf: "which box is mine?" chips (material, compartments, price), a spec line on cards, one photo style, honest title | C-5, C-6, C-3 | Medium | Medium |
| 9 | Bring the proof up: karigars, "Founded in 2012", "from 1342 reviews", founders near the first ask; fix the blank story image and the grey block | H-5, H-6 (element) | Medium | Medium (stories need the client) |
| 10 | SEO and hygiene: unpublish 10 test and 62 near-empty pages, OG image on home, visible H1 on phone, aggregateRating, alt text, remove speed-score tricks and check analytics | H-7, H-8, H-9, P-7 | Medium | Medium |

## What to keep (the redesign must preserve these)

| Keep | Why / evidence |
|---|---|
| A bright, white store with warm, styled product photos on wood | Owner rule "Premium means bright"; `audit/before/*` |
| The top-down nine-spice photo of EL-005-058 as the hero product image | Best photo on the site; `products.json` image 1 |
| Three ways to browse: by category, **by karigar** (six named makers with photos), by art form | `home.md`; no benchmark names its makers on the home page |
| Real per-product rating counts on cards and under the title ("67 reviews", "38 reviews") | Judge.me counts, quoted verbatim |
| The per-product spec block (SKU, material, dimensions, weight, package content) and the handmade-variation line | Product descriptions |
| Real filters and sort on the shelf (material, art type, price; best selling, price) | `collections__spice-boxes.md` |
| A sticky buy bar on the product page and a quantity stepper (unblocked) | probe |
| WhatsApp +91 9599198374 as the help line; the bulk-orders line | header, footer, product |
| The brand's own words: "Handcrafted In India", "Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living.", "Our vision is to create a global brand from India which is synonymous with craft." | `home.md`, `pages__about-us.md` |
| Policy substance: free shipping on prepaid orders, COD flat Rs 49, reverse pickup | `pages__shipping-returns.md`, `pages__faqs.md` |
| Stable layout (CLS 0.002–0.05 on phones) and gift wrap Rs. 30 in the bag | Lighthouse; cart drawer |

## Benchmark (home pages fetched 2026-11-21)

| | **Ellementry** (India, handcrafted homeware) | **Nicobar** (India, design-led home and lifestyle) | **Ten Thousand Villages** (USA, fair-trade handicrafts) | **ExclusiveLane today** |
|---|---|---|---|---|
| Announcement | "Avail free delivery on purchase of Rs 1000 & above" | Delivery and safety notices; free shipping above ₹1,000 in the cart | "Free Shipping on $150+" in the header | WhatsApp number only |
| Menu | 10 top items | 4 main items + utilities | 7 top items | 9 top items, 221 links |
| Hero | Rotating seasonal images | "Modern, mindful, India-rooted designs."; edit CTAs | Seasonal headline with one specific CTA ("SHOP THE HANUKKAH COLLECTION") | Expired Diwali sale poster |
| Trust | "easy returns", "safe & secure", "hand crafted" | "Easy returns" (15 days), "Cash on delivery", "Secure Payment", ships worldwide | Free shipping threshold; refund policy in the footer | None on home |
| Maker / story | Brand pillars (Handmade, Cultural Revival); no named makers | Brand-story features | "Since 1946"; "ARTISANS EARN FAIR WAGES"; artisan spotlight in the footer | **Six named karigars with photos**, but no story; "Our Story" 4.2 screens down |
| Proof | Stars (4.1–4.2) on a few cards; no review block | Press carousel; no reviews | None on home | Card stars + counts; "1342 reviews" unused |
| Gifting | Gifting tiles, ready-to-gift banner | A full gifting world and occasion tiles | "GIVE GIFTS WITH PURPOSE" audience tiles | Gifting pages exist, not on home |
| Lesson for ExclusiveLane | A trust trio under the hero; material pillars | Short menu; returns and COD stated plainly; gifting by occasion | One season, one clear CTA; impact tied to purchase | ExclusiveLane already beats all three on named makers and real per-product review counts; it loses on trust, menu length and freshness |

Sources: WebFetch of ellementry.com, nicobar.com and tenthousandvillages.com home pages (one request each; Ellementry's new-arrivals rail was all sold out that day).
