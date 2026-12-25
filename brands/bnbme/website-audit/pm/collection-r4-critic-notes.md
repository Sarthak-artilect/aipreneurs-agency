# bnbme collection r4 critic: running notes (dist 9afa5f81212a, e9c0636)
Shots: clients/bnbme/audit/preview-shots/r4-critic/ (first-*, full-*, sl-*, open-*, pick-*, dates-*, reduced-*, sheet-*, strip-*)
## Gates
- motion-parity: PASS (ratio 1, 0% long frames, CLS 0, opening phone 8.0% vs desk 7.2%). snap: no overflow, no errors at 3 shots.
## Measured (first visit, bar showing)
- 390x844: H1 102-182, word Dubai 56px 125%/720, window 92-240, pill 224-272, controls 280-324, results 332-368, card top 378, row1 price end 601.7, row2 851.4, bar 780. Clear.
- 390x664 card 342, r1 end 565.7, bar 600. 375x553 card 287, r1 end 485, bar 489 (4px). 412x915 row2 under bar (2 cards, accepted).
- 768x1024 card 370 r1 628.6 r2 911 bar 960 clear at rest. WITH DATES: row2 price 950-990 vs bar 960 -> OVERLAP (not accepted). Confirmed in dates-t.png.
- 1440 card 408 r1 713.6 r2 1073 bar 836; 1470 card 394 r1 698.9; 2560 card 424. All clear. Page 6033 px @390 (7.15 screens).
- Picks: card top constant (378/408/394) for Palm, JVC. Word Palm 36.4px@390, 71.4@1440; JVC 29.7px@390 (100%), 58.2@1440 (100%).
- Reduced: finished frame at DCL, pick instant (op 1 at 80ms). Good.
- Dates line "Dates chosen. Each price is for the nights on its card" OK; every card gets "Price for your dates on the next step" (sea blue, 2 lines on phone), all 8 grid-a cards taller by 38px.
## Findings so far
- MED/HIGH: sheet "Map ↗" button: arrow wraps to 2nd line, label top-aligned. styles/collection.css:145 `.fs__map {display:grid; place-items:center}` -> use inline-flex + gap.
- MED: 768x1024 after date pick: row-2 prices 950-990 under bar from 960 (not accepted).
- LOW/MED: 2560 trust band contents span the full 2560 width (items at x=70..2360) off the 608-1952 column; also check 1440.
- Desktop lower page = plain grid; only editorial moment is the header window (216 px tall). Futuristic feel moderate.
- Riyadh cards: price wraps "AED 504 · 3 nights / from 30 Nov" on phone (different from grid card format); right card taller with rating on own line.
- Full-page shots show LQIP blur below the fold (lazy load, full-page artefact) - verify painted on real scroll.
## Draft scores (pending morph + opening)
Brand 4 | Futuristic 3 | Hierarchy 3.5 | Product 4 | Mobile 3.5 | Motion 4 | Facts 4.5 | Conversion 4 = 30.5 (draft)
- phone opening OK (word 62->125% within ~0.45s, panels open); phone morph fwd+back OK on 395b1 (8 anims each). Area word on product gallery pops in at the end of morph (LOW).
- desktop opening OK (frame 0 window shows LQIP blur ~0.1s, then panels open, word widens by ~0.45s); desktop 1440 + 1470@2 morph fwd/back OK (8 anims).
- text sizes: all card/pill/chip/line text >= 14px at 390/768/1440/2560. PASS.
- paint on real scroll: 0 screens with unpainted pictures after 250ms at 390 and 1440 (full-page blur is an artefact).
- trust band: li items in 5 equal cols over full viewport: 1440 items 0..1440 (column 46..1394); 2560 items 0..2560 (column 608..1952). Off column. MED.
- 1728x1172 + dates: row-2 price top 1108.2, bar 1108-1172 -> 4 prices covered (outside accepted 1087-1171). 1728x1200 dates clear. MED (owner).
- 1280x720 + dates: row-1 price clear (ends 645.5) but its note box ends 668.7 under bar from 656. LOW.
- 1728x1117 rest: row 2 covered (accepted).
- sharpness: 1470@2 cards load 720w for 324px (ok), window 1280w for 683px (0.94x, fine); 390@2 cards 360w for 177px, window v780. OK.
- facts: 24/24 first-load card prices match stay-prices.json (29 Nov). Trust band 1,272 reviews.
- KK: LUNA moon hero + editorial "worn" breaks every 2 rows + closing Solaris moment. bnbme: strong top, then uniform grid. Futuristic 3 + HIGH (missing moment in the grid).
## Draft scores v2
Brand 4 | Futuristic 3 | Hierarchy 3.5 | Product 4 | Mobile 4 | Motion 4.5 | Facts 4.5 | Conversion 4.5 = 32.5
- trust band 1440 crop: first check x~22 vs column 46; labels centred ~130px from their check. coll-trust/section.css:9 (display:flex; padding:0 from 768).
## FINAL: Brand 4 | Futuristic 3 | Hierarchy 3.5 | Product 4 | Mobile 4 | Motion 4.5 | Facts 4.5 | Conversion 4.5 = 32.5, parity pass. Report handed back.
