# Workflows

Two engines, copied read-only from the owner's workspace (`tools/SYNC.md`), plus the agency's own stage workflow.

| Folder | What | Key tools |
|---|---|---|
| `website-revamp/revamp-engine/` | the Revamp Engine: crawl an existing D2C site → concept → preview → deck → outreach. Used on the 12 prospects | `engine/tools/sell-probe.js`, `cro-probe.js`, `pm-gates.js`, `outreach.js`, `page-package.js`, `evidence.js` |
| `website-development/development-engine/` | the Development Engine: brief-first new sites (the agency's own site runs on the copy in `../engine/`) | `engine/tools/intake.js`, `new-client.js`, `snap.js`, `launch.js`; templates `BRIEF.md`, `CRO-CHECKLIST.md`, `LAUNCH-CHECKLIST.md` |
| `brand-research/` | pointer: how a brand is researched before design | Revamp Engine `WORKFLOW.md` stage "research", `dev-researcher` agent |
| `website-audit/` | pointer: how a live site is audited | Revamp Engine `engine/crawl/`, `cro-probe.js`; outputs in `brands/<slug>/website-audit/` |
| `quality-assurance/` | pointer: the gates every page must pass | critic ≥ 32/40, fact-checker, sell-probe, conversion reviewer (/20), Playwright walks |
| `../WORKFLOW.md` | the agency site's stages 0–9 with owner gates | |

Lesson on record (`../LEARNINGS.md`, `collaboration/decisions/NEXT-PHASE-brand-specific-research.md`): the Revamp Engine applied one recipe to every brand. The next phase starts with brand-specific research, not with the engine.
