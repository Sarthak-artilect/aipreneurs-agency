> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `underneat.compare.md`. To act on it, run `/revamp-pm underneat` in the brand's own folder.

# PM audit: Underneat · apparel-fashion (innerwear, lingerie and shapewear) · mid-catalogue, 66 products · 2026-11-26

## Verdict
- **Sells on a phone: partly.** Product page sells well; home and collection make a shopper scroll past too much before and after the products.
- **Live site is ahead** on how fast products show: home first product 1.5 screens (new 2.8), collection first product 0.6 (new 1.0).
- **New store is ahead** on the product page (price and buy button on screen 1; live needs 1.6 screens) and on a readable headline.

## Live site against new store (phone 390 x 844, 1 screen = 844 px)
| Home | Live | New | Limit | |
|---|---|---|---|---|
| First product with a price, screens down | 1.5 | 2.8 | 1.7 | new fails |
| 4th different product, screens down | 1.5 | 2.8 | 3 | behind live |
| Products in the first 3 screens | 14 | 6 | 6 | behind live |
| Longest stretch with nothing to buy | 1 | 2 | 1.5 | new fails |
| Page length, screens | 5.1 | 9.4 | 10 | ok |
| Headline and button readable | none in 6 s | 0.9 s | 1.5 s | new ahead |

| Collection | Live | New | Limit | |
|---|---|---|---|---|
| First product with a price, screens down | 0.6 | 1.0 | 0.8 | new fails |
| Products in the first 3 screens | 8 | 10 | 6 | ok |
| Longest stretch with nothing to buy | 0.5 | 2 | 1 | new fails |
| Headline and button readable | 1.6 s | 1.0 s | 1.5 s | new ahead |

| Product | Live | New | Limit | |
|---|---|---|---|---|
| Price in the first phone screen | no | yes (595 px) | yes | new ahead |
| Buy button in the first phone screen | no (1.6 down) | yes (790 px) | yes | new ahead |
| Something to buy on screen, share of scroll | 18 % | 30 % | | new ahead |
| Sticky bar | Add To Cart | Choose size | | both have one |

Share of home scroll with something to buy: live stops at 50 %, new 33 %. New store: 4 gates failed, 6 numbers behind live. Note: the probe files print a looser home limit (2 screens); the compare tool's category limits (1.7 and 1.5) are used above.

## What this category needs first
| Rule (playbook) | Live site | New store |
|---|---|---|
| Products early, two columns, prices (home first card by screen 1.5) | Cards from screen 1.5, 14 in 3 screens | First card at 2.8, a 2-screen run of intro text and tiles before it |
| Size confidence at the picker, in shopper words | "Size guide" link on cards; fit quiz buried; return wording contradicts itself (audit summary, item 5 and 8) | Size range and size-guide link on every card, "Find your fit" button, compression scale |
| Exchange rule stated near the buying moment, verbatim | Only in the footer; final-sale items not flagged on the page | "Most shapewear is final sale" line and returns link at the top of the collection, but the promises box sits at screen 2 on home |
| Choose by need and compression level | "Shop by Solution Area" tiles at screen 3 | Solution areas at screen 2, a 9 AM / 9 PM chooser at screen 3, compression bars on cards |

## The five fixes, ranked by Revamp PXL
PXL answers in order 1 to 11 (screen 1, noticed in 5 s, adds/removes, motivation/doubt, paid-click page, measured, customer voice, audit stumble, rule, fixes a gate, ease).

| # | Problem and measure | Fix as a move | PXL answers | Total |
|---|---|---|---|---|
| 1 | Collection: first product at 1.0 screens, limit 0.8 (live 0.6). The note, size guide, returns link, chips and filter fill screen 1 | Fold the description to one line. Keep "Most shapewear is final sale" and "What can and can't be returned" as one line. Put chips and filter in one sticky row. First card top by 0.8 | 1·2·2·1·1·1·0·0·1·3·2 | **14** |
| 2 | Home: first product at 2.8 screens, limit 1.7 (live 1.5). The hero text and promises come first | Cut the hero paragraph to one line plus button. Move the 9 AM / 9 PM chooser with its products straight under the hero. First card by 1.7 | 1·2·2·1·0·1·0·0·1·3·2 | **13** |
| 3 | Home: 2 screens with nothing to buy, limit 1.5 (live 1) | Merge the promises box and "Find your fit" into one 3-line strip after the first products (0.15). Solution-area tiles stay, in one swipe row | 0·2·2·1·0·1·0·0·1·3·2 | **12** |
| 4 | Collection: 2 screens with nothing to buy at screens 6.5 to 8.5, limit 1 (live 0.5). The compression scale and fabric blocks run after the grid | Move the compression scale up beside the grid as a compare strip after card row 4. Fabric becomes closed accordions. Add 3 sibling-collection tiles. Shorten the visible "needs client input" note to one line | 0·0·2·1·1·1·0·0·1·3·3 | **12** |
| 5 | Home: 6 products in the first 3 screens against 14 live | Show the first rail as 2 x 2 cards with quick add, not one swipe row. Target 8 or more by screen 3 | 0·2·2·1·0·1·0·0·1·0·2 | **9** |

Fixes 1 to 4 are "do now" (12 or more). Fix 5 is next round.

## Home page, proposed order (re-order and resize, not a redesign)
Current length 9.4 screens; proposed about 7.
| # | Section | Screens |
|---|---|---|
| 1 | Announcement bar (free shipping above ₹999) | 0.05 |
| 2 | Hero: the 9 AM / 9 PM headline, worn image, one "Shop bestsellers" button | 0.8 |
| 3 | "What does your day need": 9 AM / 9 PM chooser with 4 cards, price, quick add | 0.9 |
| 4 | Shop by solution area (Bust, Tummy, Waist, Hip), one swipe row | 0.6 |
| 5 | Trust strip: shipping, COD, exchange rule on bras, support, find-your-fit link | 0.15 |
| 6 | Airflow+ rail, 4 to 6 cards | 0.9 |
| 7 | "Your 9 PM plan" and what makes it different, each with a Shop link | 0.9 |
| 8 | Reviews: 4.7 from 2,708 on the strapless bodysuit (source: navigation.json) | 0.7 |
| 9 | Founder story (Kusha Kapila), brand lines, one button | 0.6 |
| 10 | Size help, 4 to 6 questions, closing "Shop bestsellers" | 0.9 |

The signature moment stays in the hero headline and the 9 AM / 9 PM chooser, now at screens 0 to 1.7, with products beside it.

## Keep
- Product page: price at 595 px, Add to bag at 790 px, headline readable at 0.6 s.
- Home headline and a button readable at 0.9 s (live has no readable headline: its hero is image text and rotates).
- Compression bars, size range and size-guide link on every collection card.
- Honest "final sale" line at the top of the collection; real photography of many body types.
- All product pictures painted on time (0 late) on every page.

## Questions for the owner
1. OK to cut the hero paragraph and put the 9 AM / 9 PM chooser straight under the headline?
2. Returns: are Long and Short Sleeve Bodysuits returnable, or final sale as the policy page says?
3. Compression level for the 10 untagged pieces: who confirms it?
