# Product `/products/medusa`: audit

Live: https://kritikakhuranajewels.in/products/medusa (Medusa earrings, Rs. 4,350, one variant, in stock) · Screens: `audit/before/live-product-phone.jpg`, `live-product-desktop.jpg` (first viewport), `product-mobile.png` / `product-desktop.png` (full page, 2026-10-25) · Lighthouse: `audit/lighthouse/live-product-{mobile,desktop}.json` · Tracking: `research/meta-ads/raw/pixel.json` · Data: `source/products.json` (`medusa`), `source/content/products__medusa.md`

Outline (phone, measured top position):

```
gallery            109 px     5 images, swipe + 6 px dots, zoom button
vendor + H1        ~790 px    "KRITIKA KHURANA LABEL" · "MEDUSA"
price              838 px     "RS. 4,350.00"   (bottom edge of the first screen)
description        long block: Product Description · Size · Product Weight · Product Details (5 bullets)
quantity + CTAs    1,504 px   ADD TO CART · BUY IT NOW
accordions                    Category · Shipping Information (7–10 days) · Packaging · Care Guide · Founder's Note
related products   2,016 px
"Why KK?"          2,569 px   Handcrafted in India · Free repairs (first 6 months) · Gold plated
footer             2,897 px
floating           EcomSend popup · WhatsApp · AI chat pill ("Explore this product") · sticky add-to-cart bar (element present)
```

## Purpose
This is where a Meta ad sends people. In a few seconds she must love the piece, believe it's well made and worth Rs. 4,350, know when it arrives and what happens if it breaks, and tap Add to cart.

## What a phone shopper sees first (390 px)
A beautiful, full-width model shot of the earring, and nothing else. The name sits at the bottom edge; the price is at 838 px of an 844 px screen. Within 6 s the email popup covers it. Add to cart is at **1,504 px**, about 1.8 screens down, below the full description. `live-product-phone.jpg`; Playwright probe.

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Description | Vivid and specific: "Abstract matte-gold organic loop frame … A glossy, liquid-shaped teardrop pearl dangles below each piece" | `products.json` |
| Specs | Size: One size; Product Weight: 25–30 grams (live, added after the crawl); brass, gold and silver plating, faux pearl, e-coating | live DOM; `products.json` |
| Care, packaging | Clear and reassuring: gift-wrapped in signature box with pouch; care steps | `content/products__medusa.md` |
| Handmade note | "Minor texture variations … making your piece one of a kind": good expectation-setting, hidden in an accordion | `content/products__medusa.md` |
| Brand name | "Kritika Khurana Label" above the title and in schema `brand`; the site is "Kritika Khurana Jewels" | live DOM; Product JSON-LD |
| Labels in copy | Description starts with "Product Description:", and that label also becomes the meta description | `pages.json` `meta_description` |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Gallery | Excellent photography: model, profile and still-life angles | `live-product-desktop.jpg` |
| Desktop layout | Thumbnails · large image · buy column; price visible at once; good | `live-product-desktop.jpg` |
| Phone layout | Image fills the first screen; price and CTA are pushed below by the image and then by the description | probe positions |
| Gallery dots | 6 x 6 px tap targets | Lighthouse `target-size` |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| Path to cart | Add to cart + Buy it now (Shopify dynamic checkout). On a phone both are 1.8 screens down | probe |
| Sticky add-to-cart | A `product-sticky-bar` element exists; in our test it stayed hidden (the popup was open). Whether it shows on scroll: **UNKNOWN** | DOM |
| Shipping | "Shipping Information: 7-10 days" inside a closed accordion. Free standard shipping (per policy) is not stated | DOM; `pages__shipping-delivery.md` |
| Returns | Not stated on the page. Policy: final sale; exchange only for damage reported in 24–48 h with an unboxing video. The two policy pages contradict each other on this | `missing.md` (policy conflict) |
| Payment | Prepaid only (no COD) per policy; not stated on the page | `pages__shipping-policy.md` |
| Trust | "Handcrafted in India · Free repairs for the first 6 months · Gold plated", but placed **below related products**, after the shopper has scrolled past the CTA | DOM position 2,569 px |
| Reviews | None. No stars, no reviews, no customer photos; schema has no `aggregateRating` | Playwright; JSON-LD |
| Popup | Covers the product within 6 s on the first visit, i.e. on the first view of every ad click | `pixel.json` |
| AI chat pill | "Explore this product" with a suggested question ("How do I care for these earrings?") floats over the lower screen | `product-mobile.png` |
| Tracking | Meta Pixel fires PageView + **ViewContent** here ✓ | `pixel.json` |

## SEO

| Check | Result | Evidence |
|---|---|---|
| Title | "Medusa": no type, no brand | live DOM |
| Meta description | Present but auto-cut from the description, starting with the label "Product Description:" and ending mid-word ("artistic") | live DOM |
| H1 | "Medusa" ✓ (one) | live DOM |
| Headings | H4 out of order | Lighthouse `heading-order` |
| OG image | First product photo ✓ (over http) | live DOM |
| Canonical | ✓ | live DOM |
| Structured data | `Product` (brand, category, image, offers with price, INR, InStock) + `BreadcrumbList` ✓; no `aggregateRating`/`review` | JSON-LD |
| Alt text | **Verified: all 114 product images in the store have an empty alt in Shopify** (`products.json`: 114 of 114 `alt: null`, 36 products). The theme falls back to the product title, so Lighthouse passes, but all 11 gallery images on this page read just "Medusa" | `products.json`; DOM |

## Accessibility (Lighthouse 95 mobile, 99 desktop)
Fails: `target-size` (gallery dots 6 x 6 px), `heading-order`, `label-content-name-mismatch` (currency toggle). Alt text is present but identical on every image.

## Performance (Lighthouse 13.6.0)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance score | 70 | **92** |
| LCP | 5.0 s (first gallery image) | 0.8 s |
| TBT | 250 ms | 0 ms |
| CLS | 0 | 0 |
| Page weight | 3,383 KiB | 2,748 KiB |
| JS | 1,198 KiB (314 KiB unused) | 1,197 KiB |
| Time to interactive | 15.4 s | 3.7 s |

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| P-1 | **Critical** | Ad visitors land on a full-screen email popup within 6 s | `pixel.json` `summary.popup`; `product-mobile.png` | Suppress the popup on product pages (or for the first page of a session); show it on exit intent or after the second page |
| P-2 | High | On a phone, Add to cart is 1.8 screens down (1,504 px), below the full description; price sits at the very bottom of screen one | probe positions | Order: gallery → name + price → Add to cart → trust line → description in an accordion. Confirm the sticky add-to-cart bar shows once the main button scrolls away |
| P-3 | High | No reviews, ratings or customer photos; no `aggregateRating` | Playwright; JSON-LD | Reviews app with photo reviews; post-purchase review request by WhatsApp/email **[needs client buyers list]** |
| P-4 | High | Shipping, payment and returns are hidden or missing: "7-10 days" in a closed accordion; free shipping, prepaid-only and the final-sale/damage-exchange rule are not on the page; the policy pages contradict each other | DOM; policy pages; `missing.md` | A 3-line block under the CTA: "Free shipping across India · Dispatched in 7–10 working days · Free repairs for 6 months", plus "Final sale; damaged on arrival? We'll replace it" linking the policy. **Client must first settle the exchange policy conflict** |
| P-5 | High | The best trust block ("Why Kritika Khurana Jewels?": Handcrafted in India, Free repairs 6 months, Gold plated) sits below related products | DOM position 2,569 px | Move it directly under the buy buttons as icons |
| P-6 | Medium | All 114 product images have empty alt in Shopify; gallery alt is just "Medusa" ×11 | `products.json`; DOM | Write alt per image in Shopify (e.g. "Medusa matte-gold loop earring with teardrop pearl, worn, side view"). Bulk-edit via CSV or an alt-text app |
| P-7 | Medium | Title "Medusa"; meta description starts with "Product Description:" and is cut mid-word | live DOM | Title "Medusa Pearl Drop Earrings | Kritika Khurana Jewels"; write a 150-character meta per product in Shopify's SEO field; remove the "Product Description:" label from descriptions |
| P-8 | Medium | 314 KiB unused JS; TTI 15.4 s on mobile; AI widget 133 KiB, EcomSend 274 KiB, Meta 221 KiB | `live-product-mobile.json` | Load chat and popup scripts on interaction/idle; keep Meta pixel (needed for ads) |
| P-9 | Low | Gallery dots are 6 x 6 px | Lighthouse `target-size` | 24 px minimum hit area (padding), or a "1 / 5" counter |
| P-10 | Low | "Kritika Khurana Label" vs "Kritika Khurana Jewels" | live DOM; JSON-LD `brand` | Set the Shopify vendor to "Kritika Khurana Jewels" (or hide vendor) |
| P-11 | Low | Gallery images 378 KiB oversized on mobile | `image-delivery-insight` | Correct `sizes` on gallery images; first image eager + `fetchpriority="high"` |
