# Artilect Designs — Design Direction: **As Built**

> Status: approved to build, 2026-10-31 (owner: "build it here", new copy in artilect-revamp). Every agent building this site reads this file first. It is locked once the owner approves it.
> Scope: homepage only (`/`). Facts come only from `../source/` and `site/src/data/`; any exception is listed in §6.
> Research: `../research/design-consultancy-references.md`. Audit: `../audit/report/SUMMARY.md`, `home.md`, `services.md`.

## 1. Concept

**As Built.** One real Artilect project moves from plan to render to built room under the visitor's thumb, and each transformation is a service.

| Scroll state | What the visitor sees | Service explained |
|---|---|---|
| Plan | The real plan, white lines on black | Frame 0: all three services named and linked |
| Plan → Render | The plan tilts into a floor and the room rises out of it | **01 Interior Design** |
| Render → Built | A hairline seam crosses the same counter, render on one side, real photo on the other | **02 Project Management** |
| Built → Thread | The seam turns back to the first decision and shows where sustainability decisions sit in the same room | **03 Sustainability** |

"As-built" is the studio's own trade word: "as-built handover pack", "as-built commentary" (`content/design-pm.md`).

**Why it fits this brand, from evidence**

| Evidence | Source |
|---|---|
| "A drawing is only a promise until it is built." | `content/about.md`, Design intent card |
| "then we make sure they get built exactly as imagined" | `content/home.md` |
| "bridges the gap between approved drawings and built reality" | `content/design-pm.md` |
| "made early, and protected all the way to handover" | `content/sustainability.md` |
| "The Green Thread": one thread from strategy to certification | `content/sustainability.md` |
| The intro loader already draws a line on black, so frame 0 continues it | `IntroLoader.tsx`, `globals.css` |
| Hairlines, sharp corners and mono labels already read as a drawing sheet | `audit/report/SUMMARY.md`, What to keep |

**The discovery that makes it real.** A true plan → render → built set exists, and it is warm and low-key on the inside.

| Candidate | Check | Verdict |
|---|---|---|
| **JTJ Al Rawdah, KSA** | Company profile p.14 has the plan and renders, p.7 has more renders, both captioned Al Rawdah. Exterior renders match `COMPLETED PROJECT/IMG-20251022-WA0002, 0003`: pink wing canopy, roof letters, palm, embossed logo wall with two chairs. Interior render matches `WA0008, 0009`, which are `media/completed/completed-05, 06`: stone back wall, oval pendants, LED timber counter, pink merchandise shelves, framed gallery with the same prints | **Same project. Used.** |
| Key, Saadiyat Island | Elevations and renders match. No built photo exists, and `projects.json` calls it "a café concept" | Render stage only. Stays in Work |
| Aggreko | Same project, **different rooms**: renders show reception, lounge, pantry; built photos show open plan and boardroom. Also blue-sky daylight | **Not a pair.** Do not morph |
| Marina Mall | Film and opening photos show a different shopfront and palette | Not a pair |
| Calidus | Status unclear (owner note) | Not used |

Registration test (done in this stage, values in §5): render and built counters line up at scale 2.55 on the pendant row and the LED counter line, so the seam reads as one room.

**Where the "ahead of the market" feel comes from** (pattern numbers from the research file)

| # | Pattern | How it shows up |
|---|---|---|
| 8 | Drawing becomes built space | The whole hero, with a real plan and a real built room rather than line art |
| 1 | Services named in the first screen | Frame 0 |
| 2 | Three worlds stacked by scroll | Three acts on one sticky stage, 0.7 screens each on phone |
| 4 | Chapter index | Persistent 01 02 03 rail on the stage |
| 6, 7 | Giant words, kinetic | Service names go from outline to solid as the seam crosses them |
| 9 | Sustainability as a named thread | The seam itself is the Green Thread |
| 11 | Process as proof | Programme lanes with real durations |
| 14 | One colour change per world | Black → forest ink (`--color-sus-bg`) in Act 3, the scent of `/sustainability` |

The verdict in the research file is met directly: clarity and spectacle are the same element.

**Rejected**

| Concept | Premise | Hero moment | Palette | Why rejected |
|---|---|---|---|---|
| **The Thread** | One teal line drawn by scroll runs the whole page | Line draws plan, punch list and LEED path | Mono + teal | Decoration if alone, no imagery, and over-weights one service of three. Its best part survives as the seam |
| **Three Worlds** | Three service panels stack up, LPAS style | Panels slide over each other | Colour field per service | Clear but a card deck, not a transformation. Fits any firm, proves nothing about delivery, and PM and Sustainability would need imagery that does not exist |

## 2. Tokens

The client's identity is locked. No new fonts, no new accent. The engine's "avoid Inter" rule does not apply (owner brief). Warmth comes from photographs only, never from UI colour.

```css
/* Home only: scope to .as-built, do not add to @theme. All values exist or are sampled as noted. */
.as-built {
  /* surfaces */
  --bg:          var(--color-ink);        /* #0a0a0a stage, Work, Contact */
  --ink:         #ffffff;                 /* 19.8:1 on --bg */
  --metal:       #a3a3a3;                 /* secondary text, 7.85:1 on --bg (= --color-ai-muted) */
  --haze:        rgba(255,255,255,.14);   /* hairlines on dark */
  --accent-line: var(--color-brand);      /* #00c09f the seam/thread, 8.52:1 on --bg */
  --focus:       var(--color-paper);      /* matches .bg-ink ring */

  /* stage only */
  --asb-shadow:  #1f1a17;  /* scrim under copy. Sampled: completed-03 shadow #1f1a17, completed-05 #201b1b */
  --asb-forest:  var(--color-sus-bg);  /* #0a0f0d Act 3 ground, scent of /sustainability */
  --asb-plan:    #e6ebe8;  /* plan linework */

  /* type: already loaded in layout.tsx */
  --display: var(--font-inter);       /* weight 200, tracking -0.035em */
  --body:    var(--font-inter);       /* weight 300–400 */
  --mono:    var(--font-geist-mono);  /* 11px, uppercase, .2–.3em */

  /* motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;
}
```

| Role | Value | Check |
|---|---|---|
| White on teal CTA | `bg-brand-cta` `#00806a` | 4.89:1, AA |
| Teal text or line on ink | `#00c09f` on `#0a0a0a` | 8.52:1 |
| Teal on warm shadow | `#00c09f` on `#141210` | 8.04:1 |
| Sampled photo range | `#251d16`, `#1f1a17`, `#47372a`, `#2d1f16` | Warm-black. All plates must stay in this temperature |

| Display scale | 390 px | 1440 px |
|---|---|---|
| H1 | 36 px / 1.08 (30 px at ≤ 680 px tall) | `clamp(3rem, 5.6vw, 5.5rem)` |
| Service word | 50 px, "Project / Management" on two lines | `clamp(3.1rem, 9.2vw, 8.5rem)`, one line |

"Sustainability" needs about 6.7 em in Inter 200, so 50 px fits 342 px. Test all three real words at 360 and 390 before lock.

Refero check: not possible. `library/references/refero/catalog.json` is empty by design (robots.txt bars our agent, manual capture only). Contrast above was computed instead.

**Logo:** existing header logo and `ArtilectWordmark.tsx`. Never redraw.

## 3. Motion principles

Completed by `revamp-motion-director`, 2026-10-31. Where §3–4 differ from §1, §2, §5 or §7, §3–4 win: see "Changes to the art direction" at the end of §4.

| Principle | Rule |
|---|---|
| Tone | Drafting-table precise. Linear scrub on the seam, `--ease-out` on entrances. Nothing bounces, nothing overshoots |
| One hero | The As Built stage is the only hero moment. Everything after it is a quiet reveal, plus one CSS-only section change (§4.6) |
| Motion must explain | Each stage transformation is a service. If removing a move loses no meaning, it does not ship |
| Properties | `transform`, `opacity`, `clip-path` only. No `background-color`, no `filter`, no blur tween, no WebGL, no scrubbed video, no preloader change |
| Stage technique | `position: sticky` in a tall runway plus one GSAP ScrollTrigger timeline. Never `pin` |
| Phones first | Same timeline on phone, shorter runway. Rails are native snap. Nothing depends on hover |
| Progressive | The server HTML is the readable stacked page. Motion is an enhancement added by a gate (below) |
| Tokens in GSAP | `--ease-out` = `expo.out`, `--ease-inout` = `power2.inOut` (closest built-in, CustomEase adds weight). Scroll-bound beats are `none` unless a row says otherwise |

### Scroll and stack facts in this repo (checked in code)

| Fact | Evidence | Consequence |
|---|---|---|
| GSAP is in `package.json`, but **nothing in `src/` imports it** | grep | The stage is GSAP's first use. Its 46.2 KB gz is a real new cost, so it loads through dynamic `import()` |
| **No Lenis to ScrollTrigger bridge exists** | grep for `ScrollTrigger.update`, `gsap.ticker`: none | Add it in the stage island, not in `SmoothScroll.tsx` |
| Lenis runs `autoRaf` (ReactLenis default) and moves the real window scroll | `lenis-react.mjs` | No `scrollerProxy`, no `gsap.ticker` drive, no `lagSmoothing(0)`. A second `raf` would double-drive it |
| **`syncTouch: true` is on, so phones are not on native scroll today** (§7 assumed they were) | `SmoothScroll.tsx:83` | A mostly sideways swipe with any vertical delta hits `preventDefault` and scrolls the page. Rails and CSS snap both break. Fixed below, home only |
| `Rise` renders `opacity-0 blur-[8px]` in server HTML | `Rise.tsx:51` | **Without JS, anything inside `Rise` is invisible.** New home sections must not use it. Same for `Gallery` `curtain`, which stays `scale-y-100` without JS |
| `src/lib/motion.ts` is Framer variants, used only by `Reveal.tsx` | grep | Do not extend it. Keep home free of Framer: no `Reveal`, `ParallaxImage`, `ProcessTimeline` |
| View Transitions were removed on purpose | `next.config.ts`, `layout.tsx` comments | Research pattern 13 (panel grows into service page) is **dropped**. The intro loader is the page transition |
| `IntroLoader` covers first paint and intercepts internal clicks | `IntroLoader.tsx` | Stage links need no special handling. Frame 0 has no JS entrance |
| No `overflow-x` on `html`, `body`, `main` | `layout.tsx`, `globals.css` | Sticky works. Never add `overflow: hidden` to any stage ancestor; use `overflow: clip` on the stage itself |
| The engine's `lib/motion.js` helpers do not exist here | Next project | Local equivalents below |

### The gate: one class, three outcomes

Server HTML has no `asb-live` class, so it renders the stacked page. An inline script at the top of `AsBuiltStage` adds the class before paint, the same way the intro gate does.

```ts
export const ASB_GATE = `try{var d=document.documentElement,m=function(q){return matchMedia(q).matches},c=navigator.connection;
if(m('(prefers-reduced-motion: no-preference)')&&m('(min-height: 560px)')&&!(c&&c.saveData)){d.classList.add('asb-live');
setTimeout(function(){if(!window.__asbReady)d.classList.remove('asb-live')},5000)}}catch(e){}`;
```

| Visitor | `asb-live` | Result |
|---|---|---|
| Normal | Added before paint, `window.__asbReady = true` once the timeline is built | Sticky stage |
| No JS | Never | Stacked page, all copy and links, nothing hidden |
| Reduced motion, Save-Data | Never | Stacked page. Final frames |
| Landscape phone, height under 560 px | Never | Stacked page |
| GSAP chunk fails or takes over 5 s | Removed by the timer | Falls back to stacked page |
| Client navigation back to `/` | Inline script does not rerun, so the island runs the same test on mount and removes the class on unmount | Switch happens under the loader panel |

**All hide-before-reveal CSS is scoped to `html.asb-live`.** That is how every line of copy stays visible with no JS.

### One DOM, two layouts

There is one copy of every word. CSS decides the layout, so no text is duplicated and nothing is rendered by JS.

```
<section id="as-built" class="as-built">          runway
  <script> ASB_GATE                               inline, first child
  <span class="asb-snap" style="--p:.325"> ×4     phone snap anchors, aria-hidden
  <div class="asb-stage">                         sticky, 100svh, overflow: clip
    ground: .asb-ink  .asb-forest                 two stacked layers, opacity only
    <div class="asb-f0"> H1, subtitle, 3 links, See our work, plan figure
    <article id="act-1"> figure: render            | copy block, H2, CTA
    <article id="act-2"> figure: built + render + seam | copy block, H2, CTA
    <article id="act-3"> figure: ghost + teal plan | copy block, H2, CTA
    <div class="asb-one"> H2, 3 strip links
    <div class="asb-rail" aria-hidden> 01 02 03, visual only
```

| | Stacked (default) | `html.asb-live` |
|---|---|---|
| Runway | Normal flow | Phone `height: 430svh`; ≥ 768 px `height: 500svh`; `position: relative` |
| Stage | Normal flow | `position: sticky; top: 0; height: 100svh; overflow: clip` |
| Articles, One Studio | Stacked blocks in DOM order | `position: absolute; inset: 0`, opacity 0 |
| Act figures | Show final frame | Stacked in the plate box |
| Approach | `margin-top: 0` | `margin-top: -100svh; position: relative; z-index: 2` (§4.6) |

### Scroll lengths

Timeline travel excludes the last 100svh of the runway, which belongs to the Approach sheet rising over the parked stage.

| | Phone (< 768 px) | Desktop (≥ 768 px) |
|---|---|---|
| Runway height | 430svh | 500svh |
| Timeline travel | **2.3 screens**, 230svh = 1,941 px at 844 | **3.0 screens**, 300svh = 2,700 px at 900 |
| Sheet rise | 100svh = 844 px | 100svh = 900 px |
| Added to page length | 330svh = 2,785 px, matches §5 budget | 400svh = 3,600 px |
| Scrub | `scrub: 0.25`, native scroll | `scrub: true`, Lenis already smooths. Touch tablets use `0.25` (test `pointer: coarse`) |

Pixel figures are for 844 and 900 tall screens, for reference only. Build everything in `svh`. ScrollTrigger: `trigger: runway, start: "top top", end: () => "+=" + stage.offsetHeight * (phone ? 2.3 : 3), invalidateOnRefresh: true`.

### Master beat map (replaces the starter map)

One `gsap.timeline()` with total duration 1, `ease: "none"`, so positions below equal scroll progress. Holds are overlapped by copy entrances and exits, so each act's copy is readable for longer than its hold.

| Progress | Phone px | Desktop px | Beat | State |
|---|--:|--:|---|---|
| 0–.07 | 0–136 | 0–189 | Frame 0 exit | Frame 0 copy leaves, plan stays |
| .07–.27 | 136–524 | 189–729 | **Walls Rise** | Plan to floor, render wipes up |
| .27–.38 | 524–738 | 729–1,026 | Hold 1 | Act 1 live |
| .38–.46 | 738–893 | 1,026–1,242 | **Seam in** | x 1 → .54 |
| .46–.58 | 893–1,126 | 1,242–1,566 | Seam park, Hold 2 | x .54 → .46, the money shot, Act 2 live |
| .58–.64 | 1,126–1,242 | 1,566–1,728 | Seam out | x .46 → 0 |
| .64–.76 | 1,242–1,475 | 1,728–2,052 | **Thread** | Seam returns, x 0 → 1 |
| .76–.87 | 1,475–1,689 | 2,052–2,349 | Hold 3 | Act 3 live |
| .87–.95 | 1,689–1,844 | 2,349–2,565 | **One Studio** | Strips assemble |
| .95–1 | 1,844–1,941 | 2,565–2,700 | Rest | Exit frame parked |
| then 100svh | 844 | 900 | Sheet rise | Approach covers the stage |

| Act | Copy in | Live, takes pointer events | Copy out | Rail shows |
|---|---|---|---|---|
| Frame 0 | Static | 0–.03 | 0–.07: `y 0 → -24`, opacity 1 → 0 | none |
| 1 | .23–.27: `y 20 → 0`, opacity 0 → 1 | .25–.39 | .38–.41: `y 0 → -16`, opacity 1 → 0 | 01 from .07 |
| 2 | .43–.46 | .44–.59 | .58–.61 | 02 from .38 |
| 3 | .72–.76 | .73–.88 | .87–.89 | 03 from .64 |
| One Studio | .87–.95 | .90–1 | none, stays parked | all three from .87 |

Hidden acts keep `opacity: 0` and `pointer-events: none`, **never `visibility: hidden`**, so their links stay in the tab order.

**Keyboard:** `focusin` on an act scrolls to its hold centre (`lenis.scrollTo(y, { immediate: true })`, else `window.scrollTo`). Frame 0 = 0, Act 1 = .325, Act 2 = .52, Act 3 = .815, One Studio = .975.

**Phone hold capture.** A 214 px hold is smaller than one thumb swipe, so a flick would skip the copy. Native CSS snap fixes this with no JS: one swipe plays one transformation and lands on the copy.

```css
@media (max-width: 767px) and (pointer: coarse) {
  html.asb-live { scroll-snap-type: y proximity; }
  .asb-snap { position: absolute; top: calc(var(--p) * 230svh); width: 1px; height: 1px; scroll-snap-align: start; }
}
```

| Anchor `--p` | .325 | .52 | .815 | .975 |
|---|--:|--:|--:|--:|
| Scroll y at 844 | 631 | 1,009 | 1,582 | 1,892 |

Unverified: `proximity` differs between iOS Safari and Chrome. Test on a real iPhone first. If it jerks or traps, delete the snap and raise phone travel to 2.7 screens (runway 470svh, about 340 px more page, still inside the 2,600 px headroom).

### Local helpers (new, in `site/src/components/home/`, brand-only)

| Helper | Signature | Behaviour | Replaces |
|---|---|---|---|
| `useStageTimeline` | `useStageTimeline(rootRef)` | Dynamic-imports GSAP, wires Lenis, builds `gsap.matchMedia()` branches, sets `__asbReady`, cleans up | `scrub()`, `mm` |
| `usePlayInView` | `usePlayInView(ref, { threshold = .5, replay = true, tap = true })` | One IntersectionObserver. Adds `.is-in` at threshold, removes it on exit so the CSS scene replays, tap replays unless the tap hit a link | `playInView` |
| `<Settle>` | `<Settle as delay threshold={.2}>` | Server-visible reveal. Adds `.is-in` once. Hidden state is scoped to `html.asb-live`. Rises 24 px over `--t-slow` with `--ease-out`. No blur | `[data-reveal]`, safe `Rise` |

All three use CSS for scenes, so only the stage needs GSAP. Do not add these to the engine yet; the gate pattern is worth lifting after this build proves it.

### Lenis bridge (inside `useStageTimeline`)

```ts
const lenis = useLenis();                     // from "lenis/react"
// after: const { gsap } = await import("gsap"); const { ScrollTrigger } = await import("gsap/ScrollTrigger");
gsap.registerPlugin(ScrollTrigger);
const coarse = matchMedia("(pointer: coarse)").matches;
const prevSync = lenis?.options.syncTouch;
if (lenis && coarse) lenis.options.syncTouch = false;   // native touch scroll, home only
const off = lenis?.on("scroll", ScrollTrigger.update);
// cleanup: off?.(); if (lenis && coarse) lenis.options.syncTouch = prevSync!; mm.revert();
```

Lenis reads `options.syncTouch` per gesture, so this takes effect at once and leaves other pages unchanged. Do not edit `SmoothScroll.tsx`. Call `ScrollTrigger.refresh()` after `document.fonts.ready` and after the plates decode.

## 4. Signature moments

Eight moments. 1–4 are one timeline on one stage. 5 rides on it. 6–8 are quiet.

| # | Moment | Where | Technique | Cost |
|---|---|---|---|---|
| 1 | Walls Rise | Stage, Interior Design | ScrollTrigger scrub, nested 3D wrappers, `clip-path` | Shared stage JS, plan + render |
| 2 | The Site Seam | Stage, Project Management | Same timeline, `clip-path` + `transform` by `quickSetter` | Built plate |
| 3 | The Thread | Stage, Sustainability | Same timeline, opacity ground, seam returns | Ghost, teal plan, swatches |
| 4 | One Studio | Stage exit | Same timeline, strip wipes | No new media |
| 5 | Outline to Solid | All three H2s | `clip-path` on the real heading | Near zero |
| 6 | Programme Lanes | Approach | CSS sticky sheet rise, then `usePlayInView` | About 0.5 KB JS |
| 7 | Proof Rails | Work | CSS snap, `usePlayInView`, CSS curtain | About 0.3 KB JS |
| 8 | Promise Kept | Trust | `<Settle>`, masked CSS line rise | Near zero |

Stage JS total: GSAP + ScrollTrigger 46.2 KB gz (lazy), island about 4 KB gz (estimate).

### Stage layers

| Layer | Phone box | Desktop box |
|---|---|---|
| Plate | Full width, top 0, `height: calc(100svh - var(--asb-copy-h))`, min 240 px, `--asb-copy-h: 392px` | Right-aligned, width `min(1180px, 82vw)`, full height |
| Seam | 1 px teal, full plate height, `translate3d` only | 1 px teal plus a 2 px outer glow as a static gradient |
| `seam.x` | 1 = right plate edge, 0 = left | Same |

A single proxy `{ x }` drives the seam. An `onUpdate` writes the seam transform, the render clip and the word clip with `gsap.quickSetter`. Do not use a CSS variable for this: changing a variable on the stage recalculates style for the whole subtree on every frame.

Promotion: add `will-change: transform, opacity` to plates only while the stage is in view (`toggleClass` on the ScrollTrigger). Decode before first use: `img.decode()` on each plate at idle, or the first reveal stalls.

### 4.1 Walls Rise (Interior Design)

**Where:** the first scroll. The plan on black spins and tips over into a floor, the camera drops onto the counter, and the render climbs out of the floor behind a teal line.

**Frame 0 cue (before scroll):** the loader's line carries on. A 1 px teal seam at the plate's right edge draws `scaleY 0 → 1`, `--t-slow`, `--ease-inout`, delay 1,500 ms to clear the loader. CSS keyframe under `html.asb-live`, compositor-only, gone by .07. Not on the plan or H1, so it cannot delay LCP.

**Trigger:** scroll .07–.27. 388 px on phone, 540 px on desktop.

| Element | Property | From → to | Range | Ease |
|---|---|---|---|---|
| `.asb-plan-tilt` (outer) | `rotationX`, with `transformPerspective` 700 phone / 1,400 desktop | 0 → 62° | .07–.27 | `power2.inOut` |
| `.asb-plan-spin` (inner) | `rotation` | 0 → 180° | .07–.27 | `power2.inOut` |
| `.asb-plan-spin` | `scale` | 1 → 2.2 phone / 2.0 desktop | .07–.27 | `power2.inOut` |
| `.asb-plan-tilt` | `yPercent` | 0 → 12 | .07–.27 | `power2.inOut` |
| Plate (desktop only) | `clip-path` | `inset(0 0 0 L%)` → `inset(0)`, L = `1 - .6 × vw / plateWidth` (26.8 at 1440), from the 60 % frame 0 plan to the full plate. Recompute on refresh | .07–.20 | `none` |
| `.asb-render` | `clip-path` | `inset(100% 0 0 0)` → `inset(0% 0 0 0)` | .14–.27 | `none` |
| `.asb-render img` | `scale` | 1.06 → 1 | .14–.30 | `none` |
| Horizontal seam | `yPercent` of plate, opacity at end | 100 → 0, then opacity 1 → 0 at .27–.29 | .14–.27 | `none` |
| `.asb-plan-tilt` | `autoAlpha` | 1 → 0 | .26–.27 | `none` |
| Detail line (three pillars) | `y`, opacity | `12 → 0`, 0 → 1 | .23–.27 | `expo.out` |

Use **two nested wrappers**. GSAP applies Z rotation outside X rotation on one element, which spins the tilted plane on screen instead of spinning the plan on its floor. `transform-origin` on both is the counter's centre in the crop, set as `--plan-focus: x% y%` once `plan-ink` exists.

**Library and why:** GSAP timeline. Scroll has to own a multi-step sequence across layers, and CSS scroll-driven animation is keyframes only and still flagged in Firefox (`library/references/motion-dev/README.md`).

**Phone translation**

| Row | Value |
|---|---|
| Technique < 768 px | Same scrub, same keyframes. Perspective 700, scale 2.2, no plate clip. `plan-ink-phone` building crop |
| Trigger | Scroll, one swipe from Frame 0 to the snap at 631 px |
| Duration | 388 px of scroll, about 0.5–0.8 s at thumb speed (estimate) |
| Payoff frame | Render fills the plate, teal line gone, `Interior Design` solid, CTA live |
| Reduced-motion frame | Act 1 stacked: render, word solid, all copy |

**Cost:** plan and render plates. LCP risk: none, the plan is static until scroll.

### 4.2 The Site Seam (Project Management)

**Where:** a vertical teal line enters from the right and stops in the middle of the counter. Render on the left, real photo on the right, one room. Mono labels `Render` and `Built` ride either side of it. This is the screenshot frame.

**Trigger:** scroll .38–.64. 505 px on phone, 702 px on desktop.

| Element | Property | From → to | Range | Ease |
|---|---|---|---|---|
| Proxy `seam.x` | Number | 1 → .54 | .38–.46 | `none` |
| Proxy `seam.x` | Number | .54 → .46 | .46–.58 | `none` |
| Proxy `seam.x` | Number | .46 → 0 | .58–.64 | `none` |
| Seam | `x` px | `seam.x × plateWidth` | Written on update | |
| `.asb-render` in Act 2 | `clip-path` | `inset(0 ${(1 - x) * 100}% 0 0)` | Written on update | |
| `Render` / `Built` labels | Opacity | 0 → 1, 1 → 0 | .44–.46, .58–.60 | `none` |
| Caption word | Text swap, crossfade `--t-fast` | `Render` → `Built` | At x < .5 | Class toggle |

The seam deliberately crawls through Hold 2 and never stops dead, so the room keeps moving while the copy is read.

| Register mark | Ticks at | State at the park |
|---|---|---|
| Material approval | x < .80 | Ticked |
| Shop drawing review | x < .60 | Ticked |
| Site inspection | x < .40 | Open |
| Snag sign-off | x < .20 | Open |

Tick = class toggle, teal square scale 0 → 1, `--t-fast`, `--ease-out`. Reversible when scrolling up. Two of four at the park is the point: the job is mid-way, and the last two land as the built room takes over. Label stays `What we check`, no project claim.

**Library and why:** `quickSetter` on one proxy keeps seam, image and word locked to the same value with no style recalculation.

**Phone translation**

| Row | Value |
|---|---|
| Technique < 768 px | Same scrub. Right-side crop (`object-position: 100% 50%`). Marks become a 4-row list at plate lower left on `--asb-shadow` at .72, 11 px mono, 22 px rows, instead of desktop's marks at true x positions |
| Trigger | Scroll, one swipe to the snap at 1,009 px, seam parked at x ≈ .5 |
| Duration | Seam in 155 px, park 233 px, out 116 px |
| Payoff frame | **Same as desktop:** half render, half built, teal line on the counter, two marks ticked |
| Reduced-motion frame | Act 2 stacked, static split: `clip-path: inset(0 50% 0 0)` on render, seam at 50 %, all four marks ticked |

**Cost:** built plate. LCP risk: none. Watch the 4× CPU figure, since this is the busiest beat. If long frames exceed 10 %, replace `clip-path` with paired counter-translates (`overflow: clip` box moves `x`, image moves `-x`).

### 4.3 The Thread (Sustainability)

**Where:** the seam reverses and runs back across the room. Behind it the room goes dark and green, the plan returns in teal, five decision tags land as it passes, and three material swatches rise. "It was there from the start."

**Trigger:** scroll .64–.76. 233 px on phone, 324 px on desktop.

| Element | Property | From → to | Range | Ease |
|---|---|---|---|---|
| Proxy `seam.x` | Number | 0 → 1 | .64–.76 | `none` |
| `.asb-thread` (ghost + teal plan) | `clip-path` | `inset(0 ${(1 - x) * 100}% 0 0)` | Written on update | |
| `.asb-forest` ground | Opacity | 0 → 1 | .64–.76 | `none` |
| Teal plan | Opacity | .35 → .7 | .70–.78 | `none` |
| Seam | Opacity | 1 → 0 | .76–.78 | `none` |
| Swatches ×3 | `y`, opacity | `24 → 0`, 0 → 1 | .70–.74, .71–.75, .72–.76 | `expo.out` |

| Tag | layout | lighting | materials | MEP | procurement |
|---|--:|--:|--:|--:|--:|
| Lands at x > | .18 | .34 | .50 | .66 | .82 |

Tag landing = class toggle, `y 8 → 0`, opacity 0 → 1, `--t-fast`, `--ease-out`.

**Why the ground alone is not the move:** `#0a0f0d` on `#0a0a0a` is 1.02:1, invisible. The visible change is the plate. Ground moves to `--color-sus-surface` (`#101713`, 1.09:1), plus the existing `.sus-grain` overlay.

**Library and why:** opacity on a second ground layer is compositor-only. A `background-color` tween would repaint the full stage.

**Phone translation**

| Row | Value |
|---|---|
| Technique < 768 px | Same scrub. Tags in 2 rows at plate top, swatches in a row of 3 at plate bottom, each `(100vw - 56px) / 3` wide. `plan-thread-phone` |
| Trigger | Scroll, one swipe to the snap at 1,582 px |
| Duration | 233 px of scroll, about 0.3–0.5 s (estimate) |
| Payoff frame | Dark ghost room, teal plan, five tags, three swatches, `Sustainability` solid, CTA live |
| Reduced-motion frame | Act 3 stacked: ghost, teal plan at .7, tags, swatches with `Concept visualization`, caption `Where the decisions sit · Illustrative` |

**Cost:** ghost, new teal plan, three swatches. Keep the `Illustrative` and `Concept visualization` labels visible in the frame. Tag labels must never imply a Rawdah LEED claim (§6).

### 4.4 One Studio

**Where:** three strips close over the stage: plan, built, thread. Each is a link with its service name. `One studio.` lands above them.

**Trigger:** scroll .87–.95. 155 px on phone, 216 px on desktop. Rests until 1.

| Element | Property | From → to | Range | Ease |
|---|---|---|---|---|
| Strip 1, plan | Phone `yPercent` 100 → 0. Desktop `clip-path` `inset(100% 0 0 0)` → `inset(0)` | | .87–.91 | `power2.out` |
| Strip 2, built | Same | | .885–.925 | `power2.out` |
| Strip 3, thread | Same | | .90–.94 | `power2.out` |
| `One studio.` | `y`, opacity | `24 → 0`, 0 → 1 | .91–.95 | `expo.out` |
| Rail | Opacity | 1 → 0 | .93–.95 | `none` |

Desktop: three equal columns, full height. Hover: image `scale 1.05` over 900 ms `--ease-out`, as `Gallery`. Focus shows the same state. Name is always visible, never hover-only.

**Phone translation**

| Row | Value |
|---|---|
| Technique < 768 px | Three stacked rows, each `(100svh - 170px) / 3`, rising from the bottom in the same stagger. Press: `scale(.97)` on tap, `--t-fast` |
| Trigger | Scroll, one swipe to the snap at 1,892 px |
| Duration | 155 px of scroll, about 0.3 s (estimate) |
| Payoff frame | `One studio.` over three full-width links, clear of the 56 px bar |
| Reduced-motion frame | Stacked: `One studio.`, three static strips |

**Cost:** none new. Reuses plates at strip crop.

### 4.5 Outline to Solid

**Where:** each giant service word starts as a hairline and fills with white behind the teal line: drawn, then built.

| Word | Solid layer `clip-path` | Range | Sync |
|---|---|---|---|
| Outline appears | Opacity 0 → 1 | Act 1 .10–.14, Act 2 .38–.42, Act 3 .64–.68 | Scrub |
| Interior Design | `inset(100% 0 0 0)` → `inset(0)`, bottom up | .14–.24 | Own timing. The rising seam crosses a word at the plate edge too quickly to sync |
| Project Management | `inset(0 0 0 W%)` where W follows `seam.x` | .38–.64 | Exact, written with the seam |
| Sustainability | `inset(0 W% 0 0)` where W follows `seam.x` | .64–.76 | Exact, written with the seam |
| Exit | Opacity with its act | See beat map | |

W is computed in stage px, because the word and plate differ in width on desktop: `W = clamp(0, (seamStageX - wordLeft) / wordWidth, 1)`. Measure once per refresh.

The real `<h2>` is the solid layer. The outline is an `aria-hidden` sibling, so there is one text copy (H-26). In stacked mode the outline is `display: none`.

Check first: Inter is a variable font, so `-webkit-text-stroke` may show internal contour overlaps at weight 200. If it does, use solid `--haze` text in place of the outline.

**Phone translation**

| Row | Value |
|---|---|
| Technique < 768 px | Same clip. Word 50 px, `Project / Management` on two lines, clip spans both |
| Trigger | Scroll, same as seam |
| Duration | Same as seam |
| Payoff frame | At the park: `Project Management` half outline, half solid, split at the seam |
| Reduced-motion frame | Solid, no outline |

**Cost:** near zero. Test all three words at 360 and 390.

### 4.6 Programme Lanes (Approach)

**Where:** the paper Approach sheet slides up over the parked One Studio frame with a 1 px teal top edge, the Thread leaving the stage. Then a teal line runs through the delivery phases.

**Sheet rise:** CSS only, the last 100svh of the runway. `margin-top: -100svh`, `z-index: 2`, `border-top: 1px solid var(--color-brand)`. No JS. The stage stays stuck beneath until covered. Stacked mode: normal flow.

| Line | Desktop | Phone |
|---|---|---|
| Scene | Three lane hairlines draw left to right: `scaleX 0 → 1`, origin left, `--t-slow`, `--ease-inout`, lane stagger 120 ms. Lane items `<Settle>`, 60 ms per phase | Each of 6 rows: left line `scaleY 0 → 1`, origin top, `--t-base`, `--ease-inout`. Items rise 12 px, 60 ms stagger |
| Trigger | `usePlayInView(section, { threshold: .4 })` | `usePlayInView(row, { threshold: .5 })`, one observer. Replays on re-entry. Tap replays |

**Library and why:** CSS plus one IntersectionObserver. GSAP adds nothing here.

**Phone translation**

| Row | Value |
|---|---|
| Technique < 768 px | Same sheet rise. Per-row scene instead of the horizontal lanes |
| Trigger | Row ≥ 50 % in view |
| Duration | 600 ms line, about 800 ms with items |
| Payoff frame | Teal line down all six rows, all items visible |
| Reduced-motion frame | Lines drawn, items visible, sheet in normal flow |

**Cost:** about 0.5 KB JS. Dropping GSAP from this section keeps it off the scrub path.

### 4.7 Proof Rails (Work)

**Where:** real built work, then renders and films, on tactile rails. A curtain lifts off each tile as it arrives.

| Line | Desktop | Phone |
|---|---|---|
| Layout | 12-col grid, lead 7 cols, rails with prev/next buttons | Full-width lead, then rails at 78vw |
| Curtain | `scaleY 1 → 0`, origin top, 1,200 ms, `cubic-bezier(.76,0,.24,1)`, as `Gallery`, stagger `(i % 3) × 120 ms` | Same curtain, no stagger, plays per tile as it snaps in |
| Hover / press | Image `scale 1.05`, 900 ms | Press `scale(.97)` |
| Film | Visible play mark, click to play, nothing loads first | Same, tap |

Curtain is `html.asb-live` only and `aria-hidden`, unlike `Gallery`, so no-JS shows every image. Rails: `overflow-x: auto; scroll-snap-type: x mandatory; scroll-snap-stop: normal`, add `data-lenis-prevent-horizontal`, which also lets a desktop trackpad swipe through while vertical gestures on the rail still scroll the page. Progress dots: a 3 px row driven by the same observer.

**Phone translation**

| Row | Value |
|---|---|
| Technique < 768 px | Native snap rail, per-tile curtain, dot row |
| Trigger | `usePlayInView(tile, { threshold: .5, replay: false })`, tile ≥ 50 % in view |
| Duration | 1,200 ms |
| Payoff frame | Tile centred, curtain gone, caption and chip always visible |
| Reduced-motion frame | No curtain, images and play marks visible |

**Cost:** about 0.3 KB JS. No sideways pin. Films load only on tap.

### 4.8 Promise Kept (Trust)

**Where:** a quiet paper ledger. Client names rise line by line, numbers settle.

| Line | Value |
|---|---|
| Names | Each line masked (`overflow: clip`), `yPercent 100 → 0`, `--t-base`, `--ease-out`, stagger 80 ms. Trigger `<Settle threshold={.3}>` |
| Numbers | `<Settle>`, `y 12 → 0`. **The value does not count.** `15+` and `10+` are plain server text. Do not use `CountUp` (H-21) |
| Testimonials, founder | `<Settle>` |
| Contact band | Existing, unchanged |

**Phone translation**

| Row | Value |
|---|---|
| Technique < 768 px | Same, single column |
| Trigger | Block ≥ 30 % in view, plays once |
| Duration | About 1 s for seven names |
| Payoff frame | Ledger complete |
| Reduced-motion frame | Static text |

**Cost:** near zero. `TestimonialsEditorial` and `ContactBand` still use `Rise`, so **without JS their content is hidden today**. See flag F1 below.

### Phone parity table

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 1 | Walls Rise | Scrub, 540 px, plate widens | Scrub, 388 px, full-width plate | Yes | Plan ≤ 120 KB, render ≤ 150 KB |
| 2 | Site Seam | Scrub, marks at true x | Scrub, marks as list, snap to the park | Yes, identical split | Built ≤ 170 KB |
| 3 | The Thread | Scrub, seam returns | Scrub, tags 2 rows, swatch row | Yes | Ghost ≤ 60, teal plan ≤ 40, swatches ≤ 90 KB |
| 4 | One Studio | 3 columns, clip wipe | 3 rows, rise | Yes | 0 |
| 5 | Outline to Solid | Clip synced to seam | Same, word on 2 lines | Yes | 0 |
| 6 | Programme Lanes | Sheet rise, horizontal lane draw | Sheet rise, per-row in-view line | Yes | 0.5 KB |
| 7 | Proof Rails | Grid + rails, hover | Snap rail, tile curtain, press | Yes | 0.3 KB, films on tap |
| 8 | Promise Kept | Masked rise | Same | Yes | 0 |

### Large-area check (LEARNINGS 2026-10-31, audit W-6)

The gate proves smoothness, not impact. Share of viewport pixels that visibly change, computed from the boxes above at 390×844 and 1440×900. Confirm with the pixel figures from `motion-parity.js`.

| Moment | Phone | Desktop | > 30 %? | Basis |
|---|--:|--:|---|---|
| Frame 0 → Walls Rise | about 100 % | about 100 % | **Yes** | Plan 54 % (plate) plus copy exit 46 % on phone |
| Site Seam | 54 % + 46 % copy swap | 82 % + copy swap | **Yes** | Plate fully replaced. At 390×657 plate is 40 % |
| The Thread | 54 % + 46 % | 82 % | **Yes**, from the plate | Ground alone counts for nothing: 1.09:1 |
| One Studio | about 100 % | about 100 % | **Yes** | Strips cover the stage |
| Approach sheet rise | 100 % | 100 % | **Yes** | Dark to paper |
| Proof Rails lead tile | about 23 % | about 26 % | No, by design | Quiet |
| Outline to Solid | about 6–12 % | about 11 % | No | Supporting |
| Programme Lanes line | under 5 % | under 5 % | No | Quiet |
| Promise Kept | under 15 % | under 15 % | No | Quiet |

**Result:** 5 large-area moments, all in the first 3,630 px on phone. Phone to desktop ratio on the plate alone is 54 / 82 = .66, above the .60 floor, and copy swaps lift it further. The lower page is intentionally calm. If the critic finds it flat, add a sheet rise to Trust rather than new motion.

### Performance budget (home)

Floors are `library/motion/MOBILE-PARITY.md` §2. Baseline from the audit: mobile Lighthouse 77, LCP 5.7 s, CLS 0, TBT 80 ms. Removing `hero-reel.mp4` removes about 95 % of page weight.

| Measure | Phone | Desktop |
|---|---|---|
| JS: GSAP + ScrollTrigger | 46.2 KB gz, dynamic import, not in first-load | Same |
| JS: Animation beyond GSAP | ≤ 6 KB gz planned, 25 KB cap | Same |
| JS: Framer on home | 0 | 0 |
| Stage media total | **≤ 630 KB** | **≤ 1,055 KB** |
| Plan (LCP) | ≤ 120 KB | ≤ 180 KB |
| Render / built | ≤ 150 / 170 KB | ≤ 260 / 300 KB |
| Ghost / teal plan | ≤ 60 / 40 KB | ≤ 110 / 70 KB |
| Swatches, 3 | ≤ 90 KB | ≤ 135 KB |
| Video in first viewport | None | None |
| Fonts | 2 families, already self-hosted and preloaded by `next/font` (Inter, Geist Mono) | Same |
| LCP element | Frame 0 plan or H1, **both in server HTML**, no entrance animation | Same |
| LCP target | ≤ 2.5 s after the loader fix; see F2 | ≤ 2.5 s |
| Long frames at 4× | ≤ 10 % over 50 ms | |
| CLS / overflow | ≤ 0.1 / 0 px at 390 | ≤ 0.1 |
| Non-LCP plates | `loading="lazy"`, `fetchPriority="low"`, `decoding="async"`. In live mode they sit in the viewport, so they fetch after load at low priority | Same |

Phone and desktop plans differ, so use `getImageProps` with `<picture>` and `<source media="(min-width: 768px)">` so that only one loads, per the Art direction section of `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`. Set `fetchPriority="high"`. Do not use `priority` (deprecated in 16) or `preload` here, as a preload tag would fetch both files. This replaces "preloaded" in §5.

### Media

| Item | Status |
|---|---|
| Stage video | **None.** No `motionsites`-style loop: the concept needs the real plan and rooms, and a loop would add a cost with no explanation in it |
| New AI media | None required. A3 (render upscale) stays as written: Nano Banana Pro only, never a Seedream model |
| **New derived asset:** `plan-thread.webp`, `plan-thread-phone.webp` | From `plan-ink` linework, tinted `#00c09f`, on transparent. No blend mode at runtime |
| `render-counter`, `built-counter` phone crops | Art-direct by `<picture>` or `sizes` so a 3× phone gets no more than 1,170 px wide |
| Phase 2 upsell | A real-time walkthrough of the plan as a WebGL model, only with a commissioned model. Not in this preview |

### Acceptance

| # | Check |
|---|---|
| 1 | With JS off: all three service names, all three CTAs, all copy visible, nothing at opacity 0 (`curl` shows the text) |
| 2 | `prefers-reduced-motion` and Save-Data emulation: stacked page, no sticky |
| 3 | Rail swipe on a real touch device moves the rail, not the page |
| 4 | Leaving `/`: `syncTouch` restored, `asb-live` removed, `scroll-snap-type` gone, other pages unchanged |
| 5 | Tab through the stage: every link is reached, its act scrolls into its hold, focus ring visible |
| 6 | Real iPhone Safari: snap feels right, stage does not jump when the address bar collapses |
| 7 | `motion-parity.js` PASS at the §7 command, with the section `id`s `as-built`, `approach`, `work`, `trust` |
| 8 | Screenshot at progress .52 at 390 and 1440: pendants and LED line continue across the seam |

### Changes to the art direction (§3–4 win)

| # | Was | Now | Why |
|---|---|---|---|
| C1 | Beat map starter | Master beat map above | Holds kept long enough to read, One Studio given time |
| C2 | Seam travels, then holds on built | **Seam parks at mid-plate through Hold 2** | The half-and-half frame is the money shot. The old hold showed only the photo |
| C3 | §7 "Native scroll on phone", §3 "Lenis as configured" | `syncTouch` switched off on home, from the island, for coarse pointers | Those two lines conflicted. `syncTouch` breaks rails and snap |
| C4 | None | Phone CSS proximity snap at holds | A 214 px hold is less than one swipe. Unverified on iOS, with a stated fallback |
| C5 | §2 `--asb-forest: --color-sus-bg` | Use `--color-sus-surface` plus `.sus-grain` | 1.02:1 is invisible; 1.09:1 at least registers. Both tokens exist. Plate carries the impact |
| C6 | §4.3 ghost plan only | Seam returns left to right and wipes Thread in | Keeps "the seam goes back to the first decision" literal, and gives the beat a large-area move |
| C7 | §5 `calc(100svh - 356px)` | `--asb-copy-h: 392px` | Estimate: `Project / Management` on two lines with its 4-line description needs about 393 px. Plate 452 px at 844, 265 px at 657. Measure with real copy, tune this one variable |
| C8 | §5 stage ends at One Studio, Approach follows | Approach sheet rises over the parked stage | Zero-JS, 100 % area, no net page length |
| C9 | Research pattern 13, page transition | Dropped | The loader is the transition; VT was removed for artifacts |
| C10 | §5 asset list | Adds `plan-thread` | Teal plan without a runtime blend mode |
| C11 | Register marks `tick as it passes`, stats `settle on their value` | Two of four ticked at park; stats do not count | Tells mid-job story; fixes H-21 |
| C12 | §7 `Refresh after images settle` | Plus `img.decode()` and `will-change` only in view | Avoids a stall at first reveal |
| C13 | §5 frame-0 plan "preloaded" | `<picture>` with `fetchPriority="high"` | A preload tag would fetch both art-directed files |

### Flags (out of scope, not touched)

| # | Flag | Suggested handling |
|---|---|---|
| F1 | `TestimonialsEditorial compact` and `ContactBand` use `Rise`, so no-JS hides both. §1's rule covers stage copy, but §5 reuses these on home | Additive `Rise` change: visible in server HTML, hidden only under a JS class. Leaves other pages visually identical. Needs caller's call |
| F2 | H-11 logo hold. The plan or H1 should now be the LCP element even under the black overlay, since LCP ignores occlusion and both are larger than the logo. That could fix most of the 5.7 s without touching the loader | Measure after build. Do not assume |

## 5. Pages

Route: `/` (`../client.json`).

### Home: journey and budget

| Step in owner brief | Section | Height at 390×844 |
|---|---|---:|
| Brand, positioning, what we do | 2 Frame 0 | in the stage |
| Three services | 2 Acts 1–3 + One Studio | Stage total about 2,800 px |
| Approach and delivery | 3 Approach | about 1,050 px |
| Recent projects and capabilities | 4 Work | about 1,500 px |
| Trust | 5 Trust | about 1,550 px |
| Enquiry | 6 Contact | 770 px |
| | 7 Footer, unchanged | 1,214 px |
| **Total** | Target ≤ 11,500 | **about 8,900 px**, about 2,600 px of headroom |

Chapter rhythm: dark stage → paper Approach → dark Work → paper Trust → dark Contact → paper footer.

### Home: section table

| # | Section | Content (source) | Layout | Motion |
|---|---|---|---|---|
| 1 | Header, drawer, intro loader | Unchanged | Unchanged | Unchanged |
| 2 | **As Built stage** (new `AsBuiltStage`). Pattern: KK `hero-eclipse` runway plus Underneat `day-to-night` scheme swap, rebuilt | Frame 0, three acts and One Studio, exact copy below | Sticky, 100svh, full-bleed on `--bg` | §4.1–4.5 |
| 3 | **Approach** (new `ProgrammeLanes`) | Statement + six phases, table below | Paper. Desktop: 6-column programme with 3 lanes on hairlines. Phone: 6 stacked rows, each listing its 2–3 lane items | §4.6 |
| 4 | **Work** (new `WorkIndex`). Pattern: KK `orbit-rail` | Built rail, Before It Is Built rail, tables below | Dark. Desktop: 12-col grid, lead tile 7 cols. Phone: full-width lead tile, then snap rails at 78vw | §4.7 |
| 5 | **Trust** (new `TrustLedger`, plus existing `TestimonialsEditorial compact`) | Clients, numbers, both testimonials verbatim, founder | Paper, hairline ledger | §4.8 |
| 6 | Contact | Existing `ContactBand`, `title="Work with the studio"` (`content/about.md`) so it no longer repeats the footer line | Unchanged | Rise |
| 7 | Footer | Unchanged. Gaps flagged in §6 | Unchanged | None |

### Stage: frame 0 (exact)

| Element | Copy | Note |
|---|---|---|
| Eyebrow | `Artilect Designs · Dubai` | Mono |
| H1 | **A drawing is only a promise until it is built.** | Verbatim from `content/about.md` |
| Subtitle | A Dubai studio for interior design, design-led project management and LEED ID+C sustainability advisory, for brands across the GCC, Europe and the USA. | Audit H-1 draft. No AI, no residential, no Los Angeles |
| Service links | `01 Interior Design ↗` `/interior-design` · `02 Project Management ↗` `/design-pm` · `03 Sustainability ↗` `/sustainability` | Real `<a>`. Phone: 3 stacked rows, min 48 px. Desktop: 3 columns on a hairline. Must be fully visible above the fold at 390×657 |
| Secondary | `See our work` → `/work` | Text link. Start a Project stays in header and mobile bar |
| Plate caption | `Joe & The Juice, Al Rawdah KSA · Plan` | Mono, stays through the acts with state word swapped: `Plan` `Render` `Built` |

Phone: plan fills the upper screen, copy block anchors to the bottom. Desktop: plan full-bleed on the right 60 %, H1 left, service row across the base.

### Stage: three services (exact)

Each act is an `<article>` in the DOM in this order, with the link wrapping only the CTA.

| | 01 Interior Design | 02 Project Management | 03 Sustainability |
|---|---|---|---|
| H2 (giant word) | Interior Design | Project Management | Sustainability |
| Promise | Spaces that elevate experience | Design intent, delivered on site | Built in from the first decision |
| Description | Theme-based interiors that bring brands to life — from the first brief and mood boards to 3D walkthroughs and a full detail drawing pack. | Design-led, not construction management. We bridge the gap between approved drawings and built reality, with a designer's eye on every site decision. | LEED ID+C advisory that starts at the first design conversation — materials, MEP, and certification strategy, not a checklist at handover. |
| Value | Five steps from brief to aftercare. Concept in 5–7 days. | Non-Conformance Reports within 24 hours. 1–2 site visits a week. Snag sign-off through to handover. | Led by Girish Mishra, LEED AP ID+C. Enter late and the credits worth having are already out of reach. |
| Detail on plate | Theme-Based Interiors · Store Modernization · Brand Concept Integration | Register marks, labelled `What we check`: Material approval · Shop drawing review · Site inspection · Snag sign-off | Tags: layout · lighting · materials · MEP · procurement. Swatches: FSC Timber · Clay Plaster · Terrazzo |
| Plate caption | `Joe & The Juice, Al Rawdah KSA · Render` | `Joe & The Juice, Al Rawdah KSA · Built` | `Where the decisions sit · Illustrative` and on the swatches `Concept visualization` |
| CTA | Explore Interior Design → `/interior-design` | Explore Project Management → `/design-pm` | Explore Sustainability → `/sustainability` |
| Sources | `content/home.md`, `data/process.ts`, `data/pillars.ts` | `content/design-pm.md` | `content/home.md`, `content/sustainability.md` |

One Studio exit: H2 `One studio.`, then three image strips linking to the same three URLs, with the service name as anchor text.

Act layout at 390: plate on top, `height: calc(100svh - 356px)`, min 240 px. Giant word straddles the plate edge. Copy block below, kept clear of the 56 px mobile bar. At 1440: plate 1180 px wide or less, right-aligned, copy column left, word overlaps the plate.

**Fallback (reduced motion, Save-Data, no JS):** frame 0, then three stacked articles with their end-state plates, then One Studio. Heights do not count against the budget.

### Stage: assets

Create under `site/public/media/home/as-built/`. Delivered as WebP plus JPEG via `next/image`, `sizes` set per breakpoint, frame-0 plan preloaded and ≤ 120 KB on phone.

| File | From | Treatment |
|---|---|---|
| `plan-ink.webp`, `plan-ink-phone.webp` | `Assets/ARTILECT ORGANISATIONAL PROFILE 15-11-25.pdf` p.14, embedded image 2 (2906×2016). Extract with PyMuPDF | Crop rows 50.5–98.5 %, cols 0–49 %, trim 18–940 / 10–1400, ×2 cubic. Lines = `clip((gaussianBlur(21) − px) × 3 − 14)`, tinted `--asb-plan` on `#0a0a0a`. Trim 6 px edge glow. Phone crop: building only, left 64 %, no parking bays |
| `render-counter.jpg` | Same PDF p.7, embedded image 4 (1152×649) | Common frame below, then Lanczos and light unsharp. Brightness about .85 so no wall reads white |
| `built-counter.jpg` | `site/public/media/completed/completed-06.jpg` (2000×1487) | Common frame. Blue menu screens toned down: hue-gated **and** saturation-gated mask only (OpenCV H 95–130, S > 90), feather 3 px, then check the ceiling has no blotches |
| `built-ghost.jpg` | `built-counter.jpg` | Low-key, desaturated, for Act 3 |
| Swatches | `media/sustainability/sustainability-material-oak.jpg`, `-clay.jpg`, `-terrazzo.jpg` | Unchanged. AI concept images, always with `Concept visualization` |

**Common frame (render → built coordinates):** similarity with scale 2.55, tx −1000, ty 40. Crop both to x 0–1938, y 40–1487. Phone plate uses the right side (`object-position: 100% 50%`): pendants, stone wall, shelves, LED counter, no menu screens. Add the same light grain to both plates so the seam reads as one room.

**Known weakness:** the render's largest source is 1152 px, so it is upscaled about 2.5×. Check it at 390@3x and 1440@2x. See A3 in §6.

### Approach (exact)

Eyebrow `How we deliver`. H2, verbatim from `content/home.md`: **We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined.**

| Phase | Interior Design (`data/process.ts`) | Project Management (`content/design-pm.md`) | Sustainability (`content/sustainability.md`) |
|---|---|---|---|
| Kick-off | Briefing From Client · 1 Day | Briefing | Sustainability Kickoff |
| Concept | Concept Development · 5–7 Days | | Feasibility & LEED Scorecard |
| Design | 3D Visual & Video Walk-Thru · 10–15 Days | | Design Integration |
| Procurement | Detail Drawing Pack · 10–14 Days | Submittal Review · Before procurement | Procurement Guidance |
| On site | Aftercare · Ongoing | Site Inspection + Reporting · Weekly | Site Coordination |
| Handover | Aftercare · Ongoing | Snag & Handover | Final Documentation & Certification |

Step names and timings are verbatim. The phase row alignment is ours, built from the labels on `/design-pm` and `/sustainability`. Under each lane name, a link to its service page.

### Work (exact)

Eyebrow `Selected work`. H2 `Recently delivered` (`content/home.md`). Meta `(32) Projects` from `projects.length`. Line: `F&B · Hospitality · Retail · Corporate`, then `3D visualization · BIM modeling · Technical drawings` (`content/about.md`, `content/design-pm.md`). Close with `View all projects` → `/work` (not `/press`).

**Built** (chip `Built`, every tile links where a slug exists)

| # | Image | Caption | Link |
|---|---|---|---|
| Lead | `Assets/COMPLETED PROJECT/WhatsApp Image 2025-10-22 at 09.24.55_767265ea.jpg` (1080×499, copy in) | Joe & The Juice | `/work` |
| 2 | `media/completed/completed-05.jpg` | Joe & The Juice, Al Rawdah KSA | `/work` |
| 3 | `media/completed/salt-abha-02.jpg` | SALT, Seven Malls Abha | `/work/salt-seven-malls-abha` |
| 4 | `media/completed/manchester-02.jpg` | Joe & The Juice, Manchester | `/work/joe-the-juice-manchester` |
| 5 | `media/projects/joe-the-juice-manhattan/02.jpg` | Joe & The Juice, Manhattan | `/work/joe-the-juice-manhattan` |
| 6 | `media/completed/chicago-02.jpg` | Joe & The Juice, Chicago Streeterville | `/work/joe-the-juice-chicago-streeterville` |
| 7 | `media/completed/aggreko-02.jpg` | Aggreko, Dubai | `/work/aggreko-jebel-ali` |
| 8 | `media/completed/completed-03.jpg` | Joe & The Juice, Al Rawdah KSA | `/work` |

**Before it is built** (chip `Render` or `Film`)

| # | Item | Poster or image | Caption | Link |
|---|---|---|---|---|
| 1 | Render | `media/renders/riyadh-park-interior.jpg` | Joe & The Juice, Riyadh Park | `/work/joe-the-juice-riyadh-park` |
| 2 | Render | `media/renders/saars-03.jpg` | Key, Saadiyat Island | `/work/key-saadiyat-island` |
| 3 | Render | `media/renders/la-terrace.jpg` | La Terrace | `/work/la-terrace` |
| 4 | Render | `media/renders/delice-bar.jpg` | Café Delice, Bahrain | `/work/cafe-delice-bahrain` |
| 5 | Film `video/gharnata.mp4` | `media/renders/gharnata-01.jpg` | Gharnata · Walkthrough | none, no slug |
| 6 | Film `video/hessa.mp4` | `video/hessa-poster.jpg` | Hessa · Walkthrough | none, no slug |
| 7 | Film `video/hero-saars.mp4` | New poster: frame at 15.3 s (interior). Not the blue-sky exterior | Saars Green · Walkthrough | none, no slug |

Films keep click-to-play, nothing loads until played, and gain a visible play mark.

### Trust (exact)

| Block | Content | Source |
|---|---|---|
| Eyebrow, H2 | `Trusted by` / `Clients` | `page.tsx` |
| Names | Joe & The Juice · Unilever · Pret A Manger · Aggreko · SALT · Dave's Hot Chicken · MUG | `page.tsx` `CLIENTS`. Text only |
| Numbers | `15+` Years in the industry · `10+` Brand Rollouts | `page.tsx`. Final value in server HTML, fixes H-21 |
| Sentence | We have delivered more than a hundred projects across the GCC and beyond — from independent cafés to global brand rollouts. | `page.tsx` and `content/about.md`. Los Angeles and London removed |
| Testimonials | Both, verbatim, full length | `data/testimonials.ts` |
| Founder | `media/team/girish.jpg`, Girish Mishra, `Founder & CEO · LEED AP ID+C`, quote: "Design is not merely about creating spaces, but about crafting immersive brand experiences." Link `About the studio` → `/about` | `content/about.md`, `content/sustainability.md` |

### Metadata (home only, in `page.tsx`)

| Field | Value |
|---|---|
| Title (absolute) and OG title | Artilect Designs — Interior Design, PM & Sustainability, Dubai |
| Description and OG description | The frame 0 subtitle |

### Kept, moved, merged, dropped

| Current section | Action | Reason |
|---|---|---|
| Hero film `VideoHero` + `hero-reel.mp4` | **Replaced on home** by the stage. File and component stay | The film is daylight, conflicts with the dark rule, and is 95 % of page weight. The engine requires a scroll transformation. It also carries a burned-in logo (H-23) |
| H1 "Spaces that elevate experience…" | **Moved** to Act 1 Promise (short form) | Generic, also the `/interior-design` H1 (H-1) |
| Hero subtitle | **Rewritten** | Removes AI, names all three (owner brief) |
| Opening statement | **Moved** to Approach H2, verbatim | Best line on the site, and it introduces delivery |
| Three text cards | **Merged** into stage Acts 1–3 | H-3 |
| How We Design copy | **Dropped** | Fourth philosophy statement (H-14) |
| Three pillars | **Merged** into Act 1 detail line | Audit H-6 |
| Process rail | **Moved** into Approach, extended to all three services | H-6 |
| Recent visualisations | **Merged** into Work, after built | H-8 |
| Philosophy quote `EditorialBreak` | **Dropped** on home | Interrupts proof, H-14 |
| Studio band | **Merged** into Trust, AI removed, "3 Capabilities" removed | H-13, H-15, owner brief |
| Trusted by | **Moved** into Trust | H-5 |
| Project films | **Merged** into Work, Marina Mall swapped for Hessa | White poster banned; H-17 |
| Recently delivered | **Merged** into Work as lead, 12 tiles → 8, Calidus removed | H-8, H-10, owner brief |
| Testimonials | **Moved** into Trust | H-5 |
| Contact band | **Kept**, title changed | H-9. Footer is off limits, so the band moves |
| Header, drawer, loader, footer, `MobileCta` | **Kept** | Owner brief |

## 6. Facts and gaps

**Verified outside `source/` and `site/src/data/`**

| Fact | How verified |
|---|---|
| The built batch in `COMPLETED PROJECT/` (`media/completed/completed-01…06`) is JTJ Al Rawdah, KSA | Profile PDF p.7 and p.14 captions, plus element-by-element visual match, exteriors and interior. No written statement links the photos to the name. See A1 |
| `completed-01…06` are real photos | Folder name, phone capture quality, and `/about` labels them "Completed Project" |

**Claims the site must NOT make**

| Banned | Why |
|---|---|
| AI as a service on the homepage | Owner brief. `/ai` itself is untouched |
| "hundreds of projects" | Disputed. Use "more than a hundred" |
| Los Angeles | Unverified on the site (see Q4) |
| Residential as a sector | Disputed |
| "6 certification tiers" | S-7 |
| ~34 %, 95.9 %, 25 % market figures | No citable source (S-8) |
| Any LEED, sustainability or PM service claim about Al Rawdah | Not stated in any source. Hence `What we check` and `Illustrative` |
| "On site" or built labels for Calidus | Status unclear |
| Aggreko render → built pairing | Different rooms |
| Any Delfino photo, tile or name | Director rule, 2026-10-12 |
| "Construction management" as what PM is | Say design-led, not construction management |
| AI images without `Concept visualization` | Owner brief |

**Assumptions made (owner said build without stopping)**

| # | Assumption | If wrong |
|---|---|---|
| A1 | Al Rawdah is the correct name for the built batch and the plan can be shown publicly | Change one caption constant. If the plan may not be public, blur room labels or swap to a Key elevation |
| A2 | H1 changes to the verbatim line from About | One string in `AsBuiltStage`. Old H1 is still used in Act 1 |
| A3 | Render is usable after upscale | Best fix is the raw render from the studio. Next is Nano Banana Pro ("upscale and enhance this image to 4K quality"), which needs `/mcp renders` in a new session. Never a Seedream model |
| A4 | Hero film leaves the homepage | The film could return as a Work tile. The client's own to-do of re-editing it dark is still open |
| A5 | Blue menu screens may be colour-graded down | Use the right-side crop on desktop too |
| A6 | Lead Work tile is a real built JTJ, project unknown, so caption has no place | Add the name, or swap in `completed-04.jpg` |
| A7 | The six-phase alignment in Approach is acceptable, though no page shows the three services together | Show three separate lists |
| A8 | Founder is shown as `Founder & CEO · LEED AP ID+C`, merging `/about` and `/sustainability` | Audit S-9 |
| A9 | Hessa may appear on home. `work/[slug]` already treats it as a project film | Drop to two films |

**Client questions** (from `../source/missing.md` and the audit)

| # | Question |
|---|---|
| Q1 | Confirm Al Rawdah for the built batch. Which project is the night crowd photo (`09.24.55`)? |
| Q2 | Can Artilect publish the Al Rawdah plan? Did Artilect also run PM on it? If yes, the stage can say so |
| Q3 | Project count wording: "more than a hundred" or "100+"? |
| Q4 | Los Angeles: the profile PDF p.64 shows "Joe & The Juice, Studio City California". Confirm and restore? |
| Q5 | The profile PDF p.57 shows "KAFD, KSA, LEED Platinum, LEED certified project". Is this Artilect's work or a prior role? It would be the strongest Sustainability proof, and it is not used until confirmed |
| Q6 | What does "15+ years" describe: studio, leadership or Girish? |
| Q7 | Residential: profile shows villa and apartment work. Keep it out of the homepage? |
| Q8 | Real site photos, NCR samples for PM (S-5) |
| Q9 | Calidus night images: photo or render? |

From `missing.md`: testimonials and reviews come only from the client. No policy pages exist; not relevant to this homepage.

**Flagged for later (out of scope, not touched)**

| Item | Audit |
|---|---|
| Footer has no Services column, no Work, no About; "· AI" tagline and "AI-native" blurb remain in the footer on every page | H-4, §3c |
| Footer "Let's design what's next" | H-9 |
| `layout.tsx` JSON-LD still says AI, no service list | H-20 |
| Logo hold behind the loader drives mobile LCP | H-11 |
| `/contact` still says "AI ambitions", no `?service=` field | S-1, S-2 |
| Same AI wording in `/about`, `/faq` | S-2 |

## 7. Tech

Existing app in `site/`: **Next.js 16, Tailwind v4, GSAP + ScrollTrigger, Lenis, Framer Motion.** No new dependencies. Not Vite, not Shopify.

| Item | Rule |
|---|---|
| Edit | `site/src/app/page.tsx` |
| New | `site/src/components/home/` (`AsBuiltStage`, `ProgrammeLanes`, `WorkIndex`, `WorkTile`, `FilmTile`, `TrustLedger`, `StatFigure`), `site/src/data/home.ts`, a home-scoped CSS file |
| Do not touch | Service pages, `/ai`, header, drawer, footer, loader, `layout.tsx` |
| Shared components | Only additive changes that leave other pages visually identical. `Gallery` and `Walkthroughs` are used elsewhere, so prefer new home tiles |
| Rendering | Stage copy is server-rendered, the scrub is a client island. Load GSAP after hydration. Frame 0 needs no JS |
| Scroll | Sticky stage. Update ScrollTrigger from Lenis on desktop. Native scroll on phone. Refresh after images settle |
| Text | One real text copy of each heading. Outline layer is `aria-hidden` (H-26) |
| Tailwind | `rounded-*` is already 0. White on teal uses `bg-brand-cta` |

**Targets**

| Measure | Pass |
|---|---|
| Mobile page length | ≤ 11,500 px (goal about 8,900) |
| Mobile Lighthouse | Performance ≥ 85, accessibility ≥ 95 |
| Parity gate | `node engine/tools/motion-parity.js --out clients/artilect/audit/motion-parity home=<url>` PASS, per `library/motion/MOBILE-PARITY.md` |
| Animation JS beyond GSAP | ≤ 25 KB gzipped |
| Overflow | 0 px at 390 |
| CLS | ≤ 0.1 |
| Browsers | Safari, Chrome, Firefox |
