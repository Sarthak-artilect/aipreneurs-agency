# Kritika Khurana Jewels: measured on 29 Nov 2026

Everything the deck and the audit page claim was re-measured on this date, on a phone-size screen (390 × 844, iPhone browser identity), read-only. Raw files are in `probe/`.

| What | Live store (kritikakhuranajewels.in) | Preview (kk-revamp-preview.vercel.app) | How |
|---|---|---|---|
| Home, first screen | A video. The bar above it reads "Welcome to Jewelry La La Land"; the header holds the menu, logo and bag. No headline and no shop button over the video | Tagline as a headline; "Shop Solaris" at 673 px and "Shop Luna" at 735 px of an 844 px screen | Frames at 1 s and 3 s (`probe/kk-home.jpg`); positions read from the page |
| Home, first piece with a price | 1.3 screens down (card), price text at 1.6 screens | First "Add to bag" 2.9 screens down | `probe/kk-home.json`; positions read from the page. **The preview is later than the live store on this measure, so the deck does not use it** |
| Medusa, price | 838 px: the bottom edge of the first screen | 574 px | positions read from the page |
| Medusa, Add to cart | 1,504 px = 1.8 screens down | "Add to bag" at 646 px: first screen | `probe/kk-product.json`; positions read from the page |
| Eris and Cleo, Add to cart | 1,603 px (1.9 screens) and 1,534 px (1.8 screens); prices at 888 px | "Add to bag" at 646 px (Eris) and 762 px (Cleo): first screen; prices at 574 px | positions read from the pages, live and preview (kk-revamp-preview.vercel.app/products/eris/ and /cleo/) |
| Eris and Cleo, free repairs and shipping | Free repairs at 3.4 and 3.3 screens; free shipping in no visible text | Both in the strip at the top of the page, as on Medusa | visible text |
| Medusa, free repairs | First visible at 3.3 screens ("Why Kritika Khurana Jewels" strip) | In the strip at the top of the page, and "Dispatched in 7–10 working days" under the button at 826 px | visible text, read from the page |
| Medusa, free shipping | Not in any visible text on the page | "Free standard shipping within India" at the top of the page and under the button | visible text, read from the page |
| Medusa, reviews | None on the page | A reviews block, empty until real reviews exist | visible text |
| Luna | The word "Luna" appears nowhere in the visible text of the collection page | Opens with the name and the count | visible text |
| Home page weight | 57.2 MB and 55.4 MB | 1.1 MB | Lighthouse 12.8.2, phone profile, two runs (`probe/lighthouse-*.json`) |
| Home, main picture (LCP) | 4.1 s and 3.3 s | 2.8 s and 3.4 s | same runs. **No real difference: the deck makes no speed claim** |
| Home, speed score | 52 and 72 | 93 and 89 | same runs |
| Sign-up form on arrival | **Not seen** in 24 s on Home or Medusa, first visit | None | fresh phone session, checked at 7, 14 and 24 s |

## What changed since the 11 Nov audit

| Claim in deck version 4 (sent 26 Nov) | 11 Nov | 29 Nov | In the new deck |
|---|---|---|---|
| "A 10.7 second wait for the first picture" | 10.7 s (Lighthouse 13.6) | 3.3 to 4.1 s | Removed |
| "A sign-up form blocks every page" within 6 s | Seen | Not seen | Removed |
| "Add to cart is almost 2 screens down" | 1,504 px | 1,504 px | Kept |
| Free repairs and shipping far from the price | Reported | 3.3 screens down; shipping not shown | Now the third problem |

Placeholders still visible in the preview: the Luna collection story, delivery date by pincode, the gift note on Medusa, customer photos on Home.

## Wording the review ruled out (29 Nov, pitch critic)

- Round 2: "all three fixed" was said for Eris and Cleo before their preview pages were measured. They were measured the same day (rows above) and the line stands.

- "No words, no way in": the first screen shows the tagline bar, the logo and the menu. The deck says "no shop button".
- "The shop starts on screen two" and "first piece to buy": the preview is worse on that measure.
- "Shipping and dispatch at the button" as something new: the live page already has a Shipping Information row under the button. What is new is free shipping and free repairs there.
- "Cannot tell what you sell": the word Jewels is on the screen.
