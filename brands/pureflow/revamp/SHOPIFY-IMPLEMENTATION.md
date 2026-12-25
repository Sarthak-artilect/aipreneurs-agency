# PureFlow: Shopify implementation plan

For the Shopify developer. Store: `pureflowtape.com` on **Refresh 15.4.1** (free Shopify theme, OS 2.0). Preview code: `preview/src/sections/<name>/section.js` (each file starts with a `Shopify port:` comment), page order in `preview/src/pages/{home,collection,product}.js`, shared code in `preview/src/lib/`. Facts and banned claims: `design/OWNER-BRIEF.md` §2, `design/CRO-SPEC.md` §1–2. Events: `design/MEASUREMENT.md`.

**Approach:** duplicate the live theme → build on an unpublished copy → custom sections and snippets in Liquid (server-rendered), one shared motion bundle loaded after first paint. No page builder app.

**Port types:** **Native** = Refresh section, settings only · **Restyled** = Refresh section with new markup/CSS · **Custom** = new `sections/*.liquid` with schema and blocks.
**Effort:** dev-days for one developer who knows OS 2.0, including phone, reduced-motion and theme-editor states; excluding content gathering. ± 30 %.

## Quick wins on the live theme (ship first, no redesign)

| # | Fix | Audit | Dev-days |
|---|---|---|---|
| 1 | Remove the currency converter (159 `flagcdn.com` requests per page, console errors); store sells in ₹ | H-2, S-2 | 0.25 |
| 2 | Replace the ProductWiz gallery with Refresh's native media gallery (its first image is in the HTML; today 73 % of product LCP is load delay) | P-3 | 0.5 |
| 3 | Load Reelfy, ReferRush and Bitespeed widgets on interaction or below the fold; one Google tag | H-12, S-2 | 0.5 |
| 4 | Claims: drop "47% more oxygen", "#1", "only", "trusted by millions"; "CDSCO Approved" only with its number | S-1, P-2 | 0.25 |
| 5 | Shop page title "Home page" → "Breathe · Sleep · Recover"; menu: Shop link, "Nasal Strips" → Pro | C-1, H-7 | 0.25 |
| 6 | Reserve image heights on cards and gallery (CLS 0.36 / 0.53) | C-3, P-3 | 0.5 |
| 7 | One policy line under Add to cart (1–2 days processing, 2–10 delivery, returns rule, UPI · VISA · MasterCard) | P-5 | 0.25 |
| 8 | Fix `/products/purerest-by-pureflow` links; meta descriptions; one H1 per page | S-5, S-7 | 0.5 |
| | **Quick wins** | | **≈ 3** |

## Foundation (shared)

| Item | Preview file | Shopify | Port | Dev-days |
|---|---|---|---|---|
| Tokens (paper, wall, flow, mist, ink, tide), type scale, buttons, readouts, seam | `styles/` | `settings_schema.json` colours + `assets/base-wide-open.css` | Restyled | 1.5 |
| Fonts: Archivo variable (`wdth` 62–125, `wght` 700–900), Figtree, Martian Mono; latin subset + ₹ · ² → − | `public/fonts/` | `assets/*.woff2`, `@font-face` in `layout/theme.liquid`, preload Archivo + Figtree | Custom | 0.5 |
| Motion runtime: GSAP + ScrollTrigger + Flip, `axisScrub`, `countUp`, `playInView`, `scrub`, `initReveals`; reduced-motion gating; Lenis on desktop only via `import()` | `lib/motion.js` | `assets/motion.js` (deferred), re-init on `shopify:section:load` | Custom | 2 |
| Header + announcement (logo as black tile, 6-link menu, 3-fact swipe rail on phones, no auto-rotate) | `sections/header` | `header.liquid`, `announcement-bar.liquid`, menu `main-menu` | Restyled | 2 |
| Search | `lib/search.js` | Refresh predictive search, restyled | Restyled | 1 |
| Bag drawer (side drawer / phone bottom sheet, seam, policy line, quantity, subtotal) | `lib/bag.js` | Refresh `cart-drawer`, restyled; real `/cart/add.js` | Restyled | 2 |
| Store card (per-strip price, "5012 reviews" style count, brand-words chip, "+" quick add, pack sheet) | `lib/card.js`, `lib/quick-add.js` | `snippets/card-product.liquid` + quick-add modal; metafields for chip text | Restyled | 2.5 |
| Sticky bars: "Shop / Find yours" (home, shop page), "Add to bag · ₹749" (product) | `lib/sticky-bar.js`, `lib/shell.js` | `snippets/sticky-bar.liquid` + `assets/sticky-bar.js` | Custom | 1.5 |
| Footer (WhatsApp chat-only, email, policies, payment marks) | `sections/footer` | `footer.liquid` | Restyled | 0.5 |
| Events: `data-track` → `dataLayer`, mapped to GA4 `add_to_cart`, `sign_up` | `lib/track.js` | `assets/track.js` + GTM / Customer Events | Custom | 1 |
| Metafield definitions + content entry (materials, age lines, layer labels, test readouts, FAQ) | — | Settings → Custom data | — | 1.5 |
| QA: iOS Safari, mid Android, 1470 × 840 at 2×, 1920 × 1080 at 30 Hz; Lighthouse with apps on; `motion-parity.js` on the dev theme | — | — | — | 3 |
| **Foundation** | | | | **≈ 19** |

## Home (`templates/index.json`)

| # | Preview section | Shopify section · blocks | Port | Dev-days |
|---|---|---|---|---|
| 1 | `hero-wide-open` (Wide Open) | `hero-wide-open.liquid` · settings: eyebrow, heading, sub, proof line, product, quiz link, pouch image | **Custom** (sticky stage, walls, FLOW on `wdth`, 6 SVG air lines, CTA → chip → sticky bar hand-off) | 5 |
| 2 | `trust-strip` | `trust-strip.liquid` · blocks: text, link | Custom (small) | 0.5 |
| 3 | `finder` | `finder.liquid` · blocks: answer text + product | Custom | 1 |
| 4 | `range-rail` | Refresh `featured-collection` (collection `frontpage`, 6) with the store card | Restyled | 1 |
| 5–7 | `chapter-band` × 3 (PERFORM, BREATHE, RECOVER) | `chapter-band.liquid` · setting chapter · blocks: line, safety line, photo (desktop + phone crop), products | Custom (one section, three instances) | 2.5 |
| 8 | `measured` | `test-readouts.liquid` · blocks: value + label; richtext limits | Custom | 1 |
| 9 | `proof` | `proof.liquid` · blocks: quote, name, role | Custom | 1 |
| 10 | `offers` | `offers.liquid` · blocks: subscription, combo (2 products), bundle | Custom (combo adds 2 lines in one `/cart/add.js` call) | 1.5 |
| 11 | `in-our-words` | `in-our-words.liquid` · richtext + founder block | Custom (small) | 0.5 |
| 12 | `faq` | `faq.liquid` · blocks: question, answer (+ `FAQPage` JSON-LD) | Restyled `collapsible-content` | 0.5 |
| 13 | `capture` | Refresh `newsletter` (customer form) + WhatsApp opt-in via Bitespeed | Restyled | 1 |
| 14 | `closing` | `closing-passage.liquid` (shared with the shop page's next step) | Custom (small) | 0.5 |
| | Flow line (left gutter, §4.3) | in `motion.js`, on `<main>` | — | 0.25 |
| | **Home** | | | **≈ 16** |

## Shop page "Breathe · Sleep · Recover" (`templates/collection.json`, collection `frontpage`)

| # | Preview section | Shopify section · blocks | Port | Dev-days |
|---|---|---|---|---|
| 1 | `collection-head` (kinetic BREATHE · SLEEP · RECOVER, breadcrumb, count) | `main-collection-banner.liquid` · block: word + image (× 3) | Restyled + custom block | 1.5 |
| 2–4 | `collection-grid` (chips with counts, In-stock toggle, sort incl. "Most reviewed", cards) | `main-collection-product-grid.liquid`; chips from product tags or a `custom.group` metafield via Search & Discovery filters | Restyled | 3 |
| 5 | `line-up` (Pro · classic · Junior compare, after row 2) | `compare-strips.liquid` · blocks: product; metafields `custom.material`, `custom.age_line` | **Custom** | 2 |
| 6 | `bundles` | `bundles.liquid` (shares `offers` CSS) | Custom | 0.75 |
| 7 | `next-step` | `closing-passage.liquid` (shared) | — | 0.25 |
| 8 | `recently-viewed` (also product) | `recently-viewed.liquid` + `assets/recently-viewed.js` (localStorage → Section Rendering API) | Custom | 1 |
| | **Shop page** | | | **≈ 8.5** |

## Product (`templates/product.json`, Pro Nasal Strips)

| # | Preview section | Shopify section · blocks | Port | Dev-days |
|---|---|---|---|---|
| 1–2, 12 | `pdp-main` (breadcrumb, gallery, title, review count, price + compare-at, per-strip readout, colour, 4 pack tiles, One-time / Subscribe, quantity, "Add to bag · ₹749", Buy now, policy line, pincode, WhatsApp, share) | Refresh `main-product.liquid` · blocks: title, price, variant picker (pack tiles), **selling plans**, quantity, buy buttons, text, share; custom blocks: per-strip readout, policy line, pincode | Restyled (heaviest) | 5 |
| 3 | `pdp-highlights` | `product-highlights.liquid` · blocks: chip | Custom (small) | 0.5 |
| — | `pdp-wear` (While Sleeping · During Exercise) | `product-when-to-wear.liquid` · 2 blocks: image, label, text | Custom (small) | 0.5 |
| 4 | `narrowest-point` (0.64 → 0.82 cm², 36 dots, readouts, limits) | `test-proof.liquid` · settings: baseline, after; blocks: readout; richtext limits; inline SVG | **Custom** | 2 |
| 5 | `pdp-layers` (Layer by layer + How it works) | `product-layers.liquid` · image + blocks: layer name, words, band polygon | **Custom** | 1.5 |
| 6 | `pdp-for-whom` (who it is for and not for, wear limit) | `product-for-whom.liquid` | Custom (small) | 0.5 |
| 7 | `pdp-details` (How to use, When to wear, Material, Age, quality wording) | Refresh `collapsible-content` with product metafields | Native | 0.5 |
| 8–9 | `pdp-reviews` (count, write a review, 4 expert quotes) | Reviews app block + `expert-quotes.liquid` | Restyled + custom | 1.5 |
| 10 | `pdp-faq` | `faq.liquid` (shared) | — | 0.25 |
| 11 | `pdp-pair` (The Holy Combo "Add both", Mouth Tape card with its cautions) | `product-pairing.liquid` · blocks: combo, product card, richtext | Custom | 1 |
| 13 | `recently-viewed` | shared | — | 0 |
| | **Product** | | | **≈ 13** |

## Theme settings

| Setting | Value |
|---|---|
| Colours (schemes) | Scheme 1 paper `#FFFFFF` / ink `#0B1418`; scheme 2 wall `#F1EFF0`; scheme 3 flow `#15CBDD` with ink text only (white on flow is 2.1:1: never); scheme 4 mist `#E6F7F9`; links tide `#00707D` |
| Type | Headings Archivo 800 · body Figtree 16 px, 14 px floor · readouts Martian Mono (stack `"Martian Mono", "Figtree"`: it has no ₹ glyph) |
| Buttons | Ink fill, 52 px, full pill; price inside the label in mono |
| Cart | Type: drawer. Policy line under the subtotal |
| Product media | Native gallery, first image `fetchpriority="high"`, no lazy on tile 1 |
| Logo | The real file as a black tile, 36 px phone / 44 px desktop (vector logo requested) |
| Animations | Theme "reveal on scroll" off (motion.js owns motion) |
| SEO | Collection title, one H1 per template, meta descriptions; noindex the giveaway collections |

## Apps: keep, change, drop

Seen on the live store (`audit/report/product.md`, `audit/lighthouse/live-*.json` network log).

| App | Live cost | Plan |
|---|---|---|
| Hoppy Currency Converter | 159 flag requests per page, CORS errors | **Drop** (₹ only). If you sell abroad, use Shopify Markets |
| ProductWiz gallery | Late main image on product (8.5 s LCP element) | **Drop** → native gallery |
| Mega Menu Builder | Script on every page | **Drop** → native 6-link menu |
| ReferRush ("Earn ₹100") | 133 KB icon; tab over the hero; 20 × 20 close button | **Change**: move to account / footer, load on interaction |
| Reelfy (customer reels) | Video on product | **Keep optional**: below the fold, poster first, load on tap. Not in the preview |
| Bitespeed (WhatsApp marketing, pop-ups) | CORS errors | **Keep** for WhatsApp opt-in; defer to idle; no pop-up in the first 8 s |
| Doran product reviews | Dark app block | **Keep or switch** (Judge.me / Okendo): needs an app block, review count + average as metafields for cards, and a review export |
| Essential post-purchase upsell | Post-checkout only | **Keep** (no storefront cost) |
| Giraffly trust badges | Script | **Drop**: trust lines are in the theme |
| Subscription app (`subscriptions.pureflowtape.com`; app not identified) | — | **Keep**: must expose Shopify **selling plans** so the picker's One-time / Subscribe is native |
| Google tags, Meta, Clarity, Bing | Google 523 KB, Meta 269 KB | One Google tag via GTM, all loaded after interaction or idle |

Budget per page: own JS ≤ 90 KB gz on phones (GSAP + ScrollTrigger + Flip ≈ 55 KB); apps and tags after first paint.

## Total

| Block | Dev-days |
|---|---|
| Quick wins (live theme) | ≈ 3 |
| Foundation + shared + QA | ≈ 19 |
| Home | ≈ 16 |
| Shop page | ≈ 8.5 |
| Product | ≈ 13 |
| **Full build (excl. quick wins)** | **≈ 57** |
| **Everything** | **≈ 60 (± 30 %)** |

Order: quick wins → product (biggest buying-path gain, A/B test it) → shop page → home.

## Risks

| Risk | Why | Mitigation |
|---|---|---|
| **LCP on Shopify** | The preview prerenders the hero, the first card row and the buy block at build time and inlines critical CSS; it has no apps and no Shopify server time (live product: 1.5 s) | Liquid renders these server-side by default: keep them out of JS. Inline the critical CSS for the three templates (`{% style %}`), preload Archivo + Figtree and the hero pouch, defer every app. Re-run Lighthouse on the dev theme with apps on before sign-off |
| **Variable-font axis animation** | FLOW and the chapter words animate `font-variation-settings: "wdth"`; this repaints text each step, and a fallback font has no `wdth` axis | Self-host the Archivo variable woff2 with the `wdth` 62–125 axis, subset and preloaded (as in `preview/public/fonts/`), so no fallback ever shows during the scrub; write only when the rounded value changes (`axisScrub`); fixed `font-size` and `contain: layout paint` so nothing reflows; reduced motion = `wdth` 100 |
| **Tap hold-and-replay** (`playInView` with tap-to-replay on the phone line-up and layers) | Replays must not stack, must not block scrolling, and the theme editor reloads sections | Kill the previous timeline before replay; `touch-action: pan-y`; re-init on `shopify:section:load`, clean up on `shopify:section:unload` |
| **Sticky stage and chip hand-off** | Hero uses CSS `position: sticky` (200 svh phone / 240 vh desktop) with the chip handing over to the sticky bar in one frame; iOS URL bar resizes | `svh` units, `ScrollTrigger.config({ ignoreMobileResize: true })`; one shared slot for chip and bar; test on a real iPhone |
| **Subscription integration** | The preview computes 15 % off the listed price; the real price comes from the app's selling plans | Read `selling_plan_allocations` in Liquid; show the app's price; confirm the 15 % with the client (open question) |
| **Reviews app for ratings** | No star average is shown until the client confirms one ("4.8/5" came from a screenshot) | Pull count and average from the app's metafields; show stars only after confirmation; keep "5012 reviews" verbatim until then |
| **Pincode check** | Mocked in the preview; no delivery-estimate source exists | Hide until a courier API (e.g. the brand's shipping partner) is confirmed; otherwise show the policy's 2–10 business days |
| **Claims in content** | Banned lines live in product descriptions and images (e.g. "47%", hold time on the render) | Content pass with the client before launch; crop or replace images with baked-in claims (as in the preview crops) |
| **Analytics weight** | Tags return on the real store | Defer to idle; re-measure; keep events from `MEASUREMENT.md` |

## Confirm with the client before building

1. Which subscription app runs `subscriptions.pureflowtape.com`, and does it use Shopify selling plans?
2. Keep Doran reviews or switch? Can we get a review export?
3. Is international selling needed (decides the currency converter)?
4. Answers to the 23 open questions in the preview footer (`preview/src/lib/brand.js` → `openQuestions`), first: rating, CDSCO number, "47%" removal, hold time.
