# Conversion patterns: how a revamp sells

A revamp is pitched as **a store that converts**, not only as a beautiful concept. This file holds the conversion rules that owner review confirmed on two brands. The art director designs to it, the builder builds to it, the CRO reviewer scores against `engine/templates/CRO-CHECKLIST.md`, and `PAGE-ESSENTIALS.md` lists what each page must carry.

## 1. Why this layer exists

| Brand | Before the CRO pass | After | What the owner said |
|---|---|---|---|
| Only What's Needed | Design 32/40, Lighthouse 90+, CRO 14 / 14.5 / 14.5 | CRO 20 / 19 / 18, design 35 / 33 / 33 | V1 was "5/10": the proof story landed, the store did not |
| Kritika Khurana Jewels | A concept with 3 pages and a toast for a bag | CRO 19 / 18 / 18.5, 39 working pages | Asked for a CRO-optimised, high-converting store that can be pitched as a business |

The design rubric and Lighthouse measure craft. They do not measure the buying path. Both brands needed a second pass to fix that, so the engine now does it in the first.

## 2. Conversion-friendly UI/UX: the rules

| # | Rule | What went wrong without it | Build it like this |
|---|---|---|---|
| 1 | **The buying path is in the first phone screen** | Product page: price at 849 px and the button at 1,417 px on an 844 px screen. Home: no "Shop all" until 13,500 px | Product: name, rating, price, picker, quantity, Add to bag and the policy line inside 844 px (gallery about half the screen, thumbs as dots). Collection: the first card enters the first screen. Home: category in live text, one CTA with a price or a count |
| 2 | **The bag works** | A toast and a badge read as a demo, not a store | Every add opens the drawer (`lib/bag.js` in the starter): line items, quantity, subtotal, remove, the policy line, Checkout toast |
| 3 | **A sticky bar follows the phone visitor** | Long stretches with no way to buy | Slim "Shop" bar on home and collection after the hero; split "Add to bag · price / Buy now" bar on the product page from the moment the gallery leaves (`lib/sticky-bar.js`) |
| 4 | **Trust sits next to every ask** | Policy lines lived in one band 11,000 px down | A trust strip under the home hero, under the collection filters and under the product button; verbatim policy facts only |
| 5 | **Cards are store cards** | Nine objects per card, no quick add, mixed image scales | One card component: image on one baseline, second image on hover, name, variant line, price, real rating, quick add in the corner; the whole card is tappable |
| 6 | **Pickers never dead-end** | "Isolate · 1 kg" disabled the button although the 500 g pack existed | Auto-select the nearest pack that exists; grey impossible options before the tap |
| 7 | **Help the visitor choose** | Four product types and no way to compare them | "Which one is mine?" tiles on home, a compare table on the collection, deep links into filters |
| 8 | **No draft furniture** | 34 dashed placeholder boxes made the page read as unfinished | At most one short placeholder line per component above the footer; all open questions in one footer block |
| 9 | **Big, bright and legible** | A small pale hero scored well and still read as 5/10 | Product large enough to read its label, display type at scale, the brand's colour used as a surface. Compare with the live page by eye |
| 10 | **Motion never blocks the sale** | A moment that delays the price or hides the button | Signature moments run beside the buying path, never on top of it. Bars and counters write to the DOM only when state changes |
| 11 | **Every ask is measured** | No way to say what the redesign changed | `data-track` on every CTA, form and WhatsApp link (`lib/track.js` pushes to `dataLayer`); names in `design/MEASUREMENT.md` |
| 12 | **The preview never drops the visitor on the old site** | A card link opened the live store mid-demo | Unbuilt links are marked and show a toast; build generic product pages from `products.json` when the demo needs them |

## 3. Proof: what counts and where it goes

| Proof | Placement | Rule |
|---|---|---|
| Rating + review count | Under the title, on cards | Quoted exactly as the store shows it |
| Verbatim review with name | Beside the buy block, proof block on home | Only from the crawl or the client's export |
| Founder face, name and reach | Near the first ask on home | Real photo; follower counts dated and owner-verified |
| Press and creator mentions | Strip under the hero or above the footer | Only with a link as evidence |
| Tests, certifications, materials | Next to the claim they support | The certificate holder named correctly |
| Policies (returns, exchange, repair, cancel) | Directly under the button | Verbatim, including a final-sale rule |

## 4. Objections and where they are answered

| Objection | Answer | Where |
|---|---|---|
| "Is this legit?" | Founder, contact, real reviews, plain policies | Hero proof, footer, product page |
| "Will it fit or suit me?" | Size guide, fit note, who it is for, compare table | Product page, collection |
| "What is it made of?" | Materials or ingredients, label image, tests | Product page details |
| "When will it arrive, and what does shipping cost?" | Dispatch time, pincode check, fee | Trust strip, under the button |
| "What if I do not like it?" | Returns, exchange or the honest final-sale line | Under the button, bag drawer |
| "Is it worth the price?" | Per-unit price, bundle saving, what is included | Price block, cards |
| "Not now" | Capture with an honest reason, WhatsApp question | End of page |

## 5. Never (the facts law)

Countdown timers without a real deadline · "Only 3 left" without stock data · invented reviews, ratings or testimonials · "Bestseller" without source data · "As seen in" without a link · "X people are viewing" · pre-ticked upsells · hidden fees · COD or free returns implied when the store does not offer them · popups in the first screen.

## 6. Shipped results

| Brand | Category | CRO /20 (home · collection · product) | Pattern that mattered most |
|---|---|---|---|
| Only What's Needed | Protein powders | 20 · 19 · 18 | Price and buttons into the first phone screen; working bag drawer; chooser + compare table |
| Kritika Khurana Jewels | Demi-fine jewellery | 19 · 18 · 18.5 | Trust strip and honest final-sale line beside every button; pincode check; real pages for all 36 products |

## 7. Proven conversion sections (study the structure, never the look)

Paths are relative to `01_Projects/` on Sarthak's Mac. `K` = `KK-revamp/clients/kritika-khurana-jewels/preview/src/sections/`, `O` = `onlywhatsneeded-revamp/clients/onlywhatsneeded/preview/src/`. The starter already ships the generic logic (`lib/bag.js`, `lib/track.js`, `lib/sticky-bar.js`); these show how a finished brand dressed it.

| Must-have | Element | Where to look |
|---|---|---|
| S1 | Rotating announcement bar | `K/announcement-bar` |
| S3 | Bag drawer with variant switch | `K/bag-drawer`, `O/lib/bag.js` |
| S4 | Search over the catalogue | `K/search-overlay`, `O/lib/search.js` |
| S5 | WhatsApp button | `K/whatsapp-float` |
| S7 | Sticky phone bars | `K/sticky-shop`, `K/sticky-atc`, `O/sections/pdp-bar`, `O/lib/components/sticky-bar.js` |
| H2, C5 | Trust strip | `K/trust-strip`, `O/lib/components/trust-strip.js` |
| H3 | "Which one is mine?" chooser | `O/sections/home-chooser`, `O/sections/protein-chooser` |
| H4, C3 | Store card with quick add | `O/lib/components/store-card.js`, `K/option-picker` (variant pick on quick add) |
| H6 | Proof near the ask | `K/proof-line`, `K/press-strip`, `K/spotted` |
| H7, C7 | Bundles with computed savings, gifting | `O/sections/shop-bundles`, `K/gifting`, `K/collection-gift` |
| H9, P16 | FAQ | `K/faq`, `O/sections/pdp-faq` |
| H10, H11 | Capture and closing CTA | `K/capture`, `O/sections/home-close` |
| C2 | Filters, sort, sticky rail | `O/sections/shop-chips`, `K/collection-grid` |
| C6 | Compare table | `O/sections/shop-compare` |
| C8 | Next step at the end of a collection | `O/sections/shop-next` |
| P1–P12 | Buy block inside the first phone screen, pincode check, policy line | `O/sections/pdp-main`, `K/product-main` |
| P15 | Reviews block without fake stars | `K/product-reviews`, `O/sections/pdp-reviews` |
| P17 | Pairs with, bundle saving | `O/sections/pdp-pairs` |
| P19, C9 | Recently viewed | `K/recently-viewed`, `O/sections/pdp-recent` |
