> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `kritika-khurana-jewels.compare.md`. To act on it, run `/revamp-pm kritika-khurana-jewels` in the brand's own folder.

# PM audit: Kritika Khurana Jewels · jewellery-accessories · mid-catalogue (36 products) · 2026-11-26

## Verdict
- **Partly.** Product page and collection sell on a phone. The home page does not: the first priced piece is 2.4 screens down (limit 2).
- **Live site is ahead on home only:** its first priced piece is 1.3 screens down, 12 products in 3 screens, and the page is 6.3 screens long.
- **New store is ahead on the product page** (price and buy button in screen 1; live: button 1.8 screens down), and on speed to read a headline plus button on collection.

## Phone sell path, live against new (390 × 844, one screen = 844 px)
| Home | Live | New | Limit | Result |
|---|---|---|---|---|
| First priced product, screens down | 1.3 | 2.4 | 2 | new fails |
| 4th different product, screens down | 1.3 | 3.4 | 3 | new fails |
| Products in first 3 screens | 12 | 3 | 6 | new fails |
| Longest stretch with nothing to buy | 3 | 2.5 | 1.5 | both fail |
| Page length, screens | 6.3 | 15.4 | 10 | new fails |
| Scroll held / pinned | 0 | 0 | 0 | ok |
| Headline and button readable, s | 0.5 | 0.9 | 1.5 | ok |

| Collection | Live | New | Limit | Result |
|---|---|---|---|---|
| First priced product, screens down | 0.4 | 0.7 | 0.8 | ok |
| Products in first 3 screens | 12 | 10 | 6 | ok |
| Longest no-buy stretch | 0 | 1 | 1 | ok, behind live |

| Product | Live | New | Limit | Result |
|---|---|---|---|---|
| Price in screen 1 | no | yes | yes | new ahead |
| Buy button in screen 1 | no (1.8 down) | yes | yes | new ahead |

Note: the limits inside the probe files (first product 2, 4 cards, length 14, dead stretch 2) are looser than the compare table and the playbook (first product 1.8, 6 cards, length 9 to 10, stretch 1.5). I used the compare table. On the filmstrip the new home is green on screens 3 to 5 and red on screens 1, 2 and 6 to 8.

## What this category needs first
| Rule (playbook) | Live site | New store |
|---|---|---|
| First priced piece by screen 1.8; at least 6 cards in 3 screens (§9) | 1.3 and 12 cards: met | 2.4 and 3 cards: missed. Screens 1 and 2 hold a portrait, a welcome line, two buttons, then a dark quote and four trust boxes |
| Founder shown wearing the pieces, tied to products; story last, 0.6 screen (§3.1 rows 7, 11) | Story at screens 2.5 to 4, after one row of products | Founder quote is screen 2, before any product; note and shoot sit at screens 6 to 8 |
| No stretch over 1.5 screens without a product or buy button (§9) | 3 screens (screens 3 to 5) | 2.5 screens (5 to 7.5): form tiles, founder note, press logos |
| Short home, 9 screens or less (§9) | 6.3 | 15.4, with 51 product cards on the page |

## The five fixes (Revamp PXL; 12 or more = do now)
PXL order of answers: 1 screen 1 · 2 seen in 5 s · 3 adds/removes element · 4 motivation/step · 5 paid-click page · 6 measured · 7 customer voice · 8 recorded stumble · 9 sourced rule · 10 fixes a gate · 11 ease.

| # | Problem and number | Fix (move) | PXL answers | Total |
|---|---|---|---|---|
| 1 | First priced piece 2.4 screens down (limit 2). Screens 1 and 2 have nothing to buy | Shrink the portrait hero to about 0.7 screen, keep one button ("Shop new arrivals"), drop the second button. Move the "New Arrivals" rail (now screen 5) directly under it | 1·2·2·1·0·1·0·0·1·3·2 | **13** do now |
| 2 | Only 3 products in the first 3 screens (need 6); a rail shows about one card per screen | Make the first rail a 2-column grid, 4 cards per screen, price and quick add on each card; same 16 cards with quick add, no new cards | 1·2·0·1·0·1·0·0·1·3·2 | **11** next |
| 3 | 2.5-screen stretch with nothing to buy (screens 5 to 7.5) | Put the "Shop by form" tiles (4 types, real counts) right after the grid. Merge founder quote and founder note into one 0.6-screen block near the end. Press logos shrink to a line | 0·0·2·1·0·1·0·0·1·3·2 | **10** next |
| 4 | Page is 15.4 screens (limit 10); 51 cards on the page | Cut repeated product rails to three: new arrivals, Solaris, Luna (4 cards each, "view all" button); remove the second lookbook block | 0·0·2·0·0·1·0·0·1·3·1 | **8** next |
| 5 | Sticky bar "SHOP NEW ARRIVALS →" is a link, not a buy button, so it does not close the dead stretch | After the hero scrolls off, make the bar show the price range ("Pieces from ₹950") and open the grid; add price-band chips under the tiles. Bands only from the 36 real prices | 0·0·2·1·0·0·0·0·1·0·2 | **6** park |

No lift is promised. Fixes 1 to 3 touch the failed gates directly; the expected change is that gate numbers move inside the limits.

## Home page, proposed order (screens)
| # | Section (all exist today) | Screens |
|---|---|---|
| 1 | Announcement bar and header | 0.1 |
| 2 | Portrait hero, H1 "Welcome to Jewelry La La Land", one button | 0.7 |
| 3 | New Arrivals, 2-column grid, price and quick add | 1.0 |
| 4 | Shop by form: Earrings 17, Necklaces 10, Bangles 5, Rings 4 | 0.5 |
| 5 | Trust strip: shipping, dispatch, 6-month repairs, prepaid payment (only what is stated) | 0.2 |
| 6 | Solaris and Luna worlds, each with 4 priced cards | 2.0 |
| 7 | Shop the look (worn photos linking to pieces) | 0.8 |
| 8 | Founder quote and note, merged, with a shop button | 0.6 |
| 9 | Press line, footer | 0.8 |
| | Total, about | 6.7 |

Signature moment: the Solaris (light) to Luna (dark) switch at row 6, which keeps its light-to-dark change and now carries priced cards. The opening portrait stays, only shorter.

## Keep
| New store does better | Evidence |
|---|---|
| Product page: price and both buy buttons in screen 1 | live button is 1.8 screens down |
| Sticky buy bar on product page ("ADD TO BAG") | live "ADD TO CART" too, but only after the button sits low |
| Collection: priced cards at 0.7, 10 cards in 3 screens | none lost against live |
| Every piece shows a price, 16 have quick add on home | live shows price only after scroll |
| No pop-up over the first screen | audit of live: full-screen email box inside 6 s |

## Questions for the owner
1. Do you have real customer reviews or worn photos we may show? None exist in the crawl, so proof stays a gap (source/missing.md).
2. Where do your Instagram links land: home, a collection, or one piece?
3. Which return line is right, the exchange policy page or the current preview wording? (source/missing.md flags a conflict)
