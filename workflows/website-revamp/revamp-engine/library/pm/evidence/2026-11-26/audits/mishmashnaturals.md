> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `mishmashnaturals.compare.md`. To act on it, run `/revamp-pm mishmashnaturals` in the brand's own folder.

# PM audit: Mishmash Naturals · beauty and cosmetics (kids' care, the buyer is a parent) · mid-catalogue · 2026-11-26

## Verdict
- **Sells on a phone: partly.** Collection and product pages pass every gate; the home page fails 6 of 9.
- **Live site is ahead on the home page:** 12 products in the first 3 screens against 2, and no held scroll. Live also gets the product page's buy button wrong (1.7 screens down).
- **New store is ahead on:** first product and price at 0.3 screens, a headline a parent can read in 0.3 s, a buy bar on the product page, and something to buy on screen for 46% of the home scroll (live 18%).

## Sell path: live site against the new store (phone, one screen = 844 px)
| Home | Live | New | Limit | Result |
|---|---|---|---|---|
| First product with a price (screens down) | 0.9 | 0.3 | 1.7 | ok |
| 4th different product (screens down) | 0.9* | 4.1 | 3 | **new fails** |
| Products in first 3 screens | 12* | 2 | 6 | **new fails** |
| Longest stretch with nothing to buy (screens) | 6.5 | 4.5 | 1.5 | **both fail** |
| Scroll held before products / in all (screens) | 0 / 0 | 1.7 / 1.7 | 0 / 1 | **new fails** |
| Page length (screens) | 9.7 | 14.6 | 10 | **new fails** |
| Pictures blank after 1.5 s · headline readable | 0 · 0.8 s | 0 · 0.3 s | 0 · 1.5 s | ok |

| Collection | Live | New | Limit | Result |
|---|---|---|---|---|
| First product (screens down) · products in first 3 screens | 0.7 · 10 | 0.7 · 10 | 0.8 · 6 | ok |
| Longest stretch with nothing to buy | 1.5 | 0.5 | 1 | live fails, new ok |
| Page length · scroll held | 8.6 · 0 | 11.5 · 0 | no limit · 0 | ok |

| Product | Live | New | Limit | Result |
|---|---|---|---|---|
| Price in first screen | yes | yes | yes | ok |
| Buy button in first screen | no (1.7 down) | yes | yes | live fails, new ok |
| Scroll held · headline readable | 0 · 0.9 s | 0 · 0.3 s | 0 · 1.5 s | ok |

*Live "4th product at 0.9" and "12 in 3 screens" look generous. The filmstrip shows screen 1 with nothing to buy and only two cards at its bottom edge; the other cards sit in the sideways Best Seller rail. Live reach is a little worse than printed. The new store's home filmstrip holds only the first-screen tile, so its numbers come from `home.json`.

## What this category needs first (kids' care, playbook §2c, §3.1, §9)
| Rule | Live site | New store |
|---|---|---|
| Safety proof and age range on the first screen | First screen is a wordless video; the expert (Dr. S.P. Singh) appears at screen 5 | H1 "Kids Want To Play. Parents Want Safety." and "play-safe makeup for kids 3-14" on screen 1; no tested-by name yet |
| First products by screen 1.5, at least 6 cards in 3 screens | First cards at 0.9, then 12 | First product at 0.3 but only 2 cards in 3 screens; the grid starts after screen 3 |
| No stretch over 1.5 screens without something to buy | 6.5 (screens 2.0 to 8.5) | 4.5 (screens 4.7 to 9.2); the sticky bar is a link, not a buy button |
| No held scroll on a phone (kids: 1 screen at most on any size) | 0 | 1.7 held before a second product |

## The five fixes, ranked by Revamp PXL (answers for questions 1 to 11)
Question 5 is 0 on every home fix: we do not know that the ads land on home.

| # | Problem and measured number | Fix (a move) | PXL answers 1-11 | Total |
|---|---|---|---|---|
| 1 | Scroll is held 1.7 screens before a second product (gate 0 before, 1 in all; playbook rule 20: none on phones) | On a phone, drop the hold on the hero-to-story section; keep it on laptop only, 1 screen at most, after the first grid | 0·2·2·1·0·1·0·0·1·3·3 | **13** |
| 2 | Only 2 products in the first 3 screens (need 6); 4th product at 4.1 (limit 3); live shows 12 | Move the bestseller grid (8 cards, rating, price, quick add) to sit directly under the hero; cut what sits between | 0·2·2·1·0·1·0·0·1·3·2 | **12** |
| 3 | First buy button 2.2 screens down; live 1.2. Hero buttons are links, and the sticky bar is not a buy button | Make "just the 5-piece kit · ₹1,998" a real Add to bag; keep "Shop the set with their name" as the link, since it needs a name | 1·2·2·1·0·1·0·0·1·0·3 | **11** |
| 4 | 4.5 screens with nothing to buy (limit 1.5); live 6.5 | Close every story and proof block with a Shop button or a 3-card strip, so no stretch passes 1.5 | 0·0·2·1·0·1·0·0·1·3·2 | **10** |
| 5 | Page is 14.6 screens (limit 10); live 9.7 | Merge story, expert and stall proof into the sections below; cut to about 7 to 8 screens | 0·0·2·0·0·1·0·0·1·3·1 | **8** |

Fixes 4 and 5 shrink by themselves once 1 and 2 are done; re-measure before building them. No lift is promised.

## Home page, proposed order (re-ordered and resized; nothing redesigned)
| # | Section | Screens |
|---|---|---|
| 1 | Offer bar and header (one gift value, see question 1) | 0.12 |
| 2 | Hero: H1, age line, the name pouch, kit add, rating, "As Seen on Shark Tank India" | 0.95 |
| 3 | Need chips: Makeup · Personal care · Kits · Gifts (live has 3 tabs) | 0.15 |
| 4 | Bestseller grid, 8 cards, quick add | 1.6 |
| 5 | Trust strip: 1-2 day dispatch, exchange if damaged within 48 hrs, Ayush line, verbatim from source | 0.25 |
| 6 | Signature moment (the personalised pouch reveal), no hold on phone, Shop button in view | 0.8 |
| 7 | Kits and offers with the saving worked out | 0.8 |
| 8 | Parent reviews with the child's age, plus the 3 experts, ending on a Shop strip | 1.0 |
| 9 | Why we exist (Problem / Need / Mishmash Way) and the founder, 60 words | 0.9 |
| 10 | FAQ, WhatsApp and closing button | 0.6 |

About 7.2 screens, against 14.6 today. **Signature moment:** keep the look in the hero object (the pouch) and in section 6, after the first grid, so it never sits between a parent and a product.

## Keep
| Keep | Evidence |
|---|---|
| Headline in words, with age range, readable in 0.3 s (live opens on a video, 0.8 s, no headline) | home.json |
| First product and price at 0.3 screens | home.json |
| Product page: price and buy button in screen 1 (live: 1.7 down) | product.json |
| Collection: nothing-to-buy stretch 0.5 (live 1.5) | collection.json |
| Priced buttons and ratings with counts, 4.7 (137) and 4.9 (310) | home.jpg |

## Questions for the owner
1. Gift offer: the live bar says "₹699" and the old audit saw "₹599" in a video. Which is true?
2. Where do your Meta ads land: a kit page, the shop, or home? The playbook sends kit ads to the kit page.
3. Can the 5-piece kit go straight into the bag, with the named pouch kept as a separate route?
