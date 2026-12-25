# Product `/products/natural-radiance-ritual-complete-kids-face-care-combo` ("Natural Radiance Makeup Combo"): live-site audit

> Stage 3, 2026-11-21. Live URL: https://www.mishmashnaturals.com/products/natural-radiance-ritual-complete-kids-face-care-combo · ₹1,998 (compare-at ₹3,701, "-46% OFF") · one variant · 24 images + 1 video (`products.json`; gallery "1/25").
> Evidence: `audit/before/product-{mobile,desktop}.png` · `audit/cro-probe/product-live.json` · `audit/cro-probe/product-live-first-screen-390x844.jpg` and `-390x664.jpg` · `audit/cro-probe/live-cover-check.json` (covered-element test: `elementFromPoint` at 3 points across the price box), `live-dom-check.json`, `live-sticky-check.json` · `audit/lighthouse/live-product-{mobile,desktop}.json` · `source/content/products__natural-radiance-ritual-complete-kids-face-care-combo.md` (refetch: true).
> Site-wide issues **S-1 … S-12** are in `home.md` §8.

## At a glance

| Measure (390 × 844 phone) | Live | Bar |
|---|---|---|
| CRO checklist | **11 / 20** | ≥ 17, every ★ at 1 |
| ★ items below 1 | 2 (0.5) · 11 (0.5) · 19 (0.5) | none |
| Headline | "Natural Radiance Makeup Combo" at 649 px ✓ | first screen |
| Price | ₹1,998 at 777–801 px: **covered** by the sticky bar (fixed 783–844 px), 3 of 3 test points hit `#sticky-atc` | visible above the fold |
| Main Add to bag | 1,399 px = **1.7 screens** (quantity stepper there too) | < 844 px |
| Sticky bar | Shown **from scroll 0**, "Add to bag / Buy now", no price on phones; stays while the main buttons are on screen (scroll 700–1,300) | appears once the main button leaves |
| Short phone 390 × 664 | Bar (603–664) **covers the rating line**; title and price below the screen | |
| Tap targets < 44 px | **33** (25 gallery dots at **3 × 3 px**, menu/bag 24 × 24) | 0 |
| Lighthouse mobile | Perf **20** · LCP **15.3 s** · TBT 1,120 ms · CLS **0.455** · 14.4 MB, 618 requests | ≥ 85 · CLS < 0.1 |

The probe marked the price "in the first screen" (`product-live.json` → `inFirstScreen.price: true`) because it checks position only. The covered-element test shows the buyer cannot read it. This is the Silwer trap again: the engine's probe should test coverage, not only position.

## 1. Purpose

This is the page that sells the best-seller. A parent must see **what is in the kit, that it is safe for their child, what it costs, when it arrives and what happens if something is wrong**, and add it to the bag without scrolling past the gallery.

## 2. Content and voice

**Strong, and the best copy on the site. Keep it.**

| Works | Fails |
|---|---|
| Sub-line under the title: "Made for Kids 3–12 yrs · Edible-safe ingredients · Approved by Ayush Mantralaya" | **"No Dyes & Fragrances"** badge (y 1,750) is contradicted on the same page by the ingredients ("Coral Red Natural Food Grade Color", "Strawberry Oil", "Fruity gloss"), by "No artificial fragrance" (artificial, not none), and by a review: "Nice fragrance and soft texture." (`live-dom-check.json` → `noDyes`) |
| 4 tiles: "Ayurvedic & Toxin-Free", "Safe for Kids 3–12 Yrs", "Edible-Safe Ingredients", "Easily Washable", each with a verbatim line, including "We still recommend a patch test for first-time use." | FAQ question 1 reads "Are Mishmash Naturals products truly Ayurvedic? **Beauty-Temp**": a template tag leaked into the visible h3 and into the FAQPage schema |
| "What's Inside" (5 items, each with a job: "Rosy Cheeks Blush – Natural pink flush"), ingredients per item (Beetroot Extract, Tomato Seed Oil, Shea, Cocoa Butter, Vitamin E), net quantity, 24-month expiry, marketer and manufacturer | The second gloss is unnamed ("Lipgloss – hydrates + Shine"; the gallery labels it Strawberry); "2x Lip Gloss - 12 ml" does not say whether that is each or in total |
| How to use per item + "Wash off easily with mild soap and water" | Absolute outcome tick "✔️ No skin irritation or redness" sits beside the brand's own patch-test advice. Verbatim only, never amplified (owner brief §2) |
| FAQ on colour source ("our beetroot shade comes from real dehydrated beetroot powder"), sensitive skin, age, accidental ingestion | Age is "3–12 yrs" in 4 places but "3 years and above" in the FAQ on the same page |
| One named review right under the buttons (Taruni Singh) | Returns: only "Return Policy: Non-returnable unless damaged on delivery", inside accordion 4 at ~3,381 px |

## 3. Visual design

- **Bright, warm, on-brand:** cream page, pastel pedestal hero image, display serif title, cocoa primary + outlined secondary button. This matches the brand tier and the owner's "premium means bright".
- **First phone screen is spent on banners:** announcement bar (0–58) → header (58–114) → Shark Tank promo banner with its own small offer text (114–190) → gallery (198–556) → Bestseller pill → rating → title → sub-line → price under the sticky bar (`product-live-first-screen-390x844.jpg`).
- **Gallery image 1** carries baked-in text: the Shark Tank badge, "India's 1st Ayurvedic Kids Beauty & Kids Care", and 5 callout labels. Image 2 is `eyeshadow_may_vary.png`. 24 of 24 images have no alt in `products.json`.
- **Between the price and the button:** gift line, 4 ticks, 4 tappable tiles and the consultants line, about 600 px of reassurance placed before the ask instead of after it.
- **Text:** 96 text elements at 12 px on a phone (`live-dom-check.json` → `fontSizes`); contrast fails on "-46% OFF" and the "No Sulfates / No Parabens" pills.

## 4. UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| First screen | Name ✓, rating ✓, price **covered**, quantity ✗, main button ✗; the sticky bar gives an Add to bag with no price | `live-cover-check.json` → `product.390x844.at0.price.covered: 3/3` |
| Sticky bar | `#sticky-atc` fixed at 783 px from load; at scroll 700, 1,000 and 1,300 it shows **at the same time** as the main buttons, so two Add to bag and two Buy now buttons share one screen | `live-sticky-check.json` → `scroll` |
| Buy block | Quantity stepper (− 1 +), "Add to bag" (solid), "Buy now" (outlined) at 1,399 px; under it "Enjoy Free Shipping on your order" | probe; DOM check |
| Risk reversal | No returns, exchange or dispatch line near the button. Policy: opened makeup is non-returnable; exchange only if damaged or expired, reported within 48 hrs; dispatch 1–2 business days; delivery 5–7 working days (up to 10 remote) | `content/policies__shipping-policy.md` |
| Delivery and payment | No pincode check, no delivery date, no COD or payment line, 0 payment icons. Checkout is GoKwik + Flexype (third-party list) | `live-dom-check.json` → `pincode: []`, `payment: []` |
| Proof | Rating "4.9 ( 310 Reviews)" links to the reviews; reviews block: **4.9 · 310 reviews · 5★ 271 · 4★ 34 · 3★ 5 · 2★ 0 · 1★ 0**, photo reviews, dated 2026, Hinglish verbatim. Consultants, "We are Ayush Certified" with a certificate image, "As Seen in Top Kids' Exhibitions" logos ✓ | `audit/before/product-mobile.png` |
| Review systems | Visible: Air Reviews/Avada (`AirReviews-Widget`, avada.io 184 kB). **Hidden:** a Judge.me badge `span.jdgm-prev-badge__text` "193 reviews". Shoppers see only 310 today; JSON-LD `reviewCount: 310`. In the before shot, several review cards show broken "Review image" placeholders | `live-dom-check.json` → `hidden193`; before shot |
| Cross-sell | "You may also like": 12 cards, including **this same product** and "All-in-one Beauty Kit with Pouch", which `products.json` lists as `available: false`, shown with an active "Add to bag" | `content/products__….md`; `products.json` |
| Breadcrumb | In schema only (Home › Beauty › …), not visible | `live-dom-check.json` → `breadcrumbVisible: []` |
| Contact near buy | None; footer text only (S-5) | |
| Overflow at 390 | None ✓ | `live-cover-check.json` |
| Pop-up | None in 8 s ✓ | probe |
| Desktop | Price visible at 699 px; Add to bag at 1,306 px (1.5 screens); the desktop sticky bar shows name + price | probe desktop; before shot |

## 5. Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | "Natural Radiance Kids Makeup Combo – MISHMASH NATURALS" | Good |
| Meta description | "Shop a safe kids makeup kit with natural blush, lip gloss and eyeshadow. Gentle ingredients designed specially for young and sensitive skin." | Good copy; parsed into `<body>` (S-2) |
| URL | `…/natural-radiance-ritual-complete-kids-face-care-combo` | Slug says "face care"; the product is a makeup kit. Rename with a redirect (Low) |
| H1 | "Natural Radiance Makeup Combo" ✓ (an h2 repeats the same name) | ok |
| OG image | `http://…Copy_of_Mishmash_naturals_PDP_makeup_1….png` (image 1 with baked-in text) | S-10 |
| Product schema | name ✓, price 1998 INR, InStock, `shippingDetails` (rate 0, IN) ✓, `aggregateRating` 4.9 / 310 ✓. **`description` starts "Your browser does not support the video tag."**, and the feed's `description_text` starts with raw CSS (`.mishmash-product-desc * {…}`) | P-8 |
| FAQPage | 5 Q&As ✓; Q1 contains "Beauty-Temp" | P-7 |
| BreadcrumbList | Home › Beauty › product ✓ (not visible) | ok |
| Alt text | `image-alt` 5 nodes (video fallback, 3 trust icons); 24/24 product images without alt in the feed | Medium |
| Headings | `heading-order` ("Dr.S.P. Singh") | Low |

## 6. Performance

| Metric | Mobile | Desktop | Note |
|---|---|---|---|
| Performance | **20** | 64 | |
| LCP | **15.3 s** | 2.5 s | Phone: gallery image 1. Desktop: the promo banner `Strip_desktop_46.webp` (`alt=""`) |
| CLS | **0.455** | **0.276** | Phone: `section.product-hero > div.product-details` moves 0.37 + 0.085. Desktop: detail section 0.166, ticks 0.068, price holder 0.041. The buy block jumps as the banner, gallery and review stars load |
| TBT | 1,120 ms | 10 ms | `mainthread-work-breakdown` 11.5 s |
| Weight | **14.4 MB**, 618 requests | 15.9 MB | |
| Video | 2 autoplay description clips, 3,028 kB + 3,067 kB, **no poster**, at 1,820 and 2,995 px, loaded while off-screen; gallery slide `f30e…HD-1080p-7.2Mbps` | | `offscreen-images` ≈ 2,362 KiB; `live-cover-check.json` → `vids` |
| Third-party | ≈ 2.6 MB excl. Shopify CDN: GTM 1,040 kB (624 ms), GoKwik 391, Meta 215, avada.io 184, pop-convert 163, Flexype 152 | | |
| A11y | 83: `target-size` (slide dots), `color-contrast` 16, `image-alt`, `aria-allowed-role`, `list` | | |

## 7. Conversion baseline: 20-point checklist

| # | Item | Score | Evidence |
|---|---|---|---|
| 1 ★ | 5-second test | 1 | Name at 649 px + "Made for Kids 3–12 yrs · Edible-safe ingredients" in live text; sticky Add to bag visible |
| 2 ★ | One primary action per screen | **0.5** | Clear solid/outline pair ✓, but the sticky bar shows alongside the main pair (scroll 700–1,300): 2 × Add to bag + 2 × Buy now |
| 3 | CTA in first screen, then sticky | 1 | Sticky bar from load |
| 4 | CTA wording | 0.5 | "Add to bag" / "Buy now", no price (phone bar has no price) |
| 5 ★ | Proof within one scroll | 1 | 4.9 (310) above; consultants line; Taruni Singh review directly under the buttons |
| 6 | Objections answered | 0.5 | Ingredients, age, how to use, ingestion, sensitive skin ✓; delivery time ✗; returns buried |
| 7 | Price before the ask | **0.5** | Price is above the main button, but on first load the sticky Add to bag **covers** it |
| 8 | Risk reversal near the action | 0 | Only "Enjoy Free Shipping"; the return rule is in accordion 4 (~3,381 px) |
| 9 ★ | Forms minimal and honest | 1 | No form on this product (the pouch name modal is hidden) |
| 10 | Contact paths real | 0.5 | Footer text only; nothing near the buy block |
| 11 ★ | Nothing invented | **0.5** | "No Dyes & Fragrances" contradicted on the page; "Beauty-Temp" leak; banner "Rs.599" vs page "₹699"; hidden second review count (193) |
| 12 | Navigation short | 0.5 | S-4 |
| 13 | Cards sell | 0.5 | Rail cards: basics ✓; includes itself |
| 14 | Product essentials in first screen | **0.5** | Name ✓; price covered; quantity and main button at 1,399 px; sticky Add to bag ✓ (single variant, no picker needed) |
| 15 | Speed | 0 | 20 / LCP 15.3 s / CLS 0.455 |
| 16 | Thumb zone | 0.5 | Sticky bar low ✓; 33 targets < 44 px (dots 3 × 3) |
| 17 | Findability | 0.5 | No visible breadcrumb; no phone search |
| 18 | No dead ends | 0.5 | Rail offers a product the feed lists as unavailable, with an active Add to bag (not clicked) |
| 19 ★ | Bag flow (from the page) | **0.5** | Flexype cart dialog; not opened; no `data-track` |
| 20 | Funnel accessibility | 0.5 | A11y 83; `target-size`; contrast on price pill |
| | **Total** | **11 / 20** | ★ below 1: **2, 11, 19** |

### Must-have elements

| ID | Element | Live | Note |
|---|---|---|---|
| P1 | Breadcrumb | ◐ partial | Schema only |
| P2 | Gallery with zoom | ◐ partial | 25 slides, `image-zoom-wrapper` ✓; 3 px dots; baked text on image 1; 1080p video slide |
| P3 | Title | ✅ have | H1 at 649 px |
| P4 | Rating linked to reviews | ✅ have | "4.9 ( 310 Reviews)" → reviews block |
| P5 | Price, per-unit, offer | ◐ partial | ₹1,998 / ₹3,701 / -46% / "*Inclusive of all taxes" / gift line ✓; covered on load |
| P6 | Variant picker | n/a | One variant (`products.json`); kit shades fixed |
| P7 | Quantity | ✅ have | Stepper at 1,399 px |
| P8 | Add to bag + Buy now | ✅ have | 1,399 px |
| P9 | P3–P8 in first phone screen | ✗ missing | Price covered; qty and main button 1.7 screens down |
| P10 | Policy line under the button | ✗ missing | Free shipping only; returns in accordion |
| P11 | Delivery: pincode, dispatch, fee, COD | ✗ missing | None |
| P12 | Payment marks | ✗ missing | None |
| P13 | Highlights | ◐ partial | 4 tiles + 4 ticks ✓; one contradicted badge |
| P14 | Description and details | ✅ have | What's inside, ingredients, benefits, net quantity, expiry, how to use, maker |
| P15 | Reviews block | ✅ have | Summary + distribution + photos + verbatim; "Click to review" |
| P16 | Product FAQ | ◐ partial | 5 real questions; "Beauty-Temp" leak; no delivery/returns question |
| P17 | Cross-sell and bundles | ◐ partial | 12-card rail; includes itself and an unavailable kit; no bundle saving |
| P18 | Sticky buy bar | ◐ partial | Exists; shows from load, covers the price, no price, overlaps the main pair |
| P19 | Share, recently viewed, help | ✗ missing | None |

### Category add-ons (beauty + kids)

| Element | Live | Note |
|---|---|---|
| Ingredients | ✅ have | Per item, accordion 2 |
| How to use | ✅ have | Per item, accordion 5 + video |
| Skin type | ✅ have | "Designed for sensitive kids' skin"; FAQ |
| Shade picker with real swatches | ✗ missing | Fixed-shade kit; no swatches; image 2 "eyeshadow may vary" (client: shade names and swatches) |
| Safety notes verbatim | ✅ have | "Caution: For external use only. Patch test before use."; ingestion FAQ |
| Age suitability | ✅ have | "3–12 yrs" (conflicts with brand "3–14" and FAQ "3 and above") |
| Washability | ✅ have | "Comes off with mild soap and water — no makeup remover needed." |
| Certification evidence | ◐ partial | "We are Ayush Certified" certificate image; the FAQ's precise wording (formulations AYUSH approved; facility certified by the Department of AYUSH) is the safe line |

## 8. Issues

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| **P-1** | **Critical** | Sticky bar covers the price on first load (price 777–801 px, bar 783–844 px, 3/3 points covered); on 390 × 664 it covers the rating. The phone bar has no price | `live-cover-check.json`; `product-live-first-screen-390x844.jpg`, `-390x664.jpg` | Show the bar only after the main button scrolls out and hide it while the main pair is visible; put the price in it ("Add to bag · ₹1,998") |
| **P-2** | High | Buy block 1.7 screens down (1,399 px); about 600 px of ticks and tiles sit between price and button | probe | Order: title → rating → price + gift line → qty + Add to bag + Buy now → policy line, all inside 844 px; ticks and tiles after the button; drop the promo banner above the gallery |
| **P-3** | High | CLS 0.455 phone / 0.276 desktop: the buy block jumps | Lighthouse `layout-shifts` | Reserve heights (banner, gallery aspect-ratio, star widget), no late-inserted rows above the price |
| **P-4** | High | LCP 15.3 s, 14.4 MB: two autoplay 3 MB clips without posters load off-screen; a 1080p video sits in the gallery | `network-requests`; `offscreen-images` | Posters, load on view, 720p or less, video as a later gallery tile; S-3 script diet |
| **P-5** | High | No risk reversal at the button; the strict rule ("non-returnable once opened; exchange if damaged or expired within 48 hrs") is buried | `policies__shipping-policy.md`; DOM y 3,381 | Verbatim policy line under the button + "Dispatch in 1–2 business days · 5–7 working days" |
| **P-6** | High (★11) | "No Dyes & Fragrances" badge contradicted by the page's own ingredients and a review | `live-dom-check.json` → `noDyes` | Replace with "No parabens, sulphates or talc" (consistent everywhere, owner brief §2) |
| **P-7** | Medium | "Beauty-Temp" leak in FAQ Q1 (visible + schema); the same leak is on 13 of the 27 crawled product pages | `live-dom-check.json` → `betaTemp`; `grep Beauty-Temp source/content/products__*.md` | Remove the tag |
| **P-8** | Medium | Product JSON-LD description starts "Your browser does not support the video tag."; the feed description starts with raw CSS | `live-cover-check.json` → `product.descStart`; `products.json` | Move styles to the theme and the video out of the description; a clean 1–2 sentence description |
| **P-9** | Medium | Two review systems: hidden Judge.me "193 reviews" + visible Air Reviews "310" | `live-dom-check.json` → `hidden193` | Remove Judge.me; client confirms 310 is current |
| **P-10** | Medium | Gallery: 25 dots at 3 × 3 px; image 1 full of baked text; no alt | probe; Lighthouse `target-size` | 24 px+ hit areas or a counter + swipe; clean pedestal frames first; alt text |
| **P-11** | Medium | No pincode or delivery estimate, no COD or payment line, no payment marks | DOM check | Delivery line from the policy; payment marks once confirmed (client) |
| **P-12** | Medium | Sticky bar and main buttons on screen together (scroll 700–1,300) | `live-sticky-check.json` | Same as P-1 (visibility rule) |
| **P-13** | Medium | Rail includes this product and an unavailable kit with an active Add to bag | `products.json` | Exclude self and sold-out; "Pairs with" from the kit's own items |
| **P-14** | Low | Age shown as "3–12 yrs" and "3 years and above" on one page; unnamed second gloss; "2x Lip Gloss - 12 ml" ambiguous | product content | Client to confirm; one age per view (owner brief) |
| **P-15** | Low | Slug says "face-care-combo" for a makeup kit; duplicate h2 of the product name | `pages.json` | Rename with a 301; drop the duplicate heading |
| **P-16** | Low | Expert credentials differ between home and product (Dr. Era Singh's clinic line; Dr. Umesh Aggarwal "MD-Ayurveda" vs "BAMS") | `home.md` vs product content | Client to confirm one version |
| **P-17** | Low | "✔️ No skin irritation or redness" is an absolute outcome claim beside the brand's own patch-test advice | product content | Keep verbatim if the client keeps it; never amplify; pair with the patch-test line |
