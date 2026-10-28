# Learnings from shipped sites

Read before starting a site. Add to it at stage 9.

## Results so far

| Site | Category | Primary action | Concept (hinge) | Home | Other pages | CRO /20 | Notes |
|---|---|---|---|---|---|---|---|
| (none yet) | | | | | | | The first site through this engine is the pilot: run stages 1–5 by hand with the owner and freeze its screenshots into `library/benchmarks/` next to the KK bar |

## Carried over from the Revamp Engine (proven on four brands)

1. **The concept comes from a hinge in the brand's own data.** Both shipped revamp concepts were argued from catalogue splits, photo palettes and the brand's own sentences, each with a source file. Here the data is the brief: the owner's own lines, the offer structure, the audience's day, the founder story.
2. **Visible placeholders + a fact-checker** beat invented copy. The fact-checker caught real errors on every revamp.
3. **Critic rubric at 32/40, no dimension below 3, max 2 fix rounds** stopped endless polishing. Pages land at 32–34.
4. **An owner gate between direction and build.** The expensive build never starts on an unapproved concept.
5. **Sections mirror the delivery platform** (`render` + `mount`, with a `port:` comment), so the implementation map is a table, not a rewrite.
6. **Stages 3–5 run locally.** The one brand whose direction ran unattended in the cloud came out tidier but weaker.
7. **Benchmarks travel with every client** (`library/benchmarks/`), otherwise the critics have no bar.
8. **Change one thing at a time on owner feedback.** Ask whether the feedback is about the content or the motion before redesigning.
9. **Mobile performance (73–78 on the revamps).** Sections render client-side and Google Fonts block render. Open work below.

## What this engine adds (to be proven on the pilot)

| Addition | Why | Where |
|---|---|---|
| Brief-first intake with two modes (have everything / ask what's missing) | Revamp could only start from a crawl | `engine/templates/BRIEF.md`, `engine/tools/intake.js`, `/develop` |
| Conversion strategist (stage 3) and conversion reviewer (loop judge) with a 20-item checklist, 6 blockers | Conversion was only one rubric row on the revamps | `dev-conversion-strategist`, `dev-conversion-reviewer`, `engine/templates/CRO-CHECKLIST.md`, `library/conversion/PATTERNS.md` |
| Copywriter agent and `design/COPY.md` | A new site has no copy to crawl; copy is the conversion layer | `dev-copywriter` |
| `lib/track.js` and `lib/forms.js` in the starter | Events and forms are part of the build, not the port | `engine/starter/preview/src/lib/` |
| `MEASUREMENT.md` and `LAUNCH-CHECKLIST.md` | A site goes live; a revamp preview did not | `engine/templates/` |
| Optional import of an existing site (`engine/import/`, the Revamp crawler) | Many "new" sites replace an old one; its assets and policies are facts | `npm run import` |

## What went wrong, and the fix now in the engine

| Problem | Site | Fix |
|---|---|---|
| (none yet) | | |

## Open engine work (highest value first)

1. **Pilot site.** Run one real brand through stages 0–9 with Sarthak, then freeze its screenshots into `library/benchmarks/<slug>/` and fill the results table.
2. **Mobile performance.** Prerender sections into the HTML at build time (Vite SSR of `render()`), self-host and preload fonts, responsive `sizes` on rail images. Inherited from the Revamp Engine.
3. **Form endpoint.** `lib/forms.js` posts to `client.json` `formEndpoint` when set, otherwise simulates. Pick a default (Formspree, Web3Forms, or the platform's own forms) at the pilot.
4. **Hosted staging link** per version (`v1`, `v2`) with password and `noindex`; Vercel notes in `IMPLEMENTATION.md`.
5. **Consent.** `track.js` pushes to `dataLayer` only; the consent banner pattern belongs to the platform port and the launch checklist. Decide a default at the pilot.
6. **Feed the conversion layer back into the Revamp Engine** once proven (Sarthak's note: conversion is missing there and will be fixed later).
