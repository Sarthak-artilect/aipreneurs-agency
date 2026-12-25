# Viralfind: design direction

> **Status: draft** (version 2, 2026-11-30). This raises version 1 ("Above the line", built 2026-11-29) after the owner's review. He found it "basic minimal", not futuristic like the motionsites and v0 references. The critics agreed that the chart hero is the signature and that the middle reads as "standard SaaS".
> **Sell plan: `SELL-PLAN.json`** (PM, updated 2026-11-30: creators cut, `mcp` and `founder` added, two plans with an INR / USD switch). The order, sizes, word caps and gates are the PM's. This file only decides how each row looks and moves. Facts: `BRIEF.md`, `source/launch.json`, `source/plans.json`, `source/samples.json`.

## 1. Concept: Above the line, read beneath

**Premise.** The page is built from two materials:
- **Paper** is what the feed shows: covers, views, the chart and the price.
- **Charcoal** is what Viralfind reads underneath: the hook, the structure, the pattern, the AI tools and the craft.

The chart keeps its v1 rule. Each bar is as tall as its multiple of the creator's usual views, and the part above the dashed line is marigold. Every charcoal stage is real product chrome. The signature joins the two materials: as you scroll into the demo, the breakout's cover comes apart into its Hook, Structure and Adapt layers.

| Evidence | Source |
|---|---|
| The brand's own binary is surface against pattern: "Don't just find viral videos. Understand them." and "Don't copy the content. Understand the pattern." | intake V2 (#analysis, #faq); plan rows `baseline`, `promise` |
| "Creative intelligence, not imitation": observations and hypotheses are kept apart | `BRIEF.md` A4b |
| The new mark is a window: "Dark version uses a transparent spark counter showing the underlying background" | `intake/brand-2026-11-30/README.txt` |
| His drafts put the intelligence on dark stages (Reel intelligence card, MCP, Playbook: "Learn the craft. Use the intelligence.") and the finding on white | `intake/drafts-2026-11-30/` V10.6, V11 |
| "Intelligence in the tools you use" | `launch.json` mcp.kicker |
| The mark is a box slanted 17.7° from vertical: both sides run 24.4 across over 76.5 down | `viralfind-symbol.svg` path |

**Chapters at 390 px, in plan order.** Cobalt is light and action, never a ground: it appears on buttons, links, focus, the wall-of-posts tiles, and as rim light and glows on charcoal.

| # | Chapter | Ground | Plan rows | Screens |
|---|---|---|---|---|
| 1 | Find | Paper | header, hero, the demo's chart | ≈ 1.0 |
| 2 | The read | Charcoal band hanging from the chart's ground line | the demo's Reader | ≈ 0.65 |
| 3 | Compare and follow | Paper | baseline, how | 2.0 |
| 4 | Engine room | Charcoal, one continuous stage | mcp, promise, founder | 2.2 |
| 5 | Decide | Paper | pricing, faq | 2.2 |
| 6 | Your turn | Charcoal | closing, footer | 0.8 |

**Kept from v1:**
- Nothing moves at rest. The opening plays once; after that only scroll, tap or hover moves anything. There are no loops and no autoplay video.
- Marigold means only "beat the creator's usual views", plus the dashed "Your idea" frame, which stands for the breakout the visitor is aiming for.
- Nothing is smaller than 14 px.
- One solid button per screen. The `sections/bar` watcher stays.
- Every product visual says Sample data.
- Covers are rendered still lifes. There are no captured Reels, and Rohit's own cover appears only as founder material.

**New rules:**
- **One angle.** Anything tilted uses the logo's 17.7° slant. No other angle appears on the page.
- **Edges mean status:**
  - A solid edge means it works today.
  - A dashed `--brand-lit` chip means Planned or Preview.
  - A dashed ink line means usual views, and appears in charts only.
  - Marigold dashes mean "your idea".
- **Charcoal never holds a stranger's photograph.** All light on charcoal is static: glows are painted, not animated.

**Rejected:**
- *All-dark command centre* (the whole page charcoal, like V10.6's hero). The chart needs paper. The competitor is navy-black with royal blue (`research/palette.md`), and this owner rated a dark first version −1/10 elsewhere.
- *Feed simulator* (the page as full-screen swipe cards, like a Reels feed). It needs held scroll, which the plan sets to 0. It would also imitate Instagram's interface and need captured Reels, which are ruled out.

## 2. Identity and tokens

**Header lockup**

| | On paper | On charcoal |
|---|---|---|
| File | `img/brand/viralfind-horizontal-light.svg` | `img/brand/viralfind-horizontal-dark.svg` |
| Height | 30 px from 900 px (≈ 112 px wide); 26 px on phones (≈ 97 px) | same |
| Markup | `<a href="#top" aria-label="Viralfind home"><img alt="Viralfind" width height>` | same |

- Never retype or recolour the wordmark. The old "V" mark and the trailing dot go. The `-mono` file is for print only.
- **Header shell, from 900 px:** a floating glass bar 12 px below the top:
  - max 1200 px wide, radius 14
  - `backdrop-filter: blur(12px)`, white at 76 %
  - 1 px `--line` border and a 1 px white inner top highlight
  - This is the only glass on the page (motionsites technique 3).
- **Header shell, on phones:** full width, 60 px tall, same glass.
- **Over charcoal:** when a `[data-ground="stage"]` section crosses the header's bottom edge, the glass turns charcoal at 80 % and the lockup swaps to the dark file. The swap takes 200 ms, or is instant in reduced motion.
- **Favicon:**
  - `viralfind-app-icon.svg` as `rel="icon" type="image/svg+xml"` (the plan's choice)
  - `viralfind-symbol-32.png` as the PNG fallback
  - a 180 px PNG rendered from the app icon as `apple-touch-icon`
  - `theme-color` `#ffffff`
  - a new `og.jpg` with the light lockup over the chart

**Tokens** (`preview/src/styles/tokens.css`). Colours come from the brand README; the two `stage` steps and `--brand-lit` are ours.

```css
:root {
  /* Paper: what the feed shows */
  --bg: #ffffff;
  --paper: #f3f6fd;        /* section tint, cobalt-cast white */
  --ink: #10151d;          /* Cool Charcoal (brand README); 18.3:1 on white */
  --ink-soft: #4a5466;     /* 7.6:1 on white, 7.1:1 on --paper */
  --line: #dce2ee;
  --bar: #c9d3f0;          /* ordinary posts: recede */
  --brand: #315eea;        /* Electric Cobalt (brand README); white text on it 5.4:1 */
  --brand-deep: #2449c4;   /* hover and pressed; 7.4:1 with white */
  --brand-tint: #e5ecfd;
  --out: #ffc629;          /* beat the usual. Text on it is always --ink (11.7:1) */
  /* Charcoal: what Viralfind reads */
  --stage: #10151d;
  --stage-2: #171e2a;      /* panels */
  --stage-3: #1e2735;      /* chips, selected tab, user bubble */
  --stage-line: #262e3b;
  --stage-ink: #e9edf5;    /* 15.6:1 */
  --stage-soft: #a3aec2;   /* 8.2:1: soft text on charcoal */
  --brand-lit: #8eabff;    /* cobalt for text, lines and focus on charcoal (8.2:1). Never a fill */
  --glow: rgb(49 94 234 / .28);
  /* starter names */
  --metal: var(--brand); --haze: var(--paper); --accent-line: var(--brand); --focus: var(--brand);
  /* type */
  --body: "Mona Sans", "Mona Fallback", system-ui, sans-serif;
  --display: var(--body);
  --mono: "Martian Mono", "Mono Fallback", ui-monospace, monospace;
  /* geometry */
  --slant: 17.7deg;        /* the logo box; the page's only angle */
  --radius-stage: 28px; --radius-panel: 16px; --radius-card: 18px; --radius-pill: 12px;
  /* motion: kept from v1 */
  --ease-out: cubic-bezier(.16, 1, .3, 1); --ease-inout: cubic-bezier(.65, 0, .35, 1);
  --t-fast: 200ms; --t-base: 500ms; --t-slow: 900ms;
}
[data-ground="stage"] {   /* every component works on both grounds */
  --bg: var(--stage); --ink: var(--stage-ink); --ink-soft: var(--stage-soft);
  --line: var(--stage-line); --focus: var(--brand-lit); --accent-line: var(--brand-lit);
}
```
Never use `#315eea` as text on charcoal: it measures 3.4:1.

**Type**
- **Mona Sans** (kept: self-hosted, 45 KB, width axis 100–125 % in the file):
  - Headings stay at 112 % width from 900 px and 100 % on phones.
  - Multiples ("8.4×") and prices are the *breakout numerals*: 125 % width, weight 800.
  - Re-subsetting to wdth 75 is not needed: the kinetic move runs from 100 % to 125 %.
- **Martian Mono** (Google Fonts, OFL), for chrome only: panel labels, chips, axis ticks, and "840K · usual 100K".
  - Latin subset, weights 400–500, about 20 KB. Not preloaded, `font-display: swap`, with a `ui-monospace` fallback that uses `size-adjust`.
  - Uppercase, 14 px, +0.04 em tracking, at most 3 words per label.
  - Never used for body copy or the H1.
- **Inter:** the wordmark is outlined Inter Display inside the SVG. Inter is not set anywhere else.

**Depth**
- **Paper card:** white, 1 px `--line`, radius 18, shadow `0 1px 0 rgb(16 21 29/.04), 0 18px 40px -24px rgb(16 21 29/.22)`.
- **Charcoal stage, in three planes:**

| Plane | What it is | How it is built |
|---|---|---|
| 0 Ground | `--stage` | A 48 px hairline grid at 4 % white under a radial vignette; one static `--glow` ellipse at top right; a 2 % grain PNG of 4 KB or less (motionsites technique 11, static) |
| 1 Panel | `--stage-2` | 1 px `--stage-line`; `inset 0 1px 0 rgb(255 255 255/.06)`; radius 16; `0 40px 80px -30px rgb(0 0 0/.7)` |
| 2 Float | One card per panel that overlaps the panel edge by 12–16 px | 1 px `--brand-lit` at 35 % and a deeper shadow |

- **Chrome bar** (every product surface, on paper or charcoal): a 40 px strip with a bottom hairline.
  - Left: the real spark symbol at 14 px and a mono label.
  - Right: one status chip.
  - No fake window dots, URL bar or cursor. Those read as a template.

## 3. Motion (brief for `revamp-motion-director`)

- **Stack:**
  - CSS scroll-driven animation (`animation-timeline: view()`) inside `@supports`.
  - A fallback in `lib/motion.js` for browsers without it (Firefox): a passive scroll listener gated by IntersectionObserver.
  - WAAPI for one-shot animations (the current stack; GSAP stays out).
  - All motion JS together: 25 KB gzipped or less.
- **What may animate:** only `transform`, `opacity`, `clip-path` and SVG stroke.
- **Limits:**
  - Nothing is pinned anywhere (`maxPinnedScreens` 0).
  - No product picture starts invisible.
  - No scrubbed opacity, clip or mask on a cover.
  - Anything off screen pauses.

| # | Moment | Row | Intent | Trigger | Phone, same feel | Reduced-motion frame |
|---|---|---|---|---|---|---|
| 0 | Opening (kept) | demo chart | The data arrives | Load, CSS, 1.4 s: columns rise and the line draws. Text, buttons and multiples are there from the first frame | Same | Finished chart |
| 1 | **The X-ray** (signature) | demo Reader | "Understand the pattern", done by your own scroll | Scrubbed while the Reader passes; tap re-reads | Same, in a 96 px column | Layers apart, labelled and joined |
| 2 | The re-base | baseline | The measuring stick changes, and 516K overtakes 620K | Plays once at 50 % in view (900 ms), then on toggle (450 ms) | Same | The "Vs usual" state |
| 3 | One video, one line | how | One video becomes your idea | The line draws with scroll; the stations play in view | The line runs down the left edge | All stations finished |
| 3b | Kinetic heading | how | "Less scrolling" narrows, "More creating" widens | Once in view, 900 ms | Same, one sentence per line, 100–112 % | Final widths |
| 4 | Into the engine room | mcp | A door opens into the software | The stage opens from inset to full bleed with scroll; the chat plays once in view | Inset 12 px instead of 24 | Open stage, finished chat |
| 5 | The founder settles | founder | A real person, lit by the mark | Once in view, 600 ms | Same | Settled |
| 6 | Plans to scale | pricing | You see the difference before you read it | Bars fill once in view (600 ms); the switch rolls the digits (300 ms) | Same | Bars drawn; digits swap at once |
| 7 | The empty column | closing | Your breakout is the empty slot | Grows from the line with scroll | Same | Full height |
| – | Header ground swap | header | Shows which material you are on | Crossing a stage edge, 200 ms | Same | Instant |

Promise and FAQ are still (plan: motion none). The FAQ animates only its open and close.

## 4. Signature moments (sketched at 390 px first)

**4.1 The X-ray (home signature, demo row).**

*Phone, 390 px:*
- **Layout.** In the Reader body, a 96 × 290 px strata column sits left of the three rows: HOOK, STRUCTURE, ADAPT. Each stratum is level with its row.
- **Frame 0** (Reader top at 90 % of the viewport): the selected cover is whole, its three slices flush. The rows are readable in `--stage-soft`.
- **While scrolling** (Reader top from 90 % to 35 %; view timeline; nothing pinned):
  - The slices separate (gaps 0 → 14 px) and lean back along the logo's 17.7°. The motion director picks rotateX or skew.
  - A 1 px `--brand-lit` scanline with a soft glow passes from top to bottom.
  - As the scanline crosses each slice, that slice's edge lights, a connector draws to its row, and the row label turns from soft to ink.
  - The third slice takes a charcoal overlay of 50 % at most and a marigold dashed edge: *your version*. The picture stays painted.
- **Payoff frame:** three layers with mono tabs (HOOK, STRUCTURE, ADAPT), each joined to its row.
- **Tapping another video or niche:** the layers close (200 ms), the cover crossfades, and the layers reopen (450 ms) to match the current scroll position.
- **Never moves:** the multiple chip, the numbers, the buttons and the chart above.

*Desktop, 1440 px:*
- The strata column is 200 px wide, in the Reader's second column, with the rows to its right. The timeline is the same.
- On load the Reader's top sits at about 75 % of a 900 px viewport, so the first frame shows about 25 % separation: a hint that invites the scroll.

*Build:* three `div`s use the cover's existing `-l.webp` with `background-size: 100% 300%` and positions 0, 50 and 100 %. No new image is needed.

*Measured against:*
- V10.6 "Reel intelligence" card: a static chart with tabs.
- V11: a dashboard frame.
- Sandcastles: a screenshot with "Play video".
- recent.design Stripe Press: objects stacked in perspective, which inspired the strata.

*Why it beats them:* none of them takes a video apart. This page does it to the visitor's own pick.

**4.2 The re-base (baseline).**
- Three columns with their covers as caps.
- In "Most views", heights follow views on one ground, and each column carries a short dashed tick at its own usual views (60K, 80K, 100K).
- Switching to "Vs usual":
  - The columns slide until their ticks meet on one shared dashed line.
  - Heights become multiples, and the part above the line turns marigold.
  - The mono rank numerals re-order, so 516K (8.6×) passes 620K (6.2×).
  - The axis label changes from "VIEWS" to "× USUAL VIEWS".
- "Vs usual" is the default, the final state and the state without JavaScript.

**4.3 One video, one line (how).**
- **The line:** a dashed line draws as the section passes (scroll-linked stroke, from section top at 85 % to section bottom at 60 %).
- **The stations** play once each at 50 % in view:
  1. The wall of posts dims to one lit cover (700 ms).
  2. The beat segments fill (3 × 160 ms).
  3. The marigold idea frame draws (500 ms).
- **Kinetic heading:** "Less scrolling." narrows from 125 % to 100 % width while "More creating." widens from 100 % to 125 %. Each sentence sits on its own line, so long words never collide.

**4.4 Into the engine room (mcp).**
- **The stage opens:** the charcoal ground enters as an inset card (`clip-path: inset(0 24px round 28px)`; 12 px and 20 px on phones). It opens to full bleed as its top travels from 100 % to 30 % of the viewport. Only the background layer is clipped; content never is.
- **The chat plays once** at 50 % in view, 1.2 s in total:
  1. The ask is already there.
  2. The tool card rises 12 px and its three bars rise from the line (300 ms).
  3. The reply appears (700 ms).

**4.5 Plans to scale (pricing).**
- On first view, the bars fill to one shared scale.
- On the region switch, each digit column rolls vertically in 300 ms. The bars do not move, because the limits are the same in both regions.

**4.6 The empty column (closing).**
- One marigold dashed column grows from the dashed line to its full height as the section's top travels from 100 % to 45 %.
- "Your idea" appears in mono at its top once it is fully grown.

## 5. Sections, in plan order

**First phone screen (390 × 844), `CRO-SPEC.md` §5.**

| What, in live text | For whom | Proof | CTA | Inside 844 px |
|---|---|---|---|---|
| "Content intelligence for short-form creators"; H1 "Go viral. Grow faster."; a subhead naming Instagram Reels and usual views | Creators, personal brands and content strategists (`launch.json` audiences) | The working explorer, labelled Sample data | **Get started** (solid) · Try the demo | Category line, H1, subhead, both buttons, the from-price line (₹999 or $19 a month before applicable taxes, not open yet), chart top at 506 px or less with Sample data, one multiple and "usual views", and the charcoal Reader's niche tabs at about 796 px |

**Must-haves carried:**
- S2, S8, S10: header
- S5, S6: footer
- S7: phone bar
- S9: every button
- H1: hero
- H2: promise and the pricing status board
- H3: the demo's niche tabs
- H5: baseline, how, mcp
- H6: demo (the product working) and founder
- H8: founder
- H9: faq
- H10: the email step
- H11: closing

S1, S3, S4, H4 and H7 are dropped for the plan's reasons: there is nothing to put in them.

### header · 0.1 · ≤ 72 px · S2 S8 S9 S10
| | |
|---|---|
| Now | The old "V" mark with a trailing dot, a flat white bar, three links and an outline button |
| Reads as a template | The default SaaS bar, and the logo is no longer the owner's |
| Move | The owner's lockup in the floating glass bar from §2, which changes material with the ground beneath it |
| Measured against | motionsites Asme and Luminex glass navs; V10.6's dark header (which has Log in, cut here) |
| Phone | 60 px full width, lockup 26 px, Get started (outline until the hero button leaves the screen) and the menu |
| Reduced motion | The ground swap is instant |

### hero · 0.5 · motion reveal · H1 H10 S9
| | |
|---|---|
| Now | A large H1, two buttons and the price line on the left; the chart on the right with lavender bars |
| Reads as a template | The text column is right. The chart looks like an illustration, not an instrument |
| Move | H1, copy and buttons stay static, because they are the LCP. The chart becomes an instrument:<br>• a faint cobalt grid with one hairline per 1× of usual views<br>• mono ticks 1×, 4× and 8× on the right edge (desktop)<br>• "USUAL VIEWS" in mono at the left end of the dashed line<br>• ordinary bars in `--bar`<br>• a chrome strip at the chart's top left: spark symbol, Sample data chip, niche name |
| Measured against | V10.6 hero (captured Reels floating on navy beside an analysis card); V11 hero (app window); Sandcastles (app screenshot and "Play video"). Ours is the product working in the first screen, not a picture of it |
| Phone | Plan order unchanged. Sample data and "usual views" sit in the chart's strip, at 506 px or less |
| Reduced motion | Finished chart |

### demo · 1.0 · signature · H3 H6 S9
| | |
|---|---|
| Now | The chart. Under it, a white row of niche pills and a legend, then Hook, Structure and Adapt as three text columns |
| Reads as a template | The analysis looks like a features row: blue headings over grey text. The pills are defaults, and nothing says "software" |
| Move | **The Reader:** a full-bleed charcoal band starting at the chart's ground line, so the chart stands on it.<br>• *Chrome bar:* six niche tabs, 44 px. The selected tab is `--stage-3` with a 2 px `--brand-lit` underline, never a cobalt fill. Then the legend in mono and the Sample data chip.<br>• *Now reading:* the title; "840K · usual 100K" in mono; a mini gauge (`--bar` up to the line, marigold beyond it); the 8.4× chip.<br>• *Body:* the strata column (§4.1) beside three rows. HOOK: hook name and why. STRUCTURE: a beat track with one labelled segment per beat of `structure`. ADAPT: the adapt line.<br>• *End:* "Get started with <niche>" as an outline button on charcoal (the phone bar holds the solid one) |
| Measured against | §4.1 |
| Phone | Tabs in a snap rail; the strata column 96 px wide; the button full width. The Reader is about 540 px, the demo 928 px at most (plan + 10 %) |
| Reduced motion | Layers apart, labelled and joined, with no scanline |

### baseline · 0.9 · ≤ 760 px · H5
| | |
|---|---|
| Now | The heading on the left. On the right, a ranked list of thumbnail, title, views, a marigold progress bar and the multiple, with a "Vs usual / Most views" toggle |
| Reads as a template | A leaderboard widget. The progress bars say "more" but never show why |
| Move | **The re-base** (§4.2) on paper: fin-0, bty-0 and biz-0 as columns with covers for caps. The note and V2's hypotheses line, word for word, sit under the chart with Sample data |
| Measured against | V10.6's "8.4×, typical against sample" bar pair; V11's "Spot the breakout"; Sandcastles' "Find Outlier Videos" step. They state the multiple; this one moves the measuring stick |
| Phone | Three 100 px columns with cover caps; chart 240 px; the titles as a numbered legend with 40 px thumbnails; toggle 44 px; 760 px at most |
| Reduced motion | The "Vs usual" state |

### how · 1.1 · ≤ 1,020 px · H5 S9
| | |
|---|---|
| Now | An indigo flood. A wall of rectangles with four lit covers, a struck-through old way, then three numbered columns (Discover, Understand as three white pills, Adapt as a dashed box) |
| Reads as a template | Three numbered columns: the most common SaaS step pattern |
| Move | **One video, one line** (§4.3), on paper:<br>• *The old way:* three chips styled as dismissed notifications, each with a strike that draws once.<br>• *The wall of posts:* a field of cobalt tiles skewed 17.7°. One lit cover (ai-0, 8.4×, Sample data, "840K · usual 100K") drops out of it onto the dashed line.<br>• *Station 1, Discover:* that lit cover.<br>• *Station 2, Understand:* a small charcoal Reader card with "Result-first hook" and the beat track Outcome, workflow, reveal the result.<br>• *Station 3, Adapt:* a paper card labelled "Your idea" with a marigold dashed empty cover and the adapt line.<br>• Captions are 25 words at most. Get started (solid) and Try the demo end on the line |
| Measured against | Sandcastles "How it works" (four unrelated app screenshots); V10.6's step bento; recent.design Paste (a tilted wall of UI cards); motionsites Glow and Nexora features (titles only, not reviewed) |
| Phone | The line runs down the left edge at x = 20 px and the stations hang from it; the wall strip is 140 px; about 900 px in total |
| Reduced motion | Wall dimmed with one cover lit, line drawn, track filled, frame drawn, heading at its final widths |

### mcp · 0.7 · ≤ 650 px · 65 words at most · no button or link · H5
| | |
|---|---|
| In his drafts | V10.6: logo tiles joined by "via MCP", then a white prompt card pasted onto navy |
| Move | It opens the engine room (§4.4) with a chat window in our own neutral chrome, not ChatGPT's or Claude's interface.<br>• *Chrome bar:* the spark symbol, a dashed `--brand-lit` connector labelled "MCP", then "ChatGPT · Claude" as text.<br>• *User bubble* (right, `--stage-3`): his ask, word for word.<br>• *Tool card* (plane 2, overlapping the window edge): spark and "Viralfind research context", carrying a wordless, `aria-hidden` miniature of the hero chart (three AI & Tech bars on a dashed line, marigold above it).<br>• *Assistant line:* his reply, word for word.<br>• *Under the window:* the status line and "Illustrative request · no live connection.", 14 px, `--stage-soft`, on the same screen as the conversation |
| Measured against | V10.6 and V11 MCP blocks; motionsites Vitara (dark prompt card); v0 AI-chat templates (a pattern family: `library/references/v0` holds no captures). Theirs show a prompt; ours shows our own product inside the answer |
| Words | Title 6, ask 13, context 3, reply 12, status 10, note 5, chrome 3: 52 in total. That leaves 10 or fewer for one clause of his lead |
| Phone | The heading in 3 lines, the lead clause, the window full width with the tool card overlapping its left edge by 12 px; about 630 px |
| Reduced motion | Stage open, conversation finished |

ChatGPT and Claude appear as text only. If the owner wants their marks, V10.6's line "Third-party marks identify intended clients, not endorsement." goes beside them (plan).

### promise · 0.6 · ≤ 506 px · 55 words at most · motion none · H2
| | |
|---|---|
| Now | The heading and three doubts as a ruled list, beside two covers under "Same hook: Belief disruption" |
| Reads as a template | An FAQ list beside a picture pair |
| Move | A quiet sub-stage inside the engine room: ground only, no panel.<br>• *Same shape, different content:* the two covers fit-0 and bty-2, each under a translucent cobalt film cut into three wordless beat segments (`aria-hidden`). The films line up, so the eye sees one skeleton over two different still lifes.<br>• *Label:* "Same hook: Belief disruption" with Sample data.<br>• *The three answers:* a spec plate of three rows, each opening with its first clause in 650 weight. No tags, to keep within the word cap |
| Measured against | V10.6's "Borrow the mechanism, not the content" card |
| Phone | The covers are 64 px wide, side by side under the heading; the plate below; about 480 px |
| Reduced motion | Already still |

### founder · 0.9 · ≤ 760 px · 80 words at most · H8
| | |
|---|---|
| In his drafts | V10.6 and V11: a blue card with two tilted Reel covers and lesson buttons whose arrows lead nowhere |
| Move | **The founder's desk**, on the engine-room ground.<br>• *Portrait:* `rohit-reel-1.webp` upright in a radius-18 frame, never skewed. Behind it, 24 px down and right, a cobalt box in the logo's slant (the mark's own shape, used as light), and behind both, the spark symbol at 5 %.<br>• *Beside it:* name (125 % width, 700 weight), role, and the handle in mono with ↗ to show it leaves the page.<br>• *His line*, large and word for word from lesson 3: "Identify the creative mechanism, not the exact script." It is the page's promise in his own voice.<br>• *The Playbook* as an index panel. Chrome bar: spark, "CREATOR PLAYBOOK" and a dashed "PLANNED" chip. Then chapters 01, 02 and 03 in large outline numerals with readable titles. Each chapter opens in place to its three steps: one open at a time, 44 px rows, usable by keyboard.<br>• *Under the panel:* the status line and the disclaimer at 14 px. The single [needs client input] tag for his background is a dashed chip in the panel chrome |
| Measured against | V10.6 and V11 Playbook cards; motionsites Bloom AI (glass panel) and Nike premium (framed inset). Theirs offer buttons that open nothing; ours open in place, show a real face and claim nothing |
| Words | About 74, with the steps closed |
| Phone | The cover 132 px wide beside name, role and handle; the quote under them; the panel full width with chapters closed; about 740 px; its bottom edge within 844 px of Choose Creator |
| Reduced motion | The backlight box in place and the cover settled. In motion, the box slides in along the slant (600 ms) and the cover settles from 0.96 to 1 scale. It is never hidden |

### pricing · 1.5 · ≤ 1,390 px · 125 words at most · S9 H2
| | |
|---|---|
| Now | Three white cards on a tinted ground, Not open yet chips, credit bars, Growth with a border |
| Reads as a template | The standard three-card table. Each bar sits on its own scale, so it is decoration |
| Move | **Plans to scale** (§4.5), on paper.<br>• *Region switch:* "India · INR" and "Global · USD", styled like the Reader's tabs but on paper, 44 px, India selected on load.<br>• *Two plan modules*, each with a chrome strip: "NOT OPEN YET", and on Growth also "FLAGSHIP PLAN".<br>• *Price:* 125 % width, 800 weight, with the currency sign at 60 % size; "/ month · before applicable taxes"; then the for-line.<br>• *Limits drawn as data:* credits on one shared 0–60 scale (Creator's 25 bar shows Growth's 60 as a ghost tick) and monitored creators on one 0–50 scale; brands and users as counts.<br>• *Growth:* a 2 px cobalt border with a lit top edge, and the solid Choose Growth. Creator's button is outline.<br>• *Status board under the cards:* three rows, each marked with a solid dot (works today) or a dashed ring (planned). Then one line saying both plans include catalog discovery and video and profile intelligence |
| Measured against | V10.6 and V11 pricing (switch, two cards, Flagship label); Sandcastles (dark cards, monthly/yearly switch); motionsites "What Package Fits You" and "Price Calculator" (titles only) |
| Phone | Cards stacked; the first price about 350 px below the section top in both regions (limit 422); about 1,190 px |
| Reduced motion | Bars drawn; digits swap at once |

### faq · 0.7 · motion none · H9
| | |
|---|---|
| Now | The heading on the left, a ruled accordion on the right |
| Reads as a template | A default accordion. That is acceptable here: the FAQ is utility, so the move is in its chrome, not in motion |
| Move | Questions at 112 % width. An open answer drops into an inset with a 2 px cobalt left rule on `--paper`; + turns to × in 200 ms. No index numbers, because the section allows 40 words with every answer closed |
| Measured against | V10.6 and V11 FAQs |
| Phone | A single column of 44 px rows |
| Reduced motion | Opens instantly |

### closing · 0.4 · ≤ 338 px · H11 S9
| | |
|---|---|
| Now | An indigo flood with the heading, a white button and the price line, and ordinary bars along the bottom with a marigold dashed "Your idea" box |
| Reads as a template | A generic CTA band. The device is good; the flat flood is not |
| Move | **The empty column** (§4.6), on charcoal: a horizon of thin ordinary bars on the dashed line, with a static cobalt glow along it. One marigold dashed column rises above the line, empty, labelled "Your idea".<br>Heading on the left, then Get started (solid cobalt), the hero's price line word for word, and the byline "Rohit Khatri · Founder & Creator · @rohitkhatri.ai". The byline carries a 32 px round crop of reel-1 (his face; same file) and sits within 200 px of the button |
| Measured against | V10.6 and V11 closings ("Your next viral video starts here.", which is banned here); motionsites Luminex (light ribbons on black), used for the horizon glow as a still |
| Phone | Heading in 4 lines, then button, byline and price line; the column at the right edge behind the heading's last line; about 340 px |
| Reduced motion | Column at full height |

### footer · 0.4 · S5 S6 S10
- The charcoal ground continues from the closing.
- Dark lockup at 26 px, the one-line description and links to sections.
- V2's prototype note.
- The gap block as one list of dashed chips.
- The phone bar is hidden here.

### Phone bar and email step
- **Phone bar:**
  - Charcoal glass: `--stage` at 88 %, blur 12.
  - A 1 px `--brand-lit` hairline at 25 % along its top edge, so it separates from charcoal stages.
  - The from-price in mono, in the region chosen in pricing (INR before any choice).
  - Get started as the solid cobalt button.
- **Email step:** a bottom sheet on phones, a centred panel on desktop, in charcoal chrome.
  - Chrome bar: spark, "GET STARTED" and a dashed "NOT CONNECTED" chip.
  - One labelled email field.
  - "not connected, nothing is saved or sent" beside the button.
  - It keeps the chosen niche or plan, and the region.

## 6. Facts, claims and gaps

**Verified for this pass**
- `plans.json`: ₹999 / $19 and ₹1,999 / $39; credits 25 / 60; monitored creators 15 / 50; brands 1 / 3; 1 user each.
- `launch.json`: MCP, Playbook and founder text, used word for word.
- `samples.json`: every multiple equals views ÷ usual views. fit-0 and bty-2 share the hook "Belief disruption", and each has a three-beat structure.

**Never on the page**
- A promise of virality, or "Your next viral video".
- "First", "only", "unlike", "exclusive", or "available now" for MCP.
- A definition of a credit, Studio, any tax amount, or "adaptive" outside the FAQ.
- Log in, testimonials, counts, or result numbers.
- @rourke, @kallaway, Sandcastles.

**Images**
- `rohit-reel-1.webp` only. Reel 2 shows Satya Nadella's photo and the Copilot mark (plan).
- The Instagram glyph and "New" chip on his capture stay as they are; no other Instagram interface is added.

**Owner gaps** (footer block, plus one tag in the founder block):
- His background and a portrait
- Contact, company name, privacy, terms
- Trial and refund terms, and what one credit buys
- A trademark check on the name (ViralFindr)

## 7. Build notes
- **Sections:**
  - Remove `sections/creator` (the plan cuts it).
  - Add `sections/mcp` and `sections/founder`.
  - Set `data-ground="stage"` on the demo's Reader, mcp, promise, founder, closing and footer.
  - mcp, promise and founder share one seamless ground, with the grid aligned to the page and no fixed backgrounds.
- **Assets:** the brand SVGs and founder images are already in `preview/public/img/`. Still to render: `apple-touch-icon.png` (180 px) and a new `og.jpg`.
- **Word caps count chrome labels:** mcp 65, promise 55, founder 80, pricing 125, faq 40 with answers closed, page 725. Run the word check after every section.
- **Phone heights to hold** (plan + 10 %):

| Row | Limit |
|---|---|
| header | 72 px |
| demo | 928 px |
| baseline | 760 px |
| how | 1,020 px |
| mcp | 650 px |
| promise | 506 px |
| founder | 760 px |
| pricing | 1,390 px |
| closing | 372 px |
