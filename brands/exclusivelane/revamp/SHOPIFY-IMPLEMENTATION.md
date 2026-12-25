# ExclusiveLane: Shopify implementation plan

How the preview (`clients/exclusivelane/preview/`) becomes a live Online Store 2.0 theme on exclusivelane.com. Every preview section names its Liquid file in a `Shopify port:` comment at the top of `preview/src/sections/<name>/section.js` (and in `lib/bag.js`, `lib/lane.js`, `lib/search.js`, `lib/sticky-bar.js`, `lib/track.js`, `lib/components/*.js`); this file collects them into one plan. Copy and facts stay as the preview has them: every line is sourced in its section's comment, and every open fact is a client question (`preview/src/lib/brand.js` `questions`, `source/missing.md`).

**Approach.** A custom OS 2.0 theme (JSON templates + sections + blocks), not a re-skin of the current theme and not PageFly. Each preview page is already ordered like a template JSON (`preview/src/pages/home.js`, `collection.js`, `product.js`). The preview prerenders every section into the HTML and lets JS add behaviour only; Liquid does the same on the server, so the first phone screen (H1, best-seller photo, ₹ price, Add to bag, the policy line) arrives in the HTML as it does now.

**Effort** is per section for one experienced Shopify theme developer: **S** ≈ half a day, **M** ≈ 1–2 days, **L** ≈ 3–5 days. It is sized from each preview section's JS and CSS and what it needs from Shopify. It is an estimate (± 25 %), not a quote.

---

## 1. Templates

| Template | Sections in order |
|---|---|
| `templates/index.json` | hero-lane · pick-a-lane · product-rail (Best-Sellers) · lane-kitchen · lane-karigars · lane-art-forms · proof-quote · lane-gifts · our-story · faq · capture · lane-end |
| `templates/collection.json` | main-collection-banner · collection-chooser · main-collection-product-grid · collection-compare · collection-faq · next-lane · recently-viewed |
| `templates/product.json` | main-product (incl. the sticky buy bar) · product-highlights · product-hand-to-home · product-details · product-reviews · product-faq · product-recommendations-curated · recently-viewed |
| `sections/header-group.json` / `footer-group.json` | announcement-bar + header / footer |

One `collection.json` serves every collection: the chooser reads its chips from the collection's filters and hides a chip group with no values, and Compare is a section the merchant can leave off. One `product.json` serves every product: Hand-made for home-made shows only when the product has a maker collection and the three images it needs (§2 Product), so a product without them simply skips the section.

---

## 2. Section map and effort

### Shell (every page)

| Preview | OS 2.0 section / snippets / assets | Blocks and settings | Effort |
|---|---|---|---|
| Foundation (`styles/tokens.css`, `base.css`, `components.css`, `lane.css`; `lib/motion-base.js`, `motion.js`, `ui.js`, `rail.js`) | `layout/theme.liquid`, `assets/base.css`, `assets/motion-base.js` (GSAP-free helpers, first paint), `assets/motion.js` (GSAP + ScrollTrigger + the motion helpers, loaded after first paint, §6 risk 2), `assets/rail.js` | Theme settings (§3); two fonts preloaded; first-screen CSS inlined per template (the preview already inlines each page's section CSS: `lib/page-css.js`); taps before the motion code lands are held and replayed (`main.js`) | L |
| `header` (announcement, bar, mega menu, drawer) | `sections/announcement-bar.liquid` + `sections/header.liquid` + `snippets/mega-menu.liquid`, `menu-drawer.liquid` | Announcement: one static line ("Free shipping on prepaid orders · COD shipping ₹49"); › steps to the returns line, then WhatsApp; no auto-rotation. Logo at its native 80 × 60 with the dashed lane line drawn beside it (a graphic, not part of the logo). Menu: a new 7-item linklist (Dining · Lighting · Decor · Garden · Gifting · Karigars · Art forms) with in-stock counts (`collection.products` where `available`); the live menu has 221 links (`source/navigation.json`) | M |
| Search overlay (`lib/search.js`) | `snippets/search-overlay.liquid` + `assets/search.js` on the Predictive Search API | In-stock first; sold-out names listed after; the hint line from a setting | M |
| `footer` | `sections/footer.liquid` + `snippets/payment-marks.liquid` | Trust strip, brand lines, Shop · Help · About linklists, contact (verbatim from the Contact page), payment marks, socials. **Remove the "Open questions for ExclusiveLane" block and the concept-preview line at launch** | S |
| Bag drawer (`lib/bag.js`) | `snippets/cart-drawer.liquid` + `assets/bag.js` on the Ajax Cart API | Line: thumb, stall tag, name, quantity, price, remove; gift wrapping ₹30 checkbox (keep the mechanism the live drawer uses today); subtotal; the policy line; payment line; Checkout → the store's current checkout (§5). No "COD charges and discount…" line until client question 3 is answered | M |
| Stall card (`lib/components/stall-card.js`) | `snippets/product-card.liquid` | Photo + hover photo, stall tag (karigar · material, or art type · material: from metafields, §2 Data), short name, spec line, ₹ price, the review count where the product has one, "+ Add" (Ajax add, opens the bag). No compare-at price while the MRP setting is off (§3, §6 risk 4) | M |
| Trust strip, trust line, policy line (`lib/components/trust.js`) | `snippets/trust-strip.liquid`, `snippets/policy-line.liquid` | One source in theme settings (§3) for the announcement, strips, policy line, bag and FAQ answers | S |
| Sticky bars (`lib/sticky-bar.js`, `lib/components/sticky-bar.js`) | `snippets/sticky-bar.liquid` + `assets/sticky-bar.js` | Home: "Shop spice boxes · from ₹999" + WhatsApp + bag. Collection: "Filter & sort · N boxes". Product: "Add to bag · ₹999" + Buy now, shown only while the main button is off screen. Phones only. **Nothing floats over a bar** (§5 WhatsApp) | S |
| Events (`lib/track.js`, `design/MEASUREMENT.md`) | `data-track` attributes + `assets/track.js` + Shopify Customer Events (custom pixel) | Same event names and payloads as the preview; GA4 and Meta through the pixel | S |
| Card → gallery (view transition) | CSS in `base.css` | `view-transition-name` on the card photo and gallery photo 1; browsers without it navigate normally | S |

### Home (`templates/index.json`)

| Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|
| `hero-lane` (Into the Lane + the opening + the phone bar) | `hero-lane.liquid` + `assets/lane.js` (`lib/lane.js`, `styles/lane.css`) + `snippets/sticky-bar.liquid` | Settings: eyebrow, H1, sub-line, two buttons, hero product (photo, name, ₹, review count, + Add), proof line, six "Pick a lane" collections (counts computed). Blocks: four boards (KITCHEN, KARIGARS, ART FORMS, GIFTS), each with its street products. Frame 0 in Liquid with the hero `<img fetchpriority="high">` preloaded; the opening as CSS + a 0.2 KB inline script; the street photos requested only after load and never under reduced motion or Save-Data | L (largest: `lib/lane.js` ≈ 300 lines + 170 lines of CSS) |
| `pick-a-lane` | `pick-a-lane.liquid` | Linklist of the departments + Best-Sellers, in-stock counts | S |
| `best-sellers` | `product-rail.liquid` | Collection setting (`best-sellers`), pinned first products, "Shop all" link | S |
| `kitchen-lane` | `lane-kitchen.liquid` | Signboard text + tint; collection line; "Which box is mine?" chip blocks (deep links `?spices=9` etc. into the collection's filters); product rail; "Shop all 20 spice boxes" | S |
| `karigars` (Shutters up) | `lane-karigars.liquid` | Collection list of the six karigar collections (image, title, in-stock count); the mission line; shutters play once in view. No biography text field is shown until client question 4 is answered | M |
| `art-forms` (the art-form index) | `lane-art-forms.liquid` | Collection list (title, in-stock count, an origin text setting filled only where the collection states one: Warli, Madhubani; one featured product image); a second list for the materials row | M |
| `proof` | `proof-quote.liquid` | Three review blocks (verbatim store reviews, store proof only), the "from 1342 reviews" link, a product list whose counts come from the reviews app's metafields | S |
| `gifts` | `lane-gifts.liquid` | Four tile blocks (label, link, image) + three fact blocks (gift wrapping ₹30, gift cards email, bulk minimum + GST invoice). No discount percentage until client question 21 | S |
| `story` | `our-story.liquid` | Two verbatim text settings, the "Our team" line, two links | S |
| `faq` | `faq.liquid` | Question + answer blocks; FAQPage structured data | S |
| `capture` | `capture.liquid` | `{% form 'customer' %}` with the `newsletter` tag; consent text setting (wording: client question 18) | S |
| `lane-end` | `lane-end.liquid` | Two button settings + the trust snippet; the lane line draws once on entry | S |

### Collection (`templates/collection.json`, every collection)

| Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|
| `coll-header` | `main-collection-banner.liquid` + `snippets/signboard.liquid` | `collection.title` on the signboard (tint setting), count and price range from in-stock products, the description cut at its first clause, breadcrumb. Never an "Up to 30% Off" title | S |
| `box-chooser` (Which box is mine?) | `collection-chooser.liquid` + `snippets/facets.liquid` + `assets/collection-chooser.js` | Chips = storefront filters: compartments and materials as product metafields (`custom.compartments`, `custom.materials`), budget as price ranges, art type, `sort_by`. Counts are filter counts; empty chips greyed. Grid updates through the Section Rendering API, then Flip plays the step-back + reflow. Phone: sticky rail while filtered + the "Filter & sort" bottom sheet; wide: the dock under the header. Deep links (`?spices=9`, `material=`, `budget=`, `art=`, `sort=`) map to Shopify filter URLs | L (538 lines of JS in the preview) |
| `coll-grid` | `main-collection-product-grid.liquid` + `snippets/product-card.liquid` | 2 / 3 / 4 columns, the static lane line in the gutter, store proof after row 2, rows 3+ stand up once in view. In-stock products only (`available`); paginate or "show more" | M |
| `compare` (Side by side) | `collection-compare.liquid` | Product list setting (six); rows from metafields: compartments, capacity (written "… ml each" only where the product's own text says so), size, weight, lid, material line, review count; "+ Add · ₹" per column | M |
| `coll-faq` | `collection-faq.liquid` | Question + answer blocks; FAQPage structured data; WhatsApp line | S |
| `next-lane` | `next-lane.liquid` | Collection blocks (collection, tint, image); in-stock counts | S |
| `recently-viewed` | `recently-viewed.liquid` + `assets/recently-viewed.js` | Handles in `localStorage` → `/products/<handle>.js` (or Section Rendering); hidden when empty; `exclude` the current product | S |

### Product (`templates/product.json`, every product)

| Preview section | OS 2.0 section | Blocks and settings | Effort |
|---|---|---|---|
| `pdp-main` + `pdp-bar` | `main-product.liquid` + `snippets/product-zoom.liquid`, `sticky-bar.liquid` + `assets/product-gallery.js` | Blocks: breadcrumb, gallery (phone swipe rail + dots + counter; ≥ 768 square stage + thumbnails; tap to zoom; media order puts the top-down photo first), stall tag (maker collection · material), title, review count + star split from the reviews app (no average until client question 11), price + "Inclusive of all taxes" + SKU (**no compare-at, no % off while the MRP setting is off**), quantity + "Add to bag · ₹" (price follows quantity), Buy now, policy line, delivery row (§3: hidden until the delivery promise is confirmed), pincode check (§5), payment marks, WhatsApp + bulk line, share, the handmade-variation line | L |
| `pdp-highlights` | `product-highlights.liquid` | Icon + label + value blocks from metafields (material, lid, compartments × capacity, size, weight, box contents); open, not an accordion | S |
| `pdp-hand-to-home` (Hand-made for home-made) | `product-hand-to-home.liquid` + `assets/hand-to-home.js` | Image settings or metafields: maker photo (the karigar collection's image), closed-box cut-out (transparent WebP, §6 risk 3), styled photo; text from the description (two lines, each labelled "From the box's own description"); maker collection for the tag. Sticky panel + scrubbed runway; reduced motion shows the end frame | L |
| `pdp-details` | `product-details.liquid` | Collapsible blocks: Specifications (open) from metafields, Description (`product.description`), Care, Shipping & returns from shop policies | S |
| `pdp-reviews` | `product-reviews.liquid` + the Judge.me widget block | Summary from Judge.me's product metafields (count, star split), restyled; the full list widget loads when the section nears the screen; "Write a review"; from 768 px a compact Add to bag | M |
| `pdp-faq` | `product-faq.liquid` | Question + answer blocks from product metafields and shop policies; WhatsApp line; compact Add to bag from 768 px | S |
| `pdp-shelf` | `product-recommendations-curated.liquid` | Product list (metafield) or Search & Discovery complementary products; never the current or a sold-out product; "Shop all" link | S |
| `recently-viewed` | (shared, above) | `exclude` = this product | — |

### Data, set-up and launch

| Work | Effort |
|---|---|
| **Metafields and catalogue data.** `custom.compartments`, `custom.materials` (the box, containers and lid count; a spoon or handle alone does not), `custom.capacity`, `custom.dimensions_cm`, `custom.weight`, `custom.lid`, `custom.art_type`, highlights, product FAQ; filled from each product's structured spec lines (the rule in `source/missing.md`: structured lines beat the prose paragraph). The preview's `lib/catalog.js` and `lib/curation.js` already compute these for the in-stock catalogue and can export a CSV for the import. Menu (7 items) and redirects; unpublish the test and near-empty pages the audit lists (`source/missing.md` → Catalogue notes) | L |
| **Image prep.** Theme files for the closed-box cut-out and the lane ground; product media reordered so the clean top-down photo leads; karigar collection images at ≥ 1080 px (they are); the hero photo's original at ≥ 1700 px when the client has it (§6 risk 3) | M |
| **QA and launch.** Real phones (a mid-range Android and an iPhone in Safari) and the two desktop screens; Lighthouse on the dev theme with the real apps; `engine/tools/motion-parity.js` and `cro-probe.js --url` on the dev theme; a theme-editor pass on every section; a test order through the current checkout, COD and prepaid | L |

**Size of the whole build:** 22 S, 9 M and 5 L sections, plus data and launch (1 M, 2 L). At the low and high ends of each size that is **about 42–66 developer-days; plan on about 54** (11 weeks for one developer). The hero lane, the chooser, the product buy block, Hand-made for home-made and the foundation are most of it. Not included: other pages (About, Artisan Stories, policies, gifting pages, account, search results), which take the new shell with plain sections, and anything that waits on the client's answers.

---

## 3. Theme settings

| Group | Settings |
|---|---|
| Colours | Chuna page `#FBF8F1`, jute `#F2E9D8`, kraft (stall tags) `#EAD6AE`, sheesham ink `#2E1B0E`, sheesham-mid `#674532`, lane cyan `#00AEEE` (the logo's; button fill and the dashed lane line only, never text), lane-deep `#00719F` (focus, links), plaster `#D9C9AE`; chapter tints + inks: haldi `#F8E5B0` / `#7A5300`, mitti `#F4DBC4` / `#8A4B17`, neel `#DCE6F3` / `#1B4F8F`, patta `#DEE9D2` / `#2F5220` (`design/DESIGN-DIRECTION.md` §2) |
| Type | Anek Devanagari 600 (H1/H2) + its `wdth` 75–125 file for the signboards, Mukta 400/600 (text and every price), Courier Prime 400 (stall tags, specs, ≥ 14 px). Self-hosted woff2 from `preview/public/fonts/` (Google Fonts, OFL); preload only Anek 600 Latin + Mukta 400 Latin; fallback metrics so the H1 swap does not move the photo |
| Announcement | One static line + the › steps; no rotation, no coupon codes |
| Promises (one source) | Free shipping in India on prepaid orders · COD shipping flat ₹49 · return or replacement if damaged, wrong or different from the image (reverse pickup) · cards, UPI, net banking, COD. **Never "FREE RETURNS" or "Ships in 24 Hours".** Delivery time and return window: empty until client question 2; an empty field hides its line (no placeholder goes live) |
| Price display | **Show compare-at (MRP), % off, "You save": OFF** until the client confirms the MRP is a real former price (client question 7, §6 risk 4). Price alone + "Inclusive of all taxes" |
| Reviews | Count and star split only; "Show average rating": OFF until client question 11 |
| Gifting | Gift wrapping price (₹30) and whether it applies to every product (client question 10) |
| Contact | WhatsApp +91 9599198374 (client question 6 confirms it), care@exclusivelane.com, hours and address from the Contact page |
| Stall tags | Source order: karigar collection (only if client question 16 says a karigar collection means that karigar made it), then art type, then material |
| Motion | On / off per signature moment (lane, shutters, index, chooser, hand-to-home); reduced motion always respected |
| Analytics | Pixel IDs in Customer Events, not in theme code |

---

## 4. Apps: keep it minimal

What the live pages load today, from the live Lighthouse runs (`audit/lighthouse/live-product-mobile.json`, transfer size on the product page): pickrr.com 967 KB, Google Tag Manager 511 KB, Judge.me 233 KB, Facebook 215 KB, Shopify 103 KB, shiprocket.in 70 KB, Clarity 30 KB, Cloudflare 20 KB, interakt.ai 7 KB, otpless.com 6 KB; plus PageFly and a speed-score app (`audit/lighthouse/live-summary.md`, `source/missing.md`).

| Need | Use | Why |
|---|---|---|
| Checkout | **As it is today** (the pickrr checkout widget) | No change to how orders, COD and payments run. Load its script when the bag opens or Buy now is tapped, if the provider allows it, instead of on every page (967 KB on every live page) |
| Reviews | **Judge.me, as today** | Keep the app and its 67-review history; restyle the summary from its metafields and load the full list widget near the reviews section only |
| WhatsApp | **The same number and provider (Interakt)** | Keep WhatsApp as the help line in the header, the buy block, the FAQs and the footer. **No floating chat window over the buy bar or the Filter button**: today it covers both (3 of 3 tap points, `audit/report/SUMMARY.md`). If the bubble stays, it sits above the sticky bar, never on it |
| Filters | **Shopify Search & Discovery** (free, by Shopify) | Compartments, materials, art type, price and availability filters for the chooser; complementary products |
| Pincode estimate | Shiprocket's API, if it offers one (client question 13) | Until then the pincode check answers with the shipping facts only |
| Page builder | **Remove PageFly from these templates** | The theme sections replace it; its runtime loads twice on home today (`live-summary.md`) |
| Speed-score app | **Remove** (client question 14 first) | It serves Lighthouse different markup and stubs Shopify's analytics scripts (`source/missing.md` → Audit additions) |
| Analytics | Native Customer Events | GA4 and the Meta pixel without theme scripts; Clarity only if the team uses it |
| Login (otpless), Cloudflare | As they are | Not touched by the redesign |
| Bag, search, recently viewed, sticky bars | Theme code | No app |

No new app is needed.

---

## 5. Risks

| # | Risk | What we do |
|---|---|---|
| 1 | **Safari: sticky + 3D.** Into the Lane is a CSS 3D street (`preserve-3d`) inside a sticky stage, and Hand-made for home-made is a sticky panel with tilted photos. Safari has flattened 3D under `overflow` before; neither scene has been checked on a real iPhone yet (`HANDOFF.md`, `DESIGN-DIRECTION.md` §4.14) | Check both on a real iPhone and a mid-range Android on the dev theme before launch. Fallbacks, in order: move `overflow: clip` from the stage to the runway; phone street to 6 photos; boards rotate only. Reduced motion and no-JS already show the still end frames |
| 2 | **The lazy motion chunk.** GSAP + ScrollTrigger + the page's sections load after first paint (on idle after load, or on the first scroll, tap or key), so the phone LCP stays near 2.3 s. Taps before then are held and replayed; the lane's follower covers an early scroll. A head `modulepreload` of the chunk cost 0.3–0.45 s of simulated LCP and was removed (`HANDOFF.md`, fix round 3). The theme editor also re-renders sections and breaks timelines that are not torn down | Same split in the theme: `assets/motion.js` requested after first paint, never preloaded in the head; the held-tap replay kept; `shopify:section:load` / `unload` handlers that kill and rebuild each timeline; re-run Lighthouse and `motion-parity.js` on the dev theme |
| 3 | **The images pipeline.** The preview generates every size (160–1100 px, AVIF + WebP) and blurred placeholders at build (`preview/scripts/images-plugin.mjs`). Shopify's CDN does the sizing (`image_url` + `widths:`) and serves AVIF/WebP by itself, but the placeholders, the closed-box cut-out (`source/assets/web/brand/spice-box-el-005-058-3-cutout.webp`) and the lane ground texture are theme assets. The hero photo's largest copy is 1100 px, soft on 2× laptops | Upload the cut-out and ground as theme files; give every `<img>` its real `sizes`; keep the LCP photo eager and preloaded and every rail lazy; ask for the hero original (≥ 1700 px) |
| 4 | **The MRP decision.** 1,440 of 1,444 products carry a strike-through MRP (median 52 % off) (`source/missing.md` → Audit additions). The preview hides MRP, % off and "You save" everywhere (owner decision 3a) | Ship with the compare-at setting OFF. Turn it on only when the client confirms the MRP is a real former price (client question 7); then the card, buy block and bag show it with a computed % off |
| 5 | **Speed comes back down with the apps.** The preview loads no third-party code; the live pages carry about 2 MB of it (`DESIGN-DIRECTION.md` §4.12) | Checkout and reviews on intent, pixels through Customer Events, PageFly and the speed-score app removed; Lighthouse on the dev theme with the real apps before launch |
| 6 | **Client answers needed** (`PITCH.md` → What we need from you; all 23 in `preview/src/lib/brand.js` `questions`) | No `[needs client input]` tag goes live: each is filled with the client's answer or its element is removed |
| 7 | **Catalogue data conflicts.** Several boxes disagree with themselves (EL-005-2147 title vs note, EL-005-153 note vs description, EL-005-199_IC listed twice, art-type filing on two napkin holders) (`source/missing.md`) | The metafield import follows the structured spec lines; the client corrects the listings; the chooser counts follow the metafields |
| 8 | **Karigar collections.** Stall tags and the product's maker tag say "In Azaad Ji's collection", which states membership only. If the client says a karigar collection does not mean "made by" (question 16), the tags drop the name | The stall-tag source order is a theme setting (§3); Hand-made for home-made then shows the six karigars side by side with no single name (`DESIGN-DIRECTION.md` §4.7) |
