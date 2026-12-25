# Artilect Designs — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/artilect-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: [products, collections, images, product pages] | `clients/artilect/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pre-chosen pages (`client.json`): **Home**, collection **[name]** (`[handle]`, why), product **[name]** (`[handle]`, why). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- [What the brand sells, category, price range (exclude ₹0 items), audience evidence]
- [Main voice sources: which content/*.md files]
- [Ratings or reviews visible on the live site: quote only verbatim from source/]
- [Brand claims that may be quoted as the brand's own words]
- [Imagery notes and any sensitivities]

## Cloud environment
- Repo `Sarthak-artilect/artilect-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/artilect/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp artilect`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of artilect-revamp. Read CLAUDE.md, WORKFLOW.md, clients/artilect/CLOUD-BRIEF.md and
clients/artilect/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "artilect" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the 3 decisions the
owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of artilect-revamp. clients/artilect/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/artilect/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "artilect", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page artilect home, then collection, then product. Commit and
    push after each page with its final score and fact-check verdict in the message.

B2. Pitch pack:
    - npm run build -- artilect; serve it (npx vite preview clients/artilect/preview); run Lighthouse mobile + desktop on
      the three pages into clients/artilect/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes).
    - node engine/tools/snap.js artilect -> copy the shots to clients/artilect/audit/after/.
    - clients/artilect/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/artilect/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the score per page per round, fact-check verdicts, open issues, and the committed files.
```
