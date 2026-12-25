# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3, and the two gates below pass.** Conversion mechanics are scored separately by `revamp-cro-reviewer` on `engine/templates/CRO-CHECKLIST.md`.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Silwer: the real `logo-1.svg` (black wordmark + lime capsule S), the five real pairs on their own photo grounds (Active on sage, Ease on ember), the **Part by Part** palette (cream, paper, char, lime as fill only), the brand's own lines verbatim ("For the Seasoned.", "Made to last, part by part.", "Seven parts, each made in a material we chose over a cheaper one."), every part named and numbered from the product pages; bright and calm like the live site, clearly a step up beside `audit/before/` | Stock imagery, lorem ipsum, redrawn or recoloured logo; a part, material or number not in `source/`; a dark or darkened photo; the live site's static tiles re-skinned with no teardown |
| 2 | Futuristic feel | Feels ahead of the research references at this tier (Shupatto, Lightweight, Blunt, Allbirds) and holds up next to the KK Eclipse: **The Teardown** on home (the big Active lifts apart into its four layers over the whole screen, names and numbers land, the headline slices with it, the pair closes on ₹5,499), **Side by Side** on the collection, **Measured** on the product page; a founder would screenshot the teardown; the phone version has the same feel | Looks like a Shopify Dawn template or a tidy Allbirds clone; the exploded photo shown static; a hero moment that is a fade, a colour change or a carousel; motion only on desktop |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | At 390 px, before scrolling, a stranger can say what is sold and what to do next; the path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy; a hero that is mood only; price or button outside the first phone screen on the product page |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

**Conversion gate** (`library/conversion/`): `revamp-cro-reviewer` must score the page **≥ 17/20 with every ★ item met and no must-have element missing** (`design/CRO-SPEC.md`), backed by `node engine/tools/cro-probe.js <slug> <page>`. A page that fails is not ship-ready at any design score.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
