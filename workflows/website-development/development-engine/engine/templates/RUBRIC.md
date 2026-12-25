# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.** Conversion mechanics are scored separately by `dev-conversion-reviewer` with `CRO-CHECKLIST.md`.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably {{NAME}}: real logo (or the approved provisional wordmark), real products or services, the [concept] palette, the brand's own voice | Stock imagery presented as the brand's, lorem ipsum, a redrawn logo |
| 2 | Futuristic feel | Feels ahead of the award-level research references at this price tier and holds up next to the benchmarks (`library/benchmarks/`); one signature moment per page a founder would screenshot | Looks like a theme template, or a tidy category-leader clone with no signature moment |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Offer clarity | At 390 px, before scrolling, a stranger can say what is sold, for whom and what to do next | The hero is mood only; the offer appears after the fold |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected; motion never delays the CTA or price | Everything animates; janky scroll; CTA hidden behind an animation |
| 7 | Factual accuracy | Every name, price, policy, number and quote matches `source/` and `COPY.md` | Any invented claim, review or stat |
| 8 | Conversion path | The path from arrival to the primary action is obvious on every page; proof sits next to the ask; policies are honest and visible | Hidden prices, hidden policies, dead ends |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A failing page is not ship-ready at any score; "Mobile experience" scores 2 at most until it passes.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the launch pack.
