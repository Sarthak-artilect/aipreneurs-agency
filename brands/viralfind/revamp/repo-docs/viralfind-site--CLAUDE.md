# Viralfind

A new website for Sarthak's agency work, built from a brief (there is no live site to revamp). We build a working, animated preview that sells from the first screen.

- **This folder and repo are Viralfind only.** The engine (and its library) was copied in from `01_Projects/Revamp-Engine` (version and mode in `ENGINE.json`). Never touch other brands' folders.
- **Session start:** `/revamp viralfind` loads this file, `HANDOFF.md`, `WORKFLOW.md` and the client folder, then works out the current stage.
- **Repo:** `Sarthak-artilect/viralfind-site` (private), branch `main`. The gh account must be Sarthak-artilect (never AIPRENEURS07).
- **Facts come from the brief.** `clients/viralfind/BRIEF.md` is the fact source; files dropped in `clients/viralfind/intake/` back it. Every row not marked `have` is a visible `[needs client input]` placeholder and a line in `source/missing.md`. Never invent customers, reviews, numbers, press or claims: a new product has no proof yet, and the site says so honestly (`library/pm/NEW-SITE.md`, the cold start).
- **Reference sites teach structure, never the look.** Each is crawled into `clients/viralfind/reference/<name>/` and measured with `node engine/tools/sell-probe.js --url`. We record its section order, promise, proof types and pricing structure; we do not copy its design, copy or images.
- **The product manager leads.** `revamp-pm` picks the playbook (`library/pm/categories/`: `app-saas-landing`, `service-lead-gen`, `d2c-launch`, or a store category), writes `clients/viralfind/design/SELL-PLAN.json` (who lands, the one action, the sections of every page in order, the gate numbers), staffs and briefs the other agents, and accepts every page. Check a plan with `node engine/tools/pm-check.js viralfind`; measure a page with `node engine/tools/sell-probe.js viralfind`.
- **Models:** agents are pinned to tiers in `engine/models.json`; `node engine/tools/models.js` shows them.
- **Workflow:** `WORKFLOW.md` (stages 0–9, with an owner gate after the sell plan and the design direction; the "New site" section says what differs from a revamp).
- **Communication:** Sarthak prefers visual, short answers (tables, lists) and option choices over open questions.
- After a work block, update `HANDOFF.md` and push.

## Session continuity
Before starting work, read `HANDOFF.md` (latest session handoff). Older handoffs are in `.claude/handoffs/`. After finishing a work block, update the handoff via `/handoff`.
