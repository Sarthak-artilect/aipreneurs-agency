# Handoff — Silwer Revamp

_Last updated: 2026-11-22_

## Where we are
**Stages 0–7 done locally; waiting on Sarthak's review of the preview and the pitch pack.** Folder `01_Projects/silwer-revamp`, repo `Sarthak-artilect/silwer-revamp`. Owner decisions are in `clients/silwer/design/OWNER-BRIEF.md`: concept A "Part by Part", H1 "For the Seasoned." kept verbatim, FIRST500 left out entirely, Run B built locally.

| Stage | State |
|---|---|
| 0–2 Intake, crawl, scaffold | ✅ |
| 3–5 Audit, research, direction, motion plan | ✅ live CRO 10.5 / 12.5 / 13 |
| Owner gate | ✅ 2026-11-21 (A, keep the H1, no FIRST500, local Run B) |
| 6 Build loop | ✅ home · collection · product (+ 4 colours from one template) |
| 7 Pitch pack | ✅ `d24e1a4` + Lighthouse JSONs |
| 8 Owner review + refine | ⏸ Sarthak |
| 9 Feed learnings back to Revamp-Engine | offered, not done |

## Final scores (bars: design 32/40, CRO 17/20 with every ★)
| Page | Design /40 | CRO /20 live → preview | Facts | Parity | Lighthouse phone live → preview |
|---|---|---|---|---|---|
| Home | 33 | 10.5 → 20 | pass | pass | 35 → 99 (LCP 31.8 → 2.0 s) |
| Collection | 34 | 12.5 → 20 | pass | pass | 63 → 99 (28.1 MB → 0.49 MB) |
| Product | 35 | 13 → 20 | pass | pass ×5 | 42 → 99 (TBT 1.6 s → 7 ms) |

Desktop 100 on all three; accessibility 100. SEO 58 on the preview on purpose (noindex, local robots.txt).

## Pitch pack
- `clients/silwer/PITCH.md` (founder-facing), `clients/silwer/SHOPIFY-IMPLEMENTATION.md` (quick wins ~4 dev-days, full build ~63 dev-days ± 30 %, estimates), `clients/silwer/audit/report/BEFORE-AFTER.md`, `audit/after/` (page shots + Teardown frames 0/25/50/75/100), `audit/lighthouse/preview-*.json` (median of 3).
- Preview link in PITCH is `[preview link: to be added]`: no deploy yet (needs Sarthak's OK; og:image needs an absolute URL at deploy).

## Open items
- **Client questions:** 20 in the footer (`source/missing.md`; send first 1, 21, 3, 18). Row 21 = health lines + the outsole card's "wet or dry surface" grip line.
- **Ice Blue / Lime White** Tap a part shows Ink Blue layers ("Shown in Ink Blue"): white midsole can't be keyed off the grey ground; client layered files fix it (row 18).
- **Placeholders:** founder and expert photos.
- **Hand checks:** smoothness at 2× on the MacBook Air and on the 4K 30 Hz monitor.
- **Optional polish:** desktop Teardown midsole leader bends at the insole's toe tip (frames 50/75 %); a desktop "See it measured ↓" link under the price (critic's idea for Futuristic 4 → 5); product phone page is ~10.9 screens.
- **Parity watch:** Ice Blue 0.62 vs the 0.60 floor (the "Explore more" rail), so don't trim phone motion there.
- Live theme owner unknown (custom theme 108): ask the client who owns the code.

## Gotchas
- Playwright's bundled browser isn't installed: launch with `channel: 'chrome'` (engine tools do this via `launch.js`).
- Playwright `click()`/`tap()` on the header shows a false 430 px jump (scroll-into-view obeys `scroll-padding-top`): test with `mouse.click(x,y)` / `touchscreen.tap(x,y)`.
- Two agents building the shared `dist/` at once breaks each other's runs: give reviewers a private build or run them one at a time when they rebuild.
- GSAP writes `translate: none`: lifts must use GSAP `y`, never a CSS `translate`.
- `/collections/all` is not in `collections.json`: use `all-shoes` (same 5 products).
- The harness blocks subagents from writing `SUMMARY.md`.

## Next steps
1. Sarthak reviews the preview (`npm run dev -- silwer`) and `clients/silwer/PITCH.md`.
2. On his OK: deploy a private preview (noindex) and put the link in PITCH; fix og:image to an absolute URL.
3. Stage 9 if he wants it: port the prerender plugin, motion-core idle hydration, `calm-check`, the parts alpha-edge check and cro-probe's `product-*` handling into Revamp-Engine, plus LEARNINGS.
