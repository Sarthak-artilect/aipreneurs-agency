# Pique — Design Direction V2 (3 concepts)

> Status: concept approved — A. Piqued; motion plan **approved** (owner, 2026-11-12). Locked for build (§3–4, motion director 2026-11-12).
>
> **Owner decisions (2026-11-12):**
> 1. World: **A. Piqued** (not B, not C).
> 2. Sample creator face: **AI portrait**, labelled SAMPLE; cost quoted to the owner before generating (no paid generation without a yes).
> 3. Finale: **plain "Join the waitlist"** ending. The "Say the word." billboard line is dropped (moment 6 and section 8 use a plain waitlist heading). Persona "Ananya" / `@ananya.explains` stays (SAMPLE).
>
> **Round 2.** V1 "The Green Thread" is tagged `v1` and archived at `v1/DESIGN-DIRECTION.md`. Owner verdict: *looks generic · weak hero · concept/story doesn't land*. The Green Thread does not come back.
>
> **Binding inputs:** `../research/V2-RESEARCH-PLAN.md` ("do not" list), `../research/v2-saas-interactive-references.md` (V2 refs, filmstrips in `../research/live-checks/v2/`), `../audit/report/SUMMARY.md`, `../brief/pique-brief.png`. Facts only from `../source/brand.json`; gaps in `../source/missing.md`.
>
> **Owner decisions already made for V2:**
> 1. Palette fully open; at least 2 of 3 concepts light or colour-led with one bold accent. *(All 3 here are.)*
> 2. One hero **mechanic** for all 3 concepts: research idea #1 **"Type the word"** + idea #2's **"Reply to everyone" toast stack** as its output. Payoff < 1 s; auto-types the keyword after 3 s idle; hands control back on touch.
> 3. Scroll story = research idea #5: three poster chapters **01 Engage → 02 Capture → 03 Convert**, one tap each, **no pinned scroll wait**.
> 4. A SAMPLE creator and her comments carry the story, not a device. No phone mock beside the headline, no glass bento, no colour metaphor as the concept.
> 5. Carried from V1 (owner-allowed): keyword **"GUIDE"**, sample counters **1,248 / 1,103 / 312 / 189**, founding-price waitlist perk (amount `[needs client input]`), SVG leaf logo (client to confirm). All demo content tagged **SAMPLE**.

---

## 0. The shared hero mechanic (identical in all 3 concepts)

So the owner chooses a **world**, not a mechanic. Sketched at 390 px first.

```
390 × 844                                   1440 × 900
┌──────────────────────────┐                ┌──────────────────────────────────────────────┐
│ ◐ Pique   Coming soon [Join]│              │ ◐ Pique        anchors…   Coming soon [Join] │
│                          │                │  H1 headline (verbatim)        ┌───────────┐ │
│ H1 (verbatim, 2–3 lines) │                │  subhead                       │ SAMPLE     │ │
│ subhead                  │                │                                │ creator    │ │
│ ┌──────────────────────┐ │                │  ┌─ type the word ────────┐    │ post card  │ │
│ │ SAMPLE creator post  │ │                │  │ G U I D E ▍            │    └───────────┘ │
│ │ + comments stream    │ │                │  └────────────────────────┘    comments      │
│ │  "GUIDE pls" ◄ lit   │ │                │  [GUIDE] [LINK] [FREE]          stream /wall  │
│ │  "how?"              │ │                │                                 (concept art) │
│ └──────────────────────┘ │                │                       ┌─ toast stack ───────┐ │
│ [ type the word…   ⏎ ]   │ ← thumb zone   │                       │ ✓ DM sent · @sample │ │
│ [GUIDE] [LINK] [FREE]    │                │                       │ ✓ DM sent · @sample │ │
│ ┌ ✓ DM sent ×3 stacked ┐ │                │                       └─────────────────────┘ │
│ [ Join the waitlist ]    │                │  [ Join the waitlist ]  "Replied to 9 of 9" SAMPLE│
└──────────────────────────┘                └──────────────────────────────────────────────┘
```

| Rule | Value |
|---|---|
| Input | One field ("Type the word") + 3 SAMPLE chips **GUIDE · LINK · FREE** (remove.bg "pick a sample"). Case-insensitive match on each keystroke |
| Payoff | First matching keystroke → matching comments light **< 1 s** (Sonner/Linktree rule); each match flicks into a **"DM sent"** toast (idea #2) that stacks in the thumb zone; a small "Replied to n of n · SAMPLE" counter ticks |
| Idle | No input for 3 s → the field types **GUIDE** itself (Lovable/Dub pattern); first touch or key clears the auto-run and hands control back |
| No match | "No trigger: try GUIDE" helper line, never an empty state |
| Large-area check | Hero must change ≥ 40 % of its pixels between idle and payoff frame at 1440 and 390 (LEARNINGS: impact, not just smoothness) |
| Waitlist | "Join the waitlist" sits directly under the payoff (research: payoff first, then ask; never gate the demo) |
| Labels | Creator name, handle, comments, DMs and counters carry a visible **SAMPLE** tag in every frame |
| Reduced motion | Payoff frame shown on load (matches lit, 3 toasts stacked); typing swaps state instantly |
| Phone | Field and chips sit **above the keyboard**; toasts stack at the bottom; no fixed nav pills or sheets over content (Slush/Topmate/Lovable warnings, research #17) |

**The SAMPLE creator** (shared cast; owner may rename): **Ananya**, a personal-finance educator, handle `@ananya.explains` · SAMPLE. Her SAMPLE Reel caption: *"Comment GUIDE and I'll DM you my free guide."* Chosen because "Creators and educators" is the first `audience` line and "Freebie / link delivery" is a `features` line. She is illustrated or a monogram, never a stock photo (decision for the owner, §8).

SAMPLE comment pool (illustrative, mixed so chips light different subsets): "GUIDE 🙏" · "guide pls" · "need the GUIDE!!" · "link?" · "drop the link" · "is it free?" · "FREE guide pls" · "how do I get this" · "saving this 🔥" · "GUIDE" · "commenting for the guide" · "wow".

---

## 1. Concepts

Every claim cites `source/brand.json` (field in backticks) or a research file.

### Overview

| | **A. Piqued** (recommended) | **B. Say the Word** | **C. The 7 PM Post** |
|---|---|---|---|
| One-liner | Every comment is somebody's interest, piqued. Pique finds every one that said the word. | One word is the password. Say it, and the whole page answers. | Every creator knows the hour after posting. Pique replies to all of it. |
| Premise | The page is a creator's comment section at poster scale: a living wall of SAMPLE comments. Type the word and a highlighter swipes every match; the matches peel off the wall as DMs. The name is the concept | A colour-led poster world built around the keyword. The word you type grows to fill the screen, then bursts into DM stickers. Three posters, three colours of the same blue | A light editorial "evening" told in timestamps: 7:00 post · 7:01 comments flood · 7:02 everyone has the guide · 7 days later the Snapshot. A story every creator has lived |
| Hinge in the data | Brand **name** "Pique" (to pique = to stir interest) + `headline` "Turn audience **interest** into growth." + `problem[0]` "Creators get attention, but miss conversion opportunities." + leaf mark green (`visual.logo`) as the highlighter ink | `features[1]` "Keyword triggers" + `how_it_works[0]` "A viewer comments on a post or Reel." + `how_it_works[1]` "…instantly" + `why_it_wins[1]` "Faster setup than complex flow builders" (one word, not a flow) | `problem[1]` "Manual replies are slow and inconsistent." + `problem[2]` "…get lost in DMs." + `ui_mock.panel` "Last 7 days" + `audience` (creators who post and then can't keep up) |
| Hero moment | Full-bleed wall of ~40 SAMPLE comments drifting in mixed sizes (noise). Type G-U-I-D-E: a lime highlighter swipes every match at once, non-matches dim, the matches lift and fold into a DM toast stack. The wall reorganises: noise → a column of answered people | Field sits inside a giant word slot "Comment ______". Each letter typed lands at poster size and stretches (variable `wdth`) to fill the width; on match the word **stamps**, comment stickers tumble in (physics) and each stamps "SENT" and drops into the toast stack | A big SAMPLE post card (editorial front page, not a phone) with a live comment counter climbing and a clock reading 7:01 PM. Type the word: matched comments slide out of the thread into a "Replied" column, the clock freezes, "Replied to 9 of 9 · 7:01 PM" | 
| Palette | Paper `#F6F4EE` · ink `#121411` · highlighter lime `#C6F36B` · leaf deep `#3B6E1C` · dim `#A9ADA5` | Cobalt `#2B3AF5` · cream `#FFF8E7` · sunflower `#FFC93C` · ink `#0E0E12` | Cream `#FBF6EF` · ink `#1C1714` · tomato `#FF4A1C` (text `#C9300B`) · blush `#F6DCCB` · stone `#6B5F57` |
| Type | **Bricolage Grotesque** (opsz/wdth/wght variable) display + **Instrument Sans** body | **Archivo** (wdth 62–125 variable) display + **Schibsted Grotesk** body | **Fraunces** (opsz/SOFT/WONK variable) display + **Geist** body |
| 01 Engage | One comment at poster size: "GUIDE 🙏" — tap it → the highlighter swipes it, `how_it_works[0]` appears | Full cobalt poster: "COMMENT." — tap → a sticker comment slaps on with the keyword stamped | "7:01 PM" in giant serif numerals; tap → the thread floods with SAMPLE comments |
| 02 Capture | The highlighted comment turns over into the DM it earned + freebie link card — tap → it "sends" (`how_it_works[1]`) | Poster "SENT." — tap → DM sticker + link card fly to the stack | "7:02 PM" — tap → every comment gets its DM; the "Replied" column fills |
| 03 Convert | Tap the DM → it drops into the lead list; Campaign Snapshot counters roll 1,248 / 1,103 / 312 / 189 (SAMPLE) | Poster "COUNTED." — tap → counters roll as giant condensed numerals (SAMPLE) | "Last 7 days" — tap → the evening collapses into the Campaign Snapshot (SAMPLE) |
| Signature moment | **The highlighter sweep**: one swipe of lime marks every matching comment on a wall that fills the screen | **The word fills the screen**: your keyword at billboard size, then it bursts into DMs | **The clock stops**: the counter freezes at 7:01 while every reply lands |
| Learns from (V2 research) | Adaline (noise → signal field), Wembi (lime highlighter label on light), Telescope (light page, word-by-word fill, person over device), Linktree (type your word), Sonner (toasts), remove.bg (sample chips) | Slush (poster condensed type, stickers), Razorpay Sprint 26 (one-colour discipline, numbered chapter rail), Flim (physics chips), Linktree, Sonner, Cal.com (state chip in headline) | Topmate (DM thread hero, light + one warm colour, ₹ creator tone), Micro (serif in headline, inbox as stage), Telescope (one person fills the screen), Sonner, Dub (autoplay with override) |
| Cost | **M** (~1.5 days): DOM wall + clip-path highlighter, no media | **M–L** (~2 days): variable-font tween + 2D sticker physics | **S–M** (~1 day): thread + clock + timeline; least novel motion |
| Risk | A text wall must stay legible at 390 (cap ~14 comments on phone); lime on paper is weak as text, so lime is only ever a **fill behind ink**; must not read as "quiet editorial" | Playful can read consumer/toy, not SaaS; a cobalt field for a whole page tires; nearest to Razorpay's blue and Slush's posters — must not look borrowed | The timeline is the clearest story but the softest "wow"; a post card can drift toward the banned phone mock; "7 PM" times are SAMPLE story beats, not claims |

### Why A over B and C

| | A. Piqued | B. Say the Word | C. The 7 PM Post |
|---|---|---|---|
| Story a creator recognises (V1 fail #3) | ✅ their own comment section | ⚠️ a game, not their day | ✅✅ their own evening |
| Hero you **do**, wow < 1 s (V1 fail #2) | ✅✅ whole screen reacts | ✅✅ biggest single gesture | ✅ smaller area changes |
| Not generic (V1 fail #1) | ✅ no SaaS uses its own name as the hero device | ✅ but nearest to award looks (Slush/Razorpay) | ⚠️ closest to Topmate / CreatorFlow thread heroes |
| Owned by Pique's data | ✅✅ name + headline + leaf colour | ✅ keyword triggers | ✅ problem lines |
| Brand continuity | Keeps the leaf's lime, earns it as the highlighter | Drops the lime entirely | Drops the lime entirely |
| Phone fit | ✅ wall crops to a column | ⚠️ physics on low-end Android | ✅✅ |

### Rejected-concept record
- **B. Say the Word**: the boldest single gesture, but it is a game about a word, not a creator's day, and its look leans on Slush and Razorpay. Its word-fills-the-screen finale was dropped by the owner (2026-11-12): A ends on a plain "Join the waitlist".
- **C. The 7 PM Post**: the clearest story, but the softest hero and the nearest to category thread heroes (Topmate, CreatorFlow). Keep its **timestamps** as A's chapter micro-labels (SAMPLE).

---

## 2. Tokens (recommended concept A: Piqued)

Sampled from `brief/pique-brief.png`: lime cluster `#c8f078 · #b0e060`, brief spec `#c6f36b → #9fe03a`, leaf `#b6dd6a–#c0ec8a`. The brief's near-black is **not** carried (owner opened the palette; research verdict: 8 of 9 fresh award sites are light or colour-led). Balance check against the research's live light systems: Telescope (warm off-white + lime pill CTA) and Wembi (lime on pastel): one accent, used as a **fill**, never as text on light.

Contrast (computed, WCAG): ink on paper **16.8:1** · ink on lime **14.5:1** · ink-soft on paper **5.65:1** · leaf-deep on paper **5.56:1** (links, small accents) · needs-amber on paper **4.5:1** · dim on paper **2.07:1** (**only** the un-matched state of comments ≥ 20 px, decorative; every finished frame is ink).

```css
:root {
  /* Surfaces (starter names) */
  --bg: #F6F4EE;            /* paper, warm off-white */
  --ink: #121411;           /* near-black with the leaf's green cast */
  --metal: #C6F36B;         /* THE highlighter lime (brief spec). Fill behind ink only, never text on paper */
  --haze: #FFFFFF;          /* comment cards, toasts, post card */
  --accent-line: #DCD9CF;   /* hairlines, card borders */
  --focus: #3B6E1C;         /* focus ring, leaf deep */
  --ink-soft: #5E625C;      /* secondary copy, 5.65:1 */
  --line: color-mix(in oklab, var(--ink) 10%, transparent);

  /* Concept additions */
  --dim: #A9ADA5;           /* un-matched comments on the wall (decorative state only) */
  --leaf: #3B6E1C;          /* links, step numerals, small accents on paper */
  --lime-deep: #9FE03A;     /* highlighter edge / stroke end, brief spec */
  --highlight: linear-gradient(100deg, var(--metal) 0 92%, color-mix(in oklab, var(--metal) 40%, transparent));
  --needs: #9A6510;         /* [needs client input] text, amber: gaps never look like lime "matched" UI */
  --shadow-card: 0 1px 0 var(--accent-line), 0 12px 32px -18px rgb(18 20 17 / .25);

  /* Type: 2 families, self-hosted woff2 */
  --display: "Bricolage Grotesque", "Bricolage Fallback", system-ui, sans-serif; /* opsz 12–96, wdth 75–100, wght 200–800 */
  --body: "Instrument Sans", "Instrument Fallback", system-ui, sans-serif;      /* wdth 75–100, wght 400–700 */
  --mono: var(--body);      /* SAMPLE tags, 01·02·03, counters: Instrument Sans 600, tabular-nums, .08em tracking */

  /* Motion (motion director, 2026-11-12, §3) */
  --ease-out: cubic-bezier(.16, 1, .3, 1);   /* arrivals */
  --ease-inout: cubic-bezier(.65, 0, .35, 1); /* the marker stroke */
  --t-fast: 180ms; --t-base: 420ms; --t-slow: 800ms;
  --t-mark: 300ms;          /* one highlighter stroke */
  --wave: 240ms;            /* max stagger across a highlighter wave */

  /* Space, radii (rest of starter scale kept) */
  --section-y: clamp(64px, 9vw, 120px);
  --radius-pill: 999px;
  --radius-card: 20px;
  --radius-chip: 10px;

  /* Display scale: poster-size, tight */
  --fs-h1: clamp(44px, 6.2vw + 16px, 124px);   /* 750, wdth 90, tracking -0.035em, lh .94 */
  --fs-h2: clamp(36px, 4.6vw + 16px, 96px);    /* chapter posters */
  --fs-poster: clamp(72px, 16vw, 260px);       /* "GUIDE 🙏", 01/02/03 numerals */
}
```

Starter mapping: `--bg --ink --metal --haze --accent-line --focus` as above; no `data-lit` two-state page (V1 device, retired). **Logo:** leaf mark + "Pique" rebuilt as SVG from the brief, `[logo: SVG rebuild, client to confirm]`; on paper the leaf fills `--leaf` with a `--metal` highlight edge.

Concept B and C token sets are in §1 and `concepts-v2.json`; they get a full token block only if chosen.

---

## 3. Motion principles (concept A: Piqued) · motion director, 2026-11-12 · **draft, awaiting owner approval**

**Tone:** quick and tactile, like ticking names off with a marker. UI snaps (180–420 ms). Only the comment wall drifts slowly. Nothing bounces, nothing glows.

| Rule | Value (binding for the builder) |
|---|---|
| One hero moment | The highlighter sweep (moment 1). Every other section gets one small moment or a quiet reveal |
| How the hero meets the KK bar without a pin | The V2 "do not" list bans pinned scroll waits, so the hero's full-screen change is **driven by the visitor** (type or tap → ≥ 40 % of hero pixels change in < 0.6 s), not by scroll. Scroll adds only a short **unpinned exit** (the noise clears as the hero leaves). Nothing anywhere on the page holds the scroll |
| Lime = a match | Lime moves only when something matched (a keyword, a feature, a person, a joined visitor). Lime is always a **fill behind ink**, never text, never a glow, never decoration |
| Two clocks | Visitor input and in-view beats run on **time** (180–900 ms tweens). Scroll drives only two slow layers: the hero exit and the Solution word fill. A message is never half-scrubbed |
| Confirm after it lands (V1 lesson) | A toast, counter or "✓" fires in the `onComplete` of the thing it confirms, never on a fixed offset (V1 "Lead captured" fired before the Snapshot landed) |
| Nothing covers content (V1 + research #17) | Toast stacks live in a **reserved slot in the layout** (fixed height, `aria-live="polite"`), never `position: fixed` over content. No toasts at the top of a phone screen (V1 status-bar fade). The only fixed element is the 48 px phone pill (moment 7), hidden whenever an input has focus |
| No seams (V1 lesson) | One paper surface top to bottom. Sections separate by space and `--accent-line` hairlines, never by a colour band. The hero wall fades into paper with a static `mask-image` gradient (not animated) |
| Breakpoints | `mm.add(PHONE_MQ)` < 768 and `mm.add(PIN_MQ)` ≥ 768, both variants side by side in each `section.js`. **No Lenis on this page** (inputs + native focus scrolling; saves ~4 KB) |
| What animates | `transform`, `opacity`, `clip-path`. Highlighter = a `<span class="hl">` band behind the text scaled with `transform: scaleX()` via CSS transitions (per-item delay in `--d`). **Never per frame:** `filter`, `backdrop-filter`, `box-shadow`, `background`, `width/height`, `font-variation-settings` |
| Tokens | `--ease-out` cubic-bezier(.16,1,.3,1) for arrivals · `--ease-inout` cubic-bezier(.65,0,.35,1) for the marker stroke · `--t-fast` 180 ms (swaps, dims) · `--t-base` 420 ms (arrivals, flights) · `--t-slow` 800 ms (word rises) · **new:** `--t-mark` 300 ms (one highlighter stroke), `--wave` 240 ms (max stagger across a wave), counters 900 ms |
| INP (typing hero) | Keystroke handler ≤ 4 ms at 4× CPU: lowercase comment strings precomputed, one pass over ≤ 40 items, class/`--d` writes batched in one `requestAnimationFrame`. Target INP ≤ 200 ms on the phone run |
| SAMPLE | Creator name, handle, comments, DMs, toasts and counters carry a visible **SAMPLE** tag in every frame, including mid-animation and reduced motion |
| Reduced motion / Save-Data | `prefersReduced()` (already includes Save-Data in the brand `lib/motion.js`) + `html.rm` set inline before paint. Every moment shows its payoff frame **from CSS alone** (no JS needed, no flash); taps and typing swap state instantly. Nothing left at opacity 0 |
| Gate | `node engine/tools/motion-parity.js pique home` PASS; hero pixel change ≥ 40 % idle → payoff at 1440×900 **and** 390×844 (two screenshots each); 0 px overflow at 390 |
| Sample face | Ananya's avatar is a **monogram slot** ("A", ink on lime disc, SAMPLE tag) at a fixed 40/56/96 px box. The AI portrait swaps into the same box later (no layout change, no new motion). Not generated yet; cost quoted to the owner first |

## 4. Signature moments (concept A: Piqued)

### 4.1 Moment 1: The highlighter sweep (home hero, the signature)

**What the visitor sees:** a full-bleed wall of SAMPLE comments drifting upward behind Ananya's SAMPLE post card, the verbatim H1 and a single "Type the word" field with chips GUIDE · LINK · FREE. They type (or tap a chip, or wait 3 s): one lime marker wave crosses every matching comment at once, everything else dims, the word **interest** in the H1 gets the same stroke, and three matches fly into a "✓ DM sent" toast stack while "Replied to 9 of 9 · SAMPLE" ticks up.

```
IDLE (first paint, SSR)                     PAYOFF (< 0.6 s lit, ~1.4 s settled)
┌─────────────────────────────────────┐     ┌─────────────────────────────────────┐
│ Turn audience interest   ░guide pls░│     │ Turn audience ▓interest▓ ░·······░  │
│ into growth.          ░link?░ ░wow░ │     │ into growth.        ▓guide pls▓ ░··░│
│ subhead      ┌ post card ┐ ░GUIDE 🙏░│ →   │ subhead  ┌ post card ┐ ▓GUIDE 🙏▓   │
│ [type the word ▍]  ░saving this 🔥░ │     │ [GUIDE  ✓9]  ░·····░ ▓need the GUIDE▓│
│ [GUIDE][LINK][FREE]  ░is it free?░  │     │ [GUIDE][LINK][FREE]   ┌✓ DM sent ───┐│
│ [Join the waitlist]                 │     │ [Join the waitlist]   │✓ DM sent    ││
│                                     │     │ Replied to 9 of 9·SAMPLE└✓ DM sent ─┘│
└─────────────────────────────────────┘     └─────────────────────────────────────┘
░ = drifting comment (ink)   ▓ = lime band behind ink   ░··░ = dimmed to .38
```

**Trigger and timing**

| t | What happens | Duration / easing |
|---|---|---|
| Load | SSR frame is the idle frame: H1, subhead, post card, field, chips, CTA and all wall comments are in the HTML. **No entrance animation on the H1** (it is the LCP). Wall drift starts on the first `requestIdleCallback` | — |
| Drift | Desktop: 3 column tracks (each duplicated once) `translateY(0 → -50%)` CSS keyframes at 56 s / 72 s / 64 s, linear. Phone: 1 track, 60 s. `animation-play-state: paused` when the hero is < 10 % in view or the tab is hidden, and while a match is shown | linear, infinite |
| Keystroke 1+ | From the first character, comments that contain a word starting with the typed text get a **pre-ink**: the band at `scaleX(.12)` (a marker resting on the word) | `--t-fast` 180 ms |
| Match (full keyword, or chip tap) | Non-matches: opacity 1 → .38, desktop also `scale(.97)`. Matches: band `scaleX(0 → 1)`, origin left; `--d` = (card top ÷ hero height) × `--wave`, so it reads as one stroke top → bottom. H1 "interest" band at +120 ms, 420 ms | `--t-mark` 300 ms each, `--ease-inout`; whole wave ≤ 540 ms |
| +600 ms | Three matches fly to the toast slot (a clone per comment, `translate` + `scale` from its rect to its slot rect, 90 ms apart). Each clone becomes the toast "✓ DM sent · @handle · SAMPLE" on landing. Stack: newest front, older at `y -10 / -20 px`, `scale .96 / .92`, opacity .8 / .6 (Sonner). The other matches add to the counter at 40 ms per tick. Matched wall comments gain a small "✓ replied" | flights `--t-base` 420 ms `--ease-out`; restack 180 ms |
| Counter | "Replied to n of n · SAMPLE" ticks **on each landing** (V1 lesson), tabular nums, no roll | per landing |
| New keyword | Old bands retract (`scaleX → 0`, origin right), toasts leave (`y 8`, opacity 0), counter resets, then the new wave | 180 ms, then as above |
| No match | Helper "No trigger: try GUIDE" crossfades in under the field; wall stays as is | 180 ms |
| Idle autoplay | Hero ≥ 50 % in view and 3 s without input → caret appears, field types **GUIDE** at 120 ms per letter (pre-ink from "G", full sweep on "E"). Runs once per load. Any pointer, key or focus cancels it and hands control back (the field selects all, so typing replaces GUIDE). If the visitor scrolls away mid-run, it jumps to the payoff frame | 600 ms typing + payoff |
| Exit (scroll, **unpinned**) | `scrub` on the hero's outer wrapper, `start: 'top top'`, `end: 'bottom top'`: wall layer `yPercent 0 → -12`, dimmed comments opacity .38 → 0, matched ones stay. The noise clears as the visitor leaves, handing over to chapter 01's single comment | desktop `scrub: 0.4`; phone `scrub: true` |

**Technique:** brand `section.js` + CSS. Bands and dims are CSS transitions on classes (`.is-pre`, `.is-hit`, `.is-dim`) with per-item `--d`; flights and the exit are GSAP (core + the existing `scrub`). Toast stack and autoplay are generic: see §4.3 `NEW HELPER`s `markWave`, `toastStack`, `autoType`. No Flip (removed from the brand build to save 7 KB; three manual rect-to-rect flights are cheaper).

**Phone translation (< 768 px, 390 × 844):** same feel, rearranged for the thumb and the keyboard.

| | Phone |
|---|---|
| Layout | H1 → subhead → **wall window** (post card header + ~6 visible rows of one drifting column, 14 comments in the DOM, 38svh tall, masked top and bottom) → field → chips → **toast slot** (3 rows, reserved 148 px) → CTA. The wall window sits **directly above** the field |
| Primary input | **Chips first** (no keyboard). Autoplay types into the field **without focusing it** (no keyboard opens) |
| Keyboard open | On focus, scroll so the wall window's lower half and the field sit inside `visualViewport`. The sweep is visible above the keyboard. While the keyboard is up, toasts still land in the slot (hidden by the keyboard), so a compact **"✓ 5 sent · SAMPLE"** pill appears inside the field's right end (180 ms). "Go"/Enter blurs, the keyboard closes and the full stack is in view |
| Timing | Same wave (`--t-mark`, ≤ 540 ms); flights travel ≤ 200 px downward, 320 ms; no `scale(.97)` on dims (opacity only) |
| Payoff frame | Same as desktop: lit matches, dimmed noise, "interest" marked, 3 stacked toasts, "Replied to n of n · SAMPLE" |
| Exit | Same unpinned scrub, `yPercent 0 → -6` (50 % travel) |

**Reduced-motion end state:** payoff frame for GUIDE on load, rendered by CSS from the SSR markup (`html.rm` shows `.is-hit` on `[data-kw~="guide"]`, the H1 band full, and three pre-rendered SAMPLE toasts in the slot). No drift, no autoplay, no exit scrub. Typing or chips swap states instantly.

**Large-area check:** desktop ~30 of 40 cards dim + 9 bands + toasts + H1 band ≈ 45–55 % of hero pixels; phone wall window + toasts + H1 band ≈ 40–45 %. If the phone measures < 40 %, dimmed cards also drop their hairline border and the post card's caption gets the band.

**Cost:** ~6 KB gz section JS (incl. the three new helpers ~2 KB); wall + post card are HTML/CSS (~14 KB raw markup in the SSR HTML, ~3 KB gz); 0 raster, 0 video (portrait later: one ≤ 8 KB AVIF, never the LCP). **LCP risk: low if the hero is prerendered** (the V1 `preview-prerender` Vite plugin carries over; hero entry `ssr: true`); high if it ships client-side. Drift = 3 composited layers, not 40 animations.

### 4.2 Moments 2–7

| # | Where / what the visitor sees | Trigger + timing | Technique | Phone translation (< 768) | Reduced-motion end state | Cost |
|---|---|---|---|---|---|---|
| 2 **Three taps, three chapters** | `chapters`: three normal-height poster screens. **01 Engage**: one comment "GUIDE 🙏" at poster size, micro-label "7:01 PM · SAMPLE"; tap it → a poster-size marker stroke crosses it and `how_it_works[0]` rises. **02 Capture**: the comment card turns over into the DM it earned + freebie link card (SAMPLE); tap the DM → it sends, "✓ Sent 7:02 PM". **03 Convert**: tap the sent DM → it compresses into a lead row and drops into the Campaign Snapshot · Last 7 days; **after it lands**, counters roll 0 → 1,248 / 1,103 / 312 / 189 with SAMPLE visible from frame 0; "Create Flow" settles. Desktop: a small sticky rail 01·02·03 at the left marks the active chapter (a 3-item label rail, not a pinned stage) | Tap/click/Enter on the target (a `<button>`, ≥ 64 px). If not tapped within **2.5 s** of the poster being ≥ 60 % in view, it plays itself once, so a scroller sees every payoff. 01 stroke: `clip-path inset(0 100% 0 0 → 0)` on the band, 420 ms `--ease-inout`; body rise 420 ms `--ease-out`. 02 turn: `rotateY 0 → 90` (210 ms, ease-in) swap faces, `-90 → 0` (210 ms, `--ease-out`), perspective 1200 px; send: bubble `x 0 → 12 → 0` + tick 320 ms. 03: collapse (`scaleY` on a wrapper + opacity) 320 ms, drop `y` 420 ms `--ease-out`, then counters 900 ms (`snap: 1`). Tap again replays | `playInView` (brand version, `finishOnLeave`) per poster, opened with a 2.5 s delay call; GSAP timelines; rail active state by IntersectionObserver | Same three posters stacked, each content-height (~80svh, never taller than the screen), numeral + "01 · 02 · 03" dot row inline at the top of each poster instead of the side rail. Same taps, same autoplay rule, same durations. 02 turns on `rotateX` (top edge) so the card never exceeds 342 px width mid-turn. Same payoff frames | All three in their finished state: comment marked, DM sent, Snapshot with final counters + SAMPLE; bodies visible; taps do nothing | ~3 KB gz, 0 media (portrait reuses moment 1's slot) |
| 3 **Lost in the DMs** | `problem-solution`: the four `problem` lines sit as unanswered comment rows (dim ink, no reply under them). Below, the `solution` sentence fills word by word; when it completes, "creator conversion platform" gets the marker stroke | Rows: `[data-reveal-group]` 120 ms stagger, opacity .45 → 1 as they enter (CSS, 420 ms). Fill: words opacity .22 → 1, scrubbed `top 75%` → `center 45%`, `stayDone`. At fill ≥ 0.95 a time-based band 300 ms `--ease-inout` | `initReveals`, `splitWords` + `scrub` (`scrub: 0.4`), CSS band | Same, stacked in one column; `scrub: true`; same ranges. Same payoff (filled sentence, phrase marked) | Rows ink, sentence filled, phrase marked | ~1 KB gz |
| 4 **The index** | `features`: one display sentence with the six `features` as inline chips; each chip gets the marker in reading order, like six matches. Below, the four `why_it_wins` lines draw a tick each | `playInView` (≥ 50 %, no replay): chip bands 300 ms each, 110 ms apart (~0.85 s total). Ticks: SVG stroke 320 ms, reveal group 90 ms | `playInView`, CSS band (same `.hl` component), `initReveals` | Same sentence at `--fs-h2` phone size, chips wrap line by line (no fixed widths); same timing. Same payoff | All six chips marked, ticks drawn | ~0.5 KB gz |
| 5 **Pick your people** | `audience`: four `audience` chips + a mini wall of six SAMPLE comments with an `Example` keyword (Creators and educators → GUIDE · Coaches and consultants → CALL · Digital product sellers → LINK · Small creator-led brands → PRICE; keywords are UI examples, not facts). Tap a chip: the indicator slides, the mini wall swaps, and its matches get a small wave | Entry: `playInView` runs the first audience's wave. Tap: indicator `transform` 320 ms `--ease-out`; `crossfade(wall, swap, { duration: .42 })`; then `markWave` 300 ms | `crossfade`, `playInView`, `markWave` (new) | Chips in a native snap rail above the mini wall (`scroll-snap-type: x mandatory`); the tapped chip scrolls to centre (`scrollIntoView({ inline: 'center' })`); same crossfade + wave. Same payoff | First audience shown with matches marked; taps swap instantly | ~0.8 KB gz |
| 6 **The list says yes** (plain waitlist ending) | `waitlist`: one last SAMPLE comment row "how do I get early access?" gets the marker as the section enters, then the plain heading **"Join the waitlist"** rises, `tagline` beneath, email field + **Join the waitlist** (the section's only lime fill). On submit (preview, posts nowhere): the button label crossfades to "✓ You're on the list", a founding-creator card rises with the visitor's name (from the email's local part) marked in lime, price line `[needs client input]`, and one toast lands in the slot: "✓ You're on the list · preview, not sent". The visitor becomes the last matched comment | Entry (`playInView` ≥ 50 %, no replay): comment band 300 ms; heading `wordRise` 800 ms (`--t-slow`); form reveal 420 ms. Submit: label `crossfade` 180 ms → card `y 24 → 0` + opacity 420 ms `--ease-out` → name band 300 ms **after** the card lands → toast on the band's `onComplete` | `playInView`, `wordRise`, `crossfade`, `toastStack` (new), CSS band | Form in the thumb zone, button full width. On submit: blur the field first, wait for `visualViewport` resize (≤ 300 ms) so the keyboard is down, then the same sequence; the card rises **above** the form so the keyboard never hides it; toast slot under the button. Same payoff | Comment marked, heading static; on submit the card, marked name and toast appear at once | ~1 KB gz |
| 7 **One action in reach** | Phone: a 48 px "Join the waitlist" pill at the bottom (safe-area aware). Desktop: the nav compacts and keeps its lime CTA | Pill: shows when the hero's bottom passes the top of the screen; hides when the waitlist form is ≥ 30 % visible and **whenever any input has focus**; `translateY(140% → 0)` + opacity 320 ms `--ease-out`; press `scale(.97)`. Nav: `hideOnScroll`, compact at > 8 px | IntersectionObserver + CSS; `hideOnScroll` | This is the phone version. Desktop equivalent: compact nav with the CTA always visible. Same payoff: one lime action within reach | Appears/disappears instantly | ~0.4 KB gz |
| — Quiet | Nav, Plans + FAQ, footer | Plan cards `[data-reveal-group]` 90 ms; FAQ accordion `grid-template-rows 0fr → 1fr` 320 ms; middle plan's lime tab is static | `initReveals`, CSS | Plans in a snap rail with progress dots; same accordion | Shown; accordion instant | ~0.3 KB gz |

### 4.3 New helpers (generic; build in the brand `lib/motion.js`, propose to the engine starter at stage 9)

| Helper | Signature | Why generic | Reduced motion |
|---|---|---|---|
| **NEW HELPER** `markWave` | `markWave(items, { on = true, wave = 0.24, axis = 'y', root }) → void`: toggles `.is-hit` on each item and sets `--d` from its position inside `root` so a CSS band transition reads as one stroke across the group; `on: false` retracts from the other side | Any "highlight these matches" moment (search results, filters, feature lists) | Class toggles only, `--d: 0`, transitions off |
| **NEW HELPER** `toastStack` | `toastStack(slot, { max = 3, gap = 10, scaleStep = 0.04 }) → { push(html, { from?: Element }), clear() }`: a Sonner-style stack inside a reserved slot (never fixed); `from` flies a clone from that element's rect into the new toast; `aria-live` on the slot | Any "it fired" feedback in a preview (sent, saved, added) | Toast appears in place, no flight |
| **NEW HELPER** `autoType` | `autoType(input, text, { idle = 3000, perChar = 0.12, root, onType, onDone }) → cancel()`: after `idle` ms of no input while `root` is ≥ 50 % in view, types `text` without focusing (no phone keyboard); any pointer/key/focus cancels and hands control back | Any input-led hero that must still pay off for a passive visitor (Lovable/Dub pattern) | Does nothing; the payoff frame is already shown |

### 4.4 Phone parity table

| Moment | Desktop technique | Phone technique (< 768) | Same payoff frame? | Phone cost |
|---|---|---|---|---|
| 1 Highlighter sweep | Full-bleed 3-column drifting wall (~40), type/chip/autoplay → wave + dims + 3 flights to a bottom-right stack, unpinned exit scrub | 1-column wall window (~14) right above the field, chips first, autoplay without keyboard, in-field "✓ n sent" pill while the keyboard is up, short downward flights, half-travel exit | ✓ lit matches, dimmed noise, "interest" marked, 3 toasts, counter + SAMPLE | ~6 KB JS shared, 0 media; ≈ 40–45 % of pixels change |
| 2 Three chapters | Posters + sticky 01·02·03 label rail, tap or 2.5 s autoplay, rotateY turn | Stacked posters with inline numeral row, same taps and autoplay, rotateX turn | ✓ marked comment, sent DM, Snapshot + SAMPLE counters | ~3 KB shared |
| 3 Lost in the DMs | Two columns, row reveals, scrubbed word fill, band | One column, same ranges, `scrub: true` | ✓ | shared |
| 4 The index | Display sentence, chip bands in order, ticks | Same sentence wrapped, same timing | ✓ | shared |
| 5 Pick your people | Chips left, mini wall right, crossfade + wave | Chip snap rail above the mini wall, centre on tap | ✓ | shared |
| 6 The list says yes | Comment band, heading rise, submit → card + marked name + toast | Same; keyboard closed before the card rises; card above the form | ✓ | shared |
| 7 One action in reach | Compact nav, CTA visible | Bottom pill, hidden on input focus and over the form | ✓ (one lime action) | ~0.4 KB |

No pinned scroll anywhere, no horizontal travel, no pin taller than the screen, no hover-only content, no shrunken desktop stage.

### 4.5 Performance budget (home; MOBILE-PARITY §2 is the floor)

| Item | Budget | Note |
|---|---|---|
| Vendor JS | GSAP core + ScrollTrigger ≈ 38 KB gz. **No Lenis, no Flip** | ScrollTrigger only for the two scrubs + `playInView` is IO-based |
| Page animation JS | **≤ 12 KB gz** (cap 25 KB) | Hero ~6 · chapters ~3 · the rest ~3 |
| Total JS | **≤ 85 KB gz** | V1 budget was 95 |
| Hero media | **0 KB raster, 0 video**; monogram is CSS/SVG (< 1 KB). Later AI portrait: one AVIF ≤ 8 KB (192 px for 2×), fixed box, `fetchpriority="low"`, never the LCP | Wall, cards, toasts are HTML/CSS |
| Fonts | **2 families**, self-hosted woff2, latin subset, `font-display: swap` + `size-adjust` fallbacks. Bricolage Grotesque instanced to wght 500–800, wdth 85–100, opsz 48–96 (≤ 60 KB, **preload**). Instrument Sans wght 400–600 (≤ 35 KB, not preloaded). Total ≤ 95 KB | No Google CSS link (render-blocking) |
| LCP element | The H1 `headline`, **in the server-rendered HTML** (V1 `preview-prerender` plugin; hero `ssr: true`, wall comments SSR'd too) | Target LCP ≤ 2.5 s on the 4G phone run |
| CLS | ≤ 0.05 | Reserved toast slot, fixed avatar box, SSR wall, fallback metrics |
| INP | ≤ 200 ms (phone, 4× CPU) | Typing hero: see §3 INP rule |
| Long frames | ≤ 10 % over 50 ms | Drift = 3 layers; no shadow/filter tweens; wall cards use hairline borders, no shadows |
| Lighthouse mobile | Performance ≥ 85 (aim 90), accessibility ≥ 95 | |

**Video hero: none.** No Pique footage exists and the hero is an interaction; a loop would add weight and teach nothing.
**Phase-2 upsell (not in the preview):** a WebGL "comment field" with thousands of SAMPLE comments as instanced text, the sweep travelling through it as a light front.

### 4.6 Risks

| # | Risk | Mitigation |
|---|---|---|
| 1 | **Phone keyboard hides the payoff** (typing on a 390 phone leaves ~500 px) | Chips first; autoplay never focuses; wall window directly above the field; `visualViewport` scroll on focus; in-field "✓ n sent" pill; keyboard closes on Go/Enter |
| 2 | **Wall cost and legibility on low-end Android** (40 drifting cards, dim text at 2.07:1) | 3 composited tracks, not 40 tweens; drift pauses off-screen and during a match; phone caps at 14; dim state only on ≥ 20 px decorative comments and every finished frame keeps matches in ink on lime |
| 3 | **Scrollers never tap** (chapters and audience depend on taps) and **marker fatigue** (the band appears in 6 places) | 2.5 s in-view autoplay on each chapter; the band only ever marks a real match and runs once per entry (no loops, no replay on scroll) |
| 4 | Autoplay fights the visitor (types while they reach for the field) | Cancels on `pointerdown`, `keydown`, `focus`; runs once per load; field selects all on focus |
| 5 | Portrait swap shifts layout or reads as a real person | Fixed avatar box from day one; SAMPLE tag stays on the portrait; no generation without the owner's yes on cost |

---

## 5. Pages

Only **Home** (`../client.json` → `/`). **8 sections**, ~6 screens at 1440 (audit H-3: ≤ 8 sections, half ManyChat's length). Nav uses in-page anchors (`navigation.json` empty).

### Home (concept A: Piqued)
| # | Section | Content (source) | Layout | Motion | Pattern reuse |
|---|---|---|---|---|---|
| 1 | Nav `nav-bar` | Leaf SVG + "Pique"; anchors How it works · Features · Who it's for · Plans · FAQ (brief headings); "Coming soon" (`status`); **Join the waitlist** | Slim paper bar, 56 px; phone: logo + CTA, anchors in a sheet. No fixed pills over content | Compacts on scroll | KK `nav-pill`, flattened |
| 2 | Hero `hero-wall` | H1 `headline` verbatim (**interest** gets the highlighter at payoff); `subhead` verbatim; SAMPLE post card (Ananya, caption); comment wall (SAMPLE); field + chips GUIDE/LINK/FREE; toast stack "DM sent"; "Replied to n of n · SAMPLE"; CTA | §0 sketch | Moment 1 | new (research ideas #1 + #2) |
| 3 | Chapters `chapters` | 01 **Engage** "A viewer comments on a post or Reel." · 02 **Capture** "Pique sends the right DM, resource, or link instantly." · 03 **Convert** "Creators collect leads, drive actions, and track outcomes." (`how_it_works`); 03 shows Campaign Snapshot · Last 7 days 1,248 / 1,103 / 312 / 189 + "Create Flow" (`ui_mock`), **SAMPLE**; micro-timestamps 7:01 / 7:02 / Last 7 days (SAMPLE, from C) | 3 poster screens, not pinned | Moment 2 | research idea #5; KK chapter structure |
| 4 | Problem → Solution `problem-solution` | "The Problem" + 4 lines (`problem`); "The Solution" + sentence (`solution`) | 1440: 2 cols; 390: stacked | Moment 3 | KK `manifesto` word fill; Telescope fill |
| 5 | Features + why `features` | 6 `features` as one sentence of chips; 4 `why_it_wins` lines as highlighted ticks ("Faster setup than complex flow builders" kept, **no numbers**) | Full-width display sentence; ticks below | Moment 4 | new (Flim inline chips); replaces V1 bento |
| 6 | Who it's for `audience` | 4 `audience` lines; one SAMPLE keyword + comment example each, tagged `Example` | Chips + mini wall | Moment 5 | Underneat `hour-picks` |
| 7 | Plans + FAQ `plans-faq` | `business_model` 3 plans; `why_it_wins[3]` "India-friendly pricing with global SaaS positioning"; prices `[needs client input: prices]`; FAQ questions (account safety, IG account types, setup, where leads go, data, cancel), answers `[needs client input]` | 3 paper cards (middle with lime fill tab) + accordion; 390: snap rail | Quiet reveals | KK accordions |
| 8 | Waitlist finale + footer `waitlist` | One SAMPLE comment row "how do I get early access?" (UI copy); plain heading **"Join the waitlist"** at `--fs-h2` (no billboard line, owner 2026-11-12); `tagline` "Pique — creator conversations that convert."; email + **Join the waitlist** button (posts nowhere; "preview, not sent" note); founding-creator card on submit with the visitor's name marked, founding price `[needs client input]`; footer: usepique.io, legal/founder `[needs client input]`, logo flag | Centred column on paper, heading + tagline, form in the thumb zone, card rises above the form, toast slot under the button; footer hairline below | Moment 6 "The list says yes" | Underneat finale, simplified |
| — | Phone pill | "Join the waitlist" | Bottom, safe-area; hidden on input focus | Moment 7 | KK/Underneat sticky bars |

**Cut on purpose:** phone mock, glass bento, testimonials, logo walls, counts, partner badges, cookie banner (audit H-6), any pinned scroll.

### Copy ledger
| Line | Source |
|---|---|
| Turn audience interest into growth. | `headline` |
| Pique helps creators turn comments, DMs, and engagement into leads, conversations, and customers. | `subhead` |
| Engage / Capture / Convert + bodies | `how_it_works` |
| Campaign Snapshot · Last 7 days · 1,248 / 1,103 / 312 / 189 · Create Flow | `ui_mock` (always **SAMPLE**) |
| The Problem + 4 lines / The Solution + sentence | `problem`, `solution` |
| 6 features / 4 why-it-wins / 4 audiences / 3 plan shapes | `features`, `why_it_wins`, `audience`, `business_model` |
| Pique — creator conversations that convert. · Coming soon · usepique.io | `tagline`, `status`, `domain` |
| Join the waitlist | owner CTA (audit H-4) |
| "Type the word", "DM sent", "Replied to n of n", "No trigger: try GUIDE", "how do I get early access?", "You're on the list", "preview, not sent", audience example keywords CALL / LINK / PRICE | **UI copy, not facts**: owner to confirm |
| Ananya / @ananya.explains, Reel caption, comments, DM text, 7:01 / 7:02 timestamps, example keywords | **SAMPLE** demo content, labelled on screen |

## 6. Facts and gaps

**Verified beyond `brand.json`:** none. Everything in the research belongs to other companies.

**The site must NOT say:** any ManyChat/competitor claim or stat; Meta partner / "approved" / "safe from bans"; user, creator or result counts, ratings, reviews, press; any price, free-tier limit, setup time or launch date; channels beyond Instagram; integrations or lead-export destinations; sample counters or the SAMPLE persona presented as real results or a real customer.

**Open client questions** (`source/missing.md`): prices and free-tier limits · launch date and founding-price amount · channels beyond Instagram · Meta / account-safety status · logo vector · founder, company, legal pages · lead export / integrations · basis for "faster setup".

## 7. Tech

Vite + vanilla JS from the starter; sections in `preview/src/sections/<name>/`. Hero wall, highlighter, toasts and chapters are HTML/CSS + inline SVG; GSAP for timelines, no ScrollTrigger pin, no Lenis requirement. Hero prerendered into `index.html` (LCP). Targets: mobile Lighthouse perf ≥ 85, a11y ≥ 95; no overflow at 390; motion-parity PASS. Hero input is a real `<input>` with `aria-live="polite"` on the toast stack.

## 8. Decisions for the owner

| # | Decision | Options |
|---|---|---|
| 1 | Which world | **Decided 2026-11-12: A Piqued** |
| 2 | The SAMPLE creator's face | **Decided: AI portrait** (SAMPLE), cost quoted before generating; monogram slot until then |
| 3 | Finale + persona | **Decided: plain "Join the waitlist"**; Ananya / `@ananya.explains` stays (SAMPLE) |
| 4 | Motion plan §3–4 | Approve · change moments · change the hero timing |

## Revision log
- 2026-11-11 · V2 round 2 draft: 3 concepts on the shared "Type the word" hero; A recommended. V1 archived in `v1/`.
- 2026-11-12 · Owner approved A. Piqued (AI portrait, plain waitlist finale). Motion director: §3 principles, §4 moments 1–7 with phone translations, 3 new helpers, parity table, budget, risks; §5 row 8 rewritten for the plain finale. Draft, awaiting owner approval.
