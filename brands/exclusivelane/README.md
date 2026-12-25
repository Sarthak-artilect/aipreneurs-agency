# ExclusiveLane

> Context card built 2026-12-25 by `tools/build-brand-docs.py` from `BRAND.md` and the synced folders. Facts only; "missing" means the workspace holds nothing on it.

| | |
|---|---|
| Business category | Home decor and handicrafts |
| Official website | [exclusivelane.com](https://exclusivelane.com) ✅ |
| Relationship with the agency | Prospect (cold outreach, no contact recorded) |
| What they sell (card) | "Buy Indian handicrafts online. Traditional & authentic handicraft items - wooden, terracotta and ceramic. ⭐ COD Available ⭐ Free Shipping ⭐ Traditional Crafts of India" (home page meta description, from the crawl) |
| Revamp preview | [exclusivelane-revamp-preview.vercel.app](https://exclusivelane-revamp-preview.vercel.app) ✅ |
| Current status | Final site not approved by Rohit: "fancy, but does not sell" (owner, 2026-12-08). Next: 1-on-1 rework, sell-first. |
| Code (local folder · repo) | `../../../exclusivelane-revamp/` · repo `Sarthak-artilect/exclusivelane-revamp` · last commit 2026-11-24 · 0 uncommitted |

## Existing work completed

- Revamp preview source: `revamp/source/` (102 files; media and fonts not copied, see `revamp/README.md`)
- Website audit: `website-audit/` (5 reports and pages)
- Research: `research/` (1 notes)
- Design direction: `design-references/` (5 documents)

## Research already conducted

- `research/handcrafted-homeware-references.md`

## Competitor research

- `research/handcrafted-homeware-references.md`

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
- `design-references/OWNER-BRIEF.md`
- `design-references/RUBRIC.md`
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

- 1. **Stage 8: owner review.** Sarthak reviews `PITCH.md`, `audit/report/BEFORE-AFTER.md` and `SHOPIFY-IMPLEMENTATION.md` (stage 7 done 2026-11-24, see "Pitch pack"); then the preview link (Vercel, only on his OK) and `/revamp-outreach exclu
- 2. Engine learning (reviewers in parallel): `snap.js`, `motion-parity.js` and `cro-probe.js` all call vite `build()` with `emptyOutDir` in preview mode, so three reviewers on one dist collide; they served dist themselves with `vite preview`
- 3. Gate per page: design ≥ 32/40, CRO ≥ 17/20 with every ★ item met, motion parity pass, facts pass.
- Owner decision 2026-12-08: 1-on-1 rework, sell-first, starting with independent brand-specific research (see `../../collaboration/decisions/NEXT-PHASE-brand-specific-research.md`)

## Files

- `BRAND.md` (status card) · `CONTEXT.md` (folder map) · `STATUS.md`
- `research/` · `competitors/` · `website-audit/` · `original-website/` · `revamp/` · `design-references/` · `feedback/` · `deck/` + `pitch-deck/` · `outreach/` · `decisions/`
