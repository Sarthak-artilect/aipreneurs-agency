# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3, and the two gates below pass.** Conversion mechanics are scored separately by `revamp-cro-reviewer` on `engine/templates/CRO-CHECKLIST.md`.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Mishmash Naturals: the real `logo-1.svg` (the mother carrying her little one), the real pouch with its rainbow and "Your Kid's Name", the real five pieces on their pastel pedestals; the **Happiness Inside** palette (cream and canvas, the pouch's red/yellow/green/blue rainbow as the chapter system, marigold bands, cocoa buttons, pedestal pastels); Caprasimo headlines with Nunito "Puff type"; the brand's own lines ("Kids Want To Play. Parents Want Safety.", "Keep your little one's happiness inside", "The 'Mish' in Mishmash is Mishka."); bright on every screen; play and safety, never beauty | Stock imagery, lorem ipsum, a redrawn or recoloured logo; any generated image or generated child; a darkened or graded photo; a child's made-up face as a hero; copy that frames makeup as looking older or prettier; ages 3–12 and 3–14 in one view |
| 2 | Futuristic feel | Feels ahead of the award-level research references (Aardvark's scroll-opened box, Bombon's realms, Palmo, Hungry Tiger) and holds up next to the KK benchmark (`library/benchmarks/kk/`); one signature moment per page that a founder would screenshot or share: **Out of the Pouch** on home (the zip runs, the rainbow lifts off the print over the whole screen, the five pieces climb out, the name prints), **Block by Block** on the collection, **Into the Pouch** on the product page; the visitor's typed name follows them to the bag | Looks like a Shopify Dawn template, or a tidy Tuco/Tikitoro clone with no signature moment; a hero that is a video, a fade or a colour change; a moment that moves at rest, or that delays the price or hides the button |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | At 390 px, before scrolling, a stranger can say what is sold and what to do next; the path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy; a hero that is mood only; price or button outside the first phone screen on the product page |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

**Conversion gate** (`library/conversion/`): `revamp-cro-reviewer` must score the page **≥ 17/20 with every ★ item met and no must-have element missing** (`design/CRO-SPEC.md`), backed by `node engine/tools/cro-probe.js <slug> <page>`. A page that fails is not ship-ready at any design score.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
