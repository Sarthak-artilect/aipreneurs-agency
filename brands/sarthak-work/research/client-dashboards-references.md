# Client Dashboard Web References: Sarthak.Work pitch

Researched 2026-10-31. 13 references across 4 groups, a separate UX benchmark of 15 products, and 4 measured teardowns.
The owner's question: how have people made the best dashboards, so that a client feels "this is a pro"?

**Answer in one line:** nobody wins with more charts. The pros pick one real-world instrument (an airport board, a sequencer, a mission console), draw only what they know, and let exactly one thing move.

**How each claim was checked**

| Mark | Meaning |
|---|---|
| **[V]** | Verified on a page fetched on 2026-10-31, or measured by us. The source is named. |
| **[V-self]** | Fetched, but it is the company's own claim. No independent proof. |
| **[3P]** | Comes from a third-party write-up. Treat it as an interpretation. |
| **[U]** | Unverified. Do not rely on it. |
| **[Concept]** | Dribbble or Behance concept work. Pattern-spotting only, never shipped evidence. |

- **Live check** = HTTP status from sequential curl with a desktop browser user agent on 2026-10-31, plus a content fetch where allowed. Nothing was logged into.
- **Awwwards pages** return 403 to curl but loaded through the fetch tool, so award facts come from each site's Awwwards page.
- **Product UIs behind login** were studied only through public docs and marketing pages, and are labelled that way.
- **Measured** = `engine/tools/ref-capture.js` plus a type-and-density probe. Saved in `research/reverse/`.

**Honest note on awards.** Client status dashboards have no award category of their own. We searched Awwwards (dashboard search, Data Visualization category pages 1 and 2), Information is Beautiful 2024 showcase page 1 and Apple Design Awards. CSS Design Awards search did not load (redirected to a 404). What we found:

| Finding | Evidence |
|---|---|
| Real dashboards almost never win. The only awarded ones found are old, or the site has gone. | Viture Dashboard (Honorable Mention 2022) now redirects to the home page. Covid-19 Data Dashboard (Honorable Mention 2020) no longer connects. ENGIE tennis dashboard is Site of the Day 2015. **[V]** |
| The newest "Dashboard" entry has no award: only a nominee with one 4.00 community vote. | The Bluejack Group Dashboard, Awwwards page. **[V]** |
| The Awwwards "Data Visualization" tag is broad. Most winners are marketing sites with data styling. | SSTR is an oil-drilling tools company. Cerebrium is an AI infrastructure site. **[V]** |
| Linear, Mercury, Vercel: no Awwwards product award found. | Awwwards search pages, first results page only. Stripe's awards are for microsites, not the Dashboard. **[V]** |

So the 13 references are **7 with a real award in an adjacent field** (labelled) and **6 named products used by real organisations** (labelled as substitutes). All 13 have checked credibility. The 8th verified award, Bloomberg Billionaires, could not be live-checked (403), so it sits in Considered and excluded rather than being counted.

---

## At a glance

| # | Reference | Group | Country | Credibility | Signature move | Teaches | Live |
|---|---|---|---|---|---|---|---|
| 1 | **Flighty** | C | US | Award: Apple Design Award 2023, Interaction | One line per flight, borrowed from airport boards | Status, ETA | 200 |
| 2 | **Linear** project updates | B | US | Substitute: named product (Salesforce, Figma logos on its home page) | Fixed health vocabulary, staleness drawn in the icon | Status, freshness | 200 |
| 3 | **Vercel** report system + Geist | B | US | Substitute: official published design rules for customer reports | Monochrome; colour only for state | Rules, restraint | 200 |
| 4 | **Basecamp** hill charts | A | US | Substitute: named product and method (Shape Up) | Show position, not task counts | Progress honesty | 200 |
| 5 | **McKinsey Wave** | A | US | Substitute: named platform of a top firm | Six named gates, L0 to L5 | Stage vocabulary | 000* |
| 6 | **Shift 5** | C | US | Award: Awwwards SOTD + Dev, 2 Mar 2026 | Numbered "System Status" panel, 3-colour palette | Futuristic look | 200 |
| 7 | **AI in Design Report 2026** | C | US | Award: Awwwards SOTD + Dev, 26 Aug 2026 | Square-cornered chapters, each with its own colour | Chapters | 200 |
| 8 | **SSTR** | C | RU | Award: Awwwards SOTD + Dev, 16 Aug 2026 | Modular grid, zero-padded numbers, before→after pairs | Numbers as type | 200 |
| 9 | **FT** coronavirus tracker | C | UK | Award: Royal Statistical Society 2021 winner | Dated update note, explains its own scale | Honest live data | 200 |
| 10 | **The Pudding**: On Upward Mobility | C | US | Award: Information is Beautiful Gold 2023 | Each place's story, then its numbers | Editorial pacing | 200 |
| 11 | **NASA Open MCT** | C | US | Substitute: NASA mission software, open source | Compose many views in one place; mobile for off-duty checks | Mission console | 200 |
| 12 | **Teenage Engineering** OP-XY | C | SE | Award: Design S 2012, Good Design 2017 (company) | Greyscale screen, red only for what matters; step sequencer | Matrix, palette | 200 |
| 13 | **Zerodha Kite** | B | **IN** | Substitute: Indian broker, 7.5M+ clients (self-claim) | Under 0.5 Kbps for a full watchlist | Lightness | 200 |

\*McKinsey's main domain did not connect (000) from this machine. Its official mirror `karriere.mckinsey.de` returned 200 and is what we read.

**Price-peer note (read as "scale peers"):** the template's price peers do not apply. There is no price here. The closest peers by scale are **Basecamp** (client access for small teams) and **Zerodha** (the Indian reference). The portal products in the UX benchmark are the other peers.

---

## Reference cards

### 1. Flighty: flight status app
- **URL:** https://flighty.com/ · US · consumer app, 3M+ users **[V-self]**
- **Credibility:** Apple Design Award 2023 winner, Interaction **[V: developer.apple.com/design/awards/2023]**. Adjacent category: consumer status tracking.
- **Moves worth learning**
  1. **One real-world analogy governs everything.** "Those airport boards have one line per flight, and that's a good guiding light: they've had 50 years of figuring out what's important." **[V: Apple, Behind the Design]**
  2. **Plain, specific state strings, not badges alone:** "Delayed 45m", "22m early", "Taxiing for 13m", "New Departure: 8:28pm (was 11:30pm)". **[V: flighty.com]**
  3. **Calm is the goal:** "We want Flighty to work so well that it feels almost boringly obvious." It gets louder only when something goes wrong. **[V: Apple]**
- **Measured:** 96% of characters on the page are `system-ui`. An Apple-award product does not need a web font in its marketing body type. See Measured values.
- **Not verified:** the "15 states" list, the hex colours and pt sizes come from a third-party guide **[3P: blakecrosley.com]**. The split-flap "32 HRS" delay report is visible in our phone filmstrip **[V: reverse/flighty/sheet-phone.jpg]**.
- **Informs:** first screen, project rows, ETA language.
- **Live:** 200, 2026-10-31.

### 2. Linear: project and initiative updates
- **URL:** https://linear.app/docs/initiative-and-project-updates · US · B2B product. Product behind login, studied through public docs, a blog post and the home page.
- **Credibility:** substitute, named product. No Awwwards entry for linear.app found **[V]**.
- **Moves worth learning**
  1. **Small fixed vocabulary:** On track, At risk, Off track. Updates are meant to be short, "closer to a tweet than a report" in the blog's framing. **[V: linear.app/now/how-we-built-project-updates]** (phrase paraphrased by the fetch tool).
  2. **Staleness is drawn in the icon:** a dashed outline means slightly overdue, grey means inactive for a long time, and a state reads "Update Missing". **[V: docs]** We can compute the equivalent from `lastActivity`.
  3. **The latest update sits on the overview, the history one tab away.** This is the same two-layer shape the audit asks for. **[V: docs]**
  4. **Roadmap mini-diagram:** diamonds on a faint track, one red diamond, a hatched overdue zone, on a 390 px screen. **[V: reverse/linear/frames-phone/s005.jpg]**
  5. **Tech feel from SVG and CSS alone:** 243 SVGs, 0 canvas, 0 video on the home page. A 16 px dot-grid loader made of SVG circles animated with CSS `steps(1)`. **[V: measured]**
- **Warning:** Health is a human judgement. Our data has no such field, so we can only show what is computed (Past ETA, not "On track"). The audit found the same gap.
- **Informs:** status vocabulary, freshness, time rail, disclosure.
- **Live:** 200 for docs, blog and home, 2026-10-31.

### 3. Vercel: report rules and Geist components
- **URL:** https://vercel.com/design · https://vercel.com/geist/status-dot · US · developer platform. The design page returns a machine-readable rule set when requested as `text/markdown`; it covers "customer reports, proposals, briefs" for "executives".
- **Credibility:** substitute. It is the closest public document to our exact job: a client-facing evidence page. Used as evidence of a firm's published standard, not as instructions to follow.
- **Moves worth learning**
  1. **"Design in monochrome. Use color only when it adds significant meaning to state, action, or data, and pair it with a non-color cue."** **[V]**
  2. **One organising move per artifact:** "one evidence-bearing organizing move that belongs to its material and could not be transplanted unchanged into an unrelated report." **[V]** This is the definition of bespoke.
  3. **Squint test and text-mask test:** blur the words; hierarchy must still read. **[V]** Use both as review gates.
  4. **Dot rule:** a status dot "animates while BUILDING or QUEUED and goes static once the deployment reaches a terminal state." **[V: Geist Status Dot]** Motion means in-flight.
  5. **Time rule:** relative in scannable rows (`5h`, `Yesterday`), absolute dates past 7 days. **[V: Geist Relative Time Card]**
- **Tension to resolve:** the same doc says "Default to stillness" and bans "cinematic transitions" and "decorative pulsing status indicators". **[V]** Our owner wants futuristic. The reconciliation is in the Verdict: motion is allowed when it carries data.
- **Informs:** palette, colour rules, chart rules, table rules.
- **Live:** 200, 2026-10-31. Marked as a Vercel rule set for Vercel pages, so we take the reasoning, not the brand system.

### 4. Basecamp: hill charts and Shape Up
- **URL:** https://basecamp.com/hill-charts · https://basecamp.com/shapeup/3.4-chapter-13 · US · small-team project tool.
- **Credibility:** substitute, named product and published method.
- **Moves worth learning**
  1. **Counts mislead:** "to-do lists actually grow as the team makes progress", so a count of finished tasks does not equal progress. **[V: Shape Up]** This backs the audit's point that "9 of 27" answers nothing.
  2. **Status without asking:** managers dislike asking because it feels like nagging; they would rather see it themselves. **[V: Shape Up, paraphrase]** That is the page's whole purpose.
  3. **A dot that does not move is a "raised hand".** **[V]** Stillness is information.
  4. **Compare snapshots,** not just the current state. **[V]** Needs history we do not have.
- **Warning:** position on the hill is a human feeling ("how someone feels about the work at that moment") **[V]**. We have no such data, so do not draw a hill. See Table 1.
- **Informs:** what to demote, what not to draw.
- **Live:** 200 both, 2026-10-31. `basecamp.com/features/hill-charts` returned 404.

### 5. McKinsey Wave: transformation tracking
- **URL:** https://www.mckinsey.com/capabilities/rts/our-insights/keeping-transformations-on-target · US · top-tier consulting.
- **Credibility:** substitute, a top firm's named platform. Screens are not public. **[V: article names "proprietary program-management platform, Wave"]**
- **Moves worth learning**
  1. **Named gates, not percentages:** L0 idea → L1 identified → L2 business case → L3 execution → L4 finance check → L5 realised. **[V]** Executives read position by gate name. Our `steps` already work this way.
  2. **Fixed review rhythm:** an "aggressive pace of weekly reviews" against milestones. **[V]**
- **Unverified:** that leaders and McKinsey staff open the same real-time dashboard in meetings (search snippet only; the page could not be opened) **[U]**.
- **Informs:** step naming and the case for gates over percent.
- **Live:** `www.mckinsey.com` 000 (no connection), official mirror `karriere.mckinsey.de` 200, 2026-10-31.

### 6. Shift 5: operational intelligence
- **URL:** https://shift5.io/ · US · defence and transport data.
- **Credibility:** Awwwards Site of the Day + Developer Award, 2 Mar 2026, Non-Linear Studio. Tags include Retro, Data Visualization. Stack listed: Sanity, Astro. **[V: awwwards.com/sites/shift-5]** Adjacent category: B2B data.
- **Moves worth learning**
  1. **"System Status" as a numbered index:** `01. GPS` to `10. FLIGHT DATA LINKS`, in mono, with a dot on the right edge of each row. **[V: text-visible.txt and filmstrip]** This is mission control with no chart at all.
  2. **Three-colour area palette:** grey #B9B9B9 45%, ink #202020 36%, signal #FF5841 19% of painted area. 0 gradients. **[V: measured]**
  3. **Hairline tile grid:** content sits in flush tiles of equal rhythm, each tile a different tone, instead of floating cards. **[V: sheet-desktop.jpg]**
  4. **Scale contrast:** 200 px H1 against 12 px mono on desktop, 64 against 12 on a phone. **[V: measured]**
- **Do not take:** the binary-digit panel. It is decorative fake data, and our rule forbids it. The site is scroll-hijacked; on phones our capture could not move past the hero, so phone behaviour below the fold is **[U]**. 14 MB video and 4.9 MB of 3D are out of budget.
- **Informs:** palette, list treatment, type contrast.
- **Live:** 200, 2026-10-31.

### 7. AI in Design Report 2026
- **URL:** https://stateofaidesign.com/ · US · research report as a site. By Designer Fund and Foundation Capital.
- **Credibility:** Awwwards Site of the Day + Developer Award, 26 Aug 2026. Credits ++hellohello. Built in Framer. Highlighted elements include "Editorial Charts" and "Chapters". **[V]** Adjacent category: data-led editorial.
- **Moves worth learning**
  1. **Each chapter owns a colour:** lilac #CDABFE, sage #D1DDD3, orange #FE7141, acid #F0FF1C over white and black. **[V: measured]**
  2. **Zero corner radius,** across the whole site at both widths. **[V: measured]** It instantly stops reading as a SaaS card kit.
  3. **Chapter opener with an index:** number, title, one paragraph, then a ruled list "In this chapter, we'll cover". **[V: filmstrip]** Maps to our project chapters.
  4. **Big numerals on flat colour blocks:** "900+", "25+". **[V: filmstrip]** Ours would be computed step counts only.
- **Do not take:** 28 MB of video.
- **Informs:** chapters, opener structure, corners.
- **Live:** 200, 2026-10-31.

### 8. SSTR: friction reduction
- **URL:** https://sstr.tech/en/ · Russia · industrial B2B.
- **Credibility:** Awwwards Site of the Day + Developer Award, 16 Aug 2026. "Editorial minimalism with a modular grid". Stack: GSAP, Barba.js, Astro. **[V]** Adjacent category: technical B2B, not a dashboard.
- **Moves worth learning**
  1. **Zero-padded numbering** throughout: 01 to 05. **[V]**
  2. **Before→after pairs as type:** "27 → 14 kN·m", and actual against forecast. **[V]** Our equivalent is `now` → `next` step names. We have no forecast.
  3. **Barba page transitions** make a marketing site feel like an app. **[V: Awwwards highlights]** We have one page, so use the same feel on disclosure.
- **Informs:** numerals, labelling, transitions.
- **Live:** 200, 2026-10-31.

### 9. FT: coronavirus tracker
- **URL:** https://ig.ft.com/coronavirus-chart/ · UK · news data desk.
- **Credibility:** winner, "Explaining the facts", Royal Statistical Society Statistical Excellence in Journalism Awards 2021, for "Covid-19: The global crisis, in data". **[V: rss.org.uk]** The award is for the coverage; this page is one part of it.
- **Moves worth learning**
  1. **Freshness as a first-class line:** "Updated December 23 2022 … This page is no longer being updated daily." **[V]** It says plainly when the data stopped.
  2. **Explains its own scale in plain words,** right on the page. **[V]** Do the same for `week:` bands.
  3. **A named method and sources** section keeps trust high. **[V]**
- **Not checked:** the chart needs JS and was not rendered by us. Its page text was read through curl; that text explains the log scale. How the chart labels its lines is **[U]**.
- **Informs:** freshness language, week precision.
- **Live:** 200 at `ig.ft.com`, 2026-10-31. Frozen since Dec 2022. `www.ft.com` articles return 403.

### 10. The Pudding: On Upward Mobility
- **URL:** https://pudding.cool/2022/11/upward-mobility/ · US · visual essays.
- **Credibility:** Information is Beautiful Gold 2023 **[V-self: pudding.cool/about, linking to the showcase page, which returns 200]**. The Pudding also lists "General Excellence in Online Journalism" 2023 and 2019. Adjacent category: editorial data.
- **Moves worth learning**
  1. **Place, then numbers:** each city gets a street-grid map as its identity before its data appears. **[V]** Each project can have its own small drawn identity from its real steps.
  2. **Figures live inside the sentence,** bolded, with simple ratios. **[V]**
  3. **Section headers act as chapter markers.** **[V]**
- **Warning:** captions that state a conclusion break our "no new words" rule. Keep the pacing, not the commentary.
- **Informs:** chapter pacing, inline numbers.
- **Live:** 200, 2026-10-31.

### 11. NASA Open MCT: mission control framework
- **URL:** https://nasa.github.io/openmct/ · US · mission operations.
- **Credibility:** substitute. Developed at NASA Ames with JPL; software based on it supports several JPL missions **[V]**. Apache 2.0, 13.2k GitHub stars **[V]**. No Software of the Year award found **[V: search]**.
- **Moves worth learning**
  1. **Everything is an object that composes:** "telemetry points can be composed into plots, tables, and other views". **[V]** The same step data can feed the rail, the strip and the totals.
  2. **One place for streaming data, history, timelines and procedures.** **[V]**
  3. **Mobile has a defined job:** "Supporting mobile enables off-duty operators to remotely monitor system state." **[V]** That is our director between meetings.
- **Not verified:** Time Conductor is not named on the pages we read **[U]**. No public screens were studied.
- **Informs:** phone purpose, single data source for several views.
- **Live:** 200, 2026-10-31.

### 12. Teenage Engineering: OP-XY and OP-1
- **URL:** https://teenage.engineering/products/op-xy · Sweden · instruments.
- **Credibility:** OP-1 won a Design S Award in 2012; Pocket Operators won a Good Design Award in 2017. **[3P: Wikipedia, cited awards]** Awards are for hardware. Adjacent category: instrument design.
- **Moves worth learning**
  1. **Greyscale screen, one accent:** graphics are "all grayscale", and red is reserved for recording and parameter locks. **[V: product page, via fetch tool]**
  2. **The step sequencer is a grid of lit cells:** tracks by steps. **[V: product specs]** Our brand × stage matrix is literally this shape, with a real playhead.
  3. **Everything is numbered and labelled like an instrument.** **[V: spec list]**
- **Informs:** matrix, palette.
- **Live:** 200, 2026-10-31.

### 13. Zerodha Kite (Indian reference)
- **URL:** https://zerodha.com/products/kite · https://kite.trade/docs/kite/ · India. App behind login, studied through public pages.
- **Credibility:** substitute. "Over 7.5 million active clients", "over 12 million trades a day" **[V-self]**. No design award found **[V: search]**.
- **Moves worth learning**
  1. **Lightness as a feature:** a full MarketWatch uses "less than 0.5 Kbps". **[V-self]** This suits a director on Indian 4G and our 53 KiB page.
  2. **Plain numbers with few colours around them** for first-time users. **[3P: YourStory, search result]**
  3. **Dense list as the main surface,** not a card wall. **[3P]**
- **Informs:** weight discipline, list density.
- **Live:** 200 both, 2026-10-31.

---

## UX benchmark: what clients and users actually get

These teach structure and reliability, not the look. Group A's portals mostly look alike, which is the opportunity.

| Product | Group | What the client or user sees | Credibility | Lesson | Do not take | Live |
|---|---|---|---|---|---|---|
| **Assembly** (Copilot redirects here) | A | Branded portal: onboarding, invoices, documents, messages; magic-link sign-in | Advertai Marketing, 200+ clients **[V-self]**. Rebrand: `copilot.app` redirects to `assembly.com` **[V]**; the page itself says nothing | No password, one link in | Module grid | 200 |
| **Moxo** | A | Branded portal, "no accounts or downloads", magic links | Citi, Scotiabank, FIS listed **[V-self]** | Link as access suits directors | Workflow chrome | 200 |
| **SuiteDash** | A | "Each Client will see their own data, status and/or files"; dashboards from templates | No named firms; G2 first names only **[V]** | Per-client isolation is table stakes | The template feel | 200 |
| **AgencyAnalytics** | A | White-label "24/7 access to reports, tasks and results"; KPI dashboards | 7,000+ agencies, 4.7 rating **[V-self]** | Scheduled, branded reporting | KPI tiles; we have no such metrics | 200 |
| **Superside** | A | "Go to app" only, no public client view | 400+ brands **[V-self]** | Agencies hide their dashboards | n/a | 200 |
| **McKinsey Wave** | A | See card 5 | See card 5 | Gates | Finance tracking | 000* |
| **Stripe Dashboard** | B | Home with analytics, charts, important notices; customisable widgets; mobile app | Public docs **[V]** | Notices first, then numbers | Widget freedom | 200 |
| **Mercury** | B | Banking home; "Command", "Insights" | 450K+ entrepreneurs **[V-self]**. No formal awards listed **[V]** | Press and customer proof, no fake stats | Volume claims | 200 |
| **Attio** | B | Stage board with next steps; "deals at risk" briefing; stacked Healthy / Watch / At risk chart | 30,000+ customers **[V-self]** | Stage plus next step on one row | Risk scoring; we have none | 200 |
| **Plain** | B | Daily digests, thread summaries | "Hundreds" of teams **[V-self]** | A summary comes before the feed | AI layer | 200 |
| **Raycast** | B | Launcher list, keyboard-first | Named individuals **[V-self]** | Row density | Keyboard UI on phones | 200 |
| **Ramp** | B | Cards, approvals, routing | 85,000 businesses **[V-self]** | Approval routing as sequence | Automation claims | 200 |
| **Vercel Status** (Atlassian Statuspage) | B | One-line verdict; rows; 90 daily bars; legend; past incidents | Live page **[V]** | Verdict, then rows, then history | 90 bars on a phone | 200 |
| **GitHub Status** | B | One-line verdict, a row per component | From the audit benchmark (`audit/report/SUMMARY.md`) | Same | Same | Audit |
| **Zoho Projects Gantt** | A | Time as the main view, lateness visible | From the audit benchmark; Indian vendor | Late work must be visible | Full Gantt: no start dates | Audit |

Roundup rankings ("best premium-polished portal") came from vendor blogs (Agiled, Assembly, SuiteDash), so they were not used as evidence.

---

## Reference catalogues (group D)

| Catalogue | What it gave | Status |
|---|---|---|
| **recent.design** (`catalog.json`, 97) | Candidates: Increase, Family, Mixpanel, Stripe Press, 1Password Vision. No dashboard category; listing data only | Increase checked live: 200; text read, visuals not seen. Others not studied |
| **motionsites** (`catalog.json`, 122) | **0 entries** match dashboard, analytics, chart, HUD or terminal | Not useful here: it is hero and landing work |
| **Mobbin** (public teasers) | Taxonomy has `client-dashboard`, `agency-client-dashboard`, `status-dashboard`, `timeline-history`, `activity-log`, `stepper`, `progress-indicator`, `status-dot`. Public dashboard teaser names Attio, Maze, Deel, monday.com, Shopify among others | Public page only, no login. Full screens need Sarthak's Pro login |
| **Refero** | Nothing fetched | `robots.txt` disallows our agent by name. Manual only, per its README |
| **v0** | Nothing | Folder is empty in this repo |
| **Dribbble** | Search titles only: "Client Project Status App Dashboard" (Danish Khan), "Project Management Dashboard UI Concept" (Mike Taylor for Orizon), "Internal Client Portal Dashboard" (DG Design Studio) **[Concept]** | `/tags/client-portal` returned 202 with an empty body, so no shots were seen. Nothing here is design evidence |
| **Behance** | Nothing | 403. Not bypassed |

**Next step for the art director (needs Sarthak's Mobbin login):** open `web/screens/status-dashboard`, `mobile/ui-elements/stepper`, `web/screens/timeline-history`. 5 minutes. Screenshots go in `research/mobbin/`, internal only.

### Considered and excluded

| Site | Why excluded |
|---|---|
| Bloomberg Billionaires Index | Verified: Gold, Interactive + Most Beautiful, Information is Beautiful 2013 (Research Live, 21 Nov 2013). Live page 403, so no moves could be checked |
| Bloomberg Terminal story ("conceal complexity") | 403 to both curl and the fetch tool. The Terminal analogy stays **[U]** |
| Stripe BFCM Machine | Awwwards SOTD + Dev 8 Jan 2025, HUD over video. **The experience has gone:** `bfcm.stripe.com` now serves a 2025 press release **[V: captured]** |
| Apple Activity Rings | Apple says: "Don't replicate or modify Activity rings for other purposes." **[V: HIG JSON]** Studied as a warning, not a move |
| Nothing OS dot matrix | Red Dot 2023 and 2024 and iF are for hardware **[V: fonearena]**. No award for the OS found. Its dot style is an aesthetic signal only |
| NYT Covid tracker | Pulitzer page returned 403. Award **[U]** |
| Cerebrium (SOTD Sep 2026), State of the Gallery (SOTD Aug 2026) | Awards verified, but marketing and WebGL. State of the Gallery showed no fetchable numbers |
| Viture Dashboard, Covid-19 Data Dashboard | Awarded, but gone (redirect; no connection) |
| The Bluejack Group Dashboard | Real dashboard, nominee only, one vote of 4.00 |
| Plausible public dashboard, Cal.com Open | Both 200, but thin public HTML; not studied, so no claims |

---

## Measured values

`research/reverse/<site>/`: `report.json`, filmstrips, visible text. `type-measures.jsonl` holds the type and density probe. Captured 2026-10-31 IST. Served JS, CSS and HTML stay on this machine (git-ignored) and are study only.

| | Flighty | Linear | Shift 5 | AI in Design |
|---|---:|---:|---:|---:|
| **H1 at 390** (size/line, weight) | 65/71.5, 700 | 38/41.8, 510 | 64/64, 400 | 48/48, 500 |
| **H1 tracking at 390** | -1 px | -0.84 px (-.022em) | -1.28 px (-.02em) | -1.92 px (-.04em) |
| **H2 at 390** | 32/41.6, 700 | 24/31.9, 510 | 20/24, 400 | n/a (H1s used) |
| **Top body sizes at 390** (share of words) | 15 px 60%, 16 px 20% | 12 px 30%, 15 px 25%, 13 px 19% | 12 px 49%, 20 px 37% | 16 px 48%, 15 px 13% |
| **Visible words at 390** | 1,558 | 593 | 522 | 942 |
| **Words in first screen at 390** | 73 | 213 (mostly mock UI) | 47 | 125 |
| **Display font** | system-ui, 96% of characters | Inter Variable | NonSans | Beausite Classic |
| **Mono share of characters** (desktop) | none in top fonts | Berkeley Mono 16%, 2% on phone | AuxMono 69%, 49% on phone | Geist Mono 4% |
| **Main radii** | 20, 12, 8 px | 8, 6, 12 px | 24, 4, 8 px | **0** |
| **Gradients on page** (computed) | 9 | 14+ (list capped at 14) | **0** | **0** |
| **Palette, by painted area** | #FFF 63, #05010D 21 | #08090A 64, #0F1011 21 | #B9B9B9 45, #202020 36, #FF5841 19 | #FFF 61, #000 20, #CDABFE 8, #D1DDD3 5, #FE7141 4 |
| **Text ramp** | black at 80, 65, 50% | #F7F8F8, #D0D6E0, #8A8F98, #62666D | #202020, #B9B9B9, #8B8B8B | #000, 60% black |
| **Main transition** | Framer-driven | 100 ms and 160 ms, `cubic-bezier(.25,.46,.45,.94)` | 200 ms and 400 ms ease-in-out | 200 ms |
| **Notable animation** | Rive, Lottie, Three | 438 elements: `dotIn` 420 ms, scale .4→1. Dot grids in `steps(1)` | GSAP, SplitText, ScrollSmoother | Lenis, Lottie |
| **Video / 3D weight** | 15 MB / 0 | **0 / 0** | 14 MB / 4.9 MB | 28 MB / 0 |
| **SVGs** | 125 | 243 | 32 | 13 |

**What the numbers say**

| Finding | So for this dashboard |
|---|---|
| Linear gets its high-tech feel with 0 video, 0 canvas, 243 SVGs | Our inline SVG limit is not a handicap. It is how the bar is met |
| Flighty's body type is system-ui | No web font needed. This protects the LCP of 1.1 s and the no-third-party rule |
| Shift 5 and AI in Design have 0 gradients | Flat colour reads as more senior than a gradient |
| Linear's phone labels sit at 12 to 13 px, with 15 px for reading | 12 px is the floor for chart labels, 15 to 16 for anything read as a sentence |
| H1 tracking runs -.015 to -.04em across all four | Tight headline tracking is common to all of them |
| Flighty, Shift 5 and AI in Design keep the first screen at 47 to 125 words | v1 is already at 70 words (`metrics.json`), so length is not the problem. Those words are a sentence and a count, with no diagram |
| Linear's fast 100 to 160 ms and the sites' 200 to 400 ms | State changes: 100 to 200 ms. One signature move: up to 420 ms |

**Caveats:** Weight is what was captured in the desktop pass. Linear's JS figure (580 KB) may be undercounted, because long-lived responses can fail to save. Shift 5's phone pass could not scroll. "Painted area" counts layered elements, so treat it as a guide to proportion.

---

## Synthesis

Patterns are numbered for the Design Direction to cite.

| # | Pattern | Seen in | Why it reads as pro |
|---|---|---|---|
| P1 | One real-world analogy | Flighty (airport board), TE (sequencer), Shift 5 (system panel) | The design has an idea behind it |
| P2 | Fixed small state vocabulary | Linear, Geist, Flighty, Wave | Shows a practised process |
| P3 | Time as the main axis | Linear roadmap, Vercel Status, Zoho | The work is date-driven |
| P4 | Monochrome + one signal | TE, Shift 5, Vercel | Colour means something |
| P5 | Honest freshness | FT, Linear, Geist | Earned trust |
| P6 | Two layers: diagram, then record | Linear, Vercel audit path | Respect for 30 seconds |
| P7 | Numbered index | Shift 5, SSTR, AI in Design | Reads like an instrument |
| P8 | Chapters with their own identity | AI in Design, Pudding | Feels authored |

**Verdict.** "Clarity" is the floor, not the idea. v1 is already clear, and the audit shows that is why it reads as basic. The dashboard should feel like **a departure board for one client's work**, in which every mark is real and only live things move.

**Futuristic moves to own (all server-rendered SVG/CSS, plus the existing first-party inline script):**

| # | Move | Category asked for | What it is here | Built with | Phone |
|---|---|---|---|---|---|
| F1 | **The Board** | Chaptered worlds, entry | First screen is a time rail with a live Today needle, then one line per project, airport-board style | Inline SVG; needle set by the existing inline script | Same layout, full width |
| F2 | **Project chapters** | Chaptered worlds | Each project is a chapter with its flight-strip rail as its identity, drawn from its real steps. Chapters open with number, name, rail | Native `<details>`, CSS | Full-width chapters; scroll-snap rail where it helps |
| F3 | **Sequencer matrix** | Scroll-driven transformation | Brand × stage drawn as a step sequencer. A playhead sweeps once across the columns as it enters the view, lighting real cells | CSS delays per cell, one `animation-timeline` or IntersectionObserver | Same grid, in-view trigger |
| F4 | **Split-flap ETAs** | Kinetic type | ETA words and numerals settle once, using `steps()`. Text is real HTML from the first paint | CSS `steps()` on transform only | Same |
| F5 | **Instrument palette** | Stark palette | Near-mono surfaces plus one signal colour, used only for `now` and Past ETA. System mono for numbers. Flat, no gradients | CSS variables, light and dark | Same |
| F6 | **Drawer disclosure** | App-like transitions | A row opens into its record with a fast height and fade, like a native app sheet. All verbatim text lives here | `<details>`; `interpolate-size` where supported, instant elsewhere | Same, 44 px+ targets |
| F7 | **Editorial record** | Shoppable editorial, translated | There is nothing to buy. The record reads like a designed spec sheet: a number, a heading, the exact text. No new commentary | HTML, type only | Same |

**Motion law (this reconciles Vercel's "stillness" with the owner's "futuristic"):** motion must carry data. It may show a state, a position in time, or a change. Only `now` items breathe, as in Geist; done items are still. Every animated element shows its final frame with no JS, under reduced motion and under Save-Data. Total new JS stays small, and v1's 53 KiB page sets the bar.

**Leave out:** WebGL, video, 3D, custom web fonts from a CDN, cursor effects, sound, preloaders, pinned scroll on phones, scroll hijacking, decorative data.

**Decisions needed before build**

| # | Item | Why |
|---|---|---|
| 1 | Commit-per-day strip: approve or drop | `activity-commits.json` holds totals only, not per-day. It needs a new `git log` step, covers 3 of 5 projects, and commits are not on the page today. Brief rule 2 lists `activity`, so confirm commits count |
| 2 | Support check for `animation-timeline` and `interpolate-size` on the iPhone Safari versions in use | Browser support was not tested here **[U]**. Both must be progressive only |
| 3 | Identity layer | Audit fix 5. Credibility lines are in the brief, but there is no photo or role on the page yet |
| 4 | Fix the date logic before any timeline ships | Audit: a timeline will expose the 1 Nov headline issue |

**Sources** (live-checked 2026-10-31 unless marked)
- Awards: [Apple Design Awards 2023](https://developer.apple.com/design/awards/2023/) · [Shift 5](https://www.awwwards.com/sites/shift-5) · [AI in Design Report](https://www.awwwards.com/sites/ai-in-design-report-2026) · [SSTR](https://www.awwwards.com/sites/sstr-friction-reduction) · [RSS 2021](https://rss.org.uk/news-publication/news-publications/2021/general-news/statistical-excellence-in-journalism-awards-2021-w/) · [The Pudding about](https://pudding.cool/about/) · [Teenage Engineering, Wikipedia](https://en.wikipedia.org/wiki/Teenage_Engineering) · [Research Live, Bloomberg](https://www.research-live.com/article/features/winning-is-beautiful/id/4010850) · [Stripe BFCM Machine](https://www.awwwards.com/sites/stripe-bfcm-machine) · [Nothing awards, Fonearena](https://www.fonearena.com/blog/430208/nothing-red-dot-awards-2024-if-design-awards.html) · [Awwwards dashboard search](https://www.awwwards.com/inspiration_search/dashboard/) · [Awwwards Data Visualization](https://www.awwwards.com/websites/data-visualization/) · [Information is Beautiful showcase](https://www.informationisbeautifulawards.com/showcase?award=2024&type=awards)
- Practice: [Behind the Design: Flighty](https://developer.apple.com/news/?id=970ncww4) · [Flighty guide, third party](https://blakecrosley.com/guides/design/flighty) · [Linear docs](https://linear.app/docs/initiative-and-project-updates) · [Linear blog](https://linear.app/now/how-we-built-project-updates) · [Vercel design](https://vercel.com/design) · [Geist Status Dot](https://vercel.com/geist/status-dot) · [Geist Gauge](https://vercel.com/geist/gauge) · [Geist Relative Time Card](https://vercel.com/geist/relative-time-card) · [Hill charts](https://basecamp.com/hill-charts) · [Shape Up](https://basecamp.com/shapeup/3.4-chapter-13) · [McKinsey mirror](https://karriere.mckinsey.de/capabilities/rts/our-insights/keeping-transformations-on-target) · [Open MCT](https://nasa.github.io/openmct/) · [Open MCT about](https://nasa.github.io/openmct/about-open-mct/) · [Apple Activity rings HIG](https://developer.apple.com/design/human-interface-guidelines/activity-rings) · [Kite docs](https://kite.trade/docs/kite/) · [OP-XY](https://teenage.engineering/products/op-xy)
- Signals: [Seven tells, Fountain Institute](https://pages.thefountaininstitute.com/posts/7-tells-that-a-ui-is-ai-generated) · Search results, not opened: [Few on gauges, book review](https://www.smartcville.com/?p=2061) · [YourStory on Kite](https://yourstory.com/2020/11/app-kite-zerodha-speed-simplicity-first-time-stock-trader)

---

## Table 1. Chart-to-data map

Usable width at 390 is about 356 px (v1 margins are 16 to 17 px, `audit/before/phone-fold.png`). Live data today: 5 projects, 27 steps (9 done, 4 now, 14 next), 3 active, 2 queued, a 4 × 6 matrix, 3 distinct ETAs.

| Data we really have | Best forms seen | Phone translation (356 px) | Avoid, and why |
|---|---|---|---|
| **Ordered steps, done / now / next** (4 to 7 per project; **two can be `now` at once**, as in bootcamp) | Flighty route line with a position marker; Linear diamonds on a track; Wave named gates | **Segmented rail:** equal segments, 48 to 87 px each. Done solid, now outlined with a slow breath, next hairline. Shape as well as colour. Name only the `now` step under the rail; all step names on tap | **Single position marker:** fails with 2 `now`. **Percent ring or gauge:** Geist keeps gauges for true ratios, steps are not equal, and Few rejects gauges as wasteful **[3P]**. **Hill chart:** needs a human certainty judgement. **Gantt per step or burn-up:** no step dates or completion history |
| **ETA dates, day or week precision** (`2026-11-01`, `week:2026-11-02`) | Linear roadmap track; Vercel Status day bars; FT plain-language scale note | **14-day rail** at about 25 px a day. Day ETA = point. Week ETA = **7-day band**, never a point. Today needle set at view time. Past ETA = hatched zone (Linear). Same-date items stack in lanes. Beyond 14 days: an edge marker with the date | **Band as a point:** invents precision. **Bars with start dates:** we have none. **Forecast or confidence fans:** no such data. **Month calendar:** 3 dates in 30 cells. **Horizontal-scroll Gantt:** hides the point on a phone |
| **Project status, active / queued** | Flighty's one line per flight; Vercel Status rows; Attio stage board | **Grouped rows** on the Board: filled marker = active, hollow = queued. Group by order, no pills needed. At 8+ projects, group and fold (audit fix 8) | **Donut of 3 vs 2:** two categories need no chart. **KPI tiles** "In progress 3 / Queued 2": v1 has these, the template signal. **Green "On track" badge or RAG:** this field does not exist. Only Past ETA is computable |
| **Brand × stage matrix** (4 rows × 6 columns, 3 states) | TE step sequencer; audit's coverage heatmap; Vercel Status grid | **Sequencer grid:** row name sits **above** its row (long names like "Only What's Needed" would eat the width), then 6 cells at about 56 px. Short `columns` labels at 12 px; tap for `columnNames`. Computed row and column totals. Keep the Kritika Khurana link | **Continuous heatmap gradient:** the states are 3 ordinal values, and Vercel allows gradients only for continuous scales. **Radar or per-brand donut:** no quantities. **Rotated headers:** poor reading on a phone |
| **1 to 5 short items** (services, plan, tags, after-items) | Shift 5 numbered status list; SSTR zero-padded lists; AI in Design chapter index | **Numbered index:** `01 Automate` in mono, heading, exact text, hairline rule. Lives in the drawer. Tags as plain words | **Any chart.** No values exist, so bars or donuts invent quantities. **Icon tiles:** Vercel bans icons in coloured tiles; v1 repeats 3 icons 132 times. **Radar:** implies scores |
| **Last-activity timestamps** (4 values, 1 null) | Geist relative time; Linear dashed and grey staleness icons; FT update line | **Relative** in the row (`5h`, `Yesterday`) at 12 px, absolute date past 7 days and in the HTML as the no-JS fallback. Page-level update line stays. Null shows an empty mark with no invented phrase. Any staleness thresholds must be fixed and stated | **Fake "live" pulse:** this data is static between builds. **Heartbeat line:** needs a series. **Red for quiet:** a queued project is meant to be quiet |
| **Commits per repo per day** (**not yet available**: `activity-commits.json` has totals, active days and first date for 7 repos; 3 of 5 projects; `ai-content` has no git, `rohitkhatri-ai` no sources) | Vercel Status daily bars; TE step row; OP-style lit cells (GitHub-style grid is familiar but not fetched here **[U]**); Few on sparklines as enriched trend **[3P]** | If approved and the generator emits per-day counts: **one 31-cell day strip per project** (not per repo), about 9.5 px a cell with a 2 px gap. Lit or unlit, or 3 levels. Inside the drawer or chapter. Reveal with Linear's `dotIn` stagger. Repo names not shown. **Totals alone can only give** "x commits on y days" as text | **Commit count as a hero KPI:** volume is not value, and clients read it as hours. **Velocity or trend arrows:** needs a defined base. **Smoothed line:** implies continuity between days. **Any strip for projects with no git:** an empty strip reads as idle. **`the-aipreneurs-revamp` commits:** not in the project's `sources` list yet |

## Table 2. Pattern-fit at 390 px

| Pattern | Seen where | Fit | Reason |
|---|---|:-:|---|
| Time rail with Today needle | Linear, Vercel Status | ✅ | Audit's top fix. Fits 356 px at 14 days. Inline script already computes today |
| One line per project | Flighty | ✅ | Replaces "What lands when" and "All projects" in one view |
| Segmented step rail | Flighty, Wave | ✅ | Uses exact data; works for 4 to 7 steps |
| Sequencer matrix | TE | ✅ | Shape already matches 4 × 6; 56 px cells beat the 44 px touch target |
| Monochrome + one signal | TE, Shift 5, Vercel | ✅ | Works in light and dark; no extra weight |
| System and mono number type | Flighty, Shift 5 | ✅ | No request, keeps LCP. `ui-monospace` plus tabular numerals |
| Numbered index | Shift 5, SSTR | ✅ | Good for 1 to 5 items; aligns on a phone |
| Diagram first, text on tap | Linear, Vercel | ✅ | Native `<details>`; hides 58% of words, per the audit |
| Relative time with absolute fallback | Geist | ✅ | Already how v1 works for ETAs |
| Square or small radius, flush tiles | AI in Design, Shift 5 | ✅ | Removes the "13 identical boxes" look |
| Scale contrast in type | Shift 5, AI in Design | ⚠️ | Big numerals work; the headline is a long fixed string, so size must be checked at 5 lines |
| Split-flap settle | Flighty | ⚠️ | Once only, transform only. Must not delay LCP, and words change length |
| Scroll-driven playhead | Shift 5 (GSAP), `animation-timeline` | ⚠️ | Needs a progressive path; 30 to 60 seconds of reading means it must also fire in view |
| Chapter colour per project | AI in Design | ⚠️ | Works with 5 projects, breaks at 8+. Prefer drawn identity to colour |
| Dot-grid activity strip | Linear | ⚠️ | Depends on Decision 1 |
| Swipe rail with scroll-snap | MOBILE-PARITY rule | ⚠️ | Hides projects off-screen in a 30-second read; use inside a chapter, not for the main list |
| Staleness in the marker | Linear | ⚠️ | Thresholds must be stated, and queued work is quiet by design |
| Ring or gauge | Geist, Apple | ⚠️ | Allowed only for a true ratio, must not look like Activity Rings. A segmented rail is better |
| KPI tile row | AgencyAnalytics, v1 | ❌ | Answers nothing; the template signal |
| Health score or RAG | Linear, Attio | ❌ | Field does not exist; brief rule 2 |
| Hill chart | Basecamp | ❌ | Needs a judgement we do not have |
| Gantt | Zoho | ❌ | No start dates or durations |
| 90-bar history | Vercel Status | ❌ | No history, and too thin at 356 px |
| Burn-up or trend chart | Attio | ❌ | No time series for steps |
| Multi-panel console | Open MCT, Bloomberg | ❌ | Desktop idea; on a phone it becomes a long card stack. Take the discipline, not the layout |
| WebGL or video hero | Shift 5, Flighty | ❌ | Breaks the budget and the no-third-party rule |
| Caption stating a conclusion | Vercel, Pudding | ❌ | New words are limited to neutral labels. Labels can name, not judge |

## Table 3. "Reads as pro" signals

### 3a. Craft moves that make it feel senior and bespoke

| Signal | What to do here | Evidence |
|---|---|---|
| One governing idea | A departure board, not "a dashboard" | Flighty quote; Vercel "one evidence-bearing organizing move" |
| The first screen is the argument | The rail, not a count | Vercel: "The first viewport is the argument"; audit |
| Bespoke geometry from real data | Rails and grids drawn from each project's actual steps, so no two look alike | Vercel: "could not be transplanted unchanged"; Pudding street grids |
| Nothing invented | Only computed marks; an empty state stays empty | Brief rule 2; Vercel: "leave unsupported gaps honest" |
| Colour has a job | One signal colour used for `now` and Past ETA, plus a shape cue | Vercel; TE red rule |
| Precision is shown as it is | Week ETAs are bands, day ETAs are points | Our data; FT scale note |
| Own the bad news | Past ETA is shown plainly and stays visible | Flighty "We really have to shine when things go awry"; FT note |
| Freshness is stated | One dated update line, in the same place | FT; Linear |
| Aligned numerals | Tabular figures; shared columns across rows | Vercel; Linear (tabular text measured) |
| A tight type system | 3 to 4 sizes, 12 px floor, tracked-in headline | Measured table |
| Fewer boxes, more hairlines | Rows and rules. A chart is not a card | Vercel lists "a dark rounded rectangle around every chart"; AI in Design radius 0 |
| Direct labels, not legends | Write the name beside the mark | Vercel: "Prefer direct labels to legends" |
| Passes the squint test | Hierarchy reads with words blurred | Vercel |
| Calm by default | Only `now` moves; done is still | Geist; Flighty "boringly obvious" |
| Fast, physical response | 100 to 200 ms on tap, press scale .97 | Linear measured; MOBILE-PARITY |
| Text alternative for each chart | A semantic table or text behind each SVG | Vercel; v1's `.sr` text |
| Authorship and privacy | A named author, the exact credibility lines, the private-link note | Vercel masthead rule; brief rule 3; audit fix 5 |
| Speed is part of the craft | Keep 100/100, about 53 KiB | Kite 0.5 Kbps; audit |

### 3b. Signals of an AI-generated or template dashboard: avoid all of these

Tells below come from opinion pieces and a design rule set. Nobody has measured how common they are. **Vercel** rows are from a firm's published rules; **Tells** is the Fountain Institute list; others are noted.

| Signal | Why it reads as template | Source | v1 today? |
|---|---|---|---|
| Row of identical KPI cards | Fits any business | Community guides; audit | **Yes:** 3, 2, Today tiles |
| A count as the biggest thing on screen | Number with no decision | Audit | **Yes:** "9 of 27" |
| Purple-to-blue gradients | The default of the tools | Tells | No |
| Gradient on status or text | Marketing, not telemetry | Vercel; community guide | No |
| Glow, aurora or glass | The "dark mode glow-up" | Tells; Vercel | No |
| Cards on cards | The default container | Tells | Partly: 13 identical boxes |
| Multicoloured side tabs | Decoration posing as a system | Tells; Vercel "colored side rails" | No |
| Status dots on everything | Dots that say nothing | Tells; Geist limits them | No |
| Emoji or icons as decoration | Filler; icon tiles | Tells; Vercel | Partly: 3 icons 132 times |
| Pills for ordinary metadata | Kit look | Vercel | Check in build |
| Neon, many accents | No dominant colour | Tells | No |
| Default Inter with one hard shadow | Stock look (system fonts are a choice; the issue is having no system) | Community guides | Check in build |
| Donut for two categories | Chart because a chart was expected | Vercel: "charts only for relationships that become faster to understand visually" | No |
| Made-up health or score | The worst one: a false claim to a client | Brief rule 2 | No |
| Fake live data, tickers, binary digits | Theatre | Vercel; Shift 5 is the warning | No |
| Pulsing dots on everything | Implies activity that is not happening | Vercel | No |
| Reveal-on-scroll on every block | Stock animation, slows reading | Vercel | No |
| Generic greetings and labels | "Welcome back", "Overview" | Not sourced; our judgement | No |
| Round-number perfection | 80%, 100% bars | Brief: no uncomputed percentages | No |
