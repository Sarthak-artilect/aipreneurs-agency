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

## 3. Motion principles (brief for `dev-motion-director`)

`dev-motion-director` completes this section. Constraints set by this direction:
- **Tone: calm, then decisive.** Strands drift slowly (Hand), then snap straight on `--ease-comb` (Flow). Nothing bounces, nothing flickers.
- **One hero moment on the page: The Comb** (hero → §5 row 4). Everything else is a quiet reveal or a response to a tap.
- **Motion never delays or covers the headline, the CTA or the credential line.** The hero text is in the HTML at first paint. No preloader (R9).
- **Phones:** vertical pinning only, never pinned horizontal travel below 768 px. Proof slots use snap rails.
- **`prefers-reduced-motion` and the footer "Motion off" switch:** every moment renders its **Flow end state** (straight line, plan card visible, chapters in Flow).
- **Stack:** GSAP + ScrollTrigger (MorphSVG and DrawSVG are in the free GSAP package), Lenis on desktop only, CSS scroll-driven reveals where they are enough. No WebGL, no Three.js.
- **Generated video loops:** poster first, loaded on idle, paused off-screen, skipped on Save-Data.

## 4. Signature moments (brief: name · intent · funnel job; `dev-motion-director` writes the how)

| # | Moment | Intent | Funnel job | Reduced-motion end state |
|---|---|---|---|---|
| 1 | **The Comb** (hero → audit section) | Three hand-drawn strands labelled store · ads · workflows tangle at the bottom of the hero. Scrolling pulls them through the three real »» chevrons, and they leave as one glow line that writes the action-plan card. The background resolves to kit gradient 02 | attention → interest. Answers "Will AI work for us?" by showing what is reviewed and what you leave with | Straight line, plan card shown, gradient 02 static |
| 2 | **The Spine** (whole page) | The combed line continues as a thin vertical glow down the page edge (left gutter on phones). It fills with scroll and branches into each section | orientation. Ties every section back to "the line that starts with your call" | Static line at full length |
| 3 | **Hand ⇄ Flow** (each pillar chapter) | A tap toggle flips the chapter visual and its strand from the manual version of the job to the flowing version | interest. Makes each pillar concrete without numbers | Shows Flow; the toggle still works as an instant swap |
| 4 | **Kinetic verbs** (chapters 01–05) | AUTOMATE, CONVERSE, BUILD, GROW and CREATE in huge Clash. The letters arrive jittered (hand), then lock to the baseline (flow) as the chapter enters | attention inside a long section. Makes the breadth feel organised | Locked, static |
| 5 | **The Gate** (human-in-the-loop section) | The spine runs into a marigold node and stops. The visitor taps "approve" and the line passes through | objection: "Will this replace my people?" Shows that a person approves what matters | Line already through, node lit |
| 6 | **Sealed slots** (proof) | Proof slots as frosted glass cards with a slow marigold "pending approval" shimmer on the edge and the `[needs client input]` tag. The honest absence is designed, not hidden | proof (honest) | No shimmer |
| 7 | **The Gather** (final CTA band) | Loose strands from the whole page converge into the »» icon, which sits next to the final CTA | action | Icon static |
| 8 | **Sticky ask** (phones) | A marigold bar slides up after the hero CTA leaves the screen. It hides at the hero, the final band and the footer | action | Appears without the slide |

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
