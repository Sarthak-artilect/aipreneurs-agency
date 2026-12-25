# Session Handoff — bnbme Revamp (holiday homes, bnbmehomes.com)
> Last updated: 2026-11-30 18:50 IST · Handed off by the session lead (owner-review pass)
> Resume with: `/syncup` in this directory (or `/revamp bnbme` from Revamp-Engine)

## What this work is about
A concept preview of bnbmehomes.com (109 holiday homes: Dubai 73, Munich 32, Riyadh 3) that sells better than the live Next.js site, built with the Revamp Engine's PM-led loop and run **locally** (not on cloud credits). Three page types: the home page, the Dubai collection `/stays/dubai/` and the stay page, with 27 stay pages built from one template. It is now PM-accepted and live for Sarthak's review; the pitch pack (stage 7) and the outreach kit come after his review.

**Live site → preview, the three revamped pages:**

| Page | Live site (before) | Preview (after) |
|---|---|---|
| Home | https://bnbmehomes.com/ | https://bnbme-revamp-preview.vercel.app/ |
| Dubai homes | https://bnbmehomes.com/stays/dubai | https://bnbme-revamp-preview.vercel.app/stays/dubai/ |
| Stay page (Beachfront 1BR, Palm Jumeirah) | https://bnbmehomes.com/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb | https://bnbme-revamp-preview.vercel.app/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb/ |
| Near-date stay page (check-in 30 Nov) | https://bnbmehomes.com/properties/1-bedroom-apartment-downtown-dubai-5f300 | https://bnbme-revamp-preview.vercel.app/properties/1-bedroom-apartment-downtown-dubai-5f300/ |

## State right now

**Owner review of the deployed preview (2026-11-30, afternoon):** Sarthak asked why the colours were "blue and white" when they should be the brand's, and said the motion was minimal. He chose **colours + fonts** back to the brand and the **core four** motion pack. Done, measured and pushed the same day (`9c61c85`): warm black `#1C1917` and grey `#57534E` replace the navy pair (the navy came from one floor-plan photo, never the site); the blue `--sea` is gone; gold stays and is now the primary button (black text); Playfair Display headlines with one italic gold-ink word in the H1; Montserrat body and UI; Archivo kept only for the widening area words and six dense 14 px strips that measured not to fit (announcement, pill proof line, area list, card eyebrow, results note, chip bar; `type.css` lists them). Motion: card curtain wipe below the first screen, section rods above the heads, desktop card hover, window depth (sky word, drapes). Every saved check re-run and passing, sell-probe PASS ×3, cro-probe flags unchanged, motion parity PASS ×3, Lighthouse 97/96/97 (LCP +0.2–0.4 s from the two extra font files). Full record: `clients/bnbme/audit/pm/owner-review-2026-11-30.md`. Engine class fix pushed (`947f26a`): art director samples the live site's palette and type first, critic compares with `audit/before/`, rubric row 1.

**Redeployed on his yes (2026-11-30 ~18:45 IST):** https://bnbme-revamp-preview.vercel.app now serves the brand-look build (`9c61c85` dist; deployment `bnbme-revamp-preview-iu24dgkjq-articlect.vercel.app`, 200 on home / collection / stay, `x-robots-tag: noindex, nofollow`, 29 Nov prices). Deploy folder: the session scratchpad's `bnbme-revamp-preview` (frozen `dist` + `vercel.json`, linked with `vercel link --yes --project bnbme-revamp-preview --scope articlect`, then `vercel deploy --prod --yes --scope articlect`); recreate it from `dist` if the scratchpad was cleaned. The design critic's rescore of the new look runs after the sonnet tier resets (1 Dec 17:30 IST); the PM's acceptance stands because the plan, order and sizes did not move.

### Before the owner review

- **Done this session (29–30 Nov):**
  - Collection rescued from 28/40: the art director's simpler top (window = heading, one control row, results line), PM sign-off with conditions, one build, **critic 32.5/40** (every item ≥ 3), CRO 19.0.
  - Stage 2: CRO review (collection 19.0, near-date stay 18.5 → ★11 fixed), fact check (2 template faults fixed), one builder round, lead's verification by script, **PM acceptance of all three pages** (`audit/pm/r4-accept.md`): home 33.5 / CRO 19, collection 32.5 / 19.0, stay 36 / 19.5.
  - The stay page's own reviews block restored (`sections/stay-reviews` + `lib/reviews.js`, each home's own Airbnb reviews parsed from its page); the home's block byte-identical.
  - Prices refreshed to 29 Nov (`source/`, `stay-prices.json`); crawler now sends a generic client name (`SiteCrawler/1.0`).
  - **Preview deployed** to https://bnbme-revamp-preview.vercel.app (no-index header verified; 29 Nov prices; frozen `dist` of `b254f21`).
  - Engine `LEARNINGS.md` has the night's lessons (two entries, 2026-11-29). Project memory updated.
- **In progress / half-done:** nothing. The owner review is the next event.
- **Not started yet:** stage 7 pitch pack (local; implementation notes for Next.js on Vercel), stage 8b outreach kit, stage 9 `library/pm/categories/holiday-stays.md` and the crawler text-separator fix in the engine.

## Key decisions made (and why)
- **Owner (question dialog, 29 Nov):** "Simplify top, then patch" for the collection, Curtains Open stays (the concept was approved; only the top failed). Budget in **two stages** (build + design score; then facts/conversion/PM). Score passed → **"Ship at 32.5"**: the critic's extra moment (card edges on hover, trust rod draw) stays on file. **Consent bar stays at the foot**; accepted second-row overlaps on larger phones (412×915-class), desktop about 1087–1171 px tall, and after a date pick at 768×1024 and about 1172–1191 px tall, plus the row-1 note at 1280×720 (one tap clears it; first-row prices clear in all 850 states). **Generic crawler name**. **Deploy to Vercel** for the review.
- **PM (delegated for the redesign):** breadcrumb from 1024 px only; header 0.285 screen with `reveal`; one "Filter & sort" button below 1024 px (a second row would push the first card past 380 px); grid-b 2.9, trust 0.25, area-links 0.47; "✓ Has a refundable rate" only 6+ days before check-in, today = the visitor's date in Dubai (the source gives no cut-off time); Laya's sign-off off until bnbme confirms (guests' own quotes naming her stay); guest limits from `stay.sleeps` (Dubai 9); dates line "Dates chosen. Each price is for the nights on its card" (the data cannot confirm a price for picked dates). **Accept:** opening kept (LCP 2.6 s with or without it: the window photo paints in the first frame); home favourites plan 1.03; `7c2b8` prints "Studio" (its page's own word, conflict listed); stay reviews = Airbnb only (the crawl fuses Booking.com titles into bodies; undetectable in scripts without capitals); Riyadh card wrap and card amenity parked.
- **Process:** a builder's "fixed" is re-measured by script before it counts (false twice this round); every check script is saved in `audit/pm/r4-checks/` so the lead can verify or finish when an agent dies (network drops, the sonnet tier's weekly limit); agents that die are resumed with `SendMessage`, not relaunched.

## Files touched
- `clients/bnbme/preview/src/`: `sections/coll-header`, `filters`, `grid-a/b`, `coll-trust`, `coll-areas`, `coll-next`, `buy-block`, `stay-terms`, `things-to-know`, `highlights`, `details`, `host-help`, `reviews` (home, unchanged since `5ea8432`), **new `stay-reviews/`**; `lib/` `card.js`, `catalog.js`, `page-data.js`, `dates.js` (`startIso`, the rate rule), `limits.js`, `bag.js` (sticky Reserve foot, `drawer_rate` events), `ui.js`, `brand.js` (1,272; open questions), **new `reviews.js`**; `styles/` `collection.css`, `base.css`, `tokens.css` (`--alert`); `vite.config.js` (guest limits and crawl date defines, per-page meta descriptions); `lib/built-homes.json` (27).
- `clients/bnbme/design/`: `DESIGN-DIRECTION.md` (§4.3, §4.4, §5 Collection rewritten by the art director; status blocks), `SELL-PLAN.json/.md` (PM: plan changes 1–5, consent wording, accept notes), `CRO-SPEC.md`, `MEASUREMENT.md` (+2 events).
- `clients/bnbme/audit/pm/`: `collection-r3-review.md`, `collection-r4-signoff.md` (§12–13 owner answers), `collection-r4-build.md` (every measurement by ID), `collection-r4-critic.md`, `collection-r4-cro.md`, `collection-r4-facts.md`, `r4-accept.md`, `r4-checks/*.mjs`.
- `clients/bnbme/source/`: 29 Nov crawl (text only), `stay-prices.json`.
- `clients/bnbme/audit/`: `lighthouse/preview-*-mobile-r4*.json`, `cro-probe/`, `sell-probe/`, `motion-parity/`.
- `engine/crawl/http.js` (generic UA). Revamp-Engine: `engine/crawl/http.js`, `LEARNINGS.md`.

## Environment / setup notes
- Repo `Sarthak-artilect/bnbme-revamp`, branch `main`, clean and pushed; last commit `f64ef86` "Handoff: preview deployed to bnbme-revamp-preview.vercel.app (29 Nov prices)…" (this handoff file itself is written after it and not committed). gh account must be `Sarthak-artilect`.
- Build: `node engine/tools/preview.js build bnbme` (repo root). Checks: `clients/bnbme/audit/pm/r4-checks/*.mjs` (`lib.mjs` serves `dist` on its own port and launches Chrome through `engine/tools/launch.js`; Playwright's own Chromium isn't installed). Engine tools `sell-probe`, `cro-probe`, `motion-parity`, `snap` **rebuild `dist`**: never alongside a check sweep. Lighthouse 12.8.2 via `~/.npm/_npx/ed05d372d6adb15e/node_modules/lighthouse/cli/index.js` against `vite preview … --port 4791`.
- Deploy: copy `clients/bnbme/preview/dist` to a scratch folder named `bnbme-revamp-preview`, add `vercel.json` (`X-Robots-Tag: noindex, nofollow`, `trailingSlash: true`), `vercel deploy --prod --yes --scope articlect` (CLI logged in as sarthak-artilect; Hobby plan: no password). Never deploy from inside the repo.
- Shell: zsh; never name a variable `path`; `timeout` isn't installed; log long scripts to files. Another Claude session on this Mac runs its own headless Chrome: never `pkill`.
- The sonnet tier's weekly limit is hit until **1 Dec, 17:30 IST** (builder, critic, CRO reviewer, fact checker run on it; the PM runs on opus).
- No secrets in this repo. Vercel auth lives in the CLI's login.

## Next steps (ordered)
1. **Sarthak's review** of the three pages (links above). If it is on or after **1 Dec**: refresh prices first — `node engine/crawl/index.js https://bnbmehomes.com/ --slug bnbme --out <scratch>/source --no-images`, copy `products.json`, `collections.json`, `pages.*`, `content/` into `clients/bnbme/source/`, `node engine/tools/stay-prices.js bnbme`, compare the first 24 against `preview/src/lib/built-homes.json` (build any newcomer's page), rebuild, run `a-checks`, `facts-chk`, `facts-cards`, `ph`, `stay-reviews`, `price.mjs` at 390×844 / 768×1024 / 1440×900, `sell-probe` ×3, then redeploy the same way.
2. Record his verdicts; fix what he asks (builder tier available from 1 Dec 17:30; the lead can do small fixes with the saved scripts).
3. Stage 7 pitch pack, locally (`revamp-pitch-writer`, then `revamp-pitch-critic` against `library/pitch/RUBRIC.md`); implementation notes for Next.js on Vercel, not Shopify.
4. `/revamp-outreach bnbme` (deck, audit page, video script, email; nothing sent).
5. Stage 9: write `library/pm/categories/holiday-stays.md`; engine: crawler text separators, `cro-probe` stays actions (items 3, 19), `sell-probe`'s consent-button-as-sticky-bar misread, consent check after state changes, loop resume on PARTIAL hand-backs.

## Open questions / blockers
- **Owner:** his review verdict; whether the review happens before 1 Dec (else the price refresh above).
- **bnbme (in the plan's `openQuestions` and the footer panel):** which rate the 3-night price is for; whether the refundable rate is sold inside 5 days of check-in; whether the site may name Laya and whether she answers WhatsApp; what the price includes (cleaning, VAT, tourism fee, pet fee, hold amount); `7c2b8` studio vs one bedroom; London (promised, 0 homes); Munich (32 homes, none priced); payment marks.
- **Parked by the PM:** collection LCP 2.57–2.65 s (gate ≥ 90 Lighthouse is met); card amenity line; Riyadh card price wrap.
