# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3, and the two gates below pass.** Conversion mechanics are scored separately by `revamp-cro-reviewer` on `engine/templates/CRO-CHECKLIST.md`.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably PureFlow: the real logo file (black tile), real packshots on their own backdrops (Black pack on `--flow` cyan, Transparent on `--wall` white), the "Wide Open" palette (paper, wall white, pack cyan #15CBDD, ink; bright everywhere, nothing dark), the brand's own words ("Breathe better. Live better.", "Perform \| Breathe \| Recover", "Every breath counts") and its honest test voice with limits | Stock imagery, lorem ipsum, redrawn logo; a dark or black-led page; darkened photos; any banned claim (47 %, 12+ hours, #1/only, free shipping); infographics with baked claims; the AI symptom photos |
| 2 | Futuristic feel | Feels ahead of Flux Theory, Nervana and Dandy at this price tier and holds up next to the KK benchmark: "Wide Open" on home (scroll parts the white walls, the cyan passage fills the screen, FLOW widens on the width axis, air lines draw, the CTA docks as a chip), "The line-up" on the collection, "The narrowest point" (0.64 → 0.82 cm² to scale, limits in frame) on the product page; same feel at 390 px | A curtain/fade or colour change only; a day-to-night or light-to-dark flip (KK's mechanism); motion that loops at rest; a hero that delays the price or hides the button; a Dawn-like or Hostage/Intake clone |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | At 390 px, before scrolling, a stranger can say what is sold and what to do next; the path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy; a hero that is mood only; price or button outside the first phone screen on the product page |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

**Conversion gate** (`library/conversion/`): `revamp-cro-reviewer` must score the page **≥ 17/20 with every ★ item met and no must-have element missing** (`design/CRO-SPEC.md`), backed by `node engine/tools/cro-probe.js <slug> <page>`. A page that fails is not ship-ready at any design score.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
