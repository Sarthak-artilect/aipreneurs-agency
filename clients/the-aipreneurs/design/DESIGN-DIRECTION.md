# The AiPreneurs — Design Direction: **Three Lanes**

> Status: draft, 2026-10-28 (revision 2, concept B after owner gate round 1). Every agent building this site reads this file first. It is locked once the owner approves it.
> Facts come only from `../source/`. Conversion plan: `../strategy/CONVERSION-PLAN.md` (cited as CP§). Copy: `COPY.md` (written by `dev-copywriter`; this file sets section intents, never words, except the owner-fixed H1). Research: `../research/ai-services-agency-references.md` (patterns cited as R#, reference cards as Ref#) and `/research/service-fit.md` (SF§).
> Owner instructions applied (Sarthak, 2026-10-28): one landing page · hero = free AI growth audit · 5 pillars · team credentials only · TAPS kit + ONE agency accent · Clash Display + Schibsted Grotesk · all imagery generated · phones first.
> **Owner gate round 1 (Sarthak, 2026-10-28, `BRIEF.md` Decisions):** concept = **B. Three Lanes** (owner overrode the A recommendation) · accent = **Marigold `#FFB224`** · H1 = **"Find out where AI fits your brand."**

**Changelog**
| Date | Change | By |
|---|---|---|
| 2026-10-28 | r1: concept A "Hand → Flow" draft, §1–2, §5–6 (commit 8f6f6b6); motion §3–4 (b236a58) | art director, motion director |
| 2026-10-28 | **r2: rewritten to concept B "Three Lanes"** per owner gate round 1. §1 concept + evidence + concepts table (B = owner pick), §2 tokens (marigold confirmed, lane tokens, strand/comb tokens retired), §5 section plan, §6 shot list. B's three risks (fake numbers, "automated scanner", SaaS-dashboard look) solved in §1.3. §3–4 marked **to be redone for B**. `COPY.md` rows 2, 4, 6, 9 and the FAQ need a copywriter pass (toggle labels and Comb wording are retired) | art director |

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

  /* ── Motion (values re-checked by dev-motion-director for B) ─ */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --ease-converge: cubic-bezier(.7, 0, .2, 1);  /* lanes bend in slowly, then meet decisively at the human node */
  --t-fast: 240ms; --t-base: 600ms; --t-slow: 1100ms;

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

## 3. Motion principles — **TO BE REDONE FOR B** (`dev-motion-director`)

The r1 motion plan (commit `b236a58`) was written for Hand → Flow. Re-spec it for Three Lanes. Brief:

**Carry over (re-verify, rename):** law 1 the ask comes first (no preloader, hero HTML at first paint) · law 2 one marigold CTA on screen at every frame at 390 px (hero CTA → header → sticky ask) · law 4 calm, then decisive (no bounce/elastic, nothing loops faster than 6 s) · law 5 phones vertical only, CSS `position: sticky` holds, no `pin: true`, `svh` units · law 6 compositor only (exception: the lane bend `d` rewrite, ≤ 3 lead paths) · law 7 reduced motion + "Motion off" render the **end state** · law 8 lite mode · law 9 load order (GSAP on idle after FCP). Helpers `drawStroke`, `settleLetters`, `loopVideo`, the `prefersReduced()` change; the §4.11 budget (JS ≤ 60 KB gz, 0 KB animation JS before LCP, hero media ≤ 25 KB, 2 self-hosted fonts, LCP = H1); remove the Flip import.

**Retired:** `lib/strands.js`, `setTangle`, the Comb, `--ease-comb`, the Hand ⇄ Flow toggle, 12/24 strand path counts.

**New laws to add for B:** the attention light moves at reading pace and stops at each check (§1.3 b) · state change is glyph + colour, never length (§1.3 a) · the plan card never appears without the human node on screen above it · lanes never cross the H1, sub, CTA or credential line at any frame.

---

## 4. Signature moments — **TO BE REDONE FOR B** (`dev-motion-director`)

Names, intents and funnel jobs only. Technique, timing, scroll map, phone/desktop table, reduced-motion state and cost are for the motion director. Sketch each at 390 px first (`library/motion/MOBILE-PARITY.md`).

| # | Where | Moment | Intent | Funnel job |
|---|---|---|---|---|
| **M1** | Home · hero → §4 audit | **The Three Lanes** (the one hero moment) | 390 px: the inline »» sits under the hero text; three hairline lanes drop from its three feet (Store, Ads, Workflows-from-the-short-foot). On scroll the stage holds (CSS sticky, after the hero CTA has left); each lane is reviewed in turn by a slow mint light that stops at 2–3 named checks, each turning *reviewing → found*. The lanes bend inward and meet at the **marigold human node** (the call). One glow line leaves the node and draws into the glass **action-plan card**, whose rows are the lanes, each marked *in your plan*; the field becomes gradient 02; the honest "not yet" line and the CTA follow in normal flow. Desktop 1440: same order; the icon sits right (7/12) beside the hero text, lanes drop and then run left → right across the stage before converging. | attention → interest → objection ("does AI fit us?", "is this a bot?") → action |
| M2 | Every section after M1 | **The Plan Line** | The single glow line that left the human node becomes the page spine (gutter on phones, content edge on desktop), with a small node per section heading; green rule on Paper | orientation |
| M3 | §6 chapters 01–05 | **Lane tags + checks** | Each chapter opens with its lane tag (the chevron it came from) and 2–3 named checks that settle into *found* as the chapter enters. If the owner approves (decision 2), tapping a check marks it *in your plan* and the final CTA's WhatsApp prefill names the chosen areas | interest (makes each pillar concrete, no numbers) · action (warmer prefill) |
| M4 | §6 chapter heads | **Kinetic verbs** | Carried over: AUTOMATE … CREATE settle letter by letter and fill mint at lock | attention inside the long section |
| M5 | §9 band | **The Human Node** (was "The Gate") | The plan line enters, stops at a marigold ring; the visitor taps **Approve**; the line passes through. Same node as in M1, so the page's one rule ("a person approves what matters") is learnt twice | objection: "will this replace my people?" |
| M6 | §7 work | **Sealed slots** | Carried over: frosted slots with `[needs client input]`, a slow marigold edge light = "pending approval" | proof, honestly |
| M7 | §11 final band | **The Return** | The three lanes run back up into the three chevrons of the »», which lands solid above the final CTA: the story closes on the mark where it began | action |
| M8 | Phones < 768 px | **Sticky ask** | Carried over: 64 px glass bar, marigold CTA + micro-line, hidden while the hero CTA, final band or footer is in view | action |

Quiet reveals for everything else (credential strip, How it works text, team, FAQ). Optional desktop-only video loops are briefed in §6 (V1, V2–V6).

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
| `lib/lanes.js` (site-only) | Builds the three lanes from the inline `logo-3.svg` foot coordinates; check positions and states (`idle · reviewing · found · plan`) as classes; same markup renders the static end state for reduced motion |
| `lib/plan-line.js` (site-only) | The Plan Line segment + node per section; CSS does the fill |
| `lib/scheme.js` | `data-scheme="paper"` per section |

**Performance rules:** hero text, the inline »» and the idle lanes are in `index.html`, not client-rendered · GSAP after first paint · lanes are inline SVG (no canvas, no WebGL) · chapter loops desktop-only, lazy, 800 px ahead, never on Save-Data · ≤ 2 font families.

**Targets:** mobile Lighthouse performance ≥ 85, accessibility ≥ 95 · CRO checklist ≥ 16/20, no ★ failed · no horizontal overflow at 390 px (check 360 px) · Safari, Chrome, Firefox.
