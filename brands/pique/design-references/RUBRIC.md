# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Pique in the **chosen V2 world** (draft recommends **Piqued**: paper page, ink type, lime used only as the highlighter that marks a matched keyword): leaf mark (SVG rebuild, flagged), the brief's own lines verbatim, a SAMPLE creator and her SAMPLE comments carry the story, product UI built in HTML with every counter tagged SAMPLE | Stock photos, lorem ipsum, ManyChat copy or claims, near-black + neon glass look (V1, rejected), phone mock beside the headline, glass bento of feature cards, unlabelled sample numbers or personas |
| 2 | Futuristic feel | Ahead of the V2 references (Telescope, Wembi, Adaline, Slush, Razorpay Sprint 26) and level with the KK benchmark: the hero is a toy the visitor operates. Type or tap the keyword and, in under 1 s, every matching SAMPLE comment is found, replied to and stacked as DM toasts, changing >= 40 % of the hero; it auto-types after 3 s idle and hands control back on touch, on phone and desktop. Chapters 01 Engage / 02 Capture / 03 Convert each pay off on one tap | Looks like a generic dark SaaS template or a ManyChat clone; hero is something to look at rather than do; payoff > 1 s; a pinned scroll the visitor waits through; hero moment is only a fade, glow or colour change |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
