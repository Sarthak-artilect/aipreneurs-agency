# Artilect Designs — Design Direction v4: **Walk-Through**

> Status: draft, 2026-11-02. Every agent building this site reads this file first. It is locked once the owner approves it.

> **Owner-side decisions taken by the session, 2026-11-02 (win over §6 A1–A4).** (1) Hero film = the owner's original `site/public/video/hero-reel.mp4`, **uncut**, with its original poster `hero-reel-poster.jpg`, exactly as his live site plays it; the phone gets the same full film resized (720 wide, ≤ 3 MB), not a cut. No lite-mode guard, no frame-time guard, no `data-src` swap: `<video autoplay muted loop playsinline preload="metadata" poster>` with the source in the HTML; film must be playing within 3 s of load (gate m). (2) **Dock**, not Pin: a plain rectangular frame, transform + inset only, square corners, no mask or shape. (3) Project Management = Manchester · Built still; Sustainability = Saars Green walkthrough loop with caption naming the film only. One signature motion (Dock + index); everything else is a quiet reveal. The owner rejected "animation all over the home page".
> Scope: homepage only (`/`). Facts come only from `../source/` and `site/src/data/`; exceptions are in §6.
> Replaces v3 Three Doors (`archive/DESIGN-DIRECTION-v3-three-doors.md`, owner: "not worth it, the gate shape and that animation"), v2 The Room Opens (anonymous) and v1 As Built (−1/10). Kept from them: the fact-checked copy in `preview/src/lib/brand.js`, the banned claims, the measured image gate (L ≥ .38, p95 ≥ .73), the nav pill, Trust and Enquiry content.
> Research: `../research/futuristic-moves.md` (§3 film measurements, M1, M3, M7, M10, M11), `../research/premium-visual-references.md` (rules 1–8), `library/references/motionsites/techniques.md` (#2 fade seam, #3 liquid glass, #6 giant wordmark). Audit: `../audit/report/SUMMARY.md`.
> Gates: `RUBRIC.md` (owner downgrade gate a–f, engine bar gate g–m). Board: `concepts-v4.jpg`. Bench: `../audit/brand-bench.jpg`.
> **Not in this direction, by owner rule:** arches, gates, door shapes, SVG masks over the film, pinned mask runways, dark page grounds, graded rooms, retro palettes, Inter extralight, Gloock, Syne, Unbounded.

## 1. Concept

**Walk-Through.** The film never stops. It opens full-bleed, exactly as the old hero, then docks under the visitor's thumb into a tall panel while the three services rise beside it as a giant index. As each name takes focus the panel wipes to that service's own walkthrough film or built photograph. The spectacle and the service menu are one object, and nothing is ever cut into the film.

```
FILM full-bleed  →  THE DOCK  →  INDEX: Interior Design · Project Management · Sustainability  →  statement  →  how we deliver  →  work · films  →  trust  →  enquiry
first screen        1 screen     panel wipes per name, 3 screens (phone: 40 % sticky panel, list under it)   paper            oak line draws   rails          paper    petrol
```

**The hinge.** Artilect's signature deliverable is the walkthrough. It is step 3 of its own process ("3D Visual & Video Walk-Thru · 10–15 Days"), its clients' stated reason for choosing the studio, and the studio owns five finished walkthrough films plus the hero reel. No other Dubai studio in the research set puts moving space on the first screen and keeps it moving through the services. So the services are shown as moving rooms, and the one still among them is the built photograph that proves Project Management.

| Evidence | Source |
|---|---|
| "3D Visual & Video Walk-Thru · 10–15 Days: a 3D render pack and video walk-through issued to the client for an immersive view of how the concept comes to life" | `site/src/data/process.ts` |
| "their 3D video walk-throughs enable us to evaluate the customer experience in much greater detail compared to traditional 3D renderings" | `site/src/data/testimonials.ts`, Khalid Saffy, verbatim |
| Five walkthrough films exist: Gharnata, Café Delice, Marina Mall, Saars Green, Hessa; the site lists four under "Project films" with the labels Walkthrough · F&B / Retail / Concept | `site/public/video/`, `content/home.md` |
| The hero reel is 8 clips of the studio's own rooms, 24 s, 1440p | `site/public/video/hero-reel.mp4`, `research/futuristic-moves.md` §3 |
| Film brightness sits in the premium band: Gharnata L .47–.56, Saars interior .51–.56, Marina .58–.67; Hessa is too dim (.34–.44) | Frames measured this stage, `research/futuristic-moves.md` §3 |
| "Three capabilities, one studio", and three subheads already written: "Spaces that elevate experience", "Design intent, delivered on site", "Built in from the first decision" | `content/home.md` |
| "then we make sure they get built exactly as imagined": the built photograph in the index is that promise kept | `content/home.md`, audit "What to keep" |
| Owner: hero film kept and playing; three services unmissable with imagery, title, description, value, CTA; futuristic, premium, like the other engine brands | Owner brief, `HANDOFF.md` |
| Audit top fixes 1 and 3: all three services in the first viewport, each linked; services as image-led panels with a proof line | `audit/report/SUMMARY.md` |

**Where the "ahead of the market" feel comes from**

| Move | Learned from | How it shows up here |
|---|---|---|
| Film docks into a panel under scroll | Omniyat M10 (inset becomes the screen) and Exo Ape M11, both run in reverse | The Dock: 100 % → 42 % of the viewport, transform and inset only, the `<video>` untouched |
| Giant kinetic service names | Belgrade M8, KK `luna-header` `breatheType` | Mona Sans width axis 92 → 125 and weight 320 → 650 as a name takes focus; the index is the `<h2>`s |
| Sticky media panel beside a scrolling index | Studio-index pattern (Exo Ape, LPAS M5 phone bands) | One panel, three media, one film playing at a time |
| Liquid glass over film | MotionSites #3 (Asme teardown) | Three glass service rows on the first screen: title, one line, Explore. The only text that ever sits on the film besides the H1 |
| Three grounds per service | KK `sky-chapter`, Underneat `day-to-night` | Paper, Stone, Sage: pale, sampled from the rooms, never darker than the film (gate f) |
| Daylight page | `premium-visual-references.md` rule 1 | 10 of 10 premium sites use a light page. Petrol only on the enquiry band and footer |

**Three concepts considered** (`concepts-v4.jpg`)

| | **A · Walk-Through** (chosen) | B · Triptych | C · Film Worlds |
|---|---|---|---|
| Premise | Film docks into a panel; giant index beside it; panel wipes per service | Film fans out into three live panels, one per service | Three full-screen colour chapters (Petrol, Oak, Teal) with a giant name and a film inset each |
| Evidence | Walkthrough hinge above; one film at a time | "Three capabilities, one studio" | Bench method (Sarkar, KK) |
| Hero moment | The Dock | The fan-out | Chapter wipes |
| Palette | Paper · Stone · Sage, Ink, Teal | Paper, Ink | Petrol, Oak, Teal worlds |
| Risk | The dock crops the film's edges to a portrait panel; the owner must accept a crop as "uncut" (it is the same crop `object-fit: cover` makes on every phone) | Three decodes at once on desktop; reads as a card grid, "tidy" not futuristic; closest to the rejected v3 triptych | The Petrol chapter is a dark screen (owner rated dark −1/10); three 100vh colour fields echo v3's look; longest page |
| Verdict | **Chosen**: the only option that keeps the rooms large, bright and one-at-a-time on a phone, with clear service discovery and no dark screen | Rejected | Rejected |

**Honest bench reading.** Next to `brand-bench.jpg`, an outsider would call A and C futuristic and premium, and B tidy. A wins because C buys its drama with a dark world and three stacked colour fields, which is where v1 and v3 lost the owner.

## 2. Tokens

### 2.1 Colour

Sampled from the brand's own frames (k-means on `gharnata-9`, `gharnata-3`, `hero-saars-13`, `cafe-delice-9`, `marina-mall-20`, `hero-reel-7`, `pm-lead.jpg`, `sus-lead.jpg`, `work-lead.jpg`, this stage). The rooms are plaster, oak, concrete and planting; the grounds are those surfaces lifted to paint values, so the rooms stay the darkest and richest thing on the page.

| Name | Hex | Sampled from (raw average) | L (relative) | Use |
|---|---|---|:-:|---|
| Paper | `#F4F2ED` | Plaster ceilings `#E7E8E8`, `#E3E0E2`, `#DDD6CF` lifted | .889 | Page ground; Interior Design in the index |
| Stone | `#E6E1D8` | Concrete and plaster mids `#DCCDBC`, `#D4CBC0` lifted | .756 | Project Management in the index; Work band |
| Sage | `#DDE5DC` | Planting `#6E7751` and daylight `#C1D0E0` mixed into Paper | .765 | Sustainability in the index |
| Ink | `#0B1F22` | Teal-black, partner to the logo A | .012 | Text, buttons, index names |
| Petrol | `#063B44` | Logo hue deepened | .036 | Enquiry band and footer only |
| Teal | `#00C09F` | Logo, unchanged | .402 | Logo, enquiry button fill, focus ring on Petrol. **Nowhere else** |
| Oak | `#B98A5E` | Gharnata oak `#928272`, `#7C624F` lifted | .293 | Surfaces only: the delivery line, dividers. Never text |
| Muted | `#5A5A55` | Warm grey | .101 | Captions, one-liners |

**Contrast (WCAG, computed this stage)**

| Text on ground | Ratio | Rule |
|---|:-:|---|
| Ink on Paper | 15.22:1 | Pass |
| Ink on Stone | 13.08:1 | Pass |
| Ink on Sage | 13.15:1 | Pass |
| Muted on Paper / Stone / Sage | 6.20 / 5.33 / 5.40:1 | Pass, captions 13 px and up |
| Paper on Petrol | 10.93:1 | Pass |
| Teal on Petrol | 5.27:1 | Pass for the 52 px button only; body on Petrol is Paper |
| Ink on Teal (button label) | 7.33:1 | Pass |
| Teal on Paper | 2.08:1 | **Banned** for text and thin lines |
| Oak on Paper, Paper on Oak | 2.74:1 | **Banned** for text. Oak is a line, never a ground for words |
| Ink on glass row over the darkest reel frame (16 s, L .32): ground ≈ .86 | ≥ 12:1 | Pass. Glass is white at .80 opacity, so the film under it cannot push text below AA |
| White H1 on the film veil | ≥ 3:1 on 24 sampled frames | Builder solves the veil stop on real frames, as v3 §5.2; mock used `rgba(11,31,34,.62) → 0` over 62 % of the height |

**Refero check.** Not possible: `library/references/refero/catalog.json` has 0 styles (robots-blocked). Balance checked by eye against `brand-bench.jpg` and the measured premium grounds (`premium-visual-references.md`: Omniyat `#FFFFFF`, Aman `#F3EEE7`, AvroKO `#F7F5EF`).

**Gate (f) check.** Hero film mean L .51 moving, .56 on the poster frame; lowest ground is Stone at .756 relative (≈ .88 perceptual). No ground on the page is darker than the film except Petrol, which is confined to the last two bands.

### 2.2 Starter mapping (`preview/src/styles/tokens.css`)

```css
@font-face { font-family: "Mona Sans"; src: url("/fonts/mona-sans-var-latin.woff2") format("woff2"); font-weight: 200 900; font-stretch: 75% 125%; font-display: swap; }
:root {
  --paper:#F4F2ED; --stone:#E6E1D8; --sage:#DDE5DC; --ink-900:#0B1F22; --petrol:#063B44; --teal:#00C09F; --oak:#B98A5E; --muted:#5A5A55;

  /* starter surface names: default is Paper */
  --bg: var(--paper);
  --ink: var(--ink-900);
  --metal: var(--ink-900);          /* solid buttons */
  --btn-label: #FFFFFF;
  --haze: var(--stone);
  --accent-line: var(--oak);        /* lines only */
  --focus: var(--ink-900);
  --ink-soft: var(--muted);
  --line: rgba(11,31,34,.14);
  --glass: rgba(255,255,255,.80);   /* first-screen rows, chips */

  /* type: one variable family, two axes. No mono on this page */
  --display: "Mona Sans", system-ui, sans-serif;
  --body: "Mona Sans", system-ui, sans-serif;
  --mono: var(--body);
  --wdth-display: 125; --wdth-text: 100; --wdth-light: 92;

  /* motion */
  --ease-out: cubic-bezier(.16,1,.3,1);
  --ease-inout: cubic-bezier(.65,0,.35,1);
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;

  --radius-card: 0; --radius-pill: 999px; --radius-glass: 6px;
  --gutter: clamp(24px, 2vw, 30px);
}
[data-world="paper"]  { --bg: var(--paper); }
[data-world="stone"]  { --bg: var(--stone);  --haze: var(--paper); }
[data-world="sage"]   { --bg: var(--sage);   --haze: var(--paper); }
[data-world="petrol"] { --bg: var(--petrol); --ink: var(--paper); --metal: var(--teal); --btn-label: var(--ink-900); --accent-line: rgba(244,242,237,.3); --focus: var(--teal); --ink-soft: rgba(244,242,237,.78); }
```

The service index carries `data-world` on the section and swaps it per block (`paper` → `stone` → `sage`), as KK `sky-chapter` carries `data-sky`. The ground change is a 600 ms background transition on the section, not on `<html>`, so the header pill keeps Paper.

### 2.3 Type

**Mona Sans** (Google Fonts, variable: weight 200–900, width 75–125) for everything. Self-host one Latin woff2 (98 KB measured), preload it. No second family: the width axis gives the hierarchy, and the port keeps one font file.

**Why Mona Sans.** Tested at 84 px against Anybody, Bricolage Grotesque, Epilogue, Georama and Funnel Display on Paper with the real words (`scratchpad` type sheet, this stage). Wide Mona Sans reads as the free cousin of the wide grotesks premium interior names use for display (Kelly Wearstler sets Druk Wide, `premium-visual-references.md` row 12); Anybody read sporty, Funnel echoed the rejected Syne look, Bricolage read editorial. It sits apart from the bench: KK Instrument Serif, Underneat Fraunces, Sarkar Unbounded, OWN Archivo, AiPreneurs Clash. Its width axis is the kinetic axis for the index.

**Settings**

| Role | Width · weight · tracking | 1440 | 390 | Fit (measured widths in em, this stage) |
|---|---|---:|---:|---|
| Index name, active | 125 · 650 · −.035em, line .92 | 96 px, two lines for the two-word names | 46 px at width 118 | "Management" 6.931 em → 665 px of 672; "Sustainability" 6.825 → 655. Phone at 118: 6.725 → 309 px of 350 |
| Index name, inactive | 92 · 320 · −.02em | 40 px | 26 px | "Project Management" 8.165 em → 327 px |
| H1 | 112 · 620 · −.03em, line .96 | 56 px, max-width 820, three lines | 27 px, three lines | Sentence 31.26 em → 1,750 px / 844 px |
| H2 section | 112 · 620 · −.03em | 72 px | 44 px | "How we deliver" 7.107 em → 512 px |
| Glass row title | 110 · 600 · −.02em | 22 px | 17 px | "Project Management" ≈ 10.1 em → 222 px in a 452 px card |
| Duration figure (How we deliver) | 112 · 620 | 44 px | 34 px | |
| Service one-liner | 100 · 520 | 24 px | 18 px | |
| Value line | 100 · 400 | 17 px, line 1.5 | 15 px | |
| Body | 100 · 400 | 17 px, line 1.6 | 16 px | |
| Caption | 100 · 400 | 13 px | 13 px | Muted |
| Button | 100 · 560 | 16 px, 52 px tall | 16 px, 52 px tall, full width in the index | Tap ≥ 44 |
| Pull quote | 100 · 400 · −.015em | 34 px, line 1.18 | 24 px | |

Sizes in `vw` hold from 360 to 1920 and cap at the 1920 value. **Banned:** mono labels, uppercase tracked eyebrows, index numbers on the services, outlined or ghost type, weight under 300. Inactive names are smaller and lighter, never transparent.

**Logo.** Real SVG only: `site/public/brand/artilect-logo-dark.svg` in the Paper pill, `artilect-logo-white.svg` on Petrol. Copy to `preview/public/img/brand/`. Never redrawn or recoloured.

## 3. Motion principles

Written by the motion director, 2026-11-02, against the owner's v3 verdict ("the gate shape and that animation all over the home page is not worth it", "the video is not playing"). One transformation, then a quiet page.

| Principle | Rule |
|---|---|
| **One signature** | The Dock and the index it lands in are one object and the only transformation on the page. Everything after the index is a `[data-reveal]`, one `wordRise`, one line draw and one snap rail with in-view loops. No parallax, no tilt, no hover-only state, no masks, shapes, arches or seams, nothing bounces |
| **The film is never touched** | No mask, shape, filter, overlay or blend on any `<video>`. The Dock changes the `.film` wrapper only: a rectangular `clip-path: inset()` (square corners) and a `transform` on the video so the frame stays centred. The incoming service media is the layer that wipes; the film beneath pauses only once fully covered |
| **The film plays, full stop** | The hero `<video autoplay muted loop playsinline preload="metadata" poster>` has its `<source>`s in the prerendered HTML. No lite mode, no frame-time guard, no device or network guard, no `data-src` swap, no mount-after-load. The only two switches are user preferences: `prefers-reduced-motion: reduce` and `navigator.connection.saveData`, both of which pause it on the poster and show a play control |
| **Short runway** | The Dock is the only scrub on the page: one screen of scroll on desktop, .8 on the phone, `power2.inOut` on geometry, linear on fades. The index is not a scrub: desktop holds a sticky stage for 2.8 screens with three focus stops, the phone scrolls a native list under a 40 % sticky panel |
| **Focus, not scrub, for type** | A name changes state when a stop is crossed, never per pixel: `font-size`, `font-stretch` (wdth 92 → 125) and `font-weight` (320 → 650) transition together over `--t-base` 600 ms `--ease-out`. Three names, three stops, no jitter |
| **One film at a time** | Exactly one `<video>` is unpaused at any scroll stop: hero until covered, then the active panel layer, then the in-view inset or card. Every other `<video>` sits paused on its poster. Enforced by `loopSolo` (§4.9) |
| **Phones first** | Same story, same payoff frames. Panel ≤ 40 % of the screen, `position: sticky` only, no `pin: true`, `scrub: .25` without Lenis, `gsap.matchMedia` branches in one section file. Tablets in portrait take the phone branch |
| **Reduced motion, Save-Data, no JS** | The docked layout in flow: film poster (no JS: the film playing) in the panel, H1, all three names and their copy visible, every loop on its poster with a native `controls` bar. Nothing at opacity 0 (parity tool's reduced pass) |
| **Stack** | GSAP + ScrollTrigger; `lib/motion.js`: `scrub`, `coverFit`, `wordRise`, `hideOnScroll`, `preloadNear`, `settle`, `afterLoad` (existing) and `loopSolo` (new, §4.9); `lib/rail.js` arrows; Lenis desktop only. No Flip, no WebGL, no View Transitions in this preview (service pages are not built), no `doors.js` |

**Tokens used below.** `--t-fast` 240 ms · `--t-base` 600 ms · `--t-slow` 1100 ms · `--ease-out` `cubic-bezier(.16,1,.3,1)` (GSAP `expo.out`) · `--ease-inout` `cubic-bezier(.65,0,.35,1)` (GSAP `power2.inOut`). Scroll lengths are in screens of the device: 900 px at 1440×900, 844 px (`100svh`) at 390×844.

## 4. Signature moments

### 4.0 The moments

| # | Page · section | Moment | Technique | Phone | Cost (JS gz · media · LCP) |
|---|---|---|---|---|---|
| 1 ★ | Home · `#hero` → `#services` | **The Dock**: the full-bleed film insets into a tall panel; the three glass rows become the index names | `scrub()` on `.walk`, `clip-path: inset()` + `transform` via `coverFit`, FLIP by hand on three titles | Same scrub, `scrub: .25`, film docks to a 40 % top panel, list rises beneath | ≈ 7 KB · hero 17.8 MB desktop / ≤ 3 MB phone, streamed · LCP = poster `<img>` in HTML |
| 2 | Home · `#services` | **Index in focus**: the name crossing the stop grows 40 → 96 px, wdth 92 → 125, wght 320 → 650; ground Paper → Stone → Sage | ScrollTrigger stops toggle `is-active`; CSS transitions on `font-*` and `background-color` | Same, 26 → 46 px, wdth 92 → 118, stops at the 60 % line | ≈ 1.5 KB · 0 · none |
| 3 | Home · `#services` panel | **Panel wipe**: the service's own loop or still wipes up over the panel; one video plays | `clip-path: inset(100% 0 0 0)` → `inset(0)` 700 ms `power2.inOut`, `loopSolo` | Same wipe in the 390×336 panel | ≈ 2.5 KB (incl. `loopSolo`) · 2 loops ≤ 1.3 / .75 MB + 1 still ≤ 120 KB, lazy · none |
| 4 | Home · `#deliver` | **Delivery line**: an Oak line draws across the five steps; step 3's walkthrough inset plays | `transform: scaleX` 0 → 1, 1100 ms `--ease-out`, once; `loopSolo` on the inset | Line draws down (`scaleY`), inset full width | ≈ .5 KB · Café Delice loop 1.2 / .5 MB, lazy · none |
| 5 | Home · `#films` | **Film cards**: the card in view plays its 6 s loop, the others hold posters; snap rail | `loopSolo` ×4, `rail.js` arrows ≥ 768 px, `scroll-snap` | Snapped card plays, next card peeks | ≈ 1 KB · 4 loops ≈ 4.8 / 2.0 MB, lazy, in view only · none |
| 6 | Home · `#statement` | **Statement**: the brand's sentence rises word by word | `wordRise` (existing) | Same | 0 · 0 · none |

Quiet reveals, not moments: header pill (`hideOnScroll`, held through the walk), Selected work (`[data-reveal-group]` + snap rail, no tilt), Trust, Enquiry (`data-world="petrol"` ground, static), Footer. All use `[data-reveal]` with `--t-slow` `--ease-out`, shown at once under reduced motion.

### 4.1 The Dock ★

**What the visitor sees.** The film fills the screen with the H1 and three glass service rows over it. One screen of scroll: the Paper page rises around the film as its frame narrows to a tall panel on the right (phone: the top 40 %), the rows travel into the index as the three service names, the first name is already in focus with its line, value and button. The film has not stopped and nothing has been cut into it.

| | 1440×900 | 390×844 |
|---|---|---|
| **Trigger** | `scrub(el.querySelector('.walk'), { start: 'top top', end: () => '+=' + T, scrub: true })`, Lenis on | Same, `scrub: .25`, native scroll |
| **Scroll length T** | 1.0 screen = **900 px**. Set as `--travel` from `innerHeight` at mount; never recomputed on height-only resizes (phone bars) | **.8 screen = 675 px** |
| **Film cover box** (video element, `transform-origin: 0 0`) | 2560×1440 covers 1440×900 as **1600×900 at (−80, 0)** | 720×1280 covers 390×844 as **474.8×844 at (−42.4, 0)** |
| **Frame start → end** (`.film` `clip-path`) | `inset(0)` → **`inset(72px 24px 60px 744px)`** = 672×768 at (744, 72) | `inset(0)` → **`inset(0 0 508px 0)`** = 390×336 at (0, 0); 508 = `innerHeight − 336` |
| **Video start → end** (`coverFit(coverW, coverH, panel, [.5,.5])`) | scale 1 → **.853**, box 1365×768 at (397, 72) | scale ×**.822** (.659 → .542), box 390×693 at (0, −179) |
| **Eased band** | p .08 → .92 on `power2.inOut` for frame and video together | Same |
| **Viewport area changed** | 1 − (672×768)/(1440×900) = **60 %** outside the panel, plus the panel's own re-crop | 1 − 336/844 = **60 %** |

**Keyframes** (p = scroll y / T; everything not listed is linear in p)

| p | Desktop | Phone |
|---|---|---|
| 0 | First screen (§5.2). Rows glass, H1 and veil at 1 | Same |
| .00 → .12 | H1 opacity 1 → 0, y 0 → −24 px; veil opacity 1 → 0 | .00 → .15, same |
| .08 → .92 | Frame insets and video re-centres, `power2.inOut` (table above). The Paper ground of `#services` shows around the frame | Same band |
| .12 → .40 | Rows lose their glass: background, one-liner, "Explore" opacity 1 → 0; `backdrop-filter` class removed at .40 | .05 → .35: rows 2 and 3 fade whole (y −16); row 1 keeps only its title |
| .30 → .92 | **Rows → names (FLIP by hand).** Each row's title (22 px, wdth 125, wght 650) travels by `transform` from its row rect to its name rect in the docked list: row 1 to the active name (scale 96/22 = 4.36), rows 2–3 to the inactive names (scale 40/22 = 1.82). Targets measured once at mount from the list in its docked state (`settle()` re-measures after fonts) | Row 1's title to block 1's name (scale 46/17 = 2.71). No other FLIP |
| .50 → .85 | — | List opacity 0 → 1, y 24 → 0 |
| .84 → 1.00 | Crossfade at the same rects: titles 1 → 0, list 0 → 1 (names at their real sizes and axes; rows 2–3 relax from 125/650 to 92/320 as the real names take over) | Title 1 ↔ name 1 crossfade |
| .86 → 1.00 | Detail pane of block 1 rises y 24 → 0 with the list | — |
| 1.00 | **Docked.** Rows `visibility: hidden` + `inert`; header pill `data-hold` on since p 0 | Same; pill stays over the panel |
| y = T + .1 screen | Stop 1 → §4.3 wipe to Gharnata, caption fades in | Same (y ≈ 760) |

**How the list is already in place.** `#services` follows the sticky stage with `margin-top: -100svh; padding-top: var(--travel)`, so its ground sits under the film from scroll 0 and the list's docked position is reached exactly at y = T. During the dock the list carries `transform: translate3d(0, -(T − y)px, 0)`, which holds it at its docked spot under the fading rows, so FLIP targets are static and the crossfade is exact. Desktop: the list is `position: sticky; top: 0; height: 100vh` inside `#services`, whose extra `.index__run` (2.8 screens) keeps it stuck through the three stops. Phone: the list is static and flows under the stage; the stage's lower 60 % paints nothing and catches no taps (`clip-path` clips hit-testing).

**Phone translation.** Same scrub, same story: the film docks into a 390×336 panel at the top (39.8 % of the screen, under the pill), the list rises beneath, "Interior Design" lands at 46 px with its line, value and a full-width Explore button, "Project Management" sits at 26 px below. Payoff frame = AD sketch 1, "docked". No pin, no horizontal travel, nothing hover-only.

**Reduced motion / Save-Data / no JS** (`html:not(.live)`): stage static, not sticky. Desktop: two columns, H1 and the three rows as a plain list on the left, the panel with the film on the right (reduced and Save-Data: poster + play control; no JS: the film autoplaying from the HTML); `#services` in normal flow with `margin: 0`, each block with its own media in place (`controls`, poster). Phone: film panel on top, then H1, rows, blocks. Everything visible, every service linked.

**Cost.** JS ≈ 7 KB gz (`hero-dock/section.js`: layout, paint, state machine, probe API). Media: desktop `video/v4/hero-reel.mp4` 17.8 MB streamed from the HTML as on the live site; phone `video/v4/hero-phone-full.mp4` 2.97 MB streamed. Posters 120 / 50 KB WebP, preloaded. LCP = the poster `<img>` in the prerendered HTML; the autoplay stream starts at parse time but Chrome fetches video at low priority, so the poster, font and CSS land first (verify in the probe: LCP ≤ 2.5 s mobile Lighthouse).

### 4.2 Index in focus

| | Desktop | Phone |
|---|---|---|
| **Trigger** | One ScrollTrigger on `.walk`, `onUpdate` computes `active` from `scrollY` against the stops; `setActive(i)` toggles `is-active` on block i and `data-world` on `#services` | Same, stops from the list's measured layout |
| **Stops** (document y) | S1 = T + .1·900 = **990** · S2 = T + 1.0·900 = **1,800** · S3 = T + 1.9·900 = **2,610** · unstick U = T + 2.8·900 = **3,420**; `.walk` height = U + 900 = 4,320 | S1 = T + .1·844 ≈ **760** · S2, S3 = y where block 2's / block 3's name top crosses **60 % of the screen** (≈ T + 290, T + 690 with 40 px block padding) · tail `.4svh` so block 3 holds ≈ 420 px before the panel leaves; `.walk` ≈ 2,600 px |
| **Name, active** | `font-size` 40 → **96 px**, `font-stretch` 92 % → **125 %**, `font-weight` 320 → **650**, `letter-spacing` −.02 → −.035 em; `transition: 600ms var(--ease-out)` on all four | 26 → **46 px**, 92 % → **118 %**, 320 → 650 |
| **Name, inactive** | Back to 40 / 92 % / 320 over the same 600 ms | 26 / 92 % / 320 |
| **Detail pane** | `.detail { display: grid; grid-template-rows: 0fr }` → `1fr` + opacity, 600 ms `--ease-out`; the list stays vertically centred so the active entry opens around the middle | Always open (static list; name boxes carry `min-height` of the active two-line state so nothing below moves when a name grows) |
| **Ground** | `#services[data-world]` paper → stone → sage; `transition: background-color 600ms var(--ease-inout)` on `#services` only (the pill keeps Paper) | Same |
| **Line wrap** | Two-word names are `<span class="w">Project</span> <span class="w">Management</span>`: the only rewrap happens between words, once, mid-transition | Same |
| **Viewport area changed** | Names + detail ≈ 25 % + wipe 40 % + ground ≈ **70 %** | Panel 40 % + ground + names ≈ **60 %** |
| **Reduced motion** | No stops; block 1 carries `is-active` from the HTML; all details open; grounds static per block (`data-world` on each block instead) | Same |
| **Cost** | ≈ 1.5 KB gz · no media · `font-*` transitions relayout three short strings for 600 ms, three times on the page |

### 4.3 Panel wipe and the one-film rule

Layers in `.panel` (desktop 672×768 at (744, 72), phone 390×336 at (0, 0)), bottom to top: hero `.film` (clipped to the same rect once docked) · 1 Gharnata loop · 2 Manchester still · 3 Saars loop. Each service's media lives in its own `<article>` in the HTML (`<figure class="media">` with a poster `<img>`, a `<video controls muted playsinline preload="none" poster>` and a `<figcaption>`); in live mode `mount()` moves the three figures into `.panel` before any playback and strips `controls`. Layer i is visible iff `active ≥ i`.

**The swap, exactly** (`setActive(b)` from `a`):

| t | Step |
|---|---|
| 0 | If b > a: the top target layer b gets `visibility: visible`, its `<img>` poster at opacity 1, its `<video>` at opacity 0; `loopSolo.play(b)` is called (fetch starts now if not warmed). Intermediate layers a+1 … b−1 snap to `inset(0)` + `visibility: hidden` (covered). If b < a: the layer beneath, b, gets `visibility: visible` and `loopSolo.play(b)` resumes it from its paused `currentTime` (b = 0 is the hero film) |
| 0 → 700 ms | `gsap.to(layer, { clipPath: 'inset(0% 0 0 0)', duration: .7, ease: 'power2.inOut', overwrite: true })` for b > a; `'inset(100% 0 0 0)'` on layer a for b < a (the wipe drops). The layer beneath keeps playing under the wipe edge, so two videos overlap for ≤ 700 ms only during the wipe |
| on `playing` | Video opacity 0 → 1 over 400 ms linear (CSS). The poster is the loop's first frame, so the hand-off is invisible |
| 300 → 700 ms | Caption: old text out 0 → 200 ms, swap, new text in 300 → 700 ms (`.panel__cap`, 13 px Muted) |
| 700 ms (`onComplete`) | `loopSolo.settle()`: pause every panel `<video>` except the top visible layer, set covered layers `visibility: hidden` (the hero `.film` too, so it stops decoding). Idempotent, also run after any interrupted tween |
| warm-up | When scroll y ≥ S_i − 1 screen (phone .8): layer i's `<video>` gets `preload="auto"` + `load()` once; the Manchester `<img>` gets `loading="eager"` (as `preloadNear`). One warm-up in flight at a time |
| off-screen | `IntersectionObserver` on `.panel` (threshold 0): not intersecting → pause all; intersecting → `play(active)`. `visibilitychange` likewise |
| seam | Panel loops carry no `loop` attribute: at `currentTime > duration − .5` opacity → 0 over 500 ms, on `ended` `currentTime = 0; play()`, on `playing` opacity → 1 over 300 ms. The dip shows the poster = first frame, so the join reads as a dissolve. The hero reel keeps its plain `loop`, as on the live site |

**Phone translation.** Identical protocol in the 390×336 panel; the wipe runs bottom → top under the pill. Loops encoded for the panel's 1.16:1 crop (§4.8). **Reduced motion:** no wipes; each block shows its own poster in place with `controls`. **Cost:** ≈ 2.5 KB gz including `loopSolo`; Gharnata 1.20 / ≤ .75 MB, Saars 1.29 / ≤ .75 MB, Manchester WebP ≤ 120 KB; all fetched one screen ahead, never at load.

### 4.4 Delivery line (`#deliver`)

| | Desktop | Phone |
|---|---|---|
| **Trigger** | ScrollTrigger `start: 'top 75%'`, once → `.is-in` on the section | Same |
| **Line** | `.deliver__line` Oak, `transform: scaleX(0 → 1)`, `transform-origin: left`, **1100 ms `--ease-out`**; five steps `[data-reveal-group="120"]` stagger after it | Vertical: `scaleY`, origin top, same timing |
| **Inset** | Café Delice 6–12 s loop in column 3 via `loopSolo` (threshold .6, poster first, seam) | Full-width 16:9 under step 3, same rule |
| **Area changed** | ≈ 30 % (the band) | ≈ 30 % |
| **Reduced** | Line full, steps shown, poster + `controls` | Same |
| **Cost** | ≈ .5 KB · loop 1.2 / .5 MB + poster 40 KB, lazy | |

### 4.5 Film cards (`#films`)

| | Desktop | Phone |
|---|---|---|
| **Layout** | Four 16:9 cards, 332 px, in one row at 1440 (a snap rail with `rail.js` arrows below 1440) | Snap rail, 300 px cards, next card peeks |
| **Play rule** | Card 1 plays when the rail is ≥ 60 % in view; hovering another card hands play to it (`loopSolo`), click on the play chip toggles | The snapped card plays: `IntersectionObserver` with `root` = rail, threshold .6, highest ratio wins; tap the chip to toggle |
| **Transition** | Poster → video 400 ms on `playing`; previous card back to its poster 400 ms | Same |
| **Area changed** | 35 % | 50 % |
| **Reduced** | Posters + `controls` | Same |
| **Cost** | ≈ 1 KB · 4 loops ≈ 4.8 MB desktop / 2.0 MB phone, fetched 800 px ahead (`preloadNear` rule), one decode at a time | |

### 4.6 Statement (`#statement`)

`wordRise(el, { start: 'top 82%', stagger: .035, duration: 1.1 })`, both widths. Reduced: text static. Cost 0.

### 4.7 Phone parity table

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 1 | The Dock | `scrub` 1 screen, `clip-path: inset` + `coverFit` transform, 3-title FLIP, Lenis | Same scrub .8 screen, `scrub: .25`, 1-title FLIP, list rises, native scroll | Yes: film in a 40 % top panel, ID active with line, value, Explore | ≈ 7 KB shared; film ≤ 3 MB; 60 % area |
| 2 | Index in focus | Sticky list, three stops, `font-*` + grid-row transitions | Static list, stops at the 60 % line, `font-*` transitions only | Yes: 46 px name, Stone/Sage ground | ≈ 1.5 KB; three 600 ms relayouts |
| 3 | Panel wipe | 672×768 wipe up, `loopSolo` | 390×336 wipe up, `loopSolo` | Yes | 2 loops ≤ .75 MB + still |
| 4 | Delivery line | `scaleX` across | `scaleY` down | Yes | loop ≤ .5 MB |
| 5 | Film cards | Row / rail, hover hands play | Snap rail, snapped card plays | Yes | loops ≤ .5 MB each |
| 6 | Statement | `wordRise` | `wordRise` | Yes | 0 |

Gate: `node engine/tools/motion-parity.js artilect home --steps 36` PASS (phone motion ≥ 60 % of desktop, ≤ 10 % frames > 50 ms at CPU ×4, CLS ≤ .1, 0 px overflow, nothing invisible under reduced motion). Note the tool reports the dock and the index as one section, `hero`, because `#services` is nested in `.walk` (§4.9).

### 4.8 Performance budget (phone floor = `MOBILE-PARITY.md` §2)

| Measure | Desktop 1440 | Phone 390 | How |
|---|---|---|---|
| **JS gzipped** | ≤ **70 KB**: GSAP + ScrollTrigger 46.2 + Lenis 5.5 (dynamic) + page ≤ 18 | ≤ **64 KB** (no Lenis); page motion code ≤ 18 KB, under the 25 KB parity ceiling | `vite build` report |
| **Before the film** (HTML + CSS + JS + font + poster) | ≈ 320 KB | ≤ **260 KB**: HTML ≈ 20, CSS ≈ 12, JS ≈ 64, font 98, poster ≤ 50 | `weight-v3.mjs` pattern at 390 |
| **Hero media** | `video/v4/hero-reel.mp4` **17.8 MB**, the owner's original, 2560×1440, 24.1 s, streamed progressively (5.9 Mb/s; the first 3 s ≈ 2.2 MB) | `video/v4/hero-phone-full.mp4` **2.97 MB measured** (≤ 3 MB), 720×1280, 24 fps, full 24.1 s, no time cut (≈ 1.0 Mb/s; first 3 s ≈ 370 KB) | Both already in `preview/public/video/v4/` (session, 2026-11-02). Re-make with `ffmpeg -i hero-reel.mp4 -vf "crop=ih*9/16:ih,scale=720:1280" -r 24 -c:v libx264 -crf 31 -preset slow -an -movflags +faststart` if the crop moves. `hero-1280.mp4` (3.85 MB, 720p) is there as a lighter desktop option; not used while the owner rule stands |
| **Posters** | `video/v4/hero-poster-desktop.webp` 1920×1080 ≤ 120 KB from `video/v4/hero-reel-poster.jpg` (the owner's original, 411 KB; never served raw) | `video/v4/hero-poster-phone.webp` 720×1280 ≤ 50 KB, centre crop of the same poster | Both `<link rel="preload" as="image" fetchpriority="high">` with media queries, as v3 `index.html` |
| **Loops** (each) | ≤ **1.3 MB**: 1280×720, 24 fps, crf 28, 6 s, `+faststart`, no audio | ≤ **.75 MB** panel loops at 720×620 (`crop=ih*1.16:ih`), ≤ **.5 MB** card and inset loops at 640×360, crf 30 | Posters = first frame, WebP ≤ 40 KB |
| **Page total if fully scrolled** | ≈ 24 MB (film + 5 loops) | ≈ 6.6 MB (film + 5 loops), all loops lazy, one screen ahead, never in the first viewport | |
| **Fonts** | 1 family, 1 file: `mona-sans-var-latin.woff2` 98 KB, self-hosted, preloaded, `font-display: swap`, `settle()` re-measures FLIP targets on `fonts.ready` | Same | |
| **LCP element in HTML** | Yes: poster `<img>` inside `.film`, prerendered, preloaded | Yes | Lighthouse mobile perf ≥ 85, LCP ≤ 2.5 s |
| **Video decodes at once** | 1 (2 for ≤ 700 ms during a wipe) | 1 | Probe P4 |

### 4.9 Mechanics the builder must honour

```html
<section id="hero" class="walk" data-section="hero">                 <!-- height: U + 100svh; --travel set at mount -->
  <div class="walk__stage">                                          <!-- sticky top 0; 100svh; pointer-events none -->
    <div class="film">                                               <!-- absolute inset 0; clip-path scrubbed; pointer-events auto -->
      <picture><source media="(max-width:767px),(max-aspect-ratio:9/10)" srcset="/video/v4/hero-poster-phone.webp" width="720" height="1280">
        <img class="film__poster" src="/video/v4/hero-poster-desktop.webp" width="1920" height="1080" alt="" fetchpriority="high" decoding="async"></picture>
      <video class="film__video" autoplay muted loop playsinline preload="metadata" poster="/video/v4/hero-poster-phone.webp" aria-hidden="true" tabindex="-1">
        <source src="/video/v4/hero-phone-full.mp4" type="video/mp4" media="(max-width: 767px), (max-aspect-ratio: 9/10)">
        <source src="/video/v4/hero-reel.mp4" type="video/mp4">
      </video>
    </div>
    <div class="panel" aria-hidden="true"></div>                     <!-- panel rect; receives the three figures at mount -->
    <p class="panel__cap"></p>
    <div class="veil"></div>
    <h1 id="hero-h1">…</h1>
    <nav class="rows" aria-label="Services">3 × <a class="row" href="/…"><span class="row__title">…</span><span class="row__line">…</span><span class="row__go">Explore →</span></a></nav>
  </div>
  <div id="services" class="index" data-world="paper">               <!-- margin-top -100svh; padding-top var(--travel) -->
    <ol class="index__list">                                         <!-- desktop sticky top 0, 100vh; phone static -->
      <li><article id="interior-design" class="is-active"><h2><a href="/interior-design"><span class="w">Interior</span> <span class="w">Design</span></a></h2>
        <div class="detail">one-liner · text (desktop) · value · <a class="btn">Explore Interior Design</a></div>
        <figure class="media" data-layer="1"><img …poster… loading="lazy"><video controls muted playsinline preload="none" poster="…"><source src="/video/v4/loop-gharnata-3-p.mp4" media="(max-width:767px)"><source src="/video/v4/loop-gharnata-3-d.mp4"></video><figcaption>Gharnata · Walkthrough · F&B</figcaption></figure>
      </article></li> … ×3 (block 2's figure is the Manchester <img> only)
    </ol>
    <div class="index__run" aria-hidden="true"></div>                <!-- desktop 2.8 screens; phone .4svh tail -->
  </div>
</section>
```

| Decision | Spec | Why |
|---|---|---|
| **Hero contract** | Markup above, prerendered. Phone `<source>` first with `media`, desktop second without: a browser that ignores `media` plays the 3 MB file, never nothing. `poster` is the phone poster (50 KB, deduped on the phone; 50 KB extra on desktop). `.film__video` fades 0 → 1 over 600 ms on `playing`; `html:not(.js) .film__video { opacity: 1 }`. JS touches the hero only to: pause it under reduced motion or Save-Data (and show a play chip), pause it once covered, `visibility: hidden` it when covered, resume it when uncovered | Owner: "the video is not playing". v3's `data-src` + `afterLoad` + `effectiveType` + lite mode are gone. Probe P1 proves it at both widths and with JS off |
| **The Dock is a wrapper move** | `.film` `clip-path: inset()` only, square corners; the `<video>` keeps its viewport cover box and moves by `transform` from `coverFit`. No `border-radius`, no `mask`, no SVG, no overlay on the picture | Owner decision 2; gate (m) |
| **One DOM, two branches** | `mm.add({ desk: DESK_Q, phone: PHONE_Q }, …)` in `hero-dock/section.js`; phone branch also for `(max-aspect-ratio: 9/10)` tablets. Stops, T and panel rects come from one `layout(W, H)` function, exposed to the probe | Parity rule |
| **`#services` nested in `.walk`** | The hero film must stay sticky through the index with one `<video>`; CSS sticky cannot cross siblings, so the index is a child of the walk. Anchors `#services`, `#interior-design`, `#design-pm`, `#sustainability` still work; the parity tool reports one section `hero` | One film, no reparenting of a playing video |
| **Glass on film** | Three rows, `backdrop-filter: blur(12px)` desktop, `blur(8px)` phone, `@supports not (backdrop-filter: blur(1px))` → `rgba(255,255,255,.86)`; blur class removed at p .40 / .35 | MotionSites #3 cost |
| **Header pill** | `data-hold="1"` from mount until y ≥ U, then `hideOnScroll` behaves | Pill stays over the docked panel |
| **Reduced motion / no JS layout** | `html:not(.live)`: stage static, `#services` margin 0, figures stay in their articles with `controls`; `html.live` adds the sticky stage, panel and hidden rows. Block 1 ships with `is-active` in the HTML | Parity reduced pass: nothing at opacity 0 |
| **`NEW HELPER`** `loopSolo` | `loopSolo(video, { threshold = 0.6, seam = 0.5, fade = 0.4, root = null, claim = true }) → { play(), pause(), settle(), destroy() }` in `preview/src/lib/motion.js`. One registry: `play()` pauses whichever video last claimed; poster-first fade on `playing`; rAF fade seam when the element has no `loop`; pauses when `< threshold` in view or the tab hides; under reduced motion never autoplays and leaves `controls`. Generic for every brand with more than one loop; proposed for the engine starter via `LEARNINGS.md`, not copied into Revamp-Engine on this job | One decode at a time, RECIPES #2 |
| **Type on rows** | Row titles at wdth 125 wght 650 (not 110/600 as §2.3), so the 4.36× FLIP lands on the active name's exact glyphs | Seamless crossfade |
| **Seam** | Panel, inset and card loops: rAF fade seam as §4.3; hero reel: plain `loop` | Hides loop joins; the reel plays as on the live site |

### 4.10 Probe plan (`audit/probe-v4.mjs`, after `probe-v3.mjs`, plus `motion-parity.js --steps 36`)

The parity tool diffs screenshots at scroll stops, so a playing film makes every stop "move" and a 600 ms toggle can be caught mid-way. The brand probe therefore freezes films before diffing and waits 1,000 ms after every stop. With `?probe=1` the section exposes:

```js
window.__walk = {
  T, stops(),                       // { dockEnd, s1, s2, s3, unstick } in document px
  seek(p), release(),               // dock progress 0–1 with ScrollTrigger disabled / re-enabled
  freeze(t = 7),                    // pause every <video>, seek the hero to t
  state()                           // { p, active, world, filmRect:{x,y,w,h}, videoTransform, layers:[{id, clip, visible, paused, currentTime}],
                                    //   names:[{text, fontSize, fontStretch, fontWeight, active}], caption, playing:[ids of unpaused <video>s] }
};
```

| # | Check | Method | Pass |
|---|---|---|---|
| P1 | **Film playing within 3 s of load**, 1440 and 390 (iPhone UA, touch) | `goto` with `waitUntil: 'load'`; read `currentTime` at +1,000 and +3,000 ms | `paused === false`, `readyState ≥ 3`, `Δt ≥ 1.5 s`, computed opacity 1 and `visibility: visible`, `currentSrc` ends `v4/hero-reel.mp4` at 1440 and `v4/hero-phone-full.mp4` at 390, 0 console errors. Repeat with `javaScriptEnabled: false`: same, both widths |
| P2 | **Dock rects** | `seek(0)` and `seek(1)`; read `state().filmRect` and the `clip-path` string | p 0: (0,0,1440,900) / (0,0,390,844); p 1: **(744,72,672,768)** / **(0,0,390,336)**, ± 2 px. `clip-path` is `inset(…)` only; `border-radius` 0; no `mask`, `clip-path: path/polygon/circle` or SVG on `.film` or its ancestors |
| P2b | **Area change** | `freeze(7)`, screenshots at p 0, .5, 1, 96 px diff as `probe-v3` | p 0 → 1 ≥ **30 %** both widths (expected ≈ 60) |
| P3 | **Index focus at three stops** | `scrollTo(stop + 8)`, wait 1,000 ms, `state()` at S1, S2, S3 | `data-world` = paper / stone / sage; active name **96 / 46 px**, `font-stretch` **125 % / 118 %**, `font-weight` **650**; the other two 40 / 26 px, 92 %, 320; top visible layer = gharnata / manchester / saars with `clip-path: inset(0px …)` and the layers above at `inset(100% …)`; caption text matches §5.3; desktop: active `.detail` height > 0, others 0; phone: all details open; Explore button ≥ 44 px tall and in view |
| P4 | **One film at any stop** | `state().playing.length` at y = 0, T/2, T, S1, S2, S3, U + 1 screen, `#deliver` inset in view, `#films` in view, `#contact`; then 10 random jumps between these, 1,000 ms each | ≤ 1 everywhere; **= 1** at 0, T/2, T, S1–S3, the inset and the rail; the playing one is the top visible layer |
| P5 | **Room gate on the panel** | Screenshots at S1–S3 with loops frozen at their poster times; `lum()` of the panel rect | L ≥ .38, p95 ≥ .73 at both widths |
| P6 | **Reduced motion, Save-Data, no JS** | Three contexts × two widths: `reducedMotion: 'reduce'`; `addInitScript` defining `navigator.connection = { saveData: true }`; `javaScriptEnabled: false` | Hero poster visible (reduced, Save-Data: `paused === true` and a play chip; no JS: playing); H1, all three names, lines, values and buttons at opacity 1; every loop on its poster with `controls`; parity tool's reduced pass `ok` |
| P7 | **Phone smoothness** | `motion-parity.js artilect home --steps 36` | PASS; ≤ 10 % frames > 50 ms at CPU ×4, CLS ≤ .1, 0 px overflow |
| P8 | **Weight** | Resource sizes at 390 before the film; file sizes | §4.8 budget; `hero-phone.mp4` ≤ 3 MB; each loop ≤ 1.3 / .75 / .5 MB |
| P9 | **Real iPhone**, once, on the deployed preview | Owner or builder | Film plays, glass renders, bars collapse without a gap, Low Power Mode shows the poster with a play control |

### Art director's phone sketches (390 first)

```
1 THE DOCK                                              2+3 INDEX IN FOCUS, PANEL WIPE
 first screen        mid scroll         docked            scrolling the list under the sticky panel
┌──────────┐        ┌──────────┐       ┌──────────┐       ┌──────────┐      ┌──────────┐
│▓ pill   ▓│        │▓ pill   ▓│       │▓ pill   ▓│       │▓ pill   ▓│      │▓ pill   ▓│
│  film    │        │  film    │       │  film    │ 336   │ Gharnata │      │ Manchest.│  336, sticky
│          │        │          │       │  (panel) │       │  loop ▶  │      │  Built   │  the wipe runs
│          │   →    ├──────────┤   →   ├──────────┤       ├──────────┤      ├──────────┤  bottom → top
│ H1 27 px │        │  paper   │       │ caption  │       │ Interior │ 46   │ Interior │ 26 inactive
│┌glass───┐│        │ Interior │       │ Interior │ 46    │ Design   │      │ Project  │ 46 active
││ID · line││       │ Design   │       │ Design   │       │ line     │      │ Manage-  │
│├────────┤│        │ (rising) │       │ line     │       │ value    │      │ ment     │
││PM · line││       └──────────┘       │ value    │       │[Explore] │      │ line     │
│├────────┤│         bottom inset       │[Explore ]│       │ Project  │ 26   │ value    │
││S  · line││        rises 0 → 508,     │ Project  │ 26    └──────────┘      │[Explore] │
│└────────┘│         rows 2–3 leave     └──────────┘                         └──────────┘
└──────────┘
 Ground: Paper → Stone → Sage as each block crosses the 60 % line. One video playing at a time.

4 DELIVERY LINE (390)          5 FILM CARDS (390)
┌──────────┐                  ┌──────────┐
│How we    │                  │Project   │
│deliver   │                  │films     │
│●─ 1 Day  │ line draws down  │┌──────┐  │ snapped card plays,
││ Briefing│                  ││ ▶    │ ▸│ next peeks
│●─ 5–7 D  │                  │└──────┘  │
│●─ 10–15 D│ ┌────┐ inset     │Gharnata  │
│   walk ▶ │ │film│ plays     │Walkthrough · F&B
└──────────┘ └────┘           └──────────┘
```

Desktop, in brief: the panel docks to the right (x 744–1416, y 72–840), the index is the left column (24–696), sticky, one stop per screen; the rows become the names in place. See `concepts-v4.jpg`, column A.

## 5. Pages

Route `/` only. Sections live in `preview/src/sections/<name>/`.

### Home: journey and heights

| # | Section | `id` | Ground | Pattern reused (`SECTIONS.md`) | Est. 390 px | Est. 1440 px |
|---|---|---|---|---|:-:|:-:|
| 1 | Header pill | n/a | Paper glass | KK `nav-pill`, Underneat `hideOnScroll` | fixed | fixed |
| 2 | Hero + The Dock | `hero` | Film → Paper | KK `hero-eclipse` runway + `scrub()`; research M10, M11 reversed | 1,450 | 1,800 |
| 3 | Service index | `services` | Paper · Stone · Sage | KK `sky-chapter` (one section, three configs, own `data-world`) | 1,900 | 2,700 |
| 4 | Statement | `statement` | Paper | Underneat `brand-promise` + `wordRise` | 520 | 600 |
| 5 | How we deliver | `deliver` | Paper | Underneat `compression-legend` rhythm, `meterFill` | 1,500 | 1,200 |
| 6 | Selected work | `work` | Stone | KK `orbit-rail`, `category-portals` captions | 1,100 | 1,000 |
| 7 | Project films | `films` | Paper | KK `orbit-rail` + `playInView` | 900 | 900 |
| 8 | Trust | `trust` | Paper | Underneat `trust-strip`, `founder`; v3 `trust` content | 1,700 | 1,300 |
| 9 | Enquiry | `contact` | Petrol | v3 `enquiry`, minus the mini doors | 560 | 640 |
| 10 | Footer | n/a | Petrol | KK / Underneat `footer` | 450 | 380 |
| | **Total** | | | | **≈ 10,080** ✓ | **≈ 10,520** |

The 13,000 px limit at 390 holds with 2,900 px to spare. Each row must be replaced by a measured height in the build.

### 1. Header pill

| | 1440 | 390 |
|---|---|---|
| Layout | Paper glass pill, 56 px tall, 14 px from the top, full width less 24 px each side | 52 px tall, 12 px insets |
| Left | Real logo, 13 px tall, link to `/` | Same |
| Right | `Menu`, `Start a Project` (Ink pill, 44 px) | Same |
| Behaviour | `hideOnScroll` suspended through The Dock and the index, so the pill stays over the docked panel; hides below the index | Same |
| Menu | Side drawer at every width (audit keep list, owner decision 2026-09-29): About Us · Interior Design · Project Management · Sustainability · Work · Press | Same |

### 2. Hero + The Dock (exact)

**Asset (owner decision 1, top note):** the owner's original `site/public/video/hero-reel.mp4`, **uncut**, served as `video/v4/hero-reel.mp4` (17.8 MB, 2560×1440, 24.1 s) on desktop; the phone gets the same full film resized, `video/v4/hero-phone-full.mp4` (720×1280, 2.97 MB, no time cut). Posters come from the owner's original `hero-reel-poster.jpg`: `video/v4/hero-poster-desktop.webp` 1920×1080 (110 KB) and `video/v4/hero-poster-phone.webp` 720×1280 centre crop (50 KB). Contract in §4.9: sources in the HTML, `autoplay muted loop playsinline preload="metadata" poster`, no lite mode, no `data-src`, no mount-after-load.

| Element | Copy | Link | Source |
|---|---|---|---|
| H1 | Spaces that elevate experience, inspire people, and drive success. | | `content/home.md`, `brand.js` `hero.h1` |
| Row 1 | **Interior Design** · Spaces that elevate experience · Explore → | `/interior-design` | `SITE.nav`, `content/home.md` |
| Row 2 | **Project Management** · Design intent, delivered on site · Explore → | `/design-pm` | same |
| Row 3 | **Sustainability** · Built in from the first decision · Explore → | `/sustainability` | same |

| State | 1440×900 | 390×844 |
|---|---|---|
| **First screen** | Film full-bleed. H1 bottom-left, 24 px gutter, 56 px, bottom edge 176 px above the fold. Three glass rows across the bottom, 24 px inset, 12 px gaps, 112 px tall: title 22, line 14 Muted, Explore 14 at the foot | Film full-bleed, portrait encode. H1 27 px, bottom 272. Three glass rows stacked, 12 px inset, each ≈ 74 px: title 17, line 12, Explore right-aligned |
| **Veil** | Text only: `linear-gradient(to top, rgba(11,31,34,.62), transparent)` over the lower 62 %. Builder solves the stop on 24 film frames for H1 ≥ 3:1 | Same, lower 78 % |
| **Load** | Poster paints first; rows and H1 rise .9 s `--ease-out` (CSS), in the first paint if JS fails; film fades in on `playing` (inline handler, so it never waits for JS) | Same |
| **The Dock** (one screen of scroll) | Film wrapper insets to 672×768 at (744, 72); rows travel left and become the inactive names; Paper ground rises behind | Film insets to 390×336 at the top; rows shrink into the list; `scrub: .25` |
| **Docked** | Panel sticky at (744, 72); caption 13 px Muted under it at y 852 | Panel sticky, top 0, 336 tall (39.8 % of 844); caption under it |

### 3. Service index (exact)

`data-world` per block. Each block is one screen on desktop (`min-height: 100vh`, content vertically centred in the left column, width 672); on the phone each block is in flow under the sticky panel. Order: Interior Design, Project Management, Sustainability.

| Block | Ground | H2 | One-liner | Text (desktop only, 17 px, max 520) | Value | CTA | Panel media | Caption |
|---|---|---|---|---|---|---|---|---|
| 1 | Paper | Interior Design | Spaces that elevate experience | Theme-based interiors that bring brands to life — from the first brief and mood boards to 3D walkthroughs and a full detail drawing pack. | Five steps from brief to aftercare. Concept in 5–7 days. | Explore Interior Design → `/interior-design` | **Gharnata loop**, 3.0–9.0 s | Gharnata · Walkthrough · F&B |
| 2 | Stone | Project Management | Design intent, delivered on site | Design-led, not construction management. We bridge the gap between approved drawings and built reality, with a designer's eye on every site decision. | Non-Conformance Reports within 24 hours. 1–2 site visits a week. Snag sign-off through to handover. | Explore Project Management → `/design-pm` | **Manchester, built photograph** (still) | Joe & The Juice, Manchester · Built |
| 3 | Sage | Sustainability | Built in from the first decision | LEED ID+C advisory that starts at the first design conversation — materials, MEP, and certification strategy, not a checklist at handover. | Led by Girish Mishra, LEED AP ID+C. Enter late and the credits worth having are already out of reach. | Explore Sustainability → `/sustainability` | **Saars Green loop**, 10.0–16.0 s | Saars Green · Walkthrough · Concept |

Sources: H2 `SITE.nav`; one-liners `content/home.md`; texts and values `brand.js` `worlds.*` (v2 fact-checked); captions `content/home.md` film labels and `media/completed/`. On the phone the text line is dropped and the value line stays (owner must-have: title, line of meaning, action).

| Media | File | Encode (measured this stage) | Brightness |
|---|---|---|---|
| Gharnata loop | `site/public/video/gharnata.mp4` 3.0–9.0 s | Built: desktop portrait crop `ih*0.9:ih` → 864×960 crf 28, 24 fps, **0.97 MB** (sharper in the 672×768 panel than a 16:9 encode); phone crop `ih*1.16:ih` → 720×620 crf 30, **0.48 MB**. Poster = first frame | Frames 3–9 s: L .56, p95 .95–.99; on screen L .515 / .563 (probe P5) |
| Manchester still | `clients/artilect/preview/public/img/v3/manchester.jpg` (960×1200, from `media/completed/manchester-02.jpg` crop 300,0,1260,1200) | WebP 960 and 1400 wide; on-screen 672×768 at 1440 (no upscale past 1.5×: 1200 → 768 is a downscale) | On screen L .506 p95 .876 (1440), .513 / .919 (390) |
| Saars loop | `site/public/video/hero-saars.mp4` 10.0–16.0 s | Built: desktop 864×960 **1.08 MB**, phone 720×620 **0.55 MB**, same settings. Poster = first frame | Frames 10–16 s: L .51–.56, p95 .93; on screen L .513 / .563 (P5) |

Panel geometry: 1440 → 672×768 at (744, 72), caption at y 852; 390 → 390×336 at (0, 0). Loops `object-fit: cover`, `object-position: 50% 50%`. Elements per screen ≤ 4 on desktop beyond the names (one-liner, text, value, CTA): gate (e).

### 4. Statement

Paper, `id="statement"`, 160 / 96 px padding.

| Element | Copy | Source |
|---|---|---|
| Statement, 52 / 32 px, width 112 weight 500, max 1,100 | We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined. | `content/home.md`, `brand.js` `approach.statement` |
| Sub, 17 / 16 px | A Dubai interior design studio — for retail, F&B (cafés and speciality restaurants) and corporate offices, across the GCC primarily and the global markets of Europe and the USA. | `home.ts` `HERO.subtitle`, residential removed (§6) |

### 5. How we deliver

Paper, `id="deliver"`. The hinge made explicit: step 3 carries a walkthrough.

| Element | Copy | Source |
|---|---|---|
| H2, 72 / 44 px | How we deliver | v2 passed |
| Lead-in, 20 / 17 px Muted | Five steps, from brief to aftercare. | `process.ts` |
| Step 1 | 1 Day · Briefing From Client · Concept, location, zoning and equipment needs. | `process.ts` |
| Step 2 | 5–7 Days · Concept Development · 2–3 mood boards, schematic layout and zoning. | `process.ts` |
| Step 3 | 10–15 Days · 3D Visual & Video Walk-Thru · Render pack and walkthrough, final edits to sign-off. **Inset:** Café Delice loop 6.0–12.0 s, chip "Café Delice · Walkthrough" | `process.ts`; `site/public/video/cafe-delice.mp4` (frames 6–9 s L .55–.56) |
| Step 4 | 10–14 Days · Detail Drawing Pack · Full contractor pack — MEP where required. | `process.ts` |
| Step 5 | Ongoing · Aftercare · Weekly check-ins through build-out to handover. | `process.ts` |
| Pull quote, 34 / 24 px | “Their 3D video walk-throughs enable us to evaluate the customer experience in much greater detail compared to traditional 3D renderings.” Khalid Saffy, Director — Samhaan Group · From the full testimonial | `testimonials.ts`, one complete sentence, verbatim; the full quote appears in Trust |
| Button | Start a Project → `/contact` | `SITE.cta` |

Layout 1440: five columns on an Oak line, duration 44 px, title 18, summary 15 Muted; inset 16:9 in column 3; quote two columns beneath. 390: one column, the line runs down the left, inset full width under step 3, quote beneath. No feature image, so no gate (a) check beyond the inset (L .55).

### 6. Selected work

Stone, `id="work"`, `data-world="stone"`.

| Element | Copy | Link | Source |
|---|---|---|---|
| H2 | Selected work | | v2 "Selected projects", shortened |
| Lead | Joe & The Juice, Al Hamra Mall, Ras Al Khaimah | `/work/joe-the-juice-ras-al-khaimah` | `home.ts`; no status label (§6) |
| Rail 1 | Joe & The Juice, Pittsburgh International Airport · Built | `/work` | `completed/`, v2 §6 |
| Rail 2 | Joe & The Juice, Streeterville, Chicago · Built | `/work` | `completed/chicago-*` |
| Rail 3 | SALT, Seven Malls, Abha · Built | `/work` | `completed/` |
| Rail 4 | SALT, Makkah | `/work` | `home.ts`; no label |
| Rail 5 | Aggreko, Jebel Ali · Render | `/work` | `media/renders/` |
| Sectors, 32 / 24 px | F&B · Hospitality · Retail · Corporate | | `home.ts` |
| Capabilities, 17 px | 3D visualization · BIM modeling · Technical drawings | | `home.ts` |
| Close | View all projects → | `/work` | v2 |

| Image | File | Measured (v2/v3, on screen or file) |
|---|---|---|
| Lead | `home/v2/work-lead.jpg` 2000×1125, full bleed 1440×810 | L .59 p95 .88 |
| 1 | `home/v2/pm-lead.jpg` 1604×902 | L .55 p95 .88 |
| 2 | `home/v2/pm-wide.jpg` 1560×878, pos `30% 50%` | L .48 p95 .83 |
| 3 | `img/v3/salt-abha.jpg` 1600×900, pos `0% 50%` | L .45 p95 .83 |
| 4 | `home/v2/work-makkah.jpg` 900×1125 | L .38 p95 .84, at the gate floor; swap for `projects/joe-the-juice-ras-al-khaimah/04.jpg` if it drops |
| 5 | `home/v2/interior-second.jpg` 1200×1500 | L .53 p95 .81 |

Rail: `orbit-rail` snap on all widths, square frames (no arch tops), 628×785 at 1440, 300×400 with a peek at 390. Alts as `brand.js` `projects.*`.

### 7. Project films

Paper, `id="films"`. The four films the site already lists, with the site's own labels.

| Card | Title · label | Loop | Poster frame | Source |
|---|---|---|---|---|
| 1 | Gharnata · Walkthrough · F&B | `gharnata.mp4` 21–27 s (a different cut from the index) | 21 s, L .55 | `content/home.md` |
| 2 | Café Delice · Walkthrough · F&B | `cafe-delice.mp4` 6–12 s | 9 s, L .55 | same |
| 3 | Marina Mall · Walkthrough · Retail | `marina-mall.mp4` 20–26 s | 20 s, L .67 | same |
| 4 | Saars Green · Walkthrough · Concept | `hero-saars.mp4` 10–16 s (shared file with the index) | 13 s, L .53 | same |

H2 "Project films" 72 / 44 px; lead-in "Walkthroughs issued before a single wall is built." is **new copy** (§6 A6). Each card 16:9, 332 px wide at 1440, 300 at 390, title 20 px, label 13 Muted, play chip. Hessa is left out (L .34–.44, below the band). Card loops: 6 s each, ≈ 1.2 MB desktop / .65 MB phone, lazy, fetched only when the card is within 800 px (`preloadNear`), played only when ≥ 60 % in view.

### 8. Trust

Paper, `id="trust"`. Content exactly as v3 §5.8 and `brand.js` `trust.*`: "Trusted by" logos (Joe & The Juice, Unilever, Pret A Manger, Aggreko, SALT, Dave's Hot Chicken from `home/v2/logos/`, MUG as text), stats `15+` Years in the industry · `10+` Brand Rollouts at 96 / 72 px, sentence "We have delivered more than a hundred projects across the GCC and beyond — from independent cafés to global brand rollouts.", short testimonial (Najib Yaacoub, COO — Lavoya Group, verbatim), long testimonial (Khalid Saffy, verbatim; first sentence shown on the phone, rest in `<details>`), founder (`img/v3/girish-880.webp`, square frame 440×550 / 300×375, quote "Design is not merely about creating spaces, but about crafting immersive brand experiences.", Girish Mishra, Founder & CEO · LEED AP ID+C, `About the studio` → `/about`). No arch frames.

### 9. Enquiry

Petrol, `data-world="petrol"`, `id="contact"`.

| Element | Copy | Link | Source |
|---|---|---|---|
| H2, 72 / 44 px, Paper | Let's design what's next | | `content/home.md` |
| Three links, 17 px Paper | Interior Design → · Project Management → · Sustainability → | service pages | `SITE.nav` |
| Button | Start a Project, Teal fill, Ink label, 52 px | `/contact` | `SITE.cta` |
| Email · Studio | info@artilect.ai · Dubai, United Arab Emirates · +971 58 560 9718 | `mailto:`, `tel:` | `lib/site.ts` |

### 10. Footer

Petrol. Logo white. Columns: Services (three links) · Studio (About Us, Work, Press, Our Process, Industries, FAQ) · Contact. Line: Interior Design · Project Management · Sustainability. Privacy. No AI tagline (`SITE.tagline` and `SITE.description` are not used).

### Metadata

Title: Artilect Designs — Interior Design, PM & Sustainability, Dubai. Description: A Dubai studio for interior design, design-led project management and LEED ID+C sustainability advisory, for brands across the GCC, Europe and the USA. (`brand.js` `meta`, v2 passed.)

### Assets the builder copies or makes

| From | To `clients/artilect/preview/public/` | Note |
|---|---|---|
| `site/public/video/hero-reel.mp4` + `hero-reel-poster.jpg` | `video/v4/hero-reel.mp4` (original, uncut), `video/v4/hero-phone-full.mp4` (720×1280, full length), `video/v4/hero-1280.mp4` (spare, unused), posters `video/v4/hero-poster-{desktop,phone}.webp` from the owner's poster | Owner decision 1 (top note). The v3 cuts `hero-desktop.mp4` / `hero-phone.mp4` are deleted |
| `site/public/video/gharnata.mp4`, `hero-saars.mp4`, `cafe-delice.mp4`, `marina-mall.mp4` | `video/v4/loop-{gharnata-3,saars-10}-{d,p}.mp4` (panel: 864×960 / 720×620) and `video/v4/loop-{gharnata-21,delice-6,marina-21,saars-10c}-{d,p}.mp4` (cards and inset: 960×540 / 640×360), each with a first-frame `.webp` poster | 6 s cuts, 24 fps, crf 28 / 30, no audio, `+faststart`. Marina starts at 21 s (20 s opens on a dissolve) |
| `clients/artilect/preview/public/img/v3/manchester.jpg`, `salt-abha.jpg`, `girish-880.webp` | `img/v4/manchester-960.webp` (119 KB; no 1400 encode, it would upscale the 960 crop); the rest stay in `img/v3/` | Already cropped, ungraded |
| `site/public/media/home/v2/work-lead.jpg`, `pm-lead.jpg`, `pm-wide.jpg`, `work-makkah.jpg`, `interior-second.jpg`, `logos/*` | `img/` | Same files |
| `site/public/brand/artilect-logo-dark.svg`, `-white.svg` | `img/brand/` | |
| Google Fonts Mona Sans, Latin, variable | `fonts/mona-sans-var-latin.woff2` (98 KB) | Preload; `font-stretch: 75% 125%` in the `@font-face` |

**Removed from the preview:** `sections/hero-doors`, `sections/world`, `sections/arcade`, `sections/approach`, `lib/doors.js`, `fonts/syne-600-latin.woff2`, `fonts/inter-var-latin.woff2`, `img/v3/key-arches*`, `kimbo-room*`, `pret-jabriya*`.

All L and p95 above are Rec. 709 on sRGB from mock screenshots or source frames, measured this stage. Gate: L ≥ .38, p95 ≥ .73. **Re-measure from screenshots on the build.** Every shown image is at or below 1:1 at 1440@1x.

## 6. Facts and gaps

Use only `source/` and `site/src/data/`. Unknowns become visible placeholders.

**Status labels**

| Image / film | Label | Support | Confidence |
|---|---|---|---|
| Gharnata, Café Delice, Marina Mall, Saars Green films | Walkthrough · F&B / F&B / Retail / Concept | The site's own film labels, `content/home.md` | Firm |
| Manchester | Built | `media/completed/manchester-02.jpg` | Firm |
| Pittsburgh | Built | `media/completed/pittsburgh-01.jpg`; sibling frame per v2 §6 | Firm by inference; client confirmation still open (`HANDOFF.md`) |
| Streeterville, SALT Abha | Built | `media/completed/` | Firm |
| Aggreko reception | Render | `media/renders/` | Firm |
| Ras Al Khaimah, SALT Makkah | **No label** | No source states status | Q2 |

**Banned claims (v2 §6 and v3 §6, still in force)**

| Banned | Why |
|---|---|
| AI as a service on the homepage | Owner brief |
| "hundreds of projects" | Disputed. Use "more than a hundred" |
| Los Angeles; London is also left out of the sentence | Unverified |
| Residential as a sector | Disputed. Removed from the subtitle |
| "6 certification tiers"; ~34 %, 95.9 %, 25 % market figures | No citable source |
| Any LEED, sustainability or PM service claim about **any project shown**, including Saars Green in the Sustainability block | Not stated in any source. Captions name the film and its site label only; no sentence ties a service to a project |
| "On site" or built labels for Calidus | Status unclear. Not on the page |
| Aggreko render → built pairing | Different rooms |
| Any Delfino photo, tile or name | Director rule |
| "Construction management" as what PM is | Say design-led |
| Hessa film anywhere | Below the brightness band |

**Assumptions made without stopping (owner said go ahead)**

| # | Assumption | If wrong |
|---|---|---|
| A1 | Hero poster and loop start at the first interior (poster frame 7.0 s, phone encode from 4.1 s) rather than the pink drive-through at 0 s. The desktop encode keeps the whole 24 s | Owner decision 1: one-line change of the poster grab and `-ss` |
| A2 | The Dock's rectangular inset counts as "nothing cut into the film": no shape, mask or overlay touches the picture, only the frame narrows | Owner decision 2: the Pin variant keeps the film full-bleed and sticky behind a glass index column; the service media then sits in a panel over the film. Same copy, same sections |
| A3 | Project Management is shown as a built photograph, the one still among moving rooms, because no walkthrough shows built work and the built room is PM's proof | Owner decision 3: use the Café Delice loop for PM and move the built photo to Selected work |
| A4 | Saars Green is the Sustainability visual because the live `/sustainability` page already uses "Artilect project render — Saars terrace" | Swap to `home/v2/sus-lead.jpg` (Pret A Manger, Al Jabriya · Render), the v2/v3 choice |
| A5 | Mona Sans replaces Inter for body text too, so the preview carries one font file; the Next port may keep Inter on the other routes | `--body` is one token |
| A6 | One new line of copy: "Walkthroughs issued before a single wall is built." (Project films lead-in). It restates process step 3 | Replace with "Project films" alone |
| A7 | "Selected work" instead of v2's "Selected projects"; "Recently delivered" is not used | One string |
| A8 | The glass rows are the only text on the film besides the H1; glass at .80 white keeps them off gate (b) | Move the rows below the fold on the phone |
| A9 | The teal A intro loader is not in the preview; it returns on the Next port | Add a preloader section |
| A10 | Enquiry uses "Let's design what's next" once, as v3 | One string |

**Client questions** (from `missing.md`, v2, v3, this round)

| # | Question |
|---|---|
| Q1 | Residential: keep it out? |
| Q2 | Are Ras Al Khaimah, SALT Makkah and Pittsburgh built? |
| Q3 | "More than a hundred" or "100+"? |
| Q4 | Los Angeles: profile PDF p.64 shows Studio City. Confirm? |
| Q5 | KAFD LEED Platinum, profile PDF p.57: Artilect's work? |
| Q6 | What does "15+ years" describe? |
| Q7 | Real LEED project photographs or films for the Sustainability block? |
| Q8 | Film rights: clients' brands appear in every frame of every walkthrough (Joe & The Juice, Café Delice, Gharnata, Saars) |
| Q9 | Reviews and ratings: only the two client testimonials exist. Add more? |
| Q10 | The raw 4K films in `01_Artilect-AI/Website/Assets/Artilest videos`: may the preview re-encode from them for sharper loops? (Encoded 1080p sources carry a baked ARTILECT mark at the end) |

**Risks left in place**

| Item | Note |
|---|---|
| Hero film subject | The reel's first 4 s are a pink drive-through with cars; A1 hides it on the phone and in the poster, not on desktop |
| Glass over video on low-end Android | Three elements, blur 12 px, fallback solid. Measure at CPU ×4 |
| Four extra loops | ≈ 5 MB desktop, ≈ 2.7 MB phone across the page, all lazy and in-view only; never in the first viewport on a phone |

## 7. Tech

Vite with vanilla JS, on the engine starter in `clients/artilect/preview/` (GSAP, `lib/motion.js`, `lib/rail.js`). Same as every engine brand. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Next port:` comment naming its component in `site/src/components/home/`. This preview ports into `site/` (Next.js) after approval. `site/` is not edited in this round.

| Section folder | `Next port:` target | Status |
|---|---|---|
| `header` | `SiteHeader` home variant | Keep |
| `hero-dock` | `HeroDock.tsx` (wraps the existing `VideoHero` contract) | New, replaces `hero-doors` |
| `service-index` | `ServiceIndex.tsx` | New, replaces `world`. Built inside `hero-dock` (same folder), because `#services` must be nested in `.walk` (§4.9) |
| `statement` | `Statement.tsx` | New |
| `deliver` | `Deliver.tsx` | New, replaces `approach` |
| `work` | `HomeProjects.tsx` | Rework of `arcade`, square frames |
| `films` | `HomeFilms.tsx` | New |
| `trust` | `HomeTrust.tsx` | Keep, square founder frame |
| `enquiry` | `HomeEnquiry.tsx` | Keep, mini doors removed |
| `footer` | `SiteFooter` home branch | Keep |

- **Copy:** one file, `preview/src/lib/brand.js`, with the source file in a comment on each string. Add `films`, `deliver.quote`, the new lead-in (A6), and rename `worlds` keys to `paper` / `stone` / `sage`.
- **Tokens:** `preview/src/styles/tokens.css` takes §2.2. Keep all starter names.
- **Hero contract:** as §4.9 and the top note: the prerendered HTML holds the poster `<picture>` and the `<video autoplay muted loop playsinline preload="metadata" poster>` with both `<source>`s; `index.html` preloads the posters and the font. JS never loads the film; it only pauses it under reduced motion or Save-Data (play chip), and when covered by a panel layer. No `data-src`, no `afterLoad`, no lite mode, no device or network guard.
- **No new npm dependencies.** No Flip, no WebGL, no paid media.

**Targets**

| Measure | Pass |
|---|---|
| Owner downgrade gate | All (a)–(f), measured from screenshots at both widths |
| Engine bar gate | All (g)–(m), page placed beside `audit/brand-bench.jpg` |
| Parity gate | `node engine/tools/motion-parity.js artilect home --steps 36` PASS, plus the §4 probe |
| Hero film | Playing within 3 s of `load`, desktop and emulated phone; confirmed once on a real iPhone |
| Phone page length | ≤ 13,000 px at 390 (estimate 10,080) |
| Mobile Lighthouse | Performance ≥ 85, accessibility ≥ 95 |
| Weight, phone | Before film: ≤ 260 KB (§4.8); hero film `hero-phone-full.mp4` 2.97 MB streamed from parse; every other loop lazy and in-view only |
