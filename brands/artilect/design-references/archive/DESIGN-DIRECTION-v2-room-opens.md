# Artilect Designs — Design Direction v2: **The Room Opens**

> Status: draft, 2026-10-31. Revised after critic loop round 1 (24/40): the grow, hero, service layouts, images, Trust and footer below are the current spec. Every agent building this site reads this file first. It is locked once the owner approves it.
> Scope: homepage only (`/`). Facts come only from `../source/` and `site/src/data/`; exceptions are in §6.
> Research: `../research/premium-visual-references.md` (rules 1–8, composition C). Discovery only: `../research/design-consultancy-references.md`. Audit: `../audit/report/SUMMARY.md`.
> Replaces v1 (`DESIGN-DIRECTION-v1-as-built.md`, owner rating −1/10). Nothing from v1's concept, stage, plan, seams, plates, ghost words or mono labels is reused.
> Gate: `RUBRIC.md`, Owner downgrade gate. Image board: `v2-images.jpg`.

## 1. Concept

**The Room Opens.** After the film the page goes quiet, then each service opens as one bright, untouched room, growing to the edges of the screen as you scroll.

```
FILM (dark)  →  ONE SENTENCE (paper)  →  ROOM · ROOM · ROOM  →  how · proof · trust  →  ENQUIRY (dark)
loud            pause                     one idea per screen      calm and large        one action
```

**Why it fits this brand**

| Evidence | Source |
|---|---|
| "Spaces that elevate experience, inspire people, and drive success." The promise is about rooms, so rooms carry the page | `content/home.md` |
| "We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined." Best line on the site; design, then delivery | `content/home.md`, audit "What to keep" |
| The studio's assets are real rooms: 5,760 px Key renders, Pittsburgh, Chicago, Ras Al Khaimah | `Assets/24-10-25/`, `media/completed/`, `media/projects/` |
| The honest thread: Interior Design leads with a **Render**, Project Management leads with a **Built** room. The small caption tells "designed, then built" with no effect at all | `projects.json`, `media/completed/` |
| Three services shown as text cards, about 3 % of the page, no images | Audit, finding 5 |
| Owner: hero video back, then three services, "not giving any premium feel" | Owner brief, this round |

**Where the premium feel comes from** (research rules)

| Rule | How it shows up |
|---|---|
| 1 Light page | `#F6F3EE` paper from hero to enquiry. 0 of 12 premium sites use a dark page |
| 2 Bright natural rooms | All images measured from screenshots at 390, 1440, 1920. Lowest L .383, lowest p95 .765 |
| 3 No veil | No overlay, filter, gradient or blend on any image below the hero. Zero runtime colour |
| 4 One dominant image | Leads fill the screen at 1024 and up, project lead 89 % of width. Portraits ≥ 87 % of a 900 px screen tall |
| 5 Text off image | Zero text on any room. Everything on paper |
| 6 Quiet type | Inter 400, no mono labels, no giant words |
| 7 Breath | 240 px between services, 200 px between chapters, hard edge after the film |
| 8 Motion moves the picture | One move, the grow. Slow, transform only |

**Concepts considered**

| | **The Room Opens** (chosen) | Paper Gallery | Grand Stage |
|---|---|---|---|
| Premise | One room per service grows from page margins to page edges | Aman-style image pairs on paper, text below | Three full-screen rooms, sticky, heading on image |
| Evidence | Composition C; a 1440×810 lead has about 5× the area of the largest v0 tile | Composition A | Composition B |
| Hero moment | Room grows to full bleed under the thumb | None, static gallery | Rooms stack |
| Palette | Warm paper, ink, rare teal | Same | Image only |
| Risk | Repeats three times, so it must stay slow | Reads as a tidier v0, "not new" | Artilect's rooms are busy, so a heading needs a veil, which repeats v1 |
| Verdict | **Chosen** | Rejected: not a visible step up from the old page | Rejected: forces text on rooms; three hero-sized images straight after the film leave no pause |

**Note on the engine's boldness rule.** The agent brief asks for a scroll transformation on the home hero. The owner has decided the hero is the original film, unchanged, and v1 failed by chasing spectacle. The one scroll-driven move lives in the service leads instead.

## 2. Tokens

Inter stays, teal stays. The only new values are warm neutrals, scoped to home. Warmth comes from the paper and the photographs.

```css
/* site/src/components/home/home.css. Not in @theme. */

/* Scoped to home by :has(), so header, drawer and MobileCta match the paper
   with no edit to any shared component. Other routes are unaffected. */
body:has(.hp) {
  --color-paper: #f6f3ee;       /* warm paper, between Aman #f3eee7 and AvroKO #f7f5ef */
  --color-paper-soft: #efe9e0;  /* same as the home footer */
  --color-line: #e2dcd1;        /* hairline */
  --color-muted: #55504a;       /* secondary text, 7.21:1 on paper */
  --focus-ring: #1b1916;
}

.hp {
  --bg: #f6f3ee;
  --ink: #1b1916;               /* warm ink, 15.85:1 on paper */
  --metal: #55504a;             /* same as --color-muted */
  --haze: #e2dcd1;              /* hairlines */
  --accent-line: #006a57;       /* teal for text and lines on paper, 5.93:1 */
  --focus: #1b1916;
  --hp-dark: #1b1916;           /* enquiry band only */
  --hp-dark-muted: #b9b2a7;     /* 8.34:1 on dark */

  --display: var(--font-inter);
  --body: var(--font-inter);
  /* no --mono on this page */

  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;

  background: var(--bg);
  color: var(--ink);
}
```

| Check | Value | Result |
|---|---|---|
| Existing `--color-muted #737373` on paper | 4.28:1 | **Fails AA**, hence the override |
| White on `bg-brand-cta #00806a` | 4.89:1 | Pass, enquiry button |
| Teal `#00c09f` on paper | 2.10:1 | **Never use on paper**, not for text or thin lines |
| Teal `#00c09f` on `--hp-dark` | 7.55:1 | Hover and focus in the enquiry band only |
| Footer `#5f5a54` on `#efe9e0` | 5.66:1 | Existing, kept |

**Type (Inter only, already loaded by `next/font`, variable)**

| Role | 1440 | 390 | Weight | Tracking | Line |
|---|---|---|---|---|---|
| Statement | 48 px | 30 px | 400 | −0.025em | 1.2 / 1.25 |
| H2 service and chapter | 64 px | 44 px | 400 | −0.03em | 72 / 52 px |
| Project row title | 28 px | 24 px | 400 | −0.02em | 1.25 |
| Body | 20 px | 17 px | 400 | 0 | 1.6 |
| Value line | 17 px | 16 px | 400 | 0 | 1.55 |
| Caption | 14 px | 13 px | 400 | 0 | 1.4 |
| CTA link | 16 px | 16 px | 500 | 0 | min height 48 on phone |

Use `clamp(2.75rem, 4.45vw, 4rem)` for H2 and `clamp(1.875rem, 3.34vw, 3rem)` for the statement. No uppercase, no letterspaced labels, no index numbers. Test "Sustainability" at 360 and 390: about 273 px at 44 px (estimate).

**CTA style.** Text in `--ink`, 1 px underline in `--ink` offset 6 px, `→` after the words. Hover: text and underline move to `--accent-line`, arrow moves 4 px right, `--t-fast`. No outlined buttons. The only filled button below the hero is the enquiry one.

**Teal budget below the hero:** CTA hover states and the enquiry button. Nothing else.

**Refero check:** not possible, `library/references/refero/catalog.json` is empty by design. Contrast computed above; paper checked against the Aman and AvroKO values measured in research.

**Logo:** existing header logo and `ArtilectWordmark`. Never redraw.

## 3. Motion principles

Completed by the motion director, 2026-10-31. Everything below is one idea: the picture moves, slowly, in step with the thumb.

| Principle | Rule |
|---|---|
| Tone | Slow, heavy, quiet. Moves the picture, never the words (rule 8). If a visitor notices an effect before the room, cut the effect |
| One moment | The Room Opens. Nothing else on the page may draw attention to itself |
| Banned | Wipes, seams, masks, ghost or kinetic type, split text, count-ups, curtains, pins, sticky stacking, parallax layers, colour changes, blur, any `filter`, any bounce |
| Properties | The CSS `scale` property on images, plus `opacity` and `translate` on a text rise only. Scroll scale sits on the `.hp-pic` wrapper and hover `transform` on the `img`, so they never fight |
| One curve | Every scroll-linked move uses `--ease-room`. Sine in-out: peak speed only 1.57× the average, so it starts and lands with no visible edge |
| Default state | Server HTML is the finished page. Every shrunk or hidden state is added afterwards, so no-JS, reduced motion and Save-Data lose nothing. Do not use `Rise`, `Reveal` or `Settle.tsx` |
| Phones first | Same rule, same curve, same payoff frame at 390. One CSS block serves every width |
| Reduced motion | Images static at full width, no settle, text visible. `SmoothScroll` already goes native |

**Stack (replaces the v1 stack facts)**

| Layer | Decision | Why |
|---|---|---|
| Scrub | **CSS scroll-driven animation** (`view-timeline`), 0 KB. **No GSAP or ScrollTrigger on `/`** | Two scale tweens do not need a timeline engine. Saves 46.2 KB gz. No layout reads on scroll, and it follows native touch scroll without a JS tick |
| Fallback | `roomFallback()`, 0.55 KB gz, loaded only if `CSS.supports("animation-timeline: view()")` is false (Firefox, iOS below 26) | Same numbers, same curve, in rAF. Older iPhones still get the moment |
| Text rise | Reuse `usePlayInView` unchanged: one observer, `selector: "[data-rise]"`, `replay: false`, `tap: false` | Already written, already tiny |
| Lenis | Keep. Scrub reads the real window scroll that Lenis moves, so no bridge is needed. From the island, for coarse pointers only: `lenis.options.syncTouch = false`, restored on unmount (lines 42–48 of `useStageTimeline.ts`) | Native touch scroll is what makes the phone grow feel attached to the thumb |
| Do not add | `will-change` on images | Scroll-driven `scale` promotes itself. Three permanent 1440×810 layers would cost memory for nothing |
| Delete with v1 | `useStageTimeline.ts`, `StageMotion.tsx`, `Settle.tsx`. Rewrite `gate.ts`. Keep `usePlayInView.ts` | |

**Gate and island**

| Piece | Rule |
|---|---|
| `HP_GATE` in `gate.ts`, inline first child of `.hp` | Before paint: if no Save-Data and no reduced motion, set `--hp-start` and add `html.hp-live`. No-JS never gets the class, so images stay full size. Replaces `ASB_GATE`; the 5 s timer is not needed because this class never hides anything |
| `HomeMotion.tsx`, client island, returns null | (1) Set Lenis `syncTouch`. (2) Re-run the gate logic, because an inline script does not run on client navigation. If it declines, stop here. (3) Mark every `[data-rise]` already on screen `.is-in`, then add `html.hp-rise`. (4) `usePlayInView`. (5) Load `roomFallback` if needed. Unmount removes both classes |
| Why text cannot get stuck hidden | The hidden state needs `html.hp-rise`, which only the running island adds, after step 4 |

```js
// gate.ts. The start scale is plain CSS now, so the gate only adds the class.
export const HP_GATE = `try{var c=navigator.connection;
if(!(c&&c.saveData)&&matchMedia('(prefers-reduced-motion: no-preference)').matches){
document.documentElement.classList.add('hp-live')}}catch(e){}`;
```

```css
/* home.css. Structure: .hp-lead (still, carries the timeline) > .hp-lead__frame (grows) > .hp-pic (settles) > img.
   Timeline sits on the still parent because the frame's own scale must not feed back into it. */
.hp { --ease-room: cubic-bezier(.37, 0, .63, 1); }   /* --hp-start lives on <html>: never redeclare it here */
.hp-lead__frame, .hp-settle { overflow: clip; background: var(--color-paper-soft); }
.hp-lead__frame { transform-origin: 50% 50%; }
html.hp-live { --hp-start: .72; }                    /* phone */
@media (min-width: 768px) { html.hp-live { --hp-start: .6; } }

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    html.hp-live .hp-lead   { view-timeline: --room block; view-timeline-inset: 0; }  /* inset 0: `auto` inherits the page scroll-padding and shifts the range */
    html.hp-live .hp-settle { view-timeline: --frame block; view-timeline-inset: 0; }

    html.hp-live .hp-lead__frame {
      animation: hp-open 1ms var(--ease-room) both;
      animation-timeline: --room;
      animation-range: entry 15% contain 50%;      /* the grow */
    }
    html.hp-live .hp-lead__frame .hp-pic {
      animation: hp-settle 1ms var(--ease-room) both;
      animation-timeline: --room;
      animation-range: entry 15% contain 100%;     /* outlasts the grow, so it lands softly */
    }
    html.hp-live .hp-settle .hp-pic {
      animation: hp-settle 1ms var(--ease-room) both;
      animation-timeline: --frame;
      animation-range: entry 0% contain 50%;
    }
  }
  html.hp-rise [data-rise] {
    transition: opacity var(--t-slow) var(--ease-out), translate var(--t-slow) var(--ease-out);
  }
  html.hp-rise [data-rise]:not(.is-in) { opacity: 0; translate: 0 12px; }
}
@keyframes hp-open   { from { scale: var(--hp-start, 1); } to { scale: 1; } }
@keyframes hp-settle { from { scale: 1.05; }               to { scale: 1; } }
```

`animation-timeline` must come after the `animation` shorthand, which resets it. The `1ms` is ignored by a scroll timeline but keeps the shorthand valid.

## 4. Signature moments

One signature. Everything else is a quiet support on the same curve, or an existing hover. **Cut:** moment 3 of the art director's list, Drift. The settle already moves the picture, and two moves inside one frame is how v1 went wrong.

### Moments

| # | Moment | Page and section | Technique | Cost |
|---|---|---|---|---|
| 1 | **The Room Opens** | Home, three service leads | CSS `view-timeline`, `scale` | 0 KB, no media |
| 2 | Inner settle | Home, inside each lead | Same timeline, `scale` | 0 KB |
| 3 | Frame settle | Home, 3 second images, 3 project images | CSS `view-timeline`, `scale` | 0 KB |
| 4 | Text rise | Home, text blocks | `usePlayInView` + CSS transition | Island, about 1 KB gz (estimate) |
| 5 | Project hover and press | Home, 3 projects | CSS transition | 0 KB |
| 6 | Hero service line fade | Home, base of film | CSS, as §5 | 0 KB |

Moments 5 and 6 are §5 details recorded here so each has a phone row. They add no new effect.

### 1. The Room Opens (signature)

| | Spec |
|---|---|
| **Where** | Each service lead. The heading stays on the text margin. Below it a room arrives small and centred, then widens slowly on all sides until it fills the whole screen at the moment it sits centred. At 1024 and up the lead is one full screen tall, so the payoff is the room and nothing else |
| **Trigger** | Scroll, scrubbed one to one, no pin. Starts when 15 % of the lead is on screen. Ends when the lead is centred: `entry 15%` → `contain 50%` |
| **Scale** | `--hp-start` → 1, `transform-origin: 50% 50%`. Start .60 from 768 up, .72 on a phone |
| **Easing** | `--ease-room`, `cubic-bezier(.37, 0, .63, 1)`. On desktop Lenis adds its 1.25 s glide on top |
| **Technique** | Existing tools only: CSS scroll-driven animation; `roomFallback` where unsupported |
| **Phone translation** | Same technique, trigger, curve and payoff frame. 281 → 390 wide, 593 px of scroll. Native scroll, `syncTouch` off. The phone lead is its own 4:5 crop |
| **Reduced motion, Save-Data, no JS** | No `hp-live`. Lead full bleed at scale 1 in server HTML. Layout identical, because the box is always reserved |
| **Cost** | 0 KB. Compositor-eligible. LCP risk none, the lead is two screens below the fold. CLS 0: scale never changes layout |

**Exact ranges**

| Viewport | Lead box | Start scale | Lead box top on screen, start → end | Grow |
|---|---:|---:|---:|---:|
| 1440×900 | 900 | .60 | 765 → 0 | **765 px** |
| 1920×1080 | 1,080 | .60 | 918 → 0 | 918 px |
| 1366×768 | 768 | .60 | 653 → 0 | 653 px |
| 820×1100 | 461 | .60 | 1,031 → 320 | 711 px |
| 390×844 | 488 | .72 | 771 → 178 | **593 px** |
| 360×740 | 450 | .72 | 672 → 145 | 527 px |

**Lead height.** At 1024 and up: `min(100svh, 62.5vw)`. The cap stops portrait tablets and very tall windows upscaling a landscape photograph. Between 768 and 1023 the lead stays 16:9, on a phone 4:5.

### 2. Inner settle (inside each lead)

| | Spec |
|---|---|
| **Where** | Inside the same frame. The photograph is 5 % oversized and eases to its true crop while the frame grows, finishing just after. Felt, not seen (Belmond) |
| **Trigger** | Same timeline: `entry 15%` → `contain 100%`. Where the lead is one screen tall this ends with the grow; on shorter leads it runs just past it. Scale 1.05 → 1, `--ease-room`, centre origin |
| **Technique** | CSS `view-timeline`, on `.hp-pic` |
| **Phone translation** | Same percentage, same range: 771 px of scroll, 178 px past the grow. Payoff frame is the §5 phone crop at true scale |
| **Reduced motion, Save-Data, no JS** | Scale 1 |
| **Gate** | The end frame is the measured crop, so §5 L and p95 hold. Measure screenshots at rest, not mid-range |
| **Cost** | 0 KB |

### 3. Frame settle (second and project images)

| | Spec |
|---|---|
| **Where** | Frame stays still. The image inside settles as the frame comes in. Same grammar as the lead, with the grow removed |
| **Trigger** | `entry 0%` → `contain 50%`. Scale 1.05 → 1, `--ease-room` |
| **Technique** | CSS `view-timeline`. Applied to the `.hp-pic` wrapper, with `scale`, so the §5 project hover on the `img` is untouched |
| **Phone translation** | Same percentage and range at 281×351 and 342×428 |
| **Reduced motion, Save-Data, no JS** | Scale 1 |
| **Cost** | 0 KB. If the critic finds the page busy, delete this rule first: one CSS block |

### 4. Text rise

| | Spec |
|---|---|
| **Where** | `[data-rise]` on one wrapper per block, never per line: statement; each service text block; Approach head and rows; Projects head; capabilities; each Trust block. **Service H2s do not rise:** the room aligns to them, so they hold still |
| **Trigger** | 15 % in view, once, no replay. No stagger. 12 px, opacity 0 → 1, `--t-slow` 1,100 ms, `--ease-out` |
| **Technique** | `usePlayInView`, CSS transition on `opacity` and `translate` |
| **Phone translation** | Same 12 px, same timing. Expo-out shows most of the text within about 300 ms, so a fast thumb never waits to read. Blocks on screen at load are not hidden |
| **Reduced motion, Save-Data, no JS** | No `hp-rise`, text visible |
| **Cost** | Island about 1 KB gz, shared with the gate logic |

### 5. Project hover and press

| | Spec |
|---|---|
| **Where** | Image inside its frame on the three projects |
| **Trigger** | `@media (hover: hover)`: `transform: scale(1.03)` on `img`, 900 ms `--ease-out`, as §5 |
| **Phone translation** | `:active` `transform: scale(.98)` on the image, `--t-fast`. Whole block is the link, no hover-only content |
| **Reduced motion** | No scale. Title underline stays |
| **Cost** | 0 KB |

### 6. Hero service line fade

| | Spec |
|---|---|
| **Where** | `HeroServices`, base of the film |
| **Trigger** | On load, opacity 0 → 1, 400 ms, 1,300 ms delay, CSS keyframes with `both`, as §5 |
| **Phone translation** | Identical |
| **Reduced motion, no JS** | Reduced motion: no animation, visible. No JS: CSS still runs, ends visible |
| **Cost** | 0 KB |

### Phone parity table

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 1 | The Room Opens | `view-timeline`, 864 → 1,440 over 765 px | Same, 281 → 390 over 593 px | Yes: full bleed, centred | 0 KB |
| 2 | Inner settle | Same timeline, 1.05 → 1 | Same | Yes: true crop | 0 KB |
| 3 | Frame settle | `view-timeline`, 1.05 → 1 | Same | Yes | 0 KB |
| 4 | Text rise | Observer, 12 px, 1,100 ms | Same | Yes | About 1 KB shared |
| 5 | Project hover and press | Hover `scale 1.03` | Press `scale .98` | Yes: nothing hidden behind hover | 0 KB |
| 6 | Hero line fade | CSS | Same | Yes | 0 KB |

Fallback browsers (Firefox, iOS below 26): `roomFallback` gives the same scale at the same scroll, on both widths.

### `roomFallback`

`NEW HELPER`, brand-local here: `roomFallback(root: HTMLElement): () => void`. Generic enough for the starter later, on request.

| Item | Rule |
|---|---|
| Listens | Passive `scroll` and `resize`, one rAF per frame. Works with Lenis because Lenis moves the real scroll |
| Active only on | Elements inside an IntersectionObserver with `rootMargin: "20% 0px"` |
| Per frame | `v` window height, `h` box height, `t` box top. `E(p) = .5 − .5·cos(πp)`, the same curve. Start `a = v − .15h`. `s = E(clamp((a − t) / (a − (v − h)/2)))`. `n = E(clamp((a − t) / (a − min(0, v − h))))` |
| Writes | `frame.style.scale = start + (1 − start) · s`, `pic.style.scale = 1.05 − .05 · n`, reading `start` from `--hp-start` |
| Second and project frames | Same maths with `a = v` and end `(v − h)/2` |

### Performance budget (home)

| Measure | Budget | Note |
|---|---|---|
| Animation JS | ≤ 2 KB gz (MOBILE-PARITY limit is 25 KB beyond GSAP) | Island about 1 KB estimate, fallback 0.55 KB measured, gate about 200 bytes inline |
| GSAP on `/` | **0 KB**, none of it in the route's chunks | Layout, header, footer, cursor, loader and `VideoHero` do not import it. It stays for other routes |
| Fonts | 2 families, Inter and Geist Mono, self-hosted and preloaded by `next/font`. Unchanged | Mono stays only for shared code such as `VideoHero` CTAs |
| LCP element | `hero-reel-poster.jpg`, in server HTML through `next/image priority`. Yes | Unchanged. 412 KB source, optimised by Next |
| Hero film | 17.8 MB, deferred until after load, skipped on Save-Data and reduced motion | Unchanged by owner decision. See risks below |
| Below-fold images | Next AVIF, `sizes` per §7 | `interior-lead.jpg` source is 1.6 MB; 2× phones get a resized AVIF |
| Smoothness | ≤ 10 % of frames over 50 ms at 4× slowdown | Prototype: 0 % |
| CLS | ≤ 0.1, target 0 | Boxes reserved, scale never moves layout |

### Proof

Measured 2026-10-31 on a prototype with the real lead images, Lenis and three services, Chrome 156 headless, three runs each at 4× CPU slowdown, 6,000 px wheel scroll.

| Variant | JS added, gz | Phone, frames over 50 ms | Phone p95 | Desktop long tasks |
|---|---:|---:|---:|---:|
| **CSS `view-timeline` (chosen)** | **0** | 0 | 17 ms | 0 |
| `roomFallback` | 0.55 KB | 0 | 17 ms | 1, about 67 ms |
| GSAP + ScrollTrigger scrub | 46.2 KB | 0 | 17 ms | 1, about 65 ms |

| Check | Result |
|---|---|
| Left edge on the heading margin at start | Within 0.2 px at all 9 viewports tested, incl. 1920, 360 and landscape |
| Full bleed at end | Yes, overflow 0 px at all 9 |
| `roomFallback` against CSS | Grow scale within .0002 at five stops at 1440. Not yet compared at 390, because the prototype hard-coded `.889`; the settle curve was linear in that CSS run and is now `--ease-room`. Re-check both on the build |

| Not proven | Action |
|---|---|
| Safari and Firefox | WebKit and Firefox are not installed here. Test the real page on Safari 26, an iPhone below iOS 26, and Firefox |
| Compositor thread | The trace gave no result. Reasoned from how browsers run `scale`, not measured. All three variants were smooth on a page with almost no other work, so the table shows no smoothness gap, only the JS saving |
| A real, heavier page | Prototype only. Re-measure on the build |

**`motion-parity.js` cannot see this moment.** It logs DOM changes and compares two screenshots taken at rest after each scroll stop. A scroll-driven animation changes neither, so the prototype showed 0.0 % pixels and passed with ratio 1. Its PASS is required but proves nothing about the grow. Builder must also run a probe: at 1440 and 390, scroll to the start and end of the range and assert computed `scale` on `.hp-lead__frame` equals `--hp-start` and 1, and the rect's left edge equals the centred start and 0. Ends alone do not prove the range: also compare `roomFallback` to the CSS at mid-range stops (`audit/paths-v2.mjs`). Add the opposite for reduced motion: `scale` none everywhere.

### Risks left for the owner

| Item | Note |
|---|---|
| Hero film, 17.8 MB | A phone on 4G that stays on the hero downloads it all. A phone encode of the same film under about 3 MB would need no credits, but `VideoHero` takes one `video` source and is off limits this round. Owner call |
| `CustomCursor` | Shared, mounted in the layout: a mix-blend ring trailing the pointer over the rooms, on a constant rAF loop, on desktop. It sits against "nothing else draws attention" and rule 3 in spirit. Not edited. Critic to judge at 1440; if it reads cheap, hide it on home from `home.css` |

### Phase-2 upsell

None needed. WebGL or 3D would work against this concept.

## 5. Pages

Route: `/`.

### Home: journey and heights

Measured on the build, page total: **14,159** at 1440×900, 16,238 at 1920×1080, 11,735 at 820×1100, **12,971** at 390×844.

Order: header, drawer, loader (existing) · `hero` · `statement` · `interior-design` · `project-management` · `sustainability` · `approach` · `projects` · `trust` · `contact` · footer. Gaps: 240 / 120 px between services, 200 / 120 px between chapters.

Phone limit: stays under the original 16,296 px; target ≤ 13,000. Rhythm: dark film → paper for ten screens → dark enquiry → warm footer.

### Hero (exact)

Existing `components/editorial/VideoHero`, component unmodified, wrapped by a home-only `<div class="hp-hero">`. Every change below is scoped CSS in `home.css`.

| Prop | Value |
|---|---|
| `title` | **Spaces that elevate experience,** `<br className="hidden md:block" />` **inspire people, and drive success.** |
| `subtitle` | A Dubai interior design studio — for retail, F&B (cafés and speciality restaurants) and corporate offices, across the GCC primarily and the global markets of Europe and the USA. |
| `poster`, `video` | `/video/hero-reel-poster.jpg`, `/video/hero-reel.mp4` |
| `ctas` | `See our work` → `/work`, `Start a project` → `/contact` |

| Home-only style | Value |
|---|---|
| H1 | Weight 300, `clamp(2.25rem, 5vw, 5.5rem)`, line height 1.08, no max width |
| CTAs | Inter 500, 15 px, no caps, no tracking |
| Subtitle | Hidden at `(max-width: 767px), (max-height: 520px)`: H1, CTAs and service row only |
| Veil | Flat 55 % replaced by a bottom-weighted gradient, top band for the header. Round 1 asked for `.66 / .34 48% / .14`, which measured H1 2.33–2.53:1 and phone subtitle 2.91:1 on bright frames. Stops were solved on 24 film frames instead; see `home.css` |
| Film crop | `.hp-hero .z-0 { scale: 1.09; transform-origin: 50% 0 }`: the film has a logo baked in at 93–98 % of its height, where the service row sits. Keep while the row sits there |

**Quiet service line** (`HeroServices`, sibling of `VideoHero`, absolutely positioned at the hero's base)

| Spec | 1024 and up | 390 |
|---|---|---|
| Markup | `<nav aria-label="Services">` with three real `<a>` | Same |
| Copy | `Interior Design` → `/interior-design` · `Project Management` → `/design-pm` · `Sustainability` → `/sustainability` | Same |
| Layout | Three equal cells, each with its own 1 px `white/35` hairline and a small `→` at its right edge, 60 px tall | One row, one hairline, `justify-between`, no arrows (they do not fit), 44 px |
| Type | Inter 400, 16 px white (15 px from 768) | 14 px, 13 px under 375 wide |
| Fit | Sits in `VideoHero`'s 96 px bottom padding | Sits in its 112 px bottom padding |
| Short screens | At `max-height: 520px`, `.hp-hero .z-10 { padding-bottom: 4.5rem }` | Same |
| Motion | Plain fade 400 ms, delay 1,300 ms, CSS only | Same |

Must be fully visible at 390×657 and 1440×900 with no scroll.

### Statement band (exact)

Paper. Hard edge from the film, no fade.

> We design environments where brands come alive and people want to stay — then we make sure they get built exactly as imagined.

| | 1440 | 390 |
|---|---|---|
| Source | `content/home.md`, verbatim | |
| Element | `<p>`, no eyebrow, no button | |
| Layout | Left aligned on the 80 px margin, max width 1,040 px, 3 lines | 342 wide, about 6 lines |
| Padding | 128 top, 120 bottom | 96 top, 120 bottom |
| Height | 500 | 441 |

### Service sections (composition C "Grow and Settle")

`ServiceSection` takes one data object. Title, description, value, CTA, plus images. All open the same way; **each then continues differently**, so three services never read as one template repeated.

| Service | After the lead, 768 and up | Phone |
|---|---|---|
| Interior Design | Text left, vertically centred; 4:5 portrait right | Text, then 72vw portrait offset right |
| Project Management | One wide 16:9 image across the content width, then text in a 2-column row beneath | Edge-to-edge 4:3, then text |
| Sustainability | Two equal 4:5 portraits side by side, then text in a 2-column row beneath | Stacked full width, then text |

| Layout | 1440 | 390 |
|---|---|---|
| Lead | 1440×900 | 390×488, 4:5, `object-position` per table |
| Caption | 14 px, `--metal`, 16 px below, on the margin | 13 px, 12 px below |
| Text gaps | Description → value 20 px, value → CTA 32 px; or description left (6 cols), value + CTA right (5 cols) | 16 px, 16 px |

**Copy (exact)**

| | Interior Design | Project Management | Sustainability |
|---|---|---|---|
| `id` | `interior-design` | `project-management` | `sustainability` |
| H2 | Interior Design | Project Management | Sustainability |
| Description | Theme-based interiors that bring brands to life — from the first brief and mood boards to 3D walkthroughs and a full detail drawing pack. | Design-led, not construction management. We bridge the gap between approved drawings and built reality, with a designer's eye on every site decision. | LEED ID+C advisory that starts at the first design conversation — materials, MEP, and certification strategy, not a checklist at handover. |
| Value | Five steps from brief to aftercare. Concept in 5–7 days. | Non-Conformance Reports within 24 hours. 1–2 site visits a week. Snag sign-off through to handover. | Led by Girish Mishra, LEED AP ID+C. Enter late and the credits worth having are already out of reach. |
| CTA | Explore Interior Design → `/interior-design` | Explore Project Management → `/design-pm` | Explore Sustainability → `/sustainability` |
| Lead caption | Key, Saadiyat Island · Render | Joe & The Juice, Pittsburgh International Airport · Built | Pret A Manger, Al Jabriya · Render |
| Other captions | Aggreko, Jebel Ali · Render | Joe & The Juice, Streeterville, Chicago · Built | Kimbo Café, Al Zahia Mall (no label) · Café Delice, Bahrain · Render |
| Sources | `content/home.md`, `data/process.ts` | `content/design-pm.md` | `content/home.md`, `content/sustainability.md` |

The v1 "promise" line is dropped: it was a fifth element and "Spaces that elevate experience" now opens the page.

### Image table

All in `site/public/media/home/v2/`. Crop and resize only, JPEG q90, **no grading of any kind**. L and p95 use Rec. 709 luma on sRGB values at 720 px wide, measured from viewport screenshots. Gate: L ≥ .38, p95 ≥ .73.

| File | From (`media/`) | Crop x1,y1,x2,y2 | Intrinsic | Phone crop | Worst on screen L · p95 | Status |
|---|---|---|---|---|---:|---|
| `interior-lead.jpg` | `Assets/24-10-25/02.jpg` | 0,1000,5760,4240 ÷ 2 | 2880×1620 | `100% 50%` | .404 · .765 | Render |
| `interior-second.jpg` | `renders/aggreko-reception.jpg` | 800,0,2000,1500 | 1200×1500 | As is | .512 · .816 | Render |
| `pm-lead.jpg` | `projects/joe-the-juice-pittsburgh-airport/01.jpg` | 396,440,2000,1342 | 1604×902 | `50% 50%` | .547 · .886 | Built |
| `pm-wide.jpg` | `completed/chicago-02.jpg` | 0,320,1560,1198 (stops short of the menu screens) | 1560×878 | `30% 50%` | .476 · .828 | Built |
| `sus-lead.jpg` | `projects/pret-a-manger-al-jabriya/05.jpg` | Full | 2000×1126 | `30% 50%` (.40–.60 also pass; 70 % fails p95) | .392 · .806 | Render |
| `sus-second.jpg` | `projects/kimbo-cafe-al-zahia/01.jpg` | 464,0,1537,1341 | 1073×1341 | As is | .452 · .802 (file) | No label |
| `sus-third.jpg` | `projects/cafe-delice-bahrain/10.jpg` | 420,12,1300,1112 (removes its white border) | 880×1100 | As is | .448 · .838 | Render |
| `work-lead.jpg` | `projects/joe-the-juice-ras-al-khaimah/hero.jpg` | Full | 2000×1125 | `62% 50%` | .590 · .856 | No label |
| `work-makkah.jpg` | `projects/salt-makkah/hero.jpg` | 1080,0,1980,1125 | 900×1125 | As is | .383 · .845 | No label: no source says built |
| `work-riyadh.jpg` | `projects/joe-the-juice-riyadh-park/03.jpg` | 240,0,1440,1500 | 1200×1500 | As is | .408 · .942 | Render |

`projects/key-saadiyat-island/03.jpg` was tried for `sus-third` and fails: best crop L .368.

**Upscale.** `pm-lead` is the limit: 1.20× at 1920×1080. Windows taller than 1080 at 1920 exceed it.

**Alt text (exact)**

| File | Alt |
|---|---|
| `interior-lead` | Key, Saadiyat Island — a long wood-toned table built around a tree, with terracotta-coloured chairs, arched mirrors and a banquette |
| `interior-second` | Aggreko, Jebel Ali — lounge with curved armchairs under an oval slatted ceiling |
| `pm-lead` | Joe & The Juice, Pittsburgh International Airport — timber-panelled seating with framed prints, book shelves and lantern pendants |
| `pm-wide` | Joe & The Juice, Streeterville, Chicago — paper lantern pendants above a fluted counter |
| `sus-lead` | Pret A Manger, Al Jabriya — daylit double-height room with trees in planters and red seating |
| `sus-second` | Kimbo Café, Al Zahia Mall — trailing greenery on hexagonal timber frames above curved banquettes and a green wall |
| `sus-third` | Café Delice, Bahrain — an olive tree beside a patterned column, with a bar stool under green pendants |
| `work-lead` | Joe & The Juice, Al Hamra Mall, Ras Al Khaimah — warm dining room with marble-look tables, framed prints and globe pendants |
| `work-makkah` | SALT, Makkah — terracotta-coloured chairs at a long counter, facing an arched window onto the Haram |
| `work-riyadh` | Joe & The Juice, Riyadh Park — tables along the glazing under white pendants, facing a wall of books and prints |

### Approach and delivery (exact)

`id="approach"`. Pattern: 5-step process from the audit's keep list, set large on hairlines. No image: this is the page's second pause. Replaces v1's lanes.

| Element | Copy | Source |
|---|---|---|
| H2 | How we deliver | v1, passed fact check |
| Lead-in | Five steps, from brief to aftercare. | `data/process.ts` |
| Step 1 | Briefing From Client · 1 Day. Concept, location, zoning and equipment needs. | `process.ts` |
| Step 2 | Concept Development · 5–7 Days. 2–3 mood boards, schematic layout and zoning. | `process.ts` |
| Step 3 | 3D Visual & Video Walk-Thru · 10–15 Days. Render pack and walkthrough, final edits to sign-off. | `process.ts` |
| Step 4 | Detail Drawing Pack · 10–14 Days. Full contractor pack — MEP where required. | `process.ts` |
| Step 5 | Aftercare · Ongoing. Weekly check-ins through build-out to handover. | `process.ts` |
| Button | `SITE.cta.label`, solid `bg-brand-cta`, after the closing line | `SITE.cta.href` |
| Closing line | `Project Management` runs from briefing through submittal review and site inspection to snag and handover. `Sustainability` runs from kickoff to final documentation and certification. | Stage labels, `content/design-pm.md`, `content/sustainability.md` |

| | 1440 | 390 |
|---|---|---|
| Layout | Left 5 cols: H2, lead-in. Right 7 cols: five rows on hairlines, then closing line | Stacked |
| Row | Title 28 px; duration 17 px `--metal`, right aligned; summary 17 px below; 128 px tall | Title 24 px, duration under it, summary below; about 120 px |
| Links | The two service names in the closing line are real links, underlined, to `/design-pm` and `/sustainability` | Same |
| Padding | 200 top and bottom | 120 |
| Height | 1,160 | 1,060 |

### Recent projects and capabilities (exact)

`id="projects"`. Pattern: Aman and AvroKO gallery on paper; image then thin caption. Three projects replace v1's 15 tiles and rails. Films leave the homepage (they stay on `/work`).

| Element | Copy | Link |
|---|---|---|
| H2 | Recent projects | |
| Project 1, title | Joe & The Juice, Al Hamra Mall, Ras Al Khaimah | `/work/joe-the-juice-ras-al-khaimah` |
| Project 2, title | SALT, Makkah | `/work/salt-makkah` |
| Project 3, title | Joe & The Juice, Riyadh Park · Render | `/work/joe-the-juice-riyadh-park` |
| Caption under the H2, two lines | F&B · Hospitality · Retail · Corporate / 3D visualization · BIM modeling · Technical drawings | |
| Close | View all projects → | `/work` |

| | 1440 | 390 |
|---|---|---|
| Head | H2, 64 px gap | H2, 28 px gap |
| Project 1 | 1280×720 inset | 342×428 inset, 4:5 |
| Gap | 64 | 40 |
| Projects 2, 3 | Pair, 628×785 each, 24 px gutter | Stacked, 342×428 each, 40 px gap |
| Title under image | 16 px, `--ink`, on hover underline. Image + title is one link | Same, 15 px, tap on the whole block |
| Capabilities | Caption style under the H2, 14 px `--metal` | 13 px |
| Hover | Image `scale 1.03`, 900 ms `--ease-out`, inside its frame | Press `scale(.98)` |
| Height with 200 / 120 padding | 2,220 | 1,850 |

### Trust (exact)

`id="trust"`. New `HomeTrust`. Do not use `TestimonialsEditorial`: it uses mono and `Rise`.

| Block | Content | Source |
|---|---|---|
| H2 | Trusted by | `page.tsx` |
| Clients | Joe & The Juice · Unilever · Pret A Manger · Aggreko · SALT · Dave's Hot Chicken as logos, one ink tone, about 32 px optical height (round marks 44), full-width row. MUG stays text: no logo on file | `media/clients/`, recoloured to `media/home/v2/logos/`. No CSS filter |
| Numbers | `15+` Years in the industry · `10+` Brand Rollouts | Plain server text, no count-up. 64 px / 44 px |
| Sentence | We have delivered more than a hundred projects across the GCC and beyond — from independent cafés to global brand rollouts. | `home.ts` |
| Testimonials | Both verbatim and complete. Short quote first, 32 px / 24 px. Long quote 17 px; on a phone its first sentence shows and the rest sits in a native `<details>` "Read the full quote". From 768 it is always open | `data/testimonials.ts` |
| Founder | `media/team/girish.jpg` 1000×1000, L .521, p95 .808, shown 460×460, 281×281 on phone, quote beside it at 32 px, vertically centred. Quote: "Design is not merely about creating spaces, but about crafting immersive brand experiences." Girish Mishra, Founder & CEO · LEED AP ID+C. `About the studio` → `/about` | `home.ts` `TRUST.founder` |

| | 1440 | 390 |
|---|---|---|
| Order | H2 + logos; numbers + sentence; two testimonials on a hairline; founder row | Same, 1 column |
| Gaps | 120 between blocks | 72 |
| Height | 1,400 | 1,650 |

### Enquiry (exact)

`id="contact"`. New `HomeEnquiry`, `--hp-dark`, Inter only. Replaces shared `ContactBand` on home because that uses mono and `Rise`; `ContactBand` itself stays untouched.

| Element | Copy | Link |
|---|---|---|
| H2 | Work with the studio | `content/about.md` |
| Button | `SITE.cta.label` (Start a Project), `bg-brand-cta`, Inter 500, 16 px, 48 px tall | `SITE.cta.href` |
| Email | `SITE.contact.email` | `SITE.contact.emailHref` |
| Studio | `SITE.contact.location`, `SITE.contact.phone` | `SITE.contact.phoneHref` |

Heights 560 / 640. Text `white` and `--hp-dark-muted`. Focus ring `#fff`.

### Footer, header, loader

Header and loader unchanged. The `home-footer` class stays. On home only, `SiteFooter` drops the bottom service row, because the services already close the hero, and the enquiry band no longer repeats them.

### Metadata (home, in `page.tsx`)

| Field | Value |
|---|---|
| Title and OG title | Artilect Designs — Interior Design, PM & Sustainability, Dubai |
| Description and OG description | A Dubai studio for interior design, design-led project management and LEED ID+C sustainability advisory, for brands across the GCC, Europe and the USA. |

### Kept, moved, dropped against v1

| v1 | v2 |
|---|---|
| As Built stage, plan, seam, thread, One Studio | **Removed** |
| Programme lanes | Replaced by 5 calm rows |
| Work rails, 15 tiles, films, chips, CSS filters | Replaced by 3 large untouched images |
| Trust ledger | Same facts, larger, no mono |
| `ContactBand` on home | Replaced by `HomeEnquiry` |
| Service copy and values | **Kept**, fact-checked |

## 6. Facts and gaps

**Status labels: what supports each**

| Image | Label | Support | Confidence |
|---|---|---|---|
| Key | Render | `content`, `projects.json`: "a café concept"; raw render folder | Firm |
| Aggreko reception | Render | `media/renders/` | Firm |
| Riyadh Park 03 | Render | Same series as `renders/riyadh-park-interior.jpg`, which matches 02 in size, L and p95 | Firm |
| Chicago | Built | `media/completed/` | Firm |
| Pittsburgh 01 | Built | **Not itself in `completed/`.** Its sibling frame is: `completed/pittsburgh-01.jpg` matches `projects/…/02.jpg` in size, L and p95 (not byte-identical), and 01 shows the same store and shoot. `projects.json`: "delivered across the US from Dubai, with local contractors" | Firm by inference; owner confirm |
| Ras Al Khaimah | **No label** | Looks like photography, but no source says built | Q2 |
| SALT Makkah | **No label** | Not in `media/completed/`; `projects.json` does not say built | Q2 |
| Pret Al Jabriya 05 | Render | Round 1 instruction; reads as a render, no source states it | Owner confirm |
| Café Delice 10 | Render | Same series as `media/renders/delice-bar.jpg` by viewing | Owner confirm |

**Client note overridden.** Owner direction 2026-10-12 (`page.tsx` comment) wanted darker images and removed warm or white ones. The owner's −1/10 rating of v1 now overrides the dark rule. **"No Delfino" stays absolute.** Overexposed frames are still avoided.

**Claims the site must NOT make** (v1 list, unchanged, one row extended)

| Banned | Why |
|---|---|
| AI as a service on the homepage | Owner brief. `/ai` itself is untouched |
| "hundreds of projects" | Disputed. Use "more than a hundred" |
| Los Angeles | Unverified on the site (Q4) |
| Residential as a sector | Disputed. Removed from the subtitle too |
| "6 certification tiers" | S-7 |
| ~34 %, 95.9 %, 25 % market figures | No citable source (S-8) |
| Any LEED, sustainability or PM service claim about Al Rawdah **or any project shown** | Not stated in any source. The Sustainability images illustrate planting and daylight only; with the disclaimer caption removed in round 1, this reads as implied proof. Owner to accept (Q7) |
| "On site" or built labels for Calidus | Status unclear. Calidus is not on the page |
| Aggreko render → built pairing | Different rooms |
| Any Delfino photo, tile or name | Director rule, 2026-10-12 |
| "Construction management" as what PM is | Say design-led, not construction management |
| AI images without `Concept visualization` | Owner brief. No AI images are used |

**Assumptions**

| # | Assumption | If wrong |
|---|---|---|
| A1 | Warm paper `#F6F3EE` on home only; header and drawer match by `:has()` | Delete the `body:has(.hp)` rule |
| A2 | "and residential spaces" leaves the subtitle | One string (decision 1) |
| A3 | Founder shown as `Founder & CEO · LEED AP ID+C`, as v1 (audit S-9) | One string |
| A4 | Pittsburgh 01 carries `Built` | Drop the suffix |
| A5 | `sus-second` is acceptable. It looks processed: edge measure about 10 against about 5 for the other photos. Fine at 640 px, weakest under inspection | Swap to `projects/joe-the-juice-ras-al-khaimah/04.jpg` crop 0,60,1501,1936 (L .615, p95 .900). Its source text says "biophilic elements" |
| A6 | Films leave the homepage | Add one film row to Projects |

**Client questions**

| # | Question |
|---|---|
| Q1 | Residential: keep it out of the hero? (Audit decision 5) |
| Q2 | Are Ras Al Khaimah and SALT Makkah built? If yes they can carry `Built`, and Ras Al Khaimah could lead PM |
| Q3 | Project count wording: "more than a hundred" or "100+"? |
| Q4 | Los Angeles: profile PDF p.64 shows "Joe & The Juice, Studio City California". Confirm and restore? |
| Q5 | Profile PDF p.57 shows "KAFD, KSA, LEED Platinum". Artilect's work or a prior role? It would be the strongest Sustainability proof, and is unused until confirmed |
| Q6 | What does "15+ years" describe: studio, leadership or Girish? |
| Q7 | Real LEED project photographs for the Sustainability section? |

From `missing.md`: testimonials come only from the client; no policy pages exist, not relevant to this page.

**Risks left in place by decision**

| Item | Note |
|---|---|
| Hero film | Pink Joe & The Juice drive-through, cars, baked-in logo (research §6, H-23). Its `bg-ink/55` veil stays because the hero is "exactly as the original". It is the one exception to rule 3 and the least premium asset left |
| Mono | None on home: hero CTAs, footer and drawer labels are overridden to Inter from `home.css` |
| Footer | "· AI" tagline and "AI-native" blurb remain (H-4, flagged in v1). Footer is shared |

## 7. Tech

Existing app in `site/`: **Next.js 16, Tailwind v4, GSAP + ScrollTrigger, Lenis.** No new dependencies. Not Vite, not Shopify.

```tsx
// site/src/app/page.tsx: whole render. Keep the metadata block, using §5 values.
<div className="hp">
  <div className="hp-hero">
    <VideoHero {...HERO} />
    <HeroServices />
  </div>
  <StatementBand />
  {SERVICES.map((s) => <ServiceSection key={s.id} service={s} />)}
  <Approach />
  <HomeProjects />
  <HomeTrust />
  <HomeEnquiry />
</div>
```

| Item | Rule |
|---|---|
| Edit | `site/src/app/page.tsx`, `site/src/data/home.ts` (rewrite for v2, drop all As Built exports) |
| New in `site/src/components/home/` | `HeroServices`, `StatementBand`, `ServiceSection`, `Approach`, `HomeProjects`, `HomeTrust`, `HomeEnquiry`, one motion island, `home.css` |
| Remove from `page.tsx` | `AsBuiltStage`, `ProgrammeLanes`, `WorkIndex`, `TrustLedger`, `ContactBand`, `home.css`. Delete the unused v1 files once `home-footer` has moved. v1 stays in git |
| Do not touch | Shared components, `VideoHero`, `SiteHeader`, `SiteFooter` (home branch already in place), `SmoothScroll`, `layout.tsx`, service pages, `Website/`, `Revamp-Engine` |
| Images | `next/image`. Leads `sizes="100vw"`; seconds `(min-width: 768px) 640px, 72vw`; project 1 `(min-width: 768px) 1280px, 88vw`; pair `(min-width: 768px) 628px, 88vw`. `loading="lazy"`. Explicit `aspect-ratio` on every frame for CLS 0. Quality 90 on service and project images (`images.qualities: [75, 90]`), 75 elsewhere, AVIF first |
| CSS on images | **None** beyond `object-fit` and `object-position`. Lint for it: `grep -n "filter\|mix-blend\|opacity" ` on image rules, and no gradient or `::after` over any figure |
| No-JS | Whole page readable. No `Rise`, no `Reveal` |
| Tailwind | `rounded-*` is already 0. White on teal uses `bg-brand-cta` |

**Targets**

| Measure | Pass |
|---|---|
| Owner downgrade gate | All of (a)–(f). Re-measure L and p95 from **screenshots**, at both widths: figures in §5 are file-level |
| Side by side | `audit/before/home-desktop-sheet.jpg`, new page, `research/captures-v2/_sheets/premium-vs-v1.jpg` |
| Mobile page length | < 16,296 px, target ≤ 13,000 |
| Mobile Lighthouse | Performance ≥ 85, accessibility ≥ 95 |
| Parity gate | `node engine/tools/motion-parity.js --out clients/artilect/audit/motion-parity home=<url>` PASS, section `id`s as in §5 |
| Overflow | 0 px at 390. Scale on leads must not cause sideways scroll: `overflow-x: clip` on each lead wrapper |
| CLS | ≤ 0.1 |
| Browsers | Safari, Chrome, Firefox. `:has()` is supported in all three |
