# Aipreneurs Agency

Centralized agency workspace covering brand research, website development, revamps, growth strategies and project documentation. Public knowledge base for the people and the AI agents (Claude, ChatGPT) who work on **The AiPreneurs** agency.

**Start here:** [`CONTEXT.md`](CONTEXT.md) (the agency in one page) → [`STATUS.md`](STATUS.md) (what is true now) → [`brands/INDEX.md`](brands/INDEX.md) (every brand) → [`AGENTS.md`](AGENTS.md) (how agents work here).

| Folder | What |
|---|---|
| `AGENCY.md` · `LAUNCH-TRACKER.md` · `HANDOFF.md` · `WORKFLOW.md` | the game plan, the launch gates, the last session's resume card, the agency-site workflow |
| `agency/` | the agency's own positioning, services, identity, website history and design references (maps onto `clients/the-aipreneurs/`) |
| `brands/` | one folder per brand: card, research, audits, revamp source, decks, outreach, feedback, decisions. `INDEX.md` is the table |
| `clients/the-aipreneurs/` | the agency site itself (Development Engine): brief, source facts, strategy, design, hero lab, preview code |
| `research/` | competitor notes, industry research, conversion strategies |
| `sales/` | outreach kits, pitch frameworks, pipeline |
| `workflows/` | the Revamp Engine and Development Engine docs and tools: brand research, website audit, revamp, quality assurance |
| `collaboration/` | dated decisions, ChatGPT briefs, tasks, reviews |
| `engine/` · `library/` | the Development Engine copy that builds the agency site (`ENGINE.json`) |
| `tools/` | `sync-knowledge.py` (local workspace → this repo), `build-brand-docs.py` (brand READMEs + index), `SYNC.md` |
| `archive/` | pointers to dropped concepts and older handoffs |

Source of truth: the owner's local workspace. Brand revamp code lives in each brand's own folder and private repo; the copies here are read-only syncs (`tools/SYNC.md`). Media, fonts, screenshots and third-party captures are not in this repo (`CHANGELOG.md`).

Agency site commands (local, after `FONTS.md`):

```bash
npm ci && npx playwright install chromium
npm run dev -- the-aipreneurs                 # live preview
npm run build -- the-aipreneurs               # static build
node engine/tools/snap.js the-aipreneurs home # screenshots 1440 / 390 / 390 reduced-motion
```
