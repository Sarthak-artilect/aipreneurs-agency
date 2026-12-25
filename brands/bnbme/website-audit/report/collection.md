# Collection: live audit (https://bnbmehomes.com/stays/dubai)

Evidence: `audit/cro-probe/collection-live.json`, `audit/sell-probe/collection-live.json` + `collection-live.jpg` (10 tiles), `audit/lighthouse/live-summary.md`, `source/pages.json`, `source/content/stays__dubai.md`, `source/products.json`. Phone 390 × 844, 2026-11-28. Paths are under `clients/bnbme/`. "est." means read off a filmstrip tile. Stand-in category: `gifting-home-decor`, mid-catalogue gates, read for stays.

## Purpose
This is the real landing page for an area or "holiday homes in Dubai" click (`design/SELL-PLAN.json`). Dubai holds 73 of 109 homes, 56 priced. The visitor must find a home free on their dates, in their area, with room for their group, and open it.

## Content and voice
- H1 "Explore Dubai" (127 px). One line under it: "No dates chosen, so prices show the next three available nights". No count, no category word in the H1; "Holiday homes in Dubai" is only the title tag.
- Cards are well written: area, name, "1 bedroom · sleeps 2 · gym", "AED 1,433 for 3 nights", badge, rating and review count (`source/content/stays__dubai.md`).
- The price footnote sits after the first 13 cards: "Prices are the rental for 3 nights. Cleaning, VAT and the tourism fee are added before you pay." It contradicts the FAQ (`source/content/faq.md`: "The total at checkout includes the rental, cleaning, VAT and the tourism fee") and is never seen by a phone visitor in the first screens.
- Badges "Recently booked", "Guest favourite 4.8 · 52 reviews", "Last guest rated this five stars 5 · 1 reviews" come from the site; their source is not shown on the page. One review is shown as five stars with its count, which is honest.

## Visual design
Dark photo header with the H1, breadcrumb and a scrolling row of 14 area chips, then a white strip: Filter, six feature chips, Map, then single-column cards with a 270 px photo each. Clean and premium; each card costs about 0.5 screen, so the list is slow to scan.

## UX and conversion
- No dates, guests, bedrooms or price control is visible. Every price is for nights the visitor did not pick.
- Area chips are in A to Z order: "Al Badia Hillside" (1 home) comes first; Downtown (23) and Palm Jumeirah (12) later (`source/collections.json`).
- Filter sheet contents unknown (not in any saved run; `design/CRO-SPEC.md` §1).
- After a scroll, a sticky chip row stays (Metro nearby, Pets allowed, Map). There is no sticky action.
- "Sorted by availability": priced available homes first; 17 "Ask us for dates" homes after them (inferred from the 37.2-screen length against 56 priced cards).
- No trust strip, cancellation line or help-choosing block.
- 10 tap targets under 44 px (chips 38 px high, "Cookie preferences" 115 × 18).

## Technical SEO
- Title "Holiday homes in Dubai · bnbme Holiday Homes", good; meta specific ("hotel-standard cleaning, self check-in ... Book direct, no platform fee"); canonical set (`source/pages.json`).
- og_image null. One H1; headings are only "Explore Dubai" and shell headings. 13 images, 1 missing alt. BreadcrumbList, ItemList (30 of 73 homes), LodgingBusiness.
- 14 area pages are linked from the page (good internal links).

## Performance
| Metric | Mobile | Desktop |
|---|---|---|
| Performance | 97 | 100 |
| LCP | 2.6 s (the LCP image has `loading="lazy"`) | 0.5 s |
| TBT | 30 ms | 0 ms |
| CLS | 0 | 0 |
| Weight | 0.5 MB (527 KiB) at load; the list grows as it is scrolled (37.2 screens) | 0.4 MB |
| Console errors | none | none |
Source: `audit/lighthouse/live-collection-mobile.json`. LCP is over 2.5 s because the first card photo is lazy-loaded.

## Sell path
Judged against `gifting-home-decor` collection gates. Checked against `audit/sell-probe/collection-live.jpg`.

| Measure | Measured | Limit | Result | Filmstrip check |
|---|---|---|---|---|
| First card (screens down) | 0.6 (card top + 160); card top est. 384 px = 0.46; first price at 732 px = 0.87 (cro) | ≤ 0.8 | Pass | Tile "screen 1": photo starts below the chip rows, price under the banner edge. Confirmed |
| Homes in the first 3 screens | 5 | ≥ 6 | **Fail** by 1 | Tiles screen 1 to 3: cards 1 to 5 clear; card 6 ("Charming 2BR", Business Bay) shows only its photo's last ~100 px at the foot of screen 3 (est.), so the probe does not count it |
| 4th home at screen | 2.1 | no collection gate (info) | Noted | Tile screen 3 holds card 4 |
| Longest stretch with nothing to buy | 2.5 screens (28 to 30.5), cut off | ≤ 1 | **Fail**, and understated | Probe flagged `truncated: true`: the run stopped at 30.5 of 37.2 screens; the 56 cards it counted are the priced homes only, so the tail is the 17 "Ask us for dates" cards plus the "Show more" end; likely 8 or more screens (inferred; the strip holds only 10 tiles) |
| Cards per screen | 1 column, 1 full card in screen 1 | playbook §9: 2 columns, ≥ 2 full cards in screen 1 | Fail (info) | Tiles show one card per row |
| Scroll pinned | 0 | 0 | Pass | none |
| Headline readable | 675 ms | ≤ 1,500 ms | Pass | Tile "1 s" shows "Explore Dubai" |
| Product pictures | 56 painted, 0 late, 0 never | 0 never | Pass | |
| Page length | 37.2 screens, truncated | guide only | Noted | 73 homes in one column |

Three probe misreads (named in `audit/sell-probe/product-live-overlay.json`; the first and third do not change this page's numbers):
1. cro-probe home: first CTA reported at 2,909 px; the Search button is at 578 px (home page).
2. sell-probe home, collection, product: the first-screen button read at 0.9 s is the consent banner's "Essential only", not a page button. Here the readability check is therefore of the banner; the headline "Explore Dubai" at 675 ms is real.
3. sell-probe and cro-probe product: the price and Reserve in the fixed bar are not counted, and neither probe reports the banner covering them (product page).
Also read with care (not among the three): the stretch figure is a cut-off run (above); "56 cards" is priced cards, not 73; cro-probe's "no CTA found" is correct, since the cards are the action.

## Category fit
Proof ladder (§5): customer photos not on cards (rating, count and badge only); size answered on every card ("1 bedroom · sleeps 2"); cancellation promise absent; maker and licence absent; the 4.8 aggregate absent. Objections (§6): "Is it free on my dates" open (no dates control); "What does it really cost" half answered, at the foot of the list; "There is too much here" answered by chips and Map only: 73 homes, no bedroom or price door visible; "I need it for a group" open (no guests or bedrooms).

## Conversion baseline (20-point checklist)
| # | ★ | Score | Evidence |
|---|---|---|---|
| 1 | ★ | 0.5 | H1 "Explore Dubai" has no category word; breadcrumb "Stays" and cards explain |
| 2 | ★ | 1 | Cards are the one action; no competing CTA |
| 3 | | 0 | cro: "no CTA found", no sticky CTA |
| 4 | | 0.5 | "Show more homes" states the outcome; cards have no verb |
| 5 | ★ | 0.5 | Card ratings only on some; no aggregate or licence line |
| 6 | | 0.5 | Fee note at the foot of the list only |
| 7 | | 1 | Price on the first card at 732 px |
| 8 | | 0 | No cancellation line |
| 9 | ★ | 1 | No form on the page |
| 10 | | 1 | WhatsApp in menu and footer (`source/navigation.json`) |
| 11 | ★ | 1 | No invented figures found; badge sources unverified (note) |
| 12 | | 0.5 | Phone header has no search |
| 13 | | 0.5 | Good card; price for unpicked nights; 17 unpriced |
| 14 | | 1 | Awarded (not a product page) |
| 15 | | 0.5 | Lighthouse 97 but LCP 2.6 s |
| 16 | | 0.5 | 10 targets under 44 px |
| 17 | | 0.5 | Chips, Filter, Map; no dates, guests, bedrooms, price visible |
| 18 | | 0.5 | Ends in unpriced cards |
| 19 | ★ | 0.5 | Booking step not on this page; no `data-track` hooks |
| 20 | | 0.5 | a11y 96; `color-contrast` fails |
**Total 12 / 20. ★ below 1: items 1, 5, 19.**

Must-have elements: have C3, C4, S5 · partial C1, C2, C6, C8, S2, S3, S4, S6, S7, S8, S10 · missing C5, C7, C9, S1, S9. Item-by-item with px: `design/CRO-SPEC.md` §4.

## Issues
| ID | Severity | Issue and evidence | Fix |
|---|---|---|---|
| C-1 | Critical | No dates or guests field; every price is for "the next three available nights" (`source/content/stays__dubai.md`) | Dates and guests bar at the top that reprices each card as "AED X for N nights" |
| C-2 | High | 5 homes in 3 screens (gate 6), one card per row, 14 chips and a filter strip above | Denser cards (two-up or compact), area chips ordered by home count |
| C-3 | High | Unpriced cards at the tail; stretch ≥ 2.5 screens (cut off) | Keep "Ask us for dates" homes below the priced list with a WhatsApp action, and cap the run |
| C-4 | High | Filter sheet unknown; no bedrooms or price chip visible | Bedrooms and price filters with counts beside the feature chips (confirm what the sheet holds first) |
| C-5 | Medium | No trust strip or cancellation line; fee note at the foot says rental only | One line after row 3: free cancellation until five days, no platform fee; fee wording after the owner answers (`design/CRO-SPEC.md` §2) |
| C-6 | Medium | H1 "Explore Dubai", no count | H1 names holiday homes in Dubai and the count |
| C-7 | Medium | LCP image lazy-loaded; og_image null; 10 small targets | Load the first card photo eagerly; set og_image; 44 px chips |
| C-8 | Low | "Show more homes" with 13 cards per load against a 73-home list | Load 24 per step and keep position on Back |
