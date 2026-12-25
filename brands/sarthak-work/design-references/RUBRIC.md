# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Sarthak.Work's own page for this viewer: text wordmark, the real projects in their exact wording, the What Lands When tile system and palette, one calendar tower no other client would get. Reads as an authored deliverable from a senior consultant | Stock or generic dashboard kit, lorem ipsum, a drawn logo, invented identity copy, or a `[needs client input]` placeholder visible on the page |
| 2 | Futuristic feel | Holds up next to the KK benchmark (`library/benchmarks/kk/`) and the research references: The Landing moves all tiles from rows to the calendar under the reader's scroll, and a director would screenshot the tower. Flat, exact, instrument-grade. Motion carries data | Looks like an admin template or KPI row; the signature is a fade or colour change; motion carries no data; gradients, glow, glass or fake live marks |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

## Translations for this dashboard

Rows 3-8 above are the engine's store wording. For Sarthak.Work the critic scores them with the wording below, which replaces those rows.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 3 | Visual hierarchy and type | One focal point per viewport; passes the squint and text-mask tests; display face only for ETA words, totals and H2s; 12 px floor | A count as the biggest thing on screen, competing headlines, `h3` larger than `h2` |
| 4 | **Data presentation** (was Product presentation) | Each data shape has its mapped form (§5.6); shape and colour both carry state, 3:1 in both themes; direct labels; week ETAs are bands; one tile is one step everywhere | A chart needing data we lack, a `week:` drawn as a point, stretched rows that imply percent, a legend where a label fits |
| 5 | Mobile experience | 390 px is designed, not shrunk: all five rows in or near the first screen, 44 px targets, every moment has a phone version with the same feel, no hover-only content | Horizontal scroll, tiny tap targets, motion only on desktop, content reachable only by `title` |
| 6 | Motion restraint | Motion carries data; only `now` breathes; done is still; state changes 100-200 ms; no JS and reduced motion show two finished charts | Decorative motion, reveal-on-scroll on every block, pinned scroll, janky scroll |
| 7 | Factual accuracy | Every string matches `source/data/`; every number is computed; `content-parity.js` passes; nothing implies on track or needs you | Any invented claim, health word, percentage, forecast, or a credibility line moved or reworded |
| 8 | **Next-action clarity** (was Conversion clarity) | In 30 seconds a reader knows what lands next, whether anything is past ETA, how far each project is, and how to open the record. Late work is plain and keeps its date. Limits are honest: no fake "needs you" | Next delivery unclear, a late project hidden or missing its date, "—" states, a stale headline presented as current |

Row 7 also needs the isolation gate: `tools/test-isolation.js` must pass with no edit. A leak is an auto-fail for the whole page, at any score.

## Large-area visible-impact gate

`motion-parity.js` proves smoothness, not impact (LEARNINGS 2026-10-31). Run this too. Take the viewport screenshot at the first frame and at the frame where the calendar is fully in view, then compare.

| Check | Phone 390 × 844 | Desktop 1440 × 900 | Sketch |
|---|---|---|---|
| Viewport pixels changed between frames | Recorded, not gated: a static page scores 56.5% from scrolling alone | Same | 22.4%, 16.0% |
| Median tile movement in page coordinates | ≥ 140 px | ≥ 350 px | 175, 646 px |
| Tiles that move at all | 27 of 27 | 27 of 27 | 27 of 27 |
| Tallest chart in view at the end | ≥ 380 px | ≥ 380 px | 430 px |
| Mid-scroll frame | Reads as tiles in transit, row text already clear | Same | Fails in the sketch: fix in build |
| Named test | A stranger shown the two frames says the page changed, without being told where | Same | |

A page that fails is not ship-ready at any score, and "Futuristic feel" scores 2 at most until it passes. Do the same check in light and dark.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
