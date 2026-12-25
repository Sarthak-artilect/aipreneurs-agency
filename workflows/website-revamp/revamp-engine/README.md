# Revamp Engine

Sarthak's reusable website-revamp workflow. Give it a brand URL and it produces a brand-specific, animated, working concept preview that sells, plus a pitch pack, in a **separate folder and private repo for that brand**. A product manager agent leads every run: it decides the page structure from the brand's category before anyone designs. The same engine builds a new site from an idea and reference sites.

```
01_Projects/
├── Revamp-Engine/        ← this repo: engine, agents, workflows, library (no brand work)
├── KK-revamp/            ← brand 1: Kritika Khurana Jewels (pilot, untouched)
├── Underneat-revamp/     ← brand 2: Underneat
└── <slug>-revamp/        ← every new brand, created by engine/tools/new-brand.js
```

## Start a brand

```bash
/revamp https://brand.com                                   # does all of the below, then guides the cloud runs
/revamp new "an app that does X" --ref https://competitor.com   # a new site: brief + reference teardown, same flow
node engine/tools/new-brand.js https://brand.com --name "Brand" --repo   # stage 0: folder + private repo
```

Then follow `WORKFLOW.md` inside the brand folder (stages 1–9, owner gate after the sell plan and the design direction).

## What's here

| Part | Path | What it does |
|---|---|---|
| Workflow | `WORKFLOW.md` | Stages 0–9: who does what, where, and when it counts as done |
| Learnings | `LEARNINGS.md` | Scores, what worked, what broke and how it was fixed, open engine work |
| Crawler | `engine/crawl/` | Polite, robots-aware crawl. Shopify JSON adapter, sitemap + HTML fallback. Outputs pages, copy, products, collections, navigation, live CSS tokens, assets, `missing.md` |
| Tools | `engine/tools/` | `new-brand` (stage 0), `new-client` (scaffold), `preview` (dev/build), `shoot` / `snap` / `hero-states` (screenshots), `motion-parity` (phone motion gate), `cro-probe` (conversion gate: measures the buying path on a phone, preview or live), `sell-probe` (sell-path gate: scrolls a phone like a thumb and measures how far to the first product, the 4th product, the longest stretch with nothing to buy, pinned scroll and late pictures; preview, live or any URL), `sell-compare` (live site against the new store, number by number, from saved probe runs), `pm-check` (checks a sell plan against the category's gate numbers and renders it for the owner), `models` (pins every agent to a model tier), `outreach` (stage 8b: one brief → upright 7-page deck for a phone, detailed audit page, video script and storyboard, email, send check; `--status` lists every brand's kit), `outreach-film` (sharp preview shots for the deck, 20 s walkthrough film, local build or hosted preview), `contact-sheet`, `launch` (Chromium fallback), `catalog-sections` |
| Starter | `engine/starter/preview/` | Vite + vanilla JS shell, data loader, GSAP/Lenis motion helpers, rails, base styles, page stubs, and the store shell (mock bag drawer, `data-track` events, sticky phone bar, trust strip). Sections mirror Shopify OS 2.0 |
| Templates | `engine/templates/` | `SELL-PLAN.json` (the PM's plan), `BRIEF` (new sites), `DESIGN-DIRECTION`, `RUBRIC`, `RESEARCH`, `CRO-CHECKLIST` (20 points), `CRO-SPEC` (per-brand facts, live baseline, must-haves), `MEASUREMENT` (events), `outreach/` (the master deck and audit-page styles in the house look, the brief, the agency block with the speaker's voice, fonts and logos, and the pitch rules), brand `CLAUDE` / `HANDOFF` / `CLOUD-BRIEF` |
| Agents | `.claude/agents/` | `revamp-pm` (the product manager: brief, sell plan, team, sign-off, acceptance), `revamp-growth-lead` (the PM's senior, asked only when stuck), `revamp-auditor`, `revamp-researcher`, `revamp-art-director`, `revamp-motion-director`, `revamp-builder`, `revamp-critic` (scores /40), `revamp-fact-checker`, `revamp-cro-reviewer` (scores /20), `revamp-pitch-writer` (fills the outreach brief) |
| Workflows | `.claude/workflows/` | `revamp-direction` (PM brief → team: audit ∥ research ∥ specialists → PM sell plan → direction → motion → PM sign-off), `revamp-loop` (foundation → build → critique ∥ fact-check ∥ conversion review + sell probe → fix → PM acceptance) |
| Commands | `.claude/commands/` | `/revamp-pm` (sell-path audit, plan or pass on an existing preview), `/revamp-page` (one page through the loop), `/revamp-cro` (conversion pass on an existing preview), `/revamp-outreach` (deck, audit page, video script and film, email for a finished preview) |
| PM library | `library/pm/` | The product manager's mind (`PM-MINDSET.md`), one playbook per category (`categories/`), the gate numbers (`gates.json`), paid traffic and India notes, new-site rules, and the measurements behind the numbers (`evidence/`) |
| Models | `engine/models.json` | Which model tier each agent runs on (`max`, `quality`, `balanced`, `lean`); the engine does not depend on the session's model |
| Library | `library/` | Design references (motionsites, recent.design, v0, Refero, Mobbin, Motion), category research, approved directions, section patterns, motion recipes, conversion patterns and page essentials |

## Engine commands

```bash
npm ci && npx playwright install chromium
node engine/tools/catalog-sections.js     # refresh library/patterns/SECTIONS.md from all brand folders
node engine/tools/outreach.js --status    # every brand's outreach kit: ready, gaps, sent, reply
node engine/tools/models.js               # which model each agent runs on; add max | quality | balanced | lean to switch
node engine/tools/sell-probe.js --url home=https://store.com --category beauty-cosmetics   # measure any store's sell path
```
