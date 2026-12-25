# MidNight Angels by PC

> Context card built 2026-12-25 by `tools/build-brand-docs.py` from `BRAND.md` and the synced folders. Facts only; "missing" means the workspace holds nothing on it.

| | |
|---|---|
| Business category | Fashion / lingerie |
| Official website | [midnightangelsbypc.com](https://midnightangelsbypc.com) ✅ |
| Relationship with the agency | Prospect (cold outreach, no contact recorded) |
| What they sell (card) | "Sleep to Slay with your favourite Lounge & Travel wear brand. Let your outfit do the talking for you!" (home page meta description, from the crawl) |
| Revamp preview | [midnightangelsbypc-preview.vercel.app](https://midnightangelsbypc-preview.vercel.app) ⚠️ 404 |
| Current status | Final site not approved by Rohit: "fancy, but does not sell" (owner, 2026-12-08). Next: 1-on-1 rework, sell-first. |
| Code (local folder · repo) | `../../../midnightangelsbypc-revamp/` · repo `Sarthak-artilect/midnightangelsbypc-revamp` · last commit 2026-11-26 · 0 uncommitted |

## Existing work completed

- Revamp preview source: `revamp/source/` (104 files; media and fonts not copied, see `revamp/README.md`)
- Website audit: `website-audit/` (6 reports and pages)
- Research: `research/` (1 notes)
- Design direction: `design-references/` (6 documents)

## Research already conducted

- `research/sleepwear-loungewear-references.md`

## Competitor research

- `research/sleepwear-loungewear-references.md`

## Identified website and business problems

- see `website-audit/report/BEFORE-AFTER.md`
- see `website-audit/report/SUMMARY.md`
- see `website-audit/report/collection.md`
- see `website-audit/report/home.md`
- see `website-audit/report/product.md`
- Why the current preview does not sell (1-on-1 plan): missing (not filled yet)

## Previous design decisions

- `design-references/CRO-SPEC.md`
- `design-references/DESIGN-DIRECTION.md`
- `design-references/MEASUREMENT.md`
- `design-references/PM-PASS-BRIEF.md`
- `design-references/RUBRIC.md`
- `design-references/SELL-PLAN.md`
- Agency-wide decisions: `../../collaboration/decisions/DECISIONS.md`

## Feedback received

- Rohit (co-founder), 2026-12-08, about every revamp: "fancy, but does not sell". Final versions not approved.
- Rohit's verdict on this brand (1-on-1 plan): missing (not filled yet)
- Client feedback: missing (no contact recorded)

## Current status

- Final site not approved by Rohit: "fancy, but does not sell" (owner, 2026-12-08). Next: 1-on-1 rework, sell-first.
- Last handoff of the brand repo: see `BRAND.md` ("Last handoff") and `revamp/repo-docs/`

## Missing deliverables

- pitch deck
- outreach kit
- 1-on-1 plan (who buys, why the preview does not sell, what must change)

## Next recommended action

- 1. **Repair run of the crawl.** Do **not** delete `source/`: saved originals are skipped, so this run takes about 15–25 min instead of 70. Run it in the background and wait for the notification (never poll).
- ```bash
- node engine/crawl/index.js https://midnightangelsbypc.com --slug midnightangelsbypc --max-pages 260
- Owner decision 2026-12-08: 1-on-1 rework, sell-first, starting with independent brand-specific research (see `../../collaboration/decisions/NEXT-PHASE-brand-specific-research.md`)

## Files

- `BRAND.md` (status card) · `CONTEXT.md` (folder map) · `STATUS.md`
- `research/` · `competitors/` · `website-audit/` · `original-website/` · `revamp/` · `design-references/` · `feedback/` · `deck/` + `pitch-deck/` · `outreach/` · `decisions/`
