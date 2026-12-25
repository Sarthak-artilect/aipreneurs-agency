# SARKAR: Shopify implementation plan

How the concept preview (`preview/src/sections/*`) becomes an Online Store 2.0 theme. Every preview section carries a `Shopify port:` comment naming its Liquid file; this table collects them.
Base theme: **Dawn** (or the store's current OS 2.0 theme if it is Dawn-based), with new sections added; no page builder app.
Effort: developer-days for one experienced Shopify developer, including QA on phones. S ≤ 0.5 d · M 1–2 d · L 3–5 d.

## 1. Section map

### Sitewide
| Preview section | OS 2.0 section / snippet | Blocks and settings | Data | Effort |
|---|---|---|---|---|
| `header` (+ service bar) | `sections/header.liquid` + `sections/announcement-bar.liquid` in the header group; `snippets/menu-drawer.liquid` | Announcement text blocks (ticker under 390 px); menu = `main-menu`; piece-colour dot from the template's `piece` | Navigation, shipping lines | M |
| `footer` | `sections/footer.liquid` | Menu blocks: `fragrances`, `company`, `policy`; contact + social from theme settings; sign-off text "THE ONE & ONLY" | Linklists, settings | S |
| The Piece Travels (card → product) | `snippets/card-product.liquid` + `assets/view-transitions.js` | `view-transition-name` per product handle | — | S |

### Home (`templates/index.json`)
| # | Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|---|
| 1 | `hero-one-and-only` | `sections/hero-one-and-only.liquid` (new) | Settings: eyebrow, heading, landing line, skip-link text. **4 blocks** = product picker + persona image + bottle box (4 range settings: x, y, w, h %) + cut-out image. End state (The Four with prices + ATC) rendered in Liquid; GSAP only rewinds and plays it | **L** |
| 2 | `full-board` | `sections/featured-product.liquid` (Dawn) | Product = `the-legacy-set-4-20ml`; richtext lead; optional tester-offer block | S |
| 3 | `piece-chapter` ×4 | `sections/piece-chapter.liquid` (new) | Settings: `piece` select (throne/regal/noble/orion), product picker, desktop + phone scene images; notes, wear time and occasion line from product metafields | M |
| 4 | `make-a-move-teaser` | `sections/duo-moves.liquid` (new) | Blocks: product = each named duo; pair read from `custom.pair` | S |
| 5 | `piece-finder` | `sections/piece-finder.liquid` (new) | Blocks: answer text → product; result shows the product's moves via `custom.pair` | M |
| 6 | `identity` | `sections/founder-note.liquid` (new) | Label, richtext body, signature | S |
| 7 | `review-board` | `sections/reviews-summary.liquid` (new) | Per-product blocks reading the Judge.me metafields (count, distribution) + 3 picked review texts | M |
| 8 | `gift-strip` | `sections/featured-collection.liquid` (Dawn, strip style) | Collection = `perfume-gift-sets`, limit 2 | S |
| 9 | `promise-band` | `sections/promise-band.liquid` (new) | Text blocks: label + richtext; links to policy pages | S |

### Collection (`templates/collection.json`, used by `shop-all`)
| # | Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|---|
| 1 | `board-header` | `sections/main-collection-banner.liquid` (restyled) | H1 setting, `collection.products_count`, jump-chip blocks | S |
| 2 | `filter-bar` | `snippets/facets.liquid` inside the grid section | Shopify Search & Discovery filters: product type / tag "family", price | M |
| 3 | `the-four-grid`, `the-moves-grid`, `full-board-grid` | `sections/main-collection-product-grid.liquid` with three block groups (parfums, duos, sets) + `snippets/card-product.liquid`, `card-set.liquid` | Group by product type or a `custom.group` metafield | M |
| 4 | `make-a-move` | `sections/duo-builder.liquid` (new) | 4 piece blocks (product pickers) + 5 move blocks (duo product + pair). Unmatched pairs link to `/pages/pack-of-2`. Add to Cart via the Ajax Cart API | **L** |
| 5 | `returns-note` | `sections/collection-policy-note.liquid` (new) | Richtext blocks; `shop.policies` link | S |
| 6 | `collection-copy` | `sections/collection-copy.liquid` (new) | Collapsible `collection.description`; FAQ blocks → FAQPage JSON-LD | S |

### Product (`templates/product.json`)
| # | Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|---|
| 1 | `pdp-main` + `sticky-move-bar` | `sections/main-product.liquid` (Dawn, restyled) + `snippets/sticky-atc.liquid` | Blocks: title, rating (Judge.me badge), price (sale + compare-at), piece switch (sibling products), buy buttons, service line; gallery in live order | M |
| 2 | `rank-by-rank` | `sections/product-notes.liquid` (new) | Metafields `custom.notes_top`, `notes_heart`, `notes_base`, `custom.wear`; cut-out image setting (also used as the CSS mask) | M |
| 3 | `spec-squares` | `sections/product-specs.liquid` (new) | Label + value blocks with metafield dynamic sources | S |
| 4 | `pdp-details` | `sections/product-details.liquid` (Dawn collapsible content) | Description, How To Apply, FAQs, Shipping, Refunds, Legal Information | S |
| 5 | `layer-with` | `sections/product-pairings.liquid` (new) | Product list = duos whose `custom.pair` contains this product, then the other three parfums | S |
| 6 | `pdp-reviews` | `sections/product-reviews.liquid` (Judge.me widget, restyled) | Summary, distribution, list; text-first sort; critical reviews kept | S |
| 7 | `full-board` | Reuses `featured-product.liquid` | Legacy Set | — |

**Sections total:** about 9 new sections + 6 restyled Dawn sections. **Effort: ≈ 22–28 developer-days** (heaviest: the home hero and Make a Move), plus 3–4 days of QA on real phones and content entry.

## 2. Metafields and theme settings

| Item | Type | Used by |
|---|---|---|
| `custom.piece` (product) | single-line text: throne / regal / noble / orion | Colour accent (`data-piece`), chapters, cards |
| `custom.pair` (duo products) | list of product references (2) | Moves, Make a Move, Layer with, piece finder |
| `custom.notes_top` / `notes_heart` / `notes_base` | list of single-line text | Rank by Rank, chapters |
| `custom.wear` | single-line text, verbatim ("up to 8 hours") | Chapters, specs, cards |
| `custom.occasion`, `custom.smells_like`, `custom.triplet` | single-line text, verbatim | Chapters, piece finder, cards |
| `custom.cutout` | file (WebP with alpha, 480w + 720w) | Hero, cards, Rank by Rank |
| Theme colour settings | 4 piece colours × body / deep / lit + ivory, ebony, stone, rule (direction §2) | All sections via CSS variables |
| Typography | Unbounded (variable 300–800), Hanken Grotesk 400–600, Martian Mono 400–500, **self-hosted** in `assets/` with preload | All |
| Motion setting | Theme toggle "Enable scroll animations" (default on); `prefers-reduced-motion` always respected | Hero, Rank by Rank |

## 3. Apps (keep it minimal)

| Need | App | Note |
|---|---|---|
| Reviews | **Judge.me** (already installed) | Restyle via its CSS variables; read counts from its metafields. Remove the default teal |
| Filters | **Shopify Search & Discovery** (free, by Shopify) | Family + price filters on `shop-all` |
| Analytics | One GTM container + one GA4 property | Replaces today's six Google tags (audit S-1) |
| Bundles for un-named pairs | Keep the existing `/pages/pack-of-2` flow, or **Shopify Bundles** (free) | Decision pending on retiring the 65 pack-of-N SKUs |

No page builder, no slider app, no animation app. GSAP (ScrollTrigger + Flip, free for commercial use) is loaded from `assets/` after first paint; Lenis smooth scroll on desktop only.

## 4. Performance rules for the theme

- Every section renders in Liquid; JavaScript only adds motion. The hero's end state (H1, The Four with prices and Add to Cart) is in the HTML.
- Fonts self-hosted and preloaded; no Google Fonts request (the preview's main mobile delay; see `audit/report/BEFORE-AFTER.md`).
- Images through `image_url` + `image_tag` with `widths` and `sizes`; persona crops ≤ 70 KB on phones; no autoplay video.
- Targets: mobile performance ≥ 85, LCP ≤ 2.5 s, CLS < 0.1, accessibility ≥ 95.

## 5. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Use of Bhuvan Bam's likeness in the hero not approved | Hero loses its people layer | Hero blocks accept a bottle-only image; the board and fold still work |
| Hero scroll sequence feels long on phones | Visitors skip the shop | "Skip to The Four" link, tap-to-jump row, a `short` length setting (180 % instead of 260 %) |
| Judge.me doesn't expose averages / distributions as metafields on the current plan | Review board needs manual numbers | Use the Judge.me widget as is, restyled; show counts only |
| 65 hidden pack-of-N products stay public | Duplicate prices for the same pair, SEO noise | Unpublish or noindex + 301 to the named duos (client decision) |
| Content conflicts on the live store ("Eau de Parfum" vs "parfum at 25%", Noble's family label, three support numbers, "Confiner") | Inconsistent claims carry into the theme | Resolve before content entry; the list is in `PITCH.md` and `design/DESIGN-DIRECTION.md` §6 |
| Cut-out quality | Small cut-outs look soft on large phones (seen on Orion at 390 px) | Re-export 480w / 720w cut-outs from the original pack shots |
| Cross-document View Transitions are new in browsers | Not available in some browsers | Plain navigation as fallback; nothing depends on it |
