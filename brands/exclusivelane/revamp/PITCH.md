# ExclusiveLane: The Lane

*A new exclusivelane.com that sells on a phone. Prepared by Sarthak for Kaushal, Dhruv and the ExclusiveLane team, November 2026.* · Preview: [exclusivelane-revamp-preview.vercel.app](https://exclusivelane-revamp-preview.vercel.app/)

> The preview is **unlisted and `noindex`**: only people with the link can find it, Google cannot see it, and nothing on your live store has been touched. Every fact on it comes from your own site. Anything we could not find, or found said two ways, is shown as a visible question, never filled in.

You already have what most craft stores do not: six named karigars with their photos, a best-seller with **67 reviews**, "from **1342 reviews**" across the store, and a mission in your own words since 2012. The website hides them. We rebuilt three pages (home, Spice Boxes, and Spice Box With Spoon In Sheesham Wood) as a working store you can tap through.

---

## 1. What holds the site back today

Measured on exclusivelane.com on 21 November 2026, on a phone screen (390 × 844).

| | Home | Spice Boxes | Spice Box With Spoon |
|---|---|---|---|
| First thing a shopper reads | **"The Great Indian Decor Sale!"**, 13 days after Diwali, with three codes | "Up to 30% Off" in the title, while the cards show 36–55 % off | The price, then **three expired coupon codes** |
| First Add to cart | **1.6 screens down** | in the first screen | **1.35 screens down** |
| The button that follows you | none | the Filter button, **under the WhatsApp chat** | BUY NOW, **under the WhatsApp chat** |
| Main photo appears after | 6.1 s | **19.6 s** | 6.6 s |
| Phone speed score (Google's test, out of 100) | 52 | 60 | 61 |
| Store score (our 20-point check) | 9.5 | 10 | 9.5 |

- **The phone buying path is blocked.** On the product page and the shelf, the chat window sits on top of the buy bar and the Filter button: we tapped the centre and both edges, and **3 of 3 taps opened the chat**, not checkout.
- **Home still sells Diwali.** The first screen is a sale poster with codes ELDW05 / 08 / 12, and no page says shipping, COD or returns next to a button.
- **A promise your policy does not make.** The product page says "FREE RETURNS + FREE SHIPPING" and "Ships in 24 Hours". Your policy pages allow a return or replacement when an item is damaged, wrong or different, and COD orders pay ₹49.
- **Slow on a phone.** A ~967 KB checkout widget loads on every page, and home gives a phone 16.9 s of processing work.
- **Your proof is buried.** "Our Story" sits 4.2 screens down beside a blank image; the size, weight and capacity of your best-seller sit in a closed accordion 2.4 screens down.

Full audit: `audit/report/SUMMARY.md`.

---

## 2. The idea: The Lane

**ExclusiveLane is the lane between India's craft workshops and your home, so the new store is that lane: on the home page your catalogue tilts into a street of stalls, and the shopper's scroll walks it. Every chapter is a turning with its own painted signboard (Kitchen, Karigars, Art forms, Gifts), every card carries a stall tag that says who or what made it, and every lane ends at the bag.**

| Your own | Where it comes from |
|---|---|
| The name and the logo | "ExclusiveLane", and the wordmark sitting on a dashed cyan line, like a lane marking |
| Your line | "take a stroll along the lanes of culture and tradition" (home page) |
| Your three rows of doors | Shop by category, **by karigar**, by art form: they become lanes with signboards |

It stays bright and warm: lime-wash white, jute, your logo's cyan for the buttons, colour only from your own photos. Nothing is darkened, nothing is generated, and no karigar is given a story you have not told.

---

## 3. See it side by side

| Page | Today | New |
|---|---|---|
| Home | [phone](audit/before/home-mobile.png) · [desktop](audit/before/home-desktop.png) | [phone](audit/after/home-mobile.png) · [desktop](audit/after/home-desktop.png) |
| Spice Boxes | [phone](audit/before/collection-mobile.png) · [desktop](audit/before/collection-desktop.png) | [phone](audit/after/collection-mobile.png) · [desktop](audit/after/collection-desktop.png) |
| Spice Box With Spoon | [phone](audit/before/product-mobile.png) · [desktop](audit/before/product-desktop.png) | [phone](audit/after/product-mobile.png) · [desktop](audit/after/product-desktop.png) |

A full-page picture cannot scroll a moment, so the home phone shot shows an empty band where Into the Lane plays. The moments are below, frame by frame.

---

## 4. The moments people will remember

| Moment | Page | What the shopper sees | Frames |
|---|---|---|---|
| **Into the Lane** | Home | "We bring India's craft lanes to your home." beside your best-seller, ₹999, 67 reviews and + Add. Scroll, and the photo lies back into a street of stalls built from your own photos, your logo's dashed line running up the middle. KITCHEN, KARIGARS, ART FORMS and GIFTS stand up as you reach them; the street ends at a crossroads, "Pick a lane", with real counts | [phone 0 %](audit/after/moments/home-into-the-lane-390-0.jpg) → [45 %](audit/after/moments/home-into-the-lane-390-45.jpg) → [end](audit/after/moments/home-into-the-lane-390-100.jpg) · [desktop](audit/after/moments/home-into-the-lane-1440-45.jpg) |
| **Which box is mine?** | Spice Boxes | Tap "9 spices", a wood or a budget: the matching boxes step forward with their tags lit, the rest step back down the lane, and the shelf closes up around the matches | [phone before](audit/after/moments/collection-which-box-390-before.jpg) → [after "9"](audit/after/moments/collection-which-box-390-after-9.jpg) · [desktop after](audit/after/moments/collection-which-box-1440-after-9.jpg) |
| **Hand-made for home-made** | Spice Box With Spoon | Your own words for the box. Scroll, and it travels a short lane from Azaad Ji's workshop to a kitchen: the workshop recedes, the kitchen comes forward, and the closed box comes to rest on it | [phone 0 %](audit/after/moments/product-hand-made-390-0.jpg) → [50 %](audit/after/moments/product-hand-made-390-50.jpg) → [end](audit/after/moments/product-hand-made-390-100.jpg) · [desktop end](audit/after/moments/product-hand-made-1440-100.jpg) |

Calm until touched: only a one-second opening plays by itself (the lane line draws from the logo, once per visit). Everything else moves with scroll or a tap, nothing moves while someone reads, and every moment has the same feel on a phone and a still version for phones set to reduce motion.

---

## 5. What changes for a shopper on a phone

| | Today | In the new site |
|---|---|---|
| First words on home | "The Great Indian Decor Sale!" (expired) | **"We bring India's craft lanes to your home."**, with "Handcrafted In India" above it |
| First thing to tap on home | Add to cart 1.6 screens down | **"Shop spice boxes · from ₹999"** and the best-seller's **+ Add**, both in the first screen |
| Best-seller's Add to bag | 1.35 screens down, after three expired codes | **"Add to bag · ₹999" at 0.7 screens**, under the name, "67 reviews" and ₹999 |
| The button that follows you | under the chat window (3 of 3 taps open chat) | **its own bar, nothing on top: 3 of 3 taps land on its own button** |
| Finding the right spice box | Filter under the chat | **"Which box is mine?"**: how many spices, which wood, which budget, with counts |
| Promises next to the button | none, or untrue ("FREE RETURNS") | **"Free shipping in India on prepaid orders · COD shipping flat ₹49 · return or replacement if damaged, wrong or different"** |
| Size, weight, capacity | closed, 2.4 screens down | **open, right under the buy block** (1.5 screens down) |
| Prices | struck-through MRP, 36–55 % off | **the price alone + "Inclusive of all taxes"**, until you confirm the MRP |
| Buttons too small for a thumb | 10 · 9 · 18 | **0 · 0 · 0** |
| Store score (/20) | 9.5 · 10 · 9.5 | **19.5 · 19.5 · 20** |

And on speed, same Google test and settings as your live site:

| On a phone | Home | Spice Boxes | Spice Box With Spoon |
|---|---|---|---|
| Speed score | 52 → **98** | 60 → **98** | 61 → **98** |
| Main photo appears | 6.1 → **2.3 s** | 19.6 → **2.2 s** | 6.6 → **2.3 s** |
| Page weight | 3.4 → **0.57 MB** | 3.7 → **0.54 MB** | 3.5 → **0.48 MB** |

Two honest limits. **The new pages do not carry your apps yet** (checkout widget, reviews, tags and pixels, about 2 MB on every live page), so some of this speed will come back when the real store adds them; we re-measure on your test theme before launch. And Google's "SEO" check reads low on the preview only because we hid it from Google on purpose.

Full numbers and their files: `audit/report/BEFORE-AFTER.md`.

---

## 6. What we kept

Your bright white store and warm photos on wood · the top-down nine-spice photo as the hero · browse by category, karigar and art form · real review counts, verbatim · the spec block and the handmade-variation line · filters and sort · a sticky buy bar · WhatsApp +91 9599198374 as the help line · gift wrapping ₹30 in the bag · your own lines: "Handcrafted In India", "Founded in 2012, with a vision to promote crafts globally & help small artisans earn a living."

---

## 7. What we need from you

The preview's footer lists 23 open questions. The ones that matter most:

| # | Question | Why |
|---|---|---|
| 2 | Delivery promise: 3–5 or 7–10 business days? Return window: 5 days or 72 hours? | Your pages say both. The line next to the buy button must be exact |
| 7 | Is the MRP a real former price? | It decides whether the strike-through and "% off" come back |
| 3 | Which offers and codes are live after Diwali? | Nothing is shown until you confirm |
| 16 · 4 | Does "Azaad Ji's collection" mean Azaad Ji made the piece? A short story, village and craft for each karigar, with consent to name them | Today we say only "In Azaad Ji's collection" |
| 1 | 100+ or 120+ artisans; 2012 or "seven years"; 12 lakh or 10 lakh customers? | We use none of these until one is confirmed |
| 11 | A Judge.me export; may we show an average rating? | We show counts only |
| 10 | Does the spice box ship in the illustrated gift box? Is gift wrap (₹30) on every product? | Your reviews often mention gifts ("a gift for my mother") |
| 14 | Do Shopify Analytics sessions still record with the speed-score app installed? | We need a clean baseline to measure the new site |

Send first: **2, 7, 3, 16**. Plus, if you can, your current add-to-bag and conversion rates on phones.

---

## 8. What to expect

We will not promise a sales number. What we can show is what changes, measured, and why it matters:

| Measured change | Why it matters |
|---|---|
| "Add to bag · ₹999" moves from 1.35 screens down to the first screen, and the bar that follows is a buy button, not a chat window | A phone shopper can buy the best-seller without scrolling or fighting an overlay |
| Shipping, COD ₹49 and the return rule sit beside every buy button, and "FREE RETURNS" is gone | No surprise at checkout. Unexpected extra costs are the most common reason shoppers abandon a checkout in Baymard Institute's research ([baymard.com/lists/cart-abandonment-rate](https://baymard.com/lists/cart-abandonment-rate)) |
| The main photo appears in about 2.2–2.3 s on a phone, instead of 6.1–19.6 s | Google counts 2.5 s or less as a good experience ([web.dev/articles/lcp](https://web.dev/articles/lcp)) |
| An evergreen home page with your karigars, 67 reviews and "from 1342 reviews" near the first ask | The proof you already have works on the first screen, all year |
| "Which box is mine?" on the shelf | Twenty boxes narrow to the few that fit, in one tap ("9 spices": 4 of 20) |

**How we prove it:** every buy button and filter already sends a named event (`design/MEASUREMENT.md`). Build the product page first, run it 50/50 against today's page for 2–4 weeks, and compare add-to-bag rate and orders per visit.

---

## 9. Next steps

| # | Who | What |
|---|---|---|
| 1 | You | Open the preview on your phone first, and react: [exclusivelane-revamp-preview.vercel.app](https://exclusivelane-revamp-preview.vercel.app/) (home), [Spice Boxes](https://exclusivelane-revamp-preview.vercel.app/collections/spice-boxes/), [the spice box](https://exclusivelane-revamp-preview.vercel.app/products/sheesham-wood-square-spice-box-with-spoon-9-compartments-el-005-058/) |
| 2 | You | Send answers 2, 7, 3 and 16 |
| 3 | Us | Quick wins on the live site, about a day, no redesign: move the chat off the buy bar and Filter, swap "FREE RETURNS" for your policy line, take down the Diwali hero |
| 4 | Together | Build it into your Shopify theme: product → shelf → home (`SHOPIFY-IMPLEMENTATION.md`: about 54 developer-days, ± 25 %, an estimate), then the A/B test |
