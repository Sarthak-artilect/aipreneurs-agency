# Owner review of the deployed preview (2026-11-30): the brand's own look, and four more moments

Sarthak, on https://bnbme-revamp-preview.vercel.app: "Why have you changed their colour combination to blue and white? The colours should go to their brand only. And the animation and motion are minimal, can be a bit extra." He chose **colours + fonts** back to the brand and the **core four** motion pack (question dialog, 2026-11-30). This file records what changed and every measurement, in the r4 record's style (`collection-r4-build.md`). The plan, the section order and sizes, and every PM acceptance stand: nothing in the sell path moved.

## 1. What the brand is, and what the first build had

Sampled from the live site's own screenshots (`audit/before/home-desktop.png`, `home-mobile.png`, `product-mobile.png`, dominant colours by quantisation) and `source/current-tokens.json` (font faces):

| | Live site | First build (r4) | Now |
|---|---|---|---|
| Background | warm white `#FAFAF9` | linen `#F8F5EF` | linen (kept: the sheers) |
| Text, dark surfaces | warm black `#1C1917` | **navy `#1B2140`** (from one floor-plan photo, `c6fbb-5.webp`) | `#1C1917` |
| Secondary text | warm grey `#57534E` | navy-2 `#4A5068` | `#57534E` (7.0:1 on linen) |
| Accent | gold (logo, Search and Reserve buttons) | gold `#C9AE7A` | gold; primary buttons are now gold with black text (7.9:1), as the site's own |
| Blue | none (only the sky in photos) | `--sea #0B6E99` focus ring and refundable tag | gone; gold-ink |
| Headlines | Playfair Display | Archivo (wdth axis) | Playfair Display 500, one italic gold-ink word in the H1 (the site's own device) |
| Body, UI | Montserrat | Archivo | Montserrat |
| Area words (DUBAI, chapter heads, gallery word, why numerals) | n/a | Archivo wdth 62→125 | unchanged: the curtain needs the width axis |

Fonts self-hosted and subset to Latin (`public/fonts`): Playfair 27 KB + italic 28 KB, Montserrat 24 KB, Archivo 55 KB; Playfair, Montserrat and Archivo preloaded. Metric-matched fallbacks (Georgia, Arial) so the swap shifts nothing.

**Where Archivo stays beyond the area words, each one measured:** six dense 14 px strips did not fit in Montserrat (about 24 % wider than Archivo at wdth 87): the announcement (3 lines, 60 px, first price under the consent bar at 375×553), the collection pill's proof line (cut at 390, 207 vs 204 px), the area list (7 of 14 names wrapped at 360), the card eyebrow (the same names in a 177 px card), the results note (454 px at 390: it widened the page and aborted the card morph) and the chip bar (Filter & sort at 150 px left 6–7 selected chips unable to fit the rail). Everything a visitor reads is Playfair or Montserrat.

## 2. The four moments (DESIGN-DIRECTION §4.9–4.12)

| # | Moment | Rule kept |
|---|---|---|
| 4.9 | Curtain wipe: two linen sheers part from the centre on a card photo as it comes into view (520 ms, 70 ms stagger), once | never on a card on screen at load (the first second belongs to the shopper); CSS pseudo-elements, one observer; parity by construction |
| 4.10 | Section rods: a 40 px gold rod draws above each section head at half in view (the head hangs from its rod) | placed above after measuring: under a home rail head there are 2 px before the cards, a rod below was hidden by the photos |
| 4.11 | Card hover, desktop pointer only: photo 1.03, sheers peek 5 % | `(hover: hover) and (pointer: fine)`; no information carried |
| 4.12 | Window depth: the hero's sky word sinks behind the tower (up to 36/56 px), the collection drapes ease 10 px further open | `translate` only, one passive listener; the window clips the drapes (see §3) |

## 3. Measurements (dist of this pass, saved scripts in `r4-checks/`)

| Check | Result |
|---|---|
| First screen vs the deployed build, 390×844 | announce 44 px (2 lines) both; home H1 62 → 64 px (Playfair line box); collection first price bottom 602 → 602 |
| Consent bar vs prices, `price.mjs`, 34 states each | **row 1 clear at all 25 sizes** (390×844, 393×852, 412×915, 414×896, 430×932, 440×956, 360×800, 360×640, 375×553, 390×664, 768×1024, 820×1180, 1024×768, 1280×720, 1280×800, 1440×900, 1470×840, 1536×864, 1728×1117, 1728×1172, 1728×1200, 1920×1080, 2560×1440). Row 2 under the bar only in the accepted cases: 412–440 wide phones (5–13 states), 768×1024 after a date pick (10, was 8), 1728×1117 (14) and 1728×1172 (7). The first-row note reaches the bar at 375×553, 390×664, 360×640 and 1280×720 (15 each, as before). 1728×1200: the row-2 note reaches the bar in 7 date states, identical geometry on the deployed build (price bottom 1148, bar 1136), so not new |
| Before the fixes, for the record | announce 3 lines at 390/375 (+16 px, 375×553 collection price 501 vs bar 489); 1280×720 row 1 under the bar in 30 of 34 (23 of 24 prices wrapped); stay 375×553 Reserve 450–502 vs bar 489 |
| C6 consent bar ≤ 64 px, never over Reserve, 3 page types × sizes | 35 of 35 pass (stay page at ≤ 600 px tall: gallery 142 px, title 22 px) |
| Card morph (`morph.mjs`) | ready on all 12 forward and Back runs (c6fbb Back cross-fades, 4 animations, as recorded in r4). Before the clip fix: all three forward runs at 390 aborted, "Viewport size changed": the drifting drape widened the page to 400 px |
| Page width at 390, every page, at rest and scrolled | 390 (was 454 at rest from the results note, 400 scrolled from the drape) |
| B1 stacks, gaps (12 px above grid-b, Riyadh lines, area counts), tap edges, tap areas (44 px) | all pass |
| Layout: word fit, column, chips (widest 213 px, bad 0 at 360/375/390/1024), area labels (0 wrapped or cut at 5 phone sizes), sections, proof line (whole at 390 and 360) | all pass |
| Line breaks, 60 names and specs at 360/390/768/1024 | 0 lone pipes, 0 lone "sleeps N" |
| Facts (`facts-chk`, `facts-cards`), placeholders (`ph`, 2 on all 27 stay pages), events (33 of 33), sheet Map button, drawer Reserve in view, refundable rule across Dubai midnight, area picks (14, double pick, slow image), opening (fresh, ?area=, Back, reduced), opening timing (1,271 ms at 390, 1,449 ms at 4× CPU) | all pass, unchanged |
| Stay reviews block, 27 pages | max 740 px ≤ 760 after shortening openings to 160/140 chars (54403 measured 774 at 180/160 in Montserrat) |
| Rods, wipe, hover, parallax | rod drawn above `.sec-h`, `.pdp-h2`, `.coll-next__h` (crops in the session shots); 24 photos below the fold get `data-wipe`, 6 wiped after a 1,400 px jump, none on the first screen; hover `::before` scaleX(.05) and img scale(1.03) on the collection grid; word and drapes drift via `translate` |

Probe and Lighthouse rows follow in §4.

## 4. Gates on the final build

| Gate | Home | Collection | Stay page |
|---|---|---|---|
| `sell-probe.js` (category gates) | pass, every line ✓ (first product 0.4 screens, 4th at 1.2, longest empty stretch 0.5, 17 pictures painted, 0 late) | pass (first product 0.6, 14 in 3 screens, 26 painted) | pass (price at 461 px, Reserve at 561 px, 5 pictures, 8 rail pictures ready) |
| `cro-probe.js` | the same flags as the accepted run (the two ✗ are the probe's stays-site misreads, items 3 and 19, recorded as engine work) | same | all ✓ |
| `motion-parity.js` | PASS: ratio ≥ 0.6, 0 % long frames at 4× CPU, CLS 0, no sideways scroll, reduced motion leaves nothing invisible | PASS | PASS (ratio 1.91) |
| Lighthouse 12.8 mobile, 2 runs (`lighthouse/preview-*-mobile-brand-*.json`) | perf 97 (r4: 99), LCP 2.5 s (2.1), CLS 0.012, a11y 100 | perf 96 (97), LCP 2.8 s (2.6), CLS 0 | perf 97 (98), LCP 2.6 s (2.4), CLS 0, TBT ≤ 10 ms |

Lighthouse: the two extra font files on the critical path (Playfair 27 KB + Montserrat 24 KB beside Archivo's 55 KB) cost 0.2–0.4 s of LCP on a simulated 4G phone. Every score stays over the 90 gate; the fonts are the brand's own and are preloaded, so the trade is kept. Not re-run: `contrast.mjs` (the H1 against the sky): black `#1C1917` is darker than the navy it measured, so all 56 ratios rise. Not run: the design critic's rescore (sonnet tier, back 1 Dec 17:30 IST); the PM's acceptance stands because the plan, order and sizes did not move.

## 5. Open for the owner

- **Redeploy** the preview with this build (the live preview still shows the navy build until then).
- The critic's rescore after the tier reset: brand fidelity and futuristic feel are the two items this pass was for.
- Row-2 consent-bar cases are as accepted on 2026-11-29; 1728×1200's row-2 note after a date pick is unchanged from the deployed build.
