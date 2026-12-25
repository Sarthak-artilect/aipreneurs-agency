# Gifting and home decor playbook

> **Covers:** large catalogues (hundreds to thousands of products) of handicrafts, home decor, kitchen and dining, and gift items, bought for one's own home or sent as a gift · **Not for:** furniture-only stores, fashion, flowers and cakes with same-day delivery, a small curated range under about 60 products · **Researched:** 2026-11-26 · **Confidence:** medium. Home pages of 7 stores (6 Indian) and the category and product pages of 3 gift marketplaces were read live (`LIVE`). Product and collection pages of the 4 Indian decor stores could not be opened (the stores throttled our script), and no global decor store answered (Etsy, West Elm, Nestasia blocked), so card and product-page rules lean on Baymard and the gift marketplaces. No published conversion rate exists for this category in India; §9 is house rules. Checked in a sale week.

Write for a product manager who has to decide a store's structure in ten minutes, and for a model that follows tables better than prose. Tables and if/then rules only. Every number carries a source id from §12, or the tag `house rule` when it is our own judgement. Never write a benchmark you did not read at its source.

**The rule this playbook exists for:** with 1,000+ products the job is finding, not persuading. The collection page is the real landing page, and the home page is a set of doors: by product type, room, occasion, recipient and price. A door that does not lead to priced products within one tap has no place.

## 1. The shopper

| | |
|---|---|
| Who lands | Two people with different jobs: someone dressing their own home, and a gift buyer with an occasion and a date. Also bulk buyers (corporate, wedding favours) and Indians abroad sending home (`LIVE`: IGP opens with a currency switch) |
| Where from, and on which page | Meta or Instagram product ad → product page · catalogue or festival ad → collection · search ("brass diya set", "housewarming gift") → collection · returning or direct → home (`house rule`) |
| Decision type | gift for the occasion buyer · considered for the home buyer. The range splits, so both paths are built |
| Time to decide | One session when there is a date; several visits for a home piece |
| Order value band in India | ₹500 to ₹2,500 for most orders, up to ₹5,000+ for premium decor. Data points: cards at ₹743–₹2,190 (Ellementry), ₹1,299–₹2,499 (Chumbak), ₹1,710–₹5,320 (The Decor Kart); housewarming gifts ₹549–₹2,599 (FNP, IGP); price doors at ₹499 / ₹999 / ₹1,499 / ₹2,499 and gift tiers at ₹2,100 / ₹5,100 / ₹11,000 (`LIVE`) |
| What they must believe before paying | 1. It looks like the photo and is the size I think · 2. It arrives whole and on time · 3. It is really handmade, of the stated material · 4. If it breaks or disappoints, I get a replacement or refund |
| The one question the first screen must answer | "Do they have my kind of thing, at my budget, and can it reach by my date?" |

## 2. What sells this category (ranked, strongest first)

| # | Lever | Why it works here | Evidence |
|---|---|---|---|
| 1 | The collection page as landing page: priced cards in the first screen, quick chips, real filters | Most paid and search visits land here, and phone product lists are usually weak | `LIVE` IGP: H1 + "290 Items" → one chip row (types, "Under 999", "Under 1499", "Under 2499") → cards. `BAY-LIST` 78% of phone product lists are mediocre or poor; 51% lack the 5 basic filters; 69% lack the 4 basic sorts |
| 2 | Many doors on the home page, before any story | A phone hides the menu, so the home page must show what the store sells | `LIVE` category thumbnails are the first block at Chumbak, iTokri, IGP and FNP; The Decor Kart asks "What are you looking for?" `BAY-HOME` 62% of sites fail to lead to a clear scope; feature at least 40% of product types |
| 3 | Gift doors: occasion, recipient, price | A gift buyer does not know the product type | `LIVE` Ellementry's gifting menu: occasion (Diwali, wedding, Rakhi, housewarming…), recipient, price (₹2,100 / ₹5,100 / ₹11,000), bulk. FNP: "Gifts for Everyone" (Him, Wife, Her…), "Under 499". `BAY-SEARCH` 43% of sites handle use-case searches ("wedding gift", "living room") badly |
| 4 | A delivery date, not a speed, on the card and beside the button | The gift has a deadline | `LIVE` IGP cards say "Next Day Delivery" or "dispatched today"; Not On The High Street cards say "Estimated delivery Mon 30th", its product page "Order by 11:00 AM tomorrow". `BAY-DATE` 41% of sites show no date. `BAY-CART` slow delivery is 20% of stated reasons for leaving |
| 5 | Cards and product pages that state size, material and set count | Decor is judged by scale, and photos mislead | `BAY-PDP` 42% of users judge size from images, 37% of sites give no in-scale image. `LIVE` FNP lists every item's dimensions, set weight and net quantity |
| 6 | Open search on every page | About half of shoppers search first | `BAY-SEARCH` half of test users prefer search; 58% of phone sites are mediocre or worse. `BAY-HOME` 22% do not show the search field prominently. `LIVE` Ellementry's search opens with trending searches and bestsellers |
| 7 | Gift wrap, message and "hide the price", shown before the bag | Buyers who cannot tell if gifting is possible leave | `BAY-GIFT` 80% of sites show no gifting options on the product page, 46% cannot take a gift order. `LIVE` iTokri "Every Order Leaves Here with a Handwritten Note"; IGP "FREE greeting card at checkout" |
| 8 | Breakage and returns answered beside the button | Fragile goods by courier is the main fear | `LIVE` The Decor Kart "Packaging Protection · Watch Video"; iTokri "Easy returns within 7 days. No questions." `BAY-PDP` 60% look for the return policy on the product page |
| 9 | Artisan and origin, used as a way to shop | The reason to pay more than a marketplace price | `LIVE` iTokri "500+ craft communities", "The price you see is the honest price"; Okhai "A 100% Artisan Owned Brand"; the craft and karigar tiles Indian handicraft stores already use |
| 10 | Festival shops that open early, and a bulk path | Peaks are long and attract first-time buyers; one bulk order equals dozens of retail ones | `CLK` over 10 late-October days matched last year's single busiest day; orders a day +27%. `BAIN` festive periods bring about 1 in 4 new shoppers. `LIVE` "B2B Trade" (The Decor Kart), "Bulk/Corporate" (Ellementry), "Corporate Gifts" (IGP) |

## 3. Page blueprints (phone, top to bottom)

Each row is a section. "Screen budget" is how many 844 px phone screens the section may take. A section with no selling job does not get a row.

### 3.1 Home
| Order | Section | Job | Must contain | Screen budget |
|---|---|---|---|---|
| 1–2 | Announcement bar, header | Threshold and deadline; find | Free-shipping threshold, COD if offered, the real festival order-by date in season; logo, an open search field (not only an icon), bag, menu | 0.18 |
| 3 | Product-type strip | First door | 8–12 thumbnails with labels, side-scrolling: the top product types | 0.15 |
| 4 | Hero, static | One seasonal door | One product-led image, "from ₹X", link into a collection | 0.4 |
| 5 | Product rail 1 | First buyable products | 6–10 cards: photo, name, size or set line, price, rating, quick add; "View all N" | 0.9 |
| 6 | Trust strip | Remove risk | Dispatch time, COD, breakage replacement, returns, review count | 0.15 |
| 7 | Shop by room | Door for the home buyer | 5–8 tiles (living, dining, kitchen, bedroom, pooja, garden) into filtered collections | 0.4 |
| 8 | Shop by occasion, recipient and price | Doors for the gift buyer | Occasion tiles, recipient chips, price chips (Under ₹499 / ₹999 / ₹1,999 / ₹2,999) | 0.6 |
| 9 | Product rail 2 | More products | The occasion in season, or bestsellers of one room | 0.8 |
| 10 | Gifting services | Make sending easy | Wrap, message card, deliver-by date, send to another address; only what the brand offers | 0.4 |
| 11 | Shop by craft | Proof that sells | Craft or region tiles with the artisan's face, each into a collection; 2 lines of story | 0.6 |
| 12 | Product rail 3 | More products | New arrivals or one craft | 0.8 |
| 13 | Reviews | Proof | Customer photos in real homes, rating count | 0.7 |
| 14 | Bulk and corporate | Big orders | One banner: minimum quantity, lead time, WhatsApp or form | 0.25 |
| 15 | FAQ, capture, closing CTA | Finish | Delivery, breakage, returns, gifting; one field; "Shop all N" | 0.7 |

Total ≤ 10 screens. Brand story has no row of its own: it lives inside row 11 (≤ 0.6 screen, every tile links to products) and on the About page. Menu rules (`NNG-SUBNAV`, `BAY-NAV`): product types are the first level; a group with fewer than 6 children opens as an accordion, 6 to 15 as a section list, more than 15 goes to a category landing page of thumbnails; at most 3 levels; material, colour, craft and price are filters, not menu branches (79% of sites get this wrong).

### 3.2 Collection
| Order | Section | Job | Must contain | Screen budget |
|---|---|---|---|---|
| 1 | Header | Confirm the place | One-line breadcrumb, H1, product count | 0.1 |
| 2 | Quick chips | Narrow in one tap | Sub-types and price bands, side-scrolling | 0.08 |
| 3 | Filter and sort bar, sticky | Find | Filters with counts: type, price, material, craft, colour, size, room, occasion, delivery speed, rating, discount; several values per filter; applied filters listed with clear-all. Sort: bestselling, price, newest, rating | 0.07 |
| 4 | Product grid, 2-up | Sell | Card: photo (second image in a room or a hand), name, one fact line ("Brass · 12 cm · set of 2"), price, MRP and % off only if real, rating + count, delivery promise, quick add | first card top edge by 0.4 |
| 5 | Trust strip | Remove risk | After row 3 of the grid: breakage replacement, returns, COD | 0.15 |
| 6 | Gift help | Keep the gift buyer | After row 6: wrap, message, deliver-by | 0.3 |
| 7 | Load more | Keep place | 24 cards a load, position kept on Back (`house rule`) | — |
| 8 | Collection text, FAQ, sibling collections | Search traffic, next step | Below the grid, never above it | 0.8 |

### 3.3 Product
| Order | Section | Job | Must contain | Screen budget |
|---|---|---|---|---|
| 1 | Gallery | Show it truthfully | Tile 1 on plain ground · 2 in a room or a hand for scale · 3 craft close-up · 4 dimension drawing · 5 how it is packed | 0.45 |
| 2 | Title, rating, price | Identify, value | Name with craft or material, stars + count, price, MRP only if real, "incl. of all taxes" | 0.2 |
| 3 | Variant, quantity, buy buttons | Sell | Colour, size or set-of; Add to bag · price; Buy now | 0.2 |
| 4 | Delivery | Meet the date | Pincode → "Delivered by <date>", order-by time, shipping fee, COD | 0.12 |
| 5–6 | Gift options, policy line | Enable the gift, remove the breakage fear | Wrap (with its price), message, hide the price, only what exists; replacement rule for damage and returns window, verbatim | 0.2 |
| 7–8 | Key facts table, handmade note | Answer size and material, set expectations | Dimensions in cm and inches, weight, material, craft, what is in the set, care, food or microwave safety if stated, origin; "each piece varies slightly" in the brand's words | 0.6 |
| 9 | Craft and maker | Reason to pay | Craft, region, maker or cluster, ≤ 0.5 screen, link to more from this craft | 0.5 |
| 10 | Reviews | Proof | Summary, customer photos that can be browsed | 0.8 |
| 11 | Complete the set, more like this | Order value, second chance | Same collection and same craft rails | 0.8 |
| 12 | Bulk line, recently viewed | Big orders, return visits | WhatsApp for 10+ pieces; session rail | 0.4 |

### 3.4 Paid click landing
| Ad promise | Land on | First screen shows | Why |
|---|---|---|---|
| One product | That product page | Product, price, delivery date, button; "more like this" rail by screen 3 | Decor shoppers browse: if this piece is wrong, the next must be one swipe away |
| Catalogue or carousel of products | The collection, advertised items first | H1, chips, first 2 cards | Never the home page: it adds a step |
| Occasion ("Diwali gifts under ₹999") | The occasion collection with the price filter applied | Order-by date in the header, chips, cards | The filter is the promise |
| Bulk or corporate | A corporate page | Minimum quantity, lead time, price bands, WhatsApp and a short form | A different buyer with a different question |
| Craft or artisan film | The craft collection | Two lines of the story, then cards | Story must end in products |

## 4. First phone screen (390 × 844)

| Page | Visible without scrolling |
|---|---|
| Home | Announcement line · header with an open search field · product-type strip with thumbnails · static hero ≤ 45% of the screen with a price · the top of the first rail |
| Collection | H1 + count · quick chips · filter and sort bar · first row of 2 cards with photo, name and price |
| Product | Gallery ≤ 45% · name · rating · price · variant · Add to bag · the delivery-date line, or the sticky bar carrying it |

## 5. Proof ladder (strongest first for this category)

| Rank | Proof | Where it goes | When it is missing |
|---|---|---|---|
| 1 | Customer photos in real homes, with rating and count | Product reviews, home row 13, cards | Verbatim text reviews; if none, nothing. Never stock room scenes passed off as customers |
| 2 | Exact dimensions and an in-scale image | Gallery tiles 2 and 4, facts table, card line | A dimension line from the source data; a visible placeholder and a client question if absent |
| 3 | Packing and replacement promise | Policy line, trust strip, a packing photo or clip | State only the written policy; ask the client |
| 4 | Craft, region, maker | Product row 9, home row 11 | The material and "made in India" if stated. No invented artisan |
| 5 | Material or safety marks (food-safe, lead-free, Craftmark, GI) | Facts table, beside the claim | Drop the claim |

## 6. Objections

| Objection in the shopper's words | Answer | Where on the page |
|---|---|---|
| "How big is it really? Will it look like this?" | Dimensions, in-scale image, customer photos, the handmade-variation note | Gallery, facts table, card line |
| "Will it arrive broken?" | Packing proof and the replacement rule | Policy line under the button, trust strips |
| "Will it reach before the day?" | Pincode → date, order-by time, the festival cut-off | Delivery row, announcement bar |
| "Is it really handmade, really brass?" | Craft, region, material facts, variation note | Facts table, craft block |
| "Can I send it straight to them?" | Gift wrap, message, no price in the box, second address | Gift options, bag |
| "What if they do not like it?" | Returns window and who pays | Policy line, FAQ |
| "I need 50 of these" | Bulk path with minimum quantity and lead time | Product row 12, home row 14, menu |
| "There is too much here" | Search, chips, filters, price doors, room and occasion doors | Header, collection rows 2–3, home rows 7–8 |

## 7. Order value and repeat levers

| Lever | Use when | Where | Evidence |
|---|---|---|---|
| Free-shipping threshold with a progress line | A threshold exists | Announcement bar, bag | `LIVE` Ellementry ₹1,000, Fabindia ₹999; iTokri's bag counts down to free shipping |
| Sets and "complete the set" | Pieces are sold singly and in sets | Variant picker, product row 11 | `LIVE` "Set of 2", "Set of 5" in names; `house rule` |
| Price doors one step up | Gift budgets cluster | Home row 8, collection chips | `LIVE` FNP "Under 499", IGP "Under 999 / 1499 / 2499", Ellementry ₹2,100 / ₹5,100 / ₹11,000 |
| Gift wrap and card as an add-on | The brand offers them | Product row 5, bag | `BAY-GIFT`; `LIVE` IGP, iTokri |
| Bulk price bands | The brand takes bulk orders | Corporate page, product row 12 | `LIVE` Ellementry, The Decor Kart, IGP |
| Prepaid nudge | COD is offered | Bag, checkout line | `CLK` home decor prepaid share +6.0 points in a year; gifting is "forced-prepaid" |
| Save for later, recently viewed | Always (several-visit purchase) | Cards, product page, home | `BAY-PDP` 21% of shoppers rely on save features |

## 8. Motion and media

| Helps the sale | Hurts the sale |
|---|---|
| Card image swaps to the in-room or in-hand photo | A scroll-pinned craft film before the first products |
| Filter sheet and quick-add sheet that open at once and keep the scroll position | Auto-rotating hero carousel (`BAY-NAV`: 31% of carousels are built wrongly; phones should not auto-rotate) |
| Pinch zoom on the craft detail | Video hero on a page that already carries dozens of product images |
| A 5–8 s making clip inside the craft block or as gallery tile 3 | Parallax or stagger on the product grid; infinite scroll that loses the place |
| Skeleton cards while the grid loads | Animated mega-menu transitions that add time to every tap |

## 9. Gate numbers (proposed)

| Metric (phone, 390 × 844) | Limit | Why (source id or `house rule`) |
|---|---|---|
| Home: first product card (photo + name + price) appears by screen | ≤ 1.5 | `house rule`. `LIVE`: the first priced rail is content block 2 (IGP, Not On The High Street), 3 (Ellementry), 5 (Chumbak), 6 (iTokri), 8 (The Decor Kart); the late ones spend the space on tiles. `CSQ` phone scroll rate 45.2% |
| Home: product cards inside the first 3 screens | ≥ 6, plus ≥ 10 doors (type, room, occasion, price) inside the first 2 | `house rule`; `BAY-HOME` |
| Home: total length in screens | ≤ 10 | `house rule` |
| Home: longest stretch with no product and no buy button, in screens | ≤ 1.5 (tiles are doors, not products) | `house rule` |
| Home: scroll-pinned or scroll-jacked distance, in screens | 0 | `house rule` |
| Collection: first card top edge by screen | ≤ 0.4 | `house rule`; `LIVE` IGP, FNP and Not On The High Street put only a title, a count and one chip or filter row above the cards |
| Collection: cards visible per screen | 2 columns; ≥ 2 full cards in screen 1, ≥ 4 by screen 1.5 | `house rule` |
| Product: name, price, choice and buy button inside screen | 1 | `LIVE` IGP, FNP, Not On The High Street; `CSQ` 61% of product page visits bounce |
| Product: first review or rating by screen | ≤ 1 for the rating, ≤ 5 for the review block | `house rule` |
| Product: delivery date line by screen | ≤ 1.3 | `BAY-DATE`; `LIVE` Not On The High Street puts it directly under the price |
| Cards with a size, material or set-count line | 100% | `BAY-PDP`; `house rule` |
| Search field visible on the first screen of home and collection | yes | `BAY-HOME`, `BAY-SEARCH` |

Published numbers to quote, with care: phone conversion rate is 2% across industries, desktop 3.4% (`CSQ`); home furnishings is listed at 19% D2C growth for Apr 2025–Feb 2026 and tier 2 and 3 cities gave 66% of incremental order volume in FY26 (`UNI`); in festive 2026, 52% of D2C shipments were prepaid, 10% returned to origin and delivery averaged about 2.7 days (`CLK`). None is a decor or gifting conversion rate. Festival timing: Dussehra, Karwa Chauth and Diwali fell on 21 Oct, 29 Oct and 8 Nov in 2026 (`CLK`); Rakhi in August and the wedding seasons are `house rule` until the brand's own order data is seen.

## 10. Benchmark stores (checked live on 2026-11-26)

Order read from the HTML, not measured in pixels. "Block" = content section in source order after the header.

| Store | Country | Home, first 3 phone screens | Product page, first screen | Move to learn |
|---|---|---|---|---|
| Ellementry | India | Bar "free delivery on Rs 1000 & above" → hero → "speaking of spaces" tabs with style counts → "shop new arrivals" rail (Add to bag, name, price) → bestseller rail with "5.0 ★" and "Save Rs. 247" | Not opened (429) | Gifting menu split by occasion, recipient, price and bulk; search that opens with trending terms |
| The Decor Kart | India | Top bar "B2B Trade · TDK Promise" → banner → "What are you looking for?" 9 tiles → "Shop by Discount" → 16 type thumbnails → first priced rail is block 8, tabbed New / Bestsellers / Trending / Luxury | Not opened (429) | "Packaging Protection · Watch Video" as a promise. Counter-example: about 30 tiles before the first price |
| iTokri | India | 21 type thumbnails → 4 promise slides ("300+ New Pieces. Every Week", "Handwritten Note") → "4.7 / 5 · 30k+ reviews · Free shipping. COD across India. · Easy returns within 7 days" → dated daily drop → rail "New this week" | Not opened (429) | One trust line that answers rating, COD and returns before the first rail; freshness as a reason to return |
| Chumbak | India | Type strip (Sale, Gifts, Dining, Decor, Cushions…) → banner → slideshow → "New Arrivals" rail (Add to cart, name, price) → "Shop by occasion" | Not opened (429) | Type strip first. Gap: cards carry no size, material or rating |
| IGP | India | Currency switch → icon grid (Same Day Delivery, Personalized, Corporate Gifts, occasions) → "Newly Added Gifts": price, "Next Day Delivery", rating (count), badges | Badges "90-Min Delivery" → title → ₹1,195 / ₹1,395 "14% OFF" → "FREE greeting card at checkout" → variants with prices → "Check Product Delivery" → size, material, country of origin | Delivery promise on every card; price chips beside type chips on the category page |
| FNP | India | "Where to deliver?" → type icons → "Gifts for Every Occasion" → bestsellers by type → "Gifts for Everyone" (Him, Wife, Her…) → chips with "Under 499". No priced product in the home markup we read | Title → "Free Delivery" → rating → ₹1,399 / ₹1,599 → delivery preference and location → contents with each item's size, net quantity, weight | Recipient doors; contents and dimensions listed line by line; reviews tagged with occasion and city |
| Not On The High Street | UK | H1 → 4 seasonal banners → "Our top Black Friday picks": badge, maker, name, price / was, rating → occasion finder → corporate gifts | Title → one-line pitch → price / was → "Order by 11:00 AM tomorrow · Estimated delivery Mon 30th Nov (FREE)" → quantity → Add to basket → "Made in Britain" | Category filters "Arrives by · Free Delivery · Price · Personalisable"; a dated delivery line on each card |

Also opened, home page only: Novica (gift doors first: "Unique Gifts", "Curated Gift Boxes", "Build Your Own Gift Sets", "Express Gifts"; "1M+ happy customers · 100% Happiness Guaranteed"), Ten Thousand Villages, Okhai, Fabindia. Could not open: Nestasia, Etsy and West Elm (blocked), Uncommon Goods and Jaypore (empty page to a script).

## 11. Never in this category

- "Handmade", "hand-painted", "handcrafted" on machine-made goods, or an artisan name, face, village or quote that the brand did not supply.
- "Pure brass", "solid sheesham", "food-safe", "lead-free", "microwave safe", a GI or Craftmark tag, without the brand's own proof. "Eco-friendly" or "sustainable" as a bare claim (`ASCI`).
- A delivery-by date or "before Diwali" promise the brand's courier cut-off does not support.
- Countdown timers without a real deadline, "only 2 left" without stock data, a festival offer shown after the festival.
- Room scenes, renders or AI images that change the product's size, colour or finish; any image that is not the product sold.
- A product card or page without dimensions; hiding the "pieces vary" note.
- Gift wrap, COD, free returns or breakage replacement implied when the policy does not say so.
- A craft story, film or pinned sequence on the home page before the first products.
- A hero carousel; a menu deeper than 3 levels; material, colour or price as menu branches.
- "The artisan receives X%" or fair-trade claims without the brand's document.

## 12. Sources

| id | Title | Author or publisher | Year | URL | Read at source? |
|---|---|---|---|---|---|
| LIVE | Own check of the stores in §10, phone user agent, section order from the HTML | Revamp Engine | 2026 | see `benchmarks` | yes; 4 stores home page only |
| BAY-NAV | Homepage and Category Navigation UX 2026: 10 Pitfalls and Best Practices | Baymard Institute, E. Scott | 2026 | https://baymard.com/blog/ecommerce-navigation-best-practice | yes |
| BAY-HOME | The Current State of Homepage UX – 8 Common Pitfalls & Best Practices | Baymard Institute, S. Collins | 2021 | https://baymard.com/blog/ecommerce-homepage-ux | yes |
| BAY-LIST | Product List UX 2025: 8 Common Pitfalls & Best Practices | Baymard Institute, M. Crowley | 2025 | https://baymard.com/blog/current-state-product-list-and-filtering | yes |
| BAY-PDP | Product Page UX 2026: 10 Pitfalls and Best Practices | Baymard Institute, E. Scott | 2026 | https://baymard.com/blog/current-state-ecommerce-product-page-ux | yes |
| BAY-GIFT | Ecommerce Gifting UX: 4 Ways to Provide a Superior Gifting UI and Flow | Baymard Institute, E. Scott | 2025 | https://baymard.com/blog/gifting-flow | yes |
| BAY-DATE | Use "Delivery Date" Not "Shipping Speed" (41% Don't) | Baymard Institute, I. Olah | 2023 | https://baymard.com/blog/shipping-speed-vs-delivery-date | yes |
| BAY-SEARCH | Ecommerce Search UX 2026: 8 Search "Query Types" | Baymard Institute, E. Scott | 2026 | https://baymard.com/blog/ecommerce-search-query-types | yes |
| BAY-CART | 50 Cart Abandonment Rate Statistics | Baymard Institute | 2026 | https://baymard.com/lists/cart-abandonment-rate | yes |
| NNG-SUBNAV | Mobile Subnavigation | Nielsen Norman Group, R. Budiu | 2017 | https://www.nngroup.com/articles/mobile-subnavigation/ | yes |
| CSQ | 2026 Digital Experience Benchmark, engagement chapter | Contentsquare | 2026 | https://contentsquare.com/guides/digital-experience-benchmark/engagement/ | yes |
| BAIN | How India Shops Online 2026 | Bain & Company | 2026 | https://www.bain.com/insights/how-india-shops-online-2026/ | yes |
| CLK | The Great Indian Festive Report 2026 | ClickPost | 2026 | https://www.clickpost.ai/clickpost-great-indian-festive-report-2026 | yes |
| UNI | India D2C Report 2026: Operations, RTO & Growth Data | Unicommerce | 2026 | https://unicommerce.com/india-d2c-report-2026-april/ | yes |
| ASCI | The ASCI Code and Guidelines (environmental and green claims, in force 15 Feb 2024) | Advertising Standards Council of India | 2024 | https://www.ascionline.in/the-asci-code-guidelines/ | yes |
| NNG-GIFT | Ecommerce User Experience Vol. 08: Wishlists, Gift Cards, and Gift Giving | Nielsen Norman Group | — | https://www.nngroup.com/reports/ecommerce-ux-wishlists-and-gifts/ | no: paid report; nothing quoted |
| DY | eCommerce Benchmarks (add-to-cart, conversion by industry) | Dynamic Yield | — | https://marketing.dynamicyield.com/benchmarks/ | no: the page now redirects; no number used |
| RAKHI | Rakhi and wedding-season order peaks | — | — | — | no: only press summaries seen, none read at source; no number used |

```benchmarks
Ellementry | https://www.ellementry.com/ | https://www.ellementry.com/collections/diwali-gifts | https://www.ellementry.com/products/erebus-marble-mortar-pestle-makea2226
The Decor Kart | https://thedecorkart.com/ | https://thedecorkart.com/collections/vases | https://thedecorkart.com/products/green-ombre-tulip-champagne-flute-set-of-6
iTokri | https://itokri.com/ | https://itokri.com/collections/home-decor | https://itokri.com/products/leheriya-tie-dye-chanderi-silk-fabric-10-2026-1098-2-10
Chumbak | https://www.chumbak.com/ | https://www.chumbak.com/collections/dining-table-accessories | https://www.chumbak.com/products/folk-funk-coaster-set
IGP | https://www.igp.com/ | https://www.igp.com/housewarming-gifts | https://www.igp.com/p-protective-eye-personalized-blue-hard-cover-diary-474627
FNP | https://www.fnp.com/ | https://www.fnp.com/gifts/house-warming-lp | https://www.fnp.com/gift/green-jade-diwali-gift-set
Not On The High Street | https://www.notonthehighstreet.com/ | https://www.notonthehighstreet.com/gifts/shop-by-occasion/anniversary/view-all-anniversary-gifts | https://www.notonthehighstreet.com/rossandross/product/steak-chips-kit
```
