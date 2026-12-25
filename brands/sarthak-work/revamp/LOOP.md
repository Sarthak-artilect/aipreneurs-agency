# Sarthak.Work build loop

Approved 2026-10-31. Decisions are in §6 of `design/DESIGN-DIRECTION.md`. This file overrides the engine's Vite, GSAP, `snap.js` and Shopify defaults.

Run: workflow `sarthak-work-loop` (no required args). It builds in slices, then reviews and fixes, at most 2 rounds. It stops before the live site.

```
Foundation → first-screen → landing → records
                                         ↓
      ┌─→ critic + gates  ∥  fact-checker ─→ pass? → Pack → STOP (owner approves the port)
      └── fix ←──────── no (max 2 rounds) ─→ stop and report open issues
```

## Where to build

`clients/sarthak-work/preview/gen/` has the same layout as `../sarthak-work-site`, so the port is a file copy.

| Path | What |
|---|---|
| `tools/build.js`, `tools/lib.js` | v1 generator: the starting point. Keep `page(id, viewer)`, `DATA_DIR`, `OUT_DIR` and the output names |
| `tools/sections/*.js` | New pure render functions from §5.8 |
| `tools/test-isolation.js` | Copy of the site's test. Never edit it |
| `data/` | Real wording with a placeholder token (`previewtoken0`). No real token enters this repo |
| `dist/rohit-previewtoken0.html` | The page under review |

The rest of `preview/` (Vite scaffold) is unused. `node preview/gen/tools/build.js` builds the page.

## Slices

| Slice | Done when |
|---|---|
| Foundation | `computeFacts` returns every number on the page; tokens light + dark; symbols; head; script skeleton; masthead; footer |
| Foundation also | `identity` slot in `renderMasthead`; B612 Mono Bold subset base64-inlined per §2 (fetch from `google/fonts`, keep `OFL.txt` beside the source) |
| first-screen | Phone 390 × 844 shows all projects and the next delivery; `[data-metric]` on every count; `[data-tile]` on every tile; `[data-headline-date]` dateline |
| landing | Both end states are complete static charts; every mid-scroll frame is readable; `#t-when`, `[data-chart]` set |
| records | All wording reachable, sequencer built, every §5.7 rule holds, `health`, `waitingOn`, `etaReason` slots built and collapsed when empty (§6) |

## Hard gates

`node clients/sarthak-work/tools/gates.mjs --lighthouse --motion --impact` writes `audit/gates/report.json` and shots. Any failure blocks ship-ready at any score.

| Group | Gates |
|---|---|
| Trust | Isolation test · content parity (every string verbatim) · computed counts · no stray percent |
| Page | Overflow 0 · no page errors · 0 third-party requests · tap targets ≥ 44 px |
| States | Finished with no JS · finished in reduced motion |
| Time | Read on 30 Oct, 31 Oct, 1 Nov, 3 Nov, 10 Nov, 1 Dec: no stale headline, no "Next delivery: Past ETA" |
| Scale | 1, 8, 9, 12 projects · all done · week only · past ETA · 3 `now` · 1 step · 2030 ETA · 7 steps |
| Feel | Motion parity · large-area impact |
| Speed | Lighthouse perf + a11y 100, LCP ≤ 1.3 s, CLS 0 (v1 measures 1.1–1.2 s between runs) |
| Weight | Inline JS ≤ 5.2 KB, ≤ 2.6 KB gz · HTML ≤ 60 KiB, ≤ 20 KB gz |
| Reading | Words before any tap ≤ 225 at 1440 and 390 · screens ≤ 2.4 and 2.75. First-screen words are recorded, not gated |
| Flight (`--impact`) | Scroll range ≥ 600 px at 390 × 844, ≥ 400 px at 1440 × 900, 1920 × 1080, 2560 × 1300 · 0 tiles on text, swept every 6 scroll px · `impact-*-25/50/75` frames for the stranger test, `impact-*-dark-b` for the dark end frame |

Baseline run on v1 with every flag: 24 of 34 pass. 8 failures are the audit's real bugs (stale headline, Past ETA tile, one-project wording, "—" state, a tap target), so the gates demonstrably catch them; the other 2 are `--impact`. `--impact` needs `[data-tile]`, so it has nothing to measure until the first-screen slice exists.

Impact reads tile travel from the `#fl` flight clones during the scroll, in page coordinates, because row tiles stay put and §4.2 removes the layer at p = 1. No clones scores 0; the end frame must hold no layer and no ghost. The rubric's viewport-pixel check is recorded, not gated: a static page scored 56.5% on it, because scrolling alone repaints the viewport.

## Review steps (critic)

1. Build, then run the gates command. Report `gates` and `gateFailures`.
2. Read `audit/gates/shots/`: phone and desktop, light and dark, folds, no-JS, reduced motion, `clock-*`, `fixture-*`, `impact-*`.
3. Score `design/RUBRIC.md` with its translation table: schema key `product` is data presentation, `conversion` is next-action clarity.
4. Count words visible before any tap at 1440 and 390. Targets: ≤ 225 each (205 before the owner's identity and statuses were added), from 600 and 297.
5. Compare against the research references and `library/benchmarks/kk/`. A tidy dashboard with no signature moment is at most 3 on Futuristic feel.

## Budget guards

- At most 2 fix rounds. No new npm dependencies, no image or video generation.
- Work only inside this repo. `../sarthak-work-site` is read-only and must not be deployed from a loop.
- Content wording is frozen unless the owner's decisions in the direction say otherwise.

## Pack (after a pass)

- `audit/after/`: phone and desktop, light and dark.
- `audit/report/BEFORE-AFTER.md`: words, screens, charts, Lighthouse, one table.
- `PORT-PLAN.md`: files to copy, the `CLAUDE.md` motion line to update, anything `ship.js` needs. The token never enters this repo.

## Port (separate owner approval)

The live page is what Rohit sees, so a pass does not ship. After the owner signs off: copy `tools/build.js` and `tools/sections/` into `../sarthak-work-site`, run `tools/test-isolation.js` there, then `npm run ship`.
