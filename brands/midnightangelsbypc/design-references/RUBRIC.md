# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3, and the two gates below pass.** Conversion mechanics are scored separately by `revamp-cro-reviewer` on `engine/templates/CRO-CHECKLIST.md`.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably MidNight Angels by PC: the real logo with its "from Sleep to Slay" script (`logo-1.webp`, never redrawn, recoloured or cropped); real sets and print names (Pretty Gangsta, BE HOT, Amalfi…) at real prices; bright daylight photos shown as shot; the Sleep to Slay palette (sheet cream Sleep mode, blush Slay mode, Angel pink from the logo, gingham red and sea blue as chapter accents, plum ink); the brand's own loud, warm voice ("luxurious, loud, trend forward comfort", "from Sleep💤 to Slay🔥") | Stock imagery, lorem ipsum, redrawn logo; a dark page or darkened photos; "214 reviews"; "plus-size" or "Easy Returns" wording |
| 2 | Futuristic feel | Reads as Sleep to Slay and holds up next to the KK benchmark (`library/benchmarks/kk/`) and the award references (Yestalgia, Ring Pop, Cocoon): the home hero is The Get-Up, a scroll-driven transformation where the flat-laid set lifts off the sheet, the chest print opens onto the worn daylight photo, SLEEP morphs into SLAY on the variable axes and the site flips to Slay mode, with the same feel on a 390 px phone; kinetic SLEEP / SLAY / MATCH chapter words; one memorable moment per page that a founder would screenshot (home: The Get-Up, collection: The Wardrobe Switch, PDP: Make it a Match) | Looks like a Shopify Dawn template or a tidy Clovia/Lunya clone; a hero that only fades or changes colour; motion that plays at rest or delays the price or button |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | At 390 px, before scrolling, a stranger can say what is sold and what to do next; the path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy; a hero that is mood only; price or button outside the first phone screen on the product page |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

**Conversion gate** (`library/conversion/`): `revamp-cro-reviewer` must score the page **≥ 17/20 with every ★ item met and no must-have element missing** (`design/CRO-SPEC.md`), backed by `node engine/tools/cro-probe.js <slug> <page>`. A page that fails is not ship-ready at any design score.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
