# Stage 2 CRO review: collection and the near-date stay page (2026-11-29)

The CRO reviewer's hand-back, saved verbatim by the session lead. Dist `9afa5f81212a` (`e9c0636`). Nothing edited.

## 1. Scores (20 points)

| Page | Score | ★ items | Points lost |
|---|---|---|---|
| `/stays/dubai/` | **19.0** | 1, 2, 5, 9, 11, 19 all 1 | 13 → 0.5, 15 → 0.5 |
| `5f300` (check-in 30 Nov) | **18.5** | 11 ★ at 0.5, a HIGH fix. The rest are 1 | 6 → 0.5, 11 → 0.5, 13 → 0.5 |

- Collection items 3 and 19, judged by hand: item 3 is 1 (the dates pill and "Add your dates" at 224–272 px, sticky under the header on scroll; the announce bar's cancellation line on screen 1). Item 19 is 1 (`events.mjs` 28 of 28; `refund.mjs` re-run, counts match the sign-off table).
- Collection 13: every card has 1 image (30 of 30). Unrated, unbadged cards (e.g. `Sky-High 1BR`) carry only "1 bedroom · sleeps 3", no differentiator; the live card showed an amenity such as "gym". `5f300` shares the card component and loses the same half point.
- Collection 15: LCP 2.57–2.65 s against the 2.5 s target, Lighthouse 96–97 (the builder's numbers).
- `5f300` item 6: no "what the price includes" line, so the top stays objection is unanswered; the fee, hold and tourism tags are open client questions.
- `5f300` item 11 ★: nothing invented, but 5 tags above the footer against a limit of 3: pet fee, tourism fee, hold amount, review quoting, confirm contact (y 1004, 1033, 1062, 1476, 3058). `c6fbb` (not scored) shows 4.
- `5f300` item 5: 1. Rating "5 · 1 review" and the cancellation line at 398–666 px; brand proof (4.8 from 1,272) at 1,365 px. LOW: thin proof.
- `5f300` item 8: 1. Under Reserve the cancellation line still says "free to cancel until five days before check-in" for a stay that starts tomorrow: verbatim policy, kept by the sign-off; whether that rate is sold inside 5 days is open question 4.

## 2. Must-have elements
- Collection: 17 of 20 rows placed (S1–S5, S7–S10, C1–C6, C8, C9; C9 hidden when empty, not driven). Partial: S6 (footer "[Payment marks]"). C7 dropped with a recorded reason. Missing: none.
- `5f300`: placed S2–S5, S7, S9, S10, P1–P9, P11, P13, P14, P16–P18; P10 placed (the 25% line hidden by the rate rule, its 20 px row kept, 646–666). S1 dropped with a reason. Partial (MED): S6 payment marks; **S8 no meta description (26 of 27 stay pages; only `c6fbb` has one)**; P12 fee and hold amount placeholders; P15 1 review, no quote; P19 share and WhatsApp placed, recently viewed dropped with a reason. Missing: none.

## 3. Drawer and rate rule (390×844, fake clock 29 Nov 10:00 Dubai)

| Case | Seen |
|---|---|
| `c6fbb`, 13 Dec | 25% line shown; refundable preselected; one tag "Which rate this price is for"; Reserve → toast |
| `5f300`, 30 Nov | 25% line `data-off`, `aria-hidden`, `visibility:hidden`, row kept; in-page Reserve and sticky bar (780–844) open the drawer with no rate; one tag "[Refundable rate inside five days of check-in]" |
| `5f300`, Reserve with no rate | Drawer stays open, "Choose a rate" (`role=alert`), focus on the first rate; picking a rate clears the alert, Reserve then toasts |
| Collection card line (`refund.mjs`) | 33 / 32 / 29 of 56 on 29 Nov / 30 Nov / 1 Dec; 0 with check-in 3 Dec, 34 with 20 Dec; `d95c1`, `57dfc` as written; 0 in grid-a; row 18 px; LA and Auckland midnight cases match |

Not re-run: the check-in-moves-both-ways drawer cases in `dpages.mjs`.

## 4. Fixes, most severe first
1. **HIGH, `5f300` and `c6fbb`, item 11 ★: placeholder count.** Tags stay visible when they sit on money or on a fact the page states. **Keep, merged into one tag:** the fee tags in `src/sections/stay-terms/section.js`: change the `pdp-folio__q` line (24) to one tag covering what the price includes, the tourism fee, the pet fee and the hold amount; remove the per-row tags on Pets (16) and tourism fee (18), dropping the tourism row where the home's page doesn't state it. This also answers item 6. Result: `5f300` 5 → 1 (2 with contact), `c6fbb` 4 → 1. **Move to the footer list** (all three questions already in `src/lib/brand.js:113-115`): review quoting (`sections/reviews/section.js:23`, `:33`), "1 or 1.5 bathrooms" (`sections/highlights/section.js:14`; the page prints "1 bathroom", which the source page and `products.json` both state), "Confirm contact" (`sections/host-help/section.js:15`; keep it if the owner wants one visible tag: count 2). Move the `.needs-input` markup out of the rows; keep the question text in the list.
2. **MED, `5f300` drawer (`lib/bag.js:132-139`): Reserve isn't pinned.** After the alert, Reserve moves from 788–840 to 816–868 at 844 high (24 px past the fold); at 664 and 553 high it is below the fold even at open (reachable by scrolling). Fix: the Reserve foot sticky at the bottom of `.bag__scroll`; colour or icon the "Choose a rate" line (now plain grey).
3. **MED, S8, 26 stay pages: no meta description.**
4. **MED, item 19 / `MEASUREMENT.md`: the rate rule can't be seen in data.** A blocked Reserve fires `drawer_reserve`, the same as a real one; the rate radios have no `data-track`. Fix: `drawer_rate` (refundable / nonrefundable) and `drawer_reserve_blocked`.
5. LOW, collection and rail cards, item 13: the first amenity from `products.json` on the spec line ("· gym"), as the live card did.
6. LOW, collection, item 15: LCP 2.57–2.65 s with or without the opening; the PM decides.
7. LOW, `5f300`: the OpenStreetMap attribution link is 20 px tall (third party).

Row-2 overlaps and the 1280×720 note were with the owner (answered after this review: leave them).

## 5. Measured and not measured
Measured: both stay pages and the collection at 390×844 on `dist` with the fake clock (positions, tags with section and y, drawer states, pick-then-Reserve, the sticky bar); tap targets, WhatsApp hrefs, title and meta tags; `refund.mjs` and `events.mjs` re-run; drawer Reserve positions at 390×844, 390×664, 375×553. Read, not re-run: `audit/cro-probe` (`c6fbb` only), `audit/sell-probe`, Lighthouse. Not measured: the stay pages at 1440, keyboard order and CTA contrast, gallery zoom, the collection date pick and filter flows beyond the 28 events, the "Homes you opened" rail.
