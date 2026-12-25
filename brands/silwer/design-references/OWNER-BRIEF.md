# Silwer: owner brief

Read this before writing or judging anything for this brand: the auditor, researcher, art director, motion director, builder, critic and CRO reviewer, locally and in the cloud. It holds Sarthak's standing rules (learned on earlier brands, not all written in the engine files) and the lead session's notes from the crawl. It does not choose the concept.

## 1. Owner rules (each one cost a rejected build)

| Rule | What it means here | Where it came from |
|---|---|---|
| **Premium means bright** | The live site is already light (cream `#fbfaf6`, ink, lime). The new one stays bright. Never grade or darken the brand's photos; pick better ones. A dark, effect-heavy build scored 32/40 and the owner gave it −1/10. | Artilect, 2026-10-31 |
| **Compare by eye, not by score** | Before a concept or page is called good, put it beside `audit/before/*.png` and `library/benchmarks/kk/*.jpg` and ask: is this clearly a step up? This live site is a recent custom theme, not a template: the bar is higher than usual. | Artilect, The AiPreneurs |
| **Calm until touched** | An opening plays by itself on a timer; it never waits for a scroll to start. After it, nothing moves at rest: no loops, no marquees, no drifting decoration. Effects fire on scroll, hover or tap. Fewer elements, not more. | The AiPreneurs hero, 2026-11-14 |
| **Scroll drives the big moment** | The signature moment is a transformation the visitor drives with scroll, covering a large area of the screen. A fade or a colour change alone is too weak. | Underneat vs KK |
| **Same feel on a phone** | Every motion has a phone version built in the same pass (`library/motion/MOBILE-PARITY.md`, `engine/tools/motion-parity.js`). | Standing rule, 2026-10-28 |
| **Readable first** | No text under 14 px; this audience is 40+, so body text 17–18 px on phones and higher contrast than usual. No text under the header or the sticky bar. Clear gaps between label, heading, sub-line and button. Check short screens: 390 × 664, 360 × 640, 1440 × 760, 1366 × 768. Tap targets ≥ 48 px. | Rohit Khatri, 2026-11-14 |
| **A store that converts** | Price, size picker and the buy button in the first phone screen of the product page, a working bag, trust beside every ask. CRO ≥ 17/20 with every ★ item met. | Only What's Needed, 2026-11-15 |
| **No paid media without his OK** | Do not plan the concept around generated video or images. If one would help, list it as an option with its credit cost and a no-cost fallback made from the brand's own photos. | 2026-10-31 |
| **Smooth on his screens** | Judge frame rate at 2× on 1470 × 840 (MacBook Air) and 1920 × 1080 (4K monitor, 30 Hz). Give canvas and WebGL a pixel budget; no `shadowBlur` on a large canvas. | The AiPreneurs, 2026-11-14 |
| **Confident "we" messaging** | Headlines are a positive promise in the brand's voice, not pain-led ("your feet are failing you"). He rejected pain-led lines once built. | 2026-11 |
| **Change one thing at a time** | When he reacts to a page, ask whether it is the content or the motion before redesigning. | KK |
| **Visual, short answers** | Tables and option choices when reporting to him; no long prose. | Standing |

## 2. Claims: what may and may not appear

Full detail: `source/missing.md` → Hand notes, and `design/CRO-SPEC.md` §1–2 once the audit fills them.

| Use (the brand's own words, verbatim) | Never use (no source, or contradicted) |
|---|---|
| "For the Seasoned.", "Our feet evolve with time. So should our footwear.", "Every mile deserves better feet.", "The Silwer Lining", "Make functional look fantastic." | Any relief, cure or prevention promise for a condition (FAQ: "we're a footwear brand, not a medical provider") |
| The seven features and the per-product specs (25 mm stack; Active 5 mm drop, 310 g, 85 % contact; Ease 4 mm drop, 240 g, 90 % contact) | One brand-wide heel-drop number (4 mm / up to 5 mm / 5–6 mm conflict) |
| Body Science statistics, each with the source the brand names | Mixing the two stride lines ("after 60" on home, "after 50" on Body Science) |
| Review counts and ratings per product, verbatim (Ink Blue "5.0 · 6 reviews") | A store-wide average rating, pairs sold, customer counts, press or awards |
| Expert quotes (Tiwari, Kulkarni, Patel), verbatim | Live "X left" stock counts as urgency; countdowns; invented scarcity |
| Free standard delivery 5–7 working days; Express ₹199; 10-day return or exchange with free reverse pickup; 90-day limited warranty; COD with its ₹199 charge stated | "Free COD", or COD without its charge; an MRP for Ease (none exists; live shows "MRP ₹0") |
| "18 months and 8 versions"; tester feedback labelled as tester feedback | "India's first" or "500 million" as a headline (client to confirm) |

## 3. What the lead session saw in the brand's own data

Evidence for the art director to weigh, with files. These are observations, not the concept: find the hinge yourself and argue it.

| Observation | Source |
|---|---|
| Body Science pairs every change in the ageing foot with a "Silwer Response": five shifts, then four more, each with a number and a cited source (fat pad 18 mm → ~9 mm; foot widens up to a full size between 40 and 70). | `source/content/pages__bodyscience.md` |
| "The foot you had at 35 is not this foot." The brand frames ageing as a change in shape to design for, not a decline. | `pages__bodyscience.md`, `home.md` |
| The pair on sale is version 8: "After 18 months and 8 versions", "What you are holding is the eighth version of our shoe, and it won't be the last." Testers' complaints were fixed in the next version ("Told them the toe box felt tight… the next one they sent me had more room"). | `pages__our-story.md`, `home.md` testimonials |
| Every part is a decision with a number: stack 25 mm, drop 4–5 mm, contact area 85–90 %, toe spring 15–18 mm, heel spring 10–12 mm; "Seven parts, each made in a material we chose over a cheaper one." "Tap a tile to look closer." | product `content/` files |
| Hands-free is the daily ritual: "Adjust the laces just once… then effortlessly slip them on every morning without bending down." Ease "opens wide from above". | `home.md`, Ease product pages |
| The name: Silwer ≈ silver (the seasoned, silver hair); "The Silwer Lining" heads the feature list. | `home.md` |
| The market they define themselves against: "hospital aesthetics or in-trend options designed for twenty-year-old bodies"; the comparison table Silwer vs Orthopedic vs Branded Sports. | `pages__our-story.md`, `home.md` |
| Two series, two grounds: Active on sage-mint, Ease on saturated orange; lime accent. | `source/contact-sheet.jpg`, `current-tokens.json` |
| Many buyers are children buying for a parent ("ordered it for my father. He is 68", "bought these for my husband"). | product reviews in `content/` |

Cautions: earlier concepts are taken. KK's day/night flip ("Two Skies"), Underneat's "Nine to Nine", PureFlow's "Wide Open" (a widening passage: do not reuse it for the wide toe box), Born Good's "One Good Bottle", Only What's Needed's "Front of Pack". Silwer's concept must be its own mechanism.

## 4. Fixed by the audit (do not reopen)

- Pages: home, the full catalogue (`/collections/all`), the Active Ink Blue product page.
- Live conversion baseline: home 10.5, catalogue 12.5, product 13 out of 20. Product page on a phone: the price (771 px) sits under the always-on buy bar (771–844 px); sizes start at 1,074 px; size 11 and "Size guide" are clipped at 390 px. Home: 14.5 screens, zero prices. Catalogue: 28.1 MB, 23.6 MB of it video.
- Keep-list (14 items: voice, bright palette, photography, specs with numbers, Body Science, honest comparison table, tester story, always-on buy bar, real per-product ratings, photo swatches, restraint, plain policies, SEO basics, desktop product layout) and top 10 fixes: `audit/report/SUMMARY.md`.
- The live site's restraint (no pop-up, no countdown, no "selling fast") beats the three benchmarked comfort-shoe stores: keep it.
