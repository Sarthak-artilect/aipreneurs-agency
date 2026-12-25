# Collection `/collections/luna`: audit

Live: https://kritikakhuranajewels.in/collections/luna (26 products on 2026-11-11; the crawl of 2026-10-24 counted 22) · Screens: `audit/before/live-collection-phone.jpg`, `live-collection-desktop.jpg` (first viewport), `collection-mobile.png` / `collection-desktop.png` (full page, 2026-10-25) · Lighthouse: `audit/lighthouse/live-collection-{mobile,desktop}.json` · Data: `source/pages.json`, `source/content/collections__luna.md`, `source/collections.json`

Outline (phone):

```
header
toolbar      FILTER · SORT BY · 1/2-column switch          (109 px)
grid         2 columns, 26 cards: image · "+" add · NAME · RS. price   (ends ~5,055 px)
footer
floating     EcomSend popup · WhatsApp · AI chat pill ("Browse this collection?")
```

## Purpose
Luna is one of the two named collections in the main menu, so it is where Instagram and ad traffic for a "look" lands. The page should say what Luna is (its mood and material), let her narrow by type or tone, and get her to a product quickly.

## What a phone shopper sees first (390 px)
Filter and sort bar, then four product cards (Eris ₹8,450, Ondre (Set of 3) ₹2,450 and two more). No title, no "Luna", no line about the collection. Within 6 s the email popup covers the grid. `live-collection-phone.jpg`.

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Collection story | None. The page has no title, description or banner. "Luna" exists only in the browser tab | DOM: no H1/H2; `pages.json` `headings: []` |
| Product mix | Earrings, necklaces, bangles, rings and single Ondre rings (A/B/C at ₹950) all in one grid; no grouping | `content/collections__luna.md` |
| Card text | Name + price only. No material or tone (silver-tone / gold-tone / dual-tone), though tone varies within Luna | live DOM; `missing.md` (Lumi, Phe tone questions) |
| Price format | "RS. 8,450.00" in spaced capitals; ".00" adds noise | `live-collection-phone.jpg` |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Photography | Strong, consistent model and still-life shots; on a phone the 2-column grid shows the pieces well | `collection-mobile.png` |
| Hierarchy | The grid starts at the top with no heading, so the page feels like a search result, not a collection | `live-collection-desktop.jpg` |
| Toolbar | Grey 11 px uppercase text (#8e8e8e) fails contrast at 3.27:1 | Lighthouse `color-contrast` |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| Path to cart | "+" quick add on every card; "Choose options" on pieces with variants. Fast | DOM |
| Filters | Only Availability and Price. No filter by type (earrings, necklace…) or tone | DOM accordions |
| Trust | No shipping, repairs or handcrafted cues anywhere on the page | Playwright `free_shipping: false` |
| Reviews | None on cards | Playwright (no review widget) |
| Sold out | Phe shows "Sold out" ✓ | `collection-mobile.png` |
| Popup | Covers the grid within 6 s; it is the LCP element on mobile | `live-collection-mobile.json` `lcp-breakdown-insight` |

## SEO

| Check | Result | Evidence |
|---|---|---|
| Title | "Luna": one word, no brand, no category | live DOM |
| Meta description | **Missing** | Lighthouse `meta-description` |
| H1 | **None** | live DOM |
| OG image | The generic logo (`kk_1_1_1.png`) over http | live DOM |
| Canonical | `https://kritikakhuranajewels.in/collections/luna` ✓ | live DOM |
| Structured data | `BreadcrumbList` only (no `CollectionPage` / `ItemList`) | live DOM |
| Alt text | 0 missing; every card uses the product name as alt (e.g. "Eris"), twice per card (main + hover image) | DOM |

## Accessibility (Lighthouse 97)
Fails: `color-contrast` (filter/sort toolbar, 3.27:1), `label-content-name-mismatch` (currency toggle). Screen readers announce "Sale price" before every price although nothing is discounted (`compare_at_price` is null; e.g. `products.json` → `medusa`).

## Performance (Lighthouse 13.6.0)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance score | 62 | 77 |
| LCP | **12.0 s** (LCP element = popup text) | 3.1 s (first product card image) |
| TBT | 380 ms | 0 ms |
| CLS | 0.002 | 0 |
| Page weight | 2,855 KiB | 3,994 KiB |
| JS | 976 KiB (224 KiB unused) | 987 KiB |
| Image savings available | 94 KiB | **1,325 KiB** |

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| C-1 | High | No H1, title, description or banner: the page never says "Luna" or what it is | DOM; `pages.json` | Add a collection header: H1 "Luna", one or two lines of story, optional editorial image. Write the description in Shopify admin → Collections **[copy from client]** |
| C-2 | High | The email popup covers the grid on arrival and is the mobile LCP (12.0 s) | `live-collection-mobile.json` | Same as H-2: delay or trigger on scroll/exit; never on the first view of a landing page |
| C-3 | Medium | Filters are only availability and price; 26 mixed pieces cannot be narrowed by type or tone | DOM | Add Shopify Search & Discovery filters for product type and a "Tone" metafield (silver-tone / gold-tone / dual-tone) **[tone data from client; see `missing.md`]** |
| C-4 | Medium | No trust cue anywhere (free shipping, handcrafted, repairs) | Playwright | A slim line under the H1 or between rows 2 and 3: "Handcrafted in India · Free repairs for 6 months · Free shipping across India" |
| C-5 | Medium | Title "Luna", no meta description, generic OG image | live DOM; Lighthouse | Title "Luna Collection: Handcrafted Statement Jewellery | Kritika Khurana Jewels"; 150-character description; collection image as OG |
| C-6 | Medium | Desktop images oversized: 1,325 KiB savings | `live-collection-desktop.json` `image-delivery-insight` | Correct `sizes` on card images; first row `loading="eager"` + `fetchpriority="high"` |
| C-7 | Low | Toolbar contrast 3.27:1 | Lighthouse `color-contrast` | Darken toolbar text to at least #767676 on white |
| C-8 | Low | Cards show name + price only; "RS. 8,450.00" formatting | `live-collection-phone.jpg` | Add one descriptor (type · tone) under the name; format as "₹8,450" |
| C-9 | Low | "Sale price" read out on full-price items | DOM | Change the theme's price label to "Price" when there is no compare-at price |
| C-10 | Low | `BreadcrumbList` only | live DOM | Add `CollectionPage` + `ItemList` JSON-LD |
