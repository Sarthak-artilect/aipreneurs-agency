# ExclusiveLane — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/exclusivelane-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: 1,444 products, 545 collections, 216 pages (12 product + 4 policy pages added with `--resume --add-pages`), 1,636 product images (full galleries for 28 products, one 1200 px image for the rest) | `clients/exclusivelane/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` (with the bag drawer, tracking and sticky bar) | `preview/`, pages in `client.json` |
| Conversion spec: verified facts, live CRO baseline, must-have elements per page | `design/CRO-SPEC.md` |
| Audit, research, direction + motion plan (stages 3–5, run locally) | `audit/report/`, `research/handcrafted-homeware-references.md`, `design/DESIGN-DIRECTION.md`, `design/concepts.json` |
| Working prototype of the "Into the Lane" scene, measured (phone 4× CPU: 1.7 % frames > 50 ms) | `design/probes/lane-probe/` (`index.html` scene code; images regenerate with `make-img.mjs`) |
| Prerender + source-trim Vite plugins (generic, proven on Only What's Needed and Born Good), **not wired yet**: wire them in `preview/vite.config.js` during the foundation step (DESIGN-DIRECTION §4 budget: page data ≤ 15 KB, LCP element in the HTML) | `preview/scripts/prerender-plugin.mjs`, `preview/scripts/trim-source-plugin.mjs` |
| Karigar photos (1080 px), names only | `source/assets/web/brand/karigar-*.webp` |

Pre-chosen pages (`client.json`): **Home**, collection **Spice Boxes** (`spice-boxes`: the only category with its own home rail, 20 products all in stock, ₹999–₹3,499, the most photos per product of any candidate (8.5), and it holds the best-seller), product **Spice Box With Spoon In Sheesham Wood** (`sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058`: first in Best-Sellers on home and in the spice-box grid, the most reviews seen on the site (67, ratings 34 × 5★ and 33 × 4★), in stock, ₹999 against MRP ₹1,749, 8 photos, full specs). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
**Read `design/OWNER-BRIEF.md` first** (owner rules, the claims table, the brand-data observations), then `source/missing.md` → Hand notes (conflict table, client questions).
- **What it sells:** handcrafted Indian homeware and decor under its own label: kitchen and dining (696 products), decor, lighting, garden, gifting, some jewellery. 1,444 products, ₹299–₹23,629, median ₹999; no ₹0 items; 554 out of stock (use in-stock items only). Buyers often buy as gifts (reviews, gifting pages). Founded 2012.
- **Voice sources:** `content/home.md` (Our Story / Vision / Mission block), `pages__about-us.md`, `pages__artisan-stories.md`, art-form collection descriptions (`collections.json`: `warli-art`, `madhubani-art`, `dhokra-art`), product descriptions (spec block + "slight color or design variation … makes the product unique"). Skip the long SEO blocks at the bottom of home and collections.
- **Ratings and reviews (verbatim only):** per-product counts as shown (EL-005-058 "67 reviews"; Twelve Blends 38; Hand Engraved Rectangular 32); store reviews page "from 1342 reviews". Review texts on product pages repeat the store page and include off-product ones: quote only texts that plainly describe the product shown.
- **Quotable brand claims:** "Handcrafted In India"; "Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living."; the vision line; "12 lakh customers" / "10+ years" only verbatim from the product "Why Choose Us" block. Artisan count and years conflict across pages (see missing.md).
- **Imagery:** warm, consistent lifestyle photography on wood; saturated hand-painted colour; karigar portraits (circle crops on home) of real, named people: use them only as the brand does (name + photo, no invented story). The home hero banner is a sale graphic with baked-in text and Diwali codes: do not reuse it.

## Cloud environment
- Repo `Sarthak-artilect/exclusivelane-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/exclusivelane/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp exclusivelane`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of exclusivelane-revamp. Read CLAUDE.md, WORKFLOW.md, clients/exclusivelane/CLOUD-BRIEF.md and
clients/exclusivelane/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "exclusivelane" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the live site's CRO
score per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
**Approved 2026-11-23: A The Lane · H1 (a) "We bring India's craft lanes to your home." · MRP (a) hidden until the client confirms it.** Recorded in the DESIGN-DIRECTION status line.

Read `design/DESIGN-DIRECTION.md`, `design/CRO-SPEC.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of exclusivelane-revamp. clients/exclusivelane/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/exclusivelane/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "exclusivelane", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page exclusivelane home, then collection, then product.
    Foundation first: wire preview/scripts/prerender-plugin.mjs and trim-source-plugin.mjs into
    preview/vite.config.js (page data is 2.09 MB today; budget <= 15 KB, LCP element in the HTML) before any page is scored. Commit and
    push after each page with its design score, CRO score and fact-check verdict in the message. A page is done only
    at design >= 32/40, CRO >= 17/20 with every star item met, mobile parity pass and facts pass.

B2. Pitch pack:
    - npm run build -- exclusivelane; serve it (npx vite preview clients/exclusivelane/preview); run Lighthouse mobile + desktop on
      the three pages into clients/exclusivelane/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes). Add the
      conversion table: CRO score and the measured phone numbers, live (design/CRO-SPEC.md section 3) vs preview
      (node engine/tools/cro-probe.js exclusivelane).
    - node engine/tools/snap.js exclusivelane -> copy the shots to clients/exclusivelane/audit/after/.
    - clients/exclusivelane/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/exclusivelane/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the design and CRO score per page per round, fact-check verdicts, open issues, and the committed files.
```
