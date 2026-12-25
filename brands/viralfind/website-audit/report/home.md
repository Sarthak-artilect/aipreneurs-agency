# Home audit: Viralfind live v5 (https://viralfind-preview.vercel.app/)

Audited 2026-12-01. Read-only: pages loaded, scrolled, hovered, focused, pressed and tapped; no form submitted (the sign-up sheet was opened and closed with Escape, nothing typed). Raw numbers and the scripts that made them: `audit/measure/` (`states.json`, `ground.json`, `floor.json`, `counts.json`, `*.mjs`). Competitor is written only as "competitor A" and never named.

**One-line verdict.** The page already sells on a phone where it counts (headline readable in 0.8 s, the action 324 px down, the working product from 489 px, LCP 2.0 s, 0 pinned screens). It loses on four things: the action button's hover on navy bands falls to 2.1 to 2.5 : 1; the hover look stays on after a tap on a phone for all 9 buttons; two solid blue buttons share a phone screen on 14 of 28 stops; and on three of Rohit's six axes (navigation bar, scroll, messaging) it sits below his draft on a measured number. Aesthetics, components and typography are at or above his draft.

---

## 1. Purpose

A creator who found Rohit on Instagram lands here (assumed, SELL-PLAN.json shopper), understands that Viralfind finds Reels that beat their creator's normal, tries the working demo, and taps **Get early access** (it reads **Register interest** on the two plans). Nothing is sold today: the sheet says "Sign-up is not connected yet. Nothing is saved or sent." (audit/pm/live-measure.json). Category `app-saas-landing`, store type `landing`, one page.

## 2. Content and voice

| Check | Finding | Evidence |
|---|---|---|
| Headline | "Go viral. Grow faster." (4 words, owner-kept). Alone it is a slogan and fails the playbook litmus (§2 lever 1); the kicker "CONTENT INTELLIGENCE FOR SHORT-FORM CREATORS" above it and the one-sentence subhead ("Find viral Reels in your niche, uncover what makes them stand out…") carry the category and audience in live text inside screen 1 | source/content/home.md; probe H1 at 129 px |
| Voice | Plain, outcome-first pairs in Rohit's register: "Don't follow the feed. Stand out in it." / "Better ideas. Stronger videos." / "Your next viral video starts here." The mechanism is explained in prose under several headings (definitions of Views, Outlier, Engagement) | home.md sections `bl`, `t1` |
| Honesty | Strong. "Creative observations suggest hypotheses, not proven causes of virality", "Integration preview · compatible clients, tools and access subject to verification", "Billing not open, nothing charged", FAQ "Does Viralfind guarantee virality? No." No reviews, customers, logos or counts anywhere | home.md; counts below |
| Overpromise risk | "Go viral", "Your next viral video starts here" and "Understand how to get your video viral" lean against the owner's own rule (BRIEF-v5 E4: never promise virality). The FAQ answer repairs it, but the FAQ is closed on load | SELL-PLAN.json openQuestions |
| Depth | The outlier idea is told five times (hero feed, features card 2, "Don't follow the feed", how step 2, "Top 1 %"); two sections rank the same Reels with the same 555K / 97K example | audit/pm/live-measure.json (D5) |
| Length | 1,386 words in main at 390 (1,728 at 1440). The playbook's range for a paid landing page is 250 to 725 [UB2]. Rohit's draft: 1,028 at 390 and 1,517 at 1440 | audit/measure/floor.json (`msg.mjs` run) |
| Founder | Present ("Rohit Khatri · Founder & Creator · @rohitkhatri.ai", background lines) but at screen 9.0 of 14.3 on a phone; the byline repeats beside the closing button | live-measure.json sectionsPhone390 |
| Placeholders | 6 visible `[needs client input]` lines, all in the footer (0 above the footer): contact, company, privacy, terms, trial and refund terms, what a credit buys | cro-probe placeholders |

### Counts printed on the live page (rendered DOM text plus the two loaded JS bundles, 2026-12-01)

| Count | Visible text | Whole DOM | JS bundles | Owner wants |
|---|---|---|---|---|
| Competitor A's name | **0** | 0 | 0 | 0 (pass) |
| A tax amount in ₹ or % (GST, or "tax" next to a figure) | **0** | 0 | 0 | 0 (pass) |
| "captured on" / "illustrative" / "fictional sample" / "sample data" | **0** | 0 | 0 | 0 (pass) |
| The words "before applicable taxes", no figure | 4 (hero line, closing line, both plan cards) | | | allowed: no amount shown |

Source: `audit/measure/counts.json`. The facts file `launch.json` still carries a note in its `_competitor` key and an "Illustrative request" string in `mcp.example.note`; neither reaches the page.

## 3. Visual design

Read from `audit/sell-probe/home-live.jpg` (filmstrip, 390 px) and the before shots.

- **Hierarchy.** Kicker, two-line H1 (second line cobalt), one solid pill, one text secondary ("See it in action"), friction line, then a navy-framed product window from 489 px. One clear route through screen 1. Good.
- **Type.** Inter, H1 46 px / 730 / -0.055 em at 390 and 108 px at 1440. Large display, tight tracking, readable lead (17 px at 390, 20 px at 1440). Eyebrow sizes are inconsistent (9, 10, 11, 12 and 14 px) across 16 to 20 eyebrows; 77 text nodes under 12 px at 1440 (all UI inside the demo window).
- **Whitespace and bands.** White / pale `#f3f6fc` / navy bands alternate (navy: "Don't follow the feed", MCP, closing). Cards sit on pale panels with a soft shadow.
- **Images.** Real Reel covers and creator faces (62 images, 3 with alt text, 59 `alt=""`). Real, on brand, and kept.
- **Tier fit.** Clean product-SaaS register, calm. It is not yet "futuristic" (owner's version 2 brief): depth is mostly shadows and one navy window; the signature moment is not there yet. That is the art director's job, not a defect against the floor.
- **Header.** Floating rounded card, 5 links, blue pill CTA only once scrolled; white ghost pill at the top.

## 4. UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| Path to the action | Hero button at 324 px (0.38 screens); header button at 21 px | sell-probe `firstScreen.buy`; cro-probe `anyCta` |
| Floating header as a sticky action | **The probes miss it.** `cro-probe` says "no sticky CTA on the phone after the first screen" and sell-probe `stickyBuyBar:false`, because the bar is a floating card at the top, not a bottom bar. In the filmstrip the header's solid blue button is on screen on tiles 2, 3, 4, 6, 7 and 8 (6 of 8) and white on tile 1. Tile 5 shows no header; the PM's half-screen stops (settled, 900 ms) found it on every stop from 0.5 to 13.5, so tile 5 is read as a frame caught mid-transition. Judged: a sticky action exists from screen 2 on; checklist item 3 is scored on that | home-live.jpg; audit/pm/live-measure.json solidButtonsPerStop |
| One solid action per screen | Fails on 14 of 28 phone stops (two solid cobalt buttons: header plus a section button) and 15 of 20 desktop stops (up to 3). A third solid label, "Register interest in the playbook", asks for a course that is not built | live-measure.json (confirmed against the filmstrip tiles 7 and 8: header plus section button) |
| Honest friction line | "Planned pricing from ₹999 or $19 a month, before applicable taxes · Try the demo without an account" under the hero button and the closing button | home.md |
| Proof near each ask | Hero ask: the working demo with real Reels sits directly under it (rung 1). Asks at 4.12, 6.45 and 7.84 screens are 1 to 5 screens from the founder block (9.02). Plan asks: the plan list is beside them, the founder 1.2 screens above. Closing ask: founder byline beside it | live-measure.json actionTops |
| Trust | No ratings, no logos, no customers (none exist). Founder is the only human proof and sits late. No contact path, company name or privacy/terms (placeholders) | home.md footer |
| Sign-up | One Email field in the sheet. Sheet is honest and has no consent line and no real success state because it is not connected | live-measure.json sheet text |
| Navigation | 5 links plus button (owner floor: 5; playbook: 4 or fewer). Phone: logo + button + 44 px menu | floor.json |
| Mobile | No horizontal page overflow; 0 tap targets under 44 px at 390 (21 at 1440, niche chips 32 px); the demo's tab row scrolls sideways and hides 4 of 7 screens | cro-probe; live-measure.json |
| Pop-ups | None within 8 s | cro-probe overlay: null |

## 5. Technical SEO

| Item | Finding |
|---|---|
| Title | "Viralfind: content intelligence for short-form creators" (specific) |
| Description | "Find viral Reels in your niche, uncover what makes them stand out, and turn creative patterns into original content ideas." (specific) |
| Robots | `noindex,nofollow`: intended on a private review page (Lighthouse SEO 66 for this reason alone, `is-crawlable` fails) |
| OG | `og:image` /og.jpg present; `og:title` "Viralfind: go viral, grow faster" differs from the title |
| Canonical / structured data | None / none (Lighthouse `canonical`, `structured-data` not applicable). For the public page: SoftwareApplication or Organization JSON-LD only with facts held |
| Headings | One H1, 10 H2 (two are product-window headings: "Standout Reels"); no skipped levels checked |
| Alt text | 62 images, 3 with alt, 59 `alt=""`; Lighthouse `image-alt` passes (decorative) |
| Language | `lang="en-IN"` |
| Internal links | Anchors only (one page): How it works, Product, Integrations, Learn, Pricing, FAQ |
| Client-rendered | The crawler saw an empty shell (source/missing.md hand notes); a public page needs prerendered HTML |

## 6. Performance (audit/lighthouse/live-home-*.json, Lighthouse 12.8.2)

| Metric | Phone | Desktop | Note |
|---|---|---|---|
| Performance / A11y / Best practices / SEO | 99 / 100 / 100 / 66 | 100 / 100 / 100 / 66 | SEO 66 = intended noindex |
| LCP | 2.0 s (the hero lead paragraph) | 0.4 s (the H1) | |
| TBT / CLS | 10 ms / 0 | 0 ms / 0.052 | desktop CLS score 0.98 |
| Page weight | 920 KiB (images 834 KiB, 29 requests) | 356 KiB | `uses-responsive-images` est. 121 KiB saving on phone |
| Third-party | 0 requests | 0 | |
| Console errors | none (`errors-in-console` passes; probes list none) | none | |

## 7. Sell path (phone 390 × 844 unless stated)

Gates: `library/pm/gates.json` (landing: length guide 10, no-sell stretch 3, pinned 1, headline 1.5 s) and playbook §9 (stricter proposals in brackets).

| Number | Measured | Limit | Result | Source |
|---|---|---|---|---|
| Headline and a button readable | 0.8 s | 1.5 s | pass | sell-probe `intro.headlineMs` 824 |
| First action in screen 1 | 324 px (0.38 screens) | inside 844 px | pass | `firstScreen.buy.top` |
| First thing with a price | ₹999 at 432 px (probe: 0.3 screens) | in screen 1 | pass | cro-probe `price.y`; sell-probe `firstProduct` |
| Fourth product / products in first 3 screens | not applicable: one landing card, no catalogue | n/a | n/a | sell-probe `cards.total` 1 |
| Longest stretch with nothing to buy | 2.5 screens (1 to 3.5) as the probe counts it; 0 if the floating header's solid button counts | 3 [playbook 1.5] | pass on the gate; fail on the playbook figure when the header is not counted | sell-probe `longestNoSell`; filmstrip |
| Scroll pinned | 0 screens | 1 | pass | `pinnedScreens` 0 |
| Product pictures late or never | 1 judged: 1 on time, 0 late, 0 never | 0 late, 0 never | pass | `images` |
| Page length | 14.3 screens (1440: 10.3) | 10 [playbook 9]; guide, not a gate | fail (soft) | `lengthScreens` |
| Working product starts | 489 px (0.58 screens) | by screen 1 | pass | live-measure.json `appFrameTop` |
| First proof (a real Reel with its multiple) | about 0.6 screens | by screen 2 | pass | filmstrip tile 1 |
| Founder block | 9.0 screens | near the first ask / by screen 3 [PM D3] | fail | live-measure.json |
| Plans start | 10.4 screens | by screen 7 [PM D3] | fail | live-measure.json |
| Header links besides the button | 5 | 4 [playbook DC1]; Rohit's floor 5 | fail on playbook, pass on floor | floor.json |
| H1 words / subhead sentences | 4 / 1 | 12 / 2 | pass | floor.json |
| Copy in main | 1,453 words (PM) | 250 to 725 | fail | live-measure.json |
| Sign-up fields in the first step | 1 (Email) | 2 | pass | sheet text |
| Plans shown | 2 | 4 | pass | home.md |

## 8. Category fit (playbook `app-saas-landing`)

**Proof ladder (§5)**

| Rung | Live page | Where | Status |
|---|---|---|---|
| 1 The product working | Seven working app screens on 18 real Reels, usable without sign-up | hero, from 489 px | answered (strongest) |
| 2 Named customer result with a number | None exist | | open, cannot be filled; do not invent |
| 3 Store or review rating | None | | not applicable |
| 4 Logos or a usage number | None | | open (hide small numbers) |
| 5 Named quotes | None | | open |
| 6 The founder | Rohit Khatri, Founder & Creator, background lines (flagged unconfirmed in `launch.json`) | screen 9.0 and the closing byline | answered late |
| 7 Security, privacy, compliance | Placeholders only | footer | open |

**Objections (§6)**

| Objection | Answered? | Where |
|---|---|---|
| What is it, is it for me | yes | kicker, H1, subhead, niche chips |
| I already use an alternative | partly ("The old way" vs "With Viralfind" block); no compare table | `how` section |
| How long until it works | no | |
| Cost, card, can I leave | cost yes (friction line, plans); card: "No payment is collected"; cancel and refund: placeholder | pricing |
| Is my data safe | no (privacy placeholder; FAQ "do I need to connect my social account" helps) | FAQ |
| Is the company real | founder yes; company name and contact placeholders | footer |
| It is not out yet | yes (status row, sheet, FAQ); the date and what early access gives are not stated | pricing |

## 9. Rohit floor table (his six axes, V13.5.1 against live v5, measured)

Measured with Chrome at 390 × 844 (phone) and 1440 × 900 on 2026-12-01 (`audit/measure/floor.json`, `hdr.mjs`, `more.mjs`, `msg.mjs`, `h2.mjs`). The draft is `source/intake/drafts/rohit-v13.5.1.html`. "v5 at or above" is judged per number and then for the row. Header and rail numbers are in px.

| Axis | V13.5.1 at 390 | v5 at 390 | V13.5.1 at 1440 | v5 at 1440 | v5 at or above |
|---|---|---|---|---|---|
| **1. Aesthetics** (glow, gradient frames, bands, arcs, depth) | 2 radial-gradient layers, 1 linear; 3 ring/arc pseudo-elements; 4 shadowed elements, 0 with a blur of 40 px or more; 1 backdrop blur; bands: hero, white, 2 pale `#f3f6fc`, closing navy `#0b1020` (1 navy band) | 2 radial, 5 linear; 4 arcs; 38 shadowed, 2 at 40 px or more; 7 backdrop blurs; bands: hero, white, navy `#0e1b3d`, white, pale, navy `#0e1b3f`, white, pale, white, navy `#0c1b4b` (3 navy, 2 pale) | 2 radial, 8 linear; 3 arcs; 12 shadowed, 1 at 40 px or more; 1 backdrop; 1 navy, 2 pale | 6 radial, 7 linear; 4 arcs; 52 shadowed, 4 at 40 px or more; 8 backdrops; 3 navy, 2 pale | **PASS** (every depth count equal or higher, 3 navy bands against 1) |
| **2. Navigation bar** | Floating card x 12, top 8, 366 × 60, radius 17, `rgba(255,255,255,.94)` + 18 px blur, border 1 px `#dfe5f0`; shadow .035 → .11 once scrolled; CTA **solid** `#315eea`, 141 × 42, one look at top and scrolled; boxed menu 42 × 42 | Floating card x 16, top 10, 358 × 66, radius 18, `.92` → `.97` + 18 px blur, border 1 px; shadow .06 → .12 scrolled; CTA 169 × 44 **white with border `#d9e1ef`** at the top, `#315eea` once scrolled (two looks); boxed menu 44 × 44 | Floating card x 136, top 12, 1168 × 66, radius 22; 5 links (How it works, Product, Integrations, Learn, Pricing) + solid pill 161 × 40, one look | Floating card x 104, top 12, 1232 × 74, radius 18; the same 5 links + pill 173 × 44, white at top, cobalt scrolled | **FAIL** on one number: the button is not a solid pill at the top (fill vs card 1.0 : 1, border 1.32 : 1, hover 1.08 : 1) and has two looks. Card, links, shadow step, blur and tap sizes are at or above. See conflict note below |
| **3. Scroll** | 12.23 screens; 0 nested vertical scrollers; **0** sideways rails; 0 elements waiting to reveal, no observer; CSS smooth scroll `smooth` | **14.32** screens (+2.09); 0 nested vertical; **2** sideways rails (`.side` tab row 336 px wide with 884 px of content hides 4 of 7 screens; `.filters` 336 / 586); 9 elements at opacity 0 on load, rising 18 to 28 px with staggered delay; `scroll-behavior: auto` | 10.13 screens; 0 rails; 0 reveals | 10.26 screens (+0.13); 0 rails; 14 elements waiting to reveal | **FAIL** at 390 (length, 2 rails, reveals); at 1440 only the reveals differ |
| **4. Messaging** | H1 4 words; 9 H2: 8, 4, 6, 5, 6, 10, 5, 3, 6 words (avg 5.9); 5 outcome pairs; main copy 1,028 words | H1 4 words; 10 H2: 2, 8, 8, 4, 8, 6, 10, 5, 3, 6 (avg 6.0, two of 8 words); 3 of his 5 pairs kept ("Don't follow the feed. Stand out in it.", "Better ideas. Stronger videos.", "Your next viral video starts here."); main copy 1,386 words (+358) | same pairs; H2 words 8, 4, 6, 4, 6, 10, 5, 3, 6; main copy 1,517 words | same 10 H2; main copy 1,728 words (+211) | **FAIL**: 2 of 5 pairs ("Never start from a blank page.", "Find your creative advantage.") are gone and two 8-word H2 ("Everything you need to create winning short-form videos.", "Find the top 1% Reels in every niche.") plus definition prose are added |
| **5. Components** | Cards: 14 px radius, 1 px `#dfe5f0`, white, shadow `rgba(21,46,104,.063) 0 8 26` (the dominant style, 1440); 9 card-like boxes at 390 and 11 at 1440; pale panel `#f3f6fc` 1; chips 8; step circles 3; "Flagship plan" badge yes; MCP chip 20 px radius; ChatGPT and Claude pills 4; closing button radius 8 | Same card style (`14px | 1px #dfe5f0 | white | rgba(21,46,104,.06) 0 8 26`), 9 of them at 390 and 13 at 1440 (29 card-like boxes in all at 1440); pale panels 4 (390) and 8 (1440); chips 14 / 37; step circles 4; badge yes; MCP chip pill; pills 2; every CTA a 999 px pill, 48 to 52 px tall | 11 card-like boxes; chips 8; circles 3 | 29 card-like boxes; chips 37; circles 4 | **PASS** (panel → card → chip layering present, counts higher; badge, step circles and MCP connector present; CTAs are taller and all pills) |
| **6. Typography** | H1 46.8 px / 730 / -0.065 em; H2 31 to 37 px / 700 / -0.05 to -0.065 em; lead 16 px / 400; eyebrow 10 px, +0.065 em; smallest text 7 px (95 nodes under 12 px) | H1 46 px / 730 / -0.055 em; H2 36 to 40 px / 700 / -0.055 em; lead 17 px / 400; eyebrow 11 px; smallest 9 px (39 under 12 px) | H1 108 px / 730 / -0.055 em; H2 53 to 74 px / 700 / -0.055 to -0.065 em; lead 20 px; eyebrow 12 px, +0.09 em; smallest 7 px (149 under 12 px) | H1 108 px / 730 / -0.055 em; H2 59 to 76 px / 700 / -0.055 em; lead 20 px; eyebrow 12 px (also 9, 10, 11, 14); smallest 9 px (77 under 12 px) | **PASS** (same family Inter, same H1 weight and size at 1440, H2 equal or larger, tracking within 0.01 em, smaller text larger than his) |

**Row verdicts: 3 pass (aesthetics, components, typography), 3 fail (navigation bar, scroll, messaging).** Every cell above is a number or a count; none rests on an adjective.

**Conflict to decide (nav bar against checklist ★2).** Rohit's draft keeps the header button solid and identical at all times; in his draft screen 1 therefore holds **two** solid "Get early access" buttons (header plus hero, measured at 390 and 1440). v5 made the header quiet at the top so that screen 1 holds one. Both cannot hold. Options for the PM: (A) follow the floor: one solid header pill in one look, and score the repeated same-label, same-destination buttons as one action; remove the differing asks (the playbook button, the ghost) so no screen shows two different asks; (B) keep v5's quiet-at-top header and take the deviation to Rohit. The audit scores the live page strictly (★2 = 0.5) and recommends A with one look and a visible (not 1.08 : 1) hover.

## 10. Button states: the 9 action buttons (the Get early access hover issue)

Method: Chrome at 1440 (hover by pointer, focus by keyboard, pressed by mouse down) and 390 with touch (tap, close the sheet with Escape, read after 600 ms). Fill-versus-ground contrast is of the button fill against the pixels around it (sampled 14 px outside the button from a real screenshot, mean with min to max in brackets), because the navy bands are gradients, not flat colours. Raw: `audit/measure/states.json`, `ground.json`. The pictures `audit/pm/hover-live-buttons.png` and `hover-live-header.png` agree with the numbers.

Fills: cobalt `#315eea` rest, `#234bd5` hover and pressed. White text on them: 5.36 : 1 rest, 6.91 : 1 hover (both pass 4.5 : 1). Pressed adds `scale(.98)` (the only `:active` rule) and keeps the hover fill, so pressed has no colour of its own. Focus ring (all nine): 2 px solid, offset 3 px, `#315eea` on light grounds and `#8eabff` on navy.

| # | Button, ground | Rest fill vs ground | Hover | Focus ring vs ground | Pressed | After a tap at 390 (sheet closed) | 3 : 1 verdict |
|---|---|---|---|---|---|---|---|
| 1 | Header, top of page (quiet), white card | `#fff` on white 1.0 : 1; border 1.32 : 1 | `#f3f6fc` **1.08 : 1** (change rest to hover 1.08 : 1), raised 1 px | 4.78 (4.24 to 5.36) | = hover, scaled .98 | stays `#f3f6fc`, raised 1 px (ground at 390 1.05 : 1) | **fail** (label text alone is 18.3 : 1) |
| 1b | Header, scrolled, white card | `#315eea` 5.36 : 1 on the card (pixel sample 4.69, 3.94 to 5.36 because of the shadow edge) | `#234bd5` 6.91 : 1 (sample 6.05) | 4.69 | = hover | stays `#234bd5` | pass; but the button has two looks (white, cobalt) |
| 2 | Hero, pale glow `#f2f5ff` | 4.93 : 1 (4.49 to 5.36) | 6.35 : 1 (5.80 to 6.91) | 4.93 | = hover | stays hover look, raised | pass |
| 3 | "Don't follow the feed" band, navy `#111e47` | **3.01 : 1** (2.70 to 3.17) | **2.33 : 1** (2.10 to 2.46) | 7.23 (`#8eabff`) | = hover | stays; at 390 2.45 : 1 (rest 3.16) | **fail on hover**, rest at the line |
| 4 | How it works, white | 5.24 : 1 | 6.76 : 1 | 5.24 | = hover | stays | pass |
| 5 | MCP band, navy `#131f40` | **3.02 : 1** (2.79 to 3.18) | **2.34 : 1** (2.17 to 2.46) | 7.27 | = hover | stays; at 390 rest **2.96**, after 2.30 | **fail on hover**; rest under 3 at 390 |
| 6 | Playbook "Register interest in the playbook", navy `#121f3d` | **3.04 : 1** (2.84 to 3.16) | **2.36 : 1** (2.20 to 2.45) | 7.32 | = hover | stays; at 390 rest 3.14, after 2.44 | **fail on hover** |
| 7 | Plans: Creator "Register interest", ghost on a white card | fill white on white 1.0 : 1; border 1.32 : 1 | `#f3f6fc` 1.08 : 1 | 5.36 | = hover | stays `#f3f6fc`, raised | **fail** (text 18.3 : 1) |
| 8 | Plans: Growth "Register interest", solid, `#f9fbff` | 5.17 : 1 | 6.67 : 1 | 5.17 | = hover | stays | pass |
| 9 | Closing, navy `#0a1844` | **3.20 : 1** (3.07 to 3.27) | **2.48 : 1** (2.38 to 2.53) | 7.69 | = hover | stays; at 390 rest **2.67**, after **2.07** (min 1.87) | **fail on hover**; rest under 3 at 390 |

**What this confirms and corrects in the PM's numbers (audit/pm/live-measure.json)**

| PM claim | Audit result |
|---|---|
| Hovered cobalt on navy is 2.47 : 1 | **Confirmed, with a range.** Against the real gradient band it is 2.33 to 2.48 (mean) on desktop and 2.07 to 2.45 at 390; the PM's 2.47 is the flat `#101b36` figure and is the best case. All four navy-band buttons (including the playbook button) fall under 3 : 1 on hover; the closing band at 390 is the worst (2.07) |
| Rest on navy is 3.18 : 1 | **Corrected.** Rest is 2.7 to 3.27 across the band; at 390 two rest states are already under 3 : 1 (MCP 2.96, closing 2.67). The problem is not only the hover |
| The hover look stays on after a tap on a phone | **Confirmed, and wider:** all 9 buttons (not only the hero) keep the hover fill and the 1 px lift after the sheet closes; the ghost buttons keep `#f3f6fc`. Chrome reports `(hover: hover)` false at 390. The stylesheet does carry a `(hover: hover)` block, so which rules sit outside it was not re-derived here (the PM names them in `hover.rules`) |
| The header change is 1.08 : 1 | **Confirmed.** It also applies to the Creator ghost button (1.08 : 1 hover, 1.32 : 1 border). New: the header has two looks for one action (white at top, cobalt once scrolled) |
| (not stated) | Pressed has no state of its own: same fill as hover plus `scale(.98)`. Focus is fine on every ground (3.9 to 7.7 : 1) |
| (not stated) | The owner's draft is better here on the closing band: its `.closing .btn:hover` turns the button pale (`#edf2ff`, navy-blue text), a far higher contrast against `#0b1020`. It also keeps hover outside a `(hover: hover)` media rule, so the phone sticking issue exists in the draft too |

## 11. Conversion baseline (20-point checklist, live site)

Scores: 1 met, 0.5 partial, 0 not met. Item 14 is awarded on a non-product page.

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 | 1 | Kicker names the category and audience, H1 at 129 px, subhead names Reels, button at 324 px (cro-probe `1★` ok) |
| 2 | ★ | One primary action per screen | 0.5 | 14 of 28 phone stops with two solid buttons; third solid label for a course (live-measure.json) |
| 3 |  | CTA in screen 1, then sticky or repeated | 1 | Hero 324 px; floating header's solid button from screen 2 (filmstrip; the probe's "no sticky CTA" is a false negative for a top-floating bar); repeated every 1 to 3.5 screens |
| 4 |  | CTA wording | 1 | "Get early access →", "Register interest →" state the step; friction line under the button |
| 5 | ★ | Proof within one scroll of every ask | 0.5 | Hero and closing asks have proof; asks at 4.12, 6.45, 7.84 screens are far from the founder (9.02) |
| 6 |  | Objections where they arise | 0.5 | Cost and "not out yet" answered; data, company, trial and refund, "how long" open |
| 7 |  | Price before the ask | 1 | ₹999 / $19 at 432 px, in the hero friction line |
| 8 |  | Risk reversal near the action | 0.5 | "No payment is collected when you join early access" and "nothing charged"; cancel and refund terms are placeholders |
| 9 | ★ | Forms minimal and honest | 0.5 | One Email field, honest "not connected" line; no consent line; no real success state |
| 10 |  | Contact paths real | 0 | `[email and WhatsApp: needs client input]` |
| 11 | ★ | Nothing invented | 1 | 0 reviews, ratings, counts, logos; every figure traced (CRO-SPEC §1); one owner-decision offer (yearly) not in `facts/` (H-5) |
| 12 |  | Navigation short | 1 | 5 links + button (checklist ≤ 7; playbook 4) |
| 13 |  | Cards sell (plan cards, category §3.2) | 1 | Name, who it is for, price, 5 list rows, button, flagship badge, "2.4× the credits · 3.3× the monitored creators" |
| 14 |  | Product essentials in screen 1 | 1 | Awarded: not a product page |
| 15 |  | Speed | 1 | LH phone 99, LCP 2.0 s |
| 16 |  | Thumb zone | 0.5 | 0 targets under 44 px at 390; no action in the lower thumb area; 21 targets under 44 px at 1440 |
| 17 |  | Findability | 1 | 6 niche chips in the demo; plans are the "which one is mine" |
| 18 |  | No dead ends | 0.5 | Page ends on the closing ask; 0 unbuilt links; the main action ends on "Sign-up is not connected yet" |
| 19 | ★ | Bag flow (here: the sign-up flow) works and is measured | 0.5 | Sheet opens, closes, carries the plan context; 42 `data-track` hits (20 distinct events including `signup_submit`); but nothing is saved |
| 20 |  | Funnel accessibility | 1 | Focus ring 3.9 to 7.7 : 1, skip link, reduced-motion CSS, white on cobalt 5.36 : 1, LH accessibility 100 |

**Total 15 / 20.** ★ items below 1: **2, 5, 9, 19** (four of six). ★1 and ★11 are met. Ship bar (17 / 20 and every ★ met) is not reached.

### Must-have elements (PAGE-ESSENTIALS)

| ID | Status | Evidence |
|---|---|---|
| S1 Announcement bar | not applicable | nothing to announce |
| S2 Header | have | logo, 5 links, button, 44 px menu on phones; search, account, bag not applicable |
| S3 Bag drawer | not applicable | the sign-up sheet plays this role (see ★19) |
| S4 Search | not applicable | search lives inside the demo |
| S5 Contact path | missing | placeholder |
| S6 Footer | partial | anchors plus 6 placeholders; no policies |
| S7 Sticky phone bar | partial | floating header button from screen 2; no bottom bar; probes do not count it |
| S8 Title and description | partial | specific title and description, OG image; canonical and structured data missing; noindex intended |
| S9 Events | have | 42 tracked hits, 20 distinct events |
| S10 Honest links | have | 0 unbuilt links; the sheet states "not connected" after the tap |
| H1 Hero | have | category in live text, one primary and one secondary, friction line, product from 489 px |
| H2 Trust strip | missing | none under the hero; the creators strip is product content |
| H3 Which one is mine | partial | niche chips; plans say who they are for; audiences not named on the page |
| H4 Product rail | not applicable | the Reel feed inside the demo is the product |
| H5 What makes it different | have | outlier ranking, worked 555K / 97K example |
| H6 Proof block | partial | real Reels and numbers; founder; no customer proof exists |
| H7 Offers that exist | have | two plans, monthly or yearly, India or Global, status row |
| H8 Founder or story | partial | present, at screen 9.0 |
| H9 FAQ | have | 8 questions |
| H11 Closing CTA | have | with founder byline and friction line |
| H10 Email capture | partial | one-field sheet, not connected |

Count (21 IDs): have 8, partial 7, missing 2, not applicable 4 (S1, S3, S4, H4).

## 12. Issues

IDs are for the direction to cite. Severity: Critical blocks the one action, High fails a ★ item or a floor axis, Medium, Low.

| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| C-1 | Critical | Hover and pressed on every navy band fall under 3 : 1 against the band (2.07 to 2.53); rest is at or under 3 on three bands, under 3 on two phone bands | section 10 | On navy, hover must lighten (the draft's pale hover on the closing band is the model) so the fill keeps at least 3 : 1 against the local ground; pressed needs its own look; check every ground, not one flat navy |
| C-2 | Critical | The hover look and 1 px lift stay on after a tap, on all 9 buttons at 390 | section 10, states.json | Put every hover rule inside `@media (hover: hover) and (pointer: fine)`; style touch feedback with `:active` only; return focus without a sticky look when the sheet closes |
| H-1 | High | One action, two looks and a 1.08 : 1 hover in the header; the header is solid only once scrolled; the Creator ghost has the same 1.08 : 1 hover and a 1.32 : 1 border | section 10 | One look for the header button (solid, the floor) and a hover that steps at least 3 : 1; decide the ★2 reading (section 9 conflict note) |
| H-2 | High | Two solid buttons share 14 of 28 phone stops; a third solid label asks for an unbuilt course | live-measure.json D1 | One solid action per screen (same label and destination counts once); the playbook ask becomes a text link |
| H-3 | High | Scroll axis fails Rohit's floor at 390: 2 sideways rails hide 4 of 7 working screens; 14.32 screens against his 12.23; 9 elements wait to reveal | section 9 | All seven screens reachable without a sideways swipe, length at or under his 12.2 (plan: 11 or less), reveals that never hold back the H1 or a button |
| H-4 | High | Messaging axis fails: 2 of his 5 outcome pairs gone, two 8-word H2, +358 words at 390 | section 9 | Restore his pairs; move definitions into the product window; keep H2 at 6 words or fewer |
| H-5 | High | Claims on the page that `source/facts/*.json` does not carry: "Yearly · 2 months free" with yearly prices (10 × monthly) and "About ₹833 a month"; six FAQ answers; the "Sign-up is not connected yet" state | CRO-SPEC §1 | The owner confirms and the facts file gains these (this audit may not touch `source/`) |
| H-6 | High | Founder, the only human proof, is at screen 9.0; no proof strip under the hero; ★5 at 0.5 | section 8 | Founder byline beside the first ask, founder block by screen 3 |
| H-7 | High | Sign-up saves nothing; ★9 and ★19 at 0.5; blocks paid traffic | live-measure.json | Open sign-up or connect an email list (owner's A or B), then add a consent line and a success state |
| M-1 | Medium | The H1 alone is a slogan; owner keeps it | section 2 | Keep the H1; keep the kicker and the one-sentence subhead in screen 1 |
| M-2 | Medium | Contact, company, privacy, terms, trial and refund and credit definition are placeholders | home.md footer | Client supplies; until then one footer block only |
| M-3 | Medium | Header has 5 links (playbook 4) | floor.json | Follow the floor on desktop; phones use the menu |
| M-4 | Medium | The outlier idea is told five times; 1,386 words in main | D5 | One ranking section; cut to the plan's length |
| M-5 | Medium | The early-access promise has no date and no "what you get" | playbook §3.4 | State what early access gives and when, only if the owner confirms |
| M-6 | Medium | SEO for a public page: client-rendered shell, no canonical, no structured data, `og:title` differs from the title | section 5 | Prerender, add canonical and JSON-LD only with held facts; keep noindex until the owner publishes |
| M-7 | Medium | `uses-responsive-images` 121 KiB (phone) | Lighthouse | Serve phone-sized Reel covers |
| L-1 | Low | Eyebrow sizes 9, 10, 11, 12, 14 px; 77 text nodes under 12 px at 1440 | floor.json | One eyebrow size |
| L-2 | Low | 21 targets under 44 px at 1440 (niche chips, 32 px) | cro-probe | 44 px hit area |
| L-3 | Low | 59 of 62 images have `alt=""` | counts.json | Keep decorative; give the founder portrait and demo screens meaningful alt |
