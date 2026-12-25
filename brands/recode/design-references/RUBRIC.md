# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Recode Studios: the real black brush RECODE® wordmark (`logo-1.webp`), real packshots and zig-zag swatch photos on white, the **Seven Swipes** palette (bright white stage, sampled Velvet Vibes weekday and mood shades, favicon pink #F92A79), the brand's own voice ("Affordable Luxury", "Recode your glam game", "proudly Indian") and its shade names (Red Flag Energy, 09 Sunday … 15 Saturday) used as copy; Aflairza kept visually separate | Stock imagery, lorem ipsum, redrawn or recoloured-beyond-approval logo, dark-graded product photos, text-in-image banners |
| 2 | Futuristic feel | Feels ahead of the award-level research references at this price tier, and holds up next to the KK benchmark (`library/benchmarks/kk/`): the **Seven Swipes** home hero is a scroll-driven transformation (crayon draws Sunday → Saturday, strokes stack, day name morphs, ribbon becomes the shade picker) on phone and desktop; the collection has its swipe ribbon and the PDP its shade takeover; one moment per page a founder would screenshot | Looks like a Shopify Dawn template or a Nykaa/SUGAR clone; a hero that only fades or changes colour; a signature moment that hides the price or the Add to bag button |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
