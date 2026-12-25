# The AiPreneurs — Design Direction: **Three Lanes**

> Status: **approved** 2026-10-28 by Sarthak (owner gate round 2: concept B Three Lanes, marigold #FFB224, H1 "Find out where AI fits your brand.", lane checks confirmed, add-to-plan = yes, human node = Rohit). Was: draft, 2026-10-28 (revision 2, concept B after owner gate round 1; §3–4 motion rewritten for B). Every agent building this site reads this file first. It is locked once the owner approves it.
> Facts come only from `../source/`. Conversion plan: `../strategy/CONVERSION-PLAN.md` (cited as CP§). Copy: `COPY.md` (written by `dev-copywriter`; this file sets section intents, never words, except the owner-fixed H1). Research: `../research/ai-services-agency-references.md` (patterns cited as R#, reference cards as Ref#) and `/research/service-fit.md` (SF§).
> Owner instructions applied (Sarthak, 2026-10-28): one landing page · hero = free AI growth audit · 5 pillars · team credentials only · TAPS kit + ONE agency accent · Clash Display + Schibsted Grotesk · all imagery generated · phones first.
> **Owner gate round 1 (Sarthak, 2026-10-28, `BRIEF.md` Decisions):** concept = **B. Three Lanes** (owner overrode the A recommendation) · accent = **Marigold `#FFB224`** · H1 = **"Find out where AI fits your brand."**

**Changelog**
| Date | Change | By |
|---|---|---|
| 2026-10-28 | r1: concept A "Hand → Flow" draft, §1–2, §5–6 (commit 8f6f6b6); motion §3–4 (b236a58) | art director, motion director |
| 2026-10-28 | **r2: rewritten to concept B "Three Lanes"** per owner gate round 1. §1 concept + evidence + concepts table (B = owner pick), §2 tokens (marigold confirmed, lane tokens, strand/comb tokens retired), §5 section plan, §6 shot list. B's three risks (fake numbers, "automated scanner", SaaS-dashboard look) solved in §1.3. §3–4 marked **to be redone for B**. `COPY.md` rows 2, 4, 6, 9 and the FAQ need a copywriter pass (toggle labels and Comb wording are retired) | art director |
| 2026-10-28 | **r2 §3–4: motion plan rewritten for Three Lanes.** 13 laws (reading-pace light, words never numbers, node seated on the card, lanes never cross text), stepped (not scrubbed) review via NEW `stepScenes`, M1–M8 specs with phone translations, phone parity table, video V1/V2–V6 re-briefed, budget (JS ≤ 56 KB gz, hero media ≤ 20 KB, LCP = H1). Tokens `--t-travel`, `--t-dwell` added | motion director |

---

## 1. Concept

**Three Lanes.** The audit is drawn as what it is: **three things looked at, by people, on one call, turned into one plan.** The brand's own **»» mark** opens the page. From the feet of its three chevrons, three thin light lanes run down the screen: **Store · Ads · Workflows**. As the visitor scrolls, each lane is reviewed in turn: a soft light travels along it and stops at a few *named* places (things like checkout, ad creative, order follow-up), each changing state from *reviewing* to *found* to *in your plan*. Then the three lanes bend inward and meet at **one marigold node: the person on the call**. Only after that node does a single green line leave and write the **action-plan card**, with the CTA directly under it. Green is what gets looked at. Marigold is the human, and the button that books the human. The page's structure follows the lanes: every service chapter below is tagged with the lane it came from, so the breadth of five pillars reads as "three places we look, one place to start".

### 1.1 Why it fits this brand, from evidence

| Claim | Evidence (source file) |
|---|---|
| The offer already has three inputs, one meeting and one output | "The free 30-min call reviews their store, ads and workflows; they leave with an action plan" (`BRIEF.md` A4; `source/content/offer.md` BRIEF A7 block) |
| The mark already has three parts | "»» triple right-chevron (forward motion)" (`source/brand.json` identity.logo; `source/docs/parent-brand-taps.md` Logo). The lanes are drawn from the real polygons of `source/assets/web/brand/logo-3.svg`, never a redraw (geometry note in §1.4) |
| The hero line asks the audit's question | Owner-fixed H1 "Find out where AI fits your brand." (`BRIEF.md` Decisions, hero, 2026-10-28). *Where* = which lane; *fits* = what lands in the plan. The concept is the answer drawn out |
| The top objection is "does it fit us?", answered by showing what gets looked at, not by promising results | "Will AI really work for our business?" (`source/content/audience.md` B3). Honest line "you leave with a plan, even if the answer is 'not yet'" (SF§3; COPY.md C19, needs confirmation) |
| A person must be visible in the loop | "always show the human-in-the-loop step" (`source/content/voice.md`, from SF§3). The marigold node is the only route from the lanes to the plan |
| The owner's verb stays on the page | "take manual work off your team", never "manpower reduction" (`BRIEF.md` Decisions; CP§10). It lives on the Workflows lane and in the human-node band (§5 row 9) |
| Every service belongs to a lane | `offer.md` pillar one-liners: Build = "stores and sites" → **Store**; Grow ("paid, owned and AI-search growth") + Create ("content and video ads") → **Ads**; Automate ("orders, support and reporting") + Converse ("WhatsApp, chat and phone") → **Workflows**. *This mapping is a design grouping, not an owner claim; it is shown as a small tag, never as a promise of what the call covers* |
| Imagery is honest | BRIEF E3 = `generate`; `intake/photos/` is empty. The lanes, nodes and plan card are code (SVG + real logo + kit gradients); generated stills only for chapter visuals (§6). Faces are never generated |

### 1.2 The three concepts (owner picked B)

| | A. Hand → Flow | **B. Three Lanes** (owner pick) | C. Control Room |
|---|---|---|---|
| Premise | Manual vs flowing work: tangled strands combed through »» into one line | The audit as three lanes (Store / Ads / Workflows) leaving the »» chevrons, reviewed one by one, converging through a human node into the plan card | The agency as an operations console: terminal type, logs, status lights |
| Evidence | Owner's motive + copy rule (`story.md`, BRIEF Decisions); A4; »»; gradient 02; voice rule | A4 (three inputs → one plan); »» = three; H1 "where AI fits"; voice rule (human node); R12 technical visuals | Tone "technical" (D3); R12 consoles |
| Signature hero moment | Scroll combs strands through »» into one glow line | Scroll reviews three lanes, they meet at the marigold person node, one line writes the plan card | Boot sequence, logs type out |
| Path to CTA | Plan card + CTA | Plan card + CTA, directly under the node that means "a person on a call" | CTA as a "connect" key |
| Palette | Black + kit gradients, mint, marigold human/CTA | Same kit; marigold = the human node + CTA | Graphite, terminal mint, amber |
| Risk | Tangle can read as mess | Fake numbers; reads as an automated scanner; SaaS dashboard look | Implies capabilities and numbers we don't have |
| Verdict | **Not picked.** Recommended in r1; owner chose B on 2026-10-28. Its marigold-human rule, kinetic verbs, sealed slots, gate and sticky ask carry over | **Picked by the owner, 2026-10-28.** It is the most literal picture of the offer and of the fixed H1. Its risks are designed out in §1.3 | **Rejected:** trend-driven; impossible to fill honestly without invented logs or metrics |

### 1.3 B's risks, solved in the design (rules for every agent)

| Risk | Rule | Builder test |
|---|---|---|
| **(a) Fake metrics** | Lanes and the plan card carry **words only**: the lane name, named checks, and one of three states, **reviewing · found · in your plan**. No %, no progress bars, no scores, no counts ("3 issues"), no timers, no charts, no gauges, not even as placeholders. State is shown by a glyph (hollow ring → mint dot → small solid »» tick), never by fill length. Chapter numbers "01–05" are the only numerals in any visual, and they are labels | grep the built HTML/SVG for `%`, digits inside `.lane`, `.plan-card`, `.check`: none except chapter labels |
| **(b) "It's an automated scanner"** | The light on a lane is a **person's attention**, not a machine sweep: it moves at reading pace, stops at each check and waits, never races or loops. The lanes **cannot** reach the plan card except through the **marigold human node**, labelled with the call (copy intent: "the 30-min call, with us"). Once the team photos exist (S2), the node carries the monogram/photo of who joins the call. The plan card is titled as something you *leave the call with*. FAQ adds the question "Is the audit automated?" (answer intent: no, it's a call with people) | At every frame of M1 where the plan card is visible, the human node is visible above it; no copy uses "scan", "scanner", "analysing your store" or "AI audit in seconds" |
| **(c) SaaS-dashboard look** | No panels, cards-in-a-grid, sidebars, tables, toggled tabs or "app window" chrome in the hero. Lanes are **hairlines of light on the kit black → gradient 02 field**, not UI bars. Checks are small text labels set beside the line in Schibsted, not pills in a toolbar. One glass surface only: the plan card (and the nav/sticky bar). Pace is calm (§3 laws). Origin is the real »» geometry, so the image reads as *brand*, not software | Screenshot at 390 px: no rectangle in the hero other than the CTA, the header pill and (after scroll) the plan card |

### 1.4 Logo geometry (the origin of the lanes)

`logo-3.svg` (viewBox 303.64 × 296.93) has three polygons. All three **tips** sit at y ≈ 103.3 (x 146.1 / 224.9 / 303.6), so lanes cannot leave from the tips without overlapping. The three **feet** sit apart: chevron 1 foot x ≈ 21–71 at y 296.9, chevron 2 x ≈ 100–150 at y 296.9, chevron 3 x ≈ 192–260 at y **216.6** (the third chevron is shorter). **Lanes leave from the feet**: Store from foot 1, Ads from foot 2, Workflows from the shorter foot 3 (it starts higher, which reads as "already moving": the lane where manual work comes off your team). The icon is inlined from the file; its polygons are never edited.

### 1.5 Where the "ahead of the market" feel comes from

| R# | Pattern | Here |
|---|---|---|
| R1 | Agent loop with an approval gate (Ref1 Heron) | The marigold human node in M1 and the approval band (§5 row 9) |
| R2 | Dark canvas + one luminous field | Kit black → gradient 02; SVG lanes instead of WebGL (Indian 4G) |
| R3 | Numbered chapters (Ref5, Ref7) | Pillars 01–05, each tagged with its lane |
| R4 | Jobs named like products (Ref5) | Named checks on the lanes and "also" job tags in chapters |
| R6 | Tap to make it act (tap on phones) | Optional "add to your plan" on chapter checks (owner decision, §5 row 6) |
| R8 | Motion toggle | Footer "Motion off" switch; honours `prefers-reduced-motion` |
| R10 | One accent on near-black | Marigold is the only non-kit colour |
| R11 | Process strip (Ref2, Ref4) | How it works on the plan line: Message → Call (human node) → Plan |
| Avoided | R9 preloaders, R13 logo/stat walls, R16 desktop-only, Ref1's illustrative numbers, generic scan-bar dashboards | §1.3 |

Library technique sources (method only): `library/references/motionsites/techniques.md` #1 + #2 (locked-camera loop, rAF seam, desktop chapter loops), #3 (liquid glass: nav pill, sticky bar, plan card only), #6 (giant wordmark: chapter verbs, footer); `library/references/recent-design` Shopify Editions Spring '26 (dark + green field reads "tech, premium"); `library/references/motion-dev` verdict (GSAP + ScrollTrigger, CSS scroll-driven for simple reveals). `library/references/v0` is empty.

### 1.6 How the concept serves the primary action

- **The offer is readable before any motion.** At 390 × 844 the first screen is header → eyebrow → H1 → sub → full-width marigold **Book a free call** → micro-line → credential line, all server-rendered (CP§7). The »» icon and the first centimetre of the three labelled lanes sit **under** the text block in the bottom ≈ 16 % of the screen, so the three audit inputs are on screen before the first scroll too.
- **The moment ends at the ask.** Lanes → human node → plan card → CTA. The node that means "a person on a call" sits right above the button that books that call.
- **One marigold object per screen.** In a green-and-black world the CTA (and the node it leads to) are the only warm colour, so the eye finds the ask on every screen.

---

## 2. Tokens

**Agency accent: Marigold `#FFB224` (owner-approved 2026-10-28).**
1. **Sibling, not twin.** The school owns green and mint; marigold sits opposite green on the wheel, so the agency is TAPS family (same mark, same gradients) but its own business (R10).
2. **It has one meaning: the human.** Marigold marks the person on the call (the human node in M1, the approval node, the team node) and every primary CTA, which books that person. It never marks a lane, a check, a state or decoration.
3. **Distinct from the award set.** Heron `#F15534`, Fourmula `#FF6B02`, Oryzo `#FF8539` are red-oranges; marigold is a warmer yellow-orange.
4. **India + global.** A familiar Indian colour that still reads as a modern signal colour abroad.
5. **Contrast.** `#FFB224` on `#0A0B0A` = 10.9:1; `#0A0B0A` label on a marigold button = 10.9:1. It fails on white (1.8:1), so **marigold is never text on light surfaces**. On Paper the CTA stays a marigold fill with near-black text and a 1 px ink border.

```css
:root {
  /* ── Palette ─────────────────────────────────────────────── */
  /* TAPS kit (source/brand.json identity.colours; parent-brand-taps.md) */
  --taps-green:  #007049;  /* logo on light, Paper headings (6.15:1 on white). 3.2:1 on black: never body text on dark */
  --taps-mint:   #B7E2C7;  /* lane labels, eyebrows, display accents on dark (13.8:1) */
  --taps-black:  #000000;
  --taps-white:  #FFFFFF;
  --glow:        #67DF9F;  /* sampled peak of brand-gradient-bg-02/03: lit lanes, plan line, glow. Lines and large type only */
  /* Agency accent (owner-approved 2026-10-28) */
  --marigold:    #FFB224;  /* the human node + every primary CTA. Never text on light, never on a lane */
  /* Neutrals (derived, not brand colours) */
  --night:       #0A0B0A;  /* page base: kit black lifted 4 % so glows don't band */
  --night-2:     #0F1713;  /* raised surface: black tinted toward #007049 */
  --mute-dark:   #9AA39D;  /* secondary text on night (7.6:1) */

  /* Lanes (concept B) — states are colour + glyph, never length or number */
  --lane-idle:      rgb(255 255 255 / .24); /* lane not yet reviewed: kit white at 24 % (hairline only) */
  --lane-reviewing: var(--taps-mint);       /* the travelling attention light + the check being read */
  --lane-found:     var(--glow);            /* a check that matters; mint dot glyph */
  --lane-plan:      var(--glow);            /* "in your plan": solid »» tick glyph + 18 % glow under-stroke */
  --lane-w:         1.5px;                  /* hairline; glow under-stroke = 6px at 18 % */

  /* Starter surface map (preview/src/styles/tokens.css): dark scheme = default */
  --bg: var(--night);
  --ink: #F4F6F3;
  --metal: var(--taps-mint);     /* signature accent for display type and rules */
  --haze: var(--night-2);
  --accent-line: var(--glow);    /* plan line, chapter rules, needs-input tags */
  --focus: var(--marigold);
  --cta: var(--marigold);        /* primary CTA fill */
  --cta-ink: var(--night);       /* primary CTA label (10.9:1) */
  --human: var(--marigold);      /* human node, approval node, team node */

  /* ── Type ────────────────────────────────────────────────── */
  /* Brand kit ships these (BRIEF E2): self-host woff2 from intake/brand/fonts, preload the two used above the fold */
  --display: "Clash Display", "Schibsted Grotesk", system-ui, sans-serif; /* Medium 500 + Semibold 600 */
  --body:    "Schibsted Grotesk", system-ui, sans-serif;                  /* 400 / 500 / 700, latin + latin-ext */
  --label:   var(--body);  /* lane labels, check names, states, chapter labels: Schibsted 500, uppercase, tabular-nums (Geist Mono dropped: 2-family budget) */

  /* ── Motion (confirmed for B by dev-motion-director, §3.2) ─ */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --ease-converge: cubic-bezier(.7, 0, .2, 1);  /* lanes bend in slowly, then meet decisively at the human node */
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;
  --t-travel: 700ms;  /* the attention light, check to check (reading pace) */
  --t-dwell: 500ms;   /* the light rests on a check: reviewing → found */

  --radius-card: 14px;   /* the plan card and glass bars only */
}

/* Paper scheme: Team + FAQ sections only (rhythm break; kit rule "green logo on white") */
[data-scheme="paper"] {
  --bg: var(--taps-white);
  --ink: #0A0B0A;
  --metal: var(--taps-green);
  --haze: #F1F5F2;
  --accent-line: var(--taps-green);
  --lane-idle: rgb(10 11 10 / .22);
  /* --cta stays a marigold fill + --cta-ink; add border: 1px solid var(--ink) */
}
```

Retired from r1: `--strand`, `--ease-comb`, `--mono` (Geist Mono).

**Contrast checks (computed 2026-10-28):**
| Pair | Ratio | Rule |
|---|---|---|
| Ink `#F4F6F3` on night | ≈ 18:1 | |
| Mint on night (lane labels, checks) | 13.8:1 | |
| Glow `#67DF9F` on night | ≈ 11:1 | |
| Marigold CTA label | 10.9:1 | |
| White on `#007049` / `#007049` on white | 6.15:1 | |
| `#007049` on night | 3.2:1 | Display size or lines only, never body text |
| `--lane-idle` (white 24 %) on night | decorative line, not text | Check labels on an idle lane use `--mute-dark` (7.6:1), never the idle colour |

**Fonts.** Both ship in the kit, no Google Fonts URL.
- Files: `intake/brand/fonts/clash-display-medium.woff2`, `clash-display-semibold.woff2`, `schibsted-grotesk-latin.woff2`, `schibsted-grotesk-latin-ext.woff2` → `preview/public/fonts/`, `@font-face` + `font-display: swap`, preload Clash Semibold + Schibsted latin.
- Clash Display is a Fontshare face (ITF Free Font Licence): confirm in the launch checklist.

**Type roles:**
| Role | Setting |
|---|---|
| H1 | Clash Semibold, tight (-0.02em). "Find out where AI fits your brand." = 7 words, 3 lines at 390 px |
| Chapter verbs (AUTOMATE … CREATE) | Clash Medium, 18–24 vw, uppercase, mint outline → solid |
| Body | Schibsted 400, 16–18 px |
| Eyebrows | Schibsted 500, uppercase, +0.12em, mint |
| Lane labels (STORE · ADS · WORKFLOWS) | Schibsted 500, uppercase, +0.14em, 12–13 px, mint |
| Named checks | Schibsted 400, 14 px, sentence case, beside the lane (never in a pill) |
| States (reviewing · found · in your plan) | Schibsted 500, 11–12 px, lowercase, with the glyph |

**Logo:** real files only, never redrawn (`source/assets/web/brand/`).
| Use | File | Source |
|---|---|---|
| Header + footer on dark | `logo-11.svg` (horizontal white) or `logo-10.svg` (mint) | `logo-primary-horizontal-white/mint.svg` |
| Paper sections | `logo-8.svg` (horizontal green) | `logo-primary-horizontal-green.svg` |
| Lane origin (M1), final band, favicon, "in your plan" tick | `logo-3.svg` / `logo-5.svg` (icon, green / white), inline | `logo-icon-*.svg` |
| **Never** | `logo-12…17` (secondary lockups carry "School") | `logo-secondary-lockup-*.svg` |

---

## 3. Motion principles

Written by `dev-motion-director`, 2026-10-28 (r2, concept B, draft). Replaces the r1 Hand → Flow plan (`b236a58`). Phone first: every moment is specified at 390 × 844, then expanded (`library/motion/MOBILE-PARITY.md`, engine copy; this site's `library/motion/` predates it, so the builder reads the engine file and runs `engine/tools/motion-parity.js` from the engine).

### 3.1 Laws (in priority order)

| # | Law | Test the builder runs |
|---|---|---|
| 1 | **The ask comes first.** Eyebrow, H1, sub, CTA, micro-line, credential line, the inline »» and the idle lane tops are in `index.html` and complete at first paint. No preloader, no intro timeline, nothing animates *in* above the fold. | Slow 4G with JS blocked: the hero reads, the CTA is a working `<a href>` to WhatsApp, the »» and lane tops show |
| 2 | **One marigold CTA on screen at every frame at 390 px.** Hero CTA → sticky ask (M8) → inline CTAs, with no gap and never two (§3.5). The page never holds before the hero CTA has left the screen. | Scrub 0 → 100 % at 390 × 844 in 5 % steps: each frame shows exactly one "Book a free call" with its micro-line |
| 3 | **One hero moment: The Three Lanes (M1).** Everything else is a quiet reveal, a one-shot in-view scene, or answers a tap. | Scrubbed timelines in the repo: M1 drop + converge, M4 verbs, M7 return. Nothing else uses `scrub` |
| 4 | **Attention, not a scanner (§1.3 b).** The light on a lane moves at **reading pace**: at most one lane length per 1.6 s, it **stops at every check** (`--t-dwell`), and it never loops, races or repeats. If the visitor scrolls faster than the light, the unfinished lane **resolves in place** (light fades out, states settle over `--t-fast`); the light is never sped up. | Flick through §4 in 1 s: no frame shows the light moving faster than the token speed |
| 5 | **Words, never numbers (§1.3 a).** States change by glyph + colour (hollow ring → mint dot → solid »» tick) and a lowercase word (reviewing · found · in your plan). No fill length, no counters, no %, no timers, no ticking, no typewriter digits. | `grep` the built `.lane`, `.check`, `.plan-card` markup and SVG for `%` and `[0-9]`: zero. The node label ("30-min call", an offer fact) lives on `.human-node`, a **sibling** of `.plan-card`, never inside it |
| 6 | **The human comes before the plan.** The plan card never exists on screen without the marigold human node, and the node is **seated on the card's top edge** (half over the border), so they enter, hold and leave the screen as one unit. | Any frame showing any pixel of `.plan-card` also shows `.human-node` |
| 7 | **Lanes never cross the text.** No lane, light, label or glow overlaps the H1, sub, CTA, micro-line or credential line at any frame; lanes live in their own box under the hero text, never behind it. | Overlay test at 360 × 640, 390 × 844, 1440 × 900 |
| 8 | **Calm, then decisive.** Review = slow light on `--ease-inout`. Converge = one decisive bend on `--ease-converge`. Nothing bounces, overshoots, pulses repeatedly, flickers or loops faster than 6 s. | No `back`, `elastic`, `bounce`, `steps()` or `repeat: -1` under 6 s in the repo |
| 9 | **Phones: vertical only, never taller than the screen.** The hold is CSS `position: sticky; top: 0; height: 100svh` (no GSAP pin, no pin-spacer, `ScrollTrigger.config({ ignoreMobileResize: true })`). No sideways scroll-jacking below 768 px; rails are CSS scroll-snap. No hover-only content anywhere. | No `pin: true`; no `vw`-driven x timelines under `(max-width: 767px)` |
| 10 | **Compositor only.** `transform`, `opacity`, `clip-path`, `stroke-dashoffset`. One exception: the converge bend rewrites `d` on **3 lead paths** only. No SVG `filter`, no animated `backdrop-filter`, no `box-shadow` tweens; glow = a second 6 px stroke at 18 %. | 4× CPU throttle: ≤ 6 ms scripting per scroll frame inside M1 |
| 11 | **Two off-switches, one end state.** `prefers-reduced-motion: reduce` **or** footer "Motion off" (`html[data-motion="off"]`, `localStorage`, reload) → every moment renders its **finished frame** in normal flow: no hold, no light, no video. | Toggle both: §4 shows found checks, the human node, the plan card, the CTA; nothing at opacity 0 |
| 12 | **Lite mode.** `saveData` or `effectiveType` in `slow-2g / 2g / 3g` → no video, no Lenis, stills only. SVG motion stays (0 bytes). | Save-Data: zero `.mp4/.webm` requests |
| 13 | **Load order.** HTML (H1 + inline lanes SVG) → 2 preloaded fonts → paint → `import('./motion-boot.js')` on `requestIdleCallback` (timeout 1500 ms) → GSAP + ScrollTrigger → moments mount. If the visitor has already scrolled into M1 when motion boots, already-passed steps render resolved (no catch-up animation). | LCP element = H1; the GSAP request starts after FCP |

### 3.2 Tokens and timings (confirmed for B; add `--t-travel`, `--t-dwell` to §2)

| Token | Value | Used by |
|---|---|---|
| `--ease-out` / GSAP `expo.out` | `cubic-bezier(.16,1,.3,1)` | reveals, card rise, sticky ask, row write |
| `--ease-inout` / GSAP `power3.inOut` | `cubic-bezier(.65,0,.35,1)` | attention light travel, node pass-through |
| `--ease-converge` | `cubic-bezier(.7,0,.2,1)` (inline bezier in `lanes.js`, no CustomEase) | M1 bend, M7 return |
| `--t-fast` 240 ms | state settle, press feedback, sticky slide, resolve-in-place | M1, M3, M5, M8 |
| `--t-base` 600 ms | reveals, node ring draw, plan-line segment | all |
| `--t-slow` 1100 ms | plan card rise, verb lock fill | M1 end, M4 |
| **`--t-travel` 700 ms** | the light from one check to the next | M1, M3 |
| **`--t-dwell` 500 ms** | the light rests on a check: *reviewing* on arrival → *found* at the end | M1, M3 |
| Ambient breath | 9 s `sine.inOut`, CSS `@keyframes`, paused off-screen | gradient 02 field (phones), M6 edge light (6 s) |
| Scrub smoothing | `scrub: 0.6` phones, `0.8` desktop (Lenis) | M1 drop/converge, M4, M7 |
| Reveal stagger | 90 ms (`data-reveal-group`) | lists, rows, tags |

### 3.3 Stack

| Layer | Tool | Here |
|---|---|---|
| Scroll timelines | GSAP 3.13 + ScrollTrigger (`lib/motion.js`) | M1 drop, converge, steps; M4; M7 |
| One-shot in-view scenes | `playInView` (engine starter; copy into this site's `lib/motion.js`) | M3 chapter checks, M5 idle cue, phone stand-in for loops |
| Line drawing | `pathLength="1"` + `stroke-dashoffset` | lanes, plan line, node ring, M7. No DrawSVG, no MorphSVG |
| Simple scroll-linked | CSS `animation-timeline: view()` inside `@supports` | M2 Plan Line segments (0 KB JS) |
| Reveals | `initReveals()` + `[data-reveal]` | quiet reveals |
| Smooth scroll | `initLenis()`, desktop only, dynamic import | — |
| Not used | Flip (**remove the import** from this site's `motion.js`), SplitText, Motion, View Transitions (single page), canvas, WebGL | — |

### 3.4 Helpers

| Helper | Status | Used for |
|---|---|---|
| `initReveals`, `wordRise`, `scrub`, `hideOnScroll`, `preloadNear`, `settle`, `mm` | existing | per moment in §4 |
| `playInView(el, build, { threshold, replay, tapToReplay })` | existing in the **engine** starter, missing from this site's copy: port it | M3, M5, phone loop stand-ins |
| `breatheType`, `lightSweep`, `swirlWipe`, `flipReflow`, `crossfade`, `meterFill`, `rail.js` | existing, **not used** (`meterFill` is banned here: it is a fill length) | — |
| **NEW HELPER** `stepScenes(trigger, scenes, { start = 'top top', end = 'bottom bottom', resolve = 0.24 } = {}) → () => void` | generic: goes to the engine starter after this site | `scenes = [{ from: 0, to: .22, build: () => Timeline, onResolve? }]`. Scroll progress picks the active band; entering a band **plays** its time-based timeline (it is never scrubbed, so pace stays fixed). Entering a later band while an earlier one is unfinished calls `onResolve` (hide the light) and tweens that timeline to `progress 1` over `resolve` s. States are monotonic: scrolling back never un-reviews. Reduced motion: every scene `progress(1)`, returns a no-op cleanup |
| **NEW HELPER** `drawStroke(paths, { scrub = false, trigger, start, end, from = 1, duration = 1.1, ease = 'expo.out' } = {}) → Tween \| null` | generic (carried from r1, still unbuilt) | `pathLength=1`, dasharray 1, offset `from → 0`, once or scrubbed. `from` lets the drop continue from the poster's pre-drawn length. Reduced motion: offset 0 |
| **NEW HELPER** `settleLetters(el, { jitter = 0.1, rotate = 3, from = 'y', start = 'top 85%', end = 'top 45%', scrub = 0.6, onLock } = {}) → Tween \| null` | generic (carried, jitter calmed) | M4 verbs |
| **NEW HELPER** `loopVideo(video, { seam = 0.55, fade = 0.5, rootMargin = '800px 0px', minDesktop = true } = {}) → () => void` | generic (carried) | V1, V2–V6: poster until `load` + idle, skips on reduced motion / Motion off / lite / < 1024 px, plays in view only, rAF fade seam |
| **CHANGE** `prefersReduced()` also true when `html[data-motion="off"]`; add `setMotion(on)` | generic | footer switch |
| `lib/lanes.js` (site-only, §7): `buildLanes(svg, { feet, checks, layout: 'down' \| 'right' })`, `lightAlong(lane, dot, { stops }) → Timeline`, `bendLanes(paths, t)` | site-only | Lane paths start at the real `logo-3.svg` feet (§1.4). `lightAlong` precomputes 64 points per lane at mount and moves the dot by `transform` (no per-frame `getPointAtLength`); it stops at each check for `--t-dwell` and toggles `.is-reviewing` → `.is-found`. `bendLanes` lerps the cubic control points of the 3 lead paths toward the node (`t` 0 → 1). Same markup = reduced-motion end state |

### 3.5 CTA hand-over map (390 px)

```
scroll ─▶ hero (CTA in view) │ drop (hero CTA leaves) │ hold 120svh │ §4 CTA │ how · chapters · work │ team CTA │ node · FAQ │ final band │ footer
CTA:      hero button        │ sticky ask ▲            │ sticky ask  │ inline  │ sticky ask            │ inline   │ sticky ask │ band button│ footer link
sticky:   hidden             │ shown                   │ shown       │ hidden  │ shown                 │ hidden   │ shown      │ hidden     │ hidden
```
M8 hides whenever any `[data-cta-primary]` inline button is ≥ 50 % in view (one per screen, CP§5). Header: `hideOnScroll` on phones only; on ≥ 768 px the pill never hides, so desktop always shows its CTA.

---

## 4. Signature moments

### 4.1 Moments table

| # | Page · where | Moment | Funnel job | Technique | Cost (JS gz · media · LCP risk) |
|---|---|---|---|---|---|
| **M1** | Home · hero → §4 `#audit` | **The Three Lanes** (the one hero moment) | attention → interest → objection ("does AI fit us?", "is this a bot?") → action | CSS-sticky stage; NEW `drawStroke` (drop, scrubbed); NEW `stepScenes` + `lanes.js lightAlong` (review, time-based); `scrub` + `bendLanes` (converge); one-shot card write; `wordRise` | ≈ 4.5 KB · inline SVG ≤ 5 KB + gradient 02 15 KB lazy · **none** (LCP = H1) |
| M2 | Home · every section after M1 | **The Plan Line** | orientation | CSS `view()` segments + `initReveals` nodes (`lib/plan-line.js`) | ≈ 0.6 KB · 0 · none |
| M3 | Home · §6 chapters 01–05 | **Lane tags + checks** | interest (+ action if decision 2) | `playInView` + `lightAlong` on a short lane per chapter; optional tap "add to your plan" (`aria-pressed`) | ≈ 0.9 KB · 5 stills ≤ 55 KB each, lazy · none |
| M4 | Home · §6 chapter heads | **Kinetic verbs** | attention inside the long section | NEW `settleLetters` + `.is-locked` outline → solid | ≈ 0.7 KB · Clash Medium 16.7 KB (not preloaded) · none |
| M5 | Home · §9 band | **The Human Node** | objection: "will this replace my people?" | `<button aria-pressed>` + NEW `drawStroke` + CSS ring fill | ≈ 0.4 KB · 0 · none |
| M6 | Home · §7 work | **Sealed slots** | proof, honestly | CSS `@property --a` conic edge light, IO-gated; phone snap rail + dots | ≈ 0.3 KB (dots) · 0 · none |
| M7 | Home · §11 final band | **The Return** | action | `scrub` (unpinned, ≈ 1 viewport) + NEW `drawStroke` upward into the inline »» feet | ≈ 0.5 KB · gradient 02 (cached) · none |
| M8 | Home · phones < 768 px | **Sticky ask** | action | IntersectionObserver on `[data-cta-primary]`, final band, footer; CSS `transform` slide | ≈ 0.4 KB · 0 · none (fixed, no CLS) |

### 4.2 M1 — The Three Lanes (hero moment)

**What the visitor sees (390 px).** First screen: the offer text, then, in the bottom ≈ 16 %, the real »» (72 px) with three hairlines already leaving its feet, labelled STORE · ADS · WORKFLOWS. Scrolling, the text leaves normally while the lanes draw downward and fan into three calm columns, each with two named checks as hollow rings. The stage settles (the hero CTA is long gone; the sticky ask is up). A small mint light walks down **Store**, stops on *checkout* (*reviewing* … *found*), walks on, stops on *product pages*, and leaves. Then **Ads**, then **Workflows**. The three lanes bend inward and meet at a **marigold ring: the 30-min call, with us**. The camera lifts: the lanes rise out of frame, the ring settles onto the top edge of a glass **action-plan card** rising from below, and one glow line leaves the ring and runs down the card's left edge as its three rows write in: Store · Ads · Workflows, each *in your plan*. The black field warms into gradient 02. The stage releases; the card and ring scroll up together and the honest "not yet" line and the CTA follow directly under the card.

**Structure.** `.lanes-run` = hero text block (normal flow) + `.lanes-stage` (`position: sticky; top: 0; height: 100svh`, in flow directly under the credential line) + hold spacer (`120svh` phones, `160vh` desktop). The stage holds an inline SVG (icon + 3 lane paths + 3 glow under-strokes + 6 check rings + light dot) and **HTML** labels/states/card positioned over it (real text, translatable, readable; SVG is `aria-hidden`). An `<ol>` of lanes → checks → plan rows is the accessible source of truth. Check names come from `COPY.md` (owner-confirmed list, **max 2 per lane in M1**; chapters carry the rest).

**Phone stage frame (390 × 844, stuck):** y 0–56 clear for the header when it returns · »» 48 px at y 16–64 (scaled `.67` from the hero's 72 px during the drop) · lane labels y 88 · lanes y 64 → 600, columns at x 81 / 195 / 309 (content box 342 px, 114 px per column) · check rings at y 250 and 430, labels centred under each ring, max 104 px, 2 lines allowed, the lane stroke masked behind the label · section H2 (the audience's question, COPY.md) as a caption at y 640–740 · y 780–844 reserved for the sticky ask (nothing important lives there).

**Scroll map** (`p` = progress through the hold; drop is before the hold):

| Phase | Range | Trigger · timing | Lanes / light | Node · card · field |
|---|---|---|---|---|
| 0 Poster | first paint | HTML | icon + lane tops pre-drawn (offset .8), labels visible, rings idle (`--mute-dark` labels) | — · — · `--night` |
| 1 Drop | stage top `bottom` → `top` (≈ 0.84 svh of normal scroll, **no hold**) | NEW `drawStroke({ scrub: .6, from: .8 })`, Workflows leads (from the short foot), Store +.08, Ads +.16; icon `scale 1 → .67` | lanes draw to full length and fan into columns; rings fade in as the stroke passes them | — |
| 2 Review A · Store | `p` 0 → .22 | `stepScenes` band; `lightAlong`: `--t-travel` to ring 1, `--t-dwell`, travel, dwell, exit 400 ms, fade `--t-fast` (≈ 3.0 s) | active lane stroke idle → mint (dashoffset follows the light); other lanes at 60 %; ring hollow → *reviewing* (mint ring + word) → *found* (mint dot); the word stays only on the active check | — |
| 3 Review B · Ads | .22 → .44 | same | same | — |
| 4 Review C · Workflows | .44 → .62 | same | same | — |
| 5 Converge + lift | .62 → .86 | `scrub` + `bendLanes(0 → 1)` on `--ease-converge`; lane group `y 0 → −46svh` | lower lanes bend inward to one point at x 195; labels fade to 0 by .78; glow under-strokes 0 → .18 | marigold ring draws (`drawStroke`, `--t-base` mapped to .70 → .80) and fills at .80; node label fades in; card rises `y 40svh → 0` from .74; gradient 02 layer opacity 0 → 1 |
| 6 Plan | enters .86 (one-shot, time-based) | 1.1 s total | glow line node → card left edge (`--t-base`) | rows write top → bottom, 90 ms stagger, each with the solid »» tick + *in your plan* (`--ease-out`); card body `[needs client input: sample action plan]` stays readable |
| Release | after the hold | normal scroll | — | card + seated node scroll as one; "not yet" line `wordRise`; inline CTA (`data-cta-primary`, `section: "audit"`) in normal flow; M8 hides |

**Phone payoff frame (end of the hold):** node at y ≈ 300 seated on a full-width card y 300–744; card bottom 100 px above the screen bottom; the inline CTA arrives within the next 120 px of scroll.

- **Funnel job.** Shows *what* the call looks at (three named areas), *who* does it (the marigold person), and *what you leave with* (one plan), with no numbers; ends at the ask.
- **Technique, and why.** CSS sticky (one code path for phone and desktop, no pin-spacer jank on iOS). **Stepped, not scrubbed, review**: a scrubbed light would race under a fast thumb and read as a machine (§1.3 b); `stepScenes` keeps the pace fixed and resolves in place instead. Scrub only where geometry should follow the hand (drop, converge). GSAP because the converge is a multi-part timeline with a `d` rewrite; CSS timelines cannot drive it.
- **CTA safety.** Hero CTA is never under the stage (stage sits below it in flow, `pointer-events: none` on the SVG). The hold starts only when the stage reaches the top, ≈ 0.84 svh after load, long after the hero CTA (y ≈ 470–522) has left; from that frame on the sticky ask is visible. Price: "Price on request" is in §6, not in M1, and is never covered by anything. Short phones (height < 700 px): the stage starts below the credential line off-screen; nothing overlaps.
- **Desktop 1440.** Same beats, rotated: in the hero the »» sits in the right 7/12; during the drop the icon group translates to the left edge (`x`, scrubbed) and the lanes leave the feet, turn and run **left → right** across the stage, checks above/below each line (room for labels on one line). Converge bends into the node at x ≈ 62 %; the card sits in the right third with the node on its top edge; no lift needed. Hold `160vh`, Lenis on, header pill CTA always visible.
- **Reduced motion / Motion off.** No sticky, no hold spacer, no `stepScenes`. Hero shows the poster. §4 renders the **end state** in normal flow: H2, the three lanes full length with both checks *found*, bent into the seated node, the card with all rows *in your plan*, gradient 02 static, "not yet" line, CTA. Page height drops by the hold.
- **Lite mode.** Identical to full (SVG only); gradient 02 still loads lazily (15 KB).
- **Anchor jumps.** `#audit` (header "Audit") lands at the stage start; `stepScenes` resolves any passed bands in place, never replays them fast.
- **Cost.** `lanes.js` + section + `stepScenes` ≈ 4.5 KB gz. Inline SVG ≤ 5 KB (3 lanes, 3 glow strokes, 6 rings, 1 dot, the icon's 3 polygons ≈ 1.2 KB). Gradient 02 15 KB, `loading="lazy"`, preloaded 800 px ahead. CPU: ≤ 3 `d` writes + 2 transforms per frame. LCP risk: none.

### 4.3 M2 — The Plan Line

- **Where / sees.** The glow line that left the node becomes the page spine: phones the left gutter (x = 12 px), desktop the content edge (centre in How it works). It fills as each section passes; a small node at each heading lights on arrival. How it works: the three step nodes light in order and step 2 (the call) is the marigold one. On Paper it turns `--taps-green` via `--accent-line`.
- **Funnel job.** Orientation: every section hangs off "the line that starts with your call".
- **Trigger and timing.** `.plan-seg { scaleY 0 → 1 }` with `animation-timeline: view(); animation-range: entry 0% cover 55%`; nodes `[data-reveal]` scale `.6 → 1`, `--t-base`, `--ease-out`, `data-reveal-group="90"`.
- **Technique.** CSS scroll-driven (0 KB JS) + `initReveals` (existing); `lib/plan-line.js` writes markup only.
- **CTA safety.** Gutter is outside the 24 px content padding; never overlaps a button; no overflow.
- **Phone translation.** Same moment, same technique (it is phone-native): gutter rule, nodes light on view. Payoff: the lit marigold step-2 node. Cost 0 KB extra.
- **Reduced motion / no support.** Full-length line, all nodes lit.
- **Cost.** ≈ 0.6 KB · 0 · none.

### 4.4 M3 — Lane tags + checks (chapters 01–05)

- **Where / sees.** Each chapter opens with its lane tag (STORE · ADS · WORKFLOWS with a tiny chevron), the verb (M4), the 4:5 visual, then a short lane segment with 2–3 named checks. When the segment is half in view the light walks it once at the same pace as M1 and each check settles to *found*. If decision 2 = yes, each check is a 48 px tap target: tap → solid »» tick + *in your plan*; the final and sticky CTA prefill list the marked checks.
- **Funnel job.** Interest: makes each pillar concrete in named jobs, no numbers. Action (decision 2): a warmer, self-written WhatsApp message.
- **Trigger and timing.** `playInView(seg, () => lightAlong(lane, dot, { stops }), { threshold: .5, replay: false, tapToReplay: false })`; `--t-travel` / `--t-dwell`. Tap: `--t-fast` press scale .97 + state swap. Event `plan_check_add` (`lane`, `check`).
- **Technique.** Existing `playInView` (port) + site `lightAlong`. `<button aria-pressed>` with a visible label; state changes announced politely.
- **CTA safety.** Checks are mint text with glyphs, never marigold, never pill buttons; the pillar's audit text link stays in the text block; "Price on request" is plain text, never covered.
- **Phone translation.** Native on phones: stacked chapters, lane segment vertical beside the checks, tap to mark; the sticky "01 / 05" label under the header (CSS sticky). Desktop: visual column CSS sticky while text scrolls; the same tap (click) marks; hover only underlines. Payoff frame: checks *found* (or *in your plan* if tapped). No hover-only content.
- **Reduced motion.** Checks *found*, no light; taps still work as instant swaps.
- **Cost.** ≈ 0.9 KB · 5 stills (G2–G6) AVIF 780 × 975 ≤ 55 KB, lazy + `preloadNear` · none.

### 4.5 M4 — Kinetic verbs

- **Where / sees.** AUTOMATE, CONVERSE, BUILD, GROW, CREATE in Clash Medium, mint outline. Letters arrive slightly off the baseline along the lane direction (from above on phones, from the left on desktop) and settle as the chapter enters; at lock the outline fills solid mint.
- **Funnel job.** Attention inside the long services section; the breadth reads as ordered.
- **Trigger and timing.** NEW `settleLetters(el, { jitter: .1, rotate: 3, from: 'y', start: 'top 85%', end: 'top 45%', scrub: .6, onLock })`; fill via `.is-locked`, `--t-slow`, `--ease-out`. `onLock` starts the M3 segment if it is in view.
- **Technique.** New generic helper (letters; `splitWords` cannot). Not `breatheType`: static Clash files, no weight axis.
- **CTA safety.** Display type only; reserved block size (no CLS); nothing tappable under it.
- **Phone translation.** Same scrubbed settle at `clamp(3.5rem, 16vw, 18rem)` (r1's 18 vw overflowed CONVERSE at 360 px), `from: 'y'`. Payoff: solid mint verb. Cost: same.
- **Reduced motion.** Static, locked, solid.
- **Cost.** ≈ 0.7 KB · Clash Medium 16.7 KB, `swap`, not preloaded · none.

### 4.6 M5 — The Human Node

- **Where / sees.** The Plan Line enters the band and stops at the same marigold ring as M1. Beside it the owner's line ("take manual work off your team") and the approval line (COPY.md). An **Approve** control (ring outline, 56 px) waits; on tap the ring fills marigold, one soft light crosses it once, and the line draws on through and out of the band. When the team photos exist (S2), the ring carries the photo of who joins the call.
- **Funnel job.** Objection: "Will this replace my people?" Same node as M1, so the rule "a person approves what matters" is learnt twice.
- **Trigger and timing.** Tap / Enter / Space. Fill `--t-fast`; pass-through NEW `drawStroke(line, { duration: .6, ease: 'power3.inOut' })`. If never tapped, a single idle cue plays once at 50 % in view (`playInView`, the ring outline draws once); nothing below depends on it.
- **Technique.** Native `<button aria-pressed>` + `drawStroke` + CSS class.
- **CTA safety.** Outline ring, never a filled pill, never says "Book"; the sticky ask stays visible during the band.
- **Phone translation.** Native: centred, ≥ 48 px target, tap. Desktop: same click; no hover-only state. Payoff: filled ring, line through.
- **Reduced motion.** Line already through, ring filled, button shows pressed.
- **Cost.** ≈ 0.4 KB · 0 · none.

### 4.7 M6 — Sealed slots

- **Where / sees.** Up to four frosted cards, pillar tag + `[needs client input]`. A slow marigold light travels each card's edge once every 6 s (= "pending approval": a human still has to sign this off).
- **Funnel job.** Proof, honestly: the slots are reserved for real work; nothing is faked.
- **Trigger and timing.** CSS `@property --a` conic border mask, 6 s linear, only while in view (IO `.is-live`); entry `initReveals`, 90 ms stagger.
- **Technique.** CSS; static glass ≤ 8 px blur with `@supports not (backdrop-filter)` fallback.
- **CTA safety.** No CTA in the rail; the sticky ask covers it.
- **Phone translation.** CSS snap rail (cards 82 %, `x mandatory`), a dot row under it (IO on cards, 0.3 KB), the same edge light runs on the snapped card only. Desktop: 2 × 2 grid, all lit. Payoff: the lit edge.
- **Reduced motion.** Static marigold hairline on the top edge.
- **Cost.** ≈ 0.3 KB · 0 · none.

### 4.8 M7 — The Return

- **Where / sees.** Final band on gradient 02. Three short lanes rise from below and run **up into the three feet** of the inline »» (white `logo-5.svg` polygons, never edited), which lands solid above the final CTA: the story closes on the mark where it began.
- **Funnel job.** Action: the last image before the last ask.
- **Trigger and timing.** `scrub(band, { start: 'top 85%', end: 'center 55%' })`, unpinned (≈ 1 viewport of normal scroll). `drawStroke` upward on `--ease-converge`; polygon fill 0 → 1 in the last 20 %.
- **Technique.** `scrub` (existing) + `drawStroke` (new).
- **CTA safety.** CTA, "what happens next", email link and privacy line are static HTML in normal flow, always visible and tappable; lanes sit above the CTA with `pointer-events: none`. Sticky ask hidden here.
- **Phone translation.** Same scrub, stacked: 96 px icon centred above a full-width CTA, lanes rise from the band's top edge only (never past the CTA). Payoff: solid »» above the button.
- **Reduced motion.** Icon solid, lanes drawn.
- **Cost.** ≈ 0.5 KB · 0 (gradient cached) · none.

### 4.9 M8 — Sticky ask (phones)

- **Where / sees.** 64 px glass bar (+ `env(safe-area-inset-bottom)`): full-width marigold **Book a free call** + micro-line.
- **Funnel job.** Action: one tap away everywhere.
- **Trigger and timing.** IO on `[data-cta-primary]`, final band, footer: shown when none is ≥ 50 % in view. `translateY(100% → 0)`, `--t-fast`, `--ease-out`.
- **Technique.** IO + CSS class (KK `sticky-atc`). `data-track="cta_primary_click"`, `section: "sticky"`; prefill lists marked checks if decision 2 = yes. Body `padding-bottom: 64px`.
- **CTA safety.** It is the safety net for M1–M7; M1's stage keeps its bottom 64 px clear for it.
- **Phone translation.** This is the phone translation of the desktop's always-visible header CTA. Desktop: none (pill CTA never hides).
- **Reduced motion.** Appears/hides without the slide.
- **Cost.** ≈ 0.4 KB · 0 · none.

**Quiet reveals (everything else).** Credential strip, How it works text, chapter body + job tags, team tiles (each with its small marigold ring drawing once), FAQ: `initReveals` fade-up 16 px, `--t-base`, `--ease-out`, 90 ms stagger. FAQ = native `<details>`, no JS animation. CTA hover (fine pointer): brightness 1.06 + 1 px lift; press (all): scale .97, `--t-fast`. Nothing bounces.

### 4.10 Phone parity table

| # | Desktop technique | Phone technique (< 768 px) | Same payoff frame? | Phone cost |
|---|---|---|---|---|
| M1 | Sticky 100vh stage, 160vh hold, Lenis; icon slides left, lanes run left → right, stepped review, converge at x 62 %, card right third | Sticky **100svh** stage (never taller), 120svh hold, native scroll; lanes run down in 3 columns, same stepped review at the same pace, converge + **lift** (`y`, compositor), card full-width | **Yes**: marigold node seated on the plan card, rows *in your plan*, gradient 02, CTA directly under | ≈ 4.5 KB JS, ≤ 5 KB inline SVG, 15 KB lazy gradient; ≤ 3 `d` writes/frame |
| M2 | CSS `view()` rule on content edge | Same, left gutter | Yes | 0.6 KB |
| M3 | `playInView` light per chapter, visual CSS sticky, click to mark | `playInView` light per stacked chapter, tap to mark | Yes (*found* / *in your plan*) | 0.9 KB + lazy stills |
| M4 | `settleLetters` from the left | `settleLetters` from above, 16 vw | Yes (solid mint verb) | 0.7 KB |
| M5 | Click Approve, line passes | Tap Approve (≥ 48 px), line passes | Yes | 0.4 KB |
| M6 | 2 × 2 grid, edge light on all | Snap rail + dots, edge light on the snapped card | Yes | 0.3 KB |
| M7 | Scrubbed lanes into the »» | Same, stacked | Yes | 0.5 KB |
| M8 | Header pill CTA always visible | Sticky ask bar | Yes (one CTA on screen) | 0.4 KB |
| V1 | Glow breath video loop (≥ 1024 px) | CSS breath on the gradient 02 `<img>`: `scale 1 → 1.04` + `translateY 0 → −2%`, 9 s `sine.inOut`, in view only | Yes (field breathes behind the card / final band) | 0 bytes |
| V2–V6 | Chapter loops (one highlight travels the lane once) | `playInView` mask-gradient highlight sweeps the still once along its lane (`transform` on a `::after` band) | Yes | 0 bytes |

### 4.11 Video (optional, desktop only, generated)

No brand footage exists (`intake/photos/` empty), so loops are **newly generated for this concept** from our own prompts; never another brand's video, never a MotionSites prompt. No video in the first viewport on any device; phones never download video (§4.10 stand-ins).

| # | Loop | Where | Spec | Poster | Gating |
|---|---|---|---|---|---|
| V1 | **Glow breath** | Behind the plan card at the end of M1 and the M7 band, ≥ 1024 px | Image-to-video, first frame = `brand-gradient-bg-02.webp` (Nano Banana Pro upscale to 1920 × 1080 first). **6 s**, 24 fps, seamless (last frame = first), H.264 MP4 + AV1/VP9 WebM, ≤ 2.5 MB, no audio | Gradient 02 (exact frame 0, already on the page) | NEW `loopVideo`: skipped < 1024 px, reduced motion, Motion off, lite; after `load` + idle; in view only; **500 ms fade seam** at `duration − 0.55` |
| V2–V6 | **Lane light** per chapter | Chapter visuals, ≥ 1024 px, after the budget check | Image-to-video from G2–G6. **5 s**, 24 fps, seamless, 1080 × 1350, ≤ 1.5 MB each | That chapter's still (AVIF) | `loopVideo`; in view only |

**V1 prompt:** "Locked camera, no zoom, no pan, no cut. A pure black field fading into a soft green glow rising from the bottom edge, colours #67DF9F to #399564 on black. Only the glow moves: it breathes slowly upward and settles back. Three hair-thin parallel light filaments rise calmly through it and fade near the top. No text, no numbers, no logos, no people, no hands, no particles bursting, no flicker, no lens flare, no interface. Calm, premium. Seamless loop: the last frame matches the first. 6 seconds."

**V2–V6 template:** "Locked camera, no zoom, no pan. [G-frame from §6]. Only one soft mint highlight travels once along the lane of light, pausing briefly at [the tiles / the bubbles / the panels / the braid point / the frames], then fades. Kit greens on near-black; marigold only on the empty ring where a person checks. No text, numbers, logos, faces, hands or UI. Seamless loop, last frame matches the first, 5 seconds."

Models: a **non-ByteDance** image-to-video model (no Seedance). Stills and posters: no Seedream/SeedEdit; upscale with **Nano Banana Pro** ("upscale and enhance this image to 4K quality"). Encode `ffmpeg -crf 28 -an -movflags +faststart`. Ship V1 first; V2–V6 only if desktop stays inside §4.12.

### 4.12 Performance budget (phone floor = `MOBILE-PARITY.md` §2)

| Item | Budget (phone, first load) | How |
|---|---|---|
| **JS, gzipped, total** | **≤ 56 KB** (hard cap 60) | GSAP + ScrollTrigger 46.2 + site code ≤ 9 (lanes, stepScenes, plan line, moments, track, sticky). **Remove Flip** (−9 KB). Lenis 5.5 KB on desktop only (dynamic import). No SplitText, DrawSVG, MorphSVG, CustomEase, Motion |
| Animation JS beyond GSAP | **≤ 10 KB** (parity floor 25 KB) | as above |
| JS before LCP | **0 KB animation JS** | `motion-boot.js` on idle after FCP; only `track.js` (≤ 2 KB, `defer`) in the critical path |
| **Hero media** | **≤ 20 KB** | Inline lanes SVG ≤ 5 KB incl. the »» polygons, in `index.html`; gradient 02 15 KB lazy, `fetchpriority="low"`. No hero image, no hero video on any device |
| Below-fold images | ≤ 350 KB, all lazy | 5 chapter stills ≤ 55 KB AVIF (WebP fallback) |
| Video | **0 bytes on phones**; desktop ≤ 2.5 MB (V1) + ≤ 1.5 MB per chapter loop, after `load` | `loopVideo` gating |
| **Fonts** | **2 families, self-hosted** (`preview/public/fonts/`), `font-display: swap` | **Preload 2:** `clash-display-semibold.woff2` (16.6 KB, H1) + `schibsted-grotesk-latin.woff2` (46.9 KB). Lazy: Clash Medium (16.7 KB), Schibsted latin-ext (20.8 KB, `unicode-range`). No third family. Above-the-fold font bytes ≤ 64 KB |
| **LCP element** | **H1 text, in the HTML** | Server-rendered with eyebrow, sub, CTA, micro-line, credential line and the lanes poster; never client-rendered or animated in |
| Core Web Vitals (Moto G class, slow 4G) | LCP ≤ 2.5 s · CLS ≤ 0.05 · INP ≤ 200 ms · TBT ≤ 200 ms | Reserved heights (verbs, stills `aspect-ratio`, stage `100svh`), fixed sticky bar, `settle()` after fonts |
| Frame cost | ≤ 6 ms scripting/frame in M1 at 4× CPU; ≤ 10 % frames > 50 ms | 3 `d` writes max, precomputed light points, no filters |
| Parity gate | `motion-parity.js the-aipreneurs home` PASS: phone motion ≥ 60 % of desktop, 0 px overflow at 390, reduced-motion pass clean | run before handover |
| Lighthouse mobile | performance ≥ 85 · accessibility ≥ 95 | §7 |

### 4.13 Phase 2 (upsell, not in the first build)

| Idea | Why strong | Why not now |
|---|---|---|
| WebGL lanes: volumetric light ribbons leaving an extruded »», depth of field on the reviewed check | The "ahead of the category" jump; same story, far richer light | ≈ 150 KB+ JS + shaders, GPU cost on low-end Android, needs today's SVG build as fallback anyway |
| Live sample plan: the visitor picks their store type and sees a real (owner-written) sample plan card | Turns M1's payoff into a preview of the deliverable | Needs S1 (real sample plan) |

### 4.14 New media needed

| # | Asset | For | Status |
|---|---|---|---|
| G2–G6 | 5 stills, one per chapter (§6 frames), 4:5, 1560 × 1950 master → 780 × 975 AVIF ≤ 55 KB | M3 | **Required** |
| G7 | OG card 1200 × 630 | meta | Required (not motion) |
| V1 | Glow breath, 6 s, poster = gradient 02 | M1 end, M7 (desktop) | Optional, recommended |
| V2–V6 | Lane-light chapter loops, 5 s | M3 (desktop) | Optional, after budget check |
| — | Lanes, checks, light, human node, plan card, Plan Line, Return | M1, M2, M5, M7 | **Code only** (inline SVG from `logo-3.svg` / `logo-5.svg` + kit gradient 02) |
| — | Team photos (fill the human node, S2) | M1 node, M5, Team | Real photos only, never generated |

---

## 5. Pages

`client.json` has one page: `home` → `/` (`index.html`). Funnel jobs: attention · interest · proof · objection · action · orientation. The Content column names the COPY.md section the copywriter writes and the source file it traces to. Scheme: **Night** (dark, default) or **Paper** (white).

### Home

**Above the fold at 390 × 844 (CP§7), top to bottom, all visible before scrolling:**
| Slot | What | Source |
|---|---|---|
| Header | `logo-11.svg` (≈ 132 px) + small marigold "Book a free call" | E1; CP§5 |
| Eyebrow | The audit's name | A4; COPY.md Home › Hero |
| H1 | **"Find out where AI fits your brand."** (owner-fixed) | `BRIEF.md` Decisions, hero |
| Sub | ≤ 22 words: names early and growing D2C brands, the free 30-min call, store · ads · workflows → action plan. Copywriter re-checks it against the new H1 so "fit" is not repeated | B1, X6; A4 |
| CTA | Full-width marigold **Book a free call**, ≥ 52 px | C1; CP§5 |
| Micro-line | Free · 30 min · opens WhatsApp | A7; CP§5 |
| Credential line | Rohit Khatri, Senior PM at Microsoft (Xbox) · Team from a ₹200 Cr+ D2C brand | `proof.md` (exact) |
| Visual | The inline »» icon (≈ 72 px) and the first ≈ 120 px of the three lanes with their labels STORE · ADS · WORKFLOWS, in the bottom ≈ 16 % of the screen, idle state. Nothing behind or on the text block | concept §1.4 |

Desktop 1440: text column left (5/12), the »» and lanes right (7/12), same order.

| # | Section | Funnel job | Content (COPY.md ref + source file) | Layout (390 → 1440) | Motion | Scheme |
|---|---|---|---|---|---|---|
| 1 | Header (nav pill) | orientation + action | Logo; anchors Audit · Services · Team · FAQ; primary CTA. COPY.md Home › Header | Slim glass pill. Phones: logo + CTA, menu behind a 44 px button. Desktop: full pill. Reuses KK `nav-pill` (SECTIONS.md) | hide on scroll (phones only) | Night |
| 2 | Hero | attention + action | Eyebrow, H1 (fixed), sub, CTA, micro-line, credential line. COPY.md Home › Hero · `offer.md`, `proof.md` | Above-the-fold table. CRO pattern "one solid CTA + micro-line" (PATTERNS §1–2) | **M1 starts** (lanes idle at the bottom edge) | Night |
| 3 | Credential strip | proof | Two credential lines, exact; third slot `[needs client input: client proof]`. COPY.md Home › Credentials · `proof.md`, `story.md` | Phones: two stacked rows, mint hairlines. Desktop: one row. No logos (CP§10) | quiet reveal | Night |
| 4 | **The Three Lanes: what the call looks at** (`#audit`) | interest + objection + action | The audience's question (B3) as the heading intent; three lanes with 2–3 named checks each (intents: Store → e.g. checkout, product pages; Ads → e.g. ad creative, tracking; Workflows → e.g. order follow-up, support replies, the work your team does by hand), each check traced to an `offer.md` pillar line and **owner-confirmed before launch** (decision 1); the human node labelled as the 30-min call with people; the plan card titled as what you leave with, its rows = the three lanes marked "in your plan", contents `[needs client input: sample action plan]` (S1); honest "not yet" line; CTA repeat. COPY.md Home › Audit (rewrite: Comb wording retired) · A4, SF§3, `voice.md` | Phones: CSS-sticky stage (hold length set by the motion director, target ≤ 2 thumb flicks), lanes vertical, node centred, plan card full-width glass below the node, CTA unpinned under the card. Desktop: lanes run left → right, card on the right third | **M1 completes**; ends on gradient 02 | Night → gradient 02 |
| 5 | How it works (3 steps) | interest (effort) | Message us → 30-min call (drawn as the marigold human node) → your action plan. Reply-time slot `[needs client input]` (C3, S6). COPY.md Home › How it works · A7, C3 | Three nodes on the Plan Line, vertical at every size; step 2's node is marigold (the only one). Pattern R11 / Ref4 | M2 | Night |
| 6 | Services: chapters 01–05 (`#services`) | interest | Intro answers breadth ("the audit picks one place to start"). Per pillar: lane tag, verb, one line, core services, "also" job tags, "Price on request", text link back to the audit (`cta_primary_click`). Order stays `offer.md` rank 01 Automate … 05 Create; lane tags: Automate + Converse = Workflows, Build = Store, Grow + Create = Ads. COPY.md Home › Services (toggle labels retired; add lane tags + check names) · `offer.md` pillar table | Phones: stacked chapters, sticky label "01 / 05" under the header, the lane tag, the giant verb, one 4:5 generated visual, 2–3 named checks beside a short lane segment, then text. Desktop: verb + text left, visual right (CSS sticky). Chapter pattern adapted from KK `sky-chapter` (SECTIONS.md) | M3 + M4 | Night |
| 7 | Work: sealed slots | proof (honest) | Up to 4 slots for LIVE candidates after the owner's proof pass (`proof.md`); each `[needs client input]` + pillar tag. No client names (X5). COPY.md Home › Work | Phones: CSS snap rail, cards ≈ 82 %. Desktop: 2 × 2 grid | M6 | Night |
| 8 | Team (`#team`) | proof | Rohit Khatri + Sarthak, exact credential lines; photo slots `[needs client input: photo]` (S2, never generated); "who joins your call" `[needs client input]`; CTA repeat. Framed as **the people at the marigold node**: each tile carries a small marigold ring. COPY.md Home › Team · `story.md` | Two portrait tiles (monogram fallback in Clash on mint), stacked on phones, side by side on desktop. Pattern: Underneat `founder` band (SECTIONS.md) | quiet reveal; the Plan Line passes as a green rule | **Paper** |
| 9 | The Human Node (was The Gate) | objection | "Take manual work off your team" + a person approves what matters (owner copy rule; `voice.md`). Approve control never says "Book". COPY.md Home › Human in the loop (H1 is now Option B, so this band takes the owner's line as its headline, per COPY.md row 9 note) | Full-width band: the Plan Line enters, marigold ring centred, one short line either side, tap target ≥ 48 px | M5 | Night |
| 10 | FAQ (`#faq`) | objection | CP§4 objections in the audience's words: will AI work · new agency · breadth · cost (price on request) · replace my team · school vs agency, **plus "Is the audit automated?"** (answer intent: no, a 30-min call with people; risk b). Last answer carries the low-commitment WhatsApp question link. COPY.md Home › FAQ · CP§4, `policies.md` | Native `<details>`; question Schibsted 600, answer 400. Pattern: Underneat `collection-faq` + FAQPage JSON-LD | native accordion | **Paper** |
| 11 | Final CTA band | action | The ask once more; what happens next (WhatsApp now, email confirmation later, reply-time placeholder); privacy line (S3); email text link. COPY.md Home › Final CTA · A7, C3, G2 | Gradient 02 full-bleed; phones: the »» (lanes returning into it) above a full-width marigold CTA | M7 | Night |
| 12 | Footer | orientation + trust | WhatsApp / phone +91 96677 52043 · tech@theaipreneurs.com · Gurugram, India · hours `[needs client input]`; five pillar names → `#services`; legal name, privacy, terms `[needs client input]` (G5); sister-agency line only if S5 = yes; "Motion off" switch. COPY.md Home › Footer | Phones stacked; desktop 4 columns; `logo-11.svg` large at the bottom (motionsites #6, real file) | — | Night |
| — | Sticky bar (phones) | action | Primary CTA + micro-line, same `data-track` | 64 px glass bar. Pattern: KK `sticky-atc` / CP§3 | M8 | Night |

**CTA count check (CP§5):** header · hero · after §4 · after Team · final band · sticky bar · pillar text links. Same label everywhere, one destination (`client.json` `whatsapp`, later the booking URL), one per screen. If decision 2 = yes, the final-band and sticky CTAs use a prefill that lists the checks the visitor marked; default prefill A otherwise (S4 approval covers both).

---

## 6. Facts and gaps

**Facts we may use (all in `source/`):**
- Name: "The AiPreneurs".
- The audit: free, 30 min, reviews store · ads · workflows, ends in an action plan.
- The 5 pillars and their "also" items (`offer.md`); "Price on request".
- Rohit Khatri, "Senior PM at Microsoft (Xbox)" (exact wording).
- "Team from a ₹200 Cr+ D2C brand" (brand unnamed).
- WhatsApp / phone +91 96677 52043 · tech@theaipreneurs.com · Gurugram, India (city only).
- Kit colours, gradients, logos and fonts; H1 "Find out where AI fits your brand." (owner).

**Needs owner confirmation before launch:** the named checks on each lane. They are derived from `offer.md` pillar lines, but the owner has only said the call reviews "store, ads and workflows". Until confirmed they ship as COPY.md drafts marked "needs confirmation" in the claims register.

**Verified outside the brief:**
- Contrast ratios in §2: WCAG formula, 2026-10-28.
- Glow `#67DF9F`: pixel-sampled from `brand-gradient-bg-02/03.webp`, 2026-10-28.
- Logo geometry in §1.4: read from `logo-3.svg` polygon points, 2026-10-28.

**The site must NOT say or show** (CP§10 + concept B):
- "Manpower reduction" or "replace your team".
- ROAS, revenue or % promises, "guaranteed", timelines like "in 14 days".
- Countdowns or scarcity.
- Any Rohit line other than the exact one; the ₹200 Cr+ brand's name, logo or assets.
- Client names, "trusted by", ratings or testimonials.
- Other agencies' numbers; School taglines, courses or mentor voice.
- **Numbers inside any visual**: no %, scores, progress bars, counts of issues, timers, dashboards, "hours saved", chart values, even as mocks.
- **"Scan", "scanner", "instant AI audit"** or any wording/visual that makes the audit look automated.
- Generated people presented as the team.

**Shot list (BRIEF E3 = `generate`; every asset provisional and listed in `missing.md`).**

Rules for every generated asset: kit palette only, marigold only on a human node · no text, numbers, logos, UI chrome, charts or brand names · no faces, no hands that read as real people · composition built on **three parallel light lanes or three-part order** where it fits, echoing the »» · stills 4:5, 1560 × 1950 master → 780 × 975 AVIF ≤ 55 KB · loops locked camera (motionsites #1–#2), desktop only · upscale with **Nano Banana Pro** ("upscale and enhance this image to 4K quality"), never Seedream/SeedEdit; no ByteDance video models.

| # | Asset | Use | Frame (one still per chapter; r1's Hand/Flow pairs retired) |
|---|---|---|---|
| — | »» origin, lanes, checks, human node, plan card, Plan Line, Return | M1, M2, M5, M7 | **Code only** (inline SVG from `logo-3.svg` + kit gradients). No generation |
| G2 | Automate · Workflows lane | Chapter 01 | A single glass lane on near-black carrying identical blank tiles forward in an orderly line, mint edge light, one empty marigold ring at the lane's end where a person checks |
| G3 | Converse · Workflows lane | Chapter 02 | Blank message bubbles aligned along one calm thread of light, one marigold node where a person takes over |
| G4 | Build · Store lane | Chapter 03 | A clean glass storefront frame of blank panels assembled along a straight lane of light, seen at a low three-quarter angle |
| G5 | Grow · Ads lane | Chapter 04 | Three thin green lines braiding into one rising line through darkness (no axes, no values, no chart grid) |
| G6 | Create · Ads lane | Chapter 05 | A precise row of blank glass frames multiplying along a lane, kit greens, soft depth of field |
| G7 | OG card 1200 × 630 | meta | The »» icon with three lanes leaving its feet and meeting in a marigold node, over gradient 02, wordmark file placed in code |
| V1 | Glow breath loop (optional, ≥ 1024 px) | behind the plan card end-state and the final band | Image-to-video from `brand-gradient-bg-02.webp`: locked camera, only the green glow breathes upward and settles; three hair-thin parallel filaments drift; 6 s seamless, ≤ 2.5 MB; poster = gradient 02 |
| V2–V6 | Chapter loops (optional, ≥ 1024 px, after budget check) | chapter visuals | Image-to-video from G2–G6: one slow highlight travels along the lane once; 5 s seamless, ≤ 1.5 MB each |
| — | Team photos | §8 | **Real photos only** (S2). Never generated |

**Open client questions** (from `source/missing.md`, priority for this design):
| # | Question | Placeholder now |
|---|---|---|
| New | Confirm the named checks per lane (Store / Ads / Workflows) | COPY.md drafts, "needs confirmation" |
| S1 | Sample action plan: what does a real plan contain? (fills the plan card) | `[needs client input: sample action plan]` |
| S2 | Real photos of Rohit Khatri and Sarthak; who joins the call? (fills the human node + team) | Monogram tiles + `[needs client input: photo]` |
| S4 | Approve the prefilled WhatsApp texts (and the "checks you marked" variant if decision 2 = yes) | CP§5 draft |
| S3 | Privacy page: provisional text or yours? | Footer link `[needs client input]` |
| S5 | Footer line "Sister agency of The AiPreneurs School": yes or no? | Omitted |
| S6 / C3 | WhatsApp reply time and hours | `[needs client input]` |
| H1 / G2 | Calendar booking link | WhatsApp stand-in |
| H4 / X5 | May LIVE portfolio work be shown, and may clients be named? | Sealed slots |
| G5 | Legal name and GSTIN | `[needs client input]` |

**Rubric rows 1–2** are written for this brand and concept in `RUBRIC.md`.

---

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/` (`clients/the-aipreneurs/preview/`).
- **Sections** in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`, each with a `Port:` comment (default target: static HTML on Vercel, BRIEF A8 still `need`).
- **Tracking:** `data-track` names from `../MEASUREMENT.md`: `cta_primary_click` (with `section`), `whatsapp_click`, `email_click`, `faq_open`, `scroll_75`; if decision 2 = yes, add `plan_check_add` (with `lane`, `check`).
- **WhatsApp links** built by `lib/track.js` `whatsappLink()` from `client.json` `whatsapp`.

**Planned sections:** `nav-pill`, `hero`, `credential-strip`, `three-lanes`, `how-it-works`, `pillar-chapters`, `sealed-slots`, `team`, `human-node`, `faq`, `final-return`, `footer`, `sticky-ask`.

**Shared libraries:**
| File | Job |
|---|---|
| `lib/lanes.js` (site-only) | `buildLanes`, `lightAlong`, `bendLanes` (§3.4). Builds the three lanes from the inline `logo-3.svg` foot coordinates; check positions and states (`idle · reviewing · found · plan`) as classes; same markup renders the static end state for reduced motion |
| `lib/plan-line.js` (site-only) | The Plan Line segment + node per section; CSS does the fill |
| `lib/scheme.js` | `data-scheme="paper"` per section |

**Performance rules:** hero text, the inline »» and the idle lanes are in `index.html`, not client-rendered · GSAP after first paint · lanes are inline SVG (no canvas, no WebGL) · chapter loops desktop-only, lazy, 800 px ahead, never on Save-Data · ≤ 2 font families.

**Targets:** mobile Lighthouse performance ≥ 85, accessibility ≥ 95 · CRO checklist ≥ 16/20, no ★ failed · no horizontal overflow at 390 px (check 360 px) · Safari, Chrome, Firefox.
