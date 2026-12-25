# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Only What's Needed: the real logo (`brand/logo-1.webp`), the real pastel pouches and pack shots, the **Front of Pack** palette (label paper + label black hairline rules, each pouch pastel as its product's world, green only as a PASS state), IBM Plex Mono lab-report type, and the brand's own plain voice ("Nothing to hide.", "Every batch tested. Every result public") | Stock imagery, lorem ipsum, redrawn logo; green used as a surface; ratings rounded or certifications claimed as the brand's own instead of the partner facility's |
| 2 | Futuristic feel | Feels ahead of the award-level research references at this price tier, and holds up next to the KK benchmark (`library/benchmarks/kk/`). One scroll-driven transformation per page that a founder would screenshot: **The Unfold** (home: the pouch's label lifts off and becomes the site, Shelf → Label world), **The Colour Code** (collection: pouches dock into the filter chips), **Seven Stamps** (PDP: the PASSED strip grows into a 7-row stamped batch report) | Looks like a Shopify Dawn template, or a tidy category-leader clone (a Function/MORPHO-style test list) with no signature moment; a hero that is only a fade or a colour change |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails | Horizontal scroll, tiny tap targets |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy |

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
