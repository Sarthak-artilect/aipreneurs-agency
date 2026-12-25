# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably KK: real logo, real products, Two Skies palette, founder voice | Stock imagery, lorem ipsum, redrawn logo |
| 2 | Futuristic feel | Feels ahead of the research references at this price tier; one memorable moment per page | Looks like a Shopify Dawn template |
| 3 | Visual hierarchy and type | Clear focal point per viewport; Bodoni used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and jewellery not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails | Horizontal scroll, tiny tap targets |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden final-sale policy |

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
