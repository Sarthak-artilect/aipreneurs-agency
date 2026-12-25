# PM pass brief: PureFlow, 2026-11-26

> Written by `revamp-pm` (mode plan) for the builder; the senior (`revamp-growth-lead`) chose option A for screen 2. Plan: `SELL-PLAN.md` (pm-check PASS; page length is a guide only). Owner's words: their existing page is more conversion-friendly; in ours, where we show the products, the pictures do not come.
>
> **Why the pictures "do not come" (found in the code):** the range-rail cards carry `data-reveal` inside a horizontal snap rail. `base.css:127` keeps each card at opacity 0 until the observer sees it; a card off to the right is not seen until it is swiped in, then it fades over 900 ms plus up to 450 ms of stagger. The images are also `loading=lazy`, and `preloadNear` only looks 800 px up and down, not sideways. The finder was made words-only on purpose after a critic note; the approved direction (DESIGN-DIRECTION §5, home row 3) asks for packshots there.

**Product: no change.** Every gate passes (price at 492 px, Add to bag at 733 px, not covered, sticky "Add to bag · ₹749", 0 held).
**Collection: no change.** Every gate passes (first product 0.6, 6 products in 3 screens, stretch 0.5). Leave its `shopBar()` as it is.

## HOME (`clients/pureflow/preview/src/pages/home.js` and the home sections)

**Goal.** A visitor reaches a product with a picture and can add it: hero still selling at 0.2 screens; at least 6 different products with pictures inside 3 screens; nothing held; something to buy on every screen (the sticky buy bar counts).

**Sections, top to bottom** (`id · move · target screens · what changes`):
1. `hero-wide-open` · **unpin** · 1.0 (today 2.0)
   - Height: phone 200 svh and desktop 240 vh become the frame-0 height (≤ 844 px at 390 × 844, ≤ 100 vh on desktop). No sticky stage.
   - Cut the scroll-driven parting: walls moving ±100 %, wall text fading, pouch growing, CTA docking into the chip. Cut the `.wo__chip` element and its hand-over code.
   - Keep the 1.2 s timed opening exactly as it is.
   - As the hero scrolls away (trigger `.wo`, start `top top`, end `bottom top`, scrub .25 phone / .3 desktop, **no pin**), FLOW widens (`wdth` 62 → 125) and air lines 2–6 draw. On a phone FLOW stays behind the pouch and reads "FL[pouch]OW".
   - Walls, H1, sub, proof, CTA, finder link and the policy readouts never move or fade. Reduced motion stays as it is.
2. `finder` · **keep in place, add pictures** · 1.1
   - Each of the four tiles gets its packshot at the top: `cardData(handle).img.small`, with width and height, the card's alt text, on its own `card--${surface}` background, object-fit contain. **Not lazy and no reveal** (they sit in the first two screens).
   - Pro strips tile top-left (senior). Every tile with more than one pack shows its per-strip line, e.g. "from ₹749 · ₹36.66 a strip at 90", computed from the listed prices in `source/`. The Pro tile's "+" opens the pack sheet with a per-strip price on every pack.
   - Layout: 2 × 2 under 768 px, 4 across from 768 px.
   - Every word stays: eyebrow, "Which one is yours?", the four quiz answers, "What is your age?", "→ name", price, reviews, "+", the quiz link. Update the "words only" comment in the code.
3. `range-rail` · **resize: rail → grid, new list** · 1.15
   - `HANDLES = ['pureflow-nasal-strips-classic','deep-sleep-pillow-by-pureflow','deep-sleep-mask-by-pureflow','purple-grid-pillow']`
   - `.range__list` becomes a grid: 2 columns under 768 px, 4 from 768 px. No overflow-x, no snap, no rail arrows.
   - Cards use `storeCard(c, { reveal: false })`. Heading and "Shop all 9 →" stay.
4. `trust-strip` · **move** from under the hero to under the range · 0.3 · nothing else changes.
5. `chapter-perform` · keep · 1.25
6. `chapter-breathe` · keep · 1.1
7. `chapter-recover` · keep · 1.6
8. `measured` · **resize** 1.23 → 1.0 · readouts two per row (like the product page's narrowest point) so the card is ≤ 844 px; all five readouts, the limits line, both links and countUp stay.
9. `proof` · **NEW mini buy row** · 0.95 · under the review counts: `<ul class="mcards">${miniCard(cardData('pureflow-nasal-strips'), { track: 'home_proof_add' })}</ul>`; quotes and counts stay.
10. `in-our-words` · **move up**, right after proof · 0.5
11. `capture` · **move up**, right before offers · 0.3
12. `offers` · keep · 1.9
13. `faq` · keep · 1.0
14. `closing` · **button becomes a real add** · 0.75 · the solid button becomes `<button class="btn btn--solid close__btn" type="button" data-add="{handle:'pureflow-nasal-strips', size:'Black / 10 Strips', price:749, qty:1, …same payload as the old hero chip}" data-track="home_closing_add">Add to bag · ₹749</button>`, and under it a text link "Shop Pro Nasal Strips →" to the product page (`home_closing_shop`). The band, the lines, the proof and the policy line stay.

**New `sections` order:** hero, finder, range, trust, perform, breathe, recover, measured, proof, words, capture, offers, faq, closing.

**Sticky bar** (in `mount()`): replace `shopBar('home')` with the product page's bar markup (`sbar sbar--pdp`): small text "Pro strips · Black · 10 strips"; one solid button "Add to bag · ₹749" with the chip's `data-add`, `data-track="home_bar_add_to_bag"`; no "Find yours" in the bar. Call `mountBar(bar, app.querySelector('.wo__cta'), { quiet: '.offer__btn.btn--solid, .close__btn' })`.

**Events:** add `home_bar_add_to_bag`, `home_proof_add` and `home_closing_add` to `design/MEASUREMENT.md`; retire `home_hero_add`.

**Acceptance** (`node engine/tools/sell-probe.js pureflow home`, phone 390 × 844, the plan's gates):
1. First product ≤ 1.2 screens (today 0.2).
2. ≥ 6 different products in the first 3 screens (live 6, today 1, about 8 expected).
3. Longest stretch with nothing to buy ≤ 1 screen (today 2.5, in two places).
4. Scroll held before the products = 0 and in all = 0 (today 0.5 and 1).
5. Pictures: 0 still blank at 1.5 s; late share ≤ 0.25 (0 expected).
6. Headline and a button readable ≤ 1.5 s.
7. `stickyBuyBar` true, and the bar reads "Add to bag · ₹749".
8. Sizes at 390 px: hero ≤ 844 px · top of the first finder row ≤ 1,055 px · top of the first range row ≤ 2,025 px · measured ≤ 844 px · proof ≤ 802 px · in-our-words + capture ≤ 675 px · FAQ with every answer closed ≤ 844 px.
9. No product card inside a horizontal scroller anywhere on home.
10. `sell-compare.js pureflow`: no "behind live" line on home except page length.
11. `motion-parity.js pureflow home` PASS; CRO ≥ 17/20 with every ★ item met; facts pass.
12. **Look at the finder and range pictures yourself** in the 390 px snap: every packshot visible on first arrival (the probe once passed while the owner saw blank cards).

**Do not touch:** concept, palette, type, tokens; the hero's 1.2 s opening, the chapter bands (§4.2), the flow line (§4.3); any copy except the new labels (bar, closing button, closing text link, per-strip lines); the content of perform, breathe, recover, offers, faq, in-our-words and capture; `shopBar()` in `lib/shell.js`; collection and product pages and their sections; gate numbers; no new facts.

**Open for the owner:** the one-tap adds use the 10-pack (₹749); he may prefer the 30-pack (₹1,399, ₹46.63 a strip) as the default.
