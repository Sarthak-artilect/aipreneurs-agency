# Underneat site audit — summary for the founder

Audited 2026-10-26: home, Shapewear collection, Strapless Butt Lifting Bodysuit. Detail: `home.md`, `collection.md`, `product.md`.

## In short

1. Underneat already has what most brands lack: a clear point of view (shapewear for Indian bodies and Indian weather), real women of many sizes and skin tones in its photos, and strong ratings (4.7 from 2708 reviews on the hero bodysuit).
2. The website hides all three. The positioning sits in a collapsed "Read more" block; the photos are small; the ratings sit on product cards only.
3. "Shop by Solution Area" (Bust, Tummy, Waist, Hip) is the best idea on the site and is treated as a side rail.
4. The menu sends shoppers to search results instead of real collections for Shapewear, Bodysuit, Backless and Minimizer bras.
5. The product page contradicts itself on returns, shipping cost and delivery time, on a product that can't be returned. That costs trust at the moment of purchase.
6. On a phone, the pages take 5.3–6.3 s to show the main image (Lighthouse LCP; under 2.5 s is "good").
7. Every page throws JavaScript errors, and zoom is disabled on mobile, which hurts accessibility and Google's page-experience signals.
8. Size is the main purchase worry for non-returnable shapewear, and the tools that answer it (size chart, compression scale, fit quiz) are buried or gated behind a phone number.
9. None of this needs new products or claims. It needs the existing content in the right order, and a faster, calmer page.
10. The redesign concept (see `design/DESIGN-DIRECTION.md`) is built on these findings.

## Top 10 fixes

| # | Fix | Page | Impact | Effort | Ref |
|---|---|---|---|---|---|
| 1 | Make the return, shipping and delivery wording on the PDP match the policy pages | Product | ●●● | ● | P-C1, P-C2 |
| 2 | Make "Shop by need" (Bust, Tummy, Waist, Hip, Butt) the main home and menu navigation | Home, nav | ●●● | ●● | H-V4, H-U1, H-U2 |
| 3 | Replace search-result links in the menu with real collections | Nav | ●●● | ● | H-U1 |
| 4 | Size confidence on every card and PDP: size range, size sheet with the "go up a size" tip, compression scale | Collection, Product | ●●● | ●● | C-U2, C-U3, P-U2, P-V4 |
| 5 | Sticky add-to-bag on mobile PDP | Product | ●●● | ● | P-U5 |
| 6 | Mobile LCP under 2.5 s: one preloaded hero, responsive images, lazy apps | All | ●●● | ●● | H-P1, C-P1, P-P1 |
| 7 | Fix the console errors and re-enable zoom | All | ●● | ● | H-P3, H-P4, P-P3 |
| 8 | Put the brand's own positioning lines and the founder story above the fold | Home | ●● | ● | H-C1, H-C3 |
| 9 | "Shop by outfit" chips (Saree, Bodycon, Low back, Everyday) using the collection's own copy | Collection | ●● | ●● | C-C1 |
| 10 | Merge colour-split duplicate listings; descriptive alt text on all 953 product images | Collection, SEO | ●● | ●● | C-C3, H-SEO |

Impact: ●●● direct effect on conversion or trust · Effort: ● under a day · ●● a few days · ●●● a project.

## Keep

- The voice: "Our pieces are not designed to 'fix' you but to flow with you." · "We don't sell control." (`pages__about-us.md`)
- The photography: real Indian women, many sizes and skin tones, on-body and studio.
- The cocoa and coral brand colours and the "Under" wordmark logo.
- Solution areas, the Airflow+ line, compression levels, the fit quiz, the reviews app with customer photos.
- The structured data on collection and product pages (CollectionPage, ItemList, Product, FAQPage).

## Benchmark

Three strong sites in the category, compared on the moves that matter most for Underneat. Every cell comes from `research/lingerie-shapewear-references.md` (cards 1, 10, 11). Live pages could not be fetched from the cloud session, so on-screen behaviour is unverified; facts come from the brands' own pages as shown in search results.

| | Underneat today | SKIMS (USA, premium shapewear) | Nykd by Nykaa (India, price peer ₹399–₹1,999) | Zivame (India, price peer, shapewear ₹550–₹1,245) |
|---|---|---|---|---|
| Navigation by need | "Shop by Solution Area" exists, but as a side rail; menu uses search links | Collections named by job or occasion ("Special Occasion Shapewear") | Shapewear by body area and occasion (tummy & thigh, saree) | Shapewear by need (back smoothening) and control level |
| Compression / control level | On the PDP only, as a promo box | Described per line ("strong compression") | — | Medium / high control as a filter |
| Size confidence | Chart in a modal; fit quiz behind a phone number | Plain size guide with in-between advice, XXS–4X | — | FitCode fit tool |
| Named fabric | Airflow+ chip on images, Sensil in FAQ | — | Named fabric (InvisiBlend™) | — |
| **Where Underneat can lead** | **Indian weather + Indian proportions + solution areas + compression scale on one calm page.** The Indian peers have the structure inside marketplace-style category trees; none makes it the centre of the experience. | | | |
