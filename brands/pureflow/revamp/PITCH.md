# PureFlow: a store that opens up, like the strip does

For the PureFlow founders · concept preview "Wide Open", 2026-11-16

> The preview is **private and `noindex`**: Google cannot see it, and nothing on your live store has been touched. Every fact on it comes from your own site and your own test. Anything we could not find is shown as a visible question, never filled in.

## What holds the current site back

You already have the pull: Shark Tank India Season 5, "5012 reviews" on the Pro strips, named doctors, and a test on 36 people that you published with its limits. The site hides it. Three numbers, measured on a phone (390 × 844):

| # | Measured on your live site | What a shopper feels |
|---|---|---|
| 1 | On the Pro strips page, **Add to cart is 1.7 screens down** (1,443 px) | They must scroll past photos and badges before they can buy |
| 2 | **No buy bar follows them**: about 18 screens of page below that button | Once they start reading, the button is gone |
| 3 | On the home page **the headline is the logo, with no words**, and the first button starts at **814 px of an 844 px screen** | They do not learn what you sell, and the button is cut off |

And around them:

| Also found | Detail |
|---|---|
| Slow on phones | The main picture takes **14.6 s** (home) and **11.5 s** (Pro strips) to appear. Good is under 2.5 s |
| Too many add-ons loading | 400–557 requests per page. One currency app alone loads **159 country flags** on every page |
| Four buttons at once | Subscribe, Add to cart, Buy it now, Claim Combo; Add to cart is the faintest |
| Shop page | Its title reads **"Home page"**; the menu has no Shop link |
| Claims at risk | "47% more oxygen" disagrees with your own test (+38.5 % airflow). "CDSCO Approved" shows no number. "#1" and "only" lines have no source |

Full audit: `audit/report/SUMMARY.md`.

## The idea: "Wide Open"

Your test measured the one thing the strip does. At the **narrowest point** of the nose, the opening went from **0.64 cm² to 0.82 cm²**. Nobody else in the category has published that.

So the store becomes a passage. Every page opens from a narrow **cyan channel between two white walls**, and the passage widens as the shopper moves on, the way the strip's spring band lifts the sides of the nose. Bright all the way down: your cyan and white pack backdrops, no black pages.

| Page | Before | After |
|---|---|---|
| Home | [phone](audit/before/home-mobile.png) · [desktop](audit/before/home-desktop.png) | [phone](audit/after/home-mobile.png) · [desktop](audit/after/home-desktop.png) · [opening frames](audit/motion-parity/home.jpg) |
| Shop page | [phone](audit/before/collection-mobile.png) · [desktop](audit/before/collection-desktop.png) | [phone](audit/after/collection-mobile.png) · [desktop](audit/after/collection-desktop.png) |
| Pro strips | [phone](audit/before/product-mobile.png) · [desktop](audit/before/product-desktop.png) | [phone](audit/after/product-mobile.png) · [desktop](audit/after/product-desktop.png) |

## Signature moments

| Moment | Page | What happens |
|---|---|---|
| **Wide Open** | Home | Headline, pouch and "Shop Pro Nasal Strips · from ₹749" in the first screen. On load the channel opens from a hairline and the pouch rises (1.2 s, once). Scroll on and the word FLOW widens behind the pouch while air lines draw through; nothing holds the scroll. Right below, four pictured tiles and the range grid: 9 products with pictures in the first 3 phone screens |
| **FLOW opens** | Home, shop page | PERFORM · BREATHE · RECOVER (your pack line) on cyan bands; each word widens as its band opens |
| **The narrowest point** | Pro strips | Two outlines drawn to scale grow from 0.64 to 0.82 cm²; 36 dots fill, one per person tested; +38.5 %, −27.8 %, 97.2 % land. Your limits sentence is always on screen |
| **The line-up** | Shop page | Pro, classic and Junior pouches part into three columns with their differences beneath: "which strip is mine?" answered |
| **Layer by layer** | Pro strips | Your own exploded render lights layer by layer: fabric, support layer, adhesive |

Calm until touched: only the home opening plays by itself (1.2 s, once). Everything else moves with scroll or a tap, and the same moments run on phones.

## What changed for a phone shopper

| | Live | Preview |
|---|---|---|
| Home headline | the logo, no words | **"Breathe better. Live better."** |
| Home first button | 814 px, cut off | **531 px**, with the price in it |
| Shop page title | "Home page" | **"Breathe · Sleep · Recover"** |
| Shop page first add | first "Add to cart" at 1,438 px | **"+ Add" at 624 px** |
| Pro strips price | 875 px | **492 px** |
| Pro strips Add to bag | 1.7 screens down | **inside the first screen** (733 px) |
| Home: products with pictures in the first 3 screens | 6 | **9**, every picture shown on arrival |
| Buy bar that follows | none | **on every page**, "Add to bag · ₹749" on home |
| Store checklist (/20) | 10.5 · 12 · 8 | **19.5 · 20 · 20** |
| Phone speed score | 43 · 42 · 26 | **98 · 99 · 100** |

Details and caveats: `audit/report/BEFORE-AFTER.md`.

## What we kept from your site

| Kept | Where it is now |
|---|---|
| "As Seen on Shark Tank India", Season 5 | Under the home headline, on the product page |
| Black, white and your cyan; the cyan pack world | The whole palette |
| The quiz and the symptom-finder idea | "Find yours in 5 questions", next to the main button |
| Pack tiles with prices; Black and Transparent | The product picker, now with price per strip |
| "Subscribe and Save Extra 15%" with its cancel terms | Inside the pack picker, not a separate loud button |
| "5012 reviews", exactly as shown | Home, cards, product |
| Your 36-person test, with its limits | Home "Measured, not promised"; "The narrowest point" |
| Named doctors, verbatim | Home and product |
| How to use · When to wear · Material · Age | Product page |
| Your "Is This Safe?" answers and who should not use it | Product page and FAQ, always visible |
| UPI · VISA · MasterCard beside the button | Under every buy button |

## What we need from you

| # | Item | Why |
|---|---|---|
| 1 | **Confirm the Pro strips star rating** and send a review export | We show "5012 reviews" only, no stars, until you confirm |
| 2 | **CDSCO registration number** and the ISO certificate holder | "CDSCO Approved" cannot stand alone |
| 3 | **Remove "47% more oxygen"**, or send its source | It conflicts with your own test |
| 4 | Sources for "#1", "only", user counts, "bought last month", "BEST SELLER" | Left out until sourced |
| 5 | **Founder names, photo and story** | No About page today |
| 6 | **Doctors' consent**, and OK to fix typos in their quotes | Health endorsements |
| 7 | **Hold time:** the product page's hold line vs the FAQ's "maximum of 8-10 hours" | Safety copy must agree |
| 8 | **A sleep photo with the Pro strip worn** | None exists; we show the strip itself for "While Sleeping" |
| 9 | Shipping fee, free-shipping threshold, COD on which products | Your home description says free shipping; the policy says charges at checkout |
| 10 | Refund time: "7-10 business days" or "up to 28 days" | Both are in the policy |
| 11 | Consent wording for email and WhatsApp sign-up | Needed before the form goes live |
| 12 | Company name, address, GSTIN | Footer identity |
| 13 | A transparent or vector logo | Now shown as a black tile |
| 14 | The layered file of the "Next-Gen Nasal Tech" render | Sharper "Layer by layer" |
| 15 | Subscription price confirmation (15 % off listed) | From your subscription app |
| 16 | SHARK5 value and end date; press article links; rights to the Hyrox mark and the Shark Tank photo | Offers and proof shown only with these |

The full list (23 items) is in the preview's footer.

## What to expect

We will not promise a sales lift. What we can show is measured:

| Measured difference | Why it matters for sales |
|---|---|
| Buy button moves from 1.7 screens down to the first screen, with a bar that follows | Fewer shoppers lost before they can act |
| A headline that says what you sell, with the price on the first button | Instagram visitors understand in one screen |
| Main picture in about 2 s instead of 11–15 s on a phone | Fewer people leave before the page shows |
| Proof (Shark Tank, reviews, your test) next to every ask | Answers "does it work, is it safe" at the moment of buying |

**How we prove it:** every buy action already sends a named event (`design/MEASUREMENT.md`). Port the Pro strips page first, run it 50/50 against the current page for 2–4 weeks, and compare add-to-bag rate and orders per visit.

## Next steps

| # | Who | What |
|---|---|---|
| 1 | You | Open the private preview on your phone first, and react |
| 2 | You | Send what you can from the list above (1–3 first) |
| 3 | Us | Quick wins on the live site (about 3 dev-days, no redesign): drop the flag app, fix the claims, rename the shop page, add a Shop link |
| 4 | Together | Build it into your Shopify theme: product → shop page → home (`SHOPIFY-IMPLEMENTATION.md`: about 60 dev-days, ± 30 %), then the A/B test |
