# Critique rubric (used by the critic agent every loop)

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.** Conversion mechanics are scored separately by `dev-conversion-reviewer` with `CRO-CHECKLIST.md`.

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably The AiPreneurs (the agency, not the School): the real »» AiPreneurs horizontal wordmark (`logo-11` / `logo-10` / `logo-8`) and the real `logo-3.svg` polygons as the origin of the three lanes; TAPS kit black, green `#007049`, mint `#B7E2C7` and gradient 02 plus ONE marigold `#FFB224` accent used only for the CTA and human nodes; Clash Display + Schibsted Grotesk; the 5 pillars and the free AI growth audit exactly as in `offer.md`; H1 "Find out where AI fits your brand."; calm, technical, no-hype voice with "take manual work off your team" | A redrawn or School lockup (`logo-12…17`); a second accent colour, or marigold on a lane, check or decoration; generated faces presented as the team; School taglines or course language; stock imagery or lorem ipsum; "manpower reduction" |
| 2 | Futuristic feel | Holds up next to the KK benchmark (`library/benchmarks/kk/`) and the award set in `research/ai-services-agency-references.md` (Heron, Razorpay Sprint 26, Shape of Intelligence): **The Three Lanes** drop from the »» feet, are reviewed check by check (reviewing → found → in your plan), meet at the marigold human node and write the action-plan card, a moment a founder would screenshot; the Plan Line, lane-tagged chapters and kinetic verbs make the page one system; premium and calm, phone-first, SVG + GSAP over 4G | Reads as a generic SaaS dashboard or automated scanner (panels, scan bars, app chrome, "scan" wording); any %, score, progress bar, count or chart in a visual; the plan card shown without the human node; a hero that is only a colour fade; a preloader or desktop-only experience; WebGL that drops mobile performance below 85 |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale | Competing headlines, cramped text |
| 4 | Offer clarity | At 390 px, before scrolling, a stranger can say what is sold, for whom and what to do next | The hero is mood only; the offer appears after the fold |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, no overflow, swipe rails | Horizontal scroll, tiny tap targets |
| 6 | Motion restraint | Slow, purposeful, reduced-motion respected; motion never delays the CTA or price | Everything animates; janky scroll; CTA hidden behind an animation |
| 7 | Factual accuracy | Every name, price, policy, number and quote matches `source/` and `COPY.md` | Any invented claim, review or stat |
| 8 | Conversion path | The path from arrival to the primary action is obvious on every page; proof sits next to the ask; policies are honest and visible | Hidden prices, hidden policies, dead ends |

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the launch pack.
