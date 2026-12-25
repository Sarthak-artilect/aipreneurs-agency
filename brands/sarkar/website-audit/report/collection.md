# Audit: Collection `/collections/shop-all`

Live: https://www.sarkar.store/collections/shop-all · Captured 2026-10-26 · Evidence root: `clients/sarkar/`

| Lighthouse | Perf | A11y | BP | SEO | LCP | TBT | CLS | Weight | Requests |
|---|---|---|---|---|---|---|---|---|---|
| Mobile | 74 | 93 | 93 | 100 | **5.8 s** | 40 ms | 0.001 | 2,155 KiB | 118 |
| Desktop | 79 | 89 | 74 | 100 | 2.0 s | 10 ms | 0 | 5,798 KiB | 404 |

Source: `audit/lighthouse/live-collection-mobile.json`, `live-collection-desktop.json`.

---

## 1. Purpose
Help a visitor pick **one of four parfums**, or a duo or gift set, and add it to the cart without opening every product. They need to compare scent, price and format at a glance.

**Verdict:** a clean, honest 12-card grid with real prices. But it is ordered back to front (gift sets first, the four core parfums last), has no way to compare scents, and sits on top of a hidden catalogue of 65 combination SKUs that confuses pricing.

## 2. Content and voice
| What | Evidence | Verdict |
|---|---|---|
| 12 products: 2 gift sets, Legacy Set, 5 named duos, 4 parfums | `collections__shop-all.md`, `collection-desktop.png` | Right curation (matches the hand-note "real catalogue") |
| Duo names are chess moves: The King's Move, The Endgame, The Upper Hand, The Absolute Shift, The Clean Slate | `collections__shop-all.md` | **Keep.** The best naming on the site, but it is never explained |
| Badges: "MADE TO GIFT", "GENTLEMAN'S CODE", "LUXE DEAL", "BESTSELLER" | `collection-desktop.png` | "GENTLEMAN'S CODE" on The King's Move contradicts "Unisex In Spirit"; "MADE TO GIFT" on a duo duplicates the gift-set badge (C-4) |
| Card chips: "UNISEX PARFUM LAYERING DUO" / "DUO UNISEX PARFUM" / "PARFUM UNISEX LAYERING DUO" | `collections__shop-all.md` | The same idea is ordered three ways (C-4) |
| Noble chip "CITRUS"; SEO copy says Noble is "eucalyptus, leather, pepper, and cedarwood" | `collections__shop-all.md`; Noble's notes list no leather (`products__noble.md`) | Copy conflicts with the product page (C-6) |
| ~800-word SEO block behind "READ MORE": "Perfume by Bhuvan Bam", "Bhuvan Bam Fragrance collection", "premium" ×10+ | `collections__shop-all.md` | Keyword-stuffed and off-voice next to "ABSOLUTE. DARK. UNRIVALLED." (C-6) |

## 3. Visual design
| Element | Evidence | Verdict |
|---|---|---|
| Grid: 4-up desktop, 2-up mobile; white cards, studio bottle shots, consistent crop | `collection-desktop.png`, `collection-mobile.png` | Clean and readable. **Keep the photography** |
| Hero: "ताश PARTY READY" banner (desktop capture shows it washed out, probably mid-fade) | `collection-desktop.png` top | Campaign art, not a collection header; no H1 text |
| Chess bottles on cards | Duos show two kings side by side; colour carries identity (Throne black, Noble burgundy, Regal amber, Orion blue) | The colour code works; it isn't labelled anywhere as a system |
| Bottom lifestyle image (stacked plinths with fallen pieces) | `collection-desktop.png` lower half | A strong chess image ("the game"), used as filler above "READ MORE" |
| Chip text size | LH mobile `font-size`: "36.17% legible text" | Too small on phones (C-7) |

## 4. UX and conversion
| Check | Evidence | Status |
|---|---|---|
| Order | Gift sets → Legacy → duos → **4 parfums last** | Fail (C-3) |
| Filters / sort | None | Fail for comparison; acceptable for 12 items only if the order is fixed (C-3) |
| Scent guidance | Chips only (LEATHER / CITRUS / OUD / FRESH); no notes, no wear time | Weak |
| Quick add | "Add To Cart" on every card | Good. **Keep** |
| Ratings on cards | None, although product pages carry reviews (Orion "4.0 · 967 reviews", `product-desktop.png`) | Missing (C-11) |
| Price clarity | Sale and strikethrough MRP shown; "Incl. of all taxes" | Good, but see the price conflicts (C-2) |
| Bundle builder | `/pages/pack-of-2` "Build Your Bundle… Savings update as your bundle grows" exists but isn't linked from this page | Hidden (C-1) |
| Mobile | 2-up grid with full-width ATC per card | OK |

### Catalogue sprawl: 65 combination SKUs

| Fact | Evidence |
|---|---|
| 81 products in `products.json`; 65 are `pack-of-N` combinations of the same 4 parfums (2/3/4-packs, every permutation) | `products.json`, `missing.md` |
| All 65 are tagged `hideProduct`, so they **don't appear in shop-all** | `products.json` tags |
| They are still public pages (HTTP 200) with Product schema and indexable titles | `pages.json` → `/products/pack-of-4`, `-5`, `-6`, `-7` |
| Handles don't match titles: `pack-of-4` = "Pack of 2 (Noble & Orion)", `pack-of-8` = "Pack of 2 (Orion & Regal)", `pack-of-3-noble-noble-regal-1` = "Pack of 3 ( Noble & Regal & Regal)" | `products.json` |
| One shared group photo each, which often **doesn't show what's in the pack** (e.g. `pack-of-4-throne-throne-throne-throne` shows mixed colours; `pack-of-2-throne-throne` shows burgundy + blue) | `source/contact-sheet.jpg` |
| 65 have little or no description | `missing.md` |

**Impact on shopping:** low on this grid, because the combinations are hidden. **Impact on trust, SEO and operations:** high. The same pair is sold at two prices (C-2), 65 thin pages with mismatched images can be indexed, and the product admin is 80% noise. The bundle builder page already does this job and should replace them.

## 5. Technical SEO
| Item | Value (`source/pages.json`) | Verdict |
|---|---|---|
| Title | "Buy Premium Perfume Online at Best Price - Sarkar" | Generic, and identical to the empty `/collections/buy-now-performance` (C-9) |
| Meta | "…Long-lasting fragrances starting at just 1,499…" | **Wrong.** Noble and Regal are ₹1,399 (C-2) |
| H1 | **none**; h2 "SHOP THE COLLECTION" | Fail (C-5) |
| Headings | Every card title appears twice as h3 | Duplicate (C-10) |
| Canonical | self | OK |
| OG image | `http://…New_Mobile_…png` (sitewide default) | See H-12 |
| Structured data | CollectionPage, BreadcrumbList | OK; add an ItemList |
| Alt text | 4 of 28 images missing alt | Minor (C-10) |
| Sibling collections | `perfume-for-men`, `perfumes-for-women`, `perfume-for-unisex` (7 items each, likely the same 7); `buy-now-performance` (0); `frontpage` "Home page"; `legacy-all` "LEGACY ALL" | Thin/duplicate collections (C-9) |
| FAQ block | 5 Q&As in body; no FAQPage schema | Opportunity |

## 6. Performance
| Metric | Mobile | Desktop | Lighthouse audit ID |
|---|---|---|---|
| LCP | 5.8 s. Element `new_thin_shop_all_mobile.webp` (4641×2000, **`fetchpriority="auto"`**). Phases: load delay 2,237 ms, render delay 2,247 ms | 2.0 s (`…desktop.webp` 5760×2800) | `largest-contentful-paint-element` |
| CLS | 0.001 | 0 | OK |
| Unused JS | 128 KiB | 1,313 KiB | `unused-javascript` |
| Third-party | GTM 356 KiB, GoKwik 155 KiB | GTM 1,695 KiB, GoKwik 527 KiB, Facebook 222 KiB | `third-party-summary` |
| Contrast | strikethrough `s.price-item--regular` | same | `color-contrast` |
| Console | manifest `serviceworker` error | — | `errors-in-console` |

---

## 7. Issues — collection

| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| C-1 | High | 65 hidden `pack-of-N` combination SKUs: public, indexable, mismatched handles and images, no copy | `products.json`, `contact-sheet.jpg`, `pages.json` (`/products/pack-of-4..7` = 200 + Product schema) | Remove them from the Online Store sales channel (or `noindex` plus a 301 to the bundle builder). Sell combinations through one **Build Your Set** builder (the `/pages/pack-of-2` concept) using Shopify Bundles. Keep the 5 named duos as curated "moves" |
| C-2 | High | The same pair is sold at two prices; compare-at prices are inconsistent; the meta "from 1,499" is wrong | See table below; `collections__shop-all.md`; `pages.json` meta | Client to set one price per pair. Fix the compare-at values. Fix the meta to "from ₹1,399" (or the confirmed figure) |
| C-3 | High | The four core parfums are listed last; no filter or sort; no scent comparison | `collection-desktop.png`, `collection-mobile.png` | Order: **The Four** (with the notes line and verbatim wear time) → **The Moves** (duos) → **Sets/Gifts**. Add family chips (Leather / Oud / Fresh / Woody, client-approved) as filters |
| C-4 | Medium | Badges and chips are inconsistent and off-positioning ("GENTLEMAN'S CODE" on a unisex duo; three chip orders) | `collection-desktop.png`, `collections__shop-all.md` | One badge vocabulary (e.g. BESTSELLER, NEW, GIFT); fixed chip order: family · format · size |
| C-5 | High | No H1 | `pages.json` `h1: []` | H1 "Shop all SARKAR parfums" (client wording) |
| C-6 | Medium | Generic keyword-stuffed SEO block; Noble listed with "leather", which isn't in its notes | `collections__shop-all.md` vs `products__noble.md` | Rewrite in brand voice (≈200 words), use the verbatim notes, and keep the FAQ with FAQPage schema |
| C-7 | Medium | Mobile text too small (36.17% legible); low-contrast strikethrough prices | LH mobile `font-size`, `color-contrast` | Chips at least 11 px; strikethrough at least 4.5:1 |
| C-8 | Medium | Mobile LCP 5.8 s: the hero is a 4641 px-wide banner with `fetchpriority="auto"` | LH `largest-contentful-paint-element` | Serve it at the displayed width with `fetchpriority="high"`, or replace the campaign banner with a text H1 header so the product image becomes the LCP |
| C-9 | Low | Thin/duplicate collections: men/women/unisex (same 7), `buy-now-performance` (empty, same title as shop-all), `frontpage`, `legacy-all` | `crawl-summary.json`, `pages.json` | Unisex brand: merge into shop-all with 301s; `noindex` the empty and utility collections |
| C-10 | Low | Card titles duplicated as h3; 4 images missing alt | `pages.json` | One heading per card; alt on all images |
| C-11 | Medium | No ratings on cards | `product-desktop.png` shows "4.0 · 967 reviews" on Orion; hand notes give real distributions for all 4 | Show the verbatim average and count from Judge.me on each parfum card (no rounding up, no hidden 1-stars) |

### C-2 evidence: one pair, two prices

| Pair | Named duo (visible) | Hidden combo SKU | Duo compare-at | Sum of single MRPs |
|---|---|---|---|---|
| Noble + Orion | The Clean Slate **₹2,199** | `pack-of-4` **₹2,399** | ₹2,998 | ₹2,998 |
| Noble + Regal | The Endgame **₹2,199** | `pack-of-7` **₹2,399** | ₹2,998 | ₹2,998 |
| Throne + Orion | The Absolute Shift **₹2,999** | `pack-of-5` **₹3,399** | ₹3,998 | ₹4,098 |
| Throne + Regal | The King's Move **₹2,999** | `pack-of-2-regal-throne` **₹3,399** | ₹3,998 | ₹4,098 |
| Throne + Noble | The Upper Hand **₹2,999** | `pack-of-6` **₹3,399** | **₹3,889** | ₹4,098 |

Single MRPs: Throne ₹2,599, Noble/Regal/Orion ₹1,499 (`collections__shop-all.md`). Prices from `products.json` variants. Single-scent packs follow yet another logic: Orion ×3 costs ₹3,499 against 3 × ₹1,499. The client needs to confirm the intended pricing.
