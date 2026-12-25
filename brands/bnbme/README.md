# bnbme

> Context card built 2026-12-25 by `tools/build-brand-docs.py` from `BRAND.md` and the synced folders. Facts only; "missing" means the workspace holds nothing on it.

| | |
|---|---|
| Business category | Holiday-home stays (Dubai) |
| Official website | [bnbmehomes.com](https://bnbmehomes.com) ✅ |
| Relationship with the agency | Prospect (cold outreach, no contact recorded) |
| What they sell (card) | "Book serviced holiday homes in Dubai, Riyadh and London direct with bnbme. Hotel-standard cleaning, a real person on WhatsApp at any hour, and no platform fee." (home page meta description, from the crawl) |
| Revamp preview | [bnbme-revamp-preview.vercel.app](https://bnbme-revamp-preview.vercel.app) ✅ |
| Current status | Final site not approved by Rohit: "fancy, but does not sell" (owner, 2026-12-08). Next: 1-on-1 rework, sell-first. |
| Code (local folder · repo) | `../../../bnbme-revamp/` · repo `Sarthak-artilect/bnbme-revamp` · last commit 2026-11-30 · 0 uncommitted |

## Existing work completed

- Revamp preview source: `revamp/source/` (149 files; media and fonts not copied, see `revamp/README.md`)
- Website audit: `website-audit/` (13 reports and pages)
- Research: `research/` (1 notes)
- Design direction: `design-references/` (5 documents)

## Research already conducted

- `research/holiday-homes-references.md`

## Competitor research

- `research/holiday-homes-references.md`

## Identified website and business problems

- see `website-audit/report/SUMMARY.md`
- see `website-audit/report/collection.md`
- see `website-audit/report/home.md`
- see `website-audit/report/product.md`
- Why the current preview does not sell (1-on-1 plan): missing (not filled yet)

## Previous design decisions

- `design-references/CRO-SPEC.md`
- `design-references/DESIGN-DIRECTION.md`
- `design-references/MEASUREMENT.md`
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

- 1. **Sarthak's review** of the three pages (links above). If it is on or after **1 Dec**: refresh prices first — `node engine/crawl/index.js https://bnbmehomes.com/ --slug bnbme --out <scratch>/source --no-images`, copy `products.json`, `co
- 2. Record his verdicts; fix what he asks (builder tier available from 1 Dec 17:30; the lead can do small fixes with the saved scripts).
- 3. Stage 7 pitch pack, locally (`revamp-pitch-writer`, then `revamp-pitch-critic` against `library/pitch/RUBRIC.md`); implementation notes for Next.js on Vercel, not Shopify.
- Owner decision 2026-12-08: 1-on-1 rework, sell-first, starting with independent brand-specific research (see `../../collaboration/decisions/NEXT-PHASE-brand-specific-research.md`)

## Files

- `BRAND.md` (status card) · `CONTEXT.md` (folder map) · `STATUS.md`
- `research/` · `competitors/` · `website-audit/` · `original-website/` · `revamp/` · `design-references/` · `feedback/` · `deck/` + `pitch-deck/` · `outreach/` · `decisions/`
