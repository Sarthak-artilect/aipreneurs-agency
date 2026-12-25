# Pique

> Context card built 2026-12-25 by `tools/build-brand-docs.py` from `BRAND.md` and the synced folders. Facts only; "missing" means the workspace holds nothing on it.

| | |
|---|---|
| Business category | SaaS tool |
| Official website | [usepique.io](https://usepique.io) ⚠️ 000 |
| Relationship with the agency | Partner product (usepique.io) |
| What they sell (card) | Creator conversion platform (Instagram comment-to-DM automation, SaaS); unlaunched (source/brand.json) |
| Revamp preview | missing (local build only) |
| Current status | Final site not approved by Rohit: "fancy, but does not sell" (owner, 2026-12-08). Next: 1-on-1 rework, sell-first. |
| Code (local folder · repo) | `../../../pique-revamp/` · repo `Sarthak-artilect/pique-revamp` · last commit 2026-11-16 · 15 uncommitted |

## Existing work completed

- Revamp preview source: `revamp/source/` (47 files; media and fonts not copied, see `revamp/README.md`)
- Website audit: `website-audit/` (5 reports and pages)
- Research: `research/` (6 notes)
- Design direction: `design-references/` (9 documents)

## Research already conducted

- `research/V2-RESEARCH-PLAN.md`
- `research/saas-creator-tools-references.md`
- `research/v2-saas-interactive-references.md`
- `research/v3/HARVEST.md`
- `research/v3/creatorflow/AUDIT.md`
- `research/v3/inro/AUDIT.md`

## Competitor research

- `research/saas-creator-tools-references.md`
- `research/v2-saas-interactive-references.md`

## Identified website and business problems

- see `website-audit/report/BEFORE-AFTER.md`
- see `website-audit/report/SUMMARY.md`
- see `website-audit/report/home.md`
- Why the current preview does not sell (1-on-1 plan): missing (not filled yet)

## Previous design decisions

- `design-references/DESIGN-DIRECTION.md`
- `design-references/RUBRIC.md`
- `design-references/v1/DESIGN-DIRECTION.md`
- `design-references/v1/RUBRIC.md`
- `design-references/v3/DESIGN-SYSTEM-OPTIONS.md`
- `design-references/v3/HERO-SPEC-A.md`
- `design-references/v3/HERO-SPEC.md`
- `design-references/v3/PAGE-PLAN.md`
- `design-references/v3/RUBRIC-V3.md`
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

- 1. Owner review of the preview (`npm run dev -- pique`). Polish candidates from critic R2: MED lit-green hard seam under hero; MED "Lead captured" fires before Snapshot lands (move to ~0.72); LOWs: phone banner fade over status bar, desktop
- 2. Stage 7 pitch pack.
- 2b. Engine bugs found: shoot.js/motion-parity overflow compares to innerWidth (should be scrollWidth vs 390); parity area metric undercounts sticky stages; `playInView finishOnLeave`, `scrollBeats`, `scrambleText`, SSR hero prerender plugin
- Owner decision 2026-12-08: 1-on-1 rework, sell-first, starting with independent brand-specific research (see `../../collaboration/decisions/NEXT-PHASE-brand-specific-research.md`)

## Files

- `BRAND.md` (status card) · `CONTEXT.md` (folder map) · `STATUS.md`
- `research/` · `competitors/` · `website-audit/` · `original-website/` · `revamp/` · `design-references/` · `feedback/` · `deck/` + `pitch-deck/` · `outreach/` · `decisions/`
