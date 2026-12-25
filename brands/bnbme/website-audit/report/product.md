# Product: live audit (Beachfront 1BR Apartment at Palm Jumeirah)

URL: https://bnbmehomes.com/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb. Evidence: `audit/cro-probe/product-live.json`, `audit/sell-probe/product-live.json` + `product-live.jpg` + `product-live-overlay.json` + `product-live-first-screen-cookie.png` / `-no-cookie.png`, `audit/lighthouse/live-summary.md`, `source/pages.json`, `source/products.json`, `source/content/properties__1-bedroom-apartment-palm-jumeirah-dubai-c6fbb.md` (the "hero page"). Phone 390 × 844, 2026-11-28. Paths are under `clients/bnbme/`. "est." means read off a filmstrip tile (tile N starts at (N-1) × 844 px).

## Purpose
An ad for this home, or a Google visit, lands here. The visitor needs to know, in the first screen, what the nights cost, that their dates are free, and that they can reserve. Stand-in category `gifting-home-decor` read for stays: dates and guests are the variant, check-in and the address line the delivery promise, the cancellation rule the returns line, payment timing the payment marks.

## Content and voice
- Strong factual page: 1 king bed, 3 guests, 1 bathroom, "Pets welcome", 52 amenities, "Self check-in: A code sent to you, so arrive whenever your flight lands", "Exact address is sent once the booking is paid", "Cleaned to a hotel standard" (hero page).
- Proof: "4.71 · 69 reviews" (`source/products.json`), six of 50 reviews shown with platform and date, and host replies signed "your guest whisperer, Laya". The reviews are the strongest asset on the page.
- The description is generic marketing copy ("Stylish 1-Bedroom Apartment ... Relaxing Palm Jumeirah Retreat"), six paragraphs of similar claims, with no square metres. The description ends "Call us: +97180026263 Email us: reservations@bnbme.me", which conflicts with the footer contacts (`design/CRO-SPEC.md` §2).
- The price block reads "AED 1,688 for 3 nights, next available from 29 Nov" and never says what it includes. Policies are right but late (see Sell path).

## Visual design
Clean, bright and premium for the tier: tall dusk beachfront hero photo (275–567 px), serif title, cream chips and cards, a gold Reserve button. Good hierarchy; the gallery is 292 px tall so it does not push content out. The long run from the gallery to the price (amenities, sleeping, map) puts the buy block 3.4 screens down.

## UX and conversion
- First screen (no banner): breadcrumb, eyebrow, H1 at 164 px, rating at est. 245 px, photo, four chips at est. 600–680 px, the self-check-in card at est. 690 px, and the bar at 779–845 px (`product-live-first-screen-no-cookie.png`).
- First visit: the consent banner (fixed, 681–832 px, z-index 50) covers the bar (779–845 px, z-index 30). The visitor sees neither price nor Reserve until they answer (`product-live-overlay.json`, `product-live-first-screen-cookie.png`).
- In flow: price "AED 1,688" at 2,847 px (3.4 screens), Check in / Check out / Guests at est. 2,966–3,042 px, "Check availability" at 3.7 screens (3,123 px), "Pick dates here or on the next step". The bar says "Reserve", the in-flow button says "Check availability".
- Under the button: "DTCM licensed · every stay covered" and "A person on WhatsApp at any hour" (good), but no cancellation, no fees, no payment timing.
- Cancellation sits at est. 5,720 px (6.8 screens): "Free to cancel until five days before check-in on the refundable rate. The non-refundable rate is not refunded." Check-in "In from 16:00, out by 11:00" at est. 5,900 px; the house-rules FAQ with the AED 15 tourism fee and the pet fee at est. 6,320–6,430 px.
- Guests default to "2 guests" while the home sleeps 3.
- 9 tap targets under 44 px, e.g. "Show more" 76 × 20, "AED" 72 × 36 (cro).

## Technical SEO
- Title "bnbme | Beachfront 1BR Apartment at Palm Jumeirah · bnbme Holiday Homes" repeats the brand. Meta description is the first lines of the listing, cut off with "o…" (`source/pages.json`).
- Canonical set; og_image is the hero photo (good); one H1; 7 content H2 sections; 22 images, 0 missing alt.
- Structured data: BreadcrumbList, VacationRental + Accommodation, LodgingBusiness. Lighthouse SEO 100.
- Internal links: breadcrumb to Stays, Dubai and Palm Jumeirah; "Other homes in Dubai · See all".

## Performance
| Metric | Mobile | Desktop |
|---|---|---|
| Performance | 96 | 100 |
| LCP | 2.7 s (hero photo; over the 2.5 s target) | 0.7 s |
| TBT | 80 ms | 0 ms |
| CLS | 0 | 0 |
| Weight | 0.9 MB (917 KiB); third-party code blocked the main thread for 10 ms | 0.9 MB |
| Console errors | React error #418 (server and browser text differ; likely the date-dependent price) on desktop and phone | same |
Source: `audit/lighthouse/live-product-mobile.json`, `audit/cro-probe/product-live.json`.

## Sell path
Judged against the `gifting-home-decor` product gate: price and Reserve inside 844 px. Checked against `audit/sell-probe/product-live.jpg` and the two first-screen shots.

| Measure | Measured | Limit | Result | Filmstrip check |
|---|---|---|---|---|
| Price inside the first 844 px, first visit | In-flow AED 1,688 at 2,847 px; the bar's price at 779–845 px is under the banner | inside 844 | **Fail** | Tiles 1 to 3 show "buy bar only"; the banner hides it (`product-live-first-screen-cookie.png`) |
| Price inside 844 px, after the banner is answered | Bar at 779–845 px shows "AED 1,688 · for 3 nights · add dates · Reserve" | inside 844 | Pass in the bar (bottom edge 845 px, 1 px past the line) | `product-live-first-screen-no-cookie.png` |
| Reserve inside 844 px, first visit | Bar covered; in-flow "Check availability" 3.7 screens (3,123 px) | inside 844 | **Fail** | Tile screen 4 (green): the button in flow |
| Reserve inside 844 px, after consent | Bar button at est. 800–830 px | inside 844 | Pass | no-cookie shot |
| Dates and guests fields inside 844 px | est. 2,966–3,042 px (3.5 screens) | inside 844 (stays reading of the variant) | **Fail** | Tile 4: Check in / Check out / Guests under the price |
| Rating by screen | 245 px = 0.29 | ≤ 1 | Pass | Tile 1 |
| Check-in line by screen (delivery-date stand-in) | Self-check-in card at est. 690 px = 0.82; times at est. 5,900 px | ≤ 1.3 | Pass for self check-in; times fail | Tile 1 card; tile 8 times |
| Cancellation line | est. 5,720 px = 6.8 screens | near the button | Fail (policy line) | Tile 7 |
| Scroll pinned | 0 | 0 | Pass | none |
| Headline readable | 923 ms | ≤ 1,500 ms | Pass | Tile "1 s" |
| Product pictures | 4 painted, 0 late, 0 never | 0 never | Pass | |
| First "other home" card | 8.7 screens | rail by screen 3 (playbook §3.4) | Fail (info) | Not in the strip (10 tiles reach screen 8); run steps at 6,752 px and below show the cards |
| Page length | 10.7 screens | guide 11 | Pass | |

Three probe misreads (named in `product-live-overlay.json`):
1. cro-probe home: first CTA reported at 2,909 px; the Search button is at 578 px (home page).
2. sell-probe home, collection, product: the first-screen button read at 0.9 s is the consent banner's "Essential only". On this page the CTA time of 923 ms belongs to the banner.
3. sell-probe and cro-probe product: the price and Reserve in the fixed bar are not counted ("no price inside the first 844 px", "no buy button found", `firstBuy` 3.7 screens), and neither probe says the banner covers them. The truth is two-part: covered on a first visit, visible after the answer.
Also read with care (not among the three): the probes ran with the default gates, not `gifting-home-decor`; the sell-probe "first product" of 8.7 screens is the other-homes rail, not this home.

## Category fit
Proof ladder (§5), read for stays:
| Proof (rank) | Live product page |
|---|---|
| 1 Customer photos | Not answered: verbatim text reviews, no guest photos |
| 2 Exact size and an in-scale image | Partly: bedrooms, beds, sleeps, amenities, a bed photo; no m² |
| 3 Packing and replacement promise | Partly: "every stay covered", "Cleaned to a hotel standard"; the cancellation rule is late |
| 4 Craft, maker | Partly: "Checked before every stay by hoteliers, not landlords", a named host in replies |
| 5 Safety marks | Answered: "DTCM licensed · every stay covered" beside the button |

Objections (§6): "Does it look like the photo" answered (72 photos, reviews); "Will it be ready when I land" answered (self check-in, 16:00) but the times are far down; "What if plans change" answered at 6.8 screens, not at the button; "What does it really cost" open (fee conflict, no inclusion line); "Can I bring the dog" answered late (pet fee at est. 6,320 px); "I need it for a team" open.

## Conversion baseline (20-point checklist)
| # | ★ | Score | Evidence |
|---|---|---|---|
| 1 | ★ | 0.5 | What and for whom are clear (H1 164 px, chips); the next step is under the banner on a first visit |
| 2 | ★ | 1 | One action: Reserve / Check availability |
| 3 | | 0.5 | Sticky bar exists (66 px) but hidden on a first visit; in-flow button at 3.7 screens |
| 4 | | 0.5 | "Reserve" and "Check availability" for one action; the price is for unpicked dates |
| 5 | ★ | 1 | "4.71 · 69 reviews" beside the title and the buy block; DTCM line under the button |
| 6 | | 0.5 | Sleeping, amenities, check-in answered; fees and cancellation late |
| 7 | | 0.5 | Price at 2,847 px in flow; in the covered bar before |
| 8 | | 0 | No cancellation line under the button |
| 9 | ★ | 1 | Three labelled fields, "Pick dates here or on the next step" |
| 10 | | 0.5 | WhatsApp line in the buy block; second phone and email in the description conflict (`design/CRO-SPEC.md` §2) |
| 11 | ★ | 1 | Rating, count, reviews match `source/products.json` |
| 12 | | 0.5 | Phone header: currency and menu, no search |
| 13 | | 0.5 | "Other homes" cards: size line, price; price is for unpicked nights |
| 14 | | 0 | First visit: only name and rating; price, Reserve and dates not usable (est. 0.5 after consent) |
| 15 | | 0.5 | Lighthouse 96, LCP 2.7 s, React error #418 |
| 16 | | 0.5 | 9 targets under 44 px |
| 17 | | 0.5 | Breadcrumb and "See all"; no search in the header |
| 18 | | 1 | Ends on other homes and a footer; the picker is never disabled |
| 19 | ★ | 0.5 | Reserve step exists (not opened); no `data-track` hooks |
| 20 | | 0.5 | a11y 97; `color-contrast` fails |
**Total 11.5 / 20. ★ below 1: items 1 and 19.**

Must-have elements: have P1, P2, P3, P4, P7, P13, P14, P15, P16, P17, S5 · partial P5, P6, P8, P10, P11, P18, P19, S2, S3, S4, S6, S7, S8, S10 · missing P9, P12, S1, S9. Item-by-item with px and the stays reading of P5, P6, P10, P11, P12: `design/CRO-SPEC.md` §4.

## Issues
| ID | Severity | Issue and evidence | Fix |
|---|---|---|---|
| P-1 | Critical | Consent banner (681–832 px, z 50) covers the Reserve bar (779–845 px, z 30) on every first visit (`product-live-overlay.json`) | Slim consent bar that never covers the buy bar (owner question) |
| P-2 | Critical | Price at 2,847 px, dates and guests at est. 2,966 px, "Check availability" at 3,123 px; gate: inside 844 | Price for the dates, dates and guests and Reserve inside the first 844 px under a shorter gallery |
| P-3 | High | What "AED 1,688 for 3 nights" includes is unsettled: FAQ, collection footnote and house rules disagree (`design/CRO-SPEC.md` §1 and §2) | One line under the price once the owner answers; until then "rental for the next three nights from 29 Nov, cleaning, VAT and tourism fee added at checkout" |
| P-4 | High | Cancellation at est. 5,720 px; the 25% deposit rule only on `/cancellation-policy` | Verbatim cancellation line and "25% now, the rest five days before check-in" under Reserve |
| P-5 | High | Damage hold has no amount; pet fee (USD 100 + AED 1,000) and AED 15 a night fee sit at est. 6,320 px and on 5 and 2 of 109 pages | A "Fees and holds" row near the button, from the owner's answers |
| P-6 | Medium | Generic description; no m²; second phone and email in the text | Short factual summary first; confirm contacts |
| P-7 | Medium | "Reserve" vs "Check availability"; guests default 2 while the home sleeps 3 | One verb, "Reserve · AED X for your dates"; default to the group size from the search |
| P-8 | Medium | React error #418 on every load (`audit/cro-probe/product-live.json`) | Do not reproduce; render the date-dependent price on the client only |
| P-9 | Low | Title repeats the brand; meta cut off at "o…" | "Beachfront 1BR on Palm Jumeirah · bnbme" and a written 150-character meta |
| P-10 | Low | LCP 2.7 s; 9 small targets ("Show more" 76 × 20) | Preload the hero photo; 44 px targets |

## Preview fix round 1: probe misreads (recorded, page not changed for them)
- **cro-probe 14, "no buy button found":** the probe only knows "Add to bag" / "Buy now". sell-probe finds "Reserve · AED 1,688" at 540 px (0.64 of the 844 px screen), clear of the consent bar. A probe misread, not a page fault. Price at 440 px.
- **cro-probe 19★, bag drawer:** the probe looks for the words "total" and "checkout"; a stays store must not print "total" and its drawer button is "Reserve". The drawer opens with its line item, dates, guests and "Price for your stay" (label added) and "Reserve · AED 1,688". Ask the engine owner to let the probe accept a stays drawer (price line + Reserve).
- **Bathrooms (1 or 1.5):** one visible tag in highlights; the details summary keeps the count and relies on the footer list. **Review quoting permission:** left to the footer list (the phone cap is 3 placeholder tags above the footer: folio, bathrooms, host-help contact).
