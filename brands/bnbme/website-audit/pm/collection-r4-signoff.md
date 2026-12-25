# Collection (/stays/dubai/): PM sign-off on the simpler top (round 4, 2026-11-29)

**Result: accept with conditions.** The direction fits the plan and the gates, and no condition needs the art director. Nothing is built, so every mock or calculated number is a target the real build must prove.

- **Authority.** The owner's 2026-11-29 choice ("Simplify top, then patch", `collection-r3-review.md`) gave the PM approval of plan changes for this redesign. No gate or owner rule was loosened, and the senior was not needed.
- **One builder pass, then a rescore.** Under 32/40, or any item under 3: stop and go back to the owner.
- **Which file wins.** On facts and the conditions below, this file beats `DESIGN-DIRECTION.md`. On layout and CSS, the direction wins. `../source/` beats any price, date, count or home quoted anywhere. Prices come only from `stay-prices.json`.
- **Words used here.** *Measured* = from a saved file, or from the current build. *Mock* = measured in the art director's throwaway mock on 28 Nov data; nobody has repeated it. *Calculated* = worked out, not tested.

## 1. Does the direction fit the plan?

| Check | Result |
|---|---|
| Same sections, same order | Yes, all 10. The results line is now part of `filters`, whose `render()` outputs it |
| No section larger than its size | Yes. Window 240 px (limit 240.5), grid-a 1.347 (1.35), grid-b 2.87 (2.9), trust 206 px (211), area-links 392 px (396.7). The direction's 0.06 for the dates pill is its full 48 px; the plan's 0.038 is the 32 px it adds to the page |
| Pinned scroll | 0 (limit 0) |
| First phone screen | Matches the plan's `firstScreen` |
| Must-have elements | All placed. C1 is now split between `header` (H1) and `filters` (count and dates line) |
| `pm-check` | PASS, exit 0. First section to buy from starts at 0.4 screen (limit 0.8). Longest stretch with nothing to book: 0.9 (limit 1) |
| Mock pictures | Positions read off the two v4 pictures match the px tables at 390 × 844 and 1440 × 900. They do not cover any other size or state |
| Current build (28 Nov data, 390 × 844, opened offline) | The built-page numbers I checked match the direction: page 6,594 px, grid-a 1,322.7, grid-b 3.39 screens, trust 206, area-links 392, home favourites 917.8. ask-for-dates (0.777) and next-step (0.447) fit the plan |

## 2. Plan changes 1–5

| # | Decision | Old → new | Why, and what it costs |
|---|---|---|---|
| 1. Breadcrumb | **Accept** | One line at every size → from 1024 px only, at the end of the results line. `BreadcrumbList` at every size | **The playbook disagrees with itself:** §3.2 row 1 asks for a breadcrumb, but the first-screen list (§4) leaves it out. No gate covers it, and "Stays" leaves the preview. The difference is recorded in `openQuestions` |
| 2. Header size | **Accept** | `header` 0.22 → **0.285**; `dates-bar` 0.07 → **0.038** | Card top 378 px (mock), inside the plan's 380. The probe measures card top + 160 px: (378 + 160) / 844 = 0.64 (calculated, gate 0.8). **Cost:** the first card is 63 px lower than on the current build (314.8), and it misses the playbook's proposed 0.4 (the plan already allowed 0.45). With this card and row gap, the owner's bar rule at 390 × 844 needs the card top at 371–379 (calculated) |
| 3. Header motion | **Accept, with a stop rule** | `none` → **`reveal`** | The current build already has a 900 ms opening (`coll-header/section.css`), and the owner keeps Curtains Open. PM-MINDSET §4 row 22 allows an opening if the headline and button are readable within 1 s and LCP is 2.5 s or less. The area-pick change is a state change (row 23). **Conflict, recorded in `openQuestions`:** the opening is decorative and lasts 1.05 s with its 150 ms wait, and §8 row 13 warns against both. It can also wait up to 1.2 s for the view. The H1, pill and cards never wait. **Stop rule:** if `headlineByMs` is over 1,500 or mobile LCP is over 2.5 s, remove the inline script and measure again. The finished window becomes the first frame, the area-pick change stays, and the arrival floors in §4.11 no longer apply |
| 4. One "Filter & sort" button below 1024 px | **Accept** | `filters` 0.1 → **0.126**, including the results line | **The extra tap costs less than it saves.** A second row adds 52 px (44 plus its 8 px gap). The first card would start at 430 px (limit 380), and the row 1 price at 390 × 664 would end at 617.7 px (bar from 600). Both are calculated. Areas and dates stay one tap away. Map leaves the preview, so its extra tap matters less. Plum Guide also puts sort in one "Filter & Sort" control (`research/holiday-homes-references.md` §1e). **Cost:** phones no longer show the sort in use outside the sheet. There are no analytics on how often guests sort |
| 5. Section sizes | **Accept all three** | `grid-b` 2.5 → **2.9**; `trust` 0.2 → **0.25**; `area-links` 0.45 → **0.47** | **grid-b:** 8 rows of 267.7 px plus gaps come to about 2,296 px before any taller card or the button, so 2.5 screens cannot hold them. Trimming would mean fewer than the playbook's 24 cards a load. It sells, so it adds nothing to the stretch. **trust:** this is the one-column band round 3 said to keep. **area-links:** it is 12 px over, below every card. With the footer, the plan has 0.87 screen with nothing to book (gate 1) |

**Results line** (count and dates line). It had no plan row, so it is now in `filters`. The control row ends by 329 px and the results line by 370 px.

**Length.** The plan rows add up to 7.1 screens. The mock's 7.16 includes 88 px of gaps between sections and a 380 px first-visit footer, with 84 px of bottom padding that keeps it clear of the consent bar. Neither is new. The collection has no length guide.

## 3. "Refundable rate": one date rule

**Decision: hide it when check-in is near, and reword it: "✓ Has a refundable rate".**

| Evidence | Source |
|---|---|
| "Every home offers two rates." The refundable one is "Free to cancel until five days before check-in." | `content/cancellation-policy.md` |
| All 73 Dubai home pages carry the same policy line | `content/properties__*.md` |
| Nothing says if the refundable rate is sold inside five days, or **which rate the shown price is for** | Not in `source/`; both are open questions |
| 22 of the 56 priced homes start from 30 Nov to 4 Dec, so free cancellation has ended or ends today | `stay-prices.json` |

**Why reword it.** Right under a price, "Refundable rate" reads as if that price is refundable, and the source doesn't say so. The new line describes the home. It's 137.4 px wide, and 146 are available at 360. At 1100 px, 82 px are left for the widest rating (65 px). "Refundable rate offered" (150.5) and "option" (146.4) are too wide. The text widths are measured in the site's font. The space left at 1100 is calculated.

> **The rule: the line shows only when check-in is 6 or more calendar days after today.** At exactly 5 days it's hidden, because the source gives no cut-off time.
> - **Today** is the **visitor's date in Dubai** (`Asia/Dubai`), but never earlier than `crawled` in `stay-prices.json`. The first HTML uses the same function on the build date. A crawl or build date alone would go out of date. The limit stops a wrong clock from showing the line too early.
> - **Check-in on a card** is the **earlier** of its printed start date and the guest's picked check-in. If there's only one, use it. With neither (`8f022` before a pick), hide the line. Picking later dates never brings the line back under a near-date price.
> - **Check-in on the stay page and in the drawer** is the date in the dates field.
> - **When hidden:** hide the text from screen readers too, and keep the 18 px row. Never add other text.

| Where | Does the rule apply? |
|---|---|
| Collection cards, including the Riyadh cards (both start 30 Nov) | **Yes** |
| Home cards and all rails | They don't show the line. Don't add it |
| Announcement bar, both trust bands, home FAQ, stay page terms and "Things to know" | No. They state the general policy for a named rate, with no dates |
| Stay page: cancellation line under Reserve | No. It states the rule itself, word for word |
| Stay page: "25% is paid when you book" | **Yes.** It now reads "25% is paid when you book **on the refundable rate**" (300.4 px, so it fits on one line at 360). When hidden, its space stays |
| Booking drawer | **Yes**, see the next table |
| Sticky Reserve bar | No. It names no rate. Don't add one |

| Check-in, in the drawer | Rate selected | Tag (one at most) |
|---|---|---|
| 6 or more days away | Refundable, as now | "[Which rate this price is for: needs client input]", only while a price shows |
| 5 days away or less, including past dates | **None.** The guest can still pick either | "[Refundable rate inside five days of check-in: needs client input]" |
| None | **None** | The "which rate" tag, only while a price shows |

Check the rule again only when check-in changes. If that moves it inside the limit, clear a selected refundable rate. If it moves outside and nothing is selected, select refundable. Never change a non-refundable pick. A rate picked inside the limit stays until check-in changes. With no rate picked, Reserve keeps the drawer open, shows "Choose a rate" (`role="alert"`) and focuses the first rate.

**Test cases** (no dates picked unless stated; calculated from `stay-prices.json`):

| Today in Dubai | Priced Dubai cards with the line | Edge case |
|---|---|---|
| 29 Nov | 33 of 56. None in grid-a. First load: `9b526`, `e7525`, `8f32f`, `2c1ec` | `d95c1` (5 Dec) shows |
| 30 Nov | 32 | `d95c1` is hidden |
| 1 Dec | 29 | `57dfc`, `7bb17` and `8a805` (6 Dec) are hidden |
| 29 Nov, check-in picked 3 Dec | 0 | — |
| 29 Nov, check-in picked 20 Dec | 34 | `8f022` also shows. Near-date cards stay hidden |

**Most first-load cards will have a blank 18 px row** (20 of 24 on 29 Nov). The bar sums need that row, so don't remove it.

## 4. Laya

**Decision: remove "your guest whisperer, Laya" from the help block on all 7 pages that print it** (`c6fbb`, `180bc`, `0855a`, `e7525`, `6b774`, `8f32f`, `b999b`).

- **Our notes are right about the sign-off.** It appears 43 times on 26 home pages, always inside a "bnbme replied" block (all 43 checked).
- **They're incomplete about the name.** Guests also name Laya in their reviews, and several call her the host, for example "Laya was a great and helpful Host" (`c6fbb`).
- **Nothing in `source/` links her to WhatsApp.** Beside the WhatsApp button, the line suggests she answers it.
- 18 of the 25 built pages already leave it out, so this needs no new design.

Keep "[Confirm contact: needs client input]". The question for bnbme is now in `openQuestions`.

## 5. Homes and facts on the 29 Nov data

**Confirmed from the data:** 73 homes, 56 with a price, 17 on request, and 32 after the first 24. The 14 area counts, the sleeps 4+ (45), sleeps 6+ (21), 3+ bedrooms (10) and pets (45) counts, and the quotes I checked still hold.

| Fact | Old → today | Source |
|---|---|---|
| **Review total (new finding)** | 1,270 → **1,272**; `preview/src/lib/brand.js` has the old number typed in | `home.md`; `products.json` also adds up to 1,272 |
| `8f022`, the only nightly-only home | "from AED 449 a night" → **"from AED 495 a night"** | "From" is on its own page. The label in `stay-prices.json` leaves it out |
| `f937f` | Nightly price → **no price** ("Ask us for dates"), so it's in ask-for-dates | its page |
| `85e57` | No price → **AED 4,182 · 3 nights from 23 Dec**, so it's in the grid | `stay-prices.json` |
| `c6fbb` | AED 1,688 from 29 Nov → **AED 1,912 from 13 Dec** (13 Dec → 16 Dec) | `stay-prices.json` |
| `b999b` (home hero caption) | AED 2,538 from 29 Nov → **AED 6,678 from 20 Dec** | `stay-prices.json` |
| `d9ca3` (home favourite) | AED 818 → **AED 822** | `stay-prices.json` |
| Riyadh cards | AED 484 and 923 → **AED 504 and 963** | `home.md`, `stay-prices.json` |
| Priced homes | Downtown 16 → **15**. Sleeps 6+: 15 → **14** | `products.json`, `stay-prices.json` |
| Homes with a start date | 54 → **55** | `stay-prices.json` |
| Nightly prices quoted in the plan | Four hero products and the median (AED 476 → 471) updated | `products.json` |
| **First load (new finding)** | `7c2b8` and `2c1ec` join but have **no page**. `57dfc` and `b999b` leave, but **the home page links to both** | `collections.json`, `built-homes.json`, home `dist` |
| **Ratings (found while checking)** | On `46d40`, `d0c1c`, `ea034`, `8f32f`, `e33a4` and `b6606`, `products.json` is 0.01 above the home's own page (`46d40`: 4.84 and 4.83). The three of these cards I checked in `dist` (`46d40`, `8f32f`, `ea034`) show the `products.json` figure | CRO-SPEC §2 item 10: show the page figure |

`8f022` and `f937f` stay off the home rails, as the owner approved. `8f022` is never in grid-a in the first load. It comes last where a choice leaves fewer than 8 other priced homes.

**Before the owner review:** from 1 Dec, 15 priced homes show a start date that has passed, including all 8 in grid-a. The prices need refreshing first, but **nobody may run the crawler until it stops sending our project name.**

## 6. Guest limits

| Picker | Limit | Why |
|---|---|---|
| Home hero and closing search (`hero/search.js`); the dates sheet used by the home and collection pills (`dates-sheet.js`); `?guests=` links (`stays.js`) | **9** | Dubai only. A higher `?guests=` becomes 9, and the pill shows 9 |
| "Find a home" in the header (`lib/search.js`) | **9** | Its typed search covers every city, but the guest count only goes to the Dubai page |
| Home ask-for-dates form (`ask-for-dates`) | **9** | It takes any home or area, so it uses the highest city limit |
| A picker limited to one city | Dubai 9 · Riyadh 6 · Munich 6 · no city 2 | The Dubai-only pickers above are the only ones today |
| Stay page and drawer | What that home sleeps | Already done. The drawer's backup limit (`MAX_QTY`, 12) becomes the highest city limit, 9 |
| Filter sheet "Sleeps at least" | No change | Its counts come from the data, and its highest choice (8) is inside the limit |

Take every limit from `stay.sleeps` in `products.json` at build time. Never type one in. All 109 homes have the figure.

## 7. The dates line

| Guest's choice | Results line |
|---|---|
| No dates, or dates cleared | "No dates chosen, so prices show the next three available nights" (`stays__dubai.md`) |
| Dates picked | **"Dates chosen. Each price is for the nights on its card"** (277 px of the 336 at 360) |

The pill above already shows the picked dates. The direction's line ("Where nights differ, your price is on the next step") suggests there is a price for the guest's dates, which the data can't confirm. The new line is true whether or not the nights match. The plan's approved card note, "Price for your dates on the next step", stays. After a pick, show it on `8f022` too, because it has no nights to match.

## 8. Consent bar (also in the plan's `header` row)

- **The owner's rule:** a slim bar at the foot, 64 px at most, never over Reserve. **His only exception** is an overlap with **second-row prices on larger phones**. His example was 412 × 915.
- **Our recorded reading, not his words:** at 390 × 844, no price in either row is under the bar at rest. **Desktop stays clear** (also our reading).
- **First-row prices are clear** at rest, after every sort and after all 14 area picks, at 390×844, 390×664, 375×553, 360×640, 360×800, 1440×900 and 1470×840.
- **393 × 852 and 768 × 1024 were never put to him,** so his exception doesn't cover them. Both rows must be clear there at rest. In the mock, 393 × 852 clears by only 3.3 px.
- **1728 × 1117: open, not accepted.** In the mock, row 2 prices sit at 1086–1108 and the bar starts at 1053. The overlap affects windows 1087–1171 px tall (calculated). This doesn't block the build. Don't change the layout for it until the owner answers.

## 9. Builder checklist

**Start with section A.** The layout numbers only mean something on the new data. Save the results under `clients/bnbme/audit/`.

### A. Data (all pages)
- [ ] **A1 · Bug 16** · `isoFrom()` in `catalog.js` and `stayDates()` in `page-data.js`. Use one shared function: a start date before the crawl date moves to the next year. **Check:** `8ccfa` = 2027-01-11 → 2027-01-14; `9e899` = 2026-12-30 → 2027-01-02; a start date on the crawl date stays in that year. (In today's code, "Availability" is the live order and doesn't use this date. The date match and the new rule do.)
- [ ] **A2 · Item 15, rebuild on the 29 Nov source.** Don't crawl. **Check:** every price line matches `stay-prices.json`, plus "from " for `8f022`, with "Price on request" for homes without a price, as now. 73 / 56 / 17, and "Show 32 more priced homes".
- [ ] **A3 · `built-homes.json`** = the new first 24 + `c6fbb` + `57dfc` + `b999b`, **27 in all**. All photos are already on disk. **Check:** all 24 first-load cards open a local page; home's links to `57dfc` (1) and `b999b` (3) stay local; every fact on the two new pages (`7c2b8`, `2c1ec`) is checked against its own page.
- [ ] **A4 · 1,270 → 1,272** in `brand.js`, including the comment (Dubai alone: 1,263 → 1,265). **Check:** no "1,270" in any visible text in `dist`.
- [ ] **A5 · `8f022` and `f937f`** · `8f022` reads "from AED 495 a night". `f937f` is only in ask-for-dates. **Check:** neither is on a home rail. On Dubai Marina (5 priced homes), `8f022` is the last priced card.
- [ ] **A6 · Ratings** · use each home's own page figure everywhere, including structured data. **Check:** `46d40` 4.83, `d0c1c` 4.83, `ea034` 4.79, `8f32f` 4.63, `e33a4` 4.83, `b6606` 4.63.
- [ ] **A7 · Guest limits** · section 6. **Check:** every picker named there stops at its limit, `?guests=12` shows 9, and no typed-in 12 is left as a guest limit.
- [ ] **A8 · Plurals** · cards (`card.js`) and stay pages (`buy-block`). Screen readers hear "Rated 5 from 1 review", and the visible figure is `aria-hidden`. **Check:** `5f300` and `d7231` say "1 review". No "1 reviews", and no "1 rating from 1 review".
- [ ] **A9 · Footer questions** (`brand.js` `openQuestions`) · add "which rate the 3-night price is for" and "whether the site may name Laya". **Check:** both are in the footer list.

### B. Collection: the redesign and the 14 fixes
Build from `DESIGN-DIRECTION.md` §4.3, §4.4, §4.10–4.12 and §5 Collection: "Build notes", "The card", "Controls" and "Image crops". The fix numbers are the critic's.
- [ ] **B1 · Header and dates pill** · §4.3, §4.4 B and the reference CSS. **Check at 390 × 844:** H1 ends ≤ 186 px, window ≤ 240, pill top ≤ 250, card top **371–379**. The sticky bar is ≤ 56 px at every width.
- [ ] **B2 · Controls and results line** · "Controls", with the dates text from section 7. Sort and Map each take two taps below 1024 px. **Check at 390 × 844:** control row ends ≤ 329 px, results line ≤ 370. The counts update on every filter, sort and area pick, and the line changes when dates are picked and cleared. It stays on one line at 360 px. The sheet shows the sort in use, both sort controls agree, and each choice sends one `collection_sort` event. Breadcrumb from 1024 px only; `BreadcrumbList` at every size. Adding and removing filters never moves the first card.
- [ ] **B3 · Fix 1, logos** · "The card". **Check:** all 56 logos are whole at 360, 390, 768, 1024 and 1440.
- [ ] **B4 · Fix 2, area word** · `WORD_H1`. **Check:** all 14 end at ≥ 100 % stretch on one line at 390, 1024, 1440 and 1470.
- [ ] **B5 · Fix 3, column** · `--cx`. **Check:** from 768 px, the H1 box, pill, first chip, count and first card share the left edge; the window, last control and last card share the right edge. Check at 768, 1024, 1280, 1440, 1470, 1536, 1728, 1920 and 2560.
- [ ] **B6 · Fix 4, chips** · the rail's fades and scrolling. **Check:** all 14 selected chips show fully at 360, 375, 390 and 1024, and no chip is hard-cut at rest (the fades are part of the design).
- [ ] **B7 · Fix 5, taps** · "Controls", "Gaps between tap areas". **Check:** every control is ≥ 44 px tall with no overlap at 390×844, 390×664, 375×553, 360×640, 768×1024, 1024×768 and 1440×900. Also check the "Filter & sort" button with its count showing at 360.
- [ ] **B8 · Fix 6, 390 × 664** · `card__area--long`. **Check:** row 1 prices are clear for all 14 areas, and no area label wraps.
- [ ] **B9 · Fix 7, 375 × 553** · **measure this size first.** **Check:** row 1 prices end above 489 px (485 in the mock, only 4 px to spare).
- [ ] **B10 · Fix 8, steady grid** · **Check:** the grid's top is the same before and after all 3 sorts and 14 area picks, at 390, 1024, 1440 and 1470. Al Badia Hillside and Dubai Creek Harbour have no priced homes, so check the message and the request block there.
- [ ] **B11 · Fix 9, length** · **Check at 390 × 844:** grid-a ≤ 1.35 screens, trust ≤ 0.25, grid-b ≤ 2.9, ask-for-dates ≤ 0.8, next-step ≤ 0.5, area-links ≤ 0.47. Record the page length (7.16 in the mock).
- [ ] **B12 · Fix 10, card-to-home morph** · §4.4 A and the tile 1 rule. **Check:** frames at 25, 50 and 75 %, forward and Back, at 390 and 1440, for `17219`, `5f300` and `c6fbb`. The crops match and nothing spills out.
- [ ] **B13 · Fix 11, views** · "Image crops". **Check:** all six are readable, with no cut logos, at 390, 768 and 1440.
- [ ] **B14 · Fix 12, line breaks** · "The card". **Use the same no-break rule for any "+ room" text, not only "maid's room".** `85e57` ("1 bedroom + study · sleeps 3") is at least 157 px wide, but a card has 154 px at 390 and less at 360. Break it as "1 bedroom +" / "study · sleeps 3". **Check at 360 and 390:** `85e57`, `1cf4b` and `0855a`. "· sleeps N" is never alone, and no name ends in "|…".
- [ ] **B15 · Fix 13, proof line** · font-stretch 74 % up to 374 px wide. **Check:** it isn't cut off at 360.
- [ ] **B16 · Fix 14, opening** · the inline script in §4.4 B. **Check:** it plays on a first visit, and not on a second visit in the session, after Back (with the back-forward cache off), on `?area=` links or with reduced motion. For area picks, try all 14, a fast double pick and a slow image. Nothing moves 1.2 s after the last input. Apply the stop rule in section 2, row 3.
- [ ] **B17 · Contrast** · **Check:** the H1 over the photo at the 7 sizes in §4.4 B, against its targets (4.5:1 for the small line, 3:1 for the word).
- [ ] **B18 · Refundable rule** · section 3. Write one shared function. Run it at build, on load, on `pageshow`, when dates change and after every list redraw. Today a date pick doesn't redraw the list, and `applyDates` skips cards with no start date, so make sure it covers `8f022`. The Riyadh cards sit outside the grid lists, so include them too. **Check:** every test case in section 3, using a fake clock. The row is 18 px high whether the text shows or not. At 1024 and 1100 wide, the line never touches the rating. Riyadh cards show no line on 29 Nov.
- [ ] **B19 · Note on `8f022`** · **Check:** after a date pick, it shows "Price for your dates on the next step".
- [ ] **B20 · `coll-areas` text and `coll:top`** · both are in "Build notes". **Check:** the note reads "They show when no area is picked.", and the offset is 156 px, so the results line shows under the stuck pill after an area pick.

### C. Consent bar (first visit, bar showing)
- [ ] **C1 · Row 1 clear** at rest, after all 3 sorts and after all 14 area picks, at the seven sizes in section 8.
- [ ] **C2 · Both rows clear** at rest at 390×844, 393×852 and 768×1024, and at the desktop and tablet sizes: 1440×900, 1470×840, 820×1180, 1024×768, 1280×720 (row 1 clears by 7.5 px in the mock), 1280×800, 1536×864, 1920×1080 and 2560×1440.
- [ ] **C3 · Larger phones:** at 412×915, 414×896, 430×932 and 440×956, row 1 is clear. Record the row 2 overlap.
- [ ] **C4 · 1728×1117, plus 1728 wide at 1086, 1087, 1171 and 1172 tall:** record both rows. An overlap is an **open question, not a pass**.
- [ ] **C5 · After a date pick** at every C1–C3 size: row 1 is clear, and any row 2 overlap is recorded and **not accepted**. The card note can push row 2 down by up to 36 px. At 768 × 1024, row 2 prices would end near 987 px, under the bar that starts at 960 (calculated).
- [ ] **C6 · The bar** is ≤ 64 px tall and never over Reserve, on all three page types.

### D. Stay pages
- [ ] **D1 · Gallery tile 1** · add `object-position: 0 0` (direction, fix 10). **Check:** the logo is whole on `5f300`, `e8b42` and `06e17`.
- [ ] **D2 · 25% line and drawer** · section 3. **Check with the clock set to 29 Nov:** on `c6fbb` (13 Dec), the line shows with its rate and refundable is selected. On `5f300` (30 Nov), the line is hidden, its space stays and no rate is selected. Reserve asks for a rate, and only one tag shows. Move check-in across the limit both ways, clear it, and check that a non-refundable pick stays.
- [ ] **D3 · Laya** · section 4. **Check:** "guest whisperer" isn't in any page in `dist`, and "[Confirm contact: needs client input]" is still there.
- [ ] **D4 · `c6fbb` first screen** · **Check at 390 × 844 with the bar showing:** name, rating, price (AED 1,912 · 3 nights from 13 Dec), dates (13 Dec → 16 Dec), guests, Reserve and the cancellation and 25% lines are all above the bar.
- [ ] **D5 · Sticky Reserve bar** · **Check:** it's ≤ 72 px, shows the right price and names no rate.

### E. Home (accepted before the gap leak, so check it again)
- [ ] **E1 · Guest favourites gap, 30 → 6 px on phones** · delete only the two `grid-a` rules in "Where the CSS goes". **Check:** a 6 px gap, and the section is ≤ 870 px tall (917.8 now, 869.8 in the art director's test). Compare it with an earlier 6 px screenshot, if one was saved. 869.8 px is 1.03 screens, over the plan's 1.0. I'm not changing the plan for that, so report it.
- [ ] **E2 · First screen** · **Check at 390 × 844 with the bar showing:** the H1, Search (ends ≤ 550 px) and proof line aren't covered. The first card starts on screen 1, with its price by 1.2 screens. The hero caption reads AED 6,678 · 3 nights from 20 Dec and isn't cut off.
- [ ] **E3 · Rails** · **Check:** 6 priced homes in each rail, none of them `8f022` or `f937f`. The Riyadh prices and all six favourites match the 29 Nov data.

### F. Final checks, then the rescore
- [ ] **F1 · All three page types:** `sell-probe`, `sell-compare`, `cro-probe`, `motion-parity` and mobile Lighthouse 3 times each. **Check:** every gate passes, Lighthouse ≥ 90, LCP ≤ 2.5 s and CLS ≤ 0.05. Note which image is the LCP on the collection. Use saved live results only: never use `--live`.
- [ ] **F2 · Every built page:** a fact check against the 29 Nov source. "Total" never appears, no price is calculated, and no page scrolls sideways.
- [ ] **F3 · Events:** every event in `MEASUREMENT.md` works. The old conversion score (19/20) is from before `baffecb`, so **run that review again on the collection**. Also run it on a near-date stay page, because the drawer changed.
- [ ] **F4 · PM acceptance** of the collection, home and stay pages, against the plan.
- [ ] **F5 · Design rescore of the collection.** Under 32, or any item under 3: stop and go back to the owner.

## 10. Still open

| Who | Question | Blocks the build? |
|---|---|---|
| **Owner** | 1728 × 1117 (section 8). **PM recommendation: leave it.** The first row is clear and the bar goes after one tap. A fix would need a special layout just for those window heights | No, but it's neither accepted nor a pass until he answers |
| bnbme | Which rate is the shown 3-night price for? | No. The wording and a tag cover it |
| bnbme | Is the refundable rate offered inside five days of check-in? | No. The rule hides it |
| bnbme | Does Laya still work with guests, does she answer WhatsApp, and may the site print her sign-off? | No. It's removed |
| Us | Stop the crawler sending our project name, then refresh the prices | Not the build. **It blocks the owner review from 1 Dec** |

## 11. Not checked

- **Mock numbers.** I compared only the two v4 pictures with the px tables. I didn't repeat the mock's price and bar, tap area, contrast, column or area-pick checks.
- **Anything on the real build.** It doesn't exist yet. That includes the morph, Lighthouse, contrast and the opening's effect on LCP.
- **Home at 6 px.** The 869.8 px figure is the art director's. I measured only today's 917.8 px.
- **Direction text that's now out of date** (I could only change status text, and none of this blocks the build): the AED 449 and AED 893 nightly examples, "1,270" and 28 Nov prices, the "Where nights differ" line, the "✓ Refundable rate" wording, and Laya's sign-off in §4.8 and the stay page rows.

## 12. Owner answers, 2026-11-29 (question dialog, after the sign-off)

These replace the "open, not accepted" wording about 1728 × 1117 in sections 8, 9 (C4) and 10. Everything else stands. `SELL-PLAN.json` and `DESIGN-DIRECTION.md` still say "open" until the PM's acceptance step updates the plan.

| Question | Answer | What it allows, and what it doesn't |
|---|---|---|
| Desktop windows about 1087–1171 px tall (such as 1728 × 1117) | **"Leave it (Recommended)"** | Accepts the bar over **second-row** prices only, on desktop, at about those heights. Add no special layout. Still measure C4. Any desktop overlap outside that range goes back to the owner. The date-pick overlap at 768 × 1024 (C5) wasn't asked about, so it's still **not accepted** |
| Cost (the estimate was 0.8–1M tokens; the design and PM steps alone used about 1.01M) | **"Two stages (Recommended)"** | **Stage 1:** build all the fixes, then the design score (about 0.7–1M). Under 32, or any item under 3: stop and ask him. **Stage 2, only if stage 1 passes:** facts, conversion and the PM's final check (about 0.4–0.7M) |
| Crawler name | **"Use generic name (Recommended)"** | `engine/crawl/http.js` now sends `SiteCrawler/1.0`, in the engine and in this repo. Refresh prices **once**, shortly before the owner's review, not during the build. Other brand folders weren't changed |

## 13. Owner answers after the score (2026-11-29, late; question dialog)

| Question | Answer | Effect |
|---|---|---|
| Collection scored 32.5/40 (every item ≥ 3; futuristic exactly 3). Add the critic's two touches below the header? | **"Ship at 32.5 (Recommended)"** | Stage 2 only. The critic's idea (`collection-r4-critic.md` fix 1) stays on file; the owner judges the look at his review |
| After a date pick: row 2 under the bar at 768×1024 (8 of 17) and desktop windows about 1172–1191 px tall (7 of 17); the row-1 note under the bar at 1280×720 (price clear). Leave or fix? | **"Leave them (Recommended)"** | **Accepted as they are.** No layout change. These join the earlier exceptions (larger phones; desktop 1087–1171). First-row prices stay clear in all 850 states, which is unchanged |
