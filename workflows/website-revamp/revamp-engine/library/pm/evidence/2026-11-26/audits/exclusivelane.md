> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `exclusivelane.compare.md`. To act on it, run `/revamp-pm exclusivelane` in the brand's own folder.

# ExclusiveLane · gifting-home-decor · wide-catalogue (1,444 products, 890 in stock) · 2026-11-26

## Verdict
- **Partly sells.** Product page and collection work on a phone; the home page fails 6 of 9 numbers and runs 15.7 screens (limit 11).
- **Live site is ahead on the home page:** 15 products in the first 3 screens (new: 2), page 8 screens long, no held scroll.
- **New store is ahead on the buying moment:** Add to bag is in the first screen of a product page (live: 1.4 screens down), a sticky bar carries a real buy button, and collection text shows in 0.2 s (live: 2.1 s).

## Live site against the new store (phone 390 × 844, one screen = 844 px)
| Home | Live | New | Limit | |
|---|---|---|---|---|
| First product with a price, screens down | 1.4 | 0.3 (see note) | 1.7 | ok |
| 4th different product, screens down | 1.4 | 3.2 | 3 | fails |
| Products in first 3 screens | 15 | 2 | 8 | fails |
| Longest stretch with nothing to buy, screens | 4 | 8.5 | 1 | both fail |
| Scroll held, screens | 0 | 0.5 | 0 | fails |
| Page length, screens | 8 | 15.7 | 11 | fails |

Note: the probe says the first product is 0.3 screens down; the filmstrip shows the card label at about 0.7 (the Add button is measured at 0.7). Use 0.7; it still passes.

| Collection | Live | New | Limit | |
|---|---|---|---|---|
| First product with a price | 0.5 | 0.7 | 0.8 | ok |
| Products in first 3 screens | 10 | 10 | 6 | ok |
| Longest stretch with nothing to buy | 1 | 1.5 | 1 | fails |
| Page length | 7.1 | 9.8 | | ok |

| Product | Live | New | Limit | |
|---|---|---|---|---|
| Price in first screen | yes | yes | yes | ok |
| Buy button in first screen | no (1.4 down) | yes | yes | new ahead |
| Scroll held, screens | 0 | 1 | 0 | fails |

Something to buy is on screen for 29 % of the home scroll live, 19 % new; collection 85 % vs 73 %; product 45 % vs 24 %.

## What this category needs first (playbook §2, §3, §4)
| Rule | Live site | New store |
|---|---|---|
| The shelf is the real landing page: first priced card in the first screen, chips, filters | First card at 0.5 screens; 10 cards in 3 screens | First card at 0.7; 10 cards; a "Filter & sort · 20 boxes" bar stays on screen |
| Home is a set of doors (type, room, occasion, price) before any story | "Shop By Category" circles are still blank at 1 s and 3 s; first priced rail at 1.4 | Doors are two big tiles at screen 2 and 5 chips at screen 3 (Dining 401, Lighting 143, Decor 191, Garden 70); makers and art forms from screen 5 |
| Gift doors: occasion, who it is for, price band | Not seen in the 8 screens shot | Only a "Gifts" tile; no occasion or price chips seen |
| Delivery date and breakage answer beside the button | Product page: BUY NOW bar only | Policy line under the button; pincode box shows a placeholder "needs client input" at screen 2 |

## The five fixes, ranked (Revamp PXL: answers 1 to 11 in order, total of 17)
| # | Problem and number | Fix (move) | PXL answers | Total |
|---|---|---|---|---|
| 1 | Home: 2 products in the first 3 screens (limit 8, live 15); 4th product at 3.2 screens (limit 3) | Move the Best-sellers rail (now screens 4 to 5) up to sit right under the hero; shrink the two-screen "Gifts / Kitchen" tile art to a thin type strip above the rail; keep one button in the hero | 1·2·2·1·0·1·0·0·1·3·2 | 13 |
| 2 | Collection: 1.5 screens with nothing to buy at screen 6 (limit 1), the "Side by side" table and FAQ sit right after the 20 cards | Cut "Side by side" to one screen with an Add on each column; put a "more lanes" rail of 4 cards before the FAQ | 0·0·2·1·1·1·0·0·1·3·3 | 12 |
| 3 | Product: the story block holds the scroll for 1 screen (limit 0) at screens 3 to 4 | Stop the hold on phones; show the "hand-made for home-made" block as a still, 0.5 screen, below the specs | 0·0·0·1·1·1·0·0·1·3·3 | 10 |
| 4 | Home: 8.5 screens without anything to buy (limit 1, live 4); page 15.7 screens (limit 11) | Cut the home to 10 sections at 7 to 8 screens; put a product rail after every one or two story blocks (makers, art forms, material chips) | 0·0·2·1·0·1·0·0·1·3·2 | 10 |
| 5 | Product: the next product set shows at 8.3 screens down (the "choice" measure) | Add a "more from this craft" rail of 4 cards right after the key facts, around screen 3 | 0·0·2·1·1·1·0·0·1·0·2 | 8 |

Fixes 1 and 2 are "do now" (12 or more); 3 to 5 are "next round". None changes the look.

## Home page, proposed order (re-order and resize; no redesign)
| # | Section | Screens |
|---|---|---|
| 1 | Announcement bar and header with search | 0.2 |
| 2 | Hero: "We bring India's craft lanes to your home", one button, first card showing | 0.7 |
| 3 | Best-sellers rail, 6 to 10 cards with price and + Add | 0.9 |
| 4 | Lane strip: Dining, Lighting, Decor, Garden, Gifts, Kitchen, with counts, and the policy line | 0.5 |
| 5 | Signature moment: the converging lanes of tiles (static, no hold) | 0.9 |
| 6 | Rail 2: Kitchen | 0.9 |
| 7 | Karigars (6 makers) with "shop their collection" | 0.9 |
| 8 | Rail 3: one craft | 0.8 |
| 9 | Art forms and "made of" chips | 0.7 |
| 10 | Maker quote, short FAQ, "Shop all 1,444" | 0.8 |

Total about 7.3 screens. Longest stretch with nothing to buy: sections 4 + 5 = 1.4. The signature moment (the converging lanes) moves from screen 2 to just under the first rail, so the opening shows a product first and the look is kept. Only 8 screens of the new home were shot; the 7 beyond (screens 9 to 15.7) are folded into rows 8 to 10.

## Keep
| What the new store does better |
|---|
| Add to bag with the price sits in the first product screen; live shows it 1.4 screens down |
| The sticky bar is a real "Add to bag · ₹999" button; on the live page the bar sits under the chat window (audit, 3 of 3 taps open chat) |
| Free shipping, COD ₹49 and the return line are in the announcement bar and under every button; live repeats claims the policy pages do not back |
| Real review counts on cards and a rating breakdown (67 reviews on the best seller), one photo style, maker faces |
| Collection headline and filter bar readable in 0.2 s; live takes 2.1 s |

## Questions for the owner
| # | Ask | Options |
|---|---|---|
| 1 | Where will the ads land? | Collection pages (our default) / home / product pages |
| 2 | Delivery days and order-by time for the pincode box (now a placeholder) | Give days / leave the box off |
| 3 | Which gift doors are real: occasions, who it is for, price bands? | Diwali, wedding, housewarming, Rakhi / by price only / none yet |
