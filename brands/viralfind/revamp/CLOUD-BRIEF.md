# Viralfind — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/viralfind-site`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: [products, collections, images, product pages] | `clients/viralfind/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` (with the bag drawer, tracking and sticky bar) | `preview/`, pages in `client.json` |
| Conversion spec: verified facts, live CRO baseline, must-have elements per page | `design/CRO-SPEC.md` |
| Sell plan: category, shopper, sections of every page in selling order, gate numbers (the product manager's, checked by `pm-check.js`) | `design/SELL-PLAN.json` → `SELL-PLAN.md` |
| Live sell path, measured | `audit/sell-probe/*-live.json` + filmstrips |

Pre-chosen pages (`client.json`): **Home**, collection **[name]** (`[handle]`, why), product **[name]** (`[handle]`, why). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- [What the brand sells, category, price range (exclude ₹0 items), audience evidence]
- [Main voice sources: which content/*.md files]
- [Ratings or reviews visible on the live site: quote only verbatim from source/]
- [Brand claims that may be quoted as the brand's own words]
- [Imagery notes and any sensitivities]

## Cloud environment
- Repo `Sarthak-artilect/viralfind-site`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/viralfind/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page, plus one correction round from the product manager. Never re-run a page that already passed.
- Agents run on the models in `engine/models.json` (profile `balanced` unless changed): do not override them in a run.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp viralfind`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of viralfind-revamp. Read CLAUDE.md, WORKFLOW.md, clients/viralfind/CLOUD-BRIEF.md and
clients/viralfind/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "viralfind" }. If the Workflow tool is not available, run these
agents in order yourself, each with the task in .claude/workflows/revamp-direction.js: revamp-pm (mode brief), the team
it names (revamp-auditor and revamp-researcher, in parallel), revamp-pm (mode plan, until pm-check passes),
revamp-art-director, revamp-motion-director, revamp-pm (mode signoff). Commit and push to main after each.

Do not build preview sections. Finish with: the category and store type, the sell plan's first phone screen and
section order per page, the concept in 5 lines, the 2 rejected concepts, the live site's CRO score and sell-path
numbers per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/SELL-PLAN.md` first (who lands, what they meet and in which order), then `design/DESIGN-DIRECTION.md`, `design/CRO-SPEC.md` and `audit/report/SUMMARY.md`. Either set the status to `approved` in `SELL-PLAN.json` and on the direction's status line (recording the decisions), or write your changes at the top and re-run the product manager (plan), the art director and the motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of viralfind-revamp. clients/viralfind/design/SELL-PLAN.json and DESIGN-DIRECTION.md are approved. Read CLAUDE.md,
WORKFLOW.md and clients/viralfind/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "viralfind", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page viralfind home, then collection, then product. Commit and
    push after each page with its design score, CRO score, sell-probe result and fact-check verdict in the message. A
    page is done only at design >= 32/40, CRO >= 17/20 with every star item met, sell probe with no failed check,
    mobile parity pass, facts pass, and the product manager's acceptance (revamp-pm, mode accept).

B2. Pitch pack:
    - npm run build -- viralfind; serve it (npx vite preview clients/viralfind/preview); run Lighthouse mobile + desktop on
      the three pages into clients/viralfind/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes). Add the
      conversion table: CRO score and the measured phone numbers, live (design/CRO-SPEC.md section 3) vs preview
      (node engine/tools/cro-probe.js viralfind), and the sell-path table: first product, 4th product, products in the
      first 3 screens, longest stretch with nothing to buy, pinned scroll and page length (a guide), live
      (audit/sell-probe/*-live.json) vs preview (node engine/tools/sell-probe.js viralfind).
    - node engine/tools/snap.js viralfind -> copy the shots to clients/viralfind/audit/after/.
    - clients/viralfind/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/viralfind/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the design and CRO score per page per round, the sell-probe result and the product manager's verdict per
page, fact-check verdicts, open issues, and the committed files.
```
