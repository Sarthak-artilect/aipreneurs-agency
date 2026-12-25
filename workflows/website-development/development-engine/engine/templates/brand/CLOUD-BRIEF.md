# {{NAME}} — cloud brief

Work runs in **two sessions** on branch `main` of `{{REPO}}`, with an owner approval between them. Stages 3–5 run locally with the owner; the build (Run B) runs at **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Brief: answers and decisions | `clients/{{SLUG}}/BRIEF.md` (status `complete`) |
| Normalised facts: brand, audience, voice, offer, proof, policies, assets | `clients/{{SLUG}}/source/` (`intake-summary.json`, `brand.json`, `content/*.md`, `products.json`, `assets/`) |
| Gaps the brief could not settle | `source/missing.md` |
| Optional import of the existing site | `clients/{{SLUG}}/import/` (if present) |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pages (`client.json`): [list with the reason each is in the first build]. Primary action: **[C1]**. Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the brief
- [What the brand sells, category, price tier, market, audience source and device]
- [Main voice sources: which `content/*.md` files; the owner's own lines that must stay]
- [Proof that exists, verbatim, with sources; proof that does NOT exist (never imply it)]
- [Policies the ask depends on, verbatim]
- [Imagery notes: what was supplied, what is `generate` or `placeholder`, any sensitivities]

## Cloud environment
- Repo `{{REPO}}`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup: no setup-script field is used; each run prompt runs `npm ci && npx playwright install --with-deps chromium` itself as its first step. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not import or crawl anything; everything is in `source/`.
- If a step is blocked, write `clients/{{SLUG}}/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: strategy, research, direction + motion + copy

> **Run stages 3–5 locally** (`/develop {{SLUG}}`). Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of {{SLUG}}-site. Read CLAUDE.md, WORKFLOW.md, clients/{{SLUG}}/CLOUD-BRIEF.md,
clients/{{SLUG}}/BRIEF.md and clients/{{SLUG}}/client.json first, and follow the brief's budget guards.

Run the dev-direction workflow with args { slug: "{{SLUG}}" }. If the Workflow tool is not available, run these
agents in order yourself: dev-conversion-strategist and dev-researcher (in parallel), then dev-art-director, then
dev-motion-director, then dev-copywriter, each with the task in .claude/workflows/dev-direction.js. Commit and push
to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the hero headline
options per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md`, `design/COPY.md` and `strategy/CONVERSION-PLAN.md`. Either set the status lines to `approved` (recording the decisions: hero headline per page, logo, CTA wording), or write your changes at the top and re-run the relevant agents.

## Run B — stages 6–7: build loop and launch pack

```
You are on branch `main` of {{SLUG}}-site. clients/{{SLUG}}/design/DESIGN-DIRECTION.md and COPY.md are approved.
Read CLAUDE.md, WORKFLOW.md and clients/{{SLUG}}/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B0. Setup first: `npm ci && npx playwright install --with-deps chromium`. If the Chromium step fails, try
    `npx playwright install chromium`, then continue (engine/tools/launch.js falls back to a preinstalled Chromium).
    Stop with BLOCKERS.md only if `npm ci` fails.

B1. Run the dev-loop workflow with args { slug: "{{SLUG}}", pages: [<page keys from client.json>], maxRounds: 2 }.
    If the Workflow tool is not available, run /dev-page {{SLUG}} <page> for each page in order. Commit and push
    after each page with its critic score, fact-check verdict and CRO score in the message.

B2. Launch pack:
    - npm run build -- {{SLUG}}; serve it (npx vite preview clients/{{SLUG}}/preview); run Lighthouse mobile + desktop
      on every page into clients/{{SLUG}}/audit/lighthouse/preview-*.json and summarise in audit/lighthouse/SUMMARY.md
      (explain any mobile gap honestly: client-side rendering and fonts are known causes).
    - node engine/tools/snap.js {{SLUG}} -> copy the shots to clients/{{SLUG}}/audit/after/.
    - clients/{{SLUG}}/PRESENTATION.md: client-facing, 1-2 pages, no jargon: the concept, each page's job, the
      signature moments, how the site is measured, what the owner still needs to supply.
    - clients/{{SLUG}}/IMPLEMENTATION.md: section -> platform section/template map (BRIEF A8), forms and payments
      wiring, staging and production deploy steps, effort per section, risks.
    - Finalise clients/{{SLUG}}/MEASUREMENT.md §2 from the data-track attributes in the code, and tick what applies
      in LAUNCH-CHECKLIST.md.
    Commit and push.

Finish with: the score per page per round (critic /40, CRO /20, facts), open issues, and the committed files.
```
