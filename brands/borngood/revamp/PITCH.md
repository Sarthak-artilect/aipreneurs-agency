# Born Good: One Good Bottle

*A new borngood.in that sells on a phone. Prepared by Sarthak, November 2026.*

Your products are already strong: 2,976 reviews, 438 on the laundry detergent alone at 4.8, a full ingredient table, USDA BioBased 72 %, tested at Bureau Veritas. The website is the part holding them back. We rebuilt three pages (home, Clothing Care and the Fragrance Liquid Laundry Detergent) as a working store so you can see and use the difference, not imagine it.

---

## 1. What holds the site back today

Measured on borngood.in on 15 November 2026, on a phone (390 × 844).

| | Home | Clothing Care | Laundry detergent |
|---|---|---|---|
| First button to buy | 1.2 screens down | 1.5 screens down | 1.4 screens down |
| Phone speed score (Google Lighthouse, out of 100) | 16 | 25 | 46 |
| Main picture appears after | 6.9 s | 13.9 s | 3.9 s |
| Page weight · files loaded | 5.6 MB · 402 | 4.4 MB · 359 | 5.0 MB · 557 |
| Store score (our 20-point check) | 9 | 9 | 9.5 |

- **The first screen says nothing.** Home opens on an offer picture, not a sentence about Born Good.
- **The buy button is out of reach.** On your best seller, the price and Add to cart both sit below the first phone screen. No page has a buy bar that follows the visitor. 40 tap targets on home are smaller than a thumb.
- **Your best proof is hidden.** USDA 72 % and Bureau Veritas sit in a closed tab; "47 % more washes" is a picture. No delivery or returns line sits near any buy button.
- **Dead ends.** 4 menu items lead to 3 missing pages; "Hand Wash" opens a page with no products.
- **Four offers at once, one untrue.** "5L cans from just Rs. 549" matches no product in the store (cheapest 5 L can: ₹499, next ₹569).

---

## 2. The idea: One Good Bottle

Every Born Good product is the same cream bottle; only the label colour changes with the job: **blue laundry, pink floors, yellow kitchen, lilac hands.** Every label ends in the same wave band. And you tell customers to *buy the bottle only once*.

So the bottle becomes the website. The label's wave is the one shape that moves through the site, and each room of the home owns its colour: the header, the bag and the buy bar all turn to the room you are in. Bright, friendly, unmistakably yours; none of the home-care stores we studied does anything like it.

---

## 3. The three moments people will remember

| Moment | Page | What the visitor sees |
|---|---|---|
| **The Wave Wash** | Home, first screen | A cream bottle on sky blue. Scroll, and the label's wave rises up the screen: behind it the ground turns pink, the bottle becomes the floor cleaner, the word "floors" rides the wave. Then kitchen, then hands. The four bottles settle into a "shop by room" index. The buy chip stays in the frame the whole time. |
| **Wave sort** | Clothing Care | Tap "detergents" or "tablets" and one blue wave crosses the grid; behind it the matching products move to the front, and your own one-line reason for each detergent appears. |
| **Buy the bottle once** | Laundry detergent | The 2 L refill pours into the 1 L bottle, then the 3 L and 5 L cans step in while a counter shows litres, washes and ₹ per litre for each pack. It ends on your line: "We suggest buying our bottle only ONCE." |

On a phone each moment plays the same way, built for the thumb. Nothing moves while a visitor is reading, and everything has a still version for people who turn motion off.

---

## 4. What the store now does on a phone

| | Today | In the new site |
|---|---|---|
| Buy button | 1.2 to 1.5 screens down | **In the first screen on all three pages** (home 761 px, Clothing Care 752 px, product 737 px; the screen ends at 844) |
| Buy bar that follows you | none | "shop all 43 products" on home and Clothing Care; "Add to bag · ₹199" + Buy now on the product |
| Bag | not tested | A real bag drawer: pack switch, quantity, subtotal, free-shipping progress to Rs. 299 |
| Value | no unit price | Price per litre and per wash on every pack (₹199 a litre, 25 washes at 40 ml; marked as computed) |
| Proof | in closed tabs | "4.8 · 438 reviews" under the product name; USDA and Bureau Veritas beside the claims; the 4 named testimonials |
| Promises | none near the button | Under every buy button: shipped within 1-2 business days · free above Rs. 299 · replacement if damaged or wrong |
| Menu | 45 links, 4 dead | 7 rooms with live product counts; no dead links |
| Tap targets under 44 px | 40 / 14 / 15 | 0 / 0 / 0 |

Store score, same 20-point check: **home 9 → 19.5, Clothing Care 9 → 20, product 9.5 → 20.**

---

## 5. What we measured (and only that)

| Phone | Home | Clothing Care | Laundry detergent |
|---|---|---|---|
| Speed score | 16 → **95–96** | 25 → **95** | 46 → **98** |
| Main picture appears | 6.9 → **2.7 s** | 13.9 → **2.8 s** | 3.9 → **2.3 s** |
| Page weight | 5.6 → **0.28 MB** | 4.4 → **0.35 MB** | 5.0 → **0.25 MB** |
| Page jumps while loading | 0.31 → **0.00** | 0.24 → **0.00** | 0.09 → **0.00** |

Measured on our machine with the same Google tool and settings as the live site, not yet on a hosted link. Home and Clothing Care land just above Google's 2.5 s mark; we know why (the animation code loads first) and the fix is part of the build.

We do **not** promise a sales or conversion number. Once we have your current add-to-cart and conversion rates, we measure the new site against them.

---

## 6. See it side by side

| Page | Today | New |
|---|---|---|
| Home | `audit/before/home-mobile.png` | `audit/after/home-mobile.png` |
| Clothing Care | `audit/before/collection-mobile.png` | `audit/after/collection-mobile.png` |
| Laundry detergent | `audit/before/product-mobile.png` | `audit/after/product-mobile.png` |

Desktop versions sit beside each one (`-desktop.png`). Full numbers: `audit/report/BEFORE-AFTER.md`.

---

## 7. What we need from you

Everything on the new pages comes from your own site. Where a fact was missing we left a visible gap instead of guessing:

1. **Offers:** which are live today, and drop or fix "5L cans from Rs. 549"?
2. **Delivery:** 3-5 or 5-7 working days? COD fee? Is free shipping above Rs. 299 still right?
3. **TV badge:** the show, the date and a link, or we leave it out.
4. **WhatsApp:** is +91 75399 87773 on WhatsApp? care@ or support@?
5. **Founder:** is Mohit's 2021 story still current? A photo and one approved quote.
6. **Certificates:** the USDA listing and the Bureau Veritas report to link beside the claims.
7. **Reviews:** the store-wide star average and a Judge.me export.
8. **Menu:** bring back or retire the 3 concentrate pages and the empty Hand Wash page.
9. **Numbers:** your current add-to-cart and conversion rates, so we can prove the change.

Have a clean day.
