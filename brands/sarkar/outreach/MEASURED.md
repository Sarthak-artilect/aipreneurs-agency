# Sarkar: measured on 29 Nov 2026

Everything the deck and the audit page claim was measured on this date, on a phone-size screen (390 × 844, iPhone browser identity), read-only. Raw files are in `probe/` (`*-live.*` is sarkar.store; the others are the hosted preview, sarkar-revamp-preview.vercel.app). Both were read over the network from the same machine, so the two columns are like for like.

| What | Live store | Hosted preview | Source |
|---|---|---|---|
| Home, first screen | A Black Friday banner ("Sale ends today", a countdown). No parfum, no price | Four parfums (Throne, Regal, Noble, Orion), each with price and Add to cart | frames in `probe/home-live.jpg`, `probe/home.jpg` |
| Home, parfums to buy on the first screen | 0 | 4 | `metrics.cards.first1` |
| Home, first product with a price | 1.1 screens down (Gambit) | 0.5 screens (Throne) | `metrics.firstProduct.screens` |
| Home, products that can be added to the cart | 2 on the whole page (Gambit, Crest) | 16 | `metrics.cards.total` |
| Home, longest stretch with nothing to buy | 4.5 screens (screens 3 to 7.5): Throne, Orion, Noble, Regal as pictures with "Explore" only | 1 screen | `metrics.longestNoSell` |
| Orion, price and Add to cart | Price at 682 px; Add to cart at 804 px and in a bar fixed to the foot of the screen | Price at 684 px; Add to cart at 741 px | positions read from the page |
| Orion, reviews | "1,193 reviews" first appears at 4,073 px = 4.8 screens down | "4.0 · 967 reviews" at 685 px, beside the name (an older count: the hosted build predates the 26 Nov re-crawl) | visible text, read from the page |
| Orion, dispatch or delivery time | Not in any visible text on the page. "Orders & Shipping" is a footer link 7 screens down | "Usually dispatched within 24–36 working hours" in the bar at the top of the first screen; dispatch and "Delivered in 5–7 working days" listed 1.3 screens down | every matching text on the page, visible or hidden |
| Home, the four signature parfums | Throne, Orion, Noble, Regal: name, a line and an Explore button each. The only prices on the page are Gambit, Crest and The Alter Ego | All four on the first screen with price and Add to cart | visible text, read from the page |
| Orion, first second | Name readable at 2.3 s; a white page with only the header at 1 s | Name readable at 0.5 s | `metrics.intro`. **Not used in the deck: the preview carries no apps or tracking, so the comparison is not fair** |

## What the deck must not say

- **"No Add to cart on Orion's first screen"**: false. The live page has a bar fixed to the foot of the screen with Add to cart.
- **Any price.** The live store is on Black Friday prices (Orion ₹1,199); the hosted preview shows October prices (Orion ₹1,499).
- **The new launch.** Gambit, Crest and The Alter Ego are on the live store and not in the preview. The approved launch row is not built.
- **A speed gain.** See the last row above.

## What will go out of date

- **The Orion pictures show the sale.** Page 2 (second small picture) and the audit page show the Black Friday price ₹1,199 and a 20% OFF badge. The preview shows ₹1,499, the price before the sale. The "Today" strip on page 5 is cropped above the price row for that reason. Re-capture after the sale and rebuild before this deck goes to anyone.
- **The preview prints an older review count.** It shows 967 reviews for Orion; the live page shows 1,193. The deck text no longer quotes the count, and the last page says live prices and review counts need the founder. The real fix is to refresh the hosted preview (prices and review counts from a read on the day) and re-capture.
- **The home page is mid-sale.** The header ticker and the first screen change when the sale ends. None of the three problems depends on them, but the pictures will look dated.

## Wording the review ruled out (29 Nov, pitch critic)

- "No parfum" on the first screen: the sale banner shows the Throne bottle. The first-screen problem was dropped from the deck altogether: on a sale day a banner is a fair choice, and it changes when the sale ends.
- "Has to scroll before she can start": a Buy Now button is in the header.
- "Must open four pages to compare four prices": Shop All shows the prices. The deck says a shopper has to leave the home page.
- The preview prints 967 reviews for Orion against 1,193 live: the last page says the review counts need the founder.
