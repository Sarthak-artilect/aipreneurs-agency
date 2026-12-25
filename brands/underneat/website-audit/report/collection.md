# Audit: Collection — Shapewear for Women (`/collections/shapewear`)

Sources: `audit/before/collection-desktop.png`, `collection-mobile.png` · `source/content/collections__shapewear.md` · `source/collections.json` · `source/products.json` · `source/pages.json` · `audit/lighthouse/live-collection-*.json`. Captured 2026-10-26.

Severity as in `home.md`.

## 1. Purpose

This is the brand's core category: 23 products (`collections.json`), from the ₹899 High Waist Brief to the ₹3,475 Butt Padded Shorts, with the most-reviewed product (Strapless Butt Lifting Bodysuit, 4.7, 2708 reviews). The page should help a shopper narrow 23 options to the right one for *her need and her outfit*: the collection's own SEO copy already sorts them that way (sarees, bodycon, low backs, everyday smoothing).

## 2. Content and voice

| # | Issue | Sev. | Fix |
|---|---|---|---|
| C-C1 | The best buying guidance is in the SEO text below the grid, behind "Read more": "For everyday smoothing, High-Waist Briefs, High-Waist Tummy Tucker Shorts, and Mid-Waist Butt Lifting Shorts…", "Saree shapewear keeps drapes polished, while the Front Zip Thong Bodysuit and Open Bust Butt Lifting Bodysuit handle low backs and deep necklines". | High | Turn these sentences into "shop by outfit" chips above the grid (Saree · Bodycon & dresses · Low back & deep neck · Everyday), each filtering to the products the copy names. |
| C-C2 | Two products are near-duplicates: "Butt Padded Shorts 2.0" (₹1,699) and "Butt Padded Shorts" (₹3,475). Nothing tells the shopper why one costs twice as much. | Medium | Show the difference on the card, or ask the client (open question). |
| C-C3 | Colour-split listings appear as separate products: "Strapless Butt Lifting Bodysuit - Beige" (5.0, 2 reviews) next to the main product (4.7, 2708), and "High Waist Tummy Tucker Shorts - Black" (5.0, 1). They split reviews and look like errors. | High | Merge into the parent product as variants, or hide from the collection. |
| C-C4 | A mid-grid promo ("This season, accessories shine") interrupts shapewear with an unrelated category. | Low | Replace with a content card that helps choose within shapewear (compression levels, see C-U3). |
| C-C5 | The H1 is "Shapewear for women" (lowercase w) and the page title is "Buy Sculpting Shapewear for a Flawless Fit Online - Shop Now - UNDERNEAT". "Flawless" sits awkwardly with the brand's own line "Our pieces are not designed to 'fix' you but to flow with you" (`pages__about-us.md`). | Medium | Retitle in the brand voice (e.g. "Shapewear for Women — Breathable, XS to 5XL \| UNDERNEAT"). |

## 3. Visual design

| # | Issue | Sev. | Fix |
|---|---|---|---|
| C-V1 | The grid is dense (4 columns desktop, 2 mobile) with a badge, swatches, rating, price and a full-width "ADD TO BAG" button on every card. Everything has the same weight, so nothing stands out. | Medium | Calmer cards: image, short name, price, rating, swatches. Add-to-bag appears on hover (desktop) or in a size sheet (mobile). |
| C-V2 | The photography mixes studio packshots on beige and lifestyle shots in rooms and gardens within one row (`collection-desktop.png`). | Medium | Use the studio image as the first card image and the on-body lifestyle as the hover/second image, consistently. |
| C-V3 | The "Airflow+" chip on images is the only sign of the fabric line; it's tiny and easy to miss. | Low | Make Airflow+ a filter and a clear badge with a one-line meaning from the collection copy ("keeps you cool, fresh, and comfortable from morning to evening"). |

## 4. UX and conversion

| # | Issue | Sev. | Fix |
|---|---|---|---|
| C-U1 | Filters exist (Price, Color, Type, Material, Solution area) but they're generic dropdowns. Their values are inconsistent: "Butt" and "Butt Lifting" are both solution areas; Type mixes cut ("Brief Cut", "Strapless") with purpose ("Tummy control"). | High | Three clean filter groups: **Need** (Tummy, Waist, Hip, Butt, Thigh), **Style** (Bodysuit, Shorts, Brief, Saree shapewear, Dress), **Compression** (Light, Medium — from `collections.json` "Light compression" 2, "Medium compression" 12). Plus Size, Colour, Price. |
| C-U2 | Size is the main fear in shapewear, yet the card shows tiny size labels with "+3", "+4" overflow and no fit help. | High | Show the size range in one line ("S–3XL") and a "Find your size" link that opens the size guide in a sheet. |
| C-U3 | The compression levels (LOW / MID / HIGH, explained on the PDP: "Light pressure for gentle shaping & all-day comfort…") are a great buying aid, but don't appear on the collection page. | High | Show the compression level on each card, and a three-step legend above the grid. Only for products where the level is in `source/` (tags "Medium compression" / collection lists); others `[needs client input]`. |
| C-U4 | Sold-out items (Saree Shapewear, Butt Padded Shorts ₹3,475, Sculpt Fit Padded Shorts, High Waist Tummy Tucker Shorts - Black) show a disabled "ADD TO BAG" and still take prime grid positions. | Medium | Sort sold-out items to the end; "Notify me" instead of a dead button. |
| C-U5 | Mobile: the page is 15,518 px tall with 23 full cards and no way to jump by need. Filters are behind one "All Filters" button. | Medium | Sticky need chips at the top of the grid on mobile; filter sheet from the bottom. |
| C-U6 | Returns: all shapewear is non-returnable ("All Shapewears · Bodysuits & brief bodysuits · Underwears/ shorts", `pages__returns-and-exchanges.md`). The collection doesn't say so, which leads to unhappy surprises after purchase. | High | A short, honest note above the grid: "Shapewear can't be returned for hygiene reasons. Use the size guide, or ask us." with links to the size guide and WhatsApp. |

## 5. Technical SEO (from `source/pages.json`)

| Item | Value | Sev. | Fix |
|---|---|---|---|
| Title | 72 chars, "Buy … Online - Shop Now -" | Low | Under 60 chars, brand voice. |
| Meta description | 150 chars ✔ | — | — |
| H1 | "Shapewear for women" ✔ | Low | Capitalise. |
| Structured data | CollectionPage, ItemList, BreadcrumbList, Organization, FAQPage ✔ | — | Strong. Keep it in the redesign. |
| Headings | H3 "Filters" and "Filter" both exist; the FAQ questions are H3 ✔ | Low | Filters shouldn't be headings. |
| OG image | Generic WhatsApp image, the same as home | Medium | Collection-specific share image. |
| Image alt | All product images in `products.json` have `alt: null`; the LCP image's alt is "UNDERNEAT" | Medium | Descriptive alt from product title + colour. |
| DOM size | 4,230 (mobile) – 4,351 (desktop) elements | Medium | Lighter cards; render filter drawer markup once, not twice (the crawl text shows the whole filter list duplicated). |

## 6. Performance (`live-collection-*.json`)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | **74** | 67 |
| Accessibility | 82 | **67** |
| Best practices | 100 | 56 |
| LCP | **5.3 s** | **5.9 s** |
| CLS | 0.071 | 0.001 |
| Page weight | 1,352 KiB | 9,588 KiB |

| # | Issue | Sev. | Fix |
|---|---|---|---|
| C-P1 | LCP 5.3 s (mobile) / 5.9 s (desktop). The LCP element is a product image (`DSC00568.jpg`) served from a 5000 px-tall crop. | High | Eager-load only the first row with correct `srcset`/`sizes`; lazy-load the rest. |
| C-P2 | Desktop: 1.1 MB unused JS, 3.5 s main-thread work, GTM 1.2 MB, shipway.com blocking 93 ms. | High | As home H-P2. |
| C-P3 | Accessibility 67 on desktop: unlabeled form fields (filters), `aria-hidden` elements with focusable children (the duplicated filter drawer), icon buttons without names, small tap targets, zoom disabled. | High | Proper `<label>`s, one filter component, `inert` on hidden drawers, zoom allowed. |
| C-P4 | CLS 0.071 on mobile (cards shifting as swatches or ratings load). | Low | Reserve space for the rating row and swatches. |
