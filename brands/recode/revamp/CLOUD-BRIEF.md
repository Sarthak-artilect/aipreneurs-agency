# Recode Studios — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/recode-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: [products, collections, images, product pages] | `clients/recode/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` | `preview/`, pages in `client.json` |

Pre-chosen pages (`client.json`): **Home**, collection **[name]** (`[handle]`, why), product **[name]** (`[handle]`, why). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it sells:** Indian colour cosmetics + some skin/body care. 322 products (296 Recode Studios own label, ₹69–₹5,355, median ₹449; 26 Aflairza Professional, ₹225–₹2,429, median ₹1,079). No ₹0 items. 38 sold out (the Lip Smacker lipstick is one — don't feature it). Listed company: header carries Investors / Offer Documents / Annual Report (Recode Studios Limited). 14 mall kiosks (Pacific Mall, Omaxe Mall; Delhi NCR, Dehradun) in `content/pages__kiosk-locations.md`.
- **Chosen pages:** collection `best-lipsticks` (Recode Lipsticks, 23 own-label products: the brand's core colour story). Product `recode-velvet-vibes-lip-crayon-1-5-g` (₹299, 36 photos, 15 shades all in stock; the Lip Smacker had more photos but is sold out).
- **Voice sources:** `content/pages__about-us.md` ("Affordable Luxury", "Recode your glam game", "We are proudly Indian", partners in Germany, Taiwan, Thailand), `content/home.md` (section headings, "Why shop with Recode"), product descriptions in `products.json`.
- **Naming is the brand's own personality (raw material for the concept, not a decision):** shade names are weekdays (Velvet Vibes 09 Sunday → 15 Saturday), Gen-Z lines (Red Flag Energy, Pink Era Activated, Berry Byte), song titles (Lip Smacker: Shape of You, Poker Face, Faded), Indian historic places for foundations (Baghnagar, Indraprastha, Madras, Sindhu), shimmers (Pixel Party, Glitter Glitch). Product lines: Ace of Base, Snap Ready, We Stole Da Show, Lash Decode, Set & Forget.
- **Ratings/reviews:** the live site shows star ratings and review counts from a reviews app (e.g. Clay Matte Liquid Lipsticks 2 ML x10: 368 reviews; Perfect Grip Primer: 353) but they are NOT in `source/`. Use `[needs client input: rating]` placeholders; never write star values.
- **Claims usable as their own words:** "Affordable Luxury"; "a decade of experience in designing, producing, and managing cosmetic products globally"; partnerships with manufacturers in Germany, Taiwan and Thailand; "Made in Germany" appears in 12 product titles/descriptions (only on those products). Free shipping + ₹35 off prepaid orders above ₹999 (header bar, may change: confirm).
- **Imagery:** strong colour-swatch product shots on white (lipsticks, shimmers, liners), many shade swatch grids, few lifestyle/model shots (home banners 1366×480 are pink-washed promos with text baked in: don't reuse text-in-image banners). Logo `assets/web/brand/logo-1.webp` (red wordmark).
- **Sensitivities:** age-verifier popup and a fraud-call warning on the live site; investor pages exist (don't make financial claims). Aflairza is a separate pro brand inside the store: keep it visually distinct, not merged into Recode's look.

## Cloud environment
- Repo `Sarthak-artilect/recode-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/recode/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp recode`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of recode-revamp. Read CLAUDE.md, WORKFLOW.md, clients/recode/CLOUD-BRIEF.md and
clients/recode/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "recode" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the 3 decisions the
owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of recode-revamp. clients/recode/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/recode/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "recode", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page recode home, then collection, then product. Commit and
    push after each page with its final score and fact-check verdict in the message.

B2. Pitch pack:
    - npm run build -- recode; serve it (npx vite preview clients/recode/preview); run Lighthouse mobile + desktop on
      the three pages into clients/recode/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes).
    - node engine/tools/snap.js recode -> copy the shots to clients/recode/audit/after/.
    - clients/recode/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/recode/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the score per page per round, fact-check verdicts, open issues, and the committed files.
```
