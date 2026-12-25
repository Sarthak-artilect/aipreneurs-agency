# Critique rubric: V3 (used by the critic for every V3 loop round)

> 2026-11-16. Same 8 dimensions and bar as `../RUBRIC.md`, with the V2-only lines replaced by the approved V3 inputs: design system **A. New Leaf** (`DESIGN-SYSTEM-OPTIONS.md` §2, `design-options.json` id `new-leaf`), `PAGE-PLAN.md`, `HERO-SPEC-A.md` (owner-approved hero, passed a blind one-sentence test 6/6). V2's "phone mock beside the headline" auto-fail no longer applies: the V3 hero phone is approved.

Score each 0–5 from the 1440 px and 390 px screenshots plus the code. Total out of 40. **Ship-ready ≥ 32 with no dimension below 3.**

| # | Dimension | 5 looks like | Auto-fail |
|---|---|---|---|
| 1 | Brand fidelity | Unmistakably Pique in **New Leaf**: bright white/mist page, pine ink, spearmint used only for a match / "DM sent" / active step, fern for links, Funnel Display/Sans + Fragment Mono; leaf logo; brand.json lines verbatim; SAMPLE creators and comments carry the story; product UI in HTML, every demo number tagged Sample | Stock photos, lorem ipsum, ManyChat/CreatorFlow/Inrō copy or look, lime on near-black (CreatorFlow, V1), dark V1 look, unlabelled sample numbers or personas |
| 2 | Futuristic feel | Ahead of CreatorFlow (27/40) and Inrō (27/40): the hero is an operable, narrated demo (comment → auto-DM → result) that a stranger understands from frames alone; later sections pay off on one tap (recipes load the hero, tabs swap one mock, audience tabs swap creator + comments) | Generic SaaS template; icon-card feature grid; hero only to look at; a pinned scroll the visitor waits through; motion that is only fades/glows |
| 3 | Visual hierarchy and type | Clear focal point per viewport; display face used with restraint; consistent scale; one solid CTA per screen | Competing headlines, cramped text, text < 14 px |
| 4 | Product presentation | The product (DM flow, dashboard) is legible and correctly cropped in every mock; portraits crisp, faces not cut | Stretched or blurry images, illegible mock text |
| 5 | Mobile experience | 390 px is designed, not shrunk: thumb-reachable CTAs, sticky bar, no overflow, swipe rails, every signature moment has a phone version with the same feel; 375×667 still works | Horizontal scroll, tiny tap targets, motion that only exists on desktop |
| 6 | Motion restraint | Purposeful, "grow, don't bounce"; nothing loops at rest except the approved hero autoplay and the paused-able #5 tabs; reduced motion respected | Everything animates; janky scroll; loops at rest |
| 7 | Factual accuracy | Every claim matches `source/brand.json`; gaps are visible `[needs client input]`; demo content labelled Sample | Any invented claim, count, review, badge, price, setup time or policy |
| 8 | Conversion clarity | Pre-launch: the path to "Join the waitlist" is obvious from every screen, the email flow works with a visible success, cost shape (Freemium / plans) and safety are visible before the ask | Hidden CTA, competing CTA wordings, dead ends, a form that fakes sending |

**Mobile motion parity gate:** `node engine/tools/motion-parity.js pique home` must PASS, or "Mobile experience" scores 2 at most and the page is not ship-ready.

Output fixes as `{severity: HIGH|MED|LOW, section, problem, fix}`. HIGH = blocks the pitch.
