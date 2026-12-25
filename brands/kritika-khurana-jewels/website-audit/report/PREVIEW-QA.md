# Preview QA: Kritika Khurana Jewels concept

| | |
|---|---|
| Date | 2026-11-11 |
| Build | `main` @ 3923683 + the uncommitted fixes below (not committed, not deployed) |
| Pages | Home `/`, Collection `/collections/luna/`, Product `/products/medusa/` |
| How | Code review of `preview/src`, then Playwright (system Chrome) on the local `vite preview` build: overflow sweep at 360 / 390 / 768 / 1024 / 1440, console and network errors, link check, scripted clicks (filters, sky toggle, accordions, gallery, zoom, sticky bar, menu, hotspots, cross-eclipse), click-through hit tests, keyboard tab walks, reduced-motion pass. Lighthouse 13.6.0 |

## Scorecard

| Severity | Found | Fixed | Not fixed |
|---|---|---|---|
| High | 1 | 1 | 0 |
| Medium | 3 | 3 | 0 |
| Low | 7 | 5 | 2 |
| **Total** | **11** | **9** | **2** |

## Findings

| ID | Sev | Page / section | File:line | What was wrong | Fixed? |
|---|---|---|---|---|---|
| QA-01 | High | Home / Solaris + Luna chapters (≥ 768 px) | `sections/sky-chapter/section.css:78` | "Enter Solaris →" and "Enter Luna →" could never be clicked. The card grid's transparent box sits over the sticky head (negative margin, `z-index: 1`), so every click hit the `<ul>`. "Enter Luna" is the only path from the chapter to the built Luna page | **Yes.** Grid box `pointer-events: none`, its `<li>` cards `auto`. Hit test now reaches the button at every scroll point where no card is drawn over it |
| QA-02 | Medium | Home / hero → manifesto | `sections/manifesto/section.css:4` | Once scrolled ~200 px, the manifesto's transparent top (pulled up over the hero with a negative margin) covered "Shop Solaris" / "Shop Luna". Buttons visible, taps dead (390 and 1440) | **Yes.** Section `pointer-events: none`, `.manifesto__inner` `auto`. Hit test clear at every scroll step |
| QA-03 | Medium | Luna / "Cross into Solaris" → Home | `src/main.js:57-70` | The crossing lands on `/#chapter-solaris`, but the page renders its sections after load, so the browser's hash jump missed and the visitor landed at the top of the hero (scrollY 0). On desktop, Lenis also clamped any jump to 0 (it measured the empty page) | **Yes.** `jumpToHash()` after mount; `lenis.resize()` before `scrollTo`. Lands on the Solaris chapter: 390 → y 1358, 1440 → y 1583. Wheel scroll still works after |
| QA-04 | Medium | Product / sticky add-to-bag (phones) | `sections/sticky-atc/section.js:37` | At 390×844 the bar slid in over the main "Add to bag" row (button at y 756–812 counted as hidden by a 90 px margin). Two Add buttons stacked, the main one and the quantity buttons half covered; keyboard focus on them was hidden | **Yes.** Bar shows only when no part of the main button is on screen. Now: hidden at load, shown at y 900, hidden over the footer |
| QA-05 | Low | All pages / sky toggle | `src/main.js:38` | After choosing Luna and reloading (or opening the PDP), the page was dark but `<meta name="theme-color">` stayed cream, so the phone's browser bar did not match | **Yes.** Boot syncs theme-color to the restored sky (`#07080c` after reload, verified) |
| QA-06 | Low | Product (desktop) / breadcrumb | `styles/base.css:10` | Tabbing scrolled the "Home" / "Solaris" crumbs under the fixed nav pill (focus hidden) | **Yes.** `scroll-padding-top: 96px` on `html` |
| QA-07 | Low | Product (phones) / "Wear it with" | `sections/sticky-atc/section.css:16` | Keyboard focus near the bottom edge landed under the sticky bar ("All of Solaris →") | **Yes.** `scroll-padding-bottom: 88px` while the bar exists (< 900 px) |
| QA-08 | Low | Product (phones) / gallery rail | `sections/product-main/section.js:185` | Tabbing through the photo rail left each focused photo ~75% off screen (snap held the previous slide) | **Yes.** Focus moves the rail to that slide. Each focused photo now at x 16 |
| QA-09 | Low | Collection / filter chips | `sections/collection-grid/section.css:31` | Chip counts failed contrast (2.82:1, `opacity: .6`) | **Yes.** `opacity: .85`; Lighthouse a11y on collection 96 → 100 |
| QA-10 | Low | All pages / footer | `sections/footer/section.css:32` | "· 5 open questions" in gold small text failed contrast (2.56:1) | **Yes.** Uses `--ink`; product a11y 96 → 100 |
| QA-11 | Low | Luna → Home crossing | n/a (browser) | Chrome sometimes logs "Transition was aborted because of invalid state. ViewTransition opt-in disabled" after the cross-eclipse navigation (seen every time after using the filters first). No visual effect: the page loads in the right place | **No.** A `pageswap` / `pagereveal` promise guard did not silence it, so it is not a rejection our code can catch. Reverted the attempt |

## Checked and working (no change)

| Area | Result |
|---|---|
| JS errors | 0 console errors or page errors on all 3 pages at 360 / 390 / 768 / 1024 / 1440 (apart from QA-11) |
| Overflow | No horizontal overflow, no element past the viewport at any of the 5 widths |
| Images / 404s | 0 failed requests, 0 broken images |
| Links | 3 built routes resolve; 40 unbuilt store links show the "not part of the preview" toast; 6 live policy pages return 200; Instagram, `mailto:`, `tel:` correct |
| Filters vs `products.json` | Chip counts match source: All 22, Necklaces 7, Rings 4, Earrings 8, Bangles 3, Under ₹2,000 6, ₹2,000–₹3,499 11, ₹3,500 & up 5. Type + price combine (AND), price chips toggle off, empty state ("Rings + ₹3,500 & up" → 0) and "Show all 22" reset work, keyboard (Enter) works, no card stays invisible after filtering |
| Facts | Prices, counts (Solaris 14, Luna 22, categories 17 / 10 / 4 / 5), Medusa ₹4,350 / Earring / One size, policy and Founder's Note sentences spot-checked verbatim against `source/` |
| Sky toggle | Eclipse plays, choice persists for the session (sessionStorage) and across reloads; Luna page stays locked with a toast; hero flips sol → luna past 55% and back |
| PDP | 5 accordions open / close by click and keyboard, rapid triple-click settles closed; zoom opens, arrows step photos, Escape closes and returns focus; qty + add updates the bag count |
| Nav | Mobile menu opens with focus on the first link, Escape closes and returns focus, scroll lock released |
| Reduced motion | All 3 pages: no content left hidden after a full scroll, no errors |
| Safari CSS | `backdrop-filter` and `mask-image` carry `-webkit-` prefixes; `:has`, `color-mix`, `svh`, `overflow: clip` need Safari 16+ (not tested on a real Safari) |

## Remaining known gaps (not fixed, by choice)

| Gap | Why not fixed here |
|---|---|
| **Mobile performance 68–91 (target ≥ 85).** Every photo is one 1333×2000 WebP (150–415 KiB) with a `sizes` attribute but no `srcset`; home mobile pulls 58 images / 5.6 MB | A performance build task (generate 480 / 800 / 1333 w variants and add `srcset` in `lib/card.js`, `lib/data.js` and the sections), not a bug fix. Lighthouse estimates 1.7–4.7 MB saved per page |
| Gold text on cream fails contrast (2.56:1): hero "*La La Land*", "Shop the *look*", promise numbers. Keeps home a11y at 96 | Owner-approved visual. Needs a design call (a darker gold for text only) |
| Phone chapter rails (home) keep a focused card partly off screen when tabbing, as the PDP gallery did (QA-08) | Visible enough to pass "not hidden"; same fix could be shared later |
| Kinetic wordmarks animate `font-variation-settings` weight 400 → 900 every scroll frame, but Instrument Serif is a static 400 font, so nothing changes visually | Dead work left from the Bodoni version; harmless, remove when convenient |
| Mobile nav sheet does not trap focus (Tab can leave it while open) | Escape and close work; low impact |
| Vercel still serves the pre-fix build | No deploy asked for |

## Files changed

`src/main.js`, `src/styles/base.css`, `src/sections/sky-chapter/section.css`, `src/sections/manifesto/section.css`, `src/sections/sticky-atc/section.js`, `src/sections/sticky-atc/section.css`, `src/sections/product-main/section.js`, `src/sections/collection-grid/section.css`, `src/sections/footer/section.css` (all under `clients/kritika-khurana-jewels/preview/`). No approved visual changed; the two contrast fixes touch only small count labels.

## Lighthouse

Full table and notes: `audit/lighthouse/preview-summary.md`. Local = after fixes; Vercel = deployed build before fixes.

| Page | Form | Run | Perf | A11y | Best pr. | SEO* | LCP | CLS | TBT | Bytes |
|---|---|---|---|---|---|---|---|---|---|---|
| Home | mobile | Local | 74 | 96 | 100 | 58 | 9.8 s | 0 | 70 ms | 5,767 KiB |
| | | Vercel | 68 | 96 | 100 | 63 | 6.6 s | 0 | 130 ms | 5,768 KiB |
| Home | desktop | Local | 93 | 96 | 100 | 58 | 1.7 s | 0.007 | 0 ms | 3,585 KiB |
| | | Vercel | 97 | 96 | 100 | 63 | 1.2 s | 0.007 | 0 ms | 3,587 KiB |
| Collection | mobile | Local | 75 | 100 | 100 | 58 | 10.6 s | 0.002 | 40 ms | 4,447 KiB |
| | | Vercel | 91 | 96 | 100 | 63 | 3.4 s | 0.002 | 30 ms | 4,448 KiB |
| Collection | desktop | Local | 99 | 100 | 100 | 58 | 1.0 s | 0.015 | 0 ms | 5,262 KiB |
| | | Vercel | 99 | 96 | 100 | 63 | 1.0 s | 0.015 | 0 ms | 5,263 KiB |
| Product | mobile | Local | 75 | 100 | 100 | 58 | 9.2 s | 0 | 10 ms | 2,342 KiB |
| | | Vercel | 80 | 96 | 100 | 63 | 4.8 s | 0 | 20 ms | 2,342 KiB |
| Product | desktop | Local | 92 | 100 | 100 | 58 | 1.8 s | 0 | 0 ms | 2,342 KiB |
| | | Vercel | 94 | 96 | 100 | 63 | 1.6 s | 0 | 0 ms | 2,342 KiB |

\* SEO is low by design (`noindex`; locally no robots.txt). Local mobile LCP is inflated by `vite preview` (HTTP/1.1, no CDN); Vercel is the realistic figure.

## Deck shots (after fixes)

`audit/after/new-{home,collection,product}-{phone,desktop}.jpg`: first viewport, 390×844 @2x and 1440×900, JPEG quality 80.
