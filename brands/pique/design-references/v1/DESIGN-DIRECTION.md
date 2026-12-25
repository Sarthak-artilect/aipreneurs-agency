# Pique — Design Direction: **The Green Thread**

> Status: **approved**, 2026-11-10 (owner, Sarthak). Every agent building this site reads this file first. Locked.
>
> **Owner decisions (2026-11-10):**
> 1. Concept: **The Green Thread** (not Live Wire, not Build a Flow).
> 2. Demo content: illustrative keyword "GUIDE", Reel caption, DM text, one example flow per audience and the 1,248 / 1,103 / 312 / 189 counters are allowed, always tagged SAMPLE / EXAMPLE.
> 3. Waitlist perk: **founding price** — "Lock a founding-creator price", amount `[needs client input]`.
> 4. Logo: rebuild the leaf mark + wordmark as SVG from the brief image, marked "client to confirm".
> 5. Fonts: 2 families (Urbanist + Figtree, self-hosted); Martian Mono dropped, per §3/§4.5. Hero prerendered into the HTML for LCP (motion plan risk 1).
> Facts come only from `../source/` (every Pique fact is in `source/brand.json`, transcribed from `brief/pique-brief.png`). Research: `../research/saas-creator-tools-references.md`. Audit: `../audit/report/SUMMARY.md`.
> Deliverable: **one sales/landing page (home)**, a better version of manychat.com's home, in the owner's own theme (near-black + lime). The owner chose dark in his brief, so the "premium means bright" rule (about grading client photos) does not apply; no photos exist.

## 1. Concept

**The Green Thread.** On Pique's page, grey is attention and lime is growth. One viewer's comment pulls a lime thread through the page: it lights the keyword, carries the DM, drops the lead into the Snapshot, and wherever it passes the graphite page turns green. Colour on this site means *something converted*.

**Why it fits this brand, from evidence** (all `source/brand.json` unless noted):

| Evidence | What it says | How the concept uses it |
|---|---|---|
| Headline | "Turn audience interest into growth." with only **growth.** in lime (`brief/pique-brief.png`) | Two page states: *interest* = graphite, *growth* = lime. The hero ends when "growth." lights |
| Brief colour use | Lime appears only on "growth.", the divider, bullets, **Create Flow**, **Coming soon** and the corner glow sweeps (pixel-sampled, §2) | Lime is rationed to conversion moments, never decoration |
| Subhead | "turn **comments, DMs, and engagement** into **leads, conversations, and customers**" | A 3-in → 3-out mapping: the thread's three beats |
| `how_it_works` | **Engage** "A viewer comments on a post or Reel." → **Capture** "Pique sends the right DM, resource, or link instantly." → **Convert** "Creators collect leads, drive actions, and track outcomes." | The hero's three scroll beats, labelled 01 · 02 · 03, synced to the phone (audit fix H-2) |
| `ui_mock` | "Campaign Snapshot · Last 7 days", 1,248 / 1,103 / 312 / 189, "Create Flow" | The hero's payoff frame, tagged **SAMPLE** |
| `problem` | "Creators get attention, but miss conversion opportunities." / "…get lost in DMs." | The grey state *is* the problem: attention that never turned green |
| `visual.logo` | Green **leaf/blade** mark; the brief's corner glows are blade-shaped arcs | The thread is drawn on the blade curve; the page closes by folding it into the leaf mark |
| `tagline` | "Pique — creator conversations that convert." | The finale line, where the thread ties off |

**Where the "ahead of the market" feel comes from** (pattern numbers = research synthesis table):
1. **Chaptered product world in one object** (#1 Grail/Vectr, #6 Cerebrium proof-as-UI): the phone *is* the hero; its screen transforms Reel → DM → Snapshot as you scroll. None of the four benchmarked category sites shows the comment→DM moment in the hero (`audit/report/SUMMARY.md`).
2. **Kinetic type** (#10 Edolus scramble on "growth.", #4 CRED/Jitter scroll-fill, #3 Linearity word swap).
3. **App-like moments** (#2 Moto event toasts, #7 Heron boot-log flow, #13 Patch wipe from problem to solution).
4. **Stark palette, one rationed accent** (Moto #0B0C07, Why Zero single green #01C654, Patch #040404): the balance check in §2.
5. **"Joinable editorial"** (#11 Grail sticky waitlist pill, Why Zero reward-on-joining) replaces the social proof Pique doesn't have (`missing.md`).

### Three concepts weighed

| | **A. The Green Thread** (chosen) | B. Live Wire (rejected) | C. Build a Flow (rejected) |
|---|---|---|---|
| Premise | Grey is interest, lime is growth; one comment's thread converts the page as you scroll | The page feels "on": headline swaps words, event toasts fire round the phone | The creator's side: the hero is a flow assembling like a boot log, then you fire it |
| Hinge | Lime "growth." + Engage→Capture→Convert + Campaign Snapshot | Subhead's 3→3 nouns; "instantly" | "Create Flow"; "Simple creator workflows"; "Faster setup than complex flow builders" |
| Hero moment | Scroll-scrubbed: comment lights on a Reel → phone screen folds into the DM → DM drops into the Snapshot → thread exits as the lime blade glow, "growth." resolves, page turns lit | Word swap + "growth." scramble over a lime bloom; toasts (DM sent / Lead captured / Link clicked) | Trigger → Keyword → DM → Lead nodes type in; tap a chip to fire the reply |
| Palette | Graphite → lime, two states on `<html data-lit>` | Static near-black, drifting bloom | Terminal-dark, mono-heavy |
| Cost | **M–L** (~1.5–2 days) | S–M (~½–1 day) | M (~1 day) |
| Risk | Phone pin must stay ≤ 1 screen; sample UI must be labelled | Time-based effects, not a transformation the visitor drives; reads like any dark SaaS page | Node graphs look like ManyChat's flow builder, the thing Pique says it is *not* ("not generic chat automation") |
| Fate | Hero + page system | Best parts kept as supporting moves (scramble, desktop toasts) | Kept as section 4, "Your side" |

## 2. Tokens

Sampled from `brief/pique-brief.png` (2026-11-10): background #0c1010 / #0b0f12, card #191f1d–#25262a, body text #ebecee, lime cluster #c8f078 · #b0e060 · #a8d858, CTA #d4ff8c → #b6e563, "Coming soon" #e4fdac, leaf #b6dd6a–#c0ec8a. Brief spec (`visual.theme`): #0b0d0b-ish, #c6f36b → #9fe03a.
Balance check: Refero is manual-only (`library/references/refero/README.md`), so the check uses the research's live palettes (Moto #0B0C07/#E1E5E5, Why Zero #01C654): one accent on near-black, ink near-white. Pique's black keeps a faint cool-green cast so the lime reads as light.

Contrast (computed): ink on bg 16.6:1 · lime on bg 15.2:1 · bg text on lime button 15.2:1 · ink-soft on bg 7.5:1, on glass 6.7:1 · graphite on bg 3.3:1 (**only** the unfilled state of display text ≥ 24 px; finished frames are always ink or lime).

```css
:root {
  /* Surfaces (starter names) */
  --bg: #0a0e0f;            /* near-black, sampled #0c1010 / #0b0f12 */
  --ink: #eceeec;           /* brief body text #ebecee */
  --metal: #c6f36b;         /* THE lime: brief spec, sampled #c8f078. Only where something converts */
  --haze: #151b1a;          /* glass card base, sampled #191f1d */
  --accent-line: #2a3330;   /* hairlines, card borders */
  --focus: #e4fdac;         /* pale lime ring, sampled "Coming soon" */
  --ink-soft: #9aa39f;      /* secondary copy, 7.5:1 */
  --line: color-mix(in oklab, var(--ink) 12%, transparent);
  --glass: color-mix(in oklab, var(--haze) 72%, transparent); /* + backdrop-filter: blur(18px); solid --haze fallback */

  /* Concept additions */
  --graphite: #5d6663;      /* "interest" state: unlit accents before the thread passes */
  --accent: var(--graphite);/* html[data-lit="1"] sets --accent: var(--metal) */
  --lime-hi: #d4ff8c;       /* CTA top / thread core, sampled */
  --lime-deep: #9fe03a;     /* CTA bottom / glow edge, brief spec */
  --btn-lime: linear-gradient(180deg, var(--lime-hi), var(--lime-deep));
  --glow-lime: radial-gradient(60% 50% at 80% 10%, color-mix(in oklab, var(--metal) 38%, transparent), transparent 70%);
  --glow-blade: 0 0 24px color-mix(in oklab, var(--metal) 55%, transparent), 0 0 64px color-mix(in oklab, var(--lime-deep) 30%, transparent);

  /* Type: Google Fonts only */
  --display: "Urbanist", "Figtree", system-ui, sans-serif;  /* rounded geometric, variable 100–900 (kinetic weight) */
  --body: "Figtree", system-ui, sans-serif;                 /* friendly geometric, readable at 16 px */
  --mono: "Martian Mono", ui-monospace, monospace;          /* SAMPLE tags, counters, 01·02·03 only */

  /* Motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 200ms; --t-base: 520ms; --t-slow: 900ms;        /* snappier than KK: software, not jewellery */

  /* Space, radii */
  --section-y: clamp(64px, 10vw, 144px);  /* rest of the starter space scale kept */
  --radius-pill: 999px;
  --radius-card: 18px;      /* brief's glass cards */
  --radius-chip: 12px;      /* step tiles, feature icons */
  --radius-phone: 46px;     /* phone shell */

  /* Display scale: bold and tight */
  --fs-h1: clamp(44px, 6.4vw + 18px, 128px);  /* 700, tracking -0.035em, line-height .95 */
  --fs-h2: clamp(34px, 3.8vw + 18px, 76px);   /* 650 */
}
```
Starter mapping: `--bg --ink --metal --haze --accent-line --focus` as above. `<html data-lit="0|1">` holds the two states; components read `--accent`, so every section works in both. Reduced motion: `data-lit="1"` from load.

Google Fonts `<head>`:
`https://fonts.googleapis.com/css2?family=Urbanist:wght@400..800&family=Figtree:wght@400;500;600&family=Martian+Mono:wght@400;500&display=swap`

**Logo:** no file exists (`missing.md`). Exception to "never redraw": rebuild the leaf/blade mark + "Pique" wordmark as SVG from the brief image, flag `[logo: SVG rebuild, client to confirm]`, swap in the client's vector when supplied.

## 3. Motion principles (brief for `revamp-motion-director`)

- Tone: **quick, precise, electric.** UI *snaps* in like an arriving message (200–520 ms); only the thread and the glow move slowly. Nothing bounces.
- One hero moment on the page (The Green Thread). Everything else is a supporting moment or a quiet reveal.
- Lime moves only when something converts. Graphite never glows.
- Phones: hero pin ≤ 100svh with a short runway; no pinned horizontal travel; swipe rails with scroll-snap.
- Reduced motion / Save-Data: no scrub; finished frames (phone on the Snapshot, thread drawn, `data-lit="1"`, text filled).
- Stack: GSAP + ScrollTrigger, Lenis desktop only, `gsap.matchMedia()` with phone and desktop variants side by side, `playInView` for in-view scenes. No WebGL, no video, no new dependencies.
- **Motion director completes:** timings, runway lengths, a phone-translation row per moment, reduced-motion frames. *(Done 2026-11-10: rules below, specs in §4.1–4.4.)*

**Motion director rules (2026-11-10, binding for the builder):**

| Rule | Value |
|---|---|
| Two clocks | **Scroll drives the slow layer** (thread draw, blade, bloom, screen fold, weight swell). **UI events snap on time**: when scroll crosses a beat, the comment, DM bubble, toast and counters play as 200–520 ms time-based tweens (`--t-fast` / `--t-base`, `--ease-out`). Messages arrive; they are never half-scrubbed |
| Scrub lag | Desktop `scrub: 0.4` (Lenis already smooths). Phone `scrub: true` (native scroll, direct). **Never `scrub ≥ 1`**: lag hides jank from the gate but disconnects the thumb |
| Pins | No `pin: true` on the hero: a tall section with a `position: sticky; height: 100svh` stage, and ScrollTrigger only reads progress. No pin-spacer, no iOS address-bar jump (`ScrollTrigger.config({ ignoreMobileResize: true })`). The sticky stage is never taller than the screen |
| Breakpoints | `mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)')` phone · `mm.add(PIN_MQ)` ≥ 768 desktop/tablet. Lenis only on `DESKTOP_MQ`. Both variants side by side in `hero-thread/section.js` |
| What animates | `transform`, `opacity`, `clip-path`, SVG `stroke-dashoffset`, and one `font-variation-settings` tween (the word "growth." only). **Never per frame:** `filter`, `backdrop-filter`, `box-shadow`, `background`. Glows are pre-blurred radial-gradient layers moved by transform/opacity. Toasts drop `backdrop-filter` while the hero is scrubbing (solid `--haze`) |
| The lit flip | `lib/lit.js` → `setLit(0|1)` sets `<html data-lit>` once when hero progress crosses 0.72 (reversible, ±0.02 hysteresis). One class flip, one repaint; CSS transitions `--accent` consumers over `--t-base` |
| Large-area check | The hero must change **≥ 40 % of viewport pixels** between its start frame and its payoff frame at **both** 1440×900 and 390×844, and ≥ 20 % by progress 0.5. Builder proves it with `motion-parity.js` (hero `pixels` %) plus two screenshots per width. The gate proves smoothness; this proves impact (LEARNINGS 2026-10-31) |
| SAMPLE | The Snapshot's **SAMPLE** tag is visible in every frame where a counter is visible, including mid-roll and reduced motion. Counters never appear outside the phone UI or in headings |
| Reduced motion / Save-Data | `prefersReduced() \|\| navigator.connection?.saveData` → no runway (hero is 100svh), `data-lit="1"` from load, every moment shows its payoff frame (listed per moment). Nothing left at opacity 0 |
| Fonts | **Max 2 families.** §2 lists three: drop Martian Mono. SAMPLE tags, 01·02·03 and counters use Figtree 600, `font-variant-numeric: tabular-nums`, `letter-spacing: .08em`. Self-host, don't use the Google CSS link (render-blocking, LEARNINGS #1). *Confirmed at approval* |

## 4. Signature moments (named with intent; motion director completes)

Every moment is sketched at **390 px first**, then expanded.

**1. The Green Thread (home hero, the signature).** The visitor drives one conversion with their thumb and watches the page turn from interest to growth.

```
390 px: hero pinned 100svh, runway ~1.4 screens

 START (beat 0)              END (beat 3, payoff)
 ┌──────────────────────┐   ┌──────────────────────┐
 │ ◢ Pique   [Join ▸]   │   │ ◢ Pique   [Join ▸]   │
 │ Turn audience        │   │ Turn audience        │
 │ interest into growth.│   │ interest into GROWTH.│  <- grey outline -> lime, scrambled in
 │ 01 Engage  ●──○──○   │   │ 03 Convert ●──●──●   │
 │  ┌──────────┐        │   │  ┌──────────┐ SAMPLE │
 │  │ Reel     │        │   │  │ Snapshot │        │
 │  │ 💬 GUIDE ~~~thread │   │  │ 1,248 …  │  ⟋glow │
 │  └──────────┘        │   │  └──────────┘        │
 │ [ Join the waitlist ]│   │ [ Join the waitlist ]│
 └──────────────────────┘   └──────────────────────┘

 beat 1 ENGAGE   comment bubble pops on the Reel, keyword lights lime, thread starts at the comment
 beat 2 CAPTURE  Reel screen folds up (rotateX) into the DM thread; DM bubble + link card snap in
 beat 3 CONVERT  DM collapses to a lead row, drops into Campaign Snapshot, counters roll;
                 thread leaves the phone as the blade glow; "growth." resolves; data-lit = 1

1440: headline left, phone right; the thread runs out of the phone across the page into the
top-right blade glow (the brief's corner sweep); Moto-style toasts ("DM sent", "Lead captured")
float outside the phone on beats 2–3 (on phones they appear inside the screen).
```
Content: `headline`, `subhead`, `how_it_works`, `ui_mock`. Keyword, Reel caption and DM text are illustrative, tagged `Sample`. Step dots are tappable to jump beats (accessibility + phone fallback).

**2. Lights on the leak (Problem → Solution).** Four pains sit in graphite and light row by row (Patch #5); the thread cuts a blade-shaped wipe (#13); the Solution sentence fills word by word (#4) with "creator conversion platform" in lime. Phone: same, stacked.

**3. "growth." resolves (kinetic type, inside the hero).** The lime word scrambles from grey glyphs to lime and its weight swells 500 → 800 as the hero ends (Edolus #10 + `breatheType`). Subhead nouns swap once on load (Linearity #3), own line on phones.

**4. Your side: fire a flow.** A vertical 3-node flow (keyword trigger → DM + link → lead) types in like a boot log (Heron #7); tap a keyword chip and the reply fires into a mini DM. Proves "Simple creator workflows" without a node-graph builder. Same on phone.

**5. Six features, six tiny loops.** Each glass card's SVG icon plays one micro-loop (arrow flies, bolt flickers, people stack, link joins, bars grow, layers stack), one at a time in view (Jitter #12). Phone: 2-col grid.

**6. Who it's for: audience switch.** Four audience chips swap one example flow card (`crossfade`, Underneat `hour-picks` pattern), tagged `Example`. Phone: chip snap rail.

**7. The thread ties off (waitlist finale).** The thread draws once more and folds into the leaf mark beside the tagline; on submit a **founding-creator card** generates (name + "Founding creator"; preview only, posts nowhere).

**8. Sticky waitlist pill (phones).** One action in thumb reach after the hero, safe-area aware, hides over the finale form (Grail #11, audit H-4).

### 4.1 Hero motion spec: The Green Thread (moments 1 + 3)

**Structure.** `section.hero-thread` is tall; `.stage` inside is `position: sticky; top: 0; height: 100svh`. One ScrollTrigger (`start: 'top top', end: 'bottom bottom'`) drives one scrubbed timeline, plus `scrollBeats` (NEW HELPER, §4.3) for the snap events.

| | Desktop ≥ 768 | Phone < 768 (390 × 844) |
|---|---|---|
| Section height / runway | 280vh / **180vh** (~1.8 screens) | 240svh / **140svh** (~1.4 screens) |
| Stage | 100vh sticky, headline left 5 cols, phone right 7 cols (~640 px tall) | 100svh sticky: headline top, phone ~52svh, step rail, CTA in thumb zone |
| Scrub | `scrub: 0.4` + Lenis | `scrub: true` (native scroll) |
| Beat stops (progress) | 0.10 · 0.34 · 0.62 · hold 0.90–1.00 | same stops |
| Time at normal scroll | ~3–4 s | ~2–3 s thumb flick |

**Layers (one timeline, progress 0 → 1; same on both widths unless noted):**

| Layer | Progress | From → to | Pixel area at payoff |
|---|---|---|---|
| L1 thread (SVG `stroke-dashoffset`) | 0.08 → 0.86 | Starts at the Reel comment, leaves the phone, arcs on the blade curve into the top-right corner. Desktop path crosses the page right-to-top; phone path climbs past the headline's right edge. Two paths, swapped by `mm` | line, ~3 % |
| L2 blade (filled SVG blade, lime gradient with soft edges baked in, ~120vmax) | 0.30 → 0.86 | `translate(40%,-40%) rotate(-12deg) scale(.5)`, opacity .15 → `translate(0,0) rotate(0) scale(1)`, opacity .9. Lands as the brief's corner sweep | desktop ~20 %, phone ~25 % |
| L3 bloom (radial lime field behind the phone) | 0.58 → 0.90 | `scale(.25)` opacity 0 → `scale(1.15)` opacity .55 | desktop ~45 %, phone ~55 % |
| L4 tint (stage `::before`, lime-cast dark #0f1a0d) | 0.62 → 0.90 | opacity 0 → 1 (the graphite page warms to green) | 100 %, low delta |
| L5 phone screen | 0.34 → 0.52 fold · 0.62 → 0.78 drop | Beat 2: Reel layer `rotateX(0 → -88deg)`, origin top, reveals DM layer. Beat 3: DM layer `translateY(-30%) scale(.9)` + fade; Snapshot layer rises `translateY(40% → 0)` | desktop ~12 %, phone ~30 % |
| L6 phone body (desktop only) | 0 → 0.62 | `rotateY(-14deg) scale(.92)` → `rotateY(0) scale(1)` | — |
| L7 "growth." weight | 0.62 → 0.90 | `wght` 500 → 800 (span width locked to the 800 width: no line reflow) | headline |
| L8 step rail | 0 → 0.90 | progress line `scaleX 0 → 1`; dots and the active step body change on `data-beat` | rail |

**Snap events (time-based, fired by `data-beat`, reversible on scroll up):**

| Beat | Stop | What snaps in | Duration / ease |
|---|---|---|---|
| 1 ENGAGE | 0.10 | Comment bubble "GUIDE" (`Sample`) pops in (y 12 → 0, opacity); the keyword goes lime; subhead pair "comments → leads" underline lights | 320 ms + 200 ms, `--ease-out` |
| 2 CAPTURE | 0.34 | DM bubble, then link card (+120 ms); toast "DM sent" (desktop: outside the phone, Moto-style; phone: banner inside the top of the screen); pair "DMs → conversations" lights | 320 ms each; toast 520 ms |
| 3 CONVERT | 0.62 | Lead row drops into the Snapshot; counters roll 0 → 1,248 / 1,103 / 312 / 189 (`gsap` with `snap: 1`), **SAMPLE** tag visible from the first frame; toast "Lead captured"; "growth." `scrambleText` from graphite glyphs to lime; pair "engagement → customers" lights | lead 520 ms; counters 900 ms (`--t-slow`); scramble 600 ms |
| lit flip | 0.72 | `setLit(1)`: nav CTA, step dots, card borders, every `--accent` turns lime across the whole page | CSS 520 ms |

**Payoff frame (identical at 1440 and 390):** phone on the Campaign Snapshot with SAMPLE, "growth." lime at 800, thread ending in the top-right blade glow, bloom behind the phone, `data-lit="1"`, all three step dots lime, CTA lime.

**Large-area check:** start vs payoff ≥ 40 % of viewport pixels changed (estimate: desktop ~55 %, phone ~70 %); ≥ 20 % by progress 0.5 (blade plus fold).

**Step dots:** `<button>`s; tap/Enter → `smoothScrollTo(st.start + stop × (st.end − st.start))`. Each step body (`how_it_works`) is in the DOM; the active one is expanded (Vectr), so all three remain readable by scroll or tap.

**Changed from the art director's sketch (moment 3):** no subhead noun swap on load: it delays the LCP paragraph and risks CLS. Instead the three in→out noun pairs light in sync with beats 1–3. The subhead stays verbatim from first paint.

**Reduced motion / Save-Data:** section 100svh, no runway; payoff frame from load; "DM sent" and "Lead captured" shown as static rows; all three step bodies expanded; nothing scrambles or rolls.

**Cost:** ~6 KB gz section JS + ~1 KB new helpers; inline SVG ≤ 15 KB raw (~4 KB gz); 0 raster, 0 video. **LCP risk: high unless fixed.** The LCP element is the H1, and `index.html` currently ships an empty `#app` (client-side render, LEARNINGS #1). The hero markup (H1, subhead, CTA, phone start frame) must be prerendered into the HTML at build. The beat-0 frame must be readable (H1 in ink, "growth." graphite outline at 3.3:1 at display size).

### 4.2 Supporting moments

| # | Where / what the visitor sees | Trigger + timing | Technique | Phone translation (< 768) | Reduced-motion end state | Cost |
|---|---|---|---|---|---|---|
| 2 Lights on the leak | `leak`: four pains go graphite → ink one by one; a blade-angled wipe opens the full-width Solution panel with a lime glow behind it; the Solution sentence fills word by word, "creator conversion platform" ends lime | Rows: `toggleClass is-lit` at `top 60%`, 520 ms CSS. Wipe: `clip-path` polygon scrubbed `top 85%` → `top 35%`. Fill: words opacity .25 → 1, `top 70%` → `bottom 55%` | `scrub` (`scrub: 0.4`), `splitWords`, ScrollTrigger toggleClass, CSS | Same, stacked; the wipe angle steeper (top-right → bottom-left) over the same % ranges; `scrub: true`. Payoff: lit rows + open lime panel + filled sentence | Rows ink, panel open, sentence filled, phrase lime | ~1.5 KB, 0 media |
| 4 Your side: fire a flow | `flow`: 3 nodes type in like a boot log (001 Keyword trigger · 002 Freebie / link delivery · 003 Lead capture), connectors draw, then the first `Example` chip fires a reply into a mini DM. Click any chip to fire again | `playInView` (≥ 50 %): each node `clip-path` line reveal 320 ms + connector stroke 320 ms, ~1.6 s total; auto-fire 520 ms. Click: comment 200 ms → pulse along the connectors 520 ms → reply 320 ms | `playInView` + GSAP timeline | Identical vertical stack; chips in a native horizontal snap row above the mini DM; tap. Same payoff (reply bubble in the mini DM) | All nodes shown, the first chip's reply shown; taps swap instantly | ~1.5 KB |
| 5 Six tiny loops | `features`: each glass card's icon plays one loop (arrow flies, bolt flickers, people stack, link joins, bars grow, layers stack); Why It Wins ticks draw | One IO "spotlight": the card nearest the centre among those ≥ 60 % visible plays one cycle (1.6–2.4 s), then the next. Desktop hover also plays it (extra, never the only trigger). Ticks: stroke 400 ms, `[data-reveal-group]` 90 ms | CSS keyframes inside the SVG + `initReveals` | 2-col grid, same spotlight while scrolling | Icons in their final pose, ticks drawn | ~0.6 KB JS, ~6 KB SVG/CSS |
| 6 Audience switch | `audience`: tap a chip (4 audiences); the indicator slides; the `Example` flow card crossfades and its mini thread draws | Entry: `playInView` draws the first thread (520 ms). Click: indicator transform 320 ms `--ease-out`; `crossfade(card, swap, { duration: .52 })`; thread 520 ms | `crossfade`, `playInView`, CSS transform (no Flip) | Chip snap rail (`scroll-snap-type: x mandatory`); the tapped chip scrolls to centre; same crossfade and thread | Swap only; thread drawn | ~1 KB |
| 7 The thread ties off | `waitlist`: the thread draws once more and folds into the leaf mark beside the tagline; the leaf fills lime; a full-bleed glow rises. On submit a founding-creator card flips up and the name types in | Scrub `top 80%` → `center center`: path 0 → 0.8, leaf fill 0.8 → 1, glow `scale .6 → 1`, opacity .2 → .8. Tagline `wordRise`. Submit: card `rotateX(-80deg → 0)` + y 24 → 0, 520 ms expo.out; name `scrambleText` 600 ms; lime border `swirlWipe` 900 ms | `scrub`, `wordRise`, `swirlWipe`, `scrambleText` (new) | Vertical path from top centre down to the leaf above the tagline; same ranges, `scrub: true`; form and card in the thumb zone. Same payoff (lit leaf, glow, card) | Thread drawn, leaf lit, glow on; card appears without a flip | ~1.2 KB |
| 8 Sticky waitlist pill | Phone: "Join the waitlist" pill at the bottom, safe-area aware | IO: shows once the hero section ends, hides when the waitlist form is ≥ 30 % visible; `translateY(140% → 0)` + opacity, 320 ms `--ease-out`; press `scale(.97)` | IO + CSS | This *is* the phone moment. **Desktop equivalent:** `nav-pill` compacts (`hideOnScroll`) and its CTA turns lime at the lit flip; one action always in reach | Appears and disappears instantly | ~0.4 KB |
| — Quiet | Nav, Plans + FAQ | `hideOnScroll`; plan cards `[data-reveal-group]` 90 ms; accordion `grid-template-rows 0fr → 1fr` 320 ms | existing helpers, CSS | Plan snap rail with progress dots; same accordion | Shown, accordion instant | ~0.3 KB |

### 4.3 New starter helpers (generic, `lib/motion.js`)

| Helper | Signature | Why generic | Reduced motion |
|---|---|---|---|
| **NEW HELPER** `scrollBeats` | `scrollBeats(trigger, stops, onBeat, vars?) → ScrollTrigger`: sets `trigger.dataset.beat` (0…n) as scroll progress crosses `stops`, calls `onBeat(i, direction)` | Any chaptered scene (Grail, Vectr); separates scrubbed motion from snapped UI events | Sets the last beat, returns `null` |
| **NEW HELPER** `scrambleText` | `scrambleText(el, { duration = 0.6, chars = '/\\<>_-▪', text = el.textContent }) → tween`: resolves glyphs from noise, left to right; `aria-label` keeps the clean text; width locked | Any kinetic one-word resolve (~0.6 KB) | Final text, no tween |

`lib/lit.js` (`setLit`) is brand code shaped like KK's `lib/sky.js`; it does not go in the starter.

### 4.4 Phone parity table

| Moment | Desktop technique | Phone technique (< 768) | Same payoff frame? | Phone cost |
|---|---|---|---|---|
| 1+3 Green Thread | Sticky 100vh stage, 180vh runway, `scrub: .4` + Lenis, thread across the page, toasts outside the phone, phone rotateY | Sticky 100svh stage, 140svh runway, `scrub: true`, portrait thread path, toasts inside the screen, no rotateY; same fold, blade, bloom, tint, scramble, lit flip | ✓ Snapshot + SAMPLE, lime "growth.", blade glow, lit page | ~7 KB JS shared, 0 media; ~70 % of pixels change |
| 2 Lights on the leak | Row toggles, blade wipe, word fill | Same, stacked, steeper wipe | ✓ | shared JS |
| 4 Fire a flow | `playInView` boot log + click chips | Same; chips in a snap row, tap | ✓ | shared |
| 5 Tiny loops | Centre spotlight + hover | Centre spotlight, 2-col | ✓ | CSS only |
| 6 Audience switch | Chips + crossfade | Chip snap rail + crossfade | ✓ | shared |
| 7 Thread ties off | Scrub path to leaf, glow, card flip | Vertical path, same ranges, card in the thumb zone | ✓ | shared |
| 8 Sticky pill | Nav CTA compacts and lights | Bottom pill | ✓ (one lime action in reach) | ~0.4 KB |

No pinned horizontal travel, no pin taller than the screen, no hover-only content, no shrunken desktop stage.

### 4.5 Performance budget (home)

| Item | Budget | Note |
|---|---|---|
| Vendor JS | GSAP core + ScrollTrigger ≈ 38 KB gz; Lenis ≈ 4 KB (desktop only, load dynamically); Flip ≈ 7 KB | Flip is unused on this page: remove the static import, or accept +7 KB |
| Page animation JS | **≤ 14 KB gz target**, 25 KB cap (MOBILE-PARITY §2) | Hero ~7 KB; the rest ~5 KB; helpers ~1 KB |
| Total JS (render + data + motion + vendor) | ≤ 95 KB gz | |
| Hero media | **0 KB raster, 0 video**; inline SVG ≤ 15 KB raw | Phone UI, thread, blade, leaf are SVG + HTML |
| Fonts | **2 families**, self-hosted woff2, latin subset: Urbanist variable 400–800 (~35 KB, **preload**), Figtree variable 400–600 (~30 KB). `font-display: swap` + metric-matched fallback (`size-adjust`) | Drop Martian Mono (§3 rules) |
| LCP element | H1 `headline`, **must be in the server-rendered HTML** (prerender the hero into `index.html`) | Currently client-rendered: the main Lighthouse risk |
| CLS | ≤ 0.05 (gate 0.1) | Sticky stage (no pin-spacer); locked "growth." width; fallback-font metrics |
| Long frames (4× CPU, phone) | ≤ 10 % over 50 ms | No filter/backdrop/shadow tweens; `will-change: transform` only on hero layers while the hero is active |
| Lighthouse mobile | Performance ≥ 85, accessibility ≥ 95 | |

**Video hero: none.** There is no Pique footage, and the product UI is the hero. A generated loop would add weight and teach nothing about the product.
**Phase-2 upsell (not in the preview):** a WebGL lime-thread particle field and a real 3D phone for the hero.

## 5. Pages

Only **Home** (`../client.json` → `/`). 8 sections, ~6.5 screens at 1440 including the hero runway. `navigation.json` is empty (no live site), so the nav uses in-page anchors.

### Home
| # | Section | Content (source) | Layout | Motion | Pattern reuse |
|---|---|---|---|---|---|
| 1 | Nav pill `nav-pill` | Leaf mark SVG + "Pique"; anchors How it works · Features · Who it's for · Plans · FAQ (brief headings); CTA **Join the waitlist**; "Coming soon" chip (`status`) | Floating glass pill; phone: logo + CTA, anchors in a sheet | Compacts on scroll (`hideOnScroll`) | KK `nav-pill`, re-skinned |
| 2 | Hero: The Green Thread `hero-thread` | H1 `headline`; `subhead` verbatim; 01 Engage / 02 Capture / 03 Convert with bodies (`how_it_works`); phone Reel → DM → Snapshot rows + "Create Flow" (`ui_mock`), **SAMPLE** tag; CTA | 1440: 5/7 split, glow blade top-right; 390: headline top, phone ~52svh, step dots, CTA in thumb zone | Moments 1 + 3 | KK `hero-eclipse` (scrub + `data-lit` like `data-sky`) |
| 3 | Problem → Solution `leak` | "The Problem" + 4 lines (`problem`); "The Solution" + sentence (`solution`) | 1440: numbered pains left, solution right after the wipe; 390: stacked | Moment 2 | Underneat `day-to-night` trigger; KK `manifesto` word fill |
| 4 | Your side `flow` | "Create Flow" (`ui_mock.cta`); "Faster setup than complex flow builders" (`why_it_wins[1]`, brand's own claim, **no numbers**); nodes named "Keyword triggers" → "Freebie / link delivery" → "Lead capture" (`features`); chips tagged `Example` | 1440: flow card + mini DM; 390: vertical stack | Moment 4 | new |
| 5 | Core Features `features` | 6 features (`features`) + 4 "Why It Wins" lines (`why_it_wins`) | 1440: 3×2 glass bento + ticked list; 390: 2-col grid | Moment 5 | new (Jitter pattern) |
| 6 | Who It's For `audience` | 4 audiences (`audience`); one example flow each, tagged `Example` | 1440: chips left, card right; 390: chip rail above card | Moment 6 | Underneat `hour-picks` |
| 7 | Plans + FAQ `plans-faq` | "Freemium entry · Paid creator plans · Team / agency upgrades" (`business_model`); "India-friendly pricing with global SaaS positioning" (`why_it_wins[3]`); prices `[needs client input: prices]`; FAQ questions (account safety, IG account types, setup, where leads go, data, cancel), answers `[needs client input]` | 1440: 3 plan cards (middle lime border) + accordion; 390: plan snap rail + accordion | Quiet reveals | KK `product-main` accordions |
| 8 | Waitlist finale + footer `waitlist` | `tagline`; "Coming soon"; email + **Join the waitlist** (posts nowhere); founding-creator card; footer: usepique.io, `[Legal pages — needs client input]`, `[Founder / company — needs client input]`, `[logo: SVG rebuild, client to confirm]` | Full-bleed glow, form centred; 390: thumb zone | Moment 7 | KK `footer` concept-preview note |
| — | Sticky pill (phone) | "Join the waitlist" | Bottom, safe-area | Moment 8 | KK/Underneat sticky bars |

**Cut on purpose:** testimonials, logo walls, counts, partner badges, a separate "How it works" block (it lives in the hero beats), cookie banner over the hero (audit H-6).

### Copy ledger (every visible line → source)
| Line | Source |
|---|---|
| Turn audience interest into growth. | `brand.json` `headline` |
| Pique helps creators turn comments, DMs, and engagement into leads, conversations, and customers. | `subhead` |
| Engage / Capture / Convert + bodies | `how_it_works` |
| Campaign Snapshot · Last 7 days · Comments Triggered 1,248 · DMs Sent 1,103 · Leads Captured 312 · Link Clicks 189 · Create Flow | `ui_mock` (always with a visible **SAMPLE** tag) |
| The Problem + 4 lines | `problem` |
| The Solution + sentence | `solution` |
| 6 feature names | `features` |
| 4 Why It Wins lines | `why_it_wins` |
| 4 audiences | `audience` |
| Freemium entry · Paid creator plans · Team / agency upgrades | `business_model` |
| Pique — creator conversations that convert. | `tagline` |
| Coming soon · usepique.io | `status`, `domain` |
| Join the waitlist | owner's CTA (`CLOUD-BRIEF.md`, audit H-4) |
| Headings The Problem / The Solution / How It Works / Core Features / Who It's For / Why It Wins / Business Model | `brief/pique-brief.png` |
| Example keyword, Reel caption, DM text, example flows, founding-creator card text | **Illustrative UI copy, not facts**: tagged `Sample` / `Example`; owner to confirm |

## 6. Facts and gaps

**Verified beyond `brand.json`:** none. Audit and research read manychat.com and competitors only; nothing from them belongs to Pique.

**The site must NOT say:**
- Any ManyChat claim, stat, testimonial, copy or channel ("1M+", partner badges, WhatsApp/TikTok/Messenger).
- Meta Business Partner / Tech Provider / "Meta approved" / "safe from bans".
- User or creator counts, results, ratings, reviews, press, "trusted by".
- Any price, free-tier limit, setup time ("in 5 minutes") or launch date.
- Integrations or lead-export destinations (CRM, Sheets, email tools).
- The Snapshot numbers as achievements: sample UI only, never in headings or body copy.

**Open client questions** (`source/missing.md` + audit "brief gaps"):
| Gap | Shown as |
|---|---|
| Pricing (plans, ₹/$ amounts, free-tier limits) | Plan shape + `[needs client input: prices]` |
| Launch date / waitlist mechanics / founding perk | "Coming soon" + form posting nowhere; card says "Founding creator" only |
| Channels beyond Instagram | Instagram only |
| Meta partner / account-safety status | FAQ question shown, answer `[needs client input]` |
| Testimonials, counts, results | None; founding-creators waitlist |
| Logo files | SVG rebuild, client to confirm |
| Product screenshots | HTML/SVG mocks, sample-labelled |
| Founder / company, legal, contact | `[needs client input]` |
| Lead export / integrations; basis for "faster setup" | `[needs client input]`; claim kept without numbers |

## 7. Tech

Vite with vanilla JS from `engine/starter/`. Sections in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`. No Shopify target: use a `Port:` comment naming the equivalent block (static HTML / Next.js component / Framer section) for `IMPLEMENTATION.md`. Phone UI, thread and leaf mark are inline SVG + HTML; no images or video. `data-lit` lives in `lib/lit.js` (same shape as KK's `lib/sky.js`).

**Targets:**
- Mobile Lighthouse: performance ≥ 85, accessibility ≥ 95.
- No horizontal overflow at 390 px; motion-parity gate passes (`node engine/tools/motion-parity.js pique home`).
- Safari, Chrome, Firefox; `backdrop-filter` falls back to solid `--haze`.
