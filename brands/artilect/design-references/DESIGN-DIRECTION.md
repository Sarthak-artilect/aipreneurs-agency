# Artilect Designs: Design Direction v5, **Pressed Open**

> Status: **draft**, 2026-11-10. The owner approves it, not the session. Every agent building this page reads this file first.
> Scope: homepage only (`/`). Facts come only from `../source/` and `site/src/data/`. Exceptions are listed in §6.
> Replaces v4 Walk-Through (`archive/DESIGN-DIRECTION-v4-walk-through.md`). Earlier rejections: v3 Three Doors ("gate shape, animation all over"), v2 The Room Opens (anonymous), v1 As Built (-1/10, dark).
> Owner brief for v5: *"warm colour, not dark; output must make me go 'what is this?!'. Shock is the success metric."* All three services must be unmissable, each with imagery, title, meaning, value and CTA. His hero film must **play**.
> Research: `../research/award-winners.md` and `award-board.jpg` (8 warm award winners, measured), `award/sculpting-harmony`, `son-daven`, `mersi`, `shed`, `studio-x`.
> Board: **`concepts-v5.jpg`** (3 concepts × 3 frames at 1440 + 2 at 390, mocked in Chrome with real film frames, Key renders, elevations, the real logo and real fonts). Mock source: the session scratchpad `v5/mock.html`, a study file only.
> **Banned by owner rule:** arches, gates and door shapes as UI; masks or shapes cut into the film; black or near-black page grounds; graded or darkened rooms; Inter, Gloock, Syne, Unbounded and Mona Sans; "animation all over the page".

---

## 1. Concept

**Pressed Open.** The page opens on a flat apricot plate filling about two thirds of the screen. On it, ARTILECT is set in compressed letters 356 px tall at 1440 and 296 px tall at 390. His film is already playing in the strip below. Each of the eight letters sits in its own plate column. As the visitor scrolls, every column lifts at its own rate and its letter squeezes like an accordion, so the plate breaks into a ragged staircase and comes off the film. About 80 % of the screen changes under the thumb. After that the page goes quiet: cream grounds, untouched rooms, and the three service names set as wide as the page.

```
PLATE + FILM STRIP → columns lift, letters squeeze → FILM full-bleed → philosophy → INTERIOR DESIGN → PROJECT MANAGEMENT → SUSTAINABILITY → how we deliver → work → films → trust → PLATE again: LET'S DESIGN WHAT'S NEXT
apricot 68 % / film 32 %   the signature (1.4 screens)    1 screen      cream        cream, line→room     sand, built          cream, walkthrough   sand            cream   cream   cream   apricot bookend
```

### The hinge: every line, then the room

Artilect sells a chain: a drawing, then a render, then a built room (`process.ts`: concept → 3D walkthrough → detail drawing pack → aftercare; `home.md`: "then we make sure they get built exactly as imagined"). Its own philosophy line names the materials of that chain: **"every line earns its place, every material tells the truth."** The concept turns that into three physical acts:

| Act | What the visitor sees | Owned asset |
|---|---|---|
| **The press** (hero) | Type as a physical plate that is pressed and lifted off his film | `hero-reel.mp4`, the brand name |
| **The line** (Interior Design) | One of his coloured elevations, drawn as vertical brightness bars, resolving column by column into the matching Key render | `Assets/24-10-25/section/right.jpg` → `02.jpg` |
| **The built room** (Project Management) | The one built photograph in the services, left untouched | `completed/manchester-02.jpg` |

| Evidence | Source |
|---|---|
| "Architecture should serve the brand and the people in it — every line earns its place, every material tells the truth." (Artilect Designs, Studio Philosophy) | `source/content/home.md` |
| "We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined." | `source/content/home.md` |
| Process: 3D Visual & Video Walk-Thru (10–15 days), then Detail Drawing Pack (10–14 days) | `site/src/data/process.ts` |
| Seven coloured elevations of the Key café (5760 px), never used in v1–v4, plus six matching Key renders | `01_Artilect-AI/Website/Assets/24-10-25/section/*`, `24-10-25/*.jpg`. The "Key" sign appears on the drawings |
| "Key, Saadiyat Island · Render" is the site's own caption for this render family | `site/src/data/home.ts` (SERVICES[0].lead) |
| The hero reel is 24.1 s, 2560×1440. Frames measure L .46–.63 (only the 15 s frame, .33, falls below) | `site/public/video/hero-reel.mp4`, frames measured this stage |
| Winners make **one** oversized warm moment that changes 70–85 % of the screen, with type at 200–450 px, and then stay calm. v4's biggest type was 96 px | `research/award-winners.md` §2, §6 |
| Sculpting Harmony (SOTM, Webby 2024): orange plate, per-letter squash, the plate lifts onto the film. It keeps the same move on the phone, letters stacked tall | `award/sculpting-harmony/frames-*` |
| Owner: hero film kept and playing; three services with imagery, title, meaning, value and CTA; warm, not dark; shock | Owner brief, `HANDOFF.md` |

### Where "what is this?!" comes from, and why it stays premium

| Move | Learned from (research) | Artilect version | Why it isn't a gimmick |
|---|---|---|---|
| Plate of giant letters lifting off a film | Sculpting Harmony T1 | 8 plate columns, one per letter of ARTILECT, each lifting at its own rate. The film is already playing beneath and **never masked**: opaque layers move off it | One move, once, at the top. It reveals his film rather than decorating it |
| Elevation as brightness bars resolving into the render | Son Daven T2 | Contained in the Interior Design media frame (60 % of the width), terracotta bars on cream, so the drawing becomes the room | It is literally his deliverable chain: drawing to render |
| First screen assembles | MERSI T3 | The 8 columns rise into place on load (0.9 s) while the real logo sits still in the pill. **No logo recolouring or material fill** (logo rule) | Under 1 s, and it plays once |
| Giant word over a saturated room | Shed T5 | Service names fit to the page width at 195–281 px. They sit on **cream**, never on a room | The type is loud while the rooms stay clean (gate b) |
| Floating dock with an orange CTA | Studio X T7 | The bottom dock (Menu · **Start a Project**) is on every width | Best phone pattern in the set: the CTA always sits under the thumb |

### Three concepts considered (`concepts-v5.jpg`)

| | **A · Pressed Open** (chosen) | B · Line to Room | C · Material Mosaic |
|---|---|---|---|
| Premise | An apricot plate of 356 px letters lifts column by column off the playing film | Film full-bleed under a giant white wordmark; mid-page his elevation fills the screen as terracotta bars resolving into the render card | Cream page; a Bodoni wordmark filled with the Key ceiling; tiles fly in and the film tile grows to full screen |
| Mix | T1 hero + T2 in Interior Design + T3 load-in + Studio X dock | T5 hero + T2 as the signature | T3 as the signature + MERSI colour cards |
| Fonts | Bricolage Grotesque 75 wdth 800 + Newsreader | Big Shoulders Display 900 + Hanken Grotesk | Bodoni Moda 800 + Hanken Grotesk |
| Shock (my read) | **5/5**: the screen a founder screenshots | 4/5: novel, but the full-screen bars read as a halftone filter rather than a drawing | 3/5: reads as a fashion magazine |
| Premium | Holds, because everything after the hero is cream and calm | White word over the film hides his rooms; the hero is a known Shed move | Texture-filled serif looks retro, and the loose tiles look busy |
| Risk | Orange and umber can read like a poster if they spread past the hero and enquiry plates | Gimmicky; drawing is unreadable at phone bar widths | "Animation all over" (v3's failure); the film starts as a small tile; filling the logo breaks the logo rule |
| Verdict | **Chosen** | Rejected: its best part (the bars) is kept, scaled down, inside Interior Design | Rejected: gimmicky, and the film is not the hero |

**Honest board reading.** A is the only one where an outsider asks "what is this?" in the first second and still sees a premium studio after one scroll. B is clever but reads as an effect. C is the most "designed" and the least Artilect.

---

## 2. Tokens

### 2.1 Colour

Grounds are warm and light. The rooms stay the richest thing on the page. Ink is a warm umber used **for type only, never as a ground**. Hues were sampled this stage from the Key renders and the film (median of regions in `key-06`, `key-01`, `elev-front`) and lifted to paint values. Every pair was checked against the measured award palettes, since Refero is manual-only (`library/references/refero/README.md`): Sculpting Harmony `#FFA441` with black, and MERSI `#EDE7DE` with terracotta `#AE4F2D`.

| Token | Hex | From | L (rel.) | Use |
|---|---|---|:-:|---|
| Cream | `#F5EDE0` | Key plaster and floor (`#937863`) lifted | .854 | Page ground |
| Sand | `#E8D7BE` | Key floor and oak (`#815D4C`) lifted | .695 | Project Management, How we deliver, footer grounds |
| Apricot | `#F2994A` | Key terracotta chairs and ceiling hue, lightened toward Sculpting's `#FFA441` | .422 | **Two plates only:** hero and enquiry |
| Terracotta | `#A9472E` | Key ceiling `#693732` / `#603A32` lifted | .131 | Service names, elevation bars, caption cards. Never a full-screen ground |
| Kiln | `#C93F16` | Studio X orange, darkened until white text passes | .147 | Primary buttons (Start a Project, Explore …) |
| Ochre | `#D59B45` | Key timber in daylight | .380 | 2 px rules in How we deliver, hairline accents. Never text on Sand |
| Umber | `#2A1A13` | Key chair shadow `#4D342B` deepened | .013 | All text and plate letters. **Not a ground** |
| Umber 70 | `#5E4A3E` | Umber on cream at 70 % | .076 | Captions, meta |
| Teal | `#00C09F` | Logo | .402 | **The logo's A only.** Nowhere else |

**Contrast (WCAG 2.x, computed this stage)**

| Text on ground | Ratio | Rule |
|---|:-:|---|
| Umber on Cream | 14.39 | Pass AAA |
| Umber on Sand | 11.86 | Pass AAA |
| Umber on Apricot (plate letters, H1, service links) | 7.51 | Pass AAA |
| Terracotta on Cream (service names, 195 px +) | 4.98 | Pass AA, including small text |
| Terracotta on Sand | 4.11 | Large text only (names ≥ 72 px) |
| White on Kiln (buttons, 15–16 px, 620 weight) | 4.99 | Pass AA |
| Umber 70 on Cream (captions 13 px) | 7.16 | Pass |
| Umber 70 on Apricot | 3.73 | **Not allowed.** Plate text is full Umber |
| Teal on Cream | 2.00 | Logo only, never text |

**Balance:** Cream about 70 % of page area, Sand 15 %, Apricot 2 screens (hero and enquiry), Terracotta only in type and bars, Kiln only in buttons. No section darker than its `audit/before/` equivalent (gate c).

### 2.2 Starter mapping (`preview/src/styles/tokens.css`)

Keep every starter name. Replace the v4 values:

```css
--cream:#F5EDE0; --sand:#E8D7BE; --apricot:#F2994A; --terra:#A9472E; --kiln:#C93F16; --ochre:#D59B45; --umber:#2A1A13; --umber-70:#5E4A3E; --teal:#00C09F;
--bg: var(--cream); --ink: var(--umber); --metal: var(--kiln); --btn-label:#FFFFFF; --haze: var(--sand);
--accent-line: var(--ochre); --focus: var(--umber); --ink-soft: var(--umber-70); --line: rgba(42,26,19,.14); --glass: rgba(245,237,224,.92);
--night: var(--umber); /* legacy: skip link and toast only, never a section ground */
--display:"Bricolage Grotesque", system-ui, sans-serif; --body:"Bricolage Grotesque", system-ui, sans-serif; --serif:"Newsreader", Georgia, serif; --mono: var(--body);
--radius-card:0; --radius-pill:999px;
[data-world="cream"]{--bg:var(--cream)} [data-world="sand"]{--bg:var(--sand);--haze:var(--cream)} [data-world="apricot"]{--bg:var(--apricot);--ink-soft:var(--umber)}
```
Remove `[data-world="paper|stone|sage|petrol"]`.

### 2.3 Type

| Family | Google Fonts | Axes used | Why |
|---|---|---|---|
| **Bricolage Grotesque** | `opsz 12–96, wdth 75–100, wght 200–800` | Display: wdth 75, wght 800, opsz 96. UI and body: wdth 100, wght 400–620, opsz 14 | Compressed and ultra-bold with ink-trap character, so it reads made, not default. Its width axis gives the kinetic plate a second variable beside `scaleY`. It is not used on any bench brand (KK Instrument Serif, Underneat Fraunces, Sarkar Unbounded, OWN Archivo, AiPreneurs Clash) and is not on the banned list. Tested this stage against Anton, Big Shoulders, Sofia Sans Extra Condensed, Smooch Sans, League Gothic, Antonio and Six Caps (`scratchpad v5/fonts.png`). Anton and Antonio read generic, Six Caps too thin, Smooch Sans too sporty |
| **Newsreader** | `opsz 6–72, wght 400–500, ital` | Statements, the H1, service meanings, quotes | A warm text serif with optical sizes, in the role Reckless plays on Sculpting Harmony. It softens the loud grotesk into "studio" |

Self-host two Latin woff2 subsets (Bricolage variable, Newsreader roman and italic 400–500), preload Bricolage only. Measured fits use Bricolage 75/800 caps with −.01em tracking (`scratchpad v5/m2.mjs`):

| Word | Width (em) |
|---|---:|
| ARTILECT | 2.772 |
| INTERIOR DESIGN | 5.143 |
| PROJECT MANAGEMENT | 7.130 |
| SUSTAINABILITY | 4.946 |
| MANAGEMENT | 4.432 |
| LET'S DESIGN | 3.889 |
| WHAT'S NEXT | 4.082 |
| HOW WE DELIVER | 5.139 |
| SELECTED WORK | 4.884 |

**Scale** (390 → 1440; capped at 1920)

| Role | Face | 1440 | 390 | Rule |
|---|---|---:|---:|---|
| Plate letters ARTILECT | Bricolage 75/800 caps | font 464 px, fit to 1392 px; `scaleY` sets the cap height to **356 px** | font 129 px, fit to 374 px; `scaleY 3.1` → **296 px** cap | Font size = measure ÷ 2.772 em; `scaleY` = target cap ÷ (font × .74). At 1920 cap the target at 40 % of the viewport height |
| Service name | Bricolage 75/800 caps, Terracotta | Fit to 1392 px on one line: ID **270**, PM **195**, SUS **281** px | Two lines, fit the longer line to 354 px: ID 127, PM 80, SUS 72 px (one line); `scaleY 1.5` at rest → cap 140 / 89 / 80 px | Same press language as the plate |
| Enquiry plate | Bricolage 75/800 caps | Two lines fit to 1392 px: about **341 px** | Two lines fit to 354 px: 87 px, `scaleY 2.2` | Bookend |
| H2 (deliver, work, films, trust) | Bricolage 75/800 caps | 120 px | 64 px | Never fit to width; left aligned |
| H1 | Newsreader 400 | 27 px, line 1.1, max 520 px | 19 px | On the plate, Umber |
| Philosophy statement | Newsreader 400, italic for "every line" and "every material" | 64 px, line 1.05, max 1180 px | 34 px | Word fill (§4) |
| Service meaning | Newsreader 400 | 40 px | 26 px | |
| Duration figure | Bricolage 75/800, Umber | 120 px | 64 px | Ochre is only the 2 px rule above each row (Ochre text fails on Sand) |
| Body | Bricolage 100/400 opsz 14 | 17 px, line 1.55 | 16 px | |
| Value line | Bricolage 100/600 | 15 px | 15 px | |
| Button | Bricolage 100/620 | 15 px, 52 px tall, pill | 15 px, 52 px | Tap ≥ 44 |
| Caption | Bricolage 100/500 | 13 px | 12 px | Umber 70 |
| Quote | Newsreader 400 | 34 px | 24 px | |

**Banned:** outline or ghost type, mono labels, uppercase tracked eyebrows (the "01 / 03" counter is 13 px sentence case), weight under 400 for text, any display type set on a room image.

**Logo:** real SVG only (`preview/public/img/brand/artilect-logo-dark.svg`, teal A plus near-black letters) in the Cream pill. Never redrawn, recoloured or filled. ARTILECT on the plate is the name set in type, not the logo (see §6, decision D2).

---

## 3. Motion principles

Written by the motion director, 2026-11-10 (status **draft**). It answers the owner's v3 verdict ("the gate shape and that animation all over the home page is not worth it", "the video is not playing") and the v5 brief ("what is this?!"). There is one loud, physical moment at the top, and the rest of the page stays quiet.

| # | Principle | Rule |
|---|---|---|
| M1 | **One loud moment** | The Press (§4.1) is the only scrubbed, pinned motion on the page. The load-in (§4.2) and the enquiry plate (§4.4) use the same press language as short, time-based plays that run once. Line to Room (§4.3) is one in-frame play. Everything else is a reveal ≤ 600 ms or a muted loop. No parallax, tilt, cursor followers, blur, glow, particles, masks, arches or WebGL |
| M2 | **Heavy, not digital** | The letters behave like a material: an **anticipation squash** before the lift, a **stretch** while pulled, an **accordion squeeze** against the top edge, and an inertia stretch tied to scroll velocity. All of it is `transform` only (`translateY`, `scaleY`, `scaleX`); nothing fades. The `wdth` axis stays at 75 because animating it would re-lay text every frame. Nothing oscillates: every overshoot settles in a single move |
| M3 | **The film is a reward, never a canvas** | Nothing is drawn, masked or clipped on the `<video>`. Opaque apricot columns move off it. The only thing JS does to the film is a `translateY` on its wrapper, so the strip shows the room's middle at rest |
| M4 | **The film plays, full stop** | The v4 contract stays: `<source>`s are in the prerendered HTML, `autoplay muted loop playsinline preload="metadata" poster`, and there are no guards. JS pauses the film only when it is fully off-screen, under Save-Data, or when the visitor taps the chip. **Change to note:** under reduced motion the film keeps playing, with the pause chip visible (WCAG 2.2.2); see the caller decision in the return |
| M5 | **Short pin, native phone** | Desktop runway is 1.4 screens (1,260 px) on a sticky 100 vh stage with Lenis. Phone runway is 1.3 screens (1,100 px) on a sticky `100svh` stage with native scroll and no `pin: true`. No other sticky stage exists on the page |
| M6 | **Phone first, same feel** | Same 8 columns, same squash, stretch and squeeze, same staircase, same payoff frame (film full-bleed). Both branches live in one file through `mm.add({ desk: DESK_Q, phone: PHONE_Q })` |
| M7 | **Reduced motion / no JS** | `html:not(.live)`: the plate sits static at rest (68 %) above the film strip, which is playing (no JS and reduced) or on its poster with a play chip (Save-Data). The H1 and the three service links are visible, bars show as the finished render, and every reveal is shown. Nothing sits at opacity 0 |

**Tokens.** `--t-fast` 240 ms · `--t-base` 600 ms · `--t-slow` 1100 ms · `--ease-out` `cubic-bezier(.16,1,.3,1)` (`expo.out`) · `--ease-inout` `cubic-bezier(.65,0,.35,1)` (`power2.inOut`) · **new** `--ease-land` `cubic-bezier(.33,1,.68,1)` (`power3.out`, the landing of a heavy letter). Lift curves use `power2.in` (slow start, so the letters feel heavy). One screen = 900 px at 1440×900 and 844 px at 390×844. In the press, p = (scrollY − hero top) ÷ T.

## 4. Signature moments

### 4.0 The moments

| # | Page · section | Moment | Technique | Phone | Cost (JS gz · media · LCP) |
|---|---|---|---|---|---|
| ★ 4.1 | Home · `#hero` | **The Press**: 8 apricot columns lift off the playing film at their own rates, the letters squash, stretch and squeeze, and the plate leaves as a staircase | `scrub()` (existing) on `.press`, sticky stage, per-column transforms computed in one `onUpdate`, velocity stretch via `gsap.quickTo` | Same move, letters 296 px, columns 44–48 px, `100svh` sticky stage, native scroll, `scrub: .3` | ≈ 4.5 KB · 0 new (film as v4) · LCP = poster `<img>` in HTML; letters always painted |
| 4.2 | Home · `#hero` (load) | **Load-in**: the letters press up out of the plate's baseline, left to right, in 0.97 s, once per session | One GSAP timeline, `scaleY` .08 → 1.04 → 1, skippable, `sessionStorage` | Same | ≈ .6 KB · 0 · none (opacity stays 1) |
| 4.3 | Home · `#interior-design` media | **Line to Room**: the Key elevation is plotted as terracotta bars that grow from the floor line, then each column turns like a louvre into the Key render | One 2D canvas over the `<img>`, `playInView` (existing, `replay: false`), `coverFit` (existing) for the render slices, luminance precomputed at build | Same, 60 × 32 cells in 354×330, 2.2 s | ≈ 2.5 KB + bars data 3 KB · render WebP ≤ 260 / 80 KB, lazy · none |
| 4.4 | Home · `#contact` | **Bookend plate**: LET'S DESIGN / WHAT'S NEXT presses up from its baselines once, in 1.0 s | Same timeline factory as 4.2, ScrollTrigger `once` at `top 60%` | Same | ≈ .3 KB (shared) · 0 · none |
| 4.5 | `#interior-design`, `#design-pm`, `#sustainability` names | Quiet: the name presses up once | `scaleY` .55 → 1 (× rest scale), 600 ms `expo.out`, `once` at `top 80%` | Same, rest `scaleY` 1.5 | ≈ .2 KB · 0 · none |
| 4.6 | `#philosophy` | Quiet: the words fill as you read | Word opacity .2 → 1 scrubbed `top 80%` → `top 35%` (`splitWords`, existing) | Same | ≈ .4 KB · 0 · none |
| 4.7 | `#sustainability`, `#films`, `#work`, rest | Quiet: loops play in view, one at a time; snap rails; `[data-reveal]` | `loopSolo` (existing), `rail.js`, `initReveals` | Snapped card plays; same reveals | ≈ 1 KB · loops as v4, lazy · none |

There are 3 moments plus a bookend, and 3 quiet rows, fewer than the usual 6–8 on purpose. The owner rejected "animation all over the page", so every row from 4.5 to 4.7 is under 600 ms or a loop.

### 4.1 The Press ★

**What the visitor sees.** The first screen is an apricot plate of ARTILECT with his film already playing in the strip below. The visitor scrolls, and the whole plate sinks a few pixels as if pressed. Then the columns tear upward one at a time, each letter stretching as it is pulled and squeezing flat like an accordion as it reaches the top. The bottom edge becomes a staircase of columns, and the film rises to fill the gaps. By 80 % of the runway the film is full-bleed and nothing is on it.

| | 1440×900 | 390×844 |
|---|---|---|
| **Stage** | `.press` height = 100 vh + T; `.press__stage` `position: sticky; top: 0; height: 100vh` | `.press` = `100svh` + T; stage `height: 100svh` (never taller than the screen) |
| **Runway T** | **1,260 px** (1.4 screens), set from `innerHeight` at mount and not recomputed on height-only resizes | **1,100 px** (1.3 screens) |
| **Trigger** | `scrub(press, { start: 'top top', end: () => '+=' + T, scrub: .5 })`, with Lenis on | Same, `scrub: .3`, native scroll |
| **Plate** | 0–610 px (68 %), 8 columns. Each column's width = the measured advance of its letter (`getBoundingClientRect` at `fonts.ready`), and the 24 px side margins are added to columns A and T, so the widths sum to 1,440 with no seams. Column: `overflow: hidden; background: var(--apricot)` | 0–560 (66 %), columns 44–48 px, margins 8 px |
| **Letters** | Bricolage 75/800 caps. Font size = 1,392 ÷ 2.772 ≈ **502 px**, so rest `scaleY` = 356 ÷ (502 × .74) ≈ **.96**. Cap 356 px with its top at 86 px. `transform-origin: 50% 0` | Font size = 374 ÷ 2.772 ≈ **135 px**, rest `scaleY` = 296 ÷ (135 × .74) ≈ **2.96**. Cap 296 with its top at 78 |
| **Film** | The video wrapper fills the stage (cover 1600×900 at (−80, 0)). At rest it carries `translateY(+215px)`, so the frame's 60 % line sits at the strip's centre (755 px) | Cover 474.8×844 at (−42.4, 0); `translateY(+196px)` puts the 60 % line at the strip centre (702 px) |
| **Viewport change** | 68 % plate → 0 %, and the strip re-frames: **≈ 100 % of pixels change** p 0 → 1 (gate ≥ 70 %) | Same, ≈ 100 % |

**Per-column curves** (i = 0…7, A R T I L E C T; rates r = `[.55, .8, .35, .95, .6, 1, .45, .75]`)

```
d_i  = .08 + (1 − r_i) × .34          // start: E at .080, I .097, R .148, T(8) .165, L .216, A .233, C .267, T(3) .301
q_i  = clamp((p − d_i) / .50, 0, 1)   // every column is gone by p .80
lift = X × q_i²                       // power2.in; X = plate height + 60 (670 desk / 620 phone)
col.y = −lift  (+10 px × anticipation, below)
video.y = min( k × (1 − power2.inOut(clamp(p / .6))),  min_i(colBottom_i) )   // k = 215 / 196; never a gap above the film
```

**Keyframes**

| p | Columns and letters (both widths) | Plate copy, film, chip |
|---|---|---|
| 0 | Rest frame (§5.2) | H1 and service links at 1; film `translateY` k |
| 0 → .08 | **Anticipation**, `power2.out`: every column y 0 → **+10 px**; letters `scaleY` × .95, `scaleX` 1 → 1.03 (pressed into the plate) | H1 and links opacity 1 → 0, y 0 → −16, done by **.10**, before any column bottom reaches them (gate b: no text on the film) |
| d_i → d_i + .10 (q 0 → .2) | **Stretch**: column y +10 → lift; letter `scaleY` × 1 → **1.16**, `scaleX` 1.03 → .97 (`power1.out`). The tail stays inside the column, which clips it | Film y eases up |
| q .2 → .55 | Letter `scaleY` × 1.16 → 1.0, `scaleX` → 1.0 (`power1.inOut`) while it travels | |
| q .55 → 1 | **Accordion squeeze** against the top edge: `scaleY` × 1.0 → **.42**, `scaleX` → **1.10** (`power2.in`), clipped by the column | |
| any | **Inertia stretch** on an inner wrapper `.ltr-v`: `scaleY` = 1 + clamp(\|velocity\| ÷ 6000, 0, .10), via `gsap.quickTo(…, { duration: .45, ease: 'power3.out' })`, so a hard flick visibly drags the letters, and they settle in one move with no wobble | |
| .80 → 1.00 | All columns out; `.press__plate` `visibility: hidden` | Film full-bleed, chip ▶ bottom right. Hold ≈ 250 / 220 px |
| after T | Stage unsticks and scrolls away natively; `#philosophy` (Cream) rises over the film's bottom | IO on the stage: film pauses at 0 % visible and resumes when back |

**Probe stops: expected column bottoms (stage px, ± 4).** Use these to check the staircase shape.

| p | A | R | T | I | L | E | C | T | Film y | Plate area |
|---|---|---|---|---|---|---|---|---|---|---|
| desk 0 / .08 | 610 | 610 | 610 | 610 | 610 | 610 | 610 | 610 | 215 / 207 (+10 col y at .08) | 68 % |
| desk .35 | 573 | 501 | 604 | 438 | 562 | 415 | 592 | 518 | 75 | 58 % |
| desk .50 | 419 | 278 | 504 | 175 | 394 | 137 | 465 | 309 | 12 | 37 % |
| desk .65 | 144 | out | 284 | out | 105 | out | 217 | out | 0 | 10 % |
| desk .80 → 1 | out | out | out | out | out | out | out | out | 0 | 0 % |
| phone .35 | 526 | 459 | 554 | 401 | 515 | 379 | 543 | 475 | 68 | 57 % |
| phone .50 | 383 | 253 | 462 | 157 | 360 | 123 | 425 | 282 | 11 | 36 % |
| phone .65 | 129 | out | 258 | out | 93 | out | 196 | out | 0 | 10 % |

The phone at p .50 matches the board's "390 mid" (columns standing from about 120 px to 460 px).

**Phone translation.** Same columns, letters, curves and payoff, at 296 px letters on a `100svh` sticky stage with a 1.1-screen runway, native scroll and `scrub: .3`. The velocity stretch is kept (it is what makes the letters feel heavy under a thumb flick). The H1 and service links fade by p .10. The dock stays fixed. There is no horizontal travel, no pin taller than the screen and nothing hover-only. Payoff frame: film full-bleed under the pill and dock.

**Reduced motion / no JS.** `html:not(.live)`: `.press` height = `100svh`, stage static, plate at rest (68 % / 66 %), letters at rest `scaleY`, and H1 and links visible. The film strip plays (no JS: HTML autoplay; reduced: autoplay with a pause chip). Save-Data: poster with a play chip. No scrub and no runway.

**Cost.** `hero-press/section.js` ≈ 4.5 KB gz (layout, curves, quickTo, probe API). No new media. Eight `transform` writes per frame on 8 composited layers (`will-change: transform` on columns only while `.press` is in view).

### 4.2 Load-in

| | Both widths |
|---|---|
| **What** | The plate and film strip are painted from the first frame. Only the letters animate: each starts pressed flat on its baseline and presses up to full height, left to right |
| **Timeline** | Per letter: `scaleY` (× rest) **.08 → 1.04** over .45 s on `power3.out` (`--ease-land`), then **1.04 → 1** over .20 s on `power2.inOut`. `transform-origin: 50% 100%` during the intro, switched to `50% 0` at the end (same pixels at scale 1). Stagger **.045 s** → total .315 + .65 = **0.965 s** |
| **Start** | `document.fonts.load('800 100px "Bricolage Plate"')` resolves, or 1,200 ms pass, whichever comes first |
| **Skippable** | Any `wheel`, `touchstart`, `keydown` or `scroll` → `tl.progress(1)` |
| **Not repeated** | `sessionStorage['al-press-in']`. Skipped too if the page loads with `scrollY > 0` or a hash |
| **Before JS** | The inline `<head>` script adds `html.intro` only if motion is allowed and the flag is absent. CSS `html.intro .ltr { transform: … scaleY(.08) }`. The same script removes `.intro` after 2,500 ms as a failsafe |
| **Phone** | Same timeline, same 0.965 s, letters 296 px. Payoff = the rest frame |
| **Reduced / no JS** | No `.intro`; letters at rest from the HTML |
| **Cost / LCP** | ≈ .6 KB. Opacity never changes, so the letters are painted (an LCP candidate at their first-paint size), and the LCP stays the preloaded poster `<img>`. The plate face uses `font-display: block` under the alias `"Bricolage Plate"` (same file, preloaded), so fallback letters never flash at 500 px. The body uses the same file with `swap` |

### 4.3 Line to Room (`#interior-design` media)

**What the visitor sees.** Inside the Interior Design frame there is a cream field with one hairline floor. The elevation plots itself as vertical terracotta bars growing upward, left to right; thicker bars are the darker parts of the drawing (the arched windows, frames and counter). Then each column turns like a louvre, its bars narrowing to a hairline while a slice of the Key render opens in its place, sweeping left to right. The frame ends on the untouched render, and the caption reads "Key, Saadiyat Island · Elevation → Render".

| | 1440 (frame 864×900) | 390 (frame 354×330) |
|---|---|---|
| **Trigger** | `playInView(figure, build, { threshold: .5, replay: false, tapToReplay: true })` (existing) | Same |
| **Grid** | **120 columns × 48 cells** | **60 × 32** (caller: ≈ 60 bars) |
| **Source of the bars** | The elevation's café bay around the arched windows: `elev-right` crop x 480–888, y 0–425 (on the 1440 file), the frame's aspect. Luminance is precomputed at build into `src/data/bars-key.json` (two grids, uint8, base64 ≈ 3 KB gz). The elevation JPG is **never downloaded** | Same file, phone grid |
| **Cell draw** | Terracotta `#A9472E` rect centred in the column; width = colW × (.15 + .75 × darkness^1.2); height = cell height + .5 px (cells merge into continuous bars of varying thickness) | Same |
| **Phase 1, plot** | 0 → **.90 s**: column i's drawn height = H × `power2.out`(clamp(t ÷ .9 × 1.25 − i/N × .25)), so the bars rise from the floor line in a left-to-right wave | 0 → **.80 s** |
| **Hold** | .90 → 1.10 s | .80 → 1.00 s |
| **Phase 2, louvre** | Column i starts at 1.10 + (i ÷ N) × 1.05 s and lasts **.45 s** on `power2.inOut`: bars width × (1 − e) and the render slice width × e, both centred on the column. Render slice source rect from `coverFit(imgW, imgH, frame)` (existing), so the last frame is pixel-identical to the `<img>` | Start 1.00 + (i ÷ N) × .75 s, .45 s each |
| **End** | **2.60 s**. The canvas gets `hidden` and the `<img>` (the render) shows | **2.20 s** |
| **Canvas** | One `<canvas>` absolute over the `<img>`, size = frame × min(DPR, 2). Draw only while the timeline runs (the `onUpdate`) | DPR ≤ 2 |
| **Before play** | Cream with a 1 px terracotta floor line at the bottom 8 % (the plot's baseline) | Same |
| **Area changed** | 60 % of the frame width, ≈ 36 % of the viewport | 354×330 ≈ 35 % of the viewport |
| **Reduced / no JS** | `playInView` jumps to `progress(1)`; the canvas stays `hidden`; the render `<img>` shows. No JS: `<img>` only | Same |
| **Cost** | ≈ 2.5 KB gz plus 3 KB data. Per frame: 5,760 `fillRect` + ≤ 120 `drawImage` for 2.6 s, once | 1,920 + ≤ 60 per frame, 2.2 s once |

### 4.4 Bookend plate (`#contact`)

| | 1440 | 390 |
|---|---|---|
| **What** | The apricot plate returns, and LET'S DESIGN / WHAT'S NEXT presses up from its two baselines as in 4.2. No pin, no lift. The button and contact details reveal 200 ms after the last letter | Same, 2 lines at 87 px × `scaleY 2.2` |
| **Trigger** | ScrollTrigger `start: 'top 60%'`, `once: true` | Same |
| **Timeline** | 21 glyphs (apostrophes included), each `scaleY` .08 → 1.04 → 1 (.40 s `power3.out` + .15 s `power2.inOut`), stagger **.022 s** → **1.0 s** total; line 2 starts as line 1 is halfway | Same |
| **Reduced / no JS** | Letters at rest; `aria-label` on the `h2` | Same |
| **Cost** | Shares the 4.2 factory (`pressIn(letters, opts)` in `hero-press/press.js`) | |

### 4.5–4.7 Quiet

| # | Section | Spec, both widths | Reduced |
|---|---|---|---|
| 4.5 | Service names | Once at `top 80%`: `scaleY` (× rest: 1 desktop, 1.5 phone) **.55 → 1**, origin bottom, **600 ms `expo.out`**. Meaning, text, value and button `[data-reveal-group="90"]` | Static |
| 4.6 | Philosophy | `splitWords` (existing); word opacity .2 → 1 scrubbed `top 80%` → `top 35%`, stagger in scroll space. Opacity only | All at 1 |
| 4.7 | Sustainability loop, films, work | `loopSolo` (existing, threshold .6, poster first, seam .5 s); `#films` snap rail, the snapped card plays; `#work` snap rail with no tilt; everything else uses `[data-reveal]` at `--t-base` | Posters with `controls`; all shown |

Project Management's Manchester still is a plain `[data-reveal]`: the built room is shown untouched and still, on purpose.

### 4.8 Phone parity table

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 4.1 | The Press | `scrub` .5, sticky 100 vh stage, T 1,260, 8 columns 120–230 px, letters 356, Lenis, velocity stretch | `scrub` .3, sticky `100svh` stage, T 1,100, columns 44–48 px, letters 296, native scroll, velocity stretch | **Yes**: film full-bleed, plate gone; the mid-frame staircase matches the board | ≈ 4.5 KB shared; 0 media; ≈ 100 % area |
| 4.2 | Load-in | Letters press up, .965 s, once | Same | Yes: the rest frame | ≈ .6 KB |
| 4.3 | Line to Room | Canvas 864×900, 120 × 48, 2.6 s, in view once | Canvas 354×330, 60 × 32, 2.2 s, in view once, tap replays | Yes: the plain Key render | ≈ 2.5 + 3 KB; render WebP ≤ 80 KB |
| 4.4 | Bookend | 21 glyphs press up, 1.0 s, once | Same, 2 lines | Yes | shared |
| 4.5 | Names | `scaleY` .55 → 1, 600 ms | Same on 2 lines | Yes | ≈ .2 KB |
| 4.6 | Philosophy | Word fill scrub | Same | Yes | ≈ .4 KB |
| 4.7 | Loops, rails | Row/rail, `loopSolo` | Snap rail, the snapped card plays | Yes | loops as v4, ≤ .58 MB each, lazy |

Gate: `node engine/tools/motion-parity.js artilect home --steps 36` PASS. Expected ratio ≈ 1.0, since every moment runs the same at both widths.

### 4.9 Performance budget (phone floor = `MOBILE-PARITY.md` §2)

| Measure | Desktop 1440 | Phone 390 |
|---|---|---|
| **JS gz** | GSAP + ScrollTrigger ≈ 46 + Lenis 5.5 (dynamic) + page ≤ **14** → ≤ 66 KB | ≈ 46 + page ≤ 14 → ≤ **60 KB**; page motion ≤ 14 KB (ceiling 25) |
| **Before the film** (HTML, CSS, JS, preloaded font, poster) | ≤ 330 KB | ≤ **270 KB**: HTML 20 · CSS 14 · JS 60 · Bricolage 2 subsets ≤ 95 · poster 50. Newsreader (≤ 2 × 40 KB) loads with `swap`, not preloaded |
| **Hero media** | `video/v4/hero-reel.mp4` **17.8 MB**, the owner's original, streamed (first 3 s ≈ 2.2 MB); poster `hero-poster-desktop.webp` 110 KB | `video/v4/hero-phone-full.mp4` **2.97 MB** (first 3 s ≈ 370 KB); poster `hero-poster-phone.webp` 50 KB. **Owner exception** to "no video in the first phone viewport" (D1 = 32 % strip); the poster is preloaded with `fetchpriority="high"` |
| **New images** | `img/v5/key-02-1920.webp` ≤ 260 KB, lazy, 800 px ahead (`preloadNear`) | `key-02-800.webp` ≤ 80 KB |
| **Loops** | Saars 1.13 MB, cards ≤ .77 MB, all lazy, one decode at a time | Saars .58 MB, cards ≤ .35 MB |
| **Fonts** | 2 families, self-hosted woff2 Latin subsets: Bricolage Grotesque variable (wdth 75–100, wght 400–800, opsz) ≤ 95 KB, **preloaded**; Newsreader 400–500 roman + italic. `"Bricolage Plate"` = same file with `font-display: block` | Same |
| **LCP in server HTML** | **Yes**: the poster `<img>` in the strip, prerendered and preloaded. The plate letters are prerendered DOM text and always painted | Yes. Target LCP ≤ 2.5 s, Lighthouse mobile perf ≥ 85 |
| **Frames** | Press: 8 + 1 transform writes per frame; canvas 2.6 s once | ≤ 10 % frames > 50 ms at CPU × 4 |
| **CLS** | ≤ .1: columns are measured before the intro and the plate height is fixed in CSS (`68svh` / `66svh` clamp) | Same |
| **Videos decoding** | ≤ 1 at any stop (the hero is paused at 0 % visible, then `loopSolo`) | Same |

### 4.10 Mechanics the builder must honour

```html
<section id="hero" class="press" data-section="hero">                        <!-- live: height calc(100svh + var(--T)) -->
  <div class="press__stage">                                                  <!-- sticky top 0; 100svh -->
    <div class="press__film">                                                 <!-- absolute inset 0; translateY scrubbed; never clipped -->
      <picture>…poster phone/desktop (v4)…<img class="film__poster" fetchpriority="high" alt=""></picture>
      <video class="film__video" autoplay muted loop playsinline preload="metadata" poster="/video/v4/hero-poster-phone.webp" aria-hidden="true" tabindex="-1">
        <source src="/video/v4/hero-phone-full.mp4" type="video/mp4" media="(max-width: 767px), (max-aspect-ratio: 9/10)">
        <source src="/video/v4/hero-reel.mp4" type="video/mp4"></video>
      <button class="film__chip">Film playing · sound off</button>
    </div>
    <div class="press__plate" aria-hidden="true">                             <!-- 68svh desk / 66svh phone; flex row of 8 -->
      8 × <div class="col"><span class="ltr-v"><span class="ltr">A</span></span></div>
    </div>
    <div class="press__copy"><h1>…</h1><nav aria-label="Services">3 links</nav></div>  <!-- on the plate; fades by p .10 -->
    <span class="sr-only">Artilect Designs</span>
  </div>
</section>
```

| Decision | Spec |
|---|---|
| **Hero contract** | v4 markup, unchanged. JS on the film: the `.press__film` wrapper `translateY` only; pause at 0 % visible (IO, threshold 0) and resume on return; Save-Data → poster + chip; chip toggles. No `data-src`, no lite mode, no device or network guard |
| **One `layout(W, H)`** | Returns T, k, X, plate height, column widths and rest `scaleY`. Called at mount, on `fonts.ready` (`settle()`), and on width changes only |
| **Branches** | `mm.add({ desk: DESK_Q, phone: PHONE_Q }, …)` in `hero-press/section.js`; tablets in portrait (`max-aspect-ratio: 9/10`) take phone |
| **Transforms** | Column: `translate3d(0, y, 0)`. `.ltr`: `scaleX() scaleY()` from the scrub. `.ltr-v`: `scaleY` from velocity. Never `font-variation-settings` per frame |
| **Header pill / dock** | Both stay fixed over the plate and film; the pill is never hidden during the press |
| **`press.js`** | `pressIn(letters, { stagger, up = .45, settle = .2, from = .08, peak = 1.04 })` → timeline. Brand file, used by 4.2 and 4.4 |
| **`lineToRoom`** | `lineToRoom(figure, { grid, img, cols, rows, plot, louvre })` in `service/line-to-room.js`, wrapped by `playInView` |
| **`NEW HELPER`** (proposed for the starter via `LEARNINGS.md` only, not copied into Revamp-Engine) | `velocityStretch(targets, { max = .10, divisor = 6000, duration = .45, prop = 'scaleY' }) → cleanup`. It is generic for any kinetic wordmark (KK LUNA/SOLARIS would have used it). Reduced motion: no-op |

**No WebGL.** Phase-2 upsell: a true per-glyph mesh deform of the plate (Sculpting's three.js shader) and a real-time halftone of the elevation in a shader. Neither belongs in a preview.

### 4.11 Probe plan (`audit/probe-v5.mjs` + `motion-parity.js --steps 36`)

With `?probe=1`, `window.__press = { T, layout(), seek(p), release(), freeze(t = 7), state() }`. Here `state()` returns `{ p, cols:[{x,w,bottom,scaleY,scaleX}], filmY, copyOpacity, playing:[ids] }`. `window.__line = { seek(t), state() }`.

| # | Check | Method | Pass |
|---|---|---|---|
| P1 | **Film plays ≤ 3 s** | 1440×900 and 390×844 (iPhone UA, touch); `goto` with `waitUntil: 'load'`; read `currentTime` at +1 s and +3 s. Repeat with JS off and with `reducedMotion: 'reduce'` | `paused === false`, `readyState ≥ 3`, Δt ≥ 1.5 s, opacity 1, `currentSrc` ends `hero-reel.mp4` / `hero-phone-full.mp4`, 0 console errors, in all 3 contexts × 2 widths. Save-Data context: paused + chip |
| P2 | **Press rects at stops** | `seek(p)` for p ∈ {0, .08, .35, .50, .65, .80, 1}; read `state().cols[i].bottom`, `filmY` | Matches the §4.1 stop table ± 4 px at both widths; filmY ≤ min(bottom) at every stop; `.press__film` and ancestors have no `mask`, no `clip-path` other than `none`, no `border-radius` |
| P2b | **Area** | `freeze(7)`; screenshots at p 0 and 1; 96-cell diff | ≥ **70 %** cells changed, both widths (expected ≈ 95–100) |
| P2c | **No text on film** | At p .08 → .35 in .03 steps: `copyOpacity` and the copy's bottom vs min(col bottom) | copyOpacity = 0 whenever any column bottom < copy bottom |
| P2d | **Squash, stretch** | At p .20 / .45 / .70, read column E (i 5) `scaleY` ÷ rest | ≈ 1.12 (stretch) / ≈ 1.0 / ≈ .55 (squeeze) ± .05 |
| P3 | **Load-in** | Fresh context, record `transform` of `.ltr` every 50 ms from `DOMContentLoaded`; reload in the same session; then a fresh context with `mouse.wheel` at 200 ms | Done (all at rest) ≤ **1,000 ms** after start; letters' computed opacity is 1 at every sample; second load: no `.intro`; wheel at 200 ms → all at rest within 1 frame |
| P4 | **Bars resolve** | Scroll `#interior-design` media to 60 % in view; screenshots at +0.5 s, +1.0 s, +1.8 s and end (+2.7 s desk / +2.3 s phone); `__line.state()` | 0.5 s: terracotta pixels > 20 % of the frame; 1.8 s: both bars and render present; end: canvas `hidden`, frame pixel diff vs a screenshot of the `<img>` alone < 2 %, L ≥ .38 (gate a); scroll away and back → it does not replay |
| P5 | **≤ 1 video playing** | `state().playing.length` (all `<video>` with `!paused`) at y = 0, T/2, T, T + 1 screen, `#sustainability` centred, `#films` centred, `#contact`; then 10 random jumps, 1 s each | ≤ 1 everywhere; = 1 at 0 to T and at the two loop stops; at `#philosophy`, the hero is paused once 0 % visible |
| P6 | **Reduced / no JS / Save-Data** | 3 contexts × 2 widths, full-page screenshot | Plate at rest above the strip, H1 + 3 links visible, Key render visible, enquiry letters at rest, every `[data-reveal]` at opacity 1; page height without the runway |
| P7 | **Parity and smoothness** | `motion-parity.js artilect home --steps 36` | PASS; ≤ 10 % frames > 50 ms at CPU × 4; CLS ≤ .1; 0 px overflow at 390 |
| P8 | **Weight** | Resource sizes before the film at 390; `vite build` gzip report | §4.9 table |
| P9 | **Real iPhone** (owner or builder, once, deployed) | Safari, Low Power Mode on and off | Film plays (Low Power: poster + chip that plays on tap), the press feels heavy on a flick, no seams between columns |


---

## 5. Pages

### Home: journey and heights

| # | Section | `id` | Ground | Pattern reused (`SECTIONS.md` / research) | Est. 390 | Est. 1440 |
|---|---|---|---|---|:-:|:-:|
| 1 | Header pill + bottom dock | n/a | Cream glass | KK `nav-pill` (logo only); Studio X dock | fixed | fixed |
| 2 | Hero, The Press | `hero` | Apricot → film | KK `hero-eclipse` runway + `scrub()`; Sculpting T1 | 844 + 1,100 runway = 1,950 | 900 + 1,260 = 2,160 |
| 3 | Philosophy | `philosophy` | Cream | Underneat `brand-promise` + `wordRise` | 560 | 640 |
| 4 | Interior Design | `interior-design` | Cream | Shed fit-width name + Son Daven T2 in the frame | 1,150 | 1,200 |
| 5 | Project Management | `design-pm` | Sand | Same block, mirrored | 1,150 | 1,200 |
| 6 | Sustainability | `sustainability` | Cream | Same block, loop media (`playInView`) | 1,150 | 1,200 |
| 7 | How we deliver | `deliver` | Sand | Underneat `compression-legend` rhythm, as a vertical list (not five columns) | 1,250 | 1,000 |
| 8 | Selected work | `work` | Cream | KK `orbit-rail` | 1,000 | 1,000 |
| 9 | Project films | `films` | Cream | KK `orbit-rail` + `playInView` | 850 | 850 |
| 10 | Trust | `trust` | Cream | Underneat `trust-strip`, `founder` | 1,600 | 1,250 |
| 11 | Enquiry | `contact` | Apricot | Bookend plate | 700 | 760 |
| 12 | Footer | n/a | Sand | KK / Underneat `footer` | 450 | 360 |
| | **Total** | | | | **≈ 12,860** (limit 13,000) | **≈ 13,820** |

The phone page has only about 140 px to spare. If the build overshoots, trim Trust first: keep the short testimonial, and the long one moves behind "Read more".

### Phone sketches at 390 (drawn first)

```
#hero at rest (844)                 #hero mid-press                    #interior-design
┌──────────────────────────┐        ┌──────────────────────────┐       ┌──────────────────────────┐
│(◯ ARTILECT pill)         │        │(pill)  ▇▇   ▇▇▇▇    ▇▇▇  │       │(pill)                    │
│ A R T I L E C T          │ apricot│ A  ▇R▇ T ▇L▇ I  E  C  T  │ cols  │ 01 / 03 · Interior Design│
│ ███████████████ 296px    │        │ ▇  ▇▇  ▇  ▇  ▇▇ ▇▇ ▇  ▇  │ lift  │ INTERIOR    127px ×1.5   │
│ ███████████████ caps     │        │    film shows through    │       │ DESIGN      terracotta   │
│ ███████████████          │        │  ░░░░░ HERO FILM ░░░░░░  │       │ Spaces that elevate exp. │
│ H1, Newsreader 19        │        │  ░░░░░ (playing) ░░░░░░  │       │ ┌──────────────────────┐ │
│ Interior · PM · Sustain. │ links  │  ░░░░░░░░░░░░░░░░░░░░░░  │       │ │ bars → Key render    │ │
├──────────────────────────┤ 560px  │  ░░░░░░░░░░░░░░░░░░░░░░  │       │ │ 354×330              │ │
│ ░░░ FILM STRIP 284px ░░░ │        │  ░░░░░░░░░░░░░░░░░░░░░░  │       │ └──────────────────────┘ │
│ ░░░ playing ░░ ▶chip ░░░ │        │                          │       │ caption · value line     │
│  [☰ Menu][Start a Project]│ dock   │  [☰ Menu][Start a Project]│       │ [Explore Interior Design]│
└──────────────────────────┘        └──────────────────────────┘       └──────────────────────────┘
```

### 1. Header pill and dock

| | 1440 | 390 |
|---|---|---|
| Pill | Top 16, left 20. Cream glass `--glass`, real logo 14 px tall, link `/`. Stays visible over the plate and film | Top 12, left 12, logo 12 px |
| Dock | Bottom 22, centred. Cream glass pill with `☰ Menu` and **Start a Project** (Kiln, white, 44 px) → `live('/contact')` | Same, bottom 16 + `env(safe-area-inset-bottom)` |
| Menu | Side drawer at all widths: About Us · Interior Design · Project Management · Sustainability · Work · Press (`brand.nav`) | Full-height sheet |
| Behaviour | The dock hides only while the footer is in view, so it never covers the footer CTA | Same |

### 2. Hero, The Press (`#hero`, exact)

| Element | Copy / asset | 1440 | 390 | Source |
|---|---|---|---|---|
| Plate | 8 columns, Apricot, one letter each: A R T I L E C T, Umber | Plate 0–610 px (68 %). Letter cap 356 px from top 86 | Plate 0–560 px (66 %). Cap 296 px from top 78 | Brand name |
| H1 (on plate, bottom left) | Spaces that elevate experience, inspire people, and drive success. | Newsreader 27, max 520, at plate bottom −128 | Newsreader 19, full width | `brand.js hero.h1`, `home.md` |
| Service links (on plate) | Interior Design / Spaces that elevate experience / Explore → · Project Management / Design intent, delivered on site / Explore → · Sustainability / Built in from the first decision / Explore → | 3 columns right of the H1 | One row of three underlined names, 13 px; each links to `#interior-design` etc. | `brand.js services` |
| Film | `hero-reel.mp4` desktop, `hero-phone-full.mp4` phone, poster at 7.0 s | Strip 610–900 at rest, `object-position 50% 60%`; full-bleed after the press | Strip 560–844, full-bleed after | `preview/public/video/v4/` |
| Chip | ▶ Film playing · sound off (the play/pause control) | Bottom right of the film | Above the dock | New UI string |
| Accessible name | The `h1` is the H1 sentence. The plate letters are `aria-hidden`, with `<span class="sr-only">Artilect Designs</span>` | | | |

### 3. Philosophy (`#philosophy`)

| Element | Copy | Source |
|---|---|---|
| Statement | “Architecture should serve the brand and the people in it — *every line* earns its place, *every material* tells the truth.” | `home.md` |
| Attribution, 13 px | Artilect Designs — Studio Philosophy | `home.md` |
| Sub, 17 px, max 640 | We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined. | `home.md`, `brand.js statement.text` |

### 4–6. The three services (exact)

The block is the same each time. 1440: the name is fit-width across the page on one line, then a 60/40 grid with media and text (ID: media right; PM: media left; SUS: media right). 390: the name on two lines, then meaning, media 354 px wide, caption, value and button.

| | **Interior Design** `#interior-design` | **Project Management** `#design-pm` | **Sustainability** `#sustainability` |
|---|---|---|---|
| Ground | Cream | Sand | Cream |
| Counter, 13 px | 01 / 03 | 02 / 03 | 03 / 03 |
| Name | INTERIOR DESIGN (270 px / 127 px) | PROJECT MANAGEMENT (195 / 80) | SUSTAINABILITY (281 / 72) |
| Meaning, Newsreader | Spaces that elevate experience | Design intent, delivered on site | Built in from the first decision |
| Text (desktop and phone) | Theme-based interiors that bring brands to life — from the first brief and mood boards to 3D walkthroughs and a full detail drawing pack. | Design-led, not construction management. We bridge the gap between approved drawings and built reality, with a designer's eye on every site decision. | LEED ID+C advisory that starts at the first design conversation — materials, MEP, and certification strategy, not a checklist at handover. |
| Value, 600 | Five steps from brief to aftercare. Concept in 5–7 days. | Non-Conformance Reports within 24 hours. 1–2 site visits a week. Snag sign-off through to handover. | Led by Girish Mishra, LEED AP ID+C. Enter late and the credits worth having are already out of reach. |
| CTA (Kiln) | Explore Interior Design → `live('/interior-design')` | Explore Project Management → `live('/design-pm')` | Explore Sustainability → `live('/sustainability')` |
| Media | **Line to Room**: canvas over `<img>`. From `img/v5/elev-right-2880.jpg` (bars) to `img/v5/key-02-2880.jpg` (render); the `<img>` is the render, so no-JS shows the room | `site/public/media/completed/manchester-02.jpg` (1600×1200, L .47), still, untouched | Saars Green walkthrough loop `video/v4/loop-saars-10-{d,p}.mp4`, poster `-d.webp` (L .53), `playInView` |
| Frame | 864×900 at 1440; 354×330 at 390 | 864×648 at 1440 (4:3, native); 354×266 at 390 | 864×960 at 1440; 354×393 at 390 |
| Caption | Key, Saadiyat Island · Elevation → Render | Joe & The Juice, Manchester · Built | Saars Green · Walkthrough · Concept |
| Alt | Key, Saadiyat Island — a long wood-toned table built around a tree, terracotta-coloured chairs and a banquette beside tall windows (render), drawn first as its side elevation | Joe & The Juice, Manchester — timber armchairs under lantern pendants at a street-corner window | Saars Green, from the walkthrough film — lounge seating and planting under ring pendants beside full-height glazing |
| Sources | `home.ts` SERVICES[0], `home.md` | `home.ts` SERVICES[1], `content/design-pm.md` | `home.ts` SERVICES[2], `content/sustainability.md`, `home.md` film label |

### 7. How we deliver (`#deliver`)

Sand. H2 "How we deliver" (120 / 64 px). Lead-in: "Five steps, from brief to aftercare." Then a **vertical list**: duration figure in Umber (120 / 64 px) on the left, title and summary on the right, with an Ochre 2 px rule between rows. Copy is verbatim from `brand.js deliver.steps` (`process.ts`). No inset film.

### 8. Selected work (`#work`)

Cream. H2 "Selected work". The lead is Joe & The Juice, Al Hamra Mall, Ras Al Khaimah (`v3/work-lead`, no status label). Rail: as `brand.js projects.rail`. Square frames 628×785 at 1440 and 300×400 at 390, with a peek. Sectors line and capabilities line as `brand.js`. Close: "View all projects →".

### 9. Project films (`#films`)

Cream. H2 "Project films". Lead-in as `brand.js films.leadIn`. Four cards (Gharnata, Café Delice, Marina Mall, Saars Green), `playInView`, one playing at a time. Labels as `brand.js films.cards`.

### 10. Trust (`#trust`)

Cream. As `brand.js trust`: logos, stats (15+ · 10+, both still open: Q3, Q6), the sentence with "more than a hundred", the two testimonials verbatim, and the founder card (`v3/girish-880.webp`, square frame), with the quote and the link "About the studio".

### 11. Enquiry (`#contact`), the bookend plate

| Element | Copy | Spec |
|---|---|---|
| Plate letters, 2 lines | LET'S DESIGN / WHAT'S NEXT | Fit to the measure: about 341 px at 1440; 87 px with `scaleY 2.2` at 390. Umber on Apricot |
| Visible heading | The plate is the `h2`, with `aria-label="Let's design what's next"` | `content/home.md` |
| Button | Start a Project → `live('/contact')` | Kiln |
| Contact | info@artilect.ai · +971 58 560 9718 · Dubai, United Arab Emirates | `brand.contact` |

### 12. Footer

Sand. Real logo, `footerStudio` links, the three service links, contact, `footerLine` "Interior Design · Project Management · Sustainability", Privacy.

### Metadata

Title and description as `brand.js meta`.

### Assets (exact)

| Use | File | Status |
|---|---|---|
| Hero film | `preview/public/video/v4/hero-reel.mp4` (17.8 MB, 2560×1440, uncut), `hero-phone-full.mp4` (2.97 MB), posters `hero-poster-desktop.webp`, `hero-poster-phone.webp` | Present |
| Key render, Interior Design | `preview/public/img/v5/key-02-2880.jpg`, `-1440.jpg` (from `Assets/24-10-25/02.jpg`, L .40) | **Copied this stage**; encode webp at build |
| Key elevation (bars) | `preview/public/img/v5/elev-right-2880.jpg`, `-1440.jpg` (from `section/right.jpg`) | Copied |
| Spares, unused | `key-01`, `key-06` (L .35–.36, **below the gate**), `key-scene9` (exterior, L .63), `elev-front`, `elev-01` | Copied, not on the page |
| PM still | `site/public/media/completed/manchester-02.jpg` (or the v4 `img/v4/manchester-960.webp`) | Present |
| Sustainability loop | `preview/public/video/v4/loop-saars-10-{d,p}.{mp4,webp}` | Present |
| Work, films, trust | As v4 (`img/v3/*`, `video/v4/card-*`) | Present |
| Logo | `preview/public/img/brand/artilect-logo-dark.svg` | Present |
| Fonts | Bricolage Grotesque, Newsreader (Google Fonts, OFL), self-hosted | To fetch |

Originals in `01_Artilect-AI/Website/Assets` stay read-only.

---

## 6. Facts and gaps

**Copy changes in `preview/src/lib/brand.js`**

| Change | Key | Source |
|---|---|---|
| Add the philosophy line | `philosophy.text`, `philosophy.by` | `home.md` |
| Add the plate word | `hero.plate: 'ARTILECT'` | Brand name |
| `services[i].ground` | `cream`, `sand`, `cream` (replaces `paper / stone / sage`) | This direction |
| Replace `worlds.*.media` | ID → `v5/key-02` + `v5/elev-right` (kind `line`); PM → Manchester still; SUS → `loop-saars-10` | §5 |
| Add `enquiry.plate: ["LET'S DESIGN", "WHAT'S NEXT"]` | `home.md` heading, uppercased | |
| Remove `deliver.inset` | | No inset film in v5 |

**Status labels**

| Image / film | Label | Support |
|---|---|---|
| Key render | Render | `home.ts` caption "Key, Saadiyat Island · Render" |
| Key side elevation | Elevation | The drawing is visibly an elevation and carries the "Key" sign. **Not labelled in any source** (A1) |
| Manchester | Built | `media/completed/` |
| Saars Green | Walkthrough · Concept | `home.md` film label |

**Banned claims (still in force)**

| Banned | Why |
|---|---|
| AI as a service on the homepage, including `home.md`'s "Now with an AI-native design division" | Owner brief |
| "hundreds of projects" | Use "more than a hundred" |
| Los Angeles, London | Unverified |
| Residential as a sector | Disputed |
| Market figures, "6 certification tiers" | No source |
| Any LEED, sustainability or PM claim about **any shown project** (Saars Green in Sustainability, Manchester in PM) | Captions name the project and its label only |
| Calidus built or on-site labels; any Delfino image; Hessa film | As v4 |
| "Construction management" as what PM is | Say design-led |
| Any claim that the elevation and the render were "delivered" or "built" | Key is a render; no source says it was built |

**Assumptions made without stopping**

| # | Assumption | If wrong |
|---|---|---|
| A1 | `section/right.jpg` is the Key café's side elevation and may be captioned "Elevation", since it carries the Key sign and matches the arched windows and teal panel in `02.jpg` | Caption "Key, Saadiyat Island" only |
| A2 | The Key renders show arched windows and mirrors. That is his room's content, not an arch UI motif, so it stays | Use `key-scene9` (exterior, no arches) with `elev-01` |
| A3 | ARTILECT set in Bricolage on the plate is the studio's name in type, not a redrawn logo. The real logo stays in the pill at all times | D2 options |
| A4 | Film visible in a 32–34 % strip on the first screen counts as "the hero film plays on the first screen". It is full-bleed after 1.4 screens | D1 options |
| A5 | The poster and the phone loop start at 7.0 s (first interior), as v4 A1 | One `-ss` change |
| A6 | Sustainability uses the Saars Green walkthrough, as v4 did, because the live `/sustainability` stills measure L .02–.22 (dark, gate a) | v2's `sus-lead.jpg` (Pret A Manger, Al Jabriya · Render, L .45) |
| A7 | The dock replaces the v4 header CTA. The pill carries the logo only | Put Start a Project back into the pill |
| A8 | The enquiry plate is the `h2`, with "Let's design what's next" as its accessible name | Add a visible Newsreader line under it |

**Owner decisions (D)**

| # | Decision | Options |
|---|---|---|
| D1 | How much film shows on the first screen | **a)** 32 % strip (as board, maximum shock) · b) 50 / 50 · c) film full-bleed, with the plate pressing **down** onto it from the top on scroll |
| D2 | The word on the plate | **a)** ARTILECT · b) SPACES (first word of the H1) · c) the three service names stacked (smaller, about 150 px) |
| D3 | Plate colour | **a)** Apricot `#F2994A` · b) Terracotta `#A9472E` with cream letters (calmer, 4.98:1) · c) Ochre `#D59B45` |

**Client questions** (carried over from v4, plus new ones)

| # | Question |
|---|---|
| Q1 | Residential: keep it out? |
| Q2 | Are Ras Al Khaimah, SALT Makkah and Pittsburgh built? |
| Q3 | "More than a hundred" or "100+"? |
| Q4 | Los Angeles (profile PDF p.64): confirm? |
| Q5 | KAFD LEED Platinum (PDF p.57): Artilect's work? |
| Q6 | What does "15+ years" describe? |
| Q7 | Real LEED project photographs or films for the Sustainability block? |
| Q8 | Film rights: client brands appear in every walkthrough and in the hero reel |
| Q9 | More reviews or ratings beyond the two testimonials? |
| Q10 | May the preview re-encode from the raw 4K films? |
| **Q11 (new)** | Is the Key café on Saadiyat Island built, or render only? May its elevations be shown publicly? |
| **Q12 (new)** | May the page call the side drawing an "Elevation"? |

---

## 7. Tech

Vite and vanilla JS on the engine starter in `clients/artilect/preview/` (GSAP, `lib/motion.js`, `lib/rail.js`). Each section folder has `section.js` (`render(data)`, optional `mount(el)`) and `section.css`, with a `Next port:` comment.

| Section folder | `Next port:` target | Status |
|---|---|---|
| `header` | `SiteHeader` home variant + `HomeDock` | Rework: logo-only pill, new dock |
| `hero-press` | `HeroPress.tsx` (wraps the `VideoHero` contract) | **New**, replaces `hero-dock` |
| `philosophy` | `Philosophy.tsx` | Rework of `statement` |
| `service` | `ServiceBlock.tsx`, ×3 by config | **New**, includes `lineToRoom` canvas |
| `deliver` | `Deliver.tsx` | Rework, vertical list |
| `work`, `films`, `trust` | as v4 | Keep, regrounded on Cream |
| `enquiry` | `HomeEnquiry.tsx` | Rework, bookend plate |
| `footer` | `SiteFooter` home branch | Keep, on Sand |

- **Hero contract (unchanged from v4, it works):** the prerendered HTML holds the poster `<picture>` and `<video autoplay muted loop playsinline preload="metadata" poster>`, phone `<source media>` first and desktop second. No `data-src`, no lazy swap, no lite mode, no device or network guard. JS only pauses under reduced motion or Save-Data (play chip) and when the film is fully off-screen. Film playing within 3 s of `load` at 1440 and 390, with JS on and off.
- **Plate:** 8 DOM columns (`div` + `span`), sized from the measured advance of each letter at mount (`getBoundingClientRect`) and resized on `resize`. Text is real DOM, so no canvas or WebGL is needed for the press.
- **Line to Room:** one 2D canvas per frame. Sample the elevation once into column luminance arrays at mount. Draw bars per frame; columns left of progress draw the render slice. Lazy-loaded below the fold. The `<img>` render is underneath, so reduced motion and no-JS show the room.
- **No new npm dependencies.** No WebGL, no paid media.

**Targets**

| Measure | Pass |
|---|---|
| Owner downgrade gate | All of (a)–(f), measured from screenshots at both widths. Key render on screen L ≥ .38 (file .40) |
| Engine bar gate | All of (g)–(m) in `RUBRIC.md` (updated for v5) |
| Parity | `node engine/tools/motion-parity.js artilect home --steps 36` PASS |
| Hero film | Playing within 3 s at both widths, JS on and off; checked once on a real iPhone |
| Largest type | ≥ 300 px cap height at 1440 (plate) and ≥ 250 px at 390 |
| Phone page length | ≤ 13,000 px at 390 |
| Mobile Lighthouse | Performance ≥ 85, accessibility ≥ 95 |
