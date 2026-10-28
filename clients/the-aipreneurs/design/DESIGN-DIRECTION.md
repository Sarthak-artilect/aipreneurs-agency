# The AiPreneurs — Design Direction: **Hand → Flow**

> Status: draft, 2026-10-28. Every agent building this site reads this file first. It is locked once the owner approves it.
> Facts come only from `../source/`. Conversion plan: `../strategy/CONVERSION-PLAN.md` (cited as CP§). Copy: `COPY.md` (written by `dev-copywriter`; this file sets section intents, never words). Research: `../research/ai-services-agency-references.md` (patterns cited as R#, reference cards as Ref#) and `/research/service-fit.md` (SF§).
> Owner instructions applied (Sarthak, 2026-10-28): one landing page · hero = free AI growth audit · 5 pillars · team credentials only · TAPS kit + ONE agency accent · Clash Display + Schibsted Grotesk · all imagery generated · phones first.

---

## 1. Concept

**Hand → Flow.** The page is built on one binary the owner already uses: work done **by hand** versus work that **flows**. The visitor arrives in the *Hand* world: tangled, jittery, hand-drawn strands of manual work on near-black. As they scroll, three of those strands (the three things the audit reviews: **store · ads · workflows**) are combed through the brand's own **»» triple chevron** and come out the other side as one luminous green line that ends in the visitor's **action plan**. That line becomes the page's spine. It runs down through every section, and wherever a decision matters it passes a **marigold node**: the person in the loop. Green is the machine. Marigold is the human. The CTA is marigold, because booking the call means talking to a human.

**Why it fits this brand, from evidence.**
- **The owner's own motive is the binary.** "if someone has any requirement for any workflow build-up which can reduce their manual [work] we can help them also. That is the main motive." (`source/content/story.md`, owner's first message). The owner's copy rule makes it the page's verb: "take manual work off your team", never "manpower reduction" (`BRIEF.md` Decisions 2026-10-28; CP§10).
- **The offer already has three inputs and one output.** "The free 30-min call reviews their store, ads and workflows; they leave with an action plan" (`BRIEF.md` A4; `source/content/offer.md`). Three strands in, one line out.
- **The logo already has three chevrons.** The mark is the "»» triple right-chevron (forward motion)" (`source/brand.json` identity.logo; `source/docs/parent-brand-taps.md` Logo). Three chevrons comb three strands. The transformation is drawn *with* the real logo geometry (`source/assets/web/brand/logo-3.svg`, its three polygons) and is never a redraw.
- **The kit already contains the "Flow" world.** `brand-gradient-bg-02.webp` is black at the top with a green glow rising from the bottom (sampled peak `#67DF9F`, mid `#399564`). The hero's end state *is* this gradient, so the transformation lands on pure brand.
- **The top objection is answered by the shape.** "Will AI really work for our business?" (`source/content/audience.md`, BRIEF B3). The comb shows *what gets looked at* and *what you leave with*, not a promise. The honest line "you leave with a plan, even if the answer is 'not yet'" (SF§3; research wording, which the copywriter rewrites) sits at the end of the comb.
- **The human gate is a rule, not decoration.** "always show the human-in-the-loop step" (`source/content/voice.md`, from SF§3). The marigold node makes that rule visible everywhere.
- **The services are verbs.** Automate · Converse · Build · Grow · Create (`source/content/offer.md`). Each pillar chapter repeats the binary in miniature: the job by hand → the job as a flow.
- **Imagery** is `generate` (BRIEF E3). No photos exist (`intake/photos/` is empty), so the concept is drawn in code (SVG strands, the real logo, kit gradients) and topped up with generated stills and loops (shot list, §6). Faces are never generated.

**Where the "ahead of the market" feel comes from** (research synthesis, `ai-services-agency-references.md`):
| R# | Pattern | How it shows up here |
|---|---|---|
| R1 | Agent loop with an approval gate (Ref1 Heron) | The marigold node on the spine; §5 row 9 "The Gate" lets the visitor approve a step |
| R2 | Dark canvas + one luminous field | Kit gradient 02 as the Flow world; SVG strands instead of WebGL (Indian 4G) |
| R3 | Numbered chapters (Ref5 Razorpay, Ref7 Shape) | Pillars as chapters 01–05 with a sticky "01 / 05" counter |
| R4 | Jobs named like products (Ref5) | Each chapter's "also" items set as small named job tags |
| R6 | Tap to make the AI act (drag becomes tap on phones) | Per-chapter **Hand ⇄ Flow** tap toggle |
| R8 | Motion toggle | "Motion off" switch in the footer; honours `prefers-reduced-motion` |
| R10 | One accent on near-black | Marigold `#FFB224` is the only non-kit colour |
| R11 | Process strip (Ref2 LeftClick, Ref4 Neutomni) | How it works on the spine: Message → Call → Plan |
| Avoided | R9 preloaders, R13 logo/stat walls, R16 desktop-only, Ref1's illustrative numbers | Headline in the HTML at first paint; no numbers anywhere in visuals |

Library technique sources (method only):
- `library/references/motionsites/techniques.md`:
  - #1 + #2: locked-camera loop with an rAF fade seam (chapter visuals).
  - #3: liquid glass, for the nav pill and sticky bar only.
  - #6: giant wordmark, used for the kinetic chapter verbs.
  - #11: particle band, used for the final CTA gather.
- `library/references/recent-design`: Shopify Editions Spring '26 (dark + green particle field reads "tech, premium").
- `library/references/motion-dev`: the verdict (GSAP + ScrollTrigger, CSS scroll-driven for simple reveals).
- `library/references/v0` is empty, so nothing is cited from it.

**How the concept serves the primary action.** The offer is readable before any motion. At 390 px the first screen is header → eyebrow (the audit's name) → headline → sub → full-width marigold **Book a free call** → micro-line → credential line, all server-rendered HTML (CP§7). The strands live *behind and below* the text and never cover it. The first thing that moves is the strand bundle at the bottom edge of the screen, which pulls the thumb down into the comb. The comb ends on the action-plan card with the CTA repeated right under it, so the signature moment *ends at the ask*. The CTA is the only marigold object in a green-and-black world, so the eye finds it on every screen.

### Three concepts considered

| | **A. Hand → Flow** (recommended) | B. Three Lanes | C. Control Room |
|---|---|---|---|
| Premise | Manual work vs flowing work: three strands are combed through »» into one line, which leads to your plan | The audit as a scan: the three chevrons split into three lanes (Store / Ads / Workflows) that scan and converge into a plan card | The agency as an operations console: terminal type, live-feeling logs, status lights, an agent that "runs your back office" |
| Evidence | Owner's motive + copy rule (`story.md`, BRIEF Decisions); offer shape (A4); »» mark; kit gradient 02; voice rule (human in the loop) | Offer shape (A4); »» = three; R12 technical visuals | Tone "technical" (D3); R12 Cerebrium/Heron consoles |
| Signature hero moment | Scrolling combs tangled white strands through the real »» chevrons. They exit as one glowing line that writes the plan card, and the field becomes gradient 02 | The hero shows a phone-sized "audit console" with three scan bars sweeping and converging on a plan card | A boot sequence: logs type out, lights go green, the CTA "connects" |
| Path to CTA | The comb ends on the plan card + CTA; the spine carries the eye to each repeat | Plan card + CTA | CTA as a "connect" key |
| Palette | Black + kit gradients, mint lines, marigold for the human and the CTA | Black, mint scan lines, electric-violet scan accent | Graphite, terminal mint, amber warnings |
| Risk | The tangle can read as "mess" if over-drawn, so it needs restraint and a fast path | Reads as a SaaS dashboard; scan bars invite fake % and progress numbers (CP§10) | Logs and statuses imply capabilities and numbers we don't have; generic AI-SaaS look (a Heron/Cerebrium clone); cold for "premium/calm" |
| Verdict | **Pick.** It uses the owner's words, the offer and the logo at once, and the human node answers both top objections | **Rejected:** a scanner implies an automated audit, but the audit is a human call, and it drifts into numbers | **Rejected:** trend-driven, with no brief support beyond one tone word; impossible to fill honestly without invented logs or metrics |

---

## 2. Tokens

**Agency accent: Marigold `#FFB224`.** Reasons:
1. **Sibling, not twin.** The school owns green and mint. Research shows lime and teal would read as twins (R10, accent evidence). Marigold sits opposite green on the colour wheel, so the agency is clearly TAPS family (same mark, same gradients) but its own business.
2. **It means something in the concept.** Marigold = the human in the loop and the CTA (talking to people). It is never decoration.
3. **Distinct from the award set.** Heron `#F15534`, Fourmula `#FF6B02` and Oryzo `#FF8539` are red-oranges. Marigold is a warmer yellow-orange, so we don't read as a copy of any of them.
4. **India + global.** Marigold is a familiar Indian colour that still reads as a modern signal colour abroad.
5. **Contrast.** `#FFB224` on `#0A0B0A` = 10.9:1, and `#0A0B0A` text on a marigold button = 10.9:1 (passes 4.5:1 with room). It fails on white (1.8:1), so **marigold is never text on light surfaces**. On the Paper scheme the CTA stays a marigold fill with near-black text and a 1 px ink border.

Alternatives for the owner (decision 1):
- Electric violet `#8B7CFF`: 6.0:1 on black. It reads "AI", but Emotion `#9047FF` owns it.
- Ember `#FF7A3D`: 7.6:1. It is the closest to the orange award set.

```css
:root {
  /* ── Palette ─────────────────────────────────────────────── */
  /* TAPS kit (source/brand.json identity.colours; parent-brand-taps.md) */
  --taps-green:  #007049;  /* primary green: logo on light, Paper-scheme headings (6.15:1 on white). Fails as text on black (3.2:1): never body text on dark */
  --taps-mint:   #B7E2C7;  /* mint: lines, eyebrows, display accents on dark (13.8:1) */
  --taps-black:  #000000;
  --taps-white:  #FFFFFF;
  --glow:        #67DF9F;  /* sampled peak of brand-gradient-bg-02/03: the Flow line, spine, glow. Lines and large type only */
  /* Agency accent (stage 5, proposed) */
  --marigold:    #FFB224;  /* the human node + every primary CTA. Never text on light */
  /* Neutrals (derived, not brand colours) */
  --night:       #0A0B0A;  /* page base: kit black lifted 4 % so glows don't band */
  --night-2:     #0F1713;  /* raised surface: black tinted toward #007049 */
  --strand:      rgb(255 255 255 / .58); /* the "Hand" strands: kit white at 58 % */
  --mute-dark:   #9AA39D;  /* secondary text on night (7.6:1) */

  /* Starter surface map (preview/src/styles/tokens.css): Flow scheme = default */
  --bg: var(--night);
  --ink: #F4F6F3;
  --metal: var(--taps-mint);     /* signature accent for display type and rules */
  --haze: var(--night-2);
  --accent-line: var(--glow);    /* spine, chapter rules, needs-input tags */
  --focus: var(--marigold);
  --cta: var(--marigold);        /* new: primary CTA fill */
  --cta-ink: var(--night);       /* new: primary CTA label (10.9:1) */
  --human: var(--marigold);      /* new: approval nodes */

  /* ── Type ────────────────────────────────────────────────── */
  /* Brand kit ships these (BRIEF E2): self-host woff2 from intake/brand/fonts, preload the two used above the fold */
  --display: "Clash Display", "Schibsted Grotesk", system-ui, sans-serif; /* Medium 500 + Semibold 600 */
  --body:    "Schibsted Grotesk", system-ui, sans-serif;                  /* 400 / 500 / 700, latin + latin-ext */
  --mono:    "Geist Mono", ui-monospace, "SF Mono", monospace;           /* 400 only, below the fold: chapter counters, job tags, "01 / 05" */

  /* ── Motion ──────────────────────────────────────────────── */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --ease-comb: cubic-bezier(.7, 0, .2, 1);  /* strands tighten slowly, then snap straight */
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;

  --radius-card: 14px;   /* glassy, technical; KK's 2 px is jewellery-editorial */
}

/* Paper scheme: Team + FAQ sections only (rhythm break; kit rule "green logo on white") */
[data-scheme="paper"] {
  --bg: var(--taps-white);
  --ink: #0A0B0A;
  --metal: var(--taps-green);
  --haze: #F1F5F2;
  --accent-line: var(--taps-green);
  /* --cta stays a marigold fill + --cta-ink; add border: 1px solid var(--ink) */
}
```

**Contrast checks (computed 2026-10-28):**
| Pair | Ratio | Rule |
|---|---|---|
| Ink `#F4F6F3` on night | ≈ 18:1 | |
| Mint on night | 13.8:1 | |
| Glow `#67DF9F` on night | ≈ 11:1 | |
| Marigold CTA label | 10.9:1 | |
| White on `#007049` | 6.15:1 | |
| `#007049` on white | 6.15:1 | |
| `#007049` on night | 3.2:1 | Display size or lines only, never body text |

**Fonts.** Display and body need no Google Fonts URL: both files ship in the kit.
- Files: `intake/brand/fonts/clash-display-medium.woff2`, `clash-display-semibold.woff2`, `schibsted-grotesk-latin.woff2`, `schibsted-grotesk-latin-ext.woff2`.
- Copy them to `preview/public/fonts/`, declare them with `@font-face` and `font-display: swap`, and preload Clash Semibold + Schibsted latin.
- Mono comes from Google, loaded after LCP with `display=optional`: `https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400&display=optional`. If this third family pushes mobile performance below 85, drop it and use Schibsted with `font-variant-numeric: tabular-nums` and uppercase tracking.
- Clash Display is a Fontshare face (ITF Free Font Licence). Confirm the licence in the launch checklist.
- If the variable Clash Display file is obtained from Fontshare, `breatheType` can drive the weight axis on the chapter verbs. With the static files, kinetic type uses transforms and clip only.

**Type roles:**
| Role | Setting |
|---|---|
| H1 | Clash Semibold, tight (-0.02em), ≤ 8 words (CP§7) |
| Chapter verbs (AUTOMATE … CREATE) | Clash Medium, 18–24 vw, uppercase; mint outline that turns solid in Flow |
| Body | Schibsted 400, 16–18 px |
| Eyebrows | Schibsted 500, uppercase, +0.12em, mint |
| Counters and job tags | Mono |

**Logo:** real files only, never redrawn (`source/assets/web/brand/`).
| Use | File | Source |
|---|---|---|
| Header + footer on dark | `logo-11.svg` (horizontal white) or `logo-10.svg` (mint) | `logo-primary-horizontal-white/mint.svg` |
| Paper sections | `logo-8.svg` (horizontal green) | `logo-primary-horizontal-green.svg` |
| Comb geometry, favicon, final band | `logo-3.svg` / `logo-5.svg` (icon, green / white) | `logo-icon-*.svg` |
| **Never** | `logo-12…17` (secondary lockups carry "School") | `logo-secondary-lockup-*.svg` |

---

## 3. Motion principles

Written by `dev-motion-director`, 2026-10-28 (draft). The constraints set by the art direction are kept and made exact below.

### 3.1 Laws (in priority order)

| # | Law | Test the builder runs |
|---|---|---|
| 1 | **The ask comes first.** H1, sub, CTA, micro-line and credential line are server-rendered in `index.html` and fully visible at first paint. No motion delays, covers or moves them. No preloader, no intro timeline. | Throttle to slow 4G with JS blocked: the hero still reads and the CTA works (plain `<a href>` to WhatsApp) |
| 2 | **The primary CTA is on screen at every frame at 390 px.** Hero CTA → header pill → sticky ask (M8) hand over with no gap. Nothing holds the page before the hero CTA has been seen. | Scrub 0 → 100 % at 390 × 844 in 5 % steps: every frame shows one marigold "Book a free call" with its micro-line ("Free · 30 min") |
| 3 | **One hero moment: The Comb (M1).** Everything else is a quiet reveal (`initReveals`) or answers a tap. | Count GSAP scrubbed timelines: M1 and M7 only (M7 is ≤ 1 viewport, unpinned) |
| 4 | **Calm, then decisive.** Hand = slow drift (8–12 s sine, ≤ 6 px). Flow = one snap on `--ease-comb`. Nothing bounces, overshoots, flickers or loops faster than 6 s. | No `back`, `elastic` or `bounce` eases in the repo |
| 5 | **Phones: vertical only.** No pinned horizontal travel below 768 px. Rails are CSS scroll-snap. The comb's hold is CSS `position: sticky` (no GSAP pin-spacer), in `svh` units, with `ScrollTrigger.config({ ignoreMobileResize: true })`. | No `pin: true` anywhere; no `vw`-based horizontal timelines under `PIN_MQ` |
| 6 | **Compositor only.** Animate `transform`, `opacity`, `clip-path`, `stroke-dashoffset`. The single exception is the strand path `d` rewrite inside M1/M7 (≤ 12 paths on phones, ≤ 24 on desktop). No SVG `filter`, no animated `backdrop-filter`, no `box-shadow` tweens. Glow = a second wider stroke at 18 % opacity. | Chrome Performance on a 4× CPU throttle: ≤ 6 ms scripting per scroll frame inside M1 |
| 7 | **Two off-switches, one end state.** `prefers-reduced-motion: reduce` **or** the footer "Motion off" switch (`html[data-motion="off"]`, stored in `localStorage`, page reloads) → every moment renders its **Flow end state**, no scrub, no sticky hold, no video. | Toggle both in DevTools: page height drops by the hold, the plan card and CTA sit in normal flow |
| 8 | **Lite mode.** `navigator.connection.saveData` or `effectiveType` in `slow-2g / 2g / 3g` → no video, no Lenis, chapter stills only. SVG motion stays (it costs no bytes). | Emulate Save-Data: zero `.mp4/.webm` requests |
| 9 | **Load order.** HTML (H1 + inline strand poster SVG) → fonts (2 preloaded) → paint → `import('./motion-boot.js')` on `requestIdleCallback` (timeout 1500 ms) → GSAP + ScrollTrigger → moments mount. Videos load only after `load` + idle, 800 px ahead. | LCP element = the H1 in the trace; GSAP request starts after FCP |

### 3.2 Tokens and timings

| Token | Value | Used by |
|---|---|---|
| `--ease-out` / GSAP `expo.out` | `cubic-bezier(.16,1,.3,1)` | reveals, card rises, sticky ask |
| `--ease-inout` / GSAP `power3.inOut` | `cubic-bezier(.65,0,.35,1)` | gate pass-through, toggle strand swap |
| `--ease-comb` | `cubic-bezier(.7,0,.2,1)` (inline bezier fn in `strands.js`, no CustomEase plugin) | the straighten phase of M1, M3 strands, M7 gather |
| `--t-fast` 240 ms | sticky ask slide, toggle press, node light | M3, M5, M8 |
| `--t-base` 600 ms | reveals, crossfade, gate pass | M3, M5, quiet reveals |
| `--t-slow` 1100 ms | plan card rise, word rise | M1 end, M4 lock |
| Drift | 8–12 s `sine.inOut`, CSS `@keyframes` on strand `<g>` transforms, paused off-screen (`animation-play-state` via IO class) | M1 Hand state, M7 |
| Scrub smoothing | `scrub: 0.6` (phones), `0.8` (desktop with Lenis) | M1, M7 |
| Reveal stagger | 90 ms (`data-reveal-group`) | lists, tags, steps |

### 3.3 Stack and what each tool does here

| Layer | Tool | Here |
|---|---|---|
| Scroll timelines | GSAP 3.13 + ScrollTrigger (`lib/motion.js`) | M1 Comb, M7 Gather, M4 verbs |
| Line drawing | `pathLength="1"` + `stroke-dashoffset` (native SVG) | M1, M2, M5, M7. DrawSVG and MorphSVG are **not** loaded: strand morphs are computed in `strands.js` |
| Simple scroll-linked | CSS `animation-timeline: view()` inside `@supports` | M2 Spine segments (0 KB JS); no-support browsers show the static full line |
| Reveals | `initReveals()` + `[data-reveal]` | all quiet reveals, spine nodes |
| Smooth scroll | `initLenis()` desktop only | — |
| Not used | Flip, SplitText, Motion (motion.dev), View Transitions, WebGL/Three.js, canvas | Flip is imported by the starter `motion.js`: remove that import in this site's copy (saves ≈ 9 KB gz; `flipReflow` is not used) |

### 3.4 Helpers (existing → used; new → proposed)

| Helper | Status | Used for |
|---|---|---|
| `initReveals`, `wordRise`, `scrub`, `crossfade`, `hideOnScroll`, `preloadNear`, `settle`, `mm` + `PIN_MQ` | existing | as named per moment in §4 |
| `breatheType`, `lightSweep`, `swirlWipe`, `flipReflow`, `meterFill`, `rail.js` arrows | existing, **not used** (static Clash files; no metal; desktop proof is a grid, not a rail) | — |
| **NEW HELPER** `settleLetters(el, { jitter = 0.14, rotate = 5, start = 'top 85%', end = 'top 45%', scrub = 0.6, onLock } = {}) → Tween \| null` | generic, goes to the engine starter after this site | Splits text into per-letter spans (screen readers get one clean copy, same pattern as `splitWords`), scatters each letter by a seeded `±jitter em` / `±rotate deg`, scrubs them to the baseline. `onLock` fires once at progress 1. Reduced motion: returns null, text static and locked |
| **NEW HELPER** `drawStroke(paths, { scrub = false, trigger, start, end, duration = 1.1, ease = 'expo.out' } = {}) → Tween \| null` | generic | Sets `pathLength=1`, dasharray 1, animates `stroke-dashoffset` 1 → 0, once or scrubbed. Reduced motion: offset 0 at once |
| **NEW HELPER** `loopVideo(video, { seam = 0.55, fade = 0.5, rootMargin = '800px 0px', minDesktop = true } = {}) → () => void` | generic (motionsites #1 + #2 as one call) | Leaves the poster until `load` + idle; skips on reduced motion, Motion off, lite mode, or below 1024 px when `minDesktop`; sets `src` 800 px ahead; plays only in view; rAF fade seam (opacity 0 over 500 ms at `duration − 0.55`, wait 100 ms, rewind, fade in). Returns a cleanup |
| **NEW HELPER (change)** `prefersReduced()` also returns true when `html[data-motion="off"]`; add `setMotion(on)` (writes `localStorage.motion`, sets the attribute, reloads) | generic | Footer "Motion off" switch (R8) |
| `lib/strands.js` (site-only, planned in §7) `strandField(svg, { seed, count, lanes: 3, bounds })` + `setTangle(paths, t)` | site-only | Seeded control points per strand; `t = 1` tangled, `t = 0` straight in its lane. `setTangle` rewrites `d` from lerped points (cubic segments). Same seed renders the static poster in `index.html` |
| `lib/spine.js` (site-only) | site-only | Writes the spine segment + node into each section; CSS does the fill |

### 3.5 CTA hand-over map (390 px)

```
scroll ─▶  hero (CTA in view) │ hero CTA leaves │ comb hold 120svh │ how · chapters · work │ team (Paper) │ gate · FAQ │ final band │ footer
CTA on screen:  hero button   │  sticky ask ▲   │  sticky ask      │  sticky ask           │ sticky ask   │ sticky ask │ band button│ footer link
                (sticky hidden)                                                                                     (sticky hidden)(sticky hidden)
header:         visible       │ hides on ↓ / shows on ↑ (phones only; on ≥ 768 px the header pill never hides: CP§3 "always one tap away")
```

---

## 4. Signature moments

### 4.1 Moments table

| # | Page · where | Moment | Funnel job | Technique | Cost (JS gz · media · LCP risk) |
|---|---|---|---|---|---|
| **M1** | Home · hero → §4 audit | **The Comb** (hero moment) | attention → interest → action | `scrub()` on a CSS-sticky stage + `strands.js setTangle` + NEW `drawStroke` + `wordRise`; gradient 02 crossfade | ≈ 4 KB · inline SVG ≤ 8 KB + gradient 02 15 KB (lazy) · **none**: LCP is the H1 |
| M2 | Home · every section | **The Spine** | orientation | CSS `view()` timeline per section segment + `initReveals` nodes (`lib/spine.js`) | ≈ 0.6 KB · 0 · none |
| M3 | Home · §6 chapters 01–05 | **Hand ⇄ Flow** toggle | interest | `crossfade()` on the still pair + `setTangle` tween on the chapter strand | ≈ 0.8 KB · 10 stills ≤ 55 KB each (lazy) · none |
| M4 | Home · §6 chapter heads | **Kinetic verbs** | attention inside the long section | NEW `settleLetters` (scrub) + outline → solid class at lock | ≈ 0.7 KB · 0 (Clash Medium, 16.7 KB, not preloaded) · none |
| M5 | Home · §9 human in the loop | **The Gate** | objection: "will this replace my people?" | `<button aria-pressed>` + NEW `drawStroke` (once) + CSS node light | ≈ 0.4 KB · 0 · none |
| M6 | Home · §7 work | **Sealed slots** | proof (honest) | CSS `@property --a` conic border shimmer, IO-gated; CSS snap rail on phones | 0 KB · 0 · none |
| M7 | Home · §11 final band | **The Gather** | action | `scrub()` (unpinned, 1 viewport) + `setTangle` converge into inline `logo-3.svg` polygons | ≈ 0.6 KB · gradient 02 (cached) · none |
| M8 | Home · phones < 768 px | **Sticky ask** | action | IntersectionObserver on hero CTA, final band, footer; CSS `transform` slide | ≈ 0.4 KB · 0 · none (fixed, no CLS) |

### 4.2 M1 — The Comb (hero moment)

**What the visitor sees.** First screen: the hero text on near-black with a faint tangle of white strands behind the top 40 % (opacity .22) and a thicker bundle peeking up from the bottom 12 %. Three strands in the bundle carry tiny labels: store · ads · workflows. As the thumb scrolls, the hero text moves up normally and the bundle rises to centre stage. The brand's real »» (three `logo-3.svg` polygons, inline) draws itself in the middle. The three labelled strands pull taut and thread one through each chevron; the nine loose strands fall away. On the far side the three threads fuse into one glowing line, the black field turns into gradient 02, and the line runs down into the glass **action-plan card**. The honest "not yet" line rises under it, then the repeated CTA scrolls in.

**Structure.** One wrapper `.hand-flow` = hero (`100svh`, normal flow) + comb hold. Inside it, a `position: sticky; top: 0; height: 100svh` SVG stage sits behind the hero text (z below, `pointer-events: none`). No GSAP pin.

**Scroll map** (progress `p` over `.hand-flow`, `start: 'top top'`, `end: 'bottom bottom'`, `scrub: 0.6`):

| p | Hero text | Strands | Chevrons | Field | Plan card |
|---|---|---|---|---|---|
| 0 | in view, untouched | Hand: CSS drift, tangle `t = 1`, bundle at bottom | hidden | `--night` | hidden |
| 0 → .30 | scrolls away 1 : 1 | bundle rises to centre, opacity .22 → .9, labels fade in | — | — | — |
| .30 → .42 | gone | drift pauses (class) | `drawStroke` outlines (mint), then fill fades to `--taps-green` | — | — |
| .42 → .70 | — | `setTangle(lead, 1 → 0)` on `--ease-comb` into 3 lanes through the chevron gaps; 9 loose strands opacity → 0 | slight `scale 1 → 1.04` | — | — |
| .70 → .85 | — | 3 lanes converge into 1 line, stroke white → `--glow`, glow under-stroke opacity 0 → .18 | fade to 40 % | gradient 02 `<img>` opacity 0 → 1 | — |
| .85 → 1 | — | the line draws down (`drawStroke` scrubbed) into the card top | — | — | rises `y 24 → 0`, opacity 0 → 1; "not yet" line `wordRise` at 1 |
| after | — | the stage releases; the card, the line and the CTA scroll on together | | | CTA (unpinned, normal flow) |

| | Phones (< 768 px) | Desktop (≥ 1024 px) |
|---|---|---|
| Direction | top → down: strands stacked, chevrons centred, the line exits downward | left → right: tangle on the right 7/12 in the hero, then full-width travel, the line exits right then turns down into the card |
| Hold after the hero leaves | **120svh** (tightened from §5's ≈160 vh: two thumb flicks) | **160vh** (from §5's ≈200 vh), Lenis on |
| Strands | 12 paths (3 lead + 9 loose), 2 px | 24 paths (3 lead + 21 loose), 1.5 px |
| CTA on screen | sticky ask (M8) from the moment the hero CTA leaves | header pill (never hides ≥ 768 px) |

- **Funnel job.** Attention → interest: it shows what the audit reviews (store, ads, workflows) and what you leave with (one plan). Answers "Will AI work for us?" without a number. It ends at the ask.
- **Technique.** `scrub('.hand-flow', { start: 'top top', end: 'bottom bottom' }, build)` (existing). `strandField` + `setTangle` (`lib/strands.js`, site-only). NEW `drawStroke` for the chevrons and the exit line. `wordRise` (existing) for the "not yet" line. Gradient 02 is an `<img loading="lazy" fetchpriority="low">` layer. GSAP because this is a multi-phase timeline with labels; CSS `scroll()` timelines cannot drive the `d` rewrite.
- **CTA safety.** The hero CTA is never under the stage (the stage is `z-index` below and `pointer-events: none`). The page holds only *after* the hero CTA has scrolled off, and from that frame on the sticky ask is visible. At no frame does a strand cross the H1, CTA or credential line: on phones the strand layer is masked (`mask-image`) out of the text block until p > .30.
- **Reduced motion / Motion off.** No sticky, no hold (wrapper height `auto`). The hero shows the static Hand poster (the same inline SVG, no drift). §4 renders the **Flow end state** in normal flow: chevrons filled, one straight glow line, gradient 02 static, plan card and "not yet" line visible, CTA under it.
- **Lite mode.** Same as the full version (SVG only, no bytes added).
- **Cost.** `strands.js` + section ≈ 4 KB gz. Inline poster SVG ≤ 8 KB (seeded, coordinates rounded to 1 decimal). Gradient 02 = 15 KB, lazy. LCP risk: none (H1 text). CPU: ≤ 12 `d` writes per frame on phones, no filters.

### 4.3 M2 — The Spine

- **Where / sees.** After the comb, the glow line continues as a 2 px vertical rule: the left gutter (x = 12 px) on phones, the centre on desktop in How it works, the left content edge elsewhere. It fills as each section passes, with a small node at each section heading that lights when reached. On Paper sections it turns `--taps-green` automatically (`--accent-line`).
- **Funnel job.** Orientation: every section hangs off "the line that starts with your call".
- **Trigger and timing.** Each section owns one segment (`.spine-seg`, `scaleY 0 → 1`, `transform-origin: top`). `animation-timeline: view(); animation-range: entry 0% cover 55%`, linear. Nodes are `[data-reveal]`: on enter they scale `.6 → 1` and fill over `--t-base` on `--ease-out`. In How it works the three step nodes light in order (`data-reveal-group="90"`).
- **Technique.** CSS scroll-driven inside `@supports (animation-timeline: view())` (0 KB JS, off the main thread) + `initReveals` (existing). `lib/spine.js` only writes the markup.
- **CTA safety.** It sits in the gutter, outside the 390 px content box (content padding-left 24 px): it never overlaps text or buttons. No horizontal overflow.
- **Phone / reduced motion.** Phones as above. Reduced motion and no-support browsers: every segment at full length, nodes lit.
- **Cost.** ≈ 0.6 KB · no media · no LCP risk.

### 4.4 M3 — Hand ⇄ Flow (each pillar chapter)

- **Where / sees.** Under each chapter's 4:5 visual sits a two-state segmented control: **By hand | Flowing**. The chapter enters in Hand (the pile, the chaotic bubbles…). When its verb locks (M4 `onLock`), it flips to Flow once by itself, so a visitor who never taps still sees the change. After that it is the visitor's toggle. The chapter's small strand above the visual straightens or tangles with it.
- **Funnel job.** Interest: makes each pillar concrete without numbers (CP§10).
- **Trigger and timing.** Auto-flip at verb lock, then tap. `crossfade(el, swap, { duration: 0.6 })` on the image pair; strand `setTangle` over 600 ms on `--ease-comb`. Press feedback `--t-fast`.
- **Technique.** `crossfade` (existing) + `setTangle` (site). `<button role="switch" aria-checked>` with a visible label; 48 px tall; the state change is announced.
- **CTA safety.** The control is a mint/ghost segmented pill, never marigold, so it never reads as the CTA. The pillar's audit text link stays in the text block below.
- **Phone / reduced motion.** Phones: full-width control under the image, stacked chapters, the sticky "01 / 05" counter under the header (CSS sticky). Desktop: the visual column is CSS `position: sticky` while the text scrolls (no GSAP pin). Reduced motion: chapters render in **Flow**; the toggle still works as an instant swap.
- **Cost.** ≈ 0.8 KB · 10 stills (5 Hand + 5 Flow), AVIF 780 × 975, ≤ 55 KB each, `loading="lazy"` + `preloadNear` (existing); the Hand still loads first, the Flow still at 800 px ahead. Optional desktop Flow loops: see §4.10. No LCP risk.

### 4.5 M4 — Kinetic verbs

- **Where / sees.** AUTOMATE, CONVERSE, BUILD, GROW, CREATE in Clash Medium at 18–24 vw, mint outline. Letters arrive slightly scattered and tilted (hand) and settle onto the baseline as the chapter enters. At lock the outline fills solid mint (Flow).
- **Funnel job.** Attention inside the long services section; makes the breadth feel ordered.
- **Trigger and timing.** NEW `settleLetters(el, { jitter: 0.14, rotate: 5, start: 'top 85%', end: 'top 45%', scrub: 0.6, onLock })`. Fill: class `.is-locked` → `color` transition over `--t-slow`, `--ease-out`.
- **Technique.** New generic helper (letters, not words: `splitWords` cannot do this). Not `breatheType`: we ship static Clash files, with no weight axis.
- **CTA safety.** Display type only; reserved height (`line-height: .85`, fixed block size) so there is no CLS; nothing tappable is under it.
- **Phone / reduced motion.** Same on phones at 18 vw; the longest verb (CONVERSE) must fit inside 390 px with no wrap and no overflow (check at 360 px too). Reduced motion: locked and solid, static.
- **Cost.** ≈ 0.7 KB · Clash Medium (16.7 KB) loads with `font-display: swap`, not preloaded · none.

### 4.6 M5 — The Gate

- **Where / sees.** The spine enters the band from the top and stops at a marigold ring. Under it: an **Approve** control (ring outline, 56 px). On tap the ring fills marigold, a soft pulse crosses it once, and the line draws on through and out of the band. A one-line caption confirms "a person approves this" (COPY.md writes the words).
- **Funnel job.** Objection: "Will this replace my people?" A person approves what matters (`voice.md` rule).
- **Trigger and timing.** Tap (or Enter/Space). Ring fill `--t-fast`; pass-through NEW `drawStroke(line, { duration: 0.6, ease: 'power3.inOut' })`. If untouched, the band waits; nothing below depends on it. Optional analytics event `gate_approve` (add it to MEASUREMENT.md only if the owner wants it).
- **Technique.** Native `<button aria-pressed="false">` + NEW `drawStroke` + a CSS class. No library beyond GSAP, which is already loaded.
- **CTA safety.** The approve control is an outline ring, never a filled pill, and it never says "Book": it cannot be mistaken for the CTA. The sticky ask stays visible during the band.
- **Phone / reduced motion.** Phones: centred, tap target ≥ 48 px. Reduced motion: line already through, node lit, the button shows its pressed state.
- **Cost.** ≈ 0.4 KB · 0 · none.

### 4.7 M6 — Sealed slots

- **Where / sees.** Up to four frosted cards with a pillar tag and the `[needs client input]` tag. A slow marigold light travels round each card's edge once every 6 s ("pending approval"). The honest gap is designed, not hidden.
- **Funnel job.** Proof, honestly: it shows the slots are reserved for real work and nothing is faked.
- **Trigger and timing.** Shimmer: CSS `@property --a` (angle) on a `conic-gradient` border mask, 6 s linear, runs only while the card is in view (IO adds `.is-live`). Cards enter with `initReveals`, 90 ms stagger.
- **Technique.** CSS only. Glass blur ≤ 8 px, static (motionsites #3 rule), with an `@supports not (backdrop-filter)` fallback.
- **CTA safety.** No CTA in the rail; the sticky ask covers it.
- **Phone / reduced motion.** Phones: CSS snap rail, cards 82 % wide, `scroll-snap-type: x mandatory`, native momentum, no arrows. Desktop: 2 × 2 grid. Reduced motion: no shimmer, a static marigold hairline on the top edge.
- **Cost.** 0 KB JS · 0 · none.

### 4.8 M7 — The Gather

- **Where / sees.** The final band on gradient 02. Six loose strands (12 on desktop) drift in from the edges and, as the band settles, converge and become the three polygons of the real »» icon (`logo-3.svg`, inline), which lands solid above the final CTA.
- **Funnel job.** Action: closes the story where it began (the strands), at the ask.
- **Trigger and timing.** `scrub(band, { start: 'top 85%', end: 'center 55%' })`: no pin, about one viewport of travel. `setTangle 1 → 0` on `--ease-comb`; polygon fill opacity 0 → 1 in the last 20 %.
- **Technique.** `scrub` (existing) + `setTangle` (site).
- **CTA safety.** The CTA, the "what happens next" line and the email link are static HTML in normal flow, fully visible and tappable at every frame. The strand layer sits above the CTA in the band's top half only and has `pointer-events: none`. The sticky ask hides here (CP§3).
- **Phone / reduced motion.** Same layout stacked. Reduced motion: icon static and solid, no strands.
- **Cost.** ≈ 0.6 KB · gradient 02 already cached · none.

### 4.9 M8 — Sticky ask (phones)

- **Where / sees.** A 64 px glass bar at the bottom (plus `env(safe-area-inset-bottom)`) with a full-width marigold **Book a free call** and the micro-line.
- **Funnel job.** Action: the primary is always one tap away.
- **Trigger and timing.** IntersectionObserver on the hero CTA, the final band and the footer: shown when none of them is in view. Slide `translateY(100% → 0)` over `--t-fast`, `--ease-out`; hides the same way.
- **Technique.** IO + a CSS class (KK `sticky-atc` pattern). Same `data-track="cta_primary_click"` with `section: "sticky"`. Body gets `padding-bottom: 64px` so it never covers the last line of content.
- **CTA safety.** It *is* the safety net for M1–M7.
- **Phone / reduced motion.** Phones only (< 768 px). Reduced motion: appears and hides without the slide.
- **Cost.** ≈ 0.4 KB · 0 · none (fixed position, no CLS).

**Quiet reveals (everything else).** Credential strip, How it works text, chapter body text and job tags, team tiles, FAQ: `initReveals` fade-up 16 px over `--t-base` on `--ease-out`, 90 ms group stagger. FAQ is native `<details>` with no JS animation. The header: `hideOnScroll` on phones only, glass ≤ 8 px blur, never animated blur.

### 4.10 Video loops (optional, desktop only, generated)

The brand has no footage, so every loop is newly generated for this concept from our own prompt (never another brand's video or a MotionSites prompt). None of them is above the fold on phones, and none is ever the LCP.

| # | Loop | Where | Spec | Poster | Gating |
|---|---|---|---|---|---|
| V1 | **Glow breath** (G1) | Behind the plan card at the end of M1 and in the final band (M7), ≥ 1024 px | Image-to-video from `brand-gradient-bg-02.webp` as the first frame. 6 s, 24 fps, seamless (first frame = last frame), 1920 × 1080, H.264 MP4 + VP9/AV1 WebM, ≤ 2.5 MB | Gradient 02 itself (exact frame 0; already in the page) | NEW `loopVideo`: skipped below 1024 px, on reduced motion, Motion off and lite mode; loads after `load` + idle; plays in view only; 500 ms fade seam |
| V2–V6 | **Flow loops** for chapters 01–05 (G2–G6) | The Flow state of each chapter visual, ≥ 1024 px | Image-to-video from that chapter's Flow still. 5 s, 24 fps, seamless, 1080 × 1350, ≤ 1.5 MB each | The chapter's Flow still (AVIF) | `loopVideo`; plays only while Flow is selected and in view |

**V1 prompt:** "Locked camera, no zoom, no pan, no cut. A pure black field at the top fading into a soft green glow rising from the bottom edge, colours #67DF9F to #399564 on black. Only the glow moves: it breathes slowly upward and settles back, and a few hair-thin light filaments drift sideways through it, perfectly parallel, like combed fibres. No text, no logos, no people, no hands, no particles bursting, no flicker, no lens flare. Calm, premium, seamless loop: the last frame matches the first."

**V2–V6 prompt template:** "Locked camera, no zoom, no pan. [Flow frame from §6 shot list]. Only [the conveyor tiles slide forward one step / the thread of light pulses once along its length / the glass panels catch a slow travelling highlight / the braided line glows brighter from bottom to top / the grid of frames shimmers once from left to right] moves. Kit greens on near-black; marigold only on the human node. No text, numbers, logos, faces or hands. Seamless loop, last frame matches the first, 5 seconds."

Models: an image-to-video model that is **not ByteDance** (no Seedance; for stills no Seedream/SeedEdit). Upscale any still or poster with **Nano Banana Pro** ("upscale and enhance this image to 4K quality"). Encode with `ffmpeg -crf 28 -an -movflags +faststart`. Phones never download a video. Ship V1 first; V2–V6 only if the desktop page still meets the budget.

### 4.11 Performance budget

| Item | Budget (phone, first load) | How |
|---|---|---|
| **JS, gzipped, total** | **≤ 60 KB** (hard cap 65) | GSAP + ScrollTrigger 46.2 + Lenis 5.5 (fetched on desktop only, dynamic import) + site code ≤ 8 (strands, spine, moments, track, sticky). **Remove the Flip import** from this site's `motion.js` (−9 KB). No SplitText, DrawSVG, MorphSVG, CustomEase, Motion |
| JS before LCP | **0 KB of animation JS** | The `motion-boot.js` chunk is imported on idle after first paint; only `track.js` (≤ 2 KB) is in the critical path, `defer` |
| **Hero media** | **≤ 25 KB** | Inline strand poster SVG ≤ 8 KB + inline `logo-3.svg` ≈ 1 KB in `index.html`; gradient 02 15 KB lazy, `fetchpriority="low"`. No hero image, no hero video on phones |
| Below-fold images | ≤ 600 KB, all lazy | 10 chapter stills ≤ 55 KB AVIF (WebP fallback), OG card not on the page |
| Video | **0 bytes on phones**; desktop ≤ 2.5 MB (V1) + ≤ 1.5 MB per chapter loop, all after `load` | `loopVideo` gating |
| **Fonts** | **2 families, both self-hosted** from `preview/public/fonts/`, `font-display: swap` | **Preload 2 files:** `clash-display-semibold.woff2` (16.6 KB, H1) + `schibsted-grotesk-latin.woff2` (46.9 KB). Not preloaded: Clash Medium (16.7 KB, verbs), Schibsted latin-ext (20.8 KB, `unicode-range`). **Drop Geist Mono** (a third family from Google breaks "self-hosted, ≤ 2"): counters and job tags use Schibsted 500, `tabular-nums`, uppercase, +0.08em. Above-the-fold font bytes ≤ 64 KB |
| **LCP element** | **The H1 text, in the HTML** | Server-rendered in `index.html` with the eyebrow, sub, CTA, micro-line, credential line and the poster SVG. Never client-rendered, never animated in |
| Core Web Vitals (Moto G class, slow 4G) | LCP ≤ 2.5 s · CLS ≤ 0.05 · INP ≤ 200 ms · TBT ≤ 200 ms | Reserved heights for verbs and stills (`aspect-ratio`), sticky bar fixed, `settle()` after fonts |
| Frame cost | ≤ 6 ms scripting per scroll frame in M1 at 4× CPU throttle | ≤ 12 strand paths on phones, no SVG filters, drift in CSS |
| Lighthouse mobile | performance ≥ 85 · accessibility ≥ 95 (§7) | — |

### 4.12 Phase 2 (upsell, not in the first build)

| Idea | Why it is strong | Why not now |
|---|---|---|
| WebGL fibre field for the Comb: thousands of GPU strands combed through an extruded »» (Shopify Editions Spring '26 feel, R2) | The "ahead of the category" jump; the same story at 100× the density | ≈ 150 KB+ JS (Three.js or OGL + shaders), GPU cost on low-end Android, needs a fallback = today's SVG build anyway |
| Live "Gate" demo: the visitor approves a real sample step of an agent flow | R1 at full strength | Needs a real sample flow from the owner (S1) |

### 4.13 New media needed

| # | Asset | For | Status |
|---|---|---|---|
| G2–G6 | 10 stills (Hand + Flow per pillar), 4:5, 1560 × 1950 master → 780 × 975 AVIF ≤ 55 KB | M3 | **Required** (shot list §6) |
| V1 | Glow breath loop, 6 s, + poster = gradient 02 | M1 end, M7 (desktop) | Optional, recommended |
| V2–V6 | Chapter Flow loops, 5 s | M3 (desktop) | Optional, after budget check |
| G7 | OG card 1200 × 630 | meta | Required (not motion) |
| — | Strand field, chevrons, spine, gate | M1, M2, M5, M7 | **Code only** (SVG + real logo file), no generation |

---

## 5. Pages

`client.json` has one page: `home` → `/` (`index.html`). Funnel jobs: attention · interest · proof · objection · action · orientation. The Content column names the COPY.md section the copywriter will write and the source file it must trace to. Scheme column: **Flow** (dark, default) or **Paper** (white).

### Home

**Above the fold at 390 × 844 (CP§7), top to bottom, all visible before scrolling:**
| Slot | What | Source |
|---|---|---|
| Header | `logo-11.svg` (≈ 132 px wide) + small marigold "Book a free call" | E1; CP§5 |
| Eyebrow | The audit's name | A4 |
| Headline | ≤ 8 words: the outcome of the audit, in the owner's "manual work" language | A4; `story.md`; COPY.md Home › Hero |
| Sub | ≤ 22 words: names early and growing D2C brands, and the three inputs → action plan | B1, X6; A4 |
| CTA | Full-width marigold **Book a free call**, ≥ 52 px tall | C1; CP§5 |
| Micro-line | Free · 30 min · opens WhatsApp | A7; CP§5 |
| Credential line | Rohit Khatri, Senior PM at Microsoft (Xbox) · team from a ₹200 Cr+ D2C brand | `proof.md` (exact) |
| Visual | Strand tangle behind the top 40 % at low opacity, bundle peeking in at the bottom 12 % of the screen. Nothing above or on the headline | concept |

Desktop 1440: the text column sits left (5/12), the tangle and the three chevrons right (7/12), in the same order.

| # | Section | Funnel job | Content (COPY.md ref + source file) | Layout (390 → 1440) | Motion | Scheme |
|---|---|---|---|---|---|---|
| 1 | Header (nav pill) | orientation + action | Logo; anchors Audit · Services · Team · FAQ (≤ 4, `navigation.json`); primary CTA. COPY.md Home › Header | Slim glass pill. Phones: logo + CTA only, menu behind a 44 px button. Desktop: full pill. Reuses KK `nav-pill` structure (SECTIONS.md), restyled | `hideOnScroll`; glass blur ≤ 8 px | Flow |
| 2 | Hero | attention + action | Eyebrow, H1, sub, CTA, micro-line, credential line. COPY.md Home › Hero · `offer.md`, `proof.md` | See the above-the-fold table. Reuses the CRO pattern "one solid CTA + micro-line" (PATTERNS §1–2) | **Moment 1 starts**: strands drift (Hand) | Flow (Hand state) |
| 3 | Credential strip | proof | Two credential lines, exact wording; a third slot `[needs client input: client proof]`. COPY.md Home › Credentials · `proof.md`, `story.md` | Phones: two stacked rows with mint hairlines. Desktop: one row. No logos (CP§10) | Quiet reveal | Flow |
| 4 | The Comb: what the audit looks at | interest + objection + action | Three labelled inputs (store · ads · workflows) → the action-plan card. Its contents are `[needs client input: sample action plan]` (missing S1). Then the honest "not yet" line and a repeat of the primary CTA. COPY.md Home › Audit · `offer.md` A4, SF§3 objection line | Vertical pin, ≈ 160 vh on phones (strands stacked top-down, chevrons centred) and ≈ 200 vh on desktop (left → right). The plan card is a glass card with the »» icon. The CTA sits under the card, unpinned | **Moment 1 completes**; ends on gradient 02 | Hand → Flow |
| 5 | How it works (3 steps) | interest (effort) | Message us → 30-min call → your action plan. Step 3 carries the reply-time slot `[needs client input]` (C3, S6). COPY.md Home › How it works · A7, C3 | Three nodes on the Spine, vertical at every size (desktop: spine centred, steps alternate sides). Pattern: R11 / Ref4 process strip | Moment 2; nodes light up as they are passed | Flow |
| 6 | Services: chapters 01–05 | interest | Per pillar: verb, one line, core services, "also" items as small job tags, "Price on request", and a text link back to the audit (fires `cta_primary_click`). The intro line answers the breadth doubt ("the audit picks one place to start"). COPY.md Home › Services · `offer.md` pillar table | Phones: stacked chapters, a sticky mono counter "01 / 05" under the header, the giant verb, a 4:5 generated visual with the Hand ⇄ Flow toggle under it, then text. Desktop: verb + text left, visual right, chapters pinned vertically. Chapter pattern adapted from KK `sky-chapter` (SECTIONS.md) | Moments 3 + 4 | Flow |
| 7 | Work: sealed slots | proof (honest) | Up to 4 slots reserved for the LIVE candidates after the owner's proof pass (`proof.md` table). Until then each reads `[needs client input]` with its pillar tag only. No client names (X5). COPY.md Home › Work | Phones: snap rail of 4 cards (≈ 82 % width). Desktop: 2 × 2 grid | Moment 6 | Flow |
| 8 | Team | proof | Rohit Khatri + Sarthak. Photo slots `[needs client input: photo]` (S2, never generated), exact credential lines, who joins the call `[needs client input]`, then a repeat of the primary CTA. COPY.md Home › Team · `story.md` credential table | Two large portrait tiles (monogram fallback in Clash on mint), stacked on phones, side by side on desktop. Pattern: Underneat `founder` band (SECTIONS.md) | Quiet reveal; the Spine passes behind as a green rule | **Paper** |
| 9 | The Gate: human in the loop | objection | "Take manual work off your team" + a person approves what matters (owner copy decision; `voice.md` rule). COPY.md Home › Human in the loop | Full-width band: the spine enters at the top, a marigold node sits in the centre, one short line either side; tap target ≥ 48 px | Moment 5 | Flow |
| 10 | FAQ (5–6 Qs) | objection | CP§4 objections in the audience's words: will AI work · new agency · breadth · cost (price on request) · replace my team · school vs agency. The last answer carries the low-commitment WhatsApp question link. COPY.md Home › FAQ · CP§4, `policies.md` | Native `<details>`, full width; question in Schibsted 600, answer in 400. Pattern: Underneat `collection-faq` (+ FAQPage JSON-LD) | Native accordion | **Paper** |
| 11 | Final CTA band | action | The ask once more; what happens next (WhatsApp now, email confirmation later, reply-time placeholder); privacy line (S3); secondary email link. COPY.md Home › Final CTA · A7, C3, G2 | Gradient 02 full-bleed. Phones: the »» icon above a full-width marigold CTA, email as a text link below | Moment 7 | Flow |
| 12 | Footer | orientation + trust | WhatsApp / phone +91 96677 52043 · tech@theaipreneurs.com · Gurugram, India · hours `[needs client input]`. The five pillar names anchored to `#services` (the SEO plan's footer index; no links to pages that don't exist yet, CP§8). Legal name, privacy and terms `[needs client input]` (G5). Sister-agency line only if S5 = yes. "Motion off" switch. COPY.md Home › Footer | Phones: stacked groups. Desktop: 4 columns. `logo-11.svg` large at the bottom (motionsites #6 giant wordmark, using the real file) | — | Flow |
| — | Sticky bar (phones) | action | Primary CTA + micro-line, same `data-track` | 64 px glass bar. Pattern: KK `sticky-atc` / CP§3 rules | Moment 8 | Flow |

**CTA count check (CP§5):** header · hero · after §4 · after Team · final band · sticky bar · pillar text links. Same label everywhere, one destination (`client.json` `whatsapp`, later the booking URL), one per screen.

---

## 6. Facts and gaps

**Facts we may use (all in `source/`):**
- Name: "The AiPreneurs".
- The audit: free, 30 min, reviews store · ads · workflows, ends in an action plan.
- The 5 pillars and their "also" items (`offer.md`); "Price on request".
- Rohit Khatri, "Senior PM at Microsoft (Xbox)" (exact wording).
- "Team from a ₹200 Cr+ D2C brand" (brand unnamed).
- WhatsApp / phone +91 96677 52043 · tech@theaipreneurs.com · Gurugram, India (city only).
- Kit colours, gradients, logos and fonts.

**Verified outside the brief:**
- Contrast ratios in §2: computed with the WCAG formula, 2026-10-28.
- Glow green `#67DF9F`: pixel-sampled from `brand-gradient-bg-02/03.webp`, 2026-10-28.
- Nothing else.

**The site must NOT say or show** (CP§10):
- "Manpower reduction" or "replace your team".
- ROAS, revenue or % promises, "guaranteed", or timelines like "in 14 days".
- Countdowns or scarcity.
- Any Rohit line other than the exact one.
- The ₹200 Cr+ brand's name, logo or assets.
- Client names (Green Soul etc.), "trusted by", ratings or testimonials.
- Other agencies' numbers.
- School taglines, courses or mentor voice.
- **Numbers inside any visual**: no dashboards, no "hours saved", no chart values, even as mocks (the Ref1 warning).
- Generated people presented as the team.

**Shot list (BRIEF E3 = `generate`; every asset is provisional and labelled in `missing.md`).**

Rules for every generated asset:
- Kit palette only; marigold only for a human node.
- No text, numbers, logos or brand names.
- No faces, and no hands that read as real people.
- Loops: locked camera (motionsites #1–#2), 720p ≤ 1.5 MB for mobile and 1080p ≤ 4 MB for desktop, with a poster frame exported.
- Upscale with Nano Banana Pro, never Seedream/SeedEdit (owner preference).

| # | Asset | Use | Hand frame | Flow frame |
|---|---|---|---|---|
| G1 | Hero strand field (SVG, built in code) + optional 6 s desktop loop of the green glow breathing (gradient 02 as the start frame) | §2, §4 | — | Gradient 02, slow glow drift |
| G2 | Automate | Chapter 01 | Drifts of paper tickets and spreadsheets piling up on a dark desk plane | The same pile resolving into a single lit glass conveyor of identical tiles |
| G3 | Converse | Chapter 02 | Dozens of floating, overlapping blank message bubbles in the dark | The bubbles aligning into one calm thread of light, with one marigold node where a human takes over |
| G4 | Build | Chapter 03 | Loose wireframe fragments of a storefront scattered in space | The fragments assembled into a clean glass storefront frame (blank panels) |
| G5 | Grow | Chapter 04 | Many thin coloured channel lines crossing chaotically | The lines braided into one rising green line (no axis, no values) |
| G6 | Create | Chapter 05 | One blank frame on a dark plane | The frame multiplying into a precise grid of glass frames in kit greens |
| G7 | Social/OG card, 1200 × 630 | meta | — | »» icon over gradient 02 with the wordmark file |
| — | Team photos | §8 | **Real photos only** (S2). Never generated | — |

**Open client questions** (from `source/missing.md`, in priority order for this design):
| # | Question | Placeholder now |
|---|---|---|
| S1 | Sample action plan: can we show a redacted or sample plan, and what does it contain? (It fills the Comb's end card) | `[needs client input: sample action plan]` |
| S2 | Real photos of Rohit Khatri and Sarthak, with their OK to be named. Who joins the call? | Monogram tiles + `[needs client input: photo]` |
| S3 | Privacy page: provisional text we generate, or yours? | Footer link `[needs client input]` |
| S4 | Approve the two prefilled WhatsApp texts | CP§5 draft |
| S5 | Footer line "Sister agency of The AiPreneurs School": yes or no? | Omitted |
| S6 / C3 | WhatsApp reply time and hours (exact words) | `[needs client input]` |
| H1 / G2 | Calendar booking link | WhatsApp stand-in |
| H4 / X5 | May LIVE portfolio work be shown as agency work, and may clients be named? | Sealed slots |
| G5 | Company legal name and GSTIN for the footer | `[needs client input]` |
| E6 | Sites you love and hate (3 each), to check the direction | — |
| D2 | Three lines you would say | — |
| New | Approve the agency accent: Marigold `#FFB224`, violet `#8B7CFF` or ember `#FF7A3D` | Marigold in the preview |

**Rubric rows 1–2** are written for this brand in `RUBRIC.md`.

---

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/` (`clients/the-aipreneurs/preview/`).
- **Sections** live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`.
- **Port comment:** each section has a `Port:` comment naming its counterpart on the delivery platform. BRIEF A8 is still `need`; the default port target is static HTML on Vercel, with sections as partials.
- **Tracking:** primary CTAs and WhatsApp/email links carry `data-track` names from `../MEASUREMENT.md`: `cta_primary_click` (with `section`), `whatsapp_click`, `email_click`, `faq_open`, `scroll_75`.
- **WhatsApp links** are built by `lib/track.js` `whatsappLink()` from `client.json` `whatsapp`.

**Planned sections:** `nav-pill`, `hero-hand`, `credential-strip`, `the-comb`, `how-it-works`, `pillar-chapters`, `sealed-slots`, `team`, `the-gate`, `faq`, `final-gather`, `footer`, `sticky-ask`.

**Shared libraries:**
| File | Job |
|---|---|
| `lib/spine.js` | The Spine |
| `lib/strands.js` | SVG strand generator: seeded, deterministic, ≤ 12 paths on phones |
| `lib/scheme.js` | `data-scheme="paper"` per section |

**Performance rules for this concept:**
- The hero text and the static strand poster are in `index.html`, not client-rendered (LEARNINGS; RECIPES "known cost").
- GSAP loads after first paint.
- Strands are inline SVG: no canvas, no WebGL.
- Chapter loops lazy-load 800 px ahead, and only on a 4G connection (`connection.effectiveType`) without Save-Data.
- At most 2 font families above the fold.

**Targets:**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- CRO checklist ≥ 16/20, no ★ failed.
- No horizontal overflow at 390 px.
- Works in Safari, Chrome and Firefox.
