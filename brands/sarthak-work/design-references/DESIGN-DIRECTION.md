# Sarthak.Work — Design Direction: **What Lands When**

> Status: **approved**, 2026-10-31. Every agent building this page reads this file first. It locks only when the owner approves it.
> Facts come only from `../source/`. Research: `../research/client-dashboards-references.md` (patterns P1-P8, moves F1-F7, Tables 1-3). Audit IDs (`H-n`, `OD-n`): `../audit/report/home.md`.
> Engine terms translated: this is a private status page, not a store. No Google Fonts, no GSAP, no Shopify port. Output is server-rendered inline SVG/HTML/CSS from a Node generator, with a small first-party inline script and zero third-party requests (`BRIEF.md` rule 4).
> Sketches (real data, scratch HTML, not a section build): `sketches/landing-phone-390.jpg`, `sketches/landing-desktop-1440.jpg`. Numbers marked *sketch* below were measured from them.

## 1. Concept

**What Lands When.** Every step of the viewer's work is one physical tile. Scroll, and all the tiles leave their project rows and land on a calendar: done work piles up on the left, and every remaining step stacks on the date its project is due.

The same 27 marks answer two questions. Before the scroll: **where is each project?** After it: **when does the rest land?**

```
  390 px, first screen                 390 px, one scroll later
  AIpreneur School bootcamp   Today         10
  ■ ■ ■ ◧ ◧ □                               ◧
  AIpreneurs.com website   Tomorrow    9    □
  ■ ■ ◧ □ □ □                          ■    □
  Brand revamps...         Tomorrow    ■    □
  ■ ◧ □ □ □ □ □               ──▶      ■    ◧
  rohitkhatri.ai website  Next week    ■    □  5 ░░░░░░░░░░░░░░
  ■ □ □ □                              ■    □  ┌──────────────┐
  AI content production   Next week    ■ 3  □  ├──────────────┤
  ■ ■ □ □                              ■ ◧  □  ├──────────────┤
                                       ■ ◧  □  ├──────────────┤
                                       ■ □  □  └──────────────┘
                                       ─────────────────────────
                                       Done 31  1   Week of 2 Nov
```

### The hinge, from this data

| Evidence | File |
|---|---|
| The owner's own verb is "land": "Bootcamp page lands today. AIpreneurs V2 and brand outreach land tomorrow." | `source/data/viewers.notoken.json` |
| The page already has a heading "What lands when" | `build.js:67`, `audit/before/desktop-full.png` |
| All progress data is ordered steps with no dates: 27 steps, 9 done, 4 now, 14 next | `source/data/projects/*.json` |
| All time data is one date per project, never per step: 3 distinct ETAs, and `week:` means a 7-day span | `eta` in the same files |
| So the data has two axes that have never met: **order** and **time**. v1 prints them as separate lists | Audit H-4, H-9 |
| v1 draws the whole portfolio as one 12 px bar, 0.3% of the page | `audit/before/metrics.json`, audit table |

A step cannot be given a date, so a Gantt would lie. What is true: a step not yet done has to land by its project's ETA. That is the only honest junction of the two axes, and this concept is built on it.

### Three concepts

**A. What Lands When (picked).** Described above.
- **Hinge:** steps vs dates, in the owner's own verb.
- **Signature:** The Landing. All 27 tiles travel from rows to a calendar as the reader scrolls.
- **Palette:** cool paper, graphite, one blue for `now`, one vermilion for late.
- **Risk:** it makes Sun 1 Nov visibly tall: 10 steps due tomorrow (OD-15).

**B. The Docket (rejected, can be chosen).** Hinge: one named reader and an authored private deliverable.
- **Evidence:** one `name` and own `headline` per viewer (`viewers.notoken.json`); "Private link for Rohit Khatri. Please do not forward." (`build.js:243`); `<title>` carries his name; "The link is the key" (`../sarthak-work-site/CLAUDE.md`).
- **First screen:** a closed docket addressed to the viewer. The name is set large. Under it, a stack of sheets seen edge-on, one sheet per project in ETA order, each edge showing that project's tile row. Sheet thickness is its step count.
- **Signature:** The Peel. Each scroll lifts the top sheet off the stack, so the stack gets thinner by one real project and the sheet opens as a full record. The last sheet leaves the private-link note. On a phone, the stack is a sticky panel no taller than 40% of the screen.
- **Palette:** manila `#E8DCC0`, carbon blue `#27367C`, a stamp red for Past ETA. **Type:** an inlined serif, about 12-15 KB per weight (estimate, not measured).
- **Risk:** it depends on identity that does not exist yet (OD-12), so today the cover is a name and nothing else. It reveals projects one at a time, which fights a 30-second read. It has no time axis, so audit fix 1 needs a separate view. Paper skeuomorphism can read as a theme.
- **What changes if chosen:** §2 palette and type; Board and Landing merge into the stack. The rest of §5 holds.

**C. The Line (rejected, can be chosen).** Hinge: every record already splits into behind and ahead.
- **Evidence:** every project has `lastDone` and `pending`, and every step is done, now or next (`source/data/projects/*.json`).
- **First screen:** the same project rows, left-aligned on step 1, in two tones of graphite.
- **Signature:** The Tumblers. Scroll slides each row sideways like a lock tumbler until every project's done/not-done boundary sits on one vertical line. The page then splits at that line: dark behind, light ahead. `lastDone` hangs left of the line and `pending` right of it, all the way down the page.
- **Palette:** graphite `#17191C` against cool white, one lime `#D4FF3A` line that only appears on the dark side. **Type:** system stack.
- **Risk:** with today's data the largest slide is 2 tiles, about 94 px at 390 (done runs from 1 to 3), so the motion is small. Time stays unsolved, so the audit's top fix needs a second chart. The split fights OS-driven light and dark. Six done and six ahead would halve tile size.
- **What changes if chosen:** §2 palette; Landing replaced by a time rail; Board behaviour. Drawers, matrix and field map hold.

### Why A

| Test | A. What Lands When | B. The Docket | C. The Line |
|---|---|---|---|
| Is the motion carrying data? | Yes: every tile ends at a real, computed place | Partly: sheet count is real, the peel is not | Yes: alignment is computed |
| Size on a 390 px phone | 22.4% of pixels change, median tile moves 175 px (*sketch*) | Large (not sketched) | About 94 px at most |
| Fixes audit's top item (time axis, H-4) | Yes | No | No |
| 30-60 second read | Answer is on the first screen, scroll adds to it | One project at a time | Good |
| Works today with no owner input | Yes | Weak until OD-12 | Yes |
| Handles 1, 8+, all-done, past ETA | Yes, §5.7 | 8+ is a thick stack | Many done + many ahead shrinks tiles |
| Screenshot test | A tower of real work on a calendar | A nice cover | A split page |

### Where this disagrees with the research verdict

The verdict was "a departure board for one client's work". Taken: one line per project, Today needle, plain state words, near-mono palette. Changed:

| Research said | This direction | Why |
|---|---|---|
| Departure board as the idea | Rows are only the first frame | A board is a list. It would be a better v1, with nothing the reader drives. "Departure" is also not his word: his data says "lands" |
| One signal colour for `now` and Past ETA (F5) | Two: blue for `now`, vermilion for late | Four `now` tiles in an alarm colour would make normal work read as an emergency. Audit H-3 also asks for a dedicated late token |
| No web font needed | One subset face, inlined, 5.4 KB in the page | Measured cost below, with a drop rule. A system stack gives no authorship, which is H-5's complaint |
| Project chapters (F2) | No third list. Rows open in place | Chapters would list the five projects a third time (H-9). The chapter structure is 01 All projects, 02 What lands when, 03 Brand by brand |
| 14-day horizontal rail at 25 px a day | Same rail, but stacks rise from it, and a week ETA lands on a band 7 days wide | Band width shows precision; the tile stays one square |
| Scroll-driven needs `animation-timeline` (Table 2) | Not used | A small script is simpler and needs no Safari support check. This closes research decision 2 |

Kept unchanged: no pinned scroll on phones, no WebGL or video, motion must carry data, sequencer matrix (F3). Split-flap ETAs (F4) and the sequencer sweep were cut in the motion plan (§4).

### Where the "ahead of the market" feel comes from

| Pattern | Shows up as |
|---|---|
| P1 one analogy | Landing on a calendar, in the owner's verb. Not a generic dashboard |
| P3 time as an axis | The Landing, plus the first-screen rail |
| P4 mono + signal | Graphite solids, one blue. Colour only means state |
| P5 honest freshness | "Updated ..." stamp with computed age, headline tied to its date |
| P6 two layers | Diagrams first, verbatim record on tap |
| P7 numbered index | Plan and services as `01 Automate` |
| Vercel "could not be transplanted" | The tower's shape is this viewer's real work: no two viewers get the same picture |
| Linear (0 video, 243 SVGs) | High-tech feel from flat geometry alone |

**Gap this owns:** the audit's four benchmarks are general software. None redraws one client's own work into a picture made for them.

**Never:** KPI tiles, gauges, rings, hill charts, Gantt bars, RAG badges, gradients, glow, glass, side tabs, pulsing on anything except `now`.

## 2. Tokens

There is no logo, photo or brand colour to sample (`source/missing.md`). Lineage is v1 only: its paper `#f3f2ee` cools to `--bg`, and its blue `#2a78d6` pushes to a stronger ultramarine. Refero could not be used (`library/references/refero/README.md`: robots.txt names our agent, catalogue empty), so proportions were checked against the measured systems in the research instead: Shift 5 (three colours, 0 gradients) and Teenage Engineering (greyscale plus one accent).

```css
:root {
  color-scheme: light dark;
  /* Light: printed instrument card */
  --bg: #EEEFEA;          /* paper, v1's warm grey cooled */
  --ink: #0D1013;         /* graphite: text and done tiles */
  --ink-2: #474C52;       /* secondary text */
  --rule: #7C8187;        /* not-started outline, axis ticks */
  --line: #C9CBC6;        /* hairlines, not a state colour */
  --haze: #E3E5DF;        /* week band and open-drawer surface */
  --now: #3A5BFF;         /* in progress only */
  --late: #C8310A;        /* Past ETA only */
  --focus: #3A5BFF;

  /* Type */
  --display: "B612M", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  --body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  /* Motion */
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-state: cubic-bezier(.25, .46, .45, .94);
  --t-fast: 120ms; --t-base: 200ms; --t-sig: 420ms;

  /* Tile geometry */
  --tile: 44px; --tile-gap: 3px; --gutter: 16px; --radius: 0;
}
@media (min-width: 900px) { :root { --tile: 52px; --gutter: 24px; } }
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0B0D10; --ink: #ECEEEA; --ink-2: #A9AEB3; --rule: #7A8087;
    --line: #262A2F; --haze: #15181C; --now: #4F6BFF; --late: #D9481F; --focus: #7C93FF;
  }
}
```

**Starter name map** (`preview/src/styles/tokens.css`): `--bg` = `--bg`, `--ink` = `--ink`, `--metal` = `--now`, `--haze` = `--haze`, `--accent-line` = `--rule`, `--focus` = `--focus`.

**Dark is designed, not inverted** (H-19): the Done pile becomes a bright tower on near-black, the strongest frame on the page.

### Dataviz discipline

Computed WCAG contrast. Target is 3:1 for non-text marks (1.4.11).

| Pair | Light | Dark | Pass |
|---|---|---|---|
| Done tile / page | 16.5 | 16.7 | Yes |
| In-progress fill / page | 4.4 | 4.5 | Yes |
| Not-started outline / page | 3.4 | 4.9 | Yes |
| Late / page | 4.7 | 4.5 | Yes |
| Done / in progress (adjacent tiles) | 3.7 | 3.7 | Yes |
| Done / late (adjacent tiles) | 3.5 | 3.7 | Yes |
| Secondary text / page | 7.5 | 8.7 | Yes (AA) |
| Now / late | 1.1 | 1.0 | **No, by design.** Same lightness, different hue. They are told apart by shape: half fill vs hatch + ▲ |

| State | Shape (holds in greyscale) | Colour |
|---|---|---|
| Done | Solid square | `--ink` |
| In progress | Outlined square, left half solid | `--now` |
| Not started | Hollow outline | `--rule` |
| Late (added on top of the step's state) | 45° hatch across the tile, plus a ▲ beside the label | `--late` |
| Week ETA | Square tile at the left of a flat band 7 days wide with a 1 px `--rule` top edge, band as tall as the stack, on the rail too. Hatch is reserved for late | State colour + `--haze` band |

**Rules**
- Direct labels, not legends. The first row of the Board brackets its own tiles: "Done", "In progress", "Not started", in v1's words.
- Stack totals sit on the stacks.
- 12 px floor for chart labels, 15 px for sentences.
- Each chart has a text equivalent in the HTML (`.sr` table or list).
- **No chart that needs data we lack:** no step dates, no durations, no history, no forecast, no percentages, no effort, no commit strip (OD-14). Stacks count steps left against an ETA. They do not say the steps will or will not be done.

### Type

| Role | Face | Size at 390 / 1440 | Notes |
|---|---|---|---|
| Next-delivery word | B612 Mono Bold | 60 / 112 px, line-height 1.12, tracking -.05em | Fit rule below |
| H2 / tower totals / ETA words | B612 Mono Bold | 22 / 26, 26 / 32, 13 / 14 px | |
| Project names, sentences | System stack | 15 px, names weight 600 | Names stay one string (isolation test) |
| Chart labels, `3/6`, dates | `ui-monospace`, tabular | 12 px | No font cost |
| Desktop headline | System stack | 22 px, tracking -.01em | |

**Why B612 Mono:** it was made for aircraft cockpit displays, for reading status at a glance. That is a real link to a page about what lands when, and it is not a default. OFL licence, no Reserved Font Name (`OFL.txt` read). Keep its copyright in the font's name table.

**Byte cost, measured** (pyftsubset, basic Latin, `tnum` + `kern`, no hinting):

| File | woff2 | Inlined as base64 |
|---|---|---|
| B612 Mono Bold, full basic Latin | 7,100 B | 9,468 B |
| Wordmark, ETA words, all dates, digits, the H2s, at 1000 units per em | 4,080 B | **5,440 B** |

Use the second, the commands are in `font.js`. Base64 barely gzips, so this adds about 4 KB to transfer, and the HTML gz budget needs it. The face has no `tnum` or `kern` table, so dropping those features costs nothing. **Trade:** drawer H3s and future strings are not guaranteed a glyph. One that misses, such as `V` or `:` in today's drawer titles, falls back to `ui-monospace` Bold for that letter, in 13 px type. Nothing breaks.

**It must be inlined, not a file.** `test-isolation.js` compares the exact output file list, and a font file would fail it.

**Drop rule:** if Lighthouse LCP passes 1.3 s on mobile or CLS leaves 0, delete the `@font-face`. The stack falls back to `ui-monospace` and nothing else changes. This is an owner decision (§6).

**Fit rule for the big word:** mono makes this exact. `size = min(60, floor((width - 64) / (.60 × chars)))`, where .60 is the .65em advance after tracking. Today 60, Tomorrow 60, Next week 54, Past ETA 60, Sat 31 Oct 49, Week of 2 Nov 37 px. The box height never changes, so a word swap cannot cause layout shift.

**Wordmark:** text only, `Sarthak.Work`, B612 Mono Bold 17 px, tracking -.03em. The period is pulled in, `margin:0 -.2em 0 -.1em`, so the name reads as one word; `<title>` keeps `site.name` unbroken. No logo exists, so none is drawn. Favicon: an inline data-URI SVG of three tiles (done, half, hollow), which fixes H-24. It is a neutral mark, replaceable under OD-12.

## 3. Motion principles

| Rule | Value |
|---|---|
| **Motion law** | Motion carries data: a state, a position in time, or a change. If it carries none, it is cut (§4.1) |
| **Reading law** | Motion never touches text, counts or totals. Names, ETAs, `3/6` and stack totals are correct and static from the first frame. Nothing waits for a scroll |
| **Tone** | Mechanical and exact, like a sorting frame or a relay. Tiles run on right-angled paths. No bounce, no float, no curve |
| **Speed** | State changes 120-200 ms. The Landing is scrubbed by scroll at constant speed, not timed. Needle 420 ms |
| **One hero moment** | The Landing. Three quiet moments support it. Only `now` breathes. Done is still (Geist rule) |
| **No pin** | On any width. The rail makes a pin unnecessary: tiles run through empty page space, so nothing has to hold still |
| **Stack** | First-party inline script, no library, no IntersectionObserver, no `animation-timeline`. One scroll listener with rAF (`scroll` cannot be cancelled, so `passive` adds nothing). Scroll position maps to a pure function, so any scroll position gives one exact frame |
| **Properties** | `transform` and `opacity` only. Layer tiles are absolutely positioned in page space, never `fixed`, so a late rAF cannot make them shake against native scroll |
| **No JS, reduced motion, Save-Data, hash link, print** | The `fly` class is never set. Two finished charts, no layer, nothing dimmed. All dimming lives inside `@media screen` under `.fly` |
| **Drawers** | Open instantly. Only their tiles move (Stand-up). `interpolate-size` is dropped: it animates height, which breaks the properties rule |
| **Phones** | Same script, same path, same payoff, no width branch. Rules: `library/motion/MOBILE-PARITY.md`. No hover-only content |

## 4. Signature moments

Drawn at 390 px first. "*Proto*" numbers were measured on 2026-10-31 in a scratch prototype: today's 27 steps, the §5.2/§5.3 layout, Chromium 4× CPU throttle. They are not a section build. Strip and script: `sketches/landing-choreography-390.jpg`, `sketches/landing-choreography-1440.jpg`, `sketches/landing-flight-proto.js`.

### 4.1 Moments, with verdict

| # | Moment | Verdict | Data carried, or why cut | Cost |
|---|---|---|---|---|
| 1 | **The Landing** (hero) | **Keep** | Same 27 steps, order to time | 2.6 KB min / 1.4 KB gz |
| 2 | **The needle** | **Keep, one case only** | Position in time: days since this page was built. Moves only when view day ≠ build day. On build day it does not move | About 120 B |
| 3 | **Stand-up** | **Keep** | Which tile is which named step | About 230 B |
| 4 | **`now` breath** | **Keep, changed** | What is in flight. Now opacity, not the half-fill edge: a moving edge reads as progress changing, which is data we lack | 0 JS, CSS only |
| 5 | Touchdown count | **Cut** | A ticking total is **false** while it ticks: a reader who stops sees "4" where the truth is 10. A `4/10` form is worse, since `3/6` already means done of total. Totals stay static | Saves about 150 B |
| 6 | Flap ETA | **Cut** | Same fact, new form. It would animate the LCP element and delay the first thing the reader needs. The relative word is swapped once by script, with no motion | Saves LCP risk |
| 7 | Sequencer sweep | **Cut** | Cells carry the data, the playhead adds none, and "lighting" cells hides them until it passes | Saves about 200 B |
| 8 | Gate | **Cut** | The static drawing already shows three inputs into one title | Saves about 120 B |

This section supersedes the Motion column of §5.8 and research moves F3 and F4.

### 4.2 The Landing

**The fix for the cloud: tiles never cross the page. They run on a rail through space that holds no text.**

```
  390 px                                  1440 px: same path, rail in the column gutter
  │ AIpreneur School bootcamp    Today
  │ ■ ■ ■ ◧ ◧ □                  3/6      1 PEEL  Tile shrinks to rail size, slides left
  │  ◀── 1 PEEL along its own tile line           along its own tile line (no text there)
  │ Typography + content fixes             2 RAIL  Tile 12 px, x = Board left - 14 (16 px gutter)
  ▪ AIpreneurs.com website    Tomorrow             Desktop 22 px, x = Board left - 35 (48 px gap)
  ▪ ■ ■ ◧ □ □ □                 2/6        3 BUS   Band 24 px, desktop 32 px, tile centred
  ▪ 2 RAIL                                 4 DROP  Down its own day column to slot size
  ▪ What lands when                        Pitch: 15 px, desktop 26 px. The peel is one fixed
  ▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪  3 BUS            path length (120) for every tile, so the pitch holds.
        ▪   ▪      ▪
        ▼   ▼      ▼      4 DROP
   9   ░░  ░░  10 ░░░░░░░░
```

**Exact order**

1. Row by row, top to bottom. Today's data: Bootcamp, AIpreneurs.com, Brand revamps, rohitkhatri.ai, AI content. This is reading order and date order, and rows reach this height of the screen in this order.
2. Inside a row, left to right, which is step order: done, then `now`, then `next`.
3. A project's head may enter the rail only after the previous project's tail has passed that row. Gap = row Δy + 0.2 × row height. So files never interleave.
4. Stacks fill from the base. First in Board order sits lowest, for Done and for dated stacks alike, so "order follows Board" (§5.7) reads bottom-up. Done tiles turn off first because their column is nearest.

**Timeline, *proto*, % of the Landing**

| Project | Tiles | First tile leaves, 390 / 1440 | Last tile leaves, 390 / 1440 | All seated, 390 |
|---|---|---|---|---|
| Bootcamp | 6 | 0 / 0 | 4 / 4 | 82 |
| AIpreneurs.com | 6 | 14 / 12 | 18 / 16 | 89 |
| Brand revamps | 7 | 28 / 23 | 33 / 28 | 86 |
| rohitkhatri.ai | 4 | 42 / 36 | 45 / 38 | 100 |
| AI content | 4 | 55 / 46 | 57 / 49 | 100 |

Exactly one project leaves its row at a time, always. The strict version, one project on the whole path at a time, was rejected: an estimated 13× scroll speed, too fast to track. On the rail all 27 can be in motion at once, but as one ordered single file, not a cloud (*proto*: 27 of 27 at peak).

**Timing curve**

| Part | Curve |
|---|---|
| Peel, rail, bus | Linear in path length, so the pitch holds. Peel length is fixed per tile, not its true distance, or tiles join the rail a whole tile apart and the file reads as dots. A scrub must not ease here or the file bunches |
| Drop | Linear, so the pitch holds to the seat and tiles never bunch into a pile above a stack. Position runs on `f`; size runs on `f^(drop / 40)`, so a tile holds rail size and grows to `min(slot width, slot height)` in about its last 40 px, staying square |
| Seat | Layer tile off, static slot to full opacity, `--t-fast` on `--ease-state`. Every slot is square and left-aligned in its column, so a tile lands exactly on its ghost |
| Scale | Uniform only. Rail hollow tiles carry a 3.5 px border so they stay about 1 px at 12 px and 1.5 px at 22 px |

**Scroll range**

```
s0 = max(BoardBottom - 100svh, 0) + 24     never starts until the last row is on screen, toolbar showing
s1 = min(CalendarTop - 40, maxScroll - 8)  done when the calendar reaches the top of the screen
p  = clamp((scrollY - s0) / (s1 - s0))     distance along path = p × total
```

s0 reads a hidden `100svh` probe and s1 reads no viewport height unless max scroll caps it, so toolbar collapse never changes the mapping. Re-measure only on a **width** change. **Accepted trade:** a reader who stops the moment the calendar first fits sees a half-filled chart, which is a valid frame (below). A flick no longer clears the moment.

| Viewport (measured, build) | s0 | s1 | Range | Path px per scroll px |
|---|---|---|---|---|
| 390 × 844 | 24 | 839 | 815 | 1.8 |
| 390 × 664 (Safari toolbar height) | 169 | 839 | 670 | 2.2 |
| 1440 × 900 | 24 | 635 | 611 | 3.4 |
| 1920 × 1080 | 24 | 635 | 611 | 3.4 |
| 2560 × 1300, capped by max scroll | 24 | 497 | 473 | 4.4 |

**Desktop range comes from the new s1, not from empty space.** `.when` has a flat 96 px margin at every desktop width, so the section starts near y = 612 and the 900 px fold shows the stack tops (§5.3). Gates: range ≥ 600 px at 390 × 844, ≥ 400 px at 1440 × 900, 1920 × 1080, 2560 × 1300.

**Every frame is a chart**

| Stop at | Reader sees |
|---|---|
| Before s0 | Finished Board, untouched. Calendar axis, totals and ghost slots |
| 25% | Rows 1-2 ghosted with text intact, two short files in the gutter, rest of the Board solid |
| 50% | One dotted line from row to chart, bus filling, Done base seated |
| 75% | Line draining into columns, stacks at full ink from the base up |
| After s1 | Both charts solid. Identical to the no-JS page: no layer, no class |

Frozen mid-way is a resting state, not a failure. Stopped tiles sit in empty space, so no settle or snap code is needed. *Proto*: **0 tile-to-text collisions** in all frames, swept every 6 scroll px, at 390 × 844, 390 × 664, 1440 × 900, 1920 × 950, and with 1, 7, 8 and 14 projects. The one allowed overlap: a tile dropping past its own stack total, which sits above the layer on a full-column `--bg` chip, so tiles pass cleanly behind a band and a Done tile never merges with a black total. Layer tiles for hollow and in-progress steps carry `--bg`, so they stay opaque objects. Build: 0 hits at 390 × 844, 1440 × 900, 1920 × 1080, 2560 × 1300.

**States of a tile**

| | Row tile | Calendar slot | Layer tile |
|---|---|---|---|
| Not left | Full | Ghost, opacity .3 | None |
| In flight | Ghost, opacity .5 | Ghost | Visible |
| Seated | Ghost | Full | None |
| p = 1 | Full again, `--t-fast` | Full | Layer removed |

Each tile is at full ink in exactly one place until the end. Ghost .5 keeps done tiles at 3.46:1 light and 4.73:1 dark.

**The reader's 30 seconds**

| Rule | How |
|---|---|
| First screen is complete | The script does nothing visible until a scroll passes s0. All five rows are read first, even with rows 4-5 under Safari's toolbar |
| Text is never gated | No opacity, no reveal, no wait on any word or number, at any p |
| Fast flick | Pure function of scrollY, so a flick past s1 goes straight to the finished page in one frame, with no animation debt. *Proto*: `fly` gone, 0 ghosts, 0 layer, all slots at opacity 1, CLS 0 |
| Flick that stops mid-range | Lands on that exact frame, which is a valid chart |
| Reading after landing | **One-way latch.** At p = 1 the listener work stops and the page stays finished. Scrolling back shows a complete Board, tiles do not fly back at a reader re-reading a row |
| Replay | Back at or above s0, the moment re-arms. Off-screen on a phone |
| Opening a drawer, any `toggle` | Ends the Landing at once (latch). Nothing chases a moving layout, and the reader has shown they want the record |
| Hash link on load | Never arms |

**Build recipe**
1. In `<head>`, 175 B: `fly` class unless reduced motion, Save-Data or hash, so ghosts are in the first paint with no flash.
2. At idle: read rects once, build layer inside `#t-when` so `motion-parity.js` names the section. Zero-size wrapper, `pointer-events: none`, `aria-hidden`. Tiles are HTML with `will-change: transform`, base size = source size so they never raster blurry.
3. Per frame: arithmetic on cached numbers, no layout reads, and DOM writes only on state change or for tiles in flight.
4. Pair tiles with `data-f` on the row and `data-t` on the slot. Add a 24 px bus band between H2 and the tallest total.
5. `try/catch` around arm removes `fly`, so a script error can never leave ghosts.

### 4.3 Folding

| Case | Rule | Evidence |
|---|---|---|
| **1 project** | One file. The default-open ladder does not count as a toggle | *Proto*: 6 tiles, range 164, 0 collisions |
| **7-10 projects** | Same. Compact rows change only row height, which sets the project gap | *Proto*: 7 and 8 projects, tall rows, 0 collisions. Compact rows not tried |
| **11+ projects** | Rows folded under `<details>` have no rects, so their tiles do not fly and their slots start full | Coded, not tried |
| **Past ETA** | Late rows sort first, so they leave first. Bus runs left into the hatched zone. Hatch appears at seat, since it does not read at 10 px | Not tried |
| **All done** | Same path into the Done wall. No bus fork. Wall in view at load means static | Not tried |
| **Only week ETAs** | One column band, same path | Not tried |
| **ETA beyond window** | Tile lands in the edge column by its real slot, no special path | Not tried |
| **Tall stacks** | Tiles drop to their slot size, floor 10 px (§5.7) | *Proto*: 46 and 77 tiles |
| **Max tiles** | **40 flying tiles.** Quota per row = `max(3, floor(40 / rows))`, rising to 3 × rows past 13 rows. Beyond quota, a tile gets no clone: its row ghost and slot still switch at its own time, so all slots seat in order and every tile is still counted | *Proto*: 77 steps, 14 rows, 42 clones, 0 long frames |
| **No room** | Static, two finished charts, if range < 120 px or path rate > 10× (very short pages) | Tall screens now keep the moment: 2560 × 1300 measures 473 px |
| **Slow device** | Frame guard: 3 frames in a row between 50 and 120 ms ends the Landing at the finished page | Did not fire at 4× |

### 4.4 Quiet moments

**The needle.** Rail and calendar, on load. It stands on the left edge of its day's column, where that day's pin, label and stack start, and today's tick is weight 700 ink in both charts. `transform: translateX` from build date to view date, 420 ms, CSS `ease-out` (a keyword costs less than the custom curve), once, via `element.animate`. Only when the two days differ.

**Stand-up.** On a row's `toggle` open. Each ladder marker starts at its row tile and runs to its rung: translate + rotate -90° to 0, 200 ms, CSS `ease-out`, 20 ms stagger, 140 ms stagger cap. Labels are visible from frame 0. The native drawer has opened already, so a reader never waits. Closing is instant.

**`now` breath.** Board only. Opacity 1 to .78, 2.4 s, alternate, CSS. Must run on an HTML overlay element, not an SVG `<use>`, or it repaints every frame. Stops while its tile is ghosted. Calendar stays still.

### 4.5 Every moment: phone, reduced motion, cost

| Moment | Trigger | Phone translation (< 768 px) | Reduced motion, Save-Data | No JS | Cost, LCP risk |
|---|---|---|---|---|---|
| Landing | Scroll s0 to s1 | Same technique, thumb scroll, about 810 px of scroll, 12 px tiles on a 15 px pitch in the 16 px gutter. Payoff: full calendar in view | Two finished charts, script never arms | Same | 2.6 KB min, 0 media, none: works after idle and never touches the big word |
| Needle | Load, day differs | Same | Needle set at today, no travel | Stays at build date, beside the "Updated" stamp, so it stays true | About 120 B, none: below the big word, transform only |
| Stand-up | Tap | Same, tap only, ladder under the row | Ladder appears | Native `<details>` | About 230 B, none: after input |
| `now` breath | Always | Same | Still, half fill | Same CSS runs, it needs no JS | 0 JS, 4 layers today |

**Phone parity table**

| Moment | Desktop technique | Phone technique | Same payoff frame? | Phone cost |
|---|---|---|---|---|
| The Landing | Scrubbed rail, gutter between columns | Scrubbed rail, page gutter | Yes: calendar in view with all tiles seated | 0 extra. *Proto*: 0 frames over 50 ms of 102, no long task |
| The needle | Timed transform | Same | Yes | 0 extra |
| Stand-up | Tap, ladder beside the record | Tap, ladder under the row | Yes: every tile named | 0 extra |
| `now` breath | CSS opacity | Same | Yes | 0 extra |

### 4.6 Performance budget

The phone budgets in `MOBILE-PARITY.md` §2 are the floor. This replaces the earlier 2.5 KB line: the Landing alone is 2.6 KB.

| Item | Budget | Now |
|---|---|---|
| All inline JS, minified | **≤ 5.2 KB** | 4.74 KB, built |
| All inline JS, gzipped | **≤ 2.6 KB** | 2,598 B, built. 2 B of room: any added script needs an equal cut |
| Landing CSS | ≤ 500 B | *Proto* about 400 B |
| Third-party requests | **0** | 0 |
| Hero media | **0 B.** No video, no generated loop, no image | 0 |
| Fonts | 1 inlined face plus system stacks, per §2 | 5.4 KB base64 |
| LCP element | Big word, server-rendered text, never animated | Yes |
| LCP, mobile | **≤ 1.1 s** | Floor. Drop rule in §2 applies |
| CLS | **0** | *Proto*: 0, including flick and re-arm |
| Lighthouse | **100** performance, mobile and desktop | Measure at build |
| Long frames, 4× phone | **0 over 50 ms** target. Gate is ≤ 10% | *Proto*: 0 of 102, max 34 ms, with 27 and 42 clones |
| Long tasks after load, 4× | **0** | *Proto*: 0 |
| Layer memory | ≤ 3 MB | 44 px at 3× DPR is 70 KB a tile, 1.9 MB at 27 |

### 4.7 Visible-impact check

Run after `motion-parity.js`, in light and dark. Frames: scroll 0 and p = 1. A pixel has changed when the summed RGB difference exceeds 48.

| Check | Phone pass | Desktop pass | *Proto*, phone | *Proto*, desktop |
|---|---|---|---|---|
| Viewport pixels changed | **≥ 20%** | **≥ 15%** | 21.6 / 21.7 | 16.1 / 16.2 |
| Median tile movement | **≥ 140 px** | **≥ 350 px** | 217 px | 563 px |
| Tiles that move | **27 of 27** | **27 of 27** | 27, minimum 16 px | 27, minimum 150 px |
| Tallest chart in view at p = 1 | **≥ 380 px** | **≥ 380 px** | 400 px | 490 px |
| Tile-to-text collisions, every 6 scroll px | **0** | **0** | 0 | 0 |
| Layer tiles and ghosts left at p = 1 | **0** | **0** | 0 | 0 |
| Stranger test, two frames | Says the page changed, untold | Same | Not run | Not run |

Row 5 adds to `RUBRIC.md`'s "Mid-scroll frame" row and makes it measurable. Light and dark give the same result because the moment moves the same geometry.

### 4.8 Open for the build

| Item | Why |
|---|---|
| Run on a real iPhone in Safari before pitch | Prototype ran in Chromium emulation only |
| Measure with SVG `<use>` tiles | Prototype tiles were HTML. Seating repaints the SVG |
| Run `motion-parity.js` | Prototype was not run through it |
| Re-run §4.7 on the real page | Pixel margin is thin: 1.6 and 1.1 points |

## 5. Pages

### 5.1 Page decision: one page per viewer

**Choice: one per-viewer page with in-place drill-in. No per-project pages.** `client.json` updated: the `project` page is removed, along with its scaffold `preview/project/index.html`.

| Check | One page | Also per-project pages |
|---|---|---|
| `test-isolation.js` expected-files check | Passes unchanged: `index.html`, `robots.txt`, one `.html` per viewer | **Fails:** any extra file breaks the `expected` comparison, so the isolation test would have to change |
| `build.js` output | Same loop, same `viewSlug` | New routes, each needing token logic |
| Isolation risk | Page holds only that viewer's projects | A project URL can be forwarded alone; shared projects need per-viewer copies |
| 30-second read | All on one page, tap to open | A page load per project |
| Fallback | Native `<details>`, hash links work with no JS | |

**Also from `test-isolation.js`, for the builder**
- The string `sources` must not appear anywhere in a page, including CSS, script and comments. Check the base64 font too.
- Each project's `name` must appear as one unbroken string, so no splitting names into spans.
- Its test project has 1 step and an ETA of `2030-01-01`. Layout must survive both (§5.7).

### 5.2 First screen, phone, 390 × 844, today's data

```
 y   0 ┌────────────────────────────────────────┐
       │ Sarthak.Work   Updated 31 Oct, 2:54 am IST
       │ Sarthak's work update for Rohit Khatri
 y  62 │ Next delivery
       │ Today                          0
       │                                Past ETA
 y 140 │ ▮━▮━▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒  (time rail)
       │ 31 Oct  1 Nov  Week of 2 Nov
 y 182 │ Bootcamp page lands today. AIpreneurs V2 and
       │ brand outreach land tomorrow. rohitkhatri.ai
       │ and the AI content upgrade take next week.
 y 250 │ Board rows, about 103 px each:
       │ AIpreneur School bootcamp page        Today
       │ Done        In progress  Not started
       │ ■ ■ ■ ◧ ◧ □                            3/6
       │ Typography + content fixes · Design sync
       │ AIpreneurs.com website / Tomorrow / 2/6 / Research brands + sites
       │ Brand revamps: audits + demo builds / Tomorrow / 1/7 / Site audits: what lags
       │ rohitkhatri.ai website / Next week / 1/4 / Queued · Next: Pick up
       │ AI content production / Next week / 2/4 / Queued · Next: Upgrade workflow
 y 790 │ What lands when  (peeks, invites the scroll)
 y 844 └────────────────────────────────────────┘
```

Headings "All projects" and the numbers 01-03 sit in the section rule, so they take no extra line.

**Mobile Safari note:** browser chrome leaves less than 844 px visible (exact height not measured here). Rows 4 and 5 may sit just under the fold. The row order protects the reader: the nearest ETA is first.

### 5.3 First screen, desktop, 1440 × 900

```
 ┌─ 5/12 ────────────────────────┐ ┌─ 7/12 ───────────────────────────────┐
 │ Sarthak.Work   Updated ...    │ │ Rows, about 88 px each                │
 │ Sarthak's work update for ... │ │ Name                          ETA     │
 │ Next delivery                 │ │ ■ ■ ■ ◧ ◧ □                     3/6   │
 │ Today (112 px)     0 Past ETA │ │ Typography + content fixes · ...      │
 │ ▮━▮━▒▒▒▒▒▒ time rail ▒▒▒▒▒▒▒  │ │ (all five rows end at y ≈ 560)        │
 │ Headline, 22 px, full         │ │                                       │
 └───────────────────────────────┘ └───────────────────────────────────────┘
   y ≈ 625: What lands when, with stack tops already in view
```

### 5.4 What the first screen answers

| Question | Answer | Computed from |
|---|---|---|
| Who is this from, for whom? | Wordmark + "Sarthak's work update for Rohit Khatri" | `site.name`, `viewer.name` |
| How fresh? | "Updated 31 Oct, 2:54 am IST" | `activity.updatedAt` |
| What lands next? | Big word | Earliest open ETA on or after today, `week:` included (H-14) |
| Is anything late? | "0 Past ETA", always shown, so zero is a stated fact | Open projects whose ETA, or band end, is before today |
| When, overall? | Time rail with needle | `eta`, view date |
| How far is each project? | Tiles + `3/6` | `steps[].state` |
| What is moving now? | Half tiles + named `now` steps | `steps[].state`, `label` |
| What is queued? | "Queued · Next: Pick up" | `status`, first `next` step |
| **On track?** | **Not answered, on purpose** | No such field |
| **Needs me?** | **Not answered, on purpose** | No such field |

The page never says "on track". A project with no `▲` is only "not past its ETA", and the page claims no more than that.

**OD-13: owner said yes to all three** (optional per-project fields). Build them. Absent field: the slot collapses, nothing renders, no blank label. No values exist yet, so today's page shows none of them; `health` takes only `On track`, `At risk`, `Off track`, as written by the owner, never derived.

| Field | Slot | Form |
|---|---|---|
| `health` (his judgement, Linear's three words) | Board row, line 1, between name and ETA | Small shape + his word. Never derived |
| `waitingOn` | Row subline replaces "Queued · Next". Verdict gets a second number beside Past ETA, counting rows where `waitingOn` matches the viewer | Text + count |
| `etaReason` | Under a late row's ETA, and at the head of its drawer | Verbatim sentence |

Row wireframe with all three, for reference only: `Name  [◆ At risk]  ▲ Sat 31 Oct` / tiles / `Waiting on Rohit` / `<etaReason>`.

### 5.5 Targets against the baseline

| Measure | v1 baseline | Target | *Sketch* |
|---|---|---|---|
| Visible words before any tap, desktop | 600 | **≤ 225** (205 before identity and statuses) | 189 |
| Visible words before any tap, phone | 297 | **≤ 225** (205 before identity and statuses) | 191 |
| Words in first screen, phone | 70 | ≤ 110 | 104 |
| Words in first screen, desktop | 130 (with `.sr`) | ≤ 110 | 107 |
| Screens, desktop, closed | 4 | **≤ 2.4** | 2.1 |
| Screens, phone, closed | 3.5 | **≤ 2.75** (2.6 before identity and statuses) | 2.4 |
| Screens, phone, everything open | 6.9 | ≤ 6.9 | Not measured |
| Diagrams before any tap | 1 | **4** (rail, field, calendar, sequencer) | 4 |
| Diagrams including drawers | 1 | **10** (+ 5 ladders, 1 gate) | Not built |
| Tallest chart | 12 px | ≥ 380 px at 390 | 430 px |
| Diagram share of closed page height | 16% (generous) | ≥ 45% | About 50% |
| Words moved behind a tap | 0 | About 400 of 600 (audit's 345, plus the merged lists) | |
| Words deleted | | **0** (`engine/tools/content-parity.js`) | |
| HTML weight / transfer | 53 KiB / 6.9 KB gz | ≤ 60 KiB / ≤ 18 KB gz. Built: 56 KiB / 17.8 KB gz | |
| Lighthouse | 100 / 100 / 96; LCP 1.1 s; CLS 0 | Same floor; Best Practices 100 (favicon) | |

The sketch has no drawer toggles, state brackets or computed age yet, so the build will land a little above its word counts. The targets allow for that.

**Honest trade:** phone first-screen words rise from 70 to about 104, because v1 spent its fold on one number and this one shows all five projects. 104 words fits the audit's 30-second budget of 100-125. If he wants fewer, hiding the headline on phones saves 21 (§6, decision 5).

### 5.6 Every data shape: diagram, phone form, and where the words live

| Data shape | Diagram | Phone (358 px wide) | Do not |
|---|---|---|---|
| `steps` | Tile row (Board), ladder (drawer) | 44 px tiles, 7 fit in 326 px | Stretch rows to equal width: that implies a percentage |
| `eta` | Time rail + calendar | Day width = (358 - 40) / days. Today 35 px | Plot a `week:` as a point |
| `status` | Row order, subline word | Same | Tiles counting projects |
| `matrix` | Sequencer | Row name above row, 6 cells about 57 px wide, 44 px tall, computed column totals | Merge into the 27 count |
| `plan`, `pillars` | Numbered index (no chart: no values exist) | `01 Automate` + text | Bars, radar, scores |
| `after` | Gate: 3 inputs into one title | Same, stacked | Numbers or arrows that imply order |
| `lastDone`, `pending` | Text lists in the drawer | Neutral bullet (H-17) | 1:1 mapping to steps |
| `lastActivity` | Relative time in the drawer, empty mark for `null` | Same | "Health" or a pulse |
| `updatedAt` | Stamp + computed age | Same | |

**Field map:** every field in `source/data/`, and where its exact wording lives.

| Field | Layer 1 (no tap) | Layer 2 (row drawer or disclosure) |
|---|---|---|
| `site.name` | Wordmark, `<title>` | |
| `site.url` | Not rendered (same as v1) | |
| `viewer.name` | "Sarthak's work update for ...", footer, `<title>` | |
| `viewer.headline` | Yes, with dateline, on the day written | From the next day: one-line disclosure "Note, 31 Oct" |
| `viewer.projects` | Row order and membership | |
| `viewer.token` | **Never in this repo.** URL only, in `../sarthak-work-site` | |
| `activity.updatedAt` | Stamp + age | |
| `activity.projects[id].lastActivity` | | "last activity 30 Oct", relative under 7 days, `—` when `null` |
| `name` | Board row, calendar key (needed to read the stacks) | |
| `kind` | | Drawer head |
| `status` | Subline ("Queued"), row order | |
| `summary` | | First line of drawer, 17 px |
| `eta` | Row, rail, calendar, big word | Absolute date at head of drawer |
| `etaNote` | Calendar key | |
| `tags` | | Plain words under the summary |
| `steps[].label` | `now` steps, plus first `next` of a queued project | **All**, in the ladder |
| `steps[].state` | Tiles, `3/6`, stack totals | Ladder |
| `lastDone[]` | | "Last done" list |
| `pending[]` | | "Pending" list, neutral bullet |
| `after.title`, `after.items[]` | | Gate |
| `plan.title`, `plan.items[].head`, `.text` | | Numbered index, including the credibility line, verbatim |
| `pillars.title`, `pillars.items[].head`, `.text` | | Numbered index |
| `matrix.title`, `.columns[]`, `.rows[].name`, `.rows[].cells[]`, `.rows[].link` | Section 03 | |
| `matrix.columnNames[]`, computed column totals | | `<details>` "Column names" under the grid, replacing `title` (H-11) |
| `sources` | **Never rendered** (OD-18; the isolation test forbids the string) | |
| `activity-commits.json` | **Not shown** (OD-14) | |

**v1 generator strings stay verbatim:** "What lands when", "All projects", "Next delivery", "Last done", "Pending", "Done", "In progress", "Not started", "Queued", "Past ETA", "Today", "Tomorrow", "Next week", "Private link for ... Please do not forward.", "Sarthak's work update for ...", "Updated ... IST". "9 of 27 done" stays, small, as the label of the Done pile. "Milestones across all projects" moves to `.sr` text. "Project detail" and "Details" become the toggle's accessible name, since drawers replace the section. These are generator strings, which OD-11 asks about.

**New neutral labels only:** "Next:", "Note,", "Column names", date ticks, computed counts, "n days past", "+n" after a project name.

### 5.7 Rules for scale and edge states

All sorting and grouping is server-side, within that viewer's list. The script may only reveal a pre-rendered element or change a class.

| Case | Rule |
|---|---|
| **1 project** | No "All projects" heading, no rollup. Hero is that project: bigger tiles, ladder open by default. Rail and calendar stay, with one stack. Never the words "all projects" (H-15) |
| **5 projects** | As designed |
| **7-10 projects** | Compact row: name and ETA on line 1, 24 px tiles, no subline (it moves to the drawer). 64 px each |
| **11+ projects** | Compact rows for active work. Queued folds under `<details>` "Queued n". Done always folds last under "Done n" |
| **1-3 steps** (test data) | Same tile size, no special case |
| **4-7 steps** | Same tile size everywhere, so a longer project looks longer. Short rows keep blank space, never stretched |
| **8+ steps** | `tile = floor((width - gaps) / n)`, floor 24 px |
| **Parallel `now`** | Every `now` tile is half-filled. Names joined with ` · ` in step order, wrapping to 2 lines. Three or more: first two, then `+n`, full list in the ladder. Never one marker |
| **Active with no `now`** | Subline "Next: " + first `next` label |
| **Past ETA** | Row: `▲` + absolute date, always kept (H-3), plus "n days past" computed. Pre-rendered "Past ETA" group label unhidden above late rows; they are already first, since rows sort by ETA. A 2 px `--late` rule closes the group, drawn only when a row that is not late follows. Big number uses `--late`. Calendar: a pre-rendered 24 px `--late` hatch strip on the axis, from the earliest open stack to the needle, tiles keep position and gain the hatch |
| **Next delivery, after the headline folds** | One small line under the big word names what lands: the verbatim project name, then `+n` for other projects on that date. Pre-rendered hidden per ETA, one revealed, never on the build day. Its 18 px row is always reserved, so the box height is fixed |
| **Next delivery when some are late** | Big word is the next **future** ETA (H-3). If none, big word is "Past ETA" |
| **All done** | "What lands when" is omitted (H-12). Big word "Done". All tiles land on one full-width Done wall, so the moment survives. No relative words, no "Next delivery —" |
| **Done project among others** | No relative ETA. Row folds to the end. Tiles join the Done pile. Excluded from the calendar's dates |
| **Week ETA** | Same square tile as every other, left-aligned on a flat `--haze` band across the full 7 days. Band height = stack height. Key group labelled "Week of 2 Nov", axis tick "2 Nov". Relative word "Next week", then "This week". Big word can be a week (H-14) |
| **Only week ETAs** | Rail and calendar show the band alone. Never "—" |
| **ETAs beyond 14 days** | Window: build date or earliest open ETA, up to 14 days. Later ETAs stack in one edge column labelled with their real date, with a break mark on the axis. 2030 is fine |
| **Past beyond the window** | Same at the left edge |
| **Same date, several projects** | One stack, project blocks 8 px apart, order follows Board |
| **Tall stacks** | Tile size = `min(dayWidth - 2, 420 / tallest, cap)`, floor 10 px. Always square: one tile is one step everywhere |
| **Stale headline** | Always shows its dateline. Next day the script swaps it to a one-line disclosure. No JS: it stays, dated, so it stays true (H-1) |
| **Stale page** | Age shown by the stamp, computed. No threshold judgement |
| **`lastActivity: null`** | `—`, no phrase |
| **Light and dark** | OS-driven as v1, both checked in every review |
| **Print** | Drawers forced open, flight layer removed (H-27) |

### 5.8 Page sections

Page key `home`: `/` in the preview, `<id>-<token>.html` in the live generator.

| # | Section | Content (source) | Layout, 390 → 1440 | Motion |
|---|---|---|---|---|
| 1 | Masthead | Wordmark, stamp, "for" line | Stacked → left column | None |
| 2 | Verdict | Next delivery, big word, Past ETA count. No JS: the count carries the build date in a `<noscript>`, since zero is only true that day | Word left, count right | None |
| 3 | Time rail | Pins, week band, needle | Full width → left column | Needle |
| 4 | Headline note | `viewer.headline` with dateline | 13 px → 22 px | None |
| 5 | **01 All projects** | Rows and drawers | Full width → right column | Landing start, Stand-up, `now` breath |
| 6 | **02 What lands when** | Calendar + key | Full width both | **Landing end**, needle |
| 7 | **03 Brand by brand** | Sequencer, one per project that has `matrix` | Full width → max 760 px | None |
| 8 | Footer | Private-link note | | None |

**SECTIONS.md:** no store section fits. Only the `footer` structure and KK's "one headline per chapter" discipline carry over. The sequencer comes from research Table 1.

**Render functions.** Pure `(input) => htmlString`, no DOM, no dependencies, so they drop straight into `tools/build.js`. Everything is escaped with the existing `esc`.

| Function | Input fields | Output |
|---|---|---|
| `computeFacts(list, activity, buildDate)` | `steps`, `eta`, `status`, `updatedAt` | `{ rows, open, late, next, stacks, axis, tile, density }`. All numbers on the page come from here |
| `renderHead(site, viewer)` | `site.name`, `viewer.name` | `<head>` with noindex, no-referrer, title, theme-color, favicon, CSS, `@font-face`. No `og:image`: an image file would fail the expected-files check |
| `renderSymbols()` | none | One hidden `<svg>` of `<symbol>`s (H-28) |
| `renderMasthead(site, viewer, activity, identity?)` | `site.name`, `viewer.name`, `updatedAt` | `<header>`, `data-updated` |
| `renderVerdict(facts)` | `next`, `late` | `<section>` with `data-eta`, fit size as a CSS var |
| `renderRail(facts.axis)` | `eta`s, build date | Inline `<svg role="img">` + `.sr` text |
| `renderHeadline(viewer, updatedAt)` | `headline`, `updatedAt` | `<p>` with dateline, plus hidden disclosure version |
| `renderBoard(facts)` | `rows`, `density` | `<section id="t-all">`, group labels, folds |
| `renderRow(p, i, activity)` | One project | `<details id="<pid>">`; `<summary>` holds name, ETA, tiles, count, subline, 44 px toggle |
| `renderTiles(steps, opts)` | `steps[]` | `<svg>` with one `<use>` per step, `.sr` state text |
| `renderRecord(p, activity)` | All per-project text | Drawer body, calling the next four |
| `renderLadder(steps)` | `steps[].label`, `.state` | `<ol>`, every label verbatim |
| `renderLists(p)` | `lastDone`, `pending` | Two lists |
| `renderGate(after)` | `after` | Inline SVG + `<ul>` |
| `renderIndex(block)` | `plan` or `pillars` | Numbered `<ol>`, exact `head` and `text` |
| `renderLanding(facts)` | `stacks`, `axis` | `<section id="t-when">`, inline SVG calendar, `.sr` table; nothing when all done |
| `renderKey(facts)` | `name`, `etaNote`, `eta` | `<ul>` grouped under each date in stack order, each row an `<a href="#pid">`, keeping the hash-link path. No ETA word on a row: the group label and the Board carry it |
| `renderSequencer(p)` | `matrix` | `<table>` with `<th>`s, tile cells, link. Computed totals sit with each column's full name under "Column names" |
| `renderFooter(viewer)` | `viewer.name` | `<footer>` |
| `CSS`, `SCRIPT` | none | Strings. `SCRIPT` holds date logic, big word, late state, needle, flight layer, hash open, stale headline |
| `page(id, viewer)` | As today | Same signature and same output path, so `build.js`'s loop and `viewSlug` do not change |

**`[needs client input]` slot, in this plan only, never as page copy:** the optional `identity` argument of `renderMasthead` is for photo, title and contact (OD-12). Unset, it renders nothing and the wordmark stands alone.

## 6. Facts and gaps

**Verified outside the data files**
- `activity.updatedAt` = 2026-10-30T21:24Z, which is 31 Oct, 2:54 am IST (`activity.json`, `audit/before/`).
- Stacks today, computed from `steps`: Done 9; Sat 31 Oct 3; Sun 1 Nov 10 (4 + 6); Week of 2 Nov 5 (3 + 2). Sum 27.
- Matrix: 5 done, 3 in progress, 16 not started (audit).
- B612 licence: `OFL.txt` from `google/fonts`, read 2026-10-31. The cockpit origin is recalled, not sourced in this repo. Confirm it before using it in any pitch line.

**The page must NOT say or imply**
- On track, needs you, at risk, or any health word, without OD-13.
- Percentages, scores, ROI, hours, velocity, forecasts, predicted finish.
- That a stack is a plan: steps have no dates of their own.
- **That Sarthak is a Senior PM at Microsoft.** In `aipreneurs-com.json` the line reads "Team from a ₹200 Cr+ D2C brand. Rohit: Senior PM at Microsoft (Xbox)". It describes Rohit, the viewer, in a plan for another site. The research's "authorship" signal (Table 3a) must not lift these lines into the masthead. They stay where they are, verbatim, in the drawer.

**Content risks this design makes louder**

| Item | What the design does | Owner action |
|---|---|---|
| **OD-15** | Sun 1 Nov becomes a 10-tile tower one day from the needle. `brand-revamps` is 1/7, last activity 27 Oct | Check those dates **before** this goes to Rohit |
| H-7 | Solid "Done" tiles include "Requested by Rohit" and "V1 concept dropped" | No action needed, but a dropped concept renders as solid work |
| OD-16 | "Demo links" is not started while Kritika Khurana's Link cell is done; summary says 3 brands, matrix has 4. Both become easier to see | Decide |
| OD-1 to OD-9, OD-11 | Move behind a tap or stay as they are, never removed | Keep, keep behind a tap, or reword |
| OD-10 | "V1 delivered" under Today now sits in the calendar key; "Services we offer" stays in a drawer | Same |
| OD-17 | Per-project data goes to any viewer given the project | Decide before a second viewer |

All of OD-1 to OD-18 remain open. This design assumes none is resolved.

**Open client questions** (`source/missing.md`): consultant identity `[needs client input]`; `aipreneurs-com` sources still list V1; commit data covers 3 of 5 projects; no business metrics exist.

**Owner decisions, 2026-10-31**

| # | Decision | Answer |
|---|---|---|
| 1 | Concept | A What Lands When |
| 2 | 1 Nov dates (OD-15) | Owner confirms them before the port. Blocks the port, not the build |
| 3 | Identity (OD-12) | Owner will supply name, title, photo, contact. Build the `identity` slot; unset, it renders nothing. Never invent the values |
| 4 | Owner fields (OD-13) | All three, optional |
| 5 | Font | B612 Mono Bold, inlined |
| 6 | Headline on phone | Visible on its day |
| 7 | Where to build | Local session |

All other OD items stay open and the wording stays frozen.

## 7. Tech

Replaces the template's Vite, GSAP and Shopify notes.

- **Where sections live:** `preview/gen/tools/sections/<name>.js`, each a pure render function from §5.8, called by `preview/gen/tools/build.js`. `preview/gen/` has the same layout as `../sarthak-work-site`, with a placeholder token. See `../LOOP.md`.
- **Porting:** after a separate owner approval, `build.js` and `sections/` copy to `../sarthak-work-site/tools/`. That repo stays read-only until then.
- **Pages in the build loop:** `home` only (`client.json`). `CLOUD-BRIEF.md` Run B's three-page list and Shopify step do not apply.
- **No third-party requests.** Font and favicon inlined. No external `<link>`.
- **Theme:** OS-driven, no toggle, as v1.
- **Disclosure:** native `<details>`, opening instantly (§3).

**Gates**

| Gate | Pass |
|---|---|
| `node tools/test-isolation.js`, on a scratch copy of the site repo until port | PASS, with no edit to the test |
| `node engine/tools/content-parity.js sarthak-work <page>` | All strings verbatim, `[data-metric]` counts match |
| `node engine/tools/motion-parity.js --out <dir> home=<url>` | PASS |
| Visible impact (`RUBRIC.md`) | PASS |
| Lighthouse, mobile + desktop | Perf 100, LCP ≤ 1.3 s (v1 measures 1.1–1.2 s between runs), CLS 0, A11y 100 |
| Overflow at 390 | 0 px |
| No-JS and reduced-motion screenshots | Two finished charts, nothing hidden |
| Network log | 1 document, 0 other requests |
| Date-clock tests: 30 Oct, 31 Oct, 1 Nov, 3 Nov, 10 Nov, 1 Dec | Correct words, needle, late state |
| Fixture tests: 1, 8, 9, 12 projects; all done; only week; past ETA; 3 `now`; 1 step; 2030 ETA | No overflow, no "—" states, no "all projects" for one |

**Works in** Safari, Chrome and Firefox, without `animation-timeline`.
