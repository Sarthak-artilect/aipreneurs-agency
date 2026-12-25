# Silwer: a store that shows where the price of your pair goes

For the Silwer founders · concept preview "Part by Part", 2026-11-22 · [preview link: to be added]

> The preview is **private and `noindex`**: Google cannot see it, and nothing on your live store has been touched. Every fact on it comes from your own site. Anything we could not find is shown as a visible question, never filled in.

## What holds the current site back

Silwer already looks and reads like a premium brand: bright, warm, specific, with real science and real people behind it. The story sells the idea. On a phone, the store does not yet sell the shoe. Three numbers, measured on a phone (390 × 844):

| # | Measured on your live site | What a shopper feels |
|---|---|---|
| 1 | On the Active Ink Blue page **the price (₹5,499, at 771 px) sits under the buy bar** (771–844 px), and the sizes start at **1,074 px**, 1.3 screens down | The shopper sees a photo and two buttons, but not the price or a size |
| 2 | **28.1 MB for one look at the catalogue**: 23.6 MB of it is autoplay video, including a clip that is hidden on phones and still streams | On mobile data the page is slow and costly before the first shoe shows |
| 3 | The home page is **14.5 phone screens with 0 prices**, and its main photo took **31.8 s** to appear in our throttled phone test | A visitor never meets a product or a price on the landing page |

And around them:

| Also found | Detail |
|---|---|
| Size 11 is cut off | Size 11 and "Size guide" run past the edge of a 390 px screen; the guide has one sentence and no measurements |
| Your best promises are tiny | Free delivery, 10-day returns with free pickup and the ₹199 COD charge sit in 9 px icons, 1,646 px down |
| The page freezes | Product page: 1.6 s of blocked taps on a phone; Google Tag Manager alone takes 1.2 s, and the Google tags load twice |
| Buttons to ranges not on sale | "Shop Women" in the hero, and the Everyday and Arrive tiles, lead to ranges that are coming soon |
| Small text for a 40+ reader | 47–66 % of the visible text is under 14 px |
| A song on every visit | The home page downloads a 2 MB music file each time |

Full audit: `audit/report/SUMMARY.md`.

## The idea: "Part by Part"

Your product page already says it: **"Seven parts, each made in a material we chose over a cheaper one. This is where the price of your pair goes."** And you already photograph every pair taken apart: upper, insole, midsole, outsole, for all five.

So the store takes the shoe apart. Scroll lifts the layers, each part lands with its material and its number, and the pair closes up again at its price. Every frame is your own photograph. Bright all the way down: your cream, sage for Active, orange for Ease, lime for the buttons.

| Page | Before | After |
|---|---|---|
| Home | [phone](audit/before/home-mobile.png) · [desktop](audit/before/home-desktop.png) | [phone](audit/after/home-mobile.png) · [desktop](audit/after/home-desktop.png) · Teardown [0 %](audit/after/hero-mobile-0.png) → [75 %](audit/after/hero-mobile-75.png) → [100 %](audit/after/hero-mobile-100.png) |
| Catalogue | [phone](audit/before/collection-mobile.png) · [desktop](audit/before/collection-desktop.png) | [phone](audit/after/collection-mobile.png) · [desktop](audit/after/collection-desktop.png) |
| Active Ink Blue | [phone](audit/before/product-mobile.png) · [desktop](audit/before/product-desktop.png) | [phone](audit/after/product-mobile.png) · [desktop](audit/after/product-desktop.png) |

## Signature moments

| Moment | Page | What happens |
|---|---|---|
| **The Teardown** | Home | "For the Seasoned." beside the Active Ink Blue on sage, both priced buttons in the first screen. Scroll, and the sage fills the screen, the headline slices away, and the four layers lift apart: UPPER, INSOLE, MIDSOLE, OUTSOLE, each with its material and numbers (collar 60 mm, stack 25 mm, drop 5 mm, contact 85 %). A still moment to read. Then the pair closes into a buy card: ₹5,499 · MRP ₹5,999 · 8 % off |
| **Side by Side** | Catalogue | "Active or Ease? Part by part." Both stacks lift apart together; row by row the matching part lights in both: lacing vs strap, drop 5 vs 4 mm, contact 85 vs 90 %, 310 vs 240 g. It ends on two priced buttons |
| **Measured** | Product | Your side profile stays on screen while the spec rows pass; each row draws its line where the measure is taken: stack, drop, toe spring, heel spring, collar, ground contact |
| **Tap a part** | Product | "Made to last, part by part." Tap Outsole, Midsole, Insole or Upper and that layer lifts out of the exploded shoe; Lacing, Lining and Heel counter get a ring |

Calm until touched: only one short opening plays by itself (the stack settles closed in 0.9 s, once). Everything else moves with scroll or a tap, nothing moves at rest, and every moment has a phone version with the same feel.

## What changed for a phone shopper

| | Live | Preview |
|---|---|---|
| Product price | 771 px, under the buy bar | **190 px**, rating beside it |
| Product sizes | 1,074 px; size 11 cut off | **596 px**, all six in one row, "Size guide" in full |
| Product Add to bag | a fixed bar over the price, no price on it | **688 px**: "Add to bag · ₹5,499" once a size is chosen |
| Delivery and returns | 9 px icons, 1,646 px down | **one line under Buy now**, inside the first screen |
| Catalogue first price · first add | 1,151 px · no add button | **637 px · "+" at 394 px** |
| Catalogue weight | 28.1 MB | **0.49 MB** |
| Home prices | 0 in 14.5 screens | **in the first screen**, on both buttons |
| Buy bar that follows | product page only | **on every page** |
| Store checklist (/20) | 10.5 · 12.5 · 13 | **20 · 20 · 20** |
| Phone speed score | 35 · 63 · 42 | **99 · 99 · 99** |

Details and caveats: `audit/report/BEFORE-AFTER.md`.

## What we kept from your site

| Kept | Where it is now |
|---|---|
| "For the Seasoned." and "Our feet evolve with time. So should our footwear." | Home headline and sub-line, verbatim |
| Cream, ink and lime; Active on sage, Ease on orange | The whole palette; each series keeps its colour on tiles, cards and the compare |
| Your photography, including the exploded views | The Teardown, Side by Side, Tap a part, every card and gallery |
| Specs with numbers (310 g, 25 mm, 5 mm, 85 %…) | Teardown labels, Measured, Side by Side |
| The seven tiles "Made to last, part by part." | Product page, now Tap a part |
| Body Science, with its sources | "The Silwer Lining": five parts, each with the change it answers and its source |
| The honest comparison table, "Partial" included | Home and product, one column at a time on phones |
| "18 months and 8 versions" and your testers | Home "Version 8": tester notes labelled as tester feedback, pinned to the part they fixed |
| Real ratings per pair, reviews verbatim | Cards, home ratings row, product reviews (Ink Blue "5.0 · 6 reviews") |
| Three named experts, verbatim | Home "Reviews and experts" |
| A buy bar on product pages | Kept, now with price and size, and only once the main button scrolls away |
| No pop-ups, no countdowns, no stock counts | Kept exactly so |
| WhatsApp in the header | Header, beside the buy block and in the footer, with a sizing message ready |

## What we need from you

The preview's footer lists **20 open questions**. Grouped:

| Group | Questions (`source/missing.md` row) | Why |
|---|---|---|
| **Fit and the shoe** | Size chart in cm for UK 6–11 and toe-box width (1) · one heel-drop and one stride wording (9) · lining and insole materials (10) · what is in the box (12) · weight for other sizes (13) | Size is the first doubt; the guide promises a chart today |
| **Claims on the product pages** | Health and function lines (knees, odour, balance) and the same lines printed on your infographic photos (21) · "India's first", "~500 million over 40", "leading podiatrists… clinically backed" (11) | Left out until you send support or confirm they go |
| **Proof and people** | Any figure to publish, such as pairs sold (4) · founder and expert photos (5) · reviews export with photos (6) · Castle Grey duplicate reviews (7) · the three testers' photos (19) | Shown only with your OK; nothing is invented meanwhile |
| **Buying and delivery** | Payment methods beyond UPI and COD (3) · confirm Ease has no MRP (8) · per-size stock display (16) · pincode list or courier API (17) · support hours, 10–6 or 9–5 (20) | Lines next to the buy button must be exact |
| **Coming soon and sign-up** | Dates or prices for the women's range, Everyday, Arrive (14) · consent line for email and WhatsApp (15) | Needed before the sign-up goes live |
| **Your images** | May we cut the exploded-view photos into layers? Layered source files would also let Ice Blue and Lime White show their own parts (18) | The Teardown and Side by Side are built from them |

Send first: **1, 21, 3, 18**.

## What to expect

We will not promise a sales lift. What we can show is measured:

| Measured difference | Why it matters for sales |
|---|---|
| Price, sizes and Add to bag move into the first phone screen of the product page | Fewer shoppers lost before they can choose a size |
| The catalogue drops from 28.1 MB to 0.49 MB, and the home page shows prices from the first screen | People arriving from Instagram see a shoe and a price, fast, on mobile data |
| Main picture in about 2 s on a phone, instead of 4–32 s | Fewer people leave before the page shows |
| Delivery, returns and the COD charge beside every buy button | Answers "what if it doesn't fit" at the moment of buying |

**How we prove it:** every buy action already sends a named event (`design/MEASUREMENT.md`). Port the product template first, run it 50/50 against the current page for 2–4 weeks, and compare add-to-bag rate and orders per visit.

## Next steps

| # | Who | What |
|---|---|---|
| 1 | You | Open the private preview on your phone first, and react: [preview link: to be added] |
| 2 | You | Send what you can from the list above (1, 21, 3, 18 first) |
| 3 | Us | Quick wins on the live site (about 4 dev-days, no redesign): the product buy block, phone video, tags, the policy line |
| 4 | Together | Build it into your Shopify theme: product → catalogue → home (`SHOPIFY-IMPLEMENTATION.md`: about 63 dev-days, ± 30 %, an estimate), then the A/B test |
