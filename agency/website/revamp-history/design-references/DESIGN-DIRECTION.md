# The AiPreneurs — Design Direction: **Three Steps Ahead**

> Status: **approved with owner changes, 2026-10-31** (hero media pending owner OK). Every agent building this site reads this file first. It is locked once the owner approves it.
> Facts come only from `../source/`. Research: `../research/agency-references.md`, `../research/reverse/*/TEARDOWN.md`. Bar to beat: Exo Ape.
> The old "Three Lanes" concept and its direction (`../research/old-build/`) are dropped. Their facts, offer and voice rules stay.
> Swatches for the owner: `gradient-candidates.png` (same folder). Owner approval page: `gate/index.html`. Hero options: `hero-options/`.
> Where §2 or §7 differ from §3–4 (mono font, galaxy size, logo fill, F3 prompt, type floors, moment tiers), §3–4 wins: the motion director resolved those later.

## 00. Owner review of the built site, 2026-10-31 (overrides §0 and everything below)

| Area | Owner's change | Built as |
|---|---|---|
| Hero | Three scrolls, the heading changes at each step | Runway 300 / 280svh; headings in `content.js` `hero.titles` (steps 2-3 are draft lines) |
| Labels | "AI services agency…", "»»» Ahead" were weak and odd | Chapter tag with the real mark, n chevrons lit, display type |
| White audit frame | Looked normal | "30 minutes" as a full statement over the giant ember mark |
| Gradient | 2-3 empty scrolls, Scroll cursor should show | Ember band merged into the statement: the story runs on the gradient, cream type, Scroll cursor |
| Story copy | Manual day-to-day work, "we train them or build custom workflows" | Beats 2-3 rewritten. The FAQ line "we don't teach it" changed to match |
| Rohit beat | Microsoft logo as the background | Logo behind the beat. Trademark check before launch: `source/missing.md` P5 |
| Services | Stills look cheap; Leo9 method; order Build, Automate, Converse, Grow, Create | Paper section, inline line drawings in `lib/illustrations.js`, our own art |
| Reel | Old stills rejected | New AI ad film; nothing from the service art |
| Work | Text plates rejected | Full colour panels with the system as a small UI; real School screenshot |
| Rohit section | R lost on the shirt, gap above | Name clear of the portrait, text level with it |
| FAQ | Logo instead of the dash | Mark in ember |
| Process | Stage 4 stays "Book a demo" | Unchanged |

## 0. Owner gate, 2026-10-31 (overrides everything below)

| Topic | Decision | Effect |
|---|---|---|
| Colour | **Ember** | §2 stands |
| Pages | One landing page + contact | §5 stands |
| Hero scene | **The Monument in full daylight**, towers clearly visible. Clouds move in a Seedance video | Replaces the before-dawn F1. Files in `hero-options/day/` |
| H1 | **"Find out where AI fits your brand."** as the giant hero title, visible in full on first view | The `today / next / ahead` title swap is gone. Those three words stay as chapter labels, shown as the hero kicker during strokes 1, 2 and 3 |
| Case names | **AiPreneurs School is named.** Green Soul is **anonymous** ("a D2C brand"), never named, no client-identifying detail | Plates 1 and 2 keep neutral eyebrows; plate 4 names the School and links to it |
| News | Cut for now | Stands |
| Demo | **The demo build is free.** Process line 3 may say "free demo". The main button stays "Book a free audit" | Replaces the earlier "do not call the demo free" rule |
| Booking | Calendar link comes later. Buttons keep the WhatsApp prefill until then | No visible placeholder on any button |
| Rohit's Instagram | https://www.instagram.com/rohitkhatri.ai/ | Link only, no follower count |
| Legal name | THEAIPRENEURS. No GSTIN yet | Footer and policies use this name; omit GSTIN |
| Team | Credential line only: "Team from a ₹200 Cr+ D2C brand". No names, no photos, no brand name | No Sarthak name, initials tile or empty team slot in the founder section |
| CTA | **"Book a free audit"** everywhere, replacing "Book a free audit" | The audit is free. The demo is a free step in the process |

**Hero, revised.** F1 is the day still (LCP) with the Seedance loop fading in after load on desktop, and on phones when Save-Data is off and the connection is fast enough; it pauses at stroke 1. Scroll runs the day forward: **stroke 1 F1 day → F2 golden hour → stroke 2 F3 ember sunset → stroke 3 white** with the free-audit line. White then falls through the ember band into black, so the band now reads as the sun going down: rename "Sunrise band" to **Ember band**. The H1 stays on screen through strokes 1 and 2. Same camera for all frames. Title colour is chosen on the real frames by the critic; dark ink is allowed on the bright sky if it passes 4.5:1. F2 and F3 come from the day master with `relight_image` or Nano Banana Pro.

Superseded below wherever they conflict: before-dawn F1, fog overlay, "first light", "sunrise" naming, `Your brand, today.`, black ink over F3 logic.

**Media shipped, 2026-10-31, in `preview/public/media/`.** Use these, generate nothing. Hero: `hero-f1-2400.webp`, `hero-f1-phone-crop-828.webp` on phones, F2 and F3 the same way (`hero-f2/f3-2400`, `-phone-828`); loop `hero-1080.mp4` / `hero-720.mp4`, fades in over F1 after load, ~1 s, because its first frame sits slightly off F1. Pillars `p1`–`p5` at 1000 and 720. Reel `reel-*` (spec work). Galaxy `galaxy-*`. Rohit `rohit-cutout-*-rohit-to-approve.webp`, Rohit still has to approve it. The video has no phone cut; crop it like the phone still or use the still on small screens if it fails the parity budget.

## 1. Concept

**Three Steps Ahead.** The logo is three chevrons pointing forward, so the site moves a brand forward in three strokes of that exact shape: each scroll pushes one giant chevron across the screen, and each one carries the brand from **today** to **next** to **ahead**.

**Why it fits this brand, from evidence**
- **Mark:** "triple right-chevron `»»` (forward motion)" (`source/docs/parent-brand-taps.md`, Logo). Three real polygons, so one chevron can be filled or wiped at a time (`source/assets/owner/logo-mark-green.svg`). No other agency can draw this hero.
- **Audience:** brands "which are there early stage and want to grow" (`source/docs/owner-brief-2026-10-28.md`). Their question is what comes next, not what is impressive.
- **Objection:** "Will AI really work for our business?" (`source/content/audience.md`). The chapters answer it in order: what is manual today, what comes next, what is already running.
- **Owner's process is a forward path:** brand audit → scope of work → demo build → book a demo (`source/docs/owner-brief-2026-10-31.md`, row 6).
- **Voice:** "bold · technical · premium/calm", "no hype" (`source/content/voice.md`). The word "ahead" states a direction. It promises no number and no speed.
- **Audit fixes it answers:** W-5 (hero is a diagram), W-3 (timid scale), W-9 (no colour event), W-2 (no imagery) (`audit/report/SUMMARY.md`).

**Chapters.** The whole page is three worlds, tracked by a small chevron meter that fills the real mark one chevron per chapter.
| Chapter | Sections | Job |
|---|---|---|
| » Today | Statement beats | What is still done by hand |
| »» Next | Pillars, process, reel | What we build, and how it gets to you |
| »»» Ahead | Cases, Rohit, FAQ, galaxy, footer | What already runs, who does it, the call |

**Where this beats Exo Ape**
| Exo Ape | Ours |
|---|---|
| Hero is a still that drifts | Hero is a transformation the visitor drives: three logo-shaped wipes, four frames, a swapped title word |
| Logo shrinks away after the fill | The filled logo opens and the page arrives through it |
| 4 s input lock, fixed timer | Gated on fonts + hero decode, skipped on a repeat visit in the session |
| Virtual scroller, no keyboard or Ctrl-F | Native scroll, Lenis on desktop only, same feel |
| Cursor disc off-centre, absent on phones | Centred disc; phones get visible labels |
| Band and cursor moments missing or weak on phones (Darkroom has no phone band) | Every moment sketched at 390 px first |

**Rejected**
| Concept | Premise | Evidence | Hero | Palette | Why not |
|---|---|---|---|---|---|
| *Lights Out* | Your operation runs with the lights off: the industrial term for a factory that runs itself | "reduce their manual [work]" (owner brief) | Scroll switches off a lit office floor by floor | Black, one sodium lamp | Says "no people". Breaks "no replace your team" and the human-in-the-loop rule (`voice.md`), and reads like layoffs |
| *First Light* | Early-stage brands at dawn, seen from orbit: the kit gradient is a planet's limb | Kit gradient in `source/assets/owner/palette.png`; "early stage" | Camera rises over a horizon into orbit | Black, dawn hue | Celestial hero sits too close to KK's Two Skies, and it hinges on a gradient rather than the mark. The horizon survives as a reading of the band, not as the idea |

## 2. Tokens

### 2.1 Gradient decision (owner deliverable)
The construction is shared: same dome as the kit gradient in `palette.png`, so a School band and an Agency band read as siblings (fourth swatch in `gradient-candidates.png`). Only the hue moves. Stops below are pale tint → mid → saturated → junction → deep hinge → black. The hinge keeps the fall into black clean; without it, orange turned brown in the test render.

| | **A. Ember (pick)** | B. Current | C. Ultraviolet |
|---|---|---|---|
| Pale (L > 90) | `#FFF3E8` L96 | `#E8FBF3` L97 | `#F3EEFF` L95 |
| Mid | `#FF9A4D` | `#57E3D2` | `#B48CFF` |
| Saturated | `#FF4A12` | `#00A6FF` | `#8A3DFF` |
| Junction | `#E01A0F` | `#0A3DFF` | `#5A12F0` |
| Deep hinge | `#6E0416` | `#04107A` | `#1E0570` |
| End | `#000000` | `#000000` | `#000000` |
| As text on black | Saturated 6.2:1 pass | Saturated 7.9:1, junction 3.1:1 | Saturated 4.2:1 large only, junction 2.8:1 |
| Button | Black on `#FF4A12` 6.2:1. White fails (3.4:1) | White on junction 6.7:1 | White on junction 7.6:1 |
| On white as text | Use `#C42A06` (5.7:1), never `#FF4A12` | Junction 6.7:1 | Saturated 5.0:1 |
| Kit link | Near-complement of `#007049`, so green stays the partner, and it continues the marigold idea from the old build | Pale stop is mint family, the closest sibling | Mint pairs well, weakest link |
| Why it fits | The band becomes a sunrise, the exact payoff of today → ahead. Echoes International Orange, the owner's San Francisco. Stands out: most AI brands are blue or violet | "New technology", calm, clean on phones | Loudest on black, closest to Darkroom's energy |
| Risk | Schbang's accent is orange too (`rgb(255,100,40)`): keep ours redder and use it as an event, not a page tint | Reads as SaaS or fintech, close to Wallaroo's blue, little agency attitude | The default "AI purple": generic within a year |

**Pick: A. Ember.** Green stays in the family through the logo on white, mint labels and the galaxy dust. Ember is an event colour: under 10 % of any viewport outside the band and sunrise frame. Marigold `#FFB224` retires.

Refero check: `library/references/refero/catalog.json` is empty (robots-blocked, manual only). Balance was checked against the measured systems in `research/reverse/` instead: Darkroom black + one hot hue, Schbang black + white + one accent. Owner may paste 3–5 Refero styles to confirm.

### 2.2 Tokens
```css
:root {
  /* Surfaces: starter names */
  --bg: #000000;           /* kit black */
  --ink: #FFFFFF;          /* kit white */
  --metal: #FF4A12;        /* Ember saturated: the agency's own colour */
  --haze: #101010;         /* card plates on black */
  --accent-line: #B7E2C7;  /* kit mint: labels, hairlines, chevron meter */
  --focus: #B7E2C7;        /* on paper sections: var(--brand) */
  /* Added */
  --brand: #007049;        /* kit green: logo on white, focus on white */
  --paper: #FFFFFF;
  --ink-dim: #8A8A84;      /* 6.0:1 on black */
  --ink-paper-dim: #5C5A55;/* 6.9:1 on white */
  --ember-text: #C42A06;   /* ember as text on white */
  --band-0:#FFF3E8; --band-1:#FF9A4D; --band-2:#FF4A12; --band-3:#E01A0F; --band-4:#6E0416;
  /* Type */
  --display: "Clash Display", "Arial Black", sans-serif; /* kit, self-hosted: add Regular for 40px+ */
  --body: "Schibsted Grotesk", system-ui, sans-serif;    /* kit-site body, self-hosted */
  --mono: "Martian Mono", ui-monospace, monospace;       /* labels, stage numbers, status pills */
  /* Scale: 10-14vw hero rule from audit W-3, nothing under 14px */
  --fs-hero: clamp(96px, 17vw, 300px);    /* three lines; 27vw at 390px */
  --fs-h1: clamp(56px, 11vw, 200px);
  --fs-h2: clamp(44px, 7.5vw, 136px);
  --fs-xs: 14px;
  /* Motion */
  --ease-out: cubic-bezier(.16,1,.3,1); --ease-inout: cubic-bezier(.65,0,.35,1);
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;
  --radius-card: 16px;
}
```
Google Fonts for the mono only: `https://fonts.googleapis.com/css2?family=Martian+Mono:wght@300..500&display=swap`, or self-host it. Clash Display and Schibsted Grotesk are already in `preview/public/fonts/`. Kept from the audit Keep list; Clash is the kit face, so siblings stay family.

**Schemes:** `data-scheme="night"` default, `data-scheme="paper"` on the white moment and Rohit. Reuse Underneat's `lib/scheme.js`.

**Band, CSS only** (hue stays in variables, per Darkroom teardown):
```css
.band__hue  { background: linear-gradient(to bottom, transparent 0, var(--band-0) 6%, var(--band-1) 20%, var(--band-2) 38%, var(--band-3) 56%, var(--band-4) 72%); }
.band__dome { background: radial-gradient(120% 100% at 50% 100%, #000 45%, transparent 100%); }
/* add 3% SVG grain over both: stops banding on 8-bit phone screens */
```

**Logo:** real files only, `source/assets/owner/`: white on black, green `#007049` on white. Never ember, never redrawn. Use the `»» AiPreneurs` wordmark, never a School lockup (`missing.md` L10). The chevron wipe takes its geometry from the mark's first polygon: apex at 34.8 % of height, upper edge +0.586 × rise, lower edge −0.389 × fall.

### 2.3 Hero asset (owner deliverable)
Still first, LCP in HTML: WebP or AVIF, phone 828w ≤ 150 KB, desktop 2400w ≤ 400 KB. Generate with Nano Banana Pro, upscale only with Nano Banana Pro. Three time-of-day versions of one master, same camera: **F1 before dawn** (LCP), **F2 first light**, **F3 sunrise** (lazy, after load). Compose 9:16 first, subject in the upper 60 %, lower 40 % dark for the title; extend to 16:9 by outpainting. If the three stills will not align, fall back to one master with `relight_image`. Optional loop: Kling, start frame = end frame, locked camera, drifting fog only, 6–10 s, ≤ 1.5 MB, desktop only after load; phones get a CSS fog layer.

Shared ending for all prompts: *Photoreal large-format architectural photograph, 50 mm, natural film grain, deep atmospheric perspective, restrained colour, not a 3D render, no text, no logos, no signage, no people, no faces.*

| | Direction | Prompt | Risk |
|---|---|---|---|
| **1 (pick)** | **The Monument.** The logo as architecture, our own version of Exo Ape's basilica | Three colossal monolithic towers of smoked glass and dark brushed steel stand in a row on a rocky headland at the mouth of a fog-filled bay. Each tower is a tall forward-pointing chevron blade in side elevation, matching the attached reference shape, spaced evenly and leaning slightly right. Low fog rolls around their bases, steep hills beyond with tiny city lights, the faint silhouette of a distant suspension bridge. Seen from water level, looking up. Before dawn, deep blue-black sky, cold light in the glass. Lower third is dark still water. *(F2: same camera and geometry, first thin vermilion line on the horizon, fog turning rose. F3: same, sun clearing behind the middle tower, flaring toward white, fog glowing orange-red `#FF4A12`.)* | Generator warps the chevrons: attach the mark as a reference, reject until all three match. Can tip into sci-fi concept art: the shared ending guards it |
| 2 | **The Fog Line.** The literal San Francisco | From a high hilltop, looking across a sea of dense low fog at dusk. Only the tops of a few new glass towers and one suspension bridge tower pierce the fog. Long shadow bands across the fog surface, one tower's crown lit from within. Calm, enormous scale, blue-black sky. Lower third is unbroken dark fog. | Most literal, but stock-like: nothing makes it ours, and "why San Francisco?" for a Gurugram agency |
| 3 | **The Clean Hall.** New-technology interior | A vast silent atrium of raw concrete and black glass inside a new technology campus. Three tall chevron-shaped skylights in the far wall throw three angled shafts of cold light across a polished dark floor, haze in the air. One-point perspective from floor height, cathedral scale, no furniture, no equipment. Lower third is dark reflective floor. | Strong and ownable, but less "San Francisco", and interiors read as a render more easily |

## 3. Motion principles

- **One gesture, one grammar.** Forward means left to right. Big changes happen by chevron edge, not by fade. Every wipe uses the mark's own angle: apex at 34.8 % of height, top point `apex − .204 H`, bottom point `apex − .254 H` (from the first polygon; H = height of the wiped area). Text reveals use one grammar: line masks, rotate 6° → 0, `yPercent` 105 → 0, stagger .1, 1.1 s `--ease-out` (`lineRise`).
- **Bold in the claim, calm in the delivery** (`voice.md`). Large surfaces, slow scrub, nothing bounces. No `back` ease, no overshoot (Darkroom's and Leo9's spring and 1.1 → .9 → 1 pulse are not taken).
- **Visible, not just smooth (audit W-6).** The old build moved 1.7–3.3 % of the pixels in its main sections. Every moment below names the area it moves, and the area gate in §4.15 is checked with the `pixels` column of `motion-parity.js`. A section that passes parity but misses its area target is a HIGH fix.
- **Native scroll, never hijacked.** GSAP + ScrollTrigger on real `scrollY`. Lenis desktop only, `lerp: .08` (between Exo's .1 and Schbang's .05, which lags on a long page), `anchors: true`. Keyboard, anchors, Ctrl-F and scroll restoration all work. Lenis loads only on `DESKTOP_MQ`.
- **`position: sticky`, not `pin: true`.** No pin-spacers, no iOS jump. Runways in `svh` with `ScrollTrigger.config({ ignoreMobileResize: true })`. `overflow-x: clip` stays on `body` (already in `base.css`); `hidden` would kill every sticky.
- **Scrub:** `scrub: true` on desktop, because Lenis already smooths and a second lag feels floaty (Codilar's `scrub: 2` is the warning). `scrub: .25` on phones, to hide momentum-scroll stepping.
- **Phones first.** Every moment is sketched at 390 px. Both variants live in one section file through `gsap.matchMedia()` (`mm`). `node engine/tools/motion-parity.js the-aipreneurs home contact` must pass.
- **Reduced motion:** the finished frame of everything. Hero shows F1 with the title and the white line stacked below it, band static, all statement beats visible, posters instead of video, matrix one static frame, cursor off.
- **Save-Data:** motion stays, video stops: reel, galaxy and fog show posters.
- **Budget:** animation JS ≤ 25 KB gz beyond GSAP (plan: 15.6 home, 9.6 contact). No WebGL. Transform, opacity, clip-path, SVG stroke only; the one blur is §4.5. Video pauses off-screen. LCP is F1, a still, in the HTML. Full table in §4.16.
- **Page changes:** cross-document View Transition between home and contact, chevron clip, ≤ 400 ms.

**Probes run for this plan (2026-10-31)**
| Probe | Result | What it decides |
|---|---|---|
| Two full-screen 828×1792 layers with a live `polygon()` clip and title type, 390×844 @2.625, Chrome, CPU 4× and 6× | p95 16.7 ms, 0 % frames over 50 ms | Clip-path wipe is approved for phones. Limit: CPU throttle slows the main thread only, not raster, so a real low-end Android must confirm it |
| Clash Semibold widths (em) | `brand,` 3.30 · `ahead.` 3.31 · `today.` 3.13 · `next.` 2.52 · `Automate` 5.03 · `Converse` 4.93 · `Create` 3.47 · `Contact us` 5.35 · `Made` 2.76 · `with AI` 3.36 | Fixes three sizes below (§4.2, §4.6, §4.8) |
| Code-rendered galaxy test: 27,000 particles, 960×960, 24 fps, 15 s, x264 CRF 30 | 895 KB. 720×720: 307 KB. Seam frame PSNR 34.5 dB vs 34.8–35.3 dB between normal neighbouring frames, so the loop has no visible seam | Render from code, not generated video (§4.14) |

## 4. Signature moments

**13 moments were briefed; the rule is 6–8 signature moments and one hero per page.** So they are tiered. Tier A gets the budget and the review time. Tier B stays quiet and cheap. Numbers stay as §5 references them.
| Tier | Moments |
|---|---|
| **Hero of home** | 2 Three Steps |
| **Tier A** (signature) | 1 The Fill · 4 Sunrise band · 5 Beat by beat · 6 The Swap · 8 Made with AI · 12 Matrix footer · 13 Three to send (the contact page's one moment) |
| **Tier B** (quiet support) | 3 Cursor · 7 Spine · 9 The Stack · 10 Rohit rises · 11 Galaxy |

**Moments table.** JS is an estimate in KB gz until the build measures it. Media is phone / desktop.
| # | Page | Moment | Technique | JS | Media (phone / desktop) | Moves on screen |
|---|---|---|---|---:|---:|---|
| 1 | Home | The Fill | Inline SVG + CSS, GSAP exit, two composited panels | 1.2 | 0 | 100 % |
| 2 | Home | Three Steps | GSAP scrub, sticky, `polygon()` clip + composited blades | 1.8 | F1 150 + F2/F3 300 / 400 + 800 KB | 100 % |
| 3 | Both | Cursor | `cursorLabels` (NEW HELPER), lazy, desktop only | .8 | 0 | Disc |
| 4 | Home | Sunrise band | CSS gradients, GSAP `scaleY` scrub | .2 | 0 | 55–70 % |
| 5 | Home | Beat by beat | GSAP scrub, sticky, ghost chevron | .6 | 0 | 40 % |
| 6 | Home | The Swap | Sticky + triggered timeline; `playInView` on phones | 1.0 | 300 / 550 KB | 35–45 % |
| 7 | Home | Spine | GSAP scrub, ScrollTrigger toggles, CSS | .4 | 0 | 25 % |
| 8 | Home | Made with AI | GSAP scrub, sticky, `videoInView` (NEW HELPER) | .7 | 1.24 / 2.08 MB | 100 % |
| 9 | Home | The Stack | CSS sticky, GSAP scrub, SVG stroke | .5 | 0 | 80 % |
| 10 | Home | Rohit rises | Scrub dome + triggered blade | .4 | 60 / 90 KB | 50 % |
| 11 | Home | Galaxy | Pre-rendered video, `videoInView` | .2 | 520 KB / 1.24 MB | 45 % |
| 12 | Both | Matrix footer | `glyphMatrix` (NEW HELPER), 2D canvas, lazy | 3.5 | 0 | 40 % |
| 13 | Contact | Three to send | CSS + GSAP, native form | 1.0 | F3 reused | 30 % |

### 4.1 The Fill (logo preloader)
| | |
|---|---|
| **Where** | Home only, first visit. Black screen, grey ghost of the real mark. Each chevron fills, then the middle one grows to full screen height and the black splits along it, so the page arrives through the logo |
| **Trigger, timing** | Runs at first paint. **Each chevron is one real signal:** 1 = HTML parsed, 2 = `document.fonts.load('600 96px "Clash Display"')`, 3 = `F1.decode()`. Each fill .4 s `--ease-inout`. Minimum 1.2 s, so a fast connection never flashes. Cap 1.9 s. Exit: mark grows .45 s `--ease-inout`, panels part .8 s `--ease-inout`, overlap .2 s. Total 2.25 s, cap 2.95 s. Page lands from `scale 1.14, x −3vw` over 1.1 s `--ease-out`; title lines rise from +.25 s |
| **Technique** | Mark and ghost inline in HTML, so it paints before any JS. Fill: CSS `clip-path: inset()` on the three real polygons. Exit: two black panels with a static chevron edge, moved by `transform` only, so nothing repaints. Ember blade 8vw on the right panel's edge. New brand code `sections/preloader/` |
| **Better than** | Exo: fixed 2 s timer, 4 s input lock, logo just shrinks away. Ours: fill tracks real readiness, **input is never locked** (any wheel, touch or key jumps to the exit once chevron 1 is done), logo opens instead of shrinking |
| **Skip** | Inline `<head>` script adds `html.no-pre` before first paint when `localStorage.ap_seen` is under 30 days old (wider than the session skip in §1, per the Stage 5b brief), when the URL has a hash, or on reduced motion or Save-Data. Wrapped in `try`, so an in-app browser without storage just plays it. Written at exit. Test hook `?nopre` for tools |
| **Failsafe** | CSS removes the cover at 4 s even if JS dies; `<noscript>` hides it. F1 has an inline blurred LQIP, so a slow decode never reveals an empty hero |
| **Phone** | Same sequence. Mark 30vw. Minimum 1.05 s, fill cap 1.4 s, exit 1.0 s, so ≤ 2.4 s. Blade 9.5vw. Same payoff: page through the mark |
| **Reduced motion** | No cover at all |
| **Cost** | ~1 KB SVG + CSS inline, .6 KB JS, 0 media. **LCP rule:** F1 stays fully painted under the cover, never `opacity: 0`. Chrome's LCP does not test occlusion. Lighthouse Speed Index will still feel it; if mobile drops under 85, cut the minimum first |
| **Logo conflict resolved** | §2.2 says the logo is never ember; the old sketch filled it in ember. §2.2 wins: **the mark fills white**, a 2 px ember line rides the fill edge, and ember arrives as the blade, which is a shape, not the logo. One-line swap if the owner prefers ember |

### 4.2 Three Steps (home hero, the signature)
| | |
|---|---|
| **Where** | `hero-steps`. Full-screen F1 with the giant title. Scroll pushes three full-height chevron blades left to right. `today.` becomes `next.` becomes `ahead.`, the world goes from before dawn to sunrise to pure white, and the edge cuts through the letters |
| **Trigger, timing** | Sticky 100svh. Desktop runway 400svh, 300svh of travel. Progress: hold F1 0–6 · stroke 1 6–32 · hold F2 32–40 · stroke 2 40–66 · hold F3 66–72 · stroke 3 72–94 · hold white 94–100. White sentence uses `lineRise`, fires at 88, reverses on the way back. Strokes `ease: 'power1.inOut'` inside the scrub, so each blade has weight and a readable hold |
| **Technique** | Brand code. `scrub()` helper on four stacked layers (F1, F2, F3, white), each with its own title layer. One proxy value per stroke writes the incoming layer's clip `polygon(0 0, apex−.204H 0, apex 34.8%, apex−.254H 100%, 0 100%)`. Reuse KK `hero-eclipse` runway logic |
| **Visible blades** | A wipe alone reads as a wipe. Each stroke leads with a real blade: a static chevron div moved by `translate3d`, locked to the clip. Stroke 1: 8vw, `--band-2`. Stroke 2: 16vw, `--band-0` → `--band-2`, the sunrise. Stroke 3: 8vw ember, then white. Strokes 1 and 3 stay under the 10 % ember limit (§2.1); stroke 2 is the sunrise frame |
| **Depth** | Incoming image `xPercent −6 → 0`, `scale 1.1 → 1`. Outgoing image `scale 1 → 1.06`. Incoming title `x 5vw → 0`. Finished layers get `visibility: hidden`, so two layers at most are live |
| **Fixed UI** | Kicker, CTA and header sit above the layers, so there is one focusable CTA. Ink flips via `data-scheme` when the blade crosses 50 %: CTA goes black-on-ember → white-on-black at stroke 2, header logo goes white → green at stroke 3. **H1 is one element:** `visually-hidden` sentence + `aria-hidden` layers |
| **F3 contrast fix** | Old sketch: black ink over F3, but §2.3 keeps the lower 40 % dark, which would make black title on dark water. F3's lower third must be lit (prompt amended in §4.14), plus a guard scrim `linear-gradient(to top, rgb(255 154 77 / .85), transparent 55%)`. Black on `#FF9A4D` passes large-type contrast comfortably |
| **Better than** | Exo: a still drifting at .5×, opacity 1 → .5, nothing changes. Ours: the visitor drives a transformation, four frames, a swapped word, a colour event |
| **Phone** | Sticky 100svh in a **300svh** runway: 200svh of travel, about 440 px per stroke, one firm flick. Same polygon: at 844 px the blade is 172/214 px deep, so it runs tall and steep. Blades 9.5vw, 24vw, 9.5vw. Depth at 50 %. `scrub: .25`. **Title `27vw` with no floor:** `ahead.` is 3.31 em, so 89vw, and the token's 96 px floor overflows under about 350 px wide. White sentence `13vw`, not 8vw (8vw is 31 px and too quiet). Payoff frame identical |
| **Reduced motion** | F1, title, then white line stacked below as normal flow. No runway. F2/F3 not loaded |
| **Cost** | 1.8 KB JS. F1 ≤ 150/400 KB, LCP, `fetchpriority=high`, preloaded via `imagesrcset`, in HTML. F2/F3 not in `src` at load: fetched on idle after `load`, then `img.decode()`, so the blade never meets an undecoded frame; LQIP until then. LCP risk low |

### 4.3 The Scroll cursor (Tier B)
| | |
|---|---|
| **Where** | 86 px frosted disc, centred on the pointer, with a label: `Scroll` on the hero, `Play` on the reel, `View` on linked cases only, `Contact us` on the footer. A plate with no link shows no `View`: the label never promises what is not there |
| **Trigger, timing** | Enter `scale .1 → 1` + `autoAlpha`, .4 s `--ease-out`; leave reverses. Label crossfades 240 ms. Follow: lerp .1, **time-corrected** `1 − .9^(dt × 60)`, so 120 Hz screens feel the same. Exo's is per frame |
| **Technique** | **NEW HELPER** `cursorLabels(root = document, { size = 86, lerp = .1 } = {})`: one disc, delegated `pointerover` on `[data-cursor="Label"]`, `gsap.ticker`. Generic, so it goes to the starter. Lazy chunk under `DESKTOP_MQ`. `backdrop-filter: blur(12px)` (Exo uses 20, which is costly when moving) with `rgb(0 0 0 / .18)`; ink follows `data-scheme`. Disc steps aside over `a` and `button` inside a zone. `cursor: none` only inside active zones |
| **Better than** | Exo: disc anchored at its top-left corner, so it sits 43 px off. Absent on phones with no answer |
| **Phone** | No disc. **`Scroll` chip**, bottom centre of the hero, 44 px, mono label + chevron looping `x 0 → 6px`, 1.4 s; gone after 24 px of scroll, back at the top. **Always-visible labels:** `Play` pill on the reel, `View` pill on a linked plate, `Contact us` button in the footer. Press state `scale .97`. No content is hover-only |
| **Reduced motion** | Disc off everywhere. Chip static. Labels stay |
| **Cost** | .8 KB JS desktop only, 0 media, no LCP risk |

### 4.4 Sunrise band (gradient event)
| | |
|---|---|
| **Where** | `band`, straight after the white frame. White melts into pale tint, ember, red, then a black dome rises and swallows it. The one full-colour event of the page |
| **Trigger, timing** | 1:1 with scroll, no time tween. From the band top entering the viewport: hue layer unfolds over one band height, dome runs from 48 % to 102 % of it (Darkroom measured 500, 240 and 510 px). Both then stay formed and scroll away |
| **Technique** | §2.2 CSS gradients + 3 % grain, `scrub()`. `scaleY 0 → 1`, `ease: 'sine.out'`, origin `50% 5%`. That equals Darkroom's `rotateX 90 → 0` curve exactly, with no 3D. Height reserved in flow, so CLS is 0. White behind |
| **Better than** | Darkroom: 340 KB of baked PNG, 500 px, no phone version. Ours: 0 KB, hue in variables, taller at `max(500px, 62svh)`, and the dome also runs `scaleX 1.15 → 1`, so the horizon visibly curves as it rises |
| **Phone** | **Must exist.** `max(340px, 46svh)` band, same ratios, dome narrower and taller. Same white → ember → black frame |
| **Reduced motion** | Band fully formed, static |
| **Cost** | .2 KB JS, 0 media, no LCP risk |

### 4.5 Beat by beat (statement)
| | |
|---|---|
| **Where** | `statement`. Black, centred column. Four sentences arrive one per scroll, the last ghosted behind. Payoff "Take manual work off your team." lands as ember rises from below |
| **Trigger, timing** | Sticky 100svh in 320svh, 220svh of travel. Morningside's 450vh cut to 320. Progress: beat 1 0–6 · beat 2 16–24 · beat 3 34–42 · beat 4 52–60 · all out 68–76 · payoff 72–86 · glow 72–90 · rest to 100. `ease: 'none'`. First beat short, so it does not stall the page |
| **Technique** | `scrub()`. Each beat: opacity 0 → 1, `blur(5px) → 0` on entry only; previous → .2, the one before → 0. Column `y` steps from +18svh to −26svh. Glow: radial `--band-2` → transparent, opacity 0 → .55, 45svh tall. `will-change` only on the active beat. All beats visible in HTML |
| **W-6 upgrade** | Text alone moves too little. Add one **ghost chevron**, 120svh tall, white at 6 %, `x −20vw → 20vw` across the run, so the whole screen is moving. Type up to `clamp(30px, 4.2vw, 72px)` |
| **Progress** | Four chevrons, 28 px, bottom centre, each wipes in on arrival. Replaces Morningside's 5 px bar |
| **Better than** | Morningside: IX2 runtime, no reduced-motion path, text hidden if JS fails, 130vh longer |
| **Phone** | Same timeline, 320svh, type 8vw (31 px), `max-width: 22ch`, ghost chevron at 40 % travel, stack `y` at 60 %. If frames over 50 ms pass 10 %, drop the blur first and keep opacity and `y` |
| **Reduced motion** | All beats and payoff in normal flow, glow static |
| **Cost** | .6 KB JS, 0 media. Blur is the one filter on the page: small area, entry only |

### 4.6 The Swap (pillars)
| | |
|---|---|
| **Where** | `pillars`. Giant word sticks left, a chevron-framed image stage right. Each scroll hands off to the next word and the stage changes by a chevron edge. Next words wait below as ghosts |
| **Trigger, timing** | Word block 90svh each, sticky `top: 12svh`. Stage sticky, centred, 45vw × 78svh, in a column as tall as all five. **Triggered, not scrubbed**, when a block's top crosses 12 %. Enter 1.1 s `--ease-inout`, leave reverses at 3× (.37 s). Service list `x −50 → 0`, `autoAlpha`, .6 s `--ease-out`, stagger .08 |
| **Technique** | Brand code on ScrollTrigger `onEnter/onEnterBack/onLeaveBack`, data-driven array of 5. Incoming image: chevron `polygon()` wipe + `scale 1.08 → 1`. Outgoing: `scale 1 → .94`, dims to .4. Next-word ghosts at .2. Stage carries a static chevron clip: concave left, pointed right |
| **Size fix** | `Automate` is 5.03 em, so 55vw at the 11vw in §5, and it collides with a 45 % stage. Keep 11vw (W-3) and **let the word overlap the stage**, above it in z-order, tucked into the concave left edge. P stills are dark at left, so white type holds. Stage starts at 52vw |
| **Better than** | Leo9: jQuery + ScrollMagic + 4 MB JS, line art, 0.2 s cross-fade, a bounce pulse, reload on resize. Ours: full images, the brand's own edge, no bounce |
| **Phone** | Five **sticky stacked cards**, `top: calc(56px + 10px × i)`, height `calc(100svh − 110px)`. Each has word, line, list and its own stage `clamp(280px, 42svh, 400px)`. `playInView(card, scene, { threshold: .5 })` plays the same wipe + list stagger. Card beneath `scale 1 → .94`, overlay → .5. Word `17vw`. Under 680 px tall, cards drop sticky, so nothing is ever cut |
| **Reduced motion** | Five stacked blocks, each with its image and list, all visible |
| **Cost** | 1 KB JS. P1–P5 AVIF/WebP ≤ 60 KB phone (720w), ≤ 110 KB desktop (1000w), lazy with `preloadNear`. No LCP risk |

### 4.7 Spine (process, Tier B)
| | |
|---|---|
| **Where** | `process`. Centre rail fills as you scroll, a chevron rides the tip, four numbered stages light up and switch off again on the way back |
| **Trigger, timing** | Rail `start: 'top 50%'`, `end: 'bottom 50%'`, `scrub: true`. Node on at its centre crossing 60 %, off on the way back. Card reveal .7 s `--ease-out`, `x ±6vw → 0`. Node colour 240 ms |
| **Technique** | `scrub()` + `ScrollTrigger.create` with `toggleClass`, CSS for nodes |
| **W-6 upgrade** | A hairline is tiny, so: rail 4 px, tip chevron 72 px, 64 px wide ember tail 30svh long following the tip (`transform` only), and a ghost stage number `01`–`04` at 22vw behind each card, 8 % white, rising as the node lights |
| **Better than** | Wallaroo: one-way activation, 2 px line, `getBoundingClientRect` on scroll. Theirs is conventional; the tail and numbers make it read from across the room |
| **Phone** | Left rail at 24 px, cards `padding-left: 72px`, reveal `y 24 → 0`, tip 48 px, same fill, same reversal, ghost number 40vw behind the card |
| **Reduced motion** | Rail full, nodes on, cards shown |
| **Cost** | .4 KB JS, 0 media |

### 4.8 Made with AI (reel)
| | |
|---|---|
| **Where** | `reel`. A small chevron window of video opens to full bleed while "Made" and "with AI" close in. The words then lift away and the film runs at full brightness |
| **Trigger, timing** | Sticky 100svh in 240svh, `scrub: true`. 0–70: video `scale .25 → 1`, clip chevron → full rect, opacity .55; words `x ∓20vw → 0`. 70–85: words exit `yPercent −105`, `rotate −6`; video opacity → 1. 85–100: label "Spec work. Every frame made by us with AI tools." rises. Click: `<dialog>` at 1080p, thumb rect → full, .75 s `--ease-inout`, page `inert`, Esc closes |
| **Technique** | `scrub()` + **NEW HELPER** `videoInView(video, { threshold = .25, seam = 0 } = {})`: sets `src` near view, plays in view, pauses off-screen, poster on reduced motion or Save-Data, optional rAF fade seam. Type 13vw, 80vw combined |
| **Better than** | Exo leaves the video at 30 % opacity forever and streams 1.5–6 MB from Vimeo. Ours ends at full brightness, in the brand's shape |
| **Phone** | Sticky 100svh, 200svh. Video `scale .6 → 1`, same clip, **vertical encode**, not a cropped 16:9. Words stacked in two rows at 20vw, split outward `x ∓10vw → ∓50vw`. Visible `Play` pill. Plays only in view. If frames over 50 ms pass 10 %, swap the chevron clip for `inset(0 round 16px)` first |
| **Reduced motion, Save-Data** | Poster full width, words static, `Play` opens the dialog on tap |
| **Cost** | .7 KB JS. Phone 720×1280 ≤ 1.2 MB, desktop 1280×720 ≤ 2 MB, posters ≤ 40/80 KB. Dialog 1080p ≤ 6 MB on click only. Not in the first viewport. No LCP risk |

### 4.9 The Stack (cases, Tier B)
| | |
|---|---|
| **Where** | `cases`. Each dark system plate rides up over the last. The one beneath shrinks and darkens. The flow diagram draws itself in ember on arrival |
| **Trigger, timing** | CSS sticky, `top: calc(10svh + 25px × i)`. Per plate `start: top ${25 + 25i}%`, `end: 'bottom top'`, `scrub: true`. Flow: `stroke-dashoffset 1 → 0` with `pathLength=1`, 1.4 s `--ease-inout` when a plate's top crosses 45 %, nodes pop opacity 0 → 1, stagger .12, reverses on the way back |
| **Technique** | `scrub()` per plate; inner `scale → 1 − (4 − i) × .03` (.88, .91, .94, .97). Darkening is an **overlay** opacity 0 → .55, not Codilar's grey `background-color`, which repaints. Inline SVG flows |
| **Better than** | Codilar: grey fills that do not work on black, `scrub: 2`. Ours adds a system visibly drawing itself, so the proof moves (W-1) |
| **Phone** | Same sticky stack, one 10 px top offset per card, flows vertical, title `clamp(34px, 9.5vw, 44px)` (5vw is 19 px, too small), scale steps same. **Tall plates:** `top: min(72px, calc(100svh − var(--h) − 12px))`, with `--h` measured, so a plate taller than the screen scrolls to its end before it sticks |
| **Reduced motion** | Plain stack, flows drawn |
| **Cost** | .5 KB JS, 0 media, no pin |

### 4.10 Rohit rises (founder, Tier B)
| | |
|---|---|
| **Where** | `founder`. A paper dome rises out of black, a full-height ember chevron passes, and Rohit is standing behind it. Name set huge |
| **Trigger, timing** | Dome: `scrub`, `scaleY 0 → 1`, `sine.out`, section `top bottom` → `top 40%`; logo swaps to green. Blade: at `top 55%`, once, 1.1 s `--ease-inout`, 9vw wide, full section height. Portrait clip follows the blade, `scale 1.08 → 1`. Name `lineRise` from +.3 s |
| **Technique** | Band dome inverted + chevron wipe. `lineRise` is **NEW HELPER** `lineRise(el, { rotate = 6, stagger = .1, start = 'top 82%', duration = 1.1 } = {})` on GSAP SplitText (`type: 'lines', mask: 'lines'`, `autoSplit`). It re-splits on resize. Used by every heading |
| **Better than** | LeftClick has no motion at all |
| **Phone** | Full-width portrait, max 560 px (source limit, R5), same pass via `playInView(section, scene, { threshold: .5, replay: false })`. Name 15vw |
| **Reduced motion** | Paper section, portrait and name in place |
| **Cost** | .4 KB + SplitText 3.5 KB shared. Portrait ≤ 60/90 KB. No LCP risk |

### 4.11 Three-armed galaxy (Tier B)
| | |
|---|---|
| **Where** | `galaxy`. Our own revolving galaxy behind the closing call: three arms swept like chevrons, ember core, mint dust. A 120° turn loops forever |
| **Trigger, timing** | Plays in view. Slides in with the section: text `y −50 % → 0`, video `y −45 % → 0`, scrub (Exo's values), desktop only |
| **Technique** | Pre-rendered video, `videoInView(v)`. Square box 69vw, `object-fit: contain`, bleeding right. Radial vignette `transparent 36 %`, `#000 74 %` |
| **Better than** | Exo: 1200×500 of someone else's moon. Ours draws the mark's own three |
| **Phone** | Same film, **square box at 130vw**, centred and bleeding both sides, text below. The old 1200×500 spec would be 390×162 at 100vw: tiny, and a direct W-6 miss. Square replaces it |
| **Reduced motion, Save-Data** | Poster |
| **Cost** | .2 KB JS. Phone 720² ≤ 500 KB, desktop 1000² ≤ 1.2 MB, posters ≤ 20/40 KB, `preload="none"`. Test render came in at 307 and 895 KB |

### 4.12 Matrix footer
| | |
|---|---|
| **Where** | `footer-matrix`. As the page lifts like a curtain, the logo sits underneath as a field of glyphs that shimmer. Flick them with the pointer, click and they burst, then you are on Contact |
| **Trigger, timing** | Canvas lives only while in view. Rest wobble .22 cell, glyph re-roll every 1.8 s. Hover: radius 6 cells, strength `.4 × min(speed, 300)`. Click: radius 24, strength 200, route at **450 ms** (Schbang 600), so burst + View Transition stay under 1 s. Keyboard and modified clicks skip the burst |
| **Technique** | **NEW HELPER** `glyphMatrix(link, { src, charset = '01<>/{}+=*.:AI', cols = 120, cap = 6000 } = {})`: reads the real SVG, samples 3×3 per cell, spring 55 / damping 9, `Float32Array`, one glyph atlas with `drawImage`, DPR cap 2. Alpha tiers .92/.62/.40/.22. Top tier tinted mint. IntersectionObserver + `document.hidden` gate. `<a href>` stays the real link. Lazy chunk at 800 px before view. Curtain: CSS sticky, ember hairline, footer ≤ 100svh. Cursor shows `Contact us` |
| **Better than** | Schbang: raster PNG, 4×5 px cells on phones that read as texture, nothing happens on touch until a tap |
| **Phone** | The wordmark alone is 7.8:1, so a 46 px strip at 390: too thin. Use the **stacked lockup source**: mark at 62vw over word at 92vw, 64 cols, 6×7.5 px cells, 2×2 sampling, cap 2500, DPR 1.5. **One auto-sweep on entry**, ghost pointer left to right in 1.1 s. **Soft ripple every 4 s**, radius 8, strength 30. Drag ripples with `touch-action: pan-y`. Tap bursts then routes. Rest wobble off between ripples, so idle costs about nothing. Visible `Contact us` button below |
| **Reduced motion** | One static frame, no rAF, plain link |
| **Cost** | 3.5 KB JS lazy, 0 requests beyond the logo SVG. Peak 6000 / 2500 particles. No LCP risk |

### 4.13 Three to send (contact page)
| | |
|---|---|
| **Where** | `three-to-send`. Three questions, one at a time. Each answer fills one chevron of the real mark at left. The third opens WhatsApp |
| **Trigger, timing** | On valid answer: chevron fill .6 s `--ease-inout`. Question out `x −40`, next in `x 40 → 0`, .6 s `--ease-out`. Final tap: third chevron fills while WhatsApp opens |
| **Technique** | Native `<form>`, works with no JS as one long form. `crossfade()` helper for the swap; CSS `clip-path` fill. `wa.me` link opened **inside the tap handler**, with no timeout, or iOS and in-app browsers block it. Mark white on black, per §2.2 |
| **Arrival** | Matrix click → cross-document View Transition: `::view-transition-new(root)` chevron clip left to right, 380 ms `--ease-inout`; old root held still. Replaces the fade in `base.css`. Firefox gets a normal load |
| **Phone** | Same, one question per screen, mark 22vw top left, button thumb-reach above the keyboard (`interactive-widget=resizes-content`). Tap chips `scale .97` |
| **Reduced motion** | All three visible as one form, mark filled as answered, no transition |
| **Cost** | 1 KB JS. Hero is F3 ≤ 150/400 KB, the contact LCP, preloaded; no preloader on this page |

### 4.14 Media to produce

**Video hero: no.** LCP stays a still. Rules: Nano Banana Pro for all stills and any upscale, never Seedream or SeedEdit. Nothing from another brand. Every encode H.264, `yuv420p`, `+faststart`, bt709 tags, no audio. Shared ending for stills as in §2.3.

| Asset | Spec | Tool | Prompt or recipe |
|---|---|---|---|
| **F1** before dawn | 9:16 master, then 16:9 outpaint. 828w ≤ 150 KB, 2400w ≤ 400 KB | Nano Banana Pro, mark attached | §2.3 direction 1 prompt, unchanged |
| **F2** first light | Same camera, ≤ 150/400 KB | Same; fallback `relight_image` on F1 | §2.3 F2 |
| **F3** sunrise | Same. **Amended** | Same | §2.3 F3, plus: *"The still water in the lower third now mirrors the sunrise as one luminous sheet of pale orange and rose, far brighter than the sky above the hills; no dark areas in the lower third."* |
| **Fog overlay** (optional, skip unless F1 looks dead) | 960×540, 6–8 s, start = end, ≤ 500 KB; `mix-blend-mode: screen` over F1, **desktop only**, after `load`, pauses at stroke 1. Poster = F1 itself. rAF fade seam .5 s fades the overlay only, so the blink never shows. Off on reduced motion or Save-Data. Phones: CSS fog layer, 200vw radial `translateX` 22 s linear, opacity .35 | Kling | *"Soft white sea fog drifting slowly left to right on a pure black background. Locked camera, no zoom, no pan. Only the fog moves. Seamless loop, end frame matches start frame. No objects, no horizon, no text."* |
| **P1 Automate** | 4:5, keep the subject inside a centred 1:1, left third dark. 1000w ≤ 110 KB, 720w ≤ 60 KB. All P stills | Nano Banana Pro | *A relay of dark glass cubes passing along a line of slender black steel arms, each arm handing the next cube onward, receding right into darkness, one cube mid-transfer catching an ember-orange rim light, faint mint fill from the left, black set, floor reflection.* + shared ending |
| **P2 Converse** | Same | Same | *Translucent smoked-glass speech forms suspended in black space along one thin glowing thread, each form a rounded slab, nearest one lit from within by soft ember light, others falling away into mint-tinted shadow, shallow depth of field.* + shared ending |
| **P3 Build** | Same | Same | *A minimal storefront facade being assembled in mid-air from floating dark glass blocks, half complete, blocks sliding into place with thin gaps of ember light between them, black studio, mint fill on the left edges, one-point perspective.* + shared ending |
| **P4 Grow** | Same | Same | *Fine strands of ember light rising through a tall dark glass prism, fanning upward and brightening toward the top, black set, faint mint reflection on the prism's left face, no chart, no axes.* + shared ending |
| **P5 Create** | Same | Same | *Long rows of blank dark glass frames multiplying into the distance in a black hall, one nearest frame glowing with soft ember light from behind, mint edge light on the others, perfect repetition, deep perspective.* + shared ending |
| **Reel** | 12 s loop, 8 shots at 1.5 s. Three masters: 1280×720 ≤ 2 MB, 720×1280 ≤ 1.2 MB (framed for 9:16 from the source stills, not a crop), 1920×1080 ≤ 6 MB for the dialog. Posters ≤ 40/80 KB. Label "Spec work". Hard cuts on black; `seam: .5` | Kling per shot from F1–F3, P1–P5, cut in ffmpeg. No faces | Per shot: *"Very slow forward dolly. The subject stays still and only light and atmosphere move. No morphing, no new objects, no text."* |
| **Galaxy** | 15 s seamless, square. 1000² ≤ 1.2 MB, 720² ≤ 500 KB, poster from frame 0. **Replaces the 1200×500 row in §7** | **Rendered from code.** No AI, no three.js needed | Recipe below |
| **Rohit cut-out** | Per §7. Max 560 px wide, ≤ 60/90 KB. Crop the scan-lines. Rohit approves | Background removal; Nano Banana Pro only if upscaled | No generated face |

**Galaxy recipe: render from code, not generated video, not live three.js.**
| Option | Verdict |
|---|---|
| **Code render to mp4 (pick)** | Exact loop, our geometry, tunable, free. Test passed under budget (§3) |
| AI generated video | Cannot guarantee a 120° period; start = end frame interpolation warps particles; arms would not be ours |
| Live three.js | About 150 KB gz of JS and a GPU loop for a section the visitor passes once. Adds nothing the video lacks. Phase-2 upsell only |

Method: small Node script writes raw RGB frames into `ffmpeg`. 9,000 particles per arm, each with two twins at ±120°, so the set maps onto itself after a 120° rigid turn: that is the seam. Radius `.06 + .9 u^.75`, log-spiral wind, spread growing with radius. Bilinear additive splat. Tilt **50°**, not the test's 62°, so the disc fills the square. Ember core, pale mid, mint outer dust at `#B7E2C7`, soft Gaussian core glow. 24 fps, 360 frames, frame 360 = frame 0. `x264 -preset veryslow -crf 26–30`, background exactly black. Second spin layer for depth: bright core sparks turn 240° in the same 15 s, which still loops.

### 4.15 Phone parity and visibility

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 1 | The Fill | Readiness fill, panels part | Same, ≤ 2.4 s, mark 30vw | Yes | 1.2 KB |
| 2 | Three Steps | Scrub 300svh, polygon + blades, Lenis | Scrub 200svh, native scroll, depth 50 %, 27vw title | Yes | 1.8 KB + 450 KB |
| 3 | Cursor | Frosted label disc | `Scroll` chip, always-visible pills, press `.97` | Same labels, different form | ~.2 KB |
| 4 | Sunrise band | `scaleY` scrub, 62svh | Same, 46svh | Yes | .2 KB |
| 5 | Beat by beat | Scrub, ghost chevron | Same timeline, 40 % travel | Yes | .6 KB |
| 6 | The Swap | Sticky word + stage, triggered | Sticky stacked cards, `playInView` per stage | Yes, per card | 1 KB + 300 KB |
| 7 | Spine | Centre rail, alternating | Left rail, same fill and reversal | Yes | .4 KB |
| 8 | Made with AI | Scale .25 → 1, converge | Scale .6 → 1, vertical encode, split outward | Yes | .7 KB + 1.24 MB |
| 9 | The Stack | Sticky stack, flows draw | Same, vertical flows, 10 px offsets | Yes | .5 KB |
| 10 | Rohit rises | Scrub dome, triggered blade | Same via `playInView`, once | Yes | .4 KB + 60 KB |
| 11 | Galaxy | 69vw square, scrub entry | 130vw square, plays in view | Yes | .2 KB + 520 KB |
| 12 | Matrix footer | Hover flick, click burst, cursor pill | Stacked source, auto-sweep, ripple, drag, tap burst, button | Yes | 3.5 KB, cap 2500 |
| 13 | Three to send | Step form, chevron fill | Same, one per screen | Yes | 1 KB |

**W-6 area gate.** Peak `pixels` per section from `motion-parity.js`. Old build: 1.7 % (services), 3.3 % (three-lanes).
| Section | Desktop ≥ | Phone ≥ |
|---|---:|---:|
| `hero-steps` | 60 % | 60 % |
| `band` | 35 % | 35 % |
| `reel` | 40 % | 40 % |
| `cases` | 30 % | 30 % |
| `founder` | 25 % | 25 % |
| `pillars` | 20 % | 25 % |
| `statement`, `process` | 10 % | 10 % |

### 4.16 Performance budget

| Measure | Budget | Plan |
|---|---|---|
| GSAP + ScrollTrigger | Fixed | 46.1 KB gz (measured from `dist`) |
| Animation JS, home | ≤ 25 KB gz | ~15.6 (moments 11.3, SplitText 3.5, shared .8) |
| Animation JS, contact | ≤ 25 KB gz | ~9.6 |
| Lenis | Desktop only | 4.8 KB gz, dynamic import |
| First-view phone weight | ≤ 350 KB | HTML + CSS ≤ 40, JS ≤ 62, fonts 64, F1 ≤ 150 = ~316 KB |
| Hero media | Still only | ≤ 150/400 KB F1; F2 + F3 after load |
| Whole page, phone, fully scrolled | ≤ 3 MB | ~2.6 MB media, lazy |
| Whole page, desktop, fully scrolled | ≤ 6 MB | ~5.2 MB media (Exo ~40 MB video) |
| Fonts | Self-hosted, preloaded, ≤ 2 families | Clash Semibold 16.6 KB + Schibsted latin 46.9 KB preloaded. Others `swap` |
| LCP in server-rendered HTML | Yes | F1 `<img>` + H1 in `index.html`, F3 in `contact/index.html` |
| Phone smoothness | ≤ 10 % frames over 50 ms | Probe 0 % on the hero wipe; rest gated by tool |
| CLS | ≤ .1 | Sticky runways and band heights set in CSS |

**Changes the build must make to its copy of `lib/motion.js`**
| Change | Why | Saves |
|---|---|---|
| Delete the static `Flip` import and `flipReflow` | Unused here | 9.6 KB gz |
| Dynamic `import('lenis')` inside `initLenis` | Phones never run it | 4.8 KB gz on phones |
| `initLenis(opts = {})`, passing `lerp: .08, anchors: true` | Starter hardcodes `duration: 1.15`, which is not §3 | Feel |

**Budget conflict:** `--mono` adds a third family; the limit is two. Plan: do not load Martian Mono, let the token fall back to `ui-monospace`. The matrix atlas uses the same stack. If the art director wants it back, it needs an exception: subset ≤ 12 KB, no preload.

**Supporting motion, all quiet.** Chapter meter: real mark, one chevron per chapter via ScrollTrigger, `clip-path` .6 s. Header: `hideOnScroll`. Reveals: `initReveals`. FAQ: native `<details>`. Read-more: chevron rotates, `ScrollTrigger.refresh()` after open. Sticky CTA: slide 240 ms. Scheme swap: `lib/scheme.js`.

**Phase-2 upsell, not in this build:** a live WebGL hero with real fog and a commissioned 3D monument.

## 5. Pages

Page routes are in `../client.json`. Home carries About as sections; a separate About page adds nothing, because Rohit, the story and the proof already live on the one long page the owner asked for. Copy below is draft and provisional (`missing.md` M4); `Book a free audit` opens WhatsApp prefilled until a booking link exists (`missing.md` H1). Proven patterns are reused by structure only (`library/patterns/SECTIONS.md`).

### Home
| # | Section (slug) | Content (source) | Layout | Motion |
|---|---|---|---|---|
| 0 | `preloader` | Real mark | Black cover, centred mark | §4.1 |
| 1 | `header` | Wordmark, Menu: Services · Process · Work · Team · FAQ · Contact; `Book a free audit` (old COPY-r2 row 1, nav file is empty) | Floating, logo left, CTA right; logo swaps on paper | `hideOnScroll` |
| 2 | `hero-steps` | Kicker "AI services agency for D2C brands" (`brand.json`). H1 `Your brand, today.` / `next.` / `ahead.` Sub line + `Book a free audit`. F1–F3 stills | Full-bleed image, title three lines low left, 17vw; kicker top left, CTA low right. Reuse KK `hero-eclipse` runway logic | §4.2, §4.3 |
| 3 | `hero-steps` white end | "Find out where AI fits your brand." + "Free AI growth audit. 30 minutes on your store, ads and workflows. You leave with an action plan." (`policies.md`, `offer.md`) + CTA | White screen, black type at 8vw, left aligned, logo turns green. This is the light moment the band needs | Line rise after stroke 3 |
| 4 | `band` | No text | Full width, 500 px (340 on phone), overlaps into black | §4.4 |
| 5 | `statement` | » Today. 1 "You have seen what AI can do." 2 "Your team still does orders, support and reporting by hand." 3 "We help early-stage brands grow with AI services." 4 "Rohit Khatri, Senior PM at Microsoft (Xbox), and a team from a ₹200 Cr+ D2C brand." Payoff "Take manual work off your team." (`story.md`, `offer.md`, `missing.md` resolved) | Centred column, Clash 40–56 px, sticky 100vh | §4.5, Morningside timing cut to 320vh |
| 6 | `pillars` | »» Next. Automate · Converse · Build · Grow · Create: word, one line, core services, "also" text (`offer.md`). "Price on request." New P1–P5 stills | Word left at 11vw; chevron-clipped stage right, 45 % width. Five blocks × 90vh | §4.6 |
| 7 | `process` | Brand audit → Scope of work → Demo build → Book a demo. Lines: "Free 30-minute call. You leave with an action plan." / "We agree what gets built first." / "We build a working demo." / "See it working, then decide." Node 4 CTA | Centre rail, alternating cards ±40 px, numbers in mono. Call them **stages**, never steps | §4.7, Wallaroo structure, reversible |
| 8 | `reel` | Words "Made" / "with AI". Label: "Spec work. Every frame made by us with AI tools." (`portfolio-projects.ts.txt` lab stamp SPEC WORK) | 200vh sticky, full bleed at end. Dialog on click | §4.8 |
| 9 | `cases` | »»» Ahead. H2 "Already running." Four LIVE systems, in the card spec below | Sticky plates, 80vh | §4.9 |
| 10 | `founder` | "On your call" · **Rohit Khatri** · "Three-time founder." · "Senior PM at Microsoft (Xbox)." · "Ships products. Helps brands grow." (`owner-brief-2026-10-31.md` row 8, no number attached) Then "Sarthak. Team from a ₹200 Cr+ D2C brand." Instagram link only once supplied (R2). `source/assets/owner/rohit.jpg` cut out on white | White, 12-col: portrait 5, text 7; name at 9vw overlapping the portrait. One founder, not LeftClick's 3-up | §4.10; type and layout scale from LeftClick, motion ours |
| 11 | `faq` | "Questions founders ask first": 7 Q&As verbatim from `old-build/COPY-r2.md` FAQ table, with the `new-agency` placeholder removed (below) | Black, `<details>`, in initial HTML. Reuse Underneat `collection-faq` | Native accordion |
| 12 | `galaxy` | "Bring your store. Leave with a plan." + audit line + CTA + "Prefer email? tech@theaipreneurs.com" + privacy line | Text left, video right, bleeding off, Exo vignette trick | §4.11 |
| 13 | `read-more` | SEO block, spec below | Narrow column, black | Chevron rotates on open |
| 14 | `footer-matrix` | Giant matrix logo → `/contact/`. WhatsApp / phone +91 96677 52043 · tech@theaipreneurs.com · Gurugram, India · legal | Curtain footer with an ember hairline edge (Schbang) | §4.12 |
| 15 | `sticky-cta` | `Book a free audit` + chapter meter | Phone only, bottom bar from first scroll; steps aside when another CTA is on screen | Slide |

**Fixed extras:** chapter meter (real mark, bottom left on desktop, inside `sticky-cta` on phone). One H1, headings in order (fixes the audit's h3-before-h2 note).

**News-style floating images: cut.** No press, awards or mentions exist (`source/content/proof.md`), and a fan of non-news images would imply coverage. Revisit when one real mention exists.

**Pillars decision: Leo9 swap, not Codilar stack.** Reasons: (1) W-2 and W-7 ask for one visual per pillar and no five identical blocks, and a stage does that; (2) cases must use the Codilar stack, so a second stack right after would repeat the gesture; (3) five full-screen pinned cards cost 5 × 100vh before any proof; (4) the stage carries the chevron concept. The owner's "next pops up, the one above shrinks" still appears on phone pillars and on cases everywhere.

**Case card spec: finished without results.** Full plate, no dashed tags, no empty slots. W-1 is solved by showing the system, not a score. Every line comes from `source/docs/portfolio-projects.ts.txt`.
| Plate | Eyebrow (safe fallback → with approval) | Title (exact) | Flow plate (animated) | Honest line |
|---|---|---|---|---|
| 1 | "Support operations · a D2C brand" | A support operation built around the ticket | Support ticket → Draft order → Payment → Warehouse → Back to the ticket | "Paused once for a warehouse-sync failure; live again." |
| 2 | "Analytics · a D2C brand" | Checking attribution against the underlying orders | Store + web analytics + ad platform + checkout → one warehouse → reconciliation tests | Problem line, no result |
| 3 | "Amazon ads" | Amazon ads recommendations with human approval | Possible ad actions → ranked by money at stake → a person approves | "A person approves every recommendation." |
| 4 | "Shopify store" → AiPreneurs School + link | Shopify store with its own section system | Section design system → Collection pages → Product page → Cart → Motion layer, beside a real capture of the live site | "View" opens the live site once approved |

Each plate: `LIVE` status pill in mono, giant title at 5vw, flow drawn in ember on a dark plate, then two short columns **The problem** / **What was built** (`problem`, `built` fields, rewritten as "we"). No metric, no quote, no logo. Converse and Create get no card: their projects are not LIVE (`proof.md`). The carousel engine lab item waits for the owner.

**Read-more block (`read-more`).** Pattern from Noir & Blanco, not its link farm or its 4 px clip. Native `<details>`, full text in the initial HTML (prerender it: client-rendered sections would hide it). Teaser always visible. About 300 words. **At most 7 links, all real.** No keyword lists, no city lists, no hidden text.

Visible: H2 **AI services for D2C brands, from Gurugram, India.** + "The AiPreneurs is an AI services agency for D2C brands, based in Gurugram, India. We help early-stage and growing brands automate manual work, answer shoppers on WhatsApp, chat and phone, build Shopify stores, grow through paid, owned and AI search, and produce AI content and video ads." Then `Read more`.

Inside (draft, every line traces to `offer.md`, `audience.md`, `policies.md`):
- **H3 AI automation for ecommerce.** "We take the manual work out of orders, support and reporting with workflow automation, custom workflow builds and helpdesk flows, with a person in the loop."
- **H3 WhatsApp automation, chatbots and AI calling agents.** "We set up WhatsApp automation, shopping assistants and AI calling agents that answer shoppers, with a human handoff when one is needed."
- **H3 Shopify and website development.** "We build stores and sites around how people buy. App development is available on request."
- **H3 Growth, SEO and AI-search visibility.** "Analytics and attribution, email and SMS flows, SEO and visibility in AI search (GEO and AEO), and performance marketing, checked against real orders. We never promise a ROAS or revenue number."
- **H3 AI content production and video ads.** "AI content and AI video ads, at the volume ads now need."
- **H3 Who we work with.** "Indian D2C brands first, from early stage to growing, plus service businesses and brands in the UAE, the US and the UK that want an India-based team."
- **H3 How the free AI growth audit works.** "A free 30-minute call on your store, ads and workflows. You leave with an action plan of what to fix or automate first. Pricing for every service is on request."

Links: Services · Process · Work · FAQ (anchors) · Contact · WhatsApp · email. Add a service page link only when that page exists (`old-build/seo-aeo-geo-plan.md` phase 1; no city pages until they pass gate 1c).

**Head and schema.** `<title>The AiPreneurs | AI Services Agency for D2C Brands, India</title>`. JSON-LD `@graph`, built at compile time from the same data as the page:
| Type | Fields | Never |
|---|---|---|
| `Organization` | `@id`, name, url (domain pending M7), logo, email, telephone, `address` (locality Gurugram, country IN only), `sameAs` once M8 exists, `areaServed` | Founder claims beyond the verified line; no `LocalBusiness`; no fake street |
| `Service` × 5 | `serviceType`, description, `provider` → Organization `@id`, `areaServed` India, UAE, US, UK | `offers`, prices |
| `FAQPage` | Same text as the visible FAQ, word for word | `AggregateRating`, `Review`; any Q not on the page |

FAQ rich results ended May 2026 (`seo-aeo-geo-plan.md` S5); keep the markup for AEO, it is harmless. Allow Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot in `robots.txt`. `llms.txt` optional, no ranking value. Staging stays noindex.

### Contact (`/contact/`)
| # | Section | Content (source) | Layout | Motion |
|---|---|---|---|---|
| 1 | `header` | Same | Same | Same |
| 2 | `contact-hero` | H1 "Contact us" at 17vw, F3 sunrise still behind (`brand.json`) | Full-bleed, title low left | Arrives through a chevron View Transition from the matrix click |
| 3 | `three-to-send` | 1 "Brand or website" 2 "What takes the most manual time today?" with chips Automate · Converse · Build · Grow · Create · Not sure 3 "Your name" (`old-build/COPY-r2.md` Forms). Button `Book a free audit`, privacy line | One question at a time, big type, mark at left fills | §4.13. Opens WhatsApp prefilled; `formEndpoint` is null, no fake submit |
| 4 | `direct` | WhatsApp / phone, email, Gurugram, India | Four-line list at 5vw, tap to act | Line rise |
| 5 | `footer-matrix` | Same, link goes to WhatsApp here | Same | Same |

## 6. Facts and gaps

**Owner decisions for this gate**
| # | Decision | Recommendation | Other options |
|---|---|---|---|
| 1 | Colour + hero image | Ember (§2.1) with The Monument (§2.3) | Current or Ultraviolet; Fog Line or Clean Hall |
| 2 | H1 | `Your brand, today. / next. / ahead.` as the giant title, because three-line 17vw type needs short words and the word swap is the signature. Old H1 "Find out where AI fits your brand." stays as the white-moment line, so it is not lost | Old H1 as the giant title: 34 characters, 5 lines on a phone, no word swap, and the hero loses its payoff |
| 3 | Case naming | Approve Green Soul and AiPreneurs School by name, or keep the fallback eyebrows | Answers H4, R4, X5 below |

**Placeholder rule for this build.** W-1 killed the last build, so proof areas never show a tag: use the safe fallback or leave the item out, and list it here. Visible `[needs client input]` stays only in the footer legal row and the reply-time line.

**Verified, usable**
| Fact | Source |
|---|---|
| Rohit Khatri, "Senior PM at Microsoft (Xbox)", exact wording; "Three-time founder", no other numbers | `content/proof.md`, `missing.md` R1 |
| "Team from a ₹200 Cr+ D2C brand", brand unnamed, no logos | `content/story.md` |
| Free 30-min call / free AI growth audit, leave with an action plan | `content/policies.md`, `missing.md` resolved |
| "Take manual work off your team" | `missing.md` resolved |
| Five pillars, services, price on request | `content/offer.md` |
| +91 96677 52043, tech@theaipreneurs.com, Gurugram, India | `brand.json` |
| Rohit is on the call | `old-build/COPY-r2.md` C25 |
| LIVE portfolio projects may be shown as the agency's work | `owner-brief-2026-10-28.md` decision table |

**Banned on the site**
- Any number, result, rating, review, quote, logo or award that is not in the table above. No ROAS or % promise, no "guaranteed", no fake urgency.
- "Replace your team", "manpower reduction". Always show the human step.
- The removed Rohit bio (2 startups, 1 exit, 10+ brands, VP). Any stat about Rohit. "Currently" is not added to his line.
- Time or speed claims: "fast", "faster", "in days". "Ahead" is a direction, nothing more. School taglines, School voice, "launch faster".
- Any client name, pending H4 and X5. Green Soul stays off the page until the owner confirms it does not disclose the unnamed brand.
- PILOT, PARTLY LIVE, IN BUILD, PROTOTYPE or CONCEPT work shown as a case.
- Any generated face, or any fake UI claiming real results. Illustrative UI carries "Illustration".

**Client questions** (from `source/missing.md`)
| # | Question | If unanswered |
|---|---|---|
| H4, R4, X5 | May we name Green Soul and AiPreneurs School on the cases? | Fallback eyebrows, no link on plate 4 |
| New | Is the demo build free, and who sees it? Does "Book a demo" mean the same as "Book a free audit"? | Button stays `Book a free audit`, stage 4 line stays generic |
| R5, S2 | High-res Rohit original on any plain background (ours is 640 px with scan-lines at the bottom edge; crop them). Sarthak's surname, photo and OK | Cut out the 640 px file, max 560 px wide; text-only Sarthak line |
| R2, R3 | Rohit's Instagram, team names | Omitted |
| C19–C21 | Confirm "A person approves what matters", "Will this replace my team? No", and "even if the answer is 'not yet'" | FAQ falls back to `policies.md` wording |
| S1 | Sample or redacted action plan | Omitted |
| S3, M5 | Privacy page, legal name, GSTIN | Footer placeholder |
| S5 | May we say "sister agency"? | Line omitted |
| S6, M2, M3, M8 | Reply time, cancellation wording, socials | Reply-time placeholder; others omitted |
| M7, H1 | Domain (theaipreneurs.com redirects to the School), booking link | Staging; WhatsApp |

## 7. Tech

Vite with vanilla JS from `engine/starter/`. Sections in `preview/src/sections/<name>/` as `section.js` + `section.css`. Platform is open (M7), so the header comment says `Port: static` instead of a Shopify file.

**Prerender rule:** H1, sub, LCP image, FAQ, `read-more`, JSON-LD and footer contact go in the initial HTML. The old RECIPES note says client-rendered sections cost LCP; here they would also lose the SEO block.

**Assets to generate** (all by us; old `chapter-g*` stills are green Three Lanes art, so replace them)
| Asset | Spec | Tool |
|---|---|---|
| F1–F3 hero stills | §2.3 | Nano Banana Pro |
| P1 Automate: glass relay of objects passing hand to hand between machines · P2 Converse: suspended glass speech forms along one lit thread · P3 Build: storefront being assembled from dark glass blocks · P4 Grow: strands of light rising through a dark prism · P5 Create: rows of blank glass frames multiplying | Same photographic language as hero, black set, ember rim light, mint fill, no text or numbers, 4:5 crop | Nano Banana Pro |
| Reel | 12 s muted loop from F1–F3 and P1–P5, H.264 ≤ 2 MB, poster, labelled spec work | Kling |
| Galaxy | Pre-rendered from code, 3-fold particle spiral, 120° seamless loop, 12–15 s, 1200×500, H.264 ≤ 1.2 MB, black background, poster | Script, no AI needed |
| Rohit cut-out | White background; upscale only with Nano Banana Pro; Rohit approves the result | Background removal |
| School site capture | Own sister-brand site, for plate 4 only after approval | `engine/tools/ref-capture.js` |

**Targets**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95. CLS ≤ 0.1. Keep the old build's 98 as the thing to protect.
- No horizontal overflow at 390 px. Works in Safari, Chrome, Firefox, and the Instagram in-app browser.
- `motion-parity.js` PASS on home and contact.
