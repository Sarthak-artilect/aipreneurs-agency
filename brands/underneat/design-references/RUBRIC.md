# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Underneat: real logo (`logo-1.webp`, never recoloured), real on-body photos of Indian women across sizes and skin tones, the Nine to Nine palette (cream day / night evening, cocoa ink, coral accent), the brand's own voice ("flow with you", "We don't sell control") | Stock imagery, lorem ipsum, redrawn logo; "flawless"/"fix"/slimming language; grey body text |
| 2 | Concept feel | Reads as Nine to Nine: home moves from 9 AM cream to 9 PM evening on scroll; shop-by-need is the centre of home and menu; compression scale and outfit chips make choosing feel easier than Nykd, Zivame or Clovia; one memorable moment per page (home: day→evening, collection: outfit reflow, PDP: compression + colour gallery) | Looks like a Shopify Dawn template, or a generic black-and-gold lingerie site; no scheme shift on home |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails | Horizontal scroll, tiny tap targets |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy |

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
