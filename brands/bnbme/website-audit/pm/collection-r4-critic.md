# Collection (/stays/dubai/), round 4: the critic's score (2026-11-29)

The critic's hand-back, saved verbatim by the session lead. Scored on `dist` `9afa5f81212a`, built from `e9c0636`. The critic's run was cut by a network drop once and resumed from its saved screenshots (`../preview-shots/r4-critic/`, git-ignored) and notes (`collection-r4-critic-notes.md`).

**Result: 32.5 / 40, mobile parity pass. Clears the bar (32, every item ≥ 3) by half a point. Futuristic feel sits exactly on the floor.**

## 1. Scores

| # | Item | /5 | Evidence |
|---|---|---|---|
| 1 | Brand fidelity | 4 | The real gold logo, linen/navy/gold, the Archivo word widening, gold rod and tie-backs, the Burj view. Logos on cards are whole at 390, 768 and 1440. The desktop drapes look a little flat and drawn |
| 2 | Futuristic feel | **3** | The top reads as Curtains Open without a tap, and the opening, area pick and card morph play on both widths. Below the header it is a plain listings grid for about 5 phone screens. KK breaks its grid every 2 rows and ends on a moment |
| 3 | Hierarchy and type | 3.5 | Four clear blocks above the cards (round 3 had 2.5), and all text is 14 px or larger. Faults: the trust band ignores the column on desktop, the sheet's Map button is broken, and cards have blank rows (accepted) |
| 4 | Product presentation | 4 | 3:2 photos, crisp at 2× (720 w file for a 324 px slot at 1470@2, 360 w for 177 px at 390@2). Price 17 px bold on phones. Every picture painted within 250 ms on a real scroll |
| 5 | Mobile | 4 | No overflow and 44 px controls. Row-1 prices clear at 390×844 (602 vs bar 780), 390×664 (566 vs 600) and 375×553 (485 vs 489). Parity passes. Against: the sheet's Map button |
| 6 | Motion restraint | 4.5 | One opening per visit, nothing moves at rest, 0 % long frames. Reduced motion shows the finished frame at first paint and swaps an area instantly |
| 7 | Facts | 4.5 | All 24 first-load prices match `stay-prices.json` (29 Nov). 1,272 reviews. Placeholders are visible, not invented |
| 8 | Conversion clarity | 4.5 | At 390 before scrolling: H1, 2 priced cards, the dates pill, the count and what the price covers. Policies are in the announcement and the trust band |

## 2. Fixes, most severe first

1. **HIGH, Futuristic (missing moment): the concept stops at the header.** From the first card to the footer the grid shows no trace of Curtains Open, and the morph is only seen after a tap. Fix inside the plan (no new section, no size change): desktop hover only, two 8 px linen strips at the edges of each card photo slide out 12 px (220 ms, transform only, nothing at rest); the trust band's gold rod draws from the centre once, at half in view (520 ms; finished frame under reduced motion). Anything at KK's scale would need a plan change. That is the PM's or owner's call, not something the critic is asking for.
2. **MED, Filter and sort sheet (phones):** the "Map ↗" arrow drops to a second line and the label sits high in its 48 px button. Cause: `styles/collection.css:145`, `.fs__map{display:grid;place-items:center}`. Fix: `display:flex;align-items:center;justify-content:center;gap:4px`.
3. **MED, not accepted: 768×1024 after a date pick.** Row-2 prices sit at 950–990 and the bar starts at 960 (3 cards). Shot: `dates-t.png`.
4. **MED, not accepted: 1728×1172 after a date pick.** Row-2 prices start at 1108.2 under a bar at 1108–1172 (4 cards). That height is outside the accepted 1087–1171. It is clear at 1200. Owner's call.
5. **MED, trust band off the column from 768 px.** `sections/coll-trust/section.css:9` (`display:flex;padding:0`) spreads 5 equal cells over the full viewport. At 1440 the first ✓ sits at x≈22 (column starts at 46), with its label centred about 130 px away. At 2560 the items run 0–2560 (column 608–1952). Fix: `padding-inline: var(--cx)` from 768 px, and put each label left-aligned next to its ✓.
6. LOW, 1280×720 after a date pick: the price is clear (ends 645.5), but the row-1 note "Price for your dates on the next step" ends at 668.7, under the bar from 656.
7. LOW, morph end (390, 1470): the product page's "DOWNTOWN" word appears all at once on gallery tile 1 when the transition finishes. Fix: fade it in over 200 ms after `pagereveal`.
8. LOW, Riyadh cards at 390: the price wraps as "AED 504 · 3 nights / from 30 Nov", unlike the grid's two-line price. The shared card is by design; the PM's call.

## 3. Round 3's 14 findings

- **Fixed, confirmed:** 1 logos whole · 2 the word widens to 125 % (JVC to 100 %) at 1440 and 1470 · 3 pill on the column at 2560 (x 608) · 4 chips clear of the arrows, the selected Palm chip whole · 5 8 px gaps and a 44 px row · 6 and 7 at rest only · 8 card top stays 378 / 408 / 394 through Palm and JVC · 9 page 6,033 px (7.15 screens) · 10 first card (395b1) morphs forward and Back at 390, 1440 and 1470@2, crops match · 11 Palm view replaced, JVC reads though milky under its .72 veil · 12 line breaks hold.
- **Not checked by the critic:** 13 (needs 360 px wide) and 14 (Back with the back-forward cache off). Both were measured by the lead's scripts (`collection-r4-build.md`: B15 proof line whole at 360; B16 no opening after Back).
- **Still seen:** none, as originally described.

## 4. What the critic looked at

- **Covered:** first screen and full page with the consent bar at all 8 sizes (390×844 2×, 390×664, 375×553, 412×915, 768×1024, 1440×900, 1470×840 2×, 2560×1440); the opening by screencast at 390, 1440 and 1470@2; Palm and JVC picks at those sizes; the sheet at 390; dates by URL at 390, 768, 1440 and 1470; the bar after dates at 1280×720, 1536×864, 1728×1117/1172/1200 and 1920×1080; reduced motion at 390 and 1440; the morph, text sizes, paint on scroll, the 24 prices, and motion parity.
- **Not covered:** 360 px, 393×852, 414/430/440, the other 12 picks, sorts, picking dates in the sheet itself, Back to an `?area=` list, keyboard focus, Safari or real devices, Lighthouse. (The lead's scripts cover 360, 393, 414–440, all 14 picks and all 3 sorts; see `collection-r4-build.md`.)
- **Side effects:** the critic's early `snap.js` and `motion-parity.js` runs rebuilt `dist` from the same source (same hash) and rewrote `audit/motion-parity/collection.json`, which the lead reverted to the committed run.

Key screenshots in `../preview-shots/r4-critic/`: `first-*.png`, `opening-p.png`, `opening-d.png`, `strip-pick-p.png`, `strip-pick-m.png`, `crop-sheet-map.png`, `dates-t.png`, `crop-trust-1440.png`, `morph-*-forward.png`, `morph-*-back.png`, and the measurements in `measure-*.json`.
