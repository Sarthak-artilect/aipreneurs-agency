# Sell plan: Recode Studios

> Rendered from `design/SELL-PLAN.json` by `pm-check.js`. Edit the JSON, not this file. Status: **draft** · check: **PASS**

| | |
|---|---|
| Category | beauty-cosmetics · M · make-up (lips lead; 67 face and body care products sit beside it) (`library/pm/categories/beauty-cosmetics.md`) |
| Store type | wide-catalogue · confidence medium |
| Who lands | Women 18 to 34, new to the brand, on a phone, after a reel or Meta ad that showed one lipstick (owner, 2026-11-26; playbook beauty-cosmetics §1 M). 322 products from ₹69 to ₹5,355; lip products ₹149 to ₹999 (clients/recode/source/products.json) |
| From | Instagram reels and Meta ads that show one lipstick (owner's words, 2026-11-26). No ad library data, UTM or ad URL in source/ (clients/recode/source/crawl-summary.json gaps), so which lipstick the ads show is assumed: Velvet Vibes, the approved hero |
| Lands on | Today: home, by the owner's account, where the hero holds 3 screens of scroll (clients/recode/audit/sell-probe/home.json). Should: the advertised product page with the shade preselected through ?variant= (the product page already reads it on load: preview/src/sections/product-main/section.js); home only for brand, press or founder clicks |
| Decision | impulse · awareness: product |
| Job | Get the lip colour I just saw in the reel, at a small price, without searching for it (playbook §1 M: 'Is this the one I saw, in my shade, and what does it cost?') |
| Must believe | This is the shade I saw and it suits me: the swatch stroke and the shade name on screen (products.json photos, variant names) · The price is small and shipping is known before the bag: ₹299 for Velvet Vibes; free shipping on prepaid orders above ₹499, all orders above ₹1,000 (content/pages__shipping-policy.md) · It is the real brand: 6,422 reviews on the live Judge.me widget (content/home.md), 7 mall kiosks (content/pages__kiosk-locations.md) · It arrives and I can pay cash: COD on most pin codes, 3 to 20 days by ground courier (content/pages__shipping-policy.md) |
| The one action | Add a lip shade to the bag. Home: a priced product and an Add button in the first screen, a choice of 8 more by screen 3. Product: 'Add to bag · ₹299' |

## What stops the sale today

| # | Problem | Measured | What the shopper does | Fix | Score /17 | Verdict |
|---|---|---|---|---|---|---|
| D1 | Home holds the screen still for 3 screens (Sunday to Saturday) before the visitor meets a second product, so the page offers one lipstick for almost four screens | 3 screens of pinned scroll before the products (limit 0) and 3 in all (limit 0); 1 product in the first 3 screens (limit 8); 2nd product at 3.8 screens, 4th at 7.2 (limit 3); page 14.8 screens (guide 10). The hero section box is 4.0 screens tall at 390 px | The reel visitor thumbs through seven days of strokes with the same crayon and no second product; the owner reports they drop off before reaching an Add to cart | Unpin the Seven Swipes: the hero becomes its own finished frame in under one screen and the swipes play once on load (timed) and on a dot tap; the bestseller grid of 8 starts right under it | 14 | do now |
| D2 | No Add button on the home first screen: the hero's 'Add [day] · ₹299' only appears at the end of the held scroll | First screen buy button: none (firstScreen.buy null); first in-page Add at 3.8 screens ('Add Saturday · ₹299') | A visitor ready to buy the crayon she saw has to scroll almost four screens to add it, or tap through to the product page | The seven day dots and 'Add Sunday · ₹299' are visible and tappable from first paint, inside 844 px | 12 | do now |
| D3 | The home bestseller rail holds 6 cards and only 1 of them is a lip product, for a visitor who came for a lipstick; with 6 cards the page cannot reach 8 products by screen 3 | 6 cards in preview/src/sections/bestsellers/section.js, 1 lip product (Clay Matte x10); rail sits at 6.8 screens today; hero + 6 cards = 7 products, gate needs 8 in the first 3 screens | The visitor who does not want Velvet Vibes meets primer, spray, powder, eyeliner and concealer before a second lipstick | 8 in-stock cards in a 2-column grid, the 3 lip products first (Silky Matte x10 with 657 reviews, Clay Matte x10 with 368, Lip Liner Smacker), then the 5 existing face and eye cards | 12 | do now |
| D4 | Collection: after the last lipstick the visitor scrolls a 1.1-screen format table and a 1.4-screen policy block with nothing to buy; the live page does not have this gap | Longest stretch with nothing to buy 2.5 screens (screens 6.5 to 9; limit 1); live site 0.5. shade-help 1.09 screens and service-band 1.42 screens at 390 px, both after the grid | A visitor who reached the end of the shelf without choosing meets no product and no Add; the next tap is the footer or back | Move the format helper into the shelf after row 3 at 0.65 screen at most; shorten the service band to 0.85 screen. Required in this pass: sell-compare marks the new page behind live on this gate | 11 | next round |
| D5 | Reel and ad clicks do not open the lipstick the ad showed with its shade chosen; home is a router, not the landing page for a product ad | No ad URL, UTM or ad library data in source/; the product page supports ?variant= deep links (shade preselected, no animation) but nothing points ads at it | An impulse visitor has to find the shade again; playbook §2a-1: 61 % of visits that start on a product page bounce, and a shade finder that opened a different shade disoriented test users | Owner action, no build: point each lipstick ad at /products/<handle>?variant=<id>; home only for brand or press ads | 9 | next round |

## Products the site leads with

| Product | Why |
|---|---|
| recode-velvet-vibes-lip-crayon-1-5-g | The approved hero and concept: ₹299 (MRP ₹349), 15 shades all in stock, 36 photos, the weekday shades 09 to 15 carry the Seven Swipes. Only 1 review on the live listing and the ads' product is not in source/: assumed, see openQuestions |
| recode-silky-matte-12-50-ml-1-25ml-x-10 | The most-reviewed lip product in the crawl: 657 reviews in the live home's Best Sellers block (content/home.md); in stock, ₹674 against ₹749. Leads the home grid |
| recode-mini-clay-matte-liquid-lipsticks-2-ml-x-10 | 368 reviews (content/home.md), in stock, ₹799 against ₹899, in the brand's New Best Seller collection |
| recode-true-stay-lipstick-3-5g-01-cherry-rush | The first card of the lipstick shelf: True Stay, 8 shades each in stock, ₹449 against ₹499; carries the bullet-lipstick shopper |

## Home: Give a reel visitor the lipstick, its price and an Add button in the first screen, and a choice of 8 more products by screen 3, with no held scroll

**First phone screen:** "We make affordable luxury colour for every day of your week." · shows offer line, header, Velvet Vibes Lip Crayon · ₹299 (MRP ₹349), Shop Velvet Vibes · ₹299 (the one solid button), Shop all lips, the seven weekday swipes with 09 · SUN to 15 · SAT, seven day dots + Add Sunday · ₹299, bottom tab bar Lips · Eyes · Face · Face Wash · Combos · Bestsellers · button "Shop Velvet Vibes · ₹299" · proof: Free shipping on prepaid orders above ₹499 · all orders above ₹1,000 (clients/recode/source/content/pages__shipping-policy.md); 6,422 reviews sits in the proof strip right under the grid

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | header | navigate | – | 0.1 | none | KEEP (shared shell): offer line 'Free shipping on prepaid orders above ₹499 · all orders above ₹1,000', logo, search, account, bag; phone bottom tab bar Lips · Eyes · Face · Face Wash · Combos · Bestsellers `S1 S2 S4` | Unchanged; no pop-up or chat bubble in the first screen; offer line word for word as the shipping policy |
| 0.1 | hero-swipes | sell | ● yes | 0.8 | signature | UNPIN + RESIZE (was 4.0 screens, 3 of them held): H1, 'Velvet Vibes Lip Crayon · ₹299 ~~₹349~~', solid 'Shop Velvet Vibes · ₹299', ghost 'Shop all lips'; the seven weekday swipes stacked with 09 · SUN to 15 · SAT, seven day dots, 'Add Sunday · ₹299' in the ghost style. The resting frame is today's finished frame (the reduced-motion layout). The Seven Swipes becomes a TIMED PLAY: once on load, Sunday's swipe draws in 700 ms as today, then Monday to Saturday one after another, all done by 2.0 s; a dot tap redraws that day's swipe and retints label, CTA under-swipe and Add label (setDay). No tall wrapper, no sticky stage, no scroll-linked motion, desktop included. CUT 'Skip the week ↓' (nothing left to skip). The phone sticky bar 'Add [day] · ₹299' stays `H1 S7 S9` | At 390 x 844: hero ends at or above 760 px from the page top; sell-probe 'scroll pinned' 0 and 'pinned before products' 0; in the 1 s filmstrip frame the H1, ₹299, 'Shop Velvet Vibes · ₹299', the 7 dots and 'Add Sunday · ₹299' are visible and tappable (sell-probe firstScreen.buy = 'Add Sunday · ₹299', not null); exactly 1 solid button in screen 1; headline and button readable by 1.5 s (today 0.2 s); the opening ends by 2.0 s and nothing moves after it until a tap; hero height identical before, during and after the opening (CLS 0.1 or less); reduced motion shows the finished frame with no animation; motion-parity PASS |
| 0.9 | bestsellers | sell | ● yes | 2.2 | reveal | MOVE (row 5 to row 2, directly under the hero) + RESIZE (phone: swipe rail of 6 becomes a 2-column grid of 8 with the shared card, the collection's grid pattern; desktop 768 px and up keeps the rail with arrows). Lips first: Silky Matte 10 Mini Liquid Lipsticks ₹674 (657 reviews), Clay Matte Liquid Lipsticks x10 ₹799 (368), Lip Liner Smacker ₹299 (21); then the 5 existing cards in their order: Perfect Grip Primer 12 ML ₹629 (176), Perfect Grip Spray 100 ML ₹584 (216), Set & Forget Translucent 01 ₹549 (95), Rizz Matte Black Eyeliner ₹179 (101), Concealer Refill ₹249 (138). Each card: picture, name, size line, review count with its [live widget] tag, price with MRP, 'Add · ₹X'. Link 'Shop the New Best Seller collection' stays `H4 S9` | Section top at or above 760 px; first card top 1,000 px or less (sell-probe first grid card 1.2 screens or less); 8 cards in 2 columns at 390 px, the 4th row's top 2,300 px or less; sell-probe 'products in the first 3 screens' 8 or more (hero + 8 = 9 expected) and 4th product 2.0 screens or less (today 7.2); every card has a picture, a price and an Add button; 0 pictures blank 1.5 s after reaching the screen and 25 % or less late; no Sold Out card; every price, MRP and count matches source |
| 3.1 | proof-strip | prove | – | 0.4 | none | MOVE (row 2 to row 3, under the grid): unchanged 4 cells: 6,422 reviews [live widget] · Featured on Business Insider, Shark Tank India, CNBC Awaaz, Financial Express, ETRetail [logos: client to confirm] · the shipping rule · COD available (not all pin codes) `H2 H6` | Height 0.45 screen or less (380 px); cells, words and tags unchanged; starts directly under the bestseller grid |
| 3.5 | find-us | reassure | – | 0.4 | none | MOVE (row 9 to row 4, right under the proof strip): unchanged line, 7 mall kiosks (Pacific Mall, Omaxe Mall; Delhi NCR, Dehradun) + Store locator `H6` | Height 0.35 screen or less (295 px); proof strip + find-us together 0.8 screen or less, so the run with nothing to buy between the grid and the moods stays under 1.0 |
| 3.9 | moods | sell | ● yes | 1.1 | reveal | KEEP (now row 5): Velvet Vibes 01 to 08, each name with 'Add · ₹299' always visible; 'See all 15 shades'. The fill stays a small in-view moment `H4` | Height 1.15 screens or less; every Add button visible without waiting for the fill; chapter label renumbered to the new order |
| 5 | shop-doors | choose | – | 0.9 | reveal | MOVE (row 3 to row 6, between the moods and True Stay) + RESIZE (1.28 to 0.9 screen): the same 6 doors, Lips, Eyes, Face & Body, Face Washes & Scrubs, Combos and the separate Aflairza Professional door, each with its live product count and link; the picture box of each tile is shortened so the block fits `H3` | Height 0.9 screen or less (760 px) at 390 px; 6 doors, each with label, count and link to its collection; text 14 px or more; tap targets 44 px or more; label swipes still draw once in view |
| 5.9 | true-stay | sell | ● yes | 1.1 | reveal | KEEP: True Stay Lipstick 3.5G as one card with 8 shade dots, ₹449 (MRP ₹499), Add; a dot tap swaps the photo `H4` | Unchanged; picture painted when the card reaches the screen; chapter label renumbered |
| 7 | brand-band | story | – | 0.7 | reveal | MOVE (swaps with Glitter & Pixel, so it sits between True Stay and Glitter & Pixel): unchanged 'Affordable Luxury. It's time to Recode your glam game.', the decade line and the Germany, Taiwan, Thailand partnerships, verbatim `H5 H8` | Height 0.75 screen or less; words unchanged; the only non-selling block between True Stay and Glitter & Pixel (stretch 0.75 or less) |
| 7.7 | glitter-pixel | sell | ● yes | 0.9 | reveal | MOVE (one place down, after the brand band): unchanged 3 tiles, Shimmers 13 Pixel Party and 8 Glitter Glitch ₹199 (MRP ₹249), Lash Decode Black Mascara 9 ML ₹449, with the glitch accents `H4` | Unchanged; 3 cards with price and Add; pictures painted when they reach the screen; chapter label renumbered |
| 8.5 | service-band | reassure | – | 0.9 | none | RESIZE (1.34 to 0.85 screen; the same section closes the collection page): the four cells word for word, Shipping, Pay, Returns (the full final-sale rule), Support, each still linked to its policy, then 'Start with today's shade.' with 'Shop Velvet Vibes · ₹299' and 'Shop all lips'. Laid out to fit, for example the three short cells in two columns and Returns full width `H2 H11 S5` | Height 0.85 screen or less (717 px) at 390 px; every cell's text unchanged word for word and each policy still one tap away (44 px targets); the page ends on 'Shop Velvet Vibes · ₹299' above the footer |

Planned length: **9.4 screens** · first thing to buy at screen **0.1**

## Collection: Let a lipstick shopper see 4 priced lipsticks with Add in the first screen, pick a format without a wrong tap, and never scroll more than one screen without a product

**First phone screen:** "Lipsticks" · shows H1 + 23 products, sticky filter chips (format, finish, sort), trust line COD / returns, first-card row: True Stay ₹449 and Let Me Gloss You ₹629, each with Add, second row starting · button "Add 01 Cherry Rush · ₹449" · proof: COD: not all pin codes · Returns: damaged or wrong items (clients/recode/source/content/policies__refund-policy.md, content/pages__shipping-policy.md)

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | header | navigate | – | 0.1 | none | KEEP (shared shell): offer line, logo, search, bag; phone bottom tab bar `S1 S2 S4` | Unchanged |
| 0.1 | collection-shelf · head | choose | – | 0.3 | signature | KEEP: H1 'Lipsticks' + '23 products', sticky chips All · FORMAT (Lipstick, Crayon, Liquid, Lip gloss, Liner, Sets) · FINISH · sort, the trust line, the swipe ribbon with its count (the page's signature moment, scroll-linked without holding scroll) `C1 C2 C4 C5` | Unchanged; first card top 340 px or less (today 322 px); chips stay sticky; 0 screens pinned |
| 0.4 | collection-shelf · grid rows 1 to 3 | sell | ● yes | 2.3 | reveal | KEEP: cards 1 to 6 in two columns (True Stay group, Let Me Gloss You, Clay Matte 2.0, Clay Matte, Color Bomb 01, Color Bomb 02) with the Velvet Vibes feature tile after row 2 `C3 S9` | Unchanged: first product 0.8 screen or less (today 0.6); 6 or more cards in the first 3 screens (today 9); 0 pictures blank 1.5 s after reaching the screen |
| 2.7 | shade-help | choose | – | 0.7 | none | MOVE (from after the shelf to a band inside the grid after the 6th card, like the week band) + RESIZE (1.09 to 0.65 screen): 'Not sure where to start?', the 6 format rows, each with names, 'from ₹X' (lowest in-stock price) and 'Show N'. Lede becomes 'Pick one and the shelf shows only that.' (the shelf is no longer only above) `C6` | A band in the grid after card 6, 0.65 screen or less (550 px); 'Show N' filters the shelf without a reload and scrolls to the top of the grid; the band hides while a filter is on, like the feature tiles; with selling rows above and below it, no run without a product exceeds 0.65 screen here |
| 3.3 | collection-shelf · grid rows 4 to 8 | sell | ● yes | 3.7 | reveal | KEEP: row 4, The Week band (Velvet Vibes 09 to 15 with 'Add 09 Sunday · ₹299'), rows 5 and 6, the True Stay 01 Cherry Rush feature with Add, rows 7 and 8; sold-out cards last `C3 C7 S9` | Unchanged; 0 pictures blank; sold-out cards (Silky Matte 2.0, Gloss Fix) stay last |
| 7 | collection-shelf · end | navigate | – | 0.2 | none | KEEP: the end ribbon '23 / 23 Every lipstick, swiped.' | Height 0.15 screen or less |
| 7.2 | recently-viewed | sell | ● yes | 0.6 | reveal | KEEP: session rail of products this visitor opened, with price and Add. Hidden (0 screens) on a first visit `C9` | Hidden on a first visit; after opening a product, shows it with price and Add |
| 7.8 | service-band | reassure | – | 0.9 | none | RESIZE (1.42 to 0.85 screen, the same change as on home): the four cells word for word, then 'Start with today's shade.', 'Shop Velvet Vibes · ₹299' and 'Back to all lipsticks' `C5 C8` | Height 0.85 screen or less (717 px); end ribbon + service band 1.0 screen or less, so the first-visit run with nothing to buy after the last card stays within the limit (sell-probe longest stretch 1.0 or less, today 2.5); texts word for word |

Planned length: **8.6 screens** · first thing to buy at screen **0.4**

## Product: Turn 'I want this shade' into Add to bag in the first screen (passes today; no change in this pass)

**First phone screen:** "Velvet Vibes Lip Crayon" · shows gallery with the selected shade's packshot, name, price ₹299 (MRP ₹349), 1.5 g, inclusive of all taxes, choice: 15 shade dots in two rows, The Moods 01–08 and The Week 09–15, selected name in full, buy: quantity + Add to bag · ₹299, policy line: COD and returns · button "Add to bag · ₹299" · proof: COD available, may not be offered on some pin codes · returns only for damaged, defective, expired or wrong items with an unboxing video (clients/recode/source/content/policies__refund-policy.md)

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | product-main | sell | ● yes | 1.3 | signature | KEEP: breadcrumb, gallery (36 photos), title, rating slot, price, 15-dot shade picker with the shade takeover, quantity, Add to bag, policy line, delivery and pincode check, sticky buy bar once the button leaves `P1 P2 P3 P4 P5 P6 P7 P8 P9 P10 P11 P18` | Unchanged: price at 433 px (limit 844), 'Add to bag · ₹299' at 639 px, inside 844 px and not covered (sell-probe 13:13 run); ?variant= preselects the shade on load; 0 screens pinned |
| 1.3 | product-details | explain | – | 1.4 | none | KEEP: 'Comfortable wear in a single swipe' overview, key features, accordions (ingredients, wear time and how to apply as [needs client input]; Made in India block verbatim; shipping; returns) `P13 P14` | Unchanged; placeholders stay visible until the client supplies the facts |
| 2.8 | product-reviews | prove | – | 0.4 | none | KEEP: reviews slot for the live Judge.me widget, 'Write a review' `P15` | Unchanged; no star, count or quote that is not in source |
| 3.1 | pairs-with | sell | ● yes | 1 | reveal | KEEP: 'Line it. Gloss it.': Color Bomb lip liner sets ₹999, Lip Liner Smacker ₹299, Let Me Gloss U ₹149, with Add `P17` | Unchanged; cards with price and Add |

Planned length: **4.1 screens** · first thing to buy at screen **0**

## Where a paid click lands

| Ad | Lands on | Why |
|---|---|---|
| A reel or Meta ad showing one lipstick or lip crayon in one shade | product | That product page with that shade preselected (/products/<handle>?variant=<id>; the page reads it on load): the click came for that shade (playbook §3.4, PM-MINDSET §4c rule 1) |
| An ad showing a lip set (Lip Crayon Set of 8, Silky Matte x10, Clay Matte x10) | product | The set's own product page: one look, one price, one button (playbook §3.4) |
| An ad showing the lipstick range or a lip price offer | collection | /collections/best-lipsticks: first card at 0.6 screen, 9 cards in 3 screens, the offer rule in the header when there is one (playbook §3.4) |
| Brand, press (Shark Tank India) or founder content | home | Home after this pass: product, price and Add in screen 1, 8 more products by screen 3; never the About page (playbook §3.4) |

## Gate numbers for this brand

| Page | Gate | Category number | This brand | Why |
|---|---|---|---|---|
| home | firstProductMaxScreens | 1.7 | **1.45** | Playbook beauty-cosmetics §9, make-up: first product card top by 1.25 screens; sell-probe measures card top + 160 px, so 1.45. gates.json beauty-cosmetics asks the PM to set it for make-up. The reel visitor is an impulse buyer (§1 M). |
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
| revamp-builder | Rebuild collection, then home, to pages.collection and pages.home of this plan (product page unchanged): unpin and shorten the hero to a timed Seven Swipes, bestsellers as a 2-column grid of 8 under it, re-order home as listed, shorten shop-doors and service-band, move shade-help into the shelf after row 3. Then build, deploy the preview and run sell-probe, sell-compare, motion-parity and Lighthouse | clients/recode/preview/src/pages/home.js and collection.js, the changed sections, and fresh clients/recode/audit/sell-probe/home.json and collection.json | sell-probe home PASS with this plan's gates: 0 screens pinned, first product 1.45 screens or less, 8 or more products in the first 3 screens, 4th product 3 screens or less, no stretch over 1.0, 0 pictures blank · sell-probe collection PASS: longest stretch with nothing to buy 1.0 screen or less (today 2.5), first product 0.8 or less, 6 or more cards in 3 screens · sell-compare: neither page fails a gate the live site passes · motion-parity PASS on home and collection; mobile Lighthouse 85 or more on both |
| revamp-critic | Score the rebuilt home and collection against clients/recode/design/RUBRIC.md at desktop and 390 px, and judge whether the Seven Swipes still reads as the page's signature moment without the held scroll | Scored report per page (/40) returned to the loop, with screenshots in clients/recode/audit/after/ | home 32/40 or more and collection 32/40 or more (the stage-6 scores: no regression) · motion-parity PASS, so 'Mobile experience' is not capped · every HIGH fix names a section id from this plan and neither re-adds held scroll nor puts a section above the bestseller grid |
| revamp-cro-reviewer | Measure the rebuilt home and collection at 390 x 844 with cro-probe and score the 20-point checklist | clients/recode/audit/cro-probe/home.json and collection.json, plus the /20 score and fixes returned to the loop | 17/20 or more per page, every ★ item met · home: a buy button inside the first 844 px and exactly 1 solid button in screen 1 · tap targets 44 px or more; the bag opens on an add from the hero, a grid card and a moods line |
| revamp-fact-checker | Verify every visible claim on the rebuilt home and collection against source/, first what is new or moved: the two new bestseller cards, their prices, MRPs and review counts, the door counts, the service band and proof strip lines | Fact report returned to the loop: pass, or the list of mismatches with the source line | Silky Matte x10 (₹674, MRP ₹749, 657 reviews) and Lip Liner Smacker (₹299, MRP ₹495, 21 reviews) match products.json and content/*.md · service band and proof strip match pages__shipping-policy.md and policies__refund-policy.md word for word · no star value, 'bestseller' badge, wear-time or ingredient claim that is not in source/ |

## Open questions for the owner

- Which lipstick do the reels and ads show most? The plan assumes Velvet Vibes (the approved hero). If it is another product, the hero product and the ad landing links change; nothing else does.
- Ad links: can the brand point each lipstick ad at /products/<handle>?variant=<id>? The product page already preselects the shade from that link. Home should take only brand and press clicks.
- Star ratings and the reviews export (Judge.me): only counts are in source/, so stars stay '★ —' with the [live widget] tag on every page.
- Page length: home plans 9.4 screens of sections plus the shared footer (2.54 screens at 390 px), about 12 screens against the 10-screen guide (a guide, not a gate; today 14.8). The footer is outside this pass; collapsing its link groups on phones would bring home to about 10.5. Collection plans 8.6 screens plus the footer.
- Playbook rows this brand has nothing for, so the plan leaves them out: an offers and kits row on home (no combo-saving section exists; the grid carries the x10 sets; a NEW combos row would add about 0.8 screen, next round), shoppable reels (no video in source/), FAQ (no FAQ page), email or WhatsApp capture (no consent wording).
- Where this plan differs from today's PM audit (written from filmstrips): (a) the product page's Add button is not covered in the 13:13 re-measure (product.json covered: false), so the product page passes and is not rebuilt; (b) the audit's 6-card grid gives 7 products in 3 screens, below the gate of 8, so the grid has 8; (c) the audit's separate 'week of shades' row under the hero is not a new section: the hero's own finished frame (seven swipes, seven dots, Add) is that row inside one screen; (d) the combos, FAQ and WhatsApp rows in the audit's order exist in neither the code nor source/.
- Note for the engine: sell-probe's 'one product picture blank 1.5 s after reaching the screen' on home (₹299 at screen 3.8) is the hero crayon cut-out, which the picker beat fades to opacity 0 by design (hero-swipes/section.js), not a product photo; the filmstrip shows no blank product picture. The probe reads a faded decorative image inside a priced block as an unpainted product picture. It disappears with the unpinned hero.
- Button hierarchy: the hero's finished frame shows two solid buttons today ('Shop Velvet Vibes · ₹299' and 'Add Sunday · ₹299'; PM-MINDSET §8 anti-pattern 11). The plan keeps the approved CTA solid and makes the Add button the ghost style. If the owner prefers the one-tap Add as the primary, swap the two styles; no gate changes.
- The hero also unpins on desktop: PM-MINDSET §4c rule 21 allows no pinned moment in screen 1 that holds the price and the button, and the mobile-parity rule asks for the same feel on both. After the change no home section uses ScrollTrigger; the builder may stop loading it.
- The phone sticky bar 'Add [day] · ₹299' stays on home; sell-probe counts it as something to buy, so measured stretches will read lower than this plan's in-flow numbers, which were kept within the limit without it.
- Data hygiene (existing): Set & Forget links to the -copy handle, the only listing (bestsellers/section.js).

## Plan check

- ✓ **complete**: no TODO left
- ✓ **category**: playbook library/pm/categories/beauty-cosmetics.md
- ✓ **category**: storeType "wide-catalogue" (one of single-hero, small-range, mid-catalogue, wide-catalogue, landing)
- ✓ **shopper**: who, from, landsOn, job and nextAction answered
- ✓ **shopper**: decision "impulse", awareness "product"
- ✓ **shopper**: 4 beliefs (2 to 4)
- ✓ **diagnosis**: 5 of 5 problems carry a measured number, a source file that exists and the 11 PXL answers of PM-MINDSET §5 (need 3)
- ✓ **products**: 4 hero products named with a reason
- ✓ **home**: job and primary action stated
- ✓ **home**: first phone screen: headline and button wording written
- ✓ **home**: 11 sections (need at least 3)
- ✓ **home**: every section has a job, a size, a motion level and an acceptance check
- ✓ **home**: every fact-carrying section names a source file that exists
- ✓ **home**: at most one signature moment on the page
- ✓ **home**: the first section with a buyable product starts 0.1 screens down (limit 1.45)
- ✓ **home**: 0 screens of story, explanation or proof before a buyable product (limit 1)
- ✓ **home**: planned length 9.4 phone screens (guide 10; a guide, not a gate: say in openQuestions why the page needs more)
- ✓ **home**: longest stretch with nothing to buy: 0.9 screens from screen 5 (limit 1)
- ✓ **home**: 0 screens of pinned scroll before the first section a visitor can buy from (limit 0)
- ✓ **home**: 0 screens of pinned scroll planned (limit 0)
- ✓ **collection**: job and primary action stated
- ✓ **collection**: first phone screen: headline and button wording written
- ✓ **collection**: first phone screen shows the first product card
- ✓ **collection**: 8 sections (need at least 3)
- ✓ **collection**: every section has a job, a size, a motion level and an acceptance check
- ✓ **collection**: every fact-carrying section names a source file that exists
- ✓ **collection**: at most one signature moment on the page
- ✓ **collection**: the first section with a buyable product starts 0.4 screens down (limit 0.8)
- ✓ **collection**: 0 screens of story, explanation or proof before a buyable product (limit 0.5)
- ✓ **collection**: longest stretch with nothing to buy: 0.9 screens from screen 7.8 (limit 1)
- ✓ **collection**: 0 screens of pinned scroll planned (limit 0)
- ✓ **product**: job and primary action stated
- ✓ **product**: first phone screen: headline and button wording written
- ✓ **product**: first phone screen shows name, price and buy (has: gallery with the selected shade's packshot, name, price ₹299 (mrp ₹349), 1.5 g, inclusive of all taxes, choice: 15 shade dots in two rows, the moods 01–08 and the week 09–15, selected name in full, buy: quantity + add to bag · ₹299, policy line: cod and returns)
- ✓ **product**: 4 sections (need at least 3)
- ✓ **product**: every section has a job, a size, a motion level and an acceptance check
- ✓ **product**: every fact-carrying section names a source file that exists
- ✓ **product**: at most one signature moment on the page
- ✓ **product**: the product page opens on the buy block
- ✓ **product**: 0 screens of pinned scroll planned (limit 0)
- ✓ **gates**: 1 gate overrides, each with a reason
- ✓ **team**: 4 team members, each with a task, a deliverable and acceptance checks
