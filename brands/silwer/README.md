# Silwer

> Context card built 2026-12-25 by `tools/build-brand-docs.py` from `BRAND.md` and the synced folders. Facts only; "missing" means the workspace holds nothing on it.

| | |
|---|---|
| Business category | Silver jewellery |
| Official website | [silwer.in](https://silwer.in) ✅ |
| Relationship with the agency | Prospect (cold outreach, no contact recorded) |
| What they sell (card) | "Silwer shoes: Body-Science led footwear for how feet change after 40 – wide toe box, firm heel, adaptive midsole and quick entry. Shop Silwer Ease & Active." (home page meta description, from the crawl) |
| Revamp preview | missing (local build only) |
| Current status | Final site not approved by Rohit: "fancy, but does not sell" (owner, 2026-12-08). Next: 1-on-1 rework, sell-first. |
| Code (local folder · repo) | `../../../silwer-revamp/` · repo `Sarthak-artilect/silwer-revamp` · last commit 2026-11-22 · 0 uncommitted |

## Existing work completed

- Revamp preview source: `revamp/source/` (110 files; media and fonts not copied, see `revamp/README.md`)
- Website audit: `website-audit/` (5 reports and pages)
- Research: `research/` (1 notes)
- Design direction: `design-references/` (5 documents)

## Research already conducted

- `research/footwear-walking-references.md`

## Competitor research

- `research/footwear-walking-references.md`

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
- deployed preview link
- 1-on-1 plan (who buys, why the preview does not sell, what must change)

## Next recommended action

- 1. Sarthak reviews the preview (`npm run dev -- silwer`) and `clients/silwer/PITCH.md`.
- 2. On his OK: deploy a private preview (noindex) and put the link in PITCH; fix og:image to an absolute URL.
- 3. Stage 9 if he wants it: port the prerender plugin, motion-core idle hydration, `calm-check`, the parts alpha-edge check and cro-probe's `product-*` handling into Revamp-Engine, plus LEARNINGS.
- Owner decision 2026-12-08: 1-on-1 rework, sell-first, starting with independent brand-specific research (see `../../collaboration/decisions/NEXT-PHASE-brand-specific-research.md`)

## Files

- `BRAND.md` (status card) · `CONTEXT.md` (folder map) · `STATUS.md`
- `research/` · `competitors/` · `website-audit/` · `original-website/` · `revamp/` · `design-references/` · `feedback/` · `deck/` + `pitch-deck/` · `outreach/` · `decisions/`
