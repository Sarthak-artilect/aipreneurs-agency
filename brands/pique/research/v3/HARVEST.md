# Pique V3 — Step 3: best of CreatorFlow + Inrō

> 2026-11-15 · From `creatorflow/AUDIT.md` and `inro/AUDIT.md`. **Draft, awaiting owner review.**
> We learn section patterns, not looks, code or copy. Pique's content comes only from `../../source/brand.json`; demo content is tagged SAMPLE.

## Scorecards

| | CreatorFlow | Inrō | Pique bar |
|---|---|---|---|
| Design rubric | 27 / 40 | 27 / 40 | ≥ 32 |
| CRO checklist | 14 / 20 | 14.5 / 20 | ≥ 17 |
| Lighthouse mobile perf | 62 (LCP 7.7 s) | 58 (LCP 6.0 s) | ≥ 85 |
| Hero | Watch-only DM thread; mock below phone fold | Watch-only chat; pun headline | Operable, in first phone screen |

## Section-by-section harvest

| # | Section | CreatorFlow does | Inrō does | Take from | Pique version |
|---|---|---|---|---|---|
| 1 | Hero | Outcome headline + trust strip + phone DM thread (plays once) | Pun headline, chat plays, logo marquee | **CF** (clear outcome + product) | Brand headline "Turn audience interest into growth." + **operable** demo: type/tap a keyword, the DM fires in < 1 s. All of it in the first phone screen |
| 2 | Where it works | 4 surface cards (Reels, posts, stories, DMs) | — | **CF** | Surface strip limited to what brand.json says: comment on a post or Reel → DM |
| 3 | Product map | — | "Four things running in your DMs": 4 IG mock cards | **Inrō** | The 6 brand.json features as small live mocks, not icon cards |
| 4 | Use cases | Keyword-recipe cards (LINK, GUIDE, CODE…) with mini DMs | Scenario headlines with a time anchor | **Both** | Recipe card (keyword → DM → result) with a scenario headline from brand.json problems. Tapping a card loads that keyword into the hero demo |
| 5 | Audience | Creators / Brands / Agencies tabs swap a card | — | **CF** | The 4 brand.json audiences; each tab swaps the demo's sample creator and comments |
| 6 | Before / after | Same comment list: "2h · no reply" vs "✓ DM sent" | — | **CF** (best single section of the two) | One card with a "By hand ↔ With Pique" toggle (works on phone, unlike CF's split rail). Lines from brand.json `problem` |
| 7 | Feature deep dive | Dark bento | Self-advancing tabs + progress rail + pause, one mock changes | **Inrō** | Engage / Capture / Convert tabs that advance by themselves with pause; one product mock changes per step |
| 8 | How it works | 3 numbered cards | 3 steps + "live in 5 min" templates | **Inrō** (merged) | brand.json `how_it_works` 3 steps + starter recipes. No "5 minutes" claim unless the client gives it |
| 9 | Safety / ban fear | FAQ only | "Is it safe?" as a headline section | **Inrō** | Safety block near the first CTA. Answers `[needs client input]`; no Meta badge claims |
| 10 | Proof | Quotes + Trustpilot | Testimonial slider + unsourced stats | **Neither** (Pique is pre-launch) | brand.json `why_it_wins` (4 lines) + founding-creator waitlist. No invented proof |
| 11 | Pricing | Separate page + "plan in 3 clicks" recommender | Separate page, long table | **CF** (later) | brand.json business model (Free / Creator / Team), prices `[needs client input]`; recommender once prices exist |
| 12 | FAQ | Sticky title + 8 accordions + FAQ schema | Real search queries | **Both** | Sticky-title layout with search-style questions; answers placeholders |
| 13 | Final CTA | Lime panel + dashboard numbers counting up | CTA + 3-check row | **Both** | Campaign Snapshot counting up (SAMPLE) + a check row of true lines only + waitlist form |
| 14 | Footer | Mega footer with compare pages | Mega footer, vs pages | **Neither** for now | Simple footer pre-launch |

## Never take
- Lime on near-black (CreatorFlow's palette: `#d1fe17`) and lime keyword pills: too close to rejected V1 and the V2 highlighter.
- Cookie banner covering 46 % of the phone (CF); deal/countdown bar (Inrō).
- Unsourced stats and user counts, unlabelled sample numbers.
- Logo marquees, autoplay YouTube embeds (1.1 MB), mega footers, 24–40 px tap targets.
- 6 render-blocking CSS files / slow LCP: Pique keeps the prerendered hero.

## Proposed V3 section order (input to step 4)
Hero (operable) → Where it works → Before/after toggle → Use-case recipes → Engage/Capture/Convert tabs → Audience tabs → Safety → Why it wins → Plans → FAQ → Final CTA (Snapshot + waitlist) → Footer.
