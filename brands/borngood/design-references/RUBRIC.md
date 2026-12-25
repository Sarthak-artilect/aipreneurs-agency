# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3, and the two gates below pass.** Conversion mechanics are scored separately by `revamp-cro-reviewer` on `engine/templates/CRO-CHECKLIST.md`.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Born Good: real logo, real pack photos on their own flat grounds, the One Good Bottle palette (cream bottle, paper base, the four room grounds and label colours, `--forest` buttons), the label wave as the only graphic, lower-case headings and "have a clean day!" in the brand's own voice | Stock imagery, lorem ipsum, redrawn or recoloured logo, packs on white boxes, a dark section, the brand green under small text |
| 2 | Futuristic feel | Feels ahead of the award-level research references at this price tier (Mana, Partake, SŌM) and holds up next to the KK benchmark (`library/benchmarks/kk/`): The Wave Wash on home (scroll washes one bottle into the next room and recolours the whole UI), wave sort on the collection, the refill pour on the product page; each a moment a founder would screenshot, with the same feel at 390 px | Looks like a Shopify Dawn template or a Koparo/Beco clone; a hero that is only a fade or a background colour change; a moment that exists on desktop only |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | At 390 px, before scrolling, a stranger can say what is sold and what to do next; the path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy; a hero that is mood only; price or button outside the first phone screen on the product page |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

**Conversion gate** (`library/conversion/`): `revamp-cro-reviewer` must score the page **≥ 17/20 with every ★ item met and no must-have element missing** (`design/CRO-SPEC.md`), backed by `node engine/tools/cro-probe.js <slug> <page>`. A page that fails is not ship-ready at any design score.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
