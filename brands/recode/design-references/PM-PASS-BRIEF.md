# PM pass brief: Recode Studios, 2026-11-26

> Written by `revamp-pm` (mode plan) for the builder. Plan: `SELL-PLAN.md` (pm-check PASS, 41 ✓). One gate tightened: home `firstProductMaxScreens` 1.45 (make-up, playbook §9). Do collection first, then home: both change `service-band`, so make that change once.

## Brief 1 · Collection (`clients/recode/preview/src/pages/collection.js`)

**Goal:** the longest stretch with nothing to buy must be 1.0 screen or less. Today it is 2.5 (screens 6.5 to 9); the live site has 0.5. The first screen stays as it is.

| # | Section id | Action | Target screens | What changes |
|---|---|---|---|---|
| 0 | header (shell) | keep | 0.12 | — |
| 1 | collection-shelf · head | keep | 0.26 | — |
| 2 | collection-shelf · grid rows 1–3, with the Velvet Vibes feature after row 2 | keep | 2.31 | — |
| 3 | **shade-help** | **move + resize** | **≤ 0.65 (550 px)** | Take it out of its slot after the shelf in `pages/collection.js`. Render it as an `<li>` band inside the shelf grid after card 6, the same way `weekBand()` is placed. Hide it while a filter is on, as the feature tiles do. "Show N" fires `shelf:filter` (no reload) and then scrolls to the top of the grid. Change the lede to "Pick one and the shelf shows only that." |
| 4 | collection-shelf · grid rows 4–8 (The Week band, True Stay feature) | keep | 3.68 | — |
| 5 | collection-shelf · end ("23 / 23") | keep | 0.15 | — |
| 6 | recently-viewed | keep | 0 on a first visit | — |
| 7 | **service-band** | **resize** | **≤ 0.85 (717 px)** | The four cells stay word for word, each policy link stays one 44 px tap away, and the closing CTA stays. One way to fit: the three short cells in two columns, Returns full width. Home uses the same section, so do this change once. |

**Acceptance** (sell-probe collection): longest stretch with nothing to buy ≤ 1.0 (today 2.5) · first product ≤ 0.8 (today 0.6) · cards in the first 3 screens ≥ 6 (today 9) · pinned scroll 0 · pictures still blank at 1.5 s: 0; late ≤ 25 % · headline readable by 1.5 s · end ribbon + service band ≤ 1.0 screen · sell-compare: no gate where the new page is behind live · motion-parity PASS, mobile Lighthouse ≥ 85, CRO ≥ 17/20.

**Do not touch:** the shelf head, chips, ribbon, cards, card order, feature tiles, The Week band, any copy except that one lede, tokens, header, tab bar, footer.

## Brief 2 · Home (`clients/recode/preview/src/pages/home.js`)

| Measure | Today | Target |
|---|---|---|
| Pinned scroll | 3 screens | 0 |
| Products in the first 3 screens | 1 | ≥ 8 |
| 4th product | 7.2 screens | ≤ 3 |
| Buy button in screen 1 | none | yes |
| Longest stretch with nothing to buy | — | ≤ 1.0 |
| First product | — | ≤ 1.45 |

New section order: `[hero, best, proof, findUs, moods, doors, trueStay, band, glitterPixel, service]`

| # | Section id | Action | Target screens | What changes |
|---|---|---|---|---|
| 0 | header (shell) | keep | 0.12 | — |
| 1 | **hero-swipes** | **unpin + resize** | **0.78, hero bottom ≤ 760 px** | Remove the tall wrapper (`html.hero-motion .hero { height: calc(…) }`), the sticky stage and the ScrollTrigger scrub and snap, on phones and on desktop. The resting frame is today's finished frame (the reduced-motion layout), without `min-height: 100svh` on phones. The Seven Swipes becomes a timed play, once on load: Sunday draws in 700 ms as today, then Monday to Saturday in turn, all done by 2.0 s. The 7 dots and "Add Sunday · ₹299" are visible and tappable from first paint and never hidden for the animation. Tapping a dot redraws that day's stroke and runs `setDay`. "Add [day] · ₹299" takes the ghost style, so screen 1 has one solid button. Cut "Skip the week ↓". The sticky bar stays. |
| 2 | **bestsellers** | **move (row 5 → 2) + resize** | **2.2** | On phones, a 2-column grid of 8 shared cards in the collection grid's pattern; desktop keeps the rail. Order: `recode-silky-matte-12-50-ml-1-25ml-x-10` (₹674, 657 reviews, NEW), Clay Matte ×10, `recode-lip-liner-smacker` (₹299, 21 reviews, NEW), then the five current cards in their current order. |
| 3 | proof-strip | move (row 2 → 3) | 0.41 | — |
| 4 | find-us | move (row 9 → 4) | 0.35 | — |
| 5 | moods | keep | 1.12 | chapter label only |
| 6 | **shop-doors** | **move (row 3 → 6) + resize** | **≤ 0.9 (760 px)** | The same 6 doors with their counts, with shorter picture boxes |
| 7 | true-stay | keep | 1.09 | chapter label only |
| 8 | brand-band | move (now before glitter-pixel) | 0.71 | — |
| 9 | glitter-pixel | move (now after brand-band) | 0.86 | — |
| 10 | **service-band** | **resize** | **≤ 0.85 (717 px)** | the same change as on the collection |

Renumber the chapter labels in the new order: 02 Bestsellers, 03 The Moods, 04 Shop by category, 05 True Stay, 06 Affordable Luxury, 07 Glitter & Pixel. After this change no home section uses ScrollTrigger, so you may stop loading it.

**Acceptance, sell-probe home:** pinned 0 in all and before the products (today 3 and 3) · first product ≤ 1.45 · products in the first 3 screens ≥ 8 (9 expected; today 1) · 4th product ≤ 2.0 (gate 3) · longest stretch with nothing to buy ≤ 1.0 · pictures still blank at 1.5 s: 0; late ≤ 25 % · headline and button by 1.5 s · first-screen buy button "Add Sunday · ₹299".

**Acceptance, positions at 390 × 844:** hero bottom ≤ 760 px · first grid card top ≤ 1,000 px · top of the 4th card row ≤ 2,300 px · exactly 1 solid button in screen 1 · shop-doors ≤ 760 px; service-band ≤ 717 px; proof-strip + find-us ≤ 675 px.

**Acceptance, motion and speed:** the opening finishes by 2.0 s, nothing moves at rest, CLS ≤ 0.1 · reduced motion shows the finished frame · motion-parity PASS, mobile Lighthouse ≥ 85, home JS ≤ 85 KB gz · critic ≥ 32/40, CRO ≥ 17/20, facts pass · sell-compare: no gate behind live · page length reported, not gated (about 12 with the footer; today 14.8).

**Do not touch:** the concept, palette, type and tokens. The H1, the CTA wording and every section's copy (only "Skip the week ↓" and the chapter numbers change). The card component. The content and motion of moods, true-stay, glitter-pixel, brand-band, proof-strip and find-us. Header, tab bar, sticky bar, bag drawer, footer. Desktop layouts, apart from unpinning the hero.

## Product: no change
Passes every gate: price at 433 px, "Add to bag · ₹299" at 639 px and not covered, 0 pinned, all pictures painted. The `?variant=` link already preselects the shade, so ad links can point straight at a shade. Owner question: which lipstick the ads show.
