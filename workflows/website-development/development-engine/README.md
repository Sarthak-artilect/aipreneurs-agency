# Development Engine

Sarthak's reusable website-development workflow. Give it a brand brief (or let it ask for one) and it produces a brand-specific, animated, conversion-planned working site plus a launch pack, in a **separate folder and private repo for that site**.

```
01_Projects/
├── Development-Engine/   ← this repo: engine, agents, workflows, library (no client work)
├── Revamp-Engine/        ← sister engine: starts from a crawl of an existing site
└── <slug>-site/          ← every new site, created by engine/tools/new-site.js
```

## Start a site

```bash
/develop "Brand Name"                                        # does all of the below, asks only what is missing
node engine/tools/new-site.js "Brand Name" [--url https://existing.com] --repo   # stage 0: folder + private repo
```

Then follow `WORKFLOW.md` inside the site folder (stages 0–9, owner gate after the direction and copy).

## What's here

| Part | Path | What it does |
|---|---|---|
| Workflow | `WORKFLOW.md` | Stages 0–9: who does what, where, and when it counts as done; the two intake modes |
| Learnings | `LEARNINGS.md` | What was carried from the Revamp Engine, what this engine adds, open work |
| Intake | `engine/tools/intake.js` + `engine/templates/BRIEF.md` | Normalises dropped files (logo, photos, `products.csv`, docs) and an optional import into `source/`; lists what is missing so the session asks only that |
| Import | `engine/import/` | The Revamp crawler, used only when an existing site or store should feed the brief. Polite, robots-aware, writes `clients/<slug>/import/` |
| Tools | `engine/tools/` | `new-site` (stage 0), `intake`, `new-client` (scaffold), `preview` (dev/build), `snap` / `shoot` / `hero-states` (screenshots), `contact-sheet`, `cutout`, `launch` (Chromium fallback), `catalog-sections` |
| Starter | `engine/starter/preview/` | Vite + vanilla JS shell, data loader, GSAP/Lenis motion helpers, rails, forms, event tracking, base styles, page stubs |
| Templates | `engine/templates/` | `BRIEF`, `CONVERSION-PLAN`, `DESIGN-DIRECTION`, `COPY`, `RUBRIC`, `CRO-CHECKLIST`, `RESEARCH`, `MEASUREMENT`, `LAUNCH-CHECKLIST`, site `CLAUDE` / `HANDOFF` / `CLOUD-BRIEF` |
| Agents | `.claude/agents/` | `dev-brief-analyst`, `dev-conversion-strategist`, `dev-researcher`, `dev-art-director`, `dev-motion-director`, `dev-copywriter`, `dev-builder`, `dev-critic` (scores /40), `dev-fact-checker`, `dev-conversion-reviewer` (CRO /20) |
| Workflows | `.claude/workflows/` | `dev-direction` (strategy ∥ research → direction → motion → copy), `dev-loop` (foundation → build → critic ∥ facts ∥ conversion → fix) |
| Library | `library/` | Design references, category research, approved directions, section patterns, motion recipes, benchmarks, **conversion patterns** |

## Engine commands

```bash
npm ci && npx playwright install chromium
node engine/tools/catalog-sections.js     # refresh library/patterns/SECTIONS.md from all site folders
```
