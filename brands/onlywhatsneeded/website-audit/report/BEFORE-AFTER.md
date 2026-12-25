# Only What's Needed: before / after

Live site `onlywhatsneeded.in` vs the concept preview "Front of Pack": V2 first (current), then V1. Issue IDs come from `home.md`, `collection.md`, `product.md` and `SUMMARY.md` in this folder.

## V2 (2026-11-05): after the owner's 5/10

V1 scored 32/40 on all three pages but the owner rated it **5/10** and named The Whole Truth as the bar. The three V1 audits (`V1-VISUAL-AUDIT.md`, `V1-CRO-AUDIT.md`, `../../research/twt-teardown.md`) agreed: *the proof story lands; the store does not.* V2 (`../../design/V2-PLAN.md`) kept the Front of Pack concept and rebuilt the buying path, the scale and the cards.

### Scorecard

| Page | Rubric /40 (bar 34) | CRO /20 (bar 17) | Facts | Phone motion parity | Lighthouse mobile perf / a11y | Status |
|---|---|---|---|---|---|---|
| Product | 32 → **33** (feel 3) | 14.5 → **18** | pass | 0.57 FAIL → **PASS 1.21** | 97 → **97 / 100** | owner accepted at 33 |
| Shop All | 32 → **33** (feel 5; mobile 3: phone filter-landing bug) | 14.5 → **19** | pass | 0.62 → **PASS 1.37** | 91 → **95 / 100** | owner accepted at 33 |
| Home | 32 → **35** | 14 → **20** | pass | 1.44 → **PASS 1.30** | 90 → **96 / 100** | passed the bar |

Lighthouse detail (live vs V1 vs V2, mobile and desktop): `../lighthouse/v2-summary.md`. Parity detail: `../motion-parity/SUMMARY.md`.

### The problems the owner saw: live → V1 → V2

Positions are measured at 390 × 844 (phone) on the V2 build; V1 positions are from the CRO audit.

| Problem | Live | V1 | V2 |
|---|---|---|---|
| **Buying path, product (phone)** | Layout squeezed sideways; price and Order Now clipped | Price at 849 px, Order Now at 1,417 px (screen 844) | Price at 541 px; Add to bag + Buy now start at 793 px; size chips with ₹/kg and a quantity stepper in between; split sticky bar once the buy box leaves |
| **Buying path, home** | Sliders; no help choosing | No "Shop all" or "which protein" until 13.5k px | Hero "Order Now · ₹3,899" at 679 px; trust strip 1,271 px; first store card ~1,460 px; "Which protein is mine?" tiles ~2,100 px; slim "Shop protein" bar on phones after the hero |
| **Buying path, Shop All** | No H1, no filters; inner scroll | First card at ~1,460 px; chips only | First card at 425 px; filter + sort rail (type, flavour, pack size; price, ₹/kg, rating sort); compare table; bundles |
| **Bag** | Live cart | Toast + badge only | Bag drawer with line items, quantity and subtotal (mock) on every add; search over the 14 products |
| **Size and brightness** | Text baked into images | Pouch 634 px wide at 1440 / 335 px at 390; paper + ink hero; H1 92 px | Pouch 820 px wide on a full-height whey-blue panel at 1440, 100 vw (390 px) at 390; H1 128 / 60 px |
| **Draft furniture** | n/a | 34 dashed `[needs client input]` boxes (18 on the Shop All grid), "[Current year]" | **0 placeholders above the footer** on all three pages; the 15 open items sit in one footer list; the small ¹ marks stay (owner decision) |
| **Cards** | Truncated names, stars without counts | 9 objects, mono titles with pipes, no quick add, mixed pouch scales | One store card: 4:5 tile, pouch on one baseline, name + variant line, price, ₹/kg, ★ rating with the verbatim count, "+" quick add, stamp |
| **Moments** | none | Unfold mid-frames as 1 px wireframes; Colour Code docks into 24 px squares; Seven Stamps barely move on a phone | Unfold as large label panels (phone: 110 svh with tile hold); Colour Code chips with the pouch inside; one stamp component (96 × 40, −6°); every page passes the phone parity gate |

Screens (first screen only; full pages in `../preview-shots/`, not committed):

| Page | Live | V1 | V2 phone | V2 desktop |
|---|---|---|---|---|
| Home | [phone](../before/home-mobile.png) | [phone](../after/home-mobile.png) | [390](../after-v2/home-390.png) | [1440](../after-v2/home-1440.png) |
| Shop All | [phone](../before/collection-mobile.png) | [phone](../after/collection-mobile.png) | [390](../after-v2/collection-390.png) | [1440](../after-v2/collection-1440.png) |
| Product | [phone](../before/product-mobile.png) | [phone](../after/product-mobile.png) | [390](../after-v2/product-390.png) | [1440](../after-v2/product-1440.png) |

### Mandatory D2C elements (V2-PLAN §3): V1 → now

Legend: ✅ have · ◐ partial · ✗ missing. `[client]` = waiting on one of the 15 client inputs.

**Home (14)**

| Element | V1 | Now |
|---|---|---|
| Announcement / offer bar | ✅ | ✅ |
| Header: search · account · bag | ◐ | ✅ search, account, bag drawer |
| Hero: product + CTA + proof | ✅ | ✅ "Order Now · ₹3,899", stamp, "Every batch tested" |
| Trust strip near the top | ✗ | ✅ 7 tests · cancel before delivery · 7-day replacement · UPI & cards |
| Bestsellers with price, rating + count, quick add | ✅ | ✅ store cards + "Shop all 14" |
| "Which protein is mine?" | ✗ | ✅ 4 tiles → Shop All filtered |
| Social proof | ◐ | ◐ verbatim counts + "255,036 people voted"; review text and reels `[client]` |
| Bundles / offers | ✗ | ✅ 2 bundle receipts (₹200 / ₹299 less than separate, from listed prices) |
| Founder / story | ✅ | ✅ |
| FAQ / objections | ◐ | ✅ 4 sourced Q&As |
| Email / WhatsApp capture | ✗ | ◐ form + WhatsApp link; consent wording `[client]` |
| App / wallet offer | ✅ | ✅ |
| Sticky CTA on phone | ✗ | ✅ slim "Shop protein" bar |
| Footer: policies, contact, payment | ◐ | ◐ shipping policy and year `[client]` |
| **Count** | 5 ✅ · 4 ◐ · 5 ✗ | **11 ✅ · 3 ◐ · 0 ✗** |

**Shop All (7)**

| Element | V1 | Now |
|---|---|---|
| H1 + count + intro | ✅ | ✅ |
| Filters + sort | ◐ | ✅ type, flavour, pack size; sort by price, ₹/kg, rating |
| Cards (image, name, size, price, ₹/kg, rating + count, quick add) | ◐ | ✅ (combo review counts `[client]`) |
| Bundle offers | ◐ | ✅ savings on the combos |
| Compare table | ✗ | ✅ concentrate / isolate / plant / yeast |
| Trust strip | ◐ | ✅ |
| No empty states; next step | ✅ | ✅ |
| **Count** | 2 ✅ · 4 ◐ · 1 ✗ | **7 ✅ · 0 ◐ · 0 ✗** |

**Product (18)**

| Element | V1 | Now |
|---|---|---|
| Gallery (zoom, video) | ◐ | ✅ pack shot first, zoom, 6 tiles |
| Title · rating + count | ✅ | ✅ "★4.5 · 1,396 reviews · 59K units sold" |
| Price, ₹/kg, offer | ✅ | ✅ in the first phone screen; wallet line |
| Variant picker | ◐ | ✅ never dead-ends; ₹/kg on every size |
| Quantity | ✗ | ✅ stepper |
| Add to bag + Buy now | ◐ | ✅ drawer / toast |
| Delivery / pincode | ✗ | ◐ PIN-code field; ETA, fee, COD `[client]` |
| Offers / wallet | ◐ | ✅ wallet 5 % + "3 monthly payments of ₹1,299" (live PDP line) |
| USP icons | ✅ | ✅ |
| Ingredients + nutrition | ✅ | ✅ (nutrition as text `[client]`) |
| Reviews block | ◐ | ◐ summary + write-review; quotes `[client export]` |
| Q&A / FAQ | ◐ | ✅ 4 sourced + 1 collapsed line |
| Cross-sell / bundles | ✅ | ✅ Pairs with + bundle savings |
| Sticky ATC on phone | ✅ | ✅ split "Add to bag | Buy now" |
| Trust / payment marks | ◐ | ✅ UPI · Cards · EMI |
| Share | ✗ | ✅ Web Share |
| Recently viewed | ✗ | ✅ |
| Breadcrumbs | ✅ | ✅ one line |
| **Count** | 7 ✅ · 7 ◐ · 4 ✗ | **16 ✅ · 2 ◐ · 0 ✗** |

What stays partial is only what needs the client: delivery window / fee / COD, review text and reels, capture consent wording, nutrition as text, footer year and shipping policy.

### Open after V2 (owner-accepted, not hidden)

| Page | Open item |
|---|---|
| Product | Phone Seven Stamps beat reads as a glitch to the critic (feel 3); revisit at owner review |
| Shop All | Phone filter tap from inside the grid lands the first result ~130 px under the sticky rail; sticky bar says "+ 1 kg whey" while Plant is filtered; 0.4 s scroll-to-grid reads as a jump; blank white cards in grid row 2 while revealing at 1440 |
| Home (polish) | Desktop Unfold end frame leaves ~360 px empty blue above the pouch; chapter index bar hides logo and bag after the hero; ch-04 odometer digits bleed while rolling |
| All | Only the 1 kg cocoa whey PDP is built; other product links open a "not part of the preview" note |

---

# V1 (2026-10-27)

**How it was measured:** Lighthouse 12.8.2, run locally on 2026-10-27, simulated throttling (mobile = default Moto G / slow 4G profile). The live site was measured over the internet on its production CDN. **The preview was served by `vite preview` on `localhost` with no CDN**, so network distance is near zero for the preview. Reports: `../lighthouse/live-*.json` and `../lighthouse/preview-*.json`.

## Scores at a glance

| Page | Form | Live perf / LCP / TBT / CLS | Preview perf / LCP / TBT / CLS | A11y live → preview |
|---|---|---|---|---|
| home | mobile | 64 / 10.4 s / 430 ms / 0.006 | **90** / 3.2 s / 100 ms / 0 | 84 → 100 |
| home | desktop | n/a (NO_LCP) | **100** / 0.5 s / 0 ms / 0 | 82 → 100 |
| collection | mobile | 52 / 14.7 s / 560 ms / 0.155 | **91** / 3.3 s / 0 ms / 0 | 93 → 100 |
| collection | desktop | 94 / 1.5 s / 10 ms / 0.078 | **100** / 0.6 s / 0 ms / 0 | 89 → 100 |
| product | mobile | 56 / 9.1 s / 630 ms / 0.009 | **97** / 2.5 s / 0 ms / 0 | 79 → 100 |
| product | desktop | n/a (NO_LCP) | **100** / 0.6 s / 0 ms / 0 | 76 → 100 |

| Category | Live | Preview | Note |
|---|---|---|---|
| Best practices | 96–100 | 96–100 | Home is 96 in the preview |
| SEO | 92–100 | 58 | **By design.** Previews are `noindex` and have no valid robots.txt (audits `is-crawlable`, `robots-txt`), so Lighthouse marks them down. The preview's on-page SEO (H1s, unique titles, alt text, JSON-LD) is better than live; ported to the real domain without `noindex`, it should score like live or higher |

## Honest notes

- **Home and Shop All mobile LCP are still above the 2.5 s target** (3.2 s and 3.3 s). Product mobile is right on it (2.5 s). They are 3 to 4.5 times faster than live, but not yet "good" on Google's scale.
- **Where the gain comes from:**
  1. Prerendered HTML: every section is built at build time, so the hero image and H1 are in the first HTML response (live paints them client-side, which is why desktop returned NO_LCP).
  2. Self-hosted fonts, preloaded hero image with `fetchpriority="high"`, sized WebP.
  3. **No third-party tag scripts.** Live loads GTM, Facebook, Mixpanel and New Relic; the preview loads none. Part of the TBT gap is analytics the real store will add back. Deferring them to idle (audit H-12, P-6) keeps most of the win, but expect some loss.
- **No CDN** on the preview (localhost), so the live comparison flatters the preview on network time. A real CDN usually narrows this the other way for image-heavy pages, but this was not measured.
- Design review (critic, 32/40 pass bar, all fact checks pass): home 27 → 30 → 31 → 32 (one extra owner-approved round), Shop All 28 → 31 → 32, product 30 → 31 → 32.

---

## Home `/`

| | Before (live) | After (preview) |
|---|---|---|
| Phone | [../before/home-mobile.png](../before/home-mobile.png) | [../after/home-mobile.png](../after/home-mobile.png) |
| Phone, reduced motion | [../before/home-mobile-reduced.png](../before/home-mobile-reduced.png) | [../after/home-mobile-reduced.png](../after/home-mobile-reduced.png) |
| Desktop | [../before/home-desktop.png](../before/home-desktop.png) | [../after/home-desktop.png](../after/home-desktop.png) |
| Mobile perf / LCP / TBT / CLS | 64 / 10.4 s / 430 ms / 0.006 | 90 / 3.2 s / 100 ms / 0 |
| Desktop perf / LCP | n/a (NO_LCP) | 100 / 0.5 s |

| ID | Issue (live) | Fixed in the preview by |
|---|---|---|
| H-1 | Hero image lazy-loaded, LCP 10.4 s | Hero pouch `<img>` eager, `fetchpriority="high"`, preloaded |
| H-2 | Desktop NO_LCP (client-painted hero) | Hero prerendered as a real `<img>` in the HTML |
| H-3 | Headline baked into image, no H1 | Live-text H1 "Food meets democracy." |
| H-4 | 7-test proof not on home | Chapter 03 Tested: the 7 tests as text, linked to reports |
| H-5 | No help choosing a protein | Label cards with protein per scoop; chooser on Shop All |
| H-6 | Delivery / cancellation / replacement hidden | Promise band (delivery ETA left as a visible placeholder) |
| H-7 | Mobile CTA covers product, big logo | CTAs at thumb height under the pouch; 36 px logo |
| H-8 | Cards truncate size, stars without counts | Label cards: full name, "★4.5 · 1,396 reviews" verbatim, yeast "no ratings yet" |
| H-9 | Three edge-cut sliders | Chaptered page (01–05) with a sticky index |
| H-10 | No OG image | **Not in the preview** (noindex concept); set at port time |
| H-11 | Zoom disabled, viewport duplicated | One viewport tag, zoom allowed |
| H-12 | ~730 ms third-party blocking | No tags in the preview (see honest notes) |
| H-13 | Page ends on "Learn more" | Closing CTA "Ready to try the protein that has Only What's Needed?" |
| H-15 | Footer contrast and link-name fails | Footer text ≥ 4.5:1, labelled logo link, one Instagram link |
| H-16 | ★3.0 shaker in the protein grid | Shaker moved to "Pairs with" on the PDP and Merch on Shop All |

## Collection: Shop All `/shop/all`

| | Before (live) | After (preview) |
|---|---|---|
| Phone | [../before/collection-mobile.png](../before/collection-mobile.png) | [../after/collection-mobile.png](../after/collection-mobile.png) |
| Phone, reduced motion | [../before/collection-mobile-reduced.png](../before/collection-mobile-reduced.png) | [../after/collection-mobile-reduced.png](../after/collection-mobile-reduced.png) |
| Desktop | [../before/collection-desktop.png](../before/collection-desktop.png) | [../after/collection-desktop.png](../after/collection-desktop.png) |
| Mobile perf / LCP / TBT / CLS | 52 / 14.7 s / 560 ms / 0.155 | 91 / 3.3 s / 0 ms / 0 |
| Desktop perf / LCP / TBT / CLS | 94 / 1.5 s / 10 ms / 0.078 | 100 / 0.6 s / 0 ms / 0 |

| ID | Issue (live) | Fixed in the preview by |
|---|---|---|
| C-1 | First-row images lazy and unsized, LCP 14.7 s | H1 text is the LCP; card images sized, first row eager |
| C-2 | CLS 0.155 (screen container shifts) | Fixed card ratios, no client-built container: CLS 0 |
| C-3 | No H1, no message | H1 "Shop all" + one line + The Colour Code header |
| C-4 | Cards give nothing to compare | Label cards: protein per scoop, size, price, rating verbatim |
| C-5 | 500 g whey and 2 kg packs missing | All 14 handles from the live page data shown |
| C-6 | Inner scroll; footer unreachable | Normal document scroll, footer reachable |
| C-7 | Mobile rail eats 20 % width | Horizontal sticky chip rail |
| C-8 | No filters | Chips with pouch swatches + "Which protein is mine?" |
| C-10 | Generic title and meta | Unique title ("Shop protein powder: whey, isolate, plant, yeast"); OG image at port time |
| C-12 | No `ItemList` JSON-LD | `ItemList` of the 14 live URLs |

## Product `/product/whey-protein-2`

| | Before (live) | After (preview) |
|---|---|---|
| Phone | [../before/product-mobile.png](../before/product-mobile.png) | [../after/product-mobile.png](../after/product-mobile.png) |
| Phone, reduced motion | [../before/product-mobile-reduced.png](../before/product-mobile-reduced.png) | [../after/product-mobile-reduced.png](../after/product-mobile-reduced.png) |
| Desktop | [../before/product-desktop.png](../before/product-desktop.png) | [../after/product-desktop.png](../after/product-desktop.png) |
| Mobile perf / LCP / TBT / CLS | 56 / 9.1 s / 630 ms / 0.009 | 97 / 2.5 s / 0 ms / 0 |
| Desktop perf / LCP | n/a (NO_LCP) | 100 / 0.6 s |

| ID | Issue (live) | Fixed in the preview by |
|---|---|---|
| P-1 | Mobile layout broken (558 px page, buy box clipped) | Gallery stacked above the buy panel below 768 px, no sideways scroll |
| P-2 | Tile 1 is a video; LCP 9.1 s / NO_LCP | Tile 1 = clean 1 kg pack shot, eager + preloaded |
| P-3 | No delivery / returns line near CTA | Cancel + replacement line under Order Now (ETA placeholder) |
| P-4 | Nutrition, scoop, servings, allergens only in images | Nutrition stays a zoomable image; text rows are visible `[needs client input]` placeholders |
| P-5 | Duplicate title / meta with the 500 g page | Unique title "24g Whey Protein Concentrate, Cocoa, 1 kg" |
| P-6 | 1,180 ms third-party blocking | No tags in the preview (see honest notes) |
| P-7 | 7-test proof split and footnote-sized | Seven Stamps: one full-width batch report, every row linked |
| P-8 | App banner inside the buy flow | Removed from the buy panel |
| P-9 | No ₹/kg | ₹/kg on each size (computed from listed prices) |
| P-10 | Reviews are images | Ruled summary "★4.5 · 1,396 reviews" (shared with the 500 g pack, stated); review text placeholder |
| P-11 | 12 infographic tiles | 5 clean tiles; infographics moved into sections |
| P-12 | 130 px sticky bar | One-line 56 px order bar, shown only after Order Now scrolls out |
| P-13 | Gallery tiles without alt | Alt text on every tile |
| P-14 | OG image is the logo | **Not in the preview**; pack shot OG image at port time |
| P-15 | H3 above H2 | Clean heading order |
| P-16 | Breadcrumb at the bottom | Breadcrumb at the top |
| P-17 | No `FAQPage` schema | `FAQPage` JSON-LD (answers from source only) |
| P-18 | Zoom disabled | Zoom allowed |

## Not fixable in a preview (sitewide, client action)

| ID | Issue | Owner |
|---|---|---|
| S-1 | Wrong product metas (unflavoured meta reads "Plant Protein Powder: Coffee"; shaker meta describes whey) | Client / platform SEO config |
| S-3 | No shipping policy page | Client (delivery areas, ETA, charges) |
| S-5 | T&C text is a generic platform template ("Pharmaceutical Drugs", "Online Doctor") | Client + legal |
| C-5 | Two unflavoured whey SKUs: ₹3,499 (`whey-unflavoured-1kg-mix`) vs ₹3,399 (`whey-unflavoured-1kg`, without lecithin) | Client to confirm which is current |
