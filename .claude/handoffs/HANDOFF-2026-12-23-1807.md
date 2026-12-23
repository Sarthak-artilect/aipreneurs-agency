<!-- resume-card v1 -->
**Project:** Aipreneurs Agency (`aipreneurs-agency`) · **Updated:** 2026-12-23 20:05 +05:30 · **Snapshot:** snap-20261223T123706Z-67b829
**Task:** v4 + owner's 2nd/3rd looks live (black rooms, Build headline, Today arrival). Owner: arrival "does not make sense"; GPT consult out, redo next · **Workstream:** hero P0
**Verified state:** https://the-aipreneurs-v3.vercel.app redeployed 20:00 with the arrival. Arrival frames desk + phone OK; loops 244–248/s; live HTML carries it; live walk desk + phone 0 errors.
**Verified state (cont.):** v2, v1 and production untouched. Hero NOT approved by Rohit. Pre-existing GSAP target warnings in sections/cases (since 11 Dec), harmless.
**Verified state (git):** `main`, v4 6b9ff03, 2nd look fbfb95f, 3rd look = next commit; 16 ahead of origin, not pushed. Tags `hero-c-review-1`, `-2`, `-3-base` (v2), `-4-base` (v3).
**Next 3:** 1. Owner pastes `gpt/snapshots/cons-20261223T123622Z-3ce0a0.md` into ChatGPT, reply → `gpt/GPT_BRIEF.md` 2. `/gpt import`, approve, rebuild section 2's first scroll 3. Rohit
**Blockers:** Rohit's approval
**Decisions pending (owner):** keep the current arrival live meanwhile or revert it · one CTA label site-wide · push the commits · D1, D2, D4 to D8
**Key files:** `clients/the-aipreneurs/design/hero-lab/REFINEMENT-2026-12-23-v4.md`, `…/hero-lab/full-site/preview/src/sections/hero-c/run.js`, `…/hero-lab/tools/arrival.mjs`, `LAUNCH-TRACKER.md`
**Verification:** live: `node tools/walk.mjs shots/live-v4c live <url>` → 0 errors; `node tools/arrival.mjs shots/arrival desk <url>` → errs []; `loops.mjs <url> desk` → 244–248/s
**More:** see "## State right now" and "## Open questions / blockers" below
<!-- /resume-card -->
