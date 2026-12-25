# Collection `/shop/all`: audit

Live: https://onlywhatsneeded.in/shop/all · Screens: `audit/before/collection-desktop.png`, `collection-mobile.png`, `collection-mobile-reduced.png` · Lighthouse: `audit/lighthouse/live-collection-{mobile,desktop}.json` · Data: `source/pages.json` (url `/shop/all`), `source/content/shop__all.md`, `source/collections.json` (`shop-all`)

Platform: a custom `shop-all-screen` (Lighthouse node `div[data-testid="shop-all-screen"]`), not a widget page (`pages.json` `sections: []`). Layout: left category rail (All Products, Whey Protein, Yeast Protein, Plant Protein, Bundles, Merch → `/shop/<category>`) + product card grid.

## Purpose
The only full-catalogue page. A visitor arrives here from "Shop All" to compare: which protein, which flavour, which size, and whether a shaker combo is worth it. They need clear differences between cards and a fast route to the right PDP.

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Intro | **None.** No heading, no line of copy, no "every batch tested" message. 128 words, all card text | `pages.json` `h1: []`, `headings: []`, `word_count: 128` |
| Card copy | "Cocoa Edition" eyebrow + full product name + price + star. The brand voice disappears here | `content/shop__all.md` |
| Naming | Titles are long SKU strings ("24g Whey Protein Isolate Cocoa 500g + Stainless Steel Metal Shaker (White) 750ml") and truncate on every card | `collection-desktop.png`, `collection-mobile.png` |
| Catalogue clarity | Two unflavoured whey entries exist: home links `whey-unflavoured-1kg-mix` (₹3,499, ★4.5); this page shows "26g Whey Protein Concentrate \| 1Kg Pack \| Unflavoured (without lecithin)" (₹3,399, no rating, handle `whey-unflavoured-1kg`) | `content/home.md`, `content/shop__all.md`, `collections.json` |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Pack shots | Consistent pastel pouches on white: the colour coding (blue whey, lavender plant, peach isolate/yeast, grey unflavoured) is a real asset | `collection-desktop.png` |
| Grid | 5 narrow columns in a ~800 px block at 1440; empty space right; no hierarchy (bestseller looks the same as the shaker) | `collection-desktop.png` |
| Mobile | The category rail takes ~20% of a 390 px screen, so cards are squeezed to ~2x150 px | `collection-mobile.png` |
| Page frame | The full-page screenshot is exactly one viewport tall (900 px desktop, 863 px mobile): the grid scrolls inside its own container and the footer was not captured (`pages.json` `footer_nav: []`) | `collection-desktop.png` dimensions; `pages.json` |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| Filtering | Category rail only. No filter by flavour, pack size, vegan/lactose-free, and no sort (price, popularity) | `collection-desktop.png` |
| Comparison | Nothing to compare on: no protein per scoop chip, no price per serving or per kg, no pack size shown in full | `content/shop__all.md` |
| Social proof | Star with no review count. The combos all show ★4.5, including the isolate + shaker combo, while the isolate alone shows ★4.6 (the combo rating source is unclear) | `content/shop__all.md`; `products.json` `whey-isolate-500g` rating 4.6 |
| Bestseller | `whey-protein` 500 g (₹1,999, "99K units sold", the highest units-sold label) is in the collection data but does not render as a visible card; only the 1 kg pack does | `collections.json` vs `content/shop__all.md`; `products.json` |
| Coverage | 14 handles in the collection, 9 cards render (2 kg packs and the plant + shaker combo don't show) | `collections.json` (14) vs `collection-desktop.png` (9) |
| Bundles | Combo cards show no saving vs buying separately (e.g., ₹3,899 + ₹699 vs ₹4,398 combo) | `content/shop__all.md` prices |
| Trust | No shipping, cancellation or "7 tests" message on the page | `content/shop__all.md` |
| Add to cart | "ADD" on every card: good, fast | screenshots |

## Technical SEO

| Check | Result | Evidence |
|---|---|---|
| Title | "One Stop Place for All Our Products - Only Whats Needed": generic, missing apostrophe, no keyword | `pages.json` |
| Meta description | "Here's a list of all our products at Only Whats Needed. Happy Shopping!": generic filler | `pages.json` |
| OG image | Missing (`og_image: null`) | `pages.json` |
| Canonical | `https://onlywhatsneeded.in/shop/all`: correct | `pages.json` |
| H1 / headings | **None at all** | `pages.json` |
| Alt text | 0 of 18 missing; card images use the product title as alt (good) | `pages.json`; Lighthouse LCP node `alt="24g Whey Protein Concentrate \| 1Kg Pack \| Cocoa"` |
| Structured data | `CollectionPage` + `BreadcrumbList` (good base); no `ItemList` of products | `pages.json` |
| Internal links | Category pages `/shop/whey-protein`, `/shop/yeast-protein`, `/shop/plant-protein`, `/shop/bundles`, `/shop/merch` are linked but not in the crawl or sitemap | `pages.json` `internal_links` |

## Performance (Lighthouse 12.8.2)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance score | **52** | 94 |
| LCP | **14.7 s** (first card image; load delay 8.3 s, load 5.0 s) | 1.5 s |
| TBT | 560 ms | 10 ms |
| CLS | **0.155** (the `shop-all-screen` container shifts, 0.146) | 0.078 |
| Time to interactive | 16.0 s | 2.1 s |
| Page weight | 2,160 KiB (scripts 1,661 KiB in 56 requests; images 353 KiB) | 2,422 KiB |
| Third-party main-thread block | 620 ms (GTM, Facebook, Mixpanel, New Relic) | 30 ms |
| Console errors | **Yes**: Mixpanel CORS fetch blocked, `net::ERR_FAILED` | none |

Key audits: `lcp-lazy-loaded` **fails** (first card `<img loading="lazy" height="" width="">`); `unsized-images` 0.5; `uses-responsive-images` 293 KiB (mobile) / 568 KiB (desktop); `unused-javascript` 545 KiB; `meta-viewport` fails; Lighthouse warned "The page loaded too slowly to finish within the time limit".

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| C-1 | **Critical** | Mobile LCP 14.7 s; first-row images lazy-loaded and unsized | `live-collection-mobile.json` `largest-contentful-paint-element`, `lcp-lazy-loaded`, `unsized-images` | In the shop-all card component, load the first 4 card images eagerly (first one `fetchpriority="high"`), set `width`/`height`, serve sized WebP via `?tr=w-400` |
| C-2 | High | CLS 0.155 on mobile; the whole screen container shifts after load | `layout-shifts` node `div[data-testid="shop-all-screen"]` 0.146 | Reserve the rail and grid height on first paint (skeleton with fixed card aspect ratio); don't inject the app bar or rail after hydration |
| C-3 | High | No H1, no intro, no proof message: the page has no voice | `pages.json` `h1: []`, `headings: []` | Add a page header: H1 "Shop all protein" + one line in brand voice ("Every batch tested. Every result public.") + link to test reports |
| C-4 | High | Cards give nothing to compare; pack size truncated | `collection-mobile.png`; `content/shop__all.md` | Custom card: short name (e.g., "Whey Concentrate · Cocoa"), chips for protein/scoop and pack size, price + price per kg (computed from listed price and size), "★4.5 · 1,396 reviews" verbatim |
| C-5 | High | The 99K-units 500 g whey and the 2 kg packs don't render; two unflavoured whey SKUs with different prices and handles | `collections.json` (14) vs 9 cards; `content/home.md` vs `content/shop__all.md` | Show every live SKU, or group sizes into one card with a size switcher (500 g / 1 kg / 2 kg). Client to confirm which unflavoured SKU is current **[needs client input]** |
| C-6 | Medium | Inner scroll container: footer and policies unreachable in a normal page scroll | `collection-desktop.png` one viewport tall; `pages.json` `footer_nav: []` | Let the page scroll as a document; make the category rail sticky instead of the grid scrolling inside a fixed box |
| C-7 | Medium | Mobile rail takes ~20% width; cards squeezed | `collection-mobile.png` | On mobile, turn the rail into a horizontal chip row above the grid |
| C-8 | Medium | No filters (flavour, size, dietary) or sort | `collection-desktop.png` | Add filter chips: Cocoa / Unflavoured, 500 g / 1 kg / 2 kg, Whey / Plant / Yeast; sort by popularity using the site's `units_sold` |
| C-9 | Medium | Combo ratings: the isolate combo shows ★4.5 while the isolate shows ★4.6; no combo saving shown | `content/shop__all.md`; `products.json` | Show the rating of the main product in the combo, labelled as such; show "Save ₹X" only if the client confirms the combo price is a discount **[needs client input]** |
| C-10 | Medium | Generic title and meta, missing apostrophe, no OG image | `pages.json` | Title "Shop Protein Powder: Whey, Isolate, Plant, Yeast · Only What's Needed"; meta in brand voice naming the 7 tests; add OG image |
| C-11 | Medium | Mixpanel CORS error in the console on mobile | `live-collection-mobile.json` `errors-in-console` | Fix the Mixpanel endpoint/proxy config, or load Mixpanel after idle |
| C-12 | Low | No `ItemList` structured data | `pages.json` | Add an `ItemList` of product URLs to the `CollectionPage` JSON-LD |
| C-13 | Low | Uncrawled category pages (`/shop/whey-protein` etc.) | `pages.json` `internal_links`; `crawl-summary.json` | Add the category routes to the sitemap with their own titles, or canonical them to `/shop/all` with filters |
