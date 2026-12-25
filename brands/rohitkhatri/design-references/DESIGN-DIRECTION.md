# Rohit Khatri — Design Direction: **Show Your Work**

> Status: **approved**, 2026-11-06 by Sarthak. Decisions: concept **A Show Your Work**; glasses **elongated hexagon thin metal**; palette **yellow + ink constant with the 5 light chapter tints**; build **locally**. Motion director's §4 changes to the AD draft stand (no Flip host, inline rig slots, 2 font families + lazy Caveat, red SHIPPED only on ✅ cards). Every agent building this site reads this file first. It is locked once the owner approves it.
> Facts come only from `../source/` (`FACTS.md`: ✅ may be shown · 📄 needs Rohit's OK · ❓ never). Research: `/research/personal-world-references.md`. Reference (study only): `../reference/nesilnoble/TEARDOWN.md`.
> Companion files: `CHARACTER.md` (the illustrated Rohit) and `STORYBOARD.md` (scene by scene, 390 px first).

## 1. Concept

**Show Your Work.** Rohit's site gets built in front of you. It opens as a pencil sketch on volt-yellow graph paper: an unfinished Rohit, with wireframe boxes where his worlds should be. Your scroll is the pen. It inks him, floods him with colour and brings him to life, and as he wakes the wireframe boxes around him fill in as his four real worlds. Every chapter after that keeps the same rule: first the sketch, then the shipped thing. The site claims nothing it does not show.

**Why it fits this brand, from evidence**

| Evidence | Says | File |
|---|---|---|
| "what means something is that you can show your work" | The hinge phrase, in the school's own About copy | `source/web/theaipreneurs-school/content/pages__about.md` |
| "Credibility shown, not claimed." | Rohit's channel voice rule | `source/brand/channel-brief.md` |
| "He is not a full-time creator who talks about building. He is a full-time operator who also creates." / "Most AI creators teach. Rohit does." | The positioning: doing beats talking. Sketch (talk) to built (do) is that sentence made visual | `source/brand/brand-identity.md` §1, §7 |
| "The knowledge isn't the moat… We publish our syllabus openly" | Working in the open; the Open Workshop is the proof | `.../pages__manifesto.md` (rule 4) |
| "Here is the exact structure." / "Here is the structure" | His recurring phrase: he shows the scaffold | `source/brand/tone-of-voice.md` §2, §5 |
| Senior Product Manager at Microsoft ✅; three-time founder ✅ | A PM's working life *is* spec, wireframe, prototype, ship | `source/FACTS.md` |
| `#FFF01F` volt yellow + `#0D0D0D` ink, DM Sans + Caveat, bullseye / dot-grid / line-system shapes | His real Instagram identity. We keep the yellow and ink and flip them bright: yellow becomes the paper, black becomes the ink | `source/brand/brand-design-guide.md` §2–4 |
| Think. Build. Learn. Share. Repeat. | Owner's philosophy line. It becomes the chapter rail, and "Repeat" closes the loop at the end | `source/BRIEF.md` |
| Real look: voluminous swept-back black hair, full beard, dark plain tees, thin metal frames in one photo | The character's identity reference | `source/assets/owner/*.png` |

**How it beats the reference (nesilnoble.com).** We learn its structure, not its art (`TEARDOWN.md` §7a):

| Reference does | We do instead |
|---|---|
| Head lid opens, camera dives through a ring tunnel | No head-opening and no tunnel. The transformation is **sketch → ink → colour → alive**, and it covers the whole page, not only the character |
| Dusky purple/teal/green mid-tones, skin tinted from the background | Bright: volt paper and light tints, true skin tones that never re-tint (`CHARACTER.md`) |
| Bouncy, tilted, randomly jittered display letters | Brand-approved motion only: ink wipes from the left, weight shown by an ink fill. No bounce, spiral or typewriter (`brand-design-guide.md` §7) |
| Bust-only host who waves | A full-figure host who works: he draws, carries, stamps, sits, and rides between floors |
| Phone gets a "use a bigger screen" notice, clipped headlines, LCP 6.4 s | Designed at 390 px first, H1 visible at first paint, no notice, parity gate |
| Work starts ~74 % down; ~30 screens | Four worlds finish inking by the end of screen 2; home is ~13 phone screens with a chapter rail and skip links |
| Contact is one email | Contact by intent: Learn · Build · Collaborate · Talk |

**Where the "ahead of the market" feel comes from** (pattern numbers from the research file):
1. **One owned metaphor** (pattern 6): the drafting table. Sections are named in it (Spec, Stamp, Shadow Board).
2. **Chaptered colour worlds with a HUD** (pattern 2): each chapter has its own tint, and the rail shows each one as inked or still in pencil.
3. **A living character as small islands** (patterns 3, 4): an inline SVG rig. He blinks, looks around, pushes his glasses up when tapped, and speaks in short numbered beats ("1 of 3").
4. **Resources as objects** (pattern 5): a pegboard shadow board.
5. **Fast-travel doors** (pattern 7) to each world's own site, with View Transitions.
6. **Phone-specific controls instead of a gate** (pattern 8): tap and last-touch replace hover and pointer.

**Rejected**
- **The Loop.** Think·Build·Learn·Share·Repeat as a giant dial that scroll rotates, with Rohit walking its rim. The five words are "suggested, not final" (`BRIEF.md`), five stations do not map onto four worlds, and text on a rotating ring reads badly at 390 px. We keep its words only as the chapter-rail labels.
- **Small Planet.** Rohit on a tiny planet that rotates each world over the horizon. Its evidence is only the brief's structure, not his own words. It sits too close to Messenger (abeto, research #5) and to the generic "creator universe" trope, and a rotating horizon needs canvas or WebGL to look right on phones.
- Screened out early: *"PM by day, builder by night."* "By night" is not in any source, and a day/night flip repeats the engine's last two hinges (KK Two Skies, Underneat Nine to Nine).

## 2. Tokens

```css
:root {
  /* Constants: the brand design guide, flipped bright */
  --volt:     #FFF01F;  /* brand primary yellow (guide §2). Here it is the paper, not the text */
  --ink:      #0D0D0D;  /* brand bg, used as ink. 16.4:1 on volt, 18.6:1 on paper */
  --graphite: #4A4A48;  /* secondary text, ≥ 6.7:1 on every tint */
  --pencil:   #3D6FD9;  /* construction lines in sketch states only. Never body text (3.96:1 on volt: lines and ≥ 18 px labels only) */
  --signal:   #FF3030;  /* brand accent red (guide §2). Only the SHIPPED stamp and the one primary CTA chip, always on ink (5.3:1). Never as text on light tints */
  --paper:    #FAFAF5;  /* cool off-white (the guide bans warm beige) */

  /* Chapter tints: bg only; ink text on all, contrast ≥ 14.6:1 */
  --t-spec:     #FFF01F; /* 00 THINK: volt graph paper, his Instagram yellow */
  --t-build:    #FAFAF5; /* 01 BUILD: drafting paper */
  --t-learn:    #CFE4FF; /* 02 LEARN: clear-sky blue, the turning point */
  --t-share:    #FFF8B8; /* 03 SHARE: soft volt; the content world is his yellow */
  --t-workshop: #C6F2D6; /* 04 OPEN: workshop mint */
  --t-beyond:   #E4E0F5; /* 05 BEYOND: still lavender-mist, slower */
  --t-repeat:   #FFF01F; /* 06 REPEAT: back to volt, the loop closes */
  /* World tints (doors, cards, worlds page) */
  --w-school:  #C6F2D6;  /* The AiPreneurs School */
  --w-agency:  #FFD4DE;  /* The AiPreneurs Agency */
  --w-content: #FFF01F;  /* rohitkhatri.ai content and experiments */
  --w-dharma:  #E4E0F5;  /* The Dharma Code */

  /* Character: sampled from source/assets/owner/*.png (see CHARACTER.md) */
  --skin: #D9A07F; --skin-shade: #9C6548; --skin-deep: #7D543F; --hair: #121010; --tee: #1A1A1A;

  /* Type: Google Fonts, OFL, self-hosted subset WOFF2 + preload */
  --display: "Bricolage Grotesque", "DM Sans", system-ui, sans-serif; /* variable wght 200–800, opsz */
  --body:    "DM Sans", system-ui, sans-serif;   /* the brand's own face (guide §3) */
  --hand:    "Caveat", "Bradley Hand", cursive;  /* the brand's "whisper" face: pencil margin notes only, never essential copy */
  --mono:    "DM Mono", ui-monospace, monospace; /* chapter numbers, spec labels, rail */

  /* Motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);   /* entrances (brand: ease-out in) */
  --ease-in:  cubic-bezier(.7, 0, .84, 0);   /* exits (brand: ease-in out) */
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 220ms; --t-base: 560ms; --t-slow: 1000ms;
}
```

**Starter mapping** (`preview/src/styles/tokens.css`):
- `--bg` = the active chapter tint (tweened on the stage)
- `--ink` = `#0D0D0D`
- `--metal` = `--volt` (the signature accent)
- `--haze` = `--paper`
- `--accent-line` = `--pencil`
- `--focus` = `#0D0D0D` as a 3 px outline with a 2 px volt offset ring, visible on every tint

Sections use only these plus `--signal` and the world tints.

**Type pairing, argued:**
- **Bricolage Grotesque (display).** Its optical-size range gives a hairline "pencil" cut and a heavy "ink" cut of one family. The Inking shows both at once (pencil outline under an ink clip), so we never animate weight on laid-out text.
- **DM Sans (body)** and **Caveat (notes)** are Rohit's own brand fonts, so the site reads as his.
- **DM Mono** is the same family's mono, used for the "spec" voice.
- Nothing here is a default (no Inter, no Space Grotesk), and none of it is the reference's type (Big Shoulders, Melodrama).

**Palette check.** Refero is manual-only for us (`library/references/refero/README.md`). The nearest verified award palettes in the research are Shelby's Desk (`#FFFD61` yellow + `#FFBAF5` pink, light, illustrated, Awwwards HM Oct 2026) and Lando Norris (one acid accent on ink). Both confirm that one loud yellow + ink + soft secondary tints holds up on a shipped illustrated site. The contrasts above are computed (WCAG 2.x). No tint is close to the reference's palette (`#545388 #7B3F6E #3E5591 #2A2650 #2B6468 #4C6230 #8A3D4E`, all dark mid-tones), to KK's bone/gold and ink/silver, or to Underneat's cream/cocoa.

**Brand-guide conflict → owner decision 3.** The guide is written for Instagram slides: dark only, yellow the only accent, no warm tones. This site keeps yellow + ink as the constant, but adds light chapter tints and flips to bright. That follows the owner's rule that premium means bright and the brief's call for colour worlds. The strict alternative is in §6.

Dev fonts URL (ship self-hosted): `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=DM+Mono:wght@400;500&family=Caveat:wght@500&display=swap`

**Logo.** No logo file exists. The wordmark is specified in `brand-design-guide.md` §1: `rohitkhatri.ai`, DM Sans 700, always lowercase, `#0D0D0D` on yellow. Set it as live text to that spec; never redraw it as a graphic. The RK initials circle (volt with ink) is the favicon and the closed state of the phone chapter pill.

## 3. Motion principles (motion director, 2026-11-05 · draft, owner gate pending)

> Inputs: §1 concept, `STORYBOARD.md`, `CHARACTER.md` §3 rig, `../reference/nesilnoble/TEARDOWN.md` (techniques rebuilt, never copied), `library/motion/RECIPES.md`, `library/motion/MOBILE-PARITY.md`. Stack: engine starter (Vite + vanilla JS + GSAP 3 / ScrollTrigger + Lenis on desktop). Astro mapping at the end of §4.

**Grammar.** Every moment is one move at a different size: **sketch → ink → colour → alive**.

| Step | Technique (only compositor-friendly or SVG-stroke properties) | Scrubbed ease | Time-based ease / duration |
|---|---|---|---|
| 1 Pencil | SVG `stroke-dashoffset` on `pathLength="1"` paths (no DrawSVG plugin, 0 KB) | `none` | `--ease-inout` (`power3.inOut`), 0.5–0.8 s |
| 2 Ink | Same, on the ink layer; text gets an `aria-hidden` ink copy revealed by `clip-path: inset(0 X% 0 0)` from the left | `none` (the scroll is the pen) | `expo.out` (`--ease-out`), `--t-base` 560 ms |
| 3 Colour | Flat fills revealed by a `clip-path` rect wipe from the left (`#rk-fill-layer`, cards, doors) | `none` | `expo.out`, 560–1000 ms |
| 4 Alive | A **time-based beat** fired when the scrub crosses a point: blink 120 ms, glint 500 ms, head turn 600 ms, stamp 220 ms | — | `expo.out` in, `power4.in` (`--ease-in`) out |

**Rules**
- **Nothing bounces.** No `back.*` or `elastic.*` anywhere, including the character (this tightens the §3 draft that allowed `back.out(1.2)` on poses). Type: fade-up, punch-in 0.9 → 1, slide from the left only.
- **One hero moment per page** (Inking · Lift · Shadow Board). Home's chapter scenes are tiered: only the hero and BEYOND hold a sticky stage on phones; Stamp and Repeat are in-view scenes on both breakpoints; everything else is `initReveals()`.
- **Architecture: real sections, CSS `position: sticky` stages, no ScrollTrigger `pin`.** Each scene section is `height: calc(100svh + scene length)` with a `100svh` sticky stage, and a scrubbed timeline on the outer wrapper (`start: 'top top', end: 'bottom bottom'`). No pin-spacer reflow, no iOS address-bar jitter, and a stage is never taller than the screen. Chapters use named labels (the reference's one-timeline idea, split per section).
- **Scrub values.** Desktop `scrub: true` (Lenis does the smoothing, `lerp ≈ 0.1`). Phone `scrub: 0.4` with native touch scroll. **The parity gate must also pass with `?scrub=raw`** (a debug flag that forces `scrub: true` on phones) so lag is never what hides long frames.
- **Snap.** Desktop only, and only on The Lift floors. No snap on phones, none in the hero (snapping a thumb feels like being held).
- **Chapter tint.** One registered `@property --bg { syntax: '<color>' }` on `<html>`, scrub-tweened over 40 svh at each chapter edge; art shades from it with `color-mix(in oklab, …)`. Skin, hair and beard never re-tint (`CHARACTER.md` §4).
- **Host.** One rig **template** (`<template id="rk-rig">`) cloned into an inline slot per chapter as the slot comes within 1.5 screens (rig parts animate per instance; `<use>` cannot). Continuity between chapters is a walk-out / walk-in (600 ms), not a fixed host flying between slots. Pivots: `svgOrigin` values from `CHARACTER.md` §3. Pose swaps toggle `visibility` on hand/mouth groups, never morph.
- **H1 and name in static HTML, visible at first paint.** Never `opacity: 0`, never waiting on JS (the reference's 6.4 s LCP). The starter currently renders sections client-side, so hero, Worlds title and Workshop title markup must be authored into each page's HTML and `mount()` hydrates it (see §4 budget).
- **No layout animation.** No `letter-spacing`, `font-weight`, `width/height/top/left` tweens (the reference's 0.23 CLS). Pencil and ink copies of the H1 use the same font and weight, so the ink clip covers a fixed box.
- **Extras load after the first interaction.** Eyes-follow, idle blink loops, hype-word pointer lean and margin-note hovers live in `host-extras.js`, `import()`ed on the first `pointerdown`/`keydown`/`scroll` or `requestIdleCallback` (whichever is first). **No audio in v1.** Any phase-2 sound is fetched only after the visitor switches it on.
- **Never trapped.** Rail and "Skip to worlds" / "Contact" are real anchors; jumping into a scene lands on its scrubbed state; the phone chapter sheet traps focus only while open (Esc, back and scrim close it). No wheel or touch interception anywhere.
- **Pause what is off-screen.** Every loop (blink, breathe, glint) is killed by an IntersectionObserver and on `visibilitychange`. No canvas, no `feTurbulence` grain, no `filter`/`backdrop-filter` animation.
- **Reduced motion:** calm stacked page. Scene sections lose their extra height (`--scene-len: 0`); every scene shows its final inked frame; the host stands in each chapter's key pose; `--bg` swaps per section without a tween; nothing at opacity 0; extras never load.
- **Save-Data:** extras, Caveat and the rig sheet prefetch are skipped; scenes still run (they cost no extra bytes). *Change from the draft, which treated Save-Data as reduced motion. AD / owner call.*

**Token → GSAP map:** `--ease-out` = `expo.out` · `--ease-in` = `power4.in` · `--ease-inout` = `power3.inOut` · `--t-fast` 0.22 · `--t-base` 0.56 · `--t-slow` 1.0.

## 4. Signature moments

### 4.0 Moments at a glance

| # | Page · section | Moment | Technique | Phone (< 768 px) | JS gz | Media |
|---|---|---|---|---|---|---|
| 1 | Home · 00 THINK | **The Inking** (page hero) | `stickyScene` 1.4 / 1.6 screens, scrubbed stroke + clip wipes, time-based "alive" beat | Same sticky scene, stacked layout, host docks in-stage, 2×2 doors | ~7 KB | Inline SVG hero pose ≤ 15 KB gz in HTML |
| 2 | Home · 01 BUILD | **The Stamp** | `playInView` scene on the card row (desktop: host walks the row) | `playInView` per card, arm + stamp enters | ~3 KB | rig sheet (shared) |
| 3 | Home · 02 LEARN | **The Hype Filter** | `stickyScene` 1.6 screens, scrubbed strikes, seeded word layout | In-flow column, per-word scrubbed strike, sticky host bust ≤ 28 svh | ~3 KB | — |
| 4 | Home · 05 BEYOND | **Un-inking** | `stickyScene` 1.8 screens, reverse grammar, slowed | `stickyScene` 1.2 screens, same beats | ~2 KB | — |
| 5 | Home · 06 REPEAT | **Repeat** | `playInView`; "Start over" = same-document View Transition | Same | ~2 KB | — |
| 6 | All pages | **Build-log rail** | ScrollTrigger `onToggle` per chapter + ink clip | Bottom pill + sheet | ~3 KB | — |
| 7 | Worlds · Lift | **The Lift** (page hero) | `stickyScene` 4 screens, building column travel, door leaves, desktop snap | In-flow floors, sticky car ≤ 32 svh, `playInView` doors per floor | ~5 KB | — |
| 8 | Open Workshop · board | **The Shadow Board** (page hero) | Per-row scrub: lift + 3D flip into card; side sheet | 2-col, `playInView` per row; bottom sheet with swipe-close | ~5 KB | — |

Supporting (quiet): chapter tints (`chapterTint`), SHARE bands ink in from the left (`swirlWipe` on enter), creator snap rail (`rail.js`, ink border on the snapped card), workshop teaser tools lift as they snap, proof row `initReveals()`, header `hideOnScroll`.

### 4.1 The Inking (Home hero, the signature)

**Where.** First screen. Volt graph paper; "Rohit Khatri" in a pencil cut; credentials in ink; a pencil-sketched full-figure Rohit with construction circles; four wireframe X-boxes. The visitor's scroll inks the name, inks him, floods him with colour; he wakes, looks at you, pushes his glasses up; then the four boxes fill in as his worlds.

**Static first frame (LCP).** The `<h1>` is real text in the HTML: Bricolage 800, `color: color-mix(in oklab, var(--pencil) 22%, var(--volt))` plus a 1.25 px `-webkit-text-stroke: var(--pencil)`. That is painted text, so it is a valid LCP candidate at first paint. The ink copy is an `aria-hidden` span stacked on it (same font, weight, metrics) with `clip-path: inset(0 100% 0 0)`. The sketch SVG (pencil + ink + fill layers, hero pose only, ≤ 15 KB gz) is inline in the HTML with explicit `width/height` / `aspect-ratio`.

**Trigger and timing** (`stickyScene`, labels in scene progress 0 → 1):

| Range | Beat | Tweens | Ease |
|---|---|---|---|
| 0 | Idle on load | Pencil guides shimmer once: `#rk-pencil-layer` dashoffset 0.15 → 0, 0.8 s, after `load` + 300 ms (no-op on reduced motion). Bubble "1 of 3 · Scroll to finish the drawing." fades up, 560 ms | `power3.inOut` / `expo.out` |
| 0.00–0.22 | Name inks | ink copy `clip-path inset(0 100% 0 0) → inset(0 0% 0 0)`; credentials underline draws | `none` |
| 0.05–0.45 | Body inks | `#rk-ink-layer path` dashoffset 1 → 0, sorted top → bottom (hair wave first), `stagger` spread so ≤ 10 paths move per frame; Caveat margin notes ink at 0.12 and 0.30 (clip wipe) | `none` |
| 0.45–0.62 | Colour floods | `#rk-fill-layer` clipPath rect `x: -400 → 0` (transform on the clip rect) | `none` |
| 0.55–0.68 | Pencil erases | pencil layer dashoffset 0 → −1 and opacity 1 → 0 | `none` |
| **0.68 (beat)** | **Alive** (time-based, fires forward, rewinds on scroll back) | glint sweep 500 ms → eyes open (lid scaleY 1 → 0, 120 ms) → blink → head turns to camera `rotation 4 → 0`, 600 ms → right hand swaps to thumb-tap, glasses `y −6 → 0` 500 ms → mouth "closed smile". Total ≈ 1.4 s. Rewind: `timeScale(2).reverse()` | `expo.out`; push-up `power3.inOut` |
| 0.75–0.86 | Host steps aside | Desktop: host `x −6 %`, turns toward the arc, pointing hand. Phone: name + credentials `yPercent −120` out of the stage top; host `scale 1 → 0.42`, moves to the stage's bottom-right dock; the dock box has `overflow: hidden`, so the scaled full figure reads as a bust (a `viewBox` swap cannot be tweened) | `power3.inOut` |
| 0.78–0.94 | Worlds fill | Per X-box (stagger 0.035): X strokes erase, frame inks (dashoffset), tint floods (clip wipe from the left), title + one line slide from the left 24 px, action chip punch-in 0.9 → 1 | `none` within scrub |
| 0.94–1.00 | Hold | Nothing moves: the payoff frame is fully on screen before the stage releases | — |

- Desktop: `stickyScene` length 1.4 screens, `scrub: true` + Lenis. Layout: name left on 2 lines, host centre-right full figure, 4 boxes in an arc.
- Speech beats: tapping/clicking the bubble advances "2 of 3", "3 of 3"; it never covers the H1 (bubble anchored to the host's head, `max-width: 42vw`).

**Technique.** NEW HELPER `stickyScene` (generic) + NEW HELPER `drawStroke` (generic) + GSAP timeline; `clip-path` wipes as in `swirlWipe`. Why GSAP: labelled multi-step timeline with a scrub-crossing beat; CSS scroll-driven animations cannot fire the time-based "alive" beat or rewind it cleanly.

**Phone translation (< 768 px).** Same technique, same beats, same order. `stickyScene` length **1.6 screens**, `scrub: 0.4`, stage `100svh`. Layout: name on top (2 lines, `clamp(56px, 17vw, 72px)`, fits 390 with 16 px margins), credentials under it, host in the bottom 55 %. Beat 0.75–0.94 clears the top and docks the host, so the 2×2 doors take the freed screen. Margin notes appear in sequence (no hover). Eyes look toward the last touch point (extras module). **Payoff frame (same as desktop):** inked name gone up / inked host awake in the corner, four tinted world doors with their actions, all inside 390 × 844.

**Reduced motion end state.** No sticky height. Inked H1 (the ink copy at `inset(0)`), coloured host in the alive pose (eyes open, closed smile), pencil layer hidden, margin notes static; the 2×2 / arc doors follow in normal flow, filled.

**Cost.** ~7 KB gz section JS + ~4 KB for the two new helpers (shared). No raster, no video. HTML +15 KB gz (inline SVG). Main thread on the 4× phone: ~3–5 ms per scrub frame (≤ 10 stroke paths + one clip rect repaint inside the host's box). **LCP risk: low** once the hero HTML is static (H1 painted at first frame; GSAP is a deferred module).

### 4.2 The Stamp (Home, 01 BUILD)

**Where.** Drafting paper. Four cards in pencil: three ventures `[needs client input]` and "Senior Product Manager at Microsoft" (✅). Each card inks, and a red stamp lands on it.

**Honesty rule (changes the AD draft).** The red **SHIPPED** stamp lands only on cards whose facts are ✅. Placeholder cards get a dashed pencil stamp outline "[pending]" (same motion, no red, no claim). Until the ventures are confirmed the preview stamps the Microsoft card with **SHIPPED** only if the owner accepts that word for a role; otherwise the ✅ "three-time founder" summary card carries the red stamp. *AD / owner call.*

**Trigger and timing.** `playInView(row, build, { threshold: 0.5 })` on both breakpoints (demoted from the draft's 2-screen pin: one hero per page, and a shorter home).

| Time (per card, desktop staggered 0.55 s along the row) | Beat | Ease |
|---|---|---|
| 0–0.5 s | Card frame draws (`drawStroke`) | `power3.inOut` |
| 0.2–0.65 s | Text ink copy clip-wipes from the left | `expo.out` |
| 0.75 s | Stamp drops: `scale 1.25 → 1`, `opacity 0 → 1`, `rotation −8 → −4`, 220 ms | `power4.in` (impact, no rebound) |
| 0.97–1.3 s | Ink bleed ring: stamp texture `opacity .6 → 1`, card `y 2 → 0` (the hit) | `expo.out` |

Desktop host: walks along the row between card beats (two-pose step A/B swap every 180 ms, `x` tween 0.55 s `power3.inOut`), arm brings the stamp down on each beat. Total row ≈ 2.6 s. Hover on a stamped card: stamp lifts 2 px (CSS, 220 ms).

**Phone translation.** Vertical stack; `playInView` **per card** (≥ 50 % in view), 1.3 s each, replays on re-entry and tap. Instead of moving the whole host, the rig's arm + stamp group (`#rk-arm-r` + stamp prop, cloned) enters from the right edge `xPercent 60 → 0`, 350 ms `expo.out`, presses, exits. **Payoff frame:** an inked card with the stamp on it, same as desktop.

**Reduced motion.** Cards inked, stamps in place, host standing with the stamp.

**Cost.** ~3 KB gz. Main thread trivial (time-based, 1–2 cards at a time). LCP none.

### 4.3 The Hype Filter (Home, 02 LEARN)

**Where.** Sky tint. Words from his banned list (`tone-of-voice.md` §5: game-changer, revolutionary, supercharge, level up, "the secret to") float around the turning-point paragraph `[needs Rohit's OK]`. Scroll strikes each through; they fall away; the closing line inks: "No hype. No income promises. No fake testimonials. No fake scarcity."

**Accessibility.** Words are `<del>` inside a list introduced by a visually hidden "Words you will not read here:", so screen readers never read hype as a claim.

**Trigger and timing (desktop).** `stickyScene` 1.6 screens, `scrub: true`.

| Range | Beat | Ease |
|---|---|---|
| 0.00–0.15 | Words drift in, each with its own `y` speed (0.3–0.8 of travel); positions and ±4° tilts come from a **seeded RNG** (stable every load, no CLS; the reference's seeded-type idea used for layout, not letter jitter) | `none` |
| 0.15–0.75 | Strike per word: hand-drawn ink path dashoffset 1 → 0, one after another | `none` |
| each strike crossing (beat) | Host's left brow up: `rotation −8`, `y −3`, 300 ms; back down after 600 ms | `expo.out` |
| 0.78–0.90 | Struck words fall away: `y +40`, opacity → 0 | `power4.in` |
| 0.85–1.00 | Closing line ink copy clip-wipes from the left | `none` |

Desktop extra (lazy): words lean away from the pointer, `quickTo` 0.6 s, max 12 px. Hovering a struck word raises the brow too.

**Phone translation.** No sticky stage (the paragraph plus five words do not fit one 844 px stage readably). Words sit in a single column above the paragraph; **each strike is scrubbed by its own word's position** (`ScrollTrigger` per word, `start 'top 75%'`, `end 'top 45%'`, `scrub: 0.4`), so the scroll is still the pen. The host bust is `position: sticky` at the section top, ≤ 28 svh, and plays the brow beat on each strike. The closing line inks in view (`playInView`, 0.9 s `expo.out`). **Payoff frame:** a column of struck words, the closing line in ink, the brow up: same as desktop.

**Reduced motion.** Words already struck (and kept, not fallen away, so the joke reads), closing line inked, host in the skeptic pose.

**Cost.** ~3 KB gz. Main thread: ≤ 2 stroke paths per frame. LCP none.

### 4.4 Un-inking (Home, 05 BEYOND)

**Where.** Mist tint. The opposite move: colour drains back to pencil around a seated Rohit, eyes closed, while one centred line `[The Dharma Code + personal detail, needs client input]` inks in.

**Trigger and timing.** `stickyScene` desktop **1.8 screens**, phone **1.2 screens** (1.5× slower per beat than the hero).

| Range | Beat | Ease |
|---|---|---|
| 0.00–0.40 | Fill clip wipes back **right → left** (`#rk-fill-layer` rect `x 0 → 400`) | `none` |
| 0.25–0.65 | Ink layer `opacity 1 → 0.2`; pencil layer draws back in (`drawStroke`) | `none` |
| 0.20–0.70 | Graph-paper grid fades out (`opacity` on the grid layer, a pseudo-element, compositor only) | `none` |
| 0.55–0.90 | The line inks in from the left | `none` |
| while in view | Breathe loop: torso `scaleY 1 ↔ 1.012`, 3.2 s `sine.inOut` yoyo; eyes stay closed (no blink here) | — |

**Phone translation.** Same sticky scene and beats, host above the line, `scrub: 0.4`, 1.2 screens. **Payoff frame:** a pencil Rohit seated, mist paper, one inked line: same as desktop.

**Reduced motion.** Pencil Rohit seated, line inked, mist tint, no breathe.

**Cost.** ~2 KB gz. Main thread: one clip rect + opacity; breathe loop is a single transform, paused off-screen.

### 4.5 Repeat (Home, 06 REPEAT)

**Where.** Volt graph paper returns. Rohit holds a pencil out toward four intent buttons: Learn · Build · Collaborate · Talk. "Start over ↺".

**Trigger and timing.** `playInView(section, build, { threshold: 0.5 })` both breakpoints (demoted from the draft's 0.8-screen pin). Arm extends with the pencil, 700 ms `power3.inOut`; each button's frame draws (400 ms) then its fill clip-wipes (500 ms `expo.out`), stagger 0.12 s; newsletter link fades up last.

**"Start over" (changes the AD draft).** A scrubbed hero cannot "replay a 1 s Inking" at the top: at scroll 0 its honest state is the sketch. So "Start over" runs a **same-document View Transition** (`document.startViewTransition`, 400 ms: the old page wipes off to the right with a `clip-path` keyframe on `::view-transition-old(root)`), jumps to the top instantly, and resets the bubble to "1 of 3". The visitor then inks it again. Fallback (no VT / reduced motion): instant jump.

**Phone translation.** Same scene; 4 full-width buttons in the thumb zone, host above them, pencil offered downward toward the first button. **Payoff frame:** host offering the pencil, four inked buttons: same.

**Reduced motion.** Pose and buttons final; Start over is an instant jump.

**Cost.** ~2 KB gz. 0 KB for View Transitions.

### 4.6 The build-log rail (all pages)

**Where.** Desktop: fixed left rail of 7 words (THINK · BUILD · LEARN · SHARE · OPEN · BEYOND · REPEAT; on Worlds: floors 1–4). Phone: bottom-centre pill "02 / 06 · LEARN ▾" that opens a sheet with all chapters, "Skip to worlds" and "Contact".

**Trigger and timing.** One `ScrollTrigger` per chapter, `onToggle` only (no scrub). Active word: ink copy `clip-path` wipe 560 ms `expo.out`; visited words stay inked; unvisited stay pencil. Pill label swaps with `crossfade` (300 ms). Sheet opens with `clip-path: inset(100% 0 0 0) → inset(0)`, 400 ms `expo.out`; focus moves into it, Esc / back / scrim close it.

**Phone translation.** The pill and sheet *are* the phone version; the "inked vs pencil" state is shown on the sheet's list, and the pill's RK circle fills clockwise with page progress (`conic-gradient` driven by one CSS variable, updated in the same ScrollTrigger callback). **Payoff:** you always know where you are and can leave. Drop the long-press easter egg on phones (it collides with the iOS long-press callout).

**Reduced motion.** States swap instantly.

**Cost.** ~3 KB gz. Negligible main thread.

### 4.7 The Lift (Worlds page hero)

**Where.** `/collections/worlds/`. A building cross-section: the lift shaft in the centre with Rohit in the car, world rooms either side. Each floor the car stops, the doors open on that world, the page re-tints, one action appears. Floor indicator 1–4 at the top.

**Static first frame.** H1 "Four worlds. One builder." is static HTML, ink-wiped on load only as a decoration of an already-visible pencil copy (same pattern as 4.1).

**Trigger and timing (desktop).** `stickyScene` **4 screens**, `scrub: true`, labels `f1…f4`, **snap** `{ snapTo: 'labelsDirectional', duration: { min: 0.3, max: 0.6 }, delay: 0.1, ease: 'power1.inOut' }` (desktop only).

| Per floor (0.9 screen; Dharma 1.2 screen, slower) | Beat | Ease |
|---|---|---|
| 0.00–0.30 | Doors close: the two door leaves slide `xPercent ±100 → 0` (transform, not clip-path) | `none` |
| 0.30–0.55 | Car "descends": the building column `yPercent` moves up one floor while the car stays centred; indicator digit rolls (`yPercent −100`, masked) | `none` |
| 0.55 | `--bg` reaches the floor's world tint (`chapterTint` edge inside the scene) | `none` |
| 0.55–0.80 | Doors open (leaves `xPercent ±100`); host mouth → smile (beat, 300 ms `expo.out`); room content inks from the left | `none` |
| 0.80–1.00 | Hold on the open floor | — |

Hover on a room's action: chip punch-in 0.97 → 1 (CSS). Fast-travel doors below the scene: see note.

**Phone translation.** **No pin.** Four in-flow floor sections, ~1 screen each, under a sticky car header **≤ 32 svh** (host in the car + floor indicator) that ends with the section. When a floor is ≥ 50 % in view (`playInView`): doors close 350 ms `power4.in` → indicator rolls → car `y 6 → 0`, 300 ms `power3.out` (the stop) → doors open 600 ms `expo.out` → host smiles → the world card under the doors inks from the left (500 ms). `--bg` follows the floor (`chapterTint`). Dharma floor plays at `timeScale(0.7)`. **Payoff frame (same):** open doors on the world's tint, host smiling, the world's line and action readable.

**Reduced motion.** Four stacked open rooms, each on its tint, host in each car smiling; indicator static.

**Cost.** ~5 KB gz. Main thread on desktop: one column transform + two leaf transforms per frame (compositor). LCP none (H1 static).

**Fast-travel doors (changes the AD draft).** Cross-document View Transitions only work **same-origin**; the worlds live on other domains. So outbound doors play a 280 ms "doors close" CSS animation on click and then navigate; skipped for modifier / middle clicks and reduced motion. Internal links (Home ↔ Worlds ↔ Workshop) use `@view-transition { navigation: auto }` ≤ 400 ms.

### 4.8 The Shadow Board (Open Workshop hero)

**Where.** `/products/open-workshop/`. Mint pegboard. Each tool hangs over its painted outline; as it reaches the centre it lifts off and flips into a card (title, type, one line). Verified first: open syllabus, quiz, facts page (✅); then Claude Code / AI video / coding-template slots `[links needed]`. Tap opens a tool sheet in place.

**Trigger and timing (desktop, 4 columns).** Per row: `ScrollTrigger` `start 'top 70%'`, `end 'top 35%'`, `scrub: true`:

| Range | Beat | Ease |
|---|---|---|
| 0.00–0.35 | Tool lifts: `y 0 → −14`, `rotation −2 → 0`; a pre-drawn soft shadow element fades in (`opacity`, never `box-shadow` tweening) | `none` |
| 0.35–0.75 | Flip: `rotationY 0 → 180` (CSS 3D, `backface-visibility: hidden`, `perspective: 900px`); card face shows | `none` |
| 0.70–1.00 | Card text ink copy wipes from the left; outline keeps its painted shape | `none` |

Hover (desktop): card lifts 6 px, Caveat label inks (CSS 220 ms). Click → side sheet `clip-path: inset(0 0 0 100%) → inset(0)`, 400 ms `expo.out`, hash `#tool/<slug>`, Esc / back closes. On close, the outline gets a "taken" tick (`drawStroke`, 400 ms); count kept in `localStorage` (the visitor's own, never shown as a statistic).

**Phone translation.** 2-column board; per row `playInView` (≥ 50 %): lift 450 ms `expo.out` → flip 600 ms `power3.inOut` → ink 400 ms; the two tools stagger 0.12 s. Tap (press scale .97) opens a **bottom sheet** at 88 % height (`clip-path` up 400 ms), swipe-down closes (pointer drag on the handle, close past 80 px or a fast flick), back button closes. Type chips in a snap row. **Payoff frame (same):** tools turned into cards over their outlines; a sheet opens in place.

**Reduced motion.** Tools already cards; outlines visible; sheets open instantly.

**Cost.** ~5 KB gz (incl. the sheet + swipe). Main thread: 2–4 transformed elements per row. LCP none.

### 4.9 Microinteractions (all in `host-extras.js`, loaded after the first interaction)

| Micro | Desktop | Phone | Values |
|---|---|---|---|
| Eyes follow | Pupils follow the pointer (`gsap.quickTo`, rAF-throttled `pointermove`) | Pupils look toward the last `pointerdown`, drift back after 1.2 s | max 6 px x / 4 px y, scaled by `min(1, d/220)`, 0.45 s `power3.out` |
| Blink | Every 3–6 s while the host is in view | Same | lid `scaleY 0 → 1 → 0`, 120 ms |
| Glasses push-up | Click the host | Tap the host | hand swap + glasses `y −6 → 0`, glint sweep, 500 ms `power3.inOut` |
| Skeptic brow | Hover a struck hype word | Fires on each strike | 4.3 |
| Margin notes | Hover a sketch layer inks its note (clip wipe 400 ms) | Notes ink in sequence during the hero | — |
| Door preview | Hover a world door: leaf `rotateY −8°` + tint peeks, 400 ms `expo.out` | Press: scale .97, then it opens | CSS only |
| Copy email | Click: tick draws + "Email copied" live region 1.8 s | Same | — |
| Easter egg | Type "repeat": Start over | — (dropped on phones) | — |

### 4.10 Phone parity table

| # | Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 1 | The Inking | `stickyScene` 1.4 screens, `scrub: true` + Lenis, arc of 4 doors | `stickyScene` 1.6 screens, `scrub: 0.4`, stacked; top clears, host docks in-stage, 2×2 doors | ✅ inked awake host + 4 tinted doors | same JS; ~3–5 ms / frame |
| 2 | The Stamp | `playInView` on the row, host walks and stamps | `playInView` per card, arm + stamp enters | ✅ inked card + stamp | ~0 extra |
| 3 | Hype Filter | `stickyScene` 1.6, scrubbed strikes, pointer lean | In-flow column, per-word scrubbed strike, sticky bust ≤ 28 svh | ✅ struck words + inked closing line + brow up | ≤ 2 paths / frame |
| 4 | Un-inking | `stickyScene` 1.8 | `stickyScene` 1.2 | ✅ pencil Rohit + inked line on mist | one clip rect |
| 5 | Repeat | `playInView`; VT "Start over" | Same, thumb-zone buttons | ✅ pencil offered + 4 inked buttons | ~0 extra |
| 6 | Build-log rail | Left rail, ink on toggle | Bottom pill + sheet, progress ring | ✅ where am I / leave anytime | ~0 extra |
| 7 | The Lift | `stickyScene` 4 screens, column travel, desktop snap | In-flow floors, sticky car ≤ 32 svh, `playInView` doors | ✅ open doors on world tint + smile | ~0 extra; no pin |
| 8 | Shadow Board | Per-row scrub lift + flip; side sheet | 2-col `playInView` per row; bottom sheet + swipe | ✅ tools become cards; sheet in place | +1 KB (swipe) |

### 4.11 Large-area visible-impact check (LEARNINGS 2026-10-31, audit W-6)

The parity gate proves smoothness, not impact. Each moment must change at least the share of the viewport below between its **start frame** and its **payoff frame**, at 390 and 1440. Measure with `motion-parity.js` per-section pixel change plus a start / payoff screenshot pair; a moment under target gets enlarged before it is critiqued.

| # | Moment | What changes (large areas) | Est. 390 | Est. 1440 | Target |
|---|---|---|---:|---:|---:|
| 1 | Inking | Name ink (~13 %), host colour (~25 %), 2×2 doors flood (~45 %) | ~65 % | ~55 % | ≥ 40 % |
| 2 | Stamp | Card ink + stamp; BUILD tint edge volt → paper (100 %, at entry) | ~30 % | ~35 % | ≥ 25 % (tint excluded) |
| 3 | Hype Filter | Words + strikes + closing line; sky tint edge | ~30 % | ~25 % | ≥ 25 % |
| 4 | Un-inking | Host colour drain, grid fade (full viewport, low contrast), mist tint | ~35 % | ~30 % | ≥ 30 %. **Risk:** subtle by design; if under, keep the grid fade but strengthen the grid's starting contrast |
| 5 | Repeat | Volt return (100 %), 4 buttons (~35 % at 390) | ~40 % | ~25 % | ≥ 25 % (tint excluded) |
| 6 | Rail | Utility | < 3 % | < 3 % | exempt |
| 7 | Lift | Doors (~35 %), tint per floor (100 %), column travel | ~45 % | ~60 % | ≥ 40 % |
| 8 | Shadow Board | Tools → cards per row | ~40 % | ~25 % | ≥ 25 % |

### 4.12 Performance budget (phone floors from `MOBILE-PARITY.md` §2; targets: mobile perf ≥ 85, LCP < 2.5 s, CLS < 0.1, aim ≤ 0.05)

| Item | Budget | Notes |
|---|---|---|
| JS gz, framework | ~61 KB | GSAP + ScrollTrigger + Flip 55.3 + Lenis 5.5 (today's scaffold `main` = 60 KB gz). Flip is unused in this plan; dropping its import from the brand's `motion.js` saves ~9 KB (optional). Module scripts are deferred, never render-blocking |
| JS gz, page animation | Home ≤ 22 KB · Worlds ≤ 12 KB · Workshop ≤ 12 KB | Under the 25 KB parity cap. `host-extras.js` ≤ 5 KB, lazy. Scenes build their ScrollTriggers only within 1.5 screens (IntersectionObserver) to keep TBT < 200 ms |
| Hero media | **0 raster, 0 video.** Inline hero SVG ≤ 15 KB gz in HTML | Rest of the rig (poses, bust, 8 props) as `/rk-rig.svg` ≤ 30 KB gz, fetched after the first interaction or at 50 % hero progress; not under Save-Data until needed |
| First view, 4G | ≤ 200 KB transferred (draft cap 300 KB) | HTML ~25 KB + CSS ~6 KB + 2 fonts ~55 KB + JS ~80 KB |
| Fonts | **2 families preloaded:** Bricolage Grotesque (one variable WOFF2, Latin subset, ≤ 35 KB) and DM Sans (variable, Latin subset, ≤ 30 KB). `font-display: swap` with metric-matched fallbacks (`size-adjust`, `ascent-override`) so the swap shifts nothing | **Conflict with §2:** the draft names 4 families. Recommend **drop DM Mono** (use DM Sans uppercase + `tabular-nums`) and load **Caveat lazily** (`font-display: optional`, not preloaded, ≤ 15 KB subset; it is decorative `aria-hidden` text) |
| LCP element in server-rendered HTML | **Required: yes, today no.** The starter renders sections client-side (`main.js` → `render()`), which LEARNINGS records as 69–90 % LCP render delay | Author the hero, Worlds title and Workshop title markup in each page's HTML (or prerender `render()` at build). `mount()` hydrates the existing nodes. H1 never at opacity 0 |
| CLS | ≤ 0.05 | Sticky scenes use fixed `svh` heights set in CSS (not JS); host slots and SVGs have `aspect-ratio`; no type-layout animation |
| Always-on work | None | No canvas, no grain filters, loops paused off-screen and on hidden tabs |
| Video | **None on any page.** | The concept is drawn; a video loop would contradict "built in front of you" |

### 4.13 Helpers

| Helper | Status | Signature | Used by |
|---|---|---|---|
| `playInView` | existing | `playInView(el, build, { threshold, replay, tapToReplay })` | 4.2, 4.3, 4.5, 4.7, 4.8 phone |
| `initReveals`, `swirlWipe`, `crossfade`, `hideOnScroll`, `settle`, `mm`, `PIN_MQ` | existing | — | supporting motion, rail, header |
| `rail.js` | existing | `mountRailArrows` | creator rail |
| **`stickyScene`** | **NEW HELPER** (generic) | `stickyScene(section, { length = { desktop: 1.4, phone: 1.6 }, scrub = { desktop: true, phone: 0.4 }, beats = [] } = {}, build) → { tl, st } \| null`. Sets `--scene-len` on the section (CSS: `height: calc(100svh + var(--scene-len))`, stage `position: sticky; top: 0; height: 100svh`), builds a scrubbed timeline on the section; `beats: [{ at, play, rewind }]` fires time-based timelines when progress crosses `at`; honours `?scrub=raw`; reduced motion sets `--scene-len: 0` and returns null | 4.1, 4.3, 4.4, 4.7 |
| **`drawStroke`** | **NEW HELPER** (generic) | `drawStroke(paths, { duration = 0.8, stagger = 0.03, ease = 'none', reverse = false } = {}) → Tween \| null`. Sets `pathLength="1"`, `stroke-dasharray: 1`, tweens `stroke-dashoffset` 1 → 0 (or 0 → −1 for erase); usable inside a timeline; reduced motion leaves strokes drawn | 4.1–4.5, 4.8 |
| **`chapterTint`** | **NEW HELPER** (generic) | `chapterTint(sections, { prop = '--bg', edge = '40svh', target = document.documentElement } = {}) → cleanup`. Reads `data-tint` on each section, scrubs the registered custom property across each edge; reduced motion swaps it per section on enter | all pages |
| `rk-host.js` | brand-only | `mountHost(slot, { pose, expression, props })`, pose/expression setters on the cloned rig | all host moments |

### 4.14 Astro mapping (production, later)

| Preview (Vite) | Astro |
|---|---|
| `src/sections/<name>/section.js` `render()` + `mount()` | `src/components/<Name>.astro` (static markup, so H1 / LCP are server HTML by default) + a `<script>` in the component importing `mount()` |
| `lib/motion.js` + the three new helpers | `src/lib/motion.ts`, bundled once per page by Astro's script hoisting |
| `<template id="rk-rig">` + `rk-host.js` | `RkRig.astro` (inlines only the pose the page needs) + `rk-host.ts` |
| Cross-document `@view-transition` | Same CSS; do **not** use Astro's `ClientRouter` (keeps a true MPA, no router JS) |
| `/rk-rig.svg` lazy sheet | `public/rk-rig.svg` |

### 4.15 Phase-2 upsells (not in the preview)

- **Rive rig** (state machines for blink, look, tap; the Huy Phan / Razorpay pattern): smoother faces, but the runtime is heavy for a 4G phone; islands only.
- **Pencil-scratch sound** on the ink beats: fetched only after the visitor turns sound on.
- No WebGL / 3D is proposed.

## 5. Pages

Routes are in `../client.json`. The brief's nine beats fold into seven chapters:

| Brief beat (`BRIEF.md`) | Chapter |
|---|---|
| Curious Mind | 00 THINK · Spec (hero, The Inking) |
| Worlds Today (overview) | 00 THINK payoff: the four doors, inside screen 2 |
| Beginning + Builder | 01 BUILD · The Stamp |
| AI Turning Point | 02 LEARN · The Hype Filter |
| Worlds Today (depth) + Creator | 03 SHARE |
| Open Workshop | 04 OPEN (teaser shelf → its own page) |
| Beyond Technology | 05 BEYOND · Un-inking |
| Next Chapter | 06 REPEAT · contact by intent |

### Home: the story (`/`)

| # | Section | Content (source) | Layout 1440 | Layout 390 | Motion |
|---|---|---|---|---|---|
| 1 | Header | `rohitkhatri.ai` wordmark (DM Sans 700 lowercase, guide §1). Links Worlds · Open Workshop · Contact as real `<a>`. Status pill "Teaching AI Foundations live · [next cohort date — needs client input]" (✅ teaches every session) | Wordmark left, links centre, pill right; 64 px; glass over the tint | Wordmark left, RK chapter pill right (links live in its sheet); 56 px | Hides on scroll down, returns on up (`hideOnScroll`) |
| 2 | Chapter rail | THINK · BUILD · LEARN · SHARE · OPEN · BEYOND · REPEAT (the `BRIEF.md` line, extended), "Skip to worlds", "Contact" | Fixed left vertical rail, DM Mono 12 px | Bottom-centre pill with a sheet | Moment 2 |
| 3 | 00 THINK · Spec (hero) | H1 "Rohit Khatri". Credentials: "Senior Product Manager at Microsoft · TEDx speaker · UNESCO awardee · three-time founder" (✅). Line: "I use the AI tools I teach, every day, in real product work." (✅ fact in first person). Margin notes in Caveat (decorative, `aria-hidden`) | Volt graph paper; name left (2 lines, `--fs-h1`); host centre-right, full figure; construction guides visible | Name on top (2 lines, ~17 vw), credentials under it, host in the bottom 55 %; nothing clipped at 390 | **The Inking** (moment 1): pinned 1.6 screens on phone, 1.4 on desktop |
| 4 | Four worlds (payoff, screen 2) | The AiPreneurs School · The AiPreneurs Agency · rohitkhatri.ai content and experiments · The Dharma Code (`BRIEF.md`). One line + one action each. School: "Short, live, mentor-led AI cohorts. AI Foundations ₹1,999, 14-day refund." (✅) → theaipreneurs.school. The other three: [one-line promise + URL — needs client input] | 4 doors in an arc right of the host, ~280 px each | 2×2 grid of doors, tap targets ≥ 48 px, fully inside 390 | Wireframe X-boxes fill in their world tints as the last beat of the Inking; door press opens 8° |
| 5 | 01 BUILD · The Stamp | Venture cards: [venture name, years, one line — needs client input] ×3 (`missing.md` #1, #2). Until those are confirmed, the only text is ✅ "three-time founder who has built AI-native products from scratch". Microsoft card: "Senior Product Manager at Microsoft" (✅; Xbox is 📄, omit) | Drafting-table row of 4 cards; the host walks and stamps | Vertical stack, one card per beat | Moment 3. Phone: `playInView` per card |
| 6 | 02 LEARN · The Hype Filter | Turning-point beat: [AI turning point story — needs Rohit's OK; internal draft `brand-identity.md` §2 📄]. Hype words from `tone-of-voice.md` §5 "Never use". Closing line: "No hype. No income promises. No fake testimonials. No fake scarcity." (✅ TAPS principles) | Words float around a centred story paragraph | Words in a column above the paragraph; full-width strikes | Moment 4 |
| 7 | 03 SHARE · Worlds today + Creator | Each world as a wide band: what it is, who it is for, the action, its status. Creator band: Instagram / YouTube / newsletter links [needs client input, `missing.md` #7] and 6 reel slots [needs input]. **No follower or subscriber numbers** (#8, #14). Collab names are 📄 text-only, hidden until confirmed | Bands alternate left/right; the host holds each world's prop (book, wrench, mic, lamp) | Full-width bands; reels in a snap rail (1.2 cards visible) | Each band inks in from the left and the tint shifts per band. "All four worlds →" goes to `/collections/worlds/` |
| 8 | 04 OPEN · Workshop teaser | 3 tools: "AI Foundations syllabus — open, ungated" → theaipreneurs.school/pages/syllabus (✅ `pages__facts.md`) · "Self-check quiz" → /pages/quiz (✅) · "Claude Code setup and workflows" [link — needs client input]. Manifesto line, verbatim and credited to the school: "Most AI knowledge is free." (✅ `pages__manifesto.md`) | Mini pegboard of 3 tools + "Open the workshop →" | Snap rail of 3 tools | Tools lift off their outlines in view (small version of moment 6) |
| 9 | 05 BEYOND | The Dharma Code: [tagline, link, handle — needs client input, `missing.md` #5]. Life off-screen: [one or two personal details — needs client input, #12] | One centred line, wide margins, host seated | Same; host above the line | Un-inking (moment 7), slowed |
| 10 | Proof row | TEDx speaker · UNESCO awardee · Senior PM at Microsoft · three-time founder (✅). Talk title + link, award name + year: [needs client input, #3] | One quiet row of 4 text items with "→ watch" slots | 2×2 | Fade-up only |
| 11 | 06 REPEAT · Next chapter | Contact by intent: **Learn** → theaipreneurs.school (✅) · **Build** → [Agency contact — needs input] · **Collaborate** → [collab email — needs input, #10] · **Talk** → [booking link — needs input]. Newsletter → theaipreneurs.school/pages/newsletter, shown with no reader count (✅ page exists; numbers conflict, #14) | Volt graph paper; 4 intent buttons in a row; host holding out a pencil | 4 full-width buttons in the thumb zone | Moment 8; "Start over ↺" |
| 12 | Footer | Wordmark; links to the four worlds; LinkedIn (✅ linked from `pages__about.md`); other socials [needs input]; "Concept preview" note listing the open questions | 4 columns | Stacked | — |

**Head:**
- `Person` JSON-LD: name, jobTitle "Senior Product Manager", worksFor Microsoft, `sameAs` LinkedIn + confirmed profiles only.
- Unique title, meta, OG and canonical per page (audit req. 10).

### Collection: the four worlds (`/collections/worlds/`)

| # | Section | Content (source) | Layout 1440 | Layout 390 | Motion |
|---|---|---|---|---|---|
| 1 | Header + rail | As Home; the rail lists the 4 floors | | | |
| 2 | Title | H1 "Four worlds. One builder." Sub: "Pick the floor you need." Intent chips: Learn · Build · Follow · Reflect (they jump to a floor; not a fake filter) | Title left, lift floor indicator (1–4) right | Title, chips in a snap row | Ink wipe on the title |
| 3 | **The Lift** (signature) | Floor 1 The AiPreneurs School (✅: live mentor-led cohorts, AI Foundations ₹1,999, 14-day refund, no hype) · Floor 2 The AiPreneurs Agency [services + 2–3 real results — needs client input, #4] · Floor 3 rohitkhatri.ai content and experiments [channels — needs input] · Floor 4 The Dharma Code [needs input, #5] | Building cross-section: shaft centre, world rooms either side; each floor is one pinned beat (0.9 screen) | Full-width lift car; doors open per floor; the world card sits under the doors; 1 screen per floor | Moment 5. Reduced motion: four stacked, open rooms |
| 4 | Fast-travel doors | One button per world to its own site, opening with a View Transition "doors close" (≤ 400 ms). Links only once confirmed (`BRIEF.md`) | Row of 4 | Stacked, full width | Doors close/open |
| 5 | Everything I have built (plain index) | levels.io-style list: name · one line · status · link. ✅ rows only. 📄 items (ViralFind.ai, FindmeAI, thecaptain.ai) show as `[confirm]` placeholders in the preview and stay hidden in production until OK'd | Table | Card list | None (calm) |
| 6 | Which world is for you | "I want to learn AI for my job" → School · "I want it built for my company" → Agency · "I want to follow the experiments" → Content · "I want something slower" → Dharma | Two columns | Accordion | Fade-up |
| 7 | Footer CTA + footer | "Or start from the beginning →" home; contact by intent | | | |

### Product: Open Workshop (`/products/open-workshop/`)

| # | Section | Content (source) | Layout 1440 | Layout 390 | Motion |
|---|---|---|---|---|---|
| 1 | Header + rail | As Home | | | |
| 2 | Title | H1 "Open Workshop." Sub: "Free tools from my own work. Take what you need." Manifesto line credited to the school: "Most AI knowledge is free. The blogs are free. The docs are free." (✅ verbatim, `pages__manifesto.md`) | Title left; host at the pegboard right | Title, then the host | Ink wipe |
| 3 | **The Shadow Board** (signature) | Tools by type (`BRIEF.md`): Claude Code setup and workflows · AI video editing projects · AI coding resources and templates [each: GitHub URL + one line — needs client input, #6]. Verified now: AI Foundations open syllabus (✅), self-check quiz (✅), the facts page written for AI assistants (✅ `pages__facts.md`) | 4-column pegboard; type tags with counts of real items (Simon Willison style) | 2-column pegboard; type chips in a snap row | Moment 6 |
| 4 | Tool sheet (opens in place) | Title, what it is, what you need, "View on GitHub" / "Open" (disabled `[link — needs client input]` until confirmed), licence [needs input] | Side sheet; URL hash `#tool/<slug>` | Bottom sheet at 88 % height; swipe down to close | clip-path up ≤ 400 ms; Esc / back closes |
| 5 | How I use these | Short first-person notes per tool [needs Rohit's words]. Rule: "I use this" framing plus an honest limitation for each (`tone-of-voice.md`) | Two columns | Stacked | Fade-up |
| 6 | Ask for a tool + newsletter | Newsletter link (no numbers); "Ask for a tool" → [contact — needs input] | Band | Band | — |
| 7 | Footer | As Home | | | |

## 6. Facts and gaps

**Show as fact** (✅ `FACTS.md`):
- Senior Product Manager at Microsoft
- TEDx speaker
- UNESCO awardee
- Three-time founder who has built AI-native products from scratch
- Uses the AI tools he teaches every day in real product work
- Teaches every live session of AI Foundations
- TAPS: Indian career-upskilling school; short, live, mentor-led cohorts; AI Foundations ₹1,999; 14-day refund
- TAPS principles: no hype, no income promises, no fake testimonials, no fake scarcity
- His look, from the photos

**Verified extras** (crawl, `source/web/theaipreneurs-school/`):
- The open, ungated syllabus (`/pages/syllabus`)
- The self-check quiz (`/pages/quiz`)
- The newsletter page "Curated by Rohit Khatri" (`/pages/newsletter`), shown without its reader count
- LinkedIn, linked from About
- Manifesto rule 4, verbatim

**Never claim:**
- Follower, reach, engagement or subscriber numbers
- "Voted #1 AI blog"
- "Xbox" (📄)
- "2 startups, 1 exit", "12 years", "ex-Head of Product" (❓)
- Any Upscalio role (❓)
- Brand-collaboration logos
- Testimonials, or quotes attributed to others
- Any number Rohit has not confirmed
- Words from his banned list (`tone-of-voice.md` §5), except as struck examples in the Hype Filter

**Placeholders** render visibly as `[… — needs client input]` in the pencil style. That fits the concept: unbuilt parts are still sketches.

**Owner decisions**

| # | Decision | Options | Recommendation |
|---|---|---|---|
| 1 | Concept | A **Show Your Work** · B The Loop · C Small Planet | A |
| 2 | Glasses on the character (`CHARACTER.md` §5) | A round thin metal (brief) · B elongated-hex thin metal (photo `newlook-sidelit-portrait.png`) · C none; glasses become a prop he puts on in LEARN | B |
| 3 | Palette strictness vs the Instagram guide | A volt + ink constant with 5 light chapter tints (this file) · B brand-strict: volt, ink and paper only; chapters differ by pattern (graph, dots, lines, bullseye from guide §4), not hue | A |

**Client questions** (from `../source/missing.md`):
1. Career timeline (companies, roles, years, the three ventures, the exit)
2. Three-time founder vs "2 startups, 1 exit"
3. TEDx talk title + link; UNESCO award name + year
4. Agency name, URL, services, 2–3 real results
5. The Dharma Code URL (did not resolve), tagline, handle
6. GitHub URLs + one line each for the free resources; which are public
7. YouTube URL + 6 selected videos
8. Current follower and subscriber numbers
9. Permission to use collaboration logos
10. Contact email + booking link
11. Glasses
12. One or two personal details for BEYOND
13. Domain + hosting
14. Which newsletter number is right

**New questions:**
- (a) May we publish "Most AI creators teach. Rohit does." and the origin story (`brand-identity.md` §1–2, 📄)?
- (b) Is "Think. Build. Learn. Share. Repeat." OK as the chapter labels?
- (c) What should the status pill say (next cohort date)?

## 7. Tech

**Preview:** Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`.

**Production:** the owner prefers static-first Astro + TypeScript (`BRIEF.md`), so each section's header comment is `Port: src/components/<Name>.astro` instead of a Liquid file.

**Character:** one inline SVG symbol sheet (`CHARACTER.md` §6) shared by all pages. Rive is a phase-2 option.

**Targets:**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- LCP < 2.5 s: the H1 is text, visible at first paint, never at opacity 0.
- CLS ≤ 0.05: no letter-spacing or weight animation on laid-out text; the ink is a clip-path over a fixed box.
- No horizontal overflow at 390 px; `motion-parity.js` PASS on all 3 pages.
- Works in Safari, Chrome and Firefox.
