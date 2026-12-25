# Collaboration

How humans and AI agents decide and hand work to each other in this agency.

| Folder | What | Written by |
|---|---|---|
| `decisions/DECISIONS.md` | every dated decision, with its reason and owner | Claude from the owner's words, verbatim where possible |
| `decisions/NEXT-PHASE-brand-specific-research.md` | the standing strategic issue (same recipe for every brand) and what the next phase must do first | Claude, from the 2026-12-08 owner + Rohit review |
| `briefs/gpt-bridge/` | ChatGPT consultations: the sanitized context exported to ChatGPT, the snapshots, the briefs that came back and their validation | the GPT bridge script (`~/.claude/scripts/gpt-bridge.py`) |
| `tasks/TASKS.md` | open work, who owns it, what gate it must pass | Claude, confirmed by the owner |
| `reviews/README.md` | where the dated review reports of the agency site live | pointers only |

How the ChatGPT loop works today (nothing more is configured):
1. Claude writes a sanitized context or consultation file under `gpt/` locally (synced here as `briefs/gpt-bridge/`).
2. The owner pastes it into ChatGPT by hand.
3. ChatGPT's answer is saved by the owner as a brief file; Claude validates it (`/gpt import`), the owner approves, Claude implements.

ChatGPT has **no write access** to this repository or the owner's machine. Reading this public repository through a link is the only automatic access it has.
