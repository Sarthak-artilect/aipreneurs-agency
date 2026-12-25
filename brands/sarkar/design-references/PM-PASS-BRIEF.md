# PM pass brief: Sarkar, 2026-11-26

> Written by `revamp-pm` (mode plan) for the builder. Plan: `SELL-PLAN.md` (pm-check PASS). One gate tightened: home may hold 0 screens of scroll (nothing can be bought during the hold). Product page: no change (price at 684 px, Add to Cart at 741 px, nothing held, headline in 0.2 s). Do collection first, then home.
>
> **Lead-session change to the PM's brief:** skip the "80 × 80 picture box" card fix. The PM asked for it only because the sell probe ignored pictures under 80 px wide; the probe now counts tall, narrow bottle pictures (6,400 px² and no side under 48 px). Keep the card design and bottle framing as built. Pictures must still load at once where the brief says so.

## Brief 1 · Collection (`/collections/shop-all/`)

**Goal.** The first parfum card goes on the first phone screen. By eye the first parfum card is 2.2 screens down today (limit 0.8). It also needs 6 products in the first 3 screens (0 today), and the headline and a button readable in 1.5 s (1.7 s today).

| # | Section id | Action | Screens | What changes |
|---|---|---|---|---|
| 1 | board-header | resize + cut | ≤ 0.25 | Keep the eyebrow "SARKAR parfums · Sarkar by Bhuvan Bam", the count 12 with its breakdown, the H1 "Shop all" with pitch note ①, and the jump chips. Chips in one row in the new order: The Four · The Moves · The Full Board & Gifts · Make a Move. Cut the dark band of four kings and the opening-move card, at every width. The header stays prerendered. |
| 2 | filter-bar | move up | 0.08 | Right under the header, sticky. The sticky area in `mount()` (from `.fbar` to `#the-full-board`) now covers the-four, returns-note, the-moves and full-board-grid, and ends before make-a-move. |
| 3 | the-four-grid | move (first shelf) | 1.45 | Cards as built. Section head on one line if needed to hit 480 px. Prerender the first row into `collections/shop-all/index.html`. |
| 4 | returns-note | move up + resize | ≤ 0.5 (from 1.27) | Refund rule and the 48-hour damaged, defective or incorrect rule, word for word. "What you need" goes in a closed `<details>`. |
| 5 | the-moves-grid | keep | 0.8 | No change. |
| 6 | full-board-grid | keep | 1.6 | Legacy Set first and larger, then the two gift sets. |
| 7 | make-a-move | move down | ≤ 1.0 | Opens in its existing `?move=throne-regal` state: The King's Move card (₹2,999, struck ₹3,998, Add to Cart) shows from first paint. The arrow draws once when the section is half in view (replaces the band's on-load play). Taps start a new move as today. Remove the "Play it on the board" link. |
| 8 | collection-copy | keep | ≤ 0.25 | Last, collapsed. |

New order in `pages/collection.js`: boardHeader, filterBar, theFour, returnsNote, theMoves, fullBoard, makeAMove, copy.

**Acceptance:** AC1 first card top edge ≤ 480 px at 390 × 844; sell probe first product ≤ 0.8 · AC2 sell probe ≥ 6 products in the first 3 screens · AC3 longest stretch with nothing to buy ≤ 1.0 (including make-a-move to the footer); held scroll 0 · AC4 headline and a button readable ≤ 1.5 s · AC5 no product picture blank 1.5 s after reaching the screen; ≤ 25 % late · AC6 `sell-compare.js` shows no "FAILS (live passes)" or "behind live" line for the collection · AC7 a `?move=<pair>` link lands on make-a-move showing that duo · AC8 `motion-parity.js` passes for the collection; the critic scores ≥ 32/40.

**Do not touch:** palette, type, card design, make-a-move's tap logic and arrow, the price display (struck compare-at as on the live site, never "% off"), the-moves and full-board content, pitch notes and "client to confirm" tags, the product page.

## Brief 2 · Home (`/`)

| Number | Today | Limit |
|---|---|---|
| First product with a price | 2.7 screens | 1.7 |
| Products in the first 3 screens | 1 | 4 |
| 4th different product | 6.4 screens | 3 |
| Scroll held | 2.5 screens | 0 |
| Longest stretch with nothing to buy | 3.5 screens | 1.5 |
| Pictures still blank at 1.5 s | 1 | 0 |

| # | Section id | Action | Screens | What changes |
|---|---|---|---|---|
| 1 | hero-one-and-only | unpin + resize | about 1.1 | Never armed for scroll, at any width: change the inline head script and the CSS so there is no 360svh/360vh track and no sticky stage. First paint is the finished state without the persona strip: eyebrow "SARKAR parfums · by Bhuvan Bam" → H1 → The Four (2 × 2 on phones, 4 × 1 on desktop) → "The One & Only. - BHUVAN BAM" with "Tap to play" (was "Scroll to play"). A tap plays the existing timeline on a timer of about 9 s, inside the hero box, in the approved layouts. A scroll, Skip, or a tap on a tile jumps straight to the finished state. Tile pictures load at once. |
| 2 | full-board | keep | ≤ 1.1 | No change. |
| 3 | piece-finder | move up (was after the moves) | ≤ 1.05 | No change inside. |
| 4 | make-a-move-teaser | move up (was after the chapters) | ≤ 0.9 | No change inside. |
| 5–8 | piece-chapter × 4 | keep | 1.5 each | No change. |
| 9 | review-board | move + resize | ≤ 1.2 (from 1.65) | Same cells and bar fill, laid out tighter. Every count and quote word for word. |
| 10 | gift-strip | resize | ≤ 1.1 (from 1.78) | The two gift sets side by side, using the collection's two-up gift card. |
| 11 | identity | move | ≤ 0.8 | Goes after gift-strip. |
| 12 | promise-band | resize | ≤ 0.6 (from 0.81) | Same lines, tighter. |

New order in `pages/home.js`: hero, fullBoard, finder, moves, chapter × 4, reviews, gifts, identity, promise.

**Acceptance:** AC1 at 390 × 844, no scroll and no tap, all four tile tops ≤ 844 px; Throne's and Regal's price and Add to Cart fully inside 844 px and not covered (cro-probe); the word "parfum" in live text on screen 1 · AC2 sell probe: first product ≤ 1.0, ≥ 4 products in the first 3 screens, 4th product ≤ 1.2 · AC3 held scroll 0, before the products and in total · AC4 longest stretch with nothing to buy ≤ 1.5 (about 1.4 expected, at identity + promise-band) · AC5 no picture blank at 1.5 s, ≤ 25 % late, headline and button readable ≤ 1.5 s · AC6 a tap plays all four seats in 9 ± 2 s and ends on the finished state; scroll never locked; starting or ending the play shifts nothing below the hero (CLS < 0.05); with reduced motion the tap shows the four persona squares without movement · AC7 at 1440 × 900 the four tiles with price and Add to Cart are on the first screen · AC8 `sell-compare.js` shows no "FAILS (live passes)" line for home; `motion-parity.js` passes; the critic scores ≥ 33/40.

**Do not touch:** the H1 wording, the triplets, the persona photos (crop and frame only, still "client to confirm"), the choreography and timing inside each seat and the fold, palette, type, the chapters' content and look, the identity text, review texts and counts, prices from `source/products.json` (struck compare-at, never "% off"), the product page.

## Known, not in this pass
- Prices are from the 26 Oct crawl (live Orion is now ₹1,199 against ₹1,499), and the live site now leads with a new launch (Gambit, Crest, The Alter Ego). A re-crawl is due before the pitch.
- This folder predates the conversion layer; the missing pieces are listed in `SELL-PLAN.json` → `openQuestions`.

## Addendum · The launch on home (Gambit, Crest, The Alter Ego), 2026-11-26

> Written by `revamp-pm` (mode plan, amendment). Plan row: `SELL-PLAN.md` → home → `just-arrived` (pm-check PASS). **Do not start until all three hold:** (1) the owner approves this amendment, (2) the Black Friday sale has ended and prices have been re-crawled (owner's call), (3) step 0 below is done. Product page and collection: no change.

**Goal.** Home shows all six parfums by about 2 screens without giving up screen 1: products met in the first 3 screens go from 5 to 8. The four best-reviewed parfums keep screen 1 (877 to 1,186 reviews; Gambit has 6, Crest 8).

### Step 0 · Fetch the facts first (engine crawler, never invented)

Today `source/` has the three products' titles, prices, descriptions and image URLs (`products.json`), their family lines (`content/home.md`) and the launch page (`content/pages__face-to-face.md`). It has **no product page text** (no printed star counts, no per-scent wear time) and **no images**.

| # | Do | Why |
|---|---|---|
| 1 | Make an empty folder outside `source/` (`$SCR`). Copy `pages.json`, `collections.json`, `crawl-summary.json` and `content/home.md` into it, and write `$SCR/products.json` holding only the records `gambit`, `crest`, `the-alter-ego-crest-gambit-2-100ml` | So only these three galleries download and nothing in `source/assets` is touched |
| 2 | `node engine/crawl/index.js https://www.sarkar.store --slug sarkar --resume --add-pages /products/gambit,/products/crest,/products/the-alter-ego-crest-gambit-2-100ml --out $SCR` | Writes `content/products__gambit.md`, `products__crest.md`, `products__the-alter-ego-crest-gambit-2-100ml.md` and the three galleries (live home media also lands in `$SCR`: ignore it) |
| 3 | Merge into `source/`: the three content files, their three `pages.json` records, their images and manifest entries. Never overwrite an existing file in `source/assets`. Log the merge in a dated note beside `RECRAWL-2026-11-26.md` | One source of truth for the fact-checker |
| 4 | Look at every picture. Confirm both bottles are king silhouettes and that picture 1 is a clean pack shot. Write down the printed star counts | The board framing and the review line depend on them |

**Stop rules.** A count the page does not print: no review line. No clean pack shot: tell the PM, do not generate or retouch. Cut-outs (if the art director wants them to match The Four): background removal only, as for the four.

### The change

| # | Section id | Action | Screens | What it holds |
|---|---|---|---|---|
| 2 | `just-arrived` | **new**, directly under the hero | ≤ 0.95 (plan 0.9) | Eyebrow, headline and line from the brand's own launch words only: "Just Arrived", "Bold move. Calm finish.", "Introducing Gambit & Crest" (`home.md`) or "Two kings. One board." (`pages__face-to-face.md`). Gambit and Crest side by side on **The Four's tile card** (bottle, name, 100ml, family line verbatim from `home.md`, review count, price, Add to Cart). Under them one slim row: The Alter Ego · Crest & Gambit · 2 × 100ml, "The two new signatures, together.", price, Add to Cart |
| 3 | `full-board` | moves one place down | ≤ 1.1 | Unchanged card. Its eyebrow "The full board · All four pieces" gets new wording (art director, from source facts only) |
| 4+ | everything else | unchanged order | | Finder eyebrow "Four pieces · four kinds of day" and the review heading "Every star, counted." get the same honesty check (see AC-L6) |

New order in `pages/home.js`: hero, **justArrived**, fullBoard, finder, moves, chapter × 4, reviews, gifts, identity, promise. The art director adds the row to `DESIGN-DIRECTION.md` §5 Home first; the PM signs it off against the plan row.

**The concept.** The two new pieces join the board as two more kings, in the brand's words. They never enter The One & Only: no seat, no persona, no square label, no chess lore beyond "Two kings. One board."

### Acceptance

| AC | Check (390 × 844 unless stated) |
|---|---|
| L1 | `just-arrived` sits between the hero and `full-board`; its top is at 1.25 screens or less; it is 0.95 screen tall or less; Legacy Set card top 2.3 screens or less |
| L2 | 3 products, each with picture, name, price and Add to Cart. Price and struck compare-at come from `products.json` on the day of the build (struck only when higher). No "% off", "Save ₹", "Combo save", sale or countdown wording. The Alter Ego price conflict (₹3,599 in `products.json` against ₹3,999 on the launch page) is settled by `products.json` |
| L3 | Review line = the printed count from the fetched product page (6 and 8 on 26 Nov), count only, no average, no stars; The Alter Ego shows none |
| L4 | `sell-probe.js sarkar home`: 7 or more products in the first 3 screens (5 today); first product 0.6 or less and 4th product 0.9 or less (unchanged); held scroll 0; longest stretch with nothing to buy 1.5 or less; 0 pictures blank at 1.5 s, late share 0.25 or less; `sell-compare.js` shows no new "FAILS (live passes)" line |
| L5 | Pictures are the brand's own files from `source/assets` (no hotlinks), each 6,400 px² or more with no side under 48 px; height reserved, CLS under 0.05; links to the three product pages marked `data-unbuilt` |
| L6 | No line on home still says or implies the range is four pieces (full-board eyebrow, finder eyebrow, "Every star, counted."). Fact-checker passes every word of the new row against `home.md`, `pages__face-to-face.md`, `products.json` and the fetched product pages |
| L7 | `motion-parity.js` passes for home (the row reveals like `full-board`, the same on phone and desktop); critic home 33/40 or more |

**Do not touch:** the hero and its first screen, The Four's tiles, the chapters, the One & Only timeline, palette, type, the product page, prices (always `products.json`), the four review counts. On Shop All, change only what the owner's point 2 below needs.

**Owner's answers (Sarthak, 2026-11-27):**
1. **Row approved.** Build it in the price pass after Black Friday, once the step 0 facts and pictures are fetched.
2. **Shop All gets the three launch products in the same pass**, so all 15 live products are listed: Gambit and Crest as parfum cards on the shelf after The Four, and The Alter Ego with the duos. Use the existing card and grid; update the count line and the filter chips (no empty groups, as in round 3). Keep the first parfum card at or above 0.8 screens and every sell-probe gate passing on the collection.
3. **The Alter Ego's price** is whatever `products.json` says on build day. Add the live site's ₹3,599 vs ₹3,999 mismatch to the founder questions in PITCH.md.
