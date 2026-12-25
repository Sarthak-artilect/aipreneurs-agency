# Born Good — Design Direction: **One Good Bottle**

> Status: **approved**, 2026-11-15, by Sarthak. Locked: every agent building this site reads this file first and does not change the concept.
> Owner decisions: (1) concept A, One Good Bottle with The Wave Wash hero; (2) home H1 "we make every cleaner in your home plant-based."; (3) offers shown: "Buy Any 3 for ₹499. Use Code: GET499" and "Above ₹999: Get a freebie worth ₹199", each tagged "offer as on the live site"; (4) build locally, not in the cloud. Applied at approval: IBM Plex Mono dropped (2-family font budget, §4), and the announcement bar no longer rotates (nothing moves at rest).
> Facts come only from `../source/`. Research: `../research/home-care-eco-references.md` (patterns cited as R1–R16 from its synthesis table). Audit: `../audit/report/` (issues cited as in the audit). Conversion spec: `CRO-SPEC.md` (must-have elements and the first phone screen of every page).

## 1. Concept

**One Good Bottle.** Born Good is one cream bottle that changes colour for every job in the home, and it asks you to buy that bottle only once. The site runs on that bottle: a wave in the shape of the label's own wave band washes through the page, and each pass turns the bottle, the ground and the whole interface into the next job's colour, from blue laundry to pink floors to yellow kitchen to lilac hands.

**Why it fits this brand, from evidence.**
- **The packs already are a colour system.** Every product is the same cream bottle (or its can and pouch) with a colour-coded label on a flat pastel ground: blue laundry, pink floor and bath, yellow kitchen, lilac hand wash, red repellents (`source/contact-sheet.jpg`; grounds sampled from `assets/web/products/*-1.webp`, §2). The live site is a white template that never uses it (`audit/before/home-mobile.png`, `source/current-tokens.json`: base background `255,255,255`).
- **The wave band is on every label.** Every label ends in a curved band of two colours at its foot (`contact-sheet.jpg`, `products/fragrance-detergents-1.webp`). It is the brand's only recurring graphic besides the wordmark, so it becomes the site's one transition shape.
- **The catalogue splits by job, not by type.** Menu and collections are rooms of the home: Clothing Care 10, Household Cleaners 10, Kitchen care 9, Insect Repellents 3 (in-stock counts from `collections.json` + `products.json`). Product types in the feed are unreliable (`missing.md`), so the job is the honest organising idea.
- **"Buy the bottle once" is the brand's own rule.** "We suggest buying our bottle only ONCE. For larger households and homes that love to clean, our five litre packing is a great choice." and refills "consume upto 70% less plastic than traditional bottles" (`content/pages__caring.md`). The pack ladder exists in the feed: 1 L bottle ₹199, 2L refill ₹299, 3L can ₹379, 5L can ₹699 (`products.json`, `fragrance-detergents`).
- **The voice is lower-case and cheerful.** "toxins out, goodness in", "the good feedback", "the good blog" (`content/home.md`); tagline "HAVE A CLEAN DAY!" (`assets/web/brand/logo-1.webp`); "how to bathe your clothes" (gallery image `products/fragrance-detergents-7.webp`).
- **The founder's reason is water.** "As our founder & CEO, Mohit Belani, watched lakes and other water bodies around him foam-up with toxic effluents and eventually catch fire, he knew a systemic change had to be made at the very source" (`content/blogs__the-good-blog__the-good-detergent.md`, 2021). A wave of clean colour is the right image for a brand born from dirty water, without leading with fear.

**Where the "ahead of the market" feel comes from** (research synthesis, `research/home-care-eco-references.md`):
- **R1 colour-coded worlds** (Partake, Bombon, Mana): each job owns a ground, a label colour and an ink, set on `<html data-room>` so the whole interface follows, like KK's day and night.
- **R2 scroll-driven pack moment** (SŌM, Bucks Sauce, ActiveHop), built the light way: the photo grounds are flat, so the page ground is set to each photo's exact ground and the photo edge disappears. No cut-outs, no WebGL.
- **R3 numbered chapters**: the four rooms are a numbered index (01 laundry … 04 hands) that doubles as the category entry.
- **R4 kinetic type**: the job word ("laundry", "floors", "dishes", "hands") rides the wave crest in a variable grotesque whose width stretches with scroll.
- **R5 refill loop** and **R7 pack ladder with unit price**: the product page's moment pours the 2L refill into the 1 L bottle and counts litres, loads and the price per litre (computed, labelled).
- **R6 proof as numbers** and **R10 ingredient honesty**: "toxins out, goodness in" becomes a live-text proof wall (USDA 72 %, Bureau Veritas, 40 ml against 60 ml a load, plastic neutral).
- **R8 bundle with a visible reward**: the bag drawer's free-shipping progress is the label wave filling toward Rs. 299.
- **R11 app-like transitions**: a wave wipe in the colour of the room being opened (≤ 400 ms).
- No home-care store holds a verified web award (research, "Read this first"): this would be the first.

**Concepts weighed**

| Concept | Hinge (source) | Signature hero moment | Why it fits a phone | Main risk | Verdict |
|---|---|---|---|---|---|
| **A. One Good Bottle** | Same cream bottle, label colour per job (`contact-sheet.jpg`); wave band on every label; "buying our bottle only ONCE" (`pages__caring.md`) | **The Wave Wash**: a pinned bottle; scroll raises the label's wave up the screen, and behind the crest the ground, the bottle photo, the job word and the buy chip all turn to the next job (4 rooms), then the bottles line up as the room index | Portrait bottle on a flat ground fills a 390 px screen naturally; the wave is a vertical wipe (thumb direction); the buy chip stays inside the pinned frame the whole time | Could read as "a colour change" if the wave is timid; needs a real crest shape, the photo swap behind it and the whole UI following the room | **Chosen** |
| B. Buy It Once | "We suggest buying our bottle only ONCE"; refills "upto 70% less plastic" (`pages__caring.md`); refill ladder (`products.json`) | The 2L pouch tilts over the 1 L bottle and pours as you scroll; litres, loads and plastic saved count up | A pour is vertical and fits portrait well | Sells a format, not the range (only 12 products have a 2L refill, `eco-friendly-2l-refill-packs`); the liquid must be illustrated (no pour photos exist); lands on the home page before the visitor knows what Born Good makes | **Rejected as the concept; kept as the product page moment** (§4.4) |
| C. Toxins Out, Goodness In | Home heading "toxins out, goodness in" (`content/home.md`); zero list (`pages__caring.md`) | A ledger in the bottle: toxins strike out and fall away, three plant ingredients rise in | Text-led, light | Leads with fear, which the owner has rejected before; the hero would rest on "free from sulphates / phosphates", which the ingredient table contradicts and the client must settle (`CRO-SPEC.md` §2) | **Rejected as the concept; kept as the proof wall** (home §5 row 6) |

**Also rejected.**
- *"Have A Clean Day" as a day through the house* (laundry morning, kitchen noon, pests at night): a day journey is Underneat's concept ("Nine to Nine"); the hours would also be invented, nothing in `source/` ties a product to a time.
- *A real-time 3D bottle*: research R15 (too heavy for a ₹199 median basket on 4G; live mobile Lighthouse is 16). The flat-ground trick gives the same read from photos the brand already owns.

## 2. Tokens

Sampled with PIL from the brand's own files on 2026-11-15 (`assets/web/products/*-1.webp` corner and label pixels; `assets/web/brand/logo-1.webp`). Refero has no captured styles for us (`library/references/refero/README.md`: manual only), so the balance check is against research reference 8, Partake Foods (pastel ground + one saturated ink per product), and every text pair below was contrast-checked (WCAG ratio in the comment).

```css
:root {
  /* ── bottle (the constant) ── */
  --paper:   #fffaf3;  /* DERIVED: page base, the cream bottle lightened; bright, never grey */
  --bottle:  #f4ebe4;  /* sampled: bottle shoulder, fragrance-detergents-1 (0.2 h) — cards, sheets */
  --bottle-2:#e9d9ca;  /* sampled: bottle body shade — hairlines on paper, pressed states */

  /* ── rooms: ground = the exact flat background of that room's hero photo ── */
  --sky:     #b5ddff;  /* laundry ground, fragrance-detergents-1 / fabric-conditioner-1 */
  --blush:   #fed1d0;  /* floors & bath ground, disinfecting-floor-cleaner-born-good-1 */
  --butter:  #ffea8d;  /* kitchen ground, dishwash-gel-born-good-1, all-in-one-kitchen-cleaner-1 */
  --lilac:   #c6c0e2;  /* hands ground, plant-based-gentle-hand-wash-1 */

  /* ── labels: the colour band on each pack (fills, waves, never small text) ── */
  --label-blue:   #61b1d6;  /* laundry label */
  --label-coral:  #f87f7d;  /* floor cleaner label */
  --label-yellow: #f2c879;  /* dishwash / kitchen label */
  --label-lilac:  #866a9c;  /* hand wash label */
  --label-red:    #d63248;  /* repellent label (white text on it 4.76:1) */

  /* ── inks ── */
  --ink-deep: #13312a;  /* DERIVED: logo green taken to near-black; 13.0:1 on paper, 9.8 on sky, 10.2 on blush, 11.6 on butter, 8.0 on lilac */
  --navy:     #022f5d;  /* sampled: laundry label lettering; 9.4:1 on sky — laundry room headings */
  --leaf:     #33ad8d;  /* sampled: logo green; fills and icons only (white on it 2.8:1, so never under text) */
  --forest:   #0b6b55;  /* DERIVED: logo green darkened; white text 6.46:1, on paper 6.0:1 — every primary button */

  /* ── starter surface names (default = laundry room) ── */
  --bg: var(--paper);
  --ink: var(--ink-deep);
  --metal: var(--label-blue);     /* the active room's label colour: waves, progress, chips */
  --haze: var(--sky);             /* the active room's ground */
  --accent-line: var(--bottle-2);
  --focus: var(--forest);
  --room-ink: var(--navy);        /* display headings inside a room panel */

  /* ── type: Google Fonts only ── */
  --display: "Young Serif", Georgia, serif;                        /* lower-case headings; echoes the soft serif on every label ("laundry detergent") */
  --kinetic: "Bricolage Grotesque", system-ui, sans-serif;         /* job words on the wave; variable wdth 75–100, wght 200–800, opsz */
  --body:    "Bricolage Grotesque", system-ui, sans-serif;         /* same family at opsz 14, wght 400/600: one file for body and kinetic */
  --mono:    ui-monospace, "SF Mono", Menlo, Consolas, monospace;  /* computed figures only: ₹/litre, loads, "computed" tags (system font, 0 KB) */

  /* ── motion ── */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --ease-wave: cubic-bezier(.45, 0, .2, 1);   /* liquid: slow start, soft settle */
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;

  /* ── shape: the bottle is soft ── */
  --radius-card: 22px;
  --radius-pill: 999px;
  --tap: 48px;                                   /* every button and pill */
}

/* rooms: set on <html data-room> by the hero wave, the collection and the product page */
:root[data-room="laundry"] { --haze: var(--sky);    --metal: var(--label-blue);   --room-ink: var(--navy); }
:root[data-room="floors"]  { --haze: var(--blush);  --metal: var(--label-coral);  --room-ink: var(--ink-deep); }
:root[data-room="kitchen"] { --haze: var(--butter); --metal: var(--label-yellow); --room-ink: var(--ink-deep); }
:root[data-room="hands"]   { --haze: var(--lilac);  --metal: var(--label-lilac);  --room-ink: var(--ink-deep); }
```

**Rules.**
- Bright, never dark: page base is `--paper`; room grounds are the pastel photo grounds; there is no dark section anywhere, including the footer (it sits on `--bottle`).
- Text is `--ink-deep` (or `--navy` in the laundry room) on every surface. Brand green `--leaf` and the label colours never carry text under 24 px.
- Buttons: `--forest` fill, white text, 48 px tall, pill. Secondary: `--ink-deep` 1.5 px outline on transparent.
- Display face only for lower-case headings, set as the brand writes them ("toxins out, goodness in"). Kinetic face only for the four job words and the "have a clean day!" sign-off. Minimum text size 14 px everywhere; body 16 px.
- Product photos sit on their own ground, never on white or paper: a card's ground is that photo's sampled background (builder samples the corner pixel per image at build time and stores it with the image).

Google Fonts URL for the page `<head>`:
`https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=Young+Serif&display=swap` (preview only; production self-hosts both, §4)

**Logo:** `source/assets/web/brand/logo-1.webp` (516 × 102, green wordmark + "HAVE A CLEAN DAY!") as it is, on paper or a room ground. Never redrawn, never recoloured. **The wave** is a motif traced from the label foot (one SVG path, two strokes of colour), not the logo.

## 3. Motion principles

> Brief by the art director, completed by `revamp-motion-director` on 2026-11-15. Bar: KK's eclipse (one scroll gesture recolours the whole site, `library/motion/RECIPES.md`). Phone rules: `library/motion/MOBILE-PARITY.md`.

**Feel.** Liquid, not bouncy. Each wave rises on `--ease-wave`, eases off at the top and stops. Entrances take `--t-base` (600 ms), a room change takes `--t-slow` (1100 ms) when it plays by itself, and UI feedback takes `--t-fast` (240 ms). Nothing overshoots, springs or yoyos.

**Owner rules, as build rules**

| Rule | What it means in code |
|---|---|
| The opening plays by itself | The home hero intro (§4.1) and the collection header's wave foot (§4.6) run once after first paint, with no scroll needed, no loader and no gate. |
| Nothing moves at rest | No loops, no idle timers, no tickers. **The announcement bar does not auto-rotate:** it shows line 1, and lines 2–3 come up on tap/swipe or arrows (a change to the §5 shell row, needed for this rule). Don't use `lightSweep` (it has an idle sweep). Wave crests change phase only while a scroll or tap is driving them. |
| Effects only under the pointer or on scroll | Hover effects need `(hover: hover)`. Their phone version plays once when in view (it never needs a hover). |
| Bright, never dark | Every motion frame stays on paper or a room ground. No dimming overlays and no dark scrims behind the wave. |
| The buying path comes first | No moment hides, fades or delays the price, a buy chip, a CTA or the first product card. The LCP image and H1 are **never** animated from `opacity: 0`. Buy chips stay tappable during every wave (§4.1). |

**Stack** (no new npm dependencies)

| Layer | Use here | Notes |
|---|---|---|
| GSAP + ScrollTrigger | Hero wash (§4.1), proof split (§4.3, desktop), pour scene (§4.4), closing waves (§4.8) | Already in the starter. `ScrollTrigger.config({ ignoreMobileResize: true })` so the iOS address bar never re-measures the hero. |
| GSAP Flip | Hero end index (§4.1), wave sort (§4.6) | In the `gsap` package; the starter already imports it. |
| CSS sticky (`position: sticky`), not `pin: true` | Hero frame, PDP stage | No pin-spacer jumps on iOS. The scene is still scrubbed by ScrollTrigger (`scrub`, no `pin`). |
| CSS transitions + IntersectionObserver (`initReveals`) | Room tiles (§4.2), reveals, header recolour | 0 KB JS. |
| Cross-document View Transitions | Room wipe (§4.7) | 0 KB JS; a plain page load where it isn't supported. |
| Lenis | Desktop only, through a **dynamic import** inside `initLenis()`'s desktop branch | Phones never download it (saves 5.5 KB gz). |
| Video / WebGL / generated media | **None** | The flat photo grounds do the work (§1, R2/R15). Phase-2 upsell in §4. |

**How the room colour travels.** `lib/room.js` sets `<html data-room>` when the wash crosses the middle of the screen. The components that show it (header underline, bag badge, sticky bar, chips) transition their own `background-color`/`color` over 600 ms. **Do not** register or transition the `--haze`/`--metal` custom properties on `:root`: animating an inherited variable restyles the whole DOM every frame, which is too slow on a 4× slowed phone.

**Properties.** Animate `transform`, `opacity`, `clip-path` (static or brief) and SVG stroke only. Every wave mask is a pair of transforms: the outer box moves by `translate(0, p)` and the inner box by `translate(0, -p)` (NEW HELPER `maskWipe`, below). The edge moves while the content stays still, and it runs on the compositor with no repaint. Variable-font axes (`wdth`, `wght`) are scrubbed on **one** word at a time, set inside `contain: layout paint`.

**Reduced motion** (`prefers-reduced-motion: reduce`): no scrub, no sticky scene, no font stretch, no wipe. Every moment renders its **end frame**, listed per moment. Rooms change instantly on tap. **Save-Data** (`navigator.connection.saveData`): motion stays (it costs no media), but the three non-laundry hero photos load only when the visitor first scrolls or taps a room chip, and room-tile and pack-ladder photos stay `loading="lazy"` without `preloadNear`.

**Gates the builder runs:** `node engine/tools/motion-parity.js borngood home collection product` (phone pixel motion ≥ 60 % of desktop, ≤ 10 % long frames, CLS ≤ 0.1, 0 px overflow, reduced-motion pass) and `node engine/tools/cro-probe.js borngood` (hero chip and CTA inside the first phone screen at every snap point). Check on real screens too: Sarthak's MacBook Air at 2× and the 4K 30 Hz monitor.

## 4. Signature moments

One hero moment per page: **home §4.1**, **product §4.4**, **collection §4.6**. §4.2, §4.3 and §4.8 are quieter supporting beats on home; §4.5 and §4.7 are sitewide furniture. Everything else is a plain `[data-reveal]` (600 ms, `--ease-out`, 16 px rise, 90 ms stagger).

**Large-area check** (does the visitor *see* a change, not just smoothness): each moment lists the share of the screen that changes at its peak.

### 4.1 The Wave Wash (home hero): the page moment

- **Where:** Home §5 row 2. The visitor sees a cream bottle standing on a sky-blue ground, with the H1, CTA and proof line above (phone) or to the left (desktop), and the word "laundry" sitting on a label-blue wave at the bottle's foot. A buy chip shows "Fragrance Liquid Laundry Detergent · 1 L · ₹199 · 438 reviews · Add". As they scroll, a wave in the label's own shape rises from the bottom edge. Behind its crest the ground is already pink, the bottle is the floor cleaner, the word is "floors" and the chip is the floor cleaner's. The header and bag badge turn coral. Two more waves bring kitchen (butter) and hands (lilac). Then the four bottles shrink into a room index (two-by-two on phones, a row of four on desktop) and the page carries on.
- **Opening (plays by itself, once, about 1.4 s; nothing waits for it):**
  - **Paint:** the laundry photo, H1, CTA, proof line and chip are all in the server-rendered HTML and visible at first paint, with no fade.
  - **Wave:** after first paint (`requestAnimationFrame` after the hero image `decode()`, capped at 300 ms, never a gate), the resting wave rises from 64 px below the stage edge to its rest line under the bottle's foot over 1100 ms on `--ease-wave`. Its crest moves sideways by 40 px while it rises, then stops.
  - **Word:** "laundry" (Bricolage, `aria-hidden`; the room is named in the chip) goes from `wdth` 75 → 100, `wght` 300 → 700 and y 24 → 0 px over 700 ms on `--ease-out`, starting at 350 ms.
  - **Chip:** y 12 → 0 px over 600 ms on `--ease-out`, starting at 500 ms. Its opacity stays 1, so it is visible and tappable from the first paint.
  - **Room counter:** "01 / 04" and four small room chips (top-right of the stage, 48 px tap area) are static.
  - **Rest:** after that nothing moves.
- **Scroll (both sizes):** the section is tall and holds a sticky frame of exactly `100svh` (phones) / `100vh` (desktop). One GSAP timeline, scrubbed (`scrub: 0.6` desktop, `scrub: 0.3` phone), with the labels `laundry → floors → kitchen → hands → index`:
  - **Wash (each room change):** the next room's layer (ground + photo + word + chip) is revealed by `maskWipe` from the bottom (outer translateY 100 % → 0, inner −100 % → 0). A **wash crest** rides on its top edge: the label-foot wave SVG (two strokes, the outgoing room's `--metal` over the incoming room's label colour), 72 px tall on phones and 120 px on desktop. Its path slides −50 % sideways during the segment, and its height scales 1 → 0.6 as it reaches the top, so it settles instead of slamming.
  - **Words:** the outgoing word lifts −40 px and fades as the crest passes it. The incoming word's `wdth` goes 75 → 100 over the second half of the segment.
  - **Room flip:** at 50 % of each segment, `room.js` sets `data-room`. The header, bag badge and sticky-bar colour follow over 600 ms on their own transitions.
  - **Snap:** `snap: { snapTo: 'labelsDirectional', duration: { min: 0.25, max: 0.6 }, delay: 0.08, ease: 'power1.inOut' }`, so a scroll never stops half-washed. Every resting frame is one whole room.
  - **Room chips:** "01–04" chips jump to their label with `smoothScrollTo` (600 ms).
  - **Index (last segment):** the hands bottle shrinks from the stage into tile 04 (transform computed with `Flip.fit(stage, tile4, { getVars: true })` on refresh, then scrubbed), and tiles 01–03 rise in (y 40 → 0, opacity 0 → 1, 0.12 stagger). Each tile is its room ground + bottle + "01 laundry" + in-stock count + a 48 px "+" quick add, and the tile links to that room with the room wipe (§4.7). After the index the sticky frame ends and the page carries on to the trust strip.
- **Desktop:** copy is the left 5 columns and the stage is the right 7. The job word is set huge (`clamp(8rem, 20vw, 20rem)`, `--metal`) **across the whole width behind the bottle**. It is a layer above the photo, cut out by that room's **bottle silhouette mask** (see Media), so the bottle reads as standing in front of the type. Its `wdth` scrubs 75 → 100 and `wght` 300 → 800 through each room. Section length 100vh + 3 × 70vh + 60vh = **370vh**. Lenis is on.
- **Buy chip rule (phones, checked by `cro-probe`):** the chip is anchored to the sticky frame's bottom (`bottom: max(12px, env(safe-area-inset-bottom))`), so it is inside the first phone screen at every scroll position. Each room layer carries its own chip. The layer on top owns the taps wherever it has been revealed. Covered layers get `inert` once the crest passes 50 %, so a tap always hits the chip the visitor can see. In the index frame the four tiles' "+" buttons take the chip's place, and the CTA "shop all 43 products" stays in the copy block all the way through. The sticky "shop all" bar (§5 shell) only appears **after** the hero ends, so it never covers the chip.
- **Technique:** GSAP timeline + ScrollTrigger (scrub, label snap, no pin) on a CSS-sticky frame, NEW HELPER `maskWipe` for each wash, an inline SVG wave for the crest, Flip `fit` for the index, `room.js` for `data-room`. The crest and photos never repaint: transforms only.
- **Phone translation (< 768 px), same feel, same payoff:**
  - **Frame:** sticky `100svh` (never taller than the screen). The wash runs vertically, in the thumb's direction, so there is no horizontal travel.
  - **Length:** 100svh + 3 × 60svh + 50svh = **330svh**. Snap is the same as desktop.
  - **Layout at 390 × 664 svh** (Safari with its bars): header space 56 px, then a copy block of about 236 px (H1 30 px / 1.05 in 3 lines, sub 16 px in 2 lines, CTA 48 px, proof line 14 px), then the stage at about 356 px with the chip (64 px) overlaid at its bottom.
  - **Photo crop:** `object-fit: cover; object-position: 50% 100%`. That crops the top 94 px, which removes the "AS SEEN ON TV" badge on the laundry photo, and keeps the bottle foot at about 318 px.
  - **Job word:** 56 px, riding the resting wave across the bottle's foot, in front (no mask on phones).
  - **Short screens (`max-height: 620px`, e.g. iPhone SE at about 548 svh):** the sub line moves out of the frame to just under the hero, and the H1 drops to 28 px. The chip and CTA stay in the frame.
  - **Payoff frame:** the same as desktop: the four rooms washed through in turn, ending on the 2 × 2 room index with quick adds.
  - **Duration:** 1.4 s opening, about 1 s of thumb travel per room.
- **Reduced-motion end state:** no sticky scene and no stretch. The section is one `100svh` frame showing the **laundry room** with the chip, and the four room chips sit under the stage as 48 px tap buttons. A tap swaps the room at once (`data-room`, photo, word, chip). The 2 × 2 / 1 × 4 room index renders as a normal block under the frame. The opening wave sits at its rest line from the start.
- **Cost:** about 5 KB gz brand JS (hero) + about 0.6 KB (`maskWipe`, `room.js`). Main thread: transforms + one word's font axes per frame, `contain: layout paint` on the word. Media:
  - **Phone:** 4 photos at 480 w, about 12–15 KB each. The LCP image is about 14 KB, preloaded with `fetchpriority="high"`, and the other three load after first paint.
  - **Desktop:** 960 w, about 25 KB each, plus 4 silhouette masks of about 3 KB each.
  - **LCP risk: low**, if the hero markup is prerendered into the HTML (budget below). **Large area:** about 85 % of the phone screen changes in every wash.

### 4.2 Room tiles (home, shop by job)

- **Where:** Home §5 row 4. Six tiles (Clothing Care 10 · Household Cleaners 10 · Kitchen care 9 · Insect Repellents 3 · Refills & 5 L 12 · Bundles 3), each on its room ground with a pack photo. The label wave fills the lower half of a tile and the bottle lifts slightly, as if set into its own label.
- **Trigger and timing (desktop, `(hover: hover)`):**
  - **Pointer enter:** the tile's wave layer goes translateY 100 % → 48 % over 600 ms on `--ease-wave`, the bottle moves y 0 → −8 px over 600 ms on `--ease-out`, and the count line turns from ink to `--room-ink`.
  - **Pointer leave:** the same, reversed over 600 ms.
  - **Focus-visible:** the same as hover, for keyboard users.
  - **Click:** the room wipe (§4.7).
- **Technique:** CSS transitions on `.tile:hover` / `.tile:focus-visible`; no JS. Built on Underneat's `shop-by-need`, but the hovered tile **does not** widen (a 3 × 2 grid, so the layout doesn't shift).
- **Phone translation:** 2-column grid, all six visible (no rail). Each tile's wave rises once to 48 % when the tile is 60 % in view (`[data-reveal]` → `.is-in` drives the same CSS transition), 600 ms on `--ease-wave`, 90 ms stagger across a row. Press feedback: scale .97 over 120 ms. **Payoff frame:** the same: every tile at rest with its wave at 48 % and the bottle lifted.
- **Reduced-motion end state:** every tile shows its wave at 48 % and the bottle lifted, with no transition.
- **Cost:** 0 KB JS, about 1 KB CSS, 6 lazy photos (about 15 KB each on phones). LCP risk: none (below the fold). **Large area:** the 2 × 3 grid fills a phone screen, and about 45 % of every tile changes colour.

### 4.3 toxins out, goodness in (home proof wall)

- **Where:** Home §5 row 6. The brand's heading is set big in two lines. "toxins out," gets struck through by a hand-drawn wave line and drifts away; "goodness in" settles bold. Between them, the figures count to their values (72 %, 89 %, 2,976, 40 ml against 60 ml, 25 against 17 washes a litre), each with its source line.
- **Trigger and timing (desktop):**
  - **Split (scrubbed):** while the section moves from `top 80%` to `top 20%` (`scrub: 0.6`), "toxins out," moves x 0 → −6vw and "goodness in" moves x 0 → +6vw. The gap they open is where the fact grid sits.
  - **Strike (once, at 50 % in view):** the wave strike (SVG path, `--label-coral`, 6 px) draws through "toxins out," over 800 ms on `--ease-out` (stroke-dashoffset).
  - **Counters (once):** they count over 1100 ms on `--ease-out`, 120 ms stagger (NEW HELPER `countUp`).
- **Technique:** `scrub` (existing) for the split, a GSAP stroke tween for the strike, NEW HELPER `countUp`. Text is live HTML throughout (SEO and translation safe).
- **Phone translation:** no horizontal scrub, because the lines are stacked and short. `playInView(section, build, { replay: false })` at 50 % in view runs one 1.6 s scene:
  - **Strike:** the strike draws through line 1 over 700 ms, and line 1 slides x 0 → −16 px.
  - **Line 2:** "goodness in" rises 24 px → 0 over 600 ms, starting at 300 ms.
  - **Figures:** they count (1100 ms, 120 ms stagger), starting at 500 ms.
  - **Payoff frame:** the same: line 1 struck, line 2 settled, every figure at its final value with its source line.
- **Reduced-motion end state:** strike drawn, lines in place, final numbers. The HTML always holds the final number; `countUp` only counts from 0 once it starts, so there's never a "000 +" flash, which is Koparo's bug.
- **Cost:** about 1 KB gz (scene + `countUp`). Main thread: text changes on 5–6 small nodes for 1.1 s. No media. **Large area:** the full-width heading moves and gets struck, and 6 figures change. About 50 % of the phone screen.

### 4.4 Buy the bottle once (product page): the page moment

- **Where:** Product §5 row 3, below the buy block (the price and Add button are already in the first screen). A stage on the sky ground shows the 1 L bottle.
  - **Pour:** the 2L refill pouch tilts in over it, and an illustrated label-blue stream pours into a litre gauge beside the bottle.
  - **Ladder:** the photo then steps through the 3 L can, the 5 L can and the 2 L × 2 refills while a counter reads litres, loads at 40 ml and ₹ per litre (mono, "computed").
  - **End:** it lands on "We suggest buying our bottle only ONCE."

  All pack photos share the same flat `#b5ddff` ground (`fragrance-detergents-1, -22, -13, -18, -23`), so they swap with no visible edge.
- **Trigger and timing (desktop):**
  - **Layout:** a two-column section, about 100vh + 5 × 55vh. The stage on the left is CSS-sticky `100vh`. The 5 ladder rows on the right scroll past, each with its quick add.
  - **Beats:** each row reaching the middle of the screen drives one beat (ScrollTrigger per row, `scrub: 0.6`):
    1. **1 L bottle:** gauge 1 L, "₹199 a litre · 25 loads".
    2. **2L refill:** the pouch (`-22`) enters from the top right, y −60 → 0 and rotate 0 → −32°. The stream (two-stroke SVG path) draws down over 40 % of the beat, and the gauge's wave fill rises 1 → 2 L. Counters read ₹149.50 and 50 loads, plus "₹299 against 2 × 1 L at ₹398 (computed)".
    3. **3 L can (`-13`):** a 400 ms crossfade. Counters read ₹126.33 and 75 loads. Its badge corner is clipped (Media).
    4. **5 L can (`-18`):** ₹139.80, 125 loads.
    5. **2 L × 2 refills (`-23`):** ₹119.75, 100 loads. Then "We suggest buying our bottle only ONCE." rises word by word (`wordRise`) and the stage rests.
  - **Counters:** they tween from the previous value to the next over each beat (`countUp`, from → to).
  - **Active row:** gets a 3 px `--metal` wave underline.
- **Technique:** GSAP timeline scrubbed by ScrollTrigger (no pin; CSS sticky) for desktop, `crossfade` for the pack swaps, a GSAP stroke tween for the stream, NEW HELPER `countUp`, existing `wordRise`, existing `playInView` for phones.
- **Phone translation (< 768 px), no sticky stage beside rows:**
  - **Stage:** one inline stage, a 1 : 1 square of about 358 px, sits above a compact 5-row ladder.
  - **Play:** `playInView(stage, build, { threshold: 0.5 })` plays the same five beats as one 4.4 s timeline (0.7 s each, 1.2 s for the pour, 0.4 s for the closing line). The ladder row for the current beat highlights in sync, so the eye moves from scene to price.
  - **Tap:** tapping the stage replays it. Tapping a ladder row runs `tl.tweenTo(label)` over 600 ms, jumping the stage to that pack.
  - **Quick adds:** every row's quick add (48 px) works at every moment.
  - **Payoff frame:** the same: pouch over bottle, then the five packs with their ₹/litre, ending on the brand's line.
- **Reduced-motion end state:** the 1 L bottle with the 2L pouch standing beside it (no tilt, no stream), the gauge at 2 L, all five rows with their final figures, and the closing line shown.
- **Cost:** about 3 KB gz. Main thread: transforms + one stroke + text on 3 nodes. Media: 4 extra pack photos, lazy, about 15 KB each at 480 w (phone) and about 30 KB at 960 w (desktop), plus an inline SVG under 1 KB. LCP risk: none (below the fold; the PDP LCP is the gallery's first photo). **Large area:** the full stage changes 5 times (about 45 % of a phone screen), plus the ladder highlight.

### 4.5 The wave line (bag drawer and sticky bars)

- **Where:** the bag drawer's free-shipping line toward Rs. 299, drawn as the label wave filling left to right ("Rs. 49 below" while under, "free shipping unlocked" at the goal), and the sticky bars (home/collection "shop all 43 products"; product "Add to bag · ₹199" + "Buy now"), each with a static wave edge on top in `--metal`.
- **Trigger and timing:**
  - **Fill:** on every bag change, the wave fill moves to the new share with `maskWipe` on the x axis over 600 ms on `--ease-wave`, and the crest shifts phase 40 px *only during* the fill.
  - **Goal:** at the goal the label text crossfades over 240 ms.
  - **Sticky bar:** it slides translateY 100 % → 0 over 240 ms on `--ease-out` when its trigger is met (starter `lib/sticky-bar.js` + IntersectionObserver), and back on exit.
- **Technique:** NEW HELPER `maskWipe` (x axis), existing `crossfade`, starter `bag.js` / `sticky-bar.js` restyled. The wave edge is a static CSS `mask-image` (inline SVG data URI).
- **Phone translation:** the same build (the drawer is a full-width bottom sheet on phones). The sticky bar sits above `env(safe-area-inset-bottom)` with 48 px buttons. **Payoff frame:** the same (the fill reaching the goal).
- **Reduced-motion end state:** fill set at once and the label swaps; the bar appears with no slide.
- **Cost:** under 0.5 KB gz; no media. **Large area:** furniture by design (the drawer covers about 85 % of the phone screen when open, and the fill is the one moving element).

### 4.6 Wave sort (collection): the page moment

- **Where:** Collection §5 rows 1–2 and 4. The laundry room's page.
  - **On load:** the header's wave foot rises to rest under the title once (the page's opening).
  - **Chip tap:** tapping a job chip ("detergents (5)", "tablets (2)" …) sends one sky-and-blue wave across the visible grid. Behind it the cards re-order with matches first, and the chip's reason line (verbatim FAQ text) appears under the header.
- **Trigger and timing:**
  - **Opening:** the header wave foot goes `maskWipe` y 100 % → rest over 1100 ms on `--ease-wave`, after first paint (decorative; the H1 and count are static).
  - **Chip tap:** a wave band (sky body, `--label-blue` crest; 35 % of the grid's visible width, `pointer-events: none`, opacity .92) crosses the grid **left → right on desktop** over 700 ms on `--ease-wave`. `flipReflow` (600 ms, `power3.out`) starts 120 ms after the band, so cards move while the band passes.
  - **Reason line:** `crossfade` over 240 ms.
  - **Chip state:** the active chip fills with `--metal` over 240 ms.
- **Technique:** existing `flipReflow` (GSAP Flip) + `crossfade`, and NEW HELPER `maskWipe` for the header foot. The band is a single `transform: translateX` element positioned over the grid's on-screen rectangle (from `getBoundingClientRect`, clamped to the viewport), so it never runs off-screen.
- **Phone translation:** the same chip tap. The band crosses the visible grid **bottom → top**, in the thumb's direction, over 600 ms at 40 % of the visible grid height, with the same `flipReflow` 600 ms starting at +100 ms. The chips are a horizontal snap row (native swipe, not pinned). The first card stays inside the first phone screen (the header is 170 px or less). **Payoff frame:** the same: the sorted grid with matches first and the reason line under the header.
- **Reduced-motion end state:** cards re-order at once, the reason line swaps, the header wave foot sits at rest.
- **Cost:** about 1 KB gz brand JS. Flip ships in the starter's GSAP import (+9 KB gz over GSAP + ScrollTrigger; only this page uses it heavily). No media. LCP risk: none (the first card photo is the LCP; nothing over it animates on load). **Large area:** the band crosses about 40 % of the screen, and up to 10 cards move.

### 4.7 Room wipe (page transitions)

- **Where:** any navigation between home, collection and product (room tiles, index tiles, next-room tiles, cards). The new page rises up behind a wave-shaped edge in its own room colour, so moving through the store feels like one product family.
- **Trigger and timing:** on navigation, over 380 ms on `--ease-wave`.
  - **CSS:** `@view-transition { navigation: auto; }`.
  - **New page:** `::view-transition-new(root)` animates a wave `mask-image` (label-foot shape, `mask-size: 100% 200%`) from `mask-position: 0 100%` to `0 0`.
  - **Old page:** `::view-transition-old(root) { animation: none; }`.

  The destination paints its own `data-room` ground, so the wave is that room's colour for free.
- **Technique:** cross-document View Transitions, CSS only. Firefox and older browsers get a normal page load.
- **Phone translation:** the same (full screen, vertical, 380 ms). **Payoff frame:** the same.
- **Reduced-motion end state:** `@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }`, a plain load.
- **Cost:** 0 KB JS, about 0.6 KB CSS + mask. LCP risk: small. A view transition holds the new page's first render until it can snapshot, so the new page's LCP must still come from HTML (as above). Keep it ≤ 400 ms. **Large area:** 100 % of the screen.

### 4.8 have a clean day! (home closing CTA)

- **Where:** Home §5 row 12. "have a clean day!" in the kinetic face, full width. Under it, four wave bands rise one after another in sky, blush, butter and lilac, then rest stacked like the foot of a label, under the "shop all 43 products" button and the trust line.
- **Trigger and timing (desktop):** scrubbed from `top 85%` to `center center` (`scrub: 0.6`):
  - **Bands:** they rise in turn with `maskWipe` y 100 % → their rest offsets (0 / 18 / 36 / 54 px).
  - **Words:** `wdth` 75 → 100 and `wght` 300 → 800.
  - **CTA:** the button is static and visible from the start.
- **Technique:** `scrub` (existing) + NEW HELPER `maskWipe` + font-axis tween on one element (the `breatheType` pattern with `wdth`).
- **Phone translation:** `playInView(section, build, { replay: false })` at 50 % in view runs one 1.6 s scene. The bands rise in turn (each 600 ms on `--ease-wave`, 250 ms stagger) and the words stretch over 900 ms on `--ease-out`, line-wrapped in their own column ("have a / clean day!") so they never collide. **Payoff frame:** the same: four stacked bands under the stretched words.
- **Reduced-motion end state:** the bands stacked at rest and the words at `wdth` 100.
- **Cost:** about 0.7 KB gz; no media. **Large area:** the bands cover the bottom 40 % of a phone screen, and the full-width words change.

### Phone parity table

| # | Moment | Desktop technique | Phone technique (< 768 px) | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 4.1 | The Wave Wash | Sticky 100vh frame, scrubbed `maskWipe` washes, label snap, huge word behind the bottle (silhouette mask), Flip index 1 × 4; 370vh | Sticky **100svh** frame (exactly one screen), vertical washes, label snap, word on the crest, Flip index 2 × 2; 330svh; chip anchored in frame | Yes: 4 rooms washed through, ends on the room index with quick adds | ~5.6 KB gz JS; 4 × ~14 KB photos; transforms only |
| 4.2 | Room tiles | CSS hover: wave rises to 48 %, bottle lifts | Same wave once at 60 % in view, 90 ms stagger; press .97 | Yes | 0 KB JS; lazy photos |
| 4.3 | toxins out, goodness in | Scrubbed horizontal split + strike + `countUp` | `playInView` once: strike, line slide, rise, `countUp` | Yes | ~1 KB gz |
| 4.4 | Buy the bottle once | Sticky 100vh stage beside 5 scrolling ladder rows, scrubbed beats | Inline 1 : 1 stage, `playInView` 4.4 s, rows highlight in sync, tap row to jump | Yes | ~3 KB gz; 4 lazy photos ~60 KB |
| 4.5 | The wave line | `maskWipe` x fill in the side drawer; sticky bar slide | Same, in the bottom sheet; bar above the safe area | Yes | < 0.5 KB |
| 4.6 | Wave sort | Band left → right + `flipReflow` | Band bottom → top + `flipReflow` | Yes | ~1 KB + Flip (in GSAP bundle) |
| 4.7 | Room wipe | Cross-document View Transition, wave mask 380 ms | Same | Yes | 0 KB JS |
| 4.8 | have a clean day! | Scrubbed bands + `wdth` stretch | `playInView` once, 1.6 s | Yes | ~0.7 KB |

### New starter helpers (generic; add to `engine/starter/preview/src/lib/motion.js` through the engine, not only in this brand)

- `NEW HELPER maskWipe(outer, { axis = 'y', from = 1, to = 0, inner = outer.firstElementChild, ...tweenVars } = {}) → gsap.core.Tween | null`. Reveals content behind a moving edge using two counter transforms (outer `translate(from → to)` in %, inner the opposite), so content stays still and nothing repaints. Can be added to a scrubbed timeline. Reduced motion: sets `to` at once and returns null. Use for hero washes, wave fills, header wave foot and closing bands.
- `NEW HELPER countUp(el, { from = 0, to = parseFloat(el.textContent), duration = 1.1, decimals = auto, format = (n) => n.toLocaleString('en-IN'), scrollTrigger } = {}) → gsap.core.Tween | null`. The HTML holds the final value, and `aria-label` keeps it for screen readers while the digits tween. Reduced motion: no-op (final value stays).
- `breatheType` extension (generic, backward compatible): accept `axes: { wdth: [75, 100], wght: [300, 800] }` as well as the current `from`/`to` weight and optical-size pair.

### Media this plan needs (no generated media; nothing from another brand)

| Item | Source | How | Weight |
|---|---|---|---|
| Wave SVG (crest, strike, fills, wipe mask, bar edge) | Traced from the label foot in `products/fragrance-detergents-1.webp` | Builder draws one path in `assets/wave.svg` | < 1 KB |
| Bottle silhouette masks, 4 (desktop hero only) | **Derived** from the 4 hero photos: pixels that differ from the sampled flat ground form a 1-bit alpha mask | Build script (PIL, threshold against the ground value from `lib/data.js`); the photo itself is not edited | ~3 KB each (PNG 8-bit alpha, 960 w) |
| Badge removal | "AS SEEN ON TV" corner on `fragrance-detergents-1` and `-13` (and any other hero/ladder photo that has it) | Phone hero: crop by `object-position: 50% 100%`. Desktop and ladder: static `clip-path: polygon(…)` that cuts the badge box (≈ x > 82 %, y < 17 %; measure per photo); the flat ground behind is the same colour, so the cut is invisible | 0 |
| Video hero | **Not used.** No brand footage fits, and the flat-photo wash gives the read without 1–2 MB of video on 4G | — | — |

**Phase-2 upsell (not in the preview):** a real-time 3D cream bottle (one commissioned model, label textures swapped per room) for the desktop hero, the SŌM / Mana level. It must stay within the phone budget (pixel budget about 1.4 MP, render loop stopped off-screen; `LEARNINGS.md`), with the photo wash kept as the phone and fallback version.

### Performance budget (the phone floor is `MOBILE-PARITY.md` §2)

| Item | Budget (phone, 4G, CPU 4×) |
|---|---|
| JS gzipped per page | GSAP + ScrollTrigger + Flip ≈ 55 KB (starter) + brand animation ≤ 12 KB (well under the 25 KB cap) + app/sections ≤ 25 KB → **≤ 95 KB home and product, ≤ 100 KB collection**. Lenis is loaded only on desktop (dynamic import). |
| Hero media | **≤ 70 KB on phones**: LCP photo ≤ 15 KB (480 w webp, `fetchpriority="high"`, preloaded); the other 3 rooms after first paint. Desktop ≤ 120 KB including masks. No video and no WebGL. |
| Fonts | **≤ 2 families, self-hosted woff2, `font-display: swap` with metric-matched fallbacks (`size-adjust`) for CLS ≤ 0.1.** Young Serif (latin subset, ~25 KB, preloaded, it is the H1) + Bricolage Grotesque variable (latin + ₹ U+20B9, `wdth` 75–100, `wght` 300–800, ~60–80 KB, preloaded). **IBM Plex Mono comes out:** computed figures use `--mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace` (0 KB); §2 updated at approval. Don't use the Google Fonts URL in production. |
| LCP element | Phone: the laundry hero photo (or the H1 on short screens). Both **must be in server-rendered HTML** (prerender the hero section's `render()` into `index.html` at build; the engine's known 73–78 cost is client-side rendering). Target LCP < 2.5 s (live: 6.9 s). |
| Motion gates | ≤ 10 % long frames while scrolling the hero at thumb speed; CLS ≤ 0.1; 0 px overflow at 390 px; phone/desktop pixel motion ≥ 60 %. |

## 5. Pages

Page routes and live paths are in `../client.json`; the pre-chosen pages stay (Clothing Care holds the founding range; the fragrance detergent has the most reviews and photos). Every must-have row in `CRO-SPEC.md` §4 appears below ("Carries"). The first phone screen of each page follows `CRO-SPEC.md` §5. Patterns reused from `library/patterns/SECTIONS.md` are named in the Layout column (structure and logic only; look, copy and palette are new).

**Card data everywhere** (one component, `lib/components/store-card.js` pattern from Only What's Needed): photo on its own sampled ground, cropped to the pack (crop removes the "AS SEEN ON TV" corner badge where the pack allows; never edit the photo), short name, pack line (first in-stock variant), price and MRP as in `products.json` ("₹199 · MRP ₹319"), ₹ per litre where the pack is in litres (mono, "computed"), review count verbatim from `content/home.md` or the collection page (counts only; no stars except the fragrance detergent's verbatim 4.8), quick add "+" (48 px) that opens a pack sheet when the product has more than one in-stock pack. Sold-out products and the ₹0 `gift-wrapping` never appear. **Count rule:** in-stock, priced products in the collection (`collections.json` × `products.json`): all 43, Clothing Care 10, Household Cleaners 10, Kitchen care 9, Eco-friendly packs 13, 2L refills 12, Insect Repellents 3.

### Shell (every page)
| Section | Content (source file) | Layout | Carries |
|---|---|---|---|
| Announcement bar | 3 lines, **static (never auto-rotates)**, 32 px, ink on `--bottle`: shows line 1 "Free shipping above Rs. 299" (`pages__faqs.md`); lines 2–3 on tap, swipe or arrows: "Shipped within 1-2 business days" (`policies__shipping-policy.md`) · "Buy Any 3 for ₹499. Use Code: GET499" with a small "offer as on the live site" tag (`content/home.md`); 14 px | KK `announcement-bar` logic | S1 |
| Header | Logo; search icon visible on phones; bag with count; menu of 7 rooms with in-stock counts: Clothing Care 10 · Household Cleaners 10 · Kitchen care 9 · Insect Repellents 3 · Refills & 5 L 12 · Bundles 3 · Our story. No dead links, no Hand Wash (empty), no sold-out items (`navigation.json`, `collections.json`, `products.json`). Bag badge and the active-room underline take `--metal` | Underneat `header` (hide on scroll down) | S2, S4, S10 |
| Search overlay | Instant search over the 43 in-stock products with photo, price and quick add | KK `search-overlay` | S4 |
| Bag drawer | Line items with pack switch, qty, remove; **the wave line** (§4.5) toward "free shipping above Rs. 299" ("Rs. 49 below" stated); policy line "Damaged or wrong item? We replace it: tell us within 24 hours of delivery." (`policies__refund-policy.md`); help line "+91 75399 87773, Mon–Sat 9.30 am–6 pm"; Checkout shows "not in this preview" | starter `lib/bag.js`, KK `bag-drawer` | S3, S5 |
| Sticky phone bar | Home and collection: bottle-pill "shop all 43 products" after the hero. Product: "Add to bag · ₹199" + "Buy now" once the buy block leaves the screen | starter `lib/sticky-bar.js`, KK `sticky-atc` | S7, P18 |
| Footer | On `--bottle` (not dark): shop by room, Our company (About, Beyond the Bottle, FAQs, Contact, The Good Blog), policies (shipping, refund, terms, privacy), contact (care@borngood.in, +91 7539987773, Mon–Sat 9.30 am–6 pm, Hosur address), payment marks as on the live footer, Instagram @borngoodofficial, Facebook, YouTube; legal name Be Better Personal Care Private Limited; one "open questions" block for every `[needs client input]` | KK/Underneat `footer` | S5, S6 |
| Meta + events | Title/description per page from `pages.json` (collection meta rewritten whole, not cut mid-word); H1 on every page; `data-track` on every CTA, add, chip and form (`design/MEASUREMENT.md`) | starter `lib/track.js` | S8, S9 |

### Home
| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Bar + header | Shell | — | header follows `data-room` | S1, S2 |
| 2 | **Hero: The Wave Wash** | H1 (concept line for owner approval): "we make every cleaner in your home plant-based." Sub, verbatim: "safe for everyone in your family. Your pets included!" (`pages__about.md`). CTA "shop all 43 products". Proof line: "USDA certified · tested at Bureau Veritas · 2,976 reviews" (`pages__about.md`, `pages__reviews.md`). Rooms, each with its photo, job word and buy chip: **01 laundry** Fragrance Liquid Laundry Detergent, 1 L Bottle, ₹199, 438 reviews (`fragrance-detergents-1.webp`) · **02 floors** Disinfectant Floor Cleaner Liquid, 1 L Bottle, ₹199, 179 reviews (`disinfecting-floor-cleaner-born-good-1.webp`) · **03 kitchen** Plant-Based Dishwash Gel, 500ml Bottle, ₹139, 177 reviews (`dishwash-gel-born-good-1.webp`) · **04 hands** Gentle Hand Wash (Aromatherapy Infused), 5L Can, ₹579, 30 reviews (`plant-based-gentle-hand-wash-1.webp`). Counts from `content/home.md`; prices `products.json` | Pinned `100svh`; copy top, stage bottom (phone); copy left, stage right (desktop) | §4.1 | H1, H3 (index), H4 (buy chip) |
| 3 | Trust strip | 4 items, icons drawn as small waves: "Free shipping above Rs. 299 (Rs. 49 below)" (`pages__faqs.md`) · "Shipped within 1-2 business days from Hosur, TN" (`policies__shipping-policy.md`) · "Damaged or wrong item? We send a replacement" (`policies__refund-policy.md`) · "COD available, charges extra" (`pages__faqs.md`). Phone: 2 × 2 grid, 14 px | KK/Underneat `trust-strip` | — | H2 |
| 4 | Shop by job: room tiles | Clothing Care 10 · Household Cleaners 10 · Kitchen care 9 · Insect Repellents 3 · Refills & 5 L 12 · Bundles 3; each on its room ground with a real pack photo (repellents on `--blush` with the red-label spray) and a one-line reason from the brand's copy | Underneat `shop-by-need` (desktop hover grow; phone 2-col grid, not a rail, so all six are visible) | §4.2 | H3 |
| 5 | Best Sellers rail | Store label "Best Sellers" (collection `bestsellers`, 15 in stock); store cards with quick add; "shop all best sellers (15)" | KK `orbit-rail` structure, snap rail on phones with arrows on desktop | reveal | H4 |
| 6 | **toxins out, goodness in** proof wall | Heading verbatim (`content/home.md`). Figures, each with its line: "USDA Certified BioBased Product 72%" (fragrance detergent) and "89% BioBased" (toilet bowl and floor cleaners) (`products__fragrance-detergents.md`, `pages__caring.md`) · "tested at Bureau Veritas … at par or better than traditional detergents" · "40 ml a load, against 60 ml": 25 against 17 washes a litre, as in the brand's "47% more washes" image (`fragrance-detergents-5.webp`) · plastic neutral with The Disposal Company, and the pledge to recycle "TWICE" the plastic sold (`pages__plastic-neutral.md`, `pages__about.md`) · "out": acid slurry, parabens, LAS, 1,4-Dioxane (`pages__caring.md`; sulphates and phosphates held until the client settles the wording, §6) · "in": citric extracts from citrus fruits, C18 palmitic surfactant from palm oil, glycerine from vegetable oil (`products__fragrance-detergents.md`). Link "see every ingredient" to the PDP table. Certificate slot: `[USDA listing / Bureau Veritas report — needs client input]` | Savor-style stacked display type (research card 6) over a 2-col fact grid | §4.3 | H5 |
| 7 | Buy the bottle once: refills, cans, bundles | Verbatim "We suggest buying our bottle only ONCE." (`pages__caring.md`). Ladder for the detergent: 1 L ₹199 · 2L refill ₹299 · 3L can ₹379 · 5L can ₹699 with ₹/litre (computed) and quick add. Bundles in stock: Fresh Home Collection ₹299 (MRP ₹508), Wardrobe Essentials ₹299 (MRP ₹498), Home Hygiene Essentials Bundle ₹599 (MRP ₹1,016) with "you save ₹" computed from MRP. Live offer tag: "Above ₹999: Get a freebie worth ₹199" (offer as on the live site) | OWN `shop-bundles` structure | reveal; pack ladder rows draw their wave once | H7 |
| 8 | the good feedback | 4 testimonials verbatim with names (Rukaiya Kanchwala, Gayatri Tampi, Nanditha Gopal, Arpitha Shetty) and their photos from the live page if in `source/`, else initials (`content/home.md`); summary "Based on 2976 reviews · 82% five-star (2446)" (`pages__reviews.md`); "also available at" Amazon, Flipkart, Blinkit, Instamart as text marks | KK `proof-line` + swipe cards on phones | reveal | H6 |
| 9 | Founder | "Mohit Belani (Founder & CEO)", origin line verbatim ("watched lakes and other water bodies around him foam-up…"), "Close to two decades in the textile processing industry", signed quote "We conceived and launched BornGood to help more people contribute to making our planet a better place…" (`blogs__the-good-blog__the-good-detergent.md`, 2021). `[Founder photo — needs client input]` | Underneat `founder` | words rise once | H8 |
| 10 | FAQ | 6 questions verbatim from `pages__faqs.md`: shipping cost, delivery time (shows the policy wording until §6 Q3 is settled), returns, how to use the detergent, sensitive skin, "What is the difference?" | KK `faq` (native `<details>`) | — | H9 |
| 11 | Capture | Email sign-up for "new launches and offers"; consent wording and any first-order offer `[needs client input]` (`pages__faqs.md` mentions a newsletter and first-purchase offers) | KK `capture` | — | H10 |
| 12 | Closing CTA: have a clean day! | Tagline in kinetic type; "shop all 43 products" + trust line | OWN `home-close` structure | §4.8 | H11 |
| 13 | Footer | Shell | — | — | S5, S6 |

### Collection (`clothing-care-laundry-products`, the laundry room)
| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Header (compact, ≤ 170 px on phones) | Breadcrumb Home / Clothing Care; H1 "clothing care"; "10 products"; one line from the page text: "plant-based clothing care products … coconut extracts, sugarcane extracts and RSPO certified palm oil" (`collections__clothing-care-laundry-products.md`). On `--sky` with a still wave foot; `data-room="laundry"`. No banner image | Underneat `collection-title` | wave foot settles once on load | C1 |
| 2 | Job chips + filter/sort | Chips: all · detergents (5) · fabric conditioner · stain & wrinkle · tablets (2), from product titles. Filter sheet: pack size and fragrance (variant options), price. Sort: featured, price low–high, ₹ per litre (computed) | OWN `shop-chips`; Underneat chips logic | §4.6 | C2 |
| 3 | Trust line | One line under the chips: "Free shipping above Rs. 299 · Shipped within 1-2 business days · Replacement if damaged" (sources as home row 3) | KK `trust-strip` (single-line variant) | — | C5 |
| 4 | Grid | 10 store cards, 2-col phone / 4-col desktop; first card inside the first phone screen. Concentrated Liquid Laundry Detergent shows its in-stock packs (1 L Refill ₹549), never "SOLD OUT" (`products.json`) | Underneat `collection-grid` | reveal per row | C3, C4 |
| 5 | Which detergent is mine? | Compare table, verbatim reasons (`pages__faqs.md`): Fragrance "everyday clothes, inner wear, bedroom linen and towels" · Colour Protect "dark and solid colours" · Anti Microbial "activewear" · Concentrated "10 ml" a load (`pages__caring.md`) · Fragrance Free (product name only). Columns: for, dose, from ₹, ₹/litre (computed), quick add | OWN `shop-compare` | rows reveal | C6 |
| 6 | Bundle | Wardrobe Essentials ₹299 (MRP ₹498, save ₹199 computed) and Laundry detergent 200ml trial pack ₹139 (MRP ₹169) (`products.json`) | OWN `shop-bundles` | — | C7 |
| 7 | Next rooms | Household Cleaners (10) and Kitchen care (9) tiles in their grounds | OWN `shop-next` | §4.7 room wipe on tap | C8 |
| 8 | Recently viewed | localStorage rail, hidden when empty | KK `recently-viewed` | — | C9 |
| 9 | Footer | Shell | — | — | S6 |

### Product (`fragrance-detergents`)
| # | Section | Content (source file) | Layout | Motion | Carries |
|---|---|---|---|---|---|
| 1 | Gallery + buy block | Breadcrumb "Clothing Care / Fragrance Liquid Laundry Detergent". Gallery: clean pack photos first (bottle, refill, cans: `fragrance-detergents-1, 22, 13, 18, 20, 23`), infographics after (`4–9`); swipe with dots on phones (≈ 290 px tall), thumbnails + zoom on desktop; the pack pill picks the matching photo. H1 "Fragrance Liquid Laundry Detergent"; "4.8 · 438 reviews" linked to reviews (`audit/before/product-mobile.png`); price "₹199 · MRP ₹319 · 37% off · Inclusive of all taxes" + "₹199 a litre · 25 loads (computed)"; Fragrance pills: Japanese Cypress · Brazilian Rosewood; Pack pills (only packs the feed has for that fragrance, nearest pack auto-selected): 1 L Bottle ₹199 · 2L refill ₹299 · 3L Can ₹379 · 5L Can ₹699 · 2 L x 2 Refills ₹479 (`products.json`); qty stepper; "Add to bag · ₹199" (`--forest`, 52 px) + "Buy now"; policy line "Shipped within 1-2 business days · Free above Rs. 299 · Replacement if damaged or wrong". Delivery block just under: dispatch, fee, "COD available, charges extra", pincode field `[serviceable pincodes — needs client input]`, payment marks as on the live footer | KK `product-main`, OWN `pdp-main` (buy block inside 844 px) | gallery swipe; pill change crossfades photo | P1–P12 |
| 2 | Highlights + what it cleans | 4 highlights from the brand's gallery image: "Effectively removes stains", "Safe for sensitive skin", "Makes clothes last longer", "Good for baby clothes" (`fragrance-detergents-4.webp`); stains from the FAQ answer: "turmeric, oil, grease, dirt / mud, tea / coffee, blood, wine, ketchup and ink"; "front load and top load machines and also for hand wash" (`products__fragrance-detergents.md`) | 2 × 2 tiles on `--sky` | reveal | P13, add-on "what it cleans" |
| 3 | **Buy the bottle once** | Pack ladder with ₹/litre and loads (computed: ₹199 / ₹149.50 / ₹126.33 / ₹139.80 / ₹119.75 a litre; 25 loads a litre at 40 ml), each row with quick add; refill saving "2L refill ₹299 against 2 × 1 L Bottle ₹398" (computed); "plastic content is 70% lower than that of traditional plastic bottles" (`products__fragrance-detergents.md`) | Pinned scene desktop; inline scene phone | §4.4 | add-ons: pack sizes/₹ per litre, refill saving, loads per pack |
| 4 | how to bathe your clothes | Heading from the brand's image (`fragrance-detergents-7.webp`); dose verbatim: "use 40ml (1 capful) for a normal load of 6-8 Kg's or 60ml (1.5 capfuls) for a heavily soiled load"; hand wash "40ml (1 capful) in 4 litres of water (for 8-10 items)"; caution line verbatim | 2 columns (machine / hand) | capful icons fill once | add-ons: how to use, safety line |
| 5 | Details + ingredients | Description verbatim (`products.json` `description_text`); USDA line and Bureau Veritas line beside each other with `[certificate — needs client input]`; 13-row ingredient table with "derived from" and "purpose"; fragrance notes; MRP and maker details (`products__fragrance-detergents.md`) | Accordions, ingredients open by default on desktop | — | P14, add-ons: ingredients, test evidence |
| 6 | Reviews | "4.8 · 438 reviews", histogram 360 / 63 / 5 / 2 / 8, the line "Some of the reviews shown are from related products the merchant grouped with this one.", 6 review texts verbatim with names as shown (`products__fragrance-detergents.md`); Judge.me widget slot | KK `product-reviews` | bars fill once | P15 |
| 7 | FAQ | 7 product questions verbatim (`products__fragrance-detergents.md`) | `<details>` | — | P16 |
| 8 | Pairs with | Plant-Based Fabric Conditioner (1 L ₹219), Fabric Stain Remover (100ml ₹129), Laundry detergent 200ml trial pack ₹139, Wardrobe Essentials ₹299 (`products.json`) | OWN `pdp-pairs` | — | P17 |
| 9 | Recently viewed + help | Recently viewed rail; "Questions? +91 75399 87773, Mon–Sat 9.30 am–6 pm · care@borngood.in"; share button (native share) | KK `recently-viewed` | — | P19 |
| 10 | Sticky buy bar | Shell | — | slides up with a wave edge | P18 |

## 6. Facts and gaps

**Rules.** Use only `source/` facts. Unknowns become visible placeholders such as `[Founder photo — needs client input]`, at most one short line per component above the footer; the full list sits once in the footer block. Computed figures (₹ per litre, loads, savings) are labelled "computed" in mono and never presented as the brand's claim.

**Verified outside the crawl (by the auditor, 2026-11-15).**
- "4.8" and "438 reviews" for the fragrance detergent: seen in `audit/before/product-mobile.png` and `product-desktop.png`. Quote with the grouping line.
- "Also available at" includes Instamart (Lighthouse image file names, `audit/report/SUMMARY.md`).
- Shipping fee and COD line are in `content/pages__faqs.md` (correction to the hand notes).
- Photo grounds and label colours in §2 were sampled from the brand's own image files in this run.

**Concept copy awaiting owner approval.** Home H1 "we make every cleaner in your home plant-based." (our line, built on "Our plant-based cleaners" and "At Born Good we are reinventing home care", `pages__about.md`). Fallback, verbatim: "Keep your clothes forever young and your home looking new. All with the power of nature." (`pages__about.md`). Job words (laundry, floors, kitchen, hands) are UI labels, not brand claims.

**The site must NOT say:**
- The name of any TV show, "Shark Tank", "Shark approved" or "As seen on TV" in text. Photos keep their baked-in badge only where a crop cannot remove it.
- A site-wide star average (not in `source/`); stars for any product except the fragrance detergent's verbatim 4.8.
- "5L cans from just Rs. 549" (no 5 L can costs ₹549 in the feed), "Buy any 3 Refills at ₹749", "Buy 3 for ₹699", Buy 1 Get 1, or any deadline, countdown, stock count or "limited" wording.
- "Zero toxins", "Hypoallergenic" or "Kills 99.9% germs" as headline claims (no test in `source/`; quote only inside the brand's own sentences where they appear). "Free from sulphates / phosphates" stays out of the proof wall until the client explains it against "Methyl Ester Sulphonate" and "Synthetic phosphonate chemistry" in the ingredient table.
- An arrival time ("3-5" or "5-7 working days") until the client picks one; use the dispatch line.
- That products can be returned for a refund outside the damaged/wrong-item rule.
- A WhatsApp link or number (none in `source/`).
- Hand Wash as a category (empty page); the dead concentrate URLs.

**Open client questions** (from `source/missing.md` and `CRO-SPEC.md` §2):
1. Which offers are live: GET499, 3 refills for ₹749, Buy 3 for ₹699, Buy 1 Get 1, freebie above ₹999 or ₹799; and the "5L cans from just Rs. 549" line.
2. The TV appearance: show, date, link, and what "Shark approved" refers to; or drop the badge.
3. Arrival time: 5-7 working days (policy) or 3-5 (FAQ).
4. Is free shipping above Rs. 299 (Rs. 49 below) still correct; the COD fee; COD by pincode; serviceable pincodes for the pincode check.
5. Checkout payment methods (UPI, cards, net banking, wallets, pay later).
6. WhatsApp: is +91 7539987773 on WhatsApp; care@ or support@ as the contact address.
7. Founder: is the 2021 Mohit Belani story current; a photo; an approved short quote.
8. Certificates: USDA BioPreferred listing, Bureau Veritas report, The Disposal Company seal, the anti-microbial lab test; what backs "Hypoallergenic" and "Zero Toxins".
9. Ratings: per-product averages; a Judge.me export with photos and permission; which products share the pooled 438.
10. Dose: 6-8 kg and 4 litres (product page) or 6-7 kg and about 15 litres (FAQ); doses and loads for other products.
11. The sulphate / phosphate wording against the ingredient table.
12. Price oddities: "1 L Bottle x 2" at ₹638 against 2 × ₹199; 3 L can cheaper per litre than 5 L; twin packs without a discount.
13. Brazilian Rosewood packs missing from the feed (3 L can, 2L refill, 2 L x 2 refills): permanent or out of stock.
14. Hand Wash: is the foaming range launching; product data if so.
15. Dead menu links: return the three concentrates or remove them.
16. Subscription and loyalty points (FAQ mentions both): do they exist.
17. Consent wording for email sign-up; any first-order offer.
18. Analytics baseline: add-to-cart and conversion rate.
19. The "Aquino Demo" font in use on the live site: licence (the preview does not use it).

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Shopify port:` comment naming its Liquid file.

**Store shell from the starter:** `lib/bag.js` (mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons. Restyle them in the One Good Bottle language (§4.5); do not rebuild them.

**Brand-specific build notes.**
- **Rooms:** one `lib/room.js` sets `<html data-room>`; every component reads only `--bg --ink --metal --haze --room-ink`, so the hero wave, the collection and the product page recolour the whole UI for free. Shopify port: a section setting "room" plus a small asset script.
- **Flat-ground trick:** at build, sample each used photo's corner pixel and store it as `ground` beside the image in `lib/data.js`; cards and hero stages set their background to that value so photo edges vanish. Crop with `object-position` toward the pack; do not edit or regenerate photos.
- **The wave:** one SVG path (`assets/wave.svg`) used as a `clip-path` for the hero wipe, the room wipe, the progress line and the sticky bar edge. Animate `clip-path`/`transform` only.
- **Curation and computed figures:** `lib/curation.js` holds room lists, the hero products, the compare reasons (with their source sentence in a comment) and the computed ₹/litre and loads (with the formula).
- **Images:** copy only the used files from `source/assets/web/` to `preview/public/img/`; `srcset` 480/960/1125; the laundry hero photo preloaded with `fetchpriority="high"` and rendered in the HTML; the other three room photos load after first paint.
- No new npm dependencies; no video, no WebGL, no generated media.

**Targets:**
- Design rubric ≥ 32/40; CRO checklist ≥ 17/20 with every ★ item met.
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95 (live: 16 / 25 / 46 and 71 / 75 / 78).
- Mobile LCP < 2.5 s (live 6.9 / 13.9 / 3.9 s). Tap targets ≥ 44 px (48 by token). Zoom allowed.
- No horizontal overflow at 390 px.
- Works in Safari, Chrome and Firefox.
