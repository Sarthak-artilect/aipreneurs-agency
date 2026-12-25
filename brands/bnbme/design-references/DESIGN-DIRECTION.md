# bnbme — Design Direction: **Curtains Open**

> Status: **approved** by the owner, 2026-11-28 ("Yes, proceed to build here with the best pick the PM recommends"). Concept **Curtains Open**. Owner decisions: hero view = the Burj Khalifa skyline (`…b999b-1`, the bright sky the navy DUBAI word needs; other areas swap their own view); consent = a slim bar at the foot, 64 px at most, never over a price or Reserve; the two nightly-only homes (`8f022`, `f937f`) stay off the home rails. The three rows the PM's second sign-off left open (home `why`, product `stay-terms`, product `details`) carry their size limit in the row below. Every agent building this site reads this file first. It is locked.
>
> **Owner review 2026-11-30 (Sarthak, on the deployed preview):** "the colour combination should go to their brand" and "the motions are minimal". Both were right: the navy of the first build came from one home's layout sheet (`c6fbb-5.webp`), not from the site, and the brand's own look on bnbmehomes.com is warm white, warm black and gold with Playfair Display headlines and Montserrat body. So: §2 tokens now carry that palette (`--black #1C1917` and `--black-2 #57534E` replace the navy pair; the blue `--sea` is gone; gold stays) and that type (Playfair for H1 to H4 with the site's own italic gold word, Montserrat for everything else, Archivo only for the widening area words), the primary button is the site's gold with black text, and four motion moments are added (§4.9–4.12: card curtain wipe, section rods, card hover, window depth). Four dense 14 px strips keep Archivo's width axis because Montserrat does not fit them at 360–390 (measured; `type.css` lists them: the announcement, the pill's proof line, the area list, the card eyebrow); every priced card now prints its price in two parts (amount, then nights and date), as the collection grid already did. Where this file still says "navy" below, read the brand black. The plan, sizes and every other rule stand.
>
> **Collection top: PM signed off 2026-11-29, with conditions. Not built yet.** The reasons and the builder checklist are in `../audit/pm/collection-r4-signoff.md`.
> - **Conditions:** (1) Every mock or calculated number here is a target the real build must prove. Check 375 × 553 first. (2) Where a price, date, count or home here differs from `../source/`, `../source/` wins, and prices come only from `stay-prices.json`. Today: 1,272 reviews, `8f022` reads "from AED 495 a night", and `f937f` has no price and sits in ask-for-dates. (3) The card line is now "✓ Has a refundable rate", shown only when check-in is 6 or more calendar days away. Its 18 px row always stays. (4) After dates are picked, the results line reads "Dates chosen. Each price is for the nights on its card", not "Where nights differ, your price is on the next step". (5) The opening goes if it breaks the headline or LCP limit in the plan's `header` row. (6) "your guest whisperer, Laya" stays off the site until bnbme confirms it. (7) The consent bar follows the rule in the plan's `header` row, word for word. If this file and the sign-off disagree on any of these, the sign-off wins.
> - **Still with the owner:** on desktop windows about 1087–1171 px tall (1728 × 1117 in the mock), the consent bar covers second-row prices. This is open, not accepted. **Still with bnbme:** which rate the shown price is for, whether the refundable rate is offered inside five days of check-in, and Laya.
>
> The owner chose "simplify the top, then patch", keeps **Curtains Open**, and keeps the consent bar at the foot (`../audit/pm/collection-r3-review.md`). He accepts bar overlap with **second-row** prices on larger phones only. This redesign replaces the collection parts of §3, §4.3, §4.4, §4.10–4.12, §4.14 and §5. The home and product pages keep their approved design, except the changes listed in §5 Collection, "Changes outside the collection". Plan changes are listed in §5 Collection, "Plan changes for the PM".
> Facts come only from `../source/`. Research: `../research/holiday-homes-references.md` (patterns cited as R#, from its §5). Conversion spec: `CRO-SPEC.md` (must-have elements and the first phone screen of every page).
> **Sell plan: `SELL-PLAN.md`** (the product manager's: category, shopper, the sections of every page in selling order, the screens each may take, the pinned-scroll budget, the gate numbers). This direction designs inside it: §5 has the plan's rows in the plan's order.

## 1. Concept

**Curtains Open.** Every bnbme home is chosen by the view from its window, and hoteliers open the curtains for you.

The hinge is **inside and outside**. Inside is the hotelier's care: linen, navy line, gold notes, check-in at 16:00, a code, a person on WhatsApp. Outside is the view: Dubai as the homes' own photos show it. The curtain is the threshold between them, and the visitor opens it with their first scroll. The address is only sent once a booking is paid, so before that the view stands in for it.

**Why it fits this brand, from evidence.**

| Claim | Evidence | Source |
|---|---|---|
| The catalogue is named by its views | 30 of 73 Dubai home titles carry the word "View"; 40 of 73 name a view, a landmark or a height ("Full Burj Khalifa View Apartment", "Sea View from 54th Floor", "Burj Al Arab & Yacht Bay Views", "Sky-High 1BR Over Downtown Dubai") | `source/products.json` (title, stay.city) |
| The pages sell the view | "view" appears 1,357 times across the Dubai home pages, "balcony" 399, "Burj Khalifa" 246, "sunset" 33. The hero home: "Wake up to gentle coastal sunlight and enjoy peaceful views of the waterfront" | `source/content/properties__*dubai*.md`, `properties__1-bedroom-apartment-palm-jumeirah-dubai-c6fbb.md` |
| The photos are window photos | Interiors are shot towards full-height glass with white sheers, and the skyline or the sea is behind them. 47 of the crawled Dubai photos are sky-led views (sky fills the top third). The hero home's first photo is the beachfront at dusk | `source/contact-sheet.jpg`, `source/assets/web/products/` |
| The brand is "by hoteliers" | Logo lockup "HOLIDAY HOMES by HOTELIERS"; "Hoteliers, not landlords. The home is cleaned and checked to a hotel standard before every stay."; "Hotel-run homes in the neighbourhoods people actually want to stay in." | `source/assets/web/brand/logo-1.webp`, `source/content/home.md` |
| The founding idea is a hotel room's care in a home | "bnbme started in Dubai in 2018 with a simple idea: a holiday home should feel as cared for as a good hotel room." | `source/content/about.md` |
| Guests say both halves in one breath | "You living in apartment feeling like you're at home and yet you have a hotel service at your doorstep. … Apartment has an amazing sea view" (Akzholtoi, March 2026, Airbnb 5/5) | `properties__1-bedroom-apartment-palm-jumeirah-dubai-c6fbb.md` |
| The view stands in for the address | "Exact address is sent once the booking is paid" | same page, `source/content/help.md` |
| The inside layer already has a look | The "bnbme layout" sheet: navy wall lines, gold pills with handwritten notes ("Sofa bed - lounge by day, sleep by night."), a gold band of facts with check marks | `source/assets/web/products/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb-5.webp` |

**Three concepts considered.**

| Concept | Premise | Evidence | Signature hero moment | Palette | Risk | Verdict |
|---|---|---|---|---|---|---|
| **Curtains Open** | Homes chosen by their view; hoteliers open the curtains | Titles, photos, "by hoteliers", the review above | Scroll draws the sheers back from a window holding a real view, the window goes edge to edge and the area name widens from condensed outline to expanded solid. The view's own home and price sit in a caption | Linen sheer, layout navy, logo gold; the views bring the sky | Sheers rendered badly look like a theme; the window has only 182 px on a phone | **Chosen** |
| The Layout | Every home is drawn by a hotelier before you stay in it | The "bnbme layout" sheet | A navy floor plan draws itself and fills with the room photo | White, navy line, gold | Only 2 of 109 homes have a plan among the crawled photos (`c6fbb-5`, `12cc4-5`), so 54 priced cards cannot carry it; plan-first is how Dubai off-plan developers sell apartments, so it reads as property sales, not a stay | Rejected. Its navy line and gold notes become the "inside" layer |
| Skyline or Shoreline | Choose the vertical city (Burj Khalifa) or the horizontal coast (Palm, sea) | Downtown 23 homes, Palm 12; Burj vs sea titles | Site-wide flip from tower to horizon | Steel blue vs sea turquoise | 38 of 73 Dubai homes are in neither area and the plan's rails also cover Marina, Business Bay and groups; a two-world flip repeats the KK structure | Rejected |

Also rejected: **Arrivals** (an airport split-flap board flipping area names, from "A code sent to you, so arrive whenever your flight lands"). One line of evidence, an airline cliché, and the board moves at rest.

**Where the "ahead of the market" feel comes from.** No stay site measured in the research puts price, dates, Reserve, rating and the cancellation line together in the first 844 px. bnbme will (research §1, closing lines). The look comes from these moves:

| Research pattern | How it shows up |
|---|---|
| R8 kinetic headline, outline to solid (Tengile) | The hero's area word goes from condensed outline to expanded solid as the curtains open. It is CSS and variable-font only, plays once and never holds the scroll |
| R7 giant area names (1001 Luxury, White Desert) | Chapter heads PALM JUMEIRAH, DOWNTOWN, DUBAI MARINA · BUSINESS BAY, each widening once in view above a priced rail |
| Chaptered worlds (research verdict) | The home is a walk past four windows: the Palm's sea, Downtown's Burj, the Marina and Business Bay canals, then room for the group. Every chapter is a rail of six priced homes |
| R6 area tiles with counts (Deluxe) | The doors section is a row of five tall windows, each showing a view with its count, ordered by count |
| R2 dates and guests pill (Plum, onefinestay) | The hero search docks into a sticky dates pill. On the collection the pill stands on the sill of the window, above the first card |
| R4 free-cancellation tag (Plum) | A sea-blue "✓ Refundable rate" line on collection cards |
| R1 bar with the price (onefinestay, Sonder) | A navy Reserve bar with a gold rod, carrying price, nights and Reserve, which never sits under the consent bar |
| R12 handwritten host note (Velaa, Coquelicots) | Kalam notes in gold, taken from the layout sheet's own handwriting: Laya's sign-off and the 2018 story line |
| R14 "best price booked direct" strip (Units, Vineyard) | The announcement line, word for word |
| App-like transitions (research verdict) | Card to listing: the tapped photo opens into the gallery (View Transitions, 400 ms at most) |
| R16 consent as a slim bar | 64 px at most, at the foot, never over a price or Reserve |

## 2. Tokens

```css
:root {
  /* palette: the brand's own, sampled from the live site (2026-11-30) and the logo (table below) */
  --linen:    #F8F5EF;  /* the sheers: white voile at the windows across the contact sheet, warmed to sit with the logo gold */
  --paper:    #FFFFFF;  /* marble white: cards, search card, sheets */
  --shade:    #EFE9DF;  /* linen in shadow: FAQ, folio and filter-sheet surfaces */
  --black:    #1C1917;  /* the site's warm black (bnbmehomes.com text, footer, sampled 2026-11-30). The first build's navy, from one layout sheet, is gone */
  --black-2:  #57534E;  /* the site's warm grey: secondary text */
  --gold:     #C9AE7A;  /* logo_gold.webp mid-tones (#BEAA81–#D4B277) and the layout sheet's band (#BAA27E–#C6AE7E) */
  --gold-hi:  #D4B277;  /* logo highlight: gradient end only */
  --gold-ink: #76603A;  /* gold for small text on light surfaces */
  /* no blue: the only blue on the site is the sky in its photos. Focus rings and the refundable-rate line use gold-ink */
  --sheer:    rgb(248 245 239 / .84);
  --band: linear-gradient(100deg, #BAA27E, #D4B277 55%, #C6AE7E); /* the layout sheet's footer band */

  /* starter surface names (preview/src/styles/tokens.css) */
  --bg: var(--linen);
  --ink: var(--black);
  --metal: var(--gold);           /* rods, frames, stars, fills on navy. Never text on linen */
  --haze: var(--shade);
  --accent-line: var(--gold-ink); /* needs-input tags and small gold text */
  --focus: var(--sea);
  --line: color-mix(in oklab, var(--black) 14%, transparent);

  /* type: Google Fonts only */
  --display: "Playfair Display", Georgia, serif;   /* the site's headline face: variable wght 400–900, with italic */
  --body:    "Montserrat", system-ui, sans-serif;  /* the site's text face: variable wght 100–900 */
  --mono:    "Montserrat", system-ui, sans-serif;  /* spec lines and prices: tabular numerals. "Archivo Word" (wdth 62–125) is kept for the area words only */
  --hand:    "Kalam", "Segoe Print", cursive;                  /* hotelier's notes, 20 px or larger, 3 places per page at most */

  /* motion: a curtain on a track, a long glide with a soft stop */
  --ease-out:   cubic-bezier(.22, .9, .24, 1);
  --ease-inout: cubic-bezier(.6, 0, .3, 1);
  --t-fast: 220ms; --t-base: 520ms; --t-slow: 900ms;

  /* shape and rhythm (tight on phones: the plan's screen budgets are small) */
  --radius-card: 12px; --radius-window: 18px; --radius-pill: 999px;
  --section-y: clamp(28px, 6vw, 112px);
  --fs-h1: clamp(28px, 3.6vw + 14px, 72px);
  --fs-h2: clamp(24px, 2.6vw + 14px, 52px);
}
```

| Pair | Contrast | Use |
|---|---|---|
| black on linen / paper | 16.1 / 17.5 : 1 | all body text, H1, prices |
| black-2 on linen / paper | 7.0 / 7.6 : 1 | secondary lines |
| gold-ink on linen | 5.4 : 1 | eyebrows, needs-input tags, Kalam notes |
| sea on linen | 5.1 : 1 | focus ring, free-cancellation tag |
| linen on black | 16.1 : 1 | announcement, footer, Reserve bar |
| gold on black | 8.2 : 1 | Reserve button on the black bar, footer headings |
| black on gold band | ≥ 7.1 : 1 | trust band text; black on the gold buttons 8.2 : 1 |
| gold on linen | 1.9 : 1 | **never text**: rods, frames and stars only |

**Rules.**
- **Buttons.** The site's own call to action everywhere: a gold button with black text (a gold-ink hairline on light surfaces so the edge reads); ghost buttons are black outlines.
- **Gold.** Gold is a line, a band or a star, never small text on light.
- **Starter overrides.** Override the starter's `.btn--solid:hover` and `::selection` (they put `--bg` text on `--metal`, 1.9:1): use navy text on gold.
- **Body text.** 14 px minimum, never grey below `--navy-2`.

**Type.** The site's own pair: Playfair Display for headlines (with its italic for one gold word in the H1, as the live site sets "journey") and Montserrat for everything else. Archivo stays for one job only: the **width axis is the curtain**, so area names are set condensed (wdth 62) while the window is half-covered and expanded (wdth 125) once it is open.

| Role | Setting (phone / desktop) |
|---|---|
| H1 | 28 / 66 px, Playfair 500, one italic gold-ink word |
| H2 | 24 / 52 px, Playfair 500 |
| Area names | Archivo, fit to width, wdth 62 → 125, wght 300 → 720 |
| Body | Montserrat 16 / 1.5, wght 400 |
| Spec line and price | Montserrat 14–16 px, wght 500–700, tabular numerals |
| Notes | Kalam 300, 20–22 px |

Kalam is chosen because the layout sheet's own notes are hand-lettered. It is the human trace and is never used for policies, prices or quotes.

Google Fonts sources (all self-hosted and subset to Latin in `preview/public/fonts`, `type.css`; Playfair, Montserrat and Archivo preloaded; Kalam is below the fold, `font-display: swap`, no preload):
`https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Montserrat:wght@100..900&display=swap` and `css2?family=Archivo:wdth,wght@62..125,300..800&family=Kalam:wght@300;400` (checked 2026-11-30)

**Logo:** use the real file. The crawl flattened it onto black (`source/assets/web/brand/logo-1.webp`, RGB, no alpha). The live original `https://bnbmehomes.com/logo_gold.webp` is RGBA, 256 × 85, with a transparent background (checked once on 2026-11-28).
- **Source.** The builder copies that original into `preview/public/brand/` and uses it on linen (header) and black (footer).
- **Never.** Never redraw, recolour or place the black-background JPG on linen.

## 3. Motion principles

> Completed by `revamp-motion-director`, 2026-11-28, inside `SELL-PLAN.json` (0 pinned screens on every page, `headlineByMs` 1,500, one `signature` row: home `hero`) and the playbook's §8 (no stagger or parallax on the grid, no auto-rotation, no video hero on a picture-heavy page). Image and font weights marked "measured" were measured on 2026-11-28 (sharp, AVIF q50 / WebP q68; Google Fonts CSS API, Latin woff2). Every other number is a budget the builder proves.

| Principle | Rule |
|---|---|
| Tone | **A curtain on a track: pulled a little, then it runs on by itself and settles.** Horizontal first. Long soft glides; no overshoot, no `back` or elastic easing. Nothing bounces, spins or drifts. |
| Tokens | **Glides:** `--t-slow` 900 ms on `--ease-out` (the curtain runs, then settles).<br>**Moves that start from rest** (the hotelier's first draw, the layout iris): `--ease-inout`.<br>**Reveals:** `--t-base` 520 ms on `--ease-out`.<br>**Bars, sheets, pills, press states:** `--t-fast` 220 ms.<br>Nothing runs longer than 900 ms, except the hero's first draw (900 ms after a 150 ms wait). |
| One moment per page | **Home:** **Curtains Open** (§4.1, the plan's only `signature` row).<br>**Collection:** **Window to home** (§4.4 A, tap); its companion is **the curtains and the word** (§4.4 B).<br>**Product:** **The layout, opened** (§4.5, tap).<br>Supporting moments: §4.2, §4.3, §4.6–4.8. Everything else is a quiet reveal or a micro-state (§4.9). |
| The first second belongs to the shopper | No preloader, no covering intro, no page fade-in. The H1, Search, every price and Reserve are prerendered live text. They are painted in the first frame and never animated, moved or covered (sell-probe `headlineByMs` 1,500). One exception: the area word in the collection H1 changes **width and weight only** (§4.4 B). It is solid navy from the first frame, always above the sheers, in a box of fixed height. During an area pick it is invisible for at most 400 ms while its text is swapped.<br>The hero's only self-playing beat (§4.1, beat 1) starts after the hero image has painted. It plays beside the H1 and the search, never over them. |
| Pictures | Product pictures (cards, rails, the gallery) are painted when they reach the screen, on every page. No card gets a reveal, stagger, parallax, clip, mask or opacity change.<br>The hero window's view is a priced home. It is painted at first paint with its caption, and the sheers only ever uncover it.<br>In a selling section only view strips and type move. |
| Pinned scroll | **0 screens on every page** (plan `maxPinnedScreens` 0). No sticky stage, no `pin`, no scroll-jacking, no smooth-scroll library.<br>The first 48 px of ordinary scroll pull the hero open (72 px on desktop), then it finishes on a timer, so its payoff lands while the window is still on screen. |
| Calm until touched | One self-playing beat per visit on home (§4.1 beat 1, ≤ 1.05 s) and one on the collection (§4.4 B arrival, ≤ 1.05 s), each once per session. After it nothing moves at rest: no loop, marquee, auto-rotation, idle sway, video or ticking `requestAnimationFrame`.<br>Without GSAP there is no ScrollTrigger keep-alive to park (`LEARNINGS.md` 2026-11-22).<br>The only motion without a scroll or a tap is the desktop hover nudges (§4.1, §4.9), and they carry no content. |
| Phones first | Every moment is specified at 390 px first and has its phone row (§4.10). Both variants are built in the same section file in the same pass (media and container queries).<br>No pinned horizontal travel: rails are native scroll-snap. Each moment has the same beat, payoff frame and duration on both widths. |
| Reduced motion | **The CSS default is the finished frame of every moment:**<br>• window open edge to edge, sheers bunched, area names expanded and solid, notes shown;<br>• pill and bars appear without sliding;<br>• View Transitions off (`@view-transition { navigation: none }`);<br>• layout sheet shown without its iris.<br>JS adds a "waiting" state only when motion is allowed and the element is below the fold, so no-JS and reduced-motion visitors never see a hidden frame. |
| Save-Data | Motion stays, because it costs nothing. The three other hero views are fetched only when an area is picked (otherwise, when the Where field opens). On the collection, each area view is fetched on press or pick. Chapter strips use their 480 w files. |
| Stack | **No GSAP, no Lenis and no Motion on any page.** Instead:<br>• CSS transitions and keyframes driven by classes;<br>• one CSS variable (`--pull`) for the hero's pull;<br>• IntersectionObserver;<br>• WAAPI `el.animate()` for the layout iris;<br>• cross-document View Transitions.<br>**Why:** the plan allows 0 pinned screens and no long scrub, so every moment is a class change or a 48–72 px follow. GSAP + ScrollTrigger would add 46.2 KB gz (`library/references/motion-dev/README.md`) and do nothing CSS can't, on a live site that scores 96–98. If phase 2 adds a scrubbed scene, GSAP comes back on that page only. |
| Large area (audit W-6) | Each moment states what share of the screen it moves. §4.11 sets floors that are read from the `pixels` columns of `motion-parity.js`. A section that passes parity but misses its floor is a HIGH fix. |
| Smoothness | **Phone:** ≤ 10 % of frames over 50 ms at 4× CPU (the gate).<br>**Owner's screens:** ≤ 5 % of frames over 1.45 × the display frame at 2× on 1470 × 840 and 1920 × 1080 (30 Hz), during the hero glide. That glide is the heaviest frame: the desktop view's clip-path repaints.<br>Animate only transform, opacity, clip-path, colour, and the width and weight axes of one word at a time. |
| Changed from the brief | 1. **Shorter scroll range.** The hero opened over about 300 px of scroll on phones and 420 px on desktop. It now opens on a 48 / 72 px pull plus a 900 ms glide, because a scrub without a pin over the hero's exit finishes after the window has left a phone screen.<br>2. **A first draw.** On arrival the sheers move by themselves from 30 % to 24 %, so the bookable view is never held behind the sheers until a scroll. It also acts out the concept line: hoteliers open the curtains for you.<br>3. **Stack.** GSAP and Lenis are dropped (above).<br>4. **One rod.** The Reserve bar and the booking drawer share one gold rod (§4.6–4.7). |

## 4. Signature moments

| # | Page · section (plan id) | Moment | Trigger | Technique | JS gz | Media | Pinned |
|---|---|---|---|---|---:|---|---:|
| 4.1 | Home · `hero` | **Curtains Open** ★ signature | Arrival (beat 1), then the first 48 / 72 px of scroll (pull) and a timer (glide), or an area pick | NEW HELPER `pullOpen` + CSS transitions on `.is-open`; container-query type | 0.9 KB | LCP view 22 KB AVIF phone (measured), 78 KB desktop (measured); the 3 other views when Where opens | 0 |
| 4.2 | Home · heads of `palm`, `downtown`, `marina-bay`, `groups` | **The view widens** | Head half in view, once | `initReveals` (HELPER EXTENSION: `data-reveal="open"`, `data-reveal-at`) + CSS | shared | Strips lazy, 9–42 KB each (measured) | 0 |
| 4.3 | Home after the hero · collection `dates-bar` | **Dates pill on the rod** | Home: Search button leaves the screen. Collection: none (it stands on the window sill, then sticks with its rod already drawn) | `mountBar` (`lib/sticky-bar.js`) + `hideOnScroll` + CSS | 0.2 KB | 0 | 0 |
| 4.4 | Card → product (collection and home); collection `header` | **Window to home** ★ collection moment, and its companion **the curtains and the word** | Tap a card; arrival (once per session); tap an area chip | Cross-document View Transitions + NEW HELPER `morphOnNavigate`; CSS transitions (arrival) and WAAPI (pick) on two sheer panels and the H1's area word | ≈ 1 KB (it replaces the old fit and strip code) | Window view: 8.5 KB (780 w) or 17.1 KB (1170 w) AVIF on phones, 12.8 KB on desktop (measured); the other 5 on press or pick | 0 |
| 4.5 | Product · `details` | **The layout, opened** ★ product moment | Tap "See the layout" | `<dialog>` + WAAPI circle clip from the entrance | 0.6 KB | Layout sheet 46 KB, fetched near | 0 |
| 4.6 | Product · `stay-terms` → `more-dubai` | **Reserve bar on the rod** | The in-flow Reserve leaves the screen | `mountBar` + CSS | 0.1 KB | 0 | 0 |
| 4.7 | Product · S3 | **Booking drawer** | Tap Reserve | `lib/bag.js` restyled + CSS; drag on the rod | ≤ 4 KB lazy | 0 | 0 |
| 4.8 | Home `why` · product `reviews` | **Notes from the hotelier** | Note 60 % in view, once | `initReveals` (`data-reveal="ink"`) + CSS clip | shared | Kalam 300, 12 KB (measured) | 0 |
| 4.9 | Every card grid and rail | **Curtain wipe** (owner review 2026-11-30) | Card a quarter in view, once; never a card on screen at load | `cardWipes()` + CSS pseudo-elements on `.card__photo` | shared | 0 | 0 |
| 4.10 | Section heads (`.sec-h`, `.pdp-h2`, `.coll-next__h`, `.coll-ask__h`) | **Section rods** (owner review 2026-11-30): the head hangs from a 40 px gold rod that draws above it | Head half in view, once | `rods()` + CSS `.has-rod::after` (above the head: under a home rail head there are only 2 px before the cards) | shared | 0 | 0 |
| 4.11 | Cards, desktop pointer only | **Hover** (owner review 2026-11-30) | Hover | CSS: photo 1.03, sheers peek 5 % | 0 | 0 | 0 |
| 4.12 | Home hero sky word · collection drapes | **Window depth** (owner review 2026-11-30) | Scroll, `translate` only, capped (36/56 px word, 10 px drapes) | `parallax()`: one passive listener, one frame | shared | 0 | 0 |

### 4.1 Curtains Open (home `hero`, the signature)

| | |
|---|---|
| **Where** | **Home `hero`, phone at rest.** This is the art director's frame, unchanged. Under the 2-line H1 sits the **window**:<br>• a 182 px band under a 2 px gold rod with round ends, inset 12 px, with 18 px corners;<br>• the Downtown view `4-bedroom-apartment-downtown-dubai-b999b-1.webp` (Burj Khalifa skyline, bright sky);<br>• two pleated linen sheers, each covering 30 % of the width;<br>• the aria-hidden word **DUBAI** in the sky, a navy outline set condensed;<br>• the navy caption chip "View from Full Burj Khalifa View Apartment · AED 2,538 · 3 nights from 29 Nov →", which links to that home.<br>The search card sits on the sill, overlapping the window by 16 px.<br>**Desktop.** The window is the right 58 % of the hero, 640 px tall, beside the H1, search, chips and proof. |
| **What the visitor sees** | **0 First paint.** The frame above, with everything readable.<br>**1 The hotelier draws them.** Once the view has painted, the sheers glide by themselves from 30 % to 24 %. Then nothing moves.<br>**2 The pull.** The first 48 px of scroll (72 px on desktop) move the sheers with the thumb, and the word starts to widen.<br>**3 The glide.** Past that point the curtain runs on by itself:<br>• the sheers bunch into two 8 px strips, and their pleats tighten;<br>• the window opens edge to edge;<br>• the rod reaches the screen edges;<br>• DUBAI goes from condensed outline to expanded solid.<br>**4 Latched.** The window stays open for the rest of the visit. |
| **Payoff frame** | **Phone.** At about 170 px of scroll the header has hidden. At the top of the screen is the full-bleed view, with DUBAI solid across its sky and the sheers bunched at its edges. The caption chip sits in the view. Below it are the search card on the sill, the chips, the proof line, and the first row of Guest favourites with prices.<br>The glide lasts 900 ms. A visitor who stops anywhere between 48 and 350 px of scroll sees it finish on screen.<br>**Desktop.** The view meets the hero's right and top edges, beside the H1 and the search. |

**Beats and timing**

| Beat | Trigger | Phone (< 1024 px) | Desktop (≥ 1024 px) | What changes |
|---|---|---|---|---|
| 0 | HTML | Sheers 30 %; clip `inset(0 12px round 18px)`; word font-stretch 62 %, weight 300, outline | Sheers 30 %; clip `inset(24px 24px 24px 0 round 18px)` (the box already runs to the viewport's right edge and the hero's top) | — |
| 1 First draw | `heroReady()` (the view has loaded and painted) + 150 ms; once per session | Sheers scaleX 1 → .8 (to 24 %), 900 ms `--ease-inout` | Same | transform |
| 2 Pull | scrollY 0 → 48 px (desktop 72 px), following the thumb exactly | `--pull` 0 → 1: sheers .8 → .57 (17 %); word stretch 62 → 80 %, weight 300 → 420; rod caps move 30 % of the way out | Same | One CSS variable on `.window`, written in `requestAnimationFrame` by a passive scroll listener, only while scrollY < the pull distance |
| 3 Glide | scrollY crosses 48 / 72 px downward; or an area is picked; or a restored scroll is already past it | `.is-open`, 900 ms `--ease-out`:<br>• sheers → 8 px strips (scaleX ≈ .068);<br>• clip → `inset(0 round 0)`;<br>• rod scaleX → 1, caps at the screen edges;<br>• word stretch 125 %, weight 720;<br>• fill alpha 0 → 1 over 600 ms after 300 ms | Same 900 ms:<br>• sheers scaleX ≈ .032;<br>• clip → `inset(0 0 24px 0 round 0 0 0 18px)` (top and right flush);<br>• the rod rides up 24 px with the frame | Class; CSS transitions |
| 4 Latch | End of the glide | The listener is removed and `sessionStorage['bnbme:window'] = 'open'`. Back and reload render the window open, with no glide and no first draw | Same | — |
| Hover | Pointer over the window before beat 3 (fine pointer only) | — | Sheers drift 12 px outward (220 ms) and back on leave | transform |
| Area pick | The search card's "Where" field | **View:** the new view is decoded (`img.decode()`) and fades in over the old one (400 ms `--ease-out`, opacity on the new image only, so it never dips to linen).<br>**Word:** out 160 ms, swap, in 240 ms; if the window is open, it also widens from stretch 87 % to 125 %.<br>**Caption:** swaps with the view.<br>**Not open yet:** the pick starts beat 3 | Same | opacity, class |

**Area picks** (word for word from the brief, for the views and captions; word ink from each band crop, checked by eye on 2026-11-28):

| Area | View | Caption | Word ink |
|---|---|---|---|
| All Dubai (default) and every other area | `4-bedroom-apartment-downtown-dubai-b999b-1` | "View from Full Burj Khalifa View Apartment · AED 2,538 · 3 nights from 29 Nov" | navy (bright sky) |
| Palm Jumeirah | `1-bedroom-apartment-palm-jumeirah-dubai-c6fbb-1` (dusk beachfront) | Links to the built product page; "AED 1,688 · 3 nights from 29 Nov" | linen (dusk) |
| Dubai Marina | `2-bedroom-apartment-marina-dubai-6b2c8-5` | "Sea View from 54th Floor" · "AED 5,896 · 3 nights from 23 Dec" | navy (hazy sky) |
| Business Bay | `2-bedroom-apartment-business-bay-dubai-0ea91-1` | "AED 2,071 · 3 nights from 30 Nov" | navy (pale sky) |

**Scene**

```
.hero-window                      not clipped; holds the rod
├ .window__rod                    2 px --gold, ::before / ::after round caps; scaleX + caps translate
└ .window                         container-type: inline-size; clip-path; the sell-probe "card" (img + price + link)
  ├ picture > img                 LCP: prerendered, fetchpriority="high", preloaded; never transformed, never below opacity 1
  ├ .window__word                 aria-hidden; absolutely placed in the sky (top 12 %); font-stretch, font-weight, color, -webkit-text-stroke 1.5px
  ├ .window__sheer--l / --r       --sheer linen; 7 pleat bands (repeating-linear-gradient), a hem line and gathering under the rod; transform-origin at the outer edge
  └ a.window__caption             navy chip; the link; never moves
```

| | |
|---|---|
| **Technique** | **NEW HELPER `pullOpen`** (signature in §4.15), in `lib/motion-core.js`. The section file binds it, and CSS transitions run the glide.<br>**Word size.** The word is sized without JS: `font-size: calc(100cqw * var(--fit))`, where `--fit` is 1 ÷ the word's width in em at stretch 125 % and weight 720. It is measured once per word by the builder and kept in `lib/views.js`. The size never shifts.<br>**Word face.** The word uses an alias `@font-face` ("Archivo Word", the same woff2 URL, so one download) with `font-display: block`. The decoration never flashes in a fallback font.<br>**Why not GSAP or ScrollTrigger:** no scrub longer than 72 px; 46 KB.<br>**Why not CSS `animation-timeline`:** Firefox lacks it, and the latch needs JS anyway.<br>**Why clip-path, not margin:** the box has its payoff size from first paint, so nothing shifts.<br>Pattern: motionsites technique 9, the framed inset card that grows to full bleed. |
| **Build rules** | • Keep the sheers, word and rod caps inside `.window`. Then sell-probe reads the view as an uncovered, painted picture: `elementFromPoint` hits a child of the card.<br>• `will-change: transform` on the two sheers only, until beat 4.<br>• The view image never gets a transform. It is the LCP, and the plan forbids Ken Burns.<br>• Never cover the H1, Search or the proof line. The first priced card stays on screen 1 (§5 budget), because no beat changes layout.<br>• On home, the header hides on the first scroll down (`hideOnScroll`, offset 96), so the phone payoff lands at the top of the screen. |
| **Phone translation** | The same four beats with the same durations, built for the band, not a shrunken desktop stage:<br>• a full-width 182 px band;<br>• a 48 px pull;<br>• the header hides so the open view reaches the top edge;<br>• no hover beat (beat 1 is the hint on both widths);<br>• no pin.<br>Payoff: the full-bleed band, DUBAI expanded and solid, two 8 px strips, then the first priced row. |
| **Reduced motion** | No beats. `.is-open` from first paint through the media query in CSS, no JS: full-bleed view, DUBAI expanded and solid, 8 px strips, rod at the edges. An area pick swaps at once. |
| **Cost** | **JS:** ≈ 0.9 KB gz (`pullOpen` 0.5 + the section binding 0.4).<br>**Phone LCP:** the band crop at 960 × 448 is 22 KB AVIF / 30 KB WebP (measured), with 480 × 224 for 1× screens.<br>**Desktop LCP:** 1280 w, 78 KB AVIF / 110 KB WebP (measured).<br>**Other views, fetched when the Where field opens** (Save-Data: on pick; phone band AVIF, measured): c6fbb 35 KB, 6b2c8 18 KB, 0ea91 12 KB.<br>**LCP risk:** low. A static image in the HTML, preloaded, with no entrance.<br>**CLS:** 0. The box and the type size are set in CSS. |
| **Sell-path cost** | **0 pinned screens** (plan `pinScreens` 0 for `hero`). The pull is 48 px (0.06 of a screen) of ordinary scroll, then it plays on a timer while the page keeps moving.<br>While it plays the visitor can tap:<br>• "Search 73 Dubai homes" (on screen until about 440 px of scroll);<br>• the caption chip (a priced home);<br>• the area chips;<br>• the first Guest favourites cards. |
| **How the gate sees it** | **motion-parity:**<br>• beat 1 changes pixels at both widths inside the 2.4 s opening window ("the opening plays on the phone too");<br>• `hero` changes at the first scroll stop at both widths (floors in §4.11).<br>**sell-probe:** the H1 and Search are seen by 1.5 s, and the window counts as a painted, uncovered picture. |

### 4.2 The view widens (home chapter heads)

| | |
|---|---|
| **Where** | Home chapter heads `palm`, `downtown`, `marina-bay`, `groups`. Each head is a small window:<br>• a view strip (80 px on phones, 280 px on desktop), inset 12 px with 12 px corners and two 8 px sheers at its edges;<br>• under it the area name in Archivo, fit to the column at stretch 125 %: PALM JUMEIRAH · DOWNTOWN · DUBAI MARINA · / BUSINESS BAY · ROOM FOR / THE WHOLE GROUP;<br>• then the count, the three view tags and the rail.<br>When the head is half in view, the name widens from condensed outline to expanded solid, the strip opens to the edges and its sheers slide out. |
| **Trigger and timing** | The head's centre crosses the bottom of the screen (IntersectionObserver, threshold .5). It plays once.<br>**Name:** font-stretch 62 → 125 % and weight 300 → 720, 900 ms `--ease-out`; fill alpha 0 → 1 over 600 ms after 300 ms.<br>**Strip:** clip `inset(0 12px round 12px)` → `inset(0 round 0)`, 900 ms `--ease-out`.<br>**Sheers:** translateX ∓100 %, 700 ms `--ease-inout`, after 100 ms.<br>Count and tags do not move. |
| **Technique** | `initReveals`, HELPER EXTENSION (§4.15): `data-reveal="open"` and `data-reveal-at=".5"`, with CSS transitions in `area-chapter/section.css`.<br>**Multi-line names** break at fixed points: one block per line, `white-space: nowrap`. The fit is taken from the widest line at stretch 125 %, so widening never reflows the lines or makes words collide (MOBILE-PARITY, kinetic-headline row).<br>**Why not ScrollTrigger:** a class added once in view is all it needs. |
| **Phone translation** | The same trigger (half in view), the same 900 ms and the same payoff: strip edge to edge, name expanded and solid. The strip is 80 px. Names fit the 366 px column (PALM JUMEIRAH sets at about 35 px). |
| **Reduced motion** | The open frame is the CSS default: no waiting state. |
| **Cost** | No JS beyond the shared reveal code. Strips load lazily with `preloadNear`. Measured AVIF:<br>• phone, 960 × 200: palm 14 KB, downtown 9 KB, marina-bay 25 KB;<br>• desktop, 1440 × 280: 22 / 16 / 42 KB;<br>• `groups`: budget ≤ 40 KB.<br>No LCP risk. Strip and name ≈ 25 % of the phone screen. |
| **Sell-path cost** | 0 screens held. The rail under each head is painted at once and can be tapped while the head plays. |

### 4.3 Dates pill on the rod (home after the hero; collection `dates-bar`)

| | |
|---|---|
| **Where** | **Home.** Once the hero's Search button has left the top of the screen, a 48 px paper pill drops in under the header: "All Dubai · Add dates · 2 guests", a navy Search, and a gold rod line on its bottom edge. When the header is hidden, the pill sits at the top.<br>**Collection.** The same pill **stands on the sill** of the header window, as the search card does on home.<br>• Phones: it covers the window's last 16 px (12 px on screens up to 639 px tall).<br>• 768–1023 px: it has its own full-width row, 8 px under the window.<br>• From 1024 px: it sits under the area word in the left half, with its bottom edge level with the window's.<br>It then sticks under the header. Nothing animates when it sticks (plan motion `none`).<br>**Tap** opens the dates sheet. It is a search, not a buy bar (plan). |
| **Trigger and timing** | **Home.** `mountBar(pill, searchButton)` adds `.is-on`: translateY(−110 %) → 0, 220 ms `--ease-out`. The rod then draws, scaleX 0 → 1 from the centre, 320 ms after 80 ms. The pill hides over the footer and while a sheet is open (`mountBar`). It follows the header: `hideOnScroll` hides the header on scroll down and shows it on scroll up, and the pill moves between top 0 and 48 px in 220 ms.<br>**Collection.** `position: sticky` under the header; its top follows the header as on home (48 px, or 0 while the header is hidden).<br>• **At rest:** the wrapper is transparent with no rod line of its own, because the window's rod is the one on screen.<br>• **Stuck (`.is-stuck`):** the wrapper is linen with a 2 px gold rod under it, and it changes at once, with no transition. It is **54 px** tall on phones and tablets (48 pill + 4 linen + 2 rod) and **56 px** from 1024 px (52 + 2 + 2), so it stays within the plan's 56 px. The linen and rod under the pill are a box-shadow, so nothing below moves.<br>Home keeps its drop and rod draw unchanged.<br>**Dates sheet.** Rises in 220 ms `--ease-out`, scrim 220 ms; the page keeps its scroll position. |
| **Technique** | **Home:** the existing `mountBar` with a top-docked class `.dates-pill`. Not `.sbar`: `base.css` hides `.sbar` from 768 px. Plus the existing `hideOnScroll` and CSS.<br>**Collection:** CSS sticky plus a 1 px marker, `span.coll-pill__mark[data-pill-mark][aria-hidden]`.<br>• The marker has the negative margin that pulls the pill up; the pill has none.<br>• `coll-header`'s `render()` outputs it **after** `</section>`. Never put it first in `dates-bar`'s `render()`: boot mounts a section on its first element (`data-s`).<br>• `dates-bar`'s `mount` sets `.is-stuck` when `mark.getBoundingClientRect().top <= (html.header-hidden ? 0 : 48)`. It runs in one `requestAnimationFrame` per passive `scroll` event, plus `resize` and `header:hide`. Nothing runs at rest. |
| **Phone translation** | The phone is the main form.<br>**Home:** full width; desktop centres the same pill under the header (720 px at most), with the same drop and rod.<br>**Collection:** the same sticky bar and rod at every width. Only the resting place changes (row 1), and the pill always starts on the column's left edge. |
| **Reduced motion** | Home: the pill appears and sticks without sliding; the rod is already drawn. Collection: no change, because nothing slides. |
| **Cost** | ≈ 0.2 KB for home and ≈ 0.2 KB for the collection marker; no media. |
| **Sell-path cost** | 0 held. It keeps the search one tap away on every screen. The proof line "4.8 across all homes · DTCM licensed" is inside the pill, so it shows on the first screen and in the sticky bar. |

### 4.4 Window to home (the collection's moment), and the curtains and the word

**A. Card → home**

| | |
|---|---|
| **Where** | From the collection grid, and from every home rail, to the built product page. Tapping a card grows its photo out of the card into the product page's first gallery tile (the dusk beachfront) while the rest of the page crossfades: the window becomes the home. The grid itself never moves. |
| **Trigger and timing** | Tap (navigation). `::view-transition-group(home-photo)`: 400 ms on desktop, 360 ms on phones, `--ease-out`. The root crossfades in 200 ms, replacing the starter's 260 / 380 ms slide. Back plays it in reverse when the browser restores the page from the back-forward cache. |
| **Technique** | Cross-document View Transitions (`@view-transition { navigation: auto }`, already in `base.css`), with **NEW HELPER `morphOnNavigate`** (§4.15) in `lib/vt.js`:<br>• on `pageswap`, it names only the tapped card's image, and only when the destination is a built page;<br>• on `pagereveal`, it names gallery tile 1;<br>• both names are cleared when the transition finishes.<br>**No blank landing:** tile 1 carries its LQIP (`lib/lqip.json`) as a background.<br>**Prefetch:** pointerdown fetches the target's tile-1 image (`new Image()`); `<script type="speculationrules">` prefetches built product URLs (eagerness `moderate`).<br>**Same crop at both ends (collection cards).** The card photo and gallery tile 1 are both 3:2, uncropped, with `object-position: 0 0` and no `transform` on the card image. That covers `data-wm` photos too, so the layers never differ in crop or height. The 7 photos that are not 3:2 also match, because tile 1 gets the same `object-position: 0 0`. In `base.css`: `::view-transition-image-pair(photo) { overflow: hidden }` and `::view-transition-old(photo), ::view-transition-new(photo) { width: 100%; height: 100%; object-fit: cover; object-position: 0 0 }`. The 3:2 match is calculated; the builder checks it on captured frames. Home rails keep their own card crops.<br>**Firefox:** a plain navigation.<br>**Why VT, not Flip:** no SPA router, 0 KB, and it ports to Next.js (`next/link` with the same CSS). |
| **Phone translation** | The same morph (Chrome Android, Safari 18.2+), 360 ms. The 3:2 collection card photo grows into the 390 × 260 tile (3:2). The payoff frame is identical: the tile in place, with the buy panel under it. |
| **Reduced motion** | `@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none } }`: an instant page change. |
| **Cost** | ≈ 0.5 KB; no extra media. The tile-1 file is the product page's own LCP, fetched about 100–300 ms earlier. No `blocking="render"`, so no LCP risk is added. |
| **Sell-path cost** | 0. It shortens the path, because the product page is prefetched on press. |

**B. The curtains and the word (collection `header`, companion)**

> **PM signed off 2026-11-29,** with the conditions in the status block at the top of this file. Not built yet. Still with the owner: the 1728 × 1117 overlap (open, not accepted). It replaces the thin window strip, the 520 × 120 desktop window, the outline "R8" opening and the `fit()` / `--k` sizing. All four are removed. The numbers come from a throwaway browser mock of this design (§5 Collection, "How the numbers were made").

| | |
|---|---|
| **Where** | Collection `header`. **The window is the heading.** A gold rod carries two linen sheers, **tied back** with gold bands, and between them is the area's real view.<br>• **Phones (< 768 px):** the window is full width, and the H1 sits **in its sky**: "Holiday homes in", with the area word large under it. The dates pill stands on the sill.<br>• **768 px and up:** the H1 sits on linen in the left 48 %, and the window fills the right 52 %. No text sits on the photo. |
| **At rest** (also the first frame with no JS, reduced motion, or no arrival beat) | The **finished frame** has the rod drawn, the sheers tied back, the view open and the word expanded. It needs no tap, and nothing moves. |
| **Beat 1: arrival** | **When:** once per session, on a fresh load with no query string. Never after Back/Forward, on `?area=` links or under reduced motion.<br>**Start frame (first paint):** each sheer panel covers 28 % of the window (`scaleX(.56)` of its half), and the word is solid navy at font-stretch 62 %, weight 400. The H1 is readable from the first frame, above the panels.<br>**Play:** once the view image has loaded (at most 1,200 ms after `mount`) plus 150 ms, the panels go to `scaleX(0)` and the word to its final stretch and weight 720. Both take 900 ms on `--ease-out` and run once. |
| **Beat 2: area pick** (also when the area is cleared) | **0 ms:** the grid and count update at once, as now. The word fades out (opacity 1 → 0, 120 ms, `--ease-out`). Both panels close (`scaleX` 0 → 1, 200 ms, `--ease-inout`).<br>**Closed:** when the panels have closed **and** the new view has loaded (or 400 ms after the tap, whichever comes first), swap the view, `--veil`, the word, `--st` and `--em`.<br>**Open:** the panels open (`scaleX` 1 → 0, 520 ms, `--ease-out`). At the same time the word fades in (160 ms) and widens from font-stretch 62 % to its final stretch (520 ms, `--ease-out`).<br>**Total:** 720 ms, or 920 ms at most if the view is late (the mock run took 751 ms).<br>The panels play on **every** pick, even where two areas share one view (9 of the 14 use the Dubai view). |
| **Word size and stretch** | **No JS measuring.** The word is its own line in a box of fixed height (`--box`). Its size is `min(var(--cap), 100cqw / var(--em))`, so the longest name shrinks and never wraps. `--st` is the final stretch and `--em` is the word's width in em at that stretch. Both come from this table, kept in `lib/views.js` as `WORD_H1`. They replace `FIT_H1`, `fitAttr`, `fit()`, `refit()` and `--k`, which go. |
| **`WORD_H1`** (`--st` / `--em`; width measured at weight 720, letter-spacing -.01em, plus a small margin) | Dubai 125 / 3.43 · Downtown 125 / 6.38 · Palm Jumeirah 125 / 8.84 · Dubai Marina 125 / 7.82 · Business Bay 125 / 8.05 · The Greens 125 / 6.96<br>Al Badia Hillside 118 / 8.99 · Al Barsha South 118 / 9.02 · Dubai Sport City 118 / 9.08 · Dubai Maritime City 112 / 10.36 · Dubai Creek Harbour 106 / 10.45<br>Dubai Production City 100 / 10.25 · Jumeirah Lake Towers 100 / 10.60 · **Jumeirah Village Circle 100 / 10.85** · **Jumeirah Beach Residence 100 / 12.93** (longest)<br>Every name widens from 62 % and ends at **100 % or more**. Jumeirah Village Circle's word is 7.38 em wide at 62 % and 10.84 em at 100 %. Any other name uses 100 % and its own measured width. |
| **Views** | `STRIPS` becomes `VIEWS`: one view per area, plus the Dubai view for the 9 areas without their own.<br>• Dubai and the 9 others: `4-bedroom-apartment-downtown-dubai-b999b-1`<br>• Downtown: `3-bedroom-apartment-downtown-dubai-d95c1-2`<br>• **Palm Jumeirah: `studio-palm-jumeirah-dubai-e8b42-1`** (new). It is a Palm home's own 2000 px photo with open sky, and it replaces `09e63-1`, whose balcony rail filled the crop.<br>• Dubai Marina: `2-bedroom-apartment-marina-dubai-6b2c8-5`<br>• Business Bay: `2-bedroom-apartment-business-bay-dubai-0ea91-1`<br>• Jumeirah Village Circle: `studio-jumeirah-village-circle-dubai-79890-2` (recropped for the sky and skyline)<br>All are free crops of photos already in `source/` (sizes and focus values in §5, "Image crops"). Every crop leaves out the bnbme mark, so no mark is cut. |
| **Veil** (phones only, where text sits on the photo) | A linen gradient over the top of the view (linen `rgb(248 245 239)`): full strength to 50 % of the window's height, then fading out by 82 %. Strength, `--veil`: **Dubai 0**, **Jumeirah Village Circle .72**, **every other area .4** (also where it shows the Dubai view). Set `--veil` on `.coll-window` with the view.<br>• On phones up to 639 px tall: at least .72, full to 84 %, gone by 100 %.<br>• At 480–767 px wide: at least .72.<br>• From 768 px: no veil, so the photo stays bright.<br>**Contrast of navy against the photo behind the H1** (measured in the mock without the text; 8 names at 390 × 844, 360 × 800, 390 × 664, 360 × 640, 375 × 553, 430 × 932 and 600 × 960, so 56 checks): the lowest 5th-percentile value is **6.0:1** for "Holiday homes in" and **5.6:1** for the word. Pixels under the target (4.5:1 for the small line, 3:1 for the word) round to 0 % in all 56. |
| **Technique** | **Arrival.** An inline script in the head of `stays/dubai/index.html` sets the start frame before first paint. Put it right after the script that adds the `js` class (the script is under this table).<br>In `mount`, if `coll-draw` is present: wait for the view and the 150 ms, add `coll-drawing`, force a reflow, remove `coll-draw`, set `sessionStorage['bnbme:coll-drawn'] = '1'`, and remove `coll-drawing` after 950 ms. The 3 s timeout opens the window if the script never runs. Don't use the key `bnbme:coll`: it stores the visitor's place for Back.<br>**Pick.** `el.animate()` on the two panels and the word, using the timings above.<br>• Give each pick a run number, and check it after every `await`. The newest pick wins.<br>• A pick during the close keeps that close and changes its target. A pick during the open starts a new close from the panels' current `scaleX`.<br>• When a run ends or is replaced, cancel its animations, so no `fill: forwards` is left behind.<br>**Warm-up.** On `pointerdown` and `focusin` on an area chip, load that area's `<picture>` off-screen, with `loading="eager"` and the same `<source>`s, so the real one is cached.<br>**Layers.** The H1 wrapper (`z-index: 1`) sits above `.coll-window` (`isolation: isolate`). Inside the window, from back to front: view, veil, panels 1, drapes 2, rod 3. The **drapes** are static and shaped by a CSS mask. Only the straight **panels** behind them move.<br>**Not used:** GSAP, Lenis, Flip. Only `transform`, `opacity` and one word's width and weight axes animate. |
| **Phone translation** | The same beats, durations, easing and payoff at every width, and no beat is desktop-only. Phones: the panels pass **behind** the H1, over the view. Desktop: the same panels cross the window on the right while the word widens on linen. |
| **Reduced motion** | **Arrival:** the finished frame from first paint, with no `coll-draw` class.<br>**Pick:** the view, veil, word and count change at once, and the panels stay open. Arriving on `?area=`: the area's word and view, with no motion, as soon as that area's homes are drawn. |
| **After Back** | From the back-forward cache, the page returns as it was left. If Back has to reload the page, `type === 'back_forward'` skips the arrival (this is critic fix 14). |
| **Cost** | **JS:** about 1 KB, replacing the old fit and strip code. **Media:** table in §5, "Image crops". **LCP:** the window view replaces the first card photo as the likely LCP image (§4.12). **CLS:** 0, because every box in the header has a fixed height. |
| **Sell-path cost** | 0 px held and 0 pinned. Nothing in the buying path waits for the panels: during both beats the pill, chips, filters and cards stay visible and tappable. **The first card never moves:** its top stayed the same at every size through all 3 sorts and 14 picks, and through a sampled arrival and a Jumeirah Village Circle pick at 390 px (mock). |

```html
<!-- stays/dubai/index.html, in the head, right after the script that adds the "js" class -->
<script>try{var n=performance.getEntriesByType('navigation')[0]||{},r=document.documentElement;if(!location.search&&n.type!=='back_forward'&&!sessionStorage.getItem('bnbme:coll-drawn')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('coll-draw');setTimeout(function(){r.classList.remove('coll-draw')},3000)}}catch(e){}</script>
```

### 4.5 The layout, opened (product `details`, the product page's moment)

| | |
|---|---|
| **Where** | Product `details` → "Where you'll sleep": a 358 × 150 crop of the "bnbme layout" sheet (`1-bedroom-apartment-palm-jumeirah-dubai-c6fbb-5.webp`) with "See the layout".<br>**Tap.** The full sheet opens edge to edge, and the drawing is revealed from its ENTRANCE arrow (top centre of the plan, about 56 % across and 7 % down the sheet) out through the rooms, as if the door had opened. Then the visitor can pinch to zoom.<br>The four hotelier notes are repeated under it as text. The sheet's band (m², 1.5 bathrooms, three services) is never repeated as text (§6).<br>The dialog's foot repeats "AED 1,688 · 3 nights from 29 Nov · Reserve", so the buy path does not leave the screen (one filled button in the dialog). |
| **Trigger and timing** | **Tap.** A `<dialog>` opens. The paper sheet, close button and Reserve foot appear at once, so there is nothing to wait for.<br>**Iris:** the drawing's clip goes from `circle(0 at 56% 7%)` to `circle(150% at 56% 7%)` over 600 ms `--ease-inout` (WAAPI `el.animate`).<br>**Notes:** the text notes fade up in 220 ms, after 400 ms.<br>**Close** (Esc, ✕, scrim, or swipe down on phones): a 220 ms fade, with no reverse iris. |
| **Technique** | Native `<dialog>` + WAAPI (no library).<br>**Zoom on phones:** native pinch (`touch-action: pinch-zoom` on the scroller, image at 1280 w).<br>**Zoom on desktop:** a click toggles 2× at the click point (transform-origin at the pointer, 320 ms `--ease-out`); drag to pan. |
| **Phone translation** | The main form: a full-screen dialog (100svh), the same iris and duration, and pinch zoom. Desktop: the same dialog at 86vh, centred on shade. Same payoff: the whole plan, readable, with Reserve under it. |
| **Reduced motion** | The sheet is shown at once, with no iris; zoom is instant. |
| **Cost** | ≈ 0.6 KB in the details code. The sheet (1280 w, 46 KB WebP as crawled; AVIF is smaller) is fetched when `details` comes within 800 px (`preloadNear`), so the iris never reveals a blank. The crop uses a 720 w file. No LCP risk. |
| **Sell-path cost** | 0 held. Reserve sits in the dialog's foot. |

### 4.6 Reserve bar on the rod (product, `stay-terms` → `more-dubai`)

| | |
|---|---|
| **Where** | Product. Once the in-flow Reserve has left the top of the screen, a 64–72 px navy bar slides up with a 2 px gold rod on its top edge, "AED 1,688 · 3 nights from 29 Nov" and a gold Reserve. It follows the picked dates, sits on top of the consent bar while that shows, and hides over the footer and while a sheet is open. |
| **Trigger and timing** | `mountBar(bar, reserveButton)`: translateY(110 %) → 0, 220 ms `--ease-out` (the starter's 300 ms, tightened to `--t-fast`). The rod then draws from left to right, scaleX 0 → 1, 320 ms after 60 ms, once per showing. When the dates change, the price text crossfades in 160 ms. |
| **Technique** | The existing `mountBar` + CSS. Desktop shows the bar too: override `base.css`'s `display: none` from 768 px for `.reserve-bar`. |
| **Phone translation** | The main form: full width. Desktop: the same bar, centred, 960 px at most, with the same timing. |
| **Reduced motion** | The bar appears without sliding; the rod is already drawn. |
| **Cost** | ≈ 0.1 KB; no media. |
| **Sell-path cost** | It is the sell path: Reserve stays on screen for the rest of the page (plan `stickyBuyBar`). |

### 4.7 Booking drawer (product, S3)

| | |
|---|---|
| **Where** | Reserve (in flow, in the bar or in the layout dialog) raises "Your stay" from the bottom: a paper sheet whose handle is the gold rod. Opened from the bar, the sheet rises from behind it, so the bar's rod becomes the drawer's handle.<br>**Inside:** the two rates as radio cards, their lines word for word. A short gold rod marks the chosen rate and slides between them.<br>**Reserve** shows the toast "Booking is not in this preview". |
| **Trigger and timing** | **Tap.** The sheet goes from translateY(100 %) to 0 in 320 ms `--ease-out`; the scrim from 0 to .4 in 220 ms; the bar fades in 120 ms under it.<br>**Rate change:** the indicator moves in 220 ms.<br>**Close:** ✕, scrim, Esc, or dragging the handle down. The sheet follows the finger: released past 30 % of its height (or flicked), it closes in 220 ms; otherwise it returns in 220 ms. |
| **Technique** | The existing `lib/bag.js` restyled (lazy chunk), CSS, and about 0.4 KB of pointer-drag code on the handle. |
| **Phone translation** | The main form: a bottom sheet, 88svh at most. Desktop: the same bottom sheet, centred and 560 px wide, with the same rise; the drag works with a mouse. |
| **Reduced motion** | Opens and closes instantly; the indicator jumps. |
| **Cost** | A lazy chunk of 4 KB gz at most, prefetched when the browser is idle; no media. |
| **Sell-path cost** | It is the buy step. |

### 4.8 Notes from the hotelier (home `why`; product `reviews`)

| | |
|---|---|
| **Where** | **Home `why`:** the 2018 story line, bottom right.<br>**Product `reviews`:** "your guest whisperer, Laya" on replies that carry it.<br>Kalam 300 in gold-ink, written in from left to right the first time it is read. Only these two sections, which the plan marks `reveal`. Product `host-help` (plan motion `none`) shows the same sign-off as set, with no ink-in. |
| **Trigger and timing** | When the note is 60 % in view, once: clip `inset(0 100% 0 0)` → `inset(0)`, 700 ms `--ease-inout`. If Kalam is not ready at the trigger (`document.fonts.check`), the wipe waits for `document.fonts.load` (600 ms at most). Lines of a multi-line note are revealed together by one wipe. |
| **Technique** | `initReveals` extension: `data-reveal="ink"`, `data-reveal-at=".6"`. This is the existing `swirlWipe`, written as CSS so it needs no GSAP. |
| **Phone translation** | Same. |
| **Reduced motion** | Shown. |
| **Cost** | No JS of its own. Kalam 300 Latin is 12 KB (measured): self-hosted, `font-display: swap`, not preloaded. |
| **Sell-path cost** | 0. |

### 4.9 Quiet reveals and micro-states (not moments)

| Element | Phone and desktop | Reduced motion |
|---|---|---|
| Section headings below the fold (`reviews`, `why`; `favourites` only where it starts below the fold). `faq`, `ask-for-dates` and `riyadh` are plan motion `none`: their headings do not move | `[data-reveal]` fade-up of 12 px (base.css uses 28 px; bnbme overrides it), 520 ms `--ease-out`. Never on a card, price, rail or buy block, and never on anything inside the first screen at load (HELPER EXTENSION, §4.15) | Shown |
| "4.8" in home `reviews` | `data-reveal="open"`: stretch 87 → 125 %, 900 ms, once | Expanded |
| `why` rows 01–04 | Fade-up group, 90 ms step (text only) | Shown |
| Cards, grids, rails, gallery, Riyadh row, ask-for-dates cards | **No motion.** Painted on arrival. First row eager, the rest lazy with `preloadNear` (800 px) | — |
| Rails | Phones: native swipe with snap. Desktop: `railArrows` (`lib/rail.js`) with native smooth scroll | Instant |
| `doors` | Desktop hover slides one sheer 12 px (220 ms). Phone and desktop: press scale .97 (120 ms). The section does not move on scroll at either width (plan motion `none`) | No nudge |
| Buttons, chips, cards | Press scale .97, 120 ms. Focus ring `--sea` 2 px, instant | Focus only |
| FAQ, things-to-know `<details>` | `interpolate-size: allow-keywords` + a 220 ms `::details-content` block-size transition where supported; instant elsewhere | Instant |
| Filter sheet, dates sheet, menu | Sheet 220 ms `--ease-out`, scrim 220 ms; the page keeps its scroll position | Instant |
| Consent bar | In the first-paint HTML with no entrance. Leaves with a 220 ms slide down on a choice | Instant |
| Header | `hideOnScroll` (offset 96 on home, 120 elsewhere), transform 220 ms | Instant |
| Toasts | 220 ms | Instant |

### 4.10 Phone parity table

| # | Moment | Desktop technique | Phone technique (< 768 px; < 1024 px where noted) | Same payoff frame? | Phone cost |
|---|---|---|---|---|---|
| 4.1 | Curtains Open | First draw, 72 px pull, 900 ms glide; window in the right 58 %, 640 px; hover nudge | First draw, 48 px pull, 900 ms glide; full-width 182 px band; the header hides so the payoff lands at the top (< 1024 px) | Yes: view edge to edge, DUBAI expanded and solid, sheers bunched | 0.9 KB JS; LCP band 22 KB AVIF; other views when Where opens |
| 4.2 | The view widens | Observer at half in view, CSS 900 ms, 280 px strip | Same, 80 px strip | Yes | Shared JS; strips 9–25 KB, lazy |
| 4.3 | Dates pill on the rod | Home: `mountBar` drop under the header, centred, 720 px. Collection: under the area word in the left half, level with the window's foot; sticky with its rod already drawn, no animation | Home: same, full width. Collection: on the window sill, covering its last 16 px (12 px on screens up to 639 px tall); the same sticky bar, 54 px. 768–1023 px: its own full-width row | Yes | 0.4 KB |
| 4.4 A | Window to home | Cross-document VT, 400 ms, the same 3:2 crop at both ends | Cross-document VT, 360 ms, the same 3:2 crop at both ends | Yes | 0.5 KB |
| 4.4 B | The curtains and the word: arrival | Window on the right: panels 28 % each side → open, word 62 % → 125 % on linen; 900 ms `--ease-out`, once per session | The same panels and word, 900 ms; the window is full width, the word sits in its sky, and the panels pass behind it | Yes: rod, tied-back sheers, open view, expanded word | Part of ≈ 1 KB JS; view 8.5 / 17.1 KB AVIF |
| 4.4 B | The curtains and the word: area pick | Panels close 200 ms, the view and word swap, then panels open and the word widens to 100–125 % in 520 ms; 720 ms in all | Same beats and timings; the panels pass behind the H1 | Yes: the new area's view is open and its word expanded | Part of ≈ 1 KB JS; view on press or pick, 5.9–64.6 KB AVIF |
| 4.5 | The layout, opened | Dialog 86vh, iris 600 ms, click zoom | Full-screen dialog, iris 600 ms, pinch zoom | Yes | 0.6 KB; 46 KB sheet, fetched near |
| 4.6 | Reserve bar on the rod | `mountBar`, centred bar | `mountBar`, full width | Yes | 0.1 KB |
| 4.7 | Booking drawer | Bottom sheet 560 px, drag | Bottom sheet full width, drag | Yes | ≤ 4 KB lazy |
| 4.8 | Notes (home `why`, product `reviews` only) | Observer at 60 %, clip 700 ms | Same | Yes | Kalam 12 KB |
| 4.9 | Curtain wipe | Sheers part from the centre, 520 ms, 70 ms stagger across a row | Same, 2 cards per row | Yes | CSS only |
| 4.10 | Section rods | 40 px gold rod draws above the head, 520 ms | Same | Yes | CSS only |
| 4.11 | Card hover | Photo 1.03, sheers peek 5 %, 220 ms | None: hover is desktop only and carries no information | n/a | CSS only |
| 4.12 | Window depth | Sky word sinks up to 56 px; drapes ease 10 px open (the window clips them: a transformed element past the viewport edge widens a phone page and aborts the morph) | Word up to 36 px; drapes 10 px | Yes | ≤ 0.5 KB |

No moment exists only on desktop. The only desktop-only motions are the hover nudges (§4.1, `doors`), and they carry no content.

### 4.11 Large-area floors and gates

| Section | What moves | Estimate (window share × change) | Floor, phone | Floor, desktop |
|---|---|---|---|---|
| `hero`, opening (2.4 s, before any scroll) | Beat 1: the sheers | Phone: 23 px per sheer on a 182 px band. Desktop: 50 px per sheer on 640 px | ≥ 2 % of the screen | ≥ 2 % |
| `hero`, first scroll stop | Beats 2–3 | The window is ≈ 39 % of the hero section on phones (182 of 462 px) and ≈ 46 % on desktop; ≈ 65 % of its pixels change | ≥ 20 % of the section | ≥ 28 % |
| Chapter heads | Strip and name | ≈ 25 % of the head | ≥ 10 % | ≥ 10 % |
| Collection `header`, arrival (2.4 s, before any scroll) | Beat 1: the two panels and the word | Panels cover 56 % of the window. Phone: a 390 × 148 window, about 9.8 % of the screen. Desktop: 684 × 216, about 6.4 %. Calculated; the word adds a little | ≥ 4 % of the screen | ≥ 3 % |

If a home floor is missed, fix it in this order: sheers at 34 % at rest → the word fills the top 60 % of the sky → the desktop window at 62 %. Never with a pin. If the collection arrival misses its floor, start the panels at `scaleX(.7)`, not `.56`. Never cover the H1 to reach a floor.

**Checks before hand-over**
- **Motion parity.** `node engine/tools/motion-parity.js bnbme` PASSES on all three pages: the opening plays on the phone too, and the reduced-motion pass hides nothing.
- **Sell probe.** `node engine/tools/sell-probe.js bnbme` shows no ✗: headline and Search by 1.5 s, 0 pinned, 0 blank pictures, no hidden rail cards.
- **Calm check.** 0 animation frames 1.2 s after the last input on every page (the pattern of `silwer-revamp` `scripts/calm-check.mjs`).
- **Owner's screens.** The smoothness row in §3.

### 4.12 Performance budget (the phone floors are `MOBILE-PARITY.md` §2)

| | Home | Collection | Product |
|---|---|---|---|
| JS gz, total on load | ≤ 30 KB | ≤ 35 KB | ≤ 30 KB (+ ≤ 4 KB drawer, lazy) |
| … shell entry (header, consent, track, ui, sticky-bar, motion-core) | ≤ 15 KB | ≤ 15 KB | ≤ 15 KB |
| … page code / data | ≤ 10 / ≤ 5 KB | ≤ 12 / ≤ 8 KB (the trimmed 73-home index) | ≤ 10 / ≤ 3 KB |
| … animation code / motion library | ≤ 1.5 KB / 0 | ≤ 1 KB / 0 | ≤ 1.5 KB / 0 (gate: ≤ 25 KB beyond GSAP) |
| LCP element | The window view `<img>` | **The window view `<img>`**, calculated from its size: 390 × 148 px on a phone against 176.5 × 117.7 for a card, and 684 × 216 against 325 × 217 at 1440. The builder confirms it in Lighthouse | Gallery tile 1 (`…c6fbb-1`) |
| LCP in server-rendered HTML | **Yes, required.** Hero and the first favourites row are prerendered | **Yes.** The window, H1, pill, control row, results row and grid-a are prerendered | **Yes.** The whole buy block and `stay-terms` are prerendered |
| LCP image | Phone ≤ 40 KB (measured 22 KB AVIF / 30 KB WebP, 960 × 448 crop); desktop ≤ 120 KB (measured 78 / 110 KB, 1280 w) | Dubai view AVIF (measured): phone **8.5 KB** (780 w) or **17.1 KB** (1170 w); desktop **12.8 KB** (1280 w). WebP: 10.9 / 24.0 / 19.1 KB | Phone ≤ 60 KB (960 w); desktop ≤ 130 KB (1280 w) |
| All first-screen images, phone | ≤ 90 KB | ≤ 70 KB | ≤ 70 KB |
| Video | None | None | None |
| Lighthouse, mobile | Performance ≥ 90 (live 96–98), LCP ≤ 2.5 s (aim 2.0), CLS ≤ 0.05, TBT ≤ 150 ms | Same | Same |

**Rules**
- **Prerender.** Port `exclusivelane-revamp`'s `scripts/prerender-plugin.mjs` and `data-budget-plugin.mjs` (15 KB per page at most). Prerender one page at a time, so no page inherits another's image paths (`LEARNINGS.md`, Sarkar).
- **Data.** `products.json` (481 KB raw) never enters the browser bundle: render reads it at build time. Today `lib/data.js` imports it into every page, so this must change before the first build.
- **Hero image.** The view is preloaded with `imagesrcset`/`imagesizes` and `fetchpriority="high"`: an AVIF and a WebP `<source>`, a phone crop (`media="(max-width: 1023px)"`) and a desktop file. Every other image is lazy, with `srcset` 480 / 960 / 1280 and real `sizes`. The first row of cards is eager.
- **Collection window.** Its view is the only high-priority image on the page.
  - It has `loading="eager"` and `fetchpriority="high"`, and gets the two preloads in §5, "Image crops".
  - The card preload in `pages/collection.js` goes, and no collection card gets `fetchpriority="high"`. The first four card photos stay `loading="eager"`.
  - The view is never scaled, faded or masked. The panels move over it, and the LQIP stays behind it.
  - Target: mobile Lighthouse ≥ 90 (97 on the last recorded run, before `6f4208d`). If it drops below 90, check the preloads first. Don't shrink the window.
- **Fonts: 2 families, self-hosted, about 99 KB.**
  - **Archivo:** variable (wdth 62–125, wght 300–800), Latin woff2, **87 KB** (measured). Preloaded (`crossorigin`), `font-display: swap`, with a metric-matched fallback (`size-adjust`, `ascent-override` on Arial) so the swap shifts nothing. The decorative words use the `block` alias on the same file.
  - **Kalam 300:** Latin, **12 KB** (measured). `swap`, no preload.
  - **Why the full file:** Google serves the full 87 KB file for any wdth + wght request. The wdth-only (36 KB) and wght-only (34 KB) files were measured, but the concept needs both axes. A fontTools instance (wght 300–720) may trim it; measure before claiming a saving.
- **Motion code.** `main.js` imports only `lib/motion-core.js`. Nothing imports `lib/motion.js`, so GSAP and Lenis never ship; check the build's chunk list.

### 4.13 Video, 3D and phase 2

- **No video on any page.** Four reasons:
  - The plan asks for a static hero photo.
  - Playbook §8 lists a video hero on a picture-heavy page as hurting the sale.
  - The research marks film heroes ❌ on phones, for their weight and because they push homes down.
  - Calm until touched.

  The views must also be real homes' photos (§6), so a generated view loop would be a fact problem.
- **No WebGL or 3D in the preview.** Phase-2 upsells:
  - **WebGL sheers** that drape and catch the light as they open (hero only, poster first, pixel ratio capped at 1.5).
  - **The layout sheet as a 3D walk-through** from the entrance. It needs a plan for every home (client question 12).

### 4.14 Media

| Asset | Source | How | Paid? |
|---|---|---|---|
| Hero views `…b999b-1`, `…c6fbb-1`, `…6b2c8-5`, `…0ea91-1`: phone crops 960 × 448 and 480 × 224; desktop 1280 w and 960 w | Crawled photos | sharp at build (AVIF q50 + WebP q68) | No |
| Chapter strips `…e8b42-1`, `…9bceb-1`, `…236a1-5`, and the `groups` photo (the builder picks): 960 × 200 and 1440 × 280 | Crawled | sharp | No |
| Collection window views (six, §4.4 B): phone and tablet `-v780` (780 × 300) and `-v1170` (1170 × 450), desktop `-w1280` (1280 × 384), each in AVIF and WebP. They replace the `-h780`, `-h1600` and `-w1040` strips | Crawled | sharp, with the focus values in §5 | No |
| Layout sheet `…c6fbb-5`: 1280 w, plus a 720 w crop | Crawled | sharp | No |
| Sheers | — | Home: CSS, 7 pleat bands, a hem line, gathering under the rod. Collection: CSS pleats in a tied-back drape shape (a small inline SVG mask), a gold tie-back, and two straight panels that move behind the drapes | No |
| *Optional, only if the critic says the CSS sheers look like a theme:* a seamless white voile pleat texture, 1024 × 256, ≤ 6 KB grayscale WebP | Nano Banana Pro: "seamless vertical white voile curtain texture, soft pleats, even front light, flat, no window, no background, tileable vertically" | Generated once | Yes: pitch the cost first |
| *Optional, only if the owner sees the hero soft on his 4K screen:* the hero view upscaled to 2560 w | Nano Banana Pro ("upscale and enhance this image to 4K quality"); never Seedream or SeedEdit. Check that no detail of the view changes | Generated once | Yes: pitch the cost first |

No generated views, and nothing from another brand.

### 4.15 Helpers

```js
// lib/motion-core.js: GSAP-free core. Port silwer-revamp's file (prefersReduced, heroReady), then move
// initReveals, hideOnScroll and preloadNear in from lib/motion.js.

/** NEW HELPER. Pull-to-open: follows the first `distance` px of page scroll as a CSS variable (--pull 0→1) on `el`,
 *  then adds .is-open (CSS transitions run the glide) and latches it for the session under `key`.
 *  Reduced motion, a stored latch, or a scrollY already past `distance` → .is-open at once, with no transition.
 *  Writes only while scrollY < distance; removes its listener once open. Returns { open(), destroy() }. */
export function pullOpen(el, { distance = 48, key = null, onOpen } = {}) {}

/** HELPER EXTENSION of initReveals(root):
 *  - data-reveal-at="0.5" sets that element's observer threshold (one shared observer per threshold);
 *  - elements already in the viewport at boot get .is-in before html.motion-ok is set (no flash on prerendered pages);
 *  - the attribute value picks a CSS variant: "" (fade-up), "open" (widen and fill), "ink" (left-to-right clip). */

// lib/vt.js
/** NEW HELPER. Card → page morph for cross-document View Transitions. On pageswap, it names the tapped `from` image
 *  `name` if the destination is a built page. On pagereveal, it names the first `to` image. Both are cleared when the
 *  transition finishes. No-op without the API or under reduced motion. */
export function morphOnNavigate({ from = '[data-vt-photo]', to = '[data-vt-target]', name = 'photo' } = {}) {}
```

**Engine note (not used here).** `playInView(el, build, { replay: false })` pauses a scene that leaves the screen before it finishes, and never resumes it.

## 5. Pages

Page routes and live paths are in `../client.json`. **Each table has the rows of `SELL-PLAN.md` for that page, in the same order.** "Screens" is the height on a 390 × 844 phone and never exceeds the plan's number. Every must-have row in `CRO-SPEC.md` §4 appears in one of these tables (the "Carries" column), and the first phone screen of each page follows the plan and `CRO-SPEC.md` §5.

### Components in the concept's language (build once, use everywhere)

| Component | Look | Rules |
|---|---|---|
| **Window** | Real view photo in an 18 px-corner frame under a 2 px gold rod with round ends; sheers are linen panels at 84% with soft vertical pleat bands | Hero (full), chapter heads (strip), area doors (tall), **collection header** (full, with tied-back sheers, §4.4 B). Never on a product card |
| **Store card** | Paper, 12 px photo corners. Photo 4:3, then the area as a gold-ink eyebrow (wdth 87, caps, 12 px tracked 0.08em at 14 px minimum), the name (2 lines at most) and the spec line "1 bedroom · sleeps 3" (wdth 87, tabular). Then "★ 4.71 · 69" (gold star, navy figures) and the price "AED 1,688 · 3 nights from 29 Nov" (wght 660) | **Collection cards (grid-a, grid-b)** have their own spec in §5 Collection, "The card". Where the two differ, that spec wins: 3:2 photo, 6 px corners below 1024 px, tag at the top right, price before spec, and "✓ Refundable rate" as a line, not a tag.<br>Whole card taps through. "Guest favourite" as a linen tag on the photo only where the source prints it. No quick add (stays), no "Recently booked", no hover swap on phones. Pattern: `O/lib/components/store-card.js` |
| **Gold band** | `--band` gradient, navy text, a navy check mark per fact: the layout sheet's "Your Comfort, Our Priority" band, re-used for real facts | Trust strips (home `trust`, collection `trust`). Pattern: `K/trust-strip` |
| **Folio** | A hotel bill: paper on shade, two-column ledger (label left, value right, dotted leaders), tabular numerals, gold rod top edge | Product `stay-terms`. Every line verbatim or a faithful short form |
| **Dates pill** | Paper pill, navy hairline, calendar glyph, "Add dates · 2 guests", navy Search; a gold rod line under it when sticky. On the collection the button is "Add your dates", the proof line is the second line, and the pill stands on the window sill (§4.3) | S4, S7 (home, collection) |
| **Reserve bar** | Navy, 64–72 px, gold rod top edge, price and nights in linen, gold Reserve button | S7, P18. Pattern: `K/sticky-atc`, `U/pdp-bagbar` |
| **Booking drawer** | Bottom sheet, paper, gold rod handle, "Your stay" | S3 (lib/bag.js restyled) |
| **Consent bar** | Linen, top hairline, 64 px at most, one short line + "Essential only" and "Accept all" (44 px tall targets) + "Privacy" link | Never covers the H1, Search, a price or Reserve; the Reserve bar stacks on top of it |
| **Needs-input tag** | Gold-ink text on a dashed gold underline, sentence case: `[Damage-hold amount: needs client input]`, "owner to confirm" | One per component at most above the footer |
| **Hotelier's note** | Kalam 300, gold-ink, optionally in a gold pill with navy text (as on the layout sheet) | 3 per page at most |

### Shell (every page)
| Section | Content (source file) | Carries |
|---|---|---|
| Announcement bar | Navy, linen 14 px, static. Line 1 "Best price booked direct, no platform fee" (`content/home.md`), line 2 "Free to cancel until five days before check-in" (`content/cancellation-policy.md`), linked to the cancellation policy. Two lines on phones (40 px), one line with a gold dot at 768 px and up. Collection only, up to 379 px wide: font-stretch 70 %, so it stays at two lines (44 px, not the 60 px measured at 360). Not on the product page: there the promise lives in the policy line under Reserve (plan) | S1 |
| Header | Linen, 48 px: real logo (live `logo_gold.webp`), "AED" (display; the live selector), WhatsApp icon (`wa.me/971521792212?text=Hello bnbme, I have a question about a stay.`, `navigation.json`), menu of 7: Dubai, Riyadh, Munich, Help, FAQ, List your property, About. "Manage my booking" in the menu on phones and in the bar at 1024 px and up (`content/booking.md`). On collection and product a search icon opens the dates sheet. No bag: the booking drawer is the bag (product only) | S2, S4 |
| Booking drawer, sticky phone bars | Product: booking drawer + Reserve bar (§4.6–4.7). Home: dates pill after the hero. Collection: the dates pill on the window sill, sticky under the header (§4.3) | S3, S7 |
| Consent bar | Slim bar at the foot, 64 px at most; first visit only; never over a price or Reserve | (D1 fix) |
| Footer | Navy, gold logo. **One footer on all three pages, 324 px on a phone at load (cap 338 px, 0.4 screen)**.<br>• Link groups: **Guests** (Homes in Dubai, Homes in Riyadh, Homes in Munich, Manage my booking, Help centre, FAQ, Cancellation policy), **Owners** (List your property, How the fee works, Owner login), **Company** (About us, Careers, Terms, Privacy, Blog), all from `navigation.json`.<br>• Contact: WhatsApp +971 521 792 212 and sales@bnbme.me.<br>• "B N B Holiday Homes Rental LLC, a DTCM licensed holiday home operator in Dubai, United Arab Emirates." (`content/terms.md`).<br>• "Payment marks [needs client input]".<br>• One "Concept preview: open questions for bnbme" block (§6).<br>Links to unbuilt pages carry "↗ on bnbmehomes.com".<br>**Phone stack (px from the footer's top):** 0–24 padding · 24–52 logo · 60–104 two 44 px contact pills, "WhatsApp +971 521 792 212" and "sales@bnbme.me" · 112–156 one row of three 44 px disclosure buttons, Guests · Owners · Company (`aria-expanded`; each opens its list under the row; all closed at load) · 164–208 the open-questions block as a 44 px disclosure · 216–276 the DTCM line (3 lines at 14/20) · 280–300 the payment-marks tag · 300–324 padding.<br>**Desktop:** the three groups open as columns beside the logo and contact, with the same lines under them. Pattern: `K/footer` | S5, S6, S10 |

Every CTA, form and WhatsApp link carries `data-track` (names in §7). Titles and meta are in §7.

### Home
Planned length 9.4 screens; first priced home at 0.7. Rows 2, 5, 16 and 17 come in under the plan (0.55, 0.44, 0.32 and 0.38 screens), so the built page runs about 0.3 screen shorter. Phone first screen budget (first visit, consent bar showing). The hero is 44 px shorter than the first draft (it ended at 594): the search card is tighter (48 px fields and button, 8 px padding), the proof line and the WhatsApp link share one row, and the gaps are 4–8 px. The window keeps its 182 px.

| px | Element |
|---|---|
| 0–40 | announcement (2 lines) |
| 40–88 | header |
| 96–158 | H1, 2 lines at 28/31: "Holiday homes in Dubai," / "looked after by hoteliers" |
| 164–346 | window (182 px): view, sheers, word, caption |
| 330–450 | search card on the sill (overlaps the window by 16): Where · When · Who 338–386, Search 394–442; **button bottom 442 (plan: by 550)** |
| 456–500 | one 44 px row: "★ 4.8 from 1,270 / guest reviews" on the left, "A person on WhatsApp, / any hour" on the right (two lines each at 14/18, wdth 87) |
| 504–548 | area chips rail (44 px hit area, 36 px pill) |
| 550 | **hero ends (462 px, 0.55 screen; plan: by 552)** |
| 556–588 | "Guest favourites in Dubai" |
| ≈ 600 | **first priced card top (screen 1; was 644)** |
| 780–844 | slim consent bar (covers none of the rows above) |

| # | Section (plan id) | Content (source file) | Layout | Screens | Motion | Carries |
|---|---|---|---|---|---|---|
| 1 | announce-header | Shell announcement + header (above). Title and meta name holiday homes in Dubai, no London (§7) | Shell | 0.1 | none | S1 S2 S5 S8 S9 |
| 2 | hero | H1 in live text "Holiday homes in Dubai, looked after by hoteliers" (`content/home.md` sub-line with London and Riyadh taken out).<br>• **Window** (§4.1): view `4-bedroom-apartment-downtown-dubai-b999b-1.webp`; caption from `properties__4-bedroom-apartment-downtown-dubai-b999b.md` ("AED 2,538 for 3 nights · next available from 29 Nov").<br>• **Search card**: Where "All Dubai" (or one area) · When "Add dates" · Who "2 guests"; primary "Search 73 Dubai homes", full width, 48 px (empty search → `/stays/dubai`).<br>• **Proof and secondary, one row under the button**: "★ 4.8 from 1,270 guest reviews" (left) and the text link "A person on WhatsApp, any hour" (right, 44 px hit area). Proof sits next to the ask.<br>• **Area chips rail**, by count, with counts computed from `products.json` (Downtown 23 · Palm Jumeirah 12 · Dubai Marina 6 · Business Bay 5 · Jumeirah Village Circle 4 · Jumeirah Lake Towers 2 · The Greens 2 · Al Barsha South 1 · Dubai Creek Harbour 1 · Dubai Maritime City 1 · …, at least 10), each into the filtered collection; 44 px hit area | Phone (88–550 px, budget above): H1, window, search card on the sill, proof + WhatsApp row, chips. Desktop: H1 + search + proof row + chips in the left 42%, the window in the right 58% (640 px tall) | 0.55 | **signature: Curtains Open** (§4.1); dates pill appears after (§4.3) | H1 S4 S7 |
| 3 | favourites | "Guest favourites in Dubai" (each of the six pages prints "Guest favourite"): the plan's six hero products, in the plan's order, each price line word for word from that home's own page (`properties__<handle>.md`), rating and count from `products.json`:<br>1. Beachfront 1BR Apartment at Palm Jumeirah (`c6fbb`): "AED 1,688 · 3 nights from 29 Nov"<br>2. 2 bedroom apartment in Business Bay (`6b774`): "AED 2,363 · 3 nights from 29 Nov"<br>3. Sea-View Luxury Apartment in Dubai (`120d9`, Dubai Maritime City): "AED 1,461 · 3 nights from 16 Dec"<br>4. 2 bedroom apartment in Palm Jumeirah (`54403`): "AED 1,598 · 3 nights from 29 Nov"<br>5. Dubai Marina Bliss: 2BR Apt with Private Jacuzzi (`236a1`): "AED 1,915 · 3 nights from 7 Dec"<br>6. Luxury Al Barsha Apt near Miracle Garden (`1-bedroom-apartment-al-barsha-south-dubai-d9ca3`, Al Barsha South, 1 bedroom · sleeps 2, 4.79 · 43): "AED 818 · 3 nights from 13 Dec" (its page: "AED 818 for 3 nights · next available from 13 Dec"). It replaces `8f022` (settled, note below).<br>"See all 56 priced homes in Dubai" | Two-column grid of store cards (photo 4:3, card about 242 px tall, 12 px gaps), 3 rows; link under. Desktop: 3 × 2 | 1 | reveal: heading only; cards painted on arrival | H4 |
| 4 | trust | Gold band, four facts word for word: "4.8 from 1,270 guest reviews" on Airbnb and Booking.com · "DTCM licensed, every home registered" (`home.md`) · "Free to cancel until five days before check-in" on the refundable rate (`cancellation-policy.md`) · "A person on WhatsApp, any hour" (`home.md`). No payment mark | 2 × 2 on phones (about 136 px), one row on desktop | 0.2 | none | H2 |
| 5 | doors | "Find your home".<br>• **Five windows** with view photos and counts: Downtown 23 (`3-bedroom-apartment-downtown-dubai-d95c1-2`), Palm Jumeirah 12 (`1-bedroom-apartment-palm-jumeirah-dubai-09e63-1`), Dubai Marina 6 (`2-bedroom-apartment-marina-dubai-6b2c8-5`), Business Bay 5 (`2-bedroom-apartment-business-bay-dubai-0ea91-1`), Jumeirah Village Circle 4 (`studio-jumeirah-village-circle-dubai-79890-2`).<br>• **Four group doors**: Sleeps 4 or more · 45, Sleeps 6 or more · 21, 3 bedrooms or more · 10, Pets allowed · 45 (all computed from `products.json`, Dubai).<br>• Each opens `/stays/dubai` with that filter applied | **Phone, 374 px:** 24 top · "Find your home" (H2, 30) · 12 · the five windows in one snap rail (132 × 176 each, gold hairline frame, name in expanded caps, count in tabular) · 12 · the four group doors as a 2 × 2 grid of 44 px linen chips with an 8 px gap (96) · 24 bottom. Desktop: five windows in a row like a facade; hover slides one sheer 12 px. Pattern: `K/category-portals` | 0.44 | none (desktop hover only) | H3 |
| 6 | palm | **Chapter head**: view strip `studio-palm-jumeirah-dubai-e8b42-1` (Palm aerial); PALM JUMEIRAH; "12 homes, all priced"; three view tags, each a verbatim title fragment of a Palm home: "Burj Al Arab & Palm Views", "Private Beach Access", "Ain Dubai & Marina Views" (`products.json`). Rail of 6 priced Palm homes not in favourites (10 qualify; every Palm page prints "AED x for 3 nights · next available from <date>"), each price line naming 3 nights and a start date from the home's own page; "See all 12 on the Palm" | Head about 200 px + snap rail (card 72% wide, peek of the next) | 0.7 | reveal: the view widens (§4.2) | H4 |
| 7 | reviews | "4.8 out of 5 across 1,270 reviews on Airbnb and Booking.com" (`home.md`); "4.8" in expanded display.<br>• **Lead quote**: Akzholtoi, March 2026, Airbnb 5/5, an excerpt ending "…you're at home and yet you have a hotel service at your doorstep." with "Read in full" (`…c6fbb.md`).<br>• **Two smaller quotes**: Mohamed, May 2026, Airbnb 5/5, "There's a guy his name is Varun, he's very polite, very nice, and respectful, he waits for me an hour to ensure that I have a smooth check in." (`…business-bay-dubai-6b774.md`); Süeda, October 2026, Airbnb 5/5, "The apartment was very clean, well-maintained, and exactly as expected. The check-in process was smooth and hassle-free." (`…dubai-marina-8f022.md`).<br>• Each quote links to its home. Bijan's complaint is not shown | Lead quote in Archivo light 22 px with a gold quote mark; two smaller cards beside or below | 0.8 | reveal | H6 |
| 8 | downtown | **Chapter head**: view strip `2-bedroom-apartment-downtown-dubai-9bceb-1` (Burj Khalifa); DOWNTOWN; "23 homes"; tags "Burj Khalifa & Dubai Fountain View", "Walk to Dubai Mall", "Skyline Balcony" (verbatim title fragments). Rail of 6 of the 16 priced, chosen from the 15 whose page prints a 3-night price: `3-bedroom-apartment-downtown-dubai-f937f` (page: "from AED 893 a night") never sits here. Every price line names 3 nights and a start date from the home's own page, never "total"; "See all Downtown" | As palm | 0.7 | reveal: the view widens | H4 |
| 9 | why | "Why book with bnbme": the four reasons word for word, numbered 01–04 (Hoteliers, not landlords · A person, in minutes · Licensed and insured · Better booked direct, each with its line from `home.md`). The offer sits inside reason 04's own line, word for word from `home.md`: "No platform fee on top, and extras you cannot buy anywhere else", with the extras named as `faq.md` names them (early check-in and late check-out, offered after you book; no price). Nothing is said twice. Story line as a hotelier's note in Kalam: "bnbme started in Dubai in 2018 with a simple idea: a holiday home should feel as cared for as a good hotel room." (`about.md`, 22 words). No founder face or name | Navy numerals on linen, gold hairlines between rows; the note bottom-right. **Phone: 506 px at most at 390 × 844** (PM sign-off 2: a mock with the offer folded into reason 04 measured 513; tighten the set to fit, body text never under 14 px) | 0.6 | reveal; note ink-in (§4.8) | H5 H7 H8 |
| 10 | marina-bay | **Chapter head**: view strip `2-bedroom-apartment-marina-dubai-236a1-5` (marina canal); DUBAI MARINA · BUSINESS BAY; tags "Sea View from 54th Floor", "Canal View & Pool", "Burj Khalifa View" (verbatim; each from a home in these areas). Rail of 6 priced homes from both areas, none from favourites and never `1-bedroom-apartment-dubai-marina-8f022` (page: "from AED 449 a night"). Seven qualify: Marina `12cc4`, `6b2c8`, `1cf4b`; Business Bay `6929e`, `e7525`, `0ea91`, `c0ec2`. Every price line names 3 nights and a start date from the home's own page, never "total"; "All 6 in Dubai Marina" · "All 5 in Business Bay" | As palm | 0.7 | reveal: the view widens | H4 |
| 11 | faq | Five questions, closed by default:<br>• What if my plans change (both rates and the 25% rule, `cancellation-policy.md`);<br>• When can I check in ("In from 16:00, out by 11:00" on the Palm home, "Self check-in with a code", `…c6fbb.md`);<br>• Do I need an account ("No. You book as a guest with your name, email and phone.", `faq.md`);<br>• What is the damage hold ("A refundable hold is placed on your card before arrival and released after check-out. It is not a charge.");<br>• Can I check in early (extras after booking).<br>"Is the price I see the price I pay?" is held until the owner answers the fee question | `<details>` on shade, FAQPage JSON-LD. Pattern: `U/collection-faq` | 0.7 | none | H9 |
| 12 | groups | **Chapter head**: a living-room photo from a home in the rail (builder picks, critic checks); ROOM FOR THE WHOLE GROUP; "Sleeps 6 to 9 · up to 4 bedrooms" (`products.json`). Rail of 6 priced Dubai homes that sleep 6 or more (15 priced; 12 qualify after favourites, because `f937f` (sleeps 7, page: "from AED 893 a night") never sits here; `8f022` sleeps 3 and is never eligible); card line leads with "4 bedrooms · sleeps 9"; every price line names 3 nights and a start date from the home's own page, never "total" | As palm | 0.7 | reveal: the view widens | H4 |
| 13 | ask-for-dates | "Ask for your dates on WhatsApp": Home or area · Check-in · Check-out · Guests; one button that opens `wa.me/971521792212` with those values in the message; one consent line. Row of 4 "Price on request" homes, best reviewed first (`1-bedroom-apartment-downtown-dubai-46d40`, 4.83 · 30, then by review count), with no price, rate or availability | Paper card with a gold pill header "A person on WhatsApp, any hour"; compact cards (photo 1:1, 96 px) in a snap row | 0.6 | none | H10 S5 |
| 14 | riyadh | "Also in Riyadh: 3 homes": "Chic 1BR Apartment w/ Outdoor Pool Access" "AED 484 for 3 nights", "Najdi Heritage Meets Modern Riyadh near KAFD" "AED 923 for 3 nights" (as `home.md` prints them), "2 bedroom apartment in Al Olaya" "Ask us for dates"; "All homes in Riyadh ↗" | 3-up compact row (phone: snap) | 0.5 | none | H4 |
| 15 | owner | "Your home, earning more than a long lease" + "See what my home could earn ↗" (`/list-your-property`, outside the preview, marked before the tap) | One line on a navy hairline band | 0.3 | none | S10 |
| 16 | closing | "Pick your dates": the hero search component (area, dates, guests) with "Search 73 Dubai homes" and "★ 4.8 from 1,270 guest reviews" beside the button, over a dusk strip of the Palm home (`…c6fbb-1`): the bookend to the hero's day view | **Phone, 272 px (≤ 295):** 24 top · "Pick your dates" (H2, 30) · 10 · dusk window strip, 80 px (was 100) · the search card on its sill, overlapping the strip by 16 (card 120: Where · When · Who 48, then one 48 px row with "Search 73 Dubai homes" on the left and "★ 4.8 from 1,270 / guest reviews" in two lines beside it) · 24 bottom | 0.32 | none | H11 |
| 17 | footer | Shell footer (324 px on a phone, the same on all three pages) | Shell | 0.38 | none | S6 S10 |

Note on row 3 (settled at plan signoff, 2026-11-28): 54 of the 56 priced Dubai homes print "AED x for 3 nights · next available from <date>" on their own page. Two print only "from AED x a night": `1-bedroom-apartment-dubai-marina-8f022` ("from AED 449 a night") and `3-bedroom-apartment-downtown-dubai-f937f` ("from AED 893 a night"). The plan settles both:
- **Favourites.** `8f022` left the favourites. `1-bedroom-apartment-al-barsha-south-dubai-d9ca3` takes card 6 ("Guest favourite", 4.79 · 43, "AED 818 for 3 nights · next available from 13 Dec" on its page), so all six cards name 3 nights and a start date.
- **Home rails.** Neither home sits on the palm, downtown, marina-bay or groups rails, and every rail still fills 6 cards: Palm 10 qualify, Downtown 15, Marina + Business Bay 7, groups 12.
- **Collection.** Both appear only in grid-b, with their page's own words ("from AED 449 a night"), never multiplied and never in grid-a (the live order's first 8 are all 3-night prices).
- **Reviews.** Süeda's quote (row 7) still comes from `8f022`'s page and links to it: the plan asks for three priced Dubai homes, not three hero products.
- **Owner question.** Whether a 3-night price with a start date exists for these two homes is §6 question 14.

### Collection (`/stays/dubai`)

> **PM signed off 2026-11-29,** with the conditions in the status block at the top of this file. Not built yet. Still with the owner: the 1728 × 1117 overlap (open, not accepted). Rows 5–10 of the section table keep their approved design, except for the plan mismatches listed in "Plan changes for the PM".

**One simpler top.** Below the site header there were seven stacked things. Now there are **four blocks, read top to bottom**: where (the window with the H1) → when (the dates pill on its sill) → narrow (one control row) → what the prices mean (one results line). Then the homes.

```
phone                                 1024 px and up
announcement · site header            announcement · site header
═══ gold rod ═════════════════        Holiday homes in   ═══ gold rod ═══
║║  Holiday homes in      ║║           Dubai              ║║  the view  ║║
║║  Dubai                 ║║           ( dates pill )     ║║            ║║
║║      the view          ║║          [areas …][‹][›][Filter][Sort][Map]
( dates pill on the sill )            73 homes · 56 with a price · note · crumb
[areas …        ][Filter & sort]      card · card · card · card
73 homes · 56 with a price
No dates chosen, so prices …
card · card
```

| What changed | Why |
|---|---|
| The 28 px strip, the 520 × 120 desktop window and the plain H1 row **merge** into one window that holds the H1 on phones and stands beside it from 768 px | Three weak things become one clear focal point, and it reads as Curtains Open without a tap |
| The count and the live line **move** to one results line above the cards | The count sits by the homes it counts, and the note explains the prices just below it |
| The chips and the Filter / Sort / Map row **merge** into one 44 px row. Below 1024 px, Filter becomes "Filter & sort", and Sort and Map move into its sheet. From 1024 px all three stay visible | One row of choices instead of two, with no overlapping tap areas |
| The applied filters and "Clear all" **move** into the start of the area rail | Applying a filter no longer adds a row that pushes the prices towards the bar |
| The "All Dubai 73" chip is **removed** | The H1 and count already say it. Tapping the selected area (its ✕) clears it, and Downtown is now first, as the plan asks |
| The breadcrumb is **removed below 1024 px**, and **moves** to the end of the results line from 1024 px. A `BreadcrumbList` in JSON-LD stays on every size | On a phone, the logo opens Home and the menu lists the cities. The crumb's "Stays" link leaves the preview, so it doesn't belong at the top of a selling page |
| Card photos become **3:2 at every width**, and the rating moves up beside the price (beside "Refundable rate" from 1024 px) | 3:2 shows 49 of the 56 home photos almost uncropped and matches the gallery tile. Moving the rating up saves a line, so the grid fits its plan limit |
| On desktop, the window keeps its place on the right, 52 % of the column and 172–232 px tall | It earns that place: a full-width version was mocked and dropped. The photos are 1280 px wide, so it went soft at 2×, and the word ran into the towers |

**How the numbers were made.** The built `dist` was opened in Chrome. A throwaway script swapped its top and cards for the structure below, dropped the old section rules and added this exact CSS. Nothing in the project was changed or built. 13 of the 23 sizes were rerun with the CSS copied from this file, and every number matched. The other 10 (412, 414, 430 and 440 px wide, 390 × 720, 390 × 721, 820 × 1180, 1280 × 800, 1536 × 864 and 1728 × 1117) were measured one pass earlier. The later changes were to selector scope, the Sort pill, the arrows' outline, card-name wrapping and hover states. None should move anything, and none did at the 13. "**Measured**" means measured in that mock with the real data: 14 areas, 3 sorts, 56 priced homes. "**Calculated**" means worked out, not tested. **The builder re-measures everything on the real build.** Lighthouse, the probes, motion parity and the morph still have to run there.

#### Phone stack (px from the top at rest, first visit, consent bar showing; measured)

| Element | 390 × 844 | 390 × 664 | 375 × 553 |
|---|---|---|---|
| Announcement (2 lines) | 0–44 | 0–44 | 0–44 |
| Site header | 44–92 | 44–92 | 44–92 |
| **Window**: rod 3 px at its top, full width, square corners | 92–240 (148 tall) | 92–204 (112) | 92–159 (67) |
| · "Holiday homes in" (font / line) | 102–124 (18 / 22) | 100–120 (16 / 20) | 96–113 (15 / 17) |
| · area word box (largest size) | 124–182 (56) | 120–164 (42) | 113–145 (30) |
| · view showing below the word | 182–224 | 164–188 | 145–147 |
| **Dates pill**, 48 px (covers the window's last 16 / 16 / 12 px) | **224**–272 | 188–236 | 147–195 |
| gap | 8 | 8 | 4 |
| **Control row**, 44 px | 280–**324** | 244–288 | 199–243 |
| gap | 8 | 8 | 4 |
| Count, then live line (14 / 18 each) | 332–350, 350–368 | 296–314, 314–332 | 247–265, 265–283 |
| gap | 10 | 10 | 4 |
| **Row 1 cards** | **378**–645.7 | 342–609.7 | 287–529 |
| · photo, 3:2 | 378–495.7 | 342–459.7 | 287–400 |
| · area | 503.7–521.7 | 467.7–485.7 | 406–424 |
| · name | 521.7–559.7 (2 lines) | 485.7–523.7 (2) | 424–443 (1) |
| · **price** | **561.7–601.7** | **525.7–565.7** | **445–485** |
| · ✓ Refundable rate | 601.7–619.7 | 565.7–583.7 | 485–503 |
| · spec, then padding | 619.7–637.7, +8 | 583.7–601.7, +8 | 503–521, +8 |
| row gap | 22 | 22 | 22 |
| **Row 2 cards** | 667.7–935.4 | 631.7–899.4 | 551–793 |
| · photo | 667.7–785.4 | 631.7–749.4 | 551–664 |
| · **price** | **851.4–891.4** | 815.4–855.4 | 709–749 |
| Consent bar | 780–844 | 600–664 | 489–553 |

**Phone height steps (below 768 px wide).** The CSS below has every value.

| Screen height | Window | Changes |
|---|---|---|
| 721 px and up | 148 px | Row gap 22 px, or 24 px from 846 px tall, which clears 393 × 852 |
| 640–720 px | 112 px | Word up to 42 px, 16 px "Holiday homes in" |
| Up to 639 px | 67 px | Word up to 30 px, flat veil, 4 px gaps, one-line card names, 6 px card top padding |

Every screen also keeps all controls, the proof line, the count and the live line. At 360 × 640 and 360 × 800 the two-line announcement stays at 44 px, so these sizes match the 640–720 and 721+ stacks above until the photo, which is 108 px tall there. Phones in landscape are not a target: the cards start below the first screen.

#### Desktop stack (px from the top at rest; measured)

| Element | 1440 × 900 | 1470 × 840 |
|---|---|---|
| Announcement · site header | 0–44 · 44–92 | 0–44 · 44–92 |
| **Header block** `--x` = `clamp(172px, 24svh, 232px)` | 92–308 (216) | 92–293.6 (201.6) |
| · "Holiday homes in" (28 / 32) | 102–134 | 102–134 |
| · area word box (largest size) | 134–248 (107 px) | 134–233.6 (94 px) |
| · dates pill, 52 px | 256–308 | 241.6–293.6 |
| · window (4 px rod on its top edge) | 92–308 | 92–293.6 |
| Control row (12 px gap above) | 320–364 | 305.6–349.6 |
| Results line: count, live line, breadcrumb at the right (10 px gap above) | 374–398 | 359.6–383.6 |
| **Row 1 cards** (10 px gap above) | 408–764.6 | 393.6–749.9 |
| · photo, 3:2 | 408–624.6 | 393.6–609.9 |
| · area 18, name 40 (2 lines) | 634.6–692.6 | 619.9–677.9 |
| · **price** | **694.6–716.6** | **679.9–701.9** |
| · ✓ Refundable rate (left) and rating (right) | 716.6–734.6 | 701.9–719.9 |
| · spec, then 12 px padding | 734.6–752.6, +12 | 719.9–737.9, +12 |
| **Row 2 cards** (20 px row gap) | 784.6–1141.3 | 769.9–1126.2 |
| · price | 1071.3–1093.3 | 1056.2–1078.2 |
| Consent bar | 836–900 | 776–840 |

**One column at every width.** Every row of the header, the results line and the grid uses the same inset: `--cx: max(var(--gutter), calc((100% - var(--max)) / 2 + var(--gutter)))`. On phones the window is the one exception: it runs edge to edge, and its H1 is inset 34 px (26 px on the shortest phones) to clear the sheers. From 768 px the H1's box, the pill, the first chip, the count and the first card share one left edge. The window, the last control and the last card share one right edge. Measured:

| Screen | Column | Text half | Window (x · size) | Cards start | Grid (columns · photo) | What changes |
|---|---|---|---|---|---|---|
| 768 × 1024 | 24.6–743.4 | 24.6–354.3 | 386.3–743.4 · 357 × 128 | 370 | 3 · 152.6 px | The header block is a fixed 128 px (92–220). The pill has a full-width row (228–276), then the phone control row (284–328) and the results line (336–360) |
| 1024 × 768 | 32.8–991.2 | 32.8–477.5 | 509.5–991.2 · 482 × 184 | 376.3 | 3 · 205.9 px | The desktop header and control row start at 1024 px |
| 1280 × 720 | 41–1239 | 41–600.7 | 632.7–1239 · 606 × 173 | 364.8 | 4 · 191.7 px | Four columns start at 1100 px. At 1280 × 800 the header block is 192 px and the cards start at 384 |
| 1440 × 900 | 46.1–1393.9 | 46.1–677.7 | 709.7–1393.9 · 684 × 216 | 408 | 4 · 216.6 px | — |
| 1470 × 840 | 62–1408 | 62–692.7 | 724.7–1408 · 683 × 202 | 393.6 | 4 · 216.3 px | The owner's MacBook Air |
| 1920 × 1080 | 288–1632 | 288–917.8 | 949.8–1632 · 682 × 232 | 424 | 4 · 216 px | The column stops growing (`--max`) and stays centred |
| 2560 × 1440 | 608–1952 | 608–1237.8 | 1269.8–1952 · 682 × 232 | 424 | 4 · 216 px | Same sizes as 1920, centred |

From 768 px, the text half is 48 % and the window 52 %, with a 32 px gap. The area word is never wider than the text half. From 1024 px, the pill is 48 % of the column (less the gap) up to 560 px. It starts on the column, with its foot level with the window's.

#### Prices against the consent bar (measured)

At each size, every priced card was checked at rest, after all 3 sorts and after all 14 area picks. Every other price on the page was also checked after each area pick at the seven listed sizes. **No price sat under the bar at any listed size.**

| Screen | Consent bar | Row 1 price | Space above the bar | Row 2 price starts | Result |
|---|---|---|---|---|---|
| **390 × 844** | 780–844 | 561.7–601.7 | 178.3 | 851.4 | **Clear**, both rows |
| **390 × 664** | 600–664 | 525.7–565.7 | 34.3 | 815.4 | **Clear** |
| **375 × 553** | 489–553 | 445–485 | **4** | 709 | **Clear**, but only just |
| **360 × 640** | 576–640 | 516–556 | 20 | 796 | **Clear** |
| **360 × 800** | 736–800 | 552–592 | 144 | 832 | **Clear** |
| **1440 × 900** | 836–900 | 694.6–716.6 | 119.4 | 1071.3 | **Clear** |
| **1470 × 840** | 776–840 | 679.9–701.9 | 74.1 | 1056.2 | **Clear** |
| 393 × 852 | 788–852 | 562.6–602.6 | 185.4 | 855.3 | Clear now (was an overlap) |
| 768 × 1024 | 960–1024 | 588.6–628.6 | 331.4 | 911.3–951.3 | Clear now: both rows end above the bar (was an overlap) |
| 820 × 1180 · 1024 × 768 · 1280 × 720 · 1280 × 800 · 1536 × 864 · 1920 × 1080 · 2560 × 1440 | — | — | 7.5 or more | — | Clear. The tightest is 1280 × 720: row 1 ends at 648.5 and the bar starts at 656 |
| 412 × 915 · 414 × 896 · 430 × 932 · 440 × 956 | 851 · 832 · 868 · 892 | Clear | 222.8 or more | 867.1 · 868.3 · 878.3 · 884.6 | **Row 2 overlaps.** The owner accepted larger phones, with 412 × 915 as the example |
| **1728 × 1117** | 1053–1117 | 710–732 | 321 | 1086–1108 | **Row 2 overlaps. Not put to the owner, so open, not accepted.** With the desktop header at its largest, this happens on screens 1087–1171 px tall (calculated) |

After a **date** pick, "Price for your dates on the next step" adds up to 36 px under a price that differs (calculated). On screens up to 664 px tall, that note can reach the bar, but the price above it doesn't move.

Nothing scrolled sideways at any of the 23 measured sizes. **Never move the cards down or change the row gap on one screen size without redoing this table.** It depends on the first-card top, the card height and the row gap together. **At 390 × 844, the first card's top must be between 371 and 379 px.** At less than 371 px, row 2 prices slide under the bar. At more than 379 px, it breaks the plan's 0.45 screen. (Calculated from this card and row gap.) It's designed at 378, which is 63 px lower than on the built page.

#### The card (grid-a and grid-b only)

Keep the shared `lib/card.js` output unchanged for home, the product rails, Riyadh and the request cards. Add an option (for example `split: true`) and set it only in `grid-a`'s `CARD`, so grid-b gets it too. Keep the card order: area, name, price, "✓ Refundable rate", spec. The rating moves up to the price line, or to the "Refundable rate" line from 1024 px.

| Part | Phones (390 px) | 1024 px and up | Rules |
|---|---|---|---|
| Photo | 176.5 × **117.7** | 3:2 of the column | **3:2 at every width**, `object-position: 0 0`, no `data-wm` transform, `height="320"` beside the existing `width="480"`. The 7 photos that aren't 3:2 lose the bottom, never the logo |
| Corners | 6 px | 12 px | At 12 px on phones the corner cuts some logos. Each of the 12 logos closest to the corner (of all 56 photos) was whole in a separate image test: 6 px corners at 160 and 176.5 px wide, 12 px at 287 and 325 px wide. The builder rechecks all 56 at 360, 390, 768, 1024 and 1440 |
| "Guest favourite" tag | Top **right**, 22 px tall | Same | It used to sit over the logo |
| Top padding | 8 px (6 px up to 639 px tall) | 10 px | Side padding 10 px (8 px up to 379 px wide; 12 px from 1024 px) |
| Area | 18 px, one line | 18 px | **Below 1024 px, add `card__area--long` (font-stretch 62 %, no tracking) to area names of 19 letters or more.** Jumeirah Beach Residence then measures 142 px, inside the 146 px available at 360. No area label wraps or cuts off |
| Name | 38 px (two 16 / 19 lines; one 19 px line on screens up to 639 px tall) | 40 px (two 16 / 20 lines) | The space is reserved even for a short name. Keep each "pipe + next word" together with the snippet under this table, so a name never ends on a lone pipe and an ellipsis. A non-breaking space after the pipe doesn't work, because the line still breaks there (tested) |
| **Price** | 2 px gap, then 40 px: **amount 17 / 22** (16 px font up to 379 px wide), "3 nights from 29 Nov" 14 / 18 | 2 px gap, then one 22 px line: "AED 1,433 · 3 nights from 29 Nov" | `<span class="card__amt">AED 1,433</span><span class="card__dot"> · </span><span class="card__nts">3 nights from 29 Nov</span>` inside `[data-price]`. The full text stays in the HTML, and below 1024 px CSS hides only the dot. Never "total", never computed |
| Price, the two nightly homes (`8f022`, `f937f`) | `<span class="card__nts">from</span> <span class="card__amt">AED 449 a night</span>` (40 px) | One line, "from AED 449 a night" | Their pages print "from", but the build drops it. On one line it also ran into the rating at 390 px. The two-line version fits at 360, 390 and 768 |
| Rating | On the amount's line, right-aligned. From 4.6 px clear of the amount at 360 (the one AED 13,545 home) | On the "Refundable rate" line, right-aligned | At 375 px or wider it's at least 6 px clear of the amount. Up to 379 px wide: font-stretch 78 % |
| ✓ Refundable rate | 18 px row | 18 px row | **This row always stays 18 px tall,** even where the PM hides or rewords the line, because the bar sums depend on it. Any new wording, with its ✓, must fit in 146 px at 360, and on desktop it shares its line with the rating |
| Spec | 18 px | 18 px | For specs with "maid's room", use non-breaking spaces from "maid's" to the end: "3 bedrooms +" / "maid's room · sleeps 7". "· sleeps 7" then never sits alone. Those cards are 18 px taller on phones, always below the price |
| Bottom padding | 8 px | 12 px | — |
| **Card height** | **267.7** (242 at 375 × 553) | **356.6** at 1440 | Height = photo + 150 px (129 px up to 639 px tall, 140 px from 1024 px) |
| Row gap · column gap | 22 (24 from 846 px tall) · 12 | 20 · 16 | 768–1023 px uses the phone card with the desktop gaps |

```js
// card name, only with `split`, on the already-escaped title: the pipe never ends a line
escapeHtml(r.t).replace(/ [|] (\S+)/g, ' <span class="nb">| $1</span>')
```

**Grid-a at 390 × 844:** 4 × 267.7 + 3 × 22 = **1,136.8 px = 1.347 screens** (plan 1.35; was 1,322.7 px = 1.567). Measured.

#### Controls

| Control | Where | What it does | Tap area (measured unless marked) | `data-track` |
|---|---|---|---|---|
| Dates pill "Add dates · 2 guests" / "4.8 across all homes · DTCM licensed" / "Add your dates" | All sizes | Opens the dates and guests sheet. The whole pill is one button. Up to 374 px wide, the proof line is font-stretch 74 % and fits whole (192 of 192 px at 360) | Full width × 48 px. From 1024 px: 52 px tall, up to 560 px wide | `collection_dates_open` |
| Area chip "Downtown 23" | All sizes: the rail, in count order, each with its count | Filters by that area (a real `?area=` link). **Selected:** navy, count hidden, ✕ shown; tapping it clears the area, and its hidden label says so. The rail scrolls the selected chip clear of both fades | 44 px tall, at least 100 px wide | `collection_filter`, value `area:<slug>` |
| Applied filters, then "Clear all" | All sizes: the **start** of the rail. `[data-applied]` moves inside `.coll-rail`, before the area list. "Clear all" comes first, then one navy chip per filter. The rail scrolls back to its start when they change | Each chip removes one filter. "Clear all" resets area, search, guests, bedrooms and features, as now. Applying two filters left the first card where it was at 390 × 844, 390 × 664, 375 × 553 and 1440 × 900, with no price under the bar (measured with today's markup, where "Clear all" comes last) | 44 px tall (measured) | "Clear all": `collection_clear`. Removing one filter has no event today; don't add one |
| "Filter & sort" (icon + label + count of active filters) | Below 1024 px, at the right end of the row | Opens the sheet, now titled "Filter and sort". A new first group, **Sort**, holds three chips (Availability, Price: low to high, Rating: high to low). Map is above the sheet's buttons. Bedrooms, Sleeps and Home has stay | 121 × 44 px (111 × 44 up to 379 px wide) | `collection_filter_open` |
| Sheet: sort chips | Below 1024 px | `set({ sort })`, with `aria-pressed` on the active one | 44 px tall (calculated) | `collection_sort`, value `avail`, `price` or `rating` (as the dropdown sends) |
| Sheet: "Map ↗" | Below 1024 px | Opens the live map. It's marked, because it leaves the preview | Full width × 48 px (calculated) | `collection_map` |
| Sheet: bedrooms, sleeps and features; "Show N homes"; "Clear all" | All sizes | As now | 44 px tall (the buttons 52 px) (not changed) | `collection_filter`, `collection_filter_apply`, `collection_clear` |
| ‹ and › | From 1024 px, beside the rail. They never sit on top of a chip and never hide: `disabled` (35 % opacity) at the start or end | Move the rail by 70 % of its width | 44 × 44 px each | None today |
| Filter | From 1024 px | Opens the sheet (without Sort and Map, which are in the row) | 59 × 44 px | `collection_filter_open` |
| Sort (dropdown) | From 1024 px | As now | 186 × 44 px | `collection_sort` (on change, with its value) |
| Map ↗ | From 1024 px | As now | 69 × 44 px | `collection_map` |
| Breadcrumb | From 1024 px, at the right end of the results line | Home · Stays ↗ · Dubai (current page) | Home: 44 × 44 px. Its tap area starts where the control row ends and stops where the cards start | `collection_crumb`, value = label |
| Card | All sizes | The whole card opens the home | Whole card | `collection_card_open`, value = handle |

**Gaps between tap areas.** On phones, the pill and control row are 8 px apart (4 px on screens up to 639 px tall), and the control row and cards at least 44 px apart. From 1024 px, the pill and control row are 12 px apart. The breadcrumb's tap area touches the control row and the cards without overlapping them. **Hit test.** It ran at 390 × 844, 390 × 664, 375 × 553, 360 × 640, 768 × 1024, 1024 × 768 and 1440 × 900. It covered the pill, the first chip, Filter, Sort, Map, the › arrow, the breadcrumb's Home link and the first card, wherever each shows. None overlapped, and every control was at least 44 px tall.

**The rail's fades.** `--fl` / `--fr` set the left and right fade (16 px; 24 px from 1024 px). Set each to `0px` when there's nothing more to scroll on that side. Scroll a selected chip to `max(0, chip.offsetLeft - fade - 4)`, with no scroll-snap. Selected chips measured up to 195 px at 360 (Jumeirah Beach Residence, last in the rail, so with no right fade). The builder checks all 14 at 360, 375, 390 and 1024 px. `.coll-rail` must be `position: relative`: without it, the chips' hidden labels escape the rail and the page scrolls sideways (seen in the mock).

**The live line after dates are picked.** Today it still says "No dates chosen". With dates set, show "Where nights differ, your price is on the next step" in the same 18 px line. Clearing the dates brings the live line back. The card note "Price for your dates on the next step" stays. Add `data-line` to the line and update it on `coll:state`.

#### Build notes

**HTML.** Use the same structure at every width. The order on the page stays header, dates-bar, filters, then cards.
- **`coll-header`:** `<section class="coll-head" data-section="coll-header" aria-labelledby="coll-h1">` holds:
  - `<div class="coll-head__txt"><h1 class="coll-h1" id="coll-h1" data-h1 style="--st:125%;--em:3.43"><span class="coll-h1__pre">Holiday homes in</span> <span class="coll-h1__word" data-h1-word>Dubai</span></h1></div>`
  - `<div class="coll-window" data-window style="--veil:0" aria-hidden="true">`, which holds `.coll-window__view` (the `<picture class="coll-window__pic">`), two `.coll-window__panel` (`--l`, `--r`), two `.coll-window__drape` (`--l`, `--r`) and `.coll-window__rod`.
  - Set `--lqip` with `lqipStyle()` on the `<picture>` (the CSS below shows it behind the image).
  - After `</section>`: `<span class="coll-pill__mark" data-pill-mark aria-hidden="true"></span>`.
- **`dates-bar`:** unchanged HTML. The pill stays a direct child of `#app`, or it stops sticking.
- **`filters`:** `.coll-filters` holds:
  - `.coll-bar`, in this order:
    - `.coll-rail` (first `[data-applied].coll-applied`, then the `ul.area-chips`, whose list starts at Downtown, with no "All Dubai" chip);
    - `span.coll-nav` with the two arrow buttons (keep `data-area-nav`, and use `disabled`, not `hidden`);
    - the Filter button `.chip.tool.tool--filter` (sliders icon, `<span>Filter<span class="tool__s"> &amp; sort</span></span>`, count badge);
    - the Sort label and the Map link.
  - Then the sheet. Keep the Sort group as `.fs__g.fs__g--sort` and Map as `.fs__map`.
  - After `</section>`: `<div class="coll-results"><p class="coll-count" data-count aria-live="polite">…</p><p class="coll-line" data-line>…</p><nav class="coll-crumbs" aria-label="Breadcrumb">…</nav></div>`.
  - Update `data-count` and `data-line` with `document.querySelector`, because they're now outside the section that updates them.
- **Head:** add a `BreadcrumbList` (Home, Stays, Dubai) beside the existing `ItemList`.
- **`coll-areas`:** the note "They show under All Dubai." names a chip that's gone, so change it to "They show when no area is picked."
- **`coll:top`:** change the 140 px offset to 156 px, so the results line stays visible under the stuck pill.

**Where the CSS goes.** Put the whole block below in one new file, `src/styles/collection.css`. Import it in `main.js` **after** `./styles/sections.js`, so it loads last. Then delete the rules it replaces:

| File | What to do |
|---|---|
| `coll-header/section.css` | Delete everything |
| `dates-bar/section.css` | Delete everything. `.dates-pill` and `.dates-pill__in` in `base.css` stay |
| `filters/section.css` | Delete the rules for `.coll-filters`, `.area-chips`, `.area-nav`, `.coll-tools`, `.tool*`, `.coll-applied*`, `.chip--area*`, `.chip__x`, `.chip__clr` and `.chip--on .x`. Keep `.fs*`, the two `.sheet[data-filter-sheet]` rules and both `.chip__n` rules, because the sheet uses them |
| `grid-a/section.css` | Delete **only** the two phone rules from `6f4208d` (5:4 with the 30 px row gap; 3:2 up to 379 px wide and 700 px tall) and their comments. **Keep the rest:** home's Guest favourites uses `.coll-grid`, and it and Riyadh use `.cards` |

Every new card and grid rule starts with `body[data-page="collection"]`. Measured at 390 and 1440: adding the new grid rules to the home page didn't change Guest favourites. Deleting the old gap rule takes it back to its own 6 px on phones.

**Image crops.** In `scripts/img-lib.mjs`:
- Add crop `v` (13:5) to the `CROP` pattern, with `CROP_RATIO.v: 5 / 13`. Change `w` to 10:3 (`3 / 10`). Remove crop `h` and its fixed 56 px height.
- In `WIN`, replace `09e63-1` with `e8b42-1`, and use the focus values below for `:v` and `:w`.
- Set **`CROP_ZOOM` to 1 for every `:v` and `:w`**. Otherwise `b999b-1` picks up its 2.13× home-hero zoom.
- Replace `stripFiles()` with the new names. It feeds `image-list.txt`, so a view missing from it won't be built.

Each view comes in `-v780` (780 × 300), `-v1170` (1170 × 450) and `-w1280` (1280 × 384), as AVIF and WebP. Weights are AVIF, measured:

| View | Focus for `v` | Focus for `w` | 780 · 1170 · 1280 px |
|---|---|---|---|
| Dubai (`b999b-1`) | [.5, .332] | [.5, .384] | 8.5 · 17.1 · 12.8 KB |
| Downtown (`d95c1-2`) | [.5, .691] | [.5, .702] | 13.4 · 26.1 · 23.1 KB |
| Palm Jumeirah (`e8b42-1`) | [.5, .575] | [.5, .578] | 24.7 · 46.9 · 43.3 KB |
| Dubai Marina (`6b2c8-5`) | [.5, .388] | [.5, .512] | 7.4 · 13.7 · 14.4 KB |
| Business Bay (`0ea91-1`) | [.5, .446] | [.5, .578] | 5.9 · 10.9 · 11.8 KB |
| Jumeirah Village Circle (`79890-2`; the source is only 1024 px wide, so 1170 and 1280 are enlarged) | [.5, .281] | [.5, .369] | 35.6 · 64.6 · 58.3 KB |

- **`<picture>`:** use `-w1280` from 1024 px (AVIF, then WebP), and `-v780` 780w / `-v1170` 1170w below that, with `sizes="(max-width:767px) 100vw, 52vw"`. The fallback `<img>` is `-v780.webp`, with `width="780" height="300" alt="" loading="eager" fetchpriority="high" decoding="async"`. Each image is cropped from the bottom up (`object-position: 50% 100%`), so the skyline stays and the sky is trimmed.
- **Two preloads in `head()`** replace the card preload, both with `as="image" type="image/avif" fetchpriority="high"`:
  - `media="(max-width:1023px)"`, with the same `imagesrcset` and `imagesizes` as the `<picture>` (AVIF files);
  - `media="(min-width:1024px)"`, with `href` set to the Dubai view's `-w1280.avif`.

**Reference CSS** (the CSS the measurements used):

```css
/* ---- shared column: every row of the top and the grid uses --cx ---- */
body[data-page="collection"] { --cx: max(var(--gutter), calc((100% - var(--max)) / 2 + var(--gutter))); }
@media (max-width: 379px) { body[data-page="collection"] :is(.announce__in, .announce__n) { font-stretch: 70%; } }

/* ---- 1. coll-header: the window is the heading ---- */
.coll-head { --wh: 148px; --sill: 16px; --dr: 34px; --pad: 34px; --pt: 10px; --pre: 18px; --prel: 22px; --box: 58px; --cap: 56px; position: relative; height: var(--wh); color: var(--black); }
.coll-head__txt { position: absolute; z-index: 1; top: var(--pt); left: var(--pad); right: var(--pad); container-type: inline-size; }
.coll-h1 { margin: 0; white-space: nowrap; font-size: var(--pre); line-height: var(--prel); font-weight: 640; font-stretch: 94%; }
.coll-h1__pre { display: block; }
.coll-h1__word { display: block; height: var(--box); margin-left: -.06em; font-family: "Archivo Word", var(--display); font-size: min(var(--cap), calc(100cqw / var(--em, 3.43))); line-height: 1.04; font-weight: 720; font-stretch: var(--st, 125%); letter-spacing: -.01em; }
.coll-window { position: absolute; inset: 0; isolation: isolate; }
.coll-window__view { position: absolute; inset: 0; overflow: hidden; background: var(--shade); }
.coll-window__pic, .coll-window__pic img { position: absolute; inset: 0; width: 100%; height: 100%; }
.coll-window__pic img { object-fit: cover; object-position: 50% 100%; background: var(--lqip, none) center / cover; }
.coll-window__view::after { content: ""; position: absolute; inset: 0; --a: max(var(--veil, 0), var(--veil-min, 0)); background: linear-gradient(180deg, rgb(248 245 239 / var(--a)) 0 var(--v1, 50%), rgb(248 245 239 / 0) var(--v2, 82%)); }
.coll-window__panel { position: absolute; z-index: 1; top: 0; bottom: 0; width: calc(50% + 1px); transform: scaleX(0);
  background: linear-gradient(180deg, rgb(27 33 64 / .14), transparent 16px), repeating-linear-gradient(90deg, rgb(253 251 247) 0 5%, rgb(222 212 194) 8%, rgb(247 243 235) 12.5%); }
.coll-window__panel--l { left: 0; transform-origin: 0 50%; } .coll-window__panel--r { right: 0; transform-origin: 100% 50%; }
.coll-window__drape { position: absolute; z-index: 2; top: 0; bottom: 0; width: var(--dr); }
.coll-window__drape::before { content: ""; position: absolute; inset: 0;
  --m: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0 0H100C98 26 74 42 46 60C60 72 78 86 84 100H0Z'/%3E%3C/svg%3E");
  -webkit-mask: var(--m) 0 0 / 100% 100% no-repeat; mask: var(--m) 0 0 / 100% 100% no-repeat;
  background: linear-gradient(180deg, rgb(27 33 64 / .16), transparent 16px), linear-gradient(90deg, transparent 40%, rgb(27 33 64 / .1)), repeating-linear-gradient(90deg, rgb(253 251 247) 0 8%, rgb(214 203 183) 15%, rgb(246 241 232) 22%); }
.coll-window__drape::after { content: ""; position: absolute; left: 0; top: calc(60% - 2px); width: 47%; height: 4px; border-radius: 0 2px 2px 0; background: var(--gold); }
.coll-window__drape--l { left: 0; } .coll-window__drape--r { right: 0; transform: scaleX(-1); }
.coll-window__rod { position: absolute; z-index: 3; inset: 0 0 auto; height: 3px; background: var(--gold); }
.coll-window__rod::before, .coll-window__rod::after { content: ""; position: absolute; top: -3px; width: 9px; height: 9px; border-radius: 50%; background: var(--gold); }
.coll-window__rod::before { left: 0; } .coll-window__rod::after { right: 0; }

/* ---- 2. dates-bar: the pill on the sill ---- */
.coll-pill__mark { display: block; height: 1px; margin: calc(-1 * var(--sill, 16px)) 0 -1px; }
.dates-pill.coll-pill { z-index: 48; padding: 0 var(--cx); background: transparent; pointer-events: none; transition: none; }
.dates-pill.coll-pill::after { content: none; }
.dates-pill.coll-pill.is-stuck { background: var(--linen); box-shadow: 0 4px 0 var(--linen), 0 6px 0 var(--gold); }
.coll-pill__btn { width: 100%; max-width: none; min-height: 48px; padding: 0 6px 0 12px; pointer-events: auto; text-align: left; box-shadow: 0 6px 18px rgb(27 33 64 / .14); }
.is-stuck .coll-pill__btn { box-shadow: none; }
.coll-pill__i { display: none; flex: none; color: var(--gold-ink); }
.coll-pill__t { flex: 1 1 auto; min-width: 0; display: grid; gap: 1px; }
.coll-pill__d { font: 600 14px/17px var(--body); font-stretch: 94%; font-variant-numeric: tabular-nums; white-space: nowrap; }
.coll-pill__p { font: 400 14px/16px var(--body); font-stretch: 87%; color: var(--black-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.coll-pill__go { flex: none; display: inline-flex; align-items: center; min-height: 38px; padding: 0 12px; border-radius: 999px; background: var(--black); color: var(--linen); font: 600 14px/1 var(--body); font-stretch: 94%; }
@media (max-width: 374px) { .coll-pill__p { font-stretch: 74%; } }

/* ---- 3. filters: one control row ---- */
.coll-filters { max-width: none; margin: 0; }
.coll-bar { display: flex; align-items: center; gap: 8px; height: 44px; margin-top: var(--g1, 8px); padding: 0 var(--cx); }
.coll-rail { --fl: 0px; --fr: 16px; position: relative; flex: 1 1 auto; min-width: 0; display: flex; gap: 8px; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 var(--fl), #000 calc(100% - var(--fr)), transparent); mask-image: linear-gradient(90deg, transparent, #000 var(--fl), #000 calc(100% - var(--fr)), transparent); }
.coll-rail::-webkit-scrollbar { display: none; }
.coll-pill__btn:hover .coll-pill__go { background: var(--gold); color: var(--black); }
.coll-rail :is(ul, .coll-applied) { display: flex; gap: 8px; flex: none; margin: 0; padding: 0; list-style: none; }
.coll-rail .coll-applied[hidden] { display: none; }
.coll-bar .chip, .coll-bar .tool--sort select { min-height: 44px; margin: 0; padding: 0 14px; border: 4px solid transparent; border-inline-width: 0; background-clip: padding-box; box-shadow: inset 0 0 0 1px var(--line); white-space: nowrap; }
.coll-bar .chip[aria-current="true"] { background-color: var(--black); color: var(--linen); box-shadow: none; }
.coll-rail .chip--on { background-color: var(--black); color: var(--linen); box-shadow: none; } .coll-rail .chip--on .x { margin-left: 6px; }
.coll-bar .chip__n { margin-left: 6px; font-weight: 400; color: var(--black-2); font-variant-numeric: tabular-nums; }
.coll-rail .chip:not([aria-current="true"]) .chip__clr, .coll-bar .chip .chip__x, .coll-bar .chip[aria-current="true"] .chip__n, .coll-bar .chip__n[hidden] { display: none; }
.coll-bar .chip[aria-current="true"] .chip__x { display: inline; margin-left: 8px; }
.coll-bar .tool--filter { flex: none; gap: 8px; }
.coll-bar :is(.coll-nav, .tool--sort, .tool--map) { display: none; }
@media (max-width: 379px) { .coll-bar .chip { padding: 0 12px; font-stretch: 84%; } }
.coll-bar .chip:not([aria-current]):not(.chip--on):hover, .coll-bar .tool--sort select:hover { border-color: transparent; box-shadow: inset 0 0 0 1px var(--black); }

/* ---- results line (a sibling after .coll-filters, in no plan row) ---- */
.coll-results { margin: var(--g2, 8px) var(--cx) var(--g3, 10px); }
.coll-count { margin: 0; font: 640 14px/18px var(--body); font-stretch: 94%; font-variant-numeric: tabular-nums; }
.coll-line { margin: 0; font: 400 14px/18px var(--body); font-stretch: 84%; color: var(--black-2); white-space: nowrap; }
.coll-crumbs { display: none; }

/* ---- 4. grid: one card anatomy, photo 3:2 at every width ---- */
body[data-page="collection"] .coll-grid { padding: 0 var(--cx); max-width: none; margin: 0; }
body[data-page="collection"] .coll-grid .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 12px; margin: 0; padding: 0; list-style: none; }
body[data-page="collection"] .coll-grid .cards__i { display: grid; min-width: 0; }
body[data-page="collection"] .coll-grid .card { border-radius: 6px; }
body[data-page="collection"] .coll-grid .card__photo { aspect-ratio: 3 / 2; border-radius: 6px 6px 0 0; }
body[data-page="collection"] .coll-grid .card__photo img, body[data-page="collection"] .coll-grid .card__photo img[data-wm] { object-position: 0 0; transform: none; }
body[data-page="collection"] .coll-grid .card__tag--fav { left: auto; right: 8px; min-height: 22px; display: inline-flex; align-items: center; padding: 0 8px; line-height: 1; }
body[data-page="collection"] .coll-grid .card__body { grid-template: "area" 18px "name" 38px "price" auto "free" 18px "spec" auto / minmax(0, 1fr); gap: 0; padding: 8px 10px; }
body[data-page="collection"] .coll-grid .card__area { grid-area: area; line-height: 18px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
body[data-page="collection"] .coll-grid .card__area--long { font-stretch: 62%; letter-spacing: 0; }
body[data-page="collection"] .coll-grid .card__name { grid-area: name; min-height: 0; font-size: 16px; line-height: 19px; font-stretch: 87%; }
body[data-page="collection"] .coll-grid .nb { white-space: nowrap; }
body[data-page="collection"] .coll-grid .card__price { grid-area: price; min-height: 40px; margin-top: 2px; font-size: 17px; line-height: 22px; }
body[data-page="collection"] .coll-grid .card__amt, body[data-page="collection"] .coll-grid .card__nts { display: block; } body[data-page="collection"] .coll-grid .card__dot { display: none; }
body[data-page="collection"] .coll-grid .card__nts { font-size: 14px; line-height: 18px; font-weight: 560; }
body[data-page="collection"] .coll-grid .card__rate { grid-area: price; justify-self: end; align-self: start; margin-top: 2px; line-height: 22px; }
body[data-page="collection"] .coll-grid .card__free { grid-area: free; margin: 0; line-height: 18px; }
body[data-page="collection"] .coll-grid .card__spec { grid-area: spec; margin: 0; min-height: 18px; line-height: 18px; }
@media (max-width: 379px) { body[data-page="collection"] .coll-grid .card__body { padding-inline: 8px; } body[data-page="collection"] .coll-grid .card__price { font-size: 16px; } body[data-page="collection"] .coll-grid .card__rate { font-stretch: 78%; } }

/* ---- phones by height ---- */
@media (max-width: 767px) and (min-height: 846px) { body[data-page="collection"] .coll-grid .cards { row-gap: 24px; } }
@media (max-width: 767px) and (max-height: 720px) { .coll-head { --wh: 112px; --pt: 8px; --pre: 16px; --prel: 20px; --box: 44px; --cap: 42px; } }
@media (max-width: 767px) and (max-height: 639px) {
  body[data-page="collection"] { --sill: 12px; --g1: 4px; --g2: 4px; --g3: 4px; }
  .coll-head { --wh: 67px; --sill: 12px; --dr: 24px; --pad: 26px; --pt: 4px; --pre: 15px; --prel: 17px; --box: 32px; --cap: 30px; --veil-min: .72; --v1: 84%; --v2: 100%; }
  body[data-page="collection"] .coll-grid .card__body { grid-template-rows: 18px 19px auto 18px auto; padding-top: 6px; } body[data-page="collection"] .coll-grid .card__name { -webkit-line-clamp: 1; }
}
@media (min-width: 480px) and (max-width: 767px) { .coll-head { --veil-min: .72; } }

/* ---- 768 px and up: the word on linen, the window beside it ---- */
@media (min-width: 768px) {
  body[data-page="collection"] { --sill: -8px; }
  .coll-head { --x: 128px; --dr: clamp(44px, 5vw, 68px); --pre: 24px; --prel: 28px; --box: calc(var(--x) - 38px); --cap: calc(var(--box) * .94); height: var(--x); margin: 0 var(--cx); display: grid; grid-template-columns: minmax(0, 48fr) minmax(0, 52fr); column-gap: 32px; }
  .coll-head__txt { position: relative; inset: auto; padding-top: 10px; } .coll-h1__word { line-height: 1; }
  .coll-window { position: relative; inset: auto; } .coll-window__view { border-radius: 0 0 14px 14px; } .coll-window__view::after { content: none; }
  .coll-window__rod { height: 4px; } .coll-window__rod::before, .coll-window__rod::after { top: -4px; width: 12px; height: 12px; }
  .coll-pill__btn { padding-left: 14px; gap: 10px; } .coll-pill__i { display: grid; }
  .coll-results { display: flex; align-items: center; gap: 10px; height: 24px; } .coll-count, .coll-line { font-size: 16px; line-height: 24px; }
  body[data-page="collection"] .coll-grid .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 16px; }
}
@media (min-width: 1024px) {
  body[data-page="collection"] { --sill: 52px; --g1: 12px; --g2: 10px; --g3: 10px; }
  .coll-head { --x: clamp(172px, 24svh, 232px); --pre: 28px; --prel: 32px; --box: calc(var(--x) - 102px); }
  .coll-pill__btn { min-height: 52px; max-width: min(560px, calc((100% - 32px) * .48)); margin: 0; }
  .dates-pill.coll-pill.is-stuck { box-shadow: 0 2px 0 var(--linen), 0 4px 0 var(--gold); }
  .coll-rail { --fr: 24px; }
  .coll-bar .coll-nav { display: flex; flex: none; } .coll-nav button { width: 44px; height: 44px; border: 4px solid transparent; border-radius: 50%; background: var(--paper) padding-box; box-shadow: inset 0 0 0 1px var(--line); font: 600 18px/1 var(--body); } .coll-nav button:disabled { opacity: .35; }
  .coll-bar :is(.tool--filter svg, .tool__s) { display: none; } .coll-bar .tool--sort { display: block; flex: 0 0 186px; }
  .coll-bar .tool--sort select { appearance: none; -webkit-appearance: none; width: 100%; padding: 0 34px 0 16px; border-radius: 999px; background: var(--paper) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%231B2140' stroke-width='1.6'/%3E%3C/svg%3E") right 14px center / 12px 8px no-repeat padding-box; font: 560 14px/1 var(--body); font-stretch: 94%; color: var(--black); text-overflow: ellipsis; } .coll-bar .tool--map { display: inline-flex; }
  .fs__g--sort, .fs__map { display: none; }
  .coll-crumbs { display: block; margin-left: auto; font: 400 14px/24px var(--body); color: var(--black-2); } .coll-crumbs ol { display: flex; margin: 0; padding: 0; list-style: none; white-space: nowrap; }
  .coll-crumbs li + li::before { content: "›"; padding-inline: 6px; color: var(--gold-ink); } .coll-crumbs a { display: inline-block; min-width: 44px; padding-block: 10px; margin-block: -10px; text-align: center; }
  body[data-page="collection"] .coll-grid .card { border-radius: 12px; } body[data-page="collection"] .coll-grid .card__photo { border-radius: 12px 12px 0 0; }
  body[data-page="collection"] .coll-grid .card__body { grid-template-rows: 18px 40px auto 18px auto; padding: 10px 12px 12px; } body[data-page="collection"] .coll-grid .card__name { line-height: 20px; font-stretch: 100%; }
  body[data-page="collection"] .coll-grid .card__price { min-height: 22px; font-size: 16px; } body[data-page="collection"] .coll-grid .card__amt, body[data-page="collection"] .coll-grid .card__nts, body[data-page="collection"] .coll-grid .card__dot { display: inline; font: inherit; font-stretch: inherit; }
  body[data-page="collection"] .coll-grid .card__rate { grid-area: free; margin: 0; line-height: 18px; }
}
@media (min-width: 1100px) { body[data-page="collection"] .coll-grid .cards { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* ---- motion (§4.4 B) ---- */
html.coll-draw .coll-window__panel { transform: scaleX(.56); }
html.coll-draw .coll-h1__word { font-stretch: 62%; font-weight: 400; }
html.coll-drawing .coll-window__panel { transition: transform 900ms var(--ease-out); }
html.coll-drawing .coll-h1__word { transition: font-stretch 900ms var(--ease-out), font-weight 900ms var(--ease-out); }
@media (prefers-reduced-motion: reduce) { html.coll-draw .coll-window__panel { transform: scaleX(0); } html.coll-draw .coll-h1__word { font-stretch: var(--st, 125%); font-weight: 720; } }
```

#### Sections

| # | Section (plan id) | Content (source file) | Layout | Screens | Motion | Carries |
|---|---|---|---|---|---|---|
| 1 | header | Shell announcement + header; the window (§4.4 B) with the H1 "Holiday homes in Dubai" (title tag in `pages.json`), which becomes "Holiday homes in <area>" after a pick. The results line, which sits after row 3, carries "73 homes · 56 with a price" (computed from `products.json`), "No dates chosen, so prices show the next three available nights" (`content/stays__dubai.md`) and, from 1024 px, the breadcrumb. `BreadcrumbList` JSON-LD at every size | One window, as in the stacks above. At 390 × 844 the H1 ends at 182 and the window at 240, visible down to 224, where the pill starts | H1 ends at 0.22; window ends at 0.28 (plan change 2) | the curtains and the word (§4.4 B; plan change 3) | C1 S1 S2 S8 S9 |
| 2 | dates-bar | Dates pill "Add dates · 2 guests" with "4.8 across all homes · DTCM licensed" and "Add your dates" → a sheet with dates and a guests stepper. Guests hide homes whose `stay.sleeps` is lower. After a date pick, a card whose shown nights differ says "Price for your dates on the next step" under its price; nothing is computed | On the sill (§4.3): 224–272 at 390 × 844. Sticky bar: 54 px, or 56 px from 1024 px | 0.06 | none: it sticks with no animation | S4 S7 |
| 3 | filters | One 44 px row: area chips in count order with their counts (Downtown 23 first), with applied filters and "Clear all" at the start of the rail. Below 1024 px, "Filter & sort" opens a sheet with Sort, Bedrooms (Studio 8 · 1 bedroom 27 · 2 bedrooms 28 · 3 bedrooms 8 · 4 bedrooms 2), Sleeps, Pets allowed 45 and the feature chips the data supports (each with a count computed from `products.json`; a chip the data can't compute is left out), and Map. From 1024 px, Filter, Sort and Map are in the row. Sort: Availability (default, the live order) · Price · Rating | One 44 px row: 280–324 at 390 × 844. Sheet on shade with the gold rod handle | 0.05 | sheet `--t-fast` | C2 C6 |
| 4 | grid-a | First 8 priced, available homes in the live order, with the price from each home's own page, "Guest favourite" only where the page prints it, and the "✓ Refundable rate" line (every home offers two rates, `cancellation-policy.md`; PM decision, 2026-11-29: condition 3 in the status block at the top). No "Recently booked" badge | "The card" above: 2 columns on phones, 3:2 photos, 22 px row gap | 1.35 (1,136.8 px) | none (no stagger or parallax) | C3 C4 |
| 5 | trust | Gold band after the 8th card: "Free to cancel until five days before check-in" (refundable rate) · "25% is paid when you book" · "No platform fee" · "4.8 from 1,270 guest reviews" · "DTCM licensed"; under it the price-basis line word for word: "Prices are the rental for 3 nights. Cleaning, VAT and the tourism fee are added before you pay." (`stays__dubai.md`). The word "total" appears nowhere | Band, 0.2 screen in the plan. The built band measures 206 px (0.24; plan change 5) | 0.2 | none | C5 |
| 6 | grid-b | The next 16 priced homes (24 in the first load), then "Show 32 more priced homes"; place kept on Back; no infinite scroll. `8f022` and `f937f` print "from AED 449 a night" and "from AED 893 a night" | As grid-a; navy outline button | 2.5 in the plan; 2.87 in the mock (plan change 5) | none | C3 C8 |
| 7 | ask-for-dates | "17 more Dubai homes are priced on request": 4 compact cards labelled "Price on request" (46d40 first, then by review count), "Show all 17", and "Ask for your dates on WhatsApp" carrying the picked dates and guests. Always below every priced card, also after "Show more" | As home row 13 | 0.8 | none | S5 |
| 8 | next-step | "Also in Riyadh": the 2 priced homes (prices as `home.md` prints them); "Homes you opened" (this visit only, hidden when empty) | Compact row + session rail | 0.5 | none | C8 C9 |
| 9 | area-links | "Marina towers, Downtown skylines and Palm villas, every one cleaned to a hotel standard before you arrive." (`stays__dubai.md`); the 14 area pages with counts, by count (Downtown 23 · Palm Jumeirah 12 · Dubai Marina 6 · Business Bay 5 · Jumeirah Village Circle 4 · Jumeirah Lake Towers 2 · The Greens 2, then the seven 1-home areas A to Z: Al Badia Hillside, Al Barsha South, Dubai Creek Harbour, Dubai Maritime City, Dubai Production City, Dubai Sport City, Jumeirah Beach Residence; `collections.json`); "Munich · 32 homes · price on request ↗". In the preview each area link opens `/stays/dubai?area=<slug>` | **Phone, 380 px at most. The built block measures 392 px (0.46; plan change 5):** 20 top · the Dubai line (16/22, 3 lines, 66) · 12 · a 3 × 5 directory of 44 px hairline cells (220): the 14 areas, then Munich as the 15th cell. Names at 14/18, wdth 80, at most 2 lines broken at fixed points, the count after a middle dot in tabular figures · 20 bottom. Desktop: the same directory, 5 × 3 | 0.4 | none | S10 |
| 10 | footer | Shell footer (324 px on a phone) | Shell | 0.38 | none | S6 |

**Length at 390 × 844:** 6,039 px, or 7.16 screens, in the mock (the built page measures 6,594 px, or 7.81). **Page moment:** **Window to home** (§4.4 A) on card tap, with **the curtains and the word** (§4.4 B) as its companion. No signature row in the plan. C7 (bundles) is dropped: stays have no bundles (plan).

#### The critic's 14 fixes

| # | Critic's fix | What this redesign does | Left for the builder |
|---|---|---|---|
| 1 | Logo cut off on cards | **Replaces it:** 3:2 photos, `object-position: 0 0`, no logo-hiding zoom, 6 px corners below 1024 px, tag at the top right | Build "The card", then check all 56 logos at 360, 390, 768, 1024 and 1440 |
| 2 | Area word doesn't widen on desktop | **Replaces `fit()` and `--k`:** the word gets its own line, widens from 62 % and always ends at 100–125 %. The longest name uses a smaller font. In the mock, all 14 fit at every size that was tested | Build `WORD_H1`. Log each word's final stretch (≥ 100 %) and the grid's top at 390, 1024, 1440 and 1470, for all 14 |
| 3 | Pill off the column above 1440 | **Replaces it:** every row uses `--cx` (checked up to 2560) | Build it, then check the left and right edges at 1470, 1536, 1728, 1920 and 2560 |
| 4 | Desktop chips break at the edges | **Replaces it:** the arrows have their own space beside the rail, and the rail fades at its edges | Set `--fl` / `--fr`, and scroll the selected chip with `max(0, chip.offsetLeft - fade - 4)` |
| 5 | Cramped rows, missed taps | **Replaces it:** one 44 px control row with clear gaps and no negative tap margins (tap areas in "Controls") | Build it, then repeat the hit test at all 7 sizes |
| 6 | 390 × 664: bar cuts into row 1 | **Replaces it:** row 1 prices end at 565.7 (bar from 600), and area labels stay on one line | Add `card__area--long` for names of 19 letters or more. Recheck all 14 areas at 390 × 664 |
| 7 | 375 × 553: row 1 price under the bar | **Replaces it:** the price ends at 485 (bar from 489). The window is smaller but stays, names take one line, and the photo stays 3:2 | Build the height step. **There are only 4 px to spare**, so check this size first |
| 8 | A pick moves the grid 30 px | **Replaces it:** the header has a fixed height, so the cards don't move (checked: 3 sorts and 14 picks at every measured size) | Check that the grid's top is identical before and after each pick |
| 9 | Page too long | **Partly fixed:** grid-a is 1.347 screens (plan 1.35), and the page is 7.16 instead of 7.81 | None unless the PM asks for a trim. See plan change 5 for the other sections |
| 10 | Morph crops don't match | **Replaces the cause:** 3:2 photos at both ends with the same crop and no zoom | Add the three `::view-transition` rules (§4.4 A) and `.pdp-gal__i--first img { object-position: 0 0 }`. Check frames at 25, 50 and 75 %, forward and Back, at 390 and 1440, on `17219` (3:2), `5f300` (4:3) and `c6fbb` (it had the logo-hiding zoom) |
| 11 | Recrop the Jumeirah Village Circle and Palm strips | **Replaces them:** the strip is gone; Palm gets a new photo, and Jumeirah Village Circle gets a new crop and a .72 veil | Build the crops. Check that the six views are readable and free of cut logos, at 390, 768 and 1440 |
| 12 | "· sleeps 7" alone; name ending in "\|…" | Not replaced; exact rules added | The no-wrap and non-breaking-space rules in "The card" |
| 13 | Proof line cut off at 360 | Not replaced; exact value added | `.coll-pill__p { font-stretch: 74% }` up to 374 px wide (192 of 192 px at 360) |
| 14 | Skip the opening after Back | **Replaces it:** the new opening skips Back and Forward, `?area=` and reduced motion | The inline script in §4.4 B. Test it by opening a home and pressing Back with the back-forward cache off |

**Other fixes to include, found while designing**

| Problem | Fix |
|---|---|
| **Home page: the collection's phone row gap leaks in.** Guest favourites has a 30 px row gap instead of its own 6 px, so it's 917.8 px tall (1.09 screens). The leak started after the home page was accepted, with 22 px in `68243fa` and 30 px in `6f4208d` | Deleting the two `grid-a` rules (above) brings back 6 px: 869.8 px, 1.03 screens (measured). **Rerun `sell-probe` on home** |
| **Product pages: gallery tile 1 cuts the logo** on `5f300` and `e8b42`, whose photos are 4:3. `06e17`, also not 3:2, uses the same centred crop | The tile line in fix 10 also fixes this. Check all three |
| The two nightly-price homes drop "from", which plan row `grid-b` requires | "The card", nightly row |
| The live line still says "No dates chosen" after dates are picked | "Controls", the live line |
| The review's open facts: the guest limit (12 → the data maximum of 9) and "1 reviews" | Not part of this layout, but in the same pass. PM decisions on "✓ Refundable rate" and "Laya", 2026-11-29: conditions 3 and 6 in the status block at the top |

**Builder checks on the real build, after which the critic scores it**
- **Consent bar:** every size and state in the bar table, plus 1728 × 1117.
- **Tap areas:** the hit test at all 7 sizes.
- **Column:** the edges at every width in the column table, plus 1536 and 1728.
- **Motion:** arrival (first visit, second visit, after Back, `?area=`, reduced motion); all 14 picks, a fast double pick, and a pick with a slow image. Nothing moves 1.2 s after the last input. Also `motion-parity.js` with the arrival floors in §4.11, and `headlineByMs`.
- **Contrast:** the H1 over each view at all 7 sizes in §4.4 B.
- **Pages:** `sell-probe.js`, `cro-probe.js` and the conversion review (last run before `baffecb`) on the collection. `sell-probe.js` on home and product as well, because shared files change.
- **Speed:** mobile Lighthouse 3 times. Keep ≥ 90, and note which image is the LCP.

#### Plan changes for the PM

**PM signed off 2026-11-29: all five are accepted,** with the conditions in the status block at the top of this file. Not built yet. Still with the owner: the 1728 × 1117 overlap (open, not accepted). `SELL-PLAN.json`, `SELL-PLAN.md`, `CRO-SPEC.md` and `MEASUREMENT.md` are updated. `SELL-PLAN.json` has the final sizes.

| # | Plan row | Old value | New value | Why |
|---|---|---|---|---|
| 1 | `header` · content | One-line breadcrumb at every size | **From 1024 px only**, at the end of the results line. None below that. `BreadcrumbList` JSON-LD at every size | It's the first row to cut on a phone. "Stays" leaves the preview; the logo opens Home and the menu lists the cities |
| 2 | `header` · acceptance and screens | The whole block (breadcrumb, H1, count, live line) ends by 186 px (0.22 screen) | **The H1 ends at 182 px, so that part still meets 186.** The window that holds it ends at **240 px (0.28 screen)**, with its last 16 px under the pill. The count and live line move to a results line at **332–368 px**, between filters and grid-a (36 px on phones, 24 px from 768 px, plus the gaps; in no plan row) | A real window needs this height. The count goes with the homes, and the note with the prices. The limits below still hold |
| 3 | `header` · motion | `none` | **`reveal`**: one opening of at most 1.05 s, once per session (900 ms after a 150 ms wait), and a 720 ms change (920 ms at most) after an area pick. Neither covers text or cards. Nothing is pinned, and nothing moves at rest | The plan says none, but the built page already has a 900 ms opening and moving sheers. **If the PM says no to the opening:** remove the inline script. The first frame becomes the finished window, the area pick still animates, and no size changes |
| 4 | `filters` · content, and `firstScreen.shows` "filter and sort" | Filter, Sort and Map all visible in the row | **Below 1024 px:** one visible "Filter & sort" button, with Sort and Map inside its sheet (one more tap each). **From 1024 px:** all three visible, as now. Applied filters and "Clear all" are in the area rail, not a separate row | One row instead of two, and applying a filter no longer moves the cards |
| 5 | Section sizes **outside this redesign** | `grid-b` 2.5 · `trust` 0.2 · `area-links` 0.45 screens | Measured: `grid-b` **2.87** in the mock (the built page is 3.39) · `trust` **0.24** (206 px) · `area-links` **0.46** (392 px, 12 px over). **PM signed off 2026-11-29: accepted at 2.9, 0.25 and 0.47** | `grid-b` can't be 2.5 screens with 24 homes before the button and this card, which would leave about 252 px per row; a row takes about 290 px. The other two are already over in the built page, and this redesign doesn't touch them |

**Plan limits it meets, with no change needed.** Measured in the mock at 390 × 844:

| Limit | Plan | Redesign | Built page |
|---|---|---|---|
| Dates pill top | ≤ 250 px | **224** | 195.8 |
| Filters end | ≤ 329 px | **324** | 314.8 (not about 335), but its tap areas ran to 319.8, over the cards |
| First card top | ≤ 380 px and ≤ 0.45 screen (379.8 px) | **378** | 314.8 |
| Full cards in screen 1 | ≥ 2 | **2** (they end at 645.7) | 2 |
| Grid-a | ≤ 1.35 screens | **1.347** | 1.567 |
| Sticky bar | ≤ 56 px | **54** (56 from 1024 px; calculated) | 48 (64 from 768 px) |
| Consent bar | ≤ 64 px | 64 | 64 |

The plan's "price line inside screen 1" and "at least 6 priced homes in the first 3 screens" also hold: the first price ends at 601.7 px, and all 8 grid-a homes end by 1,514.8 px (1.8 screens).

#### Changes outside the collection

| Page | Change | Why |
|---|---|---|
| Home | Guest favourites' phone row gap goes back from 30 px to its own 6 px | The gap leaked in from the collection after the home page was accepted |
| Product | Gallery tile 1 gets `object-position: 0 0`. Only photos that aren't 3:2 change | It stops cutting the logo and matches the card during the morph |
| All pages | Three `::view-transition` rules in `base.css` | They keep the morph layers the same size and clip any overflow |

### Product (`/properties/1-bedroom-apartment-palm-jumeirah-dubai-c6fbb`)
Planned length 6.5 screens; buy block at 0. Phone first screen budget (first visit; no announcement bar on this page):

| px | Element |
|---|---|
| 0–48 | header |
| 52–72 | breadcrumb |
| 76–336 | gallery (260 px, 0.31 screen) |
| 348–400 | H1, 2 lines |
| 406–426 | rating + area |
| 436–464 | price |
| 474–526 | dates + guests |
| 536–588 | **Reserve** |
| 598–674 | cancellation line + "25% is paid when you book" |
| 682–704 | WhatsApp link |
| 780–844 | consent bar (covers none of the above) |

| # | Section (plan id) | Content (source file) | Layout | Screens | Motion | Carries |
|---|---|---|---|---|---|---|
| 1 | buy-block | **Header**: logo, search icon (dates sheet), WhatsApp, menu; breadcrumb "Home › Stays › Dubai › Palm Jumeirah".<br>• **Gallery**: the 8 photos in `products.json`, dusk beachfront (`-1`) first; swipe with dots; "Show all photos" → full screen with pinch zoom. Tile 1 is a photo; the layout sheet is tile 5. A static gold rod across the gallery's top edge.<br>• **Title and proof**: H1 "Beachfront 1BR Apartment at Palm Jumeirah"; "★ 4.71 · 69 reviews" linked to `reviews`, "Palm Jumeirah, Dubai".<br>• **Price**: "AED 1,688 · 3 nights from 29 Nov" (never "total").<br>• **Dates and guests**: dates field prefilled "29 Nov → 2 Dec"; guests stepper (2, at most 3).<br>• **Reserve**: one button, full width, navy, opens the booking drawer.<br>• **Under it, word for word**: "Free to cancel until five days before check-in on the refundable rate. The non-refundable rate is not refunded." and "25% is paid when you book" on the refundable rate.<br>• **Secondary text link**: "A person on WhatsApp at any hour" (`…c6fbb.md`, `cancellation-policy.md`) | Gallery full width; panel on linen; dates + guests in one 52 px segmented field. Desktop: gallery left 60% (sticky), panel right. Pattern: `U/pdp-main` | 1 | none (only the date sheet opens) | P1 P2 P3 P4 P5 P6 P7 P8 P9 P10 S1 S2 S3 S4 S8 S9 |
| 2 | stay-terms | **Folio**, with every line word for word or a faithful short form of `…c6fbb.md`, `cancellation-policy.md` or `faq.md`:<br>• **Arrival**: Check-in "In from 16:00, out by 11:00" · Arrival "Self check-in with a code" · Address "Exact address is sent once the booking is paid".<br>• **Payment timing**: Refundable rate "25% when you book; the balance on the day the booking stops being refundable" · Non-refundable "Paid in full when you book".<br>• **Holds and fees**: Damage hold "A refundable card hold, released after check-out" `[Amount: needs client input]` · Pets "USD 100 cleaning and an AED 1,000 refundable deposit" · Dubai tourism fee "AED 15 a night" with an "owner to confirm" tag.<br>No group heads: the 8 rows read as one ledger. The currency line ("The amount charged is stated in the home's currency above the payment button", `terms.md`) lives in the booking drawer (CRO-SPEC), not here.<br>The Reserve bar starts here | Folio (paper on shade); check-in line inside 1.3 screens. **Phone: 422 px at most at 390 × 844** (PM sign-off 2: the 8 rows without heads measured 371) | 0.5 | none; Reserve bar arrives (§4.6) | P11 P12 P18 S7 |
| 3 | highlights | Chips: 3 guests · 1 bedroom · 1 bathroom · Pets welcome; up to 4 highlights from the page: beach access, private balcony with outdoor dining, 1 king bed with its own bathroom, "Cleaned to a hotel standard" | **Phone, 244 px (≤ 295):** 20 top · one row of four 32 px chips (information, not buttons) · 12 · a 2 × 2 hairline grid of highlights in 80 px cells, each a gold check and at most two lines at 14/20 (160) · 20 bottom. `more-palm` then starts at about 2.7 screens (plan: by 3) | 0.29 | none | P13 |
| 4 | reviews | "4.71 · 69 reviews on Airbnb and Booking.com".<br>• **Reviews** (word for word with month and platform): Akzholtoi (March 2026, Airbnb 5/5, excerpt + "Read in full"), Naser (March 2026, Airbnb 5/5, "Laya was a great and helpful Host. The place is stunning and spacious"), Zahid (November 2026, Airbnb 5/5, "It was a wonderful location for leisure trip.").<br>• **Host replies** are shortened only with "…", signed in Kalam "your guest whisperer, Laya" where the reply carries it.<br>• **Link**: "Show all 50 reviews" | Stacked cards; replies indented on a gold hairline | 0.9 | reveal; sign-off ink-in (§4.8) | P15 |
| 5 | more-palm | "Other homes on the Palm": 6 priced Palm homes (this home left out), prices from each home's page; "See all 12" | Snap rail, store cards | 0.7 | none | P17 |
| 6 | details | A two-line factual summary, then "About this home" closed after 3 lines (the "Call us: +97180026263 Email us: reservations@bnbme.me" line left out).<br>• **Where you'll sleep** is the layout crop itself (§4.5), captioned "Bedroom 1 · 1 king bed · Own bathroom", with the 44 px "See the layout" button: no separate text block.<br>• **What this place offers**: 10 of the 52 amenities + "Show all 52".<br>• **Where it is**: "Palm Jumeirah, Dubai. The exact address is sent once the booking is paid.", with an area-level static map (OpenStreetMap, attribution) showing a circle, never a pin | Headed blocks with hairlines. **Phone: 844 px at most at 390 × 844** (PM sign-off 2: the crop's 194 px come from inside the row: the crop is the sleep block, and the map is shortened as needed) | 1 | reveal; the layout, opened (§4.5) | P14 |
| 7 | things-to-know | Closed accordions:<br>• Cancellation (both rates, word for word);<br>• Check-in (times, code, guest ID by message);<br>• House rules ("No parties or events. No smoking indoors. Quiet after 11pm.", the damage hold, the tourism fee and the pet fee as the house rules state them, with the owner-to-confirm tag);<br>• "Do I need an account?" and "Can I check in early?" (`faq.md`) | `<details>` on shade | 0.6 | none | P16 |
| 8 | host-help | "A person on WhatsApp at any hour" + WhatsApp button whose message names this home and the chosen dates; Share (`navigator.share`, copy-link fallback); "your guest whisperer, Laya" as a hotelier's note | **Phone, 184 px (≤ 295):** 24 top · gold pill header "A person on WhatsApp at any hour" (32) · 12 · two 48 px outline buttons side by side, "Message on WhatsApp" (wide) and "Share" (96 px), both secondary to the Reserve bar on screen · 12 · the Kalam note "your guest whisperer, Laya" (32), shown as set · 24 bottom | 0.22 | none: the note is shown without the ink-in | P19 S5 |
| 9 | more-dubai | "Other homes in Dubai": 6 priced homes with 1 bedroom or more from other areas, none repeating more-palm; "See all 56 priced homes"; "Homes you opened" (this visit only, hidden when empty) | Snap rail + session rail | 0.7 | none | P17 |
| 10 | footer | Shell footer (324 px on a phone); the Reserve bar hides while the footer is on screen | Shell | 0.38 | none | S6 S10 |

Page moment: **The layout, opened** (§4.5) in `details`. No signature row in the plan. Sticky bar: "Reserve · AED 1,688 · 3 nights from 29 Nov" from `stay-terms` to `more-dubai`.

### Gate check (designed numbers against `SELL-PLAN.md`)
| Page | First priced item | 4th home | Homes in first 3 screens | Longest stretch with nothing to book | Pinned | Pictures |
|---|---|---|---|---|---|---|
| Home | card top ≈ 600 px (0.71; was 644), price line ≈ 1.0 (plan: by 1.2; gate 1.7); hero ends 550, Search bottom 442 | ≈ 1.0 (gate 3) | 6 favourites + Palm rail (gate 6) | 1.1 from screen 8.3 at most: owner 0.3 + closing ≤ 0.35 + footer ≤ 0.4 (designed 0.3 + 0.32 + 0.38 = 1.0; gate 1.5) | 0 | painted on arrival; only heads and type move |
| Collection (measured in the mock; PM signed off 2026-11-29 with the conditions at the top of this file; the build must prove these numbers; 1728 × 1117 still with the owner) | card top 378 px (0.448; plan 0.45, gate 0.8), price line ends at 601.7 px | top at 667.7 px (0.79) | all 8 grid-a homes by 1.8 screens (gate 6) | The last two sections: area-links 0.46 + footer 0.38, designed as ≈ 0.84. Probe the built page (plan 0.9; gate 1) | 0 | painted on arrival; no stagger |
| Product | price 436 px, Reserve 536–588 px, inside 780 | `more-palm` from ≈ 2.7 (plan: by 3) | n/a | n/a | 0 | gallery tile 1 painted |

## 6. Facts and gaps

**Rules.**
- **Facts.** Only `source/` facts. Unknowns are visible tags such as `[Damage-hold amount: needs client input]`, one per component at most above the footer; everything else goes in the footer's open-questions block.
- **Prices.** Each home's price comes from its own page, word for word, with its nights and start date. Never multiply `price_min`. Re-crawl prices the day before the owner review (plan build note).

**Verified in this pass (outside the crawl text).**
| Fact | How it was verified |
|---|---|
| The live logo `https://bnbmehomes.com/logo_gold.webp` is RGBA 256 × 85 with a transparent background; the crawl's `logo-1.webp` is flattened onto black | One GET on 2026-11-28, read with Pillow |
| 30 of 73 Dubai titles say "View"; 40 of 73 name a view, landmark or height | Counted in `products.json` |
| Counts: Dubai 73 (56 priced); Downtown 23 (16 priced), Palm Jumeirah 12 (12), Dubai Marina 6 (5), Business Bay 5 (5), Jumeirah Village Circle 4; sleeps 4 or more 45, sleeps 6 or more 21 (15 priced), 3 bedrooms or more 10, pets allowed 45; bedrooms Studio 8 · 1: 27 · 2: 28 · 3: 8 · 4: 2; max sleeps 9 | Computed from `products.json` (`stay.city === "Dubai"`) |
| 54 of 56 priced Dubai homes print "AED x for 3 nights · next available from <date>"; `…dubai-marina-8f022` and `…downtown-dubai-f937f` print "from AED x a night" | Regex over `source/content/properties__*.md` |
| Favourites price lines (each page): c6fbb "AED 1,688 … from 29 Nov"; 6b774 "AED 2,363 … from 29 Nov"; 120d9 "AED 1,461 … from 16 Dec"; 54403 "AED 1,598 … from 29 Nov"; 236a1 "AED 1,915 … from 7 Dec"; d9ca3 "AED 818 for 3 nights · next available from 13 Dec", "Guest favourite", "4.79 · 43 reviews". All six print "Guest favourite" | Each home's page in `source/content/`, regex as in §7 |
| Home rails without `8f022` and `f937f`, using only homes whose page prints a 3-night price: Palm 10 after favourites, Downtown 15, Dubai Marina + Business Bay 7 after favourites, sleeps 6 or more 12 after favourites | Computed from `products.json` and the pages |
| Window captions: b999b "AED 2,538 for 3 nights · next available from 29 Nov"; c6fbb "AED 1,688 … from 29 Nov"; 6b2c8 "AED 5,896 … from 23 Dec"; 0ea91 "AED 2,071 … from 30 Nov" | Each home's page in `source/content/` |
| The "bnbme layout" sheet (`…c6fbb-5.webp`) reads "120.40 SQUARE METER", "3 GUESTS, 1 BEDROOM, 1.5 BATHROOM" and a band "Your Comfort, Our Priority: Airport pick-up & drop-off · On-demand housekeeping · Laundry & dry cleaning service". Only `…c6fbb-5` and `…dubai-marina-12cc4-5` are layout sheets among the 864 crawled photos | Read from the image; layout sheets found by a colour scan of all crawled photos |

**The site must NOT say:**
- **Price.** "total", "all-inclusive" or "best price guaranteed". The verbatim line is "Best price booked direct, no platform fee". No price computed from `price_min`; no Munich or "Ask us for dates" price.
- **Cities.** London, anywhere.
- **Badges and reviews.** "Recently booked" (basis unknown). No review other than a verbatim one with its platform and month. No rounded rating: show the page figure.
- **Holds, fees and payment.** The damage-hold amount; payment marks or methods; the second contact (+97180026263, reservations@bnbme.me).
- **From the layout sheet.** m² or "1.5 bathrooms" (the data says 1 bathroom). Airport pick-up, housekeeping or laundry as included or free: the image shows them, but whether they are extras and what they cost is a client question.
- **Service and people.** "24/7 concierge", "5-star", "hotel" as a rating: the brand's words are "A person on WhatsApp, any hour" and "cleaned to a hotel standard". No founder name or face.
- **Concept copy.** The concept copy ("Curtains Open", "The view widens") is internal and never shown on the site as a brand claim. UI headings such as "Find your home" and "Room for the whole group" are plain navigation, not facts.

**Open client questions** (from `source/missing.md`, `CRO-SPEC.md` §2 and this pass):
1. **Fees.** What "AED 1,688 for 3 nights" includes. The FAQ, the Dubai footnote and the Palm house rules disagree. Until answered: no "total" and an "owner to confirm" tag on the tourism fee.
2. **Pricing.** Why a home's 3-night price is 10 to 29% above three nights at its nightly rate.
3. **Holds and payment.**
   - The damage-hold amount, and when the hold is placed.
   - Whether the refundable rate is offered inside five days of check-in.
   - The payment methods accepted (for payment marks).
4. **Cities.** London: keep out, or show it as "coming soon"? Munich and Riyadh: which terms apply on the direct site (Munich pages quote Airbnb)?
5. **Unpriced homes.** 51 homes have no price (32 Munich, 17 Dubai, 1 Riyadh, 1 with no city or description, `holiday-home-a0c19`). Does "Request to book" go to WhatsApp, a form or the booking engine?
6. **Contact.** Which is right: WhatsApp +971 521 792 212 and sales@bnbme.me, or +97180026263 and reservations@bnbme.me?
7. **Badges.** The basis of the "Recently booked" badge.
8. **Fees per home.** The pet fee (5 homes) and the tourism fee (2 homes): house policy for every Dubai home, or only these?
9. **Consent.** May the consent notice be a slim bar at the foot, 64 px at most?
10. **Traffic.** Where guests come from and which page the ads open. If most direct bookings close on WhatsApp, the WhatsApp block moves up (the senior's condition).
11. **Not public.** Reviews beyond the crawl, ratings for 45 homes, stock, Instagram and analytics are not in public data (`missing.md`). There is no contact page.
12. **Layout sheets** (new):
    - Does every home have a "bnbme layout" sheet?
    - Is it 1 or 1.5 bathrooms on the Palm home?
    - Are airport pick-up and drop-off, on-demand housekeeping and laundry and dry cleaning the "extras you cannot buy anywhere else", and at what price?
13. **Hero view** (decided 2026-11-28): the Burj Khalifa view from "Full Burj Khalifa View Apartment" by default; picking an area swaps in that area's view.
14. **Price format:** two priced homes print only "from AED x a night" (`8f022`, from AED 449; `f937f`, from AED 893). Is a 3-night price with a start date available for them? Until then they stay off the home favourites and rails (the plan replaced `8f022` with Al Barsha South `d9ca3` at signoff), and the collection shows their page's own words, never multiplied.

## 7. Tech

Vite with vanilla JS, scaffolded from `engine/starter/`. Sections live in `preview/src/sections/<name>/` as `section.js` (`render(data)` + optional `mount(el)`) + `section.css`. **The live site is Next.js on Vercel, not Shopify**, so each section's header comment is `Port:` naming the Next.js component it maps to (not a Liquid file).

**Sections.**

| Page | Sections |
|---|---|
| Shell | `announce`, `site-header`, `dates-pill`, `consent-bar`, `footer` |
| Home | `hero-curtains`, `favourites-grid`, `trust-band`, `doors-windows`, `area-chapter` (one section, four configs: palm, downtown, marina-bay, groups), `reviews-guests`, `why-bnbme`, `faq`, `ask-dates`, `riyadh-row`, `owner-line`, `closing-search` |
| Collection | As built: `coll-header` (window + H1), `dates-bar`, `filters` (control row + sheet; also outputs the results line), `grid-a`, `coll-trust`, `grid-b`, `coll-ask`, `coll-next`, `coll-areas`. The new top and card CSS goes in `src/styles/collection.css` (§5 Collection, "Build notes") |
| Product | `buy-block` (gallery + panel), `stay-folio`, `highlights`, `reviews-host`, `stay-rail` (more-palm / more-dubai configs), `details` (+ layout sheet), `things-to-know`, `host-help`, `reserve-bar`, `booking-drawer` |

**Store shell from the starter:** `lib/bag.js` (mock bag drawer), `lib/track.js` (`data-track` → `dataLayer`), `lib/sticky-bar.js`, `[data-add]` buttons. Restyle them; do not rebuild them.
- **`lib/bag.js`** becomes the booking drawer ("Your stay"; one stay, no quantity; rates instead of line items).
- **`lib/sticky-bar.js`** drives the Reserve bar and the dates pill.

**Data.**
- **Homes.** From `products.json`, Dubai = `stay.city === "Dubai"`. The `ItemList` on `/stays/dubai` holds only 30.
- **Price label.** Parsed from each home's page (`AED ([\d,]+)for 3 nightsnext available from (\d+ \w+)`, else `from AED ([\d,]+)a night`), shown as "AED 1,688 · 3 nights from 29 Nov". The two nightly homes print "from AED 449 a night" and "from AED 893 a night"; keep the word "from". Riyadh prices come from `home.md` as printed.
- **Brand facts** live in `src/lib/brand.js`, each with its source file in a comment.
- **Curation** lives in `src/lib/views.js`: area → view photo, its home and caption, view tags with their source titles, chapter strips.

**Links.** Cards link to the built product page (c6fbb) or to a generic product page rendered from `products.json` + the home's content file. If generic pages are not built, the link is marked "↗ on bnbmehomes.com" with a toast (S10).

**Images.**
- **Which.** Copy only the used files from `source/assets/web/products/` to `preview/public/img/` (the `bnbme` watermark is the brand's own; keep it).
- **Sizes.** `srcset` 480 / 960 / 1280.
- **Hero.** The hero view (`…b999b-1`) is preloaded with `fetchpriority="high"`; the other window views load after LCP. Everything else is lazy with `preloadNear`.
- **Weight.** No video.

**Titles and meta (S8).**
| Page | Title | Meta and links |
|---|---|---|
| Home | "Holiday homes in Dubai, looked after by hoteliers · bnbme" | meta "73 holiday homes in Dubai, from Downtown to Palm Jumeirah, cleaned to a hotel standard. Best price booked direct, no platform fee."; og:image `…b999b-1`; canonical |
| Collection | "Holiday homes in Dubai · 73 homes · bnbme" | og:image = first card photo |
| Product | "Beachfront 1BR Apartment at Palm Jumeirah · bnbme" | full meta sentence from the page's first paragraph; og:image `…c6fbb-1`; canonical; VacationRental JSON-LD kept |

**Events (S9; the builder writes them into `design/MEASUREMENT.md`).**

| Page | Events |
|---|---|
| Home | `home_hero_search`, `home_hero_whatsapp`, `home_window_open` (caption), `home_chip_area` (value), `home_card_open` (handle), `home_door_open` (value), `home_rail_see_all` (value), `home_ask_whatsapp`, `home_pill_search`, `home_closing_search` |
| Collection | `collection_dates_open`, `collection_filter` (value), `collection_filter_open`, `collection_filter_apply`, `collection_clear`, `collection_sort` (value; sort chips in the sheet below 1024 px, the dropdown from 1024 px), `collection_map`, `collection_crumb` (from 1024 px), `collection_card_open` (handle), `collection_load_more`, `collection_ask_whatsapp` |
| Product | `pdp_dates_change`, `pdp_reserve`, `pdp_bar_reserve`, `drawer_reserve` (toast), `pdp_whatsapp`, `pdp_share`, `pdp_layout_open`, `pdp_reviews_all` |
| Every page | `consent_essential` / `consent_all` |

**Targets:**
- Design rubric ≥ 32/40; CRO checklist ≥ 17/20 with every ★ item met.
- Sell probe: no ✗ on any page (`node engine/tools/sell-probe.js bnbme`), and the product manager's acceptance of every page.
- Motion parity PASS on all three pages (`node engine/tools/motion-parity.js bnbme`).
- Mobile Lighthouse: performance ≥ 85 (the live site scores 96–98, so aim to match), accessibility ≥ 95; LCP ≤ 2.5 s; CLS ≤ 0.1.
- No horizontal overflow at 390 px; tap targets ≥ 44 px; text ≥ 14 px.
- Works in Safari, Chrome and Firefox.
