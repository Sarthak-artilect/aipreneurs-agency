# The AiPreneurs — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/the-aipreneurs-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| No crawl: facts carried from the Development Engine build, plus the owner's 2026-10-31 brief | `clients/the-aipreneurs/source/` |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Nine agency sites reverse engineered | `research/reverse/*/TEARDOWN.md`, `research/agency-references.md` |
| Old build screenshots and audit | `audit/before/`, `audit/report/SUMMARY.md` |
| Old build Lighthouse | `audit/lighthouse/` |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pages (`client.json`): **Home** and **Contact**. About lives on Home.

## Read before Run B
`design/DESIGN-DIRECTION.md` §0 overrides the rest of that file. All media exists in `preview/public/media/`: generate nothing. Pages are home and contact only. Build the footer matrix, the band and the preloader to their phone specs in the same pass.

## Brand notes from the crawl
- AI services agency for D2C brands, Gurugram. Free 30-minute AI growth audit is the offer; price on request (`source/content/offer.md`).
- Voice: `source/content/voice.md`. No guarantees, no ROAS numbers, always a human in the loop. Say "take manual work off your team".
- No reviews, ratings, press or client numbers exist. Never invent them (`source/content/proof.md`).
- Green Soul is never named on the site; refer to it as "a D2C brand". AiPreneurs School may be named.
- The demo build is free. Team shows only "Team from a ₹200 Cr+ D2C brand", with no names or photos. Rohit's Instagram: https://www.instagram.com/rohitkhatri.ai/. Book buttons use the WhatsApp prefill until a calendar link exists.
- Legal name for the footer and policies: THEAIPRENEURS (owner, 2026-10-31). GSTIN not supplied: leave it out.
- Rohit Khatri: "three-time founder", "Senior PM at Microsoft (Xbox)" only.
- Faces are never generated. The Monument hero and all stills are ours; never use a reference site's code, copy or assets.

## Cloud environment
- Repo `Sarthak-artilect/the-aipreneurs-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/the-aipreneurs/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp the-aipreneurs`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of the-aipreneurs-revamp. Read CLAUDE.md, WORKFLOW.md, clients/the-aipreneurs/CLOUD-BRIEF.md and
clients/the-aipreneurs/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "the-aipreneurs" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the 3 decisions the
owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and launch pack

```
You are on branch `main` of the-aipreneurs-revamp. Push all work to `main`. clients/the-aipreneurs/design/DESIGN-DIRECTION.md is approved, and its section 0 overrides everything else in that file. Read CLAUDE.md, WORKFLOW.md and clients/the-aipreneurs/CLOUD-BRIEF.md first, and follow the brief's budget guards. All media already exists in clients/the-aipreneurs/preview/public/media/: generate nothing. Pages are home and contact only.

B0. Setup. Run: npm ci && npx playwright install --with-deps chromium
    If the Chromium download is blocked, continue: engine/tools/launch.js falls back to a preinstalled Chromium. If a step stays blocked, write clients/the-aipreneurs/BLOCKERS.md with the exact error, commit, push and stop.

B1. Run the revamp-loop workflow with args { slug: "the-aipreneurs", pages: ["home", "contact"], maxRounds: 2 }. If the Workflow tool is not available, run /revamp-page the-aipreneurs home, then contact. Build every animation with its phone version in the same pass, and run node engine/tools/motion-parity.js the-aipreneurs home contact. Commit and push after each page with its final score and fact-check verdict in the message. Prerender the Read-more block and all SEO copy and schema into the HTML.

B2. Launch pack:
- npm run build -- the-aipreneurs; serve it (npx vite preview clients/the-aipreneurs/preview); run Lighthouse mobile + desktop on both pages into clients/the-aipreneurs/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against the old build in audit/before/ and audit/lighthouse/.
- node engine/tools/snap.js the-aipreneurs, then copy the shots to clients/the-aipreneurs/audit/after/.
- clients/the-aipreneurs/PITCH.md: 1-2 pages for the founders, no jargon: why the old build fell short, the concept, before/after references, the signature moments. No impact numbers.
- clients/the-aipreneurs/IMPLEMENTATION.md: deploying this static site to Cloudflare Pages, domain and redirect steps (theaipreneurs.com currently redirects to the school), robots and noindex removal at launch, calendar link swap, and what the owner still has to supply.
Commit and push.

Finish with: the score per page per round, fact-check verdict, motion-parity result, Lighthouse numbers, open issues, and the committed files.
```
