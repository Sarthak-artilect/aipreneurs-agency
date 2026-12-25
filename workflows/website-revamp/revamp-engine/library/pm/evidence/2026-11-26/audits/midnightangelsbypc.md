> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `midnightangelsbypc.compare.md`. To act on it, run `/revamp-pm midnightangelsbypc` in the brand's own folder.

# PM audit: MidNight Angels by PC · apparel-fashion (sleepwear and loungewear) · wide-catalogue · 2026-11-26

## Verdict
- **Sells on a phone: partly.** The product page and the collection pass every number. The home page fails 4 of 9: the first product is 2.3 screens down (limit 2) and only 2 products show in the first 3 screens (need 8).
- **Live site is ahead on the home page:** a product on screen 0.7 and something to buy on every screen. The new store has a 2.5-screen stretch (screens 6 to 8.5) with nothing to buy.
- **New store is ahead on the product page and speed:** buy button at 562 px (live: 1.4 screens down), headline readable in 0.6 s (live 2.0 s), quick add on 26 of 32 collection cards (live: none).

## Live site against new store (390 × 844 phone, one screen = 844 px)
**Home**
| Number | Live | New | Limit | |
|---|---|---|---|---|
| First product with a price, screens down | 0.7 | 2.3 | 1.7 | live ahead |
| 4th different product, screens down | 0.7 | 3.6 | 3 | live ahead |
| Products in the first 3 screens | 26 | 2 | 8 | live ahead |
| Longest stretch with nothing to buy, screens | 0 | 2.5 | 1 | live ahead |
| Page length, screens | 11.7 | 9.8 | 10 | new ahead |
| Headline and button readable, seconds | 2.0 | 0.6 | 1.5 | new ahead |

**Collection:** first product 0.6 / 0.8 (limit 0.8) · products in first 3 screens 14 / 14 (need 6) · no empty stretch · all pass.
**Product:** price in screen 1 yes / yes · buy button in screen 1: live no (1.4 down), new yes · headline readable 1.7 s / 0.6 s.
Sticky bar: live none; new "Open bag" on home, "Add to bag · ₹1,799" on product.

**A number to doubt:** the home filmstrip shows a buyable chip in the first screen ("Pretty Gangsta · ₹1,799 · Add +", inside the hero). The tool does not count it as a product card, so "2.3 screens" and "2 cards" are slightly harsh (the card count would be 3). The 2.5-screen empty stretch and the fail on cards are real: screens 3 to 4 do sell (2 cards), the rest is story.

## What this category needs first
| Rule (apparel playbook) | Live site | New store |
|---|---|---|
| A product grid early: first card by screen 1.5, 6 or more cards in 3 screens (§2 lever 3, §9) | Card at 0.7, 26 cards in 3 screens, no quick add | Card at 2.3, 2 cards; 4 of 10 home cards have quick add |
| Size confidence at the picker (lever 1, §3.3) | Size info inside closed tabs | Size buttons S to 3XL, "Size guide", "Model wears S"; model height still a visible placeholder |
| The real exchange and delivery rule beside the button (lever 2, §11) | Says "Easy Returns"; the policy is store credit only | "15-day returns as store credit", COD ₹150, shipping times, verbatim under the button |
| Product first screen: name, price, buy button (§4) | Price 782 px, button 1.4 screens down | Price at 406 px, button at 562 px, size buttons, buy bar from load |

## The five fixes, ranked by Revamp PXL
PXL answers in order Q1 to Q11 (screen 1 · seen in 5 s · adds or removes · motivation · paid-click page · measured · customer voice · real stumble · rule · fixes a gate · ease).

| # | Problem and number | Fix (a move) | PXL answers | Total |
|---|---|---|---|---|
| 1 | First product 2.3 screens down, only 2 cards in 3 screens, 4th product 3.6 down | Add a Bestsellers rail of 8 cards (photo, name, price, rating, quick add) straight under the category tiles. It becomes screen 2, ahead of the SLEEP and SLAY chapters | 0 2 2 1 0 1 0 0 1 3 2 | **12** |
| 2 | 2.5 screens in a row with nothing to buy (screens 6 to 8.5: print story, founders, offers, FAQ) | Cut the stretch to 1 screen or less: give each block a shop button or a 4-card rail, shorten the print story and founders, move the FAQ to the end | 0 2 2 1 0 1 0 0 1 3 2 | **12** |
| 3 | Quick add on 4 of 10 home cards (collection: 26 of 32) | Quick add (size sheet, then bag) on every home card, same as the collection | 0 2 2 1 0 1 0 0 1 0 2 | 9 |
| 4 | The hero chip is the only product in screen 1 and the tool cannot read it as a card | Make it a full card: name, price, rating, size or Add, so screen 1 holds one real product | 1 2 0 1 0 1 0 0 1 0 3 | 9 |
| 5 | Home is 9.8 screens (playbook limit 9); the shipping, returns and COD cards repeat on screens 1 to 2 | Merge them into one trust strip of 4 facts (0.15 screen); drop the repeats | 1 0 2 0 0 1 0 0 1 0 3 | 8 |

Fixes 1 and 2 together clear all 4 failed home gates. Nothing to change on the collection or product page.

## Home page, proposed order
Re-ordered and resized, not redesigned. Total about 7.1 screens.
| # | Section | Screens |
|---|---|---|
| 1 | Announcement bar (free standard prepaid shipping) | 0.05 |
| 2 | Hero: SLEEP / Pretty Gangsta, H1 in words, one button "Shop women's PJs · 77", product card inside | 0.9 |
| 3 | Shop by who and what: For her, T-shirt PJs, Matching, Couple, Kids, For him (6 tiles, about 190 of 252 pieces) | 0.6 |
| 4 | Bestsellers rail, 8 cards, quick add | 1.0 |
| 5 | One trust strip (shipping, 15-day store credit, COD ₹150, dispatch) | 0.15 |
| 6 | SLAY: T-shirt PJs rail, 6 cards | 0.9 |
| 7 | MATCH: family matching rail with the Just me / + Mini pick | 0.9 |
| 8 | What makes it different: pure cotton, hand drawn prints, no shrinkage, each with "Shop this" | 0.6 |
| 9 | Reviews and Shark Tank proof (real counts only) | 0.6 |
| 10 | Founders, 3 lines, a shop button beside it; then FAQ and closing "Shop bestsellers" | 1.4 |

**Signature moment:** the SLEEP, SLAY, MATCH chapter words stay as the big headings on top of rows 6 and 7, and SLEEP stays in the hero. They sit on top of products and never in front of them.

## Keep
- Product page: price, buy button and size buttons all in screen 1; buy bar with price; policy lines verbatim.
- Collection: 32 cards, 26 with quick add, first card at 0.8, none late to paint.
- Headline and button readable in 0.6 s; no pinned scroll anywhere (0 screens, every page).
- "Make it a Match" pick (Just me / + Mini) with real ₹1,299 mini price.

## Questions for the owner
1. Hero: keep the evergreen Pretty Gangsta, or lead with the Christmas drop as the live site does (its home opens on "Christmas PJs")?
2. Review counts in `products.json` are empty; the only counts seen are Sardines 7, Baddie 4, Pretty Gangsta 1. Send your best-seller list for the rail?
3. Model height, payment marks and the founders' photo are still placeholders. Can you send them?
