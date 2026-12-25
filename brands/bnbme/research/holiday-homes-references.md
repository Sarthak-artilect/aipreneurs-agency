# Holiday-Home Web References: bnbme

Researched 2026-11-28 (Chrome, 390 x 844 phone, read-only, polite sequential requests, no login, no gating bypassed). 7 stay sites measured, 13 design references (10 award-listed, 3 price peers) and 4 stay leaders in a UX table.

**Why this file exists.** `design/SELL-PLAN.json` runs bnbme on the `gifting-home-decor` playbook as a stand-in. Its §10 benchmarks are gift stores, so none of them is used here. Every number below is measured on holiday-home sites.

**How each claim was checked**
- **Sell numbers** come from `engine/tools/sell-probe.js` (JSON + filmstrips in `research/sell-benchmarks/`) and a second script of mine (`dom-check-<site>.json`, same folder) that reads card positions and px tops from the DOM. The probe is tuned to `/properties/` links and a currency sign before the number, so it **misread most of these sites**. Every number below was checked against the filmstrip image; where the probe was wrong the Notes column says so.
- **Award claims** were read from each site's Awwwards page by curl on 2026-11-28 (heading line with badge and date, og:description). On-screen behaviour was read from a 4-screen phone capture of the live site, so it is **verified (live capture)**. What Awwwards names but I did not see is **unverified**.
- **Prices** come from the page. None of these stores is Shopify, so there is no `/products.json`.
- "First priced home" is measured two ways where it matters: the card's top and the line that carries its price (price sits under the photo, so it lands later than the card).

---

## 1. How the category sells (measured)

Screen = 844 px. "Homes in first 3 screens" counts cards with at least 100 px showing inside screen 3. A horizontal rail counts as 1 visible card + peek. "Nothing to book" = no home card, no price, no Reserve-type button and no sticky bar. bnbme is the last row of each page type.

### 1a. Home pages

| Store | Country | First priced home at screen | Homes in first 3 screens | 4th home at screen | Longest stretch with nothing to book | Length | Pinned scroll | Sticky bar | Notes (probe misreads) |
|---|---|---|---|---|---|---|---|---|---|
| Frank Porter | UAE | card 2.3 (1,904 px), price line ~2.6 | 1 (rail of 12) | rail only | 7.5 screens (after the rail to the end) | 10.3 | 0 | none | Probe read 0 homes and "DECLINE" as a sticky bar: that is the cookie banner (692 to 844 px). Hero is a search card at 462 to 642 px |
| Deluxe Holiday Homes | UAE | no price on home; first villa card 3.8 (3,234 px) | 0 | 5.3 | 4.2 | 10.9 | 0 | none (chat bubble only) | Probe read 0 homes: cards link `/properties/` but the price glyph is the new dirham sign. Villas on the home are Sharm and Fujairah, not Dubai |
| Nasma Luxury Stays | UAE | no price anywhere; first card 0.5 (452 px) with Book Now | 5 | 2.1 | 0.5 | 10.6 | 0 | none | Home is the results list under a search form. Length is lazy-loaded, so the DOM saw 5.5 and the probe 10.6 |
| Plum Guide | UK, global | no home cards on the page | 0 | none | 11.8 (search form only) | 11.8 | 0 | none | Rails link to destinations ("View homes in London"), not to homes. Cookie notice sits at 760 to 828 px |
| Kasa | US | no price; first property card 1.3 (1,116 px) | 1 + peek | none | ~10 | 12.0 | 0 | none | Probe said 6.5: it counted city tiles. Cookie card covers the bottom 130 px |
| onefinestay | UK, global | no price on home; first rail card 1.1 (900 px) | 1 + peek | rails only | 5.2 | 15.5 | 0 | "Find a stay" button sticks from screen 2 (search, not buy) | Full-screen cookie modal on first load |
| Sonder | US, global | card 1.1 (893 px), price line ~1.4 ("US $995 /night") | 1 + peek | rail only | 7.8 | 9.5 | 0 | bottom tab bar (Stays, Cities, Concierge, Saved): navigation | Sonder now sends "View deal" to Booking.com, Expedia and Vrbo (visible on its pages), so it is a comparison front, not an operator |
| **bnbme, live** | UAE / DE | **1.5** (probe; card top 1,090 px = 1.3) | **6** (one rail of 4) | 1.5 (same rail) | **7.0** (screens 2.5 to 9.5) | 11.1 | 0 | none | `audit/sell-probe/home-live.json`. Munich rail cards say "Price on request" |

### 1b. City or area results pages

| Store | URL measured | First priced home at screen (card top / price line) | Homes in first 3 screens | 4th home at screen | Longest stretch with nothing to book | Length | Pinned scroll | Sticky bar | Notes (probe misreads) |
|---|---|---|---|---|---|---|---|---|---|
| Frank Porter | booking.frankporter.com/dubai | 0.9 / 1.3 ("From 630 AED night") | 5 | 2.3 | 2.3 (footer after the last card) | 18.8 | 0 | none | Probe: 0 homes, 17.5 screens with nothing to buy, "DECLINE" sticky. All wrong; prices print as `630 د.إ`. Cookie banner hides the bottom 152 px of every screen |
| Deluxe Holiday Homes | deluxehomes.com/city/dubai/ | 1.5 / 2.1 ("From AED 553 /night" over the photo) | 3 | 3.1 | 3.2 (text block after pagination) | 10.7 | 0 | none | 606 homes in 68 pages. Hero + H1 + 6 filter dropdowns take 1.5 screens. Probe: 0 homes |
| Nasma | book.nasmaluxurystays.com/en/properties | no price on any card; first card 0.5 | 5 | 2.1 | 0 | 30+ (infinite scroll; probe stopped at 30) | 0 | none | Every card says 4.5/5 and "Book Now". Not credible as a rating |
| Plum Guide | plumguide.com/search?location=Dubai | no price on any card (needs dates); first card 0.4 | 6 (cards continue every ~405 px; DOM virtualises after 4) | 1.8 | 0.4 | 19.4 | 0 | none | Cards carry "Free cancellation" instead of a price. Probe: no product, no headline |
| Kasa | kasa.com/locations/new-york-city-ny | no price ("Add dates for prices"); first card 0.6 | 2 (only 2 properties in NYC) | none | 5.1 (footer city list) | 7.0 | 0 | none | Thin sample: NYC has 2 properties |
| onefinestay | onefinestay.com/search/london/500 | 0.4 / 0.9 ("from $2,146 /night") | 6 | 1.9 | 0.4 | 13.8 | 0 | floating "View Map" (not a buy bar) | Probe: no homes. Count "42 homes to rent in London" at 290 px |
| Sonder | sonder.com/all/united-kingdom/england/london | 2.3 / 2.8 ("US $396 /night", in a horizontal rail) | 1 + peek | rail only | 5.6 | 13.3 | 0 | bottom tab bar | A vertical list with a Dates / Guests / Price / More filters bar starts near screen 7 |
| **bnbme, live** | bnbmehomes.com/stays/dubai | **0.6** (card top 384 px) | **5** (DOM: 6 tops, the 6th shows 99 px) | **2.1** | **2.5** (screens 28 to 30.5) | 37.2 (truncated) | 0 | none | `audit/sell-probe/collection-live.json`. 56 priced homes, no dates or guests field |

### 1c. Listing pages: what sits in the first 844 px

| Store | Length | Pinned | Sticky bar | Longest stretch with nothing to book | Notes |
|---|---|---|---|---|---|
| Frank Porter | 5.0 | 0 | none | 4.1 (first Book now at 3,459 px) | Probe's "DECLINE" sticky is the cookie banner |
| Deluxe | 6.2 | 0 | "Select Dates / Select dates for pricing", fixed at 784 px | 0 | Real bar. A chat bubble overlaps it on the right |
| Nasma | 9.5 | 0 | "BOOK NOW" pill, fixed at 817 px, 27 px visible | 0 (pill only peeks) | Probe said no sticky; it exists but is clipped |
| Plum Guide | 12.6 | 0 | "Check availability", fixed 734 to 844 px, no price in it | 0 | Cookie notice covers the left of the bar |
| Kasa | 12.9 | 0 | none | 5.5 (screens 2 to 7.5, after the apartment list) | "See apartments" button at ~600 px scrolls to the units |
| onefinestay | 12.2 | 0 | "from $3,895 / night + Check Availability", fixed at 785 px | 0 | Full-screen cookie modal on first load dims the page |
| Sonder | 28.4 | 0 | "US $744 /Night, Best price guaranteed, View Deal", fixed at 792 px | 0 | "View Deal" leaves for Expedia |
| **bnbme, live** | 10.7 | 0 | "AED 1,688 + Reserve" at 794 to 845 px, **hidden under the consent banner** (681 to 832 px) until answered | **3.7** in flow (first Check availability 3,110 px) | `product-live.json`, `product-live-overlay.json` |

### 1d. Listing-page table (px = top of the element on a 390 px phone; first screen = 0 to 844)

| Store | Price shown | Fees included | Dates field | Reserve button | Rating | Cancellation line |
|---|---|---|---|---|---|---|
| Frank Porter | per night, "From 630 AED" at **636** | unclear (page lists a AED 3,500 deposit only; no total) | not in the first screen (picker sits near Book now, ~3,400) | 3,459 (4.1 screens) | none on the home (Trustpilot 4.4 only in the footer) | 2,006 (2.4 screens): "free until 14 days before arrival" |
| Deluxe | none until dates; sticky says "Select dates for pricing" | no: 5% VAT, AED 10 a night tourism fee and AED 1,000 deposit are listed as extras at 1,363 to 1,468 | not in the first screen (opens from the sticky bar) | **784** (sticky "Select Dates") | none | 1,684 (2.0 screens): "Non-Refundable" |
| Nasma | none (price appears after dates) | unclear | 4,513 (5.3 screens) | **817** (sticky pill, 27 px showing) | **279** ("4.5/5") | 6,682 (7.9 screens): "non refundable when cancelling up to..." |
| Plum Guide | none; the bar holds a button only | not applicable | not in the first screen (opens from the bar) | **734** (sticky "Check availability") | none found | 6,625 (7.9 screens) "Cancel at least ... before check-in" |
| Kasa | none ("Add dates for prices") | not applicable | ~1,250 (1.5 screens, in the apartment list) | **~600** ("See apartments", scrolls to units; booking itself at 1,626) | **~500** ("9.3 Excellent, 1449 reviews") | not found; only the FAQ title "What if our plans change?" near screen 8 |
| onefinestay | per night, "from $3,895" in the sticky bar at **785** | unclear (page says "for an accurate price, please select your dates") | ~2,650 (3.1 screens, "Availability" calendar) | **785** sticky + 994 in flow | none | 9,244 (11 screens) |
| Sonder | per night, "US $744 /Night" at **792** (sticky); in flow at 4,300 "before tax" | no: "before tax" | ~4,400 (5.2 screens, in the booking card) | **802** (sticky "View Deal") | **~610** ("10.0 Exceptional, 2 reviews") | not stated; "FlexPolicy" is only in the title; "Other Policy" is a closed accordion near 4,100 |
| **bnbme, live** | per stay, "AED 1,688" in flow at 2,842; sticky at 794 (covered) | unclear: FAQ says the total includes cleaning, VAT and tourism fee; house rules charge AED 15 a night after booking | 2,962 (3.5 screens); sticky "add dates" at 817 | 3,110 in flow; sticky 803 (covered) | **237** ("69 reviews"); score 4.71 at 2,911 | 5,644 (6.7 screens): "Free to cancel until five days before check-in" |

### 1e. Results-page controls above the first card, and homes per screen

| Store | Dates | Guests | Bedrooms | Price | Area | Map | Sort | Homes per phone screen |
|---|---|---|---|---|---|---|---|---|
| Frank Porter | 354 | 234 | 294 (dropdown) | no | 414 (dropdown) + city | no | ~670 ("Default" dropdown) | 2.1 |
| Deluxe | 798 | 1,038 | 918 | 918 ("Price Range") | 858 | no | no | 1.9 (6 collapsed dropdowns + Filter) |
| Nasma | 248 | 300 | no (inside Filters, unverified) | no | 92 (City, Area, Community) | no | no | 1.9 |
| Plum Guide | 72 (one pill: "Dubai · Add dates · Add guests") | 72 (same pill) | no (inside "Filter & Sort", unverified) | no (same) | 72 | 136 ("Map view") | 136 (in "Filter & Sort") | 2.1 |
| Kasa | no (button on each card) | no | no | no | 63 (location search) | 135 (map shown at the top) | no | 1.6 |
| onefinestay | 96 (same pill as Plum) | 96 | no | no | 96 | floating "View Map" | 334 ("Sort by: Recommended") | 2.1 |
| Sonder | 333 (form) | 333 | no | no | 333 | no | no | ~1.2 (rail) |
| **bnbme, live** | **none** | **none** | none | none | 14 area chips A to Z (233) | 309 | "Sorted by availability" | 2.0 (5 in 3 screens) |

### Three closing lines
- **What every winner does:** puts a dates-and-guests entry (a pill or a form) above the first home card on its results page (6 of 7; Kasa is the exception), and shows the first home card within 1.5 screens (0.4 to 0.9 on 5 of 7, Deluxe 1.5, Sonder 2.3). 5 of 7 listing pages keep a "check availability / select dates / view deal" bar fixed from screen 1 (Deluxe, Nasma clipped, Plum, onefinestay, Sonder). No page pins the scroll (0 of 21 pages) and none holds the screen for a film.
- **What none of them does:** none puts price, dates, Reserve, rating and the cancellation line together in the first 844 px of a listing (best: Sonder, price + rating + button; onefinestay, price + button). The earliest cancellation line is at 2.0 screens (Deluxe, "Non-Refundable"); the best-read one is 2.4 (Frank Porter, "free until 14 days before"). Only 2 of 7 say what the price excludes ("before tax" at Sonder, extras at Deluxe). Only Sonder and onefinestay show a price in the sticky bar; Plum, Deluxe and Nasma ask for dates first.
- **The number bnbme should beat:** results page: a home priced for the chosen dates at **0.4 screens or less** with dates and guests above it, **6 or more homes in 3 screens** (today 0.6 / 5 / no dates field). Listing: price, dates, Reserve and the cancellation line inside **844 px** (today the price is at 3.4 screens, Reserve 3.7, cancellation 6.7; the best peer has the cancellation line at 2.0). Home: no stretch with nothing to book longer than **1.5 screens** (today 7.0; the best peer, Nasma, is 0.5).

### Excluded or not measured
| Site | Why |
|---|---|
| Airbnb, Vrbo, Booking.com | Marketplaces, not operators. Vrbo returned 429 to curl; Airbnb loads but is not the comparison for a direct site |
| Vacasa | US-only cabins; 200 to curl but not measured, since Kasa and Sonder already cover the US |
| Maison Privee, Stayz, other Dubai names tried | Parked domain or no response (000) |
| Plum Guide, second search | One London search returned a Cloudflare challenge ("Just a moment") and was not retried. The Dubai search loaded; no gate was bypassed |
| Deluxe, onefinestay, Sonder, Plum home pages | Returned 403 to a plain curl but loaded in the browser probe, so they are measured |

---

## 2. UX benchmark (stay leaders: they teach conversion, not the look)

| Store | Move worth learning | Seen at | Fit for bnbme on a phone |
|---|---|---|---|
| Plum Guide | One pill: place, dates, guests. "72 homes available" count, "We reject thousands of homes so you don't have to" under it. "Free cancellation" tag on every card instead of a price | results top | ✅ copy the pill and the cancellation tag; ❌ do not copy "no price on the card" |
| onefinestay | Price on every card ("from $X /night"), amenity chips under the pill (Garden, Air-conditioning, Washer), "Sort by", sticky "from $3,895 / night + Check Availability" bar | results, listing | ✅ the whole bar; closest to what bnbme needs |
| Sonder | Fixed bar "US $744 /Night, Best price guaranteed, View Deal"; rating tiles in the first screen; bottom tab bar | listing | ✅ bar and rating tiles; ⚠️ a bottom tab bar fights a bottom Reserve bar |
| Kasa | "Add dates for prices" button on each card; map shown at the top of the list; tabbed section bar on the listing (About, Amenities, Apartments, Good to know, Reviews, Location, FAQ) | results, listing | ⚠️ the tab bar helps long listings; ❌ the card with no price |

---

## 3. At a glance (the look)

| # | Site | Country | Tier | Award or feature | Signature move | Home | Results | Listing | Live (2026-11-28) |
|---|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | Casa Momo | AT | Designer apartments, Graz | Awwwards Honorable Mention + Developer Award, 31 Oct 2026 | "Book Now" inside a dark hero; spec-row apartment cards | ● | ● | | 200 |
| 2 | Vakantiehuis Coquelicots | NL/FR | Holiday home, direct booking | Awwwards Honorable Mention, 26 Aug 2026 | Blob-masked photos, persistent "Boeken" pill | ● | | ● | 200 |
| 3 | Units | GR | Premium student housing | Awwwards Site of the Day, 2 Jul 2026 | Header "Book your unit" pill, "best price direct" strip | ● | | | 200 |
| 4 | Tengile MalaMala | ZA | Safari lodges (luxury) | Awwwards Site of the Day, 3 Oct 2026 | Outline-to-solid kinetic headline, editorial chapters | ● | | | 200 |
| 5 | White Desert | UK/AQ | Expedition (ultra-luxury) | Awwwards Site of the Day, 11 Sep 2026 | Scroll chapters in giant caps, "Enquire" pill | ● | | | 200 |
| 6 | Explore Primland | US | Mountain resort | Awwwards Site of the Day, 4 Feb 2026 | Single-viewport map explorer (app-like) | ● | | | 200 |
| 7 | Vander Hotel | SI | Boutique hotel | Awwwards Honorable Mention, 29 Aug 2026 | Script accents, "Book a room" link after every chapter | ● | | | 200 |
| 8 | Velaa Private Island | MV | Ultra-luxury resort | Awwwards Honorable Mention, 25 Sep 2026 | Handwritten owner note, sound-on film hero | ● | | | 200 |
| 9 | The Vineyard Hotel | ZA | Luxury hotel | Awwwards Honorable Mention, 7 Nov 2026 | Sticky "Book Now" header, review badge + "best rate" block | ● | | | 200 |
| 10 | 1001 Luxury (Villas Tamarindo) | CR | Villas | Awwwards Honorable Mention, 6 Mar 2026 | Giant villa names as tiles with a spec line | ● | ● | | 200 |
| 11 | **Deluxe Holiday Homes** (peer) | UAE | Dubai operator, AED 289 to 1,057 a night on results cards | self-claimed "Winner 2026" strip (unverified) | Area tiles with home counts, unit-type tabs | ● | ● | ● | 200 (browser) / 403 (curl) |
| 12 | **Frank Porter** (peer) | UAE | Dubai operator, AED 616 to 1,350 a night on cards | none | Hero search card, carousel photo cards | ● | ● | ● | 200 |
| 13 | **Nasma Luxury Stays** (peer) | UAE | Dubai operator, no prices on cards | none | Results as the home page, "Book Now" on every card | ● | ● | ● | 200 |

bnbme's median is AED 476 a night (source: `design/SELL-PLAN.json`), so the three peers are the price band. bnbme is not an Indian brand, so no Indian site is required. The nine Awwwards sites in this table are hospitality or housing (adjacent category, labelled); Casa Momo, Coquelicots, Units and 1001 Luxury are the nearest to self-catered homes. No Awwwards-listed Dubai holiday-home operator turned up on the hotel-booking and hotel-restaurant listings read today, so the three peers are not awarded.

---

## 4. Reference cards

Grade key for every move: where it can live without costing the sale. ✅ in a hero that already shows a priced home and a button, beside the grid, or below the first priced homes. ⚠️ only below the first priced homes, or with a weight or palette condition. ❌ only works by holding the scroll above the first priced home.

### 1. Casa Momo
- **URL:** https://www.casamomo.at/ · Austria · designer apartments in Graz, price not shown on the pages seen (unverified)
- **Award:** Awwwards Honorable Mention + Developer Award, 31 Oct 2026, Lucas Roßmann (verified, awwwards.com/sites/casa-momo, tags Framer, Figma, parallax, minimal). Description: "immersive site for Casa Momo's designer apartments... warm, quiet minimalist aesthetic".
- **Moves worth learning:** (1) "Book Now" is inside the first mobile screen, on the hero (verified, live capture) ✅. (2) Apartment cards carry a spec row, "Boutique N°1 · 60 m² · sleeps 3 · Free Parking" (verified) ✅ beside the grid. (3) Big serif statements between photo chapters, "Between quiet minimalism and warm coziness..." (verified) ⚠️ below the first homes. The dark palette is ⚠️ for bnbme (a bright page reads as premium for this owner).
- **Informs:** home hero, home cards, listing intro.
- **Live check:** HTTP 200, 2026-11-28; page 15,158 px at 390 wide.

### 2. Vakantiehuis Coquelicots
- **URL:** https://coquelicots.nl/ · Netherlands / France · one holiday home, booked direct, price not captured (unverified)
- **Award:** Awwwards Honorable Mention, 26 Aug 2026, Anne Noteboom (verified; tags Nuxt, parallax, gallery, real estate). Description: "built to optimize direct bookings through a calendar".
- **Moves worth learning:** (1) A "Boeken" pill stays in the header on every screen (verified, live capture) ✅ beside everything. (2) Photos cut into soft blob shapes on pastel chapters (verified) ⚠️ below the grid; CSS clip only, light. (3) Guest-review cards in the host's own colours, then a "Boek hier direct" chapter (verified) ✅ below the first homes.
- **Informs:** home, listing (host note, reviews, direct-booking line).
- **Live check:** HTTP 200, 2026-11-28; 4,412 px.

### 3. Units
- **URL:** https://units.gr/en/homepage/ · Greece · student housing sold as a premium lifestyle (a rental brand, adjacent)
- **Award:** Awwwards Site of the Day, 2 Jul 2026 (verified, awwwards.com/sites/units; tags WebGL, Lottie, Contentful, scrolling). Description: "repositions student housing from a basic necessity into a premium lifestyle".
- **Moves worth learning:** (1) "Book your Unit" pill fixed in the header (verified) ✅. (2) A strip right under the first screen, "Best price is guaranteed when booking directly" (verified; it showed under a cookie modal) ✅ maps to bnbme's "no platform fee". (3) Saturated colour-blocked chapters with bold type (verified) ⚠️ below the grid. WebGL scenes are unverified and ⚠️ for weight.
- **Informs:** home header, home trust strip.
- **Live check:** HTTP 200, 2026-11-28; a full-screen cookie modal covers the first screen on load (a lesson in what not to do).

### 4. Tengile MalaMala Collection
- **URL:** https://tengilemalamala.com/ · South Africa · luxury safari lodges
- **Award:** Awwwards Site of the Day + Developer Award, 3 Oct 2026, DashDigital (verified; tags storytelling, luxury, React, Sanity).
- **Moves worth learning:** (1) Kinetic display headline "UNMATCHED ABUNDANCE" that goes from outline to filled type, with an "Explore Collection" button inside the hero (verified, live capture) ✅ if the hero also shows a priced home. (2) Chapters of long editorial text over wildlife photos (verified) ⚠️ below the grid. (3) Film-led hero is ❌ for bnbme on phones (weight, pushes homes down).
- **Informs:** home H1 treatment, area chapter intros.
- **Live check:** HTTP 200, 2026-11-28; 12,641 px.

### 5. White Desert
- **URL:** https://white-desert.com/ · UK-run, Antarctica · ultra-luxury expeditions
- **Award:** Awwwards Site of the Day + Developer Award, 11 Sep 2026, Malvah (verified; Next.js, GSAP, photo-video).
- **Moves worth learning:** (1) Scroll-chaptered story, one giant all-caps statement per screen ("VAST, MAJESTIC AND UNIMAGINABLY BEAUTIFUL...") (verified, live capture) ⚠️ below the first homes only; ❌ above them. (2) "Enquire" pill fixed in the header (verified) ✅. (3) Film behind chapters (verified) ❌ for phones on 4G.
- **Informs:** area chapters (Palm, Downtown, Marina), owner page.
- **Live check:** HTTP 200, 2026-11-28; 19,244 px, the longest page captured.

### 6. Explore Primland
- **URL:** https://explore.ownprimland.com/ · USA · mountain resort residences (price not shown)
- **Award:** Awwwards Site of the Day, 4 Feb 2026, Outpost (verified; tags WebGL, Blender, GSAP, storytelling). Description: "immersive digital experience... Blue Ridge Mountains".
- **Moves worth learning:** (1) The page is one viewport (844 px high at 390 wide) driven by a map ("EXPLORE THE MAP") (verified, live capture): an app-like explorer ✅ as a "Map" view next to the grid, ❌ as the landing. (2) Residence names as map pins that open a panel: unverified (not opened). (3) Cookie panel again covers the bottom of the first screen (verified).
- **Informs:** bnbme's existing Map button; area discovery.
- **Live check:** HTTP 200, 2026-11-28.

### 7. Vander Hotel
- **URL:** https://www.vanderhotel.com · Slovenia · boutique city hotel
- **Award:** Awwwards Honorable Mention, 29 Aug 2026, .RAW (verified; Webflow, parallax, luxury, typography).
- **Moves worth learning:** (1) Handwritten script words over a plain sans display line ("In the heart of the city / WHERE COMFORT MEETS CULTURE") (verified) ✅ costs one font, fits any hero. (2) A text-link "BOOK A ROOM" repeated after each chapter, not only in the header (verified) ✅ answers the stretch with nothing to book. (3) Small parallax photos either side of a headline (verified) ⚠️.
- **Informs:** home chapters, "Book" repeats.
- **Live check:** HTTP 200, 2026-11-28; 6,490 px.

### 8. Velaa Private Island
- **URL:** https://www.velaaprivateisland.com/ · Maldives · ultra-luxury resort
- **Award:** Awwwards Honorable Mention, 25 Sep 2026, STRV (verified; Framer, minimal, luxury). Description: "minimal, cinematic Framer" rebuild.
- **Moves worth learning:** (1) A handwritten note from the owners as a page chapter ("Velaa began as our family's private home...") (verified, live capture) ✅ below the grid; fits a host-run brand. (2) Film hero with a "Sound on" control (verified) ❌ weight and holds the first screen. (3) Dark navy panels between cream chapters (verified) ⚠️.
- **Informs:** home "who we are" block, listing host note.
- **Live check:** HTTP 200, 2026-11-28; 13,357 px.

### 9. The Vineyard Hotel
- **URL:** https://www.vineyard.co.za/ · South Africa · luxury hotel and spa, Cape Town
- **Award:** Awwwards Honorable Mention, 7 Nov 2026, Estrela Studio (verified; WordPress, Figma, microinteractions, gestures).
- **Moves worth learning:** (1) An orange "Book Now" button fixed in the header at every scroll point (verified) ✅. (2) A mid-page block "Google 5.0 · Best Available Rate · Book Direct" (verified) ✅ the direct-price promise next to proof. (3) A final "Sleep" panel with two buttons, "Book Your Stay" and "Discover Our Rooms" (verified) ✅.
- **Informs:** home proof block, listing header bar.
- **Live check:** HTTP 200, 2026-11-28; 12,742 px.

### 10. 1001 Luxury (Villas Tamarindo)
- **URL:** https://villas-tamarindo.com/ · Costa Rica · private villas, up to 7 bedrooms
- **Award:** Awwwards Honorable Mention, 6 Mar 2026 (verified; tags illustration, GSAP, WordPress). Studio not captured. The live site is villas-tamarindo.com; 1001luxury.com did not respond.
- **Moves worth learning:** (1) Villa names as giant display type over a full-width tile ("Villa LUMA") with one spec line, "Your 650 sq m house comfortably accommodates up to 20 people, with 7 bedrooms and an 18-meter pool" and a "Discover" link (verified, live capture) ✅ as a rail below the first priced homes (add the price line). (2) A giant "1001 LUXURY" wordmark over a pool photo (verified) ⚠️ hero only if a priced home sits beside it. (3) One saturated colour per chapter (verified) ⚠️.
- **Informs:** home area rails, results cards.
- **Live check:** HTTP 200 (villas-tamarindo.com), 2026-11-28; 7,650 px.

### 11. Deluxe Holiday Homes (price peer)
- **URL:** https://www.deluxehomes.com/ · UAE · Dubai operator; results cards AED 289 to 1,057 a night (from the 2026-11-28 filmstrip, 9 cards read)
- **Award:** none verified. The home shows a "WINNER 2026, Best Holiday Home Management Company" strip (self-claimed, unverified).
- **Moves worth learning:** (1) Area tiles with home counts ("Dubai Marina 250+", "Business Bay 130+") and a Studio / 1 / 2 / 3 Bedroom / Villas tab row (verified) ✅ doors to priced homes beside the grid. (2) Cards show "From AED 553 /night", location, guests, beds, baths (verified) ✅. (3) Anti-lesson: no price on the listing until dates, and 6 collapsed filters before the first card.
- **Informs:** home doors, results cards.
- **Live check:** HTTP 200 in the browser, 403 to curl, 2026-11-28.

### 12. Frank Porter (price peer)
- **URL:** https://booking.frankporter.com/ · UAE · Dubai operator; cards AED 616 to 1,350 a night (read from 6 cards)
- **Award:** none.
- **Moves worth learning:** (1) A search card in the hero with city, guests, bedroom, check-in / check-out, area, Search (verified) ✅. (2) Photo carousel on each card, "From 630 AED night", Details button (verified) ✅. (3) Trustpilot "Excellent 4.4 of 5" under the search card (verified) ✅ beside the grid. Anti-lesson: a cookie banner permanently covers 152 px of the phone screen.
- **Informs:** home hero, results cards.
- **Live check:** HTTP 200, 2026-11-28.

### 13. Nasma Luxury Stays (price peer)
- **URL:** https://book.nasmaluxurystays.com/en · UAE · Dubai and Ras Al Khaimah; no prices on cards
- **Award:** none.
- **Moves worth learning:** (1) The home page is the results list under a search form, so a home card sits 0.5 screens down (verified) ✅. (2) Every card: rating chip, type tag, spec icons (studio, beds, guests, m²), "Book Now" (verified) ✅. (3) Anti-lesson: every rating is 4.5/5 and no price shows anywhere.
- **Informs:** home structure, results card.
- **Live check:** HTTP 200, 2026-11-28.

### Considered and excluded
| Site | Why excluded |
|---|---|
| The Drake Hotel (Awwwards SOTD, 2 Sep 2025) | Verified 200 and award, but older than the 2026 set and a hotel group, not homes |
| Hotel du Tasso, Villa Aurelia (HM, Nov and Sep 2026) | Verified awards, not captured live; nothing beyond what Vander and Velaa already teach |
| Plum Guide, onefinestay, Sonder, Kasa | In the UX benchmark: they teach conversion, not the look |

---

## 5. Synthesis: recurring patterns

| # | Pattern | Seen in | Fit for bnbme on a phone |
|---|---|---|---|
| 1 | A "Book / Reserve / Enquire" pill fixed in the header or a bar fixed at the bottom | Coquelicots, Units, White Desert, Vineyard, Sonder, onefinestay, Deluxe | ✅ the sale lives in the gesture the visitor already makes; the bar must carry the price and never sit under the consent banner |
| 2 | Dates and guests in one pill above the first card | Plum, onefinestay, FP | ✅ fixes the missing dates field (D2) |
| 3 | Price on the card, "from X /night" | onefinestay, FP, Deluxe, Sonder | ✅ but must reprice for the dates picked |
| 4 | Free-cancellation tag on the card | Plum | ✅ cheap proof, fills the cancellation gap |
| 5 | Spec row on the card (m², sleeps, parking) | Casa Momo, Nasma, Deluxe | ✅ bnbme has sleeps and bedrooms in `source/products.json` |
| 6 | Area tiles with home counts | Deluxe | ✅ ordered by home count, not A to Z |
| 7 | Giant display type naming an area or a villa | 1001 Luxury, White Desert, Tengile | ✅ in chapter heads below the first priced homes; ⚠️ in the hero (only if a priced home is on the same screen) |
| 8 | Kinetic headline (outline to solid) | Tengile | ✅ pure CSS in a hero that shows a priced home and a button; ❌ if it holds the scroll |
| 9 | Scroll-chaptered full-screen story | White Desert, Tengile, Velaa | ⚠️ below the grid only; ❌ above the first priced home |
| 10 | Film hero, sound on | Velaa, White Desert | ❌ weight on 4G and holds the first screen |
| 11 | Map as an app-like explorer | Primland, Kasa, Plum | ✅ as a "Map" view beside the grid (bnbme has the button); ❌ as the landing |
| 12 | Handwritten host note | Velaa, Coquelicots, Vander (script words) | ✅ below the grid; one font, answers "a person looks after it" |
| 13 | Blob-masked photos, saturated chapter colour | Coquelicots, Units | ⚠️ below the grid; check against the brand palette |
| 14 | "Best price booked direct" strip | Units, Vineyard | ✅ beside the grid; bnbme already claims "no platform fee" |
| 15 | Bottom tab bar | Sonder | ⚠️ fights a bottom Reserve bar; use only on home and results |
| 16 | Cookie banner or modal over the first screen | FP, Kasa, Plum, onefinestay, Primland, Units | ❌ a slim bar that never covers the buy bar |

### Verdict
bnbme needs both: the numbers above (a priced home within 0.4 screens, dates and guests above it, a bar with the price on every listing, a cancellation line next to Reserve) and a look that stands apart from three Dubai operators who all look the same (white cards, brown or blue buttons). The look comes from five moves, each placed where it cannot cost the sale.

| Move to own | Where it lives | Grade | Rule |
|---|---|---|---|
| **Kinetic type** (outline-to-solid area name, Tengile) | Home hero, beside a priced home card, dates pill and button | ✅ | CSS only, plays once, no scroll hold. The H1 names Dubai and the category |
| **Chaptered worlds** (one chapter per area: Palm Jumeirah, Downtown, Marina; giant name, one line, spec row, a priced rail) | Below the first priced rail on home; each chapter ends with a "Book" link (Vander) | ✅ | Chapters are separated by at most 1.5 screens of nothing to book |
| **Shoppable editorial** (an area story with priced homes inline; a handwritten host note, Velaa / Coquelicots) | Below the first priced homes on home; host note on the listing | ✅ | Every editorial block carries a card with a price |
| **Scroll-driven transformation** (photo mask opens to the gallery; blob reveal) | Listing gallery, and below the grid on home | ⚠️ | Gallery transform must finish before the price bar shows; no reveal above the first home |
| **App-like transitions** (card to listing, map view, Primland) | A card-to-listing view transition on results; "Map" beside the grid | ✅ | 300 ms or less, no spinner. A full-screen map landing is ❌ |
| **Stark palette** (Casa Momo's dark, 1001 Luxury's one saturated colour) | A single saturated accent on a bright base, used for the Reserve bar and area names | ⚠️ | Dark base is ⚠️ for this owner; bright base with one bold colour is ✅ |

Left out: film heroes with sound (Velaa, White Desert) because they hold the first screen and cost data; full-screen scroll story above the first home (White Desert, Tengile); any hero that pushes the first priced home past 0.5 screens.

Not tested in this pass: how any of these perform on a real Indian or UAE 4G phone, and whether Awwwards' highlighted elements match what I saw on non-home pages (only home pages were captured for the 10 award sites).
