# AGENTS.md: how an AI agent works in this repository

Shared operating instructions for ChatGPT, Claude and any other agent reading `Sarthak-artilect/aipreneurs-agency`.

## 1. Read in this order, and only as far as the task needs
1. `CONTEXT.md` (the agency, its objectives, the brand registry, the launch state, the open decisions). Always.
2. `STATUS.md` (what is true right now) and `HANDOFF.md` (the last working session's resume card; the top 40 lines are enough).
3. For a brand: `brands/INDEX.md` → `brands/<slug>/README.md` → `brands/<slug>/CONTEXT.md` → only the folder the task needs (`research/`, `website-audit/`, `revamp/source/`, `outreach/` …). Never the whole brand folder.
4. For the agency's own site: `AGENCY.md`, `WORKFLOW.md`, `LAUNCH-TRACKER.md`, then `clients/the-aipreneurs/`.
5. For method: `workflows/README.md`.

Do not read the entire repository for a task. The brand folders hold about 3,400 files; the index and the per-brand README exist so that you do not have to.

## 2. Facts, assumptions and approvals
- **Verified facts** come from files in this repo: a brand's crawl (`original-website/`), its audit reports, the owner's dated decisions, the launch tracker. Cite the file path when you use one.
- **Assumptions** are labelled as such, every time. A category description written by an agent (for example "jewellery brand") is an assumption until the brand's own site confirms it.
- **Never invent** research, metrics, customer insights, prices, testimonials, press, or work that was not done. Where the repo holds nothing, write "missing".
- **Approved decisions** are in `collaboration/decisions/DECISIONS.md` (agency-wide) and `brands/<slug>/decisions/` (per brand). Respect them; propose a change as a new dated entry, do not silently overrule.
- **Owner approval** gates anything outward-facing: sending an email, publishing a site, changing production, spending money. Propose; do not act.

## 3. Writing and changing files
- Do not overwrite existing research, decks, audits or handoffs with summaries. Add a new dated file next to the old one; the old one is history.
- Brand revamp **source of truth stays on the owner's machine** (each brand's own folder and private repo, named in `brands/<slug>/CONTEXT.md`). The copies in `brands/<slug>/revamp/` are synced by `tools/sync-knowledge.py` and get replaced at the next sync: edit the originals, not the copies.
- Generated files (`brands/<slug>/README.md`, `CONTEXT.md`, `STATUS.md`, `brands/INDEX.md`, `sales/pipeline/PIPELINE.md`) are rebuilt by `tools/build-brand-docs.py`. To change a fact in them, change `brands/<slug>/BRAND.md` (the status card) and rebuild.
- Every claim about a brand traces to that brand's folder; every claim about the agency traces to `clients/the-aipreneurs/source/`.

## 4. After implementation
- Update the brand's `BRAND.md` (status, decision log, 1-on-1 plan), the deployment links and `LAUNCH-TRACKER.md` when the agency site moved.
- Record the decision with its date and owner.
- Run `tools/sync-knowledge.py` then `tools/build-brand-docs.py`, commit with a descriptive message, push (`tools/SYNC.md`).
- Update `HANDOFF.md` at the end of a work block (`/handoff` in Claude Code).

## 5. The standing strategic issue
Every revamp so far was built with one recipe. Rohit's verdict (2026-12-08): "fancy, but does not sell". The next phase starts with **independent, brand-specific research before any design**: `collaboration/decisions/NEXT-PHASE-brand-specific-research.md`. Do not begin that research or any redesign as a side effect of another task.

## 6. ChatGPT specifically
ChatGPT reads this repository through GitHub links; it has **no write access**. A ChatGPT brief comes back through the owner: saved as `gpt/GPT_BRIEF.md` on the owner's machine, validated by `/gpt import`, approved by the owner, then implemented by Claude. Filed briefs are in `collaboration/briefs/gpt-bridge/`.
