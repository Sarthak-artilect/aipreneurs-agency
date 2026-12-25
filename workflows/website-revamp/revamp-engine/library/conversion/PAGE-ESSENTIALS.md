# Page essentials: what every store page must carry

The mandatory elements per page type, merged from the two owner-approved CRO passes: Kritika Khurana Jewels (`design/CRO-SPEC.md`, 2026-11-11) and Only What's Needed (V2 plan, 2026-11-03). The auditor marks each one have / partial / missing on the live site, the art director gives each one a section in the direction, the builder builds it, and the CRO reviewer checks it every round.

**This file lists what a page carries, not the order it comes in.** The IDs are numbered for reference only. The order of sections, how many phone screens each takes and what the first screen shows differ by category, and are set per brand by the product manager in `design/SELL-PLAN.json` from the category playbook (`library/pm/categories/<category>.md` §3–4). A shoe store, a gift catalogue and a one-product wellness store do not share a home page.

**Rules for every element**
- **Facts only from `source/`.** The "Facts" column says where to look. A missing fact is a visible `[needs client input]` tag and a client question, never an invented line.
- **An element may be dropped only when the brand has nothing to put in it** (no bundles, one collection). Record the reason in `design/CRO-SPEC.md`. It is never dropped because it is hard to design.
- **Built in the brand's own visual language.** These are jobs, not layouts. The concept decides how they look.
- **Draft furniture stays out of sight.** At most one short placeholder line per component above the footer; the full list of open questions sits in one footer block.

## Every page (shell)

| ID | Element | Must contain | Facts |
|---|---|---|---|
| S1 | Announcement bar | The brand's real promises, rotating if more than one: shipping, returns, offer | announcement bar, policy pages |
| S2 | Header | Logo, ≤ 7 menu items, search, account (toast), bag with a live count | `navigation.json` |
| S3 | Bag drawer | Opens on every add: line items, quantity, subtotal, remove, one policy line, Checkout ("not in this preview") | `products.json`, policy pages |
| S4 | Search | Works over the crawled products | `products.json` |
| S5 | Contact path | WhatsApp with a prefilled message, or the contact the brand really uses | contact page, footer |
| S6 | Footer | Policies, contact, payment marks (never COD unless stated), social, and the "open questions for the brand" block | `navigation.json`, policy pages |
| S7 | Sticky phone bar | From the moment the first CTA leaves the screen; hidden over the footer and while a dialog is open | — |
| S8 | Page description | A specific `<title>` and meta description, one H1, OG image; nothing generic | `pages.json` |
| S9 | Events | `data-track` on every primary CTA, form and WhatsApp link | `design/MEASUREMENT.md` |
| S10 | Honest links | Links to pages outside the preview are marked before the tap | — |

## Home

| ID | Element | Must contain | Facts |
|---|---|---|---|
| H1 | Hero | The product or its world, the category and audience in live text, one primary CTA (with a price or a count) and one secondary, one proof line | home content, `products.json` |
| H2 | Trust strip under the hero | 3–4 facts: shipping, dispatch time, returns or exchange, payment | policy pages, FAQ |
| H3 | Shop by category, or "which one is mine?" | Tiles with counts that deep-link to the filtered collection | `collections.json`, product types |
| H4 | Product rail | 4–8 cards with price, real rating, quick add, and "Shop all N →". Labelled "New arrivals" or the brand's own label; "Bestsellers" only if the source says so | `products.json`, `collections.json` |
| H5 | What makes it different | The differentiator shown, not claimed: how it is made, what is in it, tests, materials | product pages, about page |
| H6 | Proof block | Real ratings and counts, verbatim reviews, customer photos, press, creator reach: whatever exists | `products.json`, reviews export, social links |
| H7 | Offers that exist | Bundles (savings computed from listed prices), gifting, subscription, app or wallet offer | `collections.json`, offer pages |
| H8 | Founder or story | Founder name, face and a verbatim line near an ask | about page |
| H9 | FAQ | 4–6 real questions: delivery, returns, the top product doubt | FAQ page |
| H10 | Email or WhatsApp capture | One field, an honest reason to sign up, consent line; submit shows a toast | consent wording from the client |
| H11 | Closing CTA | The page ends on the primary action, with proof beside it | — |

## Collection

| ID | Element | Must contain | Facts |
|---|---|---|---|
| C1 | Header | H1, product count, a one-line description that names the category in live text | `collections.json` |
| C2 | Filters and sort | Filters from real attributes (type, size, colour or flavour, price) with counts; sort by featured, price, newest, rating if real; sticky bar with clear-all; no empty states | `products.json` |
| C3 | Product cards | Image + second image on hover, name, variant line, price (compare-at only if real; per-unit price where packs differ), real rating + count, one differentiator, source-backed badges only, quick add (opens a variant pick when needed) | `products.json` |
| C4 | First card in the first phone screen | The header and filters leave room for product | — |
| C5 | Trust strip | Under the filter rail or after row 2 | policy pages |
| C6 | Help choosing | A compare table or chooser when the range has types | product highlights |
| C7 | Bundles | Combo cards with the computed saving | `collections.json`, `products.json` |
| C8 | Next step | Cross-link to the sibling collection, or the closing CTA; never ends on the footer | `collections.json` |
| C9 | Recently viewed | Rail from the session | — |

## Product

| ID | Element | Must contain | Facts |
|---|---|---|---|
| P1 | Breadcrumb | One line on phones | `collections.json` |
| P2 | Gallery | Every image, zoom, swipe with dots on phones; the brand's video as a later tile, never tile 1 | product images |
| P3 | Title | Product name, with the variant as a subline | `products.json` |
| P4 | Rating | Stars + count, linked to the reviews block; only if real | `products.json` |
| P5 | Price | Price, compare-at only if real, per-unit price, the offer line | `products.json` |
| P6 | Variant picker | Sizes, colours or packs that exist; impossible choices greyed before the tap; never a dead end; size guide link where sizes exist | `products.json`, size chart |
| P7 | Quantity | Stepper beside the button | — |
| P8 | Buy buttons | "Add to bag · price" opens the drawer; "Buy now" as the secondary | — |
| P9 | First phone screen | P3 to P8 inside the first 844 px | — |
| P10 | Policy line under the button | Returns or exchange, shipping, cancel or repair, verbatim. A final-sale policy is shown, not hidden | policy pages |
| P11 | Delivery | Pincode check with dispatch time, shipping fee and COD stated | shipping policy |
| P12 | Payment marks | UPI, cards, net banking as stated; "prepaid only" when true | FAQ, checkout line |
| P13 | Highlights | 3–5 selling points with small icons | product description |
| P14 | Description and details | What it is and who it is for; materials or ingredients; size or dimensions; how to use or care; what is in the box | product page content |
| P15 | Reviews block | Summary, verbatim quotes and photos from the export, "Write a review" (toast); no fake stars | reviews export |
| P16 | Product FAQ | 4–6 real questions | FAQ page, product page |
| P17 | Cross-sell | "Pairs with" or "Complete the look", bundle saving, quick add | `collections.json` |
| P18 | Sticky buy bar on phones | From the moment the gallery or the button leaves; follows the picker | — |
| P19 | Share, recently viewed, help | Share button, session rail, WhatsApp line near the buy block | contact page |

## Category add-ons

The full list for a category is in its playbook (`library/pm/categories/<category>.md` §3.3 product page, §5 proof, §6 objections); the product manager adds the rows that apply. The table below is the short form.

| Category | Also mandatory on the product page |
|---|---|
| Apparel, innerwear, nightwear, footwear | Size guide with measurements, fit note, fabric and care, the model's size if stated, discreet packaging if stated |
| Beauty, skincare | Ingredients, how to use, skin type, shade picker with real swatches, safety notes verbatim |
| Food, supplements | Ingredients, nutrition label, per-serving and per-kg price, test or certification evidence, how to take |
| Home care, cleaners, consumables | What it cleans, how to use and dilution, ingredients, pack sizes with per-litre price, refill or bundle saving |
| Wellness devices and strips | How it works in 3 steps, who it is for and not for, how to apply, pieces per pack and per-night cost, safety notes verbatim |
| Jewellery, accessories | Materials and plating, size, care, gifting and packaging, the returns rule beside the button |
