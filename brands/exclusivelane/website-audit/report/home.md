# Home `/`: live-site audit

Audited 2026-11-21. Evidence keys used below:
- **shots** = `audit/before/home-mobile.png` (390 px, 2x) and `home-desktop.png` (1440 px)
- **probe** = `audit/cro-probe/home-live.json` (`node engine/tools/cro-probe.js exclusivelane --live`, read-only)
- **measure** = an extra read-only position check on 21 Nov (same viewport and UA as the probe; no clicks)
- **LH** = `audit/lighthouse/live-home-mobile.json` / `-desktop.json`
- **src** = `source/content/home.md`, `source/pages.json`, `source/navigation.json`, `source/products.json`, `source/collections.json`

## Purpose

| Job of this page | What the visitor needs to do |
|---|---|
| Tell a cold phone visitor (Instagram, Google) in 5 seconds what ExclusiveLane is: handcrafted Indian homeware and decor, made with named artisans | Understand the shop, trust it, and go to the right category or the best-seller (the sheesham spice box) |
| Route 1,444 products and 545 collections | Pick a category, art form or karigar and land on a shelf that has stock |

## Content and voice

| Finding | Evidence |
|---|---|
| The first live text on a phone is a stale sale: H2 **"The Great Indian Decor Sale!"** at 341 px, sub-line "Celebrate the Art of Indian Living This Diwali…", SHOP NOW at 451 px. Diwali was 8 Nov; this is 21 Nov. | probe (`anyCta` y 451), measure (H2 y 341), shots |
| The hero image is a sale graphic with three coupon boxes baked in: "Extra 5% OFF … ELDW05", "8% … ELDW08", "12% … ELDW12". The image is a WhatsApp export (`WhatsApp_Image_2026-10-06_at_14.31.42`). | shots, LH LCP element, measure (`imgs[2]`) |
| The other four hero slides are also seasonal or vague: "Gifted With Love!" (Diwali), "Brass Collection" (Diwali), "Warli Art Collection!", and the spice-box slide "Handpicked. 100% Natural." (a claim that does not fit an empty box). | src `home.md` |
| The H1 is "Handcrafted In India": true and on-brand, but it sits under the sale at 535 px and says nothing about what is sold or for whom. | probe `h1` |
| The brand's best lines exist but sit 4.2 screens down: "Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living." and "Our vision is to create a global brand from India which is synonymous with craft." | probe/measure ("Our Story" y 3,578), src |
| Karigars are named and photographed (Suman Ji, Pragati Ji, Geeta Ji, Azaad Ji, Abdul Ji, Anwar Ji) but carry no line of story. Artisan Stories videos name Taslim and Rehman "Saahib" (the stories page spells it "Rahman Sahib"). | shots (`home-mobile` 3rd screen), `pages__artisan-stories.md` |
| 3,965 words, most of it an SEO essay below the fold: "India's most reputed online retailer", "luxury handicrafts", typos "ExcluiveLane" (×5), "Indian routes of culture", an FAQ claiming "Bamboo handicraft is the most popular one in India". It reads as keyword copy, not the brand's voice. | src `home.md`, `pages.json` word_count |
| Store proof the page never uses: "from 1342 reviews" (reviews page), 67 / 38 / 36 reviews on top products, press list (YourStory, NextBigWhat), co-founders Kaushal and Dhruv. | `pages__reviews.md`, `home.md`, `pages__press-release.md`, `pages__about-us.md` |

## Visual design

| Finding | Evidence |
|---|---|
| Bright, white, warm product photography on wood: right for the tier and worth keeping. Category, karigar and art-form circles are clear and tappable. | shots |
| The hero is a busy festive poster (ornate type, three coupon tiles) on a phone screen only 201 px tall; the brand's own photography is not the hero. | measure (hero 390×201), shots |
| Two broken blocks: a blank image column beside "Our Story" (desktop left half empty, ~170 px blank gap on phone) and a ~450 px plain grey block where the "Become a Retailer or a Wholesale buyer" banner should be (its text is in the HTML, nothing renders). | shots `home-desktop` (story row, grey band), src `home.md` |
| Warli Art and Dhokra Art circles use the same photo (a key holder). | shots `home-desktop` art-form row |
| Small type: 80 text elements under 14 px on the phone; category labels are 10 px. | measure `smallText` |
| Rails are horizontal scrollers with large dead space below each card's button (cards are a fixed height). | shots `home-mobile` screens 2–3 |

## UX and conversion

| Finding | Evidence |
|---|---|
| **No trust facts anywhere on the page**: no shipping, COD, returns, delivery time or payment line. The only announcement is "In case of any Query : WhatsApp No. : +91- 9599198374". The meta description promises "COD Available ⭐ Free Shipping" but the page shows neither. | shots, `pages.json` meta_description |
| First price at 1,266 px (1.5 screens); first "+ Add to cart" at 1,387 px. No sticky shop bar in 7.8 phone screens. | probe (`price.y`, `sticky: null`, `screens 7.8`) |
| Cards are decent store cards: photo, name, star rating + count ("67 reviews"), price, MRP strike-through, % off, "+ Add to cart", wishlist heart. Missing: a spec line (names run to 3–5 lines and are cut with "…"), price on the button. | shots |
| The WhatsApp chat window is a 300×80 px iframe (z-index 999999999) fixed at the bottom right of every page. On home it floats over the cards' Add to cart buttons as you scroll; on the collection and product pages it blocks the Filter and BUY NOW buttons (see `collection.md` C-1, `product.md` P-2). | measure (`#kiwi-big-iframe-wrapper` 80–380 × 754–834) |
| Menu: 9 top-level items on desktop (DINING … NEW) and **221 links** in the header menu, including "FLAT 40% OFF DIWALI STORE", "Diwali Gifts" and "Valentines Day". | measure `navTop`, `pages.json` header_nav length 221 |
| Email capture: one field, placeholder only, no consent line, reason "special offers, free giveaways, and once-in-a-lifetime deals". | shots footer |
| Contact numbers differ across the site: +91 9599198374 (header, footer, product) vs +91 8800905536 (FAQ) vs "+91-95991983874" (typo, returns page). | `missing.md` Hand notes |

## Technical SEO

| Item | Status | Evidence |
|---|---|---|
| Title | "Indian Handicrafts Online - Buy Handicraft Items \| ExclusiveLane": keyword-generic, no brand promise | `pages.json` |
| Meta description | Present in the HTML ("Buy Indian handicrafts online … ⭐ COD Available ⭐ Free Shipping…"); Lighthouse reports it missing (see next row) | raw HTML, LH `meta-description` |
| Lighthouse sees a different page | LH reports **no viewport meta and no meta description**, yet the HTML a phone receives has both. The HTML also places an invisible 99,999×99,999 px SVG image over the first screen and stubs Shopify's own analytics objects (`var trekkie=[];trekkie.integrations=!0;window.BOOMR={}`), alongside `appco-DOMContentLoaded` event rewiring: the marks of a speed-score app. SEO 75 is partly this artefact. | LH `viewport`, `font-size`; raw HTML of `/` (21 Nov) |
| OG image | **None** on home (no `og:image` tag); collection and product use `http://` image URLs | raw HTML, `pages.json` og_image null |
| Canonical / hreflang | Canonical correct; hreflang en-in + x-default | raw HTML |
| Headings | One H1 ("Handcrafted In India") but five hero H2s come before it in the DOM; 24 H2s, most from the SEO essay | `pages.json` headings |
| Alt text | 43 of 71 images without alt; LH `image-alt` fails; hero image alt empty | `pages.json`, measure |
| Link text | "MORE" and "LEARN MORE" (LH `link-text`) | LH |
| Structured data | WebSite, Organization only (no ItemList for rails; fine) | `pages.json`, raw HTML |
| Index hygiene (site-wide) | 10 public `/pages/test` … `test-10` copies of real pages (e.g. test-6 = shipping-returns, test-10 = housewarming), `career-test`, `collections-demo`, 62 numbered PageFly pages with 1–3 words (`decor-5`…`15`, `garden-1`…`11`, `kitchen-dining-3`…`13`, `lighting-4`…`14`, `morocco-7`…`14`, `valentines-day-store-1`…`10`), `/pages/facebook-feed` (104,245 words); 545 collections, 140 empty | `pages.json`, `collections.json` |

## Performance (Lighthouse 12.8.2, one run, ±5 points)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | **52** | 90 |
| LCP | **6.1 s** (hero WhatsApp image) | 1.5 s |
| TBT | **810 ms** | 20 ms |
| CLS | 0.002 | 0.004 |
| Main-thread work | **16.9 s** | 3.0 s |
| Weight / requests | 3.4 MB / 144 | 3.6 MB / 142 |
| Biggest third parties (transfer, blocking) | pickrr.com 968 KB · GTM 511 KB (657 ms) · Facebook 219 KB (237 ms) · Shopify 102 KB · Shiprocket 70 KB · Clarity 29 KB (109 ms) | same |
| Savings LH lists | Properly size images 718 KiB · unused JS 437 KiB · render-blocking 780 ms | |
| Page builder | 9 PageFly script files load on this page (raw HTML). The before-shot run logged duplicate PageFly declarations (`_pf_pageflyHelperContentLoaded has already been declared`); the 21 Nov probe runs logged no page errors, so treat the double load as intermittent. | raw HTML, `live-summary.md`, probe `errors: []` |
| Console | 404 on one resource; Interakt font served as a stylesheet (MIME refused); manifest warning | LH `errors-in-console`, measure |

## Conversion baseline

**CRO score: 9.5 / 20.** ★ items below 1: **1, 2, 5, 9, 11, 19** (all six).

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 | 0.5 | Live text says "Decor Sale" and "Handcrafted In India" (H1 535 px) and category circles start at 639 px, but the message is an expired Diwali sale and no audience is named |
| 2 | ★ | One primary action per screen | 0.5 | One SHOP NOW in screen 1; every later screen has 2+ equal solid cyan "+ Add to cart" plus the green chat bubble |
| 3 | | CTA in first screen, then sticky | 0.5 | SHOP NOW at 451 px; no sticky bar (probe `sticky: null`) across 7.8 screens |
| 4 | | CTA wording states the outcome | 0.5 | "SHOP NOW" (to a sale), "View all" with no count, "+ Add to cart" without price |
| 5 | ★ | Proof within one scroll of every ask | 0.5 | Card stars + counts at 1,221 px; no proof beside the hero ask; "1342 reviews", founders, press unused |
| 6 | | Objections answered where they arise | 0 | No shipping, COD, delivery, returns or payment facts on the page |
| 7 | | Price before the ask | 1 | Every card shows price above its button |
| 8 | | Risk reversal near the action | 0 | None |
| 9 | ★ | Forms minimal and honest | 0.5 | One email field, but no label, no consent line, hype reason |
| 10 | | Contact paths real | 0.5 | WhatsApp text in the bar, chat widget, footer phone; no email on the page; number conflicts across the site |
| 11 | ★ | Nothing invented | 0.5 | Expired Diwali sale and codes shown as current; "Handpicked. 100% Natural." slide claim |
| 12 | | Navigation short | 0.5 | 9 top-level items, 221 links; search, account, cart present |
| 13 | | Cards sell | 0.5 | Image, name, real rating, price, quick add; no spec line, names cut with "…" |
| 14 | | Product essentials (n/a) | 1 | Not a product page |
| 15 | | Speed | 0 | LH mobile 52, LCP 6.1 s |
| 16 | | Thumb zone | 0 | 10 targets under 44 px (probe); 10 px category labels; chat iframe over the bottom-right |
| 17 | | Findability | 1 | Search in header; shop by category, karigar and art form |
| 18 | | No dead ends | 0.5 | Ends on SEO text + subscribe; broken grey block and blank story image |
| 19 | ★ | Bag flow works and is measured | 0.5 | Cart drawer in the HTML (quantity, remove, gift wrap Rs. 30, subtotal, "View cart", "COD charges and discount will be calculated at checkout."); not exercised (read-only). No `data-track`; GTM, Meta and Clarity load, but Shopify's own analytics objects are stubbed |
| 20 | | Funnel accessibility | 0.5 | LH a11y 84; skip link present; image-alt, link-name, frame-title, aria-hidden-focus fail |

### Must-have elements (`library/conversion/PAGE-ESSENTIALS.md`)

| ID | Element | Live | Note |
|---|---|---|---|
| S1 | Announcement bar | partial | Only "In case of any Query : WhatsApp No." No shipping or returns promise |
| S2 | Header: search, account, bag | have | Logo, search, account, cart with count; but 9 items / 221 links |
| S3 | Bag drawer | have (markup) | Quantity, remove, gift wrap Rs. 30, subtotal, "View cart"; no returns line |
| S4 | Search | have | Header search |
| S5 | Contact path | partial | WhatsApp widget + number; widget blocks buy controls; FAQ number differs |
| S6 | Footer | partial | Policies, phone, social; no payment marks, no email |
| S7 | Sticky phone bar | missing | — |
| S8 | Page title and description | partial | Generic title; no OG image |
| S9 | Events | partial | GTM, Meta, Clarity; no `data-track`; Shopify analytics stubbed |
| S10 | Honest links | partial | Menu links to stale Diwali and Valentine's stores |
| H1 | Hero | partial | CTA present; message is an expired sale; category only inside an image; no proof line |
| H2 | Trust strip | missing | — |
| H3 | Shop by category | have | 6 circles, no counts |
| H4 | Product rail with quick add | have | Best-Sellers, Spice Boxes, New Arrivals; "View all" without counts |
| H5 | What makes it different | partial | Karigar and art-form circles; no line on how things are made |
| H6 | Proof block | missing | No reviews, counts or press on home |
| H7 | Offers that exist | partial | Only the stale Diwali sale; gifting, gift wrap, B2B 33 % not shown (B2B banner fails to render) |
| H8 | Founder or story | partial | Our Story text at 3,578 px with a blank image; no founder |
| H9 | FAQ | partial | 4 generic SEO FAQs ("How many handicrafts are there in India?"); no delivery or returns |
| H10 | Email or WhatsApp capture | partial | Footer email form, no consent line |
| H11 | Closing CTA | missing | Ends on SEO text |

## Issues

| ID | Severity | Problem (evidence) | Fix |
|---|---|---|---|
| H-1 | Critical | The first thing a phone visitor reads is an expired Diwali sale: H2 at 341 px, codes ELDW05/08/12 in the hero image, "FLAT 40% OFF DIWALI STORE" in the menu (probe, shots, `home.md`) | Evergreen hero in live text: what (handcrafted kitchen and decor), who it is for, one CTA with a count, one proof line. Show a code only after the client confirms it is live (client question 3) |
| H-2 | High | No shipping, COD, returns, delivery or payment fact on the page; meta promises "COD Available, Free Shipping" (shots, `pages.json`) | Trust strip under the hero with verified wording: free shipping in India on prepaid orders · COD flat Rs 49 · return or replacement for damaged, wrong or different items, with reverse pickup · cards, UPI, net banking, COD |
| H-3 | High | Phone speed: LH 52, LCP 6.1 s, TBT 810 ms, 16.9 s main thread; pickrr.com 968 KB loads before anyone shops (LH) | Load the checkout widget on intent (bag open or BUY NOW), audit GTM tags, serve the hero at phone size with `fetchpriority=high`; target LH ≥ 85 |
| H-4 | High | WhatsApp chat iframe (300×80 px, z-index 999999999) fixed over the bottom-right of every page; on product and collection it blocks BUY NOW and Filter (measure) | Small icon above the sticky bar, or a WhatsApp line inside the bar; never overlap a buy control |
| H-5 | Medium | The brand story is 4.2 screens down with a blank image; karigars have names but no story; "Become a Retailer" renders as a ~450 px grey block (shots, probe) | Move the maker proof up, near the first ask; fix or remove broken blocks; karigar lines from the client only |
| H-6 | Medium | 9 top-level items and 221 menu links, with stale seasonal entries (`pages.json`, measure) | ≤ 7 items: category, art form, karigar, gifting; trim to live, stocked collections |
| H-7 | Medium | No OG image; 43 of 71 images without alt; hero slides output H2s before the H1; 3,965-word SEO essay with typos and superlatives (`pages.json`, raw HTML) | Add OG image; alt text from product names; one H1 that states the shop; a short, factual SEO block |
| H-8 | Medium | Lighthouse is served a different page (no viewport, no meta description) and an invisible 99,999 px image and analytics stubs sit in the HTML (LH, raw HTML) | Remove score tricks; confirm in Shopify Analytics that sessions and conversions still record; re-run Lighthouse |
| H-9 | Medium | Site-wide index clutter: 10 test pages that duplicate real pages, 62 near-empty PageFly pages, 140 empty collections (`pages.json`, `collections.json`) | Unpublish, or noindex and redirect to the live page |
| H-10 | Medium | Site-wide fact conflicts: artisans 100+ vs 120+, years 2012 vs "seven years", delivery 3–5 vs 7–10 days, return window 5 days vs 72 hours, three WhatsApp numbers (`missing.md`) | One source of truth per fact; until then show `[needs client input]` |
| H-11 | Low | 80 text elements under 14 px on the phone; category labels 10 px (measure) | 14 px minimum, 16 px body |
| H-12 | Low | Warli and Dhokra circles show the same photo (shots) | A real Dhokra product photo |
| H-13 | Low | Email form: no label, no consent line, hype reason (shots) | Honest reason (new pieces, maker stories) + consent line + visible success state |
| H-14 | Low | No sticky shop path in 7.8 phone screens (probe) | Slim "Shop" bar after the hero |
