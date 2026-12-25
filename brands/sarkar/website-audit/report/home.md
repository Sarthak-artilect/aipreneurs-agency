# Audit: Home `/`

Live: https://www.sarkar.store/ · Captured 2026-10-26 · Evidence root: `clients/sarkar/`

| Lighthouse | Perf | A11y | BP | SEO | LCP | TBT | CLS | Weight | Requests |
|---|---|---|---|---|---|---|---|---|---|
| Mobile | **41** | 91 | 93 | 92 | **13.1 s** | 90 ms | **0.945** | 2,089 KiB | 102 |
| Desktop | 75 | 85 | 74 | 92 | 2.8 s | 30 ms | 0.000 | **10,952 KiB** | **976** |

Source: `audit/lighthouse/live-home-mobile.json`, `live-home-desktop.json`.

---

## 1. Purpose
Turn a fan of Bhuvan Bam, or a perfume shopper, into a buyer of one of **four parfums**: Throne, Regal, Noble, Orion. The visitor needs to (a) see the four, (b) understand how they differ, (c) trust it (reviews, shipping, returns), and (d) reach a product or the cart quickly.

**Verdict:** the brand world is strong, but the page makes you scroll through about 94% of its height before a price or an Add to Cart appears.

## 2. Content and voice
| What | Evidence | Verdict |
|---|---|---|
| Mood triplets: "ABSOLUTE. DARK. UNRIVALLED." (Throne), "INFINITE. COLD. AMBITIOUS." (Orion), "SILENT. SHARP. DISCIPLINED." (Noble), "ANCIENT. LIQUID. EMPIRE." (Regal) | `source/content/home.md` | **Keep.** Short, ownable and on-voice |
| Lines "Unisex In Spirit. Absolute In Command." and "Power isn't inherited. It's built." | `home.md`, `home-desktop.png` | **Keep** |
| Scent-family lines differ between pages: Noble is "FRESH · WOODY · AROMATIC" here but tagged "CITRUS" on shop-all; Orion is "FRESH · CITRUS · AROMATIC" here but "FRESH" on shop-all | `home.md` vs `collections__shop-all.md` | Inconsistent taxonomy (H-8) |
| Founder story: only one line plus "KNOW SARKAR" link. The real story is at `/pages/know-sarkar`, signed "- BHUVAN BAM" | `pages__know-sarkar.md`, `missing.md` hand notes | Under-used |
| Copy is duplicated in the DOM (each banner and product name appears twice) | `home.md` text stream, `pages.json` headings | Noise for crawlers and screen readers (H-7) |
| Word count 305 | `pages.json` | Thin, but fine for a visual brand once structure is fixed |

## 3. Visual design
| Element | Evidence | Verdict |
|---|---|---|
| Hero: festive "ताश PARTY READY" (cards and casino) campaign with the 4 chess bottles | `home-desktop.png` top, `home-mobile.png` | Strong image, but the **card-game theme overrides the chess concept** the bottles and duo names are built on (H-6) |
| Scroll sequence: a black king on black, then a **black void** | `home-desktop.png` y≈1,650–9,900 px (≈8,250 px near-black); `home-mobile.png` and `home-mobile-reduced.png` y≈1,380–4,960 px (≈3,580 px) | The static and reduced-motion states are empty. The frames are `sarkar_final_scene#.png` ×600 (H-3) |
| Four full-bleed scent scenes (Throne on rock, Orion at sea, Noble in red smoke, Regal behind fluted glass) | `home-desktop.png` y≈9,900–12,700 | **Best asset on the site. Keep** |
| 3-up product carousel (Throne centred) | `home-desktop.png`, `home-mobile.png` | Clean, but it only shows one product at a time and has no price |
| "Unisex In Spirit" text: white on light grey | `home-desktop.png` y≈14,500 | Fails contrast (H-9) |
| "SHOP THE COLLECTION" grid: dim grey titles on dark cards (desktop) | `home-desktop.png` bottom; LH `color-contrast` flags `.perfume_title`, card link | Low legibility; product names barely readable (H-9) |
| Type: Unbounded throughout, 8 weights | `source/current-tokens.json`, LH network | Fits the brand's tier; far too many weights (S-2) |

**Chess-piece asset use:** the bottles are shown beautifully as objects (studio, rock, sea). The **chess story itself is never told**: there is no board, no "move", and no explanation of why the bottles are pieces. All four bottles share a king silhouette and differ only by colour (`source/contact-sheet.jpg`). The duo names (The King's Move, The Endgame…) don't appear on home at all. That is a large unused narrative.

## 4. UX and conversion
| Check | Evidence | Status |
|---|---|---|
| First price / Add to Cart | Desktop: "SHOP THE COLLECTION" at y≈15,700 of 16,744 px (≈94%). Mobile: y≈9,600 of 11,390 (≈84%) | Fail (H-4) |
| Header | "Buy Now" pill + cart + hamburger; menu holds Shop All, Festive Gifting, 4 parfums, Know Sarkar, Account, Track Order (`navigation.json`) | OK. The 4 parfums are hidden behind the hamburger even on desktop |
| Hero CTA | Mobile has "SHOP NOW"; desktop hero has none visible | Partial |
| Reviews / ratings | Not on home. Product pages carry them (Orion: "4.0 · 967 reviews", `product-desktop.png`) | Missing (H-10) |
| Shipping / returns | Not on home. Policy says dispatch "within 24-36 working hours", delivery "within 5–7 working days" (`pages__shipping-policy.md`); no refunds, replacement or gift code for damaged items within 48 h (`pages__refund-policy.md`) | Missing (H-10) |
| Payment | GoKwik checkout loaded (LH third-party `gokwik.co`); no payment or COD messaging on page | Not surfaced |
| Mobile | Same structure stacked; void and late products as above | Fail |
| Festive urgency | Campaign hero only; no date or offer stated | Weak |

## 5. Technical SEO
| Item | Value (`source/pages.json`) | Verdict |
|---|---|---|
| Title | "Official Store - Sarkar Perfume By Bhuvan Bam" (45 chars) | OK; could add "Unisex Parfum" |
| Meta | "Welcome to the official store of SARKAR Perfume by Bhuvan Bam. Shop premium luxury fragrance collections…" | Generic opener ("Welcome to"); rewrite (H-12) |
| H1 | **none** (`h1: []`); first heading is h2 "SHOP THE COLLECTION" | Fail (H-5) |
| Headings | "Fragrances", "Company", "Policy", "Contact Us" each twice; cart-drawer h2s ("Your cart is empty") in the outline | Noisy (H-7) |
| Canonical | `https://www.sarkar.store/` | OK |
| OG image | `http://www.sarkar.store/cdn/shop/files/New_Mobile_…png` (**http**, and the same image on every non-product page per `pages.csv`) | H-12 |
| Structured data | `["unknown"]`; no Organization / WebSite | H-13 |
| Alt text | 22 of 45 images missing alt; LCP image alt="image loading"; `product360-image` has empty `src` and no alt | H-11 |
| Internal links | 18 internal links; all 4 parfums and the gift sets linked | OK |

## 6. Performance
| Metric | Mobile | Desktop | Lighthouse audit ID |
|---|---|---|---|
| LCP | 13.1 s. Element: `taash_homepage_mobile.webp` with `fetchpriority="high"`. Phases: TTFB 645 ms · load delay 3,651 · load 692 · **render delay 8,072 ms** | 2.8 s | `largest-contentful-paint-element` |
| CLS | **0.945**, single shift from `div.slideshow.banner…#Slider-template--28952571838743__slideshow_Wmrjbe` | 0 | `layout-shifts` |
| Render-blocking | 870 ms est. savings | 400 ms | `render-blocking-resources` |
| Unused JS | 128 KiB | **1,423 KiB** | `unused-javascript` |
| Images | 16 req / 396 KiB | **622 req / 5,548 KiB**, 600 of them `sarkar_final_scene#.png` | `network-requests` |
| Fonts | 11 files / 905 KiB | same | `network-requests` |
| Third-party | GTM 354 KiB, GoKwik 155 KiB | GTM 1,870 KiB, GoKwik 527 KiB, azurefd.net 305 KiB, Facebook 222 KiB | `third-party-summary` |
| Console | `"serviceworker" must be a dictionary in your web app manifest` ×5 | inspector issues | `errors-in-console` |
| TBT | 90 ms (good) | 30 ms | `total-blocking-time` |

The 8 s render delay with a high-priority image means the image arrives in time but is held back. The likely causes are render-blocking CSS/JS (37 stylesheets on desktop) and a slideshow that only shows itself after JS initialises. That same late initialisation is what produces the 0.945 shift.

---

## 7. Issues — home

| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| H-1 | **Critical** | Mobile LCP 13.1 s; render delay 8,072 ms | `live-home-mobile.json` → `largest-contentful-paint-element`, `render-blocking-resources` | Render the hero `<img>` server-side, visible without JS (no slideshow wrapper for a single slide). Inline the critical CSS and defer slick/swiper CSS and JS. Target under 2.5 s |
| H-2 | **Critical** | CLS 0.945 from the hero slideshow | `layout-shifts` → `#Slider-template--…slideshow_Wmrjbe`; `unsized-images` | Set `width`/`height` or `aspect-ratio` on the slideshow container and images; reserve the height before JS runs |
| H-3 | High | A 600-frame PNG scroll sequence leaves a 3,580 px (mobile) and 8,250 px (desktop) black void when static or in reduced motion, and costs 600 image requests on desktop | `home-desktop.png`, `home-mobile-reduced.png`; LH desktop `network-requests` (622 images, 5,548 KiB) | Replace with one short muted MP4/WebM (or ≤60 WebP frames) inside a section no taller than 200vh. Show a designed poster frame for `prefers-reduced-motion` |
| H-4 | High | No price or Add to Cart until ≈94% (desktop) / ≈84% (mobile) of the page | `home-desktop.png`, `home-mobile.png` | Put a "The Four" row (4 bottles, name, mood line, price, ATC) directly under the hero; move the scroll film below it |
| H-5 | High | No H1 | `pages.json` `h1: []` | One H1, e.g. "SARKAR — unisex parfum by Bhuvan Bam" (wording to be approved by the client) |
| H-6 | Medium | The chess concept isn't told. The campaign hero is a card game ("ताश"), and the duo chess names are absent from home | `home-desktop.png`, `collections__shop-all.md`, `contact-sheet.jpg` | Make chess the spine of the page: the board as layout, each parfum as a piece, duos as "moves". Run festive campaigns as a strip, not the identity |
| H-7 | Medium | Duplicated copy and headings in the DOM (banners ×2, product names ×2, footer h2 ×2, cart h2s) | `home.md`, `pages.json` headings | Render one DOM per breakpoint (CSS only); demote footer and cart titles from h2 |
| H-8 | Medium | Scent-family labels conflict across pages (Noble FRESH·WOODY·AROMATIC vs CITRUS) | `home.md` vs `collections__shop-all.md`; Noble notes "Lemon, Eucalyptus, Bergamot / Pepper, Cardamom, Confiner / Musk, Cedarwood, Patchouli" (`products__noble.md`) | One family label per parfum, approved by the client, used everywhere |
| H-9 | Medium | Contrast failures: section h2, product card link, `.perfume_title`; white-on-grey "Unisex In Spirit" | LH desktop `color-contrast`; `home-desktop.png` | Text at least 4.5:1; drop the grey-on-grey product cards |
| H-10 | Medium | No trust layer on home: reviews, shipping time, damage cover and checkout are all absent | Compare `pages__shipping-policy.md`, `pages__refund-policy.md`, `product-desktop.png` (4.0 · 967 reviews) | Add a slim strip with verbatim facts: "Dispatch in 24–36 working hours", "Delivery in 5–7 working days", damage cover, review count per parfum |
| H-11 | Low | 22/45 images lack alt; the LCP alt is "image loading"; the 360 image has empty src | `pages.json`, LH `image-alt` | Descriptive alt ("Throne parfum, black king chess-piece bottle"); remove the empty `product360` image |
| H-12 | Low | Generic meta ("Welcome to…"); OG image on `http://` and identical sitewide | `pages.json`, `pages.csv` | Rewrite the meta around the four parfums and 25% oil; serve OG over https; one OG image per page type |
| H-13 | Low | No Organization / WebSite schema | `pages.json` `structured_data: ["unknown"]` | Add Organization (logo, sameAs: Instagram, YouTube, X, Facebook) and WebSite JSON-LD |
| H-14 | Low | Product cards render "Add To Cart" and "Sold out" together in the DOM | `pages.json` ctas "Add To Cart Sold out" | Render only the state that applies |

## 8. Sitewide issues (found on every page)

| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| S-1 | High | 6 Google tag IDs load: `GTM-P7HX9QZL`, `G-5SPDDTSS77`, `G-HDL0RS6TNG`, `G-VXBT2BZSCR`, `GT-WF6WH4C8`, `AW-17884597589`. GTM transfers 1,870 KiB on desktop home | LH desktop `network-requests`, `third-party-summary` | Keep one GTM container and one GA4 property, and load ads/pixel tags through it. Three GA4 IDs risk counting every visit three times |
| S-2 | High | 11 font files (905 KiB): 8 self-hosted Unbounded weights plus Shopify `unbounded_n4`/`n6` duplicates plus a Google font | LH `network-requests` (Font) | Two weights (or one variable font), Latin subset, `font-display: swap`; remove duplicates |
| S-3 | High | Three different support numbers, and the WhatsApp link has no country code: footer `https://wa.me/9217175575`; refund policy "+91-92171 75575"; product legal "+91 92177 55755" | `navigation.json`, `pages__refund-policy.md`, `products__orion.md` | Client to confirm the numbers. wa.me needs the full international format (`wa.me/91…`) |
| S-4 | Medium | Concentration is described two ways: "Eau de Parfum" (shop-all copy, know-sarkar meta, FAQ "Are all Sarkar fragrances Eau de Parfum? Yes") vs "parfum at 25% oil concentration" (product FAQs, know-sarkar body) | `collections__shop-all.md`, `pages.csv`, `products__orion.md`, `pages__know-sarkar.md` | Client to confirm one term; use it everywhere |
| S-5 | Medium | Typos on live: "Stella Indusstries" (legal block), Noble heart note "Confiner", handle `7-ml-tester-nobel`, `pack-of-2-nobel-nobel` | `products__orion.md`, `products__noble.md`, `products.json` | Flag to the client; correct only on their confirmation |
| S-6 | Low | Manifest error on every page: `"serviceworker" must be a dictionary` | LH `errors-in-console` | Fix or remove the `serviceworker` key in the web manifest (app-injected) |
| S-7 | Low | `/pages/payment-pricing-terms` H1 reads "Cancellation policy"; `/pages/terms-conditions` H1 reads "Terms of Service" | `pages.json` | Match each H1 to its page |
