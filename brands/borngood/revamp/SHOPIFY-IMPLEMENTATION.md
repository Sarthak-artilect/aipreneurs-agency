# Born Good: Shopify implementation plan

How the preview (`clients/borngood/preview/`) becomes a live Online Store 2.0 theme on borngood.in. Every preview section carries a `Shopify port:` comment in `preview/src/sections/<name>/section.js`; this file collects them into one plan.

**Approach.** A custom OS 2.0 theme (JSON templates + sections + blocks), built from scratch on Shopify's theme conventions, not a re-skin of the current theme. Each preview page is already ordered like a template JSON (`preview/src/pages/home.js`, `collection.js`, `product.js`), so the templates below map one to one. Sections render in Liquid on the server, which also fixes the preview's main speed gap (§6, risk 2).

Effort is in **developer-days for one experienced Shopify theme developer**, an estimate from the size of each preview section (its JS and CSS line counts) and what it needs from Shopify. Treat it as ± 20 %; it is not a quote.

---

## 1. Templates

| Template | Sections in order |
|---|---|
| `templates/index.json` | hero-wave-wash · trust-strip · shop-by-room · product-rail · proof-wall · buy-once · testimonials · founder · faq · newsletter · closing-cta |
| `templates/collection.json` | main-collection-banner · main-collection-product-grid · compare-table · collection-bundles · next-rooms · recently-viewed |
| `templates/product.json` | main-product · product-highlights · product-buy-once · product-how-to-use · product-details · product-reviews · product-faq · product-recommendations · product-recently-viewed |
| `sections/header-group.json` / `footer-group.json` | announcement-bar · header / footer |

The same `collection.json` and `product.json` serve every room and every product: the room colour comes from a collection metafield, so the other five rooms get the same page for free once their data is in (§4).

---

## 2. Section map and effort

### Shell (every page)

| Preview section | OS 2.0 section / snippets | Blocks and settings | Days |
|---|---|---|---|
| Foundation (`styles/`, `lib/room.js`, `lib/motion.js`, `lib/wave.js`, `lib/components/store-card.js`, `lib/pack-sheet.js`) | `layout/theme.liquid`, `snippets/product-card.liquid`, `snippets/pack-sheet.liquid`, `assets/wave.svg`, `assets/motion.js` | Theme settings (§3); `<html data-room>` from the page's room metafield; cross-page wave wipe (View Transitions, CSS only) | 3 |
| `header` | `announcement-bar.liquid` + `header.liquid` (+ `menu-drawer`, predictive search) | Announcement: 3 text blocks, static. Menu: linklist of 6 room collections + "Our story", in-stock count per room. Search: Shopify predictive search API | 2 |
| `footer` | `footer.liquid` | Linklists `footer-rooms`, `footer-company`, `footer-policies`; contact, social and payment icons from shop settings. The preview's open-questions block is removed at launch | 0.5 |
| Bag drawer (`lib/bag.js`) | `snippets/cart-drawer.liquid` + Cart AJAX API | Pack switch per line (change the line's variant), quantity, subtotal, free-shipping wave to the threshold setting, replacement line, help line | 2 |
| Sticky bars (`lib/sticky-bar.js`) | `snippets/sticky-bar.liquid` | "shop all N products" on home and collections; "Add to bag · price" + Buy now on products | 0.5 |
| Events (`lib/track.js`, `design/MEASUREMENT.md`) | `data-track` attributes + Shopify Customer Events (custom pixel) | Same event names as the preview; GA4 and Meta through the pixel | 1 |
| | | **Shell total** | **9** |

### Home

| Preview section | OS 2.0 section | Blocks and settings | Days |
|---|---|---|---|
| `wave-wash` | `hero-wave-wash.liquid` + `assets/wave-wash.js` | 4 room blocks (product, variant, job word, ground); heading, sub, CTA link, proof line. Hero markup and first photo in Liquid; the scroll wash, snap and room index in JS | 3 |
| `home-trust` | `trust-strip.liquid` | One text block per promise | 0.25 |
| `room-tiles` | `shop-by-room.liquid` | Blocks: collection, image, reason text, ground select; "from ₹" = lowest available price | 0.75 |
| `best-sellers` | `product-rail.liquid` | Collection picker (`bestsellers`), heading, sub, limit | 0.5 |
| `proof-wall` | `proof-wall.liquid` | Heading lines; blocks: figure, label, quote, source; two list blocks | 1 |
| `bottle-once` | `buy-once.liquid` | Product + variant list for the pack ladder (₹/litre and loads as computed values); collection picker for bundles; offer line | 1.5 |
| `good-feedback` | `testimonials.liquid` | Blocks: name, quote, optional photo; summary text | 0.5 |
| `founder` | `founder.liquid` | Image, origin text, quote, name, role, source link | 0.25 |
| `home-faq` | `faq.liquid` | Question + answer blocks; outputs FAQPage structured data | 0.5 |
| `capture` | `newsletter.liquid` | `{% form 'customer' %}` with the newsletter tag; consent text setting | 0.5 |
| `clean-day` | `closing-cta.liquid` | Heading (the tagline), button link, trust line | 0.75 |
| | | **Home total** | **9.5** |

### Collection (all rooms)

| Preview section | OS 2.0 section | Blocks and settings | Days |
|---|---|---|---|
| `coll-hero` | `main-collection-banner.liquid` | `collection.title`, count of available products, one-line text setting, room ground | 0.5 |
| `coll-shop` | `main-collection-product-grid.liquid` (+ `job-chips`, `facets`, `product-card`) | Job chips = product tags; filter sheet = Search & Discovery filters (pack size, fragrance, price); sort = `sort_by`, plus "₹ per litre" from a metafield; wave sort (GSAP Flip) | 3 |
| `coll-compare` | `compare-table.liquid` | Blocks: product, "for" text, dose text; prices from variants | 1 |
| `coll-bundle` | `collection-bundles.liquid` | Product pickers; saving computed from `compare_at_price`; offer text with its tag | 0.5 |
| `coll-next` | `next-rooms.liquid` | Two collection blocks: image, ground, reason | 0.5 |
| `coll-recent` + `pdp-recent` rail | `recently-viewed.liquid` + `assets/recently-viewed.js` | localStorage handles; cards from `/products/<handle>.js` | 0.5 |
| | | **Collection total** | **6** |

### Product (all products)

| Preview section | OS 2.0 section | Blocks and settings | Days |
|---|---|---|---|
| `pdp-main` | `main-product.liquid` (+ `product-gallery`, `variant-pills`, `delivery-block`, `sticky-atc`) | Pills from `product.options_with_values`, unavailable combinations hidden; pack photo = `variant.featured_media`; ₹/litre and loads; Add to bag + Buy now; policy line; delivery block; pincode check from a metaobject once the client supplies the data | 4 |
| `pdp-highlights` | `product-highlights.liquid` | 4 icon + text blocks; "what it cleans" text | 0.5 |
| `pdp-once` | `product-buy-once.liquid` | The product's variants as ladder rows; litres, loads, ₹/litre (computed, labelled); pour scene in JS | 2 |
| `pdp-dose` | `product-how-to-use.liquid` | Two dose texts + caution text from product metafields | 0.25 |
| `pdp-details` | `product-details.liquid` | Description; ingredients as a metaobject list (13 rows); USDA and Bureau Veritas lines; certificate file fields once supplied | 1 |
| `pdp-reviews` | `product-reviews.liquid` | Judge.me widget, styled to the theme; summary from Judge.me metafields | 1 |
| `pdp-faq` | `product-faq.liquid` | Question/answer list from a product metafield | 0.25 |
| `pdp-pairs` | `product-recommendations.liquid` | Complementary products (Search & Discovery) or a product-list metafield | 0.5 |
| `pdp-recent` (help + share part) | `product-recently-viewed.liquid` | Help line from shop settings; native share | 0.5 |
| | | **Product total** | **10** |

### Data, set-up and launch

| Work | Days |
|---|---|
| Catalogue data: metafields (dose ml per product, litres per variant, room ground per collection, pack photo per variant), ingredient metaobjects, job tags, room collections, menu, 3 redirects | 2 |
| QA and launch: real phones and the 4K monitor, Lighthouse on a hosted dev theme, motion parity, accessibility, theme-editor check of every section, `cro-probe --url` on the dev theme | 3 |
| **Data and launch total** | **5** |

### Total

| Part | Days |
|---|---|
| Shell | 9 |
| Home | 9.5 |
| Collection (all rooms) | 6 |
| Product (all products) | 10 |
| Data, set-up, launch | 5 |
| **Total** | **39.5 developer-days** (about 8 working weeks for one developer; ± 20 %) |

Not in this estimate: other pages (Our story, blog, policies, account, search results page), which take the new shell and plain sections; and anything that waits on the client's answers (§5).

---

## 3. Theme settings

| Group | Settings |
|---|---|
| Colours | 5 room grounds and inks (laundry sky, floors blush, kitchen butter, hands lilac, pests), `--forest` button, `--bottle` cream, `--metal` wave |
| Type | Young Serif (headings) and Bricolage Grotesque (text, variable), both self-hosted woff2; no Google Fonts call |
| Announcement | 3 lines, static (no auto-rotate) |
| Promises | Free-shipping threshold (Rs. 299) and fee (Rs. 49); dispatch line; replacement line; COD line. One source for the trust strip, policy line, bag drawer and delivery block |
| Contact | Phone, hours, email, WhatsApp (empty until supplied) |
| Motion | On / off switch per signature moment; reduced motion is always respected |
| Offers | Offer lines with an "as on the live site" tag until the client confirms them |
| Analytics | Pixel IDs live in Customer Events, not in theme code |

---

## 4. Apps: keep it minimal

| Need | Use | Why |
|---|---|---|
| Reviews | **Judge.me** (already in use) | 2,976 reviews stay; widget restyled, star summary from its metafields |
| Filters, complementary products | **Shopify Search & Discovery** (free, by Shopify) | Pack size, fragrance and price filters; "pairs with" lists |
| Newsletter | Native customer form | No app needed |
| Bundles and offers | Native automatic discounts | No app needed once the client picks which offers are live |
| Analytics | Native Customer Events | GA4 and Meta without theme scripts |
| Recently viewed, pincode check, bag drawer | Theme code | No app needed |

Apps on the live site to decide on with the client: **Shopflo** (checkout; its code loads about 1 MB and 43 requests on pages with no checkout, `audit/report/home.md`), **Tawk.to** (chat; its session call fails with HTTP 400 and no bubble shows), Microsoft Clarity, X pixel.

---

## 5. Risks

| # | Risk | What we do |
|---|---|---|
| 1 | **Fonts.** The preview self-hosts Young Serif and Bricolage Grotesque (latin subsets, 12–56 KB each, `preview/public/fonts/`). The live site uses "Aquino Demo", whose licence is unknown (`DESIGN-DIRECTION.md` §6, item 19) | Ship the two self-hosted woff2 files in `assets/`, preload the two the first screen uses, metric-matched fallbacks; drop Aquino Demo |
| 2 | **Motion budget.** GSAP, ScrollTrigger and Flip are about 64 KB gzipped in the preview's shared bundle; on phones they delay the first paint of home and Clothing Care (LCP 2.7 s and 2.8 s locally against a 2.5 s target, `audit/report/BEFORE-AFTER.md`) | Render every hero in Liquid; load the motion code after first paint (`defer` + idle); load Flip only on collections; inline critical CSS. Re-measure on the hosted dev theme before launch |
| 3 | **Third-party code comes back.** The preview's 95–98 phone scores load 0 third-party requests; live, third-party code blocks the page for 2.8 s on home and 2.7 s on the product page (Shopflo, Google tags, Facebook, Clarity; `audit/report/home.md`, `product.md`) | Pixels only through Customer Events; Shopflo code only at checkout; re-run Lighthouse with the real apps installed |
| 4 | **Empty-feed collections.** 6 collections return no products in the feed: `hand-wash`, `five-litre-packs-born-good`, `refill-packs-born-good`, `buy-one-get-one`, `all-detergents1`, `5-gst` (`source/collections.json`). The "Refills & 5 L" room runs on `eco-friendly-2l-refill-packs` because the refill and 5-litre collections are empty | Build real automated collections (by tag or variant option) for Refills & 5 L and Hand Wash before launch; hide any room with 0 available products |
| 5 | **3 dead menu links.** 4 menu items point at 3 product URLs not in the catalogue (glass and multi-purpose cleaner, concentrated tap and shower cleaner, concentrated toilet bowl cleaner) | Menu rebuilt from in-stock collections only; 301 redirects for the 3 URLs to their room (client confirms: bring back or retire) |
| 6 | **Offers conflict.** Four offers show at once on the live site and "5L cans from just Rs. 549" matches no can (₹499, ₹569) | Only the offers the client confirms go live, as native discounts; until then the announcement shows shipping and dispatch facts |
| 7 | **Feed data gaps.** Product types are unreliable (job chips need tags); Brazilian Rosewood lacks 3 packs; some multi-packs cost more than singles (`design/CRO-SPEC.md` §2) | Tags and metafields in the data step; the client settles the price oddities before ₹/litre goes live |
| 8 | **Shared review count.** "438 reviews" is pooled across grouped products in Judge.me | Keep Judge.me's own grouping line wherever the count shows |
| 9 | **Placeholders.** 4 / 1 / 3 `[needs client input]` tags remain on home / collection / product (`audit/cro-probe/*.json`) | None goes live: each is filled with the client's answer or the element is removed |
