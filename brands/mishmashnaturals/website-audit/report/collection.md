# Collection `/collections/shop-all` ("Safe Kids Makeup & Care"): live-site audit

> Stage 3, 2026-11-21. Live URL: https://www.mishmashnaturals.com/collections/shop-all
> Evidence: `audit/before/collection-{mobile,desktop}.png` · `audit/cro-probe/collection-live.json` · `audit/cro-probe/collection-live-first-screen-390x844.jpg` · `audit/cro-probe/live-cover-check.json`, `live-dom-check.json`, `live-sticky-check.json` · `audit/lighthouse/live-collection-{mobile,desktop}.json` · `source/content/collections__shop-all.md`, `source/collections.json`, `source/products.json`.
> Site-wide issues **S-1 … S-12** are in `home.md` §8 and apply here too.

## At a glance

| Measure (390 × 844 phone) | Live | Bar |
|---|---|---|
| CRO checklist | **11.5 / 20** | ≥ 17, every ★ at 1 |
| ★ items below 1 | 1 (0.5) · 2 (0.5) · 11 (0.5) · 19 (0.5) | none |
| Headline | "Shop by category" at 206 px (16 px tall, generic) | names the category |
| First card | rating 667 px · **price 701 px · Add to bag 737 px: inside the first screen ✓** | < 844 px |
| Filters / sort visible | **0** (the "Filters" button exists but renders 0 × 0 on phone and desktop) | visible, sticky |
| Sticky CTA | none | after the header |
| Tap targets < 44 px | 4 (menu, bag 24×24; expert arrows 40×40) | 0 |
| Lighthouse mobile | Perf **36** · LCP **14.8 s** · TBT **4,200 ms** · CLS 0 · 6.2 MB, 545 requests | ≥ 85 |

## 1. Purpose

The parent arrives from the menu ("Shop All") or an ad and wants to find **the right kit for their child at the right price**: makeup kits vs single lip/eye/cheek items vs bath and body care, ideally by age and budget, then add one to the bag without opening five product pages.

## 2. Content and voice

| Works | Fails |
|---|---|
| The collection's real name, "Safe Kids Makeup & Care", is good and specific (`collections.json`) | It appears only as a 12–14 px label under a category circle. The H1 reads "**Shop by category**" |
| A written description exists: "Discover safe and natural kids makeup products … specially designed for children aged 3–14." (`collections.json` → `description_text`) | It is **not rendered** on the page (`live-dom-check.json` → `collectionDesc: []`) |
| Card names say what the thing is ("Natural Radiance Makeup Combo", "Mishmash Kids Shampoo for Scalp Protection") | Two-line truncation cuts the useful part: "Kids Makeup Set with Personalised…", "Personalized Pouch (will call to add…". That pouch title carries an operations note, "will call to add name if not given" |
| | Offer SKUs read as products: "Buy 2 Scalp Protection Mild Shampoo at ₹750" is **priced ₹550** (`products.json` `price_min: 550`); "Buy 2 Oil Based Body Wash at ₹750" is also ₹550. The title contradicts the price |
| | Below the grid: "Join 5,000+ Moms who chose **safe play** for their kids" (home says "gentle care"): the same claim in two wordings |

## 3. Visual design

- **Grid is tidy and on-brand:** 2-up on a phone, 3-up in an 800 px column on desktop, cream background, white rounded cards, cocoa buttons. **Keep** the density: the first card's price and button are already inside the first phone screen.
- **Top banner is stale and noisy:** "Happy Ganesh Chaturthi · Happy Navratri · ARE YOU KIDDING SALE · UPTO 46% OFF + FREE GIFTS WORTH ₹599". Both festivals are past (audit date 21 Nov 2026), and the gift value conflicts with the bar's ₹699 (S-1). It is the desktop LCP element (`Stip.png`, `alt=""`) and drives desktop CLS 0.175.
- **Images:** every card image carries the Shark Tank badge and "India's 1st Ayurvedic…" text. Personal-care images use a different staging (bathroom scenes, illustrated bottles) from makeup (pastel pedestals); the mix is fine, the baked-in text is not.
- **Card weight:** 2 pills (Sale / Bestseller) + name + stars + price + compare-at + a full-width solid button gives about 9 elements per card, with 4 identical solid buttons per screen.

## 4. UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| Filters and sort | A "Filters" button and a drawer (Availability: In stock 37 / Out of stock 5; Price; Sort with 9 options) exist, but the trigger renders at **0 × 0 on phone and desktop**. A visitor cannot narrow 42 products by type, age or price | `live-dom-check.json` → `filters: visible:false`; `content/collections__shop-all.md` |
| Category entry | 3 circles: "Safe Kids Makeup & Care" (this page), "Beauty", "Body Care" ✓ (no counts) | before shot |
| Count and paging | "42 products", 21 per page, "1 2 Next »". Page 2 holds the duos, trios (₹999–₹1,399, 4.8–4.9 ★), the Complete Beauty Kit (₹2,999) and the lip balms, while page 1 spends 3 slots on "Buy 2 … at ₹750" offer SKUs | `collections.json` order; `collections__shop-all.md` |
| Catalogue honesty | Of the 42 handles, **8 are offer SKUs** (3 × "Buy 2 … ₹750", 2 × "Special Offer … @999", "Super Saver Mega Combo @ 50% OFF", 2 × "B2G2" copies), and 5 are out of stock (3 of them real products). That leaves **31 real, available products**. Handle hygiene: `personalized-pouch-copy` is the Travel Kit; `mishmash-playsafe-makeup-combo-copy` is the live Kids Makeup Set | `products.json`; `source/missing.md` note 1 |
| Cards | Image, name, real rating + count ("4.9 (310)"), price + compare-at, "Add to bag" ✓. No contents line ("5 products"), no age, no second image; Travel Kit has no rating | `collections__shop-all.md` |
| Help choosing | Four look-alike makeup combos (Natural Radiance ₹1,998 · Magical ₹1,999 · Sunshine Glow ₹1,699 · Shimmery Glam ₹1,699) with no "what's inside" or compare | product pages |
| Trust | No shipping, returns or dispatch line on the page; the trust marquee renders at 0 px (S-6). Below the grid: experts slider, six mother quotes (sideways slider, `live-dom-check.json` y 5,154), "Join 5,000+ Moms" | |
| Personalisation | A hidden "Personalize your product" name modal ships on the collection page (for pouch SKUs) | `live-dom-check.json` → `personalization` |
| Overflow at 390 | None (5 depths; nudge → scrollX 0) ✓ | `live-cover-check.json` |
| Pop-up | None in 8 s ✓ | probe |

## 5. Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | "Kids Makeup Kits & Cosmetics – MISHMASH NATURALS" | Specific, but **wrong scope**: half the grid is body care. Match it to "Safe Kids Makeup & Care" |
| Meta description | "Explore all our kids makeup in one place—from natural makeup kits to edible lip gloss and blush. Safe, fun, and perfect for little sparkle lovers." | Same scope problem; also parsed into `<body>` (S-2) |
| H1 | "Shop by category" | **Generic** (C-1) |
| Headings | `heading-order` fails (card h3 directly after h1; "Dr.S.P. Singh") | Low |
| OG image | Same generic `http://…Untitled_design_1….png` as home | S-10 |
| Canonical | `https://www.mishmashnaturals.com/collections/shop-all` ✓ | ok |
| Structured data | Organization + WebSite only. **No CollectionPage / ItemList / BreadcrumbList** | Medium |
| Alt text | 2 images without alt; the promo banner `alt=""`; `image-redundant-alt` | Low |
| Pagination | `?page=2` link | ok |

## 6. Performance

| Metric | Mobile | Desktop | Note |
|---|---|---|---|
| Performance | **36** | 82 | |
| LCP | **14.8 s** | 1.8 s | Phone LCP is the first card image (`Kids_Makeup_With_Pouch_1.png`); desktop LCP is the stale promo banner |
| TBT | **4,200 ms** | 10 ms | `bootup-time` 7.2 s; GTM alone 637 ms blocking |
| CLS | 0 | **0.175** | Desktop: the whole collection section shifts 0.174 when the banner loads (`layout-shifts`) |
| Weight | 6.2 MB, 545 requests | 6.2 MB | Images 1.6 MB; scripts 2.7 MB |
| Third-party | ≈ 2.5 MB: GTM 1,225 kB, GoKwik 391, Meta 215, pop-convert 163, Flexype 152, mida.so 38 | | `third-party-summary` |
| Waste | `unused-javascript` ≈ 1,179 KiB · `uses-responsive-images` ≈ 1,100 KiB | | |

## 7. Conversion baseline: 20-point checklist

| # | Item | Score | Evidence |
|---|---|---|---|
| 1 ★ | 5-second test | **0.5** | Kids makeup readable from the circle label and card names; H1 generic, no age, banner text is image-only |
| 2 ★ | One primary action per screen | **0.5** | 4 identical solid "Add to bag" per phone screen; no hierarchy between the card and its button |
| 3 | CTA in first screen, then sticky/repeat | 1 | Add to bag at 737 px; repeats on every card; closing CTAs |
| 4 | CTA wording | 0.5 | "Add to bag" without price (price sits above) |
| 5 ★ | Proof within one scroll | 1 | Rating + count on every card |
| 6 | Objections answered | 0 | No contents, age, delivery or returns at the point of choice |
| 7 | Price before the ask | 1 | Price + compare-at above each button |
| 8 | Risk reversal near the action | 0 | None |
| 9 ★ | Forms minimal and honest | 1 | No visible form (the name modal is hidden) |
| 10 | Contact paths real | 0.5 | Footer text only (S-5) |
| 11 ★ | Nothing invented | **0.5** | "Buy 2 … at ₹750" priced ₹550 (×2); banner "₹599" vs bar "₹699"; stale festival sale; "Bestseller" with no source |
| 12 | Navigation short | 0.5 | 7 items; phone header without search (S-4) |
| 13 | Cards sell | 0.5 | Strong basics; no contents/age line, truncation, baked-in text |
| 14 | Product essentials (n/a) | 1 | Not a product page |
| 15 | Speed | 0 | 36 / LCP 14.8 s / TBT 4.2 s |
| 16 | Thumb zone | 0.5 | 4 targets < 44 px; no sticky bar |
| 17 | Findability | 0.5 | 3 category circles ✓; **filters and sort hidden**; no phone search |
| 18 | No dead ends | 1 | Pagination + closing CTAs; sold-out items pushed to the end |
| 19 ★ | Bag flow (from the page) | **0.5** | Flexype cart dialog, not opened; no `data-track` |
| 20 | Funnel accessibility | 0.5 | A11y 93; `color-contrast` 24 nodes (pills); viewport meta in body |
| | **Total** | **11.5 / 20** | ★ below 1: **1, 2, 11, 19** |

### Must-have elements

| ID | Element | Live | Note |
|---|---|---|---|
| C1 | H1, count, one-line description | ◐ partial | Count "42 products" ✓; H1 generic; description in data, not on the page |
| C2 | Filters and sort | ✗ missing | Built, but the trigger is hidden |
| C3 | Product cards | ◐ partial | Price, real rating, Add to bag ✓; contents/age line, second image ✗ |
| C4 | First card in first phone screen | ✅ have | Price 701 px, button 737 px |
| C5 | Trust strip | ✗ missing | None visible |
| C6 | Help choosing | ✗ missing | No compare for 4 look-alike combos |
| C7 | Bundles | ◐ partial | Combos sold as products with compare-at; offer SKUs mixed in; no computed bundle saving |
| C8 | Next step | ✅ have | Pagination + "Shop makeup kits / Explore Personal Care" |
| C9 | Recently viewed | ✗ missing | None |
| S1–S10 | Shell | see `home.md` §7 | Same theme on every page |

## 8. Issues

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| **C-1** | High (★1) | Generic H1 "Shop by category"; the collection name is a small circle label; the description is not shown; the title says "Makeup Kits & Cosmetics" though half the grid is body care | `live-cover-check.json` → `h1`; `collections.json` | H1 "Safe Kids Makeup & Care", "42 products" → the curated count, and one live line: "Makeup and care made for kids 3–14" (brand copy age; client to confirm) |
| **C-2** | High | Filters and sort are built but hidden (0 × 0) on phone and desktop | `live-dom-check.json` → `filters` | Visible chip row: Makeup kits · Lips · Eyes · Cheeks · Bath & body · Pouch, plus price and sort; sticky on scroll |
| **C-3** | High | 8 offer SKUs listed as products (3 on page 1); two "at ₹750" titles priced ₹550; meanwhile the duos, trios and Complete Beauty Kit sit on page 2 | `products.json`; `collections.json` order | Hide offer SKUs and show offers as a bundle block with the computed saving; put real kits on page 1, or load more instead of pages |
| **C-4** | Medium | Stale festive banner (Ganesh Chaturthi, Navratri, "ARE YOU KIDDING SALE") with "FREE GIFTS WORTH ₹599"; desktop LCP + CLS 0.174 source | `collection-desktop.png`; `layout-shifts` | Remove; one live-text offer line (S-1) with reserved height |
| **C-5** | Medium | Cards: truncated names, ops note in a product title, no "what's inside / age" line, baked-in badges on every image | `collections__shop-all.md`; before shot | Card: clean image, full short name, "5 products · 3–12 yrs", rating, price, quick add; title "Personalised Pouch" with the call-back note moved to the product page |
| **C-6** | Medium | No help choosing between 4 look-alike combos (₹1,699–₹1,999) | product pages | Compare table: what's inside × price × rating, from each product's "What's Inside" |
| **C-7** | High | Phone LCP 14.8 s and TBT 4.2 s on the page where parents compare | Lighthouse | S-3 script diet; card images at real sizes (`uses-responsive-images` 1.1 MB) |
| **C-8** | Medium | No trust facts on the page (dispatch, free shipping, exchange rule) | DOM check | Trust strip under the filters (S-6) |
| **C-9** | Low | No ItemList/CollectionPage/Breadcrumb schema; generic OG | `live-cover-check.json` → `ldTypes` | Add with the rebuild |
| **C-10** | Low | Handle hygiene: `personalized-pouch-copy` = Travel Kit, `…-combo-copy` = the live Kids Makeup Set; a duplicate same-title sold-out SKU | `products.json` | Rename handles with redirects (client's developer) |
| **C-11** | Low | Two wordings of the same claim ("chose safe play" here, "chose gentle care" on home) | content files | One wording, verbatim from the client |
