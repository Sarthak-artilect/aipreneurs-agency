# Underneat — a new website, built around your customer's day

*Concept by Artilect for Underneat · 26 October 2026 · working preview of three pages: home, Shapewear, Strapless Butt Lifting Bodysuit*

## What holds the current site back

You already have what most brands spend years building: a clear reason to exist ("shapewear for Indian bodies and Indian weather"), photos of real Indian women of many sizes and skin tones, and ratings shoppers trust (4.7 from 2708 reviews on your best bodysuit). The current site hides these.

| What a shopper sees today | Why it costs you |
|---|---|
| Your best lines ("Fits are tested against Indian body proportions", "XS to plus size") sit inside a collapsed "Read more" block | First-time visitors never learn why Underneat is different |
| "Shop by Solution Area" is one rail among many | Your best way to help someone choose is easy to miss |
| The menu sends Shapewear, Bodysuit, Backless and Minimizer bras to search results | Shoppers land on unsorted lists instead of curated collections |
| The bodysuit page says both "not eligible for return" and "must be raised within 7 days"; it says free shipping over ₹1000 and 2–4 day delivery, while the policy page says ₹999 and 7–8 days | Doubt at the exact moment of purchase, on a product that can't be returned |
| On a phone, the main image takes 5.3–6.3 seconds to appear; every page shows script errors; zoom is switched off | Slow, fragile and harder to use for many shoppers |

Full audit: `audit/report/SUMMARY.md`.

## The concept: Nine to Nine

It's named after your own line: *"we're thinking of your 9 AM commute and your 9 PM plan."*

- **The day.** The home page opens in warm morning cream, with the everyday pieces that have to last through heat, a commute and a long workday.
- **The evening.** As you scroll into "Your 9 PM plan", the page turns to your deep cocoa, with the bodysuits, saree shapewear and dresses for the evening.
- **"What do you need it to do?"** Shop by need (Bust, Tummy, Waist, Hip, Butt) is now the centre of the home page and the first item in the menu.
- **Confidence before buying.** Every card shows the size range and a size guide; every shapewear piece shows how firm it is (Low, Mid, High); the bodysuit page answers "will it slip?", "do I need a bra?" and "is there an opening?" right beside the photos.
- **Your colours, your voice.** Cocoa, coral and cream from your logo and current site; your real photos; your words, quoted as you wrote them. Nothing is invented: where we don't have a fact (fabric composition, a founder portrait), the preview shows a clear "needs your input" tag.

## Before and after

| Page | Before (live) | After (preview) |
|---|---|---|
| Home, desktop | `audit/before/home-desktop.png` | `audit/after/home-desktop.png` |
| Home, phone | `audit/before/home-mobile.png` | `audit/after/home-mobile.png` |
| Shapewear, desktop | `audit/before/collection-desktop.png` | `audit/after/collection-desktop.png` |
| Shapewear, phone | `audit/before/collection-mobile.png` | `audit/after/collection-mobile.png` |
| Bodysuit, desktop | `audit/before/product-desktop.png` | `audit/after/product-desktop.png` |
| Bodysuit, phone | `audit/before/product-mobile.png` | `audit/after/product-mobile.png` |

## Six moments to look for

1. **9 AM to 9 PM** (home). Scroll past "Your 9 PM plan" and the whole page shifts from cream to cocoa; scroll back and morning returns.
2. **Shop by need** (home). Five large photo cards (Bust, Tummy, Waist, Hip, Butt) with the number of styles in each.
3. **"What does your day need?"** (home). One switch between *9 AM* everyday picks and *9 PM* occasion picks.
4. **"What are you wearing it under?"** (Shapewear). Tap Saree, Bodycon & dresses, Low back & deep neck or Everyday, and the grid rearranges itself to the pieces your own collection text recommends for that outfit.
5. **How firm is it?** (Shapewear and bodysuit). A three-step scale that fills to each piece's compression level, taken from your product tags.
6. **The bodysuit page.** Large photos with the bodysuit's features labelled (straps, silicone grip, opening), a clear size chart with the "choose the bigger size" tip, your returns rule stated plainly, "Wear it with" nipple covers (your own FAQ says to), and, on phones, an "Add to bag" bar that stays within thumb reach.

## What it should do for the business

We don't promise numbers we can't measure; these are the changes the preview makes, and why they matter.

| Change | Measured in the preview | Why it matters |
|---|---|---|
| Lighter pages | 634–989 KB on phones (live: 1.35–1.96 MB); 0.7 MB on desktop (live: 9.6–17.8 MB) | Faster pages keep more visitors, especially on mobile data |
| No script errors, zoom allowed | 0 console errors; accessibility 96–100 (live: 67–89) | Fewer broken interactions; easier for every shopper |
| Desktop speed | Performance 98–99 (live: 67–86) | |
| One honest returns and shipping message | Matches your policy pages | Fewer surprised customers and fewer support tickets on non-returnable items |
| Size and firmness shown before purchase | On every card and product page | Answers the main worry before checkout, where it matters most for pieces that can't be returned |
| Need-led and outfit-led browsing | Five need entry points, four outfit filters | Fewer steps from "I need something for my saree blouse" to the right piece |

On phones, the preview scores 73–78 for speed. That's because a prototype builds its pages in the browser; your Shopify theme builds them on the server, which removes most of that delay. We'll measure again on a staging theme before quoting a phone score (details: `audit/report/BEFORE-AFTER.md`).

## What we need from you

1. Fabric composition of Airflow+ and Sensil, and how the two relate.
2. Which shipping wording is current: ₹999 or ₹1000, and 7–8 days or 2–4 days?
3. Confirm the founder portrait: the preview uses the live site's `Kusha_JPG.jpg` (identified by filename only). Is it Kusha Kapila, and is it cleared for use?
4. Compression levels for the 10 untagged shapewear pieces.
5. Whether to merge the colour-split duplicate listings (the separate Beige bodysuit and Black tummy-tucker listings).

The full list is in `design/DESIGN-DIRECTION.md` §6. Next step: a 30-minute walkthrough of the live preview, then a fixed quote for the Shopify build (`SHOPIFY-IMPLEMENTATION.md`).
