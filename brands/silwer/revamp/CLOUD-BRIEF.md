# Silwer — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/silwer-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: 5 products (all 5 product pages fetched; one refetched after a 503), 5 collections (2 empty "coming soon"), 68 product images, 11 brand images, 48 pages incl. 20 journal articles, policies, Body Science, Our Story, FAQ, evidence library | `clients/silwer/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` (with the bag drawer, tracking and sticky bar) | `preview/`, pages in `client.json` |
| Conversion spec: verified facts, live CRO baseline, must-have elements per page | `design/CRO-SPEC.md` |

Pre-chosen pages (`client.json`): **Home**, collection **the full catalogue** (`all`: the page the header's only shop link, "Collections", opens; all 5 products; the series collections hold 2–3 products each and two are empty; it is Shopify's built-in `/collections/all`, so read its products from `all-shoes` in `collections.json`, which holds the same 5), product **Silwer Active — Ink Blue** (`silwer-active-ink-blue`: tied for most photos (14), 5.0 · 6 reviews on the live page, every size 6–11 in stock with the deepest stock, the strongest colour on the contact sheet; Ease Castle Grey has more reviews (4.7 · 11) but sizes 6, 10 and 11 are sold out). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it sells:** men's walking shoes "for the Seasoned" (40+), built around how feet change with age. Two live series: **Active** (lace-up walking and jogging shoe with elastic "set once, step in" lacing; Ice Blue, Ink Blue, Lime White; ₹5,499, MRP ₹5,999) and **Ease** (open-top, hook-and-loop strap, hands-free entry; Castle Grey, Kohl Black; ₹4,299). Sizes UK/India 6–11. **Everyday** and **Arrive** (formal) are announced "Launching Soon" with 0 products, and a women's collection is "dropping soon": none may be shown as buyable. No ₹0 items. Shopify, custom Tailwind theme ("Silwer Theme - PDP, PLP"), launched July 2026 (Our Story). Audience in the copy and photos: Indian men in their 40s–60s, plus their children buying for a parent (several reviews: "bought these for my husband", "ordered it for my father. He is 68").
- **Voice sources:** `content/home.md`, `content/pages__bodyscience.md` (five shifts + four more, each with a cited stat and a "Silwer Response"), `content/pages__our-story.md` ("A brand for a generation the world forgot to design for", 18 months and 8 versions, the timeline), `content/products__silwer-active-ink-blue.md`, `content/products__silwer-ease-castle-grey.md`, `content/pages__faq.md`. Lines the brand owns: "For the Seasoned.", "Our feet evolve with time. So should our footwear.", "Feet evolve. So should the shoe that carries them.", "Every mile deserves better feet.", "The Silwer Lining", "Make functional look fantastic.", "Join the walk." Tone: calm, respectful, quietly scientific; never "elderly" in the brand's own copy (the journal SEO titles do say "seniors").
- **Reviews on the live site (verbatim only):** Active Ink Blue 5.0 · 6 reviews; Ice Blue 5.0 · 6; Lime White 5.0 · 5; Ease Castle Grey 4.7 · 11; Kohl Black 5.0 · 1 (Judge.me). Castle Grey's list has duplicates: quote each at most once. The 11 named home testimonials include prototype testers: label them as tester feedback where they say so. No store-wide average rating exists: `[needs client input]`. Three experts are quoted on home (Dr. Rahul Tiwari, Apurva Kulkarni, Dr. Swaroop Patel): verbatim only.
- **Claims that may be quoted as the brand's own words:** the seven features ("The Silwer Lining": spacious toe box, firm heel counter, low heel drop, premium cushioning, step-and-go / zero bending, breathable uppers, targeted arch support); the per-product specs (weight, 25 mm stack, drop, contact area, toe and heel spring); the Body Science statistics with the sources the brand names; the comparison table (Silwer vs Orthopedic vs Branded Sports: the brand's own table, keep its wording); "18 months and 8 versions"; free standard delivery (5–7 working days), Express ₹199 (3–4 days), 10-day returns or exchange with free reverse pickup, 90-day limited warranty, COD (₹199 charge), made in India. **Do not use:** any relief or cure promise for a condition (the FAQ says the brand makes no claims about specific conditions); "India's first" or "500 million" as a headline without client confirmation; live "X left" stock counts as urgency; one brand-wide heel-drop number (4 / 5 / 5–6 mm conflict). All conflicts: `source/missing.md` → Hand notes.
- **Imagery:** studio packshots on flat sage-mint (Active) and saturated orange (Ease) grounds, 13–14 per product incl. detail and on-foot shots; four lifestyle banners of a grey-haired man (turquoise wall, balcony with newspaper, badminton lunge, café) with a white fade on the left built for text; line-icon tiles (breathability, insole, outsole, arch) on warm grey. Live palette: cream `#fbfaf6`, ink `#13110f`, warm grey `#ece7dd`, lime `#BED442` (review stars and accents). **Sensitivities:** respectful ageing (no frailty imagery, no hospital look; the brand's whole point is "make functional look fantastic"); whether the lifestyle models are real customers is unknown, so never present them as customers; expert and founder photos need client confirmation.

## Cloud environment
- Repo `Sarthak-artilect/silwer-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/silwer/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- **Read `clients/silwer/design/OWNER-BRIEF.md` first, in every run and every agent.** It holds the owner's standing rules (bright, calm until touched, readable for 40+, no paid media, confident "we" lines) and the claims that may not appear. The cloud has no other copy of them.
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp silwer`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of silwer-revamp. Read CLAUDE.md, WORKFLOW.md, clients/silwer/CLOUD-BRIEF.md and
clients/silwer/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "silwer" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the live site's CRO
score per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md`, `design/CRO-SPEC.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of silwer-revamp. clients/silwer/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md and clients/silwer/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "silwer", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page silwer home, then collection, then product. Commit and
    push after each page with its design score, CRO score and fact-check verdict in the message. A page is done only
    at design >= 32/40, CRO >= 17/20 with every star item met, mobile parity pass and facts pass.

B2. Pitch pack:
    - npm run build -- silwer; serve it (npx vite preview clients/silwer/preview); run Lighthouse mobile + desktop on
      the three pages into clients/silwer/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes). Add the
      conversion table: CRO score and the measured phone numbers, live (design/CRO-SPEC.md section 3) vs preview
      (node engine/tools/cro-probe.js silwer).
    - node engine/tools/snap.js silwer -> copy the shots to clients/silwer/audit/after/.
    - clients/silwer/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/silwer/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the design and CRO score per page per round, fact-check verdicts, open issues, and the committed files.
```
