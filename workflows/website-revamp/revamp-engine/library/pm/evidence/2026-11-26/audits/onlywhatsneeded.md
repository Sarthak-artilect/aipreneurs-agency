> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `onlywhatsneeded.compare.md`. To act on it, run `/revamp-pm onlywhatsneeded` in the brand's own folder.

# PM audit: Only What's Needed · food-supplements · small-range (7 products, ₹699 to ₹3,899) · 2026-11-26

## Verdict
- **Sells on a phone: partly.** Product page and collection pass every gate. Home passes the buying gates but fails on length and held scroll.
- **Live site is ahead on:** showing the range early on home (6 products in 3 screens against 4) and a short page (5.3 screens against 17.7).
- **New store is ahead on:** price and buy button in the first screen of the product page, a readable headline in 0.3 s (live 1.8 s), no wide dead stretches, and proof placed beside the buy button.

## Live site against new store (phone, one screen = 844 px)
| Home | Live | New | Limit | Verdict |
|---|---|---|---|---|
| First product with a price, screens down | 1.1 | 0.2 | 1.7 | ok |
| 4th different product, screens down | 1.4 | 2.2 | 3 | ok, behind live |
| Products in first 3 screens | 6 | 4 | 4 | ok at the limit, behind live |
| Longest stretch with nothing to buy | 2.5 (fails) | 0.5 | 1.5 | ok |
| Scroll held in all, screens | 0 | **1.5** | 1 | **fails** |
| Page length, screens | 5.3 | **17.7** | 10 | **fails** |
| Headline and button readable | 1.8 s (fails) | 0.3 s | 1.5 s | ok |

| Collection | Live | New | Limit | Verdict |
|---|---|---|---|---|
| First product with a price, screens down | 0.3 | 0.8 | 0.8 | at the limit, behind live |
| Products in first 3 screens | 4 (fails) | 7 | 6 | ok |
| Longest stretch with nothing to buy | 0 | 0.5 | 1 | ok, behind live |
| Page length, screens | 1 | 9.5 | none | ok |

| Product | Live | New | Limit |
|---|---|---|---|
| Price in first screen | yes | yes | yes |
| Buy button in first screen | no (1.7 down) | yes (793 px) | yes |
| Headline and button readable | 1.9 s (fails) | 0.6 s | 1.5 s |

Notes: the length limit is 10 in the compare tool, 12 in the probe file and 9 in the playbook; 17.7 fails all three. The filmstrip shows screens 1 to 8 only, so I cannot judge screens 9 to 17.7 by eye. From screen 4 to 13.5 the only way to buy is the sticky bar (amber tiles); it carries a real button, so the tool counts it.

## What this category needs first
| Rule (playbook) | Live site | New store |
|---|---|---|
| Label truth and price in the first screen (§2.1, §4) | Photo and "24g protein per scoop", no price until screen 1.1 | Pack, "7 Critical Lab Tests Passed", Order Now ₹3,899 at 679 px |
| A proof the shopper can open, one tap from the button (§2.2) | Test stamps are pictures, deep in the page | "Check test reports" beside the button, a 7-test list, "if a batch fails it doesn't ship" |
| A chooser for whey, plant, yeast (§2.5) | None | "Which protein is mine?" at screen 3 |
| Home 9 screens or fewer, no stretch over 1.5 without a buy (§9) | 5.3 screens, but a 2.5-screen stretch | 17.7 screens; the sticky bar covers the stretch but the page is long |

## The five fixes, ranked by Revamp PXL
PXL order of answers: 1 screen 1 · 2 seen in 5 s · 3 adds or removes · 4 raises motivation or removes a doubt · 5 paid-click page · 6 measured · 7 customer voice · 8 recorded stumble · 9 rule · 10 fixes a gate · 11 ease.

| # | Problem and number | Fix (a move) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Only 4 products in 3 screens (live 6); the range is a swipe rail ("1 / 7") | Replace the rail with a two-column grid of 4 to 6 cards right under the trust strip. Shrink the hero from 0.9 to 0.7 screens so the first card row peeks on screen 1 | 1 | 2 | 2 | 1 | 0 | 1 | 0 | 0 | 1 | 3 | 2 | **13** |
| 2 | Home is 17.7 screens, limit 10; screen 4 on is explain and story | Merge "What's in" and "What's not" into one label block of about 1.8 screens with a buy button. Fold the 7 tests into one list. Cut the voted, factory and co-create material to one 1-screen story near the end, linking to Our Story | 0 | 0 | 2 | 1 | 0 | 1 | 0 | 0 | 1 | 3 | 2 | **10** |
| 3 | Collection first card at 0.8 screens, live 0.3 (playbook target 0.4) | Cut the title and intro to one line; put filter chips and sort in one sticky row so the first card starts at 0.4 | 1 | 2 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 3 | **10** |
| 4 | 1.5 screens of held scroll, limit 1, all in the label unfold | Keep the unfold, shorten the hold to 1 screen, and move it below the product grid | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 3 | 3 | **8** |
| 5 | Product page: the second product appears 9.2 screens down; the page is 11.4 screens | Lift the "other proteins" rail from the end to right after the lab proof, about screen 5 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 2 | **6** |

Verdicts: #1 do now; #2 to #4 next round; #5 park. None of these changes a gate number the new store passes.

## Home page, proposed order (about 9.5 screens)
| # | Section | Screens | Note |
|---|---|---|---|
| 1 | Offer bar, header, hero (pack, tests passed, Order Now ₹3,899) | 0.7 | Keep "Food meets democracy." as the line |
| 2 | Trust strip (7 tests, replacement, COD, UPI) | 0.2 | Only what the pages state |
| 3 | Product grid, 2 columns, 4 to 6 cards with price and quick add | 1.5 | First card row starts inside screen 1 |
| 4 | "Which protein is mine?" tiles | 0.6 | Links to the shop |
| 5 | Label proof: what's in, what's not, with a buy button | 1.8 | **Signature moment lives here**, held scroll 1 screen |
| 6 | The 7 tests and batch reports, with a button | 1.0 | |
| 7 | Ratings and reviews from the real counts | 0.7 | Only what `products.json` carries |
| 8 | Voted by you, one-screen story | 1.0 | 255,036 votes, from the source |
| 9 | FAQ, closing buy line | 1.0 | |
| 10 | Footer | 1.0 | |

## Keep
| What | Why it beats live |
|---|---|
| Hero with price and Order Now inside screen 1 | Live shows the price at 1.1 screens |
| Product page buy block | Live button at 1.7 screens, new at 0.9 |
| Proof next to the button: "Check test reports", tests passed, replacement and COD line | Live has these as pictures deep in the page |
| Chooser, 7 tests list, "Built by Votes" idea | The brand's own proof, in order: it reads as a story that sells |
| Sticky bar with a real button ("+ ADD 1 KG WHEY · ₹3,899") | Live has none on home |
| Fast first paint (0.3 s home, 0.6 s product) | Live 1.8 s and 1.9 s |

## Questions for the owner
1. Shorten the education and story run from 17.7 to about 9.5 screens, moving the rest to Our Story?
2. Do the real reviews exist in text (taste, mixing)? `products.json` has ratings only.
3. Do ads land on home or on the product page? If product, home matters less than the 4 fixes above.
