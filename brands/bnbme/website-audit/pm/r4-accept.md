# Round 4: PM acceptance of the three page types (2026-11-29)

Mode: accept. Built from HEAD `30447af` (the source of the lead's verified build `a9276d2`). Plan: `design/SELL-PLAN.json` (status `approved`, unchanged).

## Verdict

| Page | Verdict | sell-probe | vs live (`sell-compare`) | cro-probe (lead's run, final build) |
|---|---|---|---|---|
| Home `/` | **ACCEPTED** (plan: favourites 1 → 1.03 screen) | PASS, 11 of 11 | not behind on any number | ✗ only the two known probe faults (items 3 and 19★); 11★ met, 2 tags |
| Collection `/stays/dubai/` | **ACCEPTED**, one check not met by decision: LCP (decision 2) | PASS, 7 of 7 | not behind on any number | same as home |
| Stay page `c6fbb` (template of all 27) | **ACCEPTED** after one correction round (`1956c20`; see "Re-check" below). Sent back first on `reviews` | PASS, 6 of 6 (re-run on `1956c20`) | not behind on any number | 0 ✗; 11★ met, 2 tags (builder's run on `1956c20`) |

**How it was measured.** I ran `sell-probe` for each page and then `sell-compare`, one at a time. Both rebuilt `dist` from the same source. Section sizes and positions come from my own scripts on `r4-checks/lib.mjs` at 390×844: first visit, consent bar showing, scripts not saved. They reproduce `b1.mjs`, `layout.mjs sections` and the E1/D4 rows. Lighthouse, `cro-probe` and `motion-parity` were read from disk, not re-run. After my run I restored the committed sell-probe files: every gate number was identical, and only the headline timings differed (home 88 vs 136 ms, collection 57 vs 47, stay 243 vs 242). I also checked all three filmstrips against the numbers; they agree.

## Re-check after the correction round (`1956c20`, 2026-11-29)

**Stay page: ACCEPTED.** I re-ran `sell-probe product` on a fresh build of HEAD `61c8e88`, which has the same source as `1956c20`: PASS, 6 of 6. The headline was readable at 0.3 s, the price sits at 440 px and Reserve at 540 px, so D4 is unchanged; the page is 5.6 screens. I measured all 27 stay pages with a script at 390×844, first visit, and traced every quote and reply myself against that home's own `properties__` page.

| Check (plan `reviews` row) | Measured | Met |
|---|---|---|
| This home's rating and count head the block | `c6fbb`: "4.71 · 69 reviews on Airbnb and Booking.com"; 27 of 27 pages carry their own page figure (`8f32f` prints 4.63, its own page's number; `products.json` has 4.64, per rule A6) | yes |
| Quotes from this home's own page, word for word, with month, platform and bnbme's reply | 53 cards on 27 pages; every quote, opening, reply, name and month line is found in that home's own page. `c6fbb`: Zahid, Akzholtoi ("Read in full") and Naser, each with bnbme's reply cut with "…", plus "Show all 50 reviews ↗" | yes on `c6fbb`; **2 of 53 cards elsewhere are flawed**, see below |
| No Laya sign-off; the home page's block never on a stay page | "guest whisperer" on 0 of 27 pages; "1,272" and "total" in no stay page's main content; `sections/reviews/` (the home's file) unchanged in git | yes |
| 0.9 screen (760 px) at most, starting by screen 2 | `c6fbb` 689.1 px from 1,405 px. All 27: at most 736.1 px (`54403`), starting by 1,405 px. `5f300` (1 review) 227 px; `0ea91` 424 px; `7c2b8` and the 6 other homes with no reviews: 78 px, "No guest reviews of this home yet" | yes |
| Rated homes show quotes | 0 rated homes with no card | yes |

**Two findings, neither blocking:**

| Finding | Measured | Decision |
|---|---|---|
| Laya is named in four quotes | Guests name her as their host on `c6fbb` (Naser), `12cc4` (Jude), `180bc` and `b999b` (Vijay, "Laya's place"). My send-back said to leave such quotes out; the build kept them | **Kept; I withdraw that condition.** These are guests' own dated words, as printed on bnbme's live pages. My §4 decision (sign-off §4) objected only to the site's own sign-off beside WhatsApp, and the accepted `36a8fb4` block also quoted Naser. Recorded under the Laya question in the plan: if bnbme says the site may not name her, these 4 reviews come out |
| Booking.com title fused to its body in scripts without capital letters | `0ea91` "פרפקטמקום…" (Hebrew) and `8f32f` "…مرة أخرىهذه…" (Arabic). The words are verbatim from the crawl, but the title and body print as one run, which is the case the builder's own rule leaves out; its test looks for a capital letter, so it misses Hebrew and Arabic. `1cf4b` (Arabic) is clean | **Not a send-back:** 2 of 53 cards, not on `c6fbb`, nothing invented. **Must be fixed in the price-refresh rebuild before the owner review:** leave out such entries in any script. The plan's check now says so |

## Send-back (one correction round; closed by `1956c20`)

| Section | Check | Measured | Fix |
|---|---|---|---|
| Stay page `reviews` (`c6fbb`; the same section renders all 27 stay pages) | "This home's own rating and count (4.71, 69) head the block; every quote is from this home's own page, word for word, with month, platform and bnbme's reply" | **`c6fbb`:** the block shows the home page's block: "4.8 out of 5 across 1,272 reviews", with quotes from `c6fbb`, `6b774` (Business Bay) and `8f022` (linked to the live site). It has no bnbme reply and no "Show all". **The other 26 pages:** only their own figure ("4.83 out of 5 from 63 reviews of this home"), with 0 quotes, though their source pages have them. **Cause:** `pages/product.js` imports `sections/reviews/section.js`, and the home build (`b163283`) replaced that file with the home's block. The stay page's accepted block (`36a8fb4`: "What guests said about this home", 3 reviews with replies, "Show all 50 reviews") is gone. Only `reviews` is shared between page types (`home.js`, `collection.js` and `product.js` checked) | Give the stay page its own reviews section again: the `36a8fb4` block, fed from each home's own `properties__` page on all 27 pages. It shows the home's rating and count from its page, up to 3 of its reviews word for word with month and platform, bnbme's reply shortened only with "…", and "Show all N reviews" with N from that page. Homes with no reviews keep "No guest reviews of this home yet". It has no Laya sign-off and no quote that names Laya until bnbme answers. The home page's `reviews` HTML stays byte-identical |

**Checks for the fix round:** `facts-chk.mjs` finds 0 mismatches on quotes and replies. `ph.mjs` still finds 2 visible tags on all 27 pages. On `c6fbb` at 390×844 the block is 0.9 screen (760 px) at most and starts by screen 2. The D4 first-screen numbers are unchanged. `sell-probe product` passes, `cro-probe` shows 0 ✗ on the product page, and the home `[data-section=reviews]` HTML is unchanged.

**Why it goes back now:** a one-home ad lands on this page (plan `landing`). It is also a regression on a page that was accepted at 19.5/20 with its own reviews. Nothing above the reviews block moves, so the consent sweep and the first-screen results still hold.

## Home: acceptance checks (390×844, first visit, consent bar 780–844)

| Section | Check | Measured | Met | Size (plan) |
|---|---|---|---|---|
| announce-header | One bar with both promises word for word; WhatsApp prefilled; menu of 7 at most; no London; bar ≤ 64 px; H1, Search and proof line uncovered; data-track | Both promises in the bar; `wa.me/971521792212?text=Hello bnbme…`; menu 6 (Manage my booking and WhatsApp sit beside it); title "Holiday homes in Dubai, looked after by hoteliers · bnbme", "London" nowhere on the page; bar 64 px; proof line ends at 508; 116 tracked elements | yes | 92 px = 0.109 (0.12) |
| hero | H1; dates and guests; Search uncovered by 550 px; headline by 1.5 s; empty Search opens /stays/dubai; ≥ 10 area chips; signature once, 0 pinned, still at rest; first priced card on screen 1; LCP ≤ 2.5 s; sticky pill; guest limit 9 | H1 96–158; Search 330–450; 0.1 s; hero, closing and pill all link to `./stays/dubai/`; 14 chips (Downtown 23 … JBR 1); 0 pinned, motion-parity PASS; card top 586; LCP 2.11 / 2.11 / 2.19 s (Lighthouse 99 / 99 / 96); pill from screen 2 (filmstrip); limit 9 (A7) | yes | 0.545 (0.55) |
| favourites | 6 priced homes with their own rating; top on screen 1, price by 1.2 screens; 4 homes by screen 2; price lines; 0 blank | 6 of 6 priced, amounts = `stay-prices.json`; top 586, price ends 747.5 (limit 1,013); 4th home at 1.2 screens; 0 of 17 pictures late | yes | **869.8 px = 1.031 (1.0)** → plan 1.03 (decision 3) |
| trust | 4 facts word for word; cancellation names the rate; no payment mark | as source; "…on the refundable rate"; none | yes | 0.158 (0.2) |
| doors | 9 doors with counts, ordered by count | 5 area tiles (23, 12, 6, 5, 4) and 4 group doors (45, 21, 10, 45) | yes | 0.445 (0.45) |
| palm | 6 priced Palm homes, none from favourites; "See all 12" | 6 of 6 Palm, 0 repeats | yes | 0.65 (0.7) |
| reviews | 4.8 and 1,272; 3 quotes word for word with platform and month | 0 mismatches (fact check); Süeda excerpt has ellipses | yes | 0.652 (0.8) |
| downtown | 6 priced Downtown homes; `8f022` and `f937f` off | 6 of 6, neither present | yes | 0.664 (0.7) |
| why | 4 reasons; story line ≤ 40 words | as source; 23 words | yes | 0.545 (0.6) |
| marina-bay | 6 priced homes from Marina and Business Bay, none from favourites | 3 + 3, 0 repeats | yes | 0.693 (0.7) |
| faq | 5 questions, closed; no price question | yes (filmstrip) | yes | 0.419 (0.7) |
| groups | 6 priced homes sleeping 6 or more | sleeps 8, 7, 6, 6, 6, 9 | yes | 0.662 (0.7) |
| ask-for-dates | Below the last priced rail; WhatsApp text; no price; guest limit 9 | after groups; events 33 of 33; 9 | yes | 0.597 (0.6) |
| riyadh | 2 priced cards as `home.md` shows them | AED 504 and AED 963 · 3 nights from 30 Nov; third card "Ask us for dates" | yes | 0.481 (0.5) |
| owner | One link, marked as outside the preview | "See what my home could earn ↗" | yes | 0.114 (0.3) |
| closing | Last section; same search; guest limit 9 | links to `./stays/dubai/`; 9 | yes | 0.327 (0.35) |
| footer | Links built or marked; no payment mark; second contact only as a question | "[Payment marks]" tag; the contact question is in the footer list | yes | – |

Page: 7,242 px = 8.6 screens (guide 11). Longest stretch with nothing to buy: 0.5 screen (limit 1.5).

## Collection: acceptance checks

| Section | Check | Measured | Met | Size (plan) |
|---|---|---|---|---|
| header | H1 ≤ 186 px; window ≤ 240 px, 16 px under the pill; opening once per session, ≤ 1.05 s; area pick ≤ 920 ms; still at rest; reduced motion shows the end frame; headline ≤ 1.5 s; **LCP ≤ 2.5 s**; consent cases; data-track | H1 102–182; window 92–240, pill from 224; the opening plays only on a first visit and ends 1,282–1,767 ms after navigation (B16); picks settle in 400–750 ms; 0 of 14 move 1.2 s after; headline 0.1 s; **LCP 2.58 / 2.65 / 2.57 s** (without the opening: 2.60 / 2.29 / 2.70); row 1 clear in 850 of 850 states, row-2 overlaps only in the owner's accepted cases; 121 tracked elements | **all but LCP** (decision 2) | 240 px = 0.284 (0.285) |
| dates-bar | Top ≤ 250 px; sticky ≤ 56 px; no computed price; guests hide smaller homes; limit 9 | 224; 54 px on phones, 56 px from 1024; "Price for your dates on the next step"; `?guests=7`: "13 homes · 7 with a price" and `?guests=9`: "2 · 2", both equal to `products.json`; `?guests=12` → 9 | yes | adds 32 px = 0.038 |
| filters | Counts from the data; first card never moves; control row ≤ 329; results ≤ 370; ≥ 44 px, no overlaps; dates line on one line at 360 | control row 280–324, results 332–368, "73 homes · 56 with a price"; card top 378 through every sort and pick (B10); tap-edges 9 sizes × 2 states; Map button on one line (C1) | yes | 0.126 |
| grid-a | Card top ≤ 380, price in screen 1; ≥ 2 full cards; ≥ 6 homes in 3 screens; price lines; 0 blank pictures; refundable rule | 378, price ends 601.7; 2; 14; 0 mismatches; 0 of 26 late; 33 of 56 homes show the line, none in grid-a (B18) | yes | 1,136.8 px = 1.347 (1.35) |
| trust | After the 8th card; word for word; no "total" | yes | yes | 206 px = 0.244 (0.25) |
| grid-b | 24 homes before the button; "Show 32 more"; loaded homes above the ask block; Back returns to the card; `8f022` in its own words; 24 local pages | yes; after Show more, 56 cards end at 8,841 px and the ask block starts at 8,865; Back morphs for the first-load cards (B12); A2, A3, A5 | yes | 2,419.5 px = 2.867 (2.9) |
| ask-for-dates | Below every priced card; no price; WhatsApp text | yes; "Price on request"; events | yes | 0.777 (0.8) |
| next-step | 2 priced Riyadh cards; session rail shows only homes opened this visit and hides when empty | yes; after opening `17219` the rail reads "Homes you opened: Palm Tower 1BR…"; hidden on a fresh visit | yes | 0.447 (0.5) |
| area-links | Counts; outside links marked; below the grid | yes | yes | 392 px = 0.464 (0.47) |
| footer | As on home | yes | yes | – |

Page: 6,033 px = 7.15 screens. First priced card 0.6 screen down; 14 homes in the first 3 screens; longest stretch with nothing to book 0.5 screen.

## Stay page `c6fbb`: acceptance checks

| Section | Check | Measured | Met | Size (plan) |
|---|---|---|---|---|
| buy-block | Name, rating, price, dates, guests and Reserve uncovered in 844 px; the dates are the nights the price is for; "3 nights" and a start date, never "total"; one verb; the cancellation line word for word; date rule; one drawer tag; sticky bar names no rate; drawer Reserve in view after the alert; 2 new events; meta description | name 348–404, rating 398–442, price 440–468 "AED 1,912 · 3 nights from 13 Dec", dates "13 Dec → 16 Dec" 479–529, Reserve 540–592, lines to 666; on `5f300` (30 Nov) the 25% line is hidden and its row kept (646–666); drawer Reserve at 711–763, 531–583 and 420–472 (B2); events 33 of 33; meta descriptions 124 characters on `c6fbb`, 84–148 on all 27 pages | yes | 672 px = 0.80 (1). The `[data-section]` box measures 1,090 px because `stay-terms` sits inside it |
| stay-terms | Check-in line inside 1.3 screens; no hold amount; one folio tag; sticky bar ≤ 72 px, never under the consent bar | check-in line at 768 px; tags "[Whether AED 15 a night is in the 3-night price, the pet fee and the hold amount…]" and "[Confirm contact…]" (on `5f300`: "[Tourism fee, pet fee and hold amount…]"), 2 per page on all 27; bar 64 px at 716–780, consent bar from 780 | yes | 418 px = 0.495 (0.5) |
| highlights | From the source; no m² | yes | yes | 0.316 (0.35) |
| reviews | This home's rating and count; quotes from this home | First pass: 4.8 / 1,272, with 2 of 3 quotes from other homes (sent back). **After `1956c20`:** "4.71 · 69 reviews on Airbnb and Booking.com"; 3 of its own reviews with replies; "Show all 50 reviews" | **yes** (re-check) | 689.1 px = 0.816 (0.9) |
| more-palm | By screen 3; 6 priced Palm homes, not this one | 1,955 px (2.3 screens); 6 of 6, self left out | yes | 0.517 (0.7) |
| details | Facts from the source; second contact not shown | yes; that contact appears only as a footer question | yes | 0.988 (1) |
| things-to-know | Quotes the source; ≤ 0.6 screen closed | yes | yes | 0.375 (0.6) |
| host-help | WhatsApp names the home and dates; no Laya | "…about Beachfront 1BR Apartment at Palm Jumeirah for 13 Dec to 16 Dec."; "guest whisperer" on 0 of 27 pages | yes | 0.197 (0.35) |
| more-dubai | 6 priced homes, none from more-palm | 6 of 6, 0 repeats | yes | 0.553 (0.7) |
| footer | Sticky bar hidden over the footer | not shown (`visibility: hidden`) | yes | – |

Page: 4,554 px = 5.4 screens on the first pass; 5.6 screens after `1956c20` (sell-probe).

## Decisions 2–5

| # | Decision | Why (measured) |
|---|---|---|
| 2 · Opening and LCP | **Keep the opening.** LCP stays recorded as not met and is parked (Revamp PXL 6) | 1. The stop rule was run as the plan wrote it: without the opening LCP is 2.60 / 2.29 / 2.70 s, against 2.58 / 2.65 / 2.57 s with it, so there is no gain. 2. The LCP photo (`b999b-1-v780.avif`) is 8.3 KB at high priority, requested at 21 ms. It paints in the first frame: observed LCP = observed first paint in all 6 collection runs (180–229 ms with the opening, 293–592 ms without). 3. The simulated figure most likely follows how many card photos start before that first paint: the one run with 12 (108 KB) scored 2.29 s, and the runs with 24 (234 KB) scored 2.57–2.70 s. That is likely, not proven; the stay page doesn't fit the pattern (25 photos, 655 KB, 2.41–2.49 s). 4. The opening is the concept's one moment above the cards, and "futuristic" already sits at the floor (3). **Condition:** any later change to the opening or to how images load re-runs Lighthouse 3 times, with and without it. If the owner wants LCP under 2.5 s before the pitch, the builder makes fewer card photos start before the first paint, keeps 0 late pictures in sell-probe, and re-measures. The opening is not touched |
| 3 · Home favourites 1.03 | **Accept the plan at 1.03** (changed in the plan) | 869.8 px = six cards in two columns with the restored 6 px gap (734.6), the heading (32) and the link with the price-basis line (101.2). The extra 26 px is that line, which answers "what does the price cover" beside the first prices. The section sells, so no gate moves (`pm-check`: first buyable 0.7 screen, longest stretch 1.1 of 1.5, planned length 9.5 of 11). The sign-off's 870 px limit is met |
| 4 · `7c2b8` Studio | **Confirm the build** | The source says "Studio" in 5 places: its address, title, H1, type line, and "Bed Area · 1 king bed" (a one-bedroom page says "Bedroom 1"). It says "One bedroom" once, in the facts line, which matches `products.json`. The card and summary say Studio, which can't promise a separate room that may not exist. The facts list keeps "1 bedroom" because the page prints it, and the question is in the footer list and the plan. Side effect: the bedroom filter counts it under 1 bedroom (1 home of 73); the owner's answer fixes both |
| 5a · Riyadh price wrap | **Leave it** | "AED 504 · 3 nights / from 30 Nov" wraps onto 2 lines in a 157 px price box, the same width as on the grid cards. Amount, nights and start date are whole and match `home.md`; the home `riyadh` and collection `next-step` checks pass. It is a difference in looks, not in selling |
| 5b · First amenity on the card | **Park** (Revamp PXL 8; recorded in the plan) | It makes cards taller. The 375×553 first-row price has 4 px to spare above the consent bar, grid-a has 0.003 screen to spare, and the 850-state sweep would have to run again. Reconsider only when the card changes for another reason |
| 5c · Proof line | **Leave "4.8 across all homes · DTCM licensed"** | The longer text is 217 px against 192 px of room at 360 (the lead confirmed this). "All homes" is true of the brand-wide 4.8. The full figure, with 1,272, is in the trust band and on every stay page |

## Plan lines updated (`SELL-PLAN.json`; `pm-check` PASS, exit 0; `status` and `approved` unchanged)

| Where | Change |
|---|---|
| home `favourites` | 1 → 1.03 screen; the rating now comes from each home's own page (A6); note added |
| collection `header` | The consent wording lists the cases the owner accepted (sign-off §12–13), plus the short-screen note case from DESIGN-DIRECTION §5; the stop-rule result and the decision to keep the opening; note added |
| collection `dates-bar` | The proof line in the pill, and the check that it stays on one line at 360, 374 and 390 |
| collection `filters` | Note: met on the build, with the numbers |
| product `buy-block` | Drawer Reserve in view after the alert, `drawer_rate` and `drawer_reserve_blocked`, meta descriptions on all 27 pages |
| product `stay-terms`, `things-to-know` | One folio tag instead of per-row tags; at most 2 visible tags above the footer |
| product `reviews` | Check tightened: this home's own quotes, and never the home page's block; the send-back noted |
| `openQuestions` | #7 and #8 answered (consent); #14 crawler fixed, refresh once before the review; #16 built lengths; #18 new probe misreads; #19 the folio tag text; #22 and #23 measured. Added: `7c2b8`, the parked LCP miss, the parked card amenity |
| Re-check (`1956c20`) | product `reviews`: the check now leaves out Booking.com titles fused to their bodies in any script, and the note records the re-check; the Laya question now covers the 4 reviews that name her; the length note gives the stay page 5.6 screens. `pm-check` PASS, exit 0 |

## Where my numbers disagree with the build file

| Build file | Measured |
|---|---|
| "the window photo's load sets it [LCP] either way" | The photo is 8.3 KB and paints in the first frame. The simulated LCP most likely follows the card photos that start before the first paint (decision 2) |
| B11: grid-b 2,407.5 px (2.853), page 6,021 px | 2,419.5 px (2.867), page 6,033 px on this build, after the 12 px gap came back in `f05fc1d`. Still inside 2.9 |
| Nothing in the build, critic, CRO or facts files on the stay page's reviews | The block on `c6fbb` is the home page's (send-back). The facts check covered quote wording, the CRO review scored `5f300` (no quotes by design), and the build file credits only one tag on `c6fbb` to the home loop |
| Probe readings (for the engine; recorded in `openQuestions` #18) | sell-probe names the consent bar as the sticky bar on all three pages, and marks the stay page's screen 4 "nothing to buy" while the sticky Reserve bar shows there. cro-probe puts the home's first CTA at 1,321 px; "Search 73 Dubai homes" is at 330 |

**Not verified by me:** Lighthouse (the r4 runs predate the fix round, which didn't touch the collection's phone first screen); `cro-probe` and `motion-parity` (read from the lead's final-build runs); the 850-state consent sweep, morph, contrast, opening timing and tap edges (taken from the build file); real devices and Safari.

## Left for the owner review

| Item | What is needed |
|---|---|
| **Fused Booking.com titles** | `0ea91` and `8f32f`: leave out entries whose title is fused to the body, in any script, in the price-refresh rebuild; then re-run `r4-checks/stay-reviews.mjs` and `facts-chk.mjs` |
| Laya in guest reviews | 4 stay pages quote guests who name her; they come out if bnbme says so (part of the Laya question) |
| **Price refresh** | From 1 Dec, 15 priced homes show a start date that has passed, including all 8 in grid-a. The crawler now sends a generic name: crawl once, shortly before the review. Then rebuild and re-run `sell-probe` ×3, `a-checks`, `facts-chk`, `facts-cards` and `refund.mjs`; the refundable counts change with the date |
| Collection LCP | Parked (decision 2); his call if he wants the number green |
| His look calls on file | Ship at 32.5 (the critic's two touches below the header stay on file); Riyadh price wrap (5a) |
| Questions for bnbme (footer list, 15) | What the 3-night price includes · why it is above 3 × nightly · damage-hold amount · refundable rate inside 5 days · which rate the price is for · Laya · payment methods · London · how the 51 unpriced homes are booked · which contact · pet and tourism fee scope · the extras and their prices · layout sheets and the Palm home's bathrooms · quoting Airbnb and Booking.com reviews · `7c2b8` studio or one bedroom |
