# Mishmash Naturals: Shopify implementation plan

How the preview (`clients/mishmashnaturals/preview/`) becomes a live Online Store 2.0 theme on mishmashnaturals.com. Every preview section names its Liquid file in a `Shopify port:` comment at the top of `preview/src/sections/<name>/section.js` (and `lib/bag.js`, `lib/name.js`); this file collects them into one plan. Facts and copy stay as the preview has them: every line is sourced in its section's comment.

**Approach.** A custom OS 2.0 theme (JSON templates + sections + blocks), built on Shopify's theme conventions, not a re-skin of the current theme. Each preview page is already ordered like a template JSON (`preview/src/pages/home.js`, `collection.js`, `lib/product-page.js`). The preview prerenders every section into the HTML and lets JS add behaviour only; Liquid does the same on the server, so the first screen (H1, pouch image, price, Add to bag) arrives in the HTML as it does now.

**Effort** is per section for one experienced Shopify theme developer: **S** ≈ half a day, **M** ≈ 1–2 days, **L** ≈ 3–5 days. It is sized from each preview section's JS and CSS and what it needs from Shopify; treat it as an estimate (± 25 %), not a quote.

---

## 1. Templates

| Template | Sections in order |
|---|---|
| `templates/index.json` | hero-out-of-the-pouch · trust-strip · chapter-play · product-rail · chapter-colour · chapter-safe · proof · chapter-name (+ founder-note) · faq · newsletter · closing-cta |
| `templates/collection.json` | main-collection-banner · main-collection-product-grid · kit-ladder · bundle-offers · collection-next-step · recently-viewed |
| `templates/product.json` | main-product · product-highlights · product-into-the-pouch · product-whats-inside · product-details · product-reviews · product-faq · product-experts · product-recommendations · recently-viewed |
| `sections/header-group.json` / `footer-group.json` | announcement-bar · header / footer |

One `product.json` serves all 31 curated products, as in the preview: the sections read the product's metafields and hide themselves when a block has no data (Into the Pouch shows only on makeup kits; body care gets its own highlights and pairs). One `collection.json` serves every collection; the kit ladder is a section the merchant can leave off.

---

## 2. Section map and effort

### Shell (every page)

| Preview | OS 2.0 section / snippets / assets | Blocks and settings | Effort |
|---|---|---|---|
| Foundation (`styles/tokens.css`, `base.css`, `components.css`, `type.css`; `lib/motion.js`, `motion-core.js`, `pouch.js`, `card.js`, `dialog.js`) | `layout/theme.liquid`, `snippets/name-pouch.liquid` (the pouch figure with its live name band), `snippets/card-product.liquid`, `assets/motion.js` (GSAP + ScrollTrigger, Lenis on desktop), `assets/pouch.js` | Theme settings (§3); fonts preloaded; first-screen CSS inlined; motion code loaded after first paint | L |
| `header` | `sections/announcement-bar.liquid` + `sections/header.liquid` + `snippets/menu-drawer.liquid` + `snippets/promise-sheet.liquid` | Announcement: one static line (gift + free shipping), taps open "Our promises". Menu: linklist `main-menu` with curated counts; About, Blog, Events stay as live pages. Search: Shopify predictive search API (`lib/search.js`). Bag count: `cart.item_count` | M |
| `footer` | `sections/footer.liquid` | Customer care (tel, mailto, hours), Shop and Help linklists (accordions on phones), Follow; payment marks only once the client confirms them. **Remove `snippets/open-questions.liquid` at launch** | S |
| Bag drawer (`lib/bag.js`) | `snippets/cart-drawer.liquid` + `assets/bag.js` on the Ajax Cart API | Line: thumb, name, "what's inside" line, quantity, price, remove; **pouch lines show `item.properties.Name` and the verbatim note** (§4); gift progress to the threshold setting; subtotal; the policy line; Checkout → GoKwik | L |
| Name store + name sheet (`lib/name.js`, hero name sheet) | `assets/name.js`, `snippets/name-sheet.liquid` | One name per visit in `sessionStorage`; every pouch on the page prints it; never sent to analytics | M |
| Sticky bars (`lib/sticky-bar.js`) | `snippets/sticky-shop.liquid`, `snippets/sticky-buy.liquid` | Home and collection: one priced product button; product: price + "Add to bag", shown only after the main button scrolls away; steps aside over another buy pair | S |
| Events (`lib/track.js`, `design/MEASUREMENT.md`) | `data-track` attributes + Shopify Customer Events (custom pixel) | Same event names as the preview; GA4 and Meta through the pixel; name events carry no value | S |

### Home

| Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|
| `hero` (Out of the Pouch + The Name Print) | `hero-out-of-the-pouch.liquid` + `snippets/name-pouch.liquid`, `name-sheet.liquid`, `sticky-shop.liquid` + `assets/hero-pouch.js` (`sections/hero/section.js`, `arch.js`) | Settings: heading, subheading, the two kit products (pouch set first), proof line. Blocks: the five pieces as product blocks with their cut-out image and ingredients metafield. Load frame (H1, pouch `<img>` with `fetchpriority="high"`, CTA pair, proof) in Liquid; the name print as an inline script; the runway scene in JS | L (largest: ~1,000 lines in the preview) |
| `trust` | `trust-strip.liquid` | Four promise blocks (text from the promises settings); button opens the promises sheet | S |
| `play` | `chapter-play.liquid` | Chapter number, word, heading; six tile blocks: collection filter link, image, curated count | S |
| `kits` | `product-rail.liquid` | Heading, product list (8 kits, pouch set and Natural Radiance first), "Shop all" link | S |
| `colour` | `chapter-colour.liquid` | Chapter word, heading, sub-line, FAQ answer, swatch image; piece blocks with their ingredients metafield | M |
| `safe` | `chapter-safe.liquid` | Heading, sub-line; three step blocks (Problem / Real Need / Mishmash Way); promise lines; consultant blocks (name, credentials, years) | S |
| `proof` | `proof.liquid` | Rating chips from product metafields; review quote blocks (verbatim, metaobject); stall blocks; a video block that loads on tap only (poster, `preload="none"`) | M |
| `name` (04 Their name + Mishka) | `chapter-name.liquid` + `founder-note.liquid` | Pouch product blocks, gift wrap add-on, photo; founder block (text verbatim; photo when the client supplies it) | M |
| `faq` | `faq.liquid` | Question + rich-text answer blocks; FAQPage structured data | S |
| `capture` | `newsletter.liquid` | `{% form 'customer' %}` with the `newsletter` tag; consent text setting (wording: client) | S |
| `close` | `closing-cta.liquid` | Heading, primary product (opens the name sheet), two links, proof line; the small rainbow draws once | S |

### Collection (all collections)

| Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|
| `coll-head` | `main-collection-banner.liquid` | `collection.title`, the description's sentence, curated count, breadcrumb, the puff word as a setting | S |
| `shop` | `main-collection-product-grid.liquid` + `snippets/card-product.liquid`, `trust-strip.liquid` (grid block after row 2), `sticky-shop.liquid` | Chip rail = filter links; filter sheet = Search & Discovery filters (product type, a `pieces` metafield, price, availability); `sort_by`; quick add; "Show more" (paginate or Section Rendering API); Flip reflow on filter | L |
| `ladder` (Block by Block) | `kit-ladder.liquid` + `assets/kit-ladder.js` | One block per rung (piece count) with 1–2 kit products; pieces and colours from each product's `pieces` metafield; quick add; desktop scrub, phone rows | L |
| `bundles` | `bundle-offers.liquid` | Blocks: a bundle product + the products it replaces (difference computed in Liquid from prices); an offer block with code, terms and page link | M |
| `next` | `collection-next-step.liquid` | Heading, ladder anchor, filter link, contact phone, one priced product button | S |
| `recent` | `recently-viewed.liquid` + `assets/recently-viewed.js` | Handles in `localStorage`; cards via the Section Rendering API; hidden when empty | S |

### Product (all products)

| Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|
| `pdp-buy` | `main-product.liquid` + `snippets/sticky-buy.liquid` + `assets/product-gallery.js`, `product-zoom.js` | Breadcrumb, title, rating (reviews app metafields), age chip, gallery (swipe, counter, tap to zoom; media order puts clean frames first), price + compare-at + computed % off + tax line + gift line, "what's inside" line, name field on pouch products (§4), quantity, Add to bag + Buy now, policy line, help + share, delivery card (pincode check once GoKwik's API is confirmed) | L |
| `pdp-highlights` | `product-highlights.liquid` | Tile blocks (makeup) or bullet blocks (body care); the review the page prints | S |
| `pdp-pouch` (Into the Pouch) | `product-into-the-pouch.liquid` + `assets/into-the-pouch.js` | Settings from metafields: the kit's pouch twin product (`custom.pouch_twin`: Natural Radiance → Kids Makeup Set with Personalised Pouch; Sunshine Glow → Sunshine Glow Makeup with Pouch) and the pouch product; piece blocks with cut-outs; name field; "₹501 more than this kit, ₹48 less than adding the pouch separately" computed in Liquid | L |
| `pdp-inside` (What's inside, Turn It Over) | `product-whats-inside.liquid` | Piece cards from the `pieces` metafield (cut-out, name, job, ingredients verbatim); the swatch image block | M |
| `pdp-details` | `product-details.liquid` | Collapsible rows: How to use, About, Product info, Safety, Returns, from description sections and metafields | S |
| `pdp-reviews` | `product-reviews.liquid` | The reviews app's summary + list widget, restyled; the brand's quotes as metaobjects with their caption | M |
| `pdp-faq` | `product-faq.liquid` | Question + answer from the product's FAQ metaobject; the two policy questions as fixed blocks | S |
| `pdp-experts` | `product-experts.liquid` | Consultant blocks, certificate image (once the real AYUSH certificate is supplied), event blocks | S |
| `pdp-pairs` | `product-recommendations.liquid` | "Pairs with" product list (metafield) + gift wrap add-on row + the line's other kits; never the current or a sold-out product | S |
| `recent` | `recently-viewed.liquid` (shared) | As on the collection | — |

### Data, set-up and launch

| Work | Effort |
|---|---|
| Metafields and metaobjects: `pieces` (name, type, cut-out, ingredients, job), `pouch_twin`, `piece_count`, contents line, product FAQ, consultants, stalls, the six home quotes; hide the offer copies from browsing and search (client to approve); menu and redirects | L |
| Image prep (§5 risk 3): upload the cut-outs and `nr-staged-4x3`; reorder each product's media so a clean frame leads | M |
| QA and launch: real phones and the two desktop screens, Lighthouse on the dev theme with the real apps, `engine/tools/motion-parity.js` and `cro-probe.js --url` on the dev theme, theme-editor check of every section, a test order with a name through GoKwik | L |

**Size of the whole build:** 18 S, 8 M and 7 L sections, plus data and launch (1 M, 2 L). At the low and high ends of each size that is **about 45–70 developer-days; plan on about 58** (12 weeks for one developer). The hero, the collection grid, the ladder, the product buy block, Into the Pouch and the bag drawer are most of it. Not included: other pages (About, Blog, Events, policies, account, search results), which take the new shell with plain sections, and anything that waits on the client's answers.

---

## 3. Theme settings

| Group | Settings |
|---|---|
| Colours | Cream page `#FFF7E6`, canvas `#F1E9D7`, marigold `#FFC64D`, cocoa `#331414` (buttons, text), navy `#1F308E`; the rainbow four (red `#E25028`, yellow `#FAC91A`, green `#5E8C38`, blue `#1F308E`); pedestal pastels (pink, lilac, mint, peach, sky, periwinkle) from `preview/src/styles/tokens.css` |
| Type | Caprasimo 400 (headings) and Nunito variable 200–1000 (text and **every price**: Caprasimo has no ₹), self-hosted woff2 from `preview/public/fonts/` (OFL, licences beside them); metric-matched fallbacks; no Google Fonts call |
| Announcement | One static line, no rotation |
| Promises | One source for the announcement, trust strip, policy line, bag and promises sheet: free-shipping line, dispatch line, delivery line, returns and exchange lines (verbatim from the policy pages), gift value + threshold + "terms" flag |
| Ages | Brand range ("3–14", home and collection) and product chip ("Made for Kids 3–12 yrs"), never both in one view |
| Personalisation | Placeholder "Your Kid's Name", maximum length, allowed characters, the call-back note "*Our team will call you for name confirmation", the products that take a name (by tag `personalised` or a boolean metafield) |
| Contact | Phone, email, hours; WhatsApp empty until supplied |
| Motion | On / off per signature moment; reduced motion always respected |
| Analytics | Pixel IDs in Customer Events, not in theme code |

---

## 4. The child's name: a line-item property

| Step | How |
|---|---|
| Field | On the products that take a name (the Personalized Pouch, the Kids Makeup Set with Personalised Pouch, the "with Pouch" kits): `<input name="properties[Name]" maxlength="…" autocomplete="off">` inside the product form, labelled as the live page does ("Name for personalization"), with the verbatim note under it: "*Our team will call you for name confirmation". Letters, spaces and hyphens only; the limit comes from the client (the preview uses 12). |
| Live print | `assets/name.js` prints the typed name on every pouch on the page (hero, Their name, Into the Pouch) and keeps it in `sessionStorage` for the visit only. |
| Add to bag | `/cart/add.js` with `properties: { Name }`. Quick adds of a pouch product open the name sheet first, as in the preview. |
| Bag | `cart-drawer.liquid` shows "Name: AARYA · Change" from `item.properties.Name`, or "Add their name" when it is empty, with the call-back note. Changing it calls `/cart/change.js` with the line `key` and the new `properties`. |
| Order | The property appears on the order in Shopify admin and in the order confirmation (`line.properties`), so the team calls with the name already in front of them. |
| Privacy | The child's name never enters `dataLayer`, the Customer Events pixel or any URL: name events carry no value (`home_name_typed`, `pdp_name_typed`, `bag_name_typed`). |
| Check with the client | **Keep the property key the live theme uses today**, so packing and any order exports do not change; and test that GoKwik carries line-item properties into the order (§5 risk 4). |

---

## 5. Apps: keep it minimal

| Need | Use | Why |
|---|---|---|
| Checkout | **GoKwik + KwikPass** (already in use) | Keep. Load its scripts on intent (bag open, Buy now, checkout) where GoKwik allows, not on every page (391 kB on every live page today) |
| Reviews | **One reviews app**: Air Reviews holds the visible "4.9 (310)" today | Keep one, restyled; remove the hidden Judge.me badge ("193 reviews") once the client confirms which counts are current |
| Filters | **Shopify Search & Discovery** (free, by Shopify) | Product type, pieces, price and availability filters; "pairs with" lists |
| Bag drawer | Theme code | Replaces the Flexype cart dialog (152 kB on every live page); confirm with the client what Flexype does for them before removing it |
| Newsletter | Native customer form | No app |
| Offers and bundles | Native automatic discounts | No app, once the client confirms which offers are live |
| Analytics | Native Customer Events | One GA4 (live has two GA4 tags in GTM) and the Meta pixel, without theme scripts |
| Pop-ups, A/B testing | none | The design has no pop-ups (pop-convert, 163 kB, goes); mida.so only if the client runs tests |
| Recently viewed, pincode check, name print | Theme code | No app |

No new heavy app is needed.

---

## 6. Risks

| # | Risk | What we do |
|---|---|---|
| 1 | **Signature motion on a theme.** Out of the Pouch is a sticky frame with a scroll runway (260 svh on phones), snap labels and Lenis on desktop; Block by Block and Into the Pouch are scrubbed or played in view. GSAP + ScrollTrigger are about 57 kB compressed in the preview. The theme editor re-renders sections, which breaks timelines that are not torn down | Hero load frame in Liquid; motion code `defer` + after first paint; `shopify:section:load` / `unload` handlers that kill and rebuild each timeline; the reduced-motion and no-JS static states kept as the fallback; re-run `motion-parity.js` on the dev theme |
| 2 | **Speed comes back down with the apps.** The preview's 98–99 phone scores load no third-party code; live pages carry about 2.3–2.6 MB of it (`audit/lighthouse/live-summary.md`) | Pixels only through Customer Events; GoKwik only on intent; one reviews app; no pop-up app; Lighthouse on the dev theme with the real apps before launch |
| 3 | **Image prep from the brand's photos.** The pouch and five pieces are cut out of product photos with different light; the pouch's "Your Kid's Name" is painted out; the rainbow arch is drawn from `pouch-print-trace.json`, which matches that one pouch photo. Most first gallery images carry a Shark Tank badge and "India's 1st…" baked in | Ship the committed cut-outs (`preview/public/img/cutouts/`, see its README) as theme assets or Files; if the pouch photo changes, re-measure the trace; reorder product media so a clean frame leads; a client flat-lay shoot of the pouch and pieces in one light would replace the cut-outs |
| 4 | **The name through checkout.** The name rides as a line-item property through a third-party checkout | Test order through GoKwik before launch; keep the live property key; the call-back note stays |
| 5 | **Client answers needed** (`PITCH.md` §7, `design/DESIGN-DIRECTION.md` §6). Gift value and terms, free-shipping rule, payment methods, WhatsApp, which review counts are current, age wording, Natural Radiance contents, personalisation limits, AYUSH certificate image, permission for the cut-outs | No `[needs client input]` tag goes live: each one is filled with the client's answer or its element is removed. Payment marks and WhatsApp stay off until confirmed |
| 6 | **Offer copies in the catalogue.** 127 products in the feed, about 74 real; the rest are offer copies (B1G3, B2G2, "99", "@999", "Buy 2 at ₹750") | Tag them and keep them out of collections, search and menus (client approves); show live offers as bundles with the computed difference |
| 7 | **Two review systems** (Air Reviews visible 310; Judge.me hidden 193) | One app, one count per product, verbatim |
| 8 | **Claims the photos make that the pages don't** (Natural Radiance media 5, 6, 20–24: "12,000+ moms", 94/96/98 %, "100% chemical free", ISO/GMP) | Those media stay hidden until the client confirms them |
