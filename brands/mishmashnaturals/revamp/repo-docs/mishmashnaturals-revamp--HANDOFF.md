# Session Handoff — Mishmash Naturals Revamp
> Last updated: 2026-11-23 13:54 local · Handed off by /handoff
> Resume with: `/syncup` in this directory (or `/revamp mishmashnaturals` from Revamp-Engine)

## What this work is about
This is a concept redesign of mishmashnaturals.com (kids' Ayurvedic makeup and care, seen on Shark Tank India) for Sarthak's website-revamp business. The goal is a working, animated preview that sells on a phone, plus a pitch to the founders (Kanika Singh Chopda and team).

The approved concept is **"Happiness Inside"**. It is built from the brand's own data:
- the kangaroo-and-joey logo;
- the "Your Kid's Name" personalised pouch, captioned in the brand's photo "Keep your little one's happiness inside".

The scroll opens the pouch, its rainbow rises and the five makeup pieces climb out. A typed name prints on the pouch and follows the visitor into the bag.

## State right now
- **Done this session (2026-11-22 → 23):** Sarthak answered "run it here", so all of **Run B (stages 6–7) ran locally**, not in the cloud.

  | Step | Result | Commit |
  |---|---|---|
  | Foundation | prerender + hydrate, self-hosted Caprasimo + Nunito (with ₹), tokens, `brand.js`, curation (42 − 6 offer SKUs − 5 sold out = **31**), name store, store shell, card, motion helpers, `calm-check.mjs` | `5fcd9d0` |
  | Home | design 32 → 35 → **36/40**, CRO 18 → 19.5 → **19.5/20**, facts pass, motion parity pass, Lighthouse mobile 99 | `3148d2b` … `e289c66` |
  | Collection (`shop-all`) | design 30 → **33/40**, CRO **19.5/20**, facts pass, Lighthouse 98 | `bc3f473` … `da60cea` |
  | Product (Natural Radiance) + 30 generic product pages from one template | design 31 → **33/40**, CRO **20/20**, facts pass, Lighthouse 99; 0 unbuilt links across 33 pages | `40609f6` … `7985867` |
  | Pitch pack (stage 7) | Lighthouse live → preview mobile 39/36/20 → **99/98/99**; CRO 10.5/11.5/11 → **19.5/19.5/20**; `PITCH.md`, `SHOPIFY-IMPLEMENTATION.md`, `audit/report/BEFORE-AFTER.md`, `audit/after/` (+ 13 moment frames) | `780a32b` |
  | Two build fixes found in the pitch pass | desktop ladder plays to the end when reached by link or `#ladder`; footer summary is a 44 px target | `780a32b` |

  - Review page for Sarthak, private: https://claude.ai/artifact/GagaQxzriTHxu6c7eqMzN6. It shows the scores, live vs new first phone screens and the signature moments. The earlier concept gate page is https://claude.ai/artifact/WK4MMwqig8T5rYoEi5RHuV.
  - Memory file `mishmashnaturals-revamp.md` and its `MEMORY.md` line are updated.
- **In progress / half-done:** **stage 8, owner review.** Sarthak picked option 1, "Review, then pitch". A local preview server was started for him on the LAN (`http://192.168.0.66:4500/`) and dies with the session. He has not given any feedback yet. Nothing is half-written in the code, and the tree was clean before this handoff.
- **Not started yet:**
  - acting on Sarthak's review;
  - a private deploy for the founders;
  - stage 9 (feeding learnings and helpers back into Revamp-Engine);
  - sending the pitch.

## Key decisions made (and why)
**Owner gate (2026-11-21)**
- Concept A "Happiness Inside".
- H1 = the brand's own line "Kids Want To Play. Parents Want Safety.", with the "we" line as the sub-line.
- **The pouch set (₹2,499) leads; Natural Radiance (₹1,998) is second.** Sarthak overrode both recommendations, so keep his choices.

**Build loop**
- **Ran locally, not in the cloud** (his choice). It was driven page by page with agents: builder → critic ∥ fact-checker ∥ CRO reviewer, at most 2 fix rounds per page, then a short close-out pass for the LOW items. Silwer was built the same way.

**Facts**
- Facts are tightened beyond the direction. The source and the brand's own photos often disagree, and we never invent or strengthen claims.
  - **Frame −18 is not an AYUSH certificate.** It is a Chem Master organic/GMP declaration. It is dropped from every gallery, the AYUSH wording stays as text, and the client is asked for the real certificate.
  - **Product galleries hold back frames** with ingredient call-outs that contradict the page, "100% natural", UV or pigmentation claims, or "developed with experts". The reasons are in `preview/src/lib/gallery.js`. Natural Radiance shows 5 photos and four singles show 1.
  - **Returns wording:** the product pages' own "Non-returnable unless damaged on delivery · exchange if damaged or expired, reported within 48 hrs". The brief's "once opened" wording implied an unopened kit could be returned, which the shipping policy denies.
  - **Dispatch** is "Usually dispatched in 1–2 business days", because the policy says "usually".
  - **% off rounds down**, as the store does.
  - **Buy 1 Get 1** is scoped to "the 13 products listed on the offer page". The source offer covers no kits.
  - **Dated reviews** (Mansi Shah, Neha Kapoor) are dropped because they are not in source. The reviews blocks use the six verbatim home "mother says" quotes, captioned "as shown on our home page".
  - **"Rosy Cheeks Blush" is kept**, because each kit's own "Combo Includes" line says it.

**Cards and design**
- **Kit cards are composites of the brand's own cut-out pieces** (`scripts/cards.mjs`), not the brand's staged photos. The staged photos carry Shark Tank badges, tiny ingredient labels and green "What's included" slides that broke the pastel grid. A new beetroot balm cut-out was made from the brand's own photo, and the fact-checker confirmed it is the Complete Beauty Kit's "Cute Lips Beetroot Lip Balm".
- **Lip balm blocks are sky blue.** The pink/lilac pair was ΔE 7.8 apart, so "two glosses vs two balms" couldn't be read.
- **"Shop the set with their name" opens the name sheet** rather than adding directly. The bag line then carries the name. The child's name never enters `dataLayer`.

**Known gaps accepted**
- **Home is 14.6 phone screens against the 13 target.** The hero runway takes 2.6 screens, and further cuts would remove spec'd content.
- **Speed numbers are local runs without the live site's apps** (about 2.5 MB of third-party code per live page). `PITCH.md` says so honestly and promises no sales figures.

**Sarthak's preferences this session**
- Visual, short answers with option choices.
- Facts only from the brand.
- No paid media; none was used, and no images of children were generated.

## Files touched
All paths are under `clients/mishmashnaturals/`.

- **`preview/`**
  - `vite.config.js`, `src/prerender.js`, `src/main.js`, `src/lib/sections.js`, `scripts/trim-source-plugin.mjs`: prerender + hydrate.
  - `src/styles/*`: tokens, type, components, base.
  - `src/lib/*`:
    - data: `brand`, `data`, `curation`, `name`, `card`, `shell`, `search`, `dialog`, `icons`
    - shell: `bag`, `ui`, `sticky-bar`, `track`
    - motion: `motion` (`puffLetters`, `drawOn`, `flyTo`), `motion-core` (`whenNear`, `calmWhenIdle`)
    - pages and scenes: `pouch`, `chapter`, `collection`, `gallery`, `pdp`, `product-content`, `product-page`
  - `src/sections/*`:
    - shell: `header`, `footer`
    - home: `hero` (with `arch.js`), `trust`, `play`, `kits`, `colour`, `safe`, `proof`, `name`, `faq`, `capture`, `close`
    - collection: `coll-head`, `shop`, `ladder`, `bundles`, `next`, `recent`
    - product: `pdp-buy` (with `zoom.js`), `pdp-highlights`, `pdp-pouch` (with `scene.js`), `pdp-inside`, `pdp-details`, `pdp-reviews`, `pdp-faq`, `pdp-experts`, `pdp-pairs`
  - `src/pages/*`: home, collection, product, plus 30 generated `product-<handle>` page modules.
  - `scripts/`: `calm-check.mjs`, `cards.mjs`, `gallery.mjs`, `product-pages.mjs`, `lqip.mjs`, `pouch-name-path.json`.
  - `public/img/`:
    - `cards/` (square card frames and kit composites)
    - `gallery/` (about 240 frames)
    - `og/` (31 clean share images)
    - `home/`
    - `cutouts/piece-beetroot-balm-*`, documented in `cutouts/README.md`
  - Page HTML: `index.html`, `collections/shop-all/index.html`, 31 `products/*/index.html`.
- **`client.json`:** 30 product pages added.
- **`design/`:** `MEASUREMENT.md` (many new events); `CRO-SPEC.md` (new §2 questions, P15 note); `DESIGN-DIRECTION.md` (§5 Product row 7 note on dropped reviews).
- **Pitch pack:** `PITCH.md`, `SHOPIFY-IMPLEMENTATION.md`, `audit/report/BEFORE-AFTER.md`.
- **Audit outputs:** `audit/after/**`, `audit/lighthouse/preview-*.json`, `audit/cro-probe/*.json`, `audit/card-frames.jpg`, `audit/pdp-frames.jpg`.
- **`engine/tools/cro-probe.js` (this brand's copy only):** page type now comes from the key prefix, so `product-*` keys are probed as product pages.
- **`HANDOFF.md`:** this file. The previous version is archived as `.claude/handoffs/HANDOFF-2026-11-23-1242.md` (a staged `git mv`).
- **`CLAUDE.md`:** "Session continuity" block added.

## Environment / setup notes
- Repo `Sarthak-artilect/mishmashnaturals-revamp` (private), branch **`main`**, pushed through `2d9aba5`. The gh account must be **Sarthak-artilect** (it was active and checked this session).
- **Git snapshot at handoff:** branch `main`. The working tree was clean before this handoff. This handoff adds a staged rename of the old `HANDOFF.md`, a new `HANDOFF.md`, and an edited `CLAUDE.md`, all uncommitted.
  - Last commit: `2d9aba5 Handoff: Run B done locally, pitch pack committed, waiting on review`.
  - Pitch pack commit: `780a32b`.
- **Preview:**
  - Dev: `npm run dev -- mishmashnaturals`.
  - Production build: `npm run build -- mishmashnaturals`.
  - LAN serve for a phone: `npx vite preview clients/mishmashnaturals/preview --host --port 4500`.
  - Pages: `/`, `/collections/shop-all/`, `/products/natural-radiance-ritual-complete-kids-face-care-combo/`.
- **Gate tools rebuild `dist/`, so run them one at a time:**
  - `node engine/tools/cro-probe.js mishmashnaturals <page>`
  - `node engine/tools/motion-parity.js mishmashnaturals <page>`
  - `node engine/tools/snap.js mishmashnaturals [page]`
  - `node clients/mishmashnaturals/preview/scripts/calm-check.mjs` (332 checks, all pages)
- **Browsers:**
  - Playwright's own Chromium is not installed. Scripts must use `engine/tools/launch.js` `launchBrowser()`, which falls back to a preinstalled Chromium.
  - Lighthouse 12.8.2 runs with `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`.
- **No secrets are needed.** No paid media was used.
- **At deploy:** run `PREVIEW_ORIGIN=https://<host> node clients/mishmashnaturals/preview/scripts/product-pages.mjs` so the og/JSON-LD image URLs are absolute. Today they are root-relative.

## Next steps (ordered)
1. **Get Sarthak's review** of the preview on his phone and of `PITCH.md`.
   - Before changing anything, ask whether a reaction is about **content or motion**, and change one thing at a time. These are his rules.
   - Fixes go through the same loop: builder → the three reviewers. Never change the approved concept, H1 or lead kit without his say-so.
2. **On his go-ahead, deploy a private, noindex preview link for the founders.**
   - Set `PREVIEW_ORIGIN`.
   - Re-run Lighthouse on the hosted URL and update `BEFORE-AFTER.md` if the numbers move.
3. **Send or prepare the pitch.** `PITCH.md` §7 lists the client questions.
4. **Stage 9: feed the learnings back into Revamp-Engine** (`LEARNINGS.md` plus the generic code). Only after the review, or when he asks.
   - **Crawler:**
     - the product-page cap should take products linked from home first;
     - it missed the home testimonial slider.
   - **`cro-probe.js`:**
     - test what fixed bars cover;
     - skip the announcement-bar link;
     - recognise "Add X to bag" quick adds;
     - read the page type from the key prefix.
   - **Gate tools:** use a lock or their own out dir, so they stop rebuilding `dist/` under each other.
   - **Starter:**
     - prerender + hydrate wiring;
     - `puffLetters`, `drawOn`, `flyTo`, `whenNear`, `calmWhenIdle`;
     - `calm-check.mjs`;
     - one-template product pages (`scripts/product-pages.mjs`);
     - cut-out kit composites (`scripts/cards.mjs`);
     - the fact-checker's practice of checking hover frames and every gallery frame by eye.

## Open questions / blockers
- **Waiting on Sarthak's review** (stage 8). No external blockers.
- **Client questions** (in `PITCH.md` §7, the footer's open-questions block and `CRO-SPEC.md` §2). Each is a visible placeholder until the client answers:

  | Topic | Questions |
  |---|---|
  | Offers | ₹699 vs ₹599 gift; free shipping on all orders vs above ₹499; B1G1 terms |
  | Paying and help | payment methods and COD; WhatsApp number |
  | Reviews and proof | which review counts are current (310 vs 193; 137 vs 58; pouch 44 vs 4); permission for the mother quotes; Shark Tank season; AYUSH certificate image; expert credentials |
  | Age | 3–12 vs 3–14 vs 3+ |
  | Product facts | photo labels that conflict with the page text; Travel Kit and Kids Magical pouch; shampoo volume; "100% Kid-Safe" / "tear-free" |
  | Name and photos | name length and fonts; founder photo |

## Gotchas (carry forward)
- **The collection grid clears the URL hash** when it syncs `?type=`. Anything that needs the hash must read it at import (see `sections/ladder`).
- **Product galleries:** the reasons for every held-back frame are in `src/lib/gallery.js`. Check new frames by eye, including hover frames, before using them.
- **Age:** home and collection say 3–14 (headers only). Product pages say 3–12 only where that product's own copy does. Never mix the two in one view.
- **Cut-outs:**
  - the pouch's name band is filled with its own weave;
  - the zip pull is a separate layer;
  - `nr-staged-4x3.webp` loses the "VANILLA LIP GLOSS" label, so don't crop it further.
- **The stall film** shows a public figure. Never name anyone or imply an endorsement.
- **The catalogue is padded with offer copies** (B1G3, B2G2, "99", "@999", "Buy 2 at ₹750"). Curate from real products only; the build asserts the count of 31.
- **Push big image sets in commits of about 15 MB or less** to avoid HTTP 408.
- **Never generate images of children.**
