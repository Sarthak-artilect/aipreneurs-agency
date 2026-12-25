# PM pass brief: MidNight Angels by PC, 2026-11-26

> Written by `revamp-pm` (mode plan) for the builder. Owner instruction, exact words: **"fix hero mainly, else is fine"**. Plan: `SELL-PLAN.md`.

## HOME (the only page that changes)

**Goal:** get products into the first screens. Sell-probe numbers, now → target:

| Gate | Now | Target | Expected |
|---|---|---|---|
| First product, screens down | 2.3 | ≤ 1.7 | about 1.2 (about 0.3 if the probe reads the hero chip) |
| Products in the first 3 screens | 2 | ≥ 8 | 9 |
| 4th different product, screens down | 3.6 | ≤ 3.0 | about 1.2 |

**Scope:** the hero and one new section directly under it.

| # | Section id | Action | Screens | What changes |
|---|---|---|---|---|
| 0 | header (shell) | keep | 0.1 | Nothing |
| 1 | `home-getup` | resize · unpin · relabel | 0.8 (≤ 760 px) | **Height:** hero bottom edge ≤ 760 px (today about 790). In order: (a) bottom padding one spacing step down; (b) tighter gap between the CTA and the secondary link; (c) only if still over, stage 344 → no less than 320 px (then keep `FLAT_SIZES` and the `index.html` preload in step). **Keep:** the H1, proof line, CTA "Shop women's PJs · 77", the secondary link, the dots and the chip. **Chip label:** its visible words say Add to bag (for example "Pretty Gangsta · ₹1,799 · Add to bag" or "+ Add · Pretty Gangsta · ₹1,799"); the set name is never cut; the same pattern for BE HOT and Sardines when the dots switch. **Desktop (768 px and up):** remove the ScrollTrigger `pin: true` / `end: '+=120%'`; use the phone pattern: the payoff plays once by itself after the opening, plays on tap both ways, and follows scroll only while the stage crosses the screen. **Phone and reduced motion:** no change. |
| 2 | **NEW `home-bestsellers`** | NEW | 0.6 (≈ 760 → ≤ 1,270 px) | **Build from** `railHtml` (`lib/home-rail.js`) and `storeCard` (`lib/card.js`) with **reveal off**, so off-screen cards are visible and count. **Heading:** H2 "Best sellers" + link "All 10 →" to `/collections/best-sellers-women-nightwear` (honest unbuilt link). **Exactly 8 cards, in order:** `butterfly-nightwear`, `black-velvet-butterfly-nightwear`, `navy-blue-butterfly-velvet-nightwear-women`, `teal-velvet-pyjama-set`, `black-frill-velvet-nightwear`, `mehroon-lace-velvet-nightwear`, `mehroon-frill-velvet-nightwear`, `butterfly-satin-nightwear` (flat-lay only, last). **End tile:** "All 10 best sellers". **Tracking:** `home_card_add` on cards, `home_bestsellers_all` on the link and end tile. **Header comment:** Shopify port `snippets/product-rail.liquid`, collection setting `best-sellers-women-nightwear`. **Wiring:** one import + one array entry right after `getup` in `pages/home.js`. |
| 3–13 | `home-trust` · `home-portals` · `home-sleep` · `home-slay` · `home-studio` · `home-match` · `home-offers` · `home-founders` · `home-faq` · `home-capture` · `home-closing` | keep | 0.18 · 0.57 · 1.0 · 1.33 · 0.75 · 1.08 · 0.45 · 1.03 · 0.52 · 0.45 · 0.55 | Nothing. They only move down by the rail's height. |
| — | `home-bar` (fixed), footer | keep | — | Nothing (the bar waits on the senior's answer). |

**Acceptance (390 × 844 unless stated):**
- AC1 sell-probe: first product ≤ 1.7 screens.
- AC2 sell-probe: products in the first 3 screens ≥ 8.
- AC3 sell-probe: 4th product ≤ 3.0.
- AC4 sell-probe: 0 pinned in all and before the products; headline and button ≤ 1.5 s; 0 pictures never painted; late share ≤ 0.25.
- AC5 sell-probe: the only ✗ allowed is the stretch around screens 6.5–9 (offers → closing). The trust + tiles gap stays ≤ 1.0.
- AC6 cro-probe / snap: hero bottom ≤ 760 px; rail H2 top < 844 px; first two card photos start ≤ 810 px; first-screen buy = the chip, top ≤ 450 px, not covered.
- AC7 at 1440 px: 0 px held scroll in the hero; the payoff plays once by itself. `motion-parity.js` home PASS with the same payoff frame on both widths.
- AC8: 8 cards + end tile; every card shows a price and the 44 px "+" quick add. `assertUniquePhotos` passes. No console error.
- AC9 Lighthouse mobile home ≥ 90 (was 95); CLS ≤ 0.1; the LCP element is still the flat-lay.
- AC10 `git diff --stat` lists only `sections/home-getup/*`, `sections/home-bestsellers/*`, `pages/home.js`, and `index.html` only if the stage height changed.

**Do not touch:** every other home section, `home-bar`, the header and the footer; `lib/card.js`, `lib/home-rail.js`, `lib/curation.js` (use, don't edit) and the style tokens; the Sleep to Slay concept, palette and type; the H1 copy, proof line, CTA wording and secondary-link wording; the collection and product pages entirely.

## Pages that do not change
- **Product:** passes every gate (price at 406 px, Add to bag at 562 px, buy bar with the price, 0 pinned, headline 0.6 s). Owner: fine.
- **Collection:** passes every gate (first product at 0.8, 14 in the first 3 screens, no empty stretch, 0 pinned). Owner: fine.

## Addendum: the senior's answer (revamp-growth-lead), the second change on home

The 2.5-screen stretch with nothing to buy (offers → founders → FAQ → capture → closing, screens 6 to 8.5) is fixed through the page shell, not the sections:

- **`home-bar`** keeps "Shop women's PJs · 77" while the product rails are on screen. **When `home-offers` comes into view**, it becomes the hero set's quick add: **"Pretty Gangsta · Add to bag · ₹1,799"**, which opens the size sheet and then the bag (the same flow as the hero chip). It stays up to the footer, **over the closing band too** (today it hides there).
- Hide the bar while any input has focus (the `home-capture` email field and the phone keyboard).
- It must not cover the closing band's two buttons (leave room for the bar under them).
- No section changes; no gate is loosened.

**Acceptance:** sell-probe home: longest stretch with nothing to buy ≤ 1.0 screen (the screens from offers to the footer show amber, "buy bar only"); cro-probe: the capture field and both closing buttons `covered: false`; the bar's add pushes a dataLayer event (`home_bar_add`).
