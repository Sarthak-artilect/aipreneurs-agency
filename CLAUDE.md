# Aipreneurs Agency

The agency's home: every brand we work on is mapped here, and the agency's own website is built here with Sarthak's Development Engine. The goal is to make the agency successful. The one-page picture is `AGENCY.md`.

- **Layout:**
  | Path | What |
  |---|---|
  | `AGENCY.md` | The game: offer, how we win work, Rohit's bar ("it has to sell, not just look fancy"), the new 1-on-1 way |
  | `brands/BRANDS.md` | Every brand: group, website, preview, decks, code folder, last commit |
  | `brands/<slug>/` | `BRAND.md` (status card, site structure, last handoff, 1-on-1 plan) and `deck/` (every deck version, dated) |
  | `clients/the-aipreneurs/` | The agency's own site (Development Engine; the build tools expect this path) |
  | `engine/` · `library/` | Development Engine copy (version in `ENGINE.json`) |
  | `gpt/` | ChatGPT context exports and returned briefs (`/gpt`) |
| `collaboration/jobs/` | The shared ChatGPT→Claude job queue (Google Drive "Workflow" folder): protocol in its README; the owner says **"Run job <ID>"** and Claude fetches `<ID>.md` from Drive, saves a copy with its version, runs it in the brand's own folder, writes `collaboration/tasks/<ID>-result.md` |
- **One brand at a time, 1-on-1** (owner, 2026-12-08). No shared recipe across brands; every page is judged on whether it sells. Each brand's code stays in its own folder and repo (paths in its card) until its 1-on-1 decides otherwise. Reading a brand folder is fine; change it only in that brand's own session.
- **Think with ChatGPT, build with Claude:** `/gpt` writes `gpt/CHATGPT_CONTEXT.md` → owner pastes it into ChatGPT → the returned brief goes into `gpt/` → `/gpt import <file>` → owner approves → implement through the project's gates.
- **Session start:** `/syncup` in this folder (reads `HANDOFF.md`). `/develop` only finds `*-site` folders, so it no longer opens this one.
- **Repo:** `Sarthak-artilect/aipreneurs-agency` (private), branch `main`. The gh account must be Sarthak-artilect (never AIPRENEURS07). If another account is active, push with Sarthak-artilect's token rather than switching the global account.
- **Agency site workflow:** `WORKFLOW.md` (stages 0–9, with an owner gate after direction and copy). The site's visitor-facing brand stays "The AiPreneurs" (`source/brand.json`) unless the owner changes it there.
- **Facts:** agency facts only from `clients/the-aipreneurs/source/`; brand facts from that brand's own folder. Never invent products, prices, reviews, numbers, press or claims. Copy lives in `design/COPY.md` and every claim traces to `source/`.
- **Conversion:** `strategy/CONVERSION-PLAN.md` names each page's primary action and proof. The conversion reviewer judges every page in every loop round.
- **Communication:** Sarthak prefers visual, short answers (tables, lists) and option choices over open questions.
- **Public knowledge repository (2026-12-25):** this repo is public on GitHub and is the shared knowledge base for people and AI agents (ChatGPT reads it through links; it has no write access). Entry points `CONTEXT.md` → `STATUS.md` → `brands/INDEX.md` → `AGENTS.md`. Synced folders (`brands/<slug>/*` except `BRAND.md`, `agency/website/revamp-history/`, `workflows/*/…-engine/`, `collaboration/briefs/gpt-bridge/`) and the generated brand docs are rebuilt by `tools/sync-knowledge.py` and `tools/build-brand-docs.py` (`tools/SYNC.md`); edit the local source, not the copy. Before every push: no secrets, no font files (`FONTS.md`), no third-party captures; exclusions are logged in `CHANGELOG.md`.
- After a work block, update `HANDOFF.md` and push.

## Session continuity
Before starting work, read `HANDOFF.md` (latest session handoff). Older handoffs are in `.claude/handoffs/`. After finishing a work block, update the handoff via `/handoff`.
