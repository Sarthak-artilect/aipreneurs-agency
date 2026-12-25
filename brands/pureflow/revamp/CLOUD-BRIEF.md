# PureFlow — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/pureflow-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: 9 products (all 9 product pages fetched), 6 collections, 85 product images, 11 brand images, 44 pages incl. 12 articles and 5 policies | `clients/pureflow/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` (with the bag drawer, tracking and sticky bar) | `preview/`, pages in `client.json` |
| Conversion spec: verified facts, live CRO baseline, must-have elements per page | `design/CRO-SPEC.md` |

Pre-chosen pages (`client.json`): **Home**, collection **the full catalogue** (`frontpage`: all 9 products in the store's own order, and the page the live "View all" opens; the other collections are giveaway pages or hold 2–4 products; its live title is "Home page", which the preview renames), product **PureFlow Pro Nasal Strips** (`pureflow-nasal-strips`: the Shark Tank product, 20 images, 8 variants (Black / Transparent × 4 pack sizes), 5012 reviews on the live page, first in every collection). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it sells:** breathing and sleep aids. Core: nasal strips (Pro, classic, Junior) and mouth tape, ₹699–₹3,299 by pack size (10 / 20 / 30 / 90). Newer "Deep Sleep" range: sleep mask ₹699, pillow ₹2,499–₹3,799, Purple Grid pillow ₹6,499–₹11,499, body lotion ₹549 (sold out), Shark Sleep Bundle ₹1,699. No ₹0 items. Shopify, free Refresh theme. Audience evidence in the copy and photos: snorers and poor sleepers, gym and Hyrox athletes, parents (Junior strips).
- **Voice sources:** `content/home.md`, `content/products__pureflow-nasal-strips.md`, `content/products__pureflow-mouth-tape.md`, `content/pages__faq.md` ("Is this safe?"), `content/pages__5-reasons-why-pureflowtape.md`, `content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md`. Pack lines: "Perform | Breathe | Recover", "Breathe pure | Live pure", "Every breath counts". Tone: sporty, direct, second person ("Time to crush it!").
- **Reviews on the live site (verbatim counts only):** Pro strips "5012 reviews", classic strips "4412 reviews", mouth tape "1204 reviews", pillow "1187 reviews", Junior "940 reviews", mask "490 reviews", lotion "368 reviews", Purple Grid "248 reviews". **No average star rating was captured**: leave the rating value as `[needs client input]`. Three named doctors and one wellness expert are quoted on home and product pages: quote verbatim.
- **Claims that may be quoted as the brand's own words:** "As Seen on Shark Tank India" (Season 5), "Asia's only Pro nasal strips", "CDSCO Approved", "12+ Hour Hold", "Sweat-Resistant", "Hypoallergenic", "9,000+ bought last month" (Pro strips). Their own internal test of 36 adults gives +38.5% peak nasal inspiratory flow, +28.4% minimum nasal cross-sectional area, −27.8% nasal resistance, 97.2% attached after 8 hours: always with its stated limits (internal, not a clinical trial). **Do not use "47% more oxygen"**: it conflicts with that test (see `source/missing.md`). "Rs. 31 per Day" holds only for the 90-pack with the 15% subscription, so never quote it alone.
- **Imagery:** black or frosted pouches on a flat cyan ground (#00D1FF family) with a black-and-cyan wordmark; Hyrox gym photos of athletes wearing the strip; one exploded-layer render of the strip ("Next Gen Nasal Tech"); a ninja mascot on the Junior pack. Many gallery images are infographics with baked-in text: use them as content, not as clean photos. **Sensitivities:** this is a registered medical device and the site names conditions (sleep apnea, nasal polyps): add no health promise beyond the brand's words, and keep the age and safety cautions visible (strips not under 5 years; mouth tape not below 10 years). The sharks' photo and the Hyrox logo belong to third parties: client to confirm use. No founder photos or story exist in `source/`.

## Cloud environment
- Repo `Sarthak-artilect/pureflow-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/pureflow/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- **Read `clients/pureflow/design/OWNER-BRIEF.md` first, in every run and every agent.** It holds the owner's standing rules (bright, calm until touched, readable, no paid media) and the claims that may not appear. The cloud has no other copy of them.
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp pureflow`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of pureflow-revamp. Read CLAUDE.md, WORKFLOW.md, clients/pureflow/CLOUD-BRIEF.md and
clients/pureflow/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "pureflow" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the live site's CRO
score per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md`, `design/CRO-SPEC.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of pureflow-revamp. clients/pureflow/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/pureflow/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B0. Read clients/pureflow/design/OWNER-BRIEF.md and pass it to every builder, critic and CRO reviewer: a page that breaks an
    owner rule is not done, whatever it scores.

B1. Run the revamp-loop workflow with args { slug: "pureflow", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page pureflow home, then collection, then product. Commit and
    push after each page with its design score, CRO score and fact-check verdict in the message. A page is done only
    at design >= 32/40, CRO >= 17/20 with every star item met, mobile parity pass and facts pass.

B2. Pitch pack:
    - npm run build -- pureflow; serve it (npx vite preview clients/pureflow/preview); run Lighthouse mobile + desktop on
      the three pages into clients/pureflow/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes). Add the
      conversion table: CRO score and the measured phone numbers, live (design/CRO-SPEC.md section 3) vs preview
      (node engine/tools/cro-probe.js pureflow).
    - node engine/tools/snap.js pureflow -> copy the shots to clients/pureflow/audit/after/.
    - clients/pureflow/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/pureflow/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the design and CRO score per page per round, fact-check verdicts, open issues, and the committed files.
```
