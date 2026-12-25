# Home: live audit (https://bnbmehomes.com/)

Evidence: `audit/cro-probe/home-live.json`, `audit/sell-probe/home-live.json` + `home-live.jpg` (filmstrip) + `home-live-first-screen.png`, `audit/lighthouse/live-summary.md`, `source/pages.json`, `source/content/home.md`. Phone 390 × 844, 2026-11-28. Paths are under `clients/bnbme/`. "est." means read off a filmstrip tile (one tile = 844 px). Stand-in category: `gifting-home-decor`, mid-catalogue gates, read for stays (`design/SELL-PLAN.json`).

## Purpose
Brand search and past Airbnb or Booking.com guests land here (assumed, `design/SELL-PLAN.json`). The visitor must pick a place and dates and reach a priced home. The page also sells to owners ("Your home, earning more than a long lease").

## Content and voice
- Warm, hotelier voice, short and plain: "Hoteliers, not landlords", "A person, in minutes", "Better booked direct" (`source/content/home.md`). This is the keep-list voice.
- The H1 "Stay somewhere worth the journey" is a mood line (182 px). The category is only in the sub-line "Luxury holiday homes in Dubai, Riyadh and London, looked after by hoteliers."
- The promise names London; London has 0 homes (`source/missing.md`). The "Three cities" block shows Dubai, Riyadh and Munich.
- Proof is real and sourced: "4.8 from 1,270 guest reviews" (est. 675 px), six quotes. The first quote (Bijan, shown with a 5) is a complaint about wifi and water leakage.
- No price, fee or cancellation wording anywhere on the page.

## Visual design
Full-bleed dark photo hero with a white search card (Where, When, Bedrooms, Search) and four proof lines; light rails; city tiles; cream cards. Serif headline with an italic gold "journey" works for a premium tier. The hero photo carries a slow Ken Burns movement (LCP element class `ken-burns`, `audit/lighthouse/live-home-mobile.json`). The gold-on-white labels and gold button fail the contrast audit (`color-contrast` score 0).

## UX and conversion
- First screen: Search button at 578 px (`audit/sell-probe/product-live-overlay.json`), one clear action. The consent banner (681–832 px, 151 px) covers proof lines two to four and the lower hero on every first visit.
- Search asks for bedrooms, not guests. "Search" with nothing entered opens `/stays` whose first card is a Riyadh home.
- Rails show priced cards with a size line and rating badge. Munich rail: four cards, all "Price on request".
- No sticky bar, no FAQ, no cancellation line, no guest capture. The page ends on the owner lead form.
- Tap targets under 44 px: 5 (AED selector 72 × 36, banner buttons 38 high, "Cookie preferences" 115 × 18).

## Technical SEO
- Title "bnbme · Luxury holiday homes by hoteliers in Dubai, Riyadh and London": names the category but promises London. Meta description repeats it (`source/pages.json`).
- og_image null, canonical missing, one H1, 4 H3 reasons, 15 images with 0 missing alt. Structured data: ItemList, LodgingBusiness.
- Lighthouse SEO 100 (`audit/lighthouse/live-home-mobile.json`).

## Performance
| Metric | Mobile | Desktop |
|---|---|---|
| Performance | 98 | 100 |
| LCP | 2.4 s (hero image, animated) | 0.6 s |
| TBT | 20 ms | 0 ms |
| CLS | 0 | 0 |
| Weight | 0.6 MB (604 KiB) | 0.6 MB |
| Console errors | none | none |
| Failing audits | `color-contrast`, `label-content-name-mismatch`, `bf-cache` | same |
The live site is fast; the new page must not fall behind (`audit/lighthouse/live-summary.md`).

## Sell path
Judged against `gifting-home-decor` mid-catalogue gates (the probe ran with the default gates; the numbers below are re-judged). Each number is checked against `audit/sell-probe/home-live.jpg`.

| Measure | Measured | Limit | Result | Filmstrip check |
|---|---|---|---|---|
| First priced home (screens down) | 1.5 (card top + 160 px); the price line itself "AED 1,433" at 1,424 px = 1.69 | ≤ 1.7 | Pass, by 0.01 on the price line | Tile 2: card top est. 1,090 px, price at the bottom of the tile. Confirmed |
| Homes in the first 3 screens | 6 (4 Dubai rail cards, 2 priced Riyadh); counts swipe-rail cards | ≥ 6 | Pass by the rule; thin by eye | Tile 2 shows 1 full card and the edge of a second; tile 3 one Riyadh card. 5 of the 6 need a swipe. Unpriced Riyadh and Munich cards not counted |
| 4th home at screen | 1.5 (same rail row as the first) | ≤ 3 | Pass by the rule | The 4th card is the 4th swipe, not 1.5 screens of scroll |
| Longest stretch with nothing to buy | 7.0 screens (2.5 to 9.5) | ≤ 1.5 | **Fail** | Tiles screen 4 to 8 (the last the strip holds) red: Munich cards ("Price on request"), city tiles, reasons, quotes, owner block |
| Page length | 11.1 screens | guide 11 | Over the guide by 0.1; a guide, never a fail | Strip ends in the footer at 9,397 px (cro) |
| Scroll pinned | 0 screens | 0 | Pass | No tile shows a held screen |
| Sticky buy bar | none | n/a | Noted | none in any tile |
| Headline readable | 946 ms | ≤ 1,500 ms | Pass | Tile "1 s" shows the headline |
| Product pictures | 4 painted, 0 late, 0 never | 0 never | Pass | Rail photos are painted in tiles 2 and 3 |
| Share of scroll stops with something to buy | 16% | n/a | Noted | Green only on tiles 2 and 3 |

Three probe misreads (named in `audit/sell-probe/product-live-overlay.json`):
1. cro-probe reported the home's first CTA at 2,909 px ("01 Dubai Explore homes"). The real Search button is at 578 px.
2. sell-probe read the consent banner's "Essential only" as the first-screen button (home, collection, product), so "headline and a button readable at 0.9 s" is true of the banner.
3. On the product page neither probe counts the price and Reserve in the fixed bar, and neither notices the banner covering it (see `product.md`).
Also read with care: cro-probe's "no overlay within 8 s" ignores the consent banner, which is on screen from load.

## Category fit
Proof ladder (`library/pm/categories/gifting-home-decor.md` §5), read for stays:
| Proof (rank) | Live home |
|---|---|
| 1 Customer photos | Not answered: six text quotes, no guest photos |
| 2 Size and an in-scale image | Not answered on home: cards say "1 bedroom · sleeps 2 · gym" |
| 3 Packing and replacement promise | Partly: "Cleaned to a hotel standard", "every stay covered"; no cancellation line |
| 4 Craft, maker | Answered: "Hoteliers, not landlords" (est. 4,420 px) |
| 5 Safety marks | Answered: "DTCM licensed, every home registered" (est. 700 px) |

Objections (§6): "Does it look like the photo, will it fit us" half answered (photos, sleeps); "Will it be ready when we land" open (self check-in is on the product page only); "What if plans change" open on home; "There is too much here" answered only by a 3-field search; "I need it for a team" open (blog only).

## Conversion baseline (20-point checklist, `engine/templates/CRO-CHECKLIST.md`)
| # | ★ | Score | Evidence |
|---|---|---|---|
| 1 | ★ | 0.5 | H1 at 182 px is a mood line; category in sub-line; London promised |
| 2 | ★ | 1 | One solid Search button (578 px) |
| 3 | | 0.5 | CTA in first screen; no sticky; 7-screen stretch |
| 4 | | 0.5 | "Search" states no outcome |
| 5 | ★ | 1 | "4.8 from 1,270 guest reviews", DTCM line within 100 px of the button (`source/content/home.md`) |
| 6 | | 0.5 | Cleaning, licence, WhatsApp answered; fees and cancellation not |
| 7 | | 0.5 | First price at 1,424 px, after the ask |
| 8 | | 0 | No cancellation line near the action |
| 9 | ★ | 0.5 | Search has no guests field; owner form shows no consent line in `source/content/home.md` |
| 10 | | 1 | WhatsApp with prefilled message, email (`source/navigation.json`) |
| 11 | ★ | 0.5 | London promised in title, meta, hero; 0 homes |
| 12 | | 0.5 | Menu short, but phone header has no search |
| 13 | | 0.5 | Cards carry size line, price, rating; price is for unpicked nights; 4 Munich cards unpriced |
| 14 | | 1 | Awarded (not a product page) |
| 15 | | 1 | Lighthouse 98, LCP 2.4 s |
| 16 | | 0.5 | 5 targets under 44 px (cro) |
| 17 | | 0.5 | Search, no area or price doors |
| 18 | | 0.5 | Munich "Price on request"; ends on the owner pitch |
| 19 | ★ | 0.5 | Search step exists; no `data-track` hooks (cro `tracked.count` 0) |
| 20 | | 0.5 | a11y 96; `color-contrast` fails |
**Total 12 / 20. ★ below 1: items 1, 9, 11, 19.**

Must-have elements (`library/conversion/PAGE-ESSENTIALS.md`): have H2, H4, H5, S5 · partial H1, H3, H6, H7, H10, H11, S2, S3, S4, S6, S7, S8, S10 · missing H8, H9, S1, S9. Item-by-item with px: `design/CRO-SPEC.md` §4.

## Issues
| ID | Severity | Issue and evidence | Fix |
|---|---|---|---|
| H-1 | Critical | 7.0 screens with nothing to buy (screens 2.5 to 9.5; gate 1.5), `audit/sell-probe/home-live.json` | Priced Dubai rails by area (Palm Jumeirah, Downtown, Dubai Marina) between the proof blocks; Munich and the owner block below the last priced rail |
| H-2 | High | H1 names no category or city; London promised, 0 homes (`source/missing.md`) | H1 names holiday homes and the city that sells (Dubai: 73 homes, 56 priced); drop London until it has homes |
| H-3 | High | Search asks bedrooms, not guests; empty Search lands on a Riyadh card (`product-live-overlay.json`) | Where, dates, guests; empty Search lands on Dubai |
| H-4 | High | Banner covers 151 px of the first screen and 3 of 4 proof lines | Slim bar at the foot that never covers the hero or a buy bar (owner question) |
| H-5 | Medium | Munich rail: 4 cards "Price on request" | "Request to book on WhatsApp" label on those cards, below the priced rails |
| H-6 | Medium | Proof block opens on a complaint (Bijan, 5) | Lead with verbatim praise that names a bookable home |
| H-7 | Medium | Page ends on the owner pitch; no FAQ, sticky bar or guest closing CTA | Close on a dated search; owner block last |
| H-8 | Medium | No cancellation or fee line (`source/content/cancellation-policy.md`) | Add "Free to cancel until five days before check-in" to the trust strip once the owner confirms the rate scope |
| H-9 | Low | og_image null, no canonical, title promises London | Set all three |
| H-10 | Low | Contrast, 5 small targets, animated LCP image | Raise contrast, 44 px targets, static first frame |
