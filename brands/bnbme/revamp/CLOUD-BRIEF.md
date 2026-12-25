# bnbme — cloud brief

> **Sarthak, 2026-11-28: build this brand locally** ("A and locally built"). Run B runs in a local session (`/revamp bnbme` after approval), not at claude.ai/code. The prompts below still describe the work.

Work runs in **two cloud sessions** on branch `main` of `Sarthak-artilect/bnbme-revamp`, with an owner approval between them. Launch each one from **claude.ai/code** (only those sessions use the cloud credits). Stages are defined in `WORKFLOW.md`.

## Already done locally (do not redo)

| Done | Where |
|---|---|
| Crawl: [products, collections, images, product pages] | `clients/bnbme/source/` (`crawl-summary.json`) |
| Gaps the crawl could not establish, plus hand-added notes | `source/missing.md` |
| Product contact sheet | `source/contact-sheet.jpg` |
| Live screenshots 1440 + 390 | `audit/before/` |
| Live Lighthouse, mobile + desktop | `audit/lighthouse/live-summary.md` (+ JSON) |
| Preview scaffold from `engine/starter/` (with the bag drawer, tracking and sticky bar) | `preview/`, pages in `client.json` |
| Conversion spec: verified facts, live CRO baseline, must-have elements per page | `design/CRO-SPEC.md` |
| Sell plan: category, shopper, sections of every page in selling order, gate numbers (the product manager's, checked by `pm-check.js`) | `design/SELL-PLAN.json` → `SELL-PLAN.md` |
| Live sell path, measured | `audit/sell-probe/*-live.json` + filmstrips |

Pre-chosen pages (`client.json`): **Home**, collection **Explore Dubai** (`/stays/dubai`, collection `stays-dubai`: Dubai has 73 of the 109 homes, all 64 rated homes but two, and every priced AED stay; the `ItemList` holds the first 30, so build the grid from `products.json` where `stay.city` is Dubai), product **Beachfront 1BR Apartment at Palm Jumeirah** (`/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb`: the most reviews on the site, 69 at 4.71, priced, 8 bright photos including a dusk beachfront shot and a branded floor plan). Change either only with a stated reason; then update `client.json` and move the page HTML file to match.

## Brand notes from the crawl
- **What it sells:** bookable holiday homes (stays), not shipped products. 109 homes: Dubai 73, Munich area 32, Riyadh 3, one with no city. Rows in `products.json` carry `stay` (bedrooms, bathrooms, sleeps, pets, amenities, area, city, geo) and a nightly `price_min` in `currency` (AED; Riyadh SAR). Prices are the live rate on 2026-11-28 and move with dates: show them as "from" or with the date, never as fixed. 51 homes have no price (all of Munich, 17 in Dubai); never invent one. Dubai nightly AED 177–4,515, median 476.
- **Two audiences:** guests (book a stay) and owners (list a home: `/list-your-property`, owner portal). Corporate stays appear on the blog. `client.json` has currency AED, locale en-AE; format Riyadh prices with the row's own `currency`.
- **Voice sources:** `content/home.md`, `content/about.md`, `content/list-your-property.md`, `content/faq.md`, `content/cancellation-policy.md`, the blog. Plain, warm, hotelier: "Hoteliers, not landlords", "A person on WhatsApp, any hour", "Best price booked direct, no platform fee", "Cleaned to a hotel standard".
- **Ratings (verbatim only):** "4.8 from 1,270 guest reviews"; "4.8 out of 5 across 1,270 reviews on Airbnb and Booking.com" (the 64 rated homes' review counts sum to 1,270). Per-home `rating` / `review_count` in `products.json`; card badges ("Guest favourite", "Recently booked", "Last guest rated this five stars") in `collections.json` → `cards`.
- **Claims the brand makes:** DTCM licensed, every home registered; founded in Dubai in 2018 (B N B Holiday Homes Rental LLC); self check-in; exact address sent once the booking is paid; free cancellation until five days before check-in on the refundable rate (check `content/cancellation-policy.md` before quoting).
- **Conflicts to keep visible:** London is promised in the title, hero and footer but has 0 homes; the home calls it "Three cities" while naming four. Which cities to sell is a client question (`missing.md`).
- **Imagery:** 864 photos (8 per home), professional, bright, sunny, white interiors, views of the Palm, the Marina and Burj Khalifa; some carry a small "bnbme" watermark and the chosen home has a branded floor plan. Bright is right here (see Sarthak's "premium means bright"). Munich homes have a different interior look (green velvet, murals).
- **Not Shopify:** the live site is Next.js on Vercel with its own booking flow; replace SHOPIFY-IMPLEMENTATION.md with an implementation note for their stack.

## Cloud environment
- Repo `Sarthak-artilect/bnbme-revamp`, branch **`main`**. Cloud sessions may commit to a `claude/*` branch; tell the run to push to `main`, or fast-forward it locally afterwards.
- Setup script: `npm ci && npx playwright install --with-deps chromium`. If the Chromium download is blocked, the screenshot tools fall back to a preinstalled Chromium (`engine/tools/launch.js`, override with `PW_CHROMIUM_PATH`); the run can continue.
- Do not crawl the live site again; everything is in `source/`.
- If a step is blocked, write `clients/bnbme/BLOCKERS.md` with the exact error, commit, push, and stop.

## Budget guards (both runs)
- At most 2 fix rounds per page, plus one correction round from the product manager. Never re-run a page that already passed.
- Agents run on the models in `engine/models.json` (profile `balanced` unless changed): do not override them in a run.
- No re-crawl, no new npm dependencies, no image or video generation unless the approved direction asks for it.
- Commit and push after every numbered task.

---

## Run A — stages 3–5: audit, research, direction + motion plan

> **Recommended: run stages 3–5 locally** (`/revamp bnbme`), as on KK. Cloud sessions often can't fetch live sites, and research then falls back to search snippets. Use this prompt only if the cloud session can reach the web.

```
You are on branch `main` of bnbme-revamp. Read CLAUDE.md, WORKFLOW.md, clients/bnbme/CLOUD-BRIEF.md and
clients/bnbme/client.json first, and follow the brief's budget guards.

Run the revamp-direction workflow with args { slug: "bnbme" }. If the Workflow tool is not available, run these
agents in order yourself, each with the task in .claude/workflows/revamp-direction.js: revamp-pm (mode brief), the team
it names (revamp-auditor and revamp-researcher, in parallel), revamp-pm (mode plan, until pm-check passes),
revamp-art-director, revamp-motion-director, revamp-pm (mode signoff). Commit and push to main after each.

Do not build preview sections. Finish with: the category and store type, the sell plan's first phone screen and
section order per page, the concept in 5 lines, the 2 rejected concepts, the live site's CRO score and sell-path
numbers per page, the 3 decisions the owner must make, and the committed files with hashes.
```

## Owner gate
Read `design/SELL-PLAN.md` first (who lands, what they meet and in which order), then `design/DESIGN-DIRECTION.md`, `design/CRO-SPEC.md` and `audit/report/SUMMARY.md`. Either set the status to `approved` in `SELL-PLAN.json` and on the direction's status line (recording the decisions), or write your changes at the top and re-run the product manager (plan), the art director and the motion director.

## Run B — stages 6–7: build loop and pitch pack

```
You are on branch `main` of bnbme-revamp. clients/bnbme/design/SELL-PLAN.json and DESIGN-DIRECTION.md are approved. Read CLAUDE.md,
WORKFLOW.md and clients/bnbme/CLOUD-BRIEF.md first, and follow the brief's budget guards.

B1. Run the revamp-loop workflow with args { slug: "bnbme", pages: ["home", "collection", "product"], maxRounds: 2 }.
    If the Workflow tool is not available, run /revamp-page bnbme home, then collection, then product. Commit and
    push after each page with its design score, CRO score, sell-probe result and fact-check verdict in the message. A
    page is done only at design >= 32/40, CRO >= 17/20 with every star item met, sell probe with no failed check,
    mobile parity pass, facts pass, and the product manager's acceptance (revamp-pm, mode accept).

B2. Pitch pack:
    - npm run build -- bnbme; serve it (npx vite preview clients/bnbme/preview); run Lighthouse mobile + desktop on
      the three pages into clients/bnbme/audit/lighthouse/preview-*.json; write audit/report/BEFORE-AFTER.md against
      live-summary.md (explain any mobile gap honestly: client-side rendering and fonts are known causes). Add the
      conversion table: CRO score and the measured phone numbers, live (design/CRO-SPEC.md section 3) vs preview
      (node engine/tools/cro-probe.js bnbme), and the sell-path table: first product, 4th product, products in the
      first 3 screens, longest stretch with nothing to buy, pinned scroll and page length (a guide), live
      (audit/sell-probe/*-live.json) vs preview (node engine/tools/sell-probe.js bnbme).
    - node engine/tools/snap.js bnbme -> copy the shots to clients/bnbme/audit/after/.
    - clients/bnbme/PITCH.md: founder-facing, 1-2 pages, no jargon: what holds the current site back, the concept,
      before/after references, the signature moments, expected impact.
    - clients/bnbme/SHOPIFY-IMPLEMENTATION.md: section -> OS 2.0 section/block map, theme settings, minimal apps,
      effort per section, risks.
    Commit and push.

Finish with: the design and CRO score per page per round, the sell-probe result and the product manager's verdict per
page, fact-check verdicts, open issues, and the committed files.
```
