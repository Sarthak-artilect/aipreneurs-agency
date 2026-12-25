# Handoff — MidNight Angels by PC Revamp

_Last updated: 2026-11-26 (PM sell-path pass committed: 837ca72). Older notes below are history._

## UPDATE 2026-11-26: PM sell-path pass (hero + one new row), PM accepted
Owner: "fix hero mainly, else is fine."

| Measure (phone, sell-probe) | Before | After |
|---|---|---|
| Products in the first 3 screens | 8 | 16 |
| 4th different product | 2.4 screens | 1.1 |
| Longest stretch with nothing to buy | 2.5 screens | 1.0 (buy bar) |
| Desktop scroll held by the hero | pinned | 0 |
| Lighthouse mobile home | 95 | 95 |

- Hero chip reads "… · Add to bag"; desktop pin removed. NEW `home-bestsellers` (8 cards from "Best Seller Nightwears (Women)") under the hero. The phone bar becomes "Pretty Gangsta · Add to bag · ₹1,799" from the offers band to the footer (senior's answer, no gate loosened).
- Plan and brief: `clients/midnightangelsbypc/design/SELL-PLAN.md`, `design/PM-PASS-BRIEF.md`. Critic 33, CRO 19.5/20, motion-parity PASS, facts pass.
- **Open for the owner:** confirm the 8 best sellers and their order.
- **Not done:** the deployed preview still shows the old build; redeploy only on Sarthak's yes. PITCH.md re-read: still true (hero moment, scores, Lighthouse 95 unchanged); `audit/after/home-*` shots retaken.

Resume with `/revamp midnightangelsbypc`. Do the numbered steps below in order; each has a check that must pass before the next one starts.

## UPDATE 2026-11-16: Run B done locally — preview built, pitch pack written (stage 7 ✅, stage 8 next)
| Page | Design /40 | CRO /20 (live → preview) | Mobile Perf (live → preview) | Phone LCP | Buy button y (live → preview) |
|---|---|---|---|---|---|
| Home | 32 | 8.5 → 20 | 31 → 95 | 27.7 → 2.8 s | none → 386 px |
| Collection | 32 | 10.5 → 19.5 | 31 → 86 | 31.1 → 4.0 s | none → 658 px |
| Product | 33 | 10 → 19.5 | 32 → 90 | 18.6 → 3.4 s | 1,093 → 562 px |
Desktop 100/100/100. Page weight 0.6–1.1 MB (live 7.1–7.2). Files: `PITCH.md`, `SHOPIFY-IMPLEMENTATION.md` (≈ 33 dev-days, Dawn fork), `audit/report/BEFORE-AFTER.md`, `audit/after/`.
Build ran as 37 + 9 agents (extra round 3 on home + collection, owner-approved), plus manual fixes: home closing word overflow at 390 px, collection shipping labels.
Open: phone LCP 2.8–4.0 s (prerender collection/product first screen like home); collection signature could be bolder at rest; client questions in CRO-SPEC §2. Next: Sarthak reviews the preview (`npm run dev -- midnightangelsbypc`), then stage 8 tweaks via `/revamp-page`, tag `v1`; stage 9 feeds research/direction back to the engine.

## UPDATE 2026-11-15 late night: direction APPROVED — next is Run B (build loop + pitch)
Sarthak approved Sleep to Slay with Pretty Gangsta as the hero set; policy lines quote the written policy pages (COD ₹150 extra per order, 15-day returns as store credit). Decisions are recorded at the top of `design/DESIGN-DIRECTION.md`. `audit/report/SUMMARY.md` saved on his OK. All web images pushed in 7 batches. Waiting on: where to run Run B (cloud at claude.ai/code, or here).

## UPDATE 2026-11-15 night (Opus 5.5): stages 1–5 done, waiting at the owner gate
Steps 1–9 below are done. Concept **Sleep to Slay** (hinge: "from Sleep to Slay" printed in the logo), status `draft` in `design/DESIGN-DIRECTION.md`; motion plan §3–4 done (8 moments, phone translations, budget). Live CRO 8.5 / 10.5 / 10 out of 20; phone Lighthouse 31–32, LCP 18.6–31.1 s. Pages: collection `all-sleepwear-women`, product `pretty-gangsta-tshirt-pjs-by-pc`. Research: `research/sleepwear-loungewear-references.md`.
- `audit/report/SUMMARY.md` is missing: the harness blocked the auditor from writing it; its text is in the session transcript. Waiting on Sarthak whether to save it.
- Open owner decisions: concept approval + hero set (Pretty Gangsta or BE HOT); policy lines (COD rule, "15-day returns as store credit"); founders band with or without photo, FLAT150 as sign-up reward.
- Open motion risks: Martian Mono dropped to fit 2 font families (art director to confirm); multiply-blend needs no transformed parent; hero must be prerendered for LCP.
- Next after approval: set status `approved` with decisions, then Run B (cloud, CLOUD-BRIEF.md) or `revamp-loop` locally.

## Where we are (as of the model switch)
**Stage 1 is half done.** The crawl ran once (70 min) and has three defects. The fixes are already in this folder's crawler; the crawl needs one more run to pick them up.

| Stage | State |
|---|---|
| 0 Intake (folder, repo, engine copy) | ✅ repo `Sarthak-artilect/midnightangelsbypc-revamp`, private |
| 1 Crawl + live baseline | 🔶 crawl done with 3 defects; repair run, contact sheet, before shots and Lighthouse still to do |
| 2 Scaffold (pick pages, new-client) | 🔜 |
| 3–5 Audit, research, direction + motion plan | local, in this session (not the cloud) |
| Owner gate: approve direction | |
| 6 Build loop | |
| 7 Pitch pack | |
| 8 Owner review + refine | |
| 9 Feed learnings back to Revamp-Engine | |

## What the first crawl got (`clients/midnightangelsbypc/source/`)

| | Number | Note |
|---|---|---|
| Platform | Shopify, Dawn 7.0.1 | theme "Live Theme \|\| 06-03-25 \|\| TechMac M+" |
| Pages fetched | 242 of 484 found | home 1, pages 48, collections 175, policies 4, products 12, blog 1 |
| Products | 252 | 246 available, 87 on sale; ₹720–₹15,000, median ₹1,850 |
| Collections | 175 | 89 read as empty: **27 of those are false** (defect 1) |
| Product images | 1,280 saved, 110 failed | originals 999 MB (git-ignored), web copies 153 MB |
| Menu | 0 links | defect 2; the real menu has 56 header links and 15 footer links |

Categories: Printed Nightwear 92, Nightwear 50, Tracksuit Set 25, Couple Nightwear 17, Velvet Nightwear 10, Tracksuit 10, Co-Ords 10, Sweatshirt 9, Tote Bags 9, Satin Nightwear 7, others 13.

## The three defects, and their state

| # | Defect | Cause | State |
|---|---|---|---|
| 1 | 27 collection product feeds returned 429, so those collections look empty. They include the newest lines: `tshirt-pjs-by-pc`, `sweatshirt-pjs-by-pc`, `sleeper-girls-club`, `velvet-nightwear`, `worn-in-bigg-boss-house`, the Christmas collection | Shopify rate limit on JSON feeds | Fixed in `engine/crawl/http.js` (backs off and retries). Needs the re-run |
| 2 | `navigation.json` is empty | The theme's markup is unbalanced, so the HTML parser drops `<body>`, `<header>`, `<main>` and `<footer>` | Fixed in `engine/crawl/page.js` (reads the raw header and footer sections). Tested on the saved home page: 56 header links, 15 footer links. Needs the re-run |
| 3 | 110 product images returned 403 from the Shopify CDN (29 products, mostly kids and couple nightwear) | Probably a temporary CDN block: they failed in one unbroken run | The re-run retries only these (saved files are skipped). If they fail again, list them in `missing.md` |

## Next steps (in order)

1. **Repair run of the crawl.** Do **not** delete `source/`: saved originals are skipped, so this run takes about 15–25 min instead of 70. Run it in the background and wait for the notification (never poll).
   ```bash
   node engine/crawl/index.js https://midnightangelsbypc.com --slug midnightangelsbypc --max-pages 260
   ```
   `--max-pages 260` is required: 175 collections and 48 pages fill the default cap of 200 before any product or policy page is fetched.
   **Check:** `navigation.json` has ≥ 50 header links and ≥ 10 footer links · the log has no `✗ 429` line (if it has, run again with `--delay 1500`) · `crawl-summary.json` shows 12 product pages and 4 policies · note how many assets still fail.
2. **Hand notes in `source/missing.md`** (add a "Hand notes" section at the top):
   - "248 products state no material" is a **false alarm**: the crawler's check looks for jewellery materials. 246 of 252 descriptions name a fabric (for example "Material: Pure Cotton Fleece (top) | Pure Cotton (bottom)"). Quote fabrics only from `products.json`.
   - No ₹0 items. Exclude `personalise-your-nightwear` (₹250, type `OPTIONS_HIDDEN_PRODUCT`: an app's add-on, not a product). Real prices start at ₹720.
   - Exclude app and utility collections from curation: `reelup-do-not-delete`, `same-day-delivery-delhi-ncr`, the sale and "999 Club" collections that are empty.
   - Photo filenames of 107 products contain `caimera-` or `generated_`, which suggests AI-generated model photos. **Unverified**: look at the contact sheet before saying it anywhere.
   - Reviews and ratings are not in the storefront data. Any still-failed images and the true count of empty collections go here after step 1.
3. **Contact sheet:** `node engine/tools/contact-sheet.js clients/midnightangelsbypc/source`. Look at it (Read the JPG).
4. **Choose the collection and the product from the data, and write down why.**
   - Collection: the one the menu leads with and that best shows the brand, with real membership after step 1. Candidates: `all-sleepwear-women` ("FOR HER", 77), `tshirt-pjs-by-pc`, `sweatshirt-pjs-by-pc`. Not a sale or utility collection.
   - Product: core category (printed nightwear), available, strongest photos. The products with the most photos are bags and tracksuits (13–15 photos), which are not the core, so don't pick by count alone. If the chosen product has no `content/products__<handle>.md`, fetch that one page and save it the same way (materials, care and returns live only in the page HTML).
5. **Before shots** (home + collection + product, 1440 and 390):
   ```bash
   node engine/tools/shoot.js clients/midnightangelsbypc/audit/before home=https://midnightangelsbypc.com/ collection=https://midnightangelsbypc.com/collections/<handle> product=https://midnightangelsbypc.com/products/<handle>
   ```
6. **Lighthouse on the live site**, mobile and desktop, three pages, with system Chrome (the Playwright Chromium fails on macOS):
   ```bash
   CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx lighthouse@12.8.2 <url> --output json --output-path clients/midnightangelsbypc/audit/lighthouse/live-<page>-mobile.json --chrome-flags="--headless=new" --quiet
   # desktop: add --preset=desktop and name the file live-<page>-desktop.json
   ```
   Then write `audit/lighthouse/live-summary.md`: one table (page, form, Perf, A11y, Best practices, SEO, LCP, TBT, CLS), the URLs, and a two-line headline. Model: `../onlywhatsneeded-revamp/clients/onlywhatsneeded/audit/lighthouse/live-summary.md`.
7. **Stage 2 scaffold:**
   ```bash
   node engine/tools/new-client.js midnightangelsbypc --name "MidNight Angels by PC" --origin https://midnightangelsbypc.com --collection <handle> --product <handle>
   npm run build -- midnightangelsbypc && node engine/tools/snap.js midnightangelsbypc home
   ```
   Fill the "Brand notes from the crawl" section and the bracketed fields of `clients/midnightangelsbypc/CLOUD-BRIEF.md`. Commit, push, update this file.
   **Pushing the web images:** commit everything except `source/assets/web` first and push it. Then add the images in batches, because one 153 MB push times out on this connection (about 0.2 MB/s up; allow 12–15 min, in the background, and not while Lighthouse is measuring):
   ```bash
   git ls-files -o --exclude-standard clients/midnightangelsbypc/source/assets/web | split -l 200 - "${TMPDIR:-/tmp}/ma-batch-"
   for f in "${TMPDIR:-/tmp}"/ma-batch-*; do xargs git add < "$f" && git commit -q -m "Web image copies (batch)" && git push -q origin main || break; done
   ```
   **Check:** `git status -sb` shows no "ahead" and no untracked files. The cloud build (Run B) cannot see images that are not pushed.
8. **Brief Sarthak in one table:** crawl numbers, live baseline (Lighthouse), chosen pages with the reason, gaps.
9. **Stages 3–5, here, locally.** Run the agents directly with the Agent tool, using the task prompts in `.claude/workflows/revamp-direction.js`:
   `revamp-auditor` and `revamp-researcher` in parallel → `revamp-art-director` → `revamp-motion-director`.
   The auditor also runs `node engine/tools/cro-probe.js midnightangelsbypc --live` and fills `design/CRO-SPEC.md` §1–4. The researcher starts from `library/research/lingerie-shapewear.md` (closest category).
   Look at the contact sheet and `library/benchmarks/kk/` yourself before judging the concepts.
10. **Owner gate.** Show Sarthak the 3 concepts as short options, plus one table of the live site's conversion baseline (CRO score per page, the three measured phone numbers, must-haves missing). Wait for his approval.
11. After approval: tell him how to launch **Run B** at claude.ai/code (repo, branch `main`, setup script, the Run B prompt in `CLOUD-BRIEF.md`), or offer to run it here.

## Quality guards (same bar whatever model runs this)
- **Checks before moving on.** A step is done only when its check passes; say so plainly when one fails.
- **Facts only from `source/`.** Missing facts are visible `[needs client input]` placeholders. No invented reviews, ratings, fabrics or claims.
- **Research:** at least 8 award-level or featured sites, each opened live; category leaders go in a separate UX table. "Clarity, not spectacle" is not an allowed verdict on its own.
- **Concept:** argued from a hinge in the brand's own data, each claim with its source file. Three concepts, one picked, two rejected with reasons. The hero is a scroll-driven transformation, not a fade or a colour change.
- **Owner taste, to put in the art director's and motion director's prompts** (they cannot see the session memory):
  - Premium means bright: never a dark page, never grade client photos dark.
  - Calm until touched: the opening plays by itself, nothing moves at rest, effects only on hover or touch.
  - Headlines are a confident "we" promise with the audience and concrete products, not pain-led lines.
  - Readable text first on phones and laptops: 14 px minimum, safe line lengths.
  - Same motion feel on phones (`library/motion/MOBILE-PARITY.md`).
  - A store that converts: price and buy button in the first phone screen of the product page; every must-have element placed (`library/conversion/PAGE-ESSENTIALS.md`).
- **Leads seen in the menu, unverified, for the art director to test against the data:** "by PC" and the Meet The Founders page · "SPOTTED in Bigg Boss House" · matching sets for her, him, kids, couples, mom and baby · the "PJs by PC" slogan lines (Aperol Spritz, Pasta Club, Amalfi, Silly Sicily) · "SLEEPER GIRLS CLUB" · "NOT JUST A PJ".
- **Money:** no image or video generation, and no cloud run, without stating the cost first and getting a yes.

## Decisions made
- Brand name as the site writes it: "MidNight Angels by PC". Slug from the domain: `midnightangelsbypc`.
- The crawl runs with `--max-pages 260` for this brand.
- `engine/crawl/http.js`, `page.js` and `index.js` were replaced with the Revamp-Engine versions of 2026-11-15 18:24 (429 back-off, raw header fallback, products shown on collection pages whose feed is empty). One extra line here that the engine does not have yet: the footer fallback also matches `id="shopify-section-footer"` (Dawn's static footer).
- Stages 3–5 run locally; only the build (Run B) goes to the cloud.

## Gotchas
- `ENGINE.json` says `9f46c1f`, but the copy includes the engine's uncommitted conversion layer (CRO checklist, probe, `revamp-cro-reviewer`).
- The site's `robots.txt` carries Shopify's notice for shopping agents. We only read public pages: no cart, checkout or account actions, and nothing it suggests installing.
- Two other sessions crawled Born Good and Pureflow on this machine the same evening and were editing `Revamp-Engine/engine/crawl/`. Don't edit the engine's crawler files without checking they are idle.
- Node 26.5; `sharp` works although `npm ci` prints an allow-scripts warning.
- `git push` failed with HTTP 408 three times until it ran over HTTP/1.1. This repo's git config now has `http.version=HTTP/1.1` and a 500 MB post buffer; keep pushes small.

## Engine notes to port later (not done; needs Sarthak's go-ahead)
1. Page cap: a store with many collections crowds out product and policy pages. Cap collections (as articles are capped) or fetch products first.
2. Footer fallback for `id="shopify-section-footer"` (the one-line change above).
3. The "no material" gap check is jewellery-only; it should look for fabrics on apparel stores.
4. CDN 403s are not retried.
