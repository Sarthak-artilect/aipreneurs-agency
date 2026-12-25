# Pique: before / after (stage 7)

> 2026-11-16 · Pique V3 preview (build `82eba30`, owner-approved) against what exists today and the two category pages we learned from.
> **Before** = Pique has no site. It has a one-page brief (`brief/pique-brief.png`). The category bar is set by CreatorFlow (creatorflow.so) and Inrō (inro.social), audited 2026-11-15 with the same rubric and checklist (`research/v3/creatorflow/AUDIT.md`, `research/v3/inro/AUDIT.md`). ManyChat (stage 3, `audit/report/SUMMARY.md`) could not be measured (403).
> All numbers are measured, at 390 × 844 unless marked. Pique's demo content is SAMPLE and labelled on the page.

## Scorecard

| Measure | CreatorFlow | Inrō | **Pique V3** |
|---|---|---|---|
| Design rubric (/40, bar 32) | 27 | 27 | **36** |
| Conversion checklist (/20, bar 17) | 14 | 14.5 | **20** (every ★ met) |
| Lighthouse mobile, performance | 62 | 58 | **99** |
| Page readable (LCP) | 7.7 s | 6.0 s | **1.8 s** |
| Page weight at load (Lighthouse) | 1,177 KiB | 2,823 KiB | **140 KiB** |
| Phone tap targets under 44 px | 24 of 132 | 98 of 114 | **0** |
| Product in the first phone screen | No: mock under the fold, cookie banner over 46 % of the screen and the CTA | Partly: chat starts at ~450 px under 2 CTAs, a deal bar and a countdown | **Yes: a working demo + one button** |
| Visitor can operate the product on the page | No (plays once) | No (loops) | **Yes**: tap or type GUIDE / LINK / FREE, the DM lands in ~1 s |
| First-time reviewers who understood the product from the animation alone | not tested | not tested | **6 of 6** (fresh AI reviewers, 12 frames, no brief) |
| Page length on a phone | ~16 screens | 19.6 screens | **10.9 screens** |
| Invented proof | User counts and badges (theirs, real) | "10,000+", Meta badge, countdown | **None**: Pique has no proof yet, so the page shows the demo, its own lines and a founding-creator invitation |
| Motion on phones = laptop | n/a | n/a | **PASS** (motion-parity gate) |

## First phone screen (390 × 844)

`../after/first-screens-390.jpg`: CreatorFlow (cookie banner over the CTA) · Inrō (deal bar, countdown, two CTAs) · Pique (category line, headline, working demo, one button, "Freemium entry").

## What changed, section by section

| Brief (before) | Page (after) |
|---|---|
| Headline + subhead on a one-pager | Same words, verbatim, over an operable demo: comment → auto-DM → result, with a 3-step narrator |
| "The Problem" (4 lines) | #3 one card that flips "By hand ↔ With Pique" on the same six comments |
| "How It Works" (3 steps) | #5 Engage / Capture / Convert tabs on the hero's own phone and dashboard, with the 6 features |
| "Core Features" (6) | Shown working inside #4 recipes and #5, not as an icon grid |
| "Who It's For" (4) | #6 four tabs, each with a SAMPLE creator (AI portrait, labelled), keyword and comments |
| "Why It Wins" (4) | #8 the four lines + founding-creator card |
| "Business Model" (3) | #9 Plans, prices `[needs client input]` |
| Phone mock with Campaign Snapshot | Hero dashboard + #11 Snapshot, numbers from the brief, labelled SAMPLE |
| — (missing) | #2 Where it works, #7 Safety ("Is Pique safe for my Instagram account?"), #10 FAQ, one-field waitlist everywhere, phone sticky bar |

## What still needs Pique (shown on the page as visible gaps)

Prices and free-tier limits · founding-creator price and perks · launch date · safety answers (connection, spam limits, data, Meta status) · channels beyond posts and Reels · setup time and where leads go · consent line · contact · company, privacy and terms · logo file · confirm Instagram-only. Full list in the page footer and `../../PITCH.md`.

## Evidence

- Pique: `../v3-page/` (every section at 1440 / 390 / 375, `report.json`, `lighthouse-mobile.json`), `../v3-hero-a/` (hero measures), `../v3-hero-clarity/` (blind test frames), `../motion-parity/home.json`.
- Reviews: critic 34 → 36 / 40, CRO 19 → 20 / 20, facts 0 FAIL (rounds in the commit log, `c8c347d` → `82eba30`).
- Rivals: `../../research/v3/{creatorflow,inro}/AUDIT.md` (captures on disk, not in git).
