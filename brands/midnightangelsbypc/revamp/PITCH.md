# MidNight Angels by PC: Sleep to Slay

For Parina and Punya Chugh. A new home page, "For Her" collection page and Pretty Gangsta product page, built as a working preview of your own store: your photos, your prices, your words.

## What holds the current site back

| # | What a shopper meets today | Where you can see it |
|---|---|---|
| 1 | On a phone, the main picture takes **19 to 31 seconds** to appear, and the page freezes for over a second | `audit/lighthouse/live-summary.md` |
| 2 | Every page downloads about **7 MB** | same |
| 3 | The home page opens on a picture with no words; the first button ("VIEW ALL") is **almost 2 phone screens down** | `audit/before/home-mobile.png` |
| 4 | The Shark Tank block shows as an **empty grey box** | `audit/before/home-desktop.png` |
| 5 | On the product page, **"Add to cart" is below the first phone screen**, and a video tile covers the product name | `audit/before/product-mobile.png` |
| 6 | The menu has **56 links** | `source/navigation.json` |
| 7 | Home and collection have **no "Add" button** anywhere | `audit/cro-probe/*-live.json` |
| 8 | Two rules disagree: the cart says free COD above ₹2,000, the shipping policy says ₹150 extra on COD; "Easy Returns" vs refunds as store credit only | `audit/report/SUMMARY.md` |

What you already have that most brands don't: Shark Tank India, two sister founders, a story that "Started with only 1500/- rupees", bright photos, and print names people remember.

## The idea: Sleep to Slay

It's already in your logo: "from Sleep to Slay". Every set has two lives: laid out on the bed (**Sleep**) and worn out into the world (**Slay**). The new site moves between the two.

- Three chapters on home: **SLEEP** (sets you live in at home) → **SLAY** (the T-shirt PJs, worn out) → **MATCH** (the same prints for kids and couples).
- Bright all the way: sheet cream and your Angel pink. The photos supply the colour.

## Before and after

| Page | Before (live) | After (preview) |
|---|---|---|
| Home, phone | `audit/before/home-mobile.png` | `audit/after/home-mobile.png` |
| Home, laptop | `audit/before/home-desktop.png` | `audit/after/home-desktop.png` |
| Collection, phone | `audit/before/collection-mobile.png` | `audit/after/collection-mobile.png` |
| Collection, laptop | `audit/before/collection-desktop.png` | `audit/after/collection-desktop.png` |
| Product, phone | `audit/before/product-mobile.png` | `audit/after/product-mobile.png` |
| Product, laptop | `audit/before/product-desktop.png` | `audit/after/product-desktop.png` |

| Measured on a phone | Today | Preview |
|---|---|---|
| Main picture appears | 18.6–31.1 s | 2.8–4.0 s |
| Page download | 7.1–7.2 MB | 0.6–1.1 MB |
| Speed score (out of 100) | 31–32 | 86–95 |
| Product "Add" button | 1,093 px down (below the screen) | 562 px (first screen) |
| Home: first way to buy | 1,536 px ("VIEW ALL") | 386 px ("Pretty Gangsta · ₹1,799 · Add +") |
| Shopping checklist (out of 20) | 8.5 · 10.5 · 10 | 20 · 19.5 · 19.5 |

Full numbers: `audit/report/BEFORE-AFTER.md`.

## The signature moments

| Moment | Where | What happens |
|---|---|---|
| **The Get-Up** | Home, first screen | The Pretty Gangsta flat-lay lifts off the sheet, a round window opens from the chest print onto the same set worn at a café, SLEEP turns into SLAY and the page turns pink |
| **Make it a Match** | Product, home, collection | Tap "+ Mini": the kids' Pretty Gangsta steps in beside hers, each with its own size and price, then "Add both to bag" |
| **The Wardrobe Switch** | Collection, top | Tap T-shirt PJs, Satin or Velvet: the headline word changes in that line's own style and the grid reshuffles |
| **Print window cards** | Every product card | Touch a card and a small window opens from the print onto the set's second photo |
| **The 1500/- tag** | Home, founders | A woven "1500/-" tag swings into place beside your story and the Shark Tank line |
| **Set into the bag** | Every "Add" | The set folds like a pyjama going into a drawer and drops into the bag |

Same feel on phones, built in the same pass. The Get-Up plays once by itself as the page opens (tap the window to replay it); after that nothing moves until the shopper scrolls or taps. The page never holds the scroll.

## What changes for your shoppers

- They see what you sell, for whom, and your Shark Tank proof **in the first phone screen**, in words, not inside a picture.
- They can **add to bag from every page**: hero, the best-seller row right under it (8 sets with price and quick add), rails, collection cards, product page, plus a bar that stays at the bottom of the phone and becomes "Pretty Gangsta · Add to bag · ₹1,799" lower on the home page.
- Pages **load in seconds, not half a minute**, on a phone.
- **One honest line** under every button, quoted from your written policies: "Free standard shipping on prepaid orders in India · 15-day returns as store credit", and "COD: ₹150 extra per order".
- Fabric, fit, care and the size chart are **open on the product page**, not hidden in tabs.
- **Mums can buy the matching kids' set** in the same tap.
- A **7-item menu** instead of 56 links.
- Every button is tracked, so after launch you can see what people actually tap.

## Questions for you

| # | Question |
|---|---|
| 1 | **COD:** the cart says "FREE SHIPPING on COD orders above 2000/-"; the shipping policy says "Shipping charges on COD (Cash On Delivery) are extra 150/- per total order within India." Which is current? (The preview follows the policy page.) |
| 2 | **Returns:** the site says "Easy Returns", but the refund policy says "STORE CREDIT only (with time limit of 6 months)" with ₹100 per product, and the product page marks exchange "[CURRENTLY UNAVAILABLE]". Is "15-day returns as store credit" the right line? |
| 3 | **Sale and customised items:** store credit (refund policy) or "not eligible for return" (return form)? |
| 4 | The same "214 reviews" shows on 19 different products. Are reviews pooled? A Judge.me export would let us show more real reviews. |
| 5 | Which payment marks to show (UPI, cards, net banking, wallets)? |
| 6 | One support WhatsApp number and one email (the site uses four numbers and several emails). |
| 7 | Founder photo, a line in your own words, and a Shark Tank episode link you're happy to show. |
| 8 | Model height for the fit note; email sign-up consent wording; is FLAT150 still live? |
| 9 | The shipping policy still mentions Covid-19 and lockdowns. Shall we refresh it? |

Moving the design to Shopify, section by section: `SHOPIFY-IMPLEMENTATION.md`.
