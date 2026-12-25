# Home — audit (live `shop.recodestudios.com/`)

Evidence: `source/pages.json` (home record), `source/content/home.md`, `source/navigation.json`, `audit/before/home-desktop.png`, `home-mobile.png`, `audit/lighthouse/live-home-{mobile,desktop}.report.json`.
Issues marked **(sitewide)** live in the shared header, footer or theme and hit every page.

## Purpose
Tell a first-time visitor in five seconds what Recode is (affordable Indian colour cosmetics with playful shade names), then route them to lips / eyes / face or a bestseller. Today the page reads as a discount catalogue: promo strip, skincare banner, 14 category tiles, then product rails.

## Content and voice
| What | Verdict | Evidence |
|---|---|---|
| Brand promise | Missing. No H1, no line saying who Recode is. "Affordable Luxury" and "Recode your glam game" exist only on About. | `pages.json` home `h1: []`; `content/pages__about-us.md` |
| Section titles | Generic retail ("Top Categories This Month", "DAILY ESSENTIALS", "Hot This Week", "All things beauty"). Mixed case. | `content/home.md` headings |
| Personality | The shade names (Red Flag Energy, Pink Era Activated, weekday shades, Pixel Party) are the most "Recode" thing in the catalogue and never appear on home. | `products.json` options |
| Hero | Rotating promo banners with text baked into the image ("Slide into your glow", "What's on the glow Menu?"); skincare, not lips. | `home-desktop.png` top, `home-mobile.png` top |
| "Why shop with Recode" | Says free shipping above ₹500; header bar says above ₹999; shipping policy says ₹499 prepaid / ₹1000 all. | `content/home.md`; `content/pages__shipping-policy.md`; `home-desktop.png` |
| Dead timer | "Shop Bestsellers — Ends in 00 00 00 00". | `content/home.md` |

## Visual design
- Colour system is noisy: pink-washed tiles, mint "Quick Add" pills, red sale prices, purple stars, black nav, magenta app banner. No single brand colour leads; the red wordmark is the only red that means "Recode". (`home-desktop.png`, `source/current-tokens.json`)
- Category tiles: 14 identical pink rounded squares; products are small on a busy marble pink. (`home-desktop.png` 0–1,900 px)
- Product cards are honest and readable (photo on white, discount badge, stars, price, MRP) but heavy: 4 lines of meta + "(Inclusive of all taxes)" on every card.
- A large empty white band (~400 px) sits under the category grid on desktop and mobile (a section that did not render). (`home-desktop.png` ~2,000 px; `home-mobile.png` ~2,500 px)
- Below "Hot This Week" most sections render washed-out/blank in the capture (reveal-on-scroll that never fired). Lower half of the page is effectively invisible to a fast scroller and to screenshot/crawl tools. (`home-desktop.png` 6,800 px onward)
- Tier fit: mid-market mass beauty. The look sits below SUGAR/Swiss Beauty on polish; nothing feels "affordable luxury".

## UX and conversion
| Area | Finding | Evidence |
|---|---|---|
| Header nav | 33 header links incl. 10 investor/corporate links (Board of Directors, DRHP, Annual Report, Composition of the Committee...). "Shop" points to Eye Makeup. "Recode" prefix on 11 of 14 collection labels. "Recode Eyes" and "Shop" go to the same URL. | `navigation.json` |
| Overlays at load | Up to 6 floating layers on first view: app-download bar, Rewards tab, AI chat bubble + popover, Google store-quality badge, WhatsApp button, age gate ("Confirm your age"). On mobile the chat popover covers the review badges. | `home-mobile.png` 0–800 px; headings "Confirm your age" in `pages.json` |
| Marquees | Two scrolling text bars: offer bar and a fraud warning ("Please be careful of fraudulent calls, SMSes and WhatsApp"). The fraud warning above the fold signals risk before value. | `home-desktop.png` |
| Trust | Strong assets exist: "6422 reviews · Verified by Judge.me" plus medals; "Featured on" Business Insider, Shark Tank India, CNBC Awaaz, Financial Express, ETRetail. Both are under-used (medals small; press row at the very bottom, rendered faint). | `home-desktop.png` top + ~11,000 px |
| Path to cart | Quick Add on cards is good. "Select options" vs "Quick Add" mixed on same rail. Combos (exfoliator) lead the first product rail; lips appear only as one tile. | `home-desktop.png` |
| Mobile | Category grid is 7 rows of 2 big tiles (~2,000 px) before the first product. Rails scroll sideways with cards cut at the edge (fine). | `home-mobile.png` |

## Technical SEO
| Check | Status | Evidence |
|---|---|---|
| Title | "Buy Beauty, Skincare & Cosmetics Products Online - Recode Studios" — generic, no lips/colour/India angle. | `pages.json` |
| Meta description | In source HTML ("renowned online store... ☛ ...best price in India"), but Lighthouse sees none after render: an app is likely removing/replacing it. | Lighthouse `meta-description` fail (both forms) |
| OG image | Same 2021 file on 73 of 109 pages (`F49FB30A-...jpg?v=1627396348`), served over `http://`. | `pages.json` og_image |
| H1 | None on home (39 of 109 pages have no H1). | `pages.json` |
| Headings | Age-gate modal text ("Come back when you're older") is an H2 on every page; product names as H3 by the dozen; Lighthouse `heading-order` fails. | `pages.json` headings |
| Alt text | 29 of 95 images missing alt on home; hero slides alt "Slide 1"; all 2,237 catalogue images have no alt in product data. | `pages.json`; Lighthouse `image-alt` (desktop); `products.json` |
| Structured data | None on home: no Organization, WebSite/SearchAction. Sitewide only Product (12) and Article (20). | `pages.json` structured_data |
| Links | `crawlable-anchors` fails; "Investors" and "Terms & conditions" are `href="#"`. | Lighthouse; `navigation.json` |
| Viewport | `user-scalable=no` / max-scale < 5 blocks pinch zoom. | Lighthouse `meta-viewport` |

## Performance (Lighthouse 12.8.2, home)
| Metric | Mobile | Desktop |
|---|---|---|
| Score | **11** | 48 |
| LCP | **7.5 s** (TTFB 1.6 s, load 4.6 s) | 2.0 s |
| TBT | **5,070 ms** | 170 ms |
| CLS | 0.32 | **0.57** |
| Time to interactive | **66 s** | 19.9 s |
| Weight / requests | 8.9 MB / 475 | 9.1 MB |
| JS | 4.8 MB script, 1.4 MB unused | 2.0 MB unused |
| DOM | 6,654 nodes | 7,115 |

- LCP image is the hero slide with `loading="lazy"` — the one image that must load first is told to wait. (`largest-contentful-paint-element`)
- 36 third-party vendors, 300 of 475 requests, ~7 MB. Worst main-thread cost: Cashfree 965 ms, Shopflo 726 ms, GTM 576 ms (960 KB), Clarity 407 ms, helpcenterapp 235 ms, Facebook 196 ms; plus aitrillion, qikify, snapmint, minmaxify, bikinfo, Judge.me. (`third-party-summary`)
- CLS: desktop 0.50 of 0.57 comes from the fraud-warning marquee alone; mobile from the category grid (0.18) and Judge.me medals (0.16); a "You're in queue — high demand" overlay also shifts. (`layout-shifts`)
- 14 console errors: Shopflo timeout, 401, four 404s, duplicate `sticky-header` custom element, `globo.swatch.css` served as HTML. (`errors-in-console`)

## Issues
| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| H-1 | Critical | Mobile is unusable on mid phones: perf 11, TBT 5 s, interactive at 66 s. (sitewide) | LH mobile | Audit the 36 apps; keep checkout, reviews, analytics (one), payments. Defer the rest until interaction. Target < 15 vendors. |
| H-2 | Critical | Hero LCP image is lazy-loaded. | `largest-contentful-paint-element` | First slide `loading="eager"` + `fetchpriority="high"`, preload; one static hero, not a carousel. |
| H-3 | High | Desktop CLS 0.57, mostly the fraud marquee. (sitewide) | `layout-shifts` | Reserve its height, or move the fraud notice to footer/contact + order emails. |
| H-4 | High | No brand promise / H1; visitor can't tell what Recode is or why it's different. | `pages.json` h1 [] | H1 + one-line promise using their own words ("Affordable Luxury", "Recode your glam game") over a lips-led hero. |
| H-5 | High | Header has 33 links, 10 corporate; "Shop" goes to Eye Makeup. (sitewide) | `navigation.json` | 5 shop tabs (Lips, Eyes, Face, Skin & Body, Combos) + Bestsellers; drop "Recode" prefix; move Investors to footer. |
| H-6 | High | Four different free-shipping thresholds (₹500 / ₹499 prepaid / ₹999 / ₹1000). (sitewide) | `content/home.md`; `pages__shipping-policy.md`; header bar | Client confirms one rule; show it once in the header and on PDP. |
| H-7 | High | Six overlays at first view on mobile; chat covers trust badges. (sitewide) | `home-mobile.png` | Max one floating element (WhatsApp or chat); age gate only if legally needed; app bar dismissible and later. |
| H-8 | Medium | Lower half renders blank until scroll-reveal fires; a dead "00 00 00 00" timer. | `home-desktop.png`; `content/home.md` | Content visible by default, reveal as enhancement; remove timer unless a real end date exists. |
| H-9 | Medium | Real trust under-used: 6,422 Judge.me reviews and Shark Tank India / CNBC / Business Insider press sit small or at the bottom. | `home-desktop.png` | Proof strip right under hero: review count (live widget) + press logos. |
| H-10 | Medium | Text baked into banner images (unreadable to SEO, blurry on phones). | `home-desktop.png`; brief | Live text over clean product/model imagery. |
| H-11 | Medium | Generic title; meta description lost after render; one 2021 OG image everywhere. (sitewide) | `pages.json`; LH `meta-description` | Lip/colour-led title; find the app stripping meta; per-template OG image over https. |
| H-12 | Medium | No Organization / WebSite schema; `href="#"` links; no H1 on 39 pages. (sitewide) | `pages.json`; LH `crawlable-anchors` | Add Organization (logo, sameAs, contact 1800 419 4959) + WebSite SearchAction; real hrefs. |
| H-13 | Medium | Age-gate H2s on every page; heading order broken. (sitewide) | `pages.json` headings | Gate text as `div`/dialog title, not H2. |
| H-14 | Low | Pinch zoom disabled; contrast fails; iframes without titles. (sitewide) | LH `meta-viewport`, `color-contrast`, `frame-title` | Remove `user-scalable=no`; fix contrast on pink tiles and mint buttons. |
| H-15 | Low | 14 console errors incl. a CSS file served as HTML. | `errors-in-console` | Remove dead Globo swatch asset and duplicate `sticky-header` script. |
