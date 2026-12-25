# Collection: All Sleepwear (Women): live-site audit

`https://midnightangelsbypc.com/collections/all-sleepwear-women` (menu "FOR HER") · audited 2026-11-15 · evidence: `audit/before/collection-mobile.png` (780 × 10,696, 2x), `audit/before/collection-desktop.png`, `audit/cro-probe/collection-live.json`, `audit/lighthouse/live-collection-*.json`, `source/content/collections__all-sleepwear-women.md`, `source/collections.json`, `source/pages.json`.

## At a glance

| | Result |
|---|---|
| **CRO score** | **10.5 / 20** (★ items below 1: 2, 5, 19) |
| Headline on a phone | H1 "Collection: All Sleepwear (Women)" at **155 px** (two lines, 96 px tall) |
| Price on a phone | first price "Rs.1,799" at **596 px** |
| Buy button on a phone | **none**: no quick add, no button on any card (probe `buyCta: null`, `anyCta: null`); first card image at 311 px (Lighthouse LCP element `boundingRect.top`) |
| Page length | 6.3 phone screens, 24 of 77 products per page, 4 pages |
| Sticky CTA · pop-up in 8 s | none · none |
| Lighthouse mobile | Perf **31**, LCP **31.1 s**, TBT **1,150 ms**, CLS 0.067, **7.1 MB** |

## Purpose

The shopper arrives from "FOR HER" or an ad and wants to see the women's sets, narrow them by size, fabric or price, and add one. 77 products, ₹1,450–₹3,500, all in stock (`collections.json`, hand notes): the new slogan T-shirt PJs (₹1,799) first, then classic printed, satin and velvet sets.

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Collection description | **None** (`description_text: ""`) | `collections.json` |
| H1 | "Collection: All Sleepwear (Women)": the theme's "Collection:" prefix and an admin-style name | `pages.json` |
| Product names | Fun and on-voice ("Pretty Gangsta", "Mon Cheri", "Soft Girl Era", "Hearty Heart (Black) Nightwear"), but the suffix "- Tshirt PJs by PC" truncates on a phone ("SARDINES - TSHIRT PJS BY / PC") | `collection-mobile.png` |
| Help choosing | No words explaining T-shirt PJs vs printed shirt sets vs satin vs velvet, or fabric | content file |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Grid | Clean two-up grid on a phone, consistent 4:5 images, first card enters the first screen at 311 px. This works | `collection-mobile.png` |
| Badges | "NEW ARRIVAL" on most cards; "SALE" + "NEW ARRIVAL" together on discounted ones | `collection-mobile.png`, content file |
| Ratings | Pink stars dominate the card; on a phone the count is not shown next to them | `collection-mobile.png` |
| Overlap | WhatsApp bubble sits over card 3 | `collection-mobile.png` ≈ y 800 |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| Filters | Availability, Price, Product type, Size, with counts, in a "Filter and sort" drawer on phones | content file |
| Facet quality | Product type values are messy: "Nightwear (1)", "Pyjama Nightwear (1)", "Printed Nightwear (58)", "Satin Nightwear (7)", "Velvet Nightwear (10)"; no fabric facet although fabric is in every description; "Out of stock (17)" offered on an all-in-stock list | content file |
| Sizes | Size facet shows S–3XL on almost all and 4XL (66), 5XL (20), 6XL (15): an extended range worth showing on the page | content file |
| Sort | 9 options including "Best selling" | content file |
| Add to cart | Not possible from the grid; every purchase needs a product-page visit | probe `addButtons: 0` |
| Trust | Only the rotating bar ("Easy Returns Available" in the shot) | `collection-mobile.png` top |
| End of page | Pagination 1 2 3 4, then the footer; no link to the T-shirt PJs or matching family collections | `collection-mobile.png` bottom |
| Tap targets | Phone: none under 44 px. Desktop: 16, e.g. facet buttons "Availability" 98 × 21 | probe |

## Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | "All Sleepwear (Women) – MidNight Angels by PC" | Acceptable, admin-style |
| Meta description | **none** (`null`); Lighthouse `meta-description` fails | Fix |
| H1 | "Collection: All Sleepwear (Women)" | Prefix |
| Headings | H2s include "Your cart is empty", "Filter:", "Sort by:", "77 Products" twice; every card title appears twice as H3 | Noise |
| OG image | Logo.png | Logo only |
| Canonical | self | OK |
| Structured data | Organization only; no CollectionPage or ItemList | Add |
| Alt text | 25 of 51 images without alt (`pages.json`); Lighthouse `image-alt` passes (empty alts) | Fix |

## Performance (Lighthouse mobile, `live-collection-mobile.json`)

| Metric | Value | Note |
|---|---|---|
| Performance | 31 (desktop 82) | |
| FCP · LCP | 9.3 s · **31.1 s** | LCP = first card image |
| TBT · TTI | 1,150 ms · 37.7 s | `bootup-time` 8.3 s, main thread 14.5 s |
| Weight · DOM | 7,103 KiB · 2,999 elements | |
| Third parties | 1,320 ms main-thread block | GTM 840 ms, Sentry 213 ms, Facebook 116 ms; Razorpay 926 KB and GoKwik 390 KB loaded on a listing page |
| Render-blocking | Google Fonts (9 weights), `component-cart.css`, `cdn.judge.me/assets/installed.js` (630 ms) | |
| Console | `errors-in-console` fails; probe "Failed to fetch" ×7 | |

## Conversion baseline (20-point checklist)

| # | Item | Score | Evidence |
|---|---|---|---|
| 1★ | 5-second test | 1 | H1 names category and audience at 155 px; cards and prices follow in the first screen |
| 2★ | One primary action | 0.5 | No button competes, but none leads either; WhatsApp bubble over a card |
| 3 | CTA in first screen, then sticky | 0 | probe: "no CTA found", `sticky: null` |
| 4 | CTA wording | 0 | No CTA |
| 5★ | Proof within one scroll | 0.5 | Stars on cards; no Shark Tank or policy line near the grid |
| 6 | Objections answered | 0 | No fabric, fit or delivery word on the page |
| 7 | Price before the ask | 1 | Price on every card, first at 596 px |
| 8 | Risk reversal | 0.5 | Rotating bar only |
| 9★ | Forms | 1 | No form on the page |
| 10 | Contact paths | 0.5 | WhatsApp bubble; contacts inconsistent site-wide (SUMMARY S-4) |
| 11★ | Nothing invented | 1 | Compare-at prices match the sale data (Rs.1,700 → Rs.1,500); counts per product |
| 12 | Navigation short | 0 | 56-link menu |
| 13 | Cards sell | 0.5 | Image, name, price, stars; no quick add, no size line, no differentiator |
| 14 | Product essentials (n/a) | 1 | Not a product page |
| 15 | Speed | 0 | Perf 31, LCP 31.1 s |
| 16 | Thumb zone | 0.5 | All phone targets ≥ 44 px, but no sticky bar |
| 17 | Findability | 1 | Filters with counts, 9 sorts, search in header |
| 18 | No dead ends | 0.5 | Ends on pagination and footer, no sibling collection |
| 19★ | Bag flow and measurement | 0.5 | No add on the page; cart drawer exists; no `data-track` (probe `tracked.count = 0`) |
| 20 | Funnel accessibility | 0.5 | A11y 96, contrast passes; 25 images without alt; desktop facet targets 21 px tall |
| | **Total** | **10.5 / 20** | |

### Must-have elements

| ID | Element | Live |
|---|---|---|
| C1 | H1, count, one-line description | partial (H1 and "77 Products", no description) |
| C2 | Filters and sort | partial (real facets with counts; messy type values, no fabric, hidden in a drawer on phones) |
| C3 | Product cards | partial (no quick add, no variant line, no differentiator) |
| C4 | First card in the first phone screen | have (311 px) |
| C5 | Trust strip | missing |
| C6 | Help choosing | missing |
| C7 | Bundles | missing (no bundle data in `source/` for this collection) |
| C8 | Next step | missing |
| C9 | Recently viewed | missing |

## Issues

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| C-1 | High | No way to add from the grid; every sale needs a product-page load that takes 18.6 s on a phone | probe `addButtons: 0`; `live-product-mobile.json` LCP | Quick add on every card that opens a size pick (S–3XL) then the bag drawer |
| C-2 | High | No trust strip or policy line anywhere near the grid | `collection-mobile.png` | Trust strip under the filter bar with the verbatim shipping and returns facts (after S-3 is settled) |
| C-3 | High | No description and no meta description; nothing says what the sets are made of or who they are for | `collections.json`, Lighthouse `meta-description` | One live-text line under the H1 from product facts (e.g. "Pure Cotton lycra" T-shirt PJs, cotton, satin, velvet sets; sizes S to 6XL across the range) plus a meta description |
| C-4 | Medium | Product type facet has single-item values and no fabric facet | content file | Group types into T-shirt PJs · Printed sets · Satin · Velvet; add a size chip row in the open on phones |
| C-5 | Medium | No help choosing between the four lines | content file | Four "which one is mine?" chips with counts (Printed 58 · Velvet 10 · Satin 7 and the 16 T-shirt PJs) deep-linking to filtered views |
| C-6 | Medium | Ends on pagination and footer | `collection-mobile.png` | "Load more" + closing link to "Tshirt PJs by PC" and "Family Matching Sets" |
| C-7 | Medium | Cards: long suffix truncates names; stars without count on a phone; double SALE + NEW ARRIVAL badges | `collection-mobile.png` | Name + line ("Tshirt PJs") as a subline; "★ 5.0 (1)" style count; one badge |
| C-8 | Medium | LCP 31.1 s; Judge.me script render-blocking; checkout SDKs on a listing | Lighthouse | Defer review script; load payment SDKs at checkout only |
| C-9 | Low | H1 "Collection:" prefix; cart and filter labels as H2s; Organization-only schema; logo OG | `pages.json` | Clean H1; ItemList schema; first product image as OG |
| C-10 | Low | WhatsApp bubble covers a card | `collection-mobile.png` | Move into the sticky bar or a smaller bottom-right chip |
