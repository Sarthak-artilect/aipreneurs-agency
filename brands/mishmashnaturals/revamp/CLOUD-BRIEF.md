# Mishmash Naturals — cloud brief

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/mishmashnaturals-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: [products, collections, images, product pages] | `clients/mishmashnaturals/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` (with the bag drawer, tracking and sticky bar) | `preview/`, pages in `client.json` |
| Conversion spec: verified facts, live CRO baseline, must-have elements per page | `design/CRO-SPEC.md` |
| Audit (live CRO 10.5 / 11.5 / 11), research (12 award refs), direction **approved 2026-11-21** ("Happiness Inside": brand-line H1, ₹2,499 pouch set leads the hero), motion plan, owner rules | `audit/report/`, `research/`, `design/DESIGN-DIRECTION.md`, `design/OWNER-BRIEF.md` |
| Build assets made locally from the brand's own photos (nothing generated): pouch cut-out 600/900 w with the printed name painted out, zip pull, 5 piece cut-outs (200/360 px), `nr-staged-4x3.webp`, measured `pouch-print-trace.json`, logo SVGs, stall film H.264 720p + poster, self-hosted Caprasimo + Nunito (with ₹) | `preview/public/img/cutouts/` (see its README), `preview/public/img/brand/`, `preview/public/media/`, `preview/public/fonts/` |
| Prerender plugin copied from borngood, **not wired yet** (borngood's hook adds its own fonts, a second plugin and config; there is no `src/prerender.js` here). Wire it in the foundation step so the hero `<img>` and H1 are in the HTML (LCP). | `preview/scripts/prerender-plugin.mjs` |

Pre-chosen pages (`client.json`): **Home**, collection **Safe Kids Makeup & Care** (`shop-all`: the header's "Shop All", the only menu collection that carries both lines, makeup and personal care, 42 products; its title is the brand's own positioning), product **Natural Radiance Makeup Combo** (`natural-radiance-ritual-complete-kids-face-care-combo`: most-reviewed product in the store, "4.9 (310)", first card on the home page, in 4 collections, 24 photos, in stock, ₹1,998 vs ₹3,701). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it sells:** Ayurvedic makeup and personal care made for children. Makeup: lip balms, glosses, blush, eyeshadow, sold mostly as combos, duos and trios (₹599 singles; combos ₹999–₹3,499; personalised name pouch ₹549). Personal care: face wash, shampoo, body wash, lotion, hair oil, body oil, sunscreen SPF 30 (₹299–₹699). 127 SKUs in the feed but only ~74 real products: the rest are offer copies (B1G3, B2G2, "99", "@999", "Buy 2 at ₹750"). Curate from real products only (`missing.md` hand note 1).
- **Audience:** parents (the site says "moms") of girls and boys aged 3–14 (home) / 3–12 (product pages): see hand note 4. Gift buyers too: "Perfect for: Birthdays, return favors". Raipur brand; ₹2.4 Cr pre-seed (Inflection Point Ventures, IIT Delhi Angels Network, 20 Sep 2025); founders Kanika Singh Chopda, Labdhi Chopda, Aditi Chaturvedi.
- **Voice sources:** `content/home.md` ("Why Kids Needed Their Own Care & Makeup": baby products too mild, adult too harsh, the 3–14 gap), `pages__about-us.md` (Kanika and Mishka, "The 'Mish' in Mishmash is Mishka"), `pages__5-reasons-why.md`, product pages (`products__natural-radiance-ritual-complete-kids-face-care-combo.md` and 14 other best-sellers fetched by hand), `pages__previous-events.md` (stalls at kids' exhibitions).
- **Ratings and reviews (verbatim only, per product):** card ratings such as Natural Radiance "4.9 (310)", Kids Makeup Set with Personalised Pouch "4.7 (137)", Sunshine Glow "4.9 (104)", All-in-one Beauty Kit with Pouch "4.9 (87)". Each product page also shows a lower badge count ("193 reviews" next to "310"): client to confirm which is current. Six "<child>'s mother says" quotes on home, one named review on the product page (Taruni Singh). No store-wide average, no invented quotes.
- **Claims the brand makes (quote verbatim, never strengthen):** "As Seen on Shark Tank India"; "Ayush Certified" / "Approved by Ayush Mantralaya" (FAQ's precise version: formulations AYUSH approved, facility certified by the Department of AYUSH); "Doctor Approved"; "Child Safe Formulas"; "Edible-safe ingredients", "Safe even if accidentally ingested"; "No parabens, sulphates or talc"; "Easily Washable… no makeup remover needed"; "Join 5,000+ Moms"; three named Ayurveda consultants with credentials. Do **not** use "No dyes" or "fragrance-free" (ingredients contradict it), "India's first" as a headline, or the event organiser's KSP award as Mishmash's.
- **Imagery:** pastel pedestal still-lifes (pink, lilac, mint, peach blocks) for makeup; personal-care bottles with illustrated kids on bright fruit/coconut scenes; a few photos of a real girl. Nearly every first image carries a Shark Tank badge and an "India's 1st Ayurvedic…" tag baked in, and offer SKUs carry "BUY 4 @575" art: prefer clean later frames. Children's images: use only the brand's own, never generate children, and keep them dignified (play, not glamour). Sensitivity: kids' makeup draws criticism about early beauty pressure; the brand's own frame is play, creativity and safety ("Kids Want To Play. Parents Want Safety.").
- **Offers and policies:** free gift worth ₹699 above ₹1,499; free shipping (policy: all orders; offer bar: above ₹499, client to confirm); dispatch 1–2 business days, delivery 5–7 working days; non-returnable once opened, exchange only if damaged or expired within 48 hrs. Checkout: GoKwik.

## Cloud environment
- Repo `Sarthak-artilect/mishmashnaturals-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/mishmashnaturals/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page. Never re-run a page that already passed.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp mishmashnaturals`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of mishmashnaturals-revamp. Read CLAUDE.md, WORKFLOW.md, clients/mishmashnaturals/CLOUD-BRIEF.md and
clients/mishmashnaturals/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "mishmashnaturals" }. If the Workflow tool is not available, run these
agents in order yourself: revamp-auditor and revamp-researcher (in parallel), then revamp-art-director, then
revamp-motion-director, each with the task in .claude/workflows/revamp-direction.js. Commit and push to main after each.

Do not build preview sections. Finish with: the concept in 5 lines, the 2 rejected concepts, the live site's CRO
score per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/DESIGN-DIRECTION.md`, `design/CRO-SPEC.md` and `audit/report/SUMMARY.md`. Either set the status line to `approved` (recording the decisions), or write your changes at the top and re-run the art director and motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of mishmashnaturals-revamp. clients/mishmashnaturals/design/DESIGN-DIRECTION.md is approved. Read CLAUDE.md,
WORKFLOW.md, clients/mishmashnaturals/CLOUD-BRIEF.md and clients/mishmashnaturals/design/OWNER-BRIEF.md first, and follow the
brief's budget guards. Push every commit to main (not a claude/* branch).

B0. The build assets are already made locally (preview/public/img/cutouts/README.md, img/brand/, media/, fonts/). Use them;
    do not re-cut, regenerate or upscale anything, and never generate images of children. In the foundation step, wire
    preview/scripts/prerender-plugin.mjs (copied from borngood-revamp, see that repo's vite config) so the home pouch <img>
    and the H1 are in the built HTML (LCP), and self-host the two fonts (Caprasimo has no ₹: set prices in Nunito).

B1. Run the revamp-loop workflow with args { slug: "mishmashnaturals", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page mishmashnaturals home, then collection, then product. Commit and
    push after each page with its design score, CRO score and fact-check verdict in the message. A page is done only
    at design >= 32/40, CRO >= 17/20 with every star item met, mobile parity pass and facts pass.

B2. Pitch pack:
    - npm run build -- mishmashnaturals; serve it (npx vite preview clients/mishmashnaturals/preview); run Lighthouse mobile + desktop on
      the three pages into clients/mishmashnaturals/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes). Add the
      conversion table: CRO score and the measured phone numbers, live (design/CRO-SPEC.md section 3) vs preview
      (node engine/tools/cro-probe.js mishmashnaturals).
    - node engine/tools/snap.js mishmashnaturals -> copy the shots to clients/mishmashnaturals/audit/after/.
    - clients/mishmashnaturals/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/mishmashnaturals/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the design and CRO score per page per round, fact-check verdicts, open issues, and the committed files.
```
