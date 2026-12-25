# Pique — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/pique-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Owner brief transcribed to facts | `source/brand.json` (from `brief/pique-brief.png`) |
| Reference read (manychat.com, crawler 403) | `source/content/reference-manychat-home.md`, `audit/before/` |
| Gaps + hand notes | `source/missing.md` |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pre-chosen pages (`client.json`): **Home only.** Pique is an unlaunched SaaS; the deliverable is one sales/landing page (no product app, no collection/product pages). `npm run build -- pique` builds `home` only. In Run B use `pages: ["home"]`.

## Brand notes (not a crawl: owner brief + reference read)
- **Pique** (usepique.io), creator conversion platform: Instagram comment-to-DM automation, keyword triggers, lead capture, freebie/link delivery, campaign analytics. Status **Coming soon**. Audience: creators/educators, coaches/consultants, digital product sellers, small creator-led brands. India-friendly pricing, global SaaS positioning.
- **Every Pique fact is in `source/brand.json`**, transcribed from the owner's one-pager `brief/pique-brief.png`. Nothing else is a fact.
- **Reference site manychat.com** (crawler blocked by bot protection, read once in a browser): `source/content/reference-manychat-home.md` + `audit/before/*.jpg`. Learn structure (phone-mock demo, before/after inbox, 3 steps, FAQ) only. **Never** carry over ManyChat stats, testimonials, "1M+", Meta/TikTok partner claims, channels, or copy.
- No reviews, ratings, user counts, prices or launch date exist: see `source/missing.md`. No testimonial section; a waitlist ("founding creators") replaces social proof. Prices are `[needs client input]`.
- Imagery: no photography exists. The brief's look is the brand: near-black, lime/acid-green glow, glass cards, a phone showing "Campaign Snapshot". UI is built in HTML/SVG; the dashboard numbers (1,248 / 1,103 / 312 / 189) are **sample** values and must be labelled as such. Owner may approve paid AI imagery later; pitch the cost first.
- Footer/legal, founder, pricing: `[needs client input]`.

## Cloud environment
- Repo `Sarthak-artilect/pique-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/pique/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp pique`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of pique-revamp. Read CLAUDE.md, WORKFLOW.md, clients/pique/CLOUD-BRIEF.md and
clients/pique/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "pique" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the 3 decisions the
owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of pique-revamp. clients/pique/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/pique/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "pique", pages: ["home"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page pique home. Commit and
    push after each page with its final score and fact-check verdict in the message.

B2. Pitch pack:
    - npm run build -- pique; serve it (npx vite preview clients/pique/preview); run Lighthouse mobile + desktop on
      the home page into clients/pique/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes).
    - node engine/tools/snap.js pique -> copy the shots to clients/pique/audit/after/.
    - clients/pique/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/pique/IMPLEMENTATION.md: how to ship the page (static host / Next.js / Framer), waitlist backend, analytics, effort per section.
    Commit and push.

Finish with: the score per page per round, fact-check verdicts, open issues, and the committed files.
```
