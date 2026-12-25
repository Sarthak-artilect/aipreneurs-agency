# MidNight Angels by PC: Shopify implementation (OS 2.0)

How the Sleep to Slay preview (`preview/src/sections/*`, `preview/src/lib/*`) maps onto a Shopify Online Store 2.0 theme. Each section file names its Liquid target in a `Shopify port:` comment. This table collects them.

**Base:** a fresh Dawn (latest) fork as a new unpublished theme. The live store already runs on a Dawn-style theme with a cart drawer, so it is a low-risk swap. Build on a dev theme, preview with the share link, then publish. Templates: `index.json`, `collection.json` (also used by `all-sleepwear-women`), `product.json` (used by every T-shirt PJs product).

## 1. Section → section / block map

Effort = developer days for one experienced Shopify dev, including phone and reduced-motion versions and QA.

### Shell (every page)
| Preview | Shopify | Blocks / settings | Days |
|---|---|---|---|
| `header` (announcement, header, menu, search) | `sections/announcement-bar.liquid`, `sections/header.liquid`, `snippets/menu-drawer.liquid`, predictive search (`/search/suggest`) | Announcement: 3 text blocks (tap/swipe, no autoplay). Menu: linklist `main-menu` cut to 7 items; counts = `collection.products_count`. Sleep/Slay pill from `data-mode` | 2.0 |
| `lib/bag.js`, `lib/quick-add.js`, `lib/fold.js` (bag drawer, size sheet, fold-into-bag) | `snippets/cart-drawer.liquid` + `assets/bag.js` on the Ajax Cart API (`/cart/add.js`, `/cart/change.js`); `snippets/quick-add.liquid` (product form) | Policy lines and the twin suggestion as theme settings | 2.0 |
| `home-bar`, `col-bar`, `pdp-bar` (sticky phone bars) | `snippets/sticky-bar.liquid`, `snippets/sticky-atc.liquid` | Label + target per template | 1.0 |
| `footer` | `sections/footer.liquid` | Linklists `main-menu`, `footer`; contact, social, payment icons from `settings_schema.json` | 0.5 |
| `lib/mode.js`, `lib/kinetic.js`, `lib/track.js`, `lib/motion.js` (Sleep/Slay mode, kinetic words, events, GSAP) | `assets/mode.js`, `assets/kinetic.js` + `snippets/kinetic-word.liquid`, `assets/track.js` (same `dataLayer` names as `design/MEASUREMENT.md`), GSAP + ScrollTrigger + Flip from `assets/` | Page default mode per template (product = slay) | 1.5 |
| `lib/card.js` (store card with print window + quick add) | `snippets/product-card.liquid` | Image 2 = second media or an "image override" metafield; chest-print x/y as product metafields | 1.0 |

### Home (`templates/index.json`)
| Preview | Shopify section | Blocks / settings | Days |
|---|---|---|---|
| `home-getup` (The Get-Up hero) | `sections/hero-get-up.liquid` | Blocks: set × 3 (product, flat-lay image, worn image, chest-print x/y). Settings: heading, proof line, primary + secondary link | 2.5 |
| `home-trust` | `sections/trust-strip.liquid` (also a snippet reused on collection) | Blocks: text × 4 | 0.25 |
| `home-portals` ("Which one is mine?") | `sections/shop-by-who.liquid` | Blocks: collection + image × 6 | 0.5 |
| `home-sleep` (chapter SLEEP) | `sections/chapter-rail.liquid` | Settings: word, accent, quote, product list (or collection) | 0.75 |
| `home-slay` (chapter SLAY + shop the look) | `sections/chapter-look.liquid` | Settings: word, quote, look image, collection; block: hotspot (product, x, y) | 1.0 |
| `home-studio` (print studio tags) | `sections/print-studio.liquid` | Settings: image; blocks: tag text × 4 | 0.5 |
| `home-match` (chapter MATCH) | `sections/make-it-a-match.liquid` + `snippets/match-pair.liquid` | Blocks: product + twin product; links to matching collections | 1.5 |
| `home-offers` | `sections/offers-band.liquid` | Blocks: title, text, small print, link × 3 | 0.25 |
| `home-founders` (1500/- tag) | `sections/founders-band.liquid` | Settings: tag text, story, names, image slot; block: review (verbatim) | 0.75 |
| `home-faq` | `sections/faq.liquid` | Blocks: question + answer (richtext) | 0.25 |
| `home-capture` | `sections/newsletter.liquid` | `{% form 'customer' %}`, tag `newsletter`; consent text setting | 0.25 |
| `home-closing` | `sections/closing-cta.liquid` | Settings: line, two links | 0.25 |

### Collection (`templates/collection.json`)
| Preview | Shopify section | Blocks / settings | Days |
|---|---|---|---|
| `col-head` (H1 with the line word, count, fact line) | `sections/main-collection-banner.liquid` | `collection.title` split, `products_count`, fact line from a collection metafield | 0.75 |
| `col-shop` (Wardrobe Switch, filters, sort, trust line, grid, look tiles, Make it a Match band) | `sections/main-collection-product-grid.liquid` + `snippets/facets.liquid`, `snippets/product-card.liquid`, `snippets/trust-strip.liquid`, `snippets/match-pair.liquid` | Wardrobe chips = Search & Discovery filter on a cleaned "line" metafield (or product type); size filter from the Size option; block "look" (product, x, y) | 3.5 |
| `col-next` | `sections/shop-next.liquid` | Blocks: collection + image × 3 | 0.25 |
| `col-recent` | `sections/recently-viewed.liquid` | JS reads localStorage, fetches cards via the Section Rendering API | 0.5 |

### Product (`templates/product.json`)
| Preview | Shopify section | Blocks / settings | Days |
|---|---|---|---|
| `pdp-main` (breadcrumb, gallery + zoom, title, rating, price, sizes, qty, buttons, policy lines, help + share) | `sections/main-product.liquid` | Blocks: breadcrumb, media gallery, title, rating (Judge.me app block), price, variant pills, quantity, buy buttons, policy text, help + share. Kinetic name once on load | 3.0 |
| `pdp-match` (Make it a Match) | `snippets/make-it-a-match.liquid` as a block of `main-product` | Twin = product reference metafield `custom.kids_twin`; "Add both" posts two items to `/cart/add.js` | 1.5 |
| `pdp-highlights` | `sections/product-highlights.liquid` | 4 blocks, text from a product metafield (list) | 0.25 |
| `pdp-details` (open details + size chart) | `sections/product-details.liquid` | `product.description` + size chart page as a page-reference metafield | 0.5 |
| `pdp-delivery` | `sections/product-delivery.liquid` | Collapsible rows; first row a fact table from settings | 0.5 |
| `pdp-reviews` | `sections/product-reviews.liquid` | Judge.me app block | 0.25 |
| `pdp-faq` | `sections/faq.liquid` (product instance) | Blocks: question + answer | 0.25 |
| `pdp-more` | `sections/related-products.liquid` | The product's line collection, minus itself | 0.5 |
| `pdp-recent` | `sections/recently-viewed.liquid` (shared) | — | 0.25 |

### Totals
| Part | Days |
|---|---|
| Shell + shared code | 8.0 |
| Home | 8.75 |
| Collection | 5.0 |
| Product | 7.0 |
| Data setup (metafields, filters, menu, size-chart pages), QA on real phones, speed pass, launch | 4.0 |
| **Total** | **≈ 33 dev-days** (about 6–7 weeks for one developer; about 4 weeks with two) |

## 2. Theme settings (`config/settings_schema.json`)

| Group | Settings |
|---|---|
| Colours | Sheet cream, Angel pink, ink, blush, gingham red, sea (tokens from `design/DESIGN-DIRECTION.md` §2) |
| Type | Anybody (variable, display) + Figtree (body, tabular numbers), self-hosted in `assets/` |
| Policies | Shipping line, returns line, COD line, sale line, delivery line: one place, used by every button, the bag and the sticky bars |
| Contact | One WhatsApp number + prefilled message, one support email, address, Instagram, Facebook |
| Payment | Payment icons list (client to choose) |
| Motion | On/off for the Get-Up and kinetic words (reduced motion always respected) |
| Tracking | `dataLayer` on/off; GTM container id |

**Metafields to create:** `custom.kids_twin` (product reference), `custom.line` (single line text, for the Wardrobe Switch filter), `custom.highlights` (list), `custom.size_chart` (page reference), `custom.print_x` / `custom.print_y` (decimal, chest-print point), `custom.fact_line` (collection).

## 3. Apps (minimal)

| Need | App | Note |
|---|---|---|
| Reviews | **Judge.me** (already on the store) | Use its app blocks for the rating line and the reviews section. Fix the pooled "214 reviews" count first |
| Size chart | **No app**: a page-reference metafield per product line | The store already has the size-chart pages. An app is only needed if they want per-variant charts |
| Filters | Shopify **Search & Discovery** (free, by Shopify) | Size, line, price |
| Checkout, COD, returns | Keep the current ones (GoKwik, Razorpay, the returns portal) | Load checkout scripts only at checkout, not on listing pages (they cost ~1.3 MB on every page today) |

## 4. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Third-party scripts (GTM, Clarity, Meta pixel, GoKwik, Razorpay, Sentry) slow the new theme back down | High | Load tags after interaction; checkout scripts only at checkout; Lighthouse mobile gate before publish |
| The flat-lay "white removal" (`mix-blend-mode: multiply`) breaks in some Safari builds | Medium | Fallback in the direction: cut-out versions of the 3 flat-lays made at build |
| Product data is messy (type values, sizes up to 6XL on some lines, no line field) | Medium | Clean the `custom.line` metafield once (bulk edit / CSV) before the filters go live |
| Kids twins exist only for some prints | Low | Make it a Match renders only when `custom.kids_twin` is set |
| Policy conflicts (COD, returns, sale items) | High (trust) | One answer from the founders, stored once in theme settings, used everywhere |
| Pooled review counts | Medium | Judge.me export and per-product counts before launch |
| Many photos are night shots | Low | Curation rule: daylight photo first in heroes, chapter leads and the first gallery slot (image-override metafield) |
| Apps inject their own widgets (WhatsApp bubble, video tile) over the buy path | Medium | Turn off floating widgets on product pages; WhatsApp stays an inline link |
