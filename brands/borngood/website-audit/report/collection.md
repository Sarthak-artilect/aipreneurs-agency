# Collection audit: borngood.in `/collections/clothing-care-laundry-products` (Clothing Care)

Audited 2026-11-15. Read-only. Paths are relative to `clients/borngood/`. Phone = 390 x 844 px.
Site-wide issues S-1 to S-9 are written up in `audit/report/home.md` and apply here too.

| Evidence | File |
|---|---|
| Screenshots | `audit/before/collection-mobile.png`, `collection-desktop.png` |
| First phone screen with the 844 px line | `audit/report/evidence/collection-phone-first-screen.jpg` |
| Probe | `audit/cro-probe/collection-live.json` |
| Lighthouse | `audit/lighthouse/live-collection-mobile.json`, `live-collection-desktop.json` |
| Page text, tags, products | `source/content/collections__clothing-care-laundry-products.md`, `source/pages.json`, `source/collections.json`, `source/products.json` |

## 1. Purpose

| The page must | Today |
|---|---|
| Name the range and show how big it is | No H1, no count. The page's own name, "Clothing Care", appears only in the category strip |
| Show product in the first screen | A banner fills it. The first product photo starts at about 852 px |
| Help choose between six detergents | No compare, no filter, no sort |
| Let the visitor add a pack without leaving | Good: fragrance and pack-size pickers on the card |

Page order on a phone (5,160 px = 6.1 screens at the probe):

```
0     announcement bar
60    header
128   category strip
222   banner picture: "SHARK APPROVED LAUNDRY PRODUCTS!" (485 px tall, 57 % of the screen)
742   "laundry detergents" (H2)
822   first card: stars, then photo from 852      <- 844 px line
1244  first ADD TO CART
...   12 cards in 2 columns, sub-headings inside the grid
~3300 yellow block: "more about born good plant-based clothing care products"
~4400 footer
```

## 2. Content and voice

| Finding | Evidence | Verdict |
|---|---|---|
| The only headline is a picture: "SHARK APPROVED LAUNDRY PRODUCTS!" It names no show | Screenshot; alt text is "banner" (Lighthouse LCP node) | See S-4. Not a description of the range |
| No intro line. Sub-headings exist ("laundry detergents", "fabric conditioner", "wrinkle remover", "stain remover") | `source/pages.json` headings | A useful idea, badly placed |
| The helpful copy is at the bottom as five questions in one centred block: advantages, how effective, key ingredients, safe for kids and pets, how the stain remover works | `source/content/collections__clothing-care-laundry-products.md` | Good answers, wrong place and form |
| Product names are plain and say the job: "Colour Protect Liquid Detergent for Dark Clothes", "Anti Microbial Liquid Detergent for Activewear" | `source/collections.json` | Keep |
| No line tells the six detergents apart. The answer exists in the FAQ ("There are multiple detergents offered by Born Good. What is the difference?") | `source/content/pages__faqs.md` | Bring it onto this page |

## 3. Visual design

| Area | What is there | Verdict |
|---|---|---|
| Banner | Lifestyle photo with folded clothes and two packs; large type drawn into the image | Pleasant photo; too tall; the words belong in live text |
| Grid | 2 columns on phones, 4 on desktop. Sub-headings sit inside grid cells, so the card under each one drops lower than its neighbour | Ragged rows (`audit/before/collection-desktop.png`) |
| Gaps | Desktop rows 2 and 4 hold 2 cards and 2 blanks | Looks unfinished |
| Cards | Blue packshots on one scale, green "% Off" flag, "AS SEEN ON TV" badge on most | Packshots are strong; three badges compete on a small photo |
| Type | Lower-case spaced serif for card names; 11 px button label | Hard to scan and to read |
| Yellow block | Full-width yellow with centred black text, about 1,100 px tall on a phone | Heavy end to the page |

## 4. UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| First phone screen | No product photo, no price, no button. First price at 1,221 px, first Add to cart at 1,244 px (1.5 screens) | Probe: `phone.price.y`, `phone.buyCta.y`, `screensToBuy = 1.5` |
| Count | 12 cards for 10 products: "Born Good Fragrance Free Laundry Detergent" and "Colour Protect Liquid Detergent for Dark Clothes" appear twice | `source/content/collections__clothing-care-laundry-products.md`; `source/collections.json` |
| Sold-out card | "Concentrated Liquid Laundry Detergent" shows a disabled "SOLD OUT" button because its first pack is out. Two other packs are in stock: 1 L Refill ₹549 and 1 L x 2 Refills ₹1,098 | Screenshot; `source/products.json` variants |
| Pickers on cards | Fragrance and Pack Size dropdowns on the card: the visitor can add the pack they want without opening the product | Screenshot. Keep the idea |
| Price | Price, MRP and % off on every card. No per-litre price although each product has 2 to 5 pack sizes | Screenshot; the page holds an empty "Unit price / per" label |
| Proof | Stars and review count on 10 of 12 cards (438, 438, 99, 87, 120, 77, 72, 87, 78, 66); two show none | `source/content/...clothing-care...md` |
| Filters and sort | None | Screenshot |
| Help choosing | None | Screenshot |
| Trust | No shipping, delivery or returns line | Screenshot |
| Sticky bar | None | Probe: `phone.sticky = null` |
| Tap targets | 14 under 44 px; Add to cart is 143 x 35 px | Probe: `phone.smallTargets` |
| End of page | Yellow text block, then the footer. No next range, no closing CTA | Screenshot |
| Pop-up | None in 8 s | Probe |

## 5. Technical SEO

| Item | Status | Evidence |
|---|---|---|
| Title | "Clothing Care – BornGood": generic, 24 characters, no "laundry" or "plant-based" | `source/pages.json` |
| Meta description | Auto-cut from the bottom block: starts in lower case "more about born good…" and ends mid-word "…we used plant-" | `source/pages.json` |
| H1 | None | Probe: "no visible `<h1>`"; `pages.json` |
| Headings | Cart headings first; "Laundry Detergents" is the first content H2; an H4 breaks the order | `pages.json`; Lighthouse `heading-order` |
| OG image | The logo, over `http://` | `pages.json` |
| Canonical | Correct | `pages.json` |
| Alt text | 25 of 29 images have no or empty alt; banner alt is "banner" | `pages.json`; Lighthouse |
| Form labels | 13 dropdowns have no label | Lighthouse `select-name` |
| Structured data | Organization only: no breadcrumb, no item list | `pages.json` |
| Feed | The collection is empty in Shopify's JSON feed; a custom section fills the page | `source/missing.md`; `collections.json` `products_source: "page"` |
| Lighthouse SEO | 85 | `audit/lighthouse/live-summary.md` |

## 6. Performance (phone, Lighthouse 12.8.2, one run)

| Metric | Value | Good is |
|---|---|---|
| Performance score | **25** (desktop 82) | 85+ |
| Largest image appears (LCP) | **13.9 s** | under 2.5 s |
| Scripts block the page (TBT) | **1,380 ms** | under 200 ms |
| Layout shift (CLS) | **0.243** | under 0.1 |
| First paint / Speed index / Interactive | 2.2 s / 16.8 s / 42.3 s | |
| Weight and requests | 4.4 MB, 359 requests, 42 hosts | |

| Cause | Number | Lighthouse audit |
|---|---|---|
| The banner is the main image and it is lazy-loaded | Starts 3.6 s late, then takes 8.3 s to load | `largest-contentful-paint-element`, `lcp-lazy-loaded` (fail) |
| Scripts | 120 requests, 3,050 KB; about 1,085 KB unused | `network-requests`, `unused-javascript` |
| Third-party code | Blocks 1,400 ms: Shopflo 580 ms, Google tags 562 ms, Facebook 174 ms, Clarity 88 ms | `third-party-summary` |
| Page jumps | The product grid shifts as it loads (0.100 + 0.096 + 0.047); the offer bar adds 0.073 | `layout-shifts` |
| Images | Only 278 KB in 36 requests: images are not the weight problem here, scripts are | `network-requests` |
| Errors | `getCategoryData is not defined` (from `multi-pixels.com/js/script3.js`), `Cannot read properties of undefined (reading 'top')` three times, Tawk.to HTTP 400, a blocked shop.app frame | Probe `phone.errors`; Lighthouse `errors-in-console` |

## 7. Conversion baseline: 9 / 20

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 px | 0.5 | No H1 (probe). "laundry detergents" is live text at 742 px; nothing says for whom; no next step in the first screen |
| 2 | ★ | One primary action per screen | 0.5 | The first screen offers no action; below it each card has one solid button |
| 3 | | CTA in first screen, then sticky or repeated | 0 | First CTA at 1,244 px; no sticky bar; none in the last 1,100 px of content |
| 4 | | CTA wording states the outcome | 0.5 | "ADD TO CART" is clear; no price on it |
| 5 | ★ | Proof within one scroll of every ask | 1 | Stars and a real count above 10 of 12 buttons |
| 6 | | Objections answered where they arise | 0.5 | Pack and fragrance on the card; safety and ingredients only in the bottom block; no delivery or returns; no help choosing |
| 7 | | Price before the ask | 0.5 | Price and MRP above each button; no per-litre price |
| 8 | | Risk reversal near the action | 0 | None |
| 9 | ★ | Forms minimal and honest | 1 | No form on the page |
| 10 | | Contact paths real | 0.5 | Footer email and phone only |
| 11 | ★ | Nothing invented | 0.5 | Review counts are real. "SHARK APPROVED" and "AS SEEN ON TV" name no show and carry no link |
| 12 | | Navigation short | 0.5 | Same header as home: no search on phones, 45 menu links, 4 dead |
| 13 | | Cards sell | 0.5 | Photo, name, pickers, price, real count, quick add; no per-litre price, no differentiator, 35 px button, duplicates |
| 14 | | Product essentials in first phone screen | 1 | Awarded: not a product page |
| 15 | | Speed | 0 | Lighthouse mobile 25; LCP 13.9 s |
| 16 | | Thumb zone | 0 | 14 targets under 44 px; no sticky bar |
| 17 | | Findability | 0.5 | Sub-headings group the range; no sort or filter; search hidden on phones |
| 18 | | No dead ends | 0 | Disabled "SOLD OUT" while two packs are in stock; duplicate cards; page ends on a text block |
| 19 | ★ | Bag flow works and is measured | 1 | Judged from the page, not used: quick add on every card, cart drawer markup, Shopflo cart frame, analytics tags |
| 20 | | Funnel accessibility | 0 | Button text contrast 2.74 : 1; 13 unlabelled dropdowns; zoom disabled |
| | | **Total** | **9 / 20** | **★ failed: 1, 2, 11** |

### Must-have elements

| ID | Element | Status | Note |
|---|---|---|---|
| S1 to S10 | Shell | as on home | S7 sticky bar missing; S10 honest links missing; the rest partial; footer have |
| C1 | H1, count, one-line description | missing | No H1, no count, no intro |
| C2 | Filters and sort | missing | Sub-headings only |
| C3 | Product cards | partial | Strong base (pickers, real counts); no per-litre price, no differentiator, small button, duplicates |
| C4 | First card in the first phone screen | missing | First photo at about 852 px; first button at 1,244 px |
| C5 | Trust strip | missing | |
| C6 | Help choosing | missing | Six detergents, no compare |
| C7 | Bundles | missing | Not on this page. Twin refill packs exist as variants; combo collections exist elsewhere (`value-combo-packs`, 8 products) |
| C8 | Next step | missing | Ends on a text block |
| C9 | Recently viewed | missing | |

## 8. Issues

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| C-1 | Critical | **A banner owns the first phone screen** (★1). No H1, no count; the first product photo starts at about 852 px and the first Add to cart is 1.5 screens down. The banner is also the slowest thing on the page (13.9 s) | Probe; `audit/report/evidence/collection-phone-first-screen.jpg`; Lighthouse `lcp-lazy-loaded` | Compact header: H1 "Clothing care", "10 products", one line that names the category. First card inside 844 px. A short image band at most, loaded first |
| C-2 | High | **The grid is uneven and repeats itself.** Sub-headings sit inside grid cells; desktop rows have blanks; 2 products appear twice (12 cards, 10 products) | `audit/before/collection-desktop.png`; `source/content/...clothing-care...md` | One clean grid of 10. Group by job with chips or section rows that span the full width |
| C-3 | High | **A product in stock shows "SOLD OUT"** (item 18). The card opens on its first pack, which is out, and disables the button; two refill packs can be bought | Screenshot; `source/products.json` (`plant-based-concentrated-liquid-laundry-detergent`) | Open on the first pack in stock; grey the packs that are out; never a disabled button while a pack exists |
| C-4 | High | **No help choosing.** Six detergents (fragrance, fragrance free, anti microbial, colour protect, concentrated, tablets) plus conditioner, stain remover, wrinkle remover and whitener, with no compare, filter or sort | Screenshot; `source/content/pages__faqs.md` holds the differences | A "which one is mine?" row or compare table from the FAQ text: everyday, dark clothes, activewear, fragrance free, concentrated, tablets |
| C-5 | Medium | **Cards miss the value line.** No per-litre price though packs run 1 L to 5 L; 35 px button with 11 px text; 13 dropdowns without labels | Screenshot; probe; Lighthouse `select-name` | Per-litre price under the price, updated by the pack picker; 44 px button; labelled pickers |
| C-6 | Medium | **The page ends on a wall of text.** Five good answers in one centred yellow block, then the footer; no trust strip, no next range | Screenshot | Turn the block into a short FAQ; trust strip after row 2; end on the next range (Household cleaners) and a closing CTA |
| C-7 | Medium | **SEO.** Generic title, meta description cut mid-word, no H1, logo as OG image, Organization schema only, 25 of 29 images without alt | Section 5 | Written title and meta, one H1, breadcrumb and item list schema, alt from name and pack |
| C-8 | High | **The page's only headline is an unverified claim**: "SHARK APPROVED LAUNDRY PRODUCTS!" | Screenshot; S-4 | See S-4. The preview headline describes the range in the brand's own words |
