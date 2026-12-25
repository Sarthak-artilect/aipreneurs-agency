# Born Good — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/borngood-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: 55 products (54 priced), 33 collections, 443 product images + 8 brand images, 94 pages (12 product pages, 20 blog articles) | `clients/borngood/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` (with the bag drawer, tracking and sticky bar) | `preview/`, pages in `client.json` |
| Conversion spec: verified facts, live CRO baseline, must-have elements per page | `design/CRO-SPEC.md` |

Pre-chosen pages (`client.json`): **Home**, collection **Clothing Care** (`clothing-care-laundry-products`: first category in the menu, 10 products, holds the flagship and the brand's founding range, laundry), product **Fragrance Liquid Laundry Detergent** (`fragrance-detergents`: most reviews on the site at 438, most photos at 23, first card under Best Sellers, 2 fragrances × 9 pack sizes). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it sells:** plant-based home cleaners (Be Better Personal Care Private Limited). Laundry (detergents, conditioner, stain and wrinkle removers, tablets), household (floor, toilet, glass, tap and shower, air freshener), kitchen (dishwash gel, kitchen cleaner), hand wash, insect repellents, concentrates, refills, 5 L cans and bundles. 54 priced products, ₹65–₹1,399; 40 of them start between ₹129 and ₹399 (median ₹199), 5 L cans ₹499–₹899. Exclude the ₹0 `gift-wrapping` item and the 11 out-of-stock products (listed in `source/missing.md`). Audience evidence in the brand's own copy: families with kids and pets, sensitive skin, people who want to cut plastic.
- **Voice sources:** `content/pages__about.md` ("OUR STORY"), `pages__caring.md` ("Beyond the Bottle"), `pages__plastic-neutral.md`, `pages__faqs.md`, `content/home.md`, the product pages `content/products__*.md`, and the blog `content/blogs__the-good-blog__*.md`. Tagline: "Have A Clean Day!". Home headings are lower-case: "toxins out, goodness in", "the good feedback", "the good blog".
- **Reviews:** Judge.me. `/pages/reviews`: "Based on 2976 reviews", 82% (2446) five-star. Review counts on home cards: fragrance detergent and fabric conditioner "438 reviews", floor cleaner 179, dishwash gel 177, toilet cleaner 167. The star average is not in `source/` (client-side widget): placeholder unless the audit captures it verbatim. Four named home testimonials may be quoted verbatim.
- **Claims that may be quoted as the brand's own words:** USDA Certified BioBased (fragrance detergent 72 %; toilet bowl and floor cleaners "89% BioBased"); tested by Bureau Veritas, "as effective - if not better - than traditional cleaners"; zero acid slurry, sulphates, phosphates, parabens, LAS and 1,4-dioxane; safe for kids and pets; plastic neutral with The Disposal Company; pledge to recycle twice the plastic sold; refills use "upto 70% less plastic"; 10 ml of concentrate washes 6–8 kg. Fragrance notes: Japanese Cypress (citrus, pepper, woody musk), Brazilian Rosewood (woody nutmeg, spiced vetiver).
- **Imagery:** every bottle is the same cream bottle with a colour-coded label on a flat pastel ground (blue laundry, pink floor and bath, yellow kitchen, lilac hand wash and toilet, red repellents): see `source/contact-sheet.jpg`. Later gallery images are infographics with text baked in ("benefits" cards); use the clean pack shots as heroes. Many first images carry an "AS SEEN ON TV" badge baked into the photo; the show is never named in page text, so do not name it. No founder or team photos, and no lifestyle photography beyond 5 home banners (`assets/web/brand/home-image-*.webp`).
- **Offers:** the live offers conflict (see `source/missing.md`). Quote only the announcement bar lines, as on the live site.
- **Live baseline:** mobile Lighthouse performance 16 (home), 25 (collection), 46 (product); 3 main-menu links return 404.

## Cloud environment
- Repo `Sarthak-artilect/borngood-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/borngood/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp borngood`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of borngood-revamp. Read CLAUDE.md, WORKFLOW.md, clients/borngood/CLOUD-BRIEF.md and
clients/borngood/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "borngood" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the live site's CRO
score per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md`, `design/CRO-SPEC.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of borngood-revamp. clients/borngood/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/borngood/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "borngood", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page borngood home, then collection, then product. Commit and
    push after each page with its design score, CRO score and fact-check verdict in the message. A page is done only
    at design >= 32/40, CRO >= 17/20 with every star item met, mobile parity pass and facts pass.

B2. Pitch pack:
    - npm run build -- borngood; serve it (npx vite preview clients/borngood/preview); run Lighthouse mobile + desktop on
      the three pages into clients/borngood/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes). Add the
      conversion table: CRO score and the measured phone numbers, live (design/CRO-SPEC.md section 3) vs preview
      (node engine/tools/cro-probe.js borngood).
    - node engine/tools/snap.js borngood -> copy the shots to clients/borngood/audit/after/.
    - clients/borngood/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/borngood/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the design and CRO score per page per round, fact-check verdicts, open issues, and the committed files.
```
