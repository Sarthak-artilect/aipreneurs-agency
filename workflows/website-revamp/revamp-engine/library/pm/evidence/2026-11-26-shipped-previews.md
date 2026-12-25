# Shipped previews against their live sites, 2026-11-26

Every preview the engine had shipped (11 brands) and the live site it replaces, three pages each, measured with `engine/tools/sell-probe.js` on a 390 × 844 phone (hosted previews at `<slug>-revamp-preview.vercel.app`, live sites read-only). One screen = 844 px. Judged with `library/pm/gates.json` as of this date; `✗` = fails this category's limit. Re-judge any time: the numbers are in `2026-11-26/shipped-previews.json`.

## Home page, live → new

| Brand | Category · store type | First product, screens down | 4th product | Products in first 3 screens | Longest stretch with nothing to buy | Scroll held before products | Scroll held in all | Length (guide) | Gates failed: new · live |
|---|---|---|---|---|---|---|---|---|---|
| Kritika Khurana Jewels | jewellery-accessories · mid-catalogue | 1.3 → 2.4 ✗ | 1.3 → 3.4 ✗ | 12 → 3 ✗ | 3 ✗ → 2.5 ✗ | 0 → 0 | 0 → 0 | 6.3 → 15.4 | 4 · 1 |
| Underneat | apparel-fashion · mid-catalogue | 1.5 → 2.8 ✗ | 1.5 → 2.8 | 14 → 6 | 1 → 2 ✗ | 0 → 0 | 0 → 0 | 5.1 → 9.4 | 2 · 1 |
| Sarkar | fragrance · small-range | 1.3 → 2.7 ✗ | – ✗ → 6.4 ✗ | 2 ✗ → 1 ✗ | 4.5 ✗ → 3.5 ✗ | 0 → 2.5 ✗ | 0 → 2.5 ✗ | 8.6 → 18.7 | 7 · 3 |
| Only What's Needed | food-supplements · small-range | 1.1 → 0.2 | 1.4 → 2.2 | 6 → 4 | 2.5 ✗ → 0.5 | 0 → 0 | 0 → 1.5 | 5.3 → 17.7 | 0 · 2 |
| Born Good | home-care-consumables · mid-catalogue | 1 → 0.2 | 1 → 0.2 | 22 → 4 | 2 ✗ → 1.5 | 0 → 0 | 0 → 2.2 ✗ | 5.5 → 15.4 | 1 · 2 |
| MidNight Angels by PC | apparel-fashion · wide-catalogue | 0.7 → 2.3 ✗ | 0.7 → 3.6 ✗ | 26 → 2 ✗ | 0 → 2.5 ✗ | 0 → 0 | 0 → 0 | 11.7 → 9.8 | 4 · 1 |
| PureFlow | wellness-single-hero · single-hero | 1.4 ✗ → 0.2 | – | 6 → 1 | 6.5 ✗ → 2.5 ✗ | 0 → 0.5 ✗ | 0 → 1 | 9.6 → 17.3 | 2 · 2 |
| Recode Studios | beauty-cosmetics · wide-catalogue | 3.8 ✗ → 0.2 | 5.5 ✗ → 7.2 ✗ | 0 ✗ → 1 ✗ | 3.5 ✗ → 0.5 | 0.5 ✗ → 3 ✗ | 10.6 ✗ → 3 ✗ | 14.6 → 14.8 | 5 · 6 |
| Mishmash Naturals | beauty-cosmetics · mid-catalogue | 0.9 → 0.3 | 0.9 → 4.1 ✗ | 12 → 2 ✗ | 6.5 ✗ → 4.5 ✗ | 0 → 1.7 ✗ | 0 → 1.7 ✗ | 9.7 → 14.6 | 5 · 1 |
| ExclusiveLane | gifting-home-decor · wide-catalogue | 1.4 → 0.3 | 1.4 → 3.2 ✗ | 15 → 2 ✗ | 4 ✗ → 8.5 ✗ | 0 → 0 | 0 → 0.5 ✗ | 8 → 15.7 | 4 · 1 |
| Silwer | footwear · small-range | – ✗ → 0.3 | – ✗ → 3.8 ✗ | 0 ✗ → 1 ✗ | 13 ✗ → 6 ✗ | 0 → 1 ✗ | 0 → 1 ✗ | 14.5 → 11.6 | 5 · 4 |

## Collection and product page, live → new

| Brand | Collection: first product | Products in first 3 screens | Longest stretch with nothing to buy | Product: price in first screen | Buy button in first screen | Gates failed, collection: new · live | product: new · live |
|---|---|---|---|---|---|---|---|
| Kritika Khurana Jewels | 0.4 → 0.7 | 12 → 10 | 0 → 1 | no ✗ → yes | no (1.8 down) ✗ → yes | 0 · 1 | 0 · 2 |
| Underneat | 0.6 → 1 ✗ | 8 → 10 | 0.5 → 2 ✗ | no ✗ → yes | no (1.6 down) ✗ → yes | 2 · 1 | 0 · 2 |
| Sarkar | 0.6 → 4.7 ✗ | 12 → 0 ✗ | 0 → 1 | yes → yes | yes → yes | 3 · 1 | 0 · 1 |
| Only What's Needed | 0.3 → 0.8 | 4 ✗ → 7 | 0 → 0.5 | yes → yes | no (1.7 down) ✗ → yes | 0 · 2 | 0 · 2 |
| Born Good | 1.1 ✗ → 0.7 | 8 → 7 | 0.5 → 1 | no ✗ → yes | no (1.5 down) ✗ → yes | 0 · 1 | 0 · 2 |
| MidNight Angels by PC | 0.6 → 0.8 | 14 → 14 | 0 → 0 | yes → yes | no (1.4 down) ✗ → yes | 0 · 0 | 0 · 2 |
| PureFlow | 0.7 → 0.6 | 9 → 6 | 0 → 0.5 | no ✗ → yes | no (1.7 down) ✗ → yes | 0 · 0 | 0 · 2 |
| Recode Studios | 1.3 ✗ → 0.6 | 6 → 9 | 0.5 → 2.5 ✗ | no ✗ → yes | no (1.9 down) ✗ → yes | 1 · 3 | 0 · 2 |
| Mishmash Naturals | 0.7 → 0.7 | 10 → 10 | 1.5 ✗ → 0.5 | yes → yes | no (1.7 down) ✗ → yes | 0 · 1 | 0 · 1 |
| ExclusiveLane | 0.5 → 0.7 | 10 → 10 | 1 → 1.5 ✗ | yes → yes | no (1.4 down) ✗ → yes | 1 · 1 | 1 · 1 |
| Silwer | 1 ✗ → 0.6 | 3 ✗ → 5 ✗ | 2.5 ✗ → 4 ✗ | no ✗ → yes | no ✗ → yes | 2 · 3 | 0 · 2 |

## What it says

- **The product page got better everywhere.** Price and a working buy button sit in the first phone screen on all 11 new product pages; on the live sites the buy button is there on 1 of 11.
- **The home page got longer and thinner.** Median length 8.6 → 15.4 screens; median products met in the first 3 screens 12 → 2; 9 of 11 previews show fewer products early than the live site. Seven hold the scroll for a screen or more.
- **Only What's Needed is the reference the owner accepts, and it passes every gate.** Product, price and button in the first screen, the range by screen 2, a sticky buy bar through the proof story. It is 17.7 screens long, which is why length is a guide here and not a limit.
- **A live site can be plain and still ahead.** PureFlow, MidNight Angels, Mishmash and ExclusiveLane show 6 to 26 products in three screens on a home page of 8 to 12 screens.

## Reading the numbers

- A product counts when it has a picture of at least 80 px, a price, and a product link or a buy control. Cards waiting in a swipe rail count. Text-only product rows do not: a visitor cannot see what they are buying.
- Silwer's live home page has no prices at all, so its "first product" is empty, not a tool failure. Recode's live home is held by a pop-up layer for most of its length.
- Sarkar's new collection page: the probe puts the first product card at 4.7 screens; a duo with a price and Add to cart sits at about 0.8 screens without a product link, and the four single scents start at about 2.6 (the PM audit read the filmstrip).
- Load timing was taken on a fast connection without throttling: a floor, not what a mid-range phone sees.
- Per brand: `2026-11-26/audits/<slug>.md` (the PM's audit and ranked fixes), `<slug>.compare.md` (the current judgement), `2026-11-26/filmstrips/` (the first screens, live and new).
