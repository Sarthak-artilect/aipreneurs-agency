> Written by the PM agent on the Sonnet tier, 2026-11-26, from the measurements in this folder. Its tables were judged a few hours before two gate changes: page length became a guide (not a limit), and a small range may hold 1.5 screens of scroll. The current judgement is in `silwer.compare.md`. To act on it, run `/revamp-pm silwer` in the brand's own folder.

# PM audit: Silwer · footwear (comfort, older buyers) · small-range, 5 products · 2026-11-26

Phone 390 × 844. One screen = one phone screen. Probe files: `audit/sell-probe/`.

## Verdict
- **Partly sells.** The product page passes (price and "Choose your size" in screen 1). Home and collection fail 8 gates.
- **Live site is ahead on:** no scroll held on home (0 vs 1 screen); something to buy on screen for 64% of the collection scroll (new: 33%).
- **New store is ahead on:** home shows 6 products and prices (live: 0); price and buy button in the product's first screen (live: neither); sticky bar with price.

## Comparison (from sell-compare)
| Home | Live | New | Limit |
|---|---|---|---|
| First product with a price, screens down | none | 0.3 (a hero button, see note) | 1.2 |
| 4th product, screens down | none | **3.8** | 3 |
| Products in first 3 screens | 0 | **1** | 4 |
| Longest stretch with nothing to buy | 13 | **6** | 1.5 |
| Scroll held before the products | 0 | **1** | 0 |
| Page length, screens | 14.5 | **11.6** | 9 |

| Collection | Live | New | Limit |
|---|---|---|---|
| First product with a price, screens down | 1.0 | 0.6 | 0.9 |
| Products in first 3 screens | 3 | **5** | 6 |
| Longest stretch with nothing to buy | 2.5 | **4** | 1 |

| Product | Live | New | Limit |
|---|---|---|---|
| Price in first screen / buy button in first screen | no / no | yes / yes | yes |

**Number to doubt:** the home "first product 0.3 screens" is the hero button "Shop Active · ₹5,499". In the filmstrip the first real product card is "All five styles", at about screen 3.8. The shopper sees one price, not a range. Collection "6 cards" cannot be met by a 5-shoe range; all 5 are in screens 1 to 2, so the playbook rule (every model visible) is met.

## What this category needs first
| Rule (footwear playbook) | Live site | New store |
|---|---|---|
| Hero is the bestseller with price and a button; every model a card inside 3 screens (§3.5) | no price anywhere on home | hero has price; 1 card in 3 screens (the other 4 at 3.8) |
| Size certainty and free exchange at the picker (§2 #1, #2) | sizes at 1.3 screens, size 11 cut off (audit) | sizes at 0.9 with "true to size" line; exchange line sits below the buttons |
| Comfort shown as parts, no scroll-pinned shoe before price and picker (§8, §11) | plain scroll, parts as stacked photos | parts shown, but a 1-screen pinned take-apart sits before the range |
| Story and founder in the last third, 0.6 screen at most (§3.1 row 10) | story from screen 3 | story at screens 6 to 8; 6 screens with nothing to buy |

## The five fixes, ranked by Revamp PXL
PXL answers run in question order 1 to 11 (screen 1, noticed in 5 s, adds/removes element, motivation/step, paid-click page, measured, customer voice, reviewer stumble, rule source, fails a gate, ease).

| # | Problem and number | Fix (a move) | PXL answers | Total |
|---|---|---|---|---|
| 1 | Only 1 product in the first 3 screens; 4th at 3.8 (limit 3) | Move "All five styles" (2 × 3 cards, price, rating, quick add) up to start at about screen 1.0, right after a 0.2 trust strip. The Active/Ease chooser follows it | 0·2·2·1·0·1·0·1·1·3·2 | 13 |
| 2 | 1 screen of scroll held before the range (limit 0); Playbook §11 bans it | Remove the hold. The take-apart plays once on its own in the hero and again on tap; the labelled parts become a normal in-flow block | 1·2·2·1·0·1·0·0·1·3·2 | 13 |
| 3 | 6 screens with nothing to buy, screens 4 to 10 (limit 1.5) | Add a buy row ("Shop Active · ₹5,499 / Shop Ease · ₹4,299" plus the exchange line) after the parts block and after reviews; every block over 1 screen ends in a button | 0·0·2·1·0·1·0·1·1·3·1 | 10 |
| 4 | Home 11.6 screens (limit 9) | Cut: "Version 8" story to 3 lines, founders to one row, reviews to 3 verbatim; target 8 screens | 0·0·0·1·0·1·0·0·1·3·1 | 7 |
| 5 | Collection: 4 screens with nothing to buy, screens 2 to 6 (limit 1) | Put the two buy buttons right under the "Active or Ease?" heading, cut the tester block to 0.5 screen, keep size help as a short card | 0·0·2·1·1·1·0·0·1·3·2 | 11 |

Fix 4 (7) is parked unless it falls out of fixes 1 to 3; its length target is a result of the order below. Fix order for the build: 1, 2, 5, 3, 4.

## Home page, proposed order
Blueprint = footwear §3.1, adapted to Silwer's existing sections. Sum about 7.8 screens.

| Order | Section | Screens |
|---|---|---|
| 1 | Announcement and header (exchange, free delivery, COD ₹199) | 0.1 |
| 2 | Hero: "For the Seasoned.", shoe, Active price button, Ease price button, proof line | 0.8 |
| 3 | Trust strip: delivery, 10-day exchange, COD, warranty | 0.2 |
| 4 | All five styles: cards with price, rating and count, quick add | 1.3 |
| 5 | Active or Ease: two cards, "best for", two buy buttons | 0.9 |
| 6 | Seven parts of the shoe, labelled, in flow, with a button | 1.0 |
| 7 | Reviews and expert voices, 3 verbatim | 1.0 |
| 8 | Buy row and exchange line | 0.4 |
| 9 | Founders and Version 8, short, with "Our story" link | 0.9 |
| 10 | Size help, WhatsApp, FAQ, footer | 1.2 |

Signature moment lives in row 2: the take-apart, which plays itself once and responds to a tap. It never holds the scroll.

## Keep
| Already better than live |
|---|
| Price, rating and quick add on every card (live: 0 cards, 0 quick adds) |
| Sticky bar with both prices on home and collection (live: none) |
| Product first screen: price, colours, sizes, "Choose your size" at 0.9 screen |
| Readable text and headline by 0.4 s (live 0.7 s); shorter home (11.6 vs 14.5) |

## Questions for the owner
1. Take-apart: OK for it to play once by itself and on tap, instead of holding the scroll?
2. Can we show the foot-length size chart in cm at the size picker? (the source has none)
3. Placeholders still open: founder and expert photos, wording of the signup line. Who supplies them?
