# Recode Studios: Shopify implementation plan (Seven Swipes)

How the preview (`clients/recode/preview/`) becomes a live Online Store 2.0 theme on shop.recodestudios.com. Every section below maps to the `Shopify port:` comment at the top of that section's file. The preview is vanilla JS + CSS with GSAP on the home page only, so most of it moves to Liquid with little rewriting.

**Total estimate: about 150 h** (≈ 127 h sections + ≈ 8 h theme setup, fonts and metafields + ≈ 15 h app clean-up, QA and launch) (one developer who knows OS 2.0; ranges in the tables below).

## 1. Theme base

| Decision | Plan |
|---|---|
| Base | A fresh OS 2.0 theme from **Dawn** (current version), not the live theme. Dawn already gives us the Ajax cart drawer, predictive search, facets and the JSON templates we need. |
| Templates | `index.json`, `collection.json` (lips shelf), `collection.default.json` (other shelves, same section without the week band), `product.json` (default), `product.velvet-vibes.json` (Shade takeover + two-row picker). |
| JS | Native ES modules per section in `assets/` (`hero-seven-swipes.js`, `collection-shelf.js`, `product-main.js`, `bag.js`, `motion-lite.js`, `track.js`). GSAP + ScrollTrigger loaded only by `index.json` (deferred module). Lenis desktop only, dynamic import. |
| Fonts | Self-host Bricolage Grotesque (variable wdth + wght, Latin subset) and Figtree 400–700 as woff2 in `assets/`, preloaded, `font-display: swap` with `size-adjust` fallbacks. The preview now self-hosts them this way (`preview/public/fonts/`, `src/styles/fonts.css`): mobile scores went 90→99 home, 81→87 collection, 86→93 product. |
| Images | `image_url` + `image_tag` with `widths` and `sizes` for every product photo (the store's originals are up to 3249 × 4320 px). First image per template: `loading: 'eager'`, `fetchpriority: 'high'`. Crayon cut-outs (7 days) upload as theme assets or files. |
| Data the theme needs | Variant metafield `custom.shade_hex` (colour per shade, values sampled in the preview: `lib/swipe.js`, section files); variant metafield `custom.shade_group` (moods / week); product metafield `custom.format` and `custom.finish` (for facets, confirmed by the client); product metafield `custom.shade_family` (groups the 8 True Stay products into one card). |

## 2. Sections and blocks

| # | Preview section (file) | OS 2.0 section / snippet | Blocks and settings | Hours |
|---|---|---|---|---|
| 1 | Header + offer line + bottom tab bar (`sections/header`) | `sections/header.liquid`, `sections/announcement-bar.liquid`, `snippets/bottom-tab-bar.liquid`, `snippets/predictive-search.liquid` | Menu = linklist `main-menu` (6 tabs: Lips, Eyes, Face, Face Wash, Combos, Bestsellers); logo = `settings.logo`; offer line = one text setting (static, reserved height, no marquee); search on `/search/suggest.json` | 10–12 |
| 2 | Bag drawer + free-shipping swipe meter (`lib/bag.js`) | `snippets/cart-drawer.liquid` + `assets/bag.js` on the Ajax Cart API | Settings: two thresholds (₹499 prepaid, ₹1,000 all); shade dot from `custom.shade_hex` per line | 8–10 |
| 3 | Footer (`sections/footer`) | `sections/footer.liquid` | Linklists `footer-shop`, `footer-help`, `footer-company`, `footer-investors` (all corporate pages move here); contact, address, fraud notice as settings | 4–5 |
| 4 | **Hero: Seven Swipes** (`sections/hero-swipes`) | `sections/hero-seven-swipes.liquid` + `assets/hero-seven-swipes.js` | Product picker (Velvet Vibes); 7 blocks = weekday variants, each with crayon image + colour; text settings for H1, sub, credentials, both CTAs. Static first frame in Liquid (H1, Sunday crayon, Sunday swipe), motion added by JS | 18–22 |
| 5 | Proof strip (`sections/proof-strip`) | `sections/proof-strip.liquid` | Blocks: Judge.me badge app block, press text/logos, shipping text, COD text | 3 |
| 6 | Shop by door (`sections/shop-doors`) | `sections/shop-doors.liquid` | Blocks: collection + image + swipe colour; Aflairza block with "separate" style | 4 |
| 7 | The Moods (`sections/moods`) | `sections/the-moods.liquid` | Product = Velvet Vibes; 8 variant blocks with colour; Add uses the cart API | 5–6 |
| 8 | Bestsellers rail (`sections/bestsellers`) | `sections/product-rail.liquid` + `snippets/card-product.liquid` | Collection picker (`new-best-seller`), limit; card shows swipe colour from metafield | 4 |
| 9 | True Stay, one card / 8 dots (`sections/true-stay`) | `sections/shade-family.liquid` | Blocks: one product per shade + colour (or read `custom.shade_family`) | 4–5 |
| 10 | Glitter & Pixel tiles (`sections/glitter-pixel`) | `sections/fx-tiles.liquid` | Blocks: product + display name + effect select `none / pixel / glitch` | 3–4 |
| 11 | Brand band (`sections/brand-band`) | `sections/brand-band.liquid` | Two display lines, rich text, link | 2 |
| 12 | Find us IRL (`sections/find-us`) | `sections/find-us.liquid` | Line + link to store locator | 1 |
| 13 | Service band (`sections/service-band`) | `sections/promise-band.liquid` | Text blocks; lines from shop policies | 2 |
| 14 | **Lipsticks shelf**: header, chips, swipe ribbon, cards, week band (`sections/collection-shelf`) | `sections/main-collection.liquid` + `assets/collection-shelf.js` + `snippets/card-product.liquid` | Shopify Search & Discovery facets on `custom.format` / `custom.finish`; sort; "featured product" block (the week band); "featured shade" blocks; ribbon colours from the cards' metafields | 16–20 |
| 15 | Shade help (`sections/shade-help`) | `sections/shade-help.liquid` | Blocks: one per format with a filtered collection URL | 2–3 |
| 16 | Recently viewed (`sections/recently-viewed`) | `sections/recently-viewed.liquid` + `assets/recently-viewed.js` | Reads localStorage; renders cards via the Section Rendering API | 3 |
| 17 | **Product main: gallery, Shade takeover, buy panel, sticky bar** (`sections/product-main`, `lib/sticky-bar.js`) | `sections/main-product.liquid` + `assets/product-main.js` + `snippets/sticky-bar.liquid` + `snippets/pincode-check.liquid` | Picker = "Colour" option as dots in two groups by `custom.shade_group`; variant → `?variant=`; gallery jumps to the variant's media; quantity; policy line from shop policies; pincode check keeps the live delivery app | 16–20 |
| 18 | Product details accordions (`sections/product-details`) | `sections/product-details.liquid` | Description split by its headings + collapsible-tab blocks; Shipping and Returns read `shop.policies` | 3 |
| 19 | Reviews (`sections/product-reviews`) | `sections/product-reviews.liquid` | Judge.me review widget app block (as live); no AI summary, no "viewing" counter | 2 |
| 20 | Pairs with (`sections/pairs-with`) | `sections/product-recommendations.liquid` | Intent `complementary` (Search & Discovery app) | 2–3 |
| 21 | Swatch-morph page transition (moment 5) | `layout/theme.liquid` CSS + small script | `@view-transition { navigation: auto }`; names set on `pageswap` / cleared on `pagereveal` | 2 |
| 22 | Analytics contract (`lib/track.js`) | `assets/track.js` | Same `dataLayer` events (view, add, filter, search) for GTM / GA4 | 2 |
| | **Sum of sections** | | | **≈ 127 h (mid of ranges)** |
| | Theme setup: Dawn base, tokens, self-hosted fonts, metafield definitions | | | **≈ 8 h** |
| | App clean-up, QA (Safari, Chrome, Firefox; 390 px phone; 2x laptop + 4K monitor), Lighthouse pass, launch on an unpublished theme first | | | **≈ 15 h** |

## 3. Theme settings (`settings_schema.json`)

| Group | Settings |
|---|---|
| Colours | Paper, blush, ink, ink-2, pink, pink-deep; the 7 weekday and 8 mood colours (also stored per variant) |
| Type | Display and body font files (self-hosted), base size (16), minimum (14) |
| Shipping | Prepaid threshold (₹499), all-orders threshold (₹1,000), COD line |
| Contact | Support email, toll-free number + hours, WhatsApp number, company address, fraud notice text |
| Motion | Master switch "Reduce motion for everyone" (extra to the visitor's own setting), hero on/off |
| Social / press | Social handles; press logo images (waiting on client) |

## 4. Apps: what stays, what goes

The live home page loads **36 third-party vendors** (Lighthouse `third-party-summary`, `audit/lighthouse/live-home-mobile.report.json`). Main-thread cost and blocking time are from that report. The role of each vendor is read from its name and the audit; **the client confirms each before anything is removed.**

| Vendor (from Lighthouse) | Blocking time | Likely role | Plan |
|---|---|---|---|
| Shopify, myshopify, shop.app | 131 ms | Platform | Stay |
| Judge.me | 4 ms (993 ms main thread) | Reviews | **Stay**, load the widget below the fold / on view |
| cashfree.com | **965 ms** | Payments | Keep only inside checkout; remove from storefront pages |
| shopflo.com / shopflo.co | **726 ms**, 2 MB | Checkout | Keep for checkout; load on the checkout button, not on page load |
| razorpay.com | 0 ms | Payments | Checkout only; pick one gateway set with the client |
| snapmint.com | 36 ms | EMI | Optional: one line on the product page only above ₹999 (P-6), or remove |
| Google Tag Manager (960 KB) | **576 ms** | Tags | Stay, one container; move pixels inside it and clean old tags |
| Google Analytics, Doubleclick, merchant-center | 0 ms | Analytics / ads | Through GTM only |
| Facebook | 196 ms | Ads pixel | Stay, through GTM, after interaction |
| Snapchat, Criteo | 0 ms | Ads pixels | Keep only if still running ads; through GTM |
| Clarity | 407 ms | Session recording | One recorder at most; sample, or remove |
| New Relic, Sentry | 0 ms | Monitoring | Keep one |
| helpcenterapp.com | 235 ms | AI chat bubble | **Remove** (H-7: max one floating element) |
| quickreply.ai, bitespeed.co, bikayi.app | 0 ms | WhatsApp tools | Keep **one** WhatsApp button (+91 98778 16471) |
| aitrillion.com | 72 ms | Loyalty / rewards / popups | Review: keep rewards if used, no popup on first screen |
| minmaxify.com | 63 ms | Order limits | Stay if limits are needed; otherwise remove |
| qikify.com | 22 ms | Menu / UI widget | Remove (the new header replaces it) |
| bikinfo.co, useamp.com, eoscity.com, swopstore.com | 0–39 ms | Unclear from the name | Client confirms; remove if unused |
| Firebase, Google CDN, jQuery CDN, Google Fonts | 0–10 ms | Libraries | Remove (the new theme needs none; fonts self-hosted) |

**Target:** under 15 vendors on storefront pages (audit H-1), with checkout tools loading only at checkout.

## 5. Effort by phase

| Phase | Work | Hours |
|---|---|---|
| 1. Foundation | Dawn base, tokens, fonts, metafields, header, footer, bag drawer, card snippet, analytics | 35 |
| 2. Home | Hero, proof, doors, moods, rail, True Stay, tiles, bands | 50 |
| 3. Lips shelf | Collection shelf, facets, ribbon, shade help, recently viewed | 24 |
| 4. Product | Main product + takeover, details, reviews, pairs with, transitions | 26 |
| 5. Apps + QA + launch | App clean-up, cross-device QA, Lighthouse, go-live | 15 |
| | **Total** | **≈ 150 h** (about 4 working weeks for one developer) |

## 6. Risks

| Risk | Why | How we handle it |
|---|---|---|
| Motion on Liquid | The hero's static first frame must come from Liquid exactly as the preview prerenders it, or LCP and CLS slip. Theme editor reloads sections, which can leave ScrollTrigger instances behind. | Liquid renders the finished first frame; JS only adds motion. Listen to `shopify:section:load/unload` to kill and rebuild triggers. Keep reduced-motion and Save-Data finished frames. |
| Judge.me | Its widget is the heaviest app we keep (≈ 1 s main thread on the live page) and causes layout shift (0.16 mobile CLS from the medals, audit). | Reserve its height; load on view; use the app block, not the legacy script; no typed stars anywhere. |
| Variant images | The Shade takeover needs each of the 15 variants linked to its own packshot. Today the 36 photos are not attached per variant, and all have no alt text. | Client (or we) attach variant images and write alt text "Velvet Vibes Lip Crayon, 05 Red Flag Energy"; fill `custom.shade_hex`. About 2 h of data work per lip line. |
| True Stay as one card | The store sells 8 shades as 8 separate products. | Short term: `custom.shade_family` groups them in the card. Long term: merge to one product with variants (client decision, SEO redirects needed). |
| Performance | The new theme only stays fast if the apps go. Every app re-added puts back blocking time. | App plan above; a Lighthouse check on every release; budget per page (home JS ≤ 85 KB gz, collection and product ≤ 30 KB). |
| Fonts | Two variable families can cost 100 KB+ and delay text on 4G. | Self-host Latin subsets, preload, `size-adjust` fallbacks. |
| Checkout | Shopflo / Cashfree run a custom checkout; we do not change checkout. | Keep their buttons wired to the new bag drawer; test COD and prepaid paths. |
| Data hygiene | `-copy` handles, two vendor spellings, internal collections in navigation. | Client unpublishes / redirects before launch; the new menus link only clean handles. |
