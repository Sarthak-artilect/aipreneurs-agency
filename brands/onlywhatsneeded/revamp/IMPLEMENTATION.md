# Only What's Needed: implementation plan

> V1 plan below (≈ 53 dev-days); **V2 delta** after the Total section (≈ 75 dev-days in all).

**The store is not Shopify.** It runs on a shared Next.js commerce platform (Mosaic Wellness; images on `i.mscwlns.co`) where pages are assembled from widgets. Widget types seen in `source/pages.json → sections`: `MEDIA_BACKGROUND_WITH_CTA`, `PRODUCT_CARD_GRID`, `MEDIA_SLIDER`, `CALL_TO_ACTION`, `BANNER`, `TEST_RESULTS`, `MEDIA_WITH_FOOTER_SLIDER`, `MEDIA_WITH_PILLS_SLIDER`, `REELS_SLIDER`, `RATINGS_AND_REVIEWS`, `ACCORDION`, plus PDP widgets `EXPANDED_MEDIA`, `BUTTON`, `PRODUCT_SUMMARY`, `PRODUCT_SWITCHER`, `INSTALLMENT_OPTIONS`, `PRODUCT_CALL_TO_ACTION`, and on other pages `HIGHLIGHT_GRID`, `INGREDIENT_COMPOSITION`, `PROGRESSIVE_SCROLL_DISPLAY`, `COMPARISON_TABLE`, `TEXT_CONTAINER`, `MEDIA_WITH_INFO_CARDS`, `MEDIA_WITH_READ_MORE`, `BRICK_SECTION`.

Preview code: `preview/src/sections/<name>/section.js` (each has a `Platform port:` header comment), page order in `preview/src/pages/{home,collection,product}.js`.

**Port types:** **Existing** = same widget, content or settings only · **Configured** = existing widget with a new card template / styling / settings · **Custom** = new component the platform must accept.

**Effort is an estimate** in dev-days for one front-end developer who knows the platform, including responsive and reduced-motion states, excluding client content gathering and platform-side approvals. Treat it as ±30 %.

## Quick wins (no new components, ship first)

| # | Fix | Audit IDs | Est. dev-days |
|---|---|---|---|
| 1 | Mobile PDP stacking: below 768 px stack `topLeftWidgets` over `topRightWidgets` at 100 % width; no horizontal scroll | P-1 | 0.5 |
| 2 | Eager LCP image: first hero banner / first card row / PDP tile 1 as `<img loading="eager" fetchpriority="high">`, sized WebP; pack shot (not video) as PDP tile 1 | H-1, H-2, C-1, P-2 | 1 |
| 3 | Defer GTM, Facebook, Mixpanel, New Relic to idle or first interaction (`next/script` `lazyOnload` or Partytown); fix the Mixpanel CORS error | H-12, P-6, C-11 | 0.5 |
| 4 | Metas: one title + meta per PDP from its own highlights (fix the unflavoured and shaker metas), H1 + unique title per route, OG images | S-1, S-2, P-5, P-14, H-10, H-14, C-10 | 0.5 |
| 5 | Viewport: one tag, zoom allowed (`width=device-width, initial-scale=1`) | S-4, H-11, P-18 | 0.1 |
| 6 | Shop page: reserve grid height (CLS 0.155), show the 500 g whey and 2 kg packs | C-2, C-5 | 0.4 |
| | **Quick wins total** | | **≈ 3** |

## Section map

### Foundation (shared)

| Item | Port | Est. dev-days |
|---|---|---|
| Design tokens (paper, ink, 5 pouch pastels, hairline rules), self-hosted fonts, theme | Configured (platform theme) | 2 |
| Motion runtime: GSAP + ScrollTrigger loaded after LCP, `motion-ok` gating, reduced-motion paths | Custom (shared script) | 1.5 |
| Sticky chapter index (`chapter-index`) | Custom | 1 |
| Cross-device QA (mid Android, iOS Safari, desktop) and Lighthouse re-runs | — | 3 |
| **Subtotal** | | **7.5** |

### Home (`pages/home.js`)

| Preview section | Live widget | Port | Est. dev-days |
|---|---|---|---|
| `header` (pouch switcher) | Storefront header | Configured + small custom switcher | 1.5 |
| `hero-unfold` (The Unfold) | `MEDIA_BACKGROUND_WITH_CTA` | **Custom** (sticky stage, 5 layers, server-rendered `<img>`) | 5 |
| `label-cards` | `PRODUCT_CARD_GRID` | Configured (custom card template, reused on Shop All) | 3 |
| `ch-whats-in` | `MEDIA_SLIDER` / `CALL_TO_ACTION` | Custom rich-text label panel | 1.5 |
| `ch-whats-not` (+ `pdp-not`) | `MEDIA_SLIDER` | Custom strike list (one component, two pages) | 1 |
| `ch-tested` | `TEST_RESULTS` + `MEDIA_WITH_FOOTER_SLIDER` | Configured (restyle and merge) | 1.5 |
| `ch-tally` (vote counter + poll bars) | `MEDIA_SLIDER` | **Custom** (fed by vote data) | 2 |
| `ch-made` (+ `pdp-made`) | `MEDIA_SLIDER` + `BANNER` | Existing (poster-first video, `preload="none"`) | 1 |
| `own-rules` | `CALL_TO_ACTION` | Configured / `TEXT_CONTAINER` | 1 |
| `founder` | none on home (`MEDIA_WITH_INFO_CARDS` on Our Story) | Custom band | 1 |
| `promise-band` (also Shop All) | none | Custom policy strip | 0.5 |
| `closing-cta` | `BANNER` | Existing (fix title render, H-13) | 0.5 |
| `footer` | Storefront footer | Configured (contrast, labels, year) | 0.5 |
| `sources` (footnotes) | — | Rich text (`TEXT_CONTAINER`), or drop once client confirms facts | 0.5 |
| **Subtotal** | | | **21.5** |

### Shop All (`pages/collection.js`)

| Preview section | Live widget | Port | Est. dev-days |
|---|---|---|---|
| `colour-code` (The Colour Code) | none (above `shop-all-screen`) | **Custom** | 3 |
| `shop-chips` (filters with swatches) | Category rail | Configured / custom filter chips | 2 |
| `shop-grid` (14 cards, normal scroll, `ItemList` JSON-LD) | `PRODUCT_CARD_GRID` in `shop-all-screen` | Configured (shares the card template) | 2 |
| `protein-chooser` (Which protein is mine?) | none (`COMPARISON_TABLE` exists on other PDPs) | Custom, or a configured `COMPARISON_TABLE` | 1.5 |
| `proof-strip` | `CALL_TO_ACTION` | Existing | 0.5 |
| **Subtotal** | | | **9** |

### Product (`pages/product.js`)

| Preview section | Live widget | Port | Est. dev-days |
|---|---|---|---|
| `pdp-main` (gallery, buy panel, picker following the pack, ₹/kg, delivery line, breadcrumb top) | `EXPANDED_MEDIA` + `BUTTON` + `PRODUCT_SUMMARY` + `PRODUCT_SWITCHER` + `INSTALLMENT_OPTIONS` + `PRODUCT_CALL_TO_ACTION` | Configured (layout + new fields) | 4 |
| `pdp-stamps` (Seven Stamps) | `TEST_RESULTS` + `MEDIA_WITH_FOOTER_SLIDER` | **Custom** (merged report + stamp motion) | 3 |
| `pdp-inside` (What's in it, nutrition text rows) | `MEDIA_WITH_PILLS_SLIDER` | Custom label panel (`INGREDIENT_COMPOSITION` exists on the yeast PDP: check first) | 1.5 |
| `pdp-not` | — | Shares the home strike list | 0 |
| `pdp-choices` | `MEDIA_SLIDER` | Existing | 0.5 |
| `pdp-made` | `MEDIA_SLIDER` | Shares `ch-made` | 0 |
| `pdp-reviews` | `MEDIA_SLIDER` + `REELS_SLIDER` (+ `RATINGS_AND_REVIEWS`, present on `/product/whey-protein`, absent on `-2`) | Configured (HTML review text from the review source) | 1 |
| `pdp-faq` | `ACCORDION` | Existing + `FAQPage` JSON-LD | 0.5 |
| `pdp-pairs` | `PRODUCT_CARD_GRID` | Existing (2 cards) | 0.5 |
| `pdp-bar` (one-line sticky order bar) | `PRODUCT_CALL_TO_ACTION` sticky | Configured | 1 |
| **Subtotal** | | | **12** |

### Total (estimate)

| Block | Dev-days |
|---|---|
| Quick wins | ≈ 3 |
| Foundation | 7.5 |
| Home | 21.5 |
| Shop All | 9 |
| Product | 12 |
| **Full rebuild (excl. quick wins)** | **≈ 50** |
| **Everything** | **≈ 53** |

Custom components count: hero-unfold, chapter-index, ch-tally, colour-code, pdp-stamps, plus small ones (label panel, strike list, founder band, promise band, pouch switcher, protein chooser). If the platform will not host custom components, the three signature moments fall back to their static (reduced-motion) layouts in existing widgets; that cuts roughly 10 dev-days and most of the "wow".

## V2 delta (2026-11-05)

V2 (`design/V2-PLAN.md`) keeps every V1 section and adds the store layer. Code: `preview/src/lib/components/` (shared components), `preview/src/lib/{bag,search,track}.js`, new sections under `preview/src/sections/`. Events: `design/MEASUREMENT.md`.

### New shared components

| Component | Preview file | What it does | Platform port |
|---|---|---|---|
| Stamp | `lib/components/stamp.js` | One PASSED stamp (96 × 40, −6°) for hero, cards, Seven Stamps | Custom snippet (CSS + markup) |
| Store card | `lib/components/store-card.js` | 4:5 pack tile, name + variant line, price, ₹/kg, ★ rating + exact count, "+" quick add, stamp | `PRODUCT_CARD_GRID` custom card template (replaces V1 label card) |
| Trust strip | `lib/components/trust-strip.js`, `sections/trust-strip` | 7 tests · cancel before delivery · 7-day replacement · UPI & cards | Custom component (replaces V1 promise band) |
| Sticky bars | `lib/components/sticky-bar.js`, `sections/pdp-bar`, `sections/shop-bar` | Phone split "Add to bag \| Buy now" (PDP), slim "Shop protein" bar (home, Shop All), desktop label strip (PDP) | `PRODUCT_CALL_TO_ACTION` sticky (PDP) + custom bar |
| Bag drawer | `lib/bag.js` | Drawer with lines, quantity, subtotal, focus trap; opens on every add | **The platform's own cart**, restyled as a drawer |
| Search | `lib/search.js` | Overlay search over the 14 products with quick add | **The platform's search**, restyled (predictive search replaces the static index) |
| Tracking | `lib/track.js` | One listener; `data-track` clicks and valid PIN-code / sign-up submits → `window.dataLayer` | Same file + GTM mapping (`MEASUREMENT.md`) |

### New or changed sections

| Page | Section | Was (V1) | Live widget | Port |
|---|---|---|---|---|
| Home | `hero-unfold` | Paper hero, pouch 634 px | `MEDIA_BACKGROUND_WITH_CTA` | Custom (whey panel, 820 px pouch, price on the CTA, larger Unfold panels) |
| Home | `home-chooser` | none | none | Custom (4 tiles → Shop All `?type=`) |
| Home | `label-cards` | Label cards | `PRODUCT_CARD_GRID` | Configured with the store card + "Shop all 14" bar |
| Home | `home-close` | `closing-cta` + `own-rules` | `BANNER` + `ACCORDION` | Custom band: 2 bundle receipts, 4 FAQs, email sign-up, closing CTA |
| Shop All | `shop-chips` | Type chips | Category rail | Custom filter + sort rail (type, flavour, pack size; price, ₹/kg, rating) |
| Shop All | `shop-compare` | `protein-chooser` | `COMPARISON_TABLE` (on other PDPs) | Configured `COMPARISON_TABLE` or custom |
| Shop All | `shop-bundles` | none | none | Custom (savings computed from listed prices) |
| Shop All | `shop-next` | `proof-strip` | `CALL_TO_ACTION` | Custom next-step band |
| Product | `pdp-main` | Buy panel below the fold on phones | `EXPANDED_MEDIA` + `PRODUCT_SUMMARY` + `PRODUCT_SWITCHER` + `INSTALLMENT_OPTIONS` + `PRODUCT_CALL_TO_ACTION` | Configured + new: quantity stepper, picker that never dead-ends, PIN-code check, Web Share, wallet + EMI lines |
| Product | `pdp-reviews` | Summary + gaps | `RATINGS_AND_REVIEWS` | Configured (summary now; quotes from the review export) |
| Product | `pdp-recent` | none | none | Custom (recently viewed from local storage) |

### Widget map changes on the brand's Next.js platform

| Change | Widgets |
|---|---|
| New card template used on home, Shop All, PDP Pairs, search | `PRODUCT_CARD_GRID` |
| Sticky bar becomes split on phones + label strip on desktop | `PRODUCT_CALL_TO_ACTION` |
| Cart and search: restyle the platform's own, no mock | Storefront header, cart |
| New custom slots: trust strip (under hero / under the Shop All header), chooser, home close band, filter rail, bundles, next step, recently viewed | Custom components (confirm with Mosaic, question 1 below) |
| `COMPARISON_TABLE` brought to Shop All | `COMPARISON_TABLE` |
| `data-track` on every buy action + `track.js`; GTM mapped to GA4 `add_to_cart` / `sign_up` | `_document` / tag manager |
| Retired from V1: `promise-band`, `protein-chooser`, `proof-strip`, `closing-cta`, `own-rules` (folded into the founder band) | — |

### Dev-day delta

**Assumption:** same as V1: one front-end developer who knows the platform; includes responsive, reduced-motion and phone-parity states; excludes content gathering and platform approvals; ±30 %. **It assumes the platform's cart, search and PIN-code serviceability can be restyled and called from a custom component.** If they cannot, add ≈ 3 (cart drawer) + 2 (search) + 1 (PIN code) dev-days.

| Line | Dev-days |
|---|---|
| Store card (shared template; V1's 3 days for label cards stay) | +1 |
| Stamp component | +0.5 |
| Trust strip (replaces promise band) | 0 |
| Sticky bars: phone split + slim shop bar + desktop strip | +2 |
| Cart drawer on the platform cart | +2 |
| Search restyle | +1.5 |
| `track.js` + GTM / GA4 mapping and QA | +1 |
| Type scale and token update | +0.5 |
| Home: hero whey panel + larger Unfold panels | +1.5 |
| Home: chooser | +1 |
| Home: close band (bundles, FAQ, sign-up, CTA) minus retired `closing-cta` + `own-rules` (1.5) | +1 |
| Home: sign-up form wired to the brand's email / WhatsApp tool | +1 |
| Shop All: filter + sort rail on real facets | +2 |
| Shop All: compare table (replaces the chooser's 1.5) | 0 |
| Shop All: bundles + next step | +2 |
| Product: quantity, picker rules, wallet / EMI lines | +1 |
| Product: PIN-code check | +1 |
| Product: share + recently viewed | +1 |
| Product: reviews summary + split bar | +1 |
| Extra cross-device QA (bars, drawer, filters) | +1 |
| **V2 delta** | **≈ 22** |

| Block | V1 | V2 |
|---|---|---|
| Quick wins | ≈ 3 | ≈ 3 |
| Foundation + shared components (incl. QA) | 7.5 | ≈ 17 |
| Home | 21.5 | ≈ 26 |
| Shop All | 9 | ≈ 13 |
| Product | 12 | ≈ 16 |
| **Full rebuild (excl. quick wins)** | **≈ 50** | **≈ 72** |
| **Everything** | **≈ 53** | **≈ 75** |

Order of port: product → Shop All → home (biggest buying-path gain first), with an A/B test on the product page before the rest (`PITCH.md`, "How we prove it").

Extra questions for the platform (add to the list below): 11. Can a custom component open the platform cart and add a line with quantity? 12. Is there a predictive search API? 13. Is there a PIN-code serviceability / delivery-estimate API? 14. Can `COMPARISON_TABLE` be placed on a listing page?

## Risks

| Risk | Why | Mitigation |
|---|---|---|
| Platform limits on custom components | Shared Mosaic platform; unknown if brands can ship their own components, scripts or CSS per widget | Confirm first (below); design every moment so its static frame works in an existing widget |
| Client-side rendering | Live hero and sections paint client-side (desktop NO_LCP; 69–90 % of LCP was render delay in past revamps). The preview's speed relies on prerendered HTML | Make sure the hero, H1 and first product row are server-rendered by Next.js (SSR/SSG), not hydrated in later |
| Analytics weight | Preview has no tags; live has GTM, Facebook, Mixpanel, New Relic (~545 KiB unused JS per page) | Defer all tags to idle; budget ≤ 75 KB gz own JS per page; re-run Lighthouse with tags on before sign-off |
| Mobile LCP still above 2.5 s on home / Shop All in the preview (3.2 / 3.3 s, no CDN) | Hero cut-out and fonts on slow 4G | CDN image resizing, AVIF, font subsetting; measure on the real domain |
| Facts not yet supplied | 15 client inputs (see `PITCH.md`) | Visible placeholders; nothing invented |
| Shared template leftovers | Product data carries another brand's fields (hair gummies, alopecia) | Never surface them; ask the platform to clear them |

## Confirm with the platform (Mosaic Wellness)

1. Can the brand ship **custom components** (own JS + CSS) inside a page, and in which slots (above `shop-all-screen`, between PDP widgets)?
2. Can a widget render **server-side** (SSR/SSG) so the hero image and H1 are in the first HTML?
3. Can we add **one shared script** (GSAP, ~55 KB gz) loaded after LCP, and per-page CSS tokens?
4. Can `PRODUCT_CARD_GRID` take a **custom card template** (protein per scoop, size chips, ₹/kg, rating + count)?
5. Can `TEST_RESULTS` be restyled or replaced while keeping links to `/habit/honest-report`?
6. Where do the **tag scripts** load (`_document`?), and can they move to `lazyOnload` / Partytown?
7. Who controls the **viewport tag**, page titles, metas, OG images and JSON-LD?
8. Is review text available as data (not images) for `RATINGS_AND_REVIEWS`, and is there an export?
9. Does the PDP layout allow a breakpoint change (stack below 768 px) without platform work?
10. Do View Transitions / custom `<html>` attributes (`data-world`, `data-pack`) survive the platform's router?
