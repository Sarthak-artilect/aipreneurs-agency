> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `pureflow.compare.md`. To act on it, run `/revamp-pm pureflow` in the brand's own folder.

# PureFlow · PM audit · wellness-single-hero · small range (9 products, ₹549 to ₹6,499) · 2026-11-26

## Verdict
- **Sells on a phone: partly.** Product page and collection sell well; the home page hides the range behind a pinned screen and a very long page.
- **Live site is ahead on the home page:** 6 products inside 3 screens (new: 1), second product 1.4 screens down (new: 3.7), page 9.6 screens long (new: 17.3), no held scroll.
- **New store is ahead on the product page:** price and buy button on screen 1 (live: button 1.7 screens down), and the first product is 0.2 screens down on home.

## Live site against the new store (phone 390 × 844, one screen = 844 px)
| Home | Live | New | Limit | Result |
|---|---|---|---|---|
| First product with price, screens down | 1.4 | 0.2 | 1.2 | new ok |
| Products in the first 3 screens | 6 | 1 | 1 | live ahead |
| Second product, screens down | 1.4 | 3.7 | n/a | live ahead |
| Longest stretch with nothing to buy | 6.5 | 2.5 | 1 | both fail, new shorter |
| Scroll held before the products | 0 | 0.5 | 0 | new fails |
| Page length, screens | 9.6 | 17.3 | 10 | new fails |

| Collection | Live | New | Limit | Result |
|---|---|---|---|---|
| First product, screens down | 0.7 | 0.6 | 0.8 | both ok |
| Products in the first 3 screens | 9 | 6 | 2 | live ahead, both pass |
| Stretch with nothing to buy | 0 | 0.5 | 1 | both ok |

| Product page | Live | New | Limit |
|---|---|---|---|
| Price on the first screen | no | yes | yes |
| Buy button on the first screen | no (1.7 down) | yes | yes |
| Buy bar follows the shopper | none | "Add to bag · ₹749" | n/a |

Number checks against the filmstrips: the live "Rs.999" first price is the crossed-out price; the cards read "From Rs.749". The live "6 products" are one sideways rail (about 2.5 cards in view). The new store's sticky bar on home reads "Find yours ↗ (live site, not in this preview)": the tool counts it as a link, not a buy button, and that is true.

## What this category needs first
| Rule (playbook) | Live site | New store |
|---|---|---|
| §3.1 Home is a landing page: product, price, pack choice before any story | Product row on screen 2, but 6.5 screens of mood and reviews after it, no buy bar | Hero button with price on screen 1, then a held "FLOW" screen and mood chapters before a second product |
| §9 Home 9 screens at most, no dead stretch over 1 screen (sticky bar counts) | 9.6 screens, 6.5 dead | 17.3 screens, 2.5 dead from screen 8.5 |
| §9 No held scroll before the buy box | 0 | 0.5 screens held (the FLOW wordmark) |
| §3.3 Product: name, price, buy button inside screen 1 | Price 31 px below it, button 1.7 down | Yes, with a sticky bar |

## The five fixes, ranked by Revamp PXL (answers 1 to 11 in order, total of 17)
| # | Problem and number | Fix as a move | PXL answers | Total |
|---|---|---|---|---|
| 1 | 0.5 screens of scroll held before the second product (limit 0); screen 2 shows nothing to buy | Cut the held FLOW screen. Play the wordmark once as a short reveal inside the range band (0 held, 0.4 screen) | 0·2·2·1·1·1·0·1·1·3·2 | **14** |
| 2 | Sticky bar sends the visitor to the live site; 2.5 screens (8.5 to 11) with nothing to buy | Make the bar "Add to bag · ₹749" for the Pro strips, from the moment the hero button leaves the screen, on home and collection | 1·2·0·1·1·1·0·0·1·3·3 | **13** |
| 3 | Second product is 3.7 screens down (live 1.4); 1 product in 3 screens (live 6); range is a sideways rail | Directly under the hero: a 2-up grid of four products (Pro strips, Mouth tape, Nasal strips, Junior): picture, name, price, per-strip price, + Add | 0·2·2·1·1·1·0·1·1·0·2 | **11** |
| 4 | Product pictures show no name or price on the big photos: the three PERFORM, BREATHE, RECOVER photos take about 1 screen each; the product card sits in a small row below | Make each photo a tappable tile that carries product name, price and a "Shop" tap, inside the picture; shrink each to 0.4 screen | 0·2·0·1·1·1·0·1·1·0·3 | **10** |
| 5 | Page 17.3 screens (limit 9, live 9.6) | Fold the three chapters into one "Pick by need" row; trim reviews and FAQ to one screen each | 0·0·2·1·1·1·0·1·1·3·1 | **10** |

Fixes 1 and 2 are "do now" (12 or more). Fixes 3, 4 and 5 are "next round" by score; 3 and 4 answer what the owner asked about ("pictures do not show where the products are listed"), so build 3 and 4 in the same pass. None of the three is blocked by a gate.

## Home page, proposed order (the sections the new store already has, re-ordered and resized)
| # | Section | Screens |
|---|---|---|
| 1 | Announcement bar and header | 0.15 |
| 2 | Hero: H1, pack, 5012 reviews, "Shop Pro Nasal Strips · from ₹749" | 0.85 |
| 3 | The range: 2-up grid of four products with price, per-strip price, + Add | 1.3 |
| 4 | Signature: the FLOW wordmark band, reveal once, nothing held | 0.4 |
| 5 | "Which one is yours?" 5-question guide | 0.8 |
| 6 | Proof: Shark Tank India, review count, doctors named in the source | 0.9 |
| 7 | Pick by need: PERFORM, BREATHE, RECOVER as three tappable product tiles | 1.2 |
| 8 | Bundles (The Holy Combo, Shark Sleep Bundle) with real savings | 0.7 |
| 9 | Reviews and FAQ, one screen each, with an Add button between them | 1.3 |
| 10 | Closing buy row and footer | 0.8 |

Total about 8.4 screens. The filmstrip stops at screen 8 of 17, so sections after it were not seen; place them by name into rows 9 and 10 or cut them. The signature lives at row 4, right after the first products, so the look is kept and no scroll is held.

## Keep (new store already better)
| What | Number |
|---|---|
| Home headline names the product and carries a price button on screen 1 | 0.2 screens down; live opens on "As Seen on Shark Tank India" with a button below the first screen |
| Product page buys on screen 1, with a buy bar | Live: button 1.7 screens down, no bar |
| Pictures arrive on time on every page | 11 of 11 home, 12 of 12 collection |
| Headline readable fast | 0.4 s home, 0.2 s collection (live 1.1 s, 0.7 s) |
| Per-strip price on cards (₹36.66 and ₹35.54) and a quiz link | not on the live cards |

## Questions for the owner
1. "Pictures do not show where the products are listed": do you mean (a) the big mood photos, (b) the sideways range rail, or (c) the missing product list on home?
2. Should home lead with the Pro strips alone, or with the four-product grid first?
3. May the held FLOW screen become a short reveal that does not hold the scroll?
