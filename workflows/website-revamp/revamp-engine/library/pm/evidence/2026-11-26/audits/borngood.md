> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `borngood.compare.md`. To act on it, run `/revamp-pm borngood` in the brand's own folder.

# Born Good · home-care-consumables · mid-catalogue (55 products) · 2026-11-26

## Verdict
- **Sells on a phone: partly.** Collection and product pages pass every gate. Home fails two (too long, held scroll) and gives a real shelf of bottles late.
- **Live site is ahead on:** home length (5.5 vs 15.4 screens), no held scroll, side-by-side bottles on home, a shorter dead stretch on the collection page.
- **New store is ahead on:** price and buy button inside the first screen of the product page, sticky buy bar, per-litre and per-load prices, speed to first headline (0.4 s vs 2.5 s).

## Home
| Number | Live | New | Limit | Result |
|---|---|---|---|---|
| First product with price (screens down) | 1 | 0.2 | 1.7 | ok |
| Products in first 3 screens | 22 | 4 | 4 | behind live |
| Longest stretch with nothing to buy | 2 | 1.5 | 1.5 | ok |
| Scroll held in all (screens) | 0 | 2.3 | 0 | FAILS |
| Page length (screens) | 5.5 | 15.4 | 10 | FAILS |
| Headline and button readable (s) | 2.5 | 0.4 | 1.5 | ok |

## Collection
| Number | Live | New | Limit | Result |
|---|---|---|---|---|
| First product with price (screens) | 1.1 | 0.7 | 0.8 | ok |
| Products in first 3 screens | 8 | 7 | 6 | ok |
| Longest stretch with nothing to buy | 0.5 | 1 | 1 | behind live |
| Page length (screens) | 6 | 10.5 | none | ok |

## Product
| Number | Live | New | Limit | Result |
|---|---|---|---|---|
| Price in first screen | no | yes (513 px) | yes | ok |
| Buy button in first screen | no (1.5 down) | yes (737 px) | yes | ok |
| Scroll held (screens) | 0 | 0 | 0 | ok |

**Two numbers that look wrong against the filmstrips.** (1) Live "22 products in the first 3 screens" counts cards inside sideways carousels; the filmstrip shows 2 to 6 on a screen, so the live lead is smaller than 22 vs 4. (2) New "4 products in the first 3 screens" and "4th product at 0.2 screens" are the four slides of one hero (pager 01 to 04), not four bottles side by side. The first real side-by-side shelf starts about 2.4 screens down (probe scroll step 1988 px). Read the home gate as failing on shelf timing, not just count.

## What this category needs first
| Rule (playbook) | Live site | New store |
|---|---|---|
| Buyable bottles inside the first 2 screens, at least 4 cards in 3 screens (§2, §9) | Bottles from screen 1 (1.0 down); 6 cards visible in screen 2 | One hero bottle at 0.2; the shelf of bottles about 2.4 down |
| Replenish: pack sizes and price per litre on every pack (§2 #2, #3) | Sale and cut prices, 5 L cans on home; no per-litre price seen | ₹/load and ₹/L computed on cards and product tiles; refill ladder on product |
| Home at most 9 screens, no stretch over 1.5 screens without a product or button (§9) | 5.5 screens; one stretch of 2 | 15.4 screens; stretches of 1.5, and 3.5 if the sticky bar is ignored |
| No pinned or held scroll on a phone, no story before the first rail (§8, §11) | 0 held | 2.3 screens held, in the opening hero |

## The five fixes (Revamp PXL: answers 1 to 11, total of 17)
| # | Problem and number | Fix | PXL answers | Total |
|---|---|---|---|---|
| 1 | Shelf of bottles starts ~2.4 screens down; only 4 "cards" in 3 screens (limit 4, real count lower) | Hero shrinks to 0.55 screens; bestseller rail (6 to 8 cards, price, per-litre, Add) goes right under it, then the job chips. Nothing else moves above it | 1,2,2,1,0,1,0,0,1,3,2 | 13 |
| 2 | Scroll held 2.3 screens, limit 0 (rule: no pinned sections on a phone) | On phones the hero bottle swap runs by tap or swipe on the dots, never by holding the page. Desktop keeps its hold below screen 1 | 1,2,0,1,0,1,0,0,1,3,2 | 11 |
| 3 | Home is 15.4 screens, limit 10 (playbook 9) | Cut or merge the story blocks in screens 3.4 to 5.4 and 6.4 to 7.4 (probe: no products there) into the proof block; target 9 or less | 0,0,2,1,0,1,0,0,1,3,1 | 9 |
| 4 | First-screen buy button sits at 761 to 809 px of 844 and the probe marks it covered; price at 794 px | Hero text block shortened so price and Add sit above 700 px, with a thumb gap before the screen edge | 1,2,0,1,0,1,0,0,1,0,2 | 8 |
| 5 | Collection stretch of 1.0 screens with nothing to buy (live 0.5); "which detergent is mine" block is about 1 screen of text | Shorten the chooser to a 5-column compare table, 0.6 screens, and put 2 product cards under it | 0,0,2,1,1,1,0,0,1,0,2 | 8 |

Fix 1 is "do now" (12 or more); fixes 2 to 5 are "next round" (8 to 11), though fix 2 clears a failed gate and should ship with fix 1. None breaks a gate.

## Home page, proposed order (screens)
| Order | Section | Screens |
|---|---|---|
| 1 | Announcement bar and header (real offer: free shipping above ₹299) | 0.13 |
| 2 | Hero, static on phone: category headline, rating line, one bottle with price and Add | 0.55 |
| 3 | Shop-by-job chips (Laundry, Floor, Kitchen, Bathroom, Refills) | 0.3 |
| 4 | Bestseller rail: 6 to 8 cards with per-litre price and rating | 1.0 |
| 5 | Trust strip: dispatch, replacement if damaged, certificate facts as sourced | 0.2 |
| 6 | Trial pack or bundle, saving computed from listed prices | 0.8 |
| 7 | Value packs and refills rail | 0.8 |
| 8 | Proof: USDA 72% BioBased and Bureau Veritas, 3 reviews, story folded in here | 1.0 |
| 9 | Reviews (2,976 across the store, from the audit) | 0.8 |
| 10 | Story, FAQ, email capture, closing button | 1.0 |

Total about 6.6 screens. Section names come from the blueprint; keep each one only if the store already has it. **Signature moment:** the hero bottle swap (laundry, floor, kitchen) and the big "laundry" wave type, inside section 2, played on screen load and on tap, never held. Product and price share that first screen.

## Keep
| New store already does better |
|---|
| Price and buy button in the first screen of the product page (live: neither, buy 1.5 down) |
| Sticky buy bar with a real button on home and product (live: none) |
| Price per load and per litre computed from listed prices; refill ladder under the buy box |
| Delivery, returns and payment box right under the product button |
| Headline readable at 0.4 s (live 2.5 s); collection first product at 0.7 screens (live 1.1) |
| Visible placeholders for facts the owner must supply (pincode check, Bureau Veritas report) |

## Questions for the owner
1. Which product or page do your ads send people to today?
2. Can you send the arrival-time rule per pincode and the Bureau Veritas report, so two placeholders can be removed?
3. When home is cut from 15 to about 7 screens, which story blocks matter most to you?
