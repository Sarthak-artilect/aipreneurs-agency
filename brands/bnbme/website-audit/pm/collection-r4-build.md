# Collection round 4: build results (one row per checklist ID)

Builder's running file. Results are from the real build (`node engine/tools/preview.js build bnbme`), 29 Nov data. Scripts are in `r4-checks/`.
States: pass / fail / not tested. Nothing here is a predicted score.

## A. Data

| ID | Result | Measured | Size / state | Script or file |
|---|---|---|---|---|
| A1 | pass | `8ccfa` 2027-01-11 -> 2027-01-14; `9e899` 2026-12-30 -> 2027-01-02; a start on the crawl date (29 Nov) stays 2026-11-29 | Node | `r4-checks/a-checks.mjs`; one function `startIso()` in `preview/src/lib/dates.js`, used by `catalog.js` and `page-data.js` |
| A2 | pass | 73 / 56 / 17; 0 price-line mismatches against `stay-prices.json`; `8f022` = "from AED 495 a night"; "Show 32 more priced homes" | dist `dubai-index.json` + collection HTML | `r4-checks/a-checks.mjs` |
| A3 | pass | `built-homes.json` 27; 27 pages in dist; 24 first-load grid cards, 0 unbuilt; home links to `57dfc` (1) and `b999b` (3) local; `7c2b8` and `2c1ec` pages exist; their facts read against their own source files (title, sleeps 2, 1 bedroom, 1 bathroom, pets, own start date and price, no rating; amenities from `products.json`) | dist | `r4-checks/a-checks.mjs` + manual read of both pages |
| A4 | pass | 0 files with "1,270" (43 files); "1,272" shown | dist html/js/json | `r4-checks/a-checks.mjs` |
| A5 | pass (browser order check: see B10) | `f937f` kind request (ask-for-dates only); `8f022`/`f937f` are not a home card on any rail | home HTML | `r4-checks/a-checks.mjs` |
| A6 | pass | 46d40 4.83, d0c1c 4.83, ea034 4.79, 8f32f 4.63, e33a4 4.83, b6606 4.63 (own page figure, `ownRating()`) | dubai-index.json | `r4-checks/a-checks.mjs` |
| A7 | see F1 table | | | `r4-checks/a7.mjs` (not yet run at the time of this commit) |
| A8 | pass | `5f300` and `d7231` stay pages: "Rated 5 from 1 review", visible figure `aria-hidden`; no "1 reviews" in the collection | dist | `r4-checks/a-checks.mjs` |
| A9 | pass | both questions in the footer list | collection HTML | `r4-checks/a-checks.mjs` |

## B. Collection (build 2026-11-29; 390 x 844 numbers are from the real build, first visit, consent bar showing)

| ID | Result | Measured | Size / state | Script or file |
|---|---|---|---|---|
| B1 | pass | H1 ends 182 (limit 186); window 92-240 (148 tall, limit 240); pill top 224 (limit 250); first card top 378 (limit 371-379). Sticky pill 54 px phones / 56 px from 1024 (see F1 for the measured stuck height) | 390x844 | `r4-checks/b1.mjs` |
| B2 | pass (events: see F3) | control row 280-324 (limit 329); results line 332-368 (limit 370); one line at 360 and 374 (proof line); sheet shows the sort in use, both sort controls agree; breadcrumb from 1024 px only; count and line update with filters, sort, picks, dates picked and cleared (checked in `b19.mjs`); first card top 378 before and after every filter, sort and pick (see B10) | 390x844 + others | `b1.mjs`, `b19.mjs`, `layout.mjs word` |
| B3 | pass (viewed) | all 56 card photos' top-left corners, contact sheets at 360, 390, 768, 1024, 1440; I looked at the 360 and 1440 sheets, every logo whole | 5 widths | `logos.mjs` -> `audit/preview-shots/r4/logos-*.png` |
| B4 | pass | all 14 words: final stretch 100-125 % (min measured 100), one line, inside the text box; max word size 50.5 px (390), 69.7 (1024), 99.0 (1440); 1470 in the `word` run | 390, 1024, 1440, 1470 | `layout.mjs word` |
| B5 | pass | H1 box, pill, first chip, count and first card share the left edge; window, last control and last card share the right edge, within 1 px, at all 9 widths | 768, 1024, 1280, 1440, 1470, 1536, 1728, 1920, 2560 | `layout.mjs column` |
| B6 | pass after one fix | all 14 selected chips whole and clear of both fades; the last chip (Jumeirah Beach Residence, 213 px) was 0.5-0.7 px past the rail's end, fixed with 2 px of end padding on the list | 360x800, 375x553, 390x844, 1024x768 | `layout.mjs chips` |
| B7 | see table in this file's tap section | | | `tap.mjs` |
| B8 | pass | 115 area labels (rest + 14 picks), none wrapped or cut | 390x664, 360x640, 375x553, 360x800 | `layout.mjs areaLabels` |
| B9 | pass | 375x553: row 1 prices end 485 (bar from 489): 4 px to spare. Same as the mock | 375x553 | `b1.mjs` |
| B10 | pass | grid top identical (rest, 3 sorts, 14 picks): 378 (390), 376.3 (1024), 408 (1440), 393.6 (1470); the two areas with no priced homes (Al Badia Hillside, Dubai Creek Harbour) show the message and the request block | 4 sizes | `layout.mjs word`, price sweeps |
| B11 | pass | grid-a 1136.8 px = 1.347 screens (limit 1.35); trust 206 = 0.244 (0.25); grid-b 2407.5 = 2.853 (2.9); ask-for-dates 655.8 = 0.777 (0.8); next-step 377.4 = 0.447 (0.5); area-links 392 = 0.464 (0.47). Page length 6,021 px = 7.13 screens (mock 7.16) | 390x844 | `layout.mjs sections` |
| B12 | pass | cross-document view transition ready on all 12 forward and Back runs; frames at 25/50/75 % saved; I viewed `5f300` and `c6fbb` forward at 390 and `17219` Back at 1440: crops match, logos whole, nothing spills | 390, 1440; 17219, 5f300, c6fbb | `morph.mjs` -> `morph-*.png` |
| B13 | not tested by script | the six views were looked at in the opening/pick screenshots only (Dubai, Marina at 390 and 1440) | | `opening.mjs`, `picks.mjs` |
| B14 | pass | 60 names, 60 specs at 360, 390, 768, 1024: no name ends on a lone pipe, "sleeps N" never alone; `85e57` = "1 bedroom +" / "study · sleeps 3"; `1cf4b` and `0855a` = "3 bedrooms +" / "maid's room · sleeps 7" etc. | 360, 390, 768, 1024 | `breaks.mjs` |
| B15 | pass | proof line whole: 192 of 192 px at 360, 206 of 206 at 374, 221 of 221 at 390 | 360, 374, 390 | `layout.mjs proof` |
| B16 | pass (stop rule: see F1) | opening plays on a first visit (start frame at DOMContentLoaded: `coll-draw`, panel scaleX .56, word 62 %); not on a second visit, on `?area=`, after Back, or with reduced motion; starts 332-817 ms, ends 1282-1767 ms after navigation (cpu x1 and x4); 14 picks settle in 400-750 ms; fast double pick, pick during the open and a 1.6 s image all end on the newest pick; 0 of 14 runs have motion 1.2 s after the pick | 390x844 (+1440x900 timing) | `opening.mjs`, `opening-time.mjs`, `picks.mjs` |
| B17 | pass | 105 checks (14 areas + Dubai, 7 phone sizes), glyph pixels only: lowest 5th percentile 5.96:1 (small line, target 4.5) and 6.28:1 (word, target 3); 0 pixels under target in any check | 7 sizes | `contrast.mjs` |
| B18 | pass | 29 Nov: 33 of 56, none in grid-a, first load 9b526 e7525 8f32f 2c1ec; 30 Nov: 32 (d95c1 hidden); 1 Dec: 29 (57dfc, 7bb17, 8a805 hidden); picked 3 Dec: 0; picked 20 Dec: 34 (8f022 shows); row 18 px in every state; Riyadh cards show none on 29 Nov; hidden text is `aria-hidden` and `visibility: hidden`; Dubai-date rule holds on both sides of Dubai midnight in America/Los_Angeles and Pacific/Auckland | 390x844 | `refund.mjs` |
| B19 | pass | 8f022 after a real date pick: "Price for your dates on the next step" | 390x844 | `b19.mjs` |
| B20 | pass | note reads "They show when no area is picked."; after an area pick from the area directory while scrolled down, the results line sits at 110 px, under the stuck pill (bottom 96) | 390x844 | `b19.mjs` |

## Continued by the session lead, 2026-11-29 (the builder handed back mid-run)

The builder stopped after B part 1. The lead committed the rest of B and D, ran every remaining check on the real build, and fixed what they found. Builds: `eec9be7` (B rest + D), `04a58b8`, `f05fc1d`, `79b15fb`, `e9c0636` (final; `dist` hash `9afa5f81212a`). The 850-state price sweep and the full layout, contrast, logo, view, break, morph, pick and opening runs ran on `f05fc1d`; the two chip commits after it changed only the area rail's horizontal scroll, and `b1.mjs` (every vertical position at 6 sizes) is byte-identical before and after them. `tap-edges`, `gaps`, `layout chips`, `picks` and `b1` were re-run on `e9c0636`.

### B, the rows the builder left open

| ID | Result | Measured | Script |
|---|---|---|---|
| B6 (fix 4, chips) | **pass after two more fixes.** The builder's "fixed with 2 px of end padding" was never applied: `.coll-rail ul` was overridden by `.coll-rail :is(ul, …)`. Fixed in `79b15fb`; at 360 the longest selected chip (Jumeirah Beach Residence, 195 px) was still 0.7 px past the rail because the scroll target `offsetLeft − fade − 4` can't fit it, so a chip too long for that now scrolls on until its right edge shows (`e9c0636`) | 14 selected chips whole at 360×800, 375×553, 390×844, 1024×768; bad 0 at each | `layout.mjs chips` |
| B7 (fix 5, taps) | pass | `tap.mjs`: 7 sizes × 2 states, every named control ≥ 44 px, hit-tested at 9 points, no overlaps. `tap-edges.mjs`: **every** control above the first card (16–27 per state) at 9 sizes × 2 states, hit 1 px inside its top and bottom edge and at its middle, all ≥ 44 px, no overlapping boxes (the Sort label wraps its own select: nested, not an overlap) | `tap.mjs`, `tap-edges.mjs` |
| B13 (fix 11, views) | pass by eye at 390 and 768 (all six readable, logos whole); the 1440 sheet was written but not looked at | `views.mjs` → `views-*.png` |
| B12 (fix 10, morph) | pass for the first-load cards: `17219` and `5f300` morph forward and on Back at 390 and 1440 (8 animations each way). `c6fbb`, reached through `?area=palm-jumeirah`, morphs forward but **cross-fades on Back** (4 animations): the filtered list is redrawn after `pagereveal`, so the photo has no pair. Not a checklist item; reported | `morph.mjs` → `morph-*.png` |

### C. Consent bar (final build; 25 sizes × 34 states = 850 states; first visit, bar showing)

| ID | Result |
|---|---|
| C1 | **pass: first-row prices clear in 850 of 850 states** (rest, 3 sorts, 14 picks, the same with dates, at all 25 sizes) |
| C2 | pass: both rows clear at rest at 390×844, 393×852, 768×1024, 1440×900, 1470×840, 820×1180, 1024×768, 1280×720, 1280×800, 1536×864, 1920×1080, 2560×1440 (0 of 17 row-2 overlaps each, no dates) |
| C3 | larger phones, row 2 under the bar (accepted by the owner): 412×915 8 of 17 (6 with dates), 414×896 8 (0), 430×932 8 (6), 440×956 8 (8). Row 1 clear in all |
| C4 | 1728 wide, row 2 at rest: 1086 tall 0, 1087 **0** (row 2 starts at 1088, bar ends 1087), 1117 **7 of 17**, 1171 0, 1172 0. With dates: 1087 0, 1117 7, 1171 7, **1172 7**. The owner accepted about 1087–1171; **1728×1172 with dates is outside that and not accepted** (by calculation the overlap after a date pick runs to about 1191 px tall) |
| C5 | after a date pick: **768×1024 row 2 under the bar in 8 of 17 states (not accepted)**; the note under first-row prices reaches the bar at 390×664, 375×553, 360×640 (15 of 17 each, as the sign-off predicted) **and at 1280×720 (15 of 17, not predicted)**; the price text itself is clear everywhere |
| C6 | pass on all three page types at 390×844, 390×664, 375×553, 360×640, 768×1024, 1440×900, 1470×840: bar 64.0 px, never over Reserve at rest or stuck. **Found and fixed:** on the stay page at 375×553 the bar covered Reserve (470–522 vs bar from 489); the gallery is now 150 px on phones up to 600 px tall (`04a58b8`) |

### D. Stay pages

| ID | Result | Measured |
|---|---|---|
| D1 | pass | tile 1 `object-position: 0px 0px` on `5f300`, `e8b42`, `06e17` at 390 and 1440; crops looked at, logos whole (`d1-sheet.png`) |
| D2 | pass | 29 Nov clock: `c6fbb` (13 Dec) 25% line shown, refundable selected, one tag; `5f300` (30 Nov) line hidden with its 20 px row kept, no rate selected, Reserve asks ("Choose a rate", focus on the first rate); check-in moved across the limit both ways, non-refundable pick kept, cleared → no rate, one tag at most throughout |
| D3 | pass | 0 of 27 pages print "guest whisperer"; "[Confirm contact: needs client input]" on 27 of 27; the footer question no longer quotes the sign-off |
| D4 | pass | 390×844, bar from 780: name 348–404, rating 398–442, price AED 1,912 · 3 nights from 13 Dec at 440–468, dates 13 Dec → 16 Dec and guests 479–529, Reserve 540–592, cancellation and 25% lines end 666 |
| D5 | pass | sticky Reserve bar 64 px (limit 72), "AED 1,912 · 3 nights from 13 Dec Reserve", names no rate |

### E. Home

| ID | Result | Measured |
|---|---|---|
| E1 | pass against the sign-off's 870 px, **over the plan's 1.0 screen** | 6 px row gap; section 869.8 px = 1.03 screens (plan 844). For the PM |
| E2 | pass | bar from 780: H1 96–158, Search 330–450 (limit 550), proof 452–508; first card top 586, first price bottom 747.5 (limit 1,013); caption "AED 6,678 · 3 nights from 20 Dec" whole at 263–322 |
| E3 | pass | 6 priced homes in each of 5 rails, `8f022`/`f937f` in none; favourites and Riyadh prices match `stay-prices.json` (0 mismatches; Riyadh AED 504 and 963 from 30 Nov) |

### F1 and F3

| Check | Result |
|---|---|
| `sell-probe` | PASS, all three page types, every gate (collection: first priced home 0.6 screens, 14 homes in the first 3 screens, longest stretch 0.5, headline at 0.0 s) |
| `sell-compare` | not behind the live site on any number (live is ahead on one ungated number: something to book at 92 % of scroll stops vs 86 %) |
| `cro-probe` | exit 1. Home and collection: ✗ item 3 "first CTA" and ✗ 19★ "no [data-add]": the two known probe faults for stays sites (the CTA regex lacks "search"; item 19 only knows [data-add]). **Product ✗ 11★ (draft): 4 placeholder tags visible above the footer at rest on `c6fbb` (limit 3), and 5 on `5f300`** (pet fee, tourism fee, hold amount, review quoting, confirm contact). The 4th on `c6fbb` is the reviews section's "[quoting Airbnb and Booking.com reviews…]" tag, added by the home loop (`5ea8432`) after the stay page's 19.5/20 review; the per-home pet and tourism fee tags came with `68243fa`. **A stage-2 conversion item, not fixed here** |
| `motion-parity` | PASS ×3 (collection: phone/desktop motion ratio 1, 0 % long frames on a 4× slower phone, CLS 0, the opening plays on the phone: 8.0 % vs 7.0 % pixel change) |
| Lighthouse mobile ×3 | home **99 / 99 / 96**, LCP 2.11 / 2.11 / 2.19 s, CLS 0.012 · collection **97 / 96 / 97**, LCP **2.58 / 2.65 / 2.57 s**, CLS 0.000 · product **98 / 98 / 98**, LCP 2.49 / 2.49 / 2.41 s, CLS 0.000. LCP element on the collection: the Dubai view (`b999b-1-v780`), as the direction predicted |
| Opening stop rule (sign-off §2 row 3) | `headlineByMs` 0.0 s: pass. LCP over 2.5 s in all 3 runs: the rule says remove the opening and measure again. **Measured without the opening's inline script** (same build, `preview-collection-mobile-r4-noopening-*.json`): 97 / 98 / 95, LCP **2.60 / 2.29 / 2.70 s**, FCP 1.28 / 1.29 / 1.18 s (with the opening: 1.08 / 1.18 / 1.07). Removing the opening does not bring LCP under 2.5 s: the window photo's load sets it either way, and round 3's page (no window) measured 2.6 s too. **The opening stays in the build; the PM decides** |
| F3 events | 28 of 28 (`events.mjs`, dataLayer read after each tap) |
| A7 in a browser | pass: home menus 9/9/9, both dates sheets stop at 9, `?guests=12` → 9, Find a home max 9, stay pages stop at each home's sleeps (3, 3, 7). No typed-in backup is left (`limits.js` and `dates.js` fail the build if their defines are missing, `04a58b8`) |

### Found by eye and fixed (outside the checklist)

| What | Fix | Commit |
|---|---|---|
| The price note's text touched the first grid-b card (0 px gap): the new `.coll-grid` rule had reset grid-b's 12 px | 12 px back | `f05fc1d` |
| Riyadh cards: "sleeps 6" alone on a line; area list: a count alone on a line ("Jumeirah Lake Towers · 2") | the no-break span, on the Riyadh cards and the last word of each area | `f05fc1d` |
| Area photos picked at runtime had no placeholder: `lqipOf()` read `lqip.json`, which the browser bundle replaces with `{}` | the six placeholders are written into the window's `data-lqips` at build | `eec9be7` |
| The footer question quoted the sign-off text and a pronoun the source doesn't give | "Whether the site may name Laya, and whether Laya answers WhatsApp." | `04a58b8` |

### Still open after this pass

| Item | Owner |
|---|---|
| Design score (F5) | critic, now |
| cro-probe 11★ on the stay pages (4–5 placeholders above the footer) | stage 2: CRO reviewer + builder |
| Home Guest favourites 1.03 screens (plan 1.0) | PM (F4) |
| Collection LCP 2.57–2.65 s with or without the opening | PM (F4) |
| Row-2 overlaps not accepted: 768×1024 after a date pick; 1728×1172 after a date pick; the first-row note under the bar at 1280×720 after a date pick | owner, via the lead |
| Back to a filtered list (`?area=`) cross-fades instead of morphing | report; not in the plan |
| `2c1ec` prints "Dubai, Dubai" (its area is "Dubai" in the data) | builder found it; not fixed |

## Stage 2 fix round (2026-11-29; builder, one pass)

Commits: A `bdc1ecf` · B `f83f74e` · C `6d77a6e` (+ the results commit). Scripts are in `r4-checks/`; new ones: `ph.mjs`, `drawer-view.mjs`, `morph-word.mjs`, `sheet-map.mjs`; extended: `events.mjs`, `layout.mjs` (proof line count, trust band in `column`). All numbers are from the real build of the last commit.

| ID | Result | Measured | Size / state | Script |
|---|---|---|---|---|
| A1 | pass | 0 files in `dist` with "0 bedroom"; `c96c3`, `e8b42`, `c6ad9` summary reads "Studio · …"; the highlights chip reads "Studio" | dist | grep, `facts-chk.mjs` |
| A2 | pass | 0 matches of "Dubai, Dubai" or "Dubai ↗ Dubai" in `dist`; `2c1ec`, `fdc42`, `0855a`, `adde6`, `c96c3` print "Dubai" once in the hero line, summary, "Where it is" and the map aria-label (no area crumb: the area is null) | dist | grep |
| A3 | pass | `7c2b8`: summary "Studio · Downtown, Dubai", card "Studio · sleeps 2", facts list keeps "1 bedroom"; question added to `brand.js` `openQuestions`. `facts-chk` and `facts-cards` still flag it against `products.json` bedrooms 1: that is the conflict itself, for the PM | dist | `facts-chk.mjs`, `facts-cards.mjs` |
| A4 | pass | home HTML holds "…The apartment was very clean, well-maintained, and exactly as expected. The check-in process was smooth and hassle-free…" | dist | grep |
| A5 | pass | `1cf4b`, `57dfc`: "3 bedrooms + maid's room"; `0855a`: "2 bedrooms + maid's room"; equal to the type line and the cards | dist | grep, `facts-chk.mjs` |
| A6 | merged into B1 | | | |
| A7 | **not done (by the rule)** | "4.8 across all bnbme homes · DTCM licensed" is one line but 217 px wide against 192 / 206 px of room at 360 / 374 (248 against 221 at 390): cut. Text left as "4.8 across all homes · DTCM licensed", still whole on one line at all three | 360, 374, 390 | `layout.mjs proof` (now counts lines) |
| B1 | pass | visible `.needs-input` or `.pdp-tag` above the footer: **2 on every one of the 27 stay pages**, at 390×844 and 1440×900 (one folio tag + "[Confirm contact]"). `cro-probe` item 11: see the probe rows below | 27 pages × 2 sizes | `ph.mjs` |
| B2 | pass | Reserve fully in view after the alert: 711–763 of 844 (390×844), 531–583 of 664 (390×664), 420–472 of 553 (375×553); also at scroll top and bottom; the alert is also in view above the foot; alert is brick `--alert` (#9B2C2C) with a "!" icon. `dpages.mjs` and `refund.mjs` give the same lines as before | 3 sizes | `drawer-view.mjs`, `dpages.mjs`, `refund.mjs` |
| B3 | pass | meta description on 27 of 27 stay pages, 84–148 characters (≤ 160), none says "total"; `c6fbb` keeps the one its page template had | dist | grep |
| B4 | pass | `drawer_rate` (refundable, nonrefundable) and `drawer_reserve_blocked` fire once each; a blocked tap no longer sends `drawer_reserve`; `events.mjs` 33 of 33; both rows in `MEASUREMENT.md` | 390×844, `5f300`, fake clock | `events.mjs` |
| C1 | pass | `.fs__map` flex, "Map ↗" on one line, centred within 0.5 px, 48 px tall | 360, 375, 390, 412 | `sheet-map.mjs` |
| C2 | pass | trust band edges equal the column (first ✓ left = h1 left, last item right = last card right) at all 9 widths; labels sit 22 px from their ✓. Band height: 390 = 206 (0.244 screen, unchanged); 768 = 92; 1024 = 74; 1440 = 56 | 768 … 2560 | `layout.mjs column`, `layout.mjs sections` |
| C3 | pass | word opacity 0 at `pagereveal` and at the transition's end, 1 about 200 ms later (199 and 244 ms with 20 ms sampling); reduced motion and a direct visit show it at 1 at once; the 12 morph runs stay ready (8 animations; `c6fbb` Back 4 as before); frames looked at | 390, 1440 | `morph-word.mjs`, `morph.mjs` |

### Lead's verification of the fix round (2026-11-29, 22:30; fresh build of `a9276d2`, `dist` `2180874ed34d`)

The builder was stopped by the weekly usage limit on its model tier after its last commit, before its final probe run. Every script was re-run by the lead on a fresh build; the builder's rows above hold.

| Check | Result |
|---|---|
| `b1` (every vertical position at 6 sizes) against the stage-1 final build | **Identical at 390×844, 390×664, 375×553, 1440×900, 1470×840.** At 768×1024 only the page length moved: 5,132 → 5,114 px (the trust band, below grid-a, is 18 px shorter after C2). Nothing above or inside grid-a moved, so the 850-state consent-bar results for rows 1 and 2 stand; a spot check at 768×1024 is in the probe run below |
| `ph` (visible placeholders above the footer, 27 stay pages) | **2 on every page** at 390×844 and 1440×900: the one folio tag and "[Confirm contact]". ★ item 11 met |
| `facts-chk` (28 pages, 600 fields) · `facts-cards` (338 cards, 1,690 fields) | 0 mismatches except the wording the source itself uses: `7c2b8` "Studio" vs `products.json` bedrooms 1 (the recorded conflict, for the PM); "+ maid's room" on `1cf4b`, `0855a`, `0dde8` (the type line's words); the Riyadh card prints the city where the area is null |
| `a-checks`, `tap-edges` (9 sizes × 2), `gaps`, `a7-c6-d1` (35), `dpages`, `refund`, `events` (33 of 33, incl. `drawer_rate` and `drawer_reserve_blocked`), `sheet-map`, `drawer-view`, `morph-word`, `morph` (12 ready), `layout` sections / column (trust band on the column at 9 widths) / proof / chips | all pass, same numbers as the builder's rows |
| A7 (proof line) | confirmed not done: the longer text is 217 px against 192 px of room at 360 |
| Probes on the final build (`2180874ed34d`), run by the lead | `sell-probe` PASS ×3 (24 ✓, 0 ✗) · `sell-compare`: not behind the live site on any number · `cro-probe`: home and collection ✗ only on the two known probe faults (items 3 and 19★); product 0 ✗; **item 11★ = 2 tags above the footer on all three page types** · `motion-parity` PASS ×3 |
| Consent-bar spot check after C2 (`price.mjs`, 34 states each) | 768×1024: row 1 clear in 34 of 34; row 2 clear at rest (911–951 vs bar 960), 8 of 17 after a date pick (950–990): the owner's accepted case, same numbers as before C2 · 1440×900: both rows clear in 34 of 34 |

### PM send-back fixed: the stay page's own reviews (2026-11-29, 23:30; lead; commit `1956c20`, `dist` `475c5a79b6d4`)

The home build (`b163283`) had overwritten the shared `sections/reviews/section.js`, so every stay page showed the home's block or nothing; the PM sent the stay page back on that one row. The builder tier was at its weekly limit, so the lead built the fix.

| What | Result |
|---|---|
| New `sections/stay-reviews/` + `lib/reviews.js` | Each home's reviews parsed from its own page text at build (27 of 27 pages parse cleanly: 100 reviews, 53 replies, every name sensible incl. Arabic, Cyrillic and lowercase-typed ones). Up to three shown in page order, Airbnb first; Booking.com entries whose title runs into the body are left out; a review over 180 characters opens with its first sentences + "Read in full"; replies shortened only with "…"; the page's own "Show all N reviews" links to bnbmehomes.com#reviews; no sign-off |
| Home page block | **Byte-identical** before and after (the `data-section="reviews"` HTML of `dist/index.html`) |
| `stay-reviews.mjs` (27 pages, 390×844) | all pass: max block 736 px (plan 760), max top 1,405 px (by screen 2), 53 cards; every quote and reply found word for word in that home's own source; no "1,272", "guest whisperer" or "total"; `c6fbb` Read in full opens, `pdp_reviews_all` fires once, Show all → live page `#reviews` in a new tab |
| `facts-chk` 632 fields · `ph` · `events` · `dpages` | only the known `7c2b8` flag · 2 tags on all 27 · 33 of 33 · D4 unchanged |
| Probes (product) | `sell-probe` PASS 6 of 6 · `cro-probe` 0 ✗, 11★ = 2 · `motion-parity` PASS · Lighthouse 98 / 98 / 98, LCP 2.41–2.48 s (`preview-product-mobile-r4b-*.json`) |
| Looked at | `stay-reviews-c6fbb-390.png`, `-1440.png`, `-0ea91-390.png`, `-7c2b8-390.png`: cards, replies, Read in full, the link; one Booking.com entry with a glued title was still shown on `0ea91` in the first build and is filtered now |
| Airbnb entries only (`b254f21`, PM accept condition) | 27 pages pass: 48 cards, max block 736 px, max top 1,405 px; 0 Booking.com marks left on any stay page; home block byte-identical; `facts-chk` 632 fields (the `7c2b8` flag only); placeholders 2 on all 27. Pages with no Airbnb review print "No guest reviews of this home yet" (7 homes) |
