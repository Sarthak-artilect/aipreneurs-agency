# MidNight Angels by PC — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/midnightangelsbypc-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: 252 products, 175 collections (77 empty), 1,389 product images, 13 product pages, 56-link menu | `clients/midnightangelsbypc/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` (with the bag drawer, tracking and sticky bar) | `preview/`, pages in `client.json` |
| Conversion spec: verified facts, live CRO baseline, must-have elements per page | `design/CRO-SPEC.md` |

Pre-chosen pages (`client.json`): **Home**, collection **All Sleepwear (Women)** (`all-sleepwear-women`: the menu's "FOR HER", 77 products all available, ₹1,450–₹3,500, holds both the new T-shirt PJs and the classic printed sets), product **Pretty Gangsta - Tshirt PJs by PC** (`pretty-gangsta-tshirt-pjs-by-pc`: ₹1,799, the core "PJs by PC" line, most photos in the line at 12, in 11 collections, sizes S–3XL). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it sells:** printed and classic nightwear sets for women, plus men, kids, couple and family matching sets, tracksuits, co-ords and tote bags. 252 products, ₹720–₹15,000 (median ₹1,850); core women's sleepwear ₹1,450–₹3,500. Largest types: Printed Nightwear 92, Nightwear 50, Tracksuit Set 25, Couple Nightwear 17. Sizes run S–3XL (extended range; do **not** call the brand plus-size).
- **Audience evidence:** women first ("FOR HER", "SLEEPER GIRLS CLUB", "Girl Coded", "girl power" on the About page), then matching sets for families, couples, mom and baby. Slogan-print T-shirt PJs (Pretty Gangsta, Pasta Club, Aperol Spritz, Amalfi, Vitamin Sea) are the newest line.
- **Voice sources:** `content/pages__about-us.md` (founders' story, quirky and warm: "crew those uncomfy clothes"), product descriptions in `products.json` ("luxurious, loud, trend forward comfort"), menu and collection names in `navigation.json`.
- **Reviews:** a review widget exists; the chosen product shows "1 review". No star ratings in the data, `pages/happy-customers` is empty. Quote only verbatim; never invent an aggregate rating.
- **Claims quotable as the brand's own words:** EST. 2017; founded by sisters Parina Chugh and Punya Chugh; featured on Season 2 of Shark Tank India ("As Seen On SHARK TANK INDIA"); "Started with only 1500/- rupees"; "over 100K+ happy and fun customers"; "MADE IN INDIA"; "entirely handmade". Store promises: free shipping on prepaid orders, free COD shipping above ₹2,000, easy exchange/return within 15 days (exceptions in `policies__refund-policy.md`). Celebrity mentions only as the collection names state them ("SPOTTED in Bigg Boss House").
- **Imagery:** bright and colourful; sunny lifestyle scenes (coast, beach, café) for the T-shirt PJs, living-room and studio shots for older lines, flat-lays for some kids' sets. 107 products have `caimera-`/`generated_` filenames, possibly AI model photos (unverified; don't mention in any client-facing text). Use web copies in `source/assets/web/`. Full notes: `source/missing.md` → Hand notes.

## Cloud environment
- Repo `Sarthak-artilect/midnightangelsbypc-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/midnightangelsbypc/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp midnightangelsbypc`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of midnightangelsbypc-revamp. Read CLAUDE.md, WORKFLOW.md, clients/midnightangelsbypc/CLOUD-BRIEF.md and
clients/midnightangelsbypc/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "midnightangelsbypc" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the live site's CRO
score per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md`, `design/CRO-SPEC.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of midnightangelsbypc-revamp. clients/midnightangelsbypc/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/midnightangelsbypc/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "midnightangelsbypc", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page midnightangelsbypc home, then collection, then product. Commit and
    push after each page with its design score, CRO score and fact-check verdict in the message. A page is done only
    at design >= 32/40, CRO >= 17/20 with every star item met, mobile parity pass and facts pass.

B2. Pitch pack:
    - npm run build -- midnightangelsbypc; serve it (npx vite preview clients/midnightangelsbypc/preview); run Lighthouse mobile + desktop on
      the three pages into clients/midnightangelsbypc/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes). Add the
      conversion table: CRO score and the measured phone numbers, live (design/CRO-SPEC.md section 3) vs preview
      (node engine/tools/cro-probe.js midnightangelsbypc).
    - node engine/tools/snap.js midnightangelsbypc -> copy the shots to clients/midnightangelsbypc/audit/after/.
    - clients/midnightangelsbypc/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/midnightangelsbypc/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the design and CRO score per page per round, fact-check verdicts, open issues, and the committed files.
```
