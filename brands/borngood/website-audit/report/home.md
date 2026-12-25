# Home audit: borngood.in `/`

Audited 2026-11-15. Read-only: screenshots, crawl, Lighthouse and the CRO probe. Nothing was added to a cart and no form was used.
Paths below are relative to `clients/borngood/`. Phone = 390 x 844 px. "px" = distance from the top of the page.

| Evidence | File |
|---|---|
| Phone and desktop screenshots | `audit/before/home-mobile.png`, `home-desktop.png` |
| First phone screen with the 844 px line drawn | `audit/report/evidence/home-phone-first-screen.jpg` |
| Probe (measured positions) | `audit/cro-probe/home-live.json` |
| Lighthouse | `audit/lighthouse/live-home-mobile.json`, `live-home-desktop.json` |
| Page text and tags | `source/content/home.md`, `source/pages.json` |

## 1. Purpose

| The page must | Today |
|---|---|
| Say what Born Good sells and for whom in 5 seconds | No headline. The H1 is the logo. The category shows only as small tile labels and one sub-line |
| Send the visitor to the right range | Good: an 8-tile category strip sits above the hero |
| Let a returning buyer re-order fast | Good: 22 cards with Add to cart in 3 rails |
| Earn trust for a brand the visitor may not know | Review counts on cards and 4 named testimonials. No shipping, returns or test facts |

Page order on a phone (`audit/before/home-mobile.png`, 4,595 px = 5.4 screens):

```
0     announcement bar (3 rotating offers)
60    header: menu, logo, account, bag
128   category strip (8 tiles, carousel)
222   hero: 3 rotating offer pictures          <- words are part of the picture
507   strip: Safe For Skin, Kid & Pet Friendly ...
590   best sellers (7 cards)                   <- 844 px line cuts the first product photo
1090  value packs (11 cards)
~1600 new launches (4 cards)
~2060 toxins out, goodness in (4 icons)
~2390 the good feedback (4 testimonials)
~3000 instagram
~3320 the good blog (6 posts)
~3780 also available at (marketplace logos)
~3900 footer
```

## 2. Content and voice

| Finding | Evidence | Verdict |
|---|---|---|
| The brand has a real voice: "have a clean day!", "toxins out, goodness in", "the good feedback", "the good blog" | `source/content/home.md` | Keep |
| The hero says only an offer: "Your faves, now in 2L refill packs. Buy any 3 Refills at ₹749!" The words are inside the image; the image alt is empty | Screenshot; Lighthouse `largest-contentful-paint-element` (`alt=""`) | Weak: no brand promise, unreadable to search and screen readers |
| The one sentence that names the category in live text is a sub-line: "Meet our most loved plant-based cleaners" (about 615 px) | Screenshot | Too small to carry the page |
| The strongest facts are missing from home: USDA Certified BioBased 72 %, tested at Bureau Veritas, 40 ml per load against 60 ml, plastic neutral with The Disposal Company | `source/content/pages__about.md`, `pages__faqs.md`, `products__fragrance-detergents.md` | Missed story |
| "toxins out, goodness in" is 4 icons with one word each (Plastic Neutral, Zero Toxins, Eco-Friendly, Hypoallergenic), no sentence, no link | Screenshot | Claimed, not shown |
| Card names carry the variant: "fragrance liquid laundry detergent-japanese cypress / 1 l bottle" (4 lines on a phone) | Screenshot | Reads like a database field |
| Testimonials are long, named and specific (Rukaiya Kanchwala, Gayatri Tampi, Nanditha Gopal, Arpitha Shetty) | `source/content/home.md` | Keep, shorten on screen |
| No founder, no story, no FAQ on the page | `source/content/home.md` | Missing |

## 3. Visual design

| Area | What is there | Verdict |
|---|---|---|
| Colour | Brand green `#00b189`, mint bar `#36b192`, pastel photo backgrounds (blue, pink, yellow, lilac), a pink testimonial band | Bright and friendly. Keep the palette |
| Type | Playfair Display Bold in lower case for headings, Barlow for text (`source/current-tokens.json`) | Distinct. Card names in spaced serif are hard to scan |
| Product photos | Consistent packshots, one scale, flat colour grounds; the pack is the hero | Strongest asset on the site. Keep |
| Hierarchy | Four bars stack before the hero (offer bar, header, category strip, hero) and three rails look identical | Flat: nothing leads |
| Hero | 285 px tall on a phone, 3 slides, small "SHOP NOW" drawn into the art (about 20 px tall) | Small and busy for a first impression |
| Whitespace | Rails are tight; then long empty runs around Instagram and blog | Uneven rhythm |
| Brand tier | Value-led look: "37% off" flags, offer bars, struck prices on all 22 cards | Fits the price (₹199 a litre) but hides the lab-tested, certified side |
| "AS SEEN ON TV" badge | On the hero and on most product photos | See S-4 |

## 4. UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| First phone screen | No headline, no price, no button a visitor can tap to buy. The first live button is "ADD TO CART" at 992 px (1.2 screens) | Probe: `phone.buyCta.y = 992`, `inFirstScreen.anyCta = false` |
| Navigation | The menu holds 45 links (58 in the whole header, counting the category strip and utility links); phone header has menu, account and bag but no search icon; search shows in the desktop header only | `source/navigation.json`; screenshots |
| Dead ends in the menu | 4 menu items point at 3 dead product URLs; "Hand Wash" opens a page with no products; item 2 "Trial Pack (Set of 4)" is sold out | See S-1 |
| Category strip | 8 tiles with product thumbnails, on every page | Good. Arrows are 15 x 15 px (probe) |
| Cards | Stars and review count, photo, name, price, MRP, % off, Add to cart. No per-litre price, no pack choice, button 143 x 35 px with 11 px text | Screenshot; probe `smallTargets`; Lighthouse `color-contrast` |
| Repetition | The fragrance detergent fills cards 1 and 2 and appears 5 times across the rails; "438 reviews" shows on 8 cards, including the fabric conditioner (the count is shared across grouped products) | `source/content/home.md` |
| Rails | 3 carousels, no "Shop all" link on any | Screenshot |
| Sticky buy bar | None | Probe: `phone.sticky = null` |
| Pop-up | None in the first 8 s | Probe: `phone.overlay = null`. Keep it that way |
| Trust | Strip under the hero lists 5 adjectives (Cruelty free, Plant-powered, Eco-Friendly, Safe For Skin, Kid & Pet Friendly). Shipping, delivery time and returns are not on the page | `source/content/home.md` |
| Urgency and offers | 3 offers rotate in the bar and a 4th sits in the hero; they do not agree | See S-3 |
| End of page | Last section before the footer is "also available at" (Amazon, Flipkart, Blinkit, Instamart logos). No closing CTA, no FAQ, no sign-up | Screenshot; Lighthouse `image-alt` file names |
| Buying gap | After the last rail (ends at about 2,020 px) there is no way to buy for the remaining 3 screens (about 2,575 px) | Screenshot |
| Contact | care@borngood.in and +91 7539987773 in the footer. Tawk.to chat loads but its session call returns HTTP 400 and no chat bubble shows in the screenshots | `source/content/home.md`; Lighthouse `errors-in-console` |

## 5. Technical SEO

| Item | Status | Evidence |
|---|---|---|
| Title | "Eco Friendly, Natural Home Cleaning Products \| All Purpose Cleaners – BornGood". Specific, but has a line break and writes the brand as one word | `source/pages.json` |
| Meta description | Present, specific (lab-tested, USDA certified, plant-based) | `source/pages.json` |
| H1 | None with text: the H1 wraps the logo | Probe: "the `<h1>` at 71 px has no text"; `pages.json` `h1: []` |
| Heading order | Cart drawer headings ("Your cart is empty", "Shopping Cart 0", "Subtotal") come first as H2; category tiles are H3 before any H2 | `pages.json`; Lighthouse `heading-order` |
| OG image | The logo, over `http://` | `pages.json` `og_image` |
| Canonical | Correct | `pages.json` |
| Alt text | 91 of 99 images have no or empty alt; 20 have no alt attribute at all | `pages.json`; Lighthouse `image-alt` |
| Link names | 36 links have no readable name (banner and card image links) | Lighthouse `link-name` |
| Structured data | Organization, WebSite | `pages.json` |
| Doctype | XHTML Transitional; the browser runs in quirks mode | Lighthouse `doctype` |
| Crawlable links | Account link is `javascript:void(0)` | Lighthouse `crawlable-anchors` |
| Lighthouse SEO | 85 | `audit/lighthouse/live-summary.md` |

## 6. Performance (phone, Lighthouse 12.8.2, one run)

| Metric | Value | Good is |
|---|---|---|
| Performance score | **16** (desktop 74) | 85+ |
| Largest image appears (LCP) | **6.9 s** | under 2.5 s |
| Scripts block the page (TBT) | **2,640 ms** | under 200 ms |
| Layout shift (CLS) | **0.312** | under 0.1 |
| First paint / Speed index / Interactive | 3.6 s / 15.0 s / 37.9 s | |
| Weight and requests | 5.6 MB, 402 requests, 42 hosts | |

| Cause | Number | Lighthouse audit |
|---|---|---|
| Scripts | 121 requests, 3,050 KB; about 997 KB unused | `network-requests`, `unused-javascript` |
| Third-party code | Blocks 2,820 ms: Shopflo checkout 1,520 ms, Google tags 891 ms, Facebook 273 ms, Clarity 116 ms | `third-party-summary` |
| Checkout code on a page with no checkout | checkout.shopflo.co: 43 requests, about 1,030 KB | `network-requests` |
| Hero image waits | LCP image starts loading 3.06 s late and renders 1.64 s after it arrives; attribute is `loading="lazy1"` | `largest-contentful-paint-element` |
| Page jumps | 0.265 of the shift is the best-sellers block moving when the carousel starts; 0.073 is the offer bar | `layout-shifts` |
| Images | 98 requests, 1,518 KB; a 191 KB GIF banner; 402 KB of off-screen images loaded early | `total-byte-weight`, `offscreen-images` |
| Page size | 3,464 DOM elements, 20 long tasks | `dom-size`, `long-tasks` |
| Errors | `Cannot read properties of undefined (reading 'top')` twice and `m.processData is not a function` on load; Tawk.to HTTP 400 | Probe `phone.errors`; `errors-in-console` |

## 7. Conversion baseline: 9 / 20

Scored on `engine/templates/CRO-CHECKLIST.md`. 1 = met, 0.5 = partly, 0 = not met. Ship bar is 17 with every ★ at 1.

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 px | 0.5 | Category is in live text only as tile labels and a sub-line; H1 is the logo (probe); the hero's words and its "SHOP NOW" are a picture |
| 2 | ★ | One primary action per screen | 0.5 | First screen has no solid button at all; rails then show identical Add to cart buttons |
| 3 | | CTA in first screen, then sticky or repeated | 0 | First CTA at 992 px; no sticky bar (probe); none for the last 3 screens |
| 4 | | CTA wording states the outcome | 0.5 | "ADD TO CART" is clear; no price on the button; no "Shop all N" |
| 5 | ★ | Proof within one scroll of every ask | 1 | Stars and a real review count sit above each Add to cart; 4 named testimonials |
| 6 | | Objections answered where they arise | 0.5 | Safety is claimed by icons; delivery, shipping fee and returns are not on the page |
| 7 | | Price before the ask | 0.5 | Price, MRP and % off above every button; no per-litre price though packs run from 500 ml to 5 L |
| 8 | | Risk reversal near the action | 0 | No policy line anywhere on the page |
| 9 | ★ | Forms minimal and honest | 1 | No form on the page (and so no sign-up: see H10) |
| 10 | | Contact paths real | 0.5 | Email and phone in the footer only; no WhatsApp; chat call fails |
| 11 | ★ | Nothing invented | 0.5 | Reviews are real (Judge.me). "AS SEEN ON TV" names no show and has no link; "5L cans from just Rs. 549" matches no product in `source/products.json` |
| 12 | | Navigation short | 0.5 | Account and bag present; no search on the phone header; 45 menu links, 4 dead |
| 13 | | Cards sell | 0.5 | Photo, price, real count, quick add; no per-litre price, no differentiator, variant jammed into the name, 35 px button |
| 14 | | Product essentials in first phone screen | 1 | Awarded: not a product page |
| 15 | | Speed | 0 | Lighthouse mobile 16; LCP 6.9 s |
| 16 | | Thumb zone | 0 | 40 tap targets under 44 px (probe); arrows 15 x 15; no sticky bar |
| 17 | | Findability | 0.5 | Category strip is a good shop-by-type entry; search is hidden on phones; one tile leads to an empty page |
| 18 | | No dead ends | 0 | Ends on marketplace logos; 3 dead menu URLs; empty Hand Wash page |
| 19 | ★ | Bag flow works and is measured | 1 | Judged from the page, not used: bag icon, cart drawer markup with subtotal and Check out, Shopflo cart frame; GA4, Google Ads, GTM, Meta and Clarity tags load |
| 20 | | Funnel accessibility | 0 | Add to cart text contrast 2.74 : 1; pinch-zoom disabled; 36 unnamed links (Lighthouse `color-contrast`, `meta-viewport`, `link-name`) |
| | | **Total** | **9 / 20** | **★ failed: 1, 2, 11** |

### Must-have elements (`library/conversion/PAGE-ESSENTIALS.md`)

| ID | Element | Status | Note |
|---|---|---|---|
| S1 | Announcement bar | partial | 3 rotating offers; no shipping or returns promise; offers conflict |
| S2 | Header: search, account, bag | partial | No search icon on phones; 45 menu links |
| S3 | Bag drawer | partial | Present in the page (not used); no policy line in its text |
| S4 | Search | partial | Desktop header only; in the drawer on phones |
| S5 | Contact path | partial | Email and phone in the footer; no WhatsApp |
| S6 | Footer | have | Policies, contact, social, 9 payment marks |
| S7 | Sticky phone bar | missing | Probe |
| S8 | Page title and description | partial | Good title and meta; no H1; logo as OG image |
| S9 | Events | partial | Analytics tags load; no `data-track` (preview convention) |
| S10 | Honest links | missing | 3 dead URLs, 1 empty page |
| H1 | Hero | partial | Product world shown; no live headline, no real CTA, no proof line |
| H2 | Trust strip under the hero | partial | A strip exists; it lists adjectives, not shipping, dispatch, returns or payment |
| H3 | Shop by category | partial | 8 tiles, no counts; one leads nowhere |
| H4 | Product rail with quick add | partial | 3 rails with quick add; no "Shop all N" |
| H5 | What makes it different | partial | 4 icons, no evidence |
| H6 | Proof block | have | 4 named testimonials with photos; counts on cards |
| H7 | Offers that exist | partial | Shown, but four offers that disagree |
| H8 | Founder or story | missing | No founder is named anywhere in `source/` |
| H9 | FAQ | missing | Lives on `/pages/faqs` only |
| H10 | Email or WhatsApp capture | missing | |
| H11 | Closing CTA | missing | Page ends on marketplace logos |

## 8. Issues

### Site-wide (seen on all three pages; cited as S-n from the other reports)

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| S-1 | Critical | **Dead ends in the main menu.** 4 items point at 3 product URLs that are not in the 55-product feed: "Glass & multi-purpose cleaner", "Concentrated Glass & Surface Cleaner", "Concentrated Tap & Shower Cleaner", "Concentrated Toilet Bowl Cleaner". "Hand Wash" (2 menu items and a tile on every page) opens a page with a banner, two headings and no products. "Trial Pack (Set of 4)", menu item 2, and "Concentrated Floor Cleaner" are sold out. In the Concentrate Cleaners submenu 1 link of 5 leads to something buyable | `source/navigation.json` against `source/products.json`; HTTP 404 logged in `source/missing.md` (not re-requested by this audit); `audit/report/evidence/hand-wash-mobile.jpg`; `pages.json` (13 words, 0 CTAs) | Rebuild the menu from the live catalogue: 7 items at most, by room or job. Remove dead and sold-out links. Point Hand Wash at the in-stock hand wash until the foaming range is live. Redirect the 3 dead URLs |
| S-2 | Critical | **Slow on a phone.** Lighthouse mobile 16 / 25 / 46 (home / collection / product); LCP 6.9 / 13.9 / 3.9 s; scripts block 2.6 / 1.4 / 2.6 s; 359 to 557 requests, 4.4 to 5.6 MB, 42 to 44 hosts | `audit/lighthouse/live-summary.md`; audits in section 6 | Preview: no third-party code in the path, hero image preloaded with fixed size, target 85+. Live store: load the checkout SDK on intent, one tag container, chat on click, fix the lazy attribute on the main image, reserve carousel height |
| S-3 | High | **Offers disagree.** Bar: "Buy Any 3 for ₹499. Use Code: GET499", "5L cans from just Rs. 549/- No coupon code needed.", "Above ₹999: Get a freebie worth ₹199". Hero: "Buy any 3 Refills at ₹749!". Live collections: "Buy 3 for ₹699" (21 products), "Freebies Above 799" (13), "Buy 1 Get 1 Free" (12). Offer pages for 499, 619 and 749 all load. No 5 L can costs ₹549: the cheapest is ₹499, the next ₹569 | `source/content/home.md`; screenshot; `source/collections.json`; `source/pages.json`; `source/products.json` | One offer ladder, said once, each line true against the catalogue. Retire stale offer pages. Client confirms which are live |
| S-4 | High | **"AS SEEN ON TV" and "SHARK APPROVED" name no source.** The badge is on the hero and most product photos; the Clothing Care banner reads "SHARK APPROVED LAUNDRY PRODUCTS!". No page text names the show, the episode or a link ("shark" appears nowhere in `source/content/`) | Screenshots; search of `source/` | Ask the client for the show, date and link, and what "approved" refers to. Show it as a dated, linked line or drop it. The preview adds no wording of its own |
| S-5 | High | **The brand green fails contrast as text and as a button.** White on `#00b189` is 2.74 : 1 (Add to cart, 11 px on cards); white on `#36b192` is 2.67 : 1 (offer bar); green price on white 2.74 : 1. Pinch-zoom is switched off (`user-scalable=no`, declared 3 times) | Lighthouse `color-contrast` (46 / 49 / 28 elements), `meta-viewport` | Keep the green as a surface. Put dark text on it, or use a darker green for text and buttons (4.5 : 1 or more). Allow zoom |
| S-6 | High | **Nothing follows the phone visitor.** No sticky bar on any page; 40 / 14 / 15 tap targets under 44 px; carousel arrows 15 x 15 px; card buttons 143 x 35 px | Probe: `phone.sticky`, `phone.smallTargets` in all three files | Sticky phone bar from the moment the first CTA leaves; 44 px minimum |
| S-7 | Medium | **Trust facts live only on policy pages, and two of them conflict.** Free shipping above Rs. 299 and COD exist (FAQ) but show on no selling page. Delivery is "5-7 working days" in the shipping policy and "3-5 working days" in the FAQ. Both still carry pandemic text. Two support emails are in use (care@, support@) | `source/content/pages__faqs.md`, `policies__shipping-policy.md`, `policies__refund-policy.md` | A trust strip with verified lines on every selling page. Client settles the delivery time and the email; pandemic text goes |
| S-8 | Medium | **SEO base.** XHTML doctype (quirks mode); no H1 on home or on any of the 33 collection pages; 37 of 94 pages have no meta description; 62 of 94 use the logo as OG image; all 443 product images have no alt; test pages sit in the sitemap (`/pages/test`, `/pages/home-copy`, `/pages/de`, `/pages/oc`, `/pages/c2p`, `/pages/quinnapi`) | `source/pages.json`, `source/products.json`, `source/missing.md`; Lighthouse `doctype` | HTML5 doctype, one H1 per page, written meta per template, product image as OG image, alt text from the product name and pack, remove test pages |
| S-9 | Low | **Script errors on every load**, and a font named "Aquino Demo" is in use | Probe `phone.errors`; Lighthouse `errors-in-console`; `source/current-tokens.json` | Remove the failing pixel script; confirm the font licence |

### Home

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| H-1 | Critical | **The first phone screen has no headline and no real button** (★1, ★2). The H1 is the logo; the hero's words and "SHOP NOW" are a picture; the first live button is at 992 px | Probe; `audit/report/evidence/home-phone-first-screen.jpg` | Hero with the category and audience in live text, one solid CTA with a count ("Shop all 54"), one proof line from `/pages/reviews` ("Based on 2976 reviews") |
| H-2 | High | **Rotating offer hero.** 3 slides change the message while it is read, delay the main image (6.9 s) and shift the page (0.265) | Lighthouse `largest-contentful-paint-element`, `layout-shifts` | One static hero; offers move to the bar and one offers block |
| H-3 | High | **No trust facts and no closing step.** The strip under the hero is 5 adjectives; no shipping, dispatch or returns line; the page ends by pointing to Amazon, Flipkart, Blinkit and Instamart; no FAQ, no sign-up, no story | Screenshot; `source/content/home.md` | Trust strip with verified facts (S-7); FAQ of 4 to 6 real questions; capture; a closing CTA. Keep the marketplace logos as proof, above the close |
| H-4 | High | **Cards do half the job.** Variant inside the name, no per-litre price, 35 px button, the same product 5 times, no "Shop all" on any rail | Screenshot; `source/content/home.md`; probe | One store card: name, pack line, price with per-litre price, real count, quick add at 44 px. One rail per job, each ending in "Shop all N" |
| H-5 | Medium | **Differentiators are claimed, not shown.** 4 icons; the evidence (USDA 72 %, Bureau Veritas, 40 ml a load, plastic neutral) is on other pages. "Hypoallergenic" has no test behind it in `source/` | `source/content/pages__about.md`, `pages__faqs.md` | A "what makes it different" block that shows the numbers with their source. Ask the client what backs "Hypoallergenic" |
| H-6 | Medium | **SEO.** No H1; logo as OG image; 91 of 99 images without alt; 36 unnamed links | Section 5 | See S-8 |
| H-7 | Low | Instagram and blog rails add about 800 px with no path to a product | Screenshot | Shorter rails, each with a product link, below the proof |
