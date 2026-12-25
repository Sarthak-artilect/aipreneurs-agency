# Underneat — cloud brief

Website revamp for Underneat. Work runs in **two cloud sessions** on branch `main` of this repo, with an owner approval between them.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: 66 products (63 real, see missing.md), 55 collections, 953 product images, 12 product pages, policies, 20 blog articles | `source/` (see `crawl-summary.json`) |
| Gaps the crawl could not establish | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live-site screenshots, 1440 + 390 | `audit/before/` |
| Live-site Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |
| Direction + rubric templates, to fill | `design/` |

Pre-chosen pages (`client.json`): **Home**, collection **Shapewear for Women** (`shapewear`, 23 products), product **Strapless Butt Lifting Bodysuit** (`strapless-butt-lifting-bodysuit`: 41 photos, 4 colours, 6 sizes, the live site's most-reviewed piece). Change either only with a stated reason; if you do, update `client.json` and move the page HTML file to match.

## Brand notes from the crawl

- Shopify store, lingerie, shapewear and intimates for Indian women. Prices ₹499–₹3,475 (the ₹0 items are free gifts and a membership; exclude them).
- The home page copy (`source/content/home.md`) is the main voice source: comfort in Indian heat and humidity, fit tested on Indian body proportions, sizing XS to plus size, "Shop by Solution Area" (Bust, Tummy, Waist, Hip), the Airflow+ line, "Loved by 1 Million+ Happy Customers", "Same-day dispatch", "Certified quality", "24/7 Support".
- A founder or curator name appears only as the collection "Kusha’s Top Picks". Anything about her beyond that is `[needs client input]`.
- **Ratings exist on the live site** (Nector reviews app, e.g. "4.7 (2708)" in `content/home.md`). They may be shown only verbatim, with the count, from `source/`. Never invent or round a rating, and never write testimonial text that is not in `source/`.
- Brand claims (1M+ customers, same-day dispatch, certified quality) may be quoted verbatim as the brand's own words. Do not restate them as independent facts or add new ones.
- Imagery: use the brand's own on-body and product photos only. No AI-generated bodies or stock images. Crop with care: the critic will fail any crop that cuts faces awkwardly or reads as exploitative.
- The live site throws JS errors on every page (see `live-summary.md`). This is an audit point.

## Cloud environment

- Repo `Sarthak-artilect/underneat-revamp`, branch **`main`**.
- Setup: `npm ci && npx playwright install --with-deps chromium`.
- Network needed: the npm registry, the Playwright browser download, and Google Fonts. The cloud session must not crawl underneat.in again; everything is already in `source/`.
- If a step is blocked (network, missing tool), write `clients/underneat/BLOCKERS.md` with the exact error, commit, push, and stop. Do not try workarounds.

## Budget guards (both runs)

- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image generation.
- Commit and push after every numbered task, so a stopped session loses nothing.

---

## Run A — audit, research, direction (paste this as the session prompt)

```
You are on branch `main` of underneat-revamp. Read, in this order: README.md, clients/underneat/CLOUD-BRIEF.md,
clients/underneat/client.json, engine/templates/DESIGN-DIRECTION.md and engine/templates/RESEARCH.md (formats),
then clients/underneat/source/ (crawl-summary.json,
missing.md, products.json, collections.json, navigation.json, content/*.md, contact-sheet.jpg),
clients/underneat/audit/before/*.png and clients/underneat/audit/lighthouse/live-summary.md.

Do these tasks in order. Commit and push after each one.

A1. Site audit -> clients/underneat/audit/report/: home.md, collection.md, product.md, and SUMMARY.md.
    Each page file covers purpose, content and voice, visual design, UX and conversion (navigation, CTAs, trust
    signals, the path to cart, mobile), technical SEO (from source/pages.json: titles, meta, H1s, alt-text gaps,
    structured data) and performance (from the Lighthouse JSON), with every issue tagged Critical/High/Medium/Low
    and a concrete fix. SUMMARY.md: a founder-facing summary of 10 lines at most, the top 10 fixes rated for impact
    and effort, what to keep, and a benchmark against 3 strong lingerie / shapewear D2C sites (Indian and
    international).

A2. Research -> research/lingerie-shapewear-references.md, in the format of engine/templates/RESEARCH.md:
    10-13 forward-looking sites in intimates, shapewear and premium activewear, at least 2 price peers near
    ₹499-₹2,499, every award or feature claim checked, and patterns rated for phone fit. Then set
    "research": "research/lingerie-shapewear-references.md" in clients/underneat/client.json.

A3. Direction -> fill clients/underneat/design/DESIGN-DIRECTION.md (all 7 parts of the template) and
    clients/underneat/design/RUBRIC.md (rows 1-2). Find the concept in Underneat's own data: its catalogue,
    imagery and voice, not a generic lingerie look. Give 2-3 rejected concepts. Tokens must map onto the starter's
    variable names. The section tables in part 5 must name the source file for every piece of content.
    Leave the status line as "draft".

Do not build any preview sections in this run. Finish with: the concept in 5 lines, the 3 decisions the owner
must make, and the list of committed files.
```

## Owner gate

Read `design/DESIGN-DIRECTION.md` (and the audit `SUMMARY.md`). Either change the status line to `approved`, or write your changes at the top and run Run A's task A3 again.

## Run B — build loop and pitch pack (paste after approval)

```
You are on branch `main` of underneat-revamp. clients/underneat/design/DESIGN-DIRECTION.md is approved. Read
README.md and clients/underneat/CLOUD-BRIEF.md first, and follow its budget guards.

B1. Run the revamp-loop workflow with args { slug: "underneat", pages: ["home", "collection", "product"],
    maxRounds: 2 }. If the Workflow tool is not available in this session, run /revamp-page underneat home,
    then collection, then product, in that order. Commit and push after each page with its final score and
    fact-check verdict in the message.

B2. Pitch pack:
    - npm run build -- underneat, serve the build (npx vite preview clients/underneat/preview), run Lighthouse
      mobile + desktop on the three preview pages into clients/underneat/audit/lighthouse/preview-*.json, and
      write clients/underneat/audit/report/BEFORE-AFTER.md against live-summary.md.
    - node engine/tools/snap.js underneat for fresh screenshots.
    - clients/underneat/PITCH.md: founder-facing, 1-2 pages, no jargon. What holds the current site back, the
      concept, before/after screenshot references, the signature moments, the expected business impact.
    - clients/underneat/SHOPIFY-IMPLEMENTATION.md: each preview section mapped to an Online Store 2.0 section or
      block, theme settings to expose, minimal apps (keep the existing reviews app), effort per section, risks.
    Commit and push.

Finish with: the score per page per round, fact-check verdicts, open issues, and the list of committed files.
```
