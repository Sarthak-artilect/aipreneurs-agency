# Only What's Needed — Design Direction: **Front of Pack**

> Status: **approved**, 2026-10-27 (Sarthak). Every agent building this site reads this file first. Locked.
>
> **Owner decisions:** (1) Concept A **Front of Pack**. (2) Hero headline **"Food meets democracy."** on the **1 kg Cocoa Whey pouch (blue)**. (3) The numbers that exist only in images (255,036 votes · 58/42 poll · 93.0/6.8/0.2% ingredients) are set as **live text, each with a source note** naming the image or file it comes from; nutrition values stay images. (4) Body font: **system-ui** (IBM Plex Sans dropped, per §3.5). (5) Build runs **locally**, not in a cloud session.
> Facts come only from `../source/`. Research: `../research/protein-clean-label-references.md` (patterns cited as R#). Audit: `../audit/report/` (issues cited as H-, C-, P-, S-). Quality bar: `library/benchmarks/kk/` (the Eclipse).

## 1. Concept

**Front of Pack.** OWN prints the whole truth on the front of every pouch, so the site *is* that label. You arrive at a studio-white shelf with one pouch on it and scroll. The camera pushes into the pouch until its pastel fills the screen. Then its printed label lifts off, unfolds along its own rules, and becomes the interface: ingredients, what's not inside, the 7 tests, the votes, the factory. Like KK's two skies, there are two worlds: **Shelf** (white studio, photographs) and **Label** (pouch pastel, black hairline rules, monospace).

### The three concepts weighed

| | **A. Front of Pack** (picked) | B. Batch Report | C. The Ballot |
|---|---|---|---|
| One-line pitch | The label is the interface: scrolling unfolds the pouch's front label into the whole site | The site is a lab report in 7 chapters, one per test | Food meets democracy: the site counts the votes, and the winning answer becomes the product |
| Hinge (brand's own data) | OWN Rule: "The nutrition label and the ingredient list will always be front-of-pack and larger than FSSAI's minimum font size 4 requirement" (`content/pages__our-story.md`); "Minimal ingredients in. Everything else left out. The full label sits on the front of pack." (`assets/web/brand/home-image-16.webp`); "World's Most Transparent Label" (`products/whey-protein-2-5.webp`); the founder's "Label Padhega India" campaign (`pages__our-story.md`); every pack shot on the contact sheet is a label (`source/contact-sheet.jpg`) | "Every batch tested. Every result public" + the 7 named tests (`content/product__whey-protein-2.md`, `pages__testing-proof.md`); "What if a batch fails a test? It doesn't ship." (`pages__faqs.md`); "7 Critical Lab Tests PASSED" printed on every pouch | "Food meets democracy." (`content/home.md`); "255,036 people voted for this." (`brand/home-image-19.webp`); the Whey 58% / Plant 42% poll (`brand/home-image-20.webp`); "84% of you voted for the name" (`pages__our-story.md`); "Built by Votes. You vote. We build." (`brand/home-image-18.webp`); the nav item "Vote now" (`navigation.json`) |
| Signature scroll transformation | **The Unfold.** The camera pushes into the pouch and its pastel floods the screen. The raster label lifts off and becomes live HTML, and its panels split apart along the printed rules into the page's chapters. The whole site flips from the Shelf world to the Label world | A scanner line runs down the pouch; each of the 7 tests stamps PASS; a "00/07" counter climbs | A split-flap counter rolls to 255,036 while the 58/42 bar fills; the winning bar folds into the pouch |
| Palette direction | Studio white + label black, with the 5 pouch pastels as product worlds | Lab white, ink, PASS green | Ballot paper, ink, plant lavender |
| Risk | Nutrition numbers exist only in label images. The HTML label must use text-sourced facts; numbers that are image-only stay as images until the client confirms them | `source/` has no per-batch result values (the reports sit behind `/habit/honest-report`, which was not crawled), so 7 chapters would be 7 identical PASS screens. It is MORPHO + Function Health: a category-leader clone | Only about 5 vote numbers exist, mostly baked into images. A vote UI that looks live implies a live vote we cannot run, and fake interactivity is the worst look for a brand built on honesty |

**Why A wins.** All three hinges physically live on the label. The "7 Critical Lab Tests PASSED" stamp is printed on it, the front-of-pack rule *is* the label, and the founder's public identity (Food Pharmer, Label Padhega India) is built on reading labels. The label also appears in every photo, so the transformation uses the brand's real pack instead of an illustration. B and C survive as chapters inside A: the PDP hero is B's stamp and home chapter 04 is C's counter. Nothing true is lost.

**Rejected:**
- **B. Batch Report.** There isn't enough distinct data for 7 chapters. It reads clinical and copies two of the research references (pattern 1 / MORPHO, Function Health). It is kept as the PDP "Seven Stamps" moment.
- **C. The Ballot.** This is the brand's best idea, but it has the thinnest data and the biggest honesty risk. It is kept as the home "Tally" chapter, with every number sourced (and dated once the client supplies dates).

### Why it fits this brand, from evidence
- **Catalogue:** the range is colour-coded by pouch: whey concentrate blue, plant lavender, isolate peach, yeast blush, unflavoured stone (`contact-sheet.jpg`; home grid `brand/home-image-9…13.webp`). The shop tabs already split by type: All Products · Whey Protein · Yeast Protein · Plant Protein · Bundles · Merch (`content/shop__all.md`). Each pastel becomes a *world* of the Label scheme.
- **Imagery:** every pack shot shows the front label first, with a scoop of powder beside it. The label is black line drawing on pastel (pie chart, rules, mono type). There is no lifestyle stock. The founder holds the pack (`products/yeast-cocoa-1kg-1.webp`).
- **Names and language:** protein grams lead every product name ("24g Whey Protein Concentrate", "26g …Unflavoured", `products.json`). Recurring words: "Nothing to hide.", "Proof Over Promises.", "Minimal ingredients in." (`brand/home-image-15…17.webp`), "Only what's needed".
- **Voice:** "Others hide the process. We build trust by showing everything." (`content/home.md` H2). "When we make mistakes, we'll own them and correct them with you." (`pages__our-story.md`). Plain, first-person plural, in a monospace lab-report style.
- **A rule the palette must obey:** "The colour of our packaging will never be green to trick you into thinking it is healthy." (`pages__our-story.md`). Green therefore appears only as a PASS state, never as a surface.

### Where the "ahead of the market" feel comes from (research synthesis)
| R# | Pattern | How it shows up here |
|---|---|---|
| 6 | Scroll-driven transformation | The Unfold (home), the Colour Code dock (collection), Seven Stamps (PDP) |
| 1 | Chaptered scroll + progress index | The label's 5 panels become home chapters 01–05, with a "01 / 05" mono index (MORPHO, research card 11) |
| 3 | Kinetic numeric readouts | Split-flap digits for 255,036, 24g and 7/7 (Otsuka CalorieMate, card 8) |
| 7 | Spec sheet inside a story | Every product card is a mini label: protein per scoop, scoop size where stated, 7/7 tests, ₹/kg |
| 9 | Manifesto shown with data | OWN Rules as label fine print that grows past the FSSAI minimum |
| 10 | App-like transitions | Label panels morph between pages via View Transitions (≤ 400 ms) |
| 14 | Stark palette | Lab white + label black, with the pastels as product codes |
| — | Kinetic display type | Archivo's width axis: headlines start condensed and widen as they enter ("larger than the minimum") |
| ✕ | WebGL, sound, hover-only effects | Left out (Indian 4G, muted Instagram traffic) |

## 2. Tokens

Colours are sampled from the brand's own pixels (a dominant-colour pass over the pack shots, 2026-10-27) and from the live CSS (`source/current-tokens.json`). Refero has no captured styles for this brand (`library/references/refero/README.md`: manual only), so contrast was checked by calculation instead. Every ink-on-pastel pair passes AAA.

```css
:root {
  /* Shelf world (studio) */
  --paper:      #FAFAF5; /* live CSS --athena-color-warm_white-2: label paper / studio white */
  --label-ink:  #111111; /* logo square + label print; 17.4:1 on paper */
  --ink-2:      #4A4A48; /* DERIVED: secondary text; ≥ 6.4:1 on paper and every pastel */

  /* Pouch pastels (product worlds), sampled from the pack shots */
  --whey:       #C3E4ED; /* whey concentrate cocoa, brand/home-image-11.webp (ink 13.95:1) */
  --whey-deep:  #79C7D3; /* infographic band, products/whey-protein-2-8.webp (ink 9.74:1) */
  --plant:      #D2DCF6; /* plant protein, brand/home-image-9.webp (ink 13.66:1) */
  --plant-poll: #C7D0EB; /* vote card background, brand/home-image-20.webp */
  --isolate:    #FAD5BB; /* whey isolate, brand/home-image-12.webp (ink 13.65:1) */
  --yeast:      #EDDAD3; /* yeast protein, brand/home-image-10.webp (ink 13.89:1) */
  --unflav:     #DDDCD2; /* unflavoured whey, brand/home-image-13.webp (ink 13.60:1) */

  /* Status: never a surface (OWN Rule: packaging is never green) */
  --pass:       #4CC85A; /* "PASSED" badge, brand/home-image-13.webp; fill only, ink text on it 8.2:1 */
  --pass-text:  #1E7A3C; /* DERIVED: small green text on paper, 5.01:1 */

  /* Starter surface names: SHELF scheme (default) */
  --bg: var(--paper);
  --ink: var(--label-ink);
  --metal: var(--whey);            /* current pack colour; set by data-pack */
  --haze: color-mix(in oklab, var(--metal) 45%, var(--paper));
  --accent-line: var(--label-ink); /* label hairlines: 1px solid ink, the brand's rules */
  --focus: #1D5F8A;                /* DERIVED from whey blue, 6.39:1 on paper */

  /* Type: Google Fonts only */
  --display: "Archivo", "Arial Narrow", sans-serif;     /* variable wdth 62–125 + wght: echoes the condensed bold logo; width is the kinetic axis */
  --body:    system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;    /* owner decision: no Plex Sans */
  --mono:    "IBM Plex Mono", ui-monospace, monospace;  /* the live brand font (--athena-font-family-brand: IBMPlexMono); labels, numbers, prices */

  /* Motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --ease-stamp: cubic-bezier(.2, 1.4, .4, 1); /* stamp press only: the one allowed overshoot */
  --t-fast: 200ms; --t-base: 500ms; --t-slow: 900ms;

  --radius-card: 0;    /* labels are ruled boxes, not rounded cards */
  --radius-pill: 999px;
  --rule: 1px solid var(--label-ink);
}

/* LABEL world: The Unfold sets <html data-world="label">; data-pack picks the pouch */
:root[data-world="label"]      { --bg: var(--metal); --haze: var(--paper); }
:root[data-pack="whey"]        { --metal: var(--whey); }
:root[data-pack="plant"]       { --metal: var(--plant); }
:root[data-pack="isolate"]     { --metal: var(--isolate); }
:root[data-pack="yeast"]       { --metal: var(--yeast); }
:root[data-pack="unflavoured"] { --metal: var(--unflav); }
```

Google Fonts URL (self-host the display and mono files and `preload` them, per `LEARNINGS.md`):
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap`

**Type rules:**
- Display (Archivo 800, wdth 75→110 kinetic) is for H1 and H2 only.
- Mono is for every number, price, label row, nav item and button.
- Body sans is for paragraphs.
- Mono headlines may use the live site's highlight-bar treatment, with text on a pastel block (`home-desktop.png`).

**Logo:** `source/assets/web/brand/logo-1.webp` is 82 × 79 px (a black square with the white wordmark). Use it at 40 px or smaller, and ask the client for the SVG. Never redraw it. `favicon-1.webp` is a 600 px dark variant; use it in the footer only if it reads.

## 3. Motion principles

**Tone:** precise, mechanical, printed. Things slide along rules, draw, stamp and count. Nothing floats or bounces. The only overshoot on the site is the stamp press (`--ease-stamp`).

### 3.1 Rules
| Rule | Detail |
|---|---|
| One hero moment per page | Home = The Unfold, collection = The Colour Code, product = Seven Stamps. Everything else is a quiet reveal (`initReveals`) or a one-shot readout |
| Easing and time | Entrances `--ease-out` over `--t-slow` (900 ms); state changes `--ease-inout` over `--t-base` (500 ms); presses and hovers `--t-fast` (200 ms). Scrubbed timelines use `ease: 'none'` per tween and `scrub: 0.5` |
| What may animate | `transform`, `opacity`, `clip-path`, and registered colour custom properties only. No scrubbed `filter`, `box-shadow`, `width/height` or `top/left`. The lift shadow is a pre-blurred pseudo-element whose opacity fades |
| Phones (< 768 px) | No pinned horizontal travel. Vertical stages use CSS `position: sticky` inside a tall section, not GSAP `pin`, with `100svh` stages so the iOS address bar never jumps. Rails are `scroll-snap`. `ScrollTrigger.config({ ignoreMobileResize: true })` |
| Desktop (≥ 1024 px, fine pointer) | Lenis smooth scroll (`initLenis`, already guarded). Phones and tablets keep native scroll |
| JS never gates content | Every section is server-rendered in its **end-state-readable** form. Hidden start states are applied only under `html.motion-ok` (set by JS) so a slow or failed script still shows the whole page. The LCP element is never hidden, faded or transformed at frame 0 |
| Init after LCP | Section `mount()`s that build ScrollTriggers run after `load` (or `requestIdleCallback`, 1.5 s timeout). Frame 0 of every scrubbed moment equals the static HTML, so the late start is invisible |
| Reduced motion | No scrub, pin, split-flap, stamp or Lenis. `data-world="label"` is set at load and every moment renders its end state (listed per moment below). View Transitions are switched off |
| Facts | Only numbers from `source/` animate: 255,036 · 58% · 42% · 84% · 70 · 7/7 · 24g · 5.2g. The counting element's final text is in the HTML, so screen readers, crawlers and no-JS readers get the real number. Nothing counts to a number that is image-only (93.0%, 6.8%, nutrition values) |

### 3.2 Tool choice (no new npm dependencies)
| Need | Tool | Why |
|---|---|---|
| The Unfold, Colour Code dock, Seven Stamps (desktop) | GSAP + ScrollTrigger + `Flip.fit` (all in `gsap`) | Multi-step scrubbed timelines with measured targets; already the baseline (55 KB gz with Flip) |
| Reveals, kinetic width, strike-outs, index fill | CSS transitions on `[data-reveal]` via `initReveals` | 0 KB, compositor-only |
| Pouch world recolour | `@property --metal { syntax: '<color>' }` + `transition: --metal var(--t-base) var(--ease-inout)` | Smooth recolour of every surface with no JS animation |
| Page changes | Cross-document View Transitions (`@view-transition { navigation: auto }`), ≤ 400 ms | 0 KB; Chrome and Safari 18.2+; Firefox does a normal navigation |
| PDP gallery to lightbox | Same-document `document.startViewTransition` | Native, 0 KB |
| Factory tour | `<video preload="none" poster>` that plays only on tap | No autoplay on 4G |
| Motion (motion.dev), WebGL, image sequences, AI video loops | **Not used** | GSAP is already on the page (no second engine). An image sequence for the Unfold would cost 1.5–3 MB on 4G for an effect transforms already give. WebGL: see the phase-2 note in §4 |

### 3.3 Page transitions
| From → to | What moves | Spec |
|---|---|---|
| Any → any | Root crossfade; the header and chapter index stay still (`view-transition-name: site-header`, `chapter-index`) | 250 ms `--ease-inout` |
| Card → PDP | The tapped card's pouch flies into PDP gallery tile 1 (`view-transition-name: pack`, set **only on the tapped card** in `pageswap` so names stay unique) | 380 ms `--ease-out` |
| PDP → collection (back) | Reverse of the above, using the stored handle | 380 ms |
| World colour | Pages share `data-pack` via `sessionStorage`, so the pastel persists across the navigation | — |

### 3.4 Interactions
| Element | Behaviour | Reduced motion |
|---|---|---|
| Buttons, chips | Press: `translateY(1px)` + rule thickens 1→2 px, 200 ms. No hover-only information | Same, instant |
| Label cards | Tap or click "Spec" slides the spec label up over the pouch along its top rule (`clip-path: inset(100% 0 0 0)` → `inset(0)`, 500 ms `--ease-inout`); desktop hover draws the card's top rule (scaleX 0→1, 500 ms) | Spec label swaps instantly |
| Filter chips | `flipReflow` on the grid (600 ms) | DOM change only |
| Header | `hideOnScroll` | Instant |
| Chapter index (home) | Sticky mono strip "01 / 05"; the active cell's 1 px underline scrubs scaleX 0→1 across its chapter; `aria-current` follows | Underline full, no scrub |
| FAQ / 7 test rows | Native `<details>`; height animates with `interpolate-size: allow-keywords` where supported | Native toggle |
| PDP sticky order bar | IntersectionObserver on the main Order Now; bar slides up (`translateY(100%)` → 0, 300 ms `--ease-out`) | Appears instantly |

### 3.5 Performance budget (target: mobile LCP < 2.5 s on Lighthouse's simulated 4G Moto G; the live site is 9.1–14.7 s)
| Item | Budget | How |
|---|---|---|
| **LCP** | Home ≤ 2.2 s, collection ≤ 1.8 s, product ≤ 2.2 s (mobile, simulated). Perf ≥ 85 (aim 90), TBT ≤ 150 ms, CLS ≤ 0.05 | — |
| **LCP element in server HTML** | Yes, on all 3 pages. Home: hero pouch `<img fetchpriority="high" loading="eager" decoding="async">`. Collection: the H1 text (pouch row is small). Product: gallery tile 1 `<img fetchpriority="high">` | **Prerender at build time** (fixes LEARNINGS open item 1, where 69–90 % of LCP was render delay from client-rendered sections). Each section's `render(data)` must stay DOM-free (string template) so a post-build Node step (or a Vite `transformIndexHtml` hook calling `ssrLoadModule`) writes every section's HTML into the page; `mount()` only attaches behaviour. At minimum the header, hero, chapter index and first product row must be in the HTML |
| **JS (gzipped, per page)** | ≤ 75 KB total: gsap + ScrollTrigger + Flip 55 KB, lenis 5.5 KB, app + sections ≤ 15 KB | One deferred module; no third-party tags in the preview (the port defers GTM, Facebook, Mixpanel and New Relic to idle, audit H-12) |
| **Hero media** | Home: pouch cut-out WebP 480 / 828 / 1200 w, `sizes="(max-width: 767px) 86vw, 44vw"`, ≤ 70 KB at 828 w. HD label crop 1600 w ≤ 110 KB, fetched on idle after LCP, never preloaded. Collection: 6 pouch cut-outs at 160 / 320 w, ≤ 12 KB each. Product: tile 1 at 828 w ≤ 80 KB | `<link rel="preload" as="image" imagesrcset imagesizes fetchpriority="high">` for the home and PDP hero only. Every image has `width`/`height`. Everything below the fold is `loading="lazy"` + `preloadNear` |
| **Above-the-fold transfer** | ≤ 250 KB (HTML + CSS + fonts + hero image); full page ≤ 1.2 MB, lazy | Critical CSS (tokens + header + hero) inlined, the rest in one stylesheet |
| **Fonts** | **2 families**, self-hosted woff2, Latin subset including `₹` (U+20B9; verify the glyph, or set `₹` in the fallback font): **Archivo** variable (wdth 62–125, wght 600–900) ≤ 45 KB; **IBM Plex Mono** 400 + 600 ≤ 2 × 18 KB. Preload Archivo and Plex Mono 400 only. `font-display: swap` with metric-matched fallbacks (`size-adjust`, `ascent-override`) on Arial Narrow and Courier New, so the swap causes no CLS | **Change from §2:** drop IBM Plex Sans; body copy uses `system-ui` (0 KB). Three Google families would block render, which is the engine weakness this budget fixes. No `fonts.googleapis.com` request at all |
| **Video** | 0 KB at load. The factory tour loads only on tap | `preload="none"`, poster ≤ 60 KB, lazy |
| **Runtime** | 60 fps scrub on a mid Android: at most 8 animated layers in the Unfold; `will-change: transform` only while the stage is active (toggled by `onToggle`) | Measure with the Performance panel at 4× CPU throttle before sign-off |

## 4. Signature moments

### Moments table
| # | Page | Moment | Technique | JS added | Media added | LCP risk |
|---|---|---|---|---|---|---|
| 1 | Home hero | **The Unfold** | GSAP ScrollTrigger scrub on a CSS-sticky stage + `Flip.fit` dock; `data-world` flip at 55 % | ~3 KB | 0 KB at load (the label layer reuses the hero image); +≤ 110 KB HD label crop on idle | Low: the hero `<img>` is the static frame 0 |
| 2 | Sitewide header | **Pouch worlds** | `@property --metal` colour transition; `data-pack` on `<html>` | < 0.5 KB | 5 inline swatches (CSS) | None |
| 3 | Sitewide H1/H2 | **Larger than the minimum** | `initReveals` + CSS transition on `font-variation-settings` (wdth 62 → 100) | 0 | 0 (same Archivo file) | None (H2s only, below the fold) |
| 4 | Home ch.02, PDP §6 | **Strike-out** | `initReveals` group + CSS `::after` rule, scaleX 0→1 | 0 | 0 | None |
| 5 | Home ch.04 | **The Tally** | `NEW HELPER flapCount` + existing `meterFill` | ~0.8 KB | 0 | None |
| 6 | Collection header | **The Colour Code** | GSAP ScrollTrigger scrub + `Flip.fit` into chip swatches; `flipReflow` on filter | ~2 KB | ≤ 72 KB (6 cut-outs, 320 w) | Low: the H1 is the LCP |
| 7 | PDP §4 | **Seven Stamps** | Desktop: ScrollTrigger pin + scrubbed reading line; phone: CSS-sticky reading line + per-row `onEnter`; `flapCount` 0/7 → 7/7 | ~1.5 KB | 0 (stamp is inline SVG/CSS) | None (below the buy panel) |
| 8 | PDP, phones | **Sticky order bar** | IntersectionObserver (KK `sticky-atc` pattern) | < 0.5 KB | 0 | None |

---

### 4.1 The Unfold (home hero, signature)
**Where:** home §2. At frame 0 the visitor sees the Shelf world: a studio-white page, the H1 "Food meets democracy.", the mono line "Every batch tested. Every result public", the live "7 Critical Lab Tests PASSED" stamp, two CTAs, and one whey-blue pouch (1 kg cocoa) standing on the shelf. Scrolling pushes the camera into the pouch. Its pastel floods the screen, the printed label lifts off and becomes live HTML, and the label's five ruled panels slide apart along their rules and dock into the chapter index "01 What's in · 02 What's not · 03 Tested · 04 Voted · 05 Made". The site has flipped to the Label world.

**Layers (all in the server HTML, 6 animated):** ① pouch cut-out `<img>` (LCP) · ② flood: a full-bleed `--metal` div with `clip-path: circle()` · ③ raster label: the **same image file** clipped to the front-label rectangle (`clip-path: inset(…)`, so 0 extra bytes), swapped to the 1600 w crop on idle · ④ live HTML label: 5 ruled panels positioned over the printed panels, tilted to match the pouch (about −1.5°) · ⑤ hero copy · ⑥ the 5 chapter index cells (dock targets).

**HTML label panels, text facts only:** 01 "Whey Protein Concentrate · 24g protein/scoop · 5.2g BCAAs" (`product__whey-protein-2.md`) · 02 "No artificial or natural flavours, no artificial sweeteners, no colours, or any other fillers" (`products.json`) · 03 "7 Critical Lab Tests PASSED" (printed on the pouch) · 04 "Built by Votes." (`brand/home-image-18.webp`) · 05 "Every batch tested. Every result public". The printed percentages and nutrition values stay in the raster layer and are never re-typed.

**Trigger and timing:** section height 180 vh on phones, 220 vh on desktop; stage `position: sticky; top: 0; height: 100svh`. One ScrollTrigger, `start: 'top top'`, `end: 'bottom bottom'`, `scrub: 0.5`, `fastScrollEnd: true`.
| Progress | Beat | Tweens (`ease: 'none'` unless noted) |
|---|---|---|
| 0 → 0.15 | Copy clears | ⑤ `y: -40`, `opacity: 0`; a mono cue "Scroll to read the label" fades first |
| 0 → 0.32 | Push-in | ① `scale` 1 → 3.2 (phone) / 2.6 (desktop), `transformOrigin` at the label centre; desktop also slides the pouch from the right column to the centre |
| 0.18 → 0.45 | Flood | ② `clip-path: circle(0% at label centre)` → `circle(150%)` |
| 0.32 → 0.50 | Lift | ③ scale 1 → 1.04, rotate −1.5° → 0°, shadow pseudo-element opacity 0 → 0.25; ① fades out under the flood |
| 0.42 → 0.52 | Raster becomes HTML | ③ opacity 1 → 0, ④ opacity 0 → 1 (aligned panel for panel, so it reads as the same label getting crisp) |
| **0.55** | **World flip** | `onUpdate` crossing 0.55 sets `<html data-world="label">` (and back below it), the KK Eclipse mechanism; `meta[name=theme-color]` follows |
| 0.52 → 0.82 | Unfold | ④ the five panels translate apart along their rules (x/y in rule directions only); each rule is a 1 px line that draws out to the screen edge (scaleX 0 → 1); panel numbers 01–05 appear |
| 0.82 → 1.0 | Dock | each panel `Flip.fit`s into its chapter index cell (scale + translate; recomputed on `ScrollTrigger.refresh`); the sticky index takes over and the stage releases into chapter 01 |

**Phone (390 px):** the same vertical sequence in 180 vh; no horizontal travel. At 0.52–0.82 the panels split into a vertical stack (not sideways) and then dock into the 5-cell index strip (5 × ~72 px fits 390 px). A mono **"Skip to products"** link is always visible in the stage's top-right corner and jumps to §4 (`smoothScrollTo`). CTAs sit at thumb height at frame 0.
**Desktop:** 220 vh with Lenis; the pouch starts in the right column, the H1 on the left.
**Reduced motion:** no pin or scrub; the section is normal height. The page loads in the Label world and the hero shows the pouch photo beside the HTML label laid out as a 5-cell ruled grid (each cell links to its chapter), with the chapter index static beneath.
**Fallback (no JS, slow JS, old browser):** the server HTML is the Shelf frame 0, which is a complete hero (H1, stamp, CTAs, pouch). The HTML label grid renders below it as a normal section, so nothing depends on the script.
**Cost:** ~3 KB of section JS; 0 KB extra at load; ≤ 110 KB HD label crop on idle. LCP risk low, provided the pouch `<img>` is never hidden at frame 0 and its scale starts at 1.
**Assets to make:** cut-out of `products/whey-protein-2-1.webp` (crop to the left ~78 % to drop the baked badge, then `engine/tools/cutout.js --threshold 150`), exported at 480 / 828 / 1200 w; and a 1600 w crop of the front label from the same file. Record the label rectangle and the five panel rectangles as percentages in the section's data so the HTML overlay lines up.

### 4.2 Pouch worlds (sitewide, supporting)
**Where:** header. Five small pastel swatches (whey, plant, isolate, yeast, unflavoured), each with a visually hidden product-type name. Tapping one recolours the Label world to that pouch.
**Trigger and timing:** tap → `data-pack` on `<html>`; `--metal` transitions over `--t-base` with `--ease-inout`. Stored in `sessionStorage` so it survives navigation. Home ch.04 forces `data-pack="plant"` on its own section.
**Technique:** CSS `@property` plus a 10-line handler. **Phone:** the swatches live in the menu sheet, plus a single current-pack dot in the header bar. **Reduced motion:** instant swap. **Cost:** < 0.5 KB, no media.

### 4.3 Larger than the minimum (kinetic type, sitewide)
**Where:** every H2 and the OWN Rule 4 line. Headlines enter condensed and widen to full width, a literal reading of the rule that the label is "larger than FSSAI's minimum font size".
**Trigger and timing:** on enter (`[data-reveal]`, `initReveals`); `font-variation-settings: "wdth" 62` → `"wdth" 100` (Rule 4 line goes to 125) over `--t-slow`, `--ease-out`. Once only, not scrubbed (re-shaping text every scroll frame is too costly on low-end Android).
**No CLS:** headlines are left-aligned and split into `white-space: nowrap` line spans laid out at their **final** width, so the left edge never moves and lines never rewrap.
**Phone:** same; the H1 in the hero does not animate (it is near the LCP). **Reduced motion:** final width. **Cost:** 0 KB.

### 4.4 Strike-out (home ch.02, PDP §6)
**Where:** a huge mono list on pastel: each thing the product doesn't contain, one per line. A black rule draws through each line in turn.
**Trigger and timing:** `[data-reveal-group="120"]`; each row's `::after` 2 px ink rule `scaleX(0)` → `scaleX(1)`, origin left, `--t-base`, `--ease-out`.
**Accessibility:** the list sits under a "What's not inside" heading and the rule is decorative, so it is not `<del>`. **Phone:** same. **Reduced motion:** rules already drawn. **Cost:** 0 KB.

### 4.5 The Tally (home ch.04)
**Where:** a plant-lavender chapter. A big split-flap counter rolls to **255,036** ("people voted for this."); below it two HTML poll bars fill to **Whey 58 %** and **Plant 42 %**; then "84%" for the name.
**Trigger and timing:** on enter at 60 % of the viewport, once. Digits roll over 1.4 s with a 60 ms stagger from the right-most digit, `--ease-out`; bars fill over `--t-slow` after the counter lands.
**Technique:** `NEW HELPER flapCount` (generic kinetic readout; useful for any brand with real numbers):
```js
/** Split-flap readout: rolls each digit column up to the number already in el's text. Separators stay still.
 *  Screen readers get the final text. Reduced motion or no IO: untouched. Returns the timeline. */
export function flapCount(el, { duration = 1.4, stagger = 0.06, start = 'top 60%', from = null } = {})
```
Poll bars use the existing `meterFill` (`.cmeter`) with widths set from the sourced numbers.
**Phone:** same; the counter is set at a size that fits 390 px (7 characters in mono at `clamp()`). **Reduced motion:** final numbers static, bars full. **Fallback:** the real numbers are in the HTML. **Cost:** ~0.8 KB, no media. **Fact note:** vote dates are unknown, so a `[vote date — needs client input]` line sits beside the counter.

### 4.6 The Colour Code (collection header, signature)
**Where:** collection §2–3. Under the H1 "Shop all", six cut-outs stand in a row on the white shelf: whey, isolate, yeast, plant, unflavoured, shaker. As the visitor scrolls, each one shrinks and slides into the sticky filter bar, where it becomes the colour swatch of its chip. The pouches *are* the filter.
**Dock map:** whey, isolate and unflavoured → **Whey Protein** (a 3-stripe swatch); yeast → **Yeast Protein**; plant → **Plant Protein**; shaker → **Merch**; **Bundles** gets a split whey-plus-shaker swatch and **All Products** a 5-colour bar (both drawn in CSS, not docked).
**Trigger and timing:** on load the row rises once (`[data-reveal-group="80"]`, `--t-slow`). Then one ScrollTrigger, `start: 'top top'` of the header, `end: '+=45%'` of the viewport, `scrub: 0.5`, no pin: each pouch tweens to its chip's swatch box via `Flip.fit` (recomputed on refresh), `ease: 'none'`; in the last 15 % the pouch crossfades into the swatch. Scrolling back up undocks them.
**Tap a chip:** sets `data-pack` (the band tiles and haze recolour via 4.2) and runs `flipReflow` on the grid (600 ms).
**Phone (390 px):** pouches are about 56 px wide in one row. The chip rail is a horizontal snap rail, scrolled to the start during the dock; a pouch whose chip is off-screen docks into the rail's right-edge fade mask (it scales down and fades there) instead of travelling sideways. The rail itself never animates horizontally.
**Reduced motion:** no row; the chips render with their swatches from the start. **Fallback:** the server HTML has the row and chips with swatches; the dock is pure enhancement.
**Cost:** ~2 KB JS; ≤ 72 KB media (6 cut-outs at 320 w, 160 w on phones). LCP is the H1 text, so the pouches are eager but not preloaded.
**Assets to make:** cut-outs of `brand/home-image-9…14.webp` (crop the baked badge, `cutout.js`), 160 / 320 w each.

### 4.7 Seven Stamps (product §4, signature)
**Where:** PDP §4, directly after the buy panel, in a full-width whey-blue section. The pack's top band, "7 Critical Lab Tests PASSED", rebuilt in live HTML, grows downward into a 7-row ruled batch report: the 7 tests in live order, each with its plain explanation. A thin reading line passes down the report; as it crosses each row, a PASSED stamp presses onto it and a mono counter in the corner steps 0/7 → 7/7. Every row links to the published results (`/habit/honest-report`).
**Trigger and timing (desktop ≥ 768 px):** pin 150 vh, `scrub: 0.5`. 0 → 0.15: the band unfolds into the report (`clip-path: inset(0 0 86% 0)` → `inset(0)`). 0.15 → 0.95: the reading line (1 px ink rule + mono "READING") travels top → bottom. Each row's stamp is **time-based, not scrubbed**: when the line crosses a row, the stamp plays once over 280 ms with `--ease-stamp` (scale 1.35 → 1, rotate −6° → −2°, opacity 0 → 1) and `flapCount` steps the counter. Stamps do not un-press on scroll up.
**Phone (390 px):** no pin. The reading line is a CSS-sticky 1 px rule fixed at 62 % of the viewport inside the section, so the rows scroll under it at native speed; each row's ScrollTrigger `onEnter` at `top 62%` presses its stamp. Row explanations are `<details>` so the report stays short.
**Reduced motion:** all 7 stamps pressed, the counter reads 7/7, no line. **Fallback:** the server HTML has all 7 rows with stamps pressed; JS resets them to unpressed only under `html.motion-ok`.
**Accessibility and facts:** the counter is `aria-hidden`; the section's heading reads "7 Critical Lab Tests PASSED" as text. The stamp says only PASSED (the brand's own word on every pouch); no result values, which are not in `source/`.
**Cost:** ~1.5 KB JS (shares `flapCount`); 0 KB media (inline SVG stamp). No LCP effect.

### 4.8 Sticky order bar (product, phones)
**Where:** PDP on phones: one 56 px bar with the short name, ₹3,899 and Order Now. It appears once the main Order Now scrolls out of view (P-12) and hides again when the buy panel or footer is in view.
**Technique:** IntersectionObserver (KK `sticky-atc` pattern); `translateY(100%)` → 0 over 300 ms `--ease-out`; `padding-bottom: env(safe-area-inset-bottom)`. **Reduced motion:** appears instantly. **Cost:** < 0.5 KB.

### Media and phase 2
| Item | Status |
|---|---|
| Video hero | **None.** The pack shots already carry the story, and the factory tour is the brand's own footage (tap to play only). No generated loop is needed, and no other brand's video is used |
| New media | Only derived cut-outs and crops of the brand's own pack shots (4.1, 4.6). **Do not AI-upscale the label crop:** an upscaler would redraw the label text and invent facts. If 1600 w looks soft, the live HTML layer covers the zoom. For any non-label upscale, use Nano Banana Pro, never Seedream/SeedEdit |
| WebGL | Not in the preview. **Phase-2 upsell:** a real 3D pouch whose front label peels and folds as a cloth mesh (three.js plus a commissioned pouch model), replacing layers ①–④ of The Unfold on desktop only |

## 5. Pages

Routes are in `../client.json`. Image paths below are relative to `source/assets/web/`. The pack shots carry a baked "7 Critical Lab Tests PASSED" badge on the right. Crop to the left ~78% before running `engine/tools/cutout.js`, and rebuild the stamp as live HTML.

### Home (`/`)
| # | Section | Content (source) | Layout (390 → 1440) | Motion |
|---|---|---|---|---|
| 1 | Announcement + header | "Download App to save 5%"; logo `brand/logo-1.webp`; All Products (6 children), Shop All, Why are whey prices increasing?, For you, Check test reports, Vote now (`navigation.json`); bag; pouch switcher | 36 px logo and a menu sheet on phones; ruled bar on desktop | `hideOnScroll` (Underneat `header` pattern) |
| 2 | **Hero: The Unfold** | H1 "Food meets democracy." (`home.md`; see decision 1); mono line "Every batch tested. Every result public" (`product__whey-protein-2.md`); live "7 Critical Lab Tests PASSED" stamp; CTAs Order Now → PDP and Check test reports → `/habit/honest-report`. Pack: `products/whey-protein-2-1.webp` cut-out (1 kg cocoa, bestseller) | Pouch centred, H1 above, CTAs at thumb height; on desktop, H1 left and pouch right | **Signature 1.** LCP = pouch `<img fetchpriority="high">` (H-1, H-2) |
| 3 | Chapter index | 01 What's in · 02 What's not · 03 Tested · 04 Voted · 05 Made | Sticky mono strip under the header, "01 / 05" | Index fills per chapter |
| 4 | Our Products (label cards) | The 6 home-grid products in `collections.json → home-grid` order: name (protein grams in the name), price, rating verbatim ("★4.1 · 76 reviews" etc.), yeast as "New launch · no ratings yet", ADD (`products.json`) | 2-column ruled grid; 3×2 on desktop | Cards rise as a group (`initReveals`) |
| 5 | 01 What's in | "Minimal ingredients in. Everything else left out. The full label sits on the front of pack." (`brand/home-image-16.webp`); whey line-up from `product__whey-protein-2.md` ("Whey Protein Concentrate · 5.2g BCAAs · 24g protein/scoop · Instantized with lecithin / Cocoa Powder / Stevia · Natural Sweetener · 0 Calories"); pie image `products/whey-protein-2-5.webp` | Label panel, image left and ruled rows right; stacked on phones | Rows print in one by one |
| 6 | 02 What's not | "No artificial or natural flavours, no artificial sweeteners, no colours, or any other fillers" (`products.json` highlights), split into lines | Huge mono list on pastel | Signature 4, Strike-out |
| 7 | 03 Tested | "Proof Over Promises. Every batch gets tested. Every report gets published." (`brand/home-image-15.webp`); the 7 tests with one-line plain explanations (`pages__testing-proof.md`); the "It doesn't ship." answer (`pages__faqs.md`); "All our tests are done by NABL-accredited labs like Eurofins"; image `brand/home-image-17.webp` (gloved hands; crop the caption) | 7 ruled rows, tap to expand; Check test reports link | Rows reveal. Stamps are the PDP's hero, so here they are static PASS ticks |
| 8 | 04 Voted: The Tally | "Built by Votes. You vote. We build." (`brand/home-image-18.webp`); "255,036 people voted for this." (`brand/home-image-19.webp`); "Should we co-create a whey protein or plant protein?" Whey 58% · Plant 42% (`brand/home-image-20.webp`); "42% of you asked for it. Whey went first. Plant was next." (same image); "84% of you voted for the name Only What's Needed" (`pages__our-story.md`); "70 trials to make our plant protein less chalky" (`brand/home-image-22.webp`); founder `brand/home-image-19.webp` (crop the text side); CTAs View Plant Protein Cocoa and Vote now → `/engage/` | Plant-lavender world (`data-pack="plant"` on this section); big counter, poll bars as HTML | Signature 5 |
| 9 | 05 Made | "Others hide the process. We build trust by showing everything." (`home.md`); Factory Tour poster `brand/video-poster-1.webp` (tap to play, `preload="none"`); "GMP-Certified Partner Facility" `brand/home-image-23.webp`, with the attribution line verbatim from `pages__manufacturing-details.md` | Full-bleed poster, attribution in mono below | Poster reveals; video plays only on tap |
| 10 | OWN Rules | The 7 rules verbatim (`pages__our-story.md`), numbered as label fine print | Ruled list; rule 4 (label size) set largest | Signature 3 on the rule-4 line |
| 11 | Founder | `products/yeast-cocoa-1kg-1.webp` (the founder holding the yeast pack on clean white); quote "We created change from the outside. Now we're co-creating food's future from the inside — with you." · Revant Himatsingka (Food Pharmer), Founder, Only What's Needed (`pages__our-story.md`); Our Story link | Photo + quote; stacked on phones | `wordRise` on the quote (KK `founder-note` pattern) |
| 12 | Promise band | "Cancel any time before your pack gets delivered." (`pages__faqs.md`); replacement within 7 days of delivery for wrong, missing or damaged products (`refunds-policy.md`); support@onlywhatsneeded.in · WhatsApp +91-9867805643 (`pages__faqs.md`); `[Delivery time and shipping fee — needs client input]` | 3 ruled cells; 1 column on phones | Static (KK `promise-band` / Underneat `trust-strip` pattern) |
| 13 | Closing CTA + footer | "Ready to try the protein that has Only What's Needed?" (`pages.json` banner title, H-13). Footer: Manufacturing, Our Story, Testing, FAQs, Returns & Refunds, Privacy Policy, Contact Us, Instagram (instagram.com/onlywhatsneeded), Blog, Terms; "© Food Pharmer Thinkerss Pvt. Ltd." `[year — confirm]` (S-6) | Paper, ruled columns | — |

### Collection: Shop All (live `/shop/all` → `/collections/shop-all/`)
| # | Section | Content (source) | Layout | Motion |
|---|---|---|---|---|
| 1 | Header | As home | | |
| 2 | **Header: The Colour Code** | H1 "Shop all" + the line "One stop place for all our products" (adapted from the page title in `collections.json`; C-2); pouch row, all cut out: `brand/home-image-11.webp` (whey), `brand/home-image-12.webp` (isolate), `brand/home-image-10.webp` (yeast), `brand/home-image-9.webp` (plant), `brand/home-image-13.webp` (unflavoured), `brand/home-image-14.webp` (shaker) | 6 pouches about 56 px wide in one row at 390 px; larger on desktop | **Signature 6**: the pouches dock into the filter chips |
| 3 | Sticky filter chips | The live page's tabs: All Products · Whey Protein · Yeast Protein · Plant Protein · Bundles · Merch (`shop__all.md`), each with its pouch swatch; real client-side filtering | Horizontal snap chips | `flipReflow` on filter (Underneat `collection-grid` pattern) |
| 4 | Which protein is mine? | 4 ruled tiles, facts only from the `products.json` highlights. Concentrate: "24g protein in each scoop". Isolate: "100% of the protein comes from whey protein isolate, no concentrate added" · "24g of protein from a 31g scoop". Plant: "Pea Protein Isolate & Brown Rice Protein Isolate, with all 9 essential amino acids" · 36g scoop. Yeast: "Dairy-free and vegetarian." · 38g scoop. A tap filters the grid (H-5, C-8) | 2×2 | Tile press |
| 5 | Grid (label cards) | 14 handles (`collections.json → shop-all`). Prices from `shop__all.md`: whey 1 kg ₹3,899 · yeast ₹2,299 · plant ₹1,799 · isolate 500 g ₹3,099 · unflavoured "(without lecithin)" ₹3,399 · shaker ₹699 · combos ₹4,398 / ₹2,399 / ₹3,998; whey 500 g ₹1,999 (`products.json`). Ratings exactly as the cards show them. ₹/kg computed from the listed prices. `whey-protein-3`, `yeast-cocoa-2kg`, `plant-cocoa-2kg` and `plant-cocoa-1kg-shaker-combo` show `[name and price — needs client input]` (C-3) | 2 columns on phones, 4 on desktop; every 6th tile is a full-width pouch-world band (KK `collection-grid` editorial-tile pattern) | Tap flips a card between pouch and spec label |
| 6 | Proof strip | "Every batch tested. Every result public" + Check test reports | One ruled line | — |
| 7 | Promise band + footer | As home | | |

### Product: 24g Whey Protein Concentrate | 1Kg Pack | Cocoa (live `/product/whey-protein-2` → `/products/whey-protein-2/`)
| # | Section | Content (source) | Layout | Motion |
|---|---|---|---|---|
| 1 | Header + breadcrumb | Home › Shop all › Whey Protein › this product, at the top (P-16) | | |
| 2 | Gallery | `products/whey-protein-2-1.webp` (tile 1, eager; P-2), `-12` (back label), `-11` (gussets), `-10` (scoop · shake · drink), `-6` (ingredient textures). The infographics move into the sections below (P-11). Alt text on every tile (P-13) | Full-width swipe on phones, stacked above the buy panel below 768 px (P-1); sticky column on desktop | Native snap |
| 3 | Buy panel | H1 title verbatim; "★4.5 · 1,396 reviews" (shared with the 500 g pack; say so); "59K units sold"; ₹3,899 (₹3,899/kg); the 4 highlights verbatim (`products.json`); 3-step picker Concentrate/Isolate · Cocoa/Unflavoured · 500g/1 Kg/2 Kg (`product__whey-protein-2.md`), with the 2 Kg price `[needs client input]`; Order Now; "View Test Results"; policy line (cancel before delivery · 7-day replacement); the EMI/UPI line as on the live page (`product-desktop.png`) | Ruled mono label block | — |
| 4 | **Seven Stamps: batch report** | "Every batch tested. Every result public"; the 7 tests in live order with their plain explanations (`pages__testing-proof.md`); every row links to `/habit/honest-report` ("View results for every test, for every batch"); the NABL / Eurofins line. Merges `TEST_RESULTS` and "7 Level Batch Testing" (P-7) | Full-width whey-blue world, 7 ruled rows | **Signature 7** |
| 5 | What's in it | The ingredient rows verbatim from `product__whey-protein-2.md`; images `products/whey-protein-2-5.webp` (pie) and `-6`; the nutrition table `products/whey-protein-2-7.webp` and amino profile `-8` as zoomable images; `[Nutrition per scoop as text, scoop size, servings, allergens — needs client input]` (P-4) | Label panel | Rows print in |
| 6 | What's not inside | The highlight line split into struck-out rows; `products/whey-protein-2-4.webp` as the fallback image | Mono list | Strike-out (signature 4) |
| 7 | The choices we made together | Section title verbatim (`pages.json`). The slides were not captured: `[Vote cards for this product — needs client input]`; Vote now link | Snap rail | — |
| 8 | Where we make our protein | `brand/video-poster-1.webp` (Factory Tour), `brand/home-image-23.webp`; attribution verbatim: the partner facility's WHO GMP, US FDA registration and 21 CFR Part 11 (`pages__manufacturing-details.md`) | Poster + 3 mono facts | — |
| 9 | Reviews | Summary only: "★4.5 · 1,396 reviews"; `[Review text and Real Feedback reels — needs client export]` (P-10) | Ruled summary + placeholder | — |
| 10 | FAQ | 4 Q&As verbatim from `pages__faqs.md`; the PDP's 10-question accordion is `[text not captured — needs client input]`; FAQPage JSON-LD (P-17) | `<details>` (Underneat `collection-faq` pattern) | Native |
| 11 | Pairs with | Metal Shaker (White), ₹699, "★3.0 · 31 reviews" verbatim; the combo "24g Whey Protein Concentrate 1kg + Stainless Steel Metal Shaker (White) 750ml", ₹4,398 | 2 cards | — |
| 12 | Sticky order bar | Short name · ₹3,899 · Order Now (phones) | One line, ~56 px | Signature 8 (KK `sticky-atc` pattern) |
| 13 | Footer | As home | | |

## 6. Facts and gaps

**Verified and usable (all in `source/`):**
- **Ratings,** exactly as on the live site: Whey Concentrate Cocoa ★4.5 · 1,396 (shared by the 500 g and 1 kg pages); Isolate ★4.6 · 50; Plant ★4.1 · 76; Unflavoured ★4.5 · 94; Metal Shaker ★3.0 · 31; Yeast none yet. The units-sold labels are the site's own ("59K units sold").
- **Vote numbers,** quoted as stated and attributed: 255,036 (home-image-19), 58% / 42% (home-image-20), 84% for the name (our-story), "70 trials" (home-image-22). None of them shows a date: `[vote dates — needs client input]`.
- **Testing:** the 7 tests and their explanations; "NABL-accredited labs like Eurofins"; "What if a batch fails a test? It doesn't ship."
- **Policies:** cancel any time before delivery; no returns; replacement within 7 days for wrong, missing or damaged products; refunds 5–7 days after the refund reference ID is shared (`refunds-policy.md`).
- **Image-only text used as captions** (home-image-15/16/17/18/20/22): read from the brand's own published images on 2026-10-27. The builder may set these lines as live text, with a code comment naming the image.

**Must NOT say:**
- Any certification as the brand's own. WHO GMP, US FDA registration, 21 CFR Part 11, DSIR, GFSI, Health Canada and SMETA belong to the **partner facility**; NABL belongs to the labs.
- Any numeric test result, nutrition value, ₹/serving or servings count as text until the client supplies the label data. The PDP label images stay images.
- Any review text, testimonial, rounded rating ("4.5+"), or "bestseller" claim beyond the units-sold label.
- Any health claim not worded exactly as on the site, or anything from the platform template leftovers (hair gummies, alopecia, ashwagandha).
- That voting is live on this preview. Vote modules link out to `/engage/`.

**Client questions (from `missing.md` and this direction):**
1. The nutrition panel as text, the scoop size in grams, servings per pack and the allergen statement (High).
2. Delivery areas, ETA and shipping fee, and a shipping policy page (Medium, S-3).
3. Names and prices of `whey-protein-3`, `yeast-cocoa-2kg`, `plant-cocoa-2kg` and `plant-cocoa-1kg-shaker-combo`, and the 2 kg whey price (Medium).
4. A review export and the "Real Feedback" reels; the "choices we made together" slides for each product.
5. Dates of the 255,036 vote, the 58/42 poll and the 84% name vote.
6. The logo as an SVG.
7. Confirm one canonical whey PDP (the 500 g and 1 kg pages share a review pool, P-5).
8. A legal review of the Terms of Service, which read as a platform template (S-5).

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`. **The store is not Shopify.** Each section's header comment is `Platform port:`, naming the Mosaic widget (or "custom component") instead of a Liquid file. Data comes from `source/products.json`, `collections.json` and `content/*.md`; images come from `source/assets/web/`.

**Widget mapping (light; Run B writes `IMPLEMENTATION.md`):**
| Preview section | Live widget (`pages.json → sections`) | Port |
|---|---|---|
| Hero: The Unfold | `MEDIA_BACKGROUND_WITH_CTA` | Custom component (scroll pin + layers); server-rendered `<img>` |
| Label cards / grid | `PRODUCT_CARD_GRID` | Same widget, custom card template |
| Chapters 01–02, OWN Rules | `MEDIA_SLIDER` / `CALL_TO_ACTION` | Custom rich-text panel |
| 03 Tested / Seven Stamps | `TEST_RESULTS` + `MEDIA_WITH_FOOTER_SLIDER` | Restyle `TEST_RESULTS` and merge the two |
| 04 The Tally | `MEDIA_SLIDER` "How Plant Protein was built with you" | Custom component fed by vote data |
| 05 Made | `MEDIA_SLIDER` + `BANNER` | Same widgets, poster-first video |
| PDP gallery / buy panel | `EXPANDED_MEDIA`, `PRODUCT_SUMMARY`, `PRODUCT_SWITCHER`, `INSTALLMENT_OPTIONS`, `PRODUCT_CALL_TO_ACTION` | Layout CSS fix (P-1) + restyle |
| FAQ | `ACCORDION` | Same widget + JSON-LD |

**Targets:**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- No horizontal overflow at 390 px.
- Works in Safari, Chrome and Firefox.
- The LCP image sits in the HTML-rendered part of the page. No WebGL.
