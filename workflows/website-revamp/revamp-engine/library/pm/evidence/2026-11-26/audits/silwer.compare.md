# Sell path: live site against the new store

Category `footwear` · small-range · phone 390 × 844 · one screen = 844 px. Limits: `library/pm/gates.json`.

## home

| Number | Live site | New store | Limit | Verdict |
|---|---|---|---|---|
| First product with a price, screens down | – ✗ | 0.3 | 1.2 | ok |
| 4th different product, screens down | – ✗ | 3.8 ✗ | 3 | **FAILS** |
| Products in the first 3 screens | 0 ✗ | 1 ✗ | 4 | **FAILS** |
| Longest stretch with nothing to buy, screens | 13 ✗ | 6 ✗ | 1.5 | **FAILS** |
| Scroll held before the products, screens | 0 | 1 ✗ | 0 | **FAILS (live passes)** |
| Scroll held in all, screens | 0 | 1 ✗ | 0 | **FAILS (live passes)** |
| Page length, screens (guide) | 14.5 | 11.6 | 9 | **over the guide** |
| Product pictures still blank after 1.5 s | 0 | 0 | 0 | ok |
| Headline and a button readable, seconds | 0.7 | 0.4 | 1.5 | ok |

Something to buy on screen at 0 % of scroll stops live, 35 % in the new store. Sticky bar: live none, new "Shop Active · ₹5,499".

## collection

| Number | Live site | New store | Limit | Verdict |
|---|---|---|---|---|
| First product with a price, screens down | 1 ✗ | 0.6 | 0.9 | ok |
| Products in the first 3 screens | 3 ✗ | 5 ✗ | 6 | **FAILS** |
| Longest stretch with nothing to buy, screens | 2.5 ✗ | 4 ✗ | 1 | **FAILS** |
| Scroll held in all, screens | 0 | 0 | 0 | ok |
| Page length, screens | 8.3 | 7.5 |  | ok |
| Product pictures still blank after 1.5 s | 0 | 0 | 0 | ok |
| Headline and a button readable, seconds | 0.5 | 0.4 | 1.5 | ok |

Something to buy on screen at 64 % of scroll stops live, 33 % in the new store. Sticky bar: live none, new "Shop Active · ₹5,499".

## product

| Number | Live site | New store | Limit | Verdict |
|---|---|---|---|---|
| Price in the first phone screen | no ✗ | yes | yes | ok |
| Buy button in the first phone screen | no ✗ | yes | yes | ok |
| Scroll held, screens | 0 | 0 | 0 | ok |
| Headline and a button readable, seconds | 0.9 | 0.8 | 1.5 | ok |

Something to buy on screen at 11 % of scroll stops live, 21 % in the new store. Sticky bar: live "ADD TO CART", new "Add to bag".

**New store: 7 gates failed · 2 numbers where the live site is ahead.**
