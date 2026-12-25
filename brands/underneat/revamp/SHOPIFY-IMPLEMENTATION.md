# Underneat — Shopify implementation plan (Online Store 2.0)

Maps every section of the concept preview (`preview/src/sections/`) to a Shopify OS 2.0 section or block. Each preview section already names its Liquid file in a `Shopify port:` comment. Effort figures are estimates in developer-days for one experienced Shopify theme developer, including QA on mobile.

## Approach

- **New custom theme section set on the current theme, or a fresh OS 2.0 base?** Recommended: a fresh OS 2.0 base (Dawn-derived, stripped), with the sections below as custom sections. The live theme carries the duplicate `Modal` script, the `Unexpected token '--'` error and the zoom lock (`audit/report/home.md` H-P3, H-P4; `product.md` P-P3); starting clean avoids inheriting them.
- **Templates:** `index.json`, `collection.json` (+ `collection.shapewear.json` for the outfit chips), `product.json` (+ `product.shapewear.json` for the fit and how-it-works sections).
- **Data stays in Shopify:** products, variants, prices, collections, policies, the reviews app. The preview's hand-made lists (`src/lib/curation.js`: 9 AM / 9 PM picks, outfit lists) become collections or product metafields the team can edit.

## Theme settings to expose (`config/settings_schema.json`)

| Group | Settings |
|---|---|
| Colours | Day scheme (cream `#fff9ee`, cocoa `#5e3023`, coral `#ef6f4d`, blush `#fff4f2`, taupe `#c8b0a1`, clay `#b4533f`); Evening scheme (night `#4a2419`, cream, coral, cocoa, sand `#dab49d`) as two OS 2.0 colour schemes |
| Typography | Display: Fraunces; Body: DM Sans; Mono: DM Mono, self-hosted in `assets/` (not the Google Fonts stylesheet, see Risks) |
| Brand | Logo (`logo-1.webp`), Under Club lock-up, swirl graphic, favicon |
| Contact & social | WhatsApp +91 7428 626 444, customercare@underneat.in, Instagram, YouTube, LinkedIn (from `pages__contact-us.md`, footer links) |
| Commerce | Free-shipping threshold text (one value used everywhere, once the client confirms ₹999 vs ₹1000); COD note |
| Motion | Toggle "day → evening shift on home" (on by default); respects reduced motion regardless |

## Section map

| # | Preview section | Page | Shopify section / blocks | Settings / data | Effort (days) |
|---|---|---|---|---|---|
| 1 | `header` | all | `sections/header.liquid` + `announcement-bar.liquid`, `snippets/mega-menu.liquid`, `snippets/menu-drawer.liquid` | Menus `shop-by-need`, `shop-by-type` (real collections only, no search links); counts from `collection.products_count` | 2 |
| 2 | `footer` | all | `sections/footer.liquid` | Linklists `footer-customer-service`, `footer-policies`, `footer-brand`; contact + social from theme settings; always evening scheme | 1 |
| 3 | `home-hero` | home | `sections/hero-nine-am.liquid` | Heading, subheading, image, inset image, swirl image, 2 CTA links | 1 |
| 4 | `trust-strip` | home | `sections/trust-strip.liquid`, blocks: text + kind (policy / brand claim) | Brand claims shown as quotes | 0.5 |
| 5 | `shop-by-need` | home | `sections/shop-by-need.liquid`, blocks: collection + image | Count rule: products > ₹0, excluding items tagged `hide-from-counts` (the colour-split duplicates) | 1.5 |
| 6 | `hour-picks` | home | `sections/hour-picks.liquid` | Two collection pickers: `nine-am`, `nine-pm`; in-place toggle | 1.5 |
| 7 | `airflow` | home | `sections/fabric-feature.liquid` | Heading, text, image, collection link; composition field (empty until the client supplies it) | 0.5 |
| 8 | `day-to-night` | home | `sections/nine-pm-plan.liquid` + `assets/scheme.js` | Colour scheme setting "evening"; collection picker; image | 2 |
| 9 | `founder` | home | `sections/founder-band.liquid`, block: co-founder | Portrait image (awaiting client), name, text, 2 links | 0.5 |
| 10 | `brand-promise` | home | `sections/brand-promise.liquid` | Quote, small print, link | 0.25 |
| 11 | `collection-title` | collection | `sections/main-collection-banner.liquid` | `collection.title`, `collection.description`, product count | 0.5 |
| 12 | `returns-note` | collection | `sections/collection-policy-note.liquid` | Rich text + `shop.policies`; WhatsApp link from settings | 0.25 |
| 13 | `collection-grid` | collection | `sections/main-collection-product-grid.liquid` + `snippets/outfit-chips.liquid`, `snippets/facets.liquid`, `snippets/card-product.liquid` | Outfit chips from a product metafield `custom.outfits` (list); filters through Shopify Search & Discovery (tags for Need, product type for Style, tag for Compression, options, price, Airflow+ tag); sort via `sort_by` | 4 |
| 14 | `compression-legend` | collection | `sections/compression-legend.liquid`, blocks: level, description, best-for | Counts from tagged products | 0.5 |
| 15 | `fabric-note` | collection | `sections/collection-fabric-note.liquid`, collapsible blocks | Title + rich text | 0.25 |
| 16 | `collection-faq` | collection | `sections/collection-faq.liquid`, blocks: Q + A | Outputs FAQPage JSON-LD (keeps the current structured data) | 0.5 |
| 17 | `pdp-main` | product | `sections/main-product.liquid`, blocks: title, rating (reviews app), price, variant picker, compression snippet, buy buttons, policy notes | Media filtered by the selected Color: tag each image's alt with its colour (Shopify's variant-media convention), which also fixes the 953 missing alt texts | 3 |
| 18 | `pdp-fit` | product | `sections/product-fit.liquid` + `snippets/compression-meter.liquid`, `snippets/size-chart.liquid` | Compression from tags; size chart from a metafield `custom.size_chart` (table) | 1.5 |
| 19 | `pdp-how` | product | `sections/product-how-it-works.liquid`, blocks: label + rich text | How-to-wear image setting | 0.5 |
| 19b | `pdp-nine` | product | `sections/product-nine-to-nine.liquid`, blocks: 9 AM card + 9 PM card (image, label, text) | Switches the page to the evening scheme; brand hinge line from a shop metafield | 0.75 |
| 20 | `pdp-details` | product | `sections/product-details.liquid`, collapsible-content blocks | Care, shipping and returns pulled from `shop.policies` / one shared snippet so the PDP can't contradict the policy pages again | 1 |
| 21 | `pdp-pair` | product | `sections/product-recommendations-curated.liquid` | Two product-list metafields: `custom.wear_with`, `custom.alternatives` | 0.5 |
| 22 | `pdp-reviews` | product | `sections/product-reviews.liquid` | App block slot for the existing Nector reviews app | 0.5 |
| 23 | `pdp-bagbar` | product | `snippets/sticky-atc.liquid` inside `main-product` | Mirrors the main product form state; phones only | 1 |
| — | Shared engines (`lib/scheme.js`, `motion.js`, `sheet.js`, `sizing.js`, `card.js`) | all | `assets/*.js` as small ES modules; GSAP + ScrollTrigger + Flip from theme assets (no Lenis on mobile) | — | 2 |
| — | QA: Safari/Chrome/Firefox, 390 px, reduced motion, Lighthouse on staging | all | — | — | 2 |
| | **Total** | | | | **≈ 29 days** |

## Apps

Keep the stack small. Every app below was seen in the live site's network or footer (`audit/lighthouse/live-*.json`, `source/pages.json`).

| App | Keep? | Note |
|---|---|---|
| **Nector** (reviews, rewards) | **Keep** | Reviews, ratings and customer photos stay in Nector; load the widget lazily on scroll (it is 876 KB on the live PDP) |
| GoKwik (checkout) | Keep if it's the checkout of record | Checkout is outside the theme; confirm with the client |
| Return Prime (returns portal) | Keep | Linked from the footer "Raise Return/Exchange" |
| Shiprocket (order tracking) | Keep | Footer "Track Order" link |
| Google Tag Manager, Facebook pixel | Keep, load after interaction | GTM alone is 1.2 MB and 80–258 ms of blocking time on desktop |
| MoEngage, Shipway, bigatom.ai, nitrocommerce, JSDelivr-loaded scripts | **Review with the client** | Each adds script weight; keep only those with a measured job |
| Swym wishlist, Manifest AI "Underwoman" chat | Optional | One floating action at most (audit H-U7, P-U7) |

## Content and data work (client side)

- Merge or tag the colour-split listings (`strapless-butt-lifting-bodysuit-beige`, `high-waist-tummy-tucker-shorts-black`) with `hide-from-counts`.
- Add compression tags to the 10 untagged shapewear products.
- Fill `custom.size_chart` for shapewear (64 products state no size details).
- Supply the Airflow+ / Sensil composition, the founder photo, and the one true shipping wording.
- Write alt text per image (colour + view); the colour part also powers the colour-true gallery.

## Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Phone speed: the preview scores 73–78 on mobile because it renders in the browser | Could be misread as the expected Shopify score | Server-rendered Liquid, self-hosted fonts with preload, responsive `image_url` widths; measure on a staging theme before quoting a score (`audit/report/BEFORE-AFTER.md`) |
| Third-party apps re-add weight after launch | Gains erode within weeks | Agree an app budget (KB and count) and load marketing tags after interaction |
| Shipping/returns wording drifts again | The trust problem returns | One snippet sourced from `shop.policies`, used on PDP, collection and footer |
| Outfit chips and 9 AM / 9 PM lists need curation | Stale lists if nobody owns them | Metafields + collections the team edits in the admin; document the owner |
| Colour-true gallery depends on alt-text tagging | Wrong images per colour | Alt-tag convention checked in QA; fall back to the full gallery when no image matches |
| Day → evening shift on low-end phones | Jank during the colour transition | Pure CSS variable swap (no layout change); instant under reduced motion; theme setting to switch it off |
| Fonts from Google | Render-blocking (~850 ms in preview tests) | Self-host three families, subset to Latin, `font-display: swap` |
