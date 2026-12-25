# Sell plan: MidNight Angels by PC

> Rendered from `design/SELL-PLAN.json` by `pm-check.js`. Edit the JSON, not this file. Status: **draft** · check: **PASS**

| | |
|---|---|
| Category | apparel-fashion · Sleepwear and loungewear (women and kids), playbook §3.5 (`library/pm/categories/apparel-fashion.md`) |
| Store type | wide-catalogue · confidence medium |
| Who lands | Women 18 to 35 buying printed cotton PJs for themselves (77 women's sets, ₹1,450 to ₹3,500) and matching sets for a child or partner (Family Matching 18, Couple 17, Kids 49); 251 products in all, 245 in stock (clients/midnightangelsbypc/source/products.json, collections.json; playbook apparel-fashion §1) |
| From | Instagram and Meta on a phone, plus brand search after Shark Tank India Season 2 (pages__about-us.md; Instagram @midnightangelsbypc in the footer). No ad library data in source/: the ad mix is assumed |
| Lands on | Today a paid click most likely lands on a product or a collection; home takes brand search, the Instagram bio and Shark Tank viewers. It should be: one-print ad → that product page; a range or occasion ad (Christmas, velvet, matching family) → that collection; brand or founder story → home (playbook §3.4) |
| Decision | fit-anxious · awareness: solution |
| Job | Comfy cotton PJs I can sleep in and still be seen in ("from Sleep to Slay"), in a fun print, in my size; often the same print for my kid or partner, or as a gift (pages__about-us.md, products.json descriptions) |
| Must believe | It fits me: sizes S to 3XL (some sets to 6XL), a size chart in body inches, "MODEL IS WEARING SIZE SMALL" (products.json, pages__faqs.md) · It looks like the photo: on-model daylight photos, review counts where the store shows them (collections__all-sleepwear-women.md) · A wrong size is not lost money: 15-day returns as store credit, size-only exchange (policies__refund-policy.md) · It arrives and I can pay my way: free shipping on prepaid orders, standard 5-7 working days, COD ₹150 extra per order (policies__shipping-policy.md, pages__faqs.md) |
| The one action | Home: reach a product card and add it with the "+" (size sheet, then bag). Collection: open or quick-add a card. Product: Add to bag · ₹1,799 |

## What stops the sale today

| # | Problem | Measured | What the shopper does | Fix | Score /17 | Verdict |
|---|---|---|---|---|---|---|
| D1 | Home: after the hero a visitor meets trust labels, six category tiles and a chapter title before the first product card | First product with a price 2.3 screens down (limit 1.7); 2 products in the first 3 screens (need 8); 4th product 3.6 screens down (limit 3). Live site: 0.7 / 26 / 0.7 | A brand-search or Shark Tank visitor flicks twice before a second product appears; the live home shows 26 in the same space, so the new home is behind live on 3 gates | NEW 8-card Best sellers swipe rail directly under the hero (the store's own Best Seller Nightwears collection); hero bottom at most 760 px so the rail's heading shows in screen 1 | 13 | do now |
| D4 | Home: 2.5 screens in a row with nothing to buy (offers, founders, FAQ, email capture, closing), outside the hero | Longest stretch with nothing to buy 2.5 screens, screens 6 to 8.5 (limit 1 for a wide catalogue); the phone bar says "Shop women's PJs · 77", which is navigation and does not count | A visitor who reads to the end meets no price and no add button for 2.5 screens; only a minority of phone visitors scroll this far | Owner said these sections are fine: question to the senior (A: keep them and record a brand exception; B: the phone bar carries the hero set's Add to bag up to the footer). Scored here as option B | 13 | do now |
| D2 | The hero's price chip is a real quick add, but its label ("Pretty Gangsta · ₹1,799 · Add +") never says bag, and the probe finds no buy button in screen 1 | First screen: buy = none; first buy button 2.5 screens down; the chip is the only product in screen 1 and is not counted as one | The one product in screen 1 reads as a caption; a visitor scrolls looking for a button that is already there | The chip's visible words say Add to bag, the set name is never cut, same pattern for all three sets | 9 | next round |
| D3 | Desktop: the hero holds the page for 120 vh of scroll before anything below it moves, so the new rail would wait 1.2 screens behind it | ScrollTrigger pin: true, end +=120% at 768 px and wider (home-getup/section.js line 155); 0 px pinned on phones (sell-probe) | A desktop visitor's first scrolls only play the animation; the products wait behind it (NN/g S14: scroll-jacking costs more than it gives) | Unpin: on desktop the payoff plays once by itself after the opening (as on phones), plays on tap, and follows scroll only while the stage crosses the screen | 7 | park |

## Products the site leads with

| Product | Why |
|---|---|
| pretty-gangsta-tshirt-pjs-by-pc | The owner's hero set (DESIGN-DIRECTION owner decision 2): ₹1,799, S to 3XL all in stock, 12 photos including the flat-lay and worn pair the Get-Up runs on, a kids twin at ₹1,299 to ₹1,499, one verbatim review |
| sardines-tshirt-pjs-by-pc | Most reviewed set in the women's collection (7 reviews, collections__all-sleepwear-women.md), ₹1,799, all sizes in stock, hero dot set 3 |
| be-hot-tshirt-pjs-by-pc | Hero dot set 2: 3 reviews, ₹1,799, all sizes in stock, flat-lay and worn pair |
| butterfly-nightwear | Leads the NEW Best sellers rail: in the store's own collection Best Seller Nightwears (Women) (best-sellers-women-nightwear, 10 products, all in stock), ₹1,800, 8 of 9 sizes in stock, 9 photos, on-model daylight first |
| mehroon-frill-velvet-nightwear | Best Seller Nightwears (Women), ₹2,800, S to 6XL in stock, the brightest daylight photo of the velvet sets; velvet is the winter line in late November |

## Home: Show a stranger what MidNight Angels sells and put 8 buyable sets within one flick of the hero, without the hero holding the scroll

**First phone screen:** "We make sleep, lounge & travel wear for her, and matching sets for the family." · shows hero product worn (Get-Up stage, Pretty Gangsta), price ₹1,799 on the chip, labelled Add to bag, cta Shop women's PJs · 77 and the secondary link, proof line, top edge of the Best sellers rail (its heading) · button "Shop women's PJs · 77" · proof: As Seen On SHARK TANK INDIA · EST. 2017 · MADE IN INDIA (clients/midnightangelsbypc/source/content/pages__about-us.md)

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | header (shell) | navigate | – | 0.1 | none | KEEP · announcement bar and header as built `S1 S2 S4` | Unchanged: announcement 0-32 px, header 32-88 px at 390 × 844 |
| 0.1 | home-getup | sell | ● yes | 0.8 | signature | RESIZE + UNPIN + RELABEL · The Get-Up stays the page's one signature moment. Phone: hero bottom moves from about 790 px to at most 760 px (bottom padding one spacing step down, tighter CTA-to-link gap; stage 344 px to no less than 320 px only if still over). H1, proof line, CTA "Shop women's PJs · 77" and the secondary link "Matching sets for kids & couples →" stay. The price chip's visible words say Add to bag for all three sets. Desktop: the 120 vh pin is removed; the payoff plays once by itself after the opening, plays on tap both ways, and follows scroll only while the stage crosses the screen `H1 H6 S9` | At 390 × 844: hero bottom ≤ 760 px; H1 top ≤ 470 px and readable ≤ 1.5 s (today 0.6 s); CTA and secondary link fully inside 844 px; sell-probe reads the chip as the first-screen buy (buy not null, top ≤ 450 px, not covered); 0 px held scroll at 390 and at 1440 px; the payoff frame (worn photo fills the stage, SLAY, Slay mode) plays once by itself on both widths; motion-parity home PASS; nothing in the hero is [data-reveal] or starts at opacity 0 |
| 0.9 | NEW: home-bestsellers (Best sellers rail) | sell | ● yes | 0.6 | none | NEW, built from the brand's own rail and card (lib/home-rail.js railHtml, lib/card.js storeCard with reveal off). H2 "Best sellers" and a link "All 10 →" to best-sellers-women-nightwear (honest unbuilt link). Exactly 8 cards in this order: butterfly-nightwear, black-velvet-butterfly-nightwear, navy-blue-butterfly-velvet-nightwear-women, teal-velvet-pyjama-set, black-frill-velvet-nightwear, mehroon-lace-velvet-nightwear, mehroon-frill-velvet-nightwear, butterfly-satin-nightwear (its only photo is a flat-lay, so it goes last); end tile "All 10 best sellers". Classic Satin and Blue Frill Velvet, the other two of the 10, already sit in the SLEEP rail `H4 S9` | Section top ≤ 760 px with its H2 inside the first 844 px; first two card photos start ≤ 810 px; 8 product cards plus the end tile, each card with price and the 44 px "+" quick add; no card carries data-reveal, so all 8 count: sell-probe first product ≤ 1.7 (expected about 1.2), products in the first 3 screens ≥ 8, 4th product ≤ 3.0; pictures painted when the card enters the screen (0 blank at 1.5 s, late share ≤ 0.25); assertUniquePhotos passes; section height ≤ 550 px |
| 1.5 | home-trust | reassure | – | 0.2 | none | KEEP · four woven labels as built; now sits under the rail, the playbook's order (§3.1 row 5 after bestsellers) `H2` | No change in sections/home-trust/ (git diff empty); starts directly under the rail |
| 1.7 | home-portals | choose | – | 0.6 | none | KEEP · "Which one is mine?" six tiles with counts (For Her 77, T-shirt PJs 16, Family Matching 18, Couple 17, Kids 49, For Him 12) `H3` | No change in sections/home-portals/; the run trust + tiles with nothing to buy stays ≤ 1 screen in sell-probe |
| 2.3 | home-sleep | sell | ● yes | 1 | reveal | KEEP · Chapter 01 SLEEP: kinetic word, About-page line, rail of 7 at-home sets with quick add `H4` | No change in sections/home-sleep/; its first priced card is on screen by 3.3 screens |
| 3.3 | home-slay | sell | ● yes | 1.3 | reveal | KEEP · Chapter 02 SLAY: shop-the-look photo with one hotspot, rail of the 16 T-shirt PJs at ₹1,799 `H4` | No change in sections/home-slay/ |
| 4.6 | home-studio | explain | – | 0.8 | reveal | KEEP · What makes it different: tee close-up with four verbatim tags, T-shirt PJs in S to 3XL `H5` | No change in sections/home-studio/; the gap it makes between the SLAY and MATCH prices stays ≤ 1 screen in sell-probe |
| 5.3 | home-match | sell | ● yes | 1.1 | reveal | KEEP · Chapter 03 MATCH: Just me / + Mini pairs with real twin prices `H4 H7` | No change in sections/home-match/ |
| 6.4 | home-offers | explain | ◐ buy bar | 0.5 | none | KEEP · Offers & extras: FLAT150 with its small print, bulk orders on WhatsApp, personalisation `H7` | No change in sections/home-offers/ (start of the D4 stretch: senior question) |
| 6.9 | home-founders | story | ◐ buy bar | 1 | reveal | KEEP · 1500/- founders band: Shark Tank line, the sisters, Roshini's verbatim review, Meet the founders `H6 H8` | No change in sections/home-founders/ (inside the D4 stretch: senior question) |
| 7.9 | home-faq | reassure | ◐ buy bar | 0.5 | none | KEEP · five buying questions verbatim from the FAQ and refund policy `H9` | No change in sections/home-faq/ (inside the D4 stretch: senior question) |
| 8.4 | home-capture | capture | ◐ buy bar | 0.5 | none | KEEP · Get Exclusive Offers & Discounts, one email field, consent placeholder `H10` | No change in sections/home-capture/ (inside the D4 stretch: senior question) |
| 8.9 | home-closing | navigate | ◐ buy bar | 0.6 | none | KEEP · Sleep in it. Slay in it.: Shop women's PJs · 77 and Shop T-shirt PJs · ₹1,799, proof and policy line `H11` | No change in sections/home-closing/; the page still ends on the primary action |

Planned length: **9.4 screens** · first thing to buy at screen **0.1** · sticky buy bar "Pretty Gangsta · Add to bag · ₹1,799" from home-offers to end

## Collection: Let a shopper pick a line and a size from the 77 women's sets and add one from the card

**First phone screen:** "For Her: All Sleepwear" · shows H1, count and price range, Wardrobe Switch chips, Filter · Sort bar, trust line, first-card row with price and + · button "+ Add to bag: choose a size" · proof: Free shipping on prepaid orders · 15-day returns as store credit (clients/midnightangelsbypc/source/content/policies__refund-policy.md)

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | header (shell) | navigate | – | 0.1 | none | KEEP · announcement bar and header `S1 S2 S4` | Unchanged |
| 0.1 | col-head | navigate | – | 0.3 | none | KEEP · breadcrumb, kinetic H1 For Her: All Sleepwear, 77 sets · ₹1,450-₹3,500, fact line `C1` | No change in sections/col-head/ |
| 0.4 | col-shop · Wardrobe Switch, Filter · Sort, trust line | choose | – | 0.2 | signature | KEEP · line chips with counts, filter sheet, swipeable trust labels `C6 C2 C5` | No change in sections/col-shop/; first card still recognisable by 0.8 screen (sell-probe today 0.8) |
| 0.6 | col-shop · grid rows 1-3 | sell | ● yes | 1.3 | none | KEEP · 6 store cards, first two eager `C3 C4 S9` | Unchanged: 14 products in the first 3 screens (need 6), 0 pictures blank |
| 1.9 | col-shop · Make it a Match band | sell | ● yes | 0.9 | none | KEEP · Twin with your mini, both prices `C7` | Unchanged |
| 2.7 | col-shop · grid rows 4-5 and look tile 1 | sell | ● yes | 1.7 | reveal | KEEP · 4 cards and a daylight look with one hotspot `C3` | Unchanged |
| 4.4 | col-shop · grid rows 6-10 and look tile 2 | sell | ● yes | 2.9 | reveal | KEEP · 10 cards and a second look `C3` | Unchanged |
| 7.3 | col-shop · grid rows 11-12 and Show more | sell | ● yes | 0.9 | reveal | KEEP · 4 cards, Show 24 more `C3` | Unchanged |
| 8.2 | col-next | navigate | – | 0.6 | reveal | KEEP · Family Matching 18, Couple 17, Kids 49, back to top `C8` | No change in sections/col-next/ |
| 8.8 | col-recent | sell | ● yes | 0.1 | none | KEEP · recently viewed rail, hidden when empty `C9` | No change in sections/col-recent/ |

Planned length: **8.9 screens** · first thing to buy at screen **0.6**

## Product: Turn "I like this print" into Add to bag in the first screen, with the fit and returns answer beside the button

**First phone screen:** "Pretty Gangsta" · shows name, rating 5.0 · 1 review, price ₹1,799, size choice S-3XL, buy: Add to bag · ₹1,799 and Buy it now, policy line · button "Add to bag · ₹1,799" · proof: ★ 5.0 · 1 review (clients/midnightangelsbypc/source/content/products__pretty-gangsta-tshirt-pjs-by-pc.md)

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | pdp-main | sell | ● yes | 1.9 | signature | KEEP · breadcrumb, gallery, buy block, help line, Make it a Match `P1 P2 P3 P4 P5 P6 P7 P8 P9 P10 P12 P17 P19` | Unchanged: price at 406 px and Add to bag at 562 px, both inside 844 (sell-probe) |
| 1.9 | pdp-highlights | explain | – | 0.4 | none | KEEP · four woven highlights `P13` | Unchanged |
| 2.3 | pdp-details | explain | – | 1.4 | reveal | KEEP · open details and inline size chart `P14` | Unchanged |
| 3.7 | pdp-delivery | reassure | – | 0.7 | none | KEEP · delivery and returns verbatim `P11` | Unchanged |
| 4.4 | pdp-reviews | prove | – | 0.5 | reveal | KEEP · 5.0 · 1 review, Roshini verbatim `P15` | Unchanged |
| 4.9 | pdp-faq | reassure | – | 0.7 | none | KEEP · product FAQ verbatim `P16` | Unchanged |
| 5.5 | pdp-more | sell | ● yes | 1 | none | KEEP · More Slay sets: the other 15 T-shirt PJs with quick add `P17` | Unchanged |
| 6.5 | pdp-recent | sell | ● yes | 0.1 | none | KEEP · recently viewed, hidden when empty `P19` | Unchanged |

Planned length: **6.6 screens** · first thing to buy at screen **0**

## Where a paid click lands

| Ad | Lands on | Why |
|---|---|---|
| A Reel or ad showing one print (Pretty Gangsta, Sardines, BE HOT) | product | That set's product page: name, price, sizes and Add to bag inside 844 px already (playbook §3.4, PM-MINDSET §4c rule 1) |
| A range or occasion ad (Christmas PJs, velvet sets, matching family) | collection | The matching collection with the first card inside screen 1 (§4c rule 3); home would add a step |
| Brand, founders or Shark Tank story | home | Home after this pass: hero with a buyable chip, then 8 best sellers by about 1.2 screens (playbook §3.4 row 5) |

## Gate numbers for this brand

| Page | Gate | Category number | This brand | Why |
|---|---|---|---|---|
| home | firstProductMaxScreens | 1.7 | same |  |
| home | minCardsFirst3Screens | 8 | same |  |
| home | maxScreensToFourProducts | 3 | same |  |
| home | maxLeadInScreens | 1 | same |  |
| home | maxLengthScreens | 10 | same |  |
| home | maxNoSellStretchScreens | 1 | same |  |
| home | maxPinnedScreens | 0 | same |  |
| home | maxPinnedBeforeProductsScreens | 0 | same |  |
| home | headlineByMs | 1500 | same |  |
| home | maxNeverPainted | 0 | same |  |
| home | maxLateShare | 0.25 | same |  |
| collection | firstProductMaxScreens | 0.8 | same |  |
| collection | minCardsFirst3Screens | 6 | same |  |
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
| revamp-builder | Rebuild home rows home-getup and NEW home-bestsellers to this plan: resize and unpin the hero, relabel its chip, add the 8-card Best sellers rail directly under it, wire it in pages/home.js. Touch nothing else | clients/midnightangelsbypc/preview/src/sections/home-bestsellers/ (NEW), edits in preview/src/sections/home-getup/ and preview/src/pages/home.js, then a fresh clients/midnightangelsbypc/audit/sell-probe/home.json | sell-probe home, judged with the numbers sell-compare prints: first product ≤ 1.7 screens, ≥ 8 products in the first 3 screens, 4th product ≤ 3.0, 0 pinned, headline ≤ 1.5 s, 0 pictures never painted, late share ≤ 0.25; the only ✗ allowed is the D4 stretch line · At 390 × 844: hero bottom ≤ 760 px, rail H2 inside 844 px, first two card photos start ≤ 810 px, chip read as the first-screen buy (top ≤ 450 px) · 0 px held scroll at 1440 px; motion-parity home PASS; assertUniquePhotos passes; no console error · git diff --stat lists only sections/home-getup/*, sections/home-bestsellers/*, pages/home.js (and index.html only if the stage height changed) |
| revamp-critic | Score home against design/RUBRIC.md after the pass, with snap.js shots and motion-parity; judge that the Get-Up still lands its payoff without held scroll and that the rail sits inside the Sleep to Slay look | Critic report for home (score /40 and fixes) from clients/midnightangelsbypc/audit/preview-shots/home-*.png and audit/motion-parity/home.json | Home ≥ 32/40 (the accepted score) with no dimension below 3 · motion-parity home PASS; phone and desktop reach the same payoff frame (worn photo fills the stage, SLAY, Slay mode) · The rail uses lib/card.js store cards with no new card style; every fix names a rubric line |
| revamp-cro-reviewer | Re-score home on CRO-CHECKLIST with cro-probe and sell-probe; list every sell-probe ✗ line word for word | clients/midnightangelsbypc/audit/cro-probe/home.json and clients/midnightangelsbypc/audit/sell-probe/home.json with the /20 verdict | Home ≥ 17/20 with every ★ item met (was 20/20) · sell.failed holds at most the D4 stretch line · H1 still has one primary CTA with a count, one secondary link and the proof line; H4 rail has price and quick add on all 8 cards; H2 trust strip directly under the rail |
| revamp-fact-checker | Check every visible fact the pass adds: the 8 rail cards, the rail heading and its count, the three chip labels | pass/fail verdict with violations for the home hero and the Best sellers rail | Every rail name, price and review count matches products.json or collections__all-sleepwear-women.md; no struck compare-at where it is lower than the price (navy, teal and black butterfly velvet) · "Best sellers" appears only as the rail heading and traces to collections.json best-sellers-women-nightwear; "All 10" matches its products_count 10; no badge or rating on any card · Chip price ₹1,799 for Pretty Gangsta, BE HOT and Sardines (products.json) |

## Asked the senior

**Question:** Owner: 'fix hero mainly, else is fine'. The home run offers → founders → FAQ → capture → closing has 2.5 screens with nothing to buy (screens 6–8.5; wide-catalogue limit 1). A: keep it and set home.maxNoSellStretchScreens 2.5 with the owner's words as the reason. B: make the home phone bar a real buy bar.

**Answer:** B, narrower (revamp-growth-lead, 2026-11-26). home-bar keeps 'Shop women's PJs · 77' while the product rails are on screen; when home-offers comes into view it becomes the hero set's quick add 'Pretty Gangsta · Add to bag · ₹1,799' (size sheet, then bag) and stays up to the footer, over the closing band too. No section changes, no gate loosened. Reasons: 2.5 fails every limit in the library (gates 1.0, apparel §9 1.5, PM-MINDSET §4c rule 11); a sticky bar that opens the picker added 5.2 % phone orders where a bar that only scrolls did nothing (TRAFFIC §6, S39); the gap holds the FAQ on size and returns, read by the fit-anxious shoppers closest to buying. Would change if the brand's data shows < 10 % of home phone sessions reach home-offers and home-to-collection visits drop more than bar quick-adds rise. Risk: the bar must hide while an input has focus (home-capture) and must not cover the closing band's two buttons.

## Open questions for the owner

- Scope: the owner said "fix hero mainly, else is fine". Only home-getup and the NEW rail under it change; the collection and product pages pass every gate and are untouched.
- Senior question D4 (open): the 2.5-screen run with nothing to buy (offers → closing) is outside the hero, so the plan keeps it and pm-check fails on that one line until the senior answers. The hero pass does not depend on the answer.
- Best sellers rail: it uses the store's own collection Best Seller Nightwears (Women) (10 products, all satin and velvet, all in stock). 8 show; Classic Satin and Blue Frill Velvet already sit in the SLEEP rail. Is this still your best-seller list? Send a current one (for example T-shirt PJs) and the rail takes any 8 in-stock handles.
- Order differs from the playbook (tiles before bestsellers): with this hero, tiles first puts the first card near 1.9 screens (gate 1.7). Nykd does it this way (product carousel at 0.85, purpose tiles at 1.6, playbook §10). The trust strip moves under the rail, which is the playbook's own row order.
- Length: the rows add up to 9.4 screens; with the 0.95-screen footer (shell, left out of the rows as the probe leaves it out of the stretch) the page is about 10.4 against a guide of 10. The rail adds 0.6; nothing is cut to make room because the owner said the rest is fine.
- D3 (desktop unpin) scores 7 on the PXL (park) but is done in this pass: the builder is already in this section, the brief's rule 4 and PM-MINDSET §4c rule 21 forbid held scroll above the products, and with the rail under the hero a desktop pin would hold it back 1.2 screens. One-line revert if the owner wants the pin back. D2 (chip label, 9) is done for the same reason: 1 hour, same section.
- Engine notes (not for this brand): sell-probe misses a buy button whose label ends in "Add +" (its pattern looks for add at the start), and skips rail cards that [data-reveal] keeps at opacity 0 until swiped, so the SLEEP and SLAY rails count 2 products each. The saved home.json also carries gate firstProductMaxScreens 2 and length 12 (default layer) while sell-compare judges 1.7 and 10.
- Still open from earlier: review counts exist only for page 1 of the live collection; model height, payment marks, founder photo and consent wording are placeholders; the live home leads with Christmas PJs while this one keeps Pretty Gangsta (owner decision 2).

## Plan check

- ✓ **complete**: no TODO left
- ✓ **category**: playbook library/pm/categories/apparel-fashion.md
- ✓ **category**: storeType "wide-catalogue" (one of single-hero, small-range, mid-catalogue, wide-catalogue, landing)
- ✓ **shopper**: who, from, landsOn, job and nextAction answered
- ✓ **shopper**: decision "fit-anxious", awareness "solution"
- ✓ **shopper**: 4 beliefs (2 to 4)
- ✓ **diagnosis**: 4 of 4 problems carry a measured number, a source file that exists and the 11 PXL answers of PM-MINDSET §5 (need 3)
- ✓ **products**: 5 hero products named with a reason
- ✓ **home**: job and primary action stated
- ✓ **home**: first phone screen: headline and button wording written
- ✓ **home**: 14 sections (need at least 3)
- ✓ **home**: every section has a job, a size, a motion level and an acceptance check
- ✓ **home**: every fact-carrying section names a source file that exists
- ✓ **home**: at most one signature moment on the page
- ✓ **home**: sticky buy bar "Pretty Gangsta · Add to bag · ₹1,799" from home-offers to end
- ✓ **home**: the first section with a buyable product starts 0.1 screens down (limit 1.7)
- ✓ **home**: 0 screens of story, explanation or proof before a buyable product (limit 1)
- ✓ **home**: planned length 9.4 phone screens (guide 10; a guide, not a gate: say in openQuestions why the page needs more)
- ✓ **home**: longest stretch with nothing to buy: 0.8 screens from screen 1.5 (limit 1)
- ✓ **home**: 0 screens of pinned scroll before the first section a visitor can buy from (limit 0)
- ✓ **home**: 0 screens of pinned scroll planned (limit 0)
- ✓ **collection**: job and primary action stated
- ✓ **collection**: first phone screen: headline and button wording written
- ✓ **collection**: first phone screen shows the first product card
- ✓ **collection**: 10 sections (need at least 3)
- ✓ **collection**: every section has a job, a size, a motion level and an acceptance check
- ✓ **collection**: every fact-carrying section names a source file that exists
- ✓ **collection**: at most one signature moment on the page
- ✓ **collection**: the first section with a buyable product starts 0.6 screens down (limit 0.8)
- ✓ **collection**: 0 screens of story, explanation or proof before a buyable product (limit 0.5)
- ✓ **collection**: longest stretch with nothing to buy: 0.6 screens from screen 0 (limit 1)
- ✓ **collection**: 0 screens of pinned scroll planned (limit 0)
- ✓ **product**: job and primary action stated
- ✓ **product**: first phone screen: headline and button wording written
- ✓ **product**: first phone screen shows name, price and buy (has: name, rating 5.0 · 1 review, price ₹1,799, size choice s-3xl, buy: add to bag · ₹1,799 and buy it now, policy line)
- ✓ **product**: 8 sections (need at least 3)
- ✓ **product**: every section has a job, a size, a motion level and an acceptance check
- ✓ **product**: every fact-carrying section names a source file that exists
- ✓ **product**: at most one signature moment on the page
- ✓ **product**: the product page opens on the buy block
- ✓ **product**: 0 screens of pinned scroll planned (limit 0)
- ✓ **team**: 4 team members, each with a task, a deliverable and acceptance checks
