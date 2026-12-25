# Stage 3 audit summary: Rohit Khatri (rohitkhatri.ai)

Detail: `reference-nesilnoble.md` (the bar, IDs K-*, R-*) and `presence-gap.md` (the before, IDs G-*).

## Founder summary

1. rohitkhatri.ai doesn't load: Rohit has **no home of his own** online (G-1).
2. He appears only on the TAPS school site, as one mentor tile and an About bio (G-2).
3. Agency, content, Dharma Code and all free resources are invisible (G-2, G-7).
4. No personal contact route; only the school's support email (G-6).
5. nesilnoble.com is a superb desktop story: character host, one idea per chapter, sharp voice (K-1 to K-4).
6. Its weak spot is phones: a "use a bigger screen" notice covers ~20% of the view, LCP 6.4 s (R-1, R-2).
7. Work starts ~74% down the page; contact is just an email (R-3, R-9).
8. We beat it by keeping the storytelling and making phones equal, fast and clear from the first screen.
9. Audience numbers conflict (45,000+ vs 2,499 newsletter readers): **no numbers** until Rohit confirms (G-4).
10. Rohit-side blockers: links for worlds and resources, TEDx/UNESCO details, contact email, domain (`missing.md`).

## Keep-list: principles (not visuals)

| # | Principle | Ref |
|---|---|---|
| 1 | Original illustrated Rohit hosts the story, consistent in every chapter | K-1 |
| 2 | One chapter = one idea = one big line + one short paragraph | K-2 |
| 3 | A colour per world/chapter for wayfinding (bright, not dark) | K-3 |
| 4 | Opinionated first-person voice on Rohit's real anti-hype stance | K-4 |
| 5 | A human "beyond technology" scene (needs real details) | K-5 |
| 6 | Outcome-first cards for worlds and resources | K-6 |
| 7 | Status pill and contact always one tap away | K-7 |
| 8 | Chapter index/rail so animation never traps the visitor | K-8 |
| 9 | Sound off by default; reduced motion = calm stacked page | K-9 |
| 10 | Small static stack, open-in-place overlays, descriptive alt | K-10–K-12 |

## Top 10 requirements

| # | Requirement | Fixes | Impact | Effort |
|---|---|---|---|---|
| 1 | Phone-first parity, never a "use desktop" notice | R-1, R-4 | High | High |
| 2 | First screen: who, what, for whom (name, ✅ credentials, character) | R-3, G-1 | High | Low |
| 3 | Four worlds within the first 2 screens, one action each | G-2, R-3 | High | Medium |
| 4 | Phone LCP < 2.5 s, perf ≥ 85, CLS < 0.1 (static H1, deferred motion JS) | R-2, R-5–R-7 | High | Medium |
| 5 | Open Workshop shelf for free resources (links once confirmed) | G-7 | High | Low |
| 6 | Contact by intent: Learn · Build · Collaborate · Talk + newsletter | R-9, G-6 | High | Low |
| 7 | Proof layer (TEDx, UNESCO, ventures); no unconfirmed numbers | G-3–G-5 | High | Low |
| 8 | Chapter rail + skip-to-worlds; full story optional | R-3, K-8 | Medium | Low |
| 9 | Accessibility ≥ 95, real DOM text, reduced motion, keyboard path | R-8, K-9 | Medium | Low |
| 10 | Person JSON-LD + sameAs, unique meta/OG/canonical, real `<a>` nav | R-10–R-12, G-9 | Medium | Low |

## Benchmark (auditor judgement /10; Rohit column = target)

| Dimension | nesilnoble.com | ankurwarikoo.com | bruno-simon.com | Rohit today | **Target** |
|---|---|---|---|---|---|
| Format | Scroll story, character host | Classic hub | Drivable 3D world | None | Character story + hub |
| Storytelling / character | 9 | 4 | 9 | 0 | **9** |
| First-screen clarity | 6 | 8 | 5 | 0 | **9** |
| Many worlds in one hub | n/a | 9 | n/a | 0 | **9** |
| Free resources visible | 2 | 8 | 7 | 0 | **8** |
| Phone experience | 4 | not measured | not measured | 0 | **9** |
| Phone performance | 5 (65, LCP 6.4 s) | not measured | not measured | 0 | **≥ 8 (≥ 85)** |
| Contact / conversion | 5 | 7 | 4 | 1 | **8** |
| Proof / trust | 7 | 9 | 7 | 3 | **8, no unconfirmed numbers** |

ankurwarikoo.com and bruno-simon.com fetched once each on 2026-11-05 (home only, no Lighthouse). Take: nesilnoble = **feel**, Warikoo = **hub structure**, Bruno Simon = **play as proof of craft** with a plain-content path beside it.
