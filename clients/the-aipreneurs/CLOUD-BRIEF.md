# The AiPreneurs — cloud brief

Work runs in **two sessions** on branch `main` of `Sarthak-artilect/the-aipreneurs-site`, with an owner approval between them. Stages 3–5 run locally with the owner; the build (Run B) runs at **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Brief: answers and decisions | `clients/the-aipreneurs/BRIEF.md` (status `complete`) |
| Normalised facts: brand, audience, voice, offer, proof, policies, assets | `clients/the-aipreneurs/source/` (`intake-summary.json`, `brand.json`, `content/*.md`, `products.json`, `assets/`) |
| Gaps the brief could not settle | `source/missing.md` |
| Optional import of the existing site | `clients/the-aipreneurs/import/` (if present) |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pages (`client.json`): **home only** — the owner asked for one single landing page (BRIEF G1); SEO pages are a later side track (`research/seo-aeo-geo-plan.md`). Primary action: **book** — "Book a free call", which opens the prefilled WhatsApp link wa.me/919667752043 until the calendar link exists (one setting in `client.json`). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the brief
- **What:** The AiPreneurs, a premium AI services agency (sister of The AiPreneurs School, but a separate business: the school teaches, the agency sells). Hero offer = **Free AI growth audit**: 30-min call reviewing store, ads and workflows → action plan. 5 pillars (Automate · Converse · Build · Grow · Create), prices on request. India + global; traffic Instagram/LinkedIn + Meta/Google ads, mostly phones.
- **Voice:** `source/content/voice.md`, `story.md`. Bold · technical · premium/calm; no hype, no guarantees, no numbers. Say "take manual work off your team", never "manpower reduction".
- **Proof that exists (exact):** "Rohit Khatri, Senior PM at Microsoft (Xbox)" · "Team from a ₹200 Cr+ D2C brand" (brand unnamed). Nothing else about Rohit. **No client proof yet**: work slots are sealed `[needs client input]` placeholders; no logos, reviews, ratings or counts.
- **Policies:** free 30-min call; reply time and cancellation wording are `[needs client input]`; privacy page pending (S3).
- **Imagery:** TAPS kit logos (`»» AiPreneurs` wordmark, icon), kit gradients, fonts Clash Display + Schibsted Grotesk (woff2 in `intake/brand/fonts`). Everything else is drawn in code (lanes, »» geometry). Generated stills/loops from the DD shot list are produced LOCALLY later (the cloud run has no media tools): leave labelled placeholders sized to the shot list. **Faces are never generated**: Rohit (human node + team) is a monogram ring until his real photo arrives.
- **Owner gate decisions:** concept B Three Lanes · accent marigold #FFB224 · H1 "Find out where AI fits your brand." · lane checks as in COPY C37 · "add to your plan" taps ON · human node = Rohit.

## Cloud environment
- Repo `Sarthak-artilect/the-aipreneurs-site`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup: no setup-script field is used; the Run B prompt runs `npm ci && npx playwright install --with-deps chromium` itself as step B0. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not import or crawl anything; everything is in `source/`.
- If a step is blocked, write `clients/the-aipreneurs/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: strategy, research, direction + motion + copy

> **Run stages 3–5 locally** (`/develop the-aipreneurs`). Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of the-aipreneurs-site. Push every commit to `main` (not a claude/* branch). Read CLAUDE.md, WORKFLOW.md, clients/the-aipreneurs/CLOUD-BRIEF.md,
clients/the-aipreneurs/BRIEF.md and clients/the-aipreneurs/client.json first, and follow the brief's budget guards.

Run the dev-direction workflow with args { slug: "the-aipreneurs" }. If the Workflow tool is not available, run these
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
You are on branch `main` of the-aipreneurs-site. Push every commit to `main` (not a claude/* branch). clients/the-aipreneurs/design/DESIGN-DIRECTION.md and COPY.md are approved.
Read CLAUDE.md, WORKFLOW.md and clients/the-aipreneurs/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B0. Setup first (there is no setup-script field, so run it here): `npm ci && npx playwright install --with-deps chromium`.
    If the Chromium download or --with-deps fails, run `npx playwright install chromium` without deps; if that also fails,
    continue: engine/tools/launch.js falls back to a preinstalled Chromium (PW_CHROMIUM_PATH). Only stop (BLOCKERS.md) if
    `npm ci` itself fails.

B1. Run the dev-loop workflow with args { slug: "the-aipreneurs", pages: ["home"], maxRounds: 2 }.
    If the Workflow tool is not available, run /dev-page the-aipreneurs <page> for each page in order. Commit and push
    after each page with its critic score, fact-check verdict and CRO score in the message.

B2. Launch pack:
    - npm run build -- the-aipreneurs; serve it (npx vite preview clients/the-aipreneurs/preview); run Lighthouse mobile + desktop
      on every page into clients/the-aipreneurs/audit/lighthouse/preview-*.json and summarise in audit/lighthouse/SUMMARY.md
      (explain any mobile gap honestly: client-side rendering and fonts are known causes).
    - node engine/tools/snap.js the-aipreneurs -> copy the shots to clients/the-aipreneurs/audit/after/.
    - clients/the-aipreneurs/PRESENTATION.md: client-facing, 1-2 pages, no jargon: the concept, each page's job, the
      signature moments, how the site is measured, what the owner still needs to supply.
    - clients/the-aipreneurs/IMPLEMENTATION.md: section -> platform section/template map (BRIEF A8), forms and payments
      wiring, staging and production deploy steps, effort per section, risks.
    - Finalise clients/the-aipreneurs/MEASUREMENT.md §2 from the data-track attributes in the code, and tick what applies
      in LAUNCH-CHECKLIST.md.
    Commit and push.

Finish with: the score per page per round (critic /40, CRO /20, facts), open issues, and the committed files.
```
