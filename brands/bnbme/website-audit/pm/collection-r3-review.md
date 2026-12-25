# Collection (/stays/dubai/): round 3 review and owner decisions (2026-11-29)

Reviewed at HEAD 439158e. Design scores so far: 30 (r0) · 29.5 (after fix round 1; the critic for r1 was lost to a network error) · 27.5 (after d6e003a) · **28 (after baffecb + 6f4208d)**. Ship bar: 32, every item ≥ 3. Each round tested more, so the totals are not like for like, but patching is not lifting the score.

| Item | Brand | Futuristic | Hierarchy | Product | Mobile | Motion | Facts | Conversion | Total |
|---|---|---|---|---|---|---|---|---|---|
| r3 | 3.5 | 3 | **2.5** | 3.5 | 3 | 4 | 4.5 | 4 | **28** |

Conversion review: 19/20, but it ran on d6e003a, **before** baffecb. It counted every tap target as ≥ 44 px, which is no longer true (see 5). Re-run it.

## Owner decisions (Sarthak, 2026-11-29)
1. **"Simplify top, then patch."** The art director simplifies everything above the first card, and the PM approves any plan change. Then build it with the fixes below and rescore. **Curtains Open stays.** One pass; if the score is still under 32, stop and go back to the owner.
2. **"Keep at bottom" (consent bar).** The owner accepts the overlap with **second-row** prices on **larger phones** (the example given was 412×915). He was told this pass also fixes the **first-row** prices on short (390×664, all 14 areas) and very small (375×553) phones. Nothing else in the rule is loosened: 64 px at most, and at 390×844 (the reference phone) no price under the bar at rest. Desktop stays clear too.

## What works (keep it)
- The card → home morph plays forward and on Back at 390 (360 ms) and 1440 (400 ms). Reduced motion gives an instant change.
- On an area pick the sheers close, the view swaps, and the sheers open.
- There is no horizontal overflow, and the active chip carries its ✕.
- Card order is area, name, price, Refundable rate line, spec, rating. The ↗ chip shows on outbound cards. The trust band is one column on phones.
- All 26 priced cards match their source pages. Motion parity passes. Lighthouse mobile 97 / 97 / 97 (before 6f4208d).

## Fixes (the critic tested only fix 1, with CSS injected in the browser; the other positions are calculated)

**HIGH**
1. **The client's logo is cut off on card photos** ("ome", "nbme"): 15 of 24 phone cards (3 of the first 4) and 18 of 24 desktop cards. Phone cause: the 5:4 crop in 6f4208d (at 3:2 there were 2 clear cuts and 2 borderline). Desktop cause: the 4:3 crop. Tested: `.coll-grid .card__photo img:not([data-wm="hide"]) { object-position: 0 0 }` restores the marks at 390 and 1440. On phones, cards 13 and 18 still touch the rounded corner, under their tags.
2. **The area word does not widen on desktop (§4.4B, the missing signature).** It starts at 62 %, and at 1470 "Palm Jumeirah" also ends at 62 %. The top five areas end at 62–95 %, and Jumeirah Village Circle (JVC) shrinks the H1 to 0.80–0.83×. Phones end at 117–125 % for the top five. Suggested: in `fit()`, shrink the H1 first (`--k` to about 0.68), then reduce stretch, never below 100 %. Keep the fixed line height so the grid does not move.
3. **The dates pill is off the column above 1440:** left of the H1 by 15 px at 1470, 48 at 1536, 144 at 1728, 240 at 1920, 560 at 2560. From 768 px: `padding-inline: max(var(--gutter), calc((100% - var(--max)) / 2 + var(--gutter)))`.
4. **Desktop area chips break at the edges:** a cut-off "Al Barsha" shows past the next arrow at rest. After a Palm pick, the back arrow covers 44 px of the selected chip ("alm Jumeirah") and a stray "23" shows. From 1024 px: clip the list to the column (`margin-inline: var(--gutter)`, no inline padding) and add `scroll-padding-inline: 52px`.
5. **The pill, chips, tools and cards are cramped, and taps can miss.** At 390 there are 0 px between the pill and the chips. At all four tested sizes the tools row touches the cards. Tap height at the centre of each control on phones: Downtown chip 39, Sort 37, Filter 32, Map 32, so a tap just below Filter opens a home. Suggested: phones, two separate 44 px rows with the 34 px pills centred and no negative margins (first card 315 → 332); desktop, 8 px above the cards. Ship it with fix 6.
6. **390×664: the bar cuts into first-row prices after an area pick**, for JVC, Jumeirah Lake Towers, Dubai Production City and Jumeirah Beach Residence (567–607, bar from 600). Suggested: widen the 3:2 rule to `(max-width: 767px) and (max-height: 700px)` and keep the area label on one line (JVC wraps to two). With fix 5 the prices land at about 544–584. Without the one-line label they end at about 600.6.

**MED**

7. **375×553** (estimated iPhone SE viewport with Safari's bars showing): first-row prices (492–532) are under the bar (from 489). Suggested at ≤ 600 px tall: hide the strip, use one-line names and a 16:9 photo (with fix 5, about 439–479).
8. **Phones: an area pick moves the grid down 30 px** (315 → 345). §4.4B says the first card stays put. Never push a price under the bar to fix this.
9. **Length:** 7.8 phone screens (direction 6.6). Grid-a is about 1.57 screens (plan 1.35, fourth row estimated). The PM must sign this off or ask for a trim.
10. **Morph:** the crops do not match, so the bed doubles mid-morph and the taller layer spills 52 px past the tile (65 px at 1440). After fix 1, try `::view-transition-old(photo), ::view-transition-new(photo) { height: 100%; width: auto }` and clip the image pair.

**LOW**

11. Recrop the JVC strip (pool plants) and the Palm strip (balcony rail) so they read at 28 px.
12. Keep "· sleeps 7" from wrapping alone, and drop the dangling "|…" in shortened names.
13. At 360 px wide, the pill's proof line is cut off.
14. If Back has to reload the page, skip the "Dubai" opening.

**Why the first frame stays weak:** at rest the page looks like a good listings page with a thin window, and its best moments need a tap. KK opens on a giant word over the moon, with large editorial breaks between rows.

**412×915:** the bar (from 851) covers the second-row prices (861–901); the first row is clear. 430×932 and 440×956 overlap too, 768×1024 covers second-row prices (963–1003), and at 393×852 it covers about 6 px of them. The critic advises not squeezing the grid for this. Decision 2 accepts it on larger phones. 393×852 and 768×1024 were not put to the owner.

## Facts still open (fact re-check: PASS, no HIGH)
- Guest pickers offer 12; the largest Dubai home sleeps 9 (`products.json`). Take the maximum from the data, everywhere a guest count can be chosen.
- "✓ Refundable rate" shows on every priced card. `cancellation-policy.md` says every home offers two rates, and the refundable one is free to cancel until five days before check-in. Many cards start on 29–30 Nov, and whether the rate is offered that late is an open owner question. **The PM decides:** hide it on near dates, reword it, or keep it.
- "your guest whisperer, Laya" comes only from bnbme's replies to guest reviews (on the 7 pages that print it). It stays beside "[Confirm contact: needs client input]" until bnbme confirms. **The PM confirms this.**
- "1 rating from 1 review" / "1 reviews": fix the plural.
- Prices start on 29 Nov. Re-crawl and re-run `stay-prices.js` before the owner's review.

## Added 2026-11-29 (after the art director's mock): prices refreshed, one more bug

**Source refresh.** The live site was crawled again, text only (144 pages, 0 failed). `products.json`, `collections.json`, `pages.*`, `content/` and `stay-prices.json` were replaced. `missing.md`, `assets/`, `crawl-summary.json` (28 Nov), `current-tokens.json` and `navigation.json` (unchanged live) were kept. The preview has **not** been rebuilt on this data. All earlier scores, probes, fact checks and the art director's mock used the 28 Nov data.

| Item | 28 Nov | 29 Nov |
|---|---|---|
| Dubai: homes / with a price / ask for dates | 73 / 56 / 17 | 73 / 56 / 17 (same counts, different homes) |
| c6fbb (stay page) | AED 1,688 · 3 nights from 29 Nov | **AED 1,912 · 3 nights from 13 Dec** |
| b999b (hero photo's home) | AED 2,538 · 3 nights from 29 Nov | **AED 6,678 · 3 nights from 20 Dec** |
| 8f022 | AED 449 a night | **AED 495 a night** (the only nightly-only home left) |
| f937f | AED 893 a night | **Ask us for dates: no price, so it belongs in ask-for-dates, not the grid** |
| 85e57 (Jumeirah Village Circle) | Ask us for dates | **AED 4,182 · 3 nights from 23 Dec** |
| cdc99 | 4.88, 17 reviews | 4.89, 18 reviews |
| 87fc0 | 4.7, 5 reviews | 4.75, 6 reviews |

- Across all cities, 56 of the 109 price lines changed and 2 homes changed price type (f937f and 85e57, above).
- Labels such as "Recently booked" and "Last guest rated this five stars", and the "similar homes" lists, also moved on some home pages.
- 22 Dubai homes start from 30 Nov to 4 Dec. This matters for the "Refundable rate" decision, because free cancellation ends five days before check-in.
- The first 24 homes may have changed. `built-homes.json` must match the first load, or some cards will have no page.

**Bug 16: start dates in the next year get this year (already in the 28 Nov build).** `isoFrom()` in `preview/src/lib/catalog.js` and `stayDates()` in `preview/src/lib/page-data.js` use the crawl's year. `8ccfa` ("from 11 Jan") becomes January **2026**, not 2027. That affects the Availability sort and the dates worked out for it. A start date before the crawl date must roll to the next year, in both places. Check that a stay crossing New Year, such as 30 Dec + 3 nights, ends in the right year.
