# Silwer: Shopify implementation plan

For the Shopify developer. Store: `silwer.in` on a **custom theme** (theme `108` on the store CDN, drawer class `silwer-drawer`; theme name and author not identified in the crawl). Preview code: `preview/src/sections/<name>/section.js` (each file starts with a `Shopify port:` comment), page order in `preview/src/pages/{home,collection}.js` and `preview/src/lib/product-page.js` (one template for all five pairs), shared code in `preview/src/lib/`. Facts and banned claims: `design/OWNER-BRIEF.md` §2, `design/CRO-SPEC.md` §1–2, `source/missing.md`. Events: `design/MEASUREMENT.md`.

**Approach:** duplicate the live theme → build on an unpublished copy → custom sections and snippets in Liquid (server-rendered), one shared motion bundle loaded after first paint. Keep the store model: each colour is its own product, sizes are variants, swatches link products. No page builder app.

**Port types:** **Native** = live-theme section, settings only · **Restyled** = live-theme section with new markup/CSS · **Custom** = new `sections/*.liquid` with schema and blocks.
**Effort (estimates):** dev-days for one developer who knows OS 2.0, including phone, reduced-motion and theme-editor states; excluding content gathering. ± 30 %.

## Quick wins on the live theme (ship first, no redesign)

| # | Fix | Audit | Dev-days |
|---|---|---|---|
| 1 | Product phone buy block: show the in-page buttons; the fixed bar only after they scroll away; gallery about half a screen so price, rating, colour and sizes fit 844 px | P-1, P-9 | 1 |
| 2 | Size row fits 360–390 px (`fieldset { min-width: 0 }`); "Size guide" in full, 44 px | P-2 | 0.25 |
| 3 | Catalogue on phones: poster still instead of autoplay; never stream the hidden 0 × 0 clip | C-1 | 0.25 |
| 4 | Home: one static hero photo from HTML, no slideshow; music file `preload="none"`, loaded on tap | H-1, H-2, H-11 | 0.5 |
| 5 | One GTM container: remove the hard-coded copies of `G-3W3YNW7LB2`, `AW-…`, `GT-…`; Clarity and PostHog after interaction | S-5, P-4 | 0.5 |
| 6 | One policy line under the price and in the cart drawer: free delivery 5–7 working days · 10-day return or exchange, free pickup · COD +₹199; the same promise in the announcement bar | P-5, P-6, S-6, H-9 | 0.25 |
| 7 | "Shop Women" out of the hero; Everyday, Arrive and the women's range marked "Coming soon" before the tap | H-3, H-4, S-7, S-10 | 0.25 |
| 8 | Catalogue title "Men's Walking Shoes for 40+ \| Silwer Active & Ease" + meta; one canonical shop URL | C-2, C-11 | 0.25 |
| 9 | Hide "MRP ₹0 · 0% off" on Ease; price filter from real prices (₹4,299 · ₹5,499) | S-8, C-4 | 0.25 |
| 10 | Visible search icon; 48 px header icons; names on menu, account and audio controls | S-1, S-3, S-4 | 0.5 |
| 11 | One Product JSON-LD with the rating; "Write a review"; fix the manifest console error | P-11, P-13, S-12 | 0.25 |
| | **Quick wins** | | **≈ 4** |

## Foundation (shared)

| Item | Preview file | Shopify | Port | Dev-days |
|---|---|---|---|---|
| Tokens (cream, paper, stone, char, sage, ember, lime, slate, moss), type scale with a 14 px floor, capsules, 48 px targets | `styles/` | `settings_schema.json` colours + `assets/base-part-by-part.css` | Restyled | 1.5 |
| Fonts: Archivo (`wdth` 100–125, `wght` 600–700, with ₹) + Atkinson Hyperlegible Next, subset | `public/fonts/` | `assets/*.woff2`, `@font-face` in `layout/theme.liquid`, both preloaded | Custom | 0.5 |
| Parts engine: four layers per pair, three states (E, O, C) and their offsets | `lib/parts.js`, `lib/parts.json`, `lib/parts-edges.json` | `snippets/parts-stack.liquid` + `assets/parts.js`; offsets in product metafields | Custom | 2 |
| Layer media: cut-outs for 5 pairs, side profiles, web sizes | `preview/scripts/parts.mjs`, `sides.mjs`, `images.mjs` | Files / product media (re-run the scripts on client originals) | — | 1 |
| Motion runtime: GSAP + ScrollTrigger + Flip, `scrub`, `sliceLines`, `liveLayers`, `playInView`, `initReveals`, `hideOnScroll`, `calmWhenIdle`; Lenis on desktop only | `lib/motion.js`, `lib/motion-core.js` | `assets/motion.js` (deferred), re-init on `shopify:section:load` | Custom | 2 |
| Header + announcement + "Our promises" sheet + menu | `sections/header`, `lib/dialog.js` | `header.liquid`, `announcement-bar.liquid`, `snippets/promise-sheet.liquid`, `snippets/menu-drawer.liquid` | Restyled | 2 |
| Search sheet (5 pairs, 2 series, Size guide, Delivery & returns) | `lib/search.js` | predictive search on the live overlay (`#sso-input`), restyled | Restyled | 1 |
| Bag drawer (series tile, size, stepper, policy line, COD line) | `lib/bag.js` | live `silwer-drawer`, restyled; real `/cart/add.js`, `/cart/change.js` | Restyled | 2 |
| Store card + quick-add size step (sold-out sizes greyed) | `lib/card.js`, `lib/catalogue.js` | `snippets/card-product.liquid` + size step from variant availability; metafields: series, type line, differentiator | Restyled | 2.5 |
| Shell snippets: trust strip, trust row, quantity, size picker, sticky shop bar | `lib/shell.js`, `lib/sticky-bar.js` | `snippets/trust-strip`, `sticky-shop`, `quantity`, `size-picker` | Custom | 1.5 |
| Footer (contact, Help, Shop + Coming soon line, Pay line, social, "Join the walk.") | `sections/footer` | `footer.liquid` + `snippets/newsletter-form.liquid` | Restyled | 1 |
| Events: `data-track` → `dataLayer`, mapped to GA4 | `lib/track.js` | `assets/track.js` + GTM | Custom | 1 |
| Metafields + content entry (specs, Measured line coordinates, seven tiles, Lining rows, tester notes, compare rows, FAQ) | `lib/curation.js`, `lib/product-content.js`, `lib/measured-lines.js`, `lib/brand.js` | Settings → Custom data | — | 2 |
| QA: iOS Safari, mid Android, 1470 × 840 at 2×, 1920 × 1080 at 30 Hz; Lighthouse with apps on; `motion-parity.js` and `cro-probe.js --url` on the dev theme | — | — | — | 3 |
| **Foundation** | | | | **≈ 23** |

## Home (`templates/index.json`)

| # | Preview section | Shopify section · blocks | Port | Dev-days |
|---|---|---|---|---|
| 1 | `teardown` (The Teardown + The Settle + static figure + tray → sticky bar) | `hero-teardown.liquid` · settings: eyebrow, heading, sub, two collection CTAs with series price, proof line · blocks: four layers, label (name, material, spec lines) | **Custom** (sticky stage, sage clip, H1 strips, per-part lift, leaders, buy card) | 6 |
| 2 | `trust` | `trust-strip.liquid` · blocks: icon, title, detail | Custom (small) | 0.25 |
| 3–4 | `choose` (Choose your pair, All five styles rail, Coming soon line) | `series-chooser.liquid` · two collection blocks + featured collection (`all-shoes`, 5) with the store card | Custom | 1.5 |
| 5 | `lining` (The Silwer Lining: five parts, stat, source) | `silwer-lining.liquid` · blocks: part, image, response, statistic, source | Custom | 2 |
| 6 | `version8` (story lines, founders, tester notes pinned to toe box and heel) | `version-eight.liquid` · founder blocks; note blocks with pin = toe / heel / none | Custom | 2 |
| 7 | `words` (ratings row, buyer reviews, experts) | `proof.liquid` · rating chips from review metafields; review and expert blocks | Custom | 1 |
| 8 | `compare` (8 rows, "Compare with" on phones) | `compare-table.liquid` · blocks: feature + Yes / No / Partial × 4 | Custom (shared with product) | 1 |
| 9 | `faq` | `faq.liquid` · blocks: question, answer (+ `FAQPage` JSON-LD) | Restyled collapsible | 0.5 |
| 11 | `close` (closing band, both priced CTAs, proof) | `closing-cta.liquid` | Custom (small) | 0.75 |
| | **Home** | | | **≈ 15** |

## Catalogue (`templates/collection.json`, `/collections/all`)

| # | Preview section | Shopify section · blocks | Port | Dev-days |
|---|---|---|---|---|
| 1 | `plp-head` (breadcrumb, count, H1, series line) | `main-collection-banner.liquid` · heading override, richtext, `products_count` | Restyled | 0.75 |
| 2–4 | `plp-grid` (sticky chips, Filter & sort sheet / desktop rail, series heads, cards, trust row, compare tile, filter tags) | `main-collection-product-grid.liquid` · Search & Discovery filters (colour, size, availability, price), `sort_by` | Restyled (heavy) | 3.5 |
| 5 | `side-by-side` (Side by Side) | `series-compare.liquid` · two product pickers with their layers; row blocks: label, part, anchor, Active value, Ease value | **Custom** | 4 |
| 6 | `plp-testers` | `tester-notes.liquid` · blocks: quote, name, city, tag, photo | Custom (small) | 0.5 |
| 7 | `plp-next` (size help, WhatsApp, Body Science ↗, two priced buttons) | `collection-next-step.liquid` + `snippets/size-guide.liquid` | Custom | 0.75 |
| 8 | `plp-recent` (also product) | `recently-viewed.liquid` + `assets/recently-viewed.js` (localStorage → Section Rendering API) | Custom | 1 |
| | **Catalogue** | | | **≈ 10.5** |

## Product (`templates/product.json`, all five pairs)

| # | Preview section | Shopify section · blocks | Port | Dev-days |
|---|---|---|---|---|
| 1–2, 12 | `pdp-buy` (breadcrumb, title, type, price + MRP + rating link, 10-photo gallery + zoom, swatches as product links, sizes + size guide + fit line, quantity, "Add to bag · ₹5,499", Buy now, policy line, WhatsApp + share, delivery card with PIN check, sticky buy bar) | `main-product.liquid` · blocks for each; `snippets/size-guide`, `share-sheet`, `media-zoom`, `sticky-atc` | Restyled (heaviest) | 5.5 |
| 3 | `pdp-highlights` (The Active Essential, how to put it on) | `product-highlights.liquid` · four icon blocks, story, closure block | Custom (small) | 0.75 |
| 4 | `pdp-measured` (Measured) | `product-measured.liquid` · side profile per colour; spec blocks; line coordinates from a metafield; inline SVG | **Custom** | 3 |
| 5 | `pdp-parts` (Made to last, part by part · Tap a part) | `product-parts.liquid` · tile blocks: name, material, part, ring box | **Custom** | 2 |
| 6 | `pdp-details` (Design, Material, Size & fit, Care, What's in the box, Other information) | `product-details.liquid` · collapsible blocks from metafields | Restyled | 0.75 |
| 7 | `pdp-compare` | `compare-table.liquid` (shared) | — | 0.25 |
| 8 | `pdp-reviews` (score, bars, verbatim reviews, Write a review) | Judge.me widget restyled in `product-reviews.liquid` | Restyled | 1.5 |
| 9 | `pdp-faq` | `faq.liquid` (shared) | — | 0.25 |
| 10 | `pdp-pairs` (Explore more from the collection) | `product-recommendations.liquid` with the store card | Restyled | 0.5 |
| 11 | `pdp-recent` | shared | — | 0 |
| | **Product** | | | **≈ 14.5** |

## Theme settings

| Setting | Value |
|---|---|
| Colours | Ground cream `#fbfaf6`, ink char `#13110f`, cards stone `#ece8df`; Active world sage `#c4d3ca`; Ease world ember `#e2562a` (char text only, ≥ 17 px; never white text); lime `#bed442` as fills only (buttons with char labels), never text; links and lines slate `#3f5961`; small accent text moss `#4a5a1a` |
| Type | Headings Archivo `wdth` 112 (part names 125), body Atkinson Hyperlegible Next 17 px phones / 18 px desktop, 14 px floor; numbers in Archivo `tabular-nums` |
| Buttons | Capsules, 48 px minimum; lime primary, char outline secondary; price inside the label |
| Cart | Drawer. Policy line and "COD available: +₹199" under the subtotal; Checkout hands off to GoKwik as today |
| Product media | First photo `fetchpriority="high"` in the HTML; 10 photos per pair (the infographic cards with health text stay out until question 21 is answered) |
| Logo | `logo-1.svg` as is |
| Animations | Theme reveals off (`motion.js` owns motion); reduced motion = the static figures |
| Announcement | One static line, no rotation; tap opens "Our promises" |
| SEO | Catalogue title and meta; one H1 per template; modal titles not headings; `ItemList` on the catalogue; absolute `og:image` URLs |

## Apps: keep, change, drop

Third parties seen on the live store (`audit/lighthouse/live-summary.md`, `live-*-mobile.json` third-party summary).

| App | Live cost (phone) | Plan |
|---|---|---|
| Google Tag Manager (two Google tag setups) | 995–1,191 KiB; blocks 485 / 554 / 1,186 ms (home / catalogue / product) | **Change:** one container, no hard-coded copies; GA4 and Ads through it, after first paint |
| Facebook pixel | 205 KiB; 98–304 ms | **Keep** through GTM, after interaction or idle; map `*_add*` to `AddToCart` |
| Microsoft Clarity | 30 KiB; 39–148 ms | **Keep optional**, after interaction |
| PostHog | 189 KiB; 62–135 ms | **Change:** after interaction; client to decide whether both Clarity and PostHog are needed |
| GoKwik (Buy now, checkout) | 153 KiB | **Keep:** Buy now and checkout stay on GoKwik; confirm it takes the cart from the restyled drawer |
| Judge.me (`nfcube`) | 30–51 KiB | **Keep:** restyle the widget; rating and count as metafields for cards; reviews export with photos |
| Google Fonts | 61–77 KiB | **Drop:** self-host the two families |

Budget per page: own JS ≤ 80 KB gz on phones (preview home: main 10 + motion 55 + home 5 + parts 3 KB gz); apps and tags after first paint.

## Total (estimates)

| Block | Dev-days |
|---|---|
| Quick wins (live theme) | ≈ 4 |
| Foundation + shared + QA | ≈ 23 |
| Home | ≈ 15 |
| Catalogue | ≈ 10.5 |
| Product | ≈ 14.5 |
| **Full build (excl. quick wins)** | **≈ 63** |
| **Everything** | **≈ 67 (± 30 %)** |

Order: quick wins → product template (biggest buying-path gain, A/B test it) → catalogue → home.

## Risks

| Risk | Why | Mitigation |
|---|---|---|
| **LCP on Shopify** | The preview prerenders the hero still, the first card row and the buy block, inlines critical CSS, and has no apps and no Shopify server time (live TTFB about 0.6 s) | Liquid renders these server-side: keep them out of JS. Inline critical CSS per template, preload both fonts and the hero still, defer every app. Re-run Lighthouse on the dev theme with apps on |
| **Layer cut-outs** | The four layers are keyed by script from the exploded photos. Ice Blue and Lime White's white midsoles do not separate from the grey ground, so the preview shows Ink Blue layers there, labelled "Shown in Ink Blue" | Ask for the layered source files or a re-shoot on a contrasting ground (`source/missing.md` row 18); offsets live in metafields, so new files drop in |
| **Sticky stage and tray hand-off** | The Teardown holds a CSS sticky stage (230 svh phone, 280 vh desktop); the priced tray hands over to the sticky bar in one frame; iOS resizes with the URL bar | `svh` units, `ScrollTrigger.config({ ignoreMobileResize: true })`, one shared slot; test on a real iPhone |
| **Scrub, Lenis and the theme editor** | Sections reload in the editor; Lenis must not run on phones; the store must stay still at rest | Kill timelines on `shopify:section:unload`, re-init on load; Lenis on wide + fine pointer only; keep `calmWhenIdle` and re-run the calm check |
| **Variant model** | Each colour is a product; sizes are variants; swatches are product links | Sibling products from a metafield list; the size step reads variant availability; never show stock counts (question 16) |
| **Reviews** | Ratings show per product, verbatim; Castle Grey has duplicate reviews | Pull count and score from Judge.me metafields; duplicates are the client's call (question 7) |
| **PIN check** | Mocked in the preview; no serviceability source | Hide until a courier list or API exists (question 17); otherwise show the policy's 5–7 working days |
| **Claims in content** | Health lines live in product descriptions and are printed on infographic photos | Content pass with the client before launch (question 21); keep those photos out until then |
| **Analytics weight** | Tags return on the real store | Defer to idle; re-measure; keep the events in `MEASUREMENT.md` |

## Confirm with the client before building

1. Who built and owns the live theme code? Duplicate it, or start from a clean OS 2.0 theme?
2. GTM and agency access to merge the duplicate Google tags.
3. GoKwik: keep for Buy now and checkout; any theme hooks it needs?
4. Judge.me: reviews export with photos; remove the Castle Grey duplicates.
5. Answers to the 20 open questions in the preview footer (`preview/src/lib/brand.js` → `openQuestions`), first: size chart (1), health lines (21), payment methods (3), layered photo files (18).
