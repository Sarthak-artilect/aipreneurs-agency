# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3, and the three gates below pass.** Conversion mechanics are scored separately by `revamp-cro-reviewer` on `engine/templates/CRO-CHECKLIST.md`, and the product manager accepts the page against `design/SELL-PLAN.md`.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Viralfind: real logo, real products, the owner's Outlier lockup, the "Above the line, read beneath" materials (paper and charcoal, Electric Cobalt as light and action, marigold reserved for outliers), the brand's own voice | Stock imagery, lorem ipsum, redrawn logo |
| 2 | Futuristic feel | Feels ahead of the award-level research references at this price tier, and holds up next to the KK benchmark (`library/benchmarks/kk/`); one signature moment per page that a founder would screenshot or share, placed where the sell plan puts it (Viralfind: the X-ray in the demo's Reader); charcoal stages built from real product chrome, not pasted cards | Looks like a Shopify Dawn template, or a tidy category-leader clone with no signature moment; or a signature moment that holds the scroll above the first products beyond the plan's budget |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | At 390 px, before scrolling, a stranger can say what is sold and what to do next; a product with its price is on screen within the category's limit; the path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy; a hero that is mood only; price or button outside the first phone screen on the product page; screens of story before the first product |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

**Conversion gate** (`library/conversion/`): `revamp-cro-reviewer` must score the page **≥ 17/20 with every ★ item met and no must-have element missing** (`design/CRO-SPEC.md`), backed by `node engine/tools/cro-probe.js <slug> <page>`. A page that fails is not ship-ready at any design score.

**Sell-path gate** (`library/pm/`): `node engine/tools/sell-probe.js <slug> <page>` must print no ✗ against this category's gate numbers (`library/pm/gates.json`, tightened or loosened only in `design/SELL-PLAN.json`): where the first product with a price sits, where the 4th product sits, products in the first 3 phone screens, the longest stretch with nothing to buy, pinned scroll, product pictures painted when they reach the screen, and a readable headline in the first second and a half. Page length is printed with a ~ as a guide and never fails a page. Then `revamp-pm` accepts the page against every acceptance line of the plan. A page that fails is not ship-ready at any design score.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
