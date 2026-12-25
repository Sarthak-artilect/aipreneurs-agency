# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Pique: leaf/blade mark (SVG rebuild, flagged), the brief's near-black + rationed lime ("The Green Thread": graphite = interest, lime = growth), the brief's own lines verbatim, product UI built in HTML/SVG with the Campaign Snapshot tagged SAMPLE | Stock imagery, lorem ipsum, ManyChat copy or claims, lime used as decoration everywhere, unlabelled sample numbers |
| 2 | Futuristic feel | Feels ahead of the research references (Grail, Linearity, Moto, Heron) and holds up next to the KK benchmark (`library/benchmarks/kk/`): the scroll-driven Green Thread hero (comment → DM → Snapshot, page turns lit, "growth." resolves) is the moment a founder would screenshot, on phone and desktop | Looks like a generic dark SaaS template or a ManyChat clone; hero moment is only a fade, glow or colour change |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
