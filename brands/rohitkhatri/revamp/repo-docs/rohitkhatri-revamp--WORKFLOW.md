# Revamp workflow

The proven sequence from Kritika Khurana Jewels (KK) and Underneat. Every brand runs it in **its own folder and its own private repo**, created by stage 0. Run the stages in order; don't skip the owner gate.

| # | Stage | Where | Who / what | Output | Done when |
|---|---|---|---|---|---|
| 0 | **Intake** | Revamp-Engine | `node engine/tools/new-brand.js <url> --name "Brand" --repo` | `01_Projects/<slug>-revamp/` with engine, agents, library, brand docs, `ENGINE.json`; private repo `Sarthak-artilect/<slug>-revamp` | Repo pushed |
| 1 | **Crawl + live baseline** | brand folder, local | `npm ci` · `node engine/crawl/index.js <url> --slug <slug>` · contact sheet · `shoot.js` before shots · Lighthouse live (mobile + desktop) | `source/` (pages, content, products, collections, navigation, tokens, assets, `missing.md`), `contact-sheet.jpg`, `audit/before/`, `audit/lighthouse/live-summary.md` | `missing.md` reviewed and hand notes added (₹0 items, ratings, conflicts) |
| 2 | **Scaffold** | brand folder, local | Pick pages from the data: the collection that best represents the brand, and the product with the strongest imagery or reviews. Then `node engine/tools/new-client.js <slug> --name --origin --collection --product` | `client.json`, `CLOUD-BRIEF.md` (fill its brand notes), `design/` templates, preview scaffold | `npm run build -- <slug>` and `snap.js` pass |
| 3 | **Audit** | local, this session | `revamp-auditor` | `audit/report/<page>.md` + `SUMMARY.md` (keep-list, top 10 fixes, benchmark) | Every issue has an ID, severity, evidence, fix |
| 4 | **Research** | local (parallel with 3); live checks required | `revamp-researcher` (starts from `library/research/` if the category exists) | `research/<category>-references.md`, set in `client.json` | 10–13 verified references and a pattern-fit table |
| 5 | **Direction + motion plan** | local, with Sarthak (as on KK) | `revamp-art-director` → `revamp-motion-director` (workflow `revamp-direction` runs 3–5) | `design/DESIGN-DIRECTION.md` (draft), rubric rows 1–2 | Concept argued from the brand's own data; every moment has a technique, cost, reduced-motion state and a **phone translation** (`library/motion/MOBILE-PARITY.md`) |
| ⏸ | **Owner gate** | Sarthak | Read direction + audit summary | Status `approved` with decisions recorded, or change notes | Approved |
| 6 | **Build loop** | cloud Run B (or local) | workflow `revamp-loop`: foundation, then per page `revamp-builder` → `revamp-critic` ∥ `revamp-fact-checker` → fix (max 2 rounds) | `preview/src/sections/*`, scores per round in commit messages | Each page ≥ 32/40, no dimension < 3, facts pass, **mobile parity PASS** (`engine/tools/motion-parity.js`) |
| 7 | **Pitch pack** | cloud Run B | Lighthouse on the preview, `snap.js` | `audit/report/BEFORE-AFTER.md`, `audit/after/`, `PITCH.md`, `SHOPIFY-IMPLEMENTATION.md` | Committed |
| 8 | **Owner review + refine** | local | `/revamp-page <slug> <page> "instruction"`; tag versions `v1`, `v2` | Targeted section changes, one commit each | Sarthak happy to send |
| 9 | **Feed back to the engine** | Revamp-Engine | Copy research to `library/research/<category>.md`, direction to `library/directions/`, add the brand to `library/patterns/brands.json`, run `catalog-sections.js`, add generic helpers to the starter, add lessons to `LEARNINGS.md` | Engine commit | Next brand starts ahead |

## Mobile motion parity (every project)
Most visitors are on a phone, so every animation must give the same feel there. The rules, the desktop → phone translation table and the budgets are in `library/motion/MOBILE-PARITY.md`. The motion plan gives each moment a phone translation, the builder builds both variants in one pass, and the critic runs `node engine/tools/motion-parity.js <slug> <page>` as a hard gate. Run it again on the real store or dev-theme URL before launch (`--out <dir> page=<url>`).

## Commands

| Command | Use |
|---|---|
| `/revamp <url>` | Start a new brand (stages 0–2 locally, then prints the Run A launch steps) |
| `/revamp <slug>` | Resume a brand: loads its HANDOFF, works out the stage, continues |
| `/revamp` | Engine status: brands, stages, library |
| `/revamp-page <slug> <page> ["instruction"]` | One page through build → critique + fact-check → fix |
| workflows `revamp-direction`, `revamp-loop` | Stages 3–5 and 6, inside the brand folder |

## Why stages 3–5 run locally
KK was researched and directed locally, and set the bar. Underneat ran stages 3–5 in the cloud and came out tidier but less striking: the cloud blocked live fetches, so research fell back to search snippets and category leaders, and nobody pushed the concept towards a signature moment. Stages 3–5 are cheap, and they decide the quality, so run them here. Spend the cloud credits on stage 6–7 (Run B), the expensive build.

## Cloud runs (Sarthak's credits)
- Only sessions started at **claude.ai/code** use the cloud credits. An `Agent` with `isolation: remote` started from a local session ran on the Mac instead.
- Open the brand repo, branch `main`, setup script `npm ci && npx playwright install --with-deps chromium`, and paste the Run A or Run B prompt from `clients/<slug>/CLOUD-BRIEF.md`.
- Cloud runs can land on a `claude/*` branch. Fast-forward `main` locally after the run.

## Non-negotiables
- **Facts only from `source/`.** Missing facts are visible `[needs client input]` placeholders. No invented reviews, ratings, materials, stats, testimonials or mythology. Live ratings are quoted only verbatim.
- **The concept comes from the brand**, never from the last brand. The library teaches structure and technique; palette, type, copy and imagery are always the brand's own.
- **Phones first.** One hero moment per page, reduced motion respected, no horizontal overflow at 390 px.
- **Polite crawling.** Sequential, 500 ms delay, robots.txt respected. No cart, checkout or account actions.
- **Previews are private and `noindex`.** A preview is not a store; cart, checkout and inventory belong to delivery.
- **Repos.** One private repo per brand, never a branch of another brand's repo. KK-revamp is never modified by brand work.
