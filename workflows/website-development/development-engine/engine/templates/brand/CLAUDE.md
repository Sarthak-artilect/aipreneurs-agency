# {{NAME}} Site

New website for {{NAME}}, built with Sarthak's Development Engine. We turn the brief into a conversion-planned, animated working site and take it to launch.

- **This folder and repo are {{NAME}} only.** Every site has its own folder and private repo. The engine (and its library) was copied in from `01_Projects/Development-Engine` (version in `ENGINE.json`). Never touch other sites' folders.
- **Session start:** `/develop {{SLUG}}` loads this file, `HANDOFF.md`, `WORKFLOW.md`, `clients/{{SLUG}}/BRIEF.md` and the client folder, then works out the current stage.
- **Repo:** `{{REPO}}` (private), branch `main`. The gh account must be Sarthak-artilect (never AIPRENEURS07).
- **Workflow:** `WORKFLOW.md` (stages 0–9, with an owner gate after direction and copy). Library of proven patterns, motion recipes, conversion patterns and design references: `library/`.
- **Facts:** only from `clients/{{SLUG}}/source/` (brief answers, dropped files, optional import); gaps are in `source/missing.md`. Never invent products, prices, reviews, numbers, press or claims. Copy lives in `design/COPY.md` and every claim in it traces to `source/`.
- **Conversion:** `strategy/CONVERSION-PLAN.md` names each page's primary action and proof. The conversion reviewer judges every page in every loop round.
- **Communication:** Sarthak prefers visual, short answers (tables, lists) and option choices over open questions. Ask only the missing required brief rows, 3–4 per turn.
- After a work block, update `HANDOFF.md` and push.

## Session continuity
Before starting work, read `HANDOFF.md` (latest session handoff). Older handoffs are in `.claude/handoffs/`. After finishing a work block, update the handoff via `/handoff`.
Read the resume card at the top of `HANDOFF.md` first; open its other sections only when the task needs them.
