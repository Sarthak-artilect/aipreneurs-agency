# Sarthak Dhama — Design Direction: **Real Status** (A, recommended · the owner picks A, B or C at the gate)

> Status: draft, 2026-11-29. Every agent building this site reads this file first. It is locked once the owner approves it.
> Facts come only from `../BRIEF.md` and `../intake/` (this is a new site: `../source/` is empty by design). Research: `../research/service-lead-gen-references.md` (cards cited as R1–R8) and `../research/heynesh-teardown.md` (cited as T§). Conversion spec: `CRO-SPEC.md`.
> **Sell plan: `SELL-PLAN.md`** (the product manager's: category service-lead-gen, page type landing, 9 sections in a fixed order, the screens each may take, 0 pinned screens on a phone). This direction designs inside it: §5 has the plan's rows in the plan's order, and no row is resized past its number.
> **The owner chooses the look** (BRIEF E2: "the art director proposes three concepts"). §0 shows all three side by side. §1–§5 are written in full for A. If he picks B or C, the §5 rows, sizes and must-haves stay as they are; only §1, §2, §4 and the hero composition change, as the §0 table describes.

## 0. Three concepts at a glance (for the owner)

| | **A · Real Status** (recommended) | **B · Map to Machine** | **C · One Lamp** |
|---|---|---|---|
| One line | The site lights up only what really runs: every project and service carries its stamp, and the page's own light follows the truth | The page is drawn the way he works: a pencil map of how things run today, inked into a running system as you scroll | His bench under one lamp, in the look of his own ten pictures; the lamp lights what is real |
| Hinge, in his words | "everything on this site carries its real status" (`site.ts` about.paragraphs[1]); the 7 stamps and the rule "Qualifiers are drawn with a dashed border so they never read as plain LIVE" (`projects.ts` line 21) | "How a messy process becomes a system … I map how the work runs today … then build the smallest version that runs for real" (`site.ts` about.blocks[2]); method Map · Build · Verify · Hand over (`site.ts` method) | The ten pictures in `intake/work/stop-02…05.jpg` and `intake/lab/*.jpg`: one dark room, one pool of warm light, terracotta objects, amber lights |
| Signature (Selected work) | **The Live Line**: a terracotta line draws down the page by scroll; at the first LIVE row the page switches on (navy ground, lit signal), then steps back to paper as the stamps step down to CONCEPT | **Inking**: the Green Soul order loop (Support ticket → … → Back to the ticket) drawn in wobbly pencil straightens into machine lines by scroll, a pulse runs it once, and the page turns from drafting tan to clean white | **The lamp**: a pool of light travels down the 14 rows by scroll, full on LIVE rows, narrower on qualifiers, a thin rim on IN BUILD and PROTOTYPE, a pencil ring on CONCEPT |
| Palette | Scope paper `#f7efe2` · navy ink `#182131` · one terracotta signal `#c44e26` / `#a3401d` · lit glow `#ef7f4f` | Drafting tan `#d8c2a4` · graphite `#34302b` · machine white `#fbf9f4` · ink `#15130f` · terracotta pencil `#a8401c` | Bench `#1a120c` · lamp cream `#f9ecd6` · terracotta `#b4552e` · amber `#e28443` |
| Type | Archivo (variable width: condensed heads, expanded wordmark) + Martian Mono (stamps; ink weight = status) | Bricolage Grotesque (optical ink traps at size) + Azeret Mono (flow labels, chapter marks) | Gloock (warm high-contrast serif) + Schibsted Grotesk + Martian Mono |
| First phone screen | Bright paper; portrait right, the LIVE proof ticket beside his face; solid terracotta Book a call | Tan drafting board with pencil frame lines; chapter mark "Map" in the margin | Portrait under the lamp on a dark bench; amber Book a call |
| Gate fit (phone) | Fits every plan row; the signature lives inside the rows (no stage), 0 pinned px | Tight: an inline loop stage needs about 200 px inside Selected work's 1,400 px cap, so the 14 rows must shrink to 72 px (rows 05 and 06 to 96 px) | Fits sizes; paint cost of a moving light mask over a list on a mid-range Android |
| Main risk | Executed timidly it reads as "a list with coloured labels"; the switch-on must be bold | The signature is a diagram (an illustration that must be captioned): it explains rather than shows, against his line "I would rather show you a working system than describe one" | Dark-led page: `library/conversion/PATTERNS.md` §2 rule 9 "Big, bright and legible"; his proof would sit beside staged-looking pictures |
| Pick | **Yes**: the signature is the proof itself, nobody in the measured field does it (R synthesis: "None of them does: state a real status per project or per service"), and the page stays bright | Second | Third |

## 1. Concept

**Real Status.** The site lights up only what really runs. Everything else is on paper, and it says so.

**Why it fits this brand, from evidence.**
- **His rule is the brand.** "I would rather show you a working system than describe one, so everything on this site carries its real status." (`intake/content/site.ts` · about.paragraphs[1]). The owner made it a site rule: "Every project and service shows its real status … `PARTLY LIVE` and `IN USE, PARTLY MANUAL` never look like plain `LIVE`" (`BRIEF.md` Owner rules).
- **The catalogue is already a ladder.** `projects.ts` defines seven statuses (LIVE · IN USE, PARTLY MANUAL · PILOT · PARTLY LIVE · IN BUILD · PROTOTYPE · CONCEPT) and a drawing rule: "Qualifiers are drawn with a dashed border so they never read as plain LIVE" (line 21). Sorted live-first, the 14 projects walk down that ladder: 4 LIVE at the top, 1 CONCEPT at the bottom (`CRO-SPEC.md` §1.3). The 7 services carry the same kind of line in his words ("Live", "Pilot, partly live", "In build", `BRIEF.md` D2). This concept turns that ladder into the page's light.
- **His own pictures already use a stamp and a signal.** `intake/lab/linkedin-pipeline.jpg` shows a rubber stamp and a terracotta approval tick; `intake/work/stop-04.jpg` shows parcels passing a gate lit in terracotta, with amber status lights. They are illustrations (always captioned), but the motif is his.
- **Portfolio V2 already had the line.** `intake/v2-look/hero-390.png` and `hero-1440.png` run a terracotta rail (`#c44e26`) with a dot down the left edge. Here it stops being decoration: it becomes the signal that shows what runs.
- **His colours are on him.** The paper is the backdrop of his portrait (`#f4dec6`–`#fcecd7`, `intake/portrait/portrait-hero.jpg`), the ink is his navy shirt (`#101622`, same file), the signal is V2's rail and his pictures' terracotta (`#af5728`–`#b4552e`).
- **His voice is plain and states limits.** "It is not a fully automatic system, and I will not sell it as one." (`services.ts` · ai-content-production.experience). A page that dims itself for a concept is that sentence made visible.

**The world: Paper and Signal (two states, one ladder).**

| State | What is in it | How it looks |
|---|---|---|
| **Paper** (default) | Everything that is a plan, a promise or a scope: the hero text, My path, What you get, the services ("Scoped before priced"), the FAQ, the closing block | Scope paper `#f7efe2` with faint ruled baselines, navy ink, hairline rules. Bright |
| **Signal** (lit) | Only what runs today: the LIVE proof in screen 1, the four LIVE work rows, the two "Live" service lines | Solid terracotta stamp; in Selected work the ground switches to navy behind the LIVE rows and the line glows `#ef7f4f` |
| **The ladder between** | Qualifiers and unfinished work | The stamp grammar below: the ink thins and the line breaks up as the status steps down |

**Stamp grammar** (one component for work rows, service status lines and the hero proof; text always verbatim):

| Status (verbatim) | Stamp ink | Border | Martian Mono weight | Line beside the row |
|---|---|---|---|---|
| LIVE | `--signal-ink` fill, paper text (on navy: glow fill, navy text) | solid 2 px | 800 | solid 3 px, lit |
| IN USE, PARTLY MANUAL | `--signal-ink` text on paper | dashed 2 px, long dash | 700 | long dash `14 6` |
| PILOT + PARTLY LIVE | `--signal-ink` text on paper | dashed 2 px, short dash | 600 | short dash `8 6` |
| IN BUILD | navy text | dotted 2 px | 500 | dotted `2 6` |
| PROTOTYPE | navy text | hairline 1 px | 400 | sparse dots `1 9` |
| CONCEPT | graphite text | dotted 1 px, graphite | 300 | pencil (rough 1 px graphite) |

Service status lines use the nearest rung: "Live" (cards 5, 7) = LIVE; "In use, partly manual" (1) = long dash; "1 live, others in build or prototype" (2) = long dash; "Pilot, partly live" (3) and "Pilot: 12 drafted, 3 sent, paused since August" (6) = short dash; "In build" (4) = dotted. Only LIVE is ever filled or lit. Every stamp text is ≥ 4.5:1 on its ground (§2).

**Where the "ahead of the market" feel comes from.**
- **Status as the signature** (R3 vandanar.design numbered rows with an "in progress" tag; research verdict "Status stamps as the signature"): the measured field has no site that states a real status per project. Here it is the page's light.
- **Stark two-colour palette** (R2 two26.studio, Site of the Day 2026-11-24; R7 guglieri.com): one terracotta on one paper, with navy for ink.
- **Chaptered world + kinetic type** (KK pattern: two skies, kinetic wordmarks): two states and a ladder; stamps whose ink weight is their status; headings that open from condensed to full width.
- **Ruled offer rows with the stamp printed on** (R6 tischendorf.de ruled service rows; R1 daveholloway.uk tag cards): the seven services as scope sheets.
- **Contact at the foot of the hero, then always in reach** (R6 tischendorf; R8 paras.sh sticky button; T§3 sticky pill).

**What is taken from heynesh.com, and what is not** (owner: follow its order, pacing and interaction patterns; lift nothing; T§6 do_not_copy).

| Taken (structure only) | Never taken |
|---|---|
| Section order (hero → path → work → what you get → services → FAQ → footer), a call action in the header from the first second, a story rail with reveal-on-arrival, numbered work rows with tags, tap-to-expand, an FAQ accordion, an email with a copy button | Its words, its giant wordmark behind the portrait or above the FAQ, its yellow and beige ground, its typefaces, its trait chips, stats, logos, testimonials, price tiers, videos, code, drag cursor and chat-bubble art. Its full-bleed portrait (ours is a framed crop beside a proof ticket). Its all-dark work band (ours lights only the LIVE rows) |

**Not recommended, for the owner to weigh** (he may still pick either; one line each, full specs in §0):
- **B · Map to Machine.** Strong story, but its signature is a diagram that needs a phone stage the Selected work cap (1,400 px for 14 rows) cannot hold without cramping the rows, and a drawn flow explains rather than shows.
- **C · One Lamp.** The most atmospheric, but a dark-led page goes against "Big, bright and legible" (`PATTERNS.md` §2 rule 9), and building the world from illustrations makes real proof sit beside staged-looking pictures.

## 2. Tokens

```css
:root {
  /* palette: "Paper and Signal". Sampled by pixel 2026-11-29 (PIL) unless marked derived */
  --paper:       #f7efe2; /* portrait backdrop, lower half #f4dec6–#fcecd7 (intake/portrait/portrait-hero.jpg) meets V2 header #f3eee2 (intake/v2-look/hero-1440.png) */
  --paper-deep:  #efe1cc; /* the same backdrop one step warmer: opened cards, the bottom bar, the closing block */
  --navy:        #182131; /* his shirt #101622 (portrait-hero.jpg), lifted one step so it reads navy, not black */
  --navy-up:     #232d40; /* derived: raised surface on the navy band (desktop monitor, opened LIVE rows) */
  --graphite:    #5a4f45; /* pencil: the brown of his pictures #774c31 (lab/linkedin-pipeline.jpg), dulled. CONCEPT, secondary text */
  --signal:      #c44e26; /* V2 rail #c44e26 = his pictures' terracotta #af5728–#b4552e (lab/carousel-engine.jpg, work/stop-03.jpg). Lines, dots, type ≥ 24 px */
  --signal-ink:  #a3401d; /* derived: signal darkened for small text, stamps and the solid button on paper */
  --signal-glow: #ef7f4f; /* the lit signal on navy: amber lights #e28443 (work/stop-04.jpg) */

  /* starter surface names (preview/src/styles/tokens.css) */
  --bg: var(--paper);
  --ink: var(--navy);                                          /* 14.15:1 on paper, 12.54:1 on paper-deep */
  --metal: var(--signal);                                      /* lines and dots; text only ≥ 24 px (4.12:1) */
  --haze: var(--paper-deep);
  --accent-line: color-mix(in oklab, var(--navy) 18%, transparent);
  --focus: var(--signal-ink);                                  /* 5.56:1 on paper */
  --ink-soft: var(--graphite);                                 /* 6.97:1 on paper, never lighter grey */

  /* status grammar (lib/status.js reads these) */
  --st-w-live: 800; --st-w-inuse: 700; --st-w-pilot: 600; --st-w-build: 500; --st-w-proto: 400; --st-w-concept: 300;
  --st-dash-inuse: 14 6; --st-dash-pilot: 8 6; --st-dash-build: 2 6; --st-dash-proto: 1 9; --st-dash-concept: 1 3;

  /* type: Google Fonts, self-hosted latin subset */
  --display: "Archivo", "Helvetica Neue", Arial, sans-serif;   /* headings at wdth 78–88; wordmark at wdth 118 */
  --body: "Archivo", "Helvetica Neue", Arial, sans-serif;      /* wdth 100, 400/500 */
  --mono: "Martian Mono", ui-monospace, monospace;             /* stamps (wdth 75), numbers 01–14, years, eyebrow */
  --wdth-head: 82; --wdth-mark: 118; --wdth-stamp: 75;

  /* motion: mechanical and exact, like a relay closing. Nothing bounces, nothing moves at rest */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 200ms; --t-base: 480ms; --t-slow: 900ms;
  --t-strike: 260ms;   /* a stamp landing */
  --t-switch: 500ms;   /* the page switching on */

  /* shape: ruled sheets and stamps, not pills */
  --radius-card: 0; --radius-stamp: 3px; --radius-pill: 3px;  /* buttons are keys, not the reference's pills */
  --rule: 1px solid var(--accent-line);
  --paper-lines: repeating-linear-gradient(to bottom, transparent 0 31px, color-mix(in oklab, var(--navy) 5%, transparent) 31px 32px);

  /* type scale, phone → desktop */
  --fs-h1: clamp(29px, 2.6vw + 19px, 60px);   /* the positioning line: 29/35 at 390, 6 lines; 60/64 at 1440 */
  --fs-h2: clamp(30px, 3.8vw + 16px, 72px);
  --fs-close: clamp(44px, 5vw + 26px, 120px); /* "Tell me what you want built." */
  --fs-stamp: 14px;                           /* never below 14 px */
}

/* SIGNAL scheme: set on the Selected work band (data-run="on") when the page switches on (§4.1) */
[data-run="on"] {
  --bg: var(--navy);
  --ink: var(--paper);          /* 14.15:1 */
  --metal: var(--signal-glow);  /* 6.01:1 on navy: allowed for text here */
  --haze: var(--navy-up);
  --accent-line: color-mix(in oklab, var(--paper) 22%, transparent);
  --focus: var(--signal-glow);
}
```

**Contrast checks (WCAG, computed 2026-11-29).** navy/paper 14.15 · navy/paper-deep 12.54 · signal-ink/paper 5.56 · paper on signal-ink (solid button) 5.56 · graphite/paper 6.97 · paper/navy 14.15 · glow/navy 6.01 · navy on glow (lit LIVE stamp) 6.01 · signal/paper 4.12 (lines and ≥ 24 px only) · signal/navy 3.43 (never text; use glow on navy).
**Refero check.** Refero is manual-only (`library/references/refero/README.md`: its robots.txt names our agent; `catalog.json` is empty), so balance was checked by the contrast math above and against the research's two-colour stark references (R2, R7): one hot colour on one pale ground, ink carrying the text.
**Type pairing.** Archivo is a technical grotesque with a real width axis (62–125), so one family gives condensed phone headings, a body face and an expanded wordmark; Martian Mono has a weight axis (100–800) and a width axis, so a stamp's ink can be its status, and as a monospace its width should hold while the weight moves (the builder measures this before relying on it). Neither is a default (not Inter, Space Grotesk, Geist or Instrument), neither is the reference's (PP Neue Montreal, Tr 3 A), and neither is V2's condensed caps.
Google Fonts URL (verified 200 on 2026-11-29; self-host the latin subset with `preload` for the two files):
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Martian+Mono:wdth,wght@75..112.5,100..800&display=swap`

**Logo.** A typographic wordmark (`BRIEF.md` E1): "Sarthak Dhama" in Archivo, wdth 118, weight 760, tracking −0.01em, navy (paper on the navy band), 17 px in the phone header, 20 px on desktop. No mark, no monogram, no redraw of anyone's logo. Favicon: "SD" in the same setting on a navy square with a 3 px terracotta dot (drawn in code).

## 3. Motion principles

> Completed by the motion director, 2026-11-29, for concept A (the recommended look). It is designed to the sell plan's numbers: every section has `pinScreens: 0`, the landing gates are `maxPinnedScreens` 1 and `headlineByMs` 1500, and each section's `motion` level in `SELL-PLAN.json` is the ceiling. It also follows the category playbook §8: one calm reveal per section, and nothing hides the action.

| Rule | On this page |
|---|---|
| Tone | Mechanical and exact, like a relay closing or a stamp landing. Travel is 16 px or less, on `--ease-out`. Nothing bounces or overshoots |
| The first second belongs to the visitor | No preloader, no cover, no intro. The header, eyebrow, H1, LIVE proof ticket, Book a call, See work, service row and portrait still are prerendered HTML and painted in the first frame. Their position and opacity never animate. The opening (§4.2) only changes colour, stamp weight and the gutter line, and it finishes by 1.2 s |
| Calm until touched | An opening plays once. Nothing loops, pulses or drifts at rest. The film plays once and holds its last frame. GSAP is not on the page, so there is no rAF keep-alive: **0 frames at rest** once the film ends |
| One signature | The Live Line (§4.1) in `selected-work`, the plan's only `signature` row. Every other section gets a quiet reveal or nothing, exactly as its `motion` level says (table below) |
| Nothing to read is ever hidden | No text, stamp, row, card or picture starts below 0.6 opacity. Colour changes stay at 4.5:1 or better in every frame (graphite 6.97 → navy 14.15). The band switch is drawn with a clone, so text is never shown on its own colour (§4.1) |
| Pictures are painted when they arrive | Capture thumbnails, opened captures and illustrations are in no reveal and get no scrubbed opacity, clip or mask. They use `loading="lazy"` plus `preloadNear` at 800 px |
| Pinned scroll | **0 px on phones and on desktop.** The desktop evidence monitor is `position: sticky` beside rows that keep moving. It holds no scroll and no button |
| The reading line | Every scroll trigger fires on one horizontal line 65 % down the screen: 549 px at 844, 434 px at 667, 585 px at 900. That is where a thumb-scrolling eye reads. One line for the whole page makes the signal feel like one instrument |
| Phones first | Every moment is specified at 390 × 844 first. The phone and desktop variants sit in the same section file (`matchMedia('(min-width: 1024px)')`). `node engine/tools/motion-parity.js sarthak-dhama home` must PASS, with a ratio of at least 0.8 expected |
| Reduced motion, Save-Data | Every moment has a finished frame: the line drawn in full, the LIVE band navy from load, stamps at their weight, years at full width, text navy, no film. Save-Data and 2G keep everything except the film |
| Hover only adds | Desktop hover previews a row in the monitor and darkens a rule. Nothing can only be reached by hover |
| Load order | An inline head script sets `html.motion-ok` before first paint when reduced motion is off. Every "before" state (the nouns in graphite, thin stamps, the paper band, the rail's 160 px tail) is keyed on `motion-ok`, so it is painted from the first frame and nothing ever flips back when the JS arrives. On mount, the module first sets the end state of everything already above the reading line, then adds `html.motion-live` in the same frame. Failsafe: if `motion-live` is not set 4 s after `load`, the head script removes `motion-ok` and the page shows its end state; a late module then skips motion. Every before state is readable on its own (a LIVE stamp is filled and solid at any weight) |

**Stack (decided here; replaces the brief's "GSAP + ScrollTrigger only")**

| Layer | Used for | Why |
|---|---|---|
| CSS transitions and keyframes | stamp strike, ink-in, flood wipe, sheet open, bar slide, node and year fills | 0 KB; transform, clip-path, colour and font axes only |
| IntersectionObserver at the reading line (`onLine`, NEW HELPER) | every one-time trigger and the active row | No scroll handlers for triggers and no layout reads |
| One rAF-throttled scroll listener (`scrollRail`, NEW HELPER) | the rail's drawn length, one custom property | The rail crosses four sections and has a timed opening. Works in every browser |
| CSS scroll-driven animation (`animation-timeline`) inside `@supports` | the portrait drift (§4.2) and inked clauses (§4.7) | Runs off the main thread in Chrome and Safari 26; other browsers get the end state |
| `<video>` played once (`playOnce`, NEW HELPER) | the portrait film | His own footage, poster first |
| **Not used** | GSAP, ScrollTrigger, Flip, Lenis, Motion, View Transitions, WebGL | Every moment comes down to one scroll value plus CSS triggered by a class, so GSAP + ScrollTrigger (46 KB gz, `library/references/motion-dev`) buys nothing. ScrollTrigger's keep-alive breaks "0 frames at rest" (`LEARNINGS.md`, Silwer). Smooth scroll fights the exact See work jump (T§3). A same-document View Transition freezes its snapshot while the visitor keeps scrolling, so it cannot carry a switch that scroll sets off |

The builder replaces the starter's `lib/motion.js` import in `main.js`, which bundles GSAP, Flip and Lenis, with `lib/motion-lite.js` (below), and removes `initLenis()`.

**Motion tokens added to §2**

```css
:root {
  --read-line: 0.65;   /* the reading line, as a share of the screen height */
  --t-open: 300ms;     /* service sheets, work rows: height only */
  --t-flow: 600ms;     /* a flow drawn left to right */
  --t-fade: 200ms;     /* still → film, monitor states, header and bar scheme */
  --t-tour: 2400ms;    /* a capture scrolling once inside its frame (opened row 01 only) */
}
```

**Motion by section, against the plan (390 × 844)**

| # | Section | Plan `motion` | Plan `pinScreens` | What moves | Screens held |
|---|---|---|---|---|---|
| 1 | header | none | 0 | Nothing at load. UI state only: the key steps out when the bar takes over (§4.8) | 0 |
| 2 | hero | reveal | 0 | Hero opening (§4.2) | 0 |
| 3 | service-row | none | 0 | Nothing. The page's rail passes in the gutter; it belongs to the page, not to the row | 0 |
| 4 | my-path | reveal | 0 | The wire (§4.3) | 0 |
| 5 | selected-work | signature | 0 | The Live Line (§4.1), status rung (§4.5), stamp strikes (§4.4) | 0 |
| 6 | what-you-get | reveal | 0 | Inked clauses (§4.7) | 0 |
| 7 | services | reveal | 0 | Scope sheets (§4.6); status lines strike (§4.4) | 0 |
| 8 | faq | none | 0 | Nothing on scroll. A tap opens the answer: a height ease of 240 ms or less where `::details-content` is supported, otherwise instant. This is feedback, not section motion | 0 |
| 9 | contact-footer | none | 0 | Nothing on scroll. The door headline is static at full width; the brief's width opening is dropped so the section stays `none`. A short solid line runs from the headline to Book a call, drawn but not animated. Copy → "Copied" is tap feedback (§4.4). The bar steps down here (§4.8) | 0 |
| | **Page** | | **0 (gate 1)** | | **0** |

**The reference's interaction patterns, in his material.** The owner asked for heynesh.com's patterns to be followed closely (`research/heynesh-teardown.md` §3).

| heynesh.com pattern | Here | Moment |
|---|---|---|
| Call pill fixed in the header | Header key in screen 1, then handed to a bottom bar within thumb reach | §4.8 |
| Portrait and text drift over the first 450 px of scroll | The portrait drifts 16 px (phone) or 32 px (desktop) against the proof ticket | §4.2 |
| Timeline with a rail, a dot per card and a rolling year | The wire: nodes fill and years open in width. No rolling counter, because its in-between years would be uncleared numbers | §4.3 |
| "Read more" on a card | Path links jump to the stamped rows; rows open in place | §4.1 |
| Dark work band with numbered rows | Only the LIVE rows light up; everything else stays on paper | §4.1 |
| Words light up as you scroll | Each "What you get" clause inks from graphite to navy | §4.7 |
| Stacked service cards | Scope sheets that open in place | §4.6 |
| FAQ accordion | Native `<details>` | faq |
| Email with a copy button | Copy stamps "Copied" | §4.4 |
| Left out | Preloader, ScrollSmoother and Lenis, drag cursor, the desktop-pinned work stage, the testimonial swipe rail | — |

**Helpers**

| Helper | Status | Signature and behaviour | Used by |
|---|---|---|---|
| `hideOnScroll(header)` | existing (`lib/motion.js`, moves into `motion-lite`) | as in the starter | header, phones |
| `preloadNear(root)` | existing | as in the starter | captures, illustrations |
| `mountBar(el, after, { foot })` | existing (`lib/sticky-bar.js`) | as in the starter | bottom bar |
| `lib/motion-lite.js` | **NEW HELPER** (starter) | The GSAP-free half of `lib/motion.js`: `prefersReduced`, `saveData()`, `hideOnScroll`, `preloadNear`, `initReveals` (reveal floor `opacity .6, translateY(12px)`; the starter's floor of 0 breaks the picture rule), `onLine`, `scrollRail`, `wipeSwitch`, `playOnce`. `motion.js` re-exports it and adds the GSAP helpers, so pages without GSAP ship none | whole page |
| `onLine(targets, cb, { line = 0.65, once = true }) → stop()` | **NEW HELPER** | IntersectionObserver with rootMargin `0px 0px -${(1 - line) * 100}% 0px`. Calls `cb(el, 'down' \| 'up')` when an element's top crosses the line. Elements already above the line at mount get `cb` synchronously, before the page adds `motion-live`, so a reload or deep link never replays or flickers | stamps, nodes, ticks, active row, band |
| `scrollRail(rail, { line = 0.65, tail = 160 }) → { drawTo(px, ms), stop() }` | **NEW HELPER** | Writes `--drawn` (px) on `rail`, equal to the larger of `tail` and the distance from the rail's top to the line. Geometry is cached by ResizeObserver, so scrolling reads only `scrollY`, and the value is written only when it changes. `drawTo` runs a timed draw with WAAPI on a registered `@property --drawn` and is cancelled by the first scroll. Reduced motion: full length, no writes | the rail |
| `wipeSwitch(el, apply, { origin, ms = 500, ground })` | **NEW HELPER** | Contrast-safe scheme switch. It clones `el` (inert, `aria-hidden`, ids removed, `pointer-events: none`), applies the new state to the clone, and wipes the clone and `ground` in with one `clip-path` from `origin` (an x in px). It then runs `apply()` on the real element and removes the clone. A pointerdown inside `el` commits at once. Reduced motion: `apply()` only | band switch-on |
| `playOnce(video, { src: { phone, desktop }, mq = '(min-width: 768px)', fade = 200 }) → stop()` | **NEW HELPER** | Sets `src` after `load` plus idle (2 s at most), only while the element is on screen. Skipped for reduced motion, Save-Data and `effectiveType` 2g or slow-2g. Fades in over its poster on `canplaythrough`, plays once muted and inline, pauses off-screen and resumes once, then holds the last frame | portrait film |

These stay in this repo (brand-only): `lib/status.js` (stamp grammar: order, weight, dash, class), the stamp-strike CSS, and the band, strip and monitor code.

## 4. Signature moments

Eight moments on one page. 4.1 is the signature. 4.4 (stamp strike) and 4.5 (status rung) are its components; the stamp strike also appears in the hero, My path, Services and the Copy key. Every moment holds **0 phone screens of scroll**.

### 4.1 The Live Line (signature) · home · `selected-work`, with its run-up through `hero` and `my-path`

**What the visitor sees.** One terracotta line leaves the LIVE stamp in the hero and runs down the page as they scroll, with its tip always level with where they are reading. When it reaches the first LIVE project, the page switches on. Navy floods out from the line behind the heading and the four LIVE rows, the text turns to paper, the line glows, and the header and bottom bar light up with it. After row 04 the page goes back to paper, and the line breaks up exactly at each status boundary: long dash, short dash, dots, sparse dots, pencil. Each stamp lands with ink that matches its status. The line ends as a pencil point at row 14, just above "What you get".

| | |
|---|---|
| **Trigger and timing** | **Rail:** linked to scroll 1:1 with no smoothing; the tip is locked to the reading line. **Switch-on:** row 01's stamp reaches the reading line (phone scrollY ≈ 1,021) and one 760 ms play runs. At t 0 the stamp strikes (`--t-strike` 260 ms, `--ease-out`). At t 120 the ground and clone wipe out from the line (`--t-switch` 500 ms, `--ease-inout`). At t 620 the switch commits: the rail's LIVE segment and its tip turn `--signal-glow` with a static 6 px glow, and the status strip drops in (260 ms). The header and bar take the signal scheme while the lit band covers the middle of the screen (`--t-fade`, colour only). **Down the ladder:** each stamp strikes at the line (§4.4), and the tip steps down at each status boundary: 7 px LIVE → 6 → 5 → 4 → 3 → a 3 px graphite point for CONCEPT (200 ms each). **Off:** only once the band has fully left the screen below. That is instant, unseen and re-arms; the next crossing downward replays the flood. **See work:** native smooth scroll (`scroll-margin-top` = header height) passes row 01, so the flood plays as the scroll lands and the visitor's own tap switches the page on. **Deep links and reloads** (`/#work`, `/#<service>`) set every state at mount, with no replay |
| **Technique** | **Rail:** one absolutely positioned element in `<main>` from the hero's LIVE dot to row 14's stamp. Each status group is a child segment drawn with a static `repeating-linear-gradient` using the §2 dash tokens; pencil is a 1 px graphite line with uneven stops. Segment tops come from row positions, re-measured on resize and after fonts load. The rail is drawn with `clip-path: inset(0 0 calc(100% - var(--drawn)) 0)` and the tip moves with `transform: translateY(var(--drawn))` (`scrollRail`). **Placement:** at x 8 on phones; on desktop on the 7 \| 5 column spine, where the hero's proof ticket already overlaps the portrait's lower-left corner. **Band:** `.band__ground` (navy, holds no text) plus the rows column, switched by `wipeSwitch`. The wipe runs from x 8 to the right edge on phones, and outward both ways from the spine on desktop. Where the wipe front has passed, the text is the paper-on-navy clone; where it has not, it is the real navy-on-paper rows. Contrast holds at every frame. **Page light:** `<html data-run="on">` and a `<meta name="theme-color">` swap (`#f7efe2` ↔ `#182131`), so Android Chrome tints its own address bar. **Library:** CSS + `onLine` + one scroll listener. Why: one scroll value plus CSS on class changes, 0 frames at rest, no 46 KB engine |
| **Desktop (≥ 1024 px)** | Rows in 7 columns, the rail on the spine, and a sticky **evidence monitor** in 5 columns (top 96 px, at most 560 px tall, never taller than the screen minus the header). The active row is the one at the reading line (`onLine`, both directions); hovering a row previews it (adds only). Row 01: the top crop of `intake/work/aipreneurs-home-full.jpg` (the store's hero only, y 0–620 of 1000 px) in a drawn browser frame with "theaipreneurs.school" in its bar, captioned "Capture of theaipreneurs.school, the live store". Opening row 01 scrolls the full capture once inside the frame (`--t-tour`, `--ease-inout`), then it rests. The full page shows only when the row is opened, until the owner answers question 3. Rows 02, 05 and 06: the row's verbatim `caseStudy.flow` from `projects.ts` (5 steps), drawn in code as nodes joined by the row's own line style (solid lit, long dash, short dash), wiping left to right (`--t-flow`), captioned "Illustration, not a screenshot". Row 11: the top crop of `opus-edge-home-full.jpg` with "A preview store. Its photos are stock and its products, prices and reviews are samples." Every other row: the six-rung ladder with its rung lit and its stamp at 40 px in its weight. A state change lays the incoming layer on top at 0.6 → 1 opacity over 200 ms, so a frame is never blank. The monitor's top edge is the status rung (§4.5) |
| **Phone translation (< 768 px)** | **Technique:** the same rail (x 8), the same band switch (x 8 → right edge), the same strikes and the same header and bar light. All of it is inline and nothing is shrunk. The monitor is translated, not miniaturised: (1) its rung edge becomes a sticky strip of 32 px or less at the top of the section (§4.5); (2) the evidence moves into the rows. Rows 01 and 11 carry a 72 × 54 top-crop thumbnail, always painted. An opened row shows its evidence inline at full width: rows 01 and 11 the capture in a browser frame up to 240 px tall (row 01 tours once on open, `--t-tour`), rows 02, 05 and 06 their flow as a vertical 5-step list in the row's line style, drawn top to bottom (`--t-flow`) and captioned. **Trigger:** the same reading line (549 px); open = tap on the title. **Duration:** the same as desktop. **Payoff frame** (scrollY ≈ 1,200): a navy band across the middle of the screen, four LIVE stamps filled in glow, the glowing line in the gutter, "LIVE" lit in the strip, and Book a call lit in the bottom bar. **Never:** a pin, sideways travel or hover |
| **Reduced-motion end state** | The rail is drawn in full with every segment and has no tip. The band is navy from load. The header and bar stay paper. Stamps are at their weight. The strip shows the current status without sliding. Flows are drawn. Captures rest at the top crop with no tour |
| **Cost** | JS about 3 KB gz (rail, `onLine`, `wipeSwitch`, strip, monitor); CSS about 3 KB. Media: phone thumbnails 2 × about 3 KB (AVIF at 216 px measured 3.2 KB and 2.4 KB); desktop monitor crops 2 × about 14 KB (AVIF at 720 px); full captures 51–62 KB each, loaded only when a row is opened; flows drawn in code (0 KB). LCP risk: none. It starts at screen 1.7 and the first screen needs nothing from it; the hero's rail tail is CSS |
| **Sell-path cost** | **Holds 0 phone screens** (it plays as the page moves; plan `pinScreens` 0). While it plays, the bottom bar's Book a call is on screen (lit inside the band), every row's service tag jumps to that service's card and its own Book a call, and rows 01 and 11 link out, each marked before the tap |

**Phone frames, 390 × 844.** Positions come from the §5 heights: selected-work 1,410–2,786; heading 136; row 01 116; rows 02–04 80 each; rows 05 and 06 104 each; rows 07–10 80 each; row 11 116; rows 12–14 80 each.

| Frame | scrollY | The phone shows |
|---|---|---|
| 0 | 0, load | The hero. The LIVE stamp strikes at 450 ms. At 710 ms the line leaves its dot (y ≈ 180) and draws down the gutter to the reading line (549) in 500 ms, ending with its tip beside Book a call. Then everything is still |
| 1 | 0 → 1,021 | The tip rides the reading line past the service row and into My path. Its three nodes fill at about 350, 460 and 750, and their years open (§4.3) |
| 2 | 1,021 | Row 01's stamp reaches the line. It strikes, then navy floods from the gutter across the heading and rows 01–04 (500 ms). The line glows, the strip drops in "LIVE ▮▯▯▯▯▯", and the bottom bar lights up |
| 3 | 1,021 → 1,377 | Rows 02–04 strike on navy. Row 01's thumbnail was painted on arrival |
| 4 | 1,377 | Row 05 reaches the line. The tip shrinks to 6 px, the line below is long dash, and the strip reads "IN USE, PARTLY MANUAL ▮▮▯▯▯▯" at weight 700. The bar goes back to paper at about 1,480, when the band's lower edge passes the middle of the screen |
| 5 | 1,377 → 2,181 | Short dash (row 06), then dots (07–09, from 1,585), sparse dots (10–13, from 1,825) and pencil (row 14, at 2,181). Each stamp strikes lighter and the strip steps down |
| 6 | 2,181 → 2,786 | The tip rests as a pencil point at row 14. The strip leaves with the section, and What you get begins |
| Back up | scrolling up | The line undraws with the scroll and the stamps stay struck. The band stays lit until it has left the screen below, then resets unseen |

### 4.2 Hero opening · home · `hero`

**What the visitor sees.** The page is readable from the first frame. Then three things happen around the words: the service nouns ink in, the LIVE stamp lands, and the signal line leaves it and stops beside Book a call. A beat later his portrait comes alive for five seconds (his own film) and stops. When he starts to scroll, the portrait lifts slightly away from the proof ticket, an echo of the reference's hero drift.

| | |
|---|---|
| **Trigger and timing** | From first paint (t 0): **0** all first-screen content is painted, prerendered. **100 / 220 / 340 ms** "AI systems", "websites and stores" and "the automations" ink from graphite to navy, left to right within each noun (360 ms each, `--ease-out`; done by 700 ms). **450 ms** the LIVE stamp strikes (§4.4, 260 ms). **710 ms** the line draws from the LIVE dot to the reading line (500 ms, `--ease-inout`); it is cancelled by the first scroll. **After `load` plus idle (2 s at most)** the film fades in over the still (200 ms), plays once (5.04 s) and holds its last frame. **Scroll 0–400 px** the portrait drifts up 16 px on phones or 32 px on desktop, relative to the ticket |
| **Technique** | **Ink-in:** CSS keyframes on `background-position` with `background-clip: text` (a two-stop gradient, navy then graphite) inside `@supports (background-clip: text)`; other browsers get plain navy, and `forced-colors` resets it to CanvasText. It is keyed on `html.motion-ok` from the inline head script, so it needs no JS and no flash. **Stamp:** the §4.4 keyframes with an `animation-delay`. **Line:** `scrollRail().drawTo()`; before JS the rail shows a 160 px tail from the dot. **Film:** `playOnce`. **Drift:** CSS `animation-timeline: scroll(root)` with `animation-range: 0 400px`, transform only, inside `@supports`. **Library:** CSS plus one small helper. Why: the opening must not wait for a bundle |
| **Phone translation (< 768 px)** | The same opening in the same order with the same timings. The portrait is 184 × 230 at the right and the ticket on the left, the line at x 8, and the drift 16 px (half the desktop travel, MOBILE-PARITY §1). The film plays from the 552 px encode. **Payoff frame** (t ≈ 1.2 s): navy service nouns, the LIVE stamp at weight 800, and the line running from the stamp to its tip beside Book a call |
| **Reduced-motion end state** | The final frame from first paint: nouns navy, stamp at its weight, line drawn in full, a still portrait, no drift |
| **Cost** | 0 KB JS for the ink-in, strike and drift (CSS); `playOnce` about 0.8 KB gz. The film is 104 KB on phones and 190 KB on desktop, loaded after `load` and never on the LCP path. LCP risk: low. The still is prerendered with `fetchpriority="high"` (12.5 KB AVIF at 552 px, measured), and the video stays `preload="none"` with no `src` until idle |
| **Sell-path cost** | **Holds 0 screens** (it plays on a timer). Book a call, See work and the header key are painted, never animated and tappable from the first frame |

**The film (motionsites rule: brand's own footage only).**

| Item | Spec |
|---|---|
| Source | `intake/portrait/portrait-hero.mp4`, his own film: 864 × 1080, 24 fps, 5.04 s, H.264, no audio track, 314 KB. **Nothing is generated** (the owner allows no paid generation), and no other brand's video is used |
| Encodes (measured 2026-11-29) | Phone: 552 × 690, H.264 High, CRF 27, `+faststart`, no audio: **104 KB**. Desktop: 720 × 900, CRF 26: **190 KB** |
| Poster | `portrait-hero.jpg`, which is frame 0 of the film (mean difference 2/255 per channel, measured), served as AVIF/WebP. It is the still that may be the LCP element |
| Seam | Not a loop. **Start:** a 200 ms opacity fade of the video over the identical still. **End:** it holds the last frame. That frame differs from the still by about 12/255, so a fade back would read as a jump. Never `loop` |
| Attributes | `muted playsinline disablepictureinpicture preload="none"`, no controls, `aria-hidden="true"` (the still carries the alt text) |
| Skipped (the poster stays) | Reduced motion, Save-Data, `effectiveType` 2g or slow-2g, or the hero is already off-screen when idle arrives |
| Never | Over or behind text, looping, with sound |

### 4.3 The wire · home · `my-path`

**What the visitor sees.** The same line becomes the timeline's spine. As it reaches each dated row, a node on it fills with signal and the year range opens from condensed to full width, like a register being typed. The four project links under Green Soul strike their stamps as they pass.

| | |
|---|---|
| **Trigger and timing** | Each node reaches the reading line (`onLine`, once). **Node:** a 9 px ring (1.5 px navy) becomes a filled `--signal` disc, scale 0.6 → 1, over `--t-strike` (260 ms) on `--ease-out`. **Year:** `font-stretch` 75 % → 100 % (Martian Mono's width axis) over `--t-base` (480 ms) on `--ease-out`, in a box reserved at full width so nothing reflows. **Project-link stamps:** §4.4 |
| **Technique** | CSS transitions on classes set by `onLine`. The line is §4.1's rail, solid 2 px `--signal` through this section (the run-up). **Desktop:** the wire sits on the 7 \| 5 spine. Years (2 columns) and entries (5 columns) are on its left; the project links are a 5-column ruled list on its right, so the line visibly leads from the job to the work it produced |
| **Phone translation (< 768 px)** | The same, inline: the wire at x 8, years in Martian Mono 14 px above each entry, links as 44 px rows with stamps at the right. **Trigger and duration:** the same. **Payoff frame:** three filled nodes, three years at full width, four struck stamps |
| **Reduced-motion end state** | Nodes filled, years at 100 %, line drawn, stamps at weight |
| **Cost** | About 0.3 KB JS (shares `onLine`), 0 media, no LCP risk (below screen 1) |
| **Sell-path cost** | **Holds 0 screens.** The bottom bar's Book a call is on screen from here to the FAQ, and each project link jumps to its stamped row |

### 4.4 Stamp strike · component: hero ticket, My path links, 14 work rows, 7 service status lines, Copy

**What the visitor sees.** Every status stamp lands once, like a rubber stamp: a hair larger, then pressed flat, its ink settling at its status, with LIVE the heaviest and CONCEPT the lightest. The Copy key does the same with "Copied".

| | |
|---|---|
| **Trigger and timing** | The stamp reaches the reading line (once). The hero ticket strikes at 450 ms after first paint. Proof stamps inside an opened sheet strike on open, 60 ms apart. Copy strikes on a successful clipboard write. **Timing:** `--t-strike` (260 ms) on `--ease-out`: scale 1.08 → 1 and `wght` 300 → the status weight (800 / 700 / 600 / 500 / 400 / 300, from §1). Fill, border style and colour are final in every frame: a LIVE stamp is filled from its first frame, so its paper text never sits on paper |
| **Technique** | CSS keyframes on `.is-struck` (brand-only; `lib/status.js` sets the weight variable). The box is reserved at the 800 width, with `contain: layout paint`. The builder checks that Martian Mono keeps the same advance width from `wght` 300 to 800 at `wdth` 75; if it does not, the strike animates scale only and the weight is final from the start. **Copy:** the label changes "Copy" → "Copied" (`aria-live="polite"`), strikes, and goes back to "Copy" after 2.4 s without animation |
| **Phone translation (< 768 px)** | Identical: it is already a phone-sized component. Every key also gets press feedback (scale 0.97 for 100 ms). **Payoff frame:** a struck stamp at its weight |
| **Reduced-motion end state** | Final weight, no scale; "Copied" appears instantly |
| **Cost** | About 0.5 KB CSS, no JS beyond `onLine`, 0 media. No LCP risk: the hero strike is CSS on text that is already in the HTML |
| **Sell-path cost** | **0 screens** |

### 4.5 Status rung · home · `selected-work`

**What the visitor sees.** A slim instrument shows the status of the row being read: the status word in Martian Mono and six rungs, with the current one lit. As the ladder steps down, the word's weight thins and the lit rung moves down. It also serves as the legend for the qualifiers (CRO spec).

| | |
|---|---|
| **Trigger and timing** | It enters with the switch-on (row 01 at the reading line) and changes when a row with a new status reaches the line (`onLine`, both directions). **Enter:** translateY(−100 %) → 0 over 260 ms on `--ease-out`. **Word swap:** the incoming word at 0.6 → 1 opacity over 200 ms, so the strip is never blank, with `wght` moving over the same 200 ms. **Rung light:** moves over 200 ms. It leaves with the section |
| **Technique** | `position: sticky` inside the section, 32 px tall. Its `top` equals the visible header height (0 while `hideOnScroll` has hidden the header). Rungs are CSS bars, not glyphs. Its own ground follows the current status: `--navy-up` with glow text for LIVE (5.14:1), `--paper-deep` with navy text for the rest (12.54:1). On desktop the same component is the monitor's top edge (§4.1) |
| **Phone translation (< 768 px)** | This strip **is** the phone version of the monitor's edge: full width, 32 px or less, at the top of the section's screen. `aria-hidden="true"`, because each row's own stamp carries the status for screen readers. **Payoff frame:** "LIVE" with the first rung lit, over the lit band |
| **Reduced-motion end state** | Shown without the slide; swaps are instant |
| **Cost** | About 0.4 KB JS, 0 media |
| **Sell-path cost** | **0 screens.** It takes 32 px at the top and never covers a button (the bar is at the bottom). sell-probe's pin check samples the middle of the screen, which it never touches |

### 4.6 Scope sheets · home · `services`

**What the visitor sees.** Seven ruled sheets, each status line striking as it passes the reading line. Tapping a sheet opens it in place, like unfolding a scope document: who it is for, what I build, what is not included and the safeguards, then the stamped work rows that prove it, each proof stamp landing as it appears.

| | |
|---|---|
| **Trigger and timing** | The status line strikes at the reading line (once). A sheet opens on a tap of its name or its open control. `/#<id>` links and the hero's service-row links scroll to the sheet (native smooth scroll, `scroll-margin-top` 72 px) and then open it. **Open and close:** `grid-template-rows: 0fr → 1fr` over `--t-open` (300 ms) on `--ease-out`. Only the height moves; the content is not faded. **"+" → "–":** the vertical bar goes scaleY 1 → 0 over 200 ms. **Proof stamps:** strike on open, 60 ms apart. Opening a sheet never closes another, because a sheet closing above would pull the page up: a scroll jump |
| **Technique** | A CSS grid-rows transition plus a 0.6 KB toggle (`aria-expanded`; the detail uses `hidden="until-found"` where supported, so find-in-page opens it). Illustrations (cards 1, 3, 4, 7) load when the sheet opens and are painted with their caption, with no reveal |
| **Phone translation (< 768 px)** | Identical. The sheets are phone-first stacked rows; the name and the open control are 44 px targets; each closed sheet's Book a call is an outline key, and the bar's is the one solid. **Desktop:** a ruled table; the opened sheet's detail sits in 3 columns with the same 300 ms; hover darkens the row's rule (adds only). **Payoff frame:** an opened sheet with its proof stamps landed |
| **Reduced-motion end state** | Opens instantly; stamps at their weight |
| **Cost** | About 0.6 KB JS and 1 KB CSS. Illustrations are 60 KB or less each (AVIF), loaded only on open. No LCP risk |
| **Sell-path cost** | **0 screens.** Each sheet's own Book a call (prefilled with that service) and the bar are on screen the whole time |

### 4.7 Inked clauses · home · `what-you-get`

**What the visitor sees.** The four clauses of what he receives arrive in pencil grey and ink themselves to navy as they are read, one after another. When a clause is fully inked, a terracotta tick in the margin draws itself: verified. This is the reference's "words light up as you scroll", in his paper-and-ink language.

| | |
|---|---|
| **Trigger and timing** | Each clause's body colour follows the scroll from `--graphite` (6.97:1) to `--navy` (14.15:1) while the clause's top travels from 85 % to 55 % of the screen height, linearly. The tick draws when the clause's top reaches 55 % (`onLine` with line 0.55): an SVG `stroke-dashoffset` draw over 300 ms on `--ease-out`, once |
| **Technique** | CSS `animation-timeline: view()` with `animation-range: cover 15vh cover 45vh`, inside `@supports (animation-timeline: view())`; other browsers show navy from the start. The tick uses `onLine`. No word splitting, so there is no JS and no duplicate text for screen readers |
| **Phone translation (< 768 px)** | Identical for the stacked clauses, using the same range in screen percentages and the same tick. **Desktop:** a 2 × 2 grid with each clause on its own timeline. **Payoff frame:** four navy clauses, four ticks |
| **Reduced-motion end state** | Navy text, ticks drawn |
| **Cost** | 0 KB JS beyond `onLine`, 0 media. Contrast is 6.97:1 or better at every frame, which meets the plan's acceptance line |
| **Sell-path cost** | **0 screens.** The bar is on screen |

### 4.8 Bar hand-off · shell: header and bottom bar

**What the visitor sees.** One Book a call follows the thumb. In screen 1 it is the header key and the hero button. When the hero button scrolls away, the header key steps out and a bottom bar rises with Book a call (solid) and Copy email. The bar lights up with the page while the LIVE band is in the middle of the screen (§4.1), and steps down over the closing block, where the page's own Book a call takes over.

| | |
|---|---|
| **Trigger and timing** | The hero's Book a call leaves the top of the screen: `mountBar(bar, heroCta, { foot: contactFooter })`. The header hides on scroll down after the hero and returns on scroll up (`hideOnScroll`). `html.bar-on` hides the header key while the bar shows, so there is one sticky Book a call at a time. **Bar:** translateY(100 %) → 0 and back, 300 ms on `--ease-out`. **Header key:** opacity 1 → 0 with 8 px of travel, 200 ms. **Header:** slides over 260 ms. **Scheme:** a 200 ms colour change |
| **Technique** | Existing helpers (`mountBar`, `hideOnScroll`) plus CSS |
| **Phone translation (< 768 px)** | This **is** the phone version. On desktop (768 px and up) there is no bar (the starter CSS hides `.sbar`); the header and its key stay on every screen and take the lit scheme with the band. **Payoff frame:** a Book a call on screen from the first frame to the last |
| **Reduced-motion end state** | Bar and header appear and disappear instantly; they stay paper (they do not follow the band) |
| **Cost** | About 0.8 KB JS (existing), 0 media. No LCP risk: the bar is hidden until JS runs, so a page without JS is never covered |
| **Sell-path cost** | **0 screens.** It is the sell path: the longest stretch without Book a call on screen is 0 |

### Phone parity table

| Moment | Desktop technique (≥ 1024 px) | Phone technique (< 768 px) | Same payoff frame? | Phone cost |
|---|---|---|---|---|
| 4.1 The Live Line | Rail on the 7 \| 5 spine; flood outward both ways; sticky evidence monitor (captures, flows, ladder) | The same rail at x 8; flood from x 8; the monitor becomes a 32 px sticky strip plus inline evidence (thumbnails, opened rows) | Yes: navy band, four glowing LIVE stamps, glowing line, "LIVE" rung lit, Book a call lit | about 3 KB JS, about 6 KB thumbnails; captures only on open; 0 pinned |
| 4.2 Hero opening | Ink-in, strike, line draw; 720 px film once; 32 px drift | The same order and timings; 552 px film; 16 px drift | Yes: navy nouns, LIVE at weight 800, line to Book a call | 0.8 KB JS; film 104 KB after `load` |
| 4.3 The wire | Spine between the entries and their project links | Wire at x 8, links below each entry | Yes: three filled nodes, years at full width | 0.3 KB |
| 4.4 Stamp strike | Strike at the reading line | The same, plus 0.97 press feedback | Yes | CSS only |
| 4.5 Status rung | The monitor's top edge | A 32 px sticky strip | Yes: "LIVE" and its rung lit | 0.4 KB |
| 4.6 Scope sheets | Ruled table; detail in 3 columns; hover rule (adds only) | Stacked sheets, tap to open, 44 px targets | Yes: an open sheet with its proof stamps landed | 0.6 KB; illustrations on open only |
| 4.7 Inked clauses | 2 × 2 grid, scroll-linked ink, tick | Stacked, the same ink and tick | Yes: four navy clauses, four ticks | 0 KB |
| 4.8 Bar hand-off | Header key always on, lit with the band | Header key → bottom bar, lit with the band | Yes: Book a call always on screen | existing 0.8 KB |

### Performance budget (the page set is one page; floors from `library/motion/MOBILE-PARITY.md` §2 and `library/pm/TRAFFIC-AND-LANDING.md` 2.10)

| Item | Phone budget | Desktop | Basis |
|---|---|---|---|
| JS, gzipped, whole page | **25 KB or less** (target 15) | same | No GSAP, Flip or Lenis. All sections are prerendered, so the client JS only mounts behaviour. Motion code about 7 KB. The reference ships 495 KB of script |
| CSS, gzipped | 20 KB or less, one file, no `@import` | same | |
| HTML, gzipped, all 9 sections prerendered | 30 KB or less | same | All copy is in the HTML |
| Fonts | **2 families, 2 woff2 files, 70 KB or less in total**, self-hosted, both `preload`ed (`crossorigin`), `font-display: swap` with metric-matched fallbacks (`size-adjust`, `ascent-override`) so the swap moves nothing | same | Measured 2026-11-29: Google's latin files are Archivo 88.0 KB and Martian Mono 37.5 KB. Subset to Basic Latin plus the page's punctuation (· – — ’ ↗ ↓) with every axis kept: Archivo **44.9 KB**. Martian Mono is 11.3 KB for capitals, digits and punctuation, about 16–20 KB with lowercase (estimated) |
| Hero still (LCP candidate) | AVIF 552 px **12.5 KB** (WebP 19.4 KB fallback); budget 40 KB | AVIF 880 px **27.9 KB** (WebP 46.2 KB); budget 80 KB | Measured with sharp from `portrait-hero-large.jpg` |
| Hero film (after paint, not on the LCP path) | 552 × 690, **104 KB**; budget 120 KB | 720 × 900, **190 KB**; budget 220 KB | Measured; the original is 314 KB |
| Captures | Thumbnails about 3 KB each; full pages 51–62 KB (AVIF 720 px), only when a row is opened | Monitor top crops about 14 KB each | Measured |
| Illustrations | 60 KB or less each (AVIF), only inside opened sheets | same | |
| First load before any scroll | **160 KB or less** (HTML + CSS + fonts + still + JS); 270 KB or less with the film | 320 KB or less with the film | Phone budget for a 3 s first load: 2.0 MiB |
| Whole page, everything closed | 300 KB or less | 380 KB or less | The reference loads 67 MB of video |
| LCP element | **The H1 text block** (358 × 210) | **The portrait still** (440 × 550) | Both must be in the **server-rendered HTML**. The starter renders sections on the client, so the builder prerenders every section into `index.html` at build time (Vite `transformIndexHtml` calling each `section.js` `render(data)`), as Silwer and Sarkar did (LCP 3.1 → 2.0 s, `LEARNINGS.md`). JS only mounts. Add `<link rel="preload" as="image" imagesrcset … fetchpriority="high">` for the still. This is required, not optional |
| Timings, Lighthouse mobile | LCP 2.0 s or less, FCP 1.2 s or less, TBT 50 ms or less, CLS 0.05 or less (gate 0.1), performance 95 or more (gate 85) | — | |
| Headline and Book a call readable | First frame; 1.0 s or less unthrottled (gate `headlineByMs` 1,500) | same | sell-probe "first second" |
| Smoothness | 5 % or fewer frames over 50 ms on a 4× slowed phone (gate 10 %); **0 frames at rest** after the film ends | same | motion-parity; `calm-check` from Silwer if it is copied over |
| Pinned scroll | **0 px** (plan 0 per section; gate 1 screen) | 0 px (the sticky monitor holds no scroll) | sell-probe |

### New media

**None needs to be made, bought or generated.** The builder derives everything from `intake/`: AVIF/WebP stills (552 and 880 px), two film encodes (552 × 690 and 720 × 900), capture thumbnails (216 px top crops), monitor crops (720 px top crops), full captures at 720 px for opened rows, and the four illustrations as AVIF for opened sheets with their captions. Flows, the ladder, ticks, the rail, nodes and the browser frame are drawn in code.

**Phase 2 (not in the preview):** a WebGL ink press for the stamps (paper deformation and ink spread under the strike) and a light shader along the line. These would be a paid upsell, and only if he wants the signature to go further. The preview needs neither.

### If the owner picks B or C

| Concept | The signature becomes | Phone translation | Budget change |
|---|---|---|---|
| B · Map to Machine | **Inking.** The rail is drawn as a wobbly pencil path that turns into a straight machine line where the work is LIVE (an SVG path `d` swap per segment at the reading line, 500 ms). The Green Soul order loop is drawn inline in row 02 by stroke as the row reaches the line | The same, inline in row 02 (about 200 px, so rows shrink to 72 px), played when at least 50 % is on screen and replayed on tap | +1.5 KB JS; a 200 px stage inside the 1,400 px cap |
| C · One Lamp | **The lamp.** A pool of light (`radial-gradient` on one pseudo-element, transform only) rides the reading line down the rows: full on LIVE, narrower on qualifiers, a rim on IN BUILD and PROTOTYPE, a pencil ring on CONCEPT | The same pool at full width, its radius stepping per status; no mask over text | +0.5 KB; a 390 × 400 gradient layer to check for long frames on the 4× phone |

## 5. Pages

Routes are in `../client.json`: one page, `home` (`/`). The table has the rows of `SELL-PLAN.md` in the same order. "Screens" is the designed height on a 390 × 844 phone against the plan's number; nothing exceeds it. Every must-have row of `CRO-SPEC.md` §4 appears in the "Carries" column.

### Shell (the one page)
| Section | Content (source file) | Carries |
|---|---|---|
| Announcement bar | None: nothing true to announce (`CRO-SPEC.md` S1 dropped) | S1 dropped |
| Header (`header`) | Wordmark "Sarthak Dhama" (§2), an outline "Book a call" key (navy 1.5 px border, 40 px + padding to a 44 px target; WhatsApp, prefilled), a Menu button (44 × 44) opening a paper sheet with 6 anchors: My path · Work · What you get · Services · FAQ · Contact. 56 px on phones, 72 px on desktop. On phones the header hides on scroll down after the hero and returns on scroll up (`hideOnScroll`); its key hides while the bottom bar shows | S2 |
| Bottom bar (phones) | Paper-deep glass (blur ≤ 8 px, hairline top rule): "Copy email" (outline, 44 px, left 40 %) and "Book a call" (solid `--signal-ink`, 48 px, right 60 %, a 6 px terracotta dot before the label). Shown from the moment the hero's Book a call leaves the screen (`lib/sticky-bar.js` `mountBar`), hidden over `contact-footer`. Desktop: the header key stays visible instead | S7, S5 |
| Bag drawer, search | Dropped: nothing is bought, one page | S3, S4 dropped |
| Footer | Folded into `contact-footer` (the plan's last row) | S5, S6 |
| Page head | `<title>Sarthak Dhama · AI Consultant</title>` (`site.ts` person.name, person.title) · description = `site.ts` metaDescription · OG image cropped from `portrait-hero-large.jpg` with the wordmark (1200 × 630, built in code) · one H1 · `noindex,nofollow` · JSON-LD `Person` (name, jobTitle, email; no address, no city) | S8 |

**The one action, until the WhatsApp number arrives.** Every "Book a call" is a real `<a>` built by one helper (`lib/wa.js`). With a number: `https://wa.me/<number>?text=<prefilled>`, prefilled "Hi Sarthak, I saw your site and would like to talk about [service]." (`CRO-SPEC.md` Q8, assumed; the hero, header, bar and closing block say "a build"). Without one: a `mailto:` to `person.email` with the subject "Book a call: [service]" (assumed), so the button works today through the working route, and a visible `[WhatsApp number needed]` tag sits under the hero button only (one placeholder line). A `wa.me` link with no number would open a share sheet and send the visitor's message to nobody, so it is never shipped.

### Home
| # | Section (plan id) | Content (source file) | Layout: 390 first, then 1440 | Motion | Screens (designed / plan) | Carries |
|---|---|---|---|---|---|---|
| 1 | `header` | As in Shell | Wordmark left, outline Book a call key and Menu right; paper ground with a hairline bottom rule | none at load; hand-off to the bar (§4.8) | 56 px = 0.07 / 0.08 (cap 64 px) | S2, S7, S8 |
| 2 | `hero` | Portrait `intake/portrait/portrait-hero.jpg` (first paint; `portrait-hero.mp4` once after paint) · eyebrow "AI Consultant · Hands-on builder" (`site.ts` hero.eyebrow) · H1 = `site.ts` positioning, verbatim · proof ticket: LIVE stamp, "AiPreneurs School", "Shopify store with its own section system", "theaipreneurs.school ↗" marked as leaving the page (`projects.ts` row aipreneurs-school-shopify-store, links.live) · "Book a call" (solid) · "See work" (outline, scrolls to `#work`) · `[WhatsApp number needed]` tag. No stats, logos, city or reply time | **390:** portrait crop 184 × 230 at the right (y 68–298), its cream backdrop melting into the paper (mask on the left edge); left column (x 16–176): eyebrow in Martian Mono 14 px (y 76–116), proof ticket (y 170–298); H1 full width 29/35 Archivo wdth 82, 6 lines (y 314–524), service nouns at weight 700, the rest 500; buttons side by side (y 540–592), tag (y 598–618). The terracotta line starts at the LIVE stamp's dot and runs down the left gutter (x 8). **1440:** 7 columns of text (H1 60/64, 4 lines) with the ticket and buttons under it; the portrait 5 columns wide (≈ 440 × 550), the ticket overlapping its lower-left corner like a tag on a sheet | Hero opening (§4.2): the nouns ink in, the LIVE stamp strikes, the line leaves it; the film plays once after load; a 16 px portrait drift on scroll. The buttons never move | 574 px = 0.68 / 0.72 (cap ≈ 608 px) | H1, H8, S5, S9, S10 |
| 3 | `service-row` | The 7 card names, verbatim and in order (`BRIEF.md` D2): AI content for founders · Websites and Shopify · WhatsApp, Instagram and voice agents · AI tool kits for teams · Dashboards and analytics · Newsletter · Ops and workflow automation. Each is a plain text link to its card id, which opens the card | **390:** directly under the buttons (y 634–810): one wrapped paragraph of links, Archivo 15 px, line-height 44 px (each link a 44 px target), terracotta middots between them, a 1 px underline offset 4 px; no fill, no chips; 4 lines, ≤ 176 px. **What keeps it at 4 lines:** each middot is set with one plain word space either side (`␠·␠`) and has no padding or margin of its own. Measured 2026-11-29 (Chrome, Archivo from Google Fonts, 15/44): 4 lines and 176 px at weights 400, 500 and 600, at 350 and 358 px measures and at a 375 px screen (335 px measure). No line starts with a middot, and the fullest line ends 5 px short of the edge. Any other spacing must be re-measured at 390 px to 4 lines or fewer before it ships. For scale, 14 px of padding each side of every middot tips the row to 5 lines (220 px). **Build check:** at 390 × 844 the row is measured at ≤ 176 px tall. If the H1 runs to 7 lines and the row no longer fits, it moves to the top of screen 2 (844–900), still above My path (plan fallback). **1440:** one ruled line under the buttons | none | 176 px = 0.21 / 0.21 (the plan's acceptance line allows ≤ 176 px) | H3, S9 |
| 4 | `my-path` | H2 "My path" (`BRIEF.md` D1). Three dated rows, only from `intake/timeline.md`, oldest first: **2020 – 2023** "Bachelor's in Computer Science" (no institution) · **June 2024 – present** "Green Soul" (no job title), with four links to its stamped work rows, titles verbatim from `projects.ts`: "A support operation built around the ticket" LIVE · "Checking attribution against the underlying orders" LIVE · "AI agents for support and cart recovery" PILOT + PARTLY LIVE · "Website revamp" CONCEPT · **2026 – present** "Independent builds for a small set of clients and my own projects". No school row, nothing for 2023 – mid 2024, no figure, no city | **390:** the line in the gutter with a node per row; years in Martian Mono 14 px, entries in Archivo 20/24, the four project links as 44 px rows each with its stamp at the right; paper ground. **1440:** the wire on the 7 \| 5 spine (§4.1, §4.3): years in 2 columns and entries in 5 on its left, the project links in a 5-column ruled list on its right | The wire (§4.3): line drawn by scroll, nodes and years open once; text never hidden | ≈ 600 px = 0.71 / 0.8 (cap 675) | H8 |
| 5 | `selected-work` | Anchor `#work` (See work target). H2 "Selected work" (`BRIEF.md` D1) and the line "What each one was for, what I built, and the status it really has today." (`site.ts` projectsSection.intro). All 14 projects, numbered 01–14 in status order (`CRO-SPEC.md` §1.3). Closed row: number · stamp (verbatim `statuses`, joined " + ") · one tag = the owner's card name for the project's `service` field (`projects.ts`), linking to that card · "client · title" verbatim. Open row (tap the title): problem, built, role, note verbatim; row 01 adds the live link and the full capture `intake/work/aipreneurs-home-full.jpg`; row 11 the preview link (opusedge.in, "preview store") and `opus-edge-home-full.jpg` with its note; the case-study rows add their flow, captioned "Illustration, not a screenshot" | **390, top to bottom:** **status strip (§4.5): 32 px in the page flow.** It is the section's first child, `position: sticky`, and its 32 px slot is reserved from load and clipped (`overflow: clip`). Only its inner line slides in at the switch-on, so nothing below it moves (0 layout shift); the slot is plain ground until then. **Heading block ≤ 104 px:** 8 px, H2 30.8/34 on one line, 8 px, the intro in Archivo 16/22 on 2 lines, 10 px. The H2 and intro measure 86 px at a 350 px measure (Chrome with Archivo from Google Fonts, 2026-11-29). **Where the room comes from:** the strip's 32 px come out of the old 136 px heading block. Strip + heading = 136 px, so row 01 still starts 136 px into the section and every §4.1 phone-frame position down to row 05 stands; below it the frames carry the 24 px each that rows 05 and 06 add. **Rows:** closed rows ≤ 80 px (cap 84; line 1: number, stamp, tag right-aligned with a 44 px target; lines 2–3: client · title, Archivo 16/20); rows 01 and 11 ≤ 116 px (cap 120) with a 72 × 54 capture thumbnail (top crop) at the right; the whole title is the toggle button (`aria-expanded`), opening in place. **Rows 05 and 06 ≤ 104 px (cap 108): the stamp and the tag each get their own line.** Their line 1 cannot hold both at 390 px: row 05 ("IN USE, PARTLY MANUAL" + "AI content for founders") needs 357–369 px and row 06 ("PILOT + PARTLY LIVE" + "WhatsApp, Instagram and voice agents") 435–455 px, against a ≈ 350 px row (≈ 335 px at 375), and both texts are verbatim at the 14 px minimum (plan signoff 2026-11-29). So these two rows are the closed row plus one 24 px line: line 1 (24 px) holds the number and the stamp; line 2 holds the tag alone, right-aligned like every other row's tag, with the same 44 px target; lines 3–4 hold client · title as in every row. The stamp stays on line 1 next to the number, so the ladder of stamps reads down one column on every row. Measured 2026-11-29 (Chrome, Archivo and Martian Mono from Google Fonts): the number is 17 px wide; the stamp box (14/20, wdth 75, 2 px border, 6 px side padding) is 24 px tall and 192 px ("IN USE, PARTLY MANUAL") or 176 px ("PILOT + PARTLY LIVE") wide, so line 1 is ≈ 221 px at most; the tags at 14 px are 140 px and 242–251 px (weights 400–600). Both lines fit 335 px. No stamp or tag is shortened, abbreviated, wrapped inside itself or set below 14 px. **Build check:** line 1 of all 14 closed rows (rows 05 and 06: line 1 and the tag line) is measured at 390 and 375 px in Chrome with Archivo and Martian Mono loaded (not the fallback fonts): nothing wraps or is clipped, no row is over its cap (84 px; rows 01 and 11 120 px; rows 05 and 06 108 px), and the section is ≤ 1,400 px at 390. Navy band behind the strip slot, the heading and rows 01–04; paper from row 05. **1440:** rows in 7 columns, the sticky evidence monitor in 5 (§4.1); rows 64 px | **Signature: The Live Line** (§4.1), stamp strike (§4.4), status rung (§4.5). 0 pinned px on phones | strip 32 + heading 104 + row 01 116 + rows 02–04 3 × 80 + rows 05–06 2 × 104 + rows 07–10 4 × 80 + row 11 116 + rows 12–14 3 × 80 = 1,376 px = 1.63 / 1.66 (cap 1,400; 24 px spare) | H6, H4 (replaced), S10 |
| 6 | `what-you-get` | H2 "What you get" (`BRIEF.md` D1). The four `about.blocks` of `site.ts`, names and bodies verbatim, in order: Who I work with · What I build myself · How a messy process becomes a system · What you receive | **390:** four stacked "scope clauses": a hairline rule, a terracotta tick in the margin, the name in Archivo 20/24 weight 600, the body 16/24; paper ground with ruled baselines. **1440:** 2 × 2 grid with hairline rules | Inked clauses (§4.7): body text inks from graphite to navy with the scroll (6.97:1 or better at every frame), then the tick draws once | ≈ 640 px = 0.76 / 0.8 (cap 675) | H5 |
| 7 | `services` | Kicker "Services", H2 "What I can build for you" (`site.ts` servicesSection). Seven **scope sheets** in the owner's order (`BRIEF.md` D2), each with its id (services.ts slugs; `newsletter` for card 6): number 1–7 · status line in his words, drawn in the stamp grammar (§1) · card name · promise (`services.ts` promise; card 6 from `intake/newsletter.md`, assumed) · "Scoped before priced" · "Book a call" whose message names the service. Opened: who (`who`), What I build (`builds`), Not included (`notIncluded`), the safeguards (`safeguards`), all verbatim, then the work rows that prove it (projects whose `service` matches) with their stamps; optionally one illustration (card 1 `stop-02.jpg`, 3 `stop-03.jpg`, 4 `stop-05.jpg`, 7 `stop-04.jpg`), lazy, captioned "Illustration, not a screenshot" | **390:** sheets stacked edge to edge, separated by a 1 px rule (no gaps, no shadows); closed sheet ≤ 212 px: status line (24) · name, Archivo 20/22 wdth 82, ≤ 2 lines · promise 15/20, ≤ 3 lines · an actions row with "Book a call" (outline key, 44 px), "Scoped before priced" (Martian Mono 14 px) and an open control. Only the bottom bar's Book a call is solid on this screen. **1440:** one ruled table: number and name (4 columns) · status and promise (5) · actions (3); an opened sheet shows its detail in 3 columns | Scope sheets (§4.6); status lines strike once; `/#<id>` scrolls to the card and opens it | ≈ 1,560 px = 1.85 / 1.9 (cap 1,600); first card top ≈ 3,538 px = 4.2 screens (gate 3,700) | H3, H7 (if Q7 says yes), S5, S9 |
| 8 | `faq` | H2 "FAQ". Eight questions with their answers verbatim from `services.ts`, in this order: How is a build priced? · Can you tell us what to automate before we commit to a build? · Is a prototype the same as a finished tool? · What happens when a step fails? · Who looks after it once it is live? · Where does our data go? · Do we have to change the tools we use? · Is this only for e-commerce? The count is never printed | **390:** ruled accordion rows 48–64 px (question Archivo 16/20 weight 500, ≤ 2 lines; a 3 px-radius square "+" that turns to "–"); the answer opens in place. **1440:** heading in 4 columns (sticky inside the section, short), accordion in 8 | Native `<details>` with a height ease (≤ 300 ms), no scroll jump | ≈ 628 px = 0.74 / 0.8 (cap 675) | H9 |
| 9 | `contact-footer` | H2 = `site.ts` contact.headline "Tell me what you want built." and contact.body verbatim · "Book a call" (solid) · three safeguards verbatim: "A person approves any step where a decision matters." · "The tool runs on accounts you own." · "I use scoped access to each system, not owner logins." · the email `workwithsarthakdhama@gmail.com` as live text with a "Copy" key · "Sarthak Dhama" · "Remote". Review build only: one collapsed "Open questions" row (§6). No giant wordmark, no phone number, no reply time | **390:** paper-deep ground; the headline in Archivo 800 at 44/46; body 16/24; Book a call full width (52 px); safeguards with terracotta ticks; the email row (live text + Copy key, 44 px); a closing rule with "Sarthak Dhama · Remote"; Book a call and the email inside one 844 px screen. **1440:** the headline across 7 columns, the actions and email in 5 | None (plan): the headline is static at full width, with a short solid line drawn (not animated) from it to Book a call. Copy stamps "Copied" (§4.4, tap feedback); the bottom bar steps down here (§4.8) | ≈ 650 px = 0.77 / 0.9 | H11, H10, H2, S5, S6, S9 |

**Totals (designed):** ≈ 6,260 px = 7.4 phone screens (plan 7.9, guide 11). First thing to act on: Book a call at 540 px (screen 0.64). Longest stretch without Book a call on screen: 0 (header key in screen 1, then the bar from My path to the FAQ, then the closing block's own button). Pinned: 0 px on phones.

**First phone screen (390 × 844), home:**

```
 0 ┌──────────────────────────────────────┐
   │ Sarthak Dhama      [Book a call]  ≡  │ header 56, key is an outline
56 ├──────────────────────────────────────┤
   │ AI CONSULTANT ·        ┌───────────┐ │ eyebrow, Martian Mono 14
   │ HANDS-ON BUILDER       │           │ │
   │                        │ portrait  │ │ 184 × 230, backdrop melts into paper
   │ ●[LIVE]                │           │ │ proof ticket y 170–298
   │ AiPreneurs School      │           │ │
   │ Shopify store with its │           │ │
   │ own section system     │           │ │
   │ theaipreneurs.school ↗ └───────────┘ │
314│ I build AI systems, websites and     │ H1, 29/35, 6 lines,
   │ stores, and the automations that     │ service nouns heavier
   │ help brands and service businesses   │
   │ run better, from scope to launch.    │
540│ [■ Book a call ]   [ See work ↓ ]    │ one solid button
   │ [WhatsApp number needed]             │ until the number arrives
634│ AI content for founders · Websites   │ 7 links, 44 px lines,
   │ and Shopify · WhatsApp, Instagram and│ ≤ 176 px
   │ voice agents · AI tool kits for teams│
   │ · Dashboards and analytics · …       │
844└──────────────────────────────────────┘
```

### Collection, Product
Not in this site: `client.json` has one page. Service pages and case-study pages are a later step (`BRIEF.md` F1).

## 6. Facts and gaps

**Facts rule.** Every word on the page comes from `BRIEF.md` or `intake/`, verbatim where the tables above say so. Section headings "My path", "Selected work", "What you get" are the owner's own labels (`BRIEF.md` D1); "FAQ" is a UI label. Unknowns are visible placeholders, at most one line per component above the footer, and all of them are listed again in the review-build "Open questions" row.

**Verified in this pass (outside the content files).**
- Colours: sampled by pixel from `intake/portrait/portrait-hero.jpg`, `intake/v2-look/hero-1440.png`, `intake/work/stop-03.jpg`, `stop-04.jpg`, `intake/lab/carousel-engine.jpg`, `linkedin-pipeline.jpg` (PIL, 2026-11-29). Contrast computed (§2).
- Fonts: the Google Fonts URL in §2 returned HTTP 200 with the width and weight axes present (2026-11-29).
- **The AiPreneurs School capture carries the store's own figures and partner logos.** `intake/work/aipreneurs-home-full.jpg` shows "10K+", "500+", "95%", "4.9/5", "₹1,999", "72%" and Google, Microsoft, Amazon and Meta marks (read by eye). They are the store's claims, not his, but a visitor can read them as his. Default: the closed row and the hero show only a top crop (the store's headline); the full capture appears only inside the opened row 01, captioned as a capture of theaipreneurs.school. Owner question 3.
- **Row 14 is in no `services.ts` proof list.** Its tag follows its `projects.ts` `service` field ("Websites and Shopify"), like every other row.
- **A WhatsApp link with no number opens a share sheet.** Until the number arrives, Book a call falls back to email (§5 Shell).

**Claims the site must NOT make.**
- Any number outside the cleared list (`CRO-SPEC.md` §1.7): no project or service counts ("14 projects", "7 services"), no years of experience, money, volumes, percentages, team sizes, reply times. No hero stats.
- Any status upgraded for effect: qualifiers never filled or lit; "Live" only on service cards 5 and 7; the LIVE band holds rows 01–04 only.
- "Fully automatic", promises of reach, followers, revenue or exact attribution (`BRIEF.md` E4).
- Testimonials, client logos, ratings, "as seen in", urgency.
- His city, the CV's phone number, the school or university name, the Green Soul job title, the newsletter's own name, any new client, employer or tool name.
- An illustration without "Illustration, not a screenshot"; a capture without saying it is a capture (Opus Edge with its preview-store note).
- Anything recognisable from heynesh.com (T§6).

**Open questions for the owner** (from `BRIEF.md`, `SELL-PLAN.md` and `CRO-SPEC.md` §2; `source/missing.md` points to the brief; short options at the gate).

| # | Question | Shown until he answers |
|---|---|---|
| 1 | **Which look: A Real Status / B Map to Machine / C One Lamp** | A is built |
| 2 | WhatsApp number for Book a call: the CV number / another | Book a call opens an email with the service in the subject; `[WhatsApp number needed]` under the hero button |
| 3 | AiPreneurs capture: top crop only / the full page as in V2 (it shows the store's own figures and partner logos) | Top crop; full page only inside the opened row |
| 4 | The service row in screen 1 (senior's pick A): keep / strike | Kept |
| 5 | A reply window under Book a call: give one / none. And "I reply by email" while the button opens WhatsApp: keep / reword | No time; contact.body verbatim |
| 6 | Newsletter: 3 sent / 4 sent; may it be named | "3 sent"; "a weekly AI newsletter for Rohit Khatri AI" |
| 7 | My path: name the university / no; Green Soul title / no; add the school row / no | No names, no title, no school row |
| 8 | The workflow audit as one line under Services (+0.15 screen): show / skip | Skipped (it appears in the FAQ answer) |
| 9 | Status lines of cards 2 and 4 against the rows (CONCEPT and PROTOTYPE not named): keep your wording / match | His wording |
| 10 | Prefilled message "Hi Sarthak, I saw your site and would like to talk about [service].": keep / rewrite | Kept |
| 11 | The four illustrations inside opened service cards: use (captioned) / leave out | Used, captioned, opened state only |
| 12 | The 8 FAQ picks: keep / swap | Kept |

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/` (already in `preview/`). Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`: `header`, `hero`, `service-row`, `my-path`, `selected-work`, `what-you-get`, `services`, `faq`, `contact-footer`, `bottom-bar`, `menu-sheet`. Each file opens with a comment naming its data source (there is no Shopify port for this site).

**Data:** `preview/src/lib/data.js` reads `intake/content/site.ts`, `projects.ts`, `services.ts` (as plain data at build time), `intake/timeline.md` rows (the three allowed, typed by hand into a small `path.js` with a source comment) and the newsletter card from `intake/newsletter.md` (marked assumed). New helpers: `lib/status.js` (status → order, weight, dash, class; the live-first sort) and `lib/wa.js` (the Book a call link builder with the email fallback).
**Store shell from the starter:** `lib/sticky-bar.js` (`mountBar`, restyled as the bottom bar), `lib/track.js` (`data-track` → `dataLayer`), `lib/motion-lite.js` (GSAP-free: `hideOnScroll`, `preloadNear`, `onLine`, `scrollRail`, `wipeSwitch`, `playOnce`; §3). GSAP, Flip and Lenis are not loaded on this page. `lib/bag.js` is not used (no bag).
**Events** (the builder updates `MEASUREMENT.md`): `home_header_book`, `home_hero_book`, `home_hero_seework`, `home_hero_proof_out`, `home_row_service` (value: service id), `home_work_open` (value: slug), `home_work_tag`, `home_work_out` (value: url), `home_card_open`, `home_card_book` (value: service id), `home_bar_book`, `home_bar_copy`, `home_faq_open`, `home_footer_book`, `home_footer_copy`.
**Media:** portrait as AVIF/WebP in two sizes with the still as LCP (`fetchpriority="high"`); the film `portrait-hero.mp4` loaded after first paint as two encodes (552 × 690 and 720 × 900, §4.2), never on Save-Data. Captures cut to a top-crop thumbnail (≤ 30 KB each) and the full page loaded only on open. Illustrations lazy, opened state only. Fonts self-hosted (latin subset, two variable files, `preload`).
**Privacy:** `noindex,nofollow` meta (already in `preview/index.html`) and an `X-Robots-Tag: noindex` header on the preview host; private preview, no public domain; no form, nothing collected; no analytics provider installed.

**Targets:**
- Design rubric ≥ 32/40 with no dimension below 3; CRO checklist ≥ 17/20 with every ★ item met.
- Sell probe: no ✗ (`node engine/tools/sell-probe.js sarthak-dhama home --type landing`); the hero's Book a call is an in-flow `<a>` with that exact text so the probe reads it (T§4: the probe misses header-only pills). Then the product manager's acceptance of every plan row.
- `node engine/tools/motion-parity.js sarthak-dhama home` PASS.
- Mobile Lighthouse: performance ≥ 85 (aim 95), accessibility ≥ 95. No horizontal overflow at 390 px; checked at 375 × 667 too.
- The performance budget in §4: JS ≤ 25 KB gz, fonts ≤ 70 KB, the LCP element prerendered, 0 frames at rest after the film.
- Works in Safari, Chrome and Firefox.
