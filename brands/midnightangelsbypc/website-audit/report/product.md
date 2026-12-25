# Product: Pretty Gangsta - Tshirt PJs by PC: live-site audit

`https://midnightangelsbypc.com/products/pretty-gangsta-tshirt-pjs-by-pc` · ₹1,799 · sizes S–3XL, all in stock · audited 2026-11-15 · evidence: `audit/before/product-mobile.png` (390 × 10,505), `audit/before/product-desktop.png`, `audit/cro-probe/product-live.json`, `audit/lighthouse/live-product-*.json`, `source/content/products__pretty-gangsta-tshirt-pjs-by-pc.md` (fetched by hand, so this page is not in `pages.json`), `source/products.json`.

## At a glance

| | Result |
|---|---|
| **CRO score** | **10 / 20** (★ items below 1: 1, 2, 19) |
| Headline on a phone | **no visible `<h1>`** (probe); the product name is an H2, visible at ≈ 680 px in `product-mobile.png` and half covered by a floating video tile |
| Price on a phone | "Rs.1,799" at **782 px** (just inside the 844 px screen; the WhatsApp bubble sits on top of it in the shot) |
| Buy button on a phone | "Add to cart" at **1,093 px = 1.3 screens down** |
| Desktop | price 277 px, Add to cart 546 px: in the first screen |
| Page length | 10.4 phone screens |
| Sticky CTA · pop-up in 8 s | none · no full-screen pop-up (but a floating "launching 18/6 · Tap to unmute" video tile overlaps the title in the before shot) |
| Lighthouse mobile | Perf **32**, LCP **18.6 s**, TBT **1,190 ms**, TTI 53.1 s, CLS 0.001, **7.2 MB** |

## Purpose

Convince a visitor that this ₹1,799 set is the right size, the right fabric and a safe buy, then get one tap on Add to cart. Size, fabric, care, delivery time and the honest returns rule must sit beside the button.

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Facts available | Good: "Material: Pure Cotton lycra (top) \| Cotton Rayon (bottom)", "Color: Light Cream (Top) Red (Bottom)", round neck, half sleeve, "Pyjamas: Full with pockets", "MODEL IS WEARING SIZE SMALL", "WASHING: HAND WASH ONLY" | `products.json` |
| Where they sit | All hidden inside a collapsed "Description" accordion below the Shark Tank banner | `product-mobile.png` ≈ y 1,430 |
| Opening copy | Shared boilerplate across the line: "Presenting our exclusive collection of pure cotton TSHIRT PJs sleepwear collection…"; says "Limited Edition drop" with no detail | `products.json` |
| Size help | Real size chart (body chest 32–34 in for S up to 52–54 in for 3XL, waist elastic) behind a "Sizing Chart" link, plus "NOT SURE ABOUT THE SIZE? (CHAT WITH US)" | content file |
| Highlights | Four icon tiles: "Premium Soft Fabrics", "Exclusive Hand Drawn Designs", "No Shrinkage / No Colour Bleed", "15 days Easy Returns" (≈ y 1,600 on a phone) | content file, shot |
| Voice | The print name and the review are fun; the page text is admin-speak in capitals | content file |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Gallery | 12 photos, one large slide (≈ 440 px tall on a phone) with a peek of slide 2; no dots | `product-mobile.png` |
| Buy block | Size pills (44 px), quantity stepper, then **"Add to cart" outlined and "Buy it now" solid black**: the visual primary is Buy it now | `product-mobile.png` ≈ y 900–1,200 |
| Shark Tank banner | Large blue "AS SEEN ON SHARK TANK INDIA" card directly under the buttons: real proof, good placement, heavy styling | shot |
| Reviews | "5.0 · 1 review", one verbatim review; the star icons in the review list render as empty boxes | `product-mobile.png` ≈ y 1,860–2,300; `product-desktop.png` |
| Overlays | Floating video tile over the title, WhatsApp bubble over the price | `product-mobile.png` ≈ y 620–830 |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| Path to cart | Name → stars → price (782) → size → qty → Add to cart (1,093): the button is below the fold on every phone | probe |
| Sticky bar | none | probe `sticky: null` |
| Proof | Stars under the title (count not beside them on a phone), Shark Tank banner, "1 LAC+ Happy Angels" badge (≈ y 2,500), one review: "Just received these stunners — Amazing amazing amazing, what a bomb collection..completely in love bought all 6 new designs. Please keep launching more and more." (Roshini) | content file |
| Returns honesty | The page promises "15 DAYS EASY RETURNS", while the accordion says: exchange "[CURRENTLY UNAVAILABLE]", refunds "No Cash Refunds, Only Store Credits", "a deduction of 100/- will be made from your store credit" per product | content file |
| Delivery | No delivery time, fee or COD line on the page; the policy says standard 5–7 working days, COD +₹150 per order, sale orders 12–15 working days | `policies__shipping-policy.md` |
| Cross-sell | Rails: "NEW ARRIVALS" (Christmas sets), "Top Collections", "Best Sellers Nightwear", "KIDS PYJAMAS". No link to the matching **Pretty Gangsta - Kids** set (₹1,299–₹1,499, sizes 2–12), although this product is in "MOM & BABY!" | `products.json`, content file |
| Tap targets | 9 under 44 px on a phone, e.g. "See all reviews" 94 × 21 at 746 px | probe |
| Script errors | "Cannot set properties of null (setting 'innerText')" ×12 and "Failed to fetch" ×6 on the buy page | probe `errors` |

## Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | "Pretty Gangsta - Tshirt PJs by PC – MidNight Angels by PC" | OK, could add "Women's Pyjama Set" |
| Meta description | Lighthouse `meta-description` passes; text not captured (hand-fetched page). Sibling product pages use the first 160 characters of the description | Check |
| H1 | **"Sizing Chart (Tshirt PJs) (Women Nightwear)"**: the size-chart modal heading is the page H1; the product name is an H2. Same pattern on every crawled product page (`pages.json` h1 = "Sizing Chart (Women Nightwear)") | Fix (theme-wide) |
| OG image | not captured for this page; sibling product pages use the first product photo | OK on siblings |
| Structured data | sibling product pages carry Organization + Product (`pages.json`); Judge.me review data not confirmed in schema | Check |
| Breadcrumb | none | Add |
| Contrast | Lighthouse `color-contrast` fails | Fix |

## Performance (Lighthouse mobile, `live-product-mobile.json`)

| Metric | Value | Note |
|---|---|---|
| Performance | 32 (desktop 59, LCP 3.9 s) | |
| FCP · LCP | 6.2 s · **18.6 s** | LCP = gallery image 1 |
| TBT · TTI | 1,190 ms · **53.1 s** | `bootup-time` 8.9 s, main thread 16.2 s |
| Weight · DOM | 7,205 KiB · 2,767 elements | `uses-responsive-images` could save 303 KiB |
| Third parties | 1,580 ms main-thread block | GTM 852 ms, Facebook 223 ms, Sentry 219 ms, Razorpay 141 ms, Clarity 107 ms |
| Render-blocking | 1,200 ms (Google Fonts, 9 weights) | |
| Unused JS | 1,243 KiB | |

## Conversion baseline (20-point checklist)

| # | Item | Score | Evidence |
|---|---|---|---|
| 1★ | 5-second test | 0.5 | No H1; name at ≈ 680 px under a video tile; button off screen |
| 2★ | One primary action | 0.5 | Outlined "Add to cart" vs solid "Buy it now"; Shark Tank card, video tile and WhatsApp compete |
| 3 | CTA in first screen, then sticky | 0 | Add to cart at 1,093 px; no sticky |
| 4 | CTA wording | 0.5 | "Add to cart" without price; "Buy it now" |
| 5★ | Proof within one scroll | 1 | Stars under the title and the Shark Tank banner directly under the buttons |
| 6 | Objections answered | 0.5 | Size chart and chat link by the picker; fabric and care collapsed; no delivery time |
| 7 | Price before the ask | 1 | Price 782 px, before the button |
| 8 | Risk reversal near the action | 0.5 | "15 days Easy Returns" tile ≈ 500 px below the button; real rule (store credit, ₹100 deduction, exchange unavailable) hidden in an accordion |
| 9★ | Forms | 1 | No form in the buy path (review form is behind a button) |
| 10 | Contact paths | 0.5 | "CHAT WITH US" by the sizes and a WhatsApp bubble; 4 numbers across the site (SUMMARY S-4) |
| 11★ | Nothing invented | 1 | Rating and review match the store's widget |
| 12 | Navigation short | 0 | 56-link menu |
| 13 | Cards sell | 0.5 | Rails show image, name, price; no quick add |
| 14 | Essentials in the first phone screen | 0 | Name and price inside 844 px; sizes ≈ 915, quantity ≈ 1,040, Add to cart 1,093 |
| 15 | Speed | 0 | Perf 32, LCP 18.6 s |
| 16 | Thumb zone | 0 | 9 targets under 44 px; no sticky bar |
| 17 | Findability | 0.5 | Search in header; no breadcrumb |
| 18 | No dead ends | 1 | All six sizes available; rails continue the journey |
| 19★ | Bag flow and measurement | 0.5 | Cart drawer with subtotal and policy line in the markup (not exercised); no `data-track`; 12 script errors on the page |
| 20 | Funnel accessibility | 0.5 | A11y 93; contrast fails; wrong H1 |
| | **Total** | **10 / 20** | |

### Must-have elements

| ID | Element | Live |
|---|---|---|
| P1 | Breadcrumb | missing |
| P2 | Gallery with zoom | partial (12 images and zoom; no dots on a phone) |
| P3 | Title | partial (H2, overlapped) |
| P4 | Rating linked to reviews | partial (stars + "See all reviews" link, count not beside the stars on a phone) |
| P5 | Price, offer | have (₹1,799, no offer line) |
| P6 | Variant picker, size guide | have (S–3XL, Sizing Chart, chat link) |
| P7 | Quantity | have |
| P8 | Add to bag + Buy now | partial (hierarchy inverted, no price on the button) |
| P9 | P3–P8 in the first phone screen | missing (button at 1,093 px) |
| P10 | Policy line under the button | missing (badge lower down; real terms in an accordion) |
| P11 | Delivery: pincode, dispatch, fee, COD | missing |
| P12 | Payment marks | missing on the page (footer "Payment methods" only) |
| P13 | Highlights | have (four icon tiles) |
| P14 | Description and details | partial (facts exist, collapsed) |
| P15 | Reviews block | have ("5.0 · 1 review", one verbatim review; star icons broken) |
| P16 | Product FAQ | missing |
| P17 | Cross-sell | partial (generic rails; no kids twin set) |
| P18 | Sticky buy bar | missing |
| P19 | Share, recently viewed, help | partial (chat link only) |
| Add-on | Size guide with measurements | have (body chest/waist, lengths, in inches) |
| Add-on | Fit note | partial ("MODEL IS WEARING SIZE SMALL"; no model height) |
| Add-on | Fabric and care | partial (in the accordion) |

## Issues

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| P-1 | Critical | Add to cart at 1,093 px on an 844 px phone; no sticky bar | probe `buyCta.y = 1093`, `screensToBuy 1.3`, `sticky: null` | Gallery at ≈ half a screen with dots; name, rating, price, sizes and the button inside 844 px; sticky "Add to bag · ₹1,799" bar once the button leaves |
| P-2 | High | Video tile and WhatsApp bubble cover the title and the price | `product-mobile.png` ≈ y 620–830 | No floating media over the buy block; WhatsApp as a line under the button |
| P-3 | High | Button hierarchy inverted; button without price | `product-mobile.png` | Solid "Add to bag · ₹1,799" opening the drawer; "Buy it now" secondary |
| P-4 | High | "15 days Easy Returns" vs store-credit-only refunds, ₹100 deduction per product and exchange "[CURRENTLY UNAVAILABLE]" | content file, `policies__refund-policy.md` | One verbatim line under the button, confirmed with the client (S-3) |
| P-5 | High | Fabric, fit, care hidden; no delivery time or COD rule on the page | content file | Open "Details" block: fabric top/bottom, pockets, model wears S, hand wash only; delivery "5–7 working days" with the COD rule once confirmed |
| P-6 | High | Page H1 is the size chart title on every product page | content file; `pages.json` product rows | Make the product name the only H1; size chart title an H2 inside the dialog |
| P-7 | Medium | 12 script errors on the buy page | probe `errors` | Fix the theme script calling `innerText` on a missing node; remove dead fetches |
| P-8 | Medium | Review stars render as empty boxes; count not beside the stars | `product-mobile.png`, `product-desktop.png` | Fix the icon font; show "★ 5.0 · 1 review" under the title |
| P-9 | Medium | No twin cross-sell although "Pretty Gangsta - Kids" exists (₹1,299–₹1,499, sizes 2–12) and the product is in "MOM & BABY!" | `products.json` | "Twin with your mini" card with quick add |
| P-10 | Medium | 9 tap targets under 44 px | probe | 44 px minimum |
| P-11 | Medium | LCP 18.6 s, TTI 53.1 s, 1,580 ms third-party block | Lighthouse | Preload image 1, responsive sizes, defer GTM/Meta/Sentry/Clarity |
| P-12 | Low | Boilerplate opening copy; "Limited Edition drop" with no detail | `products.json` | One line on the print in the brand's voice; keep "Limited Edition" only if the client confirms a run size |
| P-13 | Low | No breadcrumb, no share | shot | One-line breadcrumb "For her / Tshirt PJs" |
