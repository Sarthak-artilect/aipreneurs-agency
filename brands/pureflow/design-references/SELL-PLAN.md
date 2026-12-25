# Sell plan: PureFlow

> Rendered from `design/SELL-PLAN.json` by `pm-check.js`. Edit the JSON, not this file. Status: **draft** · check: **PASS**

| | |
|---|---|
| Category | wellness-single-hero (`library/pm/categories/wellness-single-hero.md`) |
| Store type | single-hero · confidence medium |
| Who lands | An adult in India with a nightly or workout breathing problem (blocked nose, snoring, mouth open at night) or their partner, curious after a demo or Shark Tank India and sceptical; most products cost ₹699 to ₹749 for a 10-pack, the bundle ₹1,699 (clients/pureflow/source/products.json; playbook wellness-single-hero §1) |
| From | Assumed: Meta and Instagram (the live site loads Meta, Google and Clarity tags, audit/report/SUMMARY.md; instagram.com/pureflowtape in source/navigation.json) and Shark Tank India viewers searching the brand. No ad-library data in source/ |
| Lands on | Today the home page (a Sharks photo, no product or button in screen 1, home-live.json) or the Pro strips page (button 1.7 screens down, product-live.json). It should land on home for problem and Shark Tank ads (in this category home is the landing page) and on the advertised product page for product or creator ads (playbook §3.4) |
| Decision | considered · awareness: solution |
| Job | Breathe through my nose tonight or in my workout without a spray, and stop sleeping with my mouth open (the quiz's own answers, source/content/pages__fix-your-breathing-quiz.md; FAQ 'Who is PureFlow for?') |
| Must believe | It opens the nose: the brand's own 36-person test (+38.5 % peak nasal inspiratory flow) with its limits line (source/content/blogs__news__we-tested-our-nasal-strips-on-36-people-here-s-what-we-found.md) · It is safe on my skin and I can see who should not use it: 0 moderate or severe skin reactions in that test; the not-for lines verbatim (source/content/pages__faq.md) · A night costs little: ₹74.90 a strip in the 10-pack, ₹36.66 in the 90-pack (computed from source/products.json) · It arrives and a sealed pack can go back: processed in 1–2 business days, delivered in 2–10, returns within 5 days, sealed packs only (source/content/policies__shipping-policy.md, policies__refund-policy.md) |
| The one action | Add PureFlow Pro Nasal Strips to the bag (from ₹749), or the product a tile matches to my problem |

## What stops the sale today

| # | Problem | Measured | What the shopper does | Fix | Score /17 | Verdict |
|---|---|---|---|---|---|---|
| D1 | The home hero holds the scroll for a brand moment before the shopper has a choice | 1 screen of held scroll (hero is 200 svh with a sticky stage, hero-wide-open/section.js), 0.5 of it before a second product or a buy button (limit 0); filmstrip screen 2 shows only the FLOW payoff, nothing to buy; live site holds 0 | A full thumb swipe buys a brand moment instead of a product; a visitor who did not want the Pro strips meets no other product until 3.7 screens down | Unpin the hero on every width: keep the 1.2 s timed opening, let FLOW widen and the air lines draw over the hero's own exit with no hold; the docking chip becomes the sticky buy bar | 14 | do now |
| D2 | The home sticky bar is navigation, not a buy, and part of it leaves the preview | Bar reads 'Find yours ↗ (live site, not in this preview)' + 'Pro strips · from ₹749' (a link): 0 buy controls; two stretches of 2.5 screens with nothing to buy (8.5 to 11 and 12.5 to 15; limit 1) | From screen 2 to the end, a shopper who has decided must scroll back up to the hero or leave for the quiz on the live site | Home bar = the hero chip: 'Pro strips · Black · 10 strips' + one solid 'Add to bag · ₹749' with [data-add], on from the moment the hero button leaves the screen | 13 | do now |
| D5 | The page ends on a link, and the bar hides over it | Screens 12.5 to 15 hold nothing to buy (2.5 screens, limit 1): in-our-words, FAQ, capture and the closing, whose button 'Shop Pro Nasal Strips · from ₹749' is a link; the bar goes quiet over it (pages/home.js quiet: '.close__btn'), so the last screen has no buy control | The shopper convinced by the FAQ has to scroll back up or open the product page to buy | Closing button becomes 'Add to bag · ₹749' with the Pro Black 10-strip payload; story and capture move above the offers so the FAQ sits between two buy blocks | 12 | do now |
| D3 | Where home lists the range, the products are words, not pictures (the owner's complaint) | The first product list ('Which one is yours?', screens 2.4 to 3.3) shows 4 products as text with no picture (finder/section.js: 'words only', against DESIGN-DIRECTION §5 Home row 3 'Each shows the packshot'); pictured cards start at 3.4 screens; 1 product in the first 3 screens (live 6); second product 3.7 screens down (live 1.4) | The shopper reads product names instead of seeing products; on the live site the same visitor meets 6 pictured cards on screen 2 | Give the four finder tiles their packshot in a 2 × 2 grid (as the approved direction asks) and lay the range out as a 2 × 2 grid of the other four products right under it | 11 | next round |
| D4 | In the range rail, pictures wait for a slow reveal that only fires once a card is swiped in | range-rail cards carry data-reveal inside a horizontal snap rail: base.css:127 keeps each at opacity 0 until an IntersectionObserver sees it, which a card clipped to the right never triggers until swiped in; then a 900 ms fade (--t-slow) plus up to 450 ms stagger (TRAFFIC-AND-LANDING G6 asks ≤ 400 ms); images are loading=lazy and preloadNear looks 800 px vertically only. sell-probe judges only pictures that reach the screen vertically (11 of 11 on time), so it cannot see this | Swiping the range shows blank cards for about a second: 'the product pictures do not come' | No product rail on home; a product card's picture never waits for a reveal | 9 | next round |
| D6 | The home page is long | 17.3 phone screens (guide 10, live 9.6): the held hero screen (1.0), three chapter bands (3.9), offers (1.9), footer (1.9) | Phone visitors reach about 45 % of a page; what sits past screen 8 is seen by few | This pass removes the held screen and fits 'Measured, not promised' into one screen (about 15.8 with the footer); folding the chapters is left for a later round because each chapter carries a buy card and is the critic's second wow | 8 | next round |

## Products the site leads with

| Product | Why |
|---|---|
| pureflow-nasal-strips | 5012 reviews (the most in the store), 20 photos including the clean Black pouch on cyan, in stock in both colours and all four packs; the home hero, the built product page and the Shark Tank badge all carry it; ₹749 for 10 (MRP ₹999), ₹36.66 a strip at 90 |
| pureflow-mouth-tape | 1204 reviews, in stock, ₹699 for 10 (MRP ₹999); the quiz's answer for 'Sleeping with my mouth open' and half of The Holy Combo |
| pureflow-nasal-strips-classic | 4412 reviews (second most), in stock, ₹699 for 10: the cheaper strip for the shopper comparing prices |
| pureflow-junior-nasal-strips | 940 reviews, in stock, ₹749 for 10; the quiz's answer for the age question 'Below 12' |
| diwali-sleep-bundle | Shark Sleep Bundle, ₹1,699 against a compare-at of ₹3,499, in stock, four items; the quiz's answer for 'Both nasal airflow and mouth breathing'. No review count on the live page |

## Home: A cold visitor sees what PureFlow sells, at what price, then meets the four core products with pictures by their own problem, and can add one without scrolling back

**First phone screen:** "Breathe better. Live better." · shows product (Black Pro pouch), price (from ₹749), cta, proof (As Seen on Shark Tank India · Season 5 · 5012 reviews), policy readouts (processed 1–2 days · delivered 2–10 days · returns 5 days, sealed · UPI · VISA · MasterCard) · button "Shop Pro Nasal Strips · from ₹749" · proof: As Seen on Shark Tank India · Season 5 (source/content/home.md) and 5012 reviews (source/content/products__pureflow-nasal-strips.md)

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | hero-wide-open | sell | ● yes | 1 | signature | [unpin] Frame 0 as approved: eyebrow, H1, sub, the Black Pro pouch in the cyan channel, proof line, CTA 'Shop Pro Nasal Strips · from ₹749', finder link, the four policy readouts. The section shrinks from 200 svh (phone) and 240 vh (desktop) to its frame-0 height. The 1.2 s timed opening stays. FLOW widens (wdth 62 → 125) and air lines 2–6 draw over the hero's own exit (start 'top top' → end 'bottom top'), no sticky stage. Walls, text and CTA never move. The docking chip is cut: its label and payload become the sticky buy bar `H1 H2 S7 S8` | Hero ≤ 844 px tall at 390 × 844 (today 1,688); sell-probe 0 screens held before products and 0 in all (today 0.5 and 1); first product ≤ 1.2 screens (today 0.2); headline and button readable ≤ 1.5 s (today 0.4); price top ≤ 600 px (today 548); motion-parity home PASS |
| 1 | finder | choose | ● yes | 1.1 | reveal | [keep place, add pictures] 'Which one is yours?': the four quiz answers verbatim, each tile now with its packshot (the store card's image on its own surface), product name link, price (strike only where compare-at is higher), review count and the ringed '+' (pack sheet; direct add for the bundle). 2 × 2 on phones, 4 across from 768 px, as DESIGN-DIRECTION §5 Home row 3 asks. 'Take the 5-question quiz' stays `H3` | 4 tiles, each with a packshot ≥ 150 px wide, price and '+'; first tile row top ≤ 1,055 px (1.25 screens); 0 product pictures blank at 1.5 s and 0 late (sell-probe); answers, names and prices match the quiz page and products.json word for word |
| 2.1 | range-rail | sell | ● yes | 1.2 | reveal | [resize: rail → grid, new list] 'The range': the four products the finder does not show, by review count: PUREFLOW NASAL STRIPS (4412), DEEP SLEEP PILLOW (1187), DEEP SLEEP MASK (490), PURPLE GRID PILLOW (248), on the collection's store card (packshot, name, variant line, price, per-strip where packs differ, reviews, chip, '+'). 2 × 2 on phones, 4 across from 768 px; no horizontal scroll, no rail arrows. 'Shop all 9 →' stays. The sold-out body lotion stays on the collection only `H4` | 4 cards in 2 rows, first row top ≤ 2,025 px (2.4 screens); no product card inside a horizontal scroller anywhere on home; ≥ 6 different products in the first 3 screens (sell-probe; live 6, today 1); 0 pictures blank, 0 late |
| 3.3 | trust-strip | reassure | – | 0.3 | none | [move: from under the hero to under the range] The three extra verified facts as built: 'Shipping calculated at checkout' · WhatsApp +91-7009562473, chat only · 'Subscribe and Save Extra 15% · cancel up to 4 working days before the renewal date'. The hero keeps its four policy readouts (H2) `S5` | Directly after the range grid; text unchanged word for word; the WhatsApp link keeps data-track home_trust_whatsapp |
| 3.6 | chapter-perform | explain | ● yes | 1.3 | reveal | [keep] PERFORM band (§4.2, scrubbed, never pinned) onto the athlete photo, the FAQ workout line verbatim, the Pro mini card with '+' `H5` | Unchanged apart from its position (starts about 3.55 screens down, today 4.2); 0 px held; its mini card picture painted on time |
| 4.8 | chapter-breathe | explain | ● yes | 1.1 | reveal | [keep] BREATHE band with the Junior pack, 'PureFlow Nasal Strips offer optimal breathing day or night', mini cards for the classic and Junior strips `H5` | Unchanged; 0 px held; both mini cards keep picture, price and '+' |
| 5.9 | chapter-recover | explain | ● yes | 1.6 | reveal | [keep] RECOVER band onto the sleeper photo, the mouth-tape line and its safety line 'Do not use it if you are below 10 years of age' verbatim, mini cards for Mouth Tape, Deep Sleep Mask and Deep Sleep Pillow `H5` | Unchanged; the safety line present word for word; 0 px held |
| 7.5 | measured | prove | – | 1 | reveal | [resize 1.23 → 1.0] 'Measured, not promised': the five readouts (+28.4 % from 0.64 to 0.82 cm², −27.8 %, +38.5 %, 97.2 % after 8 hours, 0 moderate or severe skin reactions), the limits line verbatim in the same card, 'See how we measured it' and the article link. Readouts two per row, as on the product page's narrowest point, so the card fits one screen `H5 H6` | ≤ 844 px tall at 390 (today 1,038); all five readouts and the limits line present and verbatim; countUp unchanged (percentages from 0, cm² from 0.64) |
| 8.5 | proof | prove | ● yes | 1 | reveal | [add a mini buy row] Shark Tank stamp, review counts per product, four expert quotes verbatim (the quote snap rail stays). NEW under the review counts: the Pro strips mini card (the chapters' miniCard: packshot, name, from ₹749 with ₹999 struck, 5012 reviews, '+'), the playbook's reviews wall + mini buy box (§3.1 row 9) `H6` | One Pro mini card with picture, price and '+' inside the section; its '+' opens the pack sheet; data-track home_proof_add; counts and quotes unchanged word for word; section ≤ 802 px (0.95 screen) |
| 9.5 | in-our-words | story | – | 0.5 | reveal | [move: up, directly after proof] The test article's sentence verbatim and the founders placeholder line `H8` | Sits between proof and capture; unchanged; ≤ 422 px |
| 10 | capture | capture | – | 0.3 | none | [move: up, directly before offers] 'Subscribe to PureFlow News': one field, the consent placeholder, toast on submit `H10` | Sits between in-our-words and offers; unchanged; in-our-words + capture ≤ 675 px together |
| 10.3 | offers | sell | ● yes | 1.9 | reveal | [keep] Subscribe and Save Extra 15% with its terms, The Holy Combo ₹1,448 (computed, no saving claimed), Shark Sleep Bundle ₹1,699 (compare-at ₹3,499) with its contents verbatim, each with its button `H7` | Unchanged; the sticky bar stays quiet while an offer's solid button is on screen, so one phone screen never shows two solid buttons |
| 12.2 | faq | reassure | – | 1 | none | [keep] The FAQ as built: questions and answers verbatim from the FAQ page, then delivery and returns, then the WhatsApp help line `H9` | Unchanged; ≤ 844 px with every answer closed (today 844); the sticky buy bar is on while it is on screen |
| 13.2 | closing | sell | ● yes | 0.8 | reveal | [make the button a real add] The 'Every breath counts' passage band, the proof '5012 reviews · As Seen on Shark Tank India' and the policy line stay. The solid button becomes 'Add to bag · ₹749' with the Pro, Black, 10-strip payload (the same as the sticky bar), data-track home_closing_add; under it the text link 'Shop Pro Nasal Strips →' to the product page `H11` | The button carries [data-add] and reads 'Add to bag · ₹749'; sell-probe counts it as a buy button; longest stretch with nothing to buy on home ≤ 1 screen (today 2.5, twice) |

Planned length: **13.9 screens** · first thing to buy at screen **0**

## Collection: Let a shopper who wants more than the Pro strips see all 9 products with pictures and prices and add one without a wrong tap. Unchanged in this pass: every gate passes

**First phone screen:** "Breathe · Sleep · Recover" · shows count (9 products), chips, first-card (Pro strips, ₹749, ₹36.66 per strip at 90, 5012 reviews, +), second card (Mouth Tape), trust line · button "+ Add" · proof: 5012 reviews on the first card (source/content/products__pureflow-nasal-strips.md)

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | header (shell) | navigate | – | 0.1 | none | [keep] Announcement bar and header `S1 S2 S4` | Unchanged |
| 0.1 | collection-head | navigate | – | 0.2 | reveal | [keep] Breadcrumb, H1 'Breathe · Sleep · Recover', count, the ESSENTIALS channel (§4.2 small) `C1 S8` | Unchanged; H1 and count in live text |
| 0.3 | collection-grid (chips, row 1, trust line) | sell | ● yes | 0.7 | reveal | [keep] Chips with counts and sort, card row 1 (Pro strips, Mouth Tape), the trust line under row 1 `C2 C3 C4 C5` | First product 0.6 screens down (limit 0.8) as measured today |
| 1 | collection-grid (Perform feature tile) | sell | ● yes | 0.6 | reveal | [keep] The Perform tile: athlete photo, the Pro price and '+' `C3` | Unchanged |
| 1.6 | collection-grid (row 2) | sell | ● yes | 0.6 | reveal | [keep] Card row 2 `C3` | Unchanged |
| 2.1 | line-up | choose | ● yes | 1.2 | signature | [keep] The line-up (§4.5): Pro, classic and Junior side by side, spec cards each with '+' `C6` | Unchanged; plays in view, never pinned |
| 3.3 | collection-grid (rows 3–5, description) | sell | ● yes | 1.6 | reveal | [keep] The remaining cards and the collection description `C3` | Unchanged; all 9 products reachable |
| 4.9 | bundles | sell | ● yes | 1.4 | reveal | [keep] The Holy Combo and Shark Sleep Bundle `C7` | Unchanged |
| 6.3 | next-step | navigate | – | 0.7 | reveal | [keep] 'Not sure which one? Find yours' band and links `C8` | Unchanged |
| 6.9 | recently-viewed | sell | ● yes | 0.5 | none | [keep] Session rail; hidden on a first visit (0 px when empty) `C9` | Unchanged; cards render with reveal off |

Planned length: **7.4 screens** · first thing to buy at screen **0.3**

## Product: Turn a Pro strips click into Add to bag on the first screen. Unchanged in this pass: every gate passes and it is ahead of the live page

**First phone screen:** "PUREFLOW PRO NASAL STRIPS" · shows name, 5012 reviews, price ₹749 with ₹999 struck and ₹74.90 per strip, choice (colour, 4 pack tiles with per-strip price, one-time or subscribe), buy (Add to bag · ₹749 at 733 px), policy line · button "Add to bag · ₹749" · proof: 5012 reviews; 'Processed in 1–2 business days · Returns within 5 days, sealed packs only' under the button

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | pdp-main | sell | ● yes | 1.6 | none | [keep] Breadcrumb, gallery, title, reviews count, price and per strip, colour, pack tiles, purchase type, quantity, Add to bag, policy line; below: Buy now, pincode, WhatsApp, share. The sticky bar follows the picker `P1 P2 P3 P5 P6 P7 P8 P9 P10 P11 P12 P18 P19` | Price at 492 px and Add to bag at 733 px, uncovered (today); sticky bar 'Add to bag · ₹749' |
| 1.6 | pdp-highlights | explain | – | 0.7 | reveal | [keep] Five highlight chips verbatim `P13` | Unchanged |
| 2.3 | pdp-wear | explain | – | 0.4 | none | [keep] When to wear: while sleeping, during exercise | Unchanged |
| 2.7 | narrowest-point | prove | – | 1.8 | signature | [keep] The narrowest point (§4.4): 0.64 → 0.82 cm², 36 dots, readouts, limits line; no pin on phones (0.8 screen sticky on desktop only, below the buy block) | Unchanged; 0 px held at 390 |
| 4.5 | pdp-layers | explain | – | 1.6 | reveal | [keep] Layer by layer and how to use in 3 steps | Unchanged |
| 6.1 | pdp-for-whom | reassure | – | 1.6 | none | [keep] Who it is for, who should not use it, verbatim | Unchanged; not-for lines verbatim |
| 7.7 | pdp-details | explain | – | 0.9 | none | [keep] Details accordions verbatim `P14` | Unchanged |
| 8.5 | pdp-reviews | prove | – | 0.9 | none | [keep] 5012 reviews summary and the reviews-app slot `P4 P15` | Unchanged; no stars until the client confirms the average |
| 9.4 | pdp-faq | reassure | – | 1.1 | none | [keep] Nasal strip FAQ verbatim `P16` | Unchanged |
| 10.4 | pdp-pair | sell | ● yes | 1.5 | reveal | [keep] The Holy Combo with Mouth Tape, unticked, quick add `P17` | Unchanged |
| 11.9 | recently-viewed | sell | ● yes | 0.5 | none | [keep] Session rail, hidden when empty `P19` | Unchanged |

Planned length: **12.4 screens** · first thing to buy at screen **0**

## Where a paid click lands

| Ad | Lands on | Why |
|---|---|---|
| A demo or creator clip of the Pro strips on a nose | product | The clip did the explaining; the built Pro page has name, price, packs and Add to bag inside 844 px (product.json: button at 733 px) |
| A problem ad (snoring, blocked nose, mouth open at night) or a Shark Tank India ad | home | In this category home is the landing page: the hero names the product with 'from ₹749', and screen 2 routes by the quiz's own problem words to pictured products (playbook §3.4) |
| Mouth tape | product | The mouth-tape product page (live; not built in this preview), so the click meets its own product and price |
| An offer (the SHARK5 code, a bundle) | product | The offer pack preselected on its product page. The SHARK5 value and end date are not in source/ (client question 14), so no code appears in the preview |

## Gate numbers for this brand

| Page | Gate | Category number | This brand | Why |
|---|---|---|---|---|
| home | firstProductMaxScreens | 1.2 | same |  |
| home | minCardsFirst3Screens | 1 | **6** | Tighter, set from the owner's comparison: the live home shows 6 different products in its first 3 screens and holds no scroll (sell-compare 2026-11-26, home-live.json). The category numbers (1 product, 1 screen held) would let the rebuild stay behind the live site on exactly what the owner named. |
| home | maxScreensToFourProducts |  | same |  |
| home | maxLeadInScreens | 1 | same |  |
| home | maxLengthScreens | 10 | same |  |
| home | maxNoSellStretchScreens | 1 | same |  |
| home | maxPinnedScreens | 1 | **0** | Tighter, set from the owner's comparison: the live home shows 6 different products in its first 3 screens and holds no scroll (sell-compare 2026-11-26, home-live.json). The category numbers (1 product, 1 screen held) would let the rebuild stay behind the live site on exactly what the owner named. |
| home | maxPinnedBeforeProductsScreens | 0 | same |  |
| home | headlineByMs | 1500 | same |  |
| home | maxNeverPainted | 0 | same |  |
| home | maxLateShare | 0.25 | same |  |
| collection | firstProductMaxScreens | 0.8 | same |  |
| collection | minCardsFirst3Screens | 2 | same |  |
| collection | maxLeadInScreens | 0.5 | same |  |
| collection | maxNoSellStretchScreens | 1 | same |  |
| collection | maxPinnedScreens | 0 | same |  |
| collection | headlineByMs | 1500 | same |  |
| collection | maxNeverPainted | 0 | same |  |
| collection | maxLateShare | 0.25 | same |  |
| product | buyInFirstScreen | true | same |  |
| product | priceInFirstScreen | true | same |  |
| product | maxPinnedScreens | 0 | same |  |
| product | headlineByMs | 1500 | same |  |
| product | maxNeverPainted | 0 | same |  |

## Team

| Role | Task | Delivers | Accepted when |
|---|---|---|---|
| revamp-builder | Rebuild the home page to this plan's home rows: hero unpinned, finder tiles with packshots, range as a 2 × 2 grid of the other four products, trust strip under the range, 'Measured, not promised' in one screen, a Pro mini card in proof, in-our-words and capture above offers, closing button and sticky bar as real adds. Collection and product pages are not touched | clients/pureflow/preview/src/pages/home.js (and the home sections it names), measured in clients/pureflow/audit/sell-probe/home.json | node engine/tools/sell-probe.js pureflow home passes every line with this plan's gates: first product ≤ 1.2 screens, ≥ 6 products in the first 3 screens, longest stretch with nothing to buy ≤ 1 screen, 0 screens held before products and in all, 0 pictures blank at 1.5 s, late share ≤ 0.25, headline ≤ 1.5 s · The sticky bar reads 'Add to bag · ₹749', carries [data-add] (sell-probe stickyBuyBar true) and appears once the hero button has left the screen · node engine/tools/sell-compare.js pureflow shows no 'behind live' line on home other than page length · node engine/tools/motion-parity.js pureflow home passes; git diff shows no change in pages/collection.js, pages/product.js or any collection or product section |
| revamp-critic | Score the rebuilt home against design/RUBRIC.md and DESIGN-DIRECTION.md §1–4: the concept, palette, type and signature moments survive the re-order and the unpin. Judge the look only; the order and sizes are fixed by this plan | Critic score for home (loop schema) with clients/pureflow/audit/preview-shots/home-mobile.png and clients/pureflow/audit/motion-parity/home.jpg | Total ≥ 33/40, the approved home score (bar 32), no dimension below 4 · The 1.2 s opening (§4.1), the chapter bands (§4.2) and the flow line (§4.3) still play on a phone; mobileParity pass · No fix asks to move products down, lengthen a hold or add a section the plan does not hold |
| revamp-cro-reviewer | Run the 20-point checklist, cro-probe and sell-probe on the rebuilt home | CRO score for home (loop schema) with clients/pureflow/audit/cro-probe/home.json and clients/pureflow/audit/sell-probe/home.json | Score ≥ 17/20 with every ★ item met (approved home 20/20) · sell.pass true with this plan's gates; no ✗ line · S7 sticky bar is a real add (Add to bag · ₹749) and is hidden over the footer and while a dialog is open |
| revamp-fact-checker | Check every fact the rebuild moved or added on home against source/ | Fact verdict for home (loop schema) | Every price, struck price and review count on the finder tiles, the range cards, the proof mini card, the closing button and the sticky bar matches source/products.json and the product pages (₹749 = Black / 10 Strips) · The four quiz answers and the RECOVER safety line are verbatim · No banned claim from DESIGN-DIRECTION §6 appears (no '47 %', no hold-time number, no '#1' or 'only', no 'BEST SELLER', no '% OFF', no COD) |

## Asked the senior

**Question:** Home screen 2: A) the four core products as tiles with pictures, picked by problem (Pro strips, Mouth Tape, Shark Sleep Bundle, Junior), or B) the Pro strips alone with pack tiles and Add to bag on the home page. The playbook's lever #1 puts a Pro buy box alone in screen 2; the owner says the live site converts better, and it shows 6 pictured products in 3 screens with no buy box.

**Answer:** A (revamp-growth-lead, 2026-11-26). Four problem tiles with packshots in screen 2, Pro strips top-left; every tile with more than one pack shows its per-strip line (e.g. 'from ₹749 · ₹36.66 a strip at 90'); the Pro tile's '+' opens the pack sheet with a per-strip price on every pack; no inline buy box on home. Reasons: B stays behind live on the owner's own complaint (about 4 pictured products in 3 screens against live 6) and fails the plan's minCardsFirst3Screens 6; Pro strips hold 36 % of reviews, so PM-MINDSET §4c rule 10 (small range, whole range by screen 2, plus a chooser) applies, not rule 9; the hero, the sticky Add to bag bar and the product page already carry the Pro buy path. Would change to B if the brand's data shows most paid sessions land on home and Pro strips are well over half of orders, or the running ads are single-Pro offers sent to home. Risk: the pictures must paint in the first two screens with no reveal and no lazy-load; check by eye on a phone, since the probe passed while the owner saw blank cards.

## Open questions for the owner

- Store type: 9 products is 'small-range' by count (and today's PM-AUDIT.md header says small range); this plan follows the lead's single-hero call, because one product carries 5012 of the reviews and the hero, and the gate numbers are the same either way (the wellness-single-hero category layer overrides the store-type layer).
- Playbook against owner: the playbook puts an inline Pro buy box with pack tiles alone in home screen 2 (§3.1 row 4, §4); the owner says the live site converts better, and the live site shows 6 pictured products at screen 1.4 with no buy box. The plan follows the owner: pictured tiles in screen 2, pack choice one tap away (the Pro tile's '+' opens the pack sheet with per-strip prices) and on the product page. Asked the senior; default A.
- Page length: about 13.9 screens of sections plus a 1.9-screen footer, about 15.8 in all (guide 10, live 9.6, today 17.3). Over the guide because the three chapter bands (3.9 screens, each with a buy card, the critic's 'second wow') and the offers (1.9) stay; all sit after screen 3, where the first three screens have already shown 8 products. Folding the chapters is a later round (D6, PXL 8).
- Order: in-our-words and capture move above the offers so the FAQ sits between two buy blocks; the playbook puts bundles before the FAQ (row 10 before row 13), which this order keeps.
- Collection is behind live on two numbers that both pass the gates: 6 products in 3 screens (live 9) and a 0.5-screen stretch with nothing to buy (live 0). Reason: the line-up comparison (C6, playbook §3.2 row 3) after row 2. Left unchanged.
- Probe blind spot for the engine: sell-probe judges only product pictures that reach the screen vertically. A card clipped inside a horizontal rail and held at opacity 0 by a reveal is never judged, which is how the owner saw blank range pictures while the probe reported 11 of 11 on time. Note for LEARNINGS.md.
- No founder name or photo in source/ (client question 5): in-our-words keeps its placeholder line.
- No star average until the client confirms 4.8 and sends a review export (client question 4): review counts only.
- COD is stated on the Junior page only (client question 6): no COD line anywhere.
- The home buy bar and closing add the 10-pack (₹749, Black), the product page's default. The playbook's ladder would preselect the middle pack; the owner may prefer the 30-pack (₹1,399, ₹46.63 a strip) as the one-tap default.

## Plan check

- ✓ **complete**: no TODO left
- ✓ **category**: playbook library/pm/categories/wellness-single-hero.md
- ✓ **category**: storeType "single-hero" (one of single-hero, small-range, mid-catalogue, wide-catalogue, landing)
- ✓ **shopper**: who, from, landsOn, job and nextAction answered
- ✓ **shopper**: decision "considered", awareness "solution"
- ✓ **shopper**: 4 beliefs (2 to 4)
- ✓ **diagnosis**: 6 of 6 problems carry a measured number, a source file that exists and the 11 PXL answers of PM-MINDSET §5 (need 3)
- ✓ **products**: 5 hero products named with a reason
- ✓ **home**: job and primary action stated
- ✓ **home**: first phone screen: headline and button wording written
- ✓ **home**: 14 sections (need at least 3)
- ✓ **home**: every section has a job, a size, a motion level and an acceptance check
- ✓ **home**: every fact-carrying section names a source file that exists
- ✓ **home**: at most one signature moment on the page
- ✓ **home**: the first section with a buyable product starts 0 screens down (limit 1.2)
- ✓ **home**: 0 screens of story, explanation or proof before a buyable product (limit 1)
- ~ **home**: planned length 13.9 phone screens (guide 10; a guide, not a gate: say in openQuestions why the page needs more)
- ✓ **home**: longest stretch with nothing to buy: 1 screens from screen 7.5 (limit 1)
- ✓ **home**: 0 screens of pinned scroll before the first section a visitor can buy from (limit 0)
- ✓ **home**: 0 screens of pinned scroll planned (limit 0)
- ✓ **collection**: job and primary action stated
- ✓ **collection**: first phone screen: headline and button wording written
- ✓ **collection**: first phone screen shows the first product card
- ✓ **collection**: 10 sections (need at least 3)
- ✓ **collection**: every section has a job, a size, a motion level and an acceptance check
- ✓ **collection**: every fact-carrying section names a source file that exists
- ✓ **collection**: at most one signature moment on the page
- ✓ **collection**: the first section with a buyable product starts 0.3 screens down (limit 0.8)
- ✓ **collection**: 0 screens of story, explanation or proof before a buyable product (limit 0.5)
- ✓ **collection**: longest stretch with nothing to buy: 0.7 screens from screen 6.3 (limit 1)
- ✓ **collection**: 0 screens of pinned scroll planned (limit 0)
- ✓ **product**: job and primary action stated
- ✓ **product**: first phone screen: headline and button wording written
- ✓ **product**: first phone screen shows name, price and buy (has: name, 5012 reviews, price ₹749 with ₹999 struck and ₹74.90 per strip, choice (colour, 4 pack tiles with per-strip price, one-time or subscribe), buy (add to bag · ₹749 at 733 px), policy line)
- ✓ **product**: 11 sections (need at least 3)
- ✓ **product**: every section has a job, a size, a motion level and an acceptance check
- ✓ **product**: every fact-carrying section names a source file that exists
- ✓ **product**: at most one signature moment on the page
- ✓ **product**: the product page opens on the buy block
- ✓ **product**: 0 screens of pinned scroll planned (limit 0)
- ✓ **gates**: 2 gate overrides, each with a reason
- ✓ **team**: 4 team members, each with a task, a deliverable and acceptance checks
