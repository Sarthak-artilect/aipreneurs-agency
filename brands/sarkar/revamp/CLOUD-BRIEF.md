# Sarkar — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/sarkar-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: [products, collections, images, product pages] | `clients/sarkar/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pre-chosen pages (`client.json`): **Home**, collection **Buy Now** (`shop-all`, the main nav entry; the 12 real products: 4 parfums, 5 duos, the Legacy Set and 2 gift sets, without the 65 pack-of-N combinations), product **Orion (100ml)** (`orion`, the most reviews on the site: 967 in its star distribution, with the lowest 1-star share, 12 %). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it sells:** SARKAR, a unisex parfum house by Bhuvan Bam. Four parfums: **Throne** (₹2,399; warm, leather, amber), **Regal** (₹1,399; oud, smoky, musk), **Noble** (₹1,399; fresh, woody, aromatic), **Orion** (₹1,499; fresh, citrus, aromatic). Duos ₹2,199–₹2,999; Legacy Set 4 × 20 ml and gift sets ₹1,799. Range ₹1,399–₹2,999, excluding the ₹0 7 ml testers and the pack-of-N combos.
- **The hinge in the data: chess.** Every bottle is a chess piece (Throne is the black king; Regal is amber, Noble burgundy, Orion blue). The duos are named in chess terms: The King's Move, The Endgame, The Upper Hand, The Absolute Shift, The Clean Slate. The site never uses this idea in its layout.
- **Voice sources:** `content/pages__know-sarkar.md` ("THE IDENTITY", signed Bhuvan Bam: "Anyone can raise their voice. Few can raise the standards. Sarkar is for the ones who set it.", "The One & Only"); `content/home.md` (taglines: THRONE "ABSOLUTE. DARK. UNRIVALLED.", ORION "INFINITE. COLD. AMBITIOUS.", NOBLE "SILENT. SHARP. DISCIPLINED.", REGAL "ANCIENT. LIQUID. EMPIRE."; "Unisex In Spirit. Absolute In Command."; "Power isn't inherited. It's built.").
- **Ratings:** star distributions with named reviewers are on each product page (`content/products__<handle>.md`). Quote verbatim only, show the real distribution, and never invent an average.
- **Quotable claims (brand's own words):** "parfum at 25% oil concentration"; wear time "up to 10" (Throne, Regal) and "up to 8" (Noble, Orion), quoted exactly as written on the page; the top, heart and base notes per product page. Noble's "Confiner" is a live-site typo: flag it, don't correct it.
- **Imagery:** studio shots of glossy chess-piece bottles on grey or white, plus group "army" shots and a gold and red gift-box set. The bottle silhouettes are strong enough to be the design system. There's no lifestyle or founder photography in `source/`. Bhuvan Bam's likeness: only from verifiable brand assets, marked "client to confirm".

## Run B notes (added 2026-10-26, after owner approval)
- Direction **approved**: "One Man. Every Piece." (`design/DESIGN-DIRECTION.md`, §4.1 hero "The One & Only"). Prices **mirror the live site** with the compare-at was-prices.
- **Bottle cut-outs already exist:** `preview/public/img/cutouts/{throne,regal,noble,orion}.webp` (alpha, 900 px tall, about 12 KB each, made with `engine/tools/cutout.js`). Derive the 480w/720w sizes from these with sharp; don't recut. `source/assets/originals/` is not in the repo.
- Persona photos: `source/assets/web/products/{piece}-3.webp`. Crop only, never alter. Every use is marked "client to confirm".
- Hard rules: no BB Ki Vines characters and no references to Taaza Khabar, Dhindora or Rafta Rafta; no invented quotes; no "formulated in France/Spain", IFRA or cruelty-free as site text.

## Cloud environment
- Repo `Sarthak-artilect/sarkar-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/sarkar/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp sarkar`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of sarkar-revamp. Read CLAUDE.md, WORKFLOW.md, clients/sarkar/CLOUD-BRIEF.md and
clients/sarkar/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "sarkar" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the 3 decisions the
owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of sarkar-revamp. clients/sarkar/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/sarkar/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "sarkar", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page sarkar home, then collection, then product. Commit and
    push after each page with its final score and fact-check verdict in the message.

B2. Pitch pack:
    - npm run build -- sarkar; serve it (npx vite preview clients/sarkar/preview); run Lighthouse mobile + desktop on
      the three pages into clients/sarkar/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes).
    - node engine/tools/snap.js sarkar -> copy the shots to clients/sarkar/audit/after/.
    - clients/sarkar/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/sarkar/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the score per page per round, fact-check verdicts, open issues, and the committed files.
```

## Run C: stage 8 fix round (owner-requested, 2026-10-27)

```
First, in the repo root, run: npm ci && (npx playwright install --with-deps chromium || true)
If the Chromium download fails, continue; engine/tools/launch.js falls back to a preinstalled Chromium.

You are on branch `main` of sarkar-revamp (Sarthak-artilect). Read CLAUDE.md, HANDOFF.md, clients/sarkar/CLOUD-BRIEF.md
and clients/sarkar/design/DESIGN-DIRECTION.md (approved, locked) first. Push every commit to `main`.
The KK benchmark screenshots are now in library/benchmarks/kk/; critics must score "Futuristic feel" against them.

Goal: every page >= 32/40, no dimension < 3, facts pass. Change one thing at a time; never swap out the approved
concept or its motion. Max 2 critic rounds per page after the fixes below.

C1. Home hero "The One & Only" (sections/hero):
    - BUG: cut-outs of earlier seats (Throne, Regal bottles) float on top of the Noble and Orion persona photos.
      Only the active seat's layers may be visible over the persona frame; landed bottles stay on their squares.
    - Desktop: the board is a thin 1x4 strip lost in empty space. Make it a real 2x2 board at desktop scale and
      compose the persona frame + board so the hand-off (photo -> bottle -> square) is visible. Fix the empty space
      below the pinned track and the scroll jumping back out of the end state.
    - Phone: keep it (it works); make all four Add to Cart buttons reachable in the finished state.
C2. Home other: show the support number from source (+91 92177 55755, verify in source/ first) instead of the
    placeholder; cut "client to confirm" tags to one per persona block + one global note; remove or redo the gift
    strip if it reads as template.
C3. Product (Orion): re-export the Orion cut-out at 480w and 720w from preview/public/img/cutouts/orion.webp
    (sharp; don't recut); make "Rank by Rank" a clear moment (not a faint shimmer) within the spec in §4; sticky
    bar only after the main ATC scrolls away; copy: "Recent written reviews" -> "Written reviews",
    "How To Use" -> "How To Apply" (match source wording).
C4. Collection (passed): bring "Make a Move" higher, and keep the price + ATC on screen at 1440x900 when its result
    card opens.
C5. Performance: self-host and preload the 2 fonts (no Google Fonts request), font-display swap with metric
    overrides, and prerender the hero H1 into the HTML if not already. Target mobile LCP <= 2.5 s.
C6. Re-run the revamp-loop critique + fact-check on home, product, collection (in that order), then refresh the
    pitch pack: Lighthouse preview-*.json, audit/after/ shots, BEFORE-AFTER.md, and the scores in PITCH.md.
    Update HANDOFF.md. Commit and push after each step with scores in the messages.

Finish with: score per page per round, fact-check verdicts, Lighthouse before -> after table, open issues, commits.
```

## Run D: collection polish (owner-requested, 2026-10-27)

```
First, in the repo root, run: npm ci && (npx playwright install --with-deps chromium || true)
If the Chromium download fails, continue; engine/tools/launch.js falls back to a preinstalled Chromium.

You are on branch `main` of sarkar-revamp (Sarthak-artilect). Read CLAUDE.md, HANDOFF.md, clients/sarkar/CLOUD-BRIEF.md
and clients/sarkar/design/DESIGN-DIRECTION.md (approved, locked) first. Push every commit to `main`.
Scope: the COLLECTION page (/collections/shop-all/) plus one product-page fix. Do not touch the home hero.

Goal: collection >= 32/40 (KK benchmark in library/benchmarks/kk/), no dimension < 3, facts pass.
Review rule (§6): show each piece's review count/distribution as the source states it; never replace it with a
"5 stars: x%" summary and never hide a 1-star share. No colour words for bottles in alt text unless in source/.

D1. "Make a Move" needs a moment of scale (KK level): when two kings make a named move, the result should feel like
    a reveal (the duo image / both bottles at scale + the move name), not a small card. Keep its price + ATC on
    screen at 1440x900 and at 390.
D2. Arrows between vertical or diagonal pairs must route around the bottles (never through them).
D3. Phone: result card above the board, as §4.3 specifies. Desktop: no empty result card during the on-load
    auto-play (render the first result before it animates, or skip the auto-play).
D4. Bigger collection H1, within the type scale in §2.
D5. Product (Orion), phone: price + Add to Cart on the first screen (390x844) without breaking the gallery moment.
D6. Critic + fact-check: collection (max 2 rounds), then a single critic + fact-check pass on product to confirm it
    still passes. Refresh audit/after/ shots and Lighthouse (3 mobile runs, median) for the changed pages, update
    BEFORE-AFTER.md, PITCH.md numbers and HANDOFF.md. Commit and push after each step with scores in the message.

Finish with: score per round, fact-check verdicts, Lighthouse, open issues, commits.
```
