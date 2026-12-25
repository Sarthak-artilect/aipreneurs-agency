# Audit: Product — Strapless Butt Lifting Bodysuit (`/products/strapless-butt-lifting-bodysuit`)

Sources: `audit/before/product-desktop.png`, `product-mobile.png` · `source/content/products__strapless-butt-lifting-bodysuit.md` · `source/products.json` · `source/pages.json` · `source/content/pages__returns-and-exchanges.md`, `pages__shipping-policy.md`, `pages__about-us.md` · `audit/lighthouse/live-product-*.json`. Captured 2026-10-26.

Severity as in `home.md`.

## 1. Purpose

The brand's hero product: ₹2,199, 4 colours (Beige, Deep Red, Candy, Black), 6 sizes (S–3XL), 41 photos, 4.7 from 2708 reviews (`products.json`, `content/home.md`). It's non-returnable, so the page has to do the fitting-room job: explain the fit, the size, the compression and the outfits it works under, then make adding to bag easy.

## 2. Content and voice

| # | Issue | Sev. | Fix |
|---|---|---|---|
| P-C1 | **The return text contradicts itself.** The PDP accordion says: "This product is not eligible for return or exchange due to hygiene and safety reasons. Return/exchange must be raised within 7 business days of delivery…". The policy page lists all bodysuits as non-returnable. | Critical | One sentence that matches the policy: "Bodysuits can't be returned or exchanged for hygiene reasons. If it arrives damaged or defective, contact us and we'll fix it on priority." (wording from `pages__returns-and-exchanges.md`). |
| P-C2 | **Shipping facts disagree.** PDP: "free shipping on domestic orders over ₹1000", "delivery times of 2-4 days". Policy page: "Free shipping on all orders above ₹999", "delivered within 7–8 business days from the date of dispatch". | Critical | Ask the client which is current (open question). Until then, show only the policy-page wording and link to it. |
| P-C3 | **Fabric is named two ways.** FAQ: "This product is made with Sensil® yarn" and, two answers later, "Airflow+ yarn powers this strapless butt lifting bodysuit". About page: "engineered using Sensil 6.6 soft-touch yarns". The product is tagged both `sensil` and `Airflow plus`. Fibre content (% nylon/elastane) isn't stated anywhere. | High | Ask the client how Airflow+ and Sensil relate (fabric line vs yarn?) and for the composition. Show both names only as the brand states them. |
| P-C4 | The description in `products.json` starts with a broken fragment: "This Product is ● Detachable straps for added versatility Description:". | Medium | Clean description: lead with the "Product details and highlights" text, which is well written ("Seamless, strapless, and made to move with you, not against you."). |
| P-C5 | "Built to last, and made with the planet in mind" / "Conscious Craftsmanship" has no detail on the PDP. The about page says "A minimum of 25% of our collection is made with recyclable yarns, and we use biodegradable packaging". | Medium | Quote the about-page line as the brand's claim, or drop the PDP badge. Don't add more. |
| P-C6 | The FAQ answers are excellent buying content (detachable straps with four wear styles, bathroom opening, "no need to wear a bra inside, just nipple covers", anti-slip silicone grip, "choose the bigger size" between sizes), but they sit in the last accordion. | High | Pull them up as short "How it works" points beside the gallery: Straps 4 ways · Opening for bathroom use · Silicone grip · Sizing tip. |
| P-C7 | The size chart uses "2XL" while the size buttons say "XXL". | Low | One label everywhere (use the variant label "XXL" from `products.json`). |
| P-C8 | "Country of Origin: PRC" is shown, while the home page says "Fits are tested against Indian body proportions". Both can be true, but the redesign must not imply "made in India". | Info | Keep the manufacturing details accordion as-is. Never write "made in India". |

## 3. Visual design

| # | Issue | Sev. | Fix |
|---|---|---|---|
| P-V1 | The gallery is a small image (about 220 px wide on desktop, `product-desktop.png`) with a thumbnail strip, beside a buy panel with lots of empty space. 41 photos exist but the shopper sees one small one at a time. | High | Large two-column scrolling gallery on desktop; full-bleed swipe gallery with a counter on mobile. |
| P-V2 | Colour swatches change the image, but the gallery mixes all colours. There are 41 images and 4 colours. | Medium | Filter the gallery to the selected colour (map image filenames to variants in the build). |
| P-V3 | "ADD TO CART" is an outline button and "BUY IT NOW" is the filled, stronger one. 11 px uppercase text. | Medium | One clear primary "Add to bag" (filled); "Buy now" secondary. 16 px text. |
| P-V4 | The compression box ("Compression level: Mid · Great for: Daily use and special events with flexible shaping.") is the best decision aid on the page, but looks like a promo. | Medium | Show it as a three-step scale (Low · **Mid** · High) right under the size picker. |

## 4. UX and conversion

| # | Issue | Sev. | Fix |
|---|---|---|---|
| P-U1 | Sizes L and XL appear disabled for Beige in the screenshot, and "Beige / S is backordered and will ship as soon as it is back in stock" shows in the text. Stock state isn't explained next to the buttons. | High | Crossed-out sizes with a "Notify me" link; backorder message beside the selected size. (Stock is live data, so the preview shows the UI only.) |
| P-U2 | The size guide opens a modal with a chart, but the "between two sizes, choose the bigger size" tip is only in the FAQ. The fit quiz isn't linked from the PDP. | High | Size sheet with the chart, the tip, and a link to "Find your fit". |
| P-U3 | Ratings: the buy panel says "2708 Reviews" and the review widget says "Based on 2709 Reviews". | Low | One source (the reviews app), shown once near the price and once at the reviews section. |
| P-U4 | The reviews section (Nector) shows customer photos, which are strong proof, but it's at the very bottom after a "Why People Choose" band. Review texts and photos are not in `source/` as data, so the preview can't reproduce them. | Medium | Keep the reviews app; move a rating summary up near the price. In the preview, use a labelled placeholder for the reviews widget. |
| P-U5 | Mobile: no sticky add-to-bag. After the buy panel, the shopper scrolls through 5 accordions, a compression box and an AI chat widget before the reviews, with no way to buy without scrolling back up. | High | Sticky bottom bar on mobile: price, selected size, "Add to bag". |
| P-U6 | No pairings. The FAQ itself says to wear "just nipple covers", and the brand sells them (Adhesive Nipple Covers, Reusable Lift Nipple Cover Bunny Ups, in `products.json`). | Medium | "Wear it with" row with the nipple covers and the Strapless Brief Bodysuit / Backless Butt Lifting Bodysuit as alternatives. |
| P-U7 | "Underwoman" AI chat widget with 5 suggested questions takes 160 px of the buy column. | Low | Collapse to one "Ask about this product" link. |

## 5. Technical SEO (from `source/pages.json`)

| Item | Value | Sev. | Fix |
|---|---|---|---|
| Title | "Buy Strapless Butt Lifting Bodysuit Shapewear Online \| UNDERNEAT" (64 chars) | Low | Fine. |
| Meta description | 141 chars, specific ✔ | — | — |
| H1 | "Strapless Butt Lifting Bodysuit" ✔ | — | — |
| Headings | Size-chart H2 appears twice (duplicate modal); `heading-order` fails in Lighthouse | Low | One size-chart component. |
| Structured data | Product, BreadcrumbList, FAQPage, Organization ✔ | Medium | Check that `Product` carries `aggregateRating` from the reviews app (the crawl doesn't show its fields). |
| OG image | Product image `41_…jpg` ✔ | — | — |
| Image alt | All 41 images have `alt: null` in `products.json`; the page uses the product title as alt for every image (`image-redundant-alt`) | Medium | Alt per image: colour + view. |

## 6. Performance (`live-product-*.json`)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | **71** | 86 |
| Accessibility | 89 | 77 |
| Best practices | 100 | **56** |
| LCP | **6.3 s** | 1.2 s |
| CLS | 0 | 0.097 |
| Page weight | 1,641 KiB | **17,830 KiB** |

| # | Issue | Sev. | Fix |
|---|---|---|---|
| P-P1 | Mobile LCP 6.3 s, the slowest of the three pages. FCP is 3.2 s, so render-blocking CSS/JS delays even the first paint. | High | Preload the first gallery image at the right width; inline critical CSS. |
| P-P2 | Desktop page weight 17.8 MB: Nector reviews 876 KB, imgix 397 KB, AWS 382 KB, GTM 1.2 MB, 1.2 MB unused JS, 581 KB oversized images. | High | Lazy-load the reviews app on scroll; responsive images. |
| P-P3 | Extra console error on this page: `Unexpected token '--'` (a script with a syntax error), on top of the sitewide `Modal` and `initialised` errors. | High | Find the broken inline script (likely a theme snippet or app embed). |
| P-P4 | CLS 0.097 on desktop (near the 0.1 limit). | Medium | Fixed aspect ratio on the gallery. |
