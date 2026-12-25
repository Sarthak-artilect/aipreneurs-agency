# PureFlow — Design Direction: **Wide Open**

> Status: **approved** by Sarthak, 2026-11-15 (owner decisions below). Every agent building this site reads this file first. It is locked once the owner approves it.

> **Owner decisions (2026-11-15):**
> 1. Concept **A, Wide Open**, as written.
> 2. The full-catalogue page is named **"Breathe · Sleep · Recover"** (not "PureFlow Essentials"). It wins over every "PureFlow Essentials" and ESSENTIALS mention below. On phones the H1 may wrap to two lines; the collection's kinetic band uses the three words stacked, one per line, each widening, inside the same fixed channel height (recheck widths at 390 and 360 px).
> 3. Logo: the real file as a **black tile** on the bright header.
> 4. Hero pouch: **frame out the printed "RELIEF UPTO 10 HOURS" badge** so it is not readable at the end frame. No hold-time claim anywhere on the page.
> Facts come only from `../source/`. Research: `../research/breathing-sleep-aids-references.md`. Conversion spec: `CRO-SPEC.md` (must-have elements and the first phone screen of every page). Owner rules and claims: `OWNER-BRIEF.md`.

## 1. Concept

**Wide Open.** The store is a passage. Every page opens from a narrow cyan channel between two white walls, and the visitor's scroll widens it, the way the strip's spring band lifts the sides of the nose. The opening is the show; the measured numbers are shown honestly and to scale, never inflated by the animation.

The scheme never flips. White walls and a cyan passage are on screen together on every page, all the way down. Nothing goes dark.

### Why it fits this brand, from evidence

| # | Evidence | File |
|---|---|---|
| 1 | **The product does one physical thing: it opens a passage, and the brand measured it.** "Minimum nasal cross-sectional area … baseline 0.64 cm² · after applying PureFlow Pro 0.82 cm²". "the narrowest measured region within the nasal passage". | `source/content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md` |
| 2 | **The opening is engineered force, not magic.** "the strongest strip wasn't automatically the best strip … the highest useful opening force we could achieve while maintaining overnight adhesion and comfort". Materials: "Ultra Strong single spring band", "Soft hypoallergenic non-woven fabric". | same article; `source/content/products__pureflow-nasal-strips.md` |
| 3 | **Two surfaces already exist in the photos.** The Black pack is shot on flat cyan (backdrop sampled #16CDDF–#11C6DF), the Transparent pack on near-white (#F0EEEF). Cyan passage and white walls are the brand's own two backdrops. | `source/assets/web/products/pureflow-nasal-strips-10.webp`, `-14.webp`; `source/contact-sheet.jpg` |
| 4 | **The name is the mechanism: PURE + FLOW**, two words in two colours (white PURE, cyan FLOW sampled #5CE2E7). The display word that opens in the hero is FLOW. | `source/assets/web/brand/logo-1.webp`; `source/current-tokens.json` (`--rf-color-primary: #00D1FF`) |
| 5 | **The pack line gives the chapters: "Perform \| Breathe \| Recover"** (Pro and classic packs), and the uses in their words: "While Sleeping … During Exercise". | `products/pureflow-nasal-strips-1.webp`, `-10.webp`; `content/products__pureflow-nasal-strips.md` ("When to wear?") |
| 6 | **The brand's voice is honest measurement.** "We are publishing the results because we believe customers should be able to see how we evaluate our products, including the methodology and limitations." | test article |
| 7 | **A choosing path exists**: the 5-question quiz with four matched results (Pro, Mouth Tape, Shark Sleep Bundle, Junior). | `content/pages__fix-your-breathing-quiz.md` |

**What "wide open" is not.** It is not a day-to-night flip (KK's "Two Skies"): there is no scheme swap, no dark state, no moon. The mechanism is a space that widens between two walls, and the surfaces stay bright.

### Where the "ahead of the market" feel comes from (research synthesis numbers)

| Pattern | Reference | How it shows up here |
|---|---|---|
| 1 Scroll-driven blocked → open | Flux Theory (fog wiped clear), TruAQ | The hero passage opens from a channel to the full screen as you scroll |
| 3 Proof with its limits in the same frame | Vision by Dandy, Oura | "The narrowest point" on the product page: 0.64 → 0.82 cm² drawn to scale, limits sentence inside the card |
| 5 Kinetic type | Nervana, Lupine | Archivo's width axis: FLOW and the chapter words are set condensed in the narrow channel and widen as it opens. The type itself opens |
| 6 Air made visible | TruAQ, Frequency | Thin SVG air lines draw through the passage as you scroll; still at rest |
| 2 Anatomy on scroll | Nervana (layers) | "Layer by layer": the brand's exploded render, lit layer by layer from one flat image |
| 8 Shoppable story | LAB46 (quick-add chip), Hostage (per-unit picker), Ultrahuman (step-aware bar) | The hero's CTA docks and rides the opening as a quick-add chip; per-strip price on every pack |
| 9 Finder as a first-screen CTA | Lupine | "Find yours in 5 questions" is the hero's second action |
| 10 Comparison | David Protein, Blunt | "The line-up": Pro, classic and Junior strips compared on the collection |

Not taken from the research verdict: pattern 4's Night ↔ Day palette flip (KK repeat, and the owner rejected dark), pattern 7's black-led palette (live site is black; this one is bright), the "12+ Hour Hold" spec chip (banned, conflicts with the FAQ's 8–10 hours).

### Three concepts

Each hero is sketched at 390 × 844 first.

| | **A. Wide Open (picked)** | B. Peel · Place · Breathe | C. Black or Clear |
|---|---|---|---|
| Premise | The site is a passage that the visitor's scroll opens, like the strip opens the nose | The page is a release liner; scroll peels it back to reveal the product, the brand's own 3-step ritual | The two looks of the same strip, loud Black for sport and quiet Transparent for sleep and the office |
| Evidence 1 | 0.64 → 0.82 cm², test article | Junior page "Peel · Place · Breathe", `products__pureflow-junior-nasal-strips.md` | Variants Black and Transparent, `products.json` |
| Evidence 2 | Cyan and white backdrops of the Black and Transparent packs, `products/pureflow-nasal-strips-10.webp`, `-14.webp` | "Remove the backing from the strip. Position the strip across the bridge", `products__pureflow-nasal-strips.md` | Black pack on cyan (`-10`), Transparent pack on white (`-14`) |
| Evidence 3 | PURE/FLOW two-colour wordmark, `brand/logo-1.webp` | Mouth tape "1. Peel Backing Strip", `products__pureflow-mouth-tape.md` | Black strip worn by athletes, `products/pureflow-nasal-strips-16.webp`, `-3.webp` |
| Hero at 390 | Frame 0: white walls hold the H1 (top) and the CTA (bottom); a 180 px cyan channel between them holds the Pro pouch and a condensed FLOW. Scroll: the walls part, the channel grows to the full screen, FLOW widens, air lines draw through, and the CTA docks as a quick-add chip | Frame 0: a white page with the headline; a curled corner bottom-right. Scroll: the corner peels diagonally across the whole screen (shaded curl), revealing cyan and the black strip underneath; at the end the strip "places" across the centre | Frame 0: Black pack on cyan, full screen. Scroll: a vertical wiper sweeps across and the world behind it is the Transparent pack on white |
| Palette | Paper white + wall white + pack cyan + ink | Liner white + adhesive cyan + ink | Cyan + ink vs white + ink |
| Risk | Could read as a curtain reveal if the walls are plain; mitigated by FLOW opening on the width axis, the CTA docking, and air lines | Page-curl is a 2000s web trope and hard to shade well on a phone; any adhesive brand (Hostage Tape) could own it; the idea ends at the hero, no chapter system | A two-state swap: KK's flip mechanism in a new skin, and mostly a photo and colour change. No worn photo of the Transparent strip exists |
| Verdict | **Picked** | Rejected: generic to adhesives, dated effect, no structure beyond the hero. Kept as the 3-step "How it works" copy on the product page | Rejected: a swap, not a transformation, and too close to KK's day/night mechanism. Kept as the colour swatch behaviour on the product page (Black → cyan surface, Transparent → wall surface) |

**Why A.** Only PureFlow has published 0.64 → 0.82 cm² with its limits, so the hinge is the brand's own fact. The mechanism is the product's one physical job. It carries a whole system (passage hero, chapter bands, kinetic width type, to-scale proof, line-up), and it is bright by construction: cyan is the passage surface and white the walls.

## 2. Tokens

Colours were sampled with ffmpeg from the files named (hex of an averaged patch). No Refero system is captured in this repo: `library/references/refero/catalog.json` is empty because Refero's robots.txt blocks our agent. Balance was checked instead against the research references with a similar system: Lupine (one accent, two-tone caps), Oura (two-colour calm) and LAB46 (mono data labels). Contrast was calculated with WCAG 2.1.

```css
:root {
  /* Wide Open palette */
  --paper:     #FFFFFF;  /* page surface */
  --wall:      #F1EFF0;  /* the passage walls. Sampled: backdrop of the Transparent pack, products/pureflow-nasal-strips-14.webp (f0eeef, f1eff0, efefef) */
  --flow:      #15CBDD;  /* the passage. Sampled: backdrop of the Black pack, products/pureflow-nasal-strips-10.webp (16cddf, 14cddc, 15cbdb) so packshots sit seamless on it */
  --flow-logo: #5CE2E7;  /* FLOW in brand/logo-1.webp. Only on ink (11.96:1): focus halo on ink, logo tile, bag count */
  --mist:      #E6F7F9;  /* pale flow tint: secondary surfaces, footer, trust strip */
  --ink:       #0B1418;  /* text, primary buttons. The pouch's charcoal (sampled #242424) deepened */
  --ink-2:     #3D4B51;  /* secondary text on paper, wall or mist only (9.04:1). Never on flow (4.26:1) */
  --tide:      #00707D;  /* links, small cyan-family text, selected outlines on paper (5.81:1) and mist (5.27:1) */
  --lab:       #DCD8E3;  /* only behind the exploded render products/pureflow-nasal-strips-19.webp (sampled d8d4e1) */

  /* type: Google Fonts only */
  --display: "Archivo", "Arial Narrow", sans-serif; /* variable wdth 62–125, wght 100–900. The live site already loads Archivo (current-tokens.json); the width axis is the concept: type that opens */
  --body:    "Figtree", system-ui, sans-serif;     /* open, round, readable at 14–16 px; not Inter */
  --mono:    "Martian Mono", ui-monospace, monospace; /* readouts: prices per strip, cm², review counts, policy facts. Lab-instrument feel */

  /* motion */
  --ease-out:  cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --ease-lift: cubic-bezier(.33, 0, .15, 1);   /* the spring band: quick start, long settle, no overshoot */
  --t-fast: 200ms; --t-base: 500ms; --t-slow: 900ms;
}
```

**Contrast rules (calculated):** ink on paper 18.6 · ink on flow 8.8 · ink on mist 16.9 · tide on paper 5.8 · **white on flow 2.1: never** · **flow on paper 2.1: never as text**, only as a surface or a 3 px+ line · ink-2 on flow 4.3: never. On cyan, all text is ink.

**Map onto the starter (`preview/src/styles/tokens.css`):** `--bg: var(--paper)` · `--ink: var(--ink)` · `--metal: var(--flow)` (the signature surface) · `--haze: var(--mist)` · `--accent-line: var(--tide)` · `--focus: var(--ink)` (2 px ring, 2 px offset; on ink surfaces the ring is `--flow-logo`).

**Type rules.**
- H1/H2: Archivo wght 800, wdth 100, sentence case, ink.
- Kinetic words (FLOW in the hero; PERFORM, BREATHE, RECOVER on the chapter bands; ESSENTIALS on the collection): Archivo wght 900, uppercase, `font-variation-settings: "wdth"` driven 62 → 125 by scroll, always ink on flow.
- Body is Figtree, 16 px, with a 14 px floor everywhere (owner rule). Mono readouts are 14 px or larger.
- Product names are shown exactly as `products.json` has them (uppercase in the data).

Google Fonts URL for the page `<head>`:
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Figtree:wght@400..700&family=Martian+Mono:wdth,wght@75..112.5,400..600&display=swap`
Self-host the woff2 files with `preload` for Archivo (see `LEARNINGS.md`, mobile performance).

**Logo:** use `source/assets/web/brand/logo-1.webp` (2000 × 1060, white PURE and cyan FLOW on solid black). Never redraw it. On the bright header it sits as a **black tile**: the file as is, 36 px tall on phones and 44 px on desktop, 4 px radius, like the label of a pouch. Client ask: a transparent or vector logo (owner decision 3).

**Surfaces and components in the concept's language.**
- **Primary button:** ink fill, paper text, 52 px tall, full pill. The price sits inside the label in mono ("Add to bag · ₹749").
- **Secondary action:** text link in tide with an arrow; never a second filled button.
- **Readout:** Martian Mono figures on `--wall` or `--mist` with a 1 px tide hairline above. Used for trust facts, per-strip prices, the test numbers and review counts.
- **Seam:** a 3 px flow line at the edge of any opening surface (bag drawer, sheets, the sticky bar's top edge). It marks the passage everywhere.
- **Cards:** packshot on its native backdrop (cyan for Black packs, wall for Transparent and white images), 4 px radius, no shadow. Name, variant line, price and per-strip readout, review count, one brand-words chip, and an ink "+" quick add in the image corner.

## 3. Motion principles (completed by `revamp-motion-director`, 2026-11-15)

| Principle | Rule for this site |
|---|---|
| **Tone: lift, not bounce** | Things open outward from a centre line, symmetric. Timed motion uses `--ease-lift` (`CustomEase.create('lift', '.33,0,.15,1')`, CustomEase ships in the `gsap` package) or `--ease-out` (`expo.out`). Scrubbed timelines use `ease: 'none'`, because the scroll is the easing. Reveals take `--t-base`–`--t-slow` (500–900 ms). Nothing overshoots, so no `back`, `elastic` or springs. |
| **Calm until touched** | Only the home hero opening plays by itself: once, on a timer, 1.2 s, started at first paint (it never waits for a scroll). After it nothing moves at rest: no loops, no idle sweeps (do **not** use `lightSweep`, because its 6 s idle sweep breaks this rule), no auto-rotating bar or carousel, and no video. Every later effect is driven by scroll position, a hover or a tap, and stops when the input stops. |
| **One hero moment per page** | Home: **Wide Open** (§4.1). Product: **The narrowest point** (§4.4). Collection: **The line-up** (§4.5). Everything else is a quiet reveal (`initReveals`), a counter, or a state change. |
| **The buying path never waits** | Price, pack picker, Add to bag, the hero CTA and the sticky bar are in their final place and state at first paint. They are never at opacity 0, never revealed late, and never covered by a moving layer. State changes (pack, colour, purchase type) write the new value in the same frame; any flourish is decoration beside the value, never a delay before it. |
| **Readable during motion** | Text is 14 px or larger at every frame. Moving text never passes under the header or the sticky bar: wall text fades out before its wall moves far (§4.1), and every stage's payoff frame sits between the header and the sticky bar. Kinetic words have a fixed `font-size` and only their `wdth` changes, so width grows and height never reflows (sizes in §4.2). |
| **Phones first, same feel** | Every moment has a phone row (§4 parity table). Below 768 px: no pinned horizontal travel (use snap rails), and a pin lasts at most 1 screen of scroll and is never taller than the screen. Stages use `svh` units and `ScrollTrigger.config({ ignoreMobileResize: true })` so the iOS URL bar never re-fires a pin. |
| **Reduced motion and Save-Data** | `prefers-reduced-motion`: no intro, no pins, no scrub. Each moment shows its named static frame (§4), and nothing is left at opacity 0. Save-Data changes no motion (there is no video) but skips the optional hi-res pouch (§4 budget). |
| **What may animate** | `transform`, `opacity`, `clip-path` (small boxes only), SVG `stroke-dashoffset`, and `font-variation-settings` on single kinetic words, written only when the rounded value changes. Never `width`, `height`, `top`, `filter: blur` on large areas, `box-shadow` or `backdrop-filter` while scrolling. |
| **Stack** | GSAP core + ScrollTrigger + Flip (already in `lib/motion.js`) with `mm = gsap.matchMedia()`, using `PIN_MQ` for the ≥ 768 px branch and `(max-width: 767px)` for the phone branch in the same section file. Lenis on desktop only (`initLenis`, ≥ 1024 px with a fine pointer), loaded with a dynamic `import()` so phones never download it. CSS transitions for reveals and hovers. Cross-document View Transitions (already in `base.css`) for collection → product. No Motion (motion.dev) on these pages: one engine per page. No canvas, no WebGL, no video. |
| **Gate** | `node engine/tools/motion-parity.js pureflow home collection product` must PASS: phone pixel motion ≥ 60 % of desktop, ≤ 10 % of frames over 50 ms at 4× CPU, CLS ≤ 0.1, 0 px overflow at 390, and every finished frame shown in reduced motion. Also measure at 2× on 1470 × 840 and on 1920 × 1080 at 30 Hz before calling it smooth. |

## 4. Signature moments

Helpers are in `preview/src/lib/motion.js` unless marked. Two generic helpers are proposed for the starter (**NEW HELPER**, end of this section). Everything else is brand-only code in its section file.

### 4.1 Wide Open (home hero: the site's signature)

| | Desktop (≥ 1024 px; 768–1023 px uses the same plan) | Phone (< 768 px) |
|---|---|---|
| **What the visitor sees** | Two white walls with a cyan passage between them. The top wall holds the eyebrow, H1 (Archivo 800, 72 px, one line) and sub; the bottom wall holds the proof line, the CTA and the finder link. The channel holds the Black Pro pouch and FLOW in condensed type behind it. Scrolling parts the walls, the passage fills the screen, the pouch grows to full size, FLOW widens across the screen behind it, six ink air lines draw through, and the CTA docks bottom-right as an ink quick-add chip. | The same walls, passage and pouch, stacked (H1 40 px over two lines). The thumb parts the walls, the passage fills the screen, and the pouch grows and centres in the upper half. FLOW widens and moves out from behind the pouch to sit under it, so the whole word reads at the payoff. The air lines draw, and the CTA docks as a full-width chip 16 px above the bottom edge. |
| **Opening (timer, plays once)** | Starts at the first animation frame after `img.decode()` of the pouch, or at most 400 ms after first paint. Never waits for a scroll. **0–800 ms:** the channel opens from a 6 px cyan hairline to its frame-0 height (`clip-path: inset(48% 0)` → `inset(0)` on the channel box only), `--ease-lift`. **150–1100 ms:** the pouch rises 24 px and scales .96 → 1. **400–1200 ms:** air line 1 draws once and stays drawn. **Total 1.2 s.** The walls, H1, CTA and proof line do not move and are final at first paint. If the visitor scrolls during the opening, it jumps to its end (`tl.progress(1)`) and the scrub takes over. | Same opening, same timings. |
| **Frame 0 geometry** | Header 88 · top wall · channel `clamp(200px, 31vh, 300px)` (260 px at 1470 × 840, 236 at 1440 × 760) · bottom wall. The channel takes **31 %** of the screen. | Header 88 · top wall ends ≤ 296 · channel `clamp(120px, 21svh, 180px)` (177 px at 844, 139 px at 664, 134 px at 640) · proof · button ends ≤ 600 at 844 (CRO-SPEC §5) · finder link. At 390 × 664 the bottom wall ends at about 607 px (57 px spare); at 360 × 640, about 602 px. The channel takes **21 %** of the screen. |
| **Scroll range** | The section is 240 vh tall with a `position: sticky` 100 vh stage, so the stage holds for 1.4 screens. ScrollTrigger runs `start: 'top top'`, `end: 'bottom bottom'`, `scrub: 0.3` (Lenis already smooths). | The section is 200 svh with a sticky 100 svh stage, so it holds for **1 screen**, never more. `scrub: 0.25`, on native scroll. |
| **Timeline (progress 0 → 1)** | **0–.30:** wall text fades out and lifts 24 px, so it is gone before it could reach the header. **.05–.70:** the top wall moves `yPercent: -100` and the bottom wall `yPercent: 100` (transform only; the stage behind them is the flat `--flow` surface). **0–.80:** the pouch, laid out at its end size and starting at scale ≈ .55, scales to 1, with its end height `min(62vh, 560px)`. **.10–.85:** FLOW goes from `wdth` 62 to 125 (stays behind the pouch, `font-size: min(22.5vw, 340px, 40vh)`). **.20–.90:** air lines 2–6 draw left to right (`stroke-dashoffset` 1 → 0, `pathLength="1"`, ink, 1.5 px). **.50–.62:** the CTA detaches from the bottom wall and docks as the chip "PUREFLOW PRO NASAL STRIPS · from ₹749 · Add" (`[data-add]`, `data-track`). | Same order and the same ranges. The pouch end height is `min(52svh, 440px)`, centred at 40 % of the stage. FLOW (`font-size: 22.5vw`, 88 px at 390) goes from `wdth` 62 to 125 **and** moves `y` from behind the pouch to under it (its box ends ≥ 60 px above the chip). Six air lines at 1.25 px. The chip is full width minus 32 px, 56 px tall, in the sticky bar's exact slot. |
| **Payoff frame** | A full-screen cyan passage, the full pouch centred, FLOW at `wdth` 125 spanning about 1260 px behind it ("FL[pouch]OW"), six air lines through, and the ink chip bottom-right. **Screen changed: ≈ 80 %** (the 69 % of walls become passage, plus the pouch and FLOW regions). | A full-screen cyan passage, the full pouch in the upper half, FLOW 336 px wide under it, the lines, and the chip. **Screen changed: ≈ 85 %** (79 % walls plus the pouch). |
| **Handover to the buying path** | The chip is `position: fixed` and shown from progress .55 to the end of the hold. At unpin, the starter's `mountBar(bar, sentinel)` (`lib/sticky-bar.js`) turns on the sticky bar in the same frame the chip hides; `sentinel` is a 1 px element at the end of the hold. The CTA is never off-screen and never covered: before .55 it is in the bottom wall, after .55 it is the chip, after the hold it is the sticky bar. | Same: the chip and the sticky bar share one slot and one geometry, so the hand-off reads as one object. The sticky bar is off during frame 0 because the CTA is in view. |
| **Technique** | `scrub()` helper on the section (outer wrapper) + `axisScrub` (**NEW HELPER**) for FLOW inside the same timeline, a CSS sticky stage (no `pin: true`, so there is no pin-spacer reflow), GSAP for the opening timeline, `mountBar` for the hand-off. Why GSAP over CSS scroll timelines: one timeline drives five layers in sync with the docking logic, and Firefox lacks scroll timelines. | Same code in the `(max-width: 767px)` branch of `mm`. |
| **Reduced motion** | No opening, no hold (the section is 100 vh). The static half-open frame: walls with all text, a 420 px channel, the full pouch, FLOW at `wdth` 100, six lines drawn, the CTA in the bottom wall, and the sticky bar after the hero by `mountBar` as usual. | Same frame with a 240 px channel. |
| **Cost** | ≈ 3 KB gz section JS. Media: the pouch only (`products/pureflow-nasal-strips-10.webp`, 1280², 42 KB as shipped; its backdrop is `--flow`, edges feathered with a static `mask-image: radial-gradient(...)` so the square never shows on the flat cyan). LCP risk **low** if the hero markup is prerendered into the HTML (budget below); the pouch is never at opacity 0 and the opening never delays first paint. | Same 3 KB, same 42 KB image. Per-frame repaint stays ≤ 1.4 MP (FLOW box 336 × 60 and the air-line SVG box limited to the stage at DPR 3). |

### 4.2 FLOW opens: kinetic width bands (home PERFORM, BREATHE, RECOVER, closing "Every breath counts"; collection ESSENTIALS)

| | Desktop | Phone |
|---|---|---|
| **What the visitor sees** | A cyan band opens from a narrow passage to its full height as it crosses the screen, and its word widens from condensed to extended in step. | The same, at the band's phone size. |
| **Trigger and timing** | Scrubbed, `start: 'top 85%'`, `end: 'center 45%'`, `scrub: 0.3`. The band surface is a `--flow` layer with `scaleY` .35 → 1 (`transform-origin: center`); the word goes from `wdth` 62 to 125. No pin. | Scrubbed over the band's own height, `start: 'top 90%'`, `end: 'center 50%'`, `scrub: 0.25`. No pin. |
| **Sizes (measured on Archivo's variable file, wght 900)** | Band `clamp(320px, 56vh, 560px)`. Chapter words `font-size: clamp(40px, 13vw, 210px)`: PERFORM at `wdth` 125 = 6.60 em → 1262 px at 1470, 1387 px at 1920. ESSENTIALS: `clamp(32px, 10.5vw, 150px)` → 1258 px at 1470, cap height 103 px inside its ≤ 120 px channel. | Band `clamp(200px, 40svh, 360px)` (266 px at 664). PERFORM at 390: 50.7 px × 6.60 em = **335 px** (≤ 350 usable); at 360: 309 px (≤ 320). ESSENTIALS at 390: 41 px × 8.39 em = **343 px**; at 360: 317 px. FLOW (hero) at 390: **336 px**; at 360: 310 px. Every kinetic word stays inside 390 px and 360 px at `wdth` 125 with 20 px gutters, `white-space: nowrap`, `contain: layout paint` on its box. |
| **Collection variant** | ESSENTIALS sits in a ≤ 120 px channel under the H1 and widens over the first 240 px of scroll (`start: 0`, `end: 240`). The channel has a fixed height, so row 1 never moves. | Same. |
| **Technique** | `axisScrub` (**NEW HELPER**) + `scrub()` for the band surface. | Same. |
| **Reduced motion** | Band fully open, word at `wdth` 100. | Same. |
| **Cost** | < 1 KB gz shared. 0 media. Repaint: one word box per integer `wdth` step (63 steps per band). | Same. |

### 4.3 The flow line (home, quiet)

| | Desktop | Phone |
|---|---|---|
| **What** | A 3 px `--flow` line in the left gutter (x = 24 px) fills downward from the hero's end to the closing CTA and joins each chapter band's edge, tying the page into one passage. | Same line at x = 12 px. The content gutter is 20 px, so the line never touches text. It sits under full-bleed snap rails and bands (lower `z-index`). |
| **Trigger** | `scaleY` 0 → 1 (`transform-origin: top`), scrubbed by `<main>`, `start: 'top top'`, `end: 'bottom bottom'`, `scrub: true`. It stops when scrolling stops. | Same. |
| **Technique** | `scrub()`, one tween. | Same. |
| **Reduced motion** | Drawn in full. | Same. |
| **Cost** | < 0.3 KB, 0 media, compositor only. | Same. |

### 4.4 The narrowest point (product page signature, below the buy block)

| | Desktop | Phone |
|---|---|---|
| **What the visitor sees** | In the mist card: two outlines whose **areas are to scale**. The inner one (0.64 cm²) grows to the outer (0.82 cm²) while a mono readout counts 0.64 → 0.82 cm². Then 36 dots fill one by one ("each participant acted as their own control"), and three readouts land: +38.5 %, −27.8 %, 97.2 % attached after 8 hours, plus 0 moderate or severe skin reactions. The verbatim limits line is always visible, never animated. A 14 px caption says that the outlines are a diagram, not a nose. | A 360 px stage, full width: rings on top, a dot field under them, readouts stacked below the stage. Same order, same numbers. |
| **Trigger and timing** | The card is 180 vh with a sticky 100 vh stage, so it holds for **0.8 screen** (≥ 768 px only). Scrub `0.3`. **0–.45:** the inner outline `scale` .8835 → 1 (radius ratio 1 / 1.1319, so area 0.64 → 0.82), and the readout value is computed from the drawn scale (0.64 × s²), so the number and the drawing can never disagree. **.40–.80:** 36 dots fill (opacity .15 → 1). **.70–.95:** the three readouts count via `countUp` (**NEW HELPER**). | No pin. Scrubbed by the stage's own scroll: `start: 'top 80%'`, `end: 'center 50%'`, `scrub: 0.25`. The payoff lands with the stage centred: its bottom is at 602 px of 844 and 512 px of 664, clear of the sticky Add-to-bag bar. Readouts below use `countUp` once each at 60 % visibility. |
| **Payoff frame** | Inner outline = outer outline, 0.82 cm², 36 dots filled, four readouts, and the limits line. **Screen changed: ≈ 30 %** (a proof moment, deliberately calm). | The same frame. **Screen changed: ≈ 35 %.** |
| **Buying path** | Below the buy block and highlights. It never overlaps the sticky bar (the page has bottom padding equal to the bar's height). | Same. |
| **Technique** | `scrub()` + `countUp`, inline SVG (2 circles, 36 dots). | Same timeline in the phone branch of `mm`. |
| **Reduced motion** | Final frame: 0.82 cm², 36 dots, all readouts final. | Same. |
| **Cost** | ≈ 2 KB gz, 0 media (SVG ≈ 2 KB inline). | Same. |

### 4.5 The line-up (collection signature, after grid row 2)

| | Desktop | Phone |
|---|---|---|
| **What the visitor sees** | A cyan band opens. The three pouches (Pro, classic, Junior) stand overlapped at its centre and part into three columns, and their spec rows reveal row by row as mono readouts beneath them. | The band opens and the three pouches part into **three columns (≈ 110 px each)**: the same payoff image. The spec rows sit below as a **snap rail of 3 cards** (one per strip) with a dot row. Snapping a card underlines its pouch with a 3 px tide line, and tapping a pouch snaps to its card. Why: the rows do not fit three 118 px columns. Measured at 14 px Martian Mono: "hypoallergenic" is 137 px wide (118 px even at `wdth` 75), and "Strong spring-like" is 176 px. |
| **Trigger and timing** | Scrubbed, `start: 'top 75%'`, `end: 'top 20%'`, `scrub: 0.3`, no pin. **0–.35:** the band surface `scaleY` .4 → 1. **.15–.65:** the pouches move `xPercent` from stacked to columns, scale .9 → 1. **.45–1:** six rows reveal left to right (`clip-path: inset(0 100% 0 0)` → `0` per row box). | `playInView()` at 50 % visibility: a 1.2 s scene timeline, so the band, the parting and the names land like the desktop version. Each spec card reveals (`initReveals`) as it snaps in. Tap the band to replay. |
| **Payoff frame** | Three pouches side by side in cyan, with the full comparison table. **Screen changed: ≈ 55 %.** | Three pouches side by side in cyan, with card 1 of the spec rail. **Screen changed: ≈ 50 %.** |
| **Reduced motion** | A static three-column table. | Static pouches and a static rail. |
| **Cost** | ≈ 2 KB gz. Media: 3 packshots already used by the grid (cached, lazy, `preloadNear`). | Same. |

### 4.6 Layer by layer (product page, quiet; beside "How it works")

| | Desktop | Phone |
|---|---|---|
| **What** | The cropped exploded render (`-19`, x 777–1217, y 338–1128) sits sticky in the left column on `--lab`. Three live-text labels (top fabric, spring support layer, adhesive layer) scroll in the right column; as each label crosses 50 %, its band lights and the other two dim. | No sticky. The image and the three labels stack. At 50 % visibility the bands light in turn, 1 → 2 → 3, 700 ms each, with the matching label underlined. Tap a label to light its band. It ends with all three lit. |
| **Technique** | ScrollTrigger `toggleClass` per label. The bands are three `clip-path` regions over the one image; "dim" is a paper overlay at opacity .65, with `--t-base` transitions. | `playInView()` + tap. |
| **Reduced motion** | All three bands lit, with the labels. | Same. |
| **Cost** | < 1 KB, one image (≈ 30 KB after the crop). | Same. |

### 4.7 Pack readout (product picker; state only)

| | Desktop | Phone |
|---|---|---|
| **What** | Choosing a pack, colour or purchase type writes the new per-strip readout and button price **in the same frame**. A 200 ms (`--t-fast`) tide underline then sweeps under the readout (`scaleX` 0 → 1) to confirm the change. The colour swatch changes the gallery surface (`--flow` ↔ `--wall`) with `crossfade()` at 300 ms. | Same. Pack tiles get press feedback (`scale(.97)`, 120 ms). |
| **Reduced motion** | Value change only, no sweep. | Same. |
| **Cost** | < 0.5 KB. | Same. |

### 4.8 Bag opens like the passage (shell)

| | Desktop | Phone |
|---|---|---|
| **What** | The drawer slides in from the right (`xPercent` 100 → 0, 320 ms, `--ease-out`). Its leading-edge flow seam widens from 3 px to 8 px (`scaleX` .375 → 1 on an 8 px element, 300 ms) and settles. It closes in 220 ms. | A bottom sheet (`yPercent` 100 → 0, 320 ms) with the seam on top (`scaleY`). The sticky bar hides while it is open (already in `mountBar`). |
| **Reduced motion** | Appears at once, seam at 3 px. | Same. |
| **Cost** | < 0.5 KB, restyles `lib/bag.js`. | Same. |

**Supporting motion (no new moments):** `initReveals` for cards, tiles and quotes (`[data-reveal-group]` 90 ms) · `wordRise` on "In our words" (home 11) · `countUp` on "Measured, not promised" (home 8): percentages count from 0, but cm² counts from the 0.64 baseline, never from zero · `flipReflow(items, mutate, { duration: .5 })` for collection chips · `hideOnScroll` for the header · cross-document View Transition from collection card to product gallery tile 1 (`view-transition-name` set on the clicked card only, in `pageswap`/`pagereveal`; 380 ms as in `base.css`; it needs the gallery tile in the prerendered HTML, otherwise it falls back to the root crossfade) · `preloadNear` and `settle` on every page. Hovers (desktop only, never the only way to reach content): second card image, button darken, quick-add "+" lift of 2 px.

### Phone parity table

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 4.1 | Wide Open | Timer opening 1.2 s + sticky stage 1.4 screens, `scrub` + `axisScrub`, chip → `mountBar` | Same opening; sticky stage **1 screen**; FLOW moves under the pouch; full-width chip in the sticky bar's slot | Yes (full passage, full pouch, FLOW at 125, chip) | 3 KB JS, 42 KB image, ≤ 1.4 MP repaint per frame |
| 4.2 | FLOW opens bands | Scrub band `scaleY` + `wdth` 62 → 125 | Same scrub over the band's own height, no pin | Yes | < 1 KB |
| 4.3 | Flow line | `scaleY` scrub on `<main>`, x = 24 | Same, x = 12, under rails | Yes | < 0.3 KB |
| 4.4 | The narrowest point | Sticky 0.8 screen, scrub, `countUp` | No pin, scrub by its own scroll, payoff centred above the sticky bar | Yes | 2 KB, 0 media |
| 4.5 | The line-up | Scrub: band opens, pouches part, rows reveal | `playInView` 1.2 s: band opens, pouches part into 3 columns; specs in a 3-card snap rail | Yes for the pouch frame; the table becomes a rail | 2 KB, cached images |
| 4.6 | Layer by layer | Sticky image, labels toggle bands | `playInView` sequence 1 → 2 → 3 + tap | Yes (all three lit) | < 1 KB, 30 KB image |
| 4.7 | Pack readout | Same-frame value + 200 ms underline | Same + press `scale(.97)` | Yes | < 0.5 KB |
| 4.8 | Bag drawer | Side drawer, seam `scaleX` | Bottom sheet, seam `scaleY` | Yes | < 0.5 KB |

### Performance budget (all pages; MOBILE-PARITY §2 is the floor)

| Measure | Budget | Notes |
|---|---|---|
| JS, gzipped, per page | **Phone ≤ 90 KB total**: GSAP + ScrollTrigger + Flip 55 KB, shell (bag, sticky bar, track, render) ≤ 20 KB, **page motion code ≤ 12 KB** (25 KB cap beyond GSAP). Desktop adds Lenis 5.5 KB through `import()` | CustomEase adds about 2 KB, or approximate `--ease-lift` with `power3.out` and skip it |
| Hero media | **≤ 50 KB** on phone and desktop: the pouch webp at 1280² (42 KB) with `fetchpriority="high"` and `<link rel=preload>` | No video. The end frame shows the pouch at ≈ 1.15× source pixels at 2× on desktop (end height capped at 560 px), which is acceptable |
| Images below the fold | `loading="lazy"`, `sizes` set, ≤ 60 KB each; `preloadNear` 800 px | Rail images 480 / 720 w |
| Fonts | Self-host woff2, latin subset (plus ₹, ·, ², →, −). **Archivo** variable with `wdth` 62–125 and `wght` limited to 700–900: ≈ 35 KB measured gz proxy (woff2 ≈ 30 KB), **preload**. **Figtree** 400–700: ≈ 12 KB, **preload**. **Martian Mono** `wdth` 75–100, `wght` 400–600: ≈ 16 KB, no preload, `font-display: swap` with metric-matched fallback. Total ≈ 60 KB | ⚠ This is **3 families** against the 2-family cap (flagged for the lead, tokens unchanged). Option: set readouts in Archivo `wdth` 75 + `tabular-nums` (Archivo has `tnum`) and drop Martian Mono, saving 16 KB. ⚠ **Martian Mono has no ₹ glyph** (checked in the font file), so every mono price would fall back. Stack `"Martian Mono", "Figtree", ui-monospace` so ₹ comes from Figtree |
| LCP element in server HTML | **Required.** The hero (walls, H1, CTA, pouch `<img>`) and the PDP buy block plus gallery tile 1 are prerendered into the HTML at build time. JS only mounts motion. LCP ≤ 2.5 s on 4G at 4× CPU | The starter renders client-side by default (LEARNINGS: mobile 73–78). This prerender is the single biggest lever for the Lighthouse ≥ 85 target |
| Smoothness | ≤ 10 % of frames over 50 ms on a phone at 4× CPU; no frame over 33 ms at 2× on 1470 × 840; even pacing at 30 Hz on 1920 × 1080 | Scrub smoothing of 0.25–0.3 keeps 30 Hz from stepping |
| Per-frame repaint | Desktop ≤ 3 MP at 2× (FLOW box 1264 × 226 = 1.1 MP device px per `wdth` step; air-line SVG box limited to the passage band ≈ 1.5 MP). Phone ≤ 1.4 MP | Everything else is compositor-only transforms. No `shadowBlur`, `filter` or `backdrop-filter` in moving layers |
| Canvas / WebGL | **None.** If one is ever added: ≤ 3 MP backing store on desktop and ≤ 1.4 MP on phones, DPR capped at 1.5, no `shadowBlur`, paused off-screen with IntersectionObserver | Phase-2 upsell: a WebGL strip whose spring band flexes as the passage opens, from the client's 3D file |
| At rest | 0 running tweens and 0 rAF work once the opening ends | Lenis's `gsap.ticker` callback returns early when idle. Check in the Performance panel that there are no long tasks at rest |
| CLS | ≤ 0.1 | Fixed heights for the hero channel, kinetic word boxes and the ESSENTIALS channel; fonts metric-matched |

### Media: nothing required; options only (no spend without the owner's OK)

| Option | Would help | Tool and cost | No-cost fallback (planned) |
|---|---|---|---|
| Upscale `products/pureflow-nasal-strips-10.webp` to 2560² | A pin-sharp end frame for Wide Open on 4K and phones at 3× | Nano Banana Pro ("upscale and enhance this image to 4K quality"; never Seedream/SeedEdit). Credit cost **not quoted here** (no media tool in this session); the lead runs the tool's cost check before any spend. Weight +≈ 70 KB, desktop only, loaded on idle after LCP, skipped on Save-Data | Cap the pouch's end height at 560 px on desktop and 440 px on phones (planned) |
| Separate the `-19` render into 3 layer PNGs | Real layer separation in Layer by layer | Prefer the client's source file (client Q #2, free). A generated split is **not recommended**, because it would redraw a medical device | Clip-path bands on the flat image (planned) |
| A generated 6 s seamless loop of the pouch in the passage | Nothing this concept needs | **Rejected:** a loop moves at rest (calm until touched) and is paid media | Wide Open is built from the one packshot |

**NEW HELPERs (generic; propose for `engine/starter/preview/src/lib/motion.js`):**
- `axisScrub(el, axes = { wdth: [62, 125] }, { rest, step = 1, ...scrollTriggerVars } = {})`: drives any variable-font axes by scroll and writes `font-variation-settings` only when a rounded value changes. It returns the tween so it can be nested in a timeline. Reduced motion: applies `rest` (or the midpoint) and returns null. It generalises `breatheType`, which is fixed to `wght`/`opsz`.
- `countUp(el, { from = 0, to, decimals = 0, prefix = '', suffix = '', duration = 0.9, threshold = 0.6 } = {})`: counts once at visibility and writes the DOM only when the formatted string changes. Screen readers get the final value from the start (`aria-label`). Reduced motion: the final value. Returns a tween so that a scrub can drive it.

## 5. Pages

Page routes and live paths are in `../client.json`. Every must-have row in `CRO-SPEC.md` §4 appears in one of these tables (the "Carries" column holds its ID). The first phone screen of each page follows `CRO-SPEC.md` §5.

### Image register (which file each section may use)

Paths under `source/assets/web/`. "Crop" gives the region of the original to keep, removing baked text. Faces and the product must not be cut.

| Use | File | Notes |
|---|---|---|
| ✅ Hero, PDP tile 1, cards | `products/pureflow-nasal-strips-10.webp` | Black Pro pouch on cyan, no badge, 1280². Backdrop = `--flow` |
| ✅ PDP Transparent tile 1, cards | `products/pureflow-nasal-strips-14.webp` | Transparent pouch on wall white, no badge |
| ✅ PDP tiles | `products/pureflow-nasal-strips-1.webp`, `-17.webp` (Black, Shark Tank badge), `-11.webp` (Transparent, badge), `-8.webp`, `-13.webp` (pack backs: instructions) | The badge is the brand's own; keep |
| ✂ PDP tile, PERFORM | `products/pureflow-nasal-strips-16.webp` | Athlete with strip. Crop y 0–62 % (removes the benefit overlay box bottom-left) |
| ✂ PERFORM, PDP tile | `products/pureflow-nasal-strips-3.webp` | Crop x 45–100 % (removes the benefit list) |
| ✂ PERFORM | `products/pureflow-nasal-strips-4.webp` | Crop y 17–100 % (removes the named review card "Zabbar … Verified Purchase": consent unknown) |
| ✂ PDP tile (the strip itself) | `products/pureflow-nasal-strips-18.webp` | Crop y 0–40 % (the strip on cyan only) |
| ✂ Layer by layer | `products/pureflow-nasal-strips-19.webp` | Crop as in §4.6; on `--lab` |
| ✅ Cards, line-up | `products/pureflow-nasal-strips-classic-1.webp`, `products/pureflow-junior-nasal-strips-1.webp` (= `brand/home-image-5.webp`), `products/pureflow-mouth-tape-1.webp` (= `brand/home-image-4.webp`), `products/deep-sleep-mask-by-pureflow-6.webp`, `products/deep-sleep-pillow-by-pureflow-6.webp`, `products/purple-grid-pillow-1.webp`, `products/diwali-sleep-bundle-1.webp`, `products/pureflow-magnesium-body-lotion-1.webp` | Packshots and product shots on light backdrops |
| ✂ RECOVER | `products/deep-sleep-pillow-by-pureflow-1.webp` | Crop y 45–100 % (removes "DEEP SLEEP PILLOW" text and the badge): sleeper on white |
| ⚠ BREATHE (kids) | `products/pureflow-junior-nasal-strips-6.webp` | Clean photo, no text. **Provenance unknown** (looks generated): confirm with client before use; if generated, never present as a customer |
| ⚠ RECOVER (mouth tape worn) | `products/pureflow-mouth-tape-2.webp`, `-4.webp` | Text baked top-left; people may be generated. Second choice; prefer the pouch |
| ❌ Unusable | `brand/home-image-1.webp` | Sharks photo: third-party likeness, baked "Use Code : Shark5", rights unknown |
| ❌ Unusable | `products/pureflow-nasal-strips-2.webp`, `-5.webp`, `-6.webp`, `-9.webp`, `-12.webp`; `products/pureflow-nasal-strips-classic-3.webp`, `-5.webp`, `-10.webp`, `-15.webp`; `products/diwali-sleep-bundle-5.webp`, `-6.webp` | Infographics with baked claims: "strongest … on the planet", "10+ hours", unsourced rival comparisons, "TRUSTED BY 100,000+ PEOPLE", "100% blackout guaranteed" |
| ❌ Unusable | `products/pureflow-nasal-strips-15.webp`, `-20.webp` | Giant baked HYROX / BREATHE type over the athlete; third-party mark |
| ❌ Avoid | `products/pureflow-nasal-strips-7.webp`, `brand/home-image-7.webp`, `products/deep-sleep-mask-by-pureflow-1.webp` | Dark scenes (owner rule: premium means bright) |
| ❌ Not available | The nine symptom photos (`ChatGPT_Image_…`) | AI-generated, and not in `source/assets/web/`. Never used; the finder uses the quiz's words instead |
| ❌ Not available | Doctor photos, press logos, customer reels | Not in `source/assets/`. Doctors appear by name and role; press logos are left out until article links exist (PATTERNS §5) |

### Shell (every page)

| Section | Content (source file) | Design in the concept | Carries |
|---|---|---|---|
| Announcement bar | Three messages, verbatim facts: "Orders processed within 1–2 business days" (`policies__shipping-policy.md`) · "Subscribe and Save Extra 15%" on strips and tape (`products__pureflow-nasal-strips.md`) · "As Seen on Shark Tank India · Season 5" (`home.md`). SHARK5 left out until its value and end date are known | Mist bar, ink mono text. Desktop: all three inline. Phone: one message with tap or swipe arrows. **No auto-rotation** (calm until touched) | S1 |
| Header | Logo tile (`brand/logo-1.webp`). Menu (6): Shop all → `/collections/frontpage/` · Nasal Strips → Pro (`/products/pureflow-nasal-strips/`) · Mouth Tape · Deep Sleep (`deep-sleep-collection`) · Find yours (quiz) · Is this safe? (`/pages/faq`). Search, account (toast), bag with live count | White bar, 56 px, flow seam under it. Hides on scroll down, shows on scroll up. Phone: menu sheet opens like the passage | S2, S4, S8 |
| Search | Overlay over the 9 products in `products.json` (name, from price, review count) | Wall-white sheet, mono results | S4 |
| Bag drawer | Line items, pack and colour, quantity, remove, subtotal. If subscription is chosen: "Subscribe and Save Extra 15%" + "Cancel up to 4 working days before the renewal date, on WhatsApp" (`policies__refund-policy.md`). Policy line: "Processed in 1–2 business days · Returns within 5 days, sealed packs only". Shipping: "calculated at checkout". Checkout → toast "not in this preview" | Starter `lib/bag.js` restyled; flow seam (§4.8) | S3 |
| Sticky phone bar | Home and collection: ink pill "Shop Pro strips · from ₹749" + "Find yours". Product: "Add to bag · ₹[selected]" with the selected pack in mono; step-aware (label = next missing step). Hidden over the footer and while a sheet is open | Starter `lib/sticky-bar.js`; flow seam on top | S7, P18 |
| Contact | WhatsApp +91-7009562473 with a prefilled message and the brand's own words "(No calling available)" shown as "chat only, no calls". Email pureflowtape@gmail.com (`pages__contact.md`, `policies__shipping-policy.md`) | Help line on the product page, FAQ end, footer. No floating bubble (it would collide with the sticky bar) | S5 |
| Footer | Shop links, policies (`navigation.json` footer), contact, payment marks UPI · VISA · MasterCard (COD only once confirmed: client Q #8), Instagram, blog. "Open questions for PureFlow" block holds every `[needs client input]` | Mist surface, ink text, logo tile, one flow line on top | S5, S6, S10 |
| Events and links | `data-track` on every CTA, chip, quick add, WhatsApp and form (names in `MEASUREMENT.md`). Links to pages outside the preview (blog article, policies) carry a "↗ live site" marker before the tap | — | S9, S10 |

### Home (`/`)

| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Hero: **Wide Open** | Eyebrow "Nasal strips · Mouth tape". H1 "Breathe better. Live better." (verbatim, `products__pureflow-nasal-strips.md`). Sub "Designed for sleep, workouts and everyday breathing support" (verbatim, same file). Proof line: "As Seen on Shark Tank India · Season 5" + "5012 reviews" (Pro strips). Primary: "Shop Pro Nasal Strips · from ₹749". Secondary link: "Not sure? Find yours in 5 questions". Image `products/pureflow-nasal-strips-10.webp` | Walls and passage, §4.1. Title and meta: §S8 below | §4.1 | H1, S7, S8 |
| 2 | Trust strip | Four readouts: "Processed in 1–2 business days" · "Delivered in 2–10 business days" · "Returns within 5 days, sealed packs only" · "UPI · VISA · MasterCard" (policies, product page) | Wall-white band, mono, 2 × 2 on phones | none | H2 |
| 3 | Which one is yours? | Four tiles in the quiz's own words (`pages__fix-your-breathing-quiz.md`, Q1 answers A–D) mapped to the quiz's own results: "A blocked or tight-feeling nose" → Pro strips · "Sleeping with my mouth open" → Mouth Tape · "Both nasal airflow and mouth breathing" → Shark Sleep Bundle · "Made for younger users" (the quiz's result for the age answer "Below 12") → Junior strips. Each shows the packshot, from price and review count. Link: "Take the 5-question quiz". No symptom photos, no condition names, no "Fix Now" | Phone: 2 × 2 tiles; desktop: 4 across | quiet reveal | H3, C6 (lite) |
| 4 | The range | 6 store cards in `frontpage` order: Pro strips, Mouth Tape, Junior strips, Deep Sleep Pillow, Deep Sleep Mask, classic strips. "Shop all 9 →" | Snap rail on phones, 4-up on desktop | quiet | H4 |
| 5 | Chapter band **PERFORM** + chapter | FAQ "Can I Use PureFlow for My Workouts? Absolutely! …" verbatim (`pages__faq.md`) and the Pro tip "Apply the strip at least 30 minutes before you start sweating". Photos: crops of `products/pureflow-nasal-strips-16.webp`, `-3.webp`, `-4.webp`. Pro card with quick add | Band, then a 3-photo snap rail and the card | §4.2 band | H5 |
| 6 | Chapter band **BREATHE** + chapter | FAQ "Who is PureFlow for? Everyone! If you snore, struggle with sleep, wake up with a dry mouth, or want to improve your workouts…" verbatim. Classic strips and Junior strips cards ("Play · Breathe · Sleep" from the Junior pack, `brand/home-image-5.webp`). Junior age line: "can be used by anyone over 5 years of age" (Pro page) | Band, two cards, one photo (junior-6 only if confirmed) | §4.2 band | H5 |
| 7 | Chapter band **RECOVER** + chapter | Mouth Tape, Deep Sleep Mask, Deep Sleep Pillow cards. Mouth-tape line verbatim: "PureFlow Mouth Tape is made with a micro-porous breathable fabric." Safety: "Do not use it if you are below 10 years of age" (`products__pureflow-mouth-tape.md`). Photo: crop of `products/deep-sleep-pillow-by-pureflow-1.webp` | Band, cards, one photo | §4.2 band | H5 |
| 8 | Measured, not promised | Five readouts from the test article: +28.4 % (0.64 → 0.82 cm²), −27.8 %, +38.5 %, 97.2 % after 8 hours, 0 moderate or severe skin reactions. The limits line verbatim in the same card. Links: "See how we measured it" (PDP §4.4) and the article (↗ live site) | Mist card, mono numbers | counters on enter (quiet) | H5, H6, add-on "test beside the claim" |
| 9 | Proof | "As Seen on Shark Tank India · Season 5" stamp (no outcome). Review counts verbatim per product (Pro 5012 · classic 4412 · Mouth Tape 1204 · Deep Sleep Pillow 1187 · Junior 940). Four expert quotes verbatim with name and role (`home.md`), typos kept until the client signs off | Quote snap rail on phones, 2 × 2 on desktop; no photos | quiet | H6 |
| 10 | Offers | Subscribe and Save Extra 15% with its terms (cancel up to 4 working days before renewal, on WhatsApp). The Holy Combo: Pro 10 + Mouth Tape 10 = ₹1,448, computed from listed prices, with no saving claimed (`collections__the-holy-combo.md`). Shark Sleep Bundle ₹1,699 (compare-at ₹3,499), "What's inside" verbatim: Premium Nasal Strips, Comfort Mouth Tape, Luxury Sleep Mask, Noise-Isolating Earbuds (`products__diwali-sleep-bundle.md`; not its Diwali copy) | Three offer cards on wall white | quiet | H7, C7 |
| 11 | In our words | Verbatim from the test article: "We are publishing the results because we believe customers should be able to see how we evaluate our products, including the methodology and limitations." One line: "Founders' names and photo [needs client input]" | Large Archivo quote on paper | word rise | H8 |
| 12 | FAQ | 6 questions verbatim: How Long Can I Wear PureFlow? (8–10 hours) · Can I Use PureFlow for My Workouts? · Will My Skin Peel Off? · Who should not use Nasal Strip? · Will I Suffocate? (mouth tape) · Will It Save My Marriage? (`pages__faq.md`). Plus delivery and returns from the policies | Native accordions | none | H9 |
| 13 | Capture | "Subscribe to PureFlow News" (`home.md`): one field, email or WhatsApp number. Consent line "[needs client input]" (Q #21). Submit → toast | Mist band | none | H10 |
| 14 | Closing | "Every breath counts" (classic pack line, `products/pureflow-nasal-strips-classic-1.webp`) as a closing passage that opens slightly. "Shop Pro Nasal Strips · from ₹749" + "5012 reviews · As Seen on Shark Tank India" | Short passage band | §4.2 band | H11 |
| 15 | Footer | Shell | — | — | S5, S6 |

### Collection (`frontpage`), named **"Breathe · Sleep · Recover"** (owner decision; the argument below was for the earlier proposal)

**The name, argued from the brand's words.** The collection's own description begins "Discover PureFlow essentials designed to help you breathe better, sleep deeper and recover stronger" (`collections__frontpage.md`), and the home page says "From Nasal strips and Mouth tape to Sleep and Recovery essentials" (`home.md`). "Essentials" is the brand's word for its range; "Home page" is Shopify's default title. The menu label is "Shop all"; the H1 is "PureFlow Essentials". Alternatives are in owner decision 2.

| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Header | Breadcrumb "Home / Shop all". H1 "Breathe · Sleep · Recover". Line: "Nasal strips, mouth tape, sleep and recovery · 9 products", then the description verbatim (`collections__frontpage.md`) | Compact; a thin cyan channel under the H1 holds ESSENTIALS at wdth 62 and widens a little on first scroll (≤ 120 px tall: it must not push row 1 down) | §4.2, small | C1, S8 |
| 2 | Chips and sort | Chips with counts, from the brand's own groups: All 9 · Nasal Strips 3 (Pro, classic, Junior) · Mouth Tape 1 · Deep Sleep 4 (`deep-sleep-collection`: Deep Sleep Pillow, Mask, Purple Grid Pillow, Recovery Body Lotion) · Bundles 1 (Shark Sleep Bundle). Sort: Featured · Price low–high · Price high–low · Most reviewed (real counts). Toggle "In stock". Sticky chip rail with "Clear" | Snap chip rail | GSAP Flip reflow on filter | C2 |
| 3 | Trust line | "Processed in 1–2 business days · Returns within 5 days, sealed packs only · UPI · VISA · MasterCard" | One mono line under the chips | none | C5 |
| 4 | Grid | Store cards (§2): packshot (Black on cyan, others on white), second image on hover. Name verbatim. Variant line (e.g. "Black · Transparent · 10 to 90 strips"). "from ₹749", ₹999 struck **only where compare-at is higher** (not on the Pink classic packs or Purple Grid Adult 2-pack). Per-strip readout at the largest pack ("₹36.66 per strip at 90"). Review count verbatim. One chip in the brand's words: Pro "Ultra Strong single spring band" · classic "Strong spring-like band (4 bars)" · Junior "Premium satin material" · Mouth Tape "100% Premium Cactus Silk". Quick add "+" opens a pack sheet. Sold out: Recovery Body Lotion (label, no add); Purple Grid Adult / 1 Pillow greyed in its sheet | 2-up on phones, 4-up on desktop; first row inside the first phone screen | quiet reveal | C3, C4 |
| 5 | **The line-up** (after row 2) | Pro vs classic vs Junior, rows in mono: from price · per strip at 90 (₹36.66 / ₹35.54 / ₹36.66) · colours (Black, Transparent / Black, Pink / one) · material ("Ultra Strong single spring band", "Soft hypoallergenic non-woven fabric" / "Strong spring-like band (4 bars)", "Soft non-woven material" / "Premium satin material") · age ("over 5 years" / "over 5 years" / Junior: "[age range — needs client input]") · reviews (5012 / 4412 / 940). "Compare all" link | Cyan band, three columns | §4.5 | C6 |
| 6 | Bundles | The Holy Combo (₹1,448 computed, no saving claimed) and Shark Sleep Bundle (₹1,699, compare-at ₹3,499, contents verbatim) | Two offer cards | quiet | C7 |
| 7 | Next step | "Not sure which one? Find yours in 5 questions" + links to Deep Sleep and The Holy Combo | Closing passage band | §4.2 small | C8 |
| 8 | Recently viewed | Session rail (hidden when empty) | Snap rail | none | C9 |

### Product (`pureflow-nasal-strips`: PUREFLOW PRO NASAL STRIPS)

| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Breadcrumb | "Shop all / Nasal Strips / Pro" | One line, 14 px | none | P1 |
| 2 | Gallery + buy block | **Gallery** (Black): `-10`, `-8`, `-18` crop, `-16` crop, `-3` crop, `-4` crop, `-19` crop, `-1`, `-17`. Transparent swatch → `-14`, `-13`, `-11`. Swipe with dots on phones; tap to zoom. Alts written per image (the live alts are index numbers). **Title** "PUREFLOW PRO NASAL STRIPS". **Reviews** "5012 reviews" → reviews block (stars only once the client confirms the average). **Price** ₹749 with ₹999 struck · "₹74.90 per strip". **Colour** Black · Transparent (Black sets the gallery surface to `--flow`, Transparent to `--wall`). **Pack tiles** 10 · ₹749 · ₹74.90/strip — 20 · ₹1,049 · ₹52.45 — 30 · ₹1,399 · ₹46.63 — 90 · ₹3,299 · ₹36.66. **Purchase type inside the picker:** "One-time" or "Subscribe and Save Extra 15%". Subscribe shows the computed price (₹636.65 for 10; ₹31.16 per strip on 90) and its terms line. **Quantity** stepper. **One primary button** "Add to bag · ₹749" → bag drawer. **Policy line** "Processed in 1–2 business days · Returns within 5 days, sealed packs only". Below the first screen: "Buy now" text link, payment marks UPI · VISA · MasterCard, delivery block (pincode field that answers with the policy text: "Delivered in 2–10 business days · Shipping calculated at checkout · COD [needs client input]"), WhatsApp help line, share. Left out: "% OFF", "BEST SELLER", "9,000+ bought last month", "ASIA'S ONLY", the pre-ticked combo | Phone: gallery 280 px; all of P3–P8 + P10 inside 844 px (CRO-SPEC §5). Desktop: sticky gallery left, panel right | none on the buying path; §4.7 state tick | P2–P12, P19 |
| 3 | Highlights | Five chips, verbatim: "Ultra Strong single spring band" · "Soft hypoallergenic non-woven fabric" · "Optimised Contoured Pro Shape" · "Hypoallergenic" · "Comfortable, Lightweight & Reinforced" | Chip row | quiet | P13 |
| 4 | **The narrowest point** | Test numbers and limits (§4.4); link to the article (↗ live site) | Mist card, full width | §4.4 (signature) | add-on "test and regulatory evidence beside the claim", H5 |
| 5 | How it works in 3 steps | "Make sure your nose is clean and dry to ensure optimal adhesion." · "Remove the backing from the strip." · "Position the strip across the bridge of your nose, ensuring it is centered and firmly in place." (verbatim How to use) | Three numbered steps beside Layer by layer | §4.6 quiet | add-ons "how it works", "how to apply" |
| 6 | Who it is for, and not | For: FAQ "Who is PureFlow for?" verbatim; "While Sleeping … During Exercise" (When to wear?). Not for, verbatim: "Do not use if you are under 5 years of age" · "Do not use if you have severely sunburned nose". Wear: "a maximum of 8-10 hours for hygiene purposes" | Two columns (one stack on phones) | none | add-ons "who for / not for", "safety notes verbatim" |
| 7 | Details | Accordions verbatim: How to use? · When to wear? · Material used? · Age Restrictions? (`products__pureflow-nasal-strips.md`). "Strips per pack: 10 / 20 / 30 / 90". Dimensions and pack contents "[needs client input]". Quality line verbatim: "officially registered medical devices in India", "ISO-certified" facility (`pages__faq.md`); registration number "[needs client input]" | Native accordions | none | P14, add-on "pieces per pack and per-night cost" |
| 8 | Reviews | "5012 reviews" summary; the reviews-app slot; "Write a review" (toast). No quotes until the client sends an export; no distribution bars (the live 0 % for 1–3 stars is unconfirmed) | Mist block | none | P15 |
| 9 | Experts | Four quotes verbatim with name and role (`home.md`) | Snap rail | quiet | P15 (support) |
| 10 | FAQ | The 4 nasal strip FAQs verbatim + "Who should not use Nasal Strip?" (`pages__faq.md`) | Accordions | none | P16 |
| 11 | Pairs with | Mouth Tape as "The Holy Combo": Pro + Mouth Tape, unticked, ₹1,448 for the 10-packs (computed), quick add | One pairing card | quiet | P17 |
| 12 | Subscription terms | "Subscribe and Save Extra 15%" + "Customers may cancel their subscription up to 4 working days before the renewal date", through WhatsApp | One line under the picker (when chosen) and in the bag | none | add-on "subscription terms" |
| 13 | Recently viewed | Session rail | Snap rail | none | P19 |
| 14 | Sticky buy bar | From the moment the main button leaves: "Add to bag · ₹[selected]" + pack in mono; follows the picker | Shell | slide in | P18 |

## 6. Facts and gaps

**Use only `source/` facts.** Unknowns are visible placeholders, at most one short line per component above the footer. Everything else is in the footer's "Open questions" block.

**Computed, not quoted:**
- per-strip prices: ₹74.90 / ₹52.45 / ₹46.63 / ₹36.66;
- subscription prices: 15 % off the listed price, e.g. ₹636.65 for 10 and ₹31.16 per strip on the 90-pack. Confirm with the subscription app;
- the Holy Combo sum: ₹1,448;
- the circle ratio in §4.4 (√(0.82 / 0.64) ≈ 1.13).

**Verified extras (outside the crawl text):**

| Fact | How it was verified |
|---|---|
| Palette samples | ffmpeg patch averages on the named files (§2) |
| Image contents, crops and baked claims ("12 hr hold" in `products/pureflow-nasal-strips-19.webp`; "TRUSTED BY 100,000+ PEOPLE" in `diwali-sleep-bundle-5.webp`; named review cards in `pureflow-nasal-strips-4.webp` and `pureflow-nasal-strips-classic-4.webp`) | Read by eye from contact sheets of every Pro, classic, Junior, Mouth Tape, sleep and bundle image |
| "4.8/5" for Pro strips | Read from `audit/before/product-mobile.png` by the auditor. **Not used** until the client confirms |

**Never on the site** (OWNER-BRIEF §2 and the audit):
- "47% more oxygen" (or "47%" in any form);
- "12+ Hour Hold", "10+ hours", "all-day hold" as numbers;
- "#1", "only", "Asia's only", "India's only", "trusted by millions", "80,000+", "100,000+";
- "4.8/5" as a headline;
- "Free shipping";
- any trial, money-back promise, countdown or stock claim;
- "Rs. 31 per Day" without its condition;
- "9,000+ bought last month";
- "BEST SELLER";
- "% OFF" figures;
- "CDSCO Approved" standing alone;
- rival comparisons (magnetic strips, "other nasal strips");
- "Instant Relief: Feel the effect in 3 secs";
- condition labels from the symptom finder (sleep apnea, nasal polyps, jawline);
- "Fix Now";
- the Sharks' photo;
- press logos without links;
- the Junior page's "Parents are saying" cards;
- the "Earn ₹100" referral;
- the SHARK5 value.

**Client questions** (from `source/missing.md` and `CRO-SPEC.md` §2, with the ones this direction raises first):
1. A transparent or vector logo for a bright header (now a black tile).
2. The layered source file of the "Next-Gen Nasal Tech" render (3 layers as separate PNGs) for true separation in §4.6.
3. Provenance of the Junior and Mouth Tape model photos (generated or shot?).
4. Confirm the Pro average rating (4.8) and send a review export.
5. Founder names, photo and story.
6. Shipping fee and any free-shipping threshold; COD on all products or Junior only.
7. Refund time: "7-10 business days" or "up to 28 days".
8. Wear time: settle "12+ Hour Hold" vs "a maximum of 8-10 hours".
9. CDSCO registration number; ISO certificate holder.
10. Pack contents and strip dimensions.
11. The Junior strips' age range.
12. Doctors' consent and permission to fix typos.
13. Rights to the Hyrox mark and athlete photos, and the names of the three people in the Shark Tank photo.
14. SHARK5 value and end date.
15. Consent wording for email and WhatsApp capture.
16. Company name, address and GSTIN.
17. Press article links.
18. Status of `/products/purerest-by-pureflow`.

**Optional media (not planned; a no-cost fallback is listed for each):**

| Option | Would help | Cost | Fallback (no cost) |
|---|---|---|---|
| Layered render of the strip (client's 3D file) | True layer separation in §4.6 | Client asset, free | Clip-path bands on the single flat render (planned) |
| Clean athlete and sleeper photos without baked text (client's raw shoot) | PERFORM / RECOVER chapters | Client asset, free | Crops listed in the image register |
| Customer reels ("PUREFLOW IN ACTION") as files | A reel rail on the product page | Client asset, free | Left out of v1 |
| Generated stills or video (e.g. a clean strip-on-nose macro) | Hero variety | Paid credits; the lead quotes the cost before any spend | Not needed: the hero is built from `products/pureflow-nasal-strips-10.webp` |

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file. Suggested sections:
- shell: `announcement`, `header`, `footer`;
- home: `hero-wide-open`, `trust-strip`, `finder`, `range-rail`, `chapter-band` (one section, 3 configs), `measured`, `proof`, `offers`, `in-our-words`, `faq`, `capture`, `closing`;
- collection: `collection-head`, `collection-grid`, `line-up`, `bundles`;
- product: `pdp-main`, `pdp-highlights`, `narrowest-point`, `layers`, `pdp-for-whom`, `pdp-details`, `pdp-reviews`, `pdp-pair`, `recently-viewed`.

Reusable patterns from `library/patterns/SECTIONS.md`:
- `trust-strip` (Underneat): structure for H2;
- `sticky-atc` / `pdp-bagbar` (KK, Underneat): step-aside logic for P18;
- `collection-grid` with `flipReflow` (Underneat): chips;
- `pdp-main` (Underneat, OWN): buy block inside the first phone screen;
- `chapter-band` follows KK's `sky-chapter`, one section with several configs. This takes the structure only, never the palette or the flip.

**Store shell from the starter:** `lib/bag.js` (mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons. Restyle them; do not rebuild them.

**Performance:** the hero pouch is in the HTML, resized to ≤ 900 px webp with `fetchpriority="high"`. Self-host Archivo with preload. The air lines are inline SVG (no canvas). No video, no WebGL.

**Targets:**
- Design rubric ≥ 32/40; CRO checklist ≥ 17/20 with every ★ item met.
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- No horizontal overflow at 390 px. Check short screens 390 × 664, 360 × 640, 1366 × 768.
- Works in Safari, Chrome and Firefox.
