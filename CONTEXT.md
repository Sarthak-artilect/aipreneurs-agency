# CONTEXT.md: the agency in one page

> Entry point for any agent or person. Updated 2026-12-25. Facts come from `clients/the-aipreneurs/source/` (the agency), the brand cards (`brands/<slug>/BRAND.md`) and dated owner decisions. "Missing" means the workspace holds nothing on it.

## The agency
| | |
|---|---|
| Brand on the site | **The AiPreneurs**, sister of The AiPreneurs School (same owners; the School teaches, the agency sells services) |
| Founders | Rohit Khatri (Senior PM at Microsoft, Xbox) and Sarthak Dhama (team from a ₹200 Cr+ D2C brand, unnamed) |
| Sells to | D2C brands, India first, open to UAE / US / UK |
| Services | Build (stores and websites), Automate (workflows), Converse (WhatsApp, email, chatbot and AI-call agents), Grow (performance marketing), Create (AI content, video ads) |
| Front door | Free 30-minute call; the visitor leaves with an action plan (opens WhatsApp) |
| Pricing | On request |
| One-page picture | `AGENCY.md` |

## Current objectives (owner, 2026-12-08 and after)
1. Launch the agency's own site and start client acquisition. The hero is the P0.
2. Rework the existing revamps **one brand at a time, sell-first**, starting with independent brand-specific research (`collaboration/decisions/NEXT-PHASE-brand-specific-research.md`).
3. Think with ChatGPT, build with Claude: this repository is the shared context for both.

## Active projects
| Project | Where | State |
|---|---|---|
| Agency site, home page hero review copy (v4 + the Today "rush") | `clients/the-aipreneurs/design/hero-lab/`, live at [the-aipreneurs-v3.vercel.app](https://the-aipreneurs-v3.vercel.app) | built, checked desk + phone; **waiting for Rohit's approval**; nothing on production changed |
| Agency site, full build (Development Engine) | `clients/the-aipreneurs/`, `WORKFLOW.md`, `LAUNCH-TRACKER.md` | concept B dropped 2026-10-31; green revamp previews are the base; port of the approved hero pending |
| Brand revamps, 19 brands | `brands/` (index below) | all built with one recipe; none approved; no outreach sent |
| Knowledge repository (this repo) | root docs, `tools/sync-knowledge.py`, `tools/build-brand-docs.py` | created 2026-12-25 |

## Brand registry
`brands/INDEX.md` is the table. In short:

| Group | Brands | Relationship |
|---|---|---|
| Prospects, cold outreach (12) | Kritika Khurana Jewels, Sarkar, Only What's Needed, Silwer, Born Good, ExclusiveLane, MidNight Angels by PC, Mishmash Naturals, PureFlow, Recode Studios, Underneat, bnbme | revamp built; **no contact recorded with any of them** |
| Direct (7) | Artilect Designs (own company), Artilect AI (own company, artilect.ai), Viralfind (own product), Pique (partner product), Rohit Khatri (co-founder's personal brand), Sarthak Dhama (owner's personal brand), Sarthak.Work (internal tool) | built directly, not cold email |

No brand is a paying client of the agency as of 2026-12-25. Outreach kits (email, deck, audit page, video script) exist for Kritika Khurana Jewels, Sarkar and Only What's Needed; whether the KK deck was sent on 26 Nov is an open question (tracker D5).

## Launch status
`STATUS.md` holds the line-by-line state; `LAUNCH-TRACKER.md` the gates. Headline: the agency site is not launched; the hero review copy is live on a noindex link and awaits Rohit; the review loop on the full site, the port into the green site and real-phone testing have not started.

## Major decisions (dated; full log in `collaboration/decisions/DECISIONS.md`)
- 2026-10-31: the agency site's built concept B ("Three Lanes") dropped.
- 2026-12-08: Rohit on all revamps: "fancy, but does not sell". Owner: one brand at a time, 1-on-1, sell first; brand code stays in its own repo; think with ChatGPT, build with Claude.
- 2026-12-11: Version C ("The line") chosen as the agency hero story; refined through v2 (12 Dec), v3 and v4 (23 Dec).
- 2026-12-23: the first "arrival" animation rejected the same night; replaced by the rush from an owner-approved ChatGPT brief (`collaboration/briefs/gpt-bridge/imports/`).
- 2026-12-25: this repository made the shared knowledge base; local folders stay authoritative; the Clash Display font files leave the tree (licence).

## Outstanding blockers and open decisions
- Rohit's approval of the hero (v4 with the rush).
- One CTA label site-wide ("Book a free audit" vs "Book a call" vs "Book a free 30-minute call").
- D1, D2, D4 to D8 in `LAUNCH-TRACKER.md` (the agency commits were pushed on 2026-12-25 with the first public version).
- Which brand goes 1-on-1 first, and the research method for it (next phase).
- `midnightangelsbypc-preview.vercel.app` answers 404; `usepique.io` and `rohitkhatri.ai` could not be reached from the owner's machine at the last check (`tools/url-check.txt`).

## Where things are
| Need | File |
|---|---|
| How agents should behave here | `AGENTS.md` |
| What is true right now | `STATUS.md` · `HANDOFF.md` |
| The agency's game plan | `AGENCY.md` |
| Every brand | `brands/INDEX.md` → `brands/<slug>/README.md` |
| Agency site: brief, strategy, design, copy, source | `agency/README.md` → `clients/the-aipreneurs/` |
| Methods and engines | `workflows/README.md` |
| Sales: outreach kits, pitch rubric, pipeline | `sales/README.md` |
| Research | `research/README.md` |
| Decisions, briefs, tasks, reviews | `collaboration/README.md` |
| How this repo is kept in sync | `tools/SYNC.md` |
| What was excluded from the public repo and why | `CHANGELOG.md` (2026-12-25 entry) |
