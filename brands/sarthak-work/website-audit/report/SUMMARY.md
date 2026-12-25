# Sarthak.Work audit summary

Audited 2026-10-31. Full findings and evidence: `audit/report/home.md`. IDs below (`H-n`, `OD-n`) are defined there.

## Founder summary

1. The page is fast, private and honest. Lighthouse is 100/100/96 and that is not the problem.
2. It reads basic because it reports like a to-do list: words and counts, no picture of the work.
3. The whole page has one chart, 12 px tall. All the work is date-driven, yet there is no timeline.
4. A director on a phone cannot tell what is on track, what is late or what needs them.
5. The biggest thing on screen, "9 of 27 done", answers none of those questions.
6. The headline goes false the day after you write it. From 1 Nov the page will show this bug.
7. Nothing says who you are. No photo, role, credentials or contact.
8. 58% of the visible words can move behind a tap, unchanged, with diagrams taking their place.
9. Some lines read like internal notes. They are listed verbatim for you to decide on.
10. Before any timeline goes live, check the 1 Nov dates: a chart will expose those gaps.

## Top 10 fixes

Impact = effect on the 30-second director. Effort = build effort in `build.js`.

| # | Fix | Issues | Impact | Effort |
|---|---|---|---|---|
| 1 | Signature time axis as the first screen: today line, ETAs, `week:` bands | H-2, H-4 | Very high | Medium |
| 2 | Finish date logic: headline tied to its date, one Past ETA group, done state, next future delivery | H-1, H-3, H-12, H-14 | Very high | Low |
| 3 | Merge "What lands when" and "All projects" into one row per project | H-9 | High | Low |
| 4 | Two-layer cards: diagram first, verbatim text on tap | H-10 | High | Medium |
| 5 | Identity layer from owner material, plus favicon, theme colour, safe OG card | H-5, H-24 | High | Low, needs OD-12 |
| 6 | Demote "9 of 27"; name units; stop the 3 vs 4 "in progress" clash | H-7, H-8 | High | Low |
| 7 | Coverage heatmap for the matrix, with computed totals | H-16 | Medium | Low |
| 8 | Scaling: sort by urgency, group by status, fold done work, single-project layout | H-13, H-15 | Medium | Medium |
| 9 | Visual system: type scale, state colours at 3:1, tuned dark mode, fewer boxes | H-6, H-18, H-19, H-20 | High | Medium |
| 10 | Touch reachability: no hover-only content, clear disclosure controls | H-11, H-21 | Medium | Low |

## What to keep

| Keep | Why |
|---|---|
| One static page per viewer, no shared data, no client filtering | The isolation rule cannot break (`tools/test-isolation.js`) |
| `noindex`, `no-referrer`, `robots.txt Disallow: /`, no third-party requests | The link is the key |
| Lighthouse floor: LCP 1.1 s mobile, CLS 0, 53 KiB, no third parties | Brief rule 5 |
| Server-rendered output that works without JS, with absolute dates as the fallback | Page stays true if the script fails |
| Relative words ("Today", "Tomorrow", "Next week") in IST | Fastest read on a phone |
| The three-state vocabulary: done, in progress, not started | Simple, and it distinguishes by shape as well as colour |
| The rule against non-computed numbers; no percentages | This is what makes the page trustworthy |
| Honest status wording, with OD items for the owner | Candour is a professional signal if framed well |
| Steps per project, as ordered data | The base of every new diagram |
| Matrix row and column structure, and the Kritika Khurana link | Richest real data on the page |
| Hash links from rows to cards; cards closed by default on phones | Working path to depth |
| OS-driven light and dark, reduced-motion support, native `<details>` | Cheap, accessible, and no framework needed |
| "Private link for … Please do not forward." | Sets the right tone of confidentiality |
| "Team from a ₹200 Cr+ D2C brand", "Senior PM at Microsoft (Xbox)" | Exact wording is protected |

## Benchmark

Fetched 2026-10-31 as public pages. Their text was read, not screenshots of the products. No metrics are compared because none were published or measured.

| | [Linear project updates](https://linear.app/docs/initiative-and-project-updates) | [Basecamp hill charts](https://basecamp.com/shapeup/3.4-chapter-13) | [Zoho Projects Gantt](https://www.zoho.com/projects/gantt-charts.html) (India) | [GitHub Status](https://www.githubstatus.com/) |
|---|---|---|---|---|
| Lesson | Status is a human judgement, shown as a small fixed vocabulary | Counts mislead, so show position | Time is the main view, lateness is visible | One-line verdict first, then a row per component |
| Key pattern | Author picks "On track, At risk, or Off track" | "A dot that doesn't move is effectively a raised hand" | "Overdue items are highlighted in red"; "End Variance" and "Slippage" flags | Single banner, "All Systems Operational" |
| Freshness | "Update Missing" state when a report is overdue | Saved snapshots show movement | Baseline vs actual comparison | "Uptime over the past 90 days." |
| Sarthak.Work today | No health signal, no staleness warning | Largest element is a count | No time axis; "Past ETA" unstyled | Verdict is a 5-line sentence that goes stale |
| Take for the revamp | OD-13: optional owner-set health field; H-22 staleness | H-7: lead with position, not "9 of 27" | H-3, H-4: time axis and a late colour | H-2: verdict line plus one row per project |
| Do not copy | Workspace-level features | Dragging or hand-set dots (no data for it) | Dependencies, baselines: no such data here | Uptime bars: no equivalent data |

**Gap to beat:** all four tools are general software. None is an authored deliverable for one named client. A self-contained page, personal to one reader, with a designed time view, can feel more senior than any of them. Authorship is the opening v1 leaves unused.
