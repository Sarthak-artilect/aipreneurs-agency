# Artilect Designs — Design Direction v3: **Three Doors**

> Status: draft, 2026-11-01. Every agent building this site reads this file first. It is locked once the owner approves it.

> **Look override, 2026-11-01 (wins over everything below).** Round 0 read as 1970s hotel. Locked from `look-board.jpg` option 1: display **Syne 600**, tracking -.035em, line height 1; body Inter 500. Worlds: Interior **Ember `#FF5A36`** with ink `#06181C`; Project Management **Deep Petrol `#063B44`** with white; Sustainability **Logo Mint `#00C09F`** with ink `#06181C`. Paper stays; Ink only for text and buttons. Sustainability room is Pret Al Jabriya 05, label Render, not Kimbo. Arc word, striped arch and mini tombstone arches are removed. Gloock, Clay, Sky and Moss below are superseded.
> Scope: homepage only (`/`). Facts come only from `../source/` and `site/src/data/`; exceptions are in §6.
> Research: `../research/futuristic-moves.md` (moves #1–8, M1–M11), `../research/premium-visual-references.md` (rules 1–8). Audit: `../audit/report/SUMMARY.md`.
> Replaces v1 (black, −1/10) and v2 (bright, anonymous). Kept from them: fact-checked copy, banned claims, measured image gate.
> Gates: `RUBRIC.md`, Owner downgrade gate and Engine bar gate. Board: `concept-board.jpg`.

## 1. Concept

**Three Doors.** One film. One studio. Three doors. Scroll closes coloured walls around the hero film until it stands in three arches, one per service; step through a door and you are in that service's world.

```
FILM + 3 NAMES  →  3 ARCHES  →  CLAY · SKY · MOSS  →  how · proof · trust  →  ENQUIRY
first screen       signature    one world per service  paper and sand          ink band
```

**The hinge.** The site already says "Three capabilities, one studio" (`content/home.md`). The owner's rule is that all three services are the page's structure. Artilect's rooms already contain the door: the arch. So the service menu and the spectacle are one object.

| Evidence | Source |
|---|---|
| "Three capabilities, one studio", the site's own heading for the offer | `content/home.md` |
| Three service subheads already exist: "Spaces that elevate experience", "Design intent, delivered on site", "Built in from the first decision" | `content/home.md` |
| Arches recur in the work: Key "arched mirrors"; Café Delice "arched niches"; SALT Makkah "arched openings frame the Haram"; a JTJ store "soft arches" | `site/src/data/projects.json` lines 264, 45, 28, 407 |
| Arches are visible in the rooms: Key mirrors, Delice's big arched portal (`projects/cafe-delice-bahrain/04.jpg`), SALT Makkah's window | `site/public/media/projects/`, `home/v2/work-makkah.jpg` |
| Key is "a café concept in rose-pink and teal"; its clay and the Kimbo green wall are the colours of the worlds | `projects.json` line 264; samples in §2 |
| The Café Delice film literally opens doors and walks in | `research/futuristic-moves.md` §3 |
| The best line on the site is about walking from imagined to built: "…then we make sure they get built exactly as imagined." | `content/home.md`, audit "What to keep" |
| Owner: "main purpose ... to make this futuristic", "mandatory to showcase all three services", the hero film stays | Owner brief |

**Correction to the brief.** The logo's A is not an arch. It is a teal triangle with an open foot (`site/public/brand/artilect-logo.png`). It stays as it is, and the arch evidence rests on the rooms, not the logo. Nothing on the page may claim the arch comes from the logo.

**Where the "ahead of the market" feel comes from** (`futuristic-moves.md` §9)

| Move | How it shows up here |
|---|---|
| #1 Film splits into three | The signature. Colour walls cut the film into three arches, one per service |
| #2 Arch colour worlds | World 2 and World 3 arrive through a full-width arch rising over the last world (ERA M4). Artilect owns the motif, ERA does not |
| #3 Giant service word | Each world's name is the largest thing on screen, in a different position per world |
| #4 Room grows out of colour field | World 1: the arch opens until the room fills the screen (Stanzza M7) |
| #5 Panels expand | Door 1 widens into World 1, the first step through a door. Every door is a real link |
| #8 Daylight | No fade to black anywhere. The film ends in colour, and the page stays bright |

**Three concepts considered**

| | **Three Doors** (chosen) | As Imagined | The Green Thread |
|---|---|---|---|
| Premise | Film is cut into three arches, each a service and a world | Every space scrolls from render to built reality | One line runs through the page and ties the three services together |
| Evidence | "Three capabilities, one studio"; arches in Key, Delice, SALT Makkah | "built exactly as imagined"; render and `completed/` folders | "The Green Thread — seven disciplines, one system" (`content/sustainability.md`) |
| Signature hero moment | Film → three arches → three rooms → world | Render wipes to the built photo under the thumb | Line draws out of the film and stitches the chapters |
| Palette | Clay, Sky, Moss from the rooms, on paper | Paper with a teal seam | Paper and forest green |
| Risk | Three doors must stay legible at 390; serif may read "editorial" before "futuristic" | **No true render and built pair exists** (Aggreko pairing is banned, §6). Close to v1's As Built, already rejected at −1/10. Covers two services, not three | A line changes under 30 % of the screen, which fails gate (j). Puts Sustainability above the other two |
| Verdict | **Chosen** | Rejected: no honest pair of images, and it repeats v1 | Rejected: too quiet for the hero, gives one service the whole page |

Door opening walk-through (move #6) is not used: one hero moment per page, and a sequence is unproven on phones.

## 2. Tokens

### 2.1 Colour

Every world colour starts from a sample in Artilect's own images. Samples are averages, so shadowed. Each is lifted in lightness to a paint value, keeping its hue, because gate (f) bars a page ground darker than the hero.

| Name | Hex | Sampled from (raw average) | Mean L | Use |
|---|---|---|:-:|---|
| Clay | `#DC6F50` | Key ceiling and fluted wall, `Assets/24-10-25/06.jpg` `#6A3A34`, `section/right.jpg` `#82584C` | .52 | World 1 |
| Clay ink | `#2B100A` | Key shadow, same hue | .08 | Text on Clay |
| Sky | `#A9CBDA` | Pittsburgh atrium glass `pm-lead.jpg` `#B1CBD9`; hero film sky `#8EB4C0` | .77 | World 2 |
| Sky ink | `#0F3540` | Key teal wall `#2F4A50`, darkened | .18 | Text on Sky |
| Moss | `#98A65E` | Kimbo green wall `#6E7751`, `#686E3D` | .62 | World 3 |
| Moss ink | `#16291F` | The `/sustainability` forest register, `--color-sus-bg` family | .14 | Text on Moss |
| Paper | `#F6F1E9` | Warm plaster; close to v2's paper | .95 | Approach, Trust |
| Sand | `#E8DAC6` | Plaster `work-lead.jpg` `#D2B59D`, lifted | .86 | Projects |
| Ink | `#10201C` | Teal-black, partner to the logo | .11 | Enquiry, footer only |
| Teal | `#00C09F` | Logo, unchanged | .58 | Logo, enquiry button, focus on ink. **Nowhere else** |

**Gate (f) check.** Hero film mean L .51 (`futuristic-moves.md` §3). Lowest world ground is Clay at .52. The poster alone is .58, so the critic must measure the moving film, not only the poster. If the critic reads Clay as darker than the hero, the one change is Clay `#E27B5C`.

**Contrast (WCAG, computed)**

| Text on ground | Ratio | Rule |
|---|:-:|---|
| Clay ink on Clay | 5.45:1 | Pass, body and display |
| Sky ink on Sky | 7.63:1 | Pass |
| Moss ink on Moss | 5.80:1 | Pass |
| Ink on Paper | 15.0:1 | Pass |
| Ink on Sand | 12.27:1 | Pass |
| Muted `#55504A` on Paper | 7.09:1 | Pass, captions |
| Muted `#5A4A3A` on Sand | 6.17:1 | Pass, captions |
| Paper on Ink | 15.0:1 | Pass |
| Muted `#B9B2A7` on Ink | 8.02:1 | Pass |
| Ink on Teal, enquiry button | 7.26:1 | Pass |
| Paper on Clay | 2.90:1 | **Banned**, even for display. All Clay text uses Clay ink |
| Teal on Paper | 2.07:1 | **Banned** for text and thin lines |

Buttons are solid: world ink fill, Paper label (Clay 16+:1, Sky 11.65:1, Moss 13.62:1).

**Refero check.** Not possible: `library/references/refero/catalog.json` has 0 styles (robots-blocked). Balance checked by eye against `audit/brand-bench.jpg` and the measured grounds in research: ERA `#B5CEDB`, Belgrade `#FDFBEF` and `#CCBF99`.

### 2.2 Starter mapping

```css
:root {
  /* palette */
  --clay:#DC6F50; --clay-ink:#2B100A;
  --sky:#A9CBDA;  --sky-ink:#0F3540;
  --moss:#98A65E; --moss-ink:#16291F;
  --paper:#F6F1E9; --sand:#E8DAC6; --night:#10201C; --teal:#00C09F;

  /* starter surface names: default is Paper */
  --bg:var(--paper);
  --ink:#10201C;
  --metal:#10201C;          /* solid buttons take the world ink */
  --haze:var(--sand);
  --accent-line:#55504A;
  --focus:#10201C;

  /* type. Display Gloock only. Inter stays for the shared site. No mono on this page */
  --display:"Gloock",Georgia,serif;
  --body:"Inter",system-ui,sans-serif;
  --mono:var(--body);

  /* motion */
  --ease-out:cubic-bezier(.16,1,.3,1);
  --ease-inout:cubic-bezier(.65,0,.35,1);
  --t-fast:240ms; --t-base:600ms; --t-slow:1100ms;

  --radius-card:0;
  --radius-pill:999px;
  --gutter:clamp(24px,2vw,30px);
}
/* Every world carries its own scheme, as KK sky-chapter carries data-sky. */
[data-world="clay"]{--bg:var(--clay);--ink:var(--clay-ink);--metal:var(--clay-ink);--accent-line:var(--clay-ink);--focus:var(--clay-ink)}
[data-world="sky"] {--bg:var(--sky); --ink:var(--sky-ink); --metal:var(--sky-ink); --accent-line:var(--sky-ink); --focus:var(--sky-ink)}
[data-world="moss"]{--bg:var(--moss);--ink:var(--moss-ink);--metal:var(--moss-ink);--accent-line:var(--moss-ink);--focus:var(--moss-ink)}
[data-world="sand"]{--bg:var(--sand);--accent-line:#5A4A3A}
[data-world="night"]{--bg:var(--night);--ink:var(--paper);--metal:var(--teal);--accent-line:#B9B2A7;--focus:var(--teal)}
```

Rule for the `--ink-soft` starter mix: on worlds, secondary text uses `--ink` itself, not a tint. Tints drop below AA on Clay.

### 2.3 Type

**Gloock** for display, **Inter** for body. Google Fonts URL for the preview `<head>`:
`https://fonts.googleapis.com/css2?family=Gloock&family=Inter:wght@400;500;600&display=swap`
Self-host and preload Gloock for the build (`LEARNINGS.md` open work).

**Why Gloock.** Tested on the real colour grounds with real words against Anybody (width axis), Antonio, Big Shoulders, League Gothic, Sofia Sans Extra Condensed and Saira Extra Condensed. Condensed sans faces read as posters and clash with the wide, airy logo. Gloock gives the high-contrast curves that echo an arch and looks expensive at 197 px, and sits apart from KK (Instrument Serif), Underneat (Fraunces), Sarkar (Unbounded), OWN (Archivo) and AiPreneurs (Clash). Single weight, so its kinetics are scale and position, not an axis.

**Measured widths, in em (Chrome, tracking 0):** Interior 3.528 · Design 3.210 · Project 3.299 · Management 6.123 · Sustainability 6.150 · Interior Design 6.953 · Project Management 9.637. Display tracking `-.012em`.

| Role | 1440 | 390 | Line | Fit check |
|---|---:|---:|:-:|---|
| World word, Interior Design | 197 px, one line (`13.68vw`) | 96 px, two lines (`24.6vw`) | 1 | 1370 of 1392; 339 of 342 |
| World word, Project Management | 143 px, one line (`9.93vw`) | 55 px, two lines (`14.1vw`) | 1.02 | 1378 of 1392; 337 of 342 |
| World word, Sustainability, on the arc | 176 px | 60 px | n/a | Arc span ±36° at 1440, ±50° at 390 |
| Door name | 70 px, two lines (`4.86vw`), Sustainability one line | 42 px, Project Management two lines (`10.77vw`) | 1.02 | Sustainability 430 of 432; Interior Design 292 of 300 |
| H1 | 44 px | 30 px | 1.08 | |
| H2 chapter | 96 px | 52 px | 1.02 | Two lines at 390 if it does not fit |
| Stat (24h, 15+, 10+) | 120 px | 88 px | 1 | |
| Statement | 52 px | 32 px | 1.16 | |
| World subhead, project title | 28 px | 24 px | 1.15 | Gloock never below 24 |
| Value line | Inter 500, 18 px | Inter 500, 17 px | 1.5 | |
| Body | Inter 400, 17 px | Inter 400, 16 px | 1.6 | |
| Caption | Inter 400, 14 px | Inter 400, 13 px | 1.4 | |
| Button | Inter 500, 16 px, 52 px tall | Same, 52 px tall | | Tap ≥ 44 |

Sizes in `vw` hold from 360 to 1920. Above 1920, cap at the 1920 value.

**Banned:** mono labels, uppercase tracked eyebrows, index numbers, ghost type, weight under 400. All of these marked v1 as "tech".

**Logo.** Real SVG only: `site/public/brand/artilect-logo-dark.svg` inside the Paper pill, `artilect-logo-white.svg` on Ink. Copy into `preview/public/img/brand/`. Never redrawn or recoloured. The pill keeps the teal A legible over every world.

## 3. Motion principles

| Principle | Rule |
|---|---|
| **Tone** | Heavy, architectural, slow. Walls close, doors open. Nothing bounces. Scrubs use `power2.inOut` (≈ `--ease-inout`) for large things; entrances use `--ease-out`, 600–1100 ms |
| **One camera** | Hero and World 1 are **one unbroken shot**: the camera backs away from the film until three doors stand in a wall, then walks through door 1 into the room. No cut, no fade to a new scene. The back-then-forward logic is what makes it a place, not an effect |
| **Depth, not masks** | Everything large sits on a plane and moves at that plane's speed: far (film) least, mid (rooms) more, near (walls) most, type passes the lens. The seven depth cues in §4.1 are mandatory; drop one only with a measured reason |
| **One gesture** | An arch is the only shape that moves large things. No wipes, seams, ghost type, blur or HUD |
| **One hero moment per page** | Three Doors, with Step Through and The Room Opens Out as its 2nd and 3rd beats. Each world then has one supporting move. Everything else is a quiet `[data-reveal]` |
| **Picture stays clean** | No filter, overlay or blend on any room. `transform`, `opacity`, `clip-path`, SVG `d` and stroke only. The H1 veil is gone (p 14) before any room appears (p 24) |
| **Type** | Sized at its largest and scaled down, never up, so it stays sharp. Gloock has one weight, so its kinetics are size and position |
| **Phones first** | Same story, same payoff frames, on sticky stages exactly one screen tall. No horizontal pin. `position: sticky` at every width; ScrollTrigger only reads progress, so `pin: true` is never used |
| **Reduced motion** | The finished frame of each moment, in flow. No runways |
| **Stack** | GSAP + ScrollTrigger, `lib/motion.js`, Lenis on desktop only, View Transitions ≤ 400 ms. `scrub: true` with Lenis, `.25` without (from AiPreneurs `hero-steps`, parity PASS). No Motion, no WebGL |

## 4. Signature moments

| # | Moment | Page position | Technique | Viewport changed (desktop / phone) | Added cost |
|---|---|---|---|---|---|
| 1 | **Three Doors** ★ | Hero | SVG walls over an untouched film, `scrub()` | 66 % / 87 % ✓ measured | Brand JS ≤ 6 KB gz, shared by 1–3 |
| 2 | **Step Through** | Beat 2 of the hero runway | Same stage: hole, `coverFit`, type | 83 % / 78 % ✓ measured | Included |
| 3 | **The Room Opens Out** | Beat 3 of the hero runway | Same stage | 88 % / 89 % ✓ measured | Included |
| 4 | **Arch Rise** | World 1 → 2, 2 → 3 | Sticky hold + `clip-path` scrub | 100 % / 100 % (by geometry) | ≤ 1 KB |
| 5 | **Drawn, Then Built** | World 2 | Stroke + clip scrub; phone `playInView` | Arch 33 % + word 15 % / arch 42 % + word | ≤ 1 KB |
| 6 | **The Vault** | World 3 | Arc letters, scrub | About 50 % / 72 % (by geometry) | ≤ 1.5 KB |
| 7 | **Arch Built in Courses** | Approach | `meterFill` + CSS `:has()` | 31 % / 30.5 % after the resize below | ≤ .3 KB |
| 8 | **The Arcade** | Projects | Snap rail, `scrub()` rise | About 60 % / 40 % (by geometry) | ≤ .5 KB |

The three measured rows come from a working spike of moments 1–3 on the real film, rooms and Gloock, film frozen so its own motion cannot inflate the score (scratchpad, not shipped). Moments 4–8 are computed from their dimensions and were not prototyped. Cue 5 (live vanishing point) was not prototyped either. The probe must confirm all of it on the build (§4.8).

### Art director's phone sketches (390 first)

```
1 THREE DOORS                                     2 STEP THROUGH
 first screen   mid scroll    held state           held state     after
┌──────────┐   ┌──────────┐  ┌──────────┐         ┌──────────┐   ┌──────────┐
│▓ pill   ▓│   │▓ pill   ▓│  │▒ pill   ▒│         │ ╭──────╮ │   │ Interior │ 96 px
│  film    │   │╭────────╮│  │ ╭──────╮ │  Clay   │ │ room │ │   │ Design   │
│          │   ││ film   ││  │ │ room │ │         │Interior→ │   │ ╭──────╮ │
│          │   │Interior→ │  │Interior→ │         ├──────────┤   │ │ room │ │
│          │   │╭────────╮│  │ ╭──────╮ │  Sky    │  pushed  │   │ │      │ │
│ H1 30 px │   ││ film   ││  │ │ room │ │         │  down    │   │ │      │ │
│Interior→ │   │Project  →│  │Project  →│         └──────────┘   └──────────┘
│Project  →│   │╭────────╮│  │ ╭──────╮ │  Moss    clay band grows to full
│Sustain. →│   ││ film   ││  │ │ room │ │          screen, name scales up
└──────────┘   │Sustain. →│  │Sustain. →│
               └──────────┘  └──────────┘
 names never leave their colour. Domes, not three narrow arches: three arches
 in a row are 110 px wide. Same feel, one film.

3 ROOM OPENS OUT    4 ARCH RISE         5 DRAWN, THEN BUILT    6 THE VAULT
┌──────────┐       ┌──────────┐        ┌──────────┐           ┌──────────┐
│ ╭──────╮ │       │  room    │        │ ╭┄┄┄┄┄┄╮ │ line      │  ⌒word⌒  │
│ │ room │ │  →    │          │        │ ┆      ┆ │ draws     │ ╭──────╮ │
│ │      │ │ full  │ ╭──────╮ │ sky    │ ┆▓▓▓▓▓▓┆ │ room      │ │      │ │
│ │      │ │ bleed │╭┴──────┴╮│ rises  │ ┆▓▓▓▓▓▓┆ │ rises     │ │ room │ │
└──────────┘ 390   └──────────┘        └──────────┘           └──────────┘
```

Desktop, in brief: door columns replace bands; Step Through pushes Sky and Moss off to the right; the rest is the same frame, larger. See `concept-board.jpg`.

### 4.1 How it stays spatial (answer to the "editorial before futuristic" risk)

A clip that shrinks is a mask. These seven cues make it a camera move. The spike showed cue 1 alone changes the read from a shape to a thick wall.

| # | Depth cue | Build | Why it reads as space |
|---|---|---|---|
| 1 | **Thick walls** | Each door has a second, darker edge: the same arch scaled to `K = .95` around a vanishing point (VP), drawn behind the front wall. Door 1 shows its left jamb, door 3 its right, every door a soffit and a sill | This is true perspective: the back edge of an opening shrinks toward the VP. Flat masks have no jamb |
| 2 | **Walls at three speeds** | Each hole has its own range. Moss starts first, Sky ends last | Different speed means different depth |
| 3 | **Far plane moves least** | Film scale 1.12 → 1 while holes go 1.75 → 1 | Parallax of a real backward dolly |
| 4 | **Rooms lie beyond the doors** | Each room arrives through its own arch growing from its floor, image 1.2 → 1 | A door inside a door, not a crossfade |
| 5 | **Live vanishing point** | Held state: VP follows the cursor ±3 %, so jambs shift. Phone: VP drifts ±2 % with scroll | The wall visibly has thickness when you move |
| 6 | **Type passes the lens** | "Interior" and "Design" scale past 197 px and part left and right as the arch opens | You walk between the words |
| 7 | **Near plane outruns far** | Stepping through, the hole grows 6× (360 → 2160) while the room grows 1.5× (.66 → 1) | Forward dolly, correct parallax |

**New tokens, walls' inner edge only, never a text ground:** `--clay-deep:#B5533A` · `--sky-deep:#7FA9BC` · `--moss-deep:#74833F`.

### 4.2 Stage build (one video, no mask on it)

```
.doors-run   height 460svh (phone 420svh)                    sticky at all widths
└ .doors-stage  sticky, top 0, 100lvh, overflow clip         back to front ↓
   0 .film      wrapper: scale. Holds poster <img> + the ONE <video>     FAR
   1 .veil + H1                                               gone by p 14
   2 .room ×3   one <img> each, positioned by coverFit        MID
   3 <svg> walls  per wall: <g clip-path=bounds> jamb path + front path  NEAR
   4 .door-link ×3   real <a>, real text, moved by transform  LENS
```

| Decision | Spec | Evidence |
|---|---|---|
| **Video safety** | The `<video>` is never clipped or masked. Opaque SVG shapes sit above it. This removes the iOS SVG `clipPath` question entirely | AD's walls-over-film note, confirmed |
| **SVG over CSS `path()`** | One `<svg>` with six `<path>`s, `d` rewritten per frame. Not six divs with `clip-path: path()` | Spike, phone at CPU ×4: **SVG .9 % long frames, p95 19 ms. CSS 4.1 %, p95 34 ms.** Both pass; SVG is one layer |
| **`evenodd` trap** | Any part of a hole outside the outer rect gets **filled**, not cut. Outer rect is always `M-9000 -9000H9000V9000H-9000Z`; wall bounds come from a `<clipPath><rect>` on the group | Found in the spike: doors flooded with colour |
| **Rooms** | CSS `clip-path: inset(… round …)`, one shape per element. Safe on every engine; used on the rooms only | Spike |
| **Rooms 2 and 3** | Ride with their wall (same `x`) in Step Through | Spike: they were left behind |
| **100lvh stage, 100svh geometry** | Stage is `100lvh`. All door geometry uses `H` from a hidden `100svh` probe, read once. When iOS bars collapse, the last band and the full-bleed room simply extend. Nothing recalculates | Avoids a gap under the stage. Needs a real iPhone check |
| **Fallback ladder** | (1) Runtime guard: mean frame > 32 ms over 30 frames during p 4–30 sets `lite`: jamb paths off, film paused on poster. Spike: jamb off is 0 % long frames. (2) `play()` rejected (iOS Low Power) or Save-Data: poster stays, all else runs. (3) Reduced motion or no JS: §4.7 | |

**Geometry helpers**

| Helper | Where | Signature |
|---|---|---|
| Existing | `lib/motion.js` | `scrub`, `mm`, `settle`, `preloadNear`, `hideOnScroll`, `initReveals`, `wordRise`, `meterFill`, `playInView`, `smoothScrollTo` |
| Copy from AiPreneurs | `lib/motion.js` | `saveData()`, `afterLoad(fn, timeout)`: the starter here does not have them |
| **NEW HELPER** | `lib/motion.js`, generic, port to the engine on request | `coverFit(imgW, imgH, box, [posX, posY]) → {x, y, s}`: transform that makes one image reproduce any `object-fit: cover` crop, so a picture can travel between crops |
| **NEW HELPER** | same | `holdAtBottom(el)`: sets `--stick: calc(100svh - <height>px)` as the `top` of a sticky section, so a section of any height holds with its bottom on the fold while the next one rises. ResizeObserver |
| Brand only | `lib/doors.js` | `archPath(l, t, w, floor, k, vp)`, `startScale(door, column)`, `arcLetters(el, {radius})` |

`startScale` is computed, never hard-coded: the smallest `s` that puts the column's top corners inside the hole, × 1.05. That gives 1.75 at 1440×900 and 3.9 at 390×844. Spike at 2.1 on phone left Clay on the first screen.

### 4.3 Runway map (one timeline, length 100)

`scrub(run, { start: 'top top', end: 'bottom bottom', scrub }, build)`. Build tweens a plain `state` object; one `paint()` writes the DOM. Positions below are % of travel. Travel: 3.6 screens desktop (1 % = 32 px at 900), 3.2 phone (1 % = 27 px at 844).

```
Desktop  0  3      14        30    42    52        70  76        93  100
         ├──┼───────┼─────────┼─────┼─────┼─────────┼───┼─────────┼───┤
         rest  H1 out
                walls close ───┤
                       rooms ─────┤ HELD  STEP THROUGH  W1  ROOM OPENS  CLEAN
Phone    same, bands 3–30, rooms 26–44, held 44–54, step 54–70, open 76–92
```

| Beat | Screens desk / phone | Px at 900 / 844 |
|---|---|---|
| Rest + walls + rooms | 1.51 / 1.41 | 1,361 / 1,188 |
| Held, doors tappable | .36 / .32 | 324 / 270 |
| Step Through | .65 / .51 | 583 / 432 |
| World 1 frame holds | .22 / .19 | 194 / 162 |
| Room Opens Out | .61 / .51 | 551 / 432 |
| Clean room holds | .25 / .26 | 227 / 216 |

### 4.4 Moments in detail

#### 1. Three Doors ★

**Where:** hero. The visitor starts inside the film. Scrolling backs the camera away; colour shoulders enter from the corners, and the view resolves into a wall of three thick arches. A room grows inside each.

**Geometry, 1440×900:** columns 480. Door 25vw (360) × 590, top 96, floor 686 (`H − 214`), `r` 180. VP (50 %, 49 %). **390×844:** bands end at 310 / 594 / 844. Domes 342 wide, floors 256 / 494 / 772, heights 172 / 172 / 170. VP (50 %, 50 %).

| Track | Desktop % | Phone % | From → to | Ease |
|---|---|---|---|---|
| H1 and veil | 3–14 | 3–14 | Opacity 1 → 0, `y` 0 → −40 | `none` |
| Film wrapper | 4–34 | 4–34 | Scale 1.12 → 1 | `sine.inOut` |
| Moss hole | 4–24 | 3–24 | `s` start → 1 | `power2.inOut` |
| Clay hole | 6–27 | 5–30 | `s` start → 1 | `power2.inOut` |
| Sky hole | 9–30 | 4–27 | `s` start → 1 | `power2.inOut` |
| Phone bands | n/a | Same as own hole | Bottoms 676 → 310, 782 → 594. Names ride them: Clay top 622 → 262, Sky 684 → 500, Moss 790 → 778 | Same |
| Room 1 / 2 / 3 | 24–36 / 27–39 / 30–42 | 26–38 / 29–41 / 32–44 | `inset()` grows from floor centre to the full door. Image scale 1.2 → 1 around the floor | `power3.out` |
| Held-state line | 40–44 in, 52–55 out | Hidden | Opacity | `none` |
| Film off | ≥ 44 | ≥ 46 | `pause()` + `visibility: hidden`; back on when reversing | Step |

Film box is the full viewport. The Plinth covers its bottom, which also hides the baked logo at 93–98 % of frame height, so no crop hack is needed. Scale 1.12 pushes that logo further down.

Desktop names hold their Plinth position throughout, per AD. Phone names must travel with their bands, per AD's own sketch.

| Field | Spec |
|---|---|
| **Load** | Walls and names `y` from below, .9 s, `--ease-out`, transform only, so CLS 0 |
| **Held state** | Each door is one `<a>`. Fine pointer: door `s` 1 → 1.04, room scale 1.04, 400 ms `--ease-out`, VP follows the cursor. Tap: `:active` scale .98, then View Transition ≤ 400 ms |
| **Header** | `hideOnScroll` suspended until p 70, or the held state loses its pill. Then it hides, so the clean room has nothing on it |
| **Technique** | `scrub` + `mm` + `archPath` + `coverFit`. GSAP because three planes on one timeline need labels; CSS scroll timelines cannot rewrite `d` |
| **Phone translation** | Same timeline, same sticky stage, 420svh. Three bands rise at their own speeds with a dome in each. Colour shoulders rise from the Plinth. `scrub: .25`. Payoff frame: three domes, three rooms, three names |
| **Reduced motion** | §4.7 |
| **Cost** | JS ≤ 6 KB gz. Film and rooms in §4.6. LCP risk low: poster is static HTML |

#### 2. Step Through

**Where:** held state to World 1. The Clay door swells and slides to centre, Sky and Moss walls leave at different speeds, and the door's name grows into the giant word.

| Track | Desktop | Phone | Ease |
|---|---|---|---|
| Range | 52–70 | 54–70 | |
| Clay hole `l, t, w, floor` | 60, 96, 360, 686 → 270, 300, 900, 1320 | 24, 84, 342, 256 → 24, 276, 342, 1264 | `power2.inOut` |
| Other walls, rooms and names | Sky `x` +100vw, Moss +75vw | Both `y` +534 | Same |
| Clay bounds | Right edge follows Sky | Bottom follows Sky | Same |
| Room 1 | `coverFit`: pos `100% 50%` → `60% 50%` | `100% 0%` → `100% 50%` | Same |
| "Interior" | (24, 704) 70 px → (35, 84) 197 px | (24, 262) 42 px → (24, 84) 96 px | Same |
| "Design" | (24, 775) 70 px → (772, 84) 197 px | (181, 262) 42 px → (24, 180) 96 px | Same |

| Field | Spec |
|---|---|
| **Type reflow** | Door name is two lines on desktop and one on phone; the giant word is the reverse. So each word is its own `<span>` inside the `<a>`, set at giant size, scaled down at rest, and travels on its own path. No Flip needed |
| **Crossing the room** | The word must pass over the room in flight, on both widths. Display type in transit, ≤ 8 % of travel, never resting. Not body text, so gate (b) does not apply. It reads as a near plane. Critic: do not score transit frames for (b) |
| **Links** | `inert` on doors from p 56, off when reversing |
| **Phone translation** | Clay band grows to the full screen, Sky and Moss pushed down. Word goes one line → two. Payoff frame identical: giant word over a Clay arch |
| **Reduced motion** | World 1 word and arch in flow |
| **Cost** | Included |

**Hold, p 70–76:** word and arch at rest. This is the screenshot frame.

#### 3. The Room Opens Out

**Where:** World 1. The arch keeps coming until it passes the edges of the screen. The words part around you. You stand in the Key room, clean, full bleed, no text.

| Track | Desktop 76–93 | Phone 76–92 | Ease |
|---|---|---|---|
| Hole `l, t, w, floor` | → −360, −300, 2160, 2100 | → −175, −300, 741, 1744 | `power2.inOut` |
| Room 1 | `coverFit` → `50% 50%` | → `60% 50%` | Same |
| Words | Scale × 1.5, Interior `x` −30vw, Design +30vw, both `y` −45vh | Scale × 1.35, `y` −50vh | Same |
| Clean hold | 93–100 | 92–100 | |

| Field | Spec |
|---|---|
| **After** | Sticky releases; the room scrolls up as the page, and the Clay "After" block follows |
| **Stage owns the opening of World 1** | `hero-doors` renders stage word and room. `world` Clay config renders the hidden `<h2>` and "After". No hand-off between two stages, so no seam risk. `#interior-design` resolves to p 70 via `smoothScrollTo` |
| **Phone translation** | Same, full bleed at 390×844 |
| **Reduced motion** | Room at full width in flow, above "After" |
| **Cost** | Included. Key image in §4.6 |

#### 4. Arch Rise

**Where:** World 1 → 2 and 2 → 3. The old world holds and sinks back. The next colour rises as a full-width arch, then opens flat as it reaches the top.

| Field | Spec |
|---|---|
| **Trigger** | Section top `top bottom` → `top top` (1 screen) |
| **Outgoing** | `holdAtBottom` keeps it still. Inner wrapper scale 1 → .92, origin `50% 100%`, `none` |
| **Incoming** | `clip-path: inset(0 round R R 0 0)`. `R` is `min(50vw, 100svh)`, held until top is at 30 % of the screen, then → 0 by `top top`, `power2.in` |
| **Technique** | `scrub()` + `holdAtBottom`. Flattening replaces ERA's cap, which would add 720 px per world and leave Clay in the corners |
| **Phone translation** | Same. `R` 195, scale 1 → .96 (half the depth, per parity §1). Payoff frame identical |
| **Reduced motion** | Plain stacked sections, square tops, no hold |
| **Cost** | ≤ 1 KB |

#### 5. Drawn, Then Built

**Where:** World 2. On Sky, one line draws the arch. The word slides shut beneath it. The room then rises inside the line from the floor up.

| Track | Desktop | Ease |
|---|---|---|
| Word, `top 60%` → `top top` | "Project" `x` −16vw → 0, "Management" +16vw → 0, scale 1.18 → 1 | `power2.out` |
| Stage | Sticky in 190svh runway, .9 screens | |
| Line, 0–45 | 2 px Sky ink, `pathLength=1`, `stroke-dashoffset` 1 → 0, `vector-effect: non-scaling-stroke` | `power1.inOut` |
| Stat, value, CTA, 30–60 | `[data-reveal]` group | `--ease-out` |
| Room, 40–88 | `clip-path: inset(100% 0 0 0)` → `inset(0)`. Image scale 1.1 → 1 | `power2.inOut` |
| Hold, 88–100 | | |

| Field | Spec |
|---|---|
| **Technique** | `scrub` on stroke and clip. No tracing and no false drawing: the line is the arch itself |
| **Phone translation** | `playInView(arch, build, { threshold: .5 })`: line 0–.8 s, room .7–1.9 s, same eases, replay on re-entry, tap to replay. Word: non-pinned scrub, `top 85%` → `top 45%`, ±24vw. Payoff frame: room in arch on the word. Stage is too tall to stick (arch + word + stat > 844) |
| **Reduced motion** | Line and room both shown, no reveal |
| **Cost** | ≤ 1 KB. Pittsburgh in §4.6 |

#### 6. The Vault

**Where:** World 3. The dome rises through the Moss wall as "Sustainability" sets itself along the curve, letter by letter, from both ends, keystone last, as a mason builds an arch.

| Track | Range (of `top bottom` → `top top`) | Spec | Ease |
|---|---|---|---|
| Dome | 0–100 | `y` 40 % → 0, image scale 1.12 → 1 | `none` |
| Letters | 45–100, stagger from both ends | Each: radial offset +36 px → 0, opacity 0 → 1 | `power2.out` |
| Hold, desktop only | Sticky, 130svh | .3 screens | |

| Field | Spec |
|---|---|
| **Build** | Visually hidden `<h2>` + `aria-hidden` spans, each `rotate(θ) translateY(−R)` around the dome centre. `arcLetters` reads real advances with a `Range` after `document.fonts.ready`. Not `textPath`: per-letter motion on a `textPath` has no reliable path across engines, and this needs one code path |
| **Dome radii** | **CSS shrinks a `border-radius` larger than the box height.** The dome box must extend below the viewport and be clipped by the section, or the arch goes flat. Found in the AD's mock |
| **Arc correction** | 176 px on `r` 742 spans ±41°, not ±36°: ±36° needs `r` 837. Phone ±50° checks out. Computed from `r`, so nothing to tune |
| **Phone translation** | Same timeline, no sticky, same range. Word complete as the section reaches the top. 60 px, `r` 207. Parity: identical |
| **Reduced motion** | Word set on the arc, dome in place |
| **Cost** | ≤ 1.5 KB. 14 letters, transform only |

#### 7. Arch Built in Courses

**Where:** Approach. One Clay arch on Paper fills from the floor, one course per step.

| Field | Spec |
|---|---|
| **Size change** | AD's 400×560 is 17 % of the desktop viewport and 88×120 is 1.2 % of the phone: both fail the 30 % check. New: **600×740** (31 %), sticky left. Phone **342×330** (30.5 %, 39 % of screen height), sticky at top 72 with a Paper backing. Rows scroll under it. Stays inside the parity limit of ≤ 40 % |
| **Trigger** | Row ≥ 60 % in view, `meterFill` adds `.is-filled`. `:has()` fills the matching course. `transform: scaleY` 0 → 1 from the floor, `--t-slow`, `--ease-out`. 2 px Paper joints between courses |
| **Technique** | `meterFill` (existing), CSS. Row class `.cmeter` |
| **Phone translation** | Same trigger. Payoff: full arch after step 5 |
| **Reduced motion** | Arch full, `no-anim` |
| **Cost** | ≤ .3 KB. Adds about 200 px at 390 |

#### 8. The Arcade

**Where:** Projects. Five arch-topped frames rise at three speeds as the row enters, then swipe.

| Field | Spec |
|---|---|
| **Trigger** | `scrub`, row `top bottom` → `top 30%`: frames `y` 16 / 10 / 6vh → 0 on inner wrappers. In the rail, the frame ≥ 60 % in view gets `.is-current`: scale .94 → 1, `--t-base`, `--ease-out` |
| **Technique** | `scrub`, IntersectionObserver, `rail.js`. Replaces KK's desktop-only tilt, so both widths match |
| **Phone translation** | Same snap rail, frames 300×400 with a peek, same `.is-current`. Rise at half travel. Progress dots |
| **Reduced motion** | Frames in place, rail still swipes |
| **Cost** | ≤ .5 KB. Images lazy with `preloadNear` |

**Quiet everywhere else:** "After" blocks, statement, Trust, Enquiry use `[data-reveal]` and `wordRise` on the statement. Same on both widths. Nothing else scrubs.

### 4.5 Phone parity table

| # | Moment | Desktop | Phone (< 768) | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 1 | Three Doors | Sticky, 3 columns, `scrub: true` | Sticky one screen, 3 rising bands with domes, `scrub: .25` | Yes: three doors, three rooms, three names | SVG `d`, 6 paths |
| 2 | Step Through | Walls leave right | Walls pushed down | Yes: word over Clay arch | Transform + `d` |
| 3 | Room Opens Out | Same stage | Same stage | Yes: clean full-bleed room | Transform + `d` |
| 4 | Arch Rise | Hold + `R` scrub | Same, half recede | Yes | 0 |
| 5 | Drawn, Then Built | Sticky scrub | `playInView`, 1.9 s, tap to replay | Yes: room in arch on word | Stroke + clip |
| 6 | The Vault | Scrub + short hold | Same scrub, no hold | Yes | 14 transforms |
| 7 | Courses | Sticky arch, 31 % | Sticky panel, 30.5 %, ≤ 40 % tall | Yes: full arch | CSS |
| 8 | Arcade | Rise + snap rail | Same, half rise | Yes | CSS |

No pinned horizontal travel. No pin taller than the screen. No hover-only content: cursor VP and hover scale are decoration, with the scroll drift and `:active` as phone equals.

### 4.6 Budget

| Item | Phone | Desktop | Source |
|---|---|---|---|
| GSAP + ScrollTrigger gz | 46 KB | 46 KB | `motion-dev` table |
| Flip | **Removed** from brand `motion.js`, −9 KB | Same | No moment uses it |
| Lenis | Dynamic import, 0 KB | 5.5 KB | As AiPreneurs |
| All animation code gz | ≤ 14 KB (floor 25) | Same | Sum of §4 |
| Fonts, self-hosted now, preloaded, 2 families | ≤ 90 KB | Same | Arcs and word positions depend on metrics, so do not wait for the build |
| **Poster (LCP)** | 720×1440 WebP, ~53 KB | 1920 WebP, ~124 KB | Measured |
| **Film, after load** | **720×1440 portrait crop, 12 s, 1.65 MB** | 1920, 24 s, ≤ 8 MB (crf 29 = 8.15, use 30) | Measured |
| Rooms 1–3 | ≤ 420 KB WebP | ≤ 450 KB WebP | Measured 333 / 444; Pittsburgh needs about 1400 wide on phone for World 2 |
| Before film, phone | **≤ 250 KB** | | |
| LCP in server HTML | **Must be.** Sections render client-side, so `index.html` needs a static `<img>` poster and `<link rel="preload">` with `fetchpriority="high"`, before the module script. `hero-doors` adopts that node | | RECIPES known cost |

| Film rule | Spec |
|---|---|
| **Phone encode** | AD's "720 wide" is 720×405 landscape, upscaled about 6× on a 3× iPhone in portrait. Use the portrait crop: `ffmpeg -i hero-reel.mp4 -an -t 12 -vf "crop=ih*0.5:ih,scale=720:1440,fps=24" -c:v libx264 -profile:v main -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart hero-phone.mp4` |
| **Poster must be re-cut** | `hero-reel-poster.jpg` is **not a frame of the film**: mean difference 56/255 at 0 s, best 29/255 at 1.5 s. Swapping would jump. Grab frame 0 of each encode. Free, same footage |
| **Loading** | `afterLoad`. Phone only on `effectiveType` 4g. Never on Save-Data or reduced motion. Fades in over the poster, 1 s linear |
| **Seam** | Rule #2 fade seam: 500 ms over the poster at the loop end, which matches the reel's own dissolves |
| **Video count** | 1 |
| **Rooms load** | `afterLoad`, or first `scroll` or `touchstart` if sooner. `img.decode()` before reveal. LQIP on the room box from `lqip.json`. A fast thumb never meets an empty door |
| **New media** | None generated. No credits. Re-encodes and crops only |

**Scroll lengths replace §5 estimates**

| Section | 390 | 1440 |
|---|---:|---:|
| Hero runway, including World 1 opening | 3,545 | 4,140 |
| World 1 "After" | 500 | 760 |
| World 2 | 1,400 | 2,130 |
| World 3 | 1,400 | 1,630 |
| Approach | 1,500 | 1,300 |
| Projects, Trust, Enquiry, Footer | 4,160 | 4,170 |
| **Total** | **≈ 12,505** ✓ | **≈ 14,130** |

Short screens (height < 560, phones held sideways) use the §4.7 static layout.

### 4.7 Reduced-motion and fallback frames

| Moment | Reduced motion, or no JS |
|---|---|
| 1 | Runways off. Poster + H1 + veil, 60svh. Then three doors in flow: CSS `border-radius` arches with their rooms and names as links, 3 columns at 1440, 3 stacked bands at 390. No SVG, no film |
| 2 | Omitted, as a transition. Its end frame is World 1's word and arch: `world` Clay config shows `<h2>` at 197 / 96 and the arch |
| 3 | Key room full width, then "After" |
| 4 | Stacked sections, square tops |
| 5 | Stat, value, CTA, arch with line and room |
| 6 | Word on the arc, dome in place |
| 7 | Arch full |
| 8 | Frames in place, rail swipes |

Save-Data: full motion, poster instead of film. Parity tool: nothing may stay at opacity 0.

### 4.8 Probe plan

`motion-parity.js` diffs two near-settled frames at each stop, 120 ms and 1,020 ms after a jump. With 12 stops on a 12,500 px page the stride is 1,040 px, so the hero gets about 3 stops, and what it reads there is mostly the film. It runs Chromium with an iPhone user agent, not WebKit. So it stays the gate, run with `--steps 36`, and a brand probe covers the rest.

`clients/artilect/preview/scripts/probe-doors.mjs`. With `?probe=1`, `hero-doors` exposes `window.__doors = { seek(p), state(), lite }`. `seek` sets timeline progress directly, with no scrub lag.

| # | Check | Method | Pass |
|---|---|---|---|
| 1 | **Area, per moment** | Film frozen (`currentTime = 2`, paused). Screenshot start and end of each moment, same 96 px diff as the tool. Pairs: `p 0→47`, `47→73`, `73→96`; Arch Rise; Moment 5; 6; 7; 8 | ≥ 30 %, both widths |
| 2 | **Area, per scroll** | Same, 10 % of runway at `p 14→24` | ≥ 30 % (spike 45 / 64 %) |
| 3 | **Mid-scrub smoothness** | CDP screencast during a thumb-speed scroll, p 0→100→0, phone at CPU ×4. Record `lite` | ≤ 10 % frames > 50 ms, `lite` false |
| 4 | **Round trip** | `seek` 47 → 96 → 47, compare | ≤ 1 % pixels differ |
| 5 | **Flick** | `scrollTo` from 0 to 96 at once, next frame | Room decoded or LQIP, never a bare wall |
| 6 | **One video** | `querySelectorAll('video').length`, `.paused` and `visibility` at p 50, then back at p 10 | 1; paused and hidden; plays again |
| 7 | **Veil clear** | `.veil` opacity at p 24 | 0 |
| 8 | **Room gate (a)** | Held and full-bleed screenshots, through the jamb, film off | L ≥ .38, p95 ≥ .73 |
| 9 | **Geometry** | `state()` hole rects at p 47 and 73 vs §4.4 | ±2 px at 1440, 390, 360, 1920 |
| 10 | **First screen** | Top corners of each column at p 0 | Film, not wall colour |
| 11 | **Seam** | Poster vs first decoded frame | Mean difference ≤ 3/255 |
| 12 | **Links** | Tab order; door focus visible at p 0 and 47; `inert` at p 60 | Pass |
| 13 | **WebKit** | Checks 1, 4, 6, 9, 10 on Playwright WebKit | Pass. See note below |
| 14 | **Real iPhone** | Owner or builder, once, on the deployed preview: film plays under walls, bars collapse without a gap, 60 s of scrolling without a reload | Pass. No emulator covers this |
| 15 | **Reduced, Save-Data, no JS** | Three contexts, full-page shot | Every frame in §4.7 visible |

**WebKit status: not tested.** §7 says WebKit is installed, but `ms-playwright/webkit-2203` holds only `libwebrtc.dylib`, and Playwright 1.55.1 expects a build that is not there. A fresh `playwright install webkit` stalled on the same file today. Fix the install first, or run check 13 through `safaridriver`. Until checks 13 and 14 pass, the film under the walls is **proven in Chrome only**. The design lowers the risk, because nothing masks the video, but it does not remove the need to test. Do not describe the film as iOS-safe until check 14 passes.

Sequence: probe first, then `node engine/tools/motion-parity.js artilect home --steps 36`, then the critic's side-by-side. Filmstrip of probe stops goes to `audit/motion-probe/`.

### 4.9 Phase-2 upsell (not in the preview)

A true camera path through the Café Delice doors, in WebGL or a commissioned render. `cafe-delice.mp4` holds the walk at 2.7–5.8 s. The current plan already fakes this honestly at no cost.

## 5. Pages

Route `/` only. Sections live in `preview/src/sections/<name>/`.

### Home: journey and heights

| # | Section | `id` | Ground | Pattern reused (`SECTIONS.md`) | Est. 390 px | Est. 1440 px |
|---|---|---|---|---|:-:|:-:|
| 1 | Header pill | n/a | Paper | KK `nav-pill`, Underneat `hideOnScroll` | fixed | fixed |
| 2 | Hero, Three Doors | `hero` | Film → 3 colours | KK `hero-eclipse` runway + `scrub()`; research M1 | 2,300 | 2,300 |
| 3 | World 1 | `interior-design` | Clay | KK `sky-chapter` config + `luna-header` wordmark; research M7 | 1,500 | 2,000 |
| 4 | World 2 | `project-management` | Sky | Same section, own layout | 1,400 | 1,500 |
| 5 | World 3 | `sustainability` | Moss | Same section, own layout | 1,400 | 1,500 |
| 6 | Approach and delivery | `approach` | Paper | Underneat `brand-promise` for the statement, `meterFill` idea | 1,300 | 1,300 |
| 7 | Projects and capabilities | `projects` | Sand | KK `orbit-rail`, `category-portals` | 1,350 | 1,800 |
| 8 | Trust | `trust` | Paper | Underneat `trust-strip`, `founder`, `brand-promise` | 1,800 | 1,350 |
| 9 | Enquiry | `contact` | Ink | KK `cross-eclipse` (closing door) | 560 | 640 |
| 10 | Footer | n/a | Ink | KK / Underneat `footer` | 450 | 380 |
| | **Total** | | | | **≈ 12,060** | **≈ 12,770** |

Each row must be replaced by a measured height in the build. The 13,000 px limit at 390 is soft; cut Approach ribbons first.

### 1. Header pill

| | 1440 | 390 |
|---|---|---|
| Layout | Paper pill, 56 px tall, 14 px from top, full width less 28 px | Same |
| Left | Real logo, 13 px tall, link to `/` | Same |
| Right | Three mini arches (15×21 px in Clay, Sky, Moss, one per service, anchor links, each tap box ≥ 44), `Menu`, `Start a Project` | `Menu`, `Start a Project`. Mini arches move into the drawer |
| Behaviour | The active world's mini arch stands taller | n/a |
| Menu | Side drawer, every width (audit keep list, owner decision 2026-09-29), from `SITE.nav`: About Us · Interior Design · Project Management · Sustainability · Work · Press | Same |

### 2. Hero, Three Doors (exact)

**Asset:** `site/public/video/hero-reel.mp4`, poster `hero-reel-poster.jpg`. Copy into `preview/public/video/`. Free re-encode from the same file, no credits: phone 720 px wide ≤ 3 MB, desktop 1920 ≤ 8 MB (today 17.8 MB, 2560×1440). Poster is LCP, in the HTML, `fetchpriority="high"`. Film plays after load, off on Save-Data and reduced motion.

| Element | Copy | Link | Source |
|---|---|---|---|
| H1 | Spaces that elevate experience, inspire people, and drive success. | | `content/home.md` |
| Door 1 | Interior Design → | `/interior-design` | `navigation`, `SITE.nav` |
| Door 2 | Project Management → | `/design-pm` | same |
| Door 3 | Sustainability → | `/sustainability` | same |
| Held-state line | Three capabilities, one studio | | `content/home.md` |

| State | 1440×900 | 390×844 |
|---|---|---|
| **First screen** | Film, full bleed. **Plinth** at the base, 214 px tall: three equal cells, Clay, Sky, Moss, each a full link, names 70 px in world ink, 24 px gutter. Arrow sits beneath Sustainability's line, bottom-left of each cell, so it never hits the word. H1 on the film, bottom-left, 24 px gutter, 20 px above the Plinth, width 760 | Film, full bleed. Plinth 230 px tall: three stacked bands 62 / 106 / 62, names 42 px, arrow 24 px at right. H1 30 px, 342 wide, 20 px above Plinth |
| **Veil** | Text only: `linear-gradient(to top, rgb(16 20 18 / .62), transparent)`, 240 px tall, sitting on top of the Plinth edge. Nothing else on the film. Solve stops on 24 film frames for H1 ≥ 3:1 at this size | Same, 250 px |
| **Load** | Plinth rises from below the fold, .9 s, `--ease-out`. Names are in the first paint if JS fails | Same |
| **Held state** | Three arches, each 360 wide, top 96 px, floor at the Plinth top, full radius. Colour fills each column around its arch. Room replaces film in each | Three bands 238 / 284 / 250 from below the pill, domes 342 wide, name beneath each |
| **Held-state line** | "Three capabilities, one studio", Inter 500, 18 px, top of Sky column below the pill | Hidden, no room |

Each arch and name stays one link to the service page in the held state. Tap = navigate, with a View Transition.

**Rooms in the doors**

| Door | File (`preview/public/img/v3/`) | 1440: 360×590 | 390: 342×170 |
|---|---|---|---|
| Interior Design | `key-arches.jpg` | pos `100% 50%`. L .431 p95 .751 | pos `100% 0%`. L .391 p95 .802 |
| Project Management | `pittsburgh.jpg` | pos `75% 50%`. L .516 p95 .924 | pos `75% 0%`. L .522 p95 .880 |
| Sustainability | `kimbo-room.jpg` | pos `25% 50%`. L .462 p95 .800 | pos `75% 100%`. L .528 p95 .824 |

### 3. World 1, Interior Design

`data-world="clay"`. Sequence: giant word and arch, room opens to full bleed, then text on Clay.

| Element | Copy | Source |
|---|---|---|
| H2 | Interior Design | `SITE.nav` |
| Subhead | Spaces that elevate experience | `content/home.md` |
| Text | Theme-based interiors that bring brands to life — from the first brief and mood boards to 3D walkthroughs and a full detail drawing pack. | `content/home.md`, v2 passed |
| Value | Five steps from brief to aftercare. Concept in 5–7 days. | `process.ts`, v2 passed |
| CTA | Explore Interior Design → `/interior-design` | v2 |
| Caption | Key, Saadiyat Island · Render | `projects.json` |

| | 1440 | 390 |
|---|---|---|
| Word | One line, centred, 197 px, top 84 px | Two lines, 96 px, left, top 84 px |
| Arch | 900 wide (62.5 %), centred, top 300 px, runs below the fold; radius 450. Image `key-arches.jpg` pos `60% 50%`: L .387 p95 .816 | 342 wide, top 276 px, radius 171, runs below the fold, pos `100% 50%`: L .432 p95 .755 |
| Full bleed | 1440×900, pos `50% 50%`: L .408 p95 .909. **No text at all** | 390×844 |
| After | Two columns on Clay: subhead left, text + value + solid CTA right, 120 px padding | Stacked, 72 px padding, CTA full width at thumb reach |
| Caption | On Clay under the room, 14 px | 13 px |

Elements per screen ≤ 4 (gate e). Alt: Key, Saadiyat Island — a long wood-toned table built around a tree, with terracotta-coloured chairs, arched mirrors and a banquette.

### 4. World 2, Project Management

`data-world="sky"`. Different layout on purpose: **the arch stands on the word**, and the proof number is the voice.

| Element | Copy | Source |
|---|---|---|
| H2 | Project Management | `SITE.nav` |
| Stat | 24h | `content/design-pm.md` "24h NCR turnaround" |
| Value | Non-Conformance Reports within 24 hours. 1–2 site visits a week. Snag sign-off through to handover. | `content/design-pm.md`, v2 passed |
| Subhead | Design intent, delivered on site | `content/home.md` |
| Text | Design-led, not construction management. We bridge the gap between approved drawings and built reality, with a designer's eye on every site decision. | v2 passed |
| CTA | Explore Project Management → `/design-pm` | v2 |
| Caption | Joe & The Juice, Pittsburgh International Airport · Built | v2, §6 |

| | 1440 | 390 |
|---|---|---|
| Stage | Sticky one screen. Stat, value, CTA top-left, width 440. Arch right, 864 wide (60 %), 590 tall, radius 432, top 86 px, floor sits on the word. Word 143 px, one line, bottom | Arch first, 342×440, radius 171, top 84. Word 55 px, two lines beneath. Then stat 88 px, value, CTA |
| Image | `pittsburgh.jpg` pos `50% 60%`: L .526 p95 .856 | pos `75% 50%`: L .521 p95 .916 |
| Copy after | Subhead and text on Sky, two columns, 120 px padding | Stacked |

Alt: Joe & The Juice, Pittsburgh International Airport — timber-panelled seating with framed prints, book shelves and lantern pendants.

### 5. World 3, Sustainability

`data-world="moss"`. Third layout: **full-width vault**, word on the curve.

| Element | Copy | Source |
|---|---|---|
| H2 | Sustainability | `SITE.nav` |
| Subhead | Built in from the first decision | `content/home.md` |
| Text | LEED ID+C advisory that starts at the first design conversation — materials, MEP, and certification strategy, not a checklist at handover. | `content/home.md`, v2 passed |
| Value | Led by Girish Mishra, LEED AP ID+C. Enter late and the credits worth having are already out of reach. | `content/sustainability.md`, v2 passed |
| Line, 52 / 32 px | The Green Thread — seven disciplines, one system | `content/sustainability.md` |
| CTA | Explore Sustainability → `/sustainability` | v2 |
| Caption | Kimbo Café, Al Zahia Mall | No status label (§6) |

| | 1440 | 390 |
|---|---|---|
| Dome | Full width, radius 720, top 330 px, box extends below the fold. `kimbo-room.jpg` pos `50% 100%`: L .558 p95 .847 | Full width, radius 195, top 190, pos `25% 50%`: L .462 p95 .801 |
| Word | 176 px on a circle 22 px outside the dome, Moss ink | 60 px, 12 px outside the dome |
| Copy after | On Moss, Green Thread line left, text + value + CTA right. One thin Moss-ink line runs from this block to Approach: the only Green Thread drawing on the page | Stacked |

Alt: Kimbo Café, Al Zahia Mall — a green living wall above curved banquettes, marble tables and timber tabletops. Say nothing about sustainability in the alt.

### 6. Approach and delivery

`id="approach"`. Paper. The page's pause, with the brand's best line.

| Element | Copy | Source |
|---|---|---|
| Statement, 52 / 32 px | We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined. | `content/home.md` |
| Sub, 17 / 16 px | A Dubai interior design studio — for retail, F&B (cafés and speciality restaurants) and corporate offices, across the GCC primarily and the global markets of Europe and the USA. | `home.ts` `HERO.subtitle` |
| H2 | How we deliver | v2 passed |
| Lead-in | Five steps, from brief to aftercare. | `process.ts` |
| Step 1 | Briefing From Client · 1 Day. Concept, location, zoning and equipment needs. | `process.ts` |
| Step 2 | Concept Development · 5–7 Days. 2–3 mood boards, schematic layout and zoning. | `process.ts` |
| Step 3 | 3D Visual & Video Walk-Thru · 10–15 Days. Render pack and walkthrough, final edits to sign-off. | `process.ts` |
| Step 4 | Detail Drawing Pack · 10–14 Days. Full contractor pack — MEP where required. | `process.ts` |
| Step 5 | Aftercare · Ongoing. Weekly check-ins through build-out to handover. | `process.ts` |
| Ribbon, Sky | **Project Management** runs from briefing through submittal review and site inspection to snag and handover. → `/design-pm` | v2 passed |
| Ribbon, Moss | **Sustainability** runs from kickoff to final documentation and certification. → `/sustainability` | v2 passed |
| Button | Start a Project → `/contact` | `SITE.cta` |

| | 1440 | 390 |
|---|---|---|
| Statement | Left, max 1,100 wide, 160 px padding | 96 px padding |
| Steps | Left: sticky arch 400×560, Clay on Paper, filling in five courses. Right: five rows on hairlines, title Gloock 28, duration right | Arch 88×120 sticky at top right, rows full width |
| Ribbons | Two solid bands, Sky and Moss, 96 px tall, each a link | Same, wrapped |

No image here, so it needs no gate check.

### 7. Projects and capabilities

`id="projects"`. `data-world="sand"`.

| Element | Copy | Link | Source |
|---|---|---|---|
| H2 | Selected projects | | v2 |
| Lead | Joe & The Juice, Al Hamra Mall, Ras Al Khaimah | `/work/joe-the-juice-ras-al-khaimah` | `home.ts` |
| Arcade 1 | SALT, Makkah | `/work/salt-makkah` | `home.ts` |
| Arcade 2 | Joe & The Juice, Manchester · Built | `/work/joe-the-juice-manchester` | `completed/` |
| Arcade 3 | Joe & The Juice, Riyadh Park · Render | `/work/joe-the-juice-riyadh-park` | `home.ts` |
| Arcade 4 | Aggreko, Jebel Ali · Render | `/work/aggreko-jebel-ali` | `media/renders/` |
| Arcade 5 | SALT, Seven Malls, Abha · Built | `/work/salt-seven-malls-abha` | `completed/` |
| Sectors, Gloock 52 / 32 | F&B · Hospitality · Retail · Corporate | | `home.ts` |
| Capabilities, 18 / 17 px | 3D visualization · BIM modeling · Technical drawings | | `home.ts` |
| Close | View all projects → | `/work` | v2 |

| Image | File | Size at 1440 | Measure |
|---|---|---|---|
| Lead | `site/public/media/home/v2/work-lead.jpg` | 1440×810 full bleed, `62% 50%` on phone | L .590 p95 .856 (v2, on screen) |
| 1 | `home/v2/work-makkah.jpg` | 628×785 arch, 87 % of height | L .383 p95 .845 (v2, unmasked) |
| 2 | `img/v3/manchester.jpg` from `completed/manchester-02.jpg`, crop 300,0,1260,1200 | 628×785 | L .501 p95 .874 (file) |
| 3 | `home/v2/work-riyadh.jpg` | 628×785 | L .408 p95 .942 (v2) |
| 4 | `home/v2/interior-second.jpg` | 628×785 | L .512 p95 .816 (v2) |
| 5 | `img/v3/salt-abha.jpg` pos `0% 50%` | 628×785 | L .531 p95 .888 (360×590 arch) |

Rail: `orbit-rail` snap on all widths, `railArrows` from 768. Phone frames 300×400 with a peek of the next. **Arch tops remove bright corners, so re-measure 1, 3 and 4 with the arch mask.** Makkah is the one at risk; if it drops under L .38, swap for `projects/joe-the-juice-ras-al-khaimah/04.jpg` crop 0,60,1501,1936.

Alts as `home.ts` for 1 and 3 and for the Aggreko image. Manchester: Joe & The Juice, Manchester — timber armchairs under lantern pendants at a street-corner window. SALT Abha: SALT, Seven Malls, Abha — planted terrace with striped canvas chairs against a stone wall.

### 8. Trust

`id="trust"`. Paper.

| Block | Content | Source |
|---|---|---|
| H2 | Trusted by | v2 |
| Logos | Joe & The Juice · Unilever · Pret A Manger · Aggreko · SALT · Dave's Hot Chicken, one ink tone, sized as `home.ts` `TRUST.clients`, from `site/public/media/home/v2/logos/`. MUG as text: no logo on file. Copy into `preview/public/img/logos/`. Row at 1440, 2×3 grid plus MUG at 390 | `home.ts` |
| Stats | `15+` Years in the industry · `10+` Brand Rollouts, Gloock 120 / 88, plain text | `home.ts` |
| Sentence | We have delivered more than a hundred projects across the GCC and beyond — from independent cafés to global brand rollouts. | `home.ts` |
| Short testimonial | Verbatim, Gloock 28 / 24. Najib Yaacoub, COO — Lavoya Group | `testimonials.ts` |
| Long testimonial | Verbatim, 17 / 16 px. Khalid Saffy, Director — Samhaan Group. On phone the first sentence shows and the rest sits in `<details>` "Read the full quote" | `testimonials.ts` |
| Founder | `site/public/media/team/girish.jpg` in an **arch-top frame**, 440×550 / 300×375, beside the quote at Gloock 32 / 24: Design is not merely about creating spaces, but about crafting immersive brand experiences. Girish Mishra, Founder & CEO · LEED AP ID+C. `About the studio` → `/about` | `home.ts` `TRUST.founder` |

Gaps 120 / 72 px. The portrait is black and white, so it is not a feature room; it sits at 440 wide, under the source 1000 px, no upscale.

### 9. Enquiry

`id="contact"`. `data-world="night"`. One of two dark grounds allowed by gate (f).

| Element | Copy | Link | Source |
|---|---|---|---|
| H2, 96 / 52 px | Let's design what's next | | `content/home.md` |
| Three mini doors | Interior Design · Project Management · Sustainability, 72×96 arches in the three colours, each a link | service pages | `SITE.nav` |
| Button | Start a Project, Teal fill, Ink label, 52 px | `/contact` | `SITE.cta` |
| Email | info@artilect.ai | `mailto:` | `lib/site.ts` |
| Studio | Dubai, United Arab Emirates · +971 58 560 9718 | `tel:` | `lib/site.ts` |

### 10. Footer

Ink. Logo white. Columns: Services (three links) · Studio (About Us, Work, Press, Our Process, Industries, FAQ) · Contact. Line: Interior Design · Project Management · Sustainability (`content/home.md`, footer). Privacy link. No "AI" tagline or blurb in the preview footer (`SITE.tagline` and `SITE.description` are not used).

### Metadata

Title: Artilect Designs — Interior Design, PM & Sustainability, Dubai. Description: A Dubai studio for interior design, design-led project management and LEED ID+C sustainability advisory, for brands across the GCC, Europe and the USA. (v2, passed.)

### Assets the builder copies

| From | To `clients/artilect/preview/public/` | Note |
|---|---|---|
| Already there | `img/v3/key-arches.jpg`, `pittsburgh.jpg`, `kimbo-room.jpg`, `manchester.jpg`, `salt-abha.jpg` | Crops made in this stage. Crop and resize only, ungraded |
| `site/public/video/hero-reel.mp4`, `-poster.jpg` | `video/` | Re-encode as §5.2 |
| `site/public/media/home/v2/work-lead.jpg`, `work-makkah.jpg`, `work-riyadh.jpg`, `interior-second.jpg` | `img/v3/` | Same file |
| `site/public/media/home/v2/logos/*` | `img/logos/` | |
| `site/public/media/team/girish.jpg` | `img/v3/` | |
| `site/public/brand/artilect-logo-dark.svg`, `-white.svg` | `img/brand/` | |

| File | Made from |
|---|---|
| `key-arches.jpg` 2880×1620 | `01_Artilect-AI/Website/Assets/24-10-25/02.jpg`, crop 0,1000,5760,4240, ÷ 2 |
| `pittsburgh.jpg` 1604×902 | `site/public/media/home/v2/pm-lead.jpg`, unchanged |
| `kimbo-room.jpg` 1770×1342 | `projects/kimbo-cafe-al-zahia/01.jpg`, crop 230,0,2000,1342 (removes the waiter) |
| `manchester.jpg` 960×1200 | `completed/manchester-02.jpg`, crop 300,0,1260,1200 |
| `salt-abha.jpg` 1600×900 | `completed/salt-abha-03.jpg`, crop 0,250,1600,1150 (removes the sign) |

All L and p95 in §5.2–5.5 are Rec. 709 on sRGB through a true arch mask at the display crop, measured in this stage. Gate: L ≥ .38, p95 ≥ .73. **Re-measure from screenshots on the build**, since browser scaling differs slightly. Every shown image is at or below 1:1 at 1440@1x.

## 6. Facts and gaps

Use only `source/` and `site/src/data/`. Unknowns become visible placeholders.

**Note on `design/v2-images.jpg`.** The sheet is out of date. It shows Kimbo as `sus-lead.jpg`, and `work-manchester.jpg`; on disk `sus-lead.jpg` is Pret Al Jabriya and `work-manchester.jpg` does not exist. This direction uses the files on disk.

**Status labels**

| Image | Label | Support | Confidence |
|---|---|---|---|
| Key | Render | `projects.json` "café concept"; raw render folder | Firm |
| Pittsburgh | Built | Sibling frame in `completed/`, per v2 §6 | Firm by inference |
| Manchester | Built | `media/completed/` | Firm |
| SALT Abha | Built | `media/completed/` | Firm |
| Riyadh Park | Render | v2 §6 | Firm |
| Aggreko reception | Render | `media/renders/` | Firm |
| Kimbo | **No label** | No source states status | Q2 |
| Ras Al Khaimah, SALT Makkah | **No label** | No source says built | Q2 |

**Verified outside the crawl:** nothing new. Logo shape checked by eye from the PNG.

**Banned claims (archive v2 §6, still in force)**

| Banned | Why |
|---|---|
| AI as a service on the homepage | Owner brief |
| "hundreds of projects" | Disputed. Use "more than a hundred" |
| Los Angeles | Unverified. London too is left out of the sentence, as v2 |
| Residential as a sector | Disputed. It is removed from the subtitle |
| "6 certification tiers" | S-7 |
| ~34 %, 95.9 %, 25 % market figures | No citable source |
| Any LEED, sustainability or PM service claim about Al Rawdah or **any project shown** | Not stated in any source. World 2 and World 3 captions name the place and status only. No sentence ties a service to a project |
| "On site" or built labels for Calidus | Status unclear. Not on the page |
| Aggreko render → built pairing | Different rooms |
| Any Delfino photo, tile or name | Director rule |
| "Construction management" as what PM is | Say design-led |
| The arch as derived from the logo | §1: the logo's A is a triangle |
| "Green Thread" as drawn proof of a project | It names a framework, per `content/sustainability.md` only |

**Assumptions made without stopping (owner said go ahead)**

| # | Assumption | If wrong |
|---|---|---|
| A1 | Hero opens on the supplied poster, the pink drive-through, even though research flags it as the least premium frame. Brief says this film and this poster | One-line swap: start at 4.1 s, the first interior, with a free frame grab as poster |
| A2 | The Plinth covers the bottom 24–27 % of the film on first screen, in full colour. Makes colour and services visible at once and hides the baked logo. Film is still full bleed behind it | Plinth starts below the fold and rises on scroll |
| A3 | "Lightly veiled" means a band behind the H1 only, stops solved on real frames, even if heavier than `.5` on bright frames | Move H1 onto the Plinth |
| A4 | Sky for PM rather than Key teal. Teal sits too near Moss and the logo, and a dark teal ground would break gate (f) | Swap values in one token block |
| A5 | Clay `#DC6F50` is lighter than Key's real clay for gate (f). Reads as paint, not as a shadowed ceiling | `#D0664A` is richer at L .48 but below the film's .51 |
| A6 | Moss ink echoes the forest register; no dark green ground in World 3, because gate (f) bars it | Owner can waive (f) for this one world |
| A7 | World 2 uses "24h" as the voice of the section. It is the source's own figure, stated as process, not about the room beside it | Remove the stat, keep the value line |
| A8 | Kimbo Café as the Sustainability image. It looks processed under inspection (v2 A5) and carries no label | Swap to Ras Al Khaimah 04 as v2 A5, or `salt-abha.jpg` (Built) |
| A9 | Films other than the hero stay off the page. Film count: 1 | Add a walkthrough to Projects |
| A10 | Inter stays as body so the Next port shares type with the other routes | `--body` is one token |
| A11 | Founder role `Founder & CEO · LEED AP ID+C`, as v2 | One string |
| A12 | Enquiry uses "Let's design what's next" (`content/home.md`), not v2's "Work with the studio". It appears once, which fixes the audit's duplicate | One string |
| A13 | Header drawer stays at every width, as the audit keep list | n/a |
| A14 | The teal A loader is not in the preview. It returns on the Next port | Add a preloader section |

**Client questions** (from `missing.md`, archive v2, and this round)

| # | Question |
|---|---|
| Q1 | Residential: keep it out? |
| Q2 | Are Ras Al Khaimah, SALT Makkah and Kimbo built? |
| Q3 | "More than a hundred" or "100+"? |
| Q4 | Los Angeles: profile PDF p.64 shows Studio City. Confirm? |
| Q5 | KAFD LEED Platinum, profile PDF p.57: Artilect's work? |
| Q6 | What does "15+ years" describe? |
| Q7 | Real LEED project photographs for World 3? |
| Q8 | Film rights: clients' brands appear in every frame |
| Q9 | Reviews and ratings: only the two client testimonials exist (`missing.md`). Add more? |

**Risks left in place**

| Item | Note |
|---|---|
| "Futuristic" | The transformation and colour carry it. A warm serif over arches can read "design-led editorial" rather than "future". Judge on the moving build. If it falls short, change the display face only |
| Hero film subject | Client brand, cars. The doors rescue it within one scroll |
| Three colours on one screen | Clay, Sky and Moss could read as retro if the rooms lose. Rooms must stay the largest thing in every world |

## 7. Tech

Vite with vanilla JS, on the engine starter in `clients/artilect/preview/` (GSAP, `lib/motion.js`, `lib/rail.js`). Same as every engine brand. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Next port:` comment naming its component in `site/src/components/home/`. This preview ports into `site/` (Next.js) after approval. `site/` is not edited in this round.

| Section folder | `Next port:` target |
|---|---|
| `nav-pill` | `SiteHeader` home variant |
| `hero-doors` | `HeroDoors.tsx` |
| `world` (one section, three configs with own layout, as KK `sky-chapter`) | `ServiceWorld.tsx` |
| `approach` | `Approach.tsx` |
| `arcade` | `HomeProjects.tsx` |
| `trust` | `HomeTrust.tsx` |
| `enquiry` | `HomeEnquiry.tsx` |
| `footer` | `SiteFooter` home branch |

- **Copy:** one file, `preview/src/lib/brand.js`, with the source file in a comment on each string.
- **Tokens:** `preview/src/styles/tokens.css` takes §2.2. Keep all starter names.
- **Remove:** `collection.js` and `product.js` page stubs are unused. Only `home` is in `client.json`.
- **`<html lang>`:** `index.html` says `en-IN`; set `en-AE` to match `client.json`.
- **No new npm dependencies.** No WebGL, no paid media.

**Targets**

| Measure | Pass |
|---|---|
| Owner downgrade gate | All (a)–(f), measured from screenshots at both widths |
| Engine bar gate | All (g)–(j), page placed beside `audit/brand-bench.jpg` |
| Parity gate | `node engine/tools/motion-parity.js artilect home` PASS, plus a pixel probe for scroll-driven hero area |
| Phone page length | ≤ 13,000 px soft limit at 390 |
| Mobile Lighthouse | Performance ≥ 85, accessibility ≥ 95 |
| Overflow | 0 px at 390 and 360 |
| CLS | ≤ 0.1 |
| Browsers | Safari, Chrome, Firefox. WebKit is installed here (`ms-playwright/webkit-2203`), so test the film and walls on it |
