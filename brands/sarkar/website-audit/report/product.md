# Audit: Product `/products/orion`

Live: https://www.sarkar.store/products/orion · Captured 2026-10-26 · Evidence root: `clients/sarkar/`

| Lighthouse | Perf | A11y | BP | SEO | LCP | TBT | CLS | Weight | Requests |
|---|---|---|---|---|---|---|---|---|---|
| Mobile | 66 | **77** | 93 | 92 | **16.1 s** | 70 ms | 0 | 3,568 KiB | 131 |
| Desktop | 69 | **75** | 70 | 92 | 3.4 s | 50 ms | 0 | **33,210 KiB** | 515 |

Source: `audit/lighthouse/live-product-mobile.json`, `live-product-desktop.json`, `live-summary.md` (Playwright: mobile console `Maximum call stack size exceeded`; desktop 1440 horizontal overflow).

---

## 1. Purpose
Convince a visitor that Orion is *their* scent without smelling it, then get the 100 ml bottle (or a duo containing it) into the cart. They need: what it smells like, how long it lasts, whether others liked it, price, delivery and returns, and a frictionless ATC.

**Verdict:** the richest page on the site, with real notes, concrete wear time, FAQs, a legal block and 967 reviews. It is let down by a 16-second mobile load, a JS crash, reviews buried at the bottom, and facts locked inside images.

## 2. Content and voice
| What | Evidence | Verdict |
|---|---|---|
| Positioning line: "Workdays · Morning runs · The everyday" / "It smells like citrus , lavender and early wins." | `products__orion.md` | **Keep.** Specific and human (fix the stray space before the comma) |
| Notes: TOP Lavender, Lemon · HEART Geranium, Rose, Cherry · BASE Patchouli, Sandalwood, Musk | `products__orion.md`; shown in ice-cube still lifes (`product-desktop.png`) | **Keep the format and the imagery** |
| Wear time: "Orion is a parfum at 25% oil concentration so it stays close and lasts long up to 8 hours depending on your skin, the weather and how much you apply." | `products__orion.md` FAQ 1 | Strong, honest claim. Quote verbatim |
| 5 FAQs (longevity, smell, daily wear, season, occasion) | `products__orion.md` | **Keep** |
| Benefit claims "CRUELTY FREE · LONG LASTING · 25% OIL CONCENTRATION · IFRA CERTIFIED · FORMULATED IN FRANCE" exist **only inside an image** | `product-desktop.png` y≈2,700; `product-mobile.png` | Not crawlable or accessible (P-8) |
| Missing facts: bottle dimensions/material, projection, full ingredients (legal block lists only "Alcohol Denat., Fragrance") | `missing.md`, `products__orion.md` | `[needs client input]`; don't invent |
| Legal block: manufacturer, marketer, MRP ₹1,499.00, "Made in India", 3-year shelf life | `products__orion.md` | **Keep** (compliance). Typo "Stella Indusstries" (S-5) |
| Layering: Orion is in 2 duos (The Absolute Shift, The Clean Slate) but the page never says "layer with" | `collections__shop-all.md` | Missed cross-sell (P-12) |

## 3. Visual design
| Element | Evidence | Verdict |
|---|---|---|
| Hero: blue king bottle on white, large | `product-desktop.png`, `product-mobile.png` | Clean. **Keep** |
| Gallery: 10 media (ice, Bhuvan video 0:30, Bhuvan portrait, notes, sea, car, 4 bottles, basket) stacked 2-up on desktop | `product-desktop.png` y≈330–2,300 | Rich assets, but the right column is **empty for about 2,000 px** because the buy box doesn't stick (P-7) |
| Faded Bhuvan × Orion portrait | `product-desktop.png` y≈2,300 | Shows as a ghosted image in capture (scroll-reveal), so it reads as broken when static |
| Notes in ice cubes | `product-desktop.png` | The best editorial device on the site |
| Chess asset | The bottle is always photographed as a single upright king; no board or game context; the variant swatches show the other 3 pieces | The chess identity is shown, not used |
| Mobile blank bands | `product-mobile.png` (gaps above PRODUCT DESCRIPTION and below the benefits image; empty "You may also like" cards) | Lazy content not ready in capture; reads as broken on slow phones |
| Review widget: Judge.me default teal `#108474`, grey stars `#858282` | `source/current-tokens.json` | Off-brand (P-6) |

## 4. UX and conversion
| Check | Evidence | Status |
|---|---|---|
| Price + ATC above the fold | ₹1,499 "Incl. of all taxes", qty stepper, ADD TO CART | Pass |
| Rating near the title | None. "4.0 · 967 reviews · Verified" only at the very bottom, after "You may also like" | Fail (P-6) |
| "Choose variants" | Links to the Noble, Regal and Throne **product pages**; these are not variants of Orion | Mislabelled (P-5) |
| Mobile sticky ATC | The bar ("ORION · (100ML) ₹1,499 · ADD TO CART" + "MORE SAVINGS ON PREPAID ORDERS") **covers the variant swatches** | Fail (P-5) |
| Offers | "Gift on the house!" card (as legible in `product-desktop.png`: a 7 ml parfum with orders above ₹1,999; confirm with the client); "more savings on prepaid orders" gives no amount | Vague (P-9) |
| Shipping / returns at ATC | Not shown. Policy: dispatch 24–36 working hours, delivery 5–7 working days; **no refunds**, replacement or gift code for damage reported within 48 h with an unboxing video | Missing (P-9) |
| Reviews honesty | Full distribution shown: 5★ 535 (55%) · 4★ 176 (18%) · 3★ 89 (9%) · 2★ 52 (5%) · 1★ 115 (12%); negative reviews visible (e.g. "Product bottle is broken from top") | **Keep this honesty** |
| Review quality | Default order surfaces "No review provided." entries; 194 pages | Low signal (P-14) |
| Cross-sell | "You May Also Like" = 2 gift sets, Legacy, Absolute Shift, King's Move, Upper Hand, Endgame. **The Clean Slate (Orion & Noble) is missing**; 3 of the 4 duos shown don't contain Orion | Weak logic (P-12) |
| Desktop width | Page renders 1,467 px wide at a 1,440 viewport | Horizontal scroll (P-4) |
| JS stability | Mobile console `Maximum call stack size exceeded` | Critical risk to ATC/cart (P-2) |

## 5. Technical SEO
| Item | Value (`source/pages.json`) | Verdict |
|---|---|---|
| Title | "Sarkar Orion Unisex Perfume \| Long-Lasting Citrus Fragrance \| 100 ml" | **Good. Keep the pattern** |
| Meta | "Buy Sarkar Orion Unisex Perfume, a premium 100 ml Citrus fragrance blending fresh notes, musk and sandalwood…" | Good |
| H1 | "Orion (100ml)" | OK; could carry "Unisex Parfum" |
| Heading order | h1 → h2 "Product Description" → h3 notes/FAQ, but the variant names are h3 *before* the h2s; cart and footer h2s are mixed in | LH `heading-order` fails (P-10) |
| Canonical | self | OK |
| OG image | `http://…orion_main_1.png` (product-specific, but http) | See H-12 |
| Structured data | Product, BreadcrumbList | Good; check that `aggregateRating` matches the visible "4.0 · 967" and add FAQPage |
| Alt text | 32 of 73 images missing alt; LCP image `alt=""`; add-to-cart decorative image, video preview without alt | P-10 |
| Internal links | Links to 3 sibling parfums + 7 sets | OK; add the Clean Slate |

## 6. Performance
| Metric | Mobile | Desktop | Lighthouse audit ID |
|---|---|---|---|
| LCP | **16.1 s**. Element `orion_main_1.png` (**PNG**, 1946×1946, `fetchpriority="high"`). Phases: TTFB 882 · load delay 3,981 · **load 3,068** · **render delay 8,121 ms** | 3.4 s | `largest-contentful-paint-element` |
| Page weight | 3,568 KiB | **33,210 KiB**, of which **24.9 MB is one 1080p MP4** (`…HD-1080p-7.2Mbps…mp4`) loaded without a click | `total-byte-weight`, `network-requests` |
| Responsive images | 340 KiB savings (notes images served at 750 w, 192 KiB each) | 607 KiB | `uses-responsive-images` |
| Render-blocking | **1,190 ms** | 180 ms | `render-blocking-resources` |
| Unused JS | 127 KiB | 1,280 KiB | `unused-javascript` |
| Main thread | — | 3.3 s | `mainthread-work-breakdown` |
| DOM | 2,359 elements | 2,231 | `dom-size` |
| Third-party | GTM 354 KiB, Google Fonts 166 KiB, GoKwik 155 KiB | GTM 1,713 KiB, GoKwik 527 KiB, azurefd.net 305 KiB, Facebook 222 KiB | `third-party-summary` |
| Console | manifest `serviceworker` error; Playwright: `Maximum call stack size exceeded` | `Failed to load resource: … 429` | `errors-in-console` |

---

## 7. Issues — product

| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| P-1 | **Critical** | Mobile LCP 16.1 s; the hero is a 1946 px PNG; render delay 8.1 s | LH mobile `largest-contentful-paint-element`, `render-blocking-resources` (1,190 ms) | Serve the hero as WebP/AVIF at its displayed width (`srcset`, about 80–120 KiB); preload it; inline critical CSS; defer slick/swiper and app CSS. Target under 2.5 s |
| P-2 | **Critical** | JS crash on mobile: `Maximum call stack size exceeded` | `audit/lighthouse/live-summary.md` (Playwright, `product-mobile` capture) | Reproduce with apps disabled one by one (sticky ATC, variant-swatch, Judge.me, GoKwik scripts are prime suspects); fix the recursion; add a cart smoke test |
| P-3 | High | A 24.9 MB 1080p video downloads on load (desktop): 33 MB page | LH desktop `network-requests` (Media) | Poster image plus `preload="none"`; load the stream on play; serve 720p/HLS |
| P-4 | High | Horizontal overflow at 1440 (page 1,467 px wide) | `live-summary.md`; `product-desktop.png` width 1467 | Find the element wider than 100vw (likely the full-bleed portrait or "You may also like" slider); use `max-width:100%` / `overflow-x:clip` on the section |
| P-5 | High | Mobile sticky ATC covers the swatches; the "Choose variants" label is wrong (they are other products) | `product-mobile.png` top | Rename to "The other three"; show the sticky bar only after the main ATC scrolls out of view |
| P-6 | High | Rating hidden at page bottom; widget styled in default teal | `product-desktop.png` ("4.0 · 967 reviews"), `current-tokens.json` | Put the verbatim "4.0 · 967 reviews" by the title, linking to the full distribution. Restyle Judge.me in brand colours. Keep the 1-star share visible |
| P-7 | High | Desktop buy box not sticky; about 2,000 px of empty right column beside the gallery | `product-desktop.png` | Sticky buy box (position: sticky) or a horizontal/thumbnail gallery |
| P-8 | Medium | Key claims exist only in an image (25% oil, IFRA, cruelty-free, formulated in France) | `product-desktop.png`, `product-mobile.png` | Render as text badges, after the client confirms each claim |
| P-9 | Medium | No delivery/returns line at the ATC; offers are vague ("more savings on prepaid orders") | `pages__shipping-policy.md`, `pages__refund-policy.md`, `products__orion.md` | Under the ATC: "Dispatch in 24–36 working hours · Delivery 5–7 working days · Damaged? Replacement within 48 h" (verbatim from policy), with links. State the prepaid saving as a number or drop it |
| P-10 | Medium | Accessibility 77/75: `heading-order`, `button-name`, `label`, `link-name`, `image-alt` (32 missing), `color-contrast` (`h5.benefit-description`) all fail | LH mobile/desktop | Label icon buttons and inputs; alt on all media; fix contrast; demote cart/footer headings |
| P-11 | Medium | Thin facts: no bottle size/material, no projection or sillage, ingredients only "Alcohol Denat., Fragrance" | `missing.md`, `products__orion.md` | Ask the client; show visible placeholders `[needs client input]` until supplied |
| P-12 | Medium | Cross-sell ignores Orion's own duos; the Clean Slate is missing | `products__orion.md` "You May Also Like" | "Layer Orion with": The Absolute Shift (Throne & Orion) and The Clean Slate (Orion & Noble), then the other parfums |
| P-13 | Low | The ghosted portrait and blank lazy bands look broken when static or on slow networks | `product-desktop.png`, `product-mobile.png` | Reveal animations must start from a visible state; add LQIP placeholders |
| P-14 | Low | The review list leads with "No review provided." entries | `products__orion.md`, `product-mobile.png` | Default sort "most helpful / with text", while keeping the full distribution and all star levels reachable |
