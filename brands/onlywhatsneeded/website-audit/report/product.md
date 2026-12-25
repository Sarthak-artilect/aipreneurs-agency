# Product `/product/whey-protein-2`: audit

Live: https://onlywhatsneeded.in/product/whey-protein-2 (24g Whey Protein Concentrate | 1Kg Pack | Cocoa, ₹3,899, ★4.5, 1,396 reviews, "59K units sold") · Screens: `audit/before/product-desktop.png`, `product-mobile.png`, `product-mobile-reduced.png` · Lighthouse: `audit/lighthouse/live-product-{mobile,desktop}.json` · Data: `source/pages.json`, `source/products.json` (`whey-protein-2`), `source/content/product__whey-protein-2.md`

Widget outline (`pages.json` → `sections`):

```
topLeftWidgets   EXPANDED_MEDIA            gallery: 1 video + 12 images
topRightWidgets  BUTTON                    "View Test Results"
                 PRODUCT_SUMMARY           title, price, rating, units sold, 4 highlights
                 BANNER                    "Save 5% OFF with Wallet · Download App"
                 PRODUCT_SWITCHER          Step 1 type · Step 2 flavour · Step 3 pack size
                 INSTALLMENT_OPTIONS       "or 3 Monthly Payments of ₹1299" (Snapmint, UPI)
                 PRODUCT_CALL_TO_ACTION    "Order Now" (+ sticky bar)
widgets          MEDIA_SLIDER              "What real OWNers have to say"
                 TEST_RESULTS              7 clickable tests, "Every batch tested. Every result public"
                 MEDIA_SLIDER              "The choices we made together"
                 MEDIA_WITH_FOOTER_SLIDER  "7 Level Batch Testing"
                 MEDIA_SLIDER              "Where we make our protein"
                 MEDIA_WITH_PILLS_SLIDER   "What's in it"
                 MEDIA_SLIDER              "How we optimized Only What's Needed"
                 REELS_SLIDER              "Real Feedback"
                 ACCORDION                 10 FAQs
```

## Purpose
The bestseller page (nav and home grid link here). The visitor must (1) believe the protein is clean and accurately labelled, (2) pick type, flavour and size, (3) see what it costs per serving and how fast it arrives, and (4) order. The page has the richest proof on the site; the problem is order, layout and the phone.

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Highlights | Four clear lines: "24g protein in each scoop", "With the natural taste of cocoa", "No artificial or natural flavours, no artificial sweeteners, no colours, or any other fillers", "Every batch extensively tested (7 tests)" | `products.json` `highlights` |
| Ingredients | 3 ingredients named with pills: Whey Protein Concentrate (5.2g BCAAs, 24g protein/scoop, instantized with lecithin), Cocoa Powder, Stevia | `content/product__whey-protein-2.md` |
| Honesty copy | "How we optimized..." explains wet vs dry basis and serving size, written in the brand's frank voice | `product-desktop.png` |
| Nutrition facts | Only inside gallery images ("Nutritional Table", "Amino Acid Profile", "What's in this 33g scoop?"). Scoop size, servings per pack and allergen statement are not in page text | `product-desktop.png` gallery; `missing.md` hand notes |
| Description | `description_html` is empty; the description is the 4 highlights only | `products.json` |
| Reviews | Four curated review cards, rendered as images (no review text in the HTML); the 1,396-review pool is a "1.4K Reviewed" link | `product-desktop.png`; `content/product__whey-protein-2.md` |
| Duplication | The "What's in it" pills appear three times in the DOM (carousel clones) | `content/product__whey-protein-2.md` |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Desktop gallery | A 2-column wall of 12 infographic tiles (text baked in), ~1,200 px tall, to the left of a short buy box; the first tile is a founder video | `product-desktop.png` |
| Hierarchy | The H3 "View results for every test, for every batch" is set larger than any H2; "What's in it" has no top spacing and collides with the facility slider | `product-desktop.png`; `pages.json` headings |
| Test tiles | The 7 test buttons are ~55 px tiles centred in empty space; the most important proof looks like a footnote | `product-desktop.png` |
| Brand fit | Monospace headings, pale-blue panels matching the whey pouch, founder in real places: right for the brand | `product-desktop.png` |
| Breadcrumb | Sits at the very bottom, above the footer | `product-desktop.png`, `product-mobile.png` |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| **Mobile layout** | **Broken.** The desktop two-column layout stays at 390 px: the gallery shrinks to a ~90 px thumbnail at left, the buy box is clipped at the right, and the page is 558 px wide (horizontal scroll). Title, price, rating and highlights are cut mid-word | `product-mobile.png` (1116 px wide at 2x = 558 CSS px); `product-mobile-reduced.png`; `live-summary.md` Playwright note |
| Variant picker | Clear 3-step switcher (type, flavour, size) | `product-desktop.png` |
| Price clarity | ₹3,899 shown; no price per serving or per kg to compare 500 g / 1 kg / 2 kg | `product-desktop.png` |
| Payments | EMI (Snapmint "3 Monthly Payments of ₹1299"), UPI and cards, "0 Extra Cost" | `product-desktop.png` |
| App banner | "Save 5% OFF with Wallet · Download App" sits between the highlights and the variant picker, breaking the path to "Order Now" | `product-desktop.png` |
| Two CTAs | Main "Order Now" plus a sticky bar repeating title, price and "Order Now"; on mobile the sticky bar is ~130 px tall (3-line title) | `product-mobile.png` |
| Shipping and returns | No delivery time, free-shipping threshold or COD statement near the CTA. Real facts exist (cancel any time before delivery; replacement within 7 days for wrong, missing or damaged items) and are not surfaced | `content/refunds-policy.md`, `content/pages__faqs.md` |
| Proof order | Reviews → TEST_RESULTS → co-creation → test explainer → facility → ingredients → optimization → reels → FAQ. Two separate test sections (TEST_RESULTS and "7 Level Batch Testing") | `pages.json` sections |
| FAQ | 10 useful questions incl. lactose intolerance, allergens, kids | `product-mobile.png` |
| Reels | "Real Feedback" founder street-tasting videos: authentic | `product-desktop.png` |

## Technical SEO

| Check | Result | Evidence |
|---|---|---|
| Title | "Buy 24g Whey Protein Concentrate": no brand, flavour or size; **identical** to the 500 g PDP `/product/whey-protein` | `pages.json` |
| Meta description | Good copy, but **identical** to the 500 g PDP | `pages.json` |
| OG image | The logo PNG (`LOGO PNG_ffyyjb.png`), not the pack | `pages.json` `og_image` |
| Canonical | Self-canonical; the 500 g page is also self-canonical while sharing title, meta and review pool | `pages.json`; `missing.md` |
| H1 | One, correct ("24g Whey Protein Concentrate \| 1Kg Pack \| Cocoa") | `pages.json` |
| Headings | H3 visually dominates; "Real Feedback" and the FAQ title are widget titles but not headings in the outline | `pages.json` |
| Alt text | 13 of 58 images missing alt; all 12 gallery images have `alt: null`; Snapmint UPI logo flagged | `pages.json`; `products.json` images; Lighthouse `image-alt` |
| Structured data | `Organization`, `Product`, `BreadcrumbList`, `ProductGroup`: good. Check that `aggregateRating` matches the visible ★4.5 / 1,396 and that the 500 g page's `ProductGroup` links both sizes | `pages.json` |
| FAQ schema | The 10-question accordion has no `FAQPage` markup (the /pages/faqs page does) | `pages.json` |

## Performance (Lighthouse 12.8.2)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance score | 56 | n/a (NO_LCP, twice) |
| LCP | **9.1 s** (the gallery `<video autoplay preload="metadata" poster=...>`; load time 5.0 s) | none detected |
| TBT | **630 ms** | n/a |
| CLS | 0.009 | 0.013 |
| Time to interactive | **19.8 s** | n/a |
| Page weight | 3,302 KiB (scripts 1,758 KiB in 72 requests; images 1,008 KiB; video 360 KiB from gumlet.io) | 4,064 KiB (45 images 1,762 KiB) |
| DOM size | 417 | 878 |
| Third-party main-thread block | **1,180 ms** (GTM 624 ms, mscwlns 489 ms) | n/a |
| Console errors | none flagged | none flagged |

Key audits: `uses-responsive-images` 855 KiB savings; `unused-javascript` 543 KiB; `non-composited-animations` 4 elements (desktop); `meta-viewport` fails; `color-contrast` (footer). NO_LCP on desktop is consistent with the first gallery tile being a video: Lighthouse doesn't count a video frame as LCP.

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| P-1 | **Critical** | Mobile layout broken: desktop columns at 390 px, 558 px wide page, buy box clipped | `product-mobile.png`; `live-summary.md` | Below 768 px, stack `topLeftWidgets` above `topRightWidgets` at 100% width (`grid-template-columns: 1fr`); add `min-width: 0` to both columns; full-width swipe gallery; test at 360/390/414 |
| P-2 | **Critical** | Mobile LCP 9.1 s; the first gallery tile is a video (desktop NO_LCP) | `live-product-mobile.json` LCP node `video.tile`; `live-product-desktop.json` | Make tile 1 the clean 1 kg pack shot as an eager `<img fetchpriority="high">` sized via `?tr=w-800`; move the founder video to tile 2 with `preload="none"` |
| P-3 | High | No shipping/delivery/returns line near the CTA | `content/refunds-policy.md`; `product-desktop.png` | Under "Order Now": "Cancel any time before delivery · Replacement within 7 days if wrong, missing or damaged · UPI, cards, EMI". Delivery ETA and shipping fee **[needs client input]** |
| P-4 | High | Nutrition facts, scoop size, servings and allergens exist only inside images | `product-desktop.png` gallery; `missing.md` | Add a text "Nutrition per scoop" table and allergen line (custom component under "What's in it"), filled from the client's label data **[needs client input]** |
| P-5 | High | Duplicate title and meta with `/product/whey-protein`; title lacks brand, flavour and size | `pages.json` | Title "24g Whey Protein Concentrate, Cocoa, 1 kg · Only What's Needed"; size-specific meta; or one PDP with a size switcher and one canonical |
| P-6 | High | 1,180 ms third-party blocking; TTI 19.8 s | `third-party-summary`, `interactive` | Defer GTM/Facebook/Mixpanel/New Relic to idle; lazy-mount sliders below the fold; trim the 543 KiB unused JS |
| P-7 | High | 7-test proof is split in two sections and the clickable one looks like a footnote | `pages.json` sections; `product-desktop.png` | Merge `TEST_RESULTS` and "7 Level Batch Testing" into one large "Batch report" block right after the buy box: 7 rows, each with the test's plain explanation (from `/pages/testing-proof`) and the "view result" link |
| P-8 | Medium | App/wallet banner sits inside the buy flow | `product-desktop.png` | Move the `BANNER` below "Order Now" as one line ("Save 5% in the app"), or drop it from the PDP (it's already in the top bar) |
| P-9 | Medium | No price per serving / per kg for size comparison | `product-desktop.png`; `products.json` prices | Show ₹/kg next to each size button (computed from listed prices); price per serving once servings are confirmed **[needs client input]** |
| P-10 | Medium | Reviews are images; the 1,396-review pool isn't readable or crawlable | `product-desktop.png`; `content/product__whey-protein-2.md` | Render review cards as HTML text from the review source; link "Read all 1,396 reviews" (verbatim count); note the pool is shared with the 500 g pack |
| P-11 | Medium | Gallery is 12 text-heavy infographics; images unsized for mobile (855 KiB savings) | `uses-responsive-images`; `product-desktop.png` | Gallery = 4 to 6 clean shots (pack front, back label, scoop, texture, in-hand); move infographics into the sections they explain; responsive `srcset` |
| P-12 | Medium | Mobile sticky bar ~130 px tall | `product-mobile.png` | One-line sticky bar: short name + price + "Order Now"; show only after the main CTA scrolls out |
| P-13 | Medium | 12 gallery images without alt; Snapmint UPI logo without alt | `products.json`; Lighthouse `image-alt` | Alt per tile describing the content ("Back of 1 kg whey pouch showing the nutrition label"); `alt="UPI"` |
| P-14 | Medium | OG image is the logo | `pages.json` `og_image` | Use the 1 kg pack shot (1200x630) |
| P-15 | Low | Heading hierarchy inverted (H3 > H2); "What's in it" crammed | `pages.json`; `product-desktop.png` | Make the test block title an H2; consistent section spacing token between widgets |
| P-16 | Low | Breadcrumb at the bottom | `product-desktop.png` | Move breadcrumb (Home › Shop › Whey Protein › this product) above the title |
| P-17 | Low | PDP FAQ accordion has no `FAQPage` schema; "What's in it" text duplicated by carousel clones | `pages.json`; `content/product__whey-protein-2.md` | Add `FAQPage` JSON-LD for the accordion; mark clone slides `aria-hidden` |
| P-18 | Low | Pinch-zoom disabled | Lighthouse `meta-viewport` | Single viewport tag without `maximum-scale`/`user-scalable=no` |
