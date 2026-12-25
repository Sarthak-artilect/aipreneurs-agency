# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Rohit Khatri: the `rohitkhatri.ai` wordmark set live in DM Sans 700 lowercase, the original illustrated Rohit (`CHARACTER.md`: swept-back hair, full beard, thin frames, dark tee, true skin tones), the **Show Your Work** palette (volt `#FFF01F` paper + ink `#0D0D0D`, light chapter tints), DM Sans + Caveat from his brand guide, and his first-person anti-hype voice; every credential is a ✅ row in `FACTS.md` | Stock imagery or photos used as the character, lorem ipsum, a redrawn or capitalised wordmark, any 📄/❓ number or claim shown as fact, a dark-mode page, anything resembling the reference's character, head-lid, tunnel, palette or copy |
| 2 | Futuristic feel | Holds up next to nesilnoble.com and the KK benchmark (`library/benchmarks/kk/`) and beats the reference on phones; a scroll-driven **sketch → ink → colour → alive** transformation the visitor drives: *The Inking* (home: Rohit and the page are inked and his four worlds fill in by screen 2), *The Lift* (worlds), *The Shadow Board* (open workshop); each one a founder would screen-record and share, and each with the same feel at 390 px | A résumé/portfolio template or a generic AI-startup landing page; a hero whose moment is only a fade or colour change; a desktop-only scene or a "use a bigger screen" notice |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Product presentation | Photos large, crisp, correctly cropped (faces and product not cut); price and name legible | Stretched or blurry images |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails, and every signature moment has a phone version with the same feel | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected | Everything animates; janky scroll |
| 7 | Factual accuracy | Every name, price, material, size and policy matches `source/` | Any invented claim, review or spec |
| 8 | Conversion clarity | Path to product and add-to-bag is obvious; policies are honest and visible | Hidden prices, hidden returns policy |

**Mobile motion parity gate** (`library/motion/MOBILE-PARITY.md`): `node engine/tools/motion-parity.js <slug> <page>` must PASS: no section that moves on desktop is still on the phone, phone motion ≥ 60 % of desktop, ≤ 10 % long frames on a 4× slower phone, CLS ≤ 0.1, no overflow, nothing invisible in reduced motion. A page that fails is not ship-ready at any score, and "Mobile experience" scores 2 at most until it passes.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
