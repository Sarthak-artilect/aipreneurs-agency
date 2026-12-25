# Stage 2 fact check: all 29 built pages against the 29 Nov source (2026-11-29)

The fact checker's hand-back, saved verbatim by the session lead. **Verdict: FAIL** on two fields. Dist `9afa5f81212a` (`e9c0636`); nothing edited or rebuilt; no live fetch. Scripts: `r4-checks/facts-chk.mjs`, `r4-checks/facts-cards.mjs`.

## 1. Findings
**HIGH**
1. Three studio pages print "0 bedroom apartment": `studio-dubai-c96c3`, `studio-palm-jumeirah-dubai-e8b42`, `studio-palm-jumeirah-dubai-c6ad9` (the `pdp-sum` line in details). Source: each page says "Studio"; `products.json` bedrooms 0. Fix: bedrooms 0 → "Studio" (the cards already do). `sections/details/section.js`, `page-data.js`.
2. Five homes print "Dubai, Dubai" four times each (hero location line, details summary, "Where it is", map aria-label): `2c1ec`, `fdc42`, `0855a`, `adde6`, `c96c3`. Source: area is null and the place is "Dubai"; `stay.place` is ", Dubai". Fix: print "Dubai" once when area is null or equals the city; the area crumb and chip should not repeat "Dubai" either. A visible repeat rather than a false fact: MED if graded that way.

**MED**
3. `7c2b8` summary says "1 bedroom apartment · Downtown, Dubai". The source type line is "Studio · Recently booked" and the title says "Studio"; the facts line says "One bedroom" (so the facts list's "1 bedroom" is right). Fix: "Studio" in the summary, keep "1 bedroom" in the facts, add an open question about the conflict. The collection card reads "1 bedroom · sleeps 2" (from `stay.bedrooms`): same fix.
4. The home page's Süeda review excerpt has no ellipsis: "The apartment was very clean, well-maintained, and exactly as expected. The check-in process was smooth and hassle-free." The source (`…8f022.md`) opens "We had a wonderful stay and were very happy with everything!" and continues after. Fix: "…" before and after, as the Akzholtoi lead quote does (`sections/reviews/section.js`, `SMALL`).

**LOW**
5. `1cf4b`, `57dfc`, `0855a` print "3 bedroom apartment" / "2 bedroom apartment" in the summary; the source type line is "3 bedrooms + maid's room" (the cards say so). Fix: show "+ maid's room" in the summary.
6. Placeholder next to a printed fact: every page printing "Dubai tourism fee AED 15 a night" has an "[unconfirmed]" tag, and `c6fbb` also shows "[Dubai tourism fee: needs client input]" under House rules right after the source sentence stating AED 15. Fix: reword the placeholder to name what is unconfirmed, e.g. "whether AED 15 is in the 3-night price".
7. The Dubai collection header says "4.8 across all homes · DTCM licensed"; 4.8 and 1,272 are brand-wide figures from `home.md`. Fix: "4.8 across all bnbme homes".

## 2. Scripted counts
27 stay pages, the collection page, and card tiles on the home page, collection and all stay pages: 338 cards, about 2,300 field checks (600 on stay pages, 1,690 on cards). Fields: title, doc title, price line, "total" absent, "Recently booked" absent, hero rating and review count against each home's own page, city, area, sleeps, bathrooms, bedrooms, "Guest favourite", pets, pet fee, tourism fee, "1,270" absent and "1,272" present, review quotes and bnbme replies word for word; cards also got the area check; the 73 index rows got price and area. **Mismatches: bedrooms 3 (finding 1), "Dubai, Dubai" 5 pages (finding 2); every other field 0.** All price lines equal the `stay-prices.json` labels; the six 0.01 homes use the own-page figure; 1-review homes say "Rated 5 from 1 review"; fee lines only where stated; "Recently booked", "total" and "1,270" nowhere. Home and collection counts recomputed and matching: 73 / 56 / 17, "Show 32 more", 14 area counts, 8/27/28/8/2 by bedroom, 3+ bedrooms 10, sleeps 4+ 45, sleeps 6+ 21, pets 45, balcony 64, gym 60, workspace 35, beach 13, pool 3, Munich 32, Riyadh 3, Palm 12 all priced. Copy lines match `home.md`, `faq.md`, `help.md`, `about.md`, `cancellation-policy.md`.

## 3. The two new pages
- `7c2b8`: price "AED 786 · 3 nights from 1 Dec" matches; sleeps 2, 1 bathroom, pets, Downtown right; "No guest reviews of this home yet" correct; fee placeholders correct; nothing invented. Wrong: summary "1 bedroom apartment" (finding 3).
- `2c1ec`: price "AED 867 · 3 nights from 12 Dec" matches; sleeps 2, 1 bathroom, no reviews, placeholders OK. "Dubai, Dubai" confirmed (hero, summary, "Where it is", map aria-label); should read "Dubai" once. The title's "Business Bay" is the title's own wording; leave it.
- `c6fbb`, `5f300`, home and collection otherwise clean; the `c6fbb` layout-sheet alt matches; the sheet shows "1.5 bathroom" and the page carries the bathrooms tag.

## 4. Not checked
JS-injected text beyond a grep of `assets/*.js` for badge and urgency words (none found); Riyadh and Munich pages; alt text on the other 26 pages beyond title-based alts; amenity and highlight lists and description paragraphs beyond sampling; "Show more" reveals, dates-sheet and bag copy; the refundable date rule (accepted); map and geo data.
