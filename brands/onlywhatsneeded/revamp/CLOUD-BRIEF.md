# Only What's Needed — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/onlywhatsneeded-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: 7 products (Next.js page data), 2 product grids, 80 product images, 27 home media incl. the factory video, 23 pages | `clients/onlywhatsneeded/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pre-chosen pages (`client.json`): **Home**, collection **Shop All** (`shop-all`, live `/shop/all`: the only full catalogue page, 14 cards including combos and 2 kg packs), product **24g Whey Protein Concentrate, 1 kg, Cocoa** (`whey-protein-2`, live `/product/whey-protein-2`: the PDP that the nav and home grid link to; ★4.5 with 1,396 reviews, the brand's largest review pool; 12 images; the full 7-test results widget). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it is:** protein powders by Food Pharmer (founder Revant Himatsingka, `content/pages__our-story.md`): whey concentrate (cocoa, unflavoured), whey isolate, plant, and yeast protein (new launch, hero banner), plus a metal shaker. ₹699 (shaker) to ₹3,899 (1 kg whey); powders run ₹1,799–₹3,899. No ₹0 items. Legal entity: Food Pharmer Thinkerss Pvt. Ltd.
- **The idea the brand already owns:** "Food meets democracy." Products are co-created by public vote ("84% of you voted for the name", "255,036 people voted"), the label sits front-of-pack and larger than the FSSAI minimum, and "Every batch tested. Every result public" (7 tests: protein accuracy, amino acid profile, heavy metals, melamine spiking, microbial contamination, aflatoxins, pesticide residues).
- **Voice sources:** `content/home.md`, `pages__our-story.md` (OWN Rules), `pages__testing-proof.md`, `pages__manufacturing-details.md`, `blog.md` (founder journal), `engage__*.md` (myth or fact, whey tracker). The tone is direct, plain-spoken and anti-marketing, written in a monospace "lab report" style.
- **Ratings shown on the live site** (quote verbatim, `products.json`): Whey Concentrate Cocoa ★4.5 · 1,396 reviews; Isolate ★4.6 · 50; Plant ★4.1 · 76; Unflavoured ★4.5 · 94; Shaker ★3.0 · 31; **Yeast: no rating yet**. Units sold labels ("99K units sold") are the site's own. No review text was captured.
- **Claims to quote as the brand's own:** the 7 tests, "NABL" labs, and the partner facility's WHO GMP, US FDA registration and 21 CFR Part 11 (these belong to the **partner facility**; keep that attribution).
- **Imagery:** the packs are the brand. Pastel flat-bottom pouches (blue = whey concentrate, lavender = plant, peach = isolate/yeast, grey = unflavoured), each printed with the full nutrition label and a "7 Critical Lab Tests PASSED" stamp. Founder photos, a lab and factory video, and test-report screenshots. Gallery images are often infographics with text baked in, so prefer the clean pack shots and use `engine/tools/cutout.js` for cut-outs.
- **Sensitivities:** ignore the platform template leftovers (hair gummies, alopecia, ashwagandha tags; see `missing.md`). Nutrition panels exist only as images. Health claims stay exactly as worded.
- **Platform: not Shopify.** The store runs on a Next.js commerce platform (Mosaic Wellness) built from widgets (`MEDIA_SLIDER`, `TEST_RESULTS`, `PRODUCT_CARD_GRID`…; outline in `pages.json` → `sections`). In Run B, write `IMPLEMENTATION.md` (section → platform widget map, plus any custom components) **instead of** `SHOPIFY-IMPLEMENTATION.md`.

## Cloud environment
- Repo `Sarthak-artilect/onlywhatsneeded-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/onlywhatsneeded/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp onlywhatsneeded`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of onlywhatsneeded-revamp. Read CLAUDE.md, WORKFLOW.md, clients/onlywhatsneeded/CLOUD-BRIEF.md and
clients/onlywhatsneeded/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "onlywhatsneeded" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the 3 decisions the
owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of onlywhatsneeded-revamp. clients/onlywhatsneeded/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/onlywhatsneeded/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "onlywhatsneeded", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page onlywhatsneeded home, then collection, then product. Commit and
    push after each page with its final score and fact-check verdict in the message.

B2. Pitch pack:
    - npm run build -- onlywhatsneeded; serve it (npx vite preview clients/onlywhatsneeded/preview); run Lighthouse mobile + desktop on
      the three pages into clients/onlywhatsneeded/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes).
    - node engine/tools/snap.js onlywhatsneeded -> copy the shots to clients/onlywhatsneeded/audit/after/.
    - clients/onlywhatsneeded/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/onlywhatsneeded/IMPLEMENTATION.md (the store is NOT Shopify; see brand notes): section -> existing platform widget
      or new custom component, effort per section, risks.
    Commit and push.

Finish with: the score per page per round, fact-check verdicts, open issues, and the committed files.
```
