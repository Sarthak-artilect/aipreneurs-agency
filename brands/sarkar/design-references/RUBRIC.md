# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably SARKAR, "One Man. Every Piece.": the real black wordmark (`logo-1.webp`); the real chess-piece bottles in their own colours (Throne black, Regal amber, Noble burgundy, Orion blue) on the ivory/ebony board palette, with colour only from the pieces; Bhuvan Bam shown only through the brand's four persona photos (`{piece}-3.webp`, cropped, never altered, "client to confirm") as the strategist who plays every piece; the verbatim triplets, "Power isn't inherited. It's built.", "The One & Only.", the duo names as moves, and his IDENTITY text; live prices with compare-at as on sarkar.store | Stock imagery, lorem ipsum, redrawn logo; the old ताश card-game look as the identity; invented chess lore ("Regal is the queen"); any BB Ki Vines character, catchphrase or show reference (Taaza Khabar, Dhindora, Rafta Rafta); anything comic or mocking about him; altered or AI likeness; invented quotes or persona names |
| 2 | Futuristic feel | Feels ahead of the award-level research references (The Watch, Aronian, Bleu de Chanel, Pedestal) at the ₹1,399–₹2,999 tier, and holds up next to the KK benchmark (`library/benchmarks/kk/`). One signature moment per page that a founder would screenshot: home **The One & Only** (scroll lights four seats; each opens into his persona, closes onto the bottle in his hand and sets that king on the board; "The One & Only." lands; the board folds into the priced shop row), collection **Make a Move** (two pieces → arrow → named duo), product **Rank by Rank** (notes scanned crown to base) | Looks like a Shopify Dawn template, or a tidy category-leader clone with no signature moment; a hero that is only a fade, a photo carousel, colour change, video or frame sequence; chess as decoration with no shopping logic |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails | Horizontal scroll, tiny tap targets |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy |

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
