# PureFlow: owner brief

Read this before writing or judging anything for this brand: the art director, motion director, builder, critic and CRO reviewer, locally and in the cloud. It holds Sarthak's standing rules (learned on earlier brands, not written in the engine files) and the lead session's notes from the crawl and audit. It does not choose the concept.

## 1. Owner rules (each one cost a rejected build)

| Rule | What it means here | Where it came from |
|---|---|---|
| **Premium means bright** | The live site is black. The new one is bright, with cyan used as a light surface. Never grade or darken the brand's photos; pick better ones. A dark, effect-heavy build scored 32/40 and the owner gave it −1/10. | Artilect, 2026-10-31 |
| **Compare by eye, not by score** | Before a concept or a page is called good, put it beside `audit/before/*.png` and `library/benchmarks/kk/*.jpg` and ask: is this clearly a step up? The rubric alone has been wrong twice. | Artilect, The AiPreneurs |
| **Calm until touched** | An opening plays by itself on a timer; it never waits for a scroll to start. After it, nothing moves at rest: no loops, no drifting decoration. Effects fire on scroll, hover or tap. Fewer elements, not more. | The AiPreneurs hero, 2026-11-14 |
| **Scroll drives the big moment** | The signature moment is a transformation the visitor drives with scroll, covering a large area of the screen. A fade or a colour change alone is too weak. | Underneat vs KK |
| **Same feel on a phone** | Every motion has a phone version built in the same pass. Most visitors arrive from Instagram on a phone. | Standing rule, 2026-10-28 |
| **Readable first** | No text under 14 px. No text under the header or the sticky bar. Clear gaps between label, heading, sub-line and button. Check short screens too: 390 × 664, 360 × 640, 1440 × 760, 1366 × 768. Headings at full contrast, one obvious button. | Rohit Khatri, 2026-11-14 |
| **A store that converts** | Price and the buy button in the first phone screen of the product page, a working bag, trust beside every ask. CRO ≥ 17/20 with every ★ item met. | Only What's Needed, 2026-11-15 |
| **No paid media without his OK** | Do not plan the concept around generated video or images. If one would help, list it as an option with its credit cost and a no-cost fallback made from the brand's own footage and photos. | 2026-10-31 |
| **Smooth on his screens** | Judge frame rate at 2× on 1470 × 840 (MacBook Air) and 1920 × 1080 (4K monitor, 30 Hz). Give canvas and WebGL a pixel budget; no `shadowBlur` on a large canvas. | The AiPreneurs, 2026-11-14 |
| **Change one thing at a time** | When he reacts to a page, ask whether it is the content or the motion before redesigning. | KK |
| **Visual, short answers** | Tables and option choices when reporting to him; no long prose. | Standing |

## 2. Claims: what may and may not appear

Full detail: `source/missing.md` (hand notes and audit notes) and `design/CRO-SPEC.md` §1–2.

| Use | Never use (no source, or contradicted) |
|---|---|
| "As Seen on Shark Tank India", Season 5 (the brand's badge; no deal outcome) | "47% more oxygen" (their own test says +38.5% airflow) |
| The 36-person test, with its limits stated: +38.5% peak nasal inspiratory flow, +28.4% minimum nasal cross-sectional area (0.64 → 0.82 cm²), −27.8% nasal resistance, 97.2% attached after 8 hours | "#1", "only", "trusted by millions", "80,000+ users" |
| Review counts verbatim ("5012 reviews") | A star rating as a headline number: "4.8/5" was read from a screenshot and needs the client's confirmation |
| Named doctors' quotes, verbatim | "Free shipping" (the policy says charges are shown at checkout) |
| Policy facts: processed in 1–2 business days, delivery in 2–10; returns within 5 days, sealed packs only | Any trial, money-back promise, countdown or stock claim |
| "Subscribe and Save Extra 15%" | "Rs. 31 per Day" without its condition (90-pack with the subscription) |
| Safety lines: strips not under 5 years; mouth tape not below 10 years; wear 8–10 hours maximum | "12+ Hour Hold" as a fact (conflicts with the FAQ's 8–10 hours): `[needs client input]` |

This is a registered medical device and the live site names conditions (sleep apnea, nasal polyps). Add no health promise beyond the brand's words. No "Fix Now" on a medical condition. The nine symptom photos on the live home page are AI-generated: never present them as customers.

## 3. What the lead session saw in the brand's own data

Evidence for the art director to weigh, with files. These are observations, not the concept: find the hinge yourself and argue it.

| Observation | Source |
|---|---|
| The product does one physical thing: it opens a passage. Their test puts numbers on it: 0.64 → 0.82 cm². | `source/content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md` |
| The strip is built in layers, and the brand already draws it exploded ("Next-Gen Nasal Tech": non-woven fabric, support layer, adhesive). | `source/assets/web/products/pureflow-nasal-strips-19.webp` |
| Two uses, in their own words: "PURE BREATH 24/7 · Day · Night"; pack line "Perform \| Breathe \| Recover"; Hyrox athletes and sleepers. | `source/content/products__pureflow-nasal-strips.md`; product images |
| Two looks of the same strip: Black and Transparent. | `source/products.json` (variants) |
| The wordmark is two words in two colours: PURE (white) and FLOW (cyan), on black pouches against flat cyan (#00D1FF). | `source/contact-sheet.jpg`; `source/current-tokens.json` |
| A choosing path already exists: nine symptoms and a 5-question quiz. | `source/content/home.md`; `source/content/pages__fix-your-breathing-quiz.md` |
| Lines the brand owns: "Feel the Flow \| Own the day", "Breathe pure \| Live pure", "Every breath counts", "Time to crush it!". | product pages; packshots |

Caution: KK's concept was a day-to-night flip ("Two Skies"). A day/night flip here would repeat it. If day and night are used at all, the look and the mechanism must be PureFlow's own.

## 4. Fixed by the audit (do not reopen)

- Pages: home, the full catalogue (`frontpage`, renamed from "Home page"), the Pro Nasal Strips product page.
- Live conversion baseline: home 10.5, collection 12, product 8 out of 20. Product page: Add to cart 1.7 screens down, no sticky bar.
- Keep-list and top 10 fixes: `audit/report/SUMMARY.md`.
