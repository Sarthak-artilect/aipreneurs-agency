# Rohit Khatri — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/rohitkhatri-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| No brand site to crawl. Facts hand-carried + TAPS site crawl; reference crawl + ref-capture of nesilnoble.com | `source/FACTS.md`, `source/web/`, `reference/nesilnoble/` |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pre-chosen pages (`client.json`): **Home** (story scroll), **Worlds** (`worlds`, the four ventures), **Open Workshop** (`open-workshop`, free resources). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **Not a store, a personal world.** rohitkhatri.ai is a new personal site (no live site to crawl). Brief: `source/BRIEF.md`; reference to beat (study only, never copy): nesilnoble.com, captured in `reference/nesilnoble/`.
- Audience: creators, builders, founders, brand partners, people curious about AI (`source/brand/audience-profile.md`). English, polished, anti-hype (`source/brand/tone-of-voice.md`, `channel-brief.md`).
- Verified claims only from `source/FACTS.md` ✅ rows (Senior PM at Microsoft, TEDx speaker, UNESCO awardee, three-time founder, teaches TAPS live). 📄 rows need Rohit's confirmation; ❓ rows are never shown.
- No reviews, ratings or testimonials exist in source. TAPS manifesto forbids fake testimonials and hype; keep that stance.
- Imagery: real photos in `source/assets/owner/` are identity references for the illustrated character only. Character is original; never reuse the reference's character, palette or scenes.
- Pages: Home (the story scroll), `/collections/worlds/` = the four worlds (School, Agency, Content, Dharma Code), `/products/open-workshop/` = free resources. Chosen because the brief's goals 2 and 4 each need a destination beyond the home story.

## Cloud environment
- Repo `Sarthak-artilect/rohitkhatri-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/rohitkhatri/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp rohitkhatri`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of rohitkhatri-revamp. Read CLAUDE.md, WORKFLOW.md, clients/rohitkhatri/CLOUD-BRIEF.md and
clients/rohitkhatri/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "rohitkhatri" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the 3 decisions the
owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of rohitkhatri-revamp. clients/rohitkhatri/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/rohitkhatri/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "rohitkhatri", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page rohitkhatri home, then collection, then product. Commit and
    push after each page with its final score and fact-check verdict in the message.

B2. Pitch pack:
    - npm run build -- rohitkhatri; serve it (npx vite preview clients/rohitkhatri/preview); run Lighthouse mobile + desktop on
      the three pages into clients/rohitkhatri/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes).
    - node engine/tools/snap.js rohitkhatri -> copy the shots to clients/rohitkhatri/audit/after/.
    - clients/rohitkhatri/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/rohitkhatri/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the score per page per round, fact-check verdicts, open issues, and the committed files.
```
