# Sell path: live site against the new store

Category `fragrance` · small-range · phone 390 × 844 · one screen = 844 px. Limits: `library/pm/gates.json`.

## home

| Number | Live site | New store | Limit | Verdict |
|---|---|---|---|---|
| First product with a price, screens down | 1.3 | 2.7 ✗ | 1.7 | **FAILS (live passes)** |
| 4th different product, screens down | – ✗ | 6.4 ✗ | 3 | **FAILS** |
| Products in the first 3 screens | 2 ✗ | 1 ✗ | 4 | **FAILS** |
| Longest stretch with nothing to buy, screens | 4.5 ✗ | 3.5 ✗ | 1.5 | **FAILS** |
| Scroll held before the products, screens | 0 | 2.5 ✗ | 0 | **FAILS (live passes)** |
| Scroll held in all, screens | 0 | 2.5 ✗ | 1.5 | **FAILS (live passes)** |
| Page length, screens (guide) | 8.6 | 18.7 | 10 | **over the guide** |
| Product pictures still blank after 1.5 s | 0 | 1 ✗ | 0 | **FAILS (live passes)** |
| Headline and a button readable, seconds | 0.9 | 0.2 | 1.5 | ok |

Something to buy on screen at 31 % of scroll stops live, 49 % in the new store. Sticky bar: live none, new none.

## collection

| Number | Live site | New store | Limit | Verdict |
|---|---|---|---|---|
| First product with a price, screens down | 0.6 | 4.7 ✗ | 0.8 | **FAILS (live passes)** |
| Products in the first 3 screens | 12 | 0 ✗ | 6 | **FAILS (live passes)** |
| Longest stretch with nothing to buy, screens | 0 | 1 | 1 | **behind live** |
| Scroll held in all, screens | 0 | 0 | 0 | ok |
| Page length, screens | 4.9 | 8.5 |  | ok |
| Product pictures still blank after 1.5 s | 0 | 0 | 0 | ok |
| Headline and a button readable, seconds | 1.7 ✗ | 1.7 ✗ | 1.5 | **FAILS** |

Something to buy on screen at 100 % of scroll stops live, 71 % in the new store. Sticky bar: live none, new none.

## product

| Number | Live site | New store | Limit | Verdict |
|---|---|---|---|---|
| Price in the first phone screen | yes | yes | yes | ok |
| Buy button in the first phone screen | yes | yes | yes | ok |
| Scroll held, screens | 0 | 0 | 0 | ok |
| Headline and a button readable, seconds | 3.1 ✗ | 0.2 | 1.5 | ok |

Something to buy on screen at 50 % of scroll stops live, 27 % in the new store. Sticky bar: live "ADD TO CART", new "ADD TO CART : ORION (100ML)".

**New store: 10 gates failed · 7 numbers where the live site is ahead.**
