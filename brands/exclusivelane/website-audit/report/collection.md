# Collection `/collections/spice-boxes`: live-site audit

Audited 2026-11-21. Evidence keys:
- **shots** = `audit/before/collection-mobile.png` (390 px, 2x) and `collection-desktop.png`
- **probe** = `audit/cro-probe/collection-live.json` (read-only)
- **measure** = extra read-only position and tap-target check on 21 Nov (elementFromPoint at three points per control; no clicks)
- **LH** = `audit/lighthouse/live-collection-mobile.json` / `-desktop.json`
- **src** = `source/content/collections__spice-boxes.md`, `source/products.json`, `source/collections.json`, `source/pages.json`

## Purpose

| Job of this page | What the visitor needs to do |
|---|---|
| Show the whole spice-box (masala dabba) range: 20 boxes, ₹999 to ₹3,499, all in stock | Compare boxes by material, number of compartments, size and price, and add the right one, often as a gift |
| Catch Google searches for "wooden spice box", "masala dabba" | Land, trust and buy without bouncing back |

## Content and voice

| Finding | Evidence |
|---|---|
| H1 "Spice Boxes" (148 px) + one line: "Add rich vibes of traditional flavours to your cooking space and make your spice storage organize... Read More" (cut mid-word on the phone), then "20 products". Clear enough. | probe, shots |
| The range is genuinely rich and the page hides it: sheesham, mango, teak, acacia, beech, brass, stainless steel; 6, 7, 9 and 12 compartments; 40 ml to 130 ml; hand-carved, hand-etched, pyrography, hand-enamelled. None of this is summarised; it lives inside long product names. | `products.json` (20 spice boxes) |
| The SEO block under the grid is generic keyword copy: "ADD SPICE TO YOUR KITCHEN ACCESSORIES…", "at a steal-worthy price", "wood masala Dabba online", and a wooden-box care answer that says "the best way to clean a spice box brass is by wiping it with the help of a dry clean cloth". The one useful care fact (wipe with a dry cloth, wood shine is natural oil) is buried in it. | src |
| Title and meta promise "Up to 30% Off" / "Save upto 30%"; the cards show **36 % to 55 % off**. | `pages.json`, `products.json` |

## Visual design

| Finding | Evidence |
|---|---|
| Two-column grid on phone, three on desktop, warm product photography: the best-seller (sheesham box, glass lid, nine spices) photographs beautifully. | shots |
| Mixed card imagery: styled table shots beside a graphic card ("Comes in a Premium Box") and photos with an in-image "ExclusiveLane LUXURY" stamp. The grid reads as three catalogues. | shots `collection-desktop` row 1–2, `collection-mobile` |
| Names wrap to 4–5 lines and are cut with "…" on the phone ("…Sheesham Wood (7…"), so the spec that matters (compartments, ml) is the part that disappears. | shots `collection-mobile` screens 2–3 |
| 77 text elements under 14 px on the phone (breadcrumb 12 px, card names 13 px, MRP 13 px). | measure `smallText` |

## UX and conversion

| Finding | Evidence |
|---|---|
| **The phone's Filter button sits under the WhatsApp chat window.** The bottom bar (sort + Filter) is fixed at 795–854 px (10 px of it below the screen); the chat iframe covers 80–380 × 754–834. A tap at the centre and both edges of Filter (321, 795, 44×47) lands on the chat; the sort control's right edge too. | measure (`IFRAME#kiwi-big-iframe-wrapper` on all three points), shots |
| First product card in the first phone screen: image at 300 px, rating 519 px, price 565 px, "+ Add to cart" visible at about 664–706 px. Good. (The probe found no CTA because the button element itself measures 0 px tall; the visible box is its wrapper.) | probe (`price.y 565`), measure, shots |
| Sort has 9 options incl. "Best selling" and price; filters: Product type, Materials (Brass 3, Mango Wood 1, Sheesham Wood 11, Stainless Steel 1, Teak Wood 1), Art Type, Price. Material counts add to 17 of 20 (acacia and beech boxes are not tagged); no filter by compartments or size. | src, shots `collection-desktop` sidebar |
| Ratings are real but thin: 7 of 20 boxes have reviews (67, 38, 32, 3, 2, 1, 1); 13 show none. "Best Seller" badges sit on boxes with 2 and 3 reviews, not on the 67-review box. | src, shots |
| No trust facts on the page (shipping, COD, returns, delivery time). No help choosing. | shots |
| The page ends on the SEO block, an empty "Recently viewed" heading, the email form and the footer: no link to sibling shelves (Kitchen Storage, Jars & Containers, Oil Bottles). | shots `collection-mobile` last screens, measure (`Recently viewed` y 4,875) |
| Four solid cyan "+ Add to cart" buttons per phone screen, none showing a price. | shots |

## Technical SEO

| Item | Status | Evidence |
|---|---|---|
| Title | "Wooden Spice Boxes - Up to 30% Off At Latest Masala Box Online – ExclusiveLane": discount number is wrong and will go stale; "Latest" is filler | `pages.json` |
| Meta description | "…Save upto 30% on the best stylist wooden spice box…": typo ("stylist"), stale discount | `pages.json`, raw HTML |
| OG image | `http://exclusivelane.com/cdn/shop/collections/1.jpg` (http, generic file name) | `pages.json` |
| Canonical | Correct | raw HTML |
| Headings | One H1; two H2s in shouty caps; FAQ as H3s | `pages.json` |
| Alt text | 38 of 40 images without alt; all 170 spice-box product images have empty alt in the catalogue | `pages.json`, `products.json` |
| Structured data | CollectionPage, ItemList, BreadcrumbList, FAQPage (3 Q&As): good base | raw HTML |
| A11y-SEO | LH `select-name` (sort select unlabeled), `link-text` ("MORE"), `image-alt` | LH |
| Lighthouse artefact | Same as home: LH reports no viewport and no meta description while the phone HTML has both | LH `viewport`, raw HTML |

## Performance (Lighthouse 12.8.2, one run)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | **60** | 76 |
| LCP | **19.6 s** (first card image; it carries a `lazyload` class, so the first row waits for the lazy loader) | 5.0 s |
| TBT | 380 ms | 20 ms |
| CLS | 0.05 | 0.004 |
| Weight / requests | 3.6 MB / 147 | 4.2 MB / 149 |
| Third parties | pickrr.com 967 KB · GTM 511 KB (292 ms) · Facebook 215 KB (215 ms) · Shopify 102 KB · Shiprocket 70 KB · Clarity 29 KB | |
| Savings LH lists | Image sizing 739 KiB · offscreen images 350 KiB · unused JS 412 KiB · render-blocking 850 ms | |

Caveat from `live-summary.md`: every run timed out once; read 19.6 s as "very slow", not exact.

## Conversion baseline

**CRO score: 10 / 20.** ★ items below 1: **2, 5, 9, 11, 19.**

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 | 1 | H1 "Spice Boxes" at 148 px, description line, "20 products", first cards at 300 px (audience not named) |
| 2 | ★ | One primary action per screen | 0.5 | Four equal solid "+ Add to cart" per phone screen + green chat bubble |
| 3 | | CTA in first screen, then sticky | 0.5 | First card's Add to cart in screen 1 (shots); the fixed bottom bar is sort/filter, not a buy path |
| 4 | | CTA wording states the outcome | 0.5 | "+ Add to cart" without price |
| 5 | ★ | Proof within one scroll of every ask | 0.5 | Real stars + counts on 7 cards; 13 cards have none; no policy line |
| 6 | | Objections answered where they arise | 0.5 | Material and size inside names; care only in the SEO FAQ; no delivery or returns |
| 7 | | Price before the ask | 1 | Price above every button |
| 8 | | Risk reversal near the action | 0 | None |
| 9 | ★ | Forms minimal and honest | 0.5 | Footer email form: no label, no consent line |
| 10 | | Contact paths real | 0.5 | WhatsApp text and widget, footer phone; widget blocks Filter; no email |
| 11 | ★ | Nothing invented | 0.5 | "Up to 30% Off" contradicts 36–55 % on cards; "Best Seller" badges not tied to the review data shown |
| 12 | | Navigation short | 0.5 | 9 top items, 222 menu links (`pages.json`) |
| 13 | | Cards sell | 0.5 | Image, name, real rating, price, quick add; spec cut off, mixed imagery |
| 14 | | Product essentials (n/a) | 1 | Not a product page |
| 15 | | Speed | 0 | LH mobile 60, LCP 19.6 s |
| 16 | | Thumb zone | 0 | 9 targets under 44 px (probe); Filter covered by the chat iframe (measure) |
| 17 | | Findability | 0.5 | Sort and filters exist; on the phone Filter cannot be tapped; materials incomplete |
| 18 | | No dead ends | 0.5 | Ends on SEO text and an empty "Recently viewed" |
| 19 | ★ | Bag flow works and is measured | 0.5 | Cart drawer in the HTML (see home); not exercised; no `data-track` |
| 20 | | Funnel accessibility | 0.5 | LH a11y 85; `select-name`, `image-alt`, `link-name`, `frame-title` fail |

### Must-have elements

| ID | Element | Live | Note |
|---|---|---|---|
| C1 | H1, count, one-line description | have | "Spice Boxes", "20 products", description cut at "organize..." on phone |
| C2 | Filters and sort | partial | Real filters with counts, but Filter blocked on phone; no clear-all visible; materials miss 3 boxes; no compartment filter |
| C3 | Product cards | partial | Rating, price, compare-at, quick add; no spec line, no second image visible in shots, mixed imagery |
| C4 | First card in the first phone screen | have | Card at 300 px, button about 664 px |
| C5 | Trust strip | missing | — |
| C6 | Help choosing | missing | 20 boxes across 7 materials and 6–12 compartments, no chooser |
| C7 | Bundles | missing | None on the live site (no source for a combo) |
| C8 | Next step | missing | Page ends on SEO text and footer |
| C9 | Recently viewed | partial | Heading present, empty on first visit |

## Issues

| ID | Severity | Problem (evidence) | Fix |
|---|---|---|---|
| C-1 | Critical | On a phone the Filter button is under the WhatsApp chat iframe: taps land on the chat (measure: all three points) | Keep the bottom 120 px clear of the chat; move WhatsApp into the header or a small icon above the bar |
| C-2 | High | First product photo painted at 19.6 s on a throttled phone; first row is lazy-loaded (LH LCP element class `lazyload`) | Eager-load and prioritise the first 2–4 card images; size them at 2× the card |
| C-3 | High | Title and meta promise "Up to 30% Off"; cards show 36–55 % (`pages.json`, `products.json`) | Evergreen title, e.g. "Wooden & Brass Spice Boxes (Masala Dabba), Handcrafted \| ExclusiveLane"; no discount numbers in titles |
| C-4 | High | No shipping, COD, returns or delivery fact near the grid (shots) | Trust strip under the filters with the verified lines (see `home.md` H-2) |
| C-5 | Medium | No help choosing across materials, 6–12 compartments and 40–130 ml; material filter covers 17 of 20 (src) | "Which box is mine?" chips (wood / brass & steel / 7 / 9 / 12 compartments / under ₹1,500) built from `products.json`; tag acacia and beech |
| C-6 | Medium | Card names cut before the spec; in-image "LUXURY" stamps and a graphic card beside styled photos; "Best Seller" on 2- and 3-review boxes (shots) | One photo style per grid; a spec line under the name ("9 compartments · sheesham · glass lid"); badges only from a stated rule |
| C-7 | Medium | Dead end: SEO text, empty "Recently viewed", footer (shots) | Next-shelf links (Kitchen Storage, Jars & Containers) and a closing CTA |
| C-8 | Medium | Generic SEO copy and FAQ ("spice box brass" in a wood-care answer); 38 of 40 images without alt; http OG image (src, `pages.json`) | Short factual intro and 3–4 real FAQs (what fits in, how to clean wood vs brass, gift box); alt text from product names |
| C-9 | Low | Four solid buttons per phone screen, no price on the button (shots) | Lighter quick-add (icon or outline) with the card as the main tap |
| C-10 | Low | Sort select has no label; 9 small targets; 77 text elements under 14 px (LH, probe, measure) | Label the select; 44 px targets; 14 px minimum |
