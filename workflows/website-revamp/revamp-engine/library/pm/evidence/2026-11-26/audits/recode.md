> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `recode.compare.md`. To act on it, run `/revamp-pm recode` in the brand's own folder.

# PM audit: Recode Studios · beauty-cosmetics (make-up) · wide catalogue (322 products, ₹69 to ₹5,355) · 2026-11-26

Visitors come from Instagram reels and Meta ads after seeing one lipstick. Phone, 390 × 844, one screen = 844 px.

## Verdict
- **Partly.** Collection and product pages sell from the first screen; the home page makes a phone visitor scroll 3 screens of a held "week of shades" strip and shows only 1 product card in the first 3 screens (need 8).
- **Live site is ahead on:** product pictures all painted on home (new: 1 blank), the product page's nothing-covering buy button, and a collection with no long gaps (new: 2.5 screens without a product).
- **New store is ahead on:** a price and a buy button on screen 1 of home (live: first buy at screen 3.8; nothing to buy for 4 screens), a clear promise headline, and a pop-up-free, chat-bubble-free phone page.

## Sell path: live site against the new store

| Home | Live | New | Limit | |
|---|---|---|---|---|
| First product with price, screens down | 3.8 | 0.2 | 1.7 | ok |
| 4th different product, screens down | 5.5 | 7.2 | 3 | fails (both) |
| Products in first 3 screens | 0 | 1 | 8 | fails (both) |
| Longest stretch, nothing to buy | 3.5 | 0.5 | 1 | ok |
| Scroll held before the products, screens | 0.5 | 3 | 0 | fails (both) |
| Page length, screens | 14.6 | 14.8 | 10 | fails (both) |
| Pictures still blank after 1.5 s | 0 | 1 | 0 | live passes |

| Collection | Live | New | Limit | |
|---|---|---|---|---|
| First product with price, screens down | 1.3 | 0.6 | 0.8 | ok |
| Products in first 3 screens | 6 | 9 | 6 | ok |
| Longest stretch, nothing to buy | 0.5 | 2.5 | 1 | live passes |
| Pictures still blank after 1.5 s | 3 | 0 | 0 | ok |

| Product | Live | New | Limit | |
|---|---|---|---|---|
| Price in first screen | no | yes (433 px) | yes | ok |
| Buy button in first screen | yes | 639 px, flagged "covered" | yes | live passes (see note) |

**Note on a number that looks wrong.** The product probe flags the new Add to bag button (639 px, inside screen 1) as "covered". In the filmstrip it sits fully in view above the bottom shelf bar. Treat this as a probe false alarm until a person taps it on a phone; the real check is whether the bottom bar steals the tap.
The home probe says "8 gates failed"; the 14.8-screen length and the 3 held screens are the two that matter most.

## What this category needs first

| Rule (make-up playbook) | Live site | New store |
|---|---|---|
| The reel's product, shade and price in the landing screen (§2a-1) | No product on screen 1; promo banner for skincare | Velvet Vibes · ₹299 and a Shop button on screen 1, but it is one product, and the hero is not the one in the ad (unknown) |
| First product card by screen 1.25 and 6+ cards in 3 screens (§9) | 3.8 screens to first buy; 0 cards in 3 screens | First card at 0.2, but only 1 card in 3 screens |
| No held scroll on phones for make-up (§9, rule 20) | 0.5 held before products, 10.6 in all | 3 screens held (Sunday to Saturday strip) before the 2nd product |
| Rating with count on every card and shades reachable (§2a-3, 2a-4) | Stars with counts on cards, Judge.me widget | Card shade rows and counts shown; ratings are placeholders "[live widget]" |

## The five fixes, ranked by Revamp PXL
PXL order: 1 on screen 1 · 2 seen in 5 s · 3 adds or removes an element · 4 motivation or removes a doubt · 5 on the paid-click page · 6 measured · 7 customer voice · 8 recorded stumble · 9 backed by a rule · 10 fixes a gate · 11 ease.

| # | Problem and number | Fix (a move) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Home holds the screen for 3 screens before the 2nd product (limit 0) and shows 1 card in 3 screens (need 8) | Cut the week strip to 1 screen of normal scroll: 7 swatches in a row under the hero. Put the 6-card bestseller grid directly under it | 1 | 2 | 2 | 1 | 1 | 1 | 0 | 1 | 1 | 3 | 1 | 14 |
| 2 | Home is 14.8 screens, 4th product at 7.2 (limit 3, length limit 10) | Move category tiles and bestsellers up; shorten "Moods" to 1 screen; trim below to 10 screens total | 0 | 2 | 2 | 1 | 1 | 1 | 0 | 0 | 1 | 3 | 1 | 12 |
| 3 | Reel visitors land on home, not on their lipstick (home is the ad's landing only 1 click from it) | Add reel-link landings: ad link opens the product page with that shade chosen. Home stays a router | 1 | 2 | 2 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 2 | 10 |
| 4 | Product page shows rating as "—" and reviews as "[live widget]" (first review by screen 1 needed) | Put the real star count under the title; show reviews 1.5 screens down. Ask the owner for the numbers | 1 | 2 | 2 | 1 | 1 | 1 | 1 | 0 | 1 | 0 | 2 | 12 |
| 5 | Collection: 2.5 screens with no product (screens 6.5 to 9, limit 1) and 1 blank picture on home | Replace the "Not sure?" and the big "23/23" banner with a 1-screen shade helper; load the ₹299 picture first | 0 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 3 | 2 | 10 |

Fixes 1, 2 and 4 are "do now" (12 or more). 3 and 5 go to the next round.

## Home page, proposed order
Total target about 9.6 screens (limit 10). Resize and re-order only.

| Section | Screens |
|---|---|
| Offer bar, header, shelf chips | 0.15 |
| Hero: promise, Velvet Vibes · ₹299, Shop button | 0.7 |
| Week of shades: 7 swatches in a row (the signature moment lives here, plays on its own, no held scroll) | 0.5 |
| Bestseller grid: 6 cards, price, quick add | 1.5 |
| Trust strip: free shipping above ₹499, COD, delivery, returns | 0.2 |
| Shop by category tiles (Lips, Eyes, Face, Combos) | 1.0 |
| Moods, Velvet Vibes 01 to 08 | 1.0 |
| Combos and free-shipping saving | 0.8 |
| Reviews and press, then brand story in 60 words | 0.9 |
| FAQ, WhatsApp, closing button | 0.6 |

The filmstrip shows only 8 screens of the 14.8; sections after screen 8 were not seen, so their sizes above are estimates from the playbook.

## Keep
- The headline "We make affordable luxury colour for every day of your week" and the weekday shade idea.
- Price and buy on screen 1 of home (live: none until screen 3.8).
- Collection cards: 9 in 3 screens, all with quick add, all pictures painted.
- Product page: price at 433 px, shade swatches in two rows, COD and returns line under the button.
- No pop-up and no chat bubble on top of the products (live shows a rewards pop-up from screen 5 on).

## Questions for the owner
1. Which lipstick do the reels and ads show most? (Decides the hero product.)
2. Can you send real star counts and review quotes? (Replaces "[live widget]".)
3. Can the ad links go straight to the product with the shade chosen?
