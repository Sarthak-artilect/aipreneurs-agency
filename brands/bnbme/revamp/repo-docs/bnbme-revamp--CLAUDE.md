# bnbme Revamp

Concept redesign of https://bnbmehomes.com for Sarthak's website-revamp business. We build a working, animated preview of a better site and pitch it to the founder.

- **This folder and repo are bnbme only.** Every brand has its own folder and private repo. The engine (and its library) was copied in from `01_Projects/Revamp-Engine` (version in `ENGINE.json`). Never touch other brands' folders (e.g. `KK-revamp`).
- **Session start:** `/revamp bnbme` loads this file, `HANDOFF.md`, `WORKFLOW.md` and the client folder, then works out the current stage.
- **Repo:** `Sarthak-artilect/bnbme-revamp` (private), branch `main`. The gh account must be Sarthak-artilect (never AIPRENEURS07).
- **Workflow:** `WORKFLOW.md` (stages 0–9, with an owner gate after the design direction). Library of proven patterns, motion recipes and design references: `library/`.
- **The product manager leads.** `revamp-pm` owns whether the site sells: it picks the category playbook (`library/pm/categories/`), writes `clients/bnbme/design/SELL-PLAN.json` (who lands, the sections of every page in selling order, the gate numbers), staffs and briefs the other agents, and accepts every page. Check a plan with `node engine/tools/pm-check.js bnbme`; measure a page with `node engine/tools/sell-probe.js bnbme` (`--live` for the live site). `/revamp-pm bnbme` runs a sell-path audit or pass.
- **Models:** agents are pinned to tiers in `engine/models.json`, so a run does not depend on the session's model. `node engine/tools/models.js` shows them; `node engine/tools/models.js lean|balanced|quality|max` switches.
- **Conversion:** the preview must work as a store that converts on a phone. Spec: `clients/bnbme/design/CRO-SPEC.md`; gate: CRO ≥ 17/20 with every ★ item met (`engine/templates/CRO-CHECKLIST.md`, `node engine/tools/cro-probe.js bnbme`). `/revamp-cro bnbme` runs a conversion pass.
- **Facts:** only from `clients/bnbme/source/`; gaps are in `source/missing.md`. Never invent reviews, ratings, materials, claims or testimonials.
- **Communication:** Sarthak prefers visual, short answers (tables, lists) and option choices over open questions.
- After a work block, update `HANDOFF.md` and push.

## Session continuity
Before starting work, read `HANDOFF.md` (latest session handoff). Older handoffs are in `.claude/handoffs/`. After finishing a work block, update the handoff via `/handoff`.
