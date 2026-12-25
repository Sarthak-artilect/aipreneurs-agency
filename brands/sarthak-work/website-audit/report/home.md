# Audit: home (the one per-viewer page)

Audited 2026-10-31 against the token-free static copy, `source/baseline/baseline.html`. No live URL was opened. v1 is a single page, so "project detail" is a section here, not a template.

**Abbreviations:** `build.js` = `../sarthak-work-site/tools/build.js`. `before/` = `audit/before/`. `evidence/` = `audit/report/evidence/`.

**Word counts:** `metrics.json` says 689 words on desktop, but that count includes 89 screen-reader-only words (`.sr`). The truly visible count is **600** (`.sr` removed, re-measured). This report uses 600 for desktop. The phone figure of 297 stands.

**Simulations:** the 1-project, 9-project, all-done, week-only and past-ETA states came from running `build.js` unchanged with `DATA_DIR`/`OUT_DIR` pointed at a scratch folder, or from a frozen browser clock on the baseline. The sample data is synthetic ("Sample Viewer", "Sample project 1"). It is a stress test, not client data. Raw numbers: `evidence/simulation-metrics.json`.

---

## The answer: why Lighthouse 100 still reads "very normal and basic"

Lighthouse measures delivery. The owner's complaint is about communication.

| What a pro consultant's page does | What v1 does | Evidence |
|---|---|---|
| Gives a conclusion first | Gives a count first: the largest thing on screen is "9 of 27 done" | `before/phone-fold.png` |
| Draws time, because the work is date-driven | Writes dates as text; 0 time axes | `build.js:65-73` |
| Has a signature view | 1 chart, 12 px tall, 0.3% of page height | `metrics.json` `charts: 1`; `.bar` measured |
| Shows who is behind the work | A 16 px text wordmark, nothing else | `build.js:133`, `source/missing.md` |
| Uses a visual system with meaning | One blue, three icons repeated 132 times, 13 identical bordered boxes | `build.js:23-31`, `:124`, `:144` |
| Separates signal from record | Everything sits at the same level | `before/desktop-full.png` |

**Verdict:** the page is a correctly built to-do report. It is honest, fast and tidy, so keep those three qualities. It has no opinion, no authorship and no picture of the work.

---

## Purpose

A director opens a private link between meetings. They need three answers in 30 seconds: what is on track, what is late, what needs me. They then want proof that the work is in competent hands. The "next action" is usually nothing, or a reply to Sarthak.

## 30-second test on a phone (390 x 844)

| Reader's question | Answered? | Where | Finding |
|---|---|---|---|
| Who is this from? | Weak | fold | "Sarthak's work update for Rohit Khatri", no role or credentials |
| What lands next? | Yes | fold | Only as a 5-line sentence (H1), and only on the day it was written (H-1) |
| What is on track? | **No** | nowhere | No such signal exists in the data or on the page |
| What is late? | **No** | fold, once late | The tile says "Past ETA" and names no project (`evidence/past-eta-3nov-phone-fold.png`) |
| What needs me? | **No** | nowhere | No owner or waiting-on field exists. Only hints sit in prose ("for Rohit's review", "Presented to Rohit") |
| How far along is each project? | Late | y = 1291 px | The board starts 1.5 screens down |
| Why did a date move? | **No** | nowhere | No field for it |

Reading load: the phone shows 297 words with all cards closed, and desktop shows 600. At a general reading speed of 200-250 words a minute (an assumption, not measured here), 30 seconds covers about 100-125 words. So the closed phone page is more than twice what a 30-second reader can take in.

---

## Content and voice

- Wording is short, plain and factual. Honest admissions are a strength when placed well. **Content is frozen by the owner, so no rewrites are proposed here.**
- The voice mixes client-facing status with internal notes. See **Owner decisions** below.
- Depth is uneven: 40 words on `rohitkhatri-ai`, 153 on `aipreneurs-com`. The 84 extra words there are the V2 plan and service list, which describe the future site rather than project status.
- The credibility lines appear once, inside a small tile in the middle of card 2 (`aipreneurs-com.json`). A phone reader only sees them after opening Details.

## Visual design

- **Hierarchy:** on a phone, order of visual weight is the 52 px "9", then a 26 px five-line sentence, then 34 px tile numbers. The biggest element answers no question the reader has (H-7).
- **Rhythm:** every section is the same bordered white box at the same radius (H-6).
- **Type:** the system font stack means no brand voice. It renders differently per device. `h3` (21 px) is larger than `h2` (20 px), so the scale is inverted (`build.js:136,139`).
- **Colour:** one blue and greys. There is no colour meaning "late" or "attention", so nothing can ever look urgent (`build.js:124-125`).
- **Tier fit:** it reads as a clean admin template, not a consultant's deliverable. No image, mark or chart carries personality.
- **Identity:** `Sarthak.Work` at 16 px bold is the only brand element. `source/missing.md` lists logo, photo, title, credentials and contact as `[needs client input]`.

## UX and conversion (read as: next action)

- Lane and board rows link to cards, and the script opens the target card (`build.js:219-221`, read from code). That path should stay.
- Three sections re-list the same five projects before any depth appears (Redundancies below).
- There is no contact route and no reply action. If a reader has a question, the page gives them nowhere to go. Contact details need owner input.
- Trust signals: the "Updated" stamp, the private-link footer and honest status. No statement of who Sarthak is.
- Mobile: no overflow at 390 px (`scrollWidth: 390`), and the matrix fits (`evidence/phone-matrix.png`). The hard problem is length, not breakage: 3.5 screens closed, **6.9 screens** with every card open (`evidence/phone-all-open.png`).

## Technical SEO (read as: privacy and share surface)

The page is private, so SEO absence is correct. Do not "fix" it.

| Item | State | Verdict |
|---|---|---|
| `noindex,nofollow,noarchive`, `robots.txt Disallow: /` | Present (`build.js:231,254`) | **Keep** |
| `referrer: no-referrer` | Present | **Keep** |
| Canonical, structured data, meta description | Absent | Correct for a private page |
| Title | `Sarthak.Work · Rohit Khatri` | Fine, personal |
| Heading order | h1 > h2 > h3 > h4, valid | Fine; visual sizes inverted (H-20) |
| Alt text | No images; bar has `role="img"` + `aria-label` | Fine |
| Favicon, Apple touch icon, theme colour, OG tags | All absent | Weak share and tab presence (H-24) |
| Internal links | Hash links open the matching card | **Keep** |

## Performance

Lighthouse 12.8.2, local static copy, not the live URL (`audit/lighthouse/*.json`).

| | Perf | A11y | Best practices | FCP | LCP | TBT | CLS | Weight | DOM |
|---|---|---|---|---|---|---|---|---|---|
| Mobile | 100 | 100 | 96 | 1.0 s | 1.1 s | 10 ms | 0 | 53 KiB | 789 |
| Desktop | 100 | 100 | 96 | 0.3 s | 0.3 s | 0 ms | 0 | 53 KiB | 789 |

- Third parties: none. Requests: 1 document plus 1 failed favicon.
- Console: one error, a favicon 404 (`errors-in-console`). This is the entire 4-point Best Practices loss.
- `uses-text-compression` fails only because the audit used a local server without gzip. The file compresses to about 6.9 KB. Compression on Vercel was not measured here, so check it in the build stage.
- **Budget for richer diagrams:** 28 KB of the 53.5 KB HTML (53%) is the same three SVG icons repeated inline (H-28). Moving to `<symbol>`/`<use>` frees room for inline charts.

---

## Text-to-diagram ratio by section (desktop, visible words only)

| Section | Words | Height px | % of page | Data marks | Diagram px | Diagram share |
|---|---|---|---|---|---|---|
| Header | 33 | 214 | 6% | 0 | 0 | 0% |
| Summary | 23 | 188 | 5% | 6 (3 bar segments, 3 legend) | 12 | 6% |
| What lands when | 52 | 235 | 7% | 0 | 0 | **0%** |
| All projects | 46 | 288 | 8% | 30 (27 dots, 3 legend) | 80 | 28% |
| Project detail | 437 | 2358 | 66% | 72 visible | 474 | 20% |
| Footer | 9 | 23 | 1% | 0 | 0 | 0% |
| **Page** | **600** | **3569** | | **108** | **566** | **16%** |

The diagram share is generous: the detail figure includes the stepper's label text. The "data marks" total is not 132 because 27 card dots are hidden on desktop, and the total includes the 3 bar segments.

### Project detail, word by word

| Card | Total | Header + summary | Step labels | Last done / Pending / After | Blocks (matrix, plan, pillars) |
|---|---|---|---|---|---|
| bootcamp | 74 | 20 | 16 | 38 | 0 |
| aipreneurs-com | 153 | 26 | 16 | 27 | 84 |
| brand-revamps | 106 | 31 | 19 | 39 | 17 |
| rohitkhatri-ai | 40 | 19 | 7 | 14 | 0 |
| ai-content | 62 | 31 | 9 | 16 | 0 |

### Text that a diagram can carry (wording unchanged, moved behind a tap)

| Text block | Words | Diagram that replaces it on the first layer | Stays behind disclosure |
|---|---|---|---|
| Last done / Pending / After lists | 134 | Count chips per group, with the card's stepper showing position | All items verbatim |
| Plan + pillars tiles | 84 | Heads only: 3 and 5 labelled nodes (structure, no quantities) | All body text verbatim |
| Summary sentences | 60 | Status rail and ETA marker | Sentence verbatim, one tap away |
| Step labels | 67 | Named on the active step only, the rest as segments | All labels verbatim |
| What lands when (52) + All projects (46) | 98 | One merged timeline row per project | Names, `etaNote`, counts all visible on rows |

Moving the first four blocks takes **345 of 600 visible words (58%)** off the first layer without changing or removing a single word. Merging the last row removes more, because those lists repeat each other.

**Rule for the build:** any chart that summarises text must keep that text reachable by tap, not hover (H-11).

---

## Every data shape: today vs possible

Nothing here needs invented data. "Computed" means computed from the fields named.

| Shape | Shown today as | Could be shown as | Do not do |
|---|---|---|---|
| `steps` (ordered, 4-7, 3 states) | Dots on board; stepper in card; aggregate bar | One segmented rail per project, with the active step named. Steps done/total on the row | Do not turn into "% complete": steps are unequal. Do not give steps dates: they have none |
| `eta` (date or `week:`) | Text in 5 places | A shared time axis: a today line, day ticks, and `week:` as a **band** not a point. Computed "days left" | Do not plot `week:` as an exact day. No predicted finish dates |
| `status` (active, queued, done) | 2 number tiles | Row grouping and order (active, queued, done), or row weight | Do not mix with step states under one label (H-8) |
| `matrix` (4 x 6, 24 cells) | Icon table inside card 3 | Coverage heatmap with computed column totals: Demo 4/4 done, Audit 3/4 in progress, Link 1/4 done, Scope, Review and Mail 0/4. Cell totals: 5 done, 3 in progress, 16 not started | Do not merge into the 27-milestone total; the two are separate counts |
| `plan` (3 head + text) | 3 grey tiles | 3 labelled nodes, text on tap. Purely structural | No scores or weights |
| `pillars` (5 head + text) | 5 grey tiles | 5 labelled nodes, or one row of chips, text on tap | No coverage chart; no data supports one |
| `lastDone` | Tick list | "Last done" pill beside the rail, text on tap | No invented timestamps |
| `pending` | Hollow-circle list | Count chip at the rail end, list on tap | No 1:1 step mapping: the data does not support it ("Final demo link + mail draft" covers 2 steps) |
| `after` | Hollow-circle list | A gate: 3 inputs flowing into "Then, to open enrolments" | Do not draw as a sequence: the data has no order |
| `activity.lastActivity` | Small eyebrow text | Computed "days since" tick on the rail. An empty state where `null` | Do not call it health: it measures repo or file touches (H-23) |
| `activity.updatedAt` | "Updated 31 Oct, 2:54 am IST" | Computed freshness ("3 days ago") next to the stamp | |
| `source/activity-commits.json` | Not shown | Hold back. Aggregate only, with no daily series; 2 of 5 projects have no data. See OD-14 | Do not use as an effort or productivity score |

**What cannot be computed:** "on track" and "needs you". The data has no planned step dates and no owner field. Linear makes health an author's choice for the same reason. Honest computed substitutes exist (Past ETA, due within N days, steps left, days since last activity). A true "on track" or "needs you" requires an optional owner-set field (OD-13).

---

## Redundancies (same fact, several places)

| Fact | Where it appears | Count |
|---|---|---|
| A project's ETA (bootcamp) | H1, Next delivery tile, lane head, lane date, board row, card | **6** |
| A project's name | H1 (shortened), lane, board, card | 4 |
| Step states | Summary bar (rolled up), board dots, card dots or stepper | 3 |
| `etaNote` | Lane, card; bootcamp's also a step label | 2-3 |
| State legend | Summary (with counts), board | 2 |
| "Requested by Rohit" | Summary, step, last done: 3 in a 40-word card | 3 |
| "V1 concept dropped" | Summary, step, last done | 3 |
| Demos built for 4 brands | Summary, step, last done, matrix Demo column | 4 |
| Site audits | Step, pending, matrix column | 3 |
| Workflow + engine upgrade | Summary, `etaNote`, 2 steps, 2 pending | 4 places |

The fix is structural: keep each sentence, but show each **fact** once on the first layer (H-9).

---

## Scaling behaviour

Run from `build.js` unchanged. Scenario with "8+" actually had 9 projects.

| Scenario | Phone | Desktop | What goes wrong | Evidence |
|---|---|---|---|---|
| 1 project | 1.6 screens | 1.5 screens | Same project 3 times in a row. "All projects" has 1 row. "Across all projects" is untrue. "Queued 0" tile. | `evidence/sim-one-desktop.png` |
| 5 projects (today) | 3.5 screens | 4 screens | Baseline | `before/` |
| 9 projects | 5.5 screens, board at y = 1866, detail at y = 2648 | 6.7 screens | 7 stacked lanes on phone. Board in viewer order, not urgency. Nothing groups or folds. H1 has no length limit | `evidence/sim-eight-phone.png` |
| Everything done | 2.9 screens | 3.8 screens | Empty "What lands when" heading. "Next delivery —". Cards still show "Tomorrow" | `evidence/sim-alldone-desktop.png` |
| Only `week:` ETAs | 2.1 screens | 2 screens | "Next delivery —" although a delivery is next week | `evidence/sim-weekonly-phone.png` |

---

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| H-1 | **Critical** | Static headline goes false the day after writing. On 3 Nov it still says "lands today" directly above tiles saying "Past ETA". | `build.js:236`; `viewers.notoken.json`; `evidence/past-eta-3nov-phone-fold.png` | Keep the string verbatim, but tie it to its date. When the read date is later than the `updatedAt` date, the client script moves it into a dated note. The first screen then leads with the computed status view. |
| H-2 | **Critical** | First screen cannot answer on track, late or needs me. The fold is spent on a 225 px header and an aggregate. | 30-second test above; `before/phone-fold.png` | Make the first screen a status view: every project, its ETA position and its state, inside 844 px, using computed facts only. |
| H-3 | **Critical** | Past-ETA handling is unfinished. The tile says "Next delivery: Past ETA" with no project. Cards replace the date with "Past ETA", losing it. Board rows keep the old date. Each past date gets its own identical lane. No styling or reason. Fires from 1 Nov. | `build.js:60,69,83,105,216`; `simulation-metrics.json` `past-eta-3nov-*` | One "Past ETA" group holding all late projects, date always visible, days-late computed, a dedicated colour token. Next delivery picks the next **future** ETA. Optional owner reason field (OD-13). |
| H-4 | **Critical** | Date-driven work has no time axis, and the only chart is 12 px. This is the main reason it reads as basic. | `metrics.json`; `build.js:65-73,147` | Build a signature time axis from `eta` with a today line and `week:` bands. Server-rendered inline SVG. |
| H-5 | High | No authorship. Nothing says who Sarthak is or why to trust him. | `source/missing.md`; `build.js:235-237` | Designed identity block from owner-supplied material. Until then, a stronger wordmark only; no invented title. See OD-12. |
| H-6 | High | 13 same-weight boxes (1 meter, 3 tiles, 3 lanes, 1 board, 5 cards). Nothing is dominant; everything is equal. | `build.js:144`; `before/desktop-full.png` | One dominant view, then lighter open layouts. Reserve cards for real grouping. |
| H-7 | High | "9 of 27" is the largest element but adds unrelated projects. Of the 9, 1 is a request ("Requested by Rohit"), 2 are on the dropped V1 concept, and 2 are on a V1 "below the bar". | `build.js:51`; `source/data/projects/*.json` | Demote to a small label. Lead with per-project rows. |
| H-8 | High | Two different "in progress" numbers sit side by side: "4 in progress" (milestones) and tile "In progress 3" (projects). "Queued" and "Not started" also overlap. | `build.js:54,58-59`; `before/phone-fold.png` | Name the unit in each label, or remove the tiles in favour of grouped rows. |
| H-9 | High | Same facts are repeated across sections (table above). A reader scrolls 1.5 screens to reach anything new. | Redundancies; `build.js:236-242` | Merge "What lands when" and "All projects" into one row per project. |
| H-10 | High | Project detail is 66% of page height, 73% of words and 0 charts beyond the stepper. Open on phone it is 5803 px. | `metrics.json`; `simulation-metrics.json` `phoneAllOpen` | Two-layer cards: diagram first, verbatim text on tap. |
| H-11 | High | Touch readers cannot reach some content. Matrix full names exist only in `title`, so "Site audit: what lags" and others are unreachable on a phone. Board dots and bar segments are hover-only too. Collapsed-card dots have no label at all. This fails brief rule 1 today. | `build.js:47,81,94-95,108` | Replace `title` with tap-reachable text. A visible legend or a disclosure, never hover. |
| H-12 | High | No finished-project state. `data-eta` runs on done projects, so they read "Tomorrow" and later "Past ETA" forever. Full cards stay in place. Empty section heading renders. | `build.js:105,216,66-67`; `evidence/sim-alldone-desktop.png` | Skip relative dates when `status` is `done`. Show a done state and fold done work to the end. Hide empty sections. |
| H-13 | High | 8+ projects: nothing sorts, groups or folds. 7 lanes on a phone push the board to y = 1866. | `evidence/sim-eight-phone.png` | Sort by urgency, group by status, cap the first layer. Server-side only; no client-side viewer filtering. |
| H-14 | Medium | Next delivery ignores `week:` ETAs and shows "—" when a delivery is next week. | `build.js:46`; `evidence/sim-weekonly-phone.png` | Include `week:` ETAs when choosing the next delivery. |
| H-15 | Medium | 1 project: one project thrice, and "all projects" copy is untrue. | `evidence/sim-one-desktop.png` | Single-project layout: hide the rollup, go straight to its rail and detail. |
| H-16 | Medium | Matrix is the richest data but sits inside card 3, hidden on phone, with no totals. | `build.js:92-97,220` | Add computed row and column totals. Consider promoting it as a first-layer view of that project. |
| H-17 | Medium | Pending bullets always use the "not started" icon, even for items whose step is in progress ("Fix typography errors" vs step "Typography + content fixes"). | `build.js:114`; `bootcamp.json` | Use a neutral bullet in Pending, since items do not map 1:1 to steps. |
| H-18 | Medium | Non-text contrast is below the 3:1 WCAG 1.4.11 target, and Lighthouse does not test it. Light: not-started ring 1.96, in-progress vs track 1.41, track vs card 1.26. Dark: ring 2.67, done vs in-progress 1.87, track vs card 1.28. 14 of 27 milestones use the faintest mark. | Computed from `build.js:124-125` | Set state colours to at least 3:1 in both themes. Separate states by shape as well. |
| H-19 | Medium | Dark mode is an inversion, not a design. In the bar, in-progress reads as a dim version of done. Layout unchanged; no depth. | `before/phone-dark-fold.png`, `before/desktop-dark-full.png` | Design dark as the signature theme or tune it separately. Keep OS-driven switching. |
| H-20 | Medium | Type: `h3` is larger than `h2`. The phone H1 takes 148 px, and the header 225 px (27% of the fold). Weights 650 and 680 may round on devices without variable fonts. | `build.js:134-139`; `simulation-metrics.json` `phoneY` | New scale. Any brand font must be subset and inlined, with no third-party request. |
| H-21 | Medium | Disclosures have weak cues. On desktop, clicking a card header collapses it, with default cursor and no icon. On a phone, an open card has no close control because "Details" disappears. | `build.js:166-167` | Explicit toggle with open and closed states, and a 44 px target. Keep native `<details>`. |
| H-22 | Medium | Freshness is unexplained: readers must do date maths, and nothing warns when a page is old. "2:54 am" is an awkward stamp for a client (OD-11). | `build.js:233,235` | Computed age next to the stamp, from the existing `data-updated` value. |
| H-23 | Medium | "Last activity" is less solid than it looks. `aipreneurs-com` reads the V1 repo only, and real V2 work is not in sources. `ai-content` uses a file modified time. `rohitkhatri-ai` silently shows nothing. | `refresh.js`; `source/missing.md`; `activity-commits.json` | Owner updates `sources`. Show an explicit empty state. Label neutrally. |
| H-24 | Medium | Favicon 404, the only Lighthouse deduction. No Apple touch icon, theme colour or OG tags, so the WhatsApp or tab first impression is bare. | `errors-in-console`; `build.js:230-232` | Inline favicon, theme colour, and a generic brand OG card holding no project or viewer data. Verify isolation test still passes. |
| H-25 | Medium | Engine template conflicts with this brief. `design/DESIGN-DIRECTION.md` says Google Fonts and GSAP + Lenis; brief rule 4 bans third-party requests and framework dependencies. `RUBRIC.md` still scores products and add-to-bag. | `design/DESIGN-DIRECTION.md`; `design/RUBRIC.md`; `BRIEF.md` | Replace those lines when writing the direction. |
| H-26 | Low | When a date has no relative word, the lane head prints it twice ("Thu 5 Nov  Thu 5 Nov"). `data-show-date` is a dead attribute. | `build.js:69`; `evidence/sim-eight-phone.png` | Print the date once. |
| H-27 | Low | Printing from a phone likely outputs collapsed cards, as there is no print rule opening `<details>`. From code, not tested. | `build.js:206,220` | Print rule to expand details. |
| H-28 | Low | 53% of page bytes are the same 3 icons repeated 132 times. | `baseline.html` (28,127 of 53,516 bytes) | Use `<symbol>`/`<use>`. |

---

## Owner decisions: client-perception risks

Listed verbatim. **No rewrites are proposed**, because content is frozen. Disclosure lowers exposure but does not remove the string. Options for each: keep, keep behind a tap, or the owner rewords.

| ID | Risk | Verbatim | File | Why it may read badly |
|---|---|---|---|---|
| OD-1 | High | "V2 plan: no client work yet, so we win on these" | `aipreneurs-com.json` | Internal positioning, and an admission, on a page meant to build credibility |
| OD-2 | High | "V1 is built, output is not up to the mark. Workflow and engine upgrade next week." | `ai-content.json` | Self-criticism in the lead sentence, with no outcome framing |
| OD-3 | High | "V1 tested. Output was below the bar." | `ai-content.json` | Same, stated again |
| OD-4 | High | "V1 reviewed and dropped on 31 Oct. The concept did not land." | `aipreneurs-com.json` | Reads as a failed attempt |
| OD-5 | Medium | "V1 concept dropped. A new, futuristic V2 is being researched for Rohit's review." | `aipreneurs-com.json` | Same. "Researched" sits close to a next-day ETA |
| OD-6 | Medium | "Requested by Rohit. Nothing built yet. Start and close next week." | `rohitkhatri-ai.json` | Blunt about a request from the viewer himself |
| OD-7 | Medium | "Research brands and sites Sarthak likes" | `aipreneurs-com.json` | Sounds taste-led, not client-led |
| OD-8 | Medium | "Fix typography errors", "Modify some content" | `bootcamp.json` | Exposes small defects; vague |
| OD-9 | Low | "Sarthak's eye on each demo", "Sarthak's review", "Design sync (Sarthak)", "Pick up next week" | `brand-revamps.json`, `bootcamp.json`, `rohitkhatri-ai.json` | Third-person shorthand, like a personal note |
| OD-10 | Medium | Headline "Services we offer", plus etaNote "V1 delivered" under "Today" | `aipreneurs-com.json`, `bootcamp.json` | The services block looks like a sales insert in a status page, though it is V2 site content. "V1 delivered" reads as already done |
| OD-11 | Low | "Sarthak's work update for Rohit Khatri", "Updated 31 Oct, 2:54 am IST" | `build.js:235,237` | Generator strings, third-person and a 2:54 am stamp. Are these in the content freeze? |

### Decisions that are not about wording

| ID | Decision | Why it matters |
|---|---|---|
| OD-12 | What identity goes on the page? Photo, title, contact, logo | `[needs client input]`. H-5 cannot be finished without it |
| OD-13 | Add optional owner-set fields? `health`, `waitingOn`, `etaReason` | The only honest route to "on track", "needs you" and "why late". Without them the page shows computed facts only |
| OD-14 | Show commit data at all? | Measured, but missing for 2 of 5 projects, and `activity-commits` is outside the brief's computed sources |
| OD-15 | **Check Sunday 1 Nov ETAs before a chart goes live** | `brand-revamps` is 1/7 and `aipreneurs-com` 2/6, both due 1 Nov. `brand-revamps` last activity is 27 Oct. A timeline makes that gap far more visible than today's text. This report makes no forecast, only flags the visibility |
| OD-16 | Are these data points meant to differ? "Demo links" step is not started while Kritika Khurana's Link cell is done. Summary says "3 brands" while the matrix lists 4 | A careful reader may ask |
| OD-17 | Are project records safe for every viewer? Data is per project, not per viewer | OD-1 and the named prospect brands go to anyone given that project. Rohit may see them differently from a client |
| OD-18 | `sources` is the one data field never rendered. Keep it private? | Brief rule 1 says every string stays reachable, but it holds internal paths and should stay off the page |
