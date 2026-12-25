# Development Engine

The reusable workflow behind Sarthak's website-development business: brand brief (given, or asked for) → conversion strategy → research → design direction + motion plan + copy → working animated site → launch pack → go-live. Sister of `../Revamp-Engine` (which starts from a crawl of an existing site); this engine starts from a **brief** and treats **conversion** as a first-class judge.

- **This folder is the engine only: no client work happens here.** Each site gets its own sibling folder `01_Projects/<slug>-site` and its own private repo `Sarthak-artilect/<slug>-site`, created by `engine/tools/new-site.js`, which copies the engine, agents, workflows and library in. Never make a site a branch of another repo, and never modify a client folder from here.
- **Session commands:** `/develop "<Brand>"` or `/develop <https://existing.com>` (new site), `/develop <slug>` (resume), `/develop` (engine status).
- **Read first:** `WORKFLOW.md` (stages 0–9, owner gate), `LEARNINGS.md`, `library/README.md`, `library/conversion/PATTERNS.md`.
- **Repo:** `Sarthak-artilect/development-engine` (private). The gh account must be Sarthak-artilect for the engine and every site repo (never AIPRENEURS07).
- **Models:** every agent is pinned to a tier in `engine/models.json` (default `balanced`: strategist, art and motion directors, critic on opus; builder, copywriter and checkers on sonnet). `node engine/tools/models.js [max|quality|balanced|lean]` shows or switches; new sites inherit the pins.
- **Improving the engine:** change generic code here, then note it in `LEARNINGS.md`. Existing site folders keep the engine version they were created with (`ENGINE.json`); copy updates into a site only on request.
- **Facts:** only from the client's `source/` (brief answers, dropped files, optional import of an existing site). Never invent products, prices, reviews, ratings, numbers, press or claims. Missing facts become visible `[needs client input]` placeholders. Copy is written by the copywriter agent, but every claim in it must trace to `source/`.
- **Conversion:** every page has one primary action, a value proposition above the fold, and proof near the ask. The conversion reviewer is a judge in the build loop, not an afterthought.
- **References:** learn patterns from `library/references/` and `library/conversion/`; never copy a site, video or template wholesale.
- **Communication:** Sarthak prefers visual, short answers (tables, lists) and option choices over open questions. The brief interview asks only what is missing, in short option sets, 3–4 questions per turn.
- **Mobile motion parity (every project):** every animation gets a phone version with the same feel, built in the same pass and gated by `engine/tools/motion-parity.js`. Rules: `library/motion/MOBILE-PARITY.md`.

## Session continuity
Before starting work, read `HANDOFF.md` (latest session handoff). Older handoffs are in `.claude/handoffs/`. After finishing a work block, update the handoff via `/handoff`.
Read the resume card at the top of `HANDOFF.md` first; open its other sections only when the task needs them.
