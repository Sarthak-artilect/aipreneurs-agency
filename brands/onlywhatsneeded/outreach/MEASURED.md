# Only What's Needed: measured on 4 Dec 2026

Read-only, on a phone-size screen (390 × 844, iPhone browser identity). Raw files in `probe/` (`*-live.*` = onlywhatsneeded.in, the rest = the hosted preview). Lighthouse 12.8.2, phone profile, two runs each.

| What | Live store | Hosted preview | How |
|---|---|---|---|
| Whey protein page, main picture (LCP) | 11.4 s, 11.9 s | 2.4 s, 2.4 s | Lighthouse |
| Home, main picture | 20.3 s, 3.6 s (very variable) | 2.1 s, 2.3 s | Lighthouse |
| Shop All, main picture | 8.1 s, 3.6 s | not run | Lighthouse |
| Speed scores, phone | home 50 / 73 · product 53 / 44 · shop 51 / 68 | home 99 / 98 · product 98 / 98 | Lighthouse |
| Home, first screen | A video and a picture headline ("24G PROTEIN PER SCOOP…" is an image); no H1; "Order Now" button | H1 "Food meets democracy.", "Order Now · ₹3,899" button, trust strip | `probe/home-live.json` intro.headline = "Our Products"; texts probe: no H1, no "food meets democracy" / "voted" / "every batch" in text |
| Whey protein page, first screen | A video; a bar fixed to the foot carries the name, **the price ₹3899** and Order Now. The pack details, "units sold" and "Reviewed" sit at 1,041 px (1.2 screens) | Price at 541 px, Add to bag at 793 px; cancel / replacement lines at 912 to 957 px | `probe/product-live.json`, texts probe; `probe/product.json` |
| Whey protein page, delivery / cancellation / replacement text | None on the page; "Returns & Refunds" is a footer link at 3.7 screens | "Cancel any time before your pack gets delivered." and the replacement line under the button; PIN-code delivery check | texts probe |
| Shop All | No H1; a category rail (All, Whey, Yeast, Plant, Plant & Yeast, Bundles); cards with price and ADD; no sort; no price per kg; the grid scrolls inside a box (page is 1 screen) | H1 "Shop all", Filter and Sort (incl. ₹/kg low to high), ₹/kg on every card, "Which protein is mine?" | texts probe, `probe/collection*.json` |
| Proof as text | "View results for every test, for every batch" IS text on the product page (2.6 screens); on home the headline, vote counts and test stamps are not in text | Votes, "Every batch tested. Every result public" and the tests as text | texts probe |

## What changed since the October audit

| October claim | 4 Dec | In the deck |
|---|---|---|
| The whey protein page is squeezed sideways; price and Order Now cut off | **No longer true.** The page lays out normally; a sticky Order Now bar sits on the first screen; the price is one screen down | Reworded: "Your bestseller hides its price" |
| Main image 9 to 15 s on every page | Product 11 to 12 s; home and shop vary between 3.6 s and 20 s | Said about the bestseller page only |
| Shop All has no filters | A category rail exists now | Reworded: no heading, no sort, no price per kg |
| Some packs do not show on Shop All | Not re-verified | Dropped |
| Headlines, stamps, tables and reviews are images | Home headline, votes and stamps: still images. Product page test heading: text | Said about home |

## What the deck must not say

- That the product page is cut off or broken on a phone.
- A revenue, conversion or order figure.
- Which technology the preview is built on, beyond "a modern, performance-focused foundation".
- That the whole website was rebuilt: three pages exist.

## What will go out of date

The live speed figures vary run to run (home 3.6 s to 20.3 s). Re-run before sending and keep the wording at "over ten seconds" only while the product page measures that.

## Corrections after the pitch review (4 Dec)

- **The price is on the first screen of the live whey protein page**, in the fixed bar. The deck must not say the price is hidden. What sits a screen below is the reviews, the pack sizes and the test results.
- **Speed figures are Google's throttled test.** The probe's 1 s frame on a normal connection already shows the picture. The deck says "in Google's phone speed test".
- **Shop All live shows a price and stars on every card.** What it lacks is price per kg and a sort. The preview shows a rating on 1 of 4 cards in the Shop All capture (cards without reviews in source show none), so the deck does not claim ratings on every card.
- **Prices in the preview are from the October crawl**: Yeast ₹2,299 in the preview against ₹2099 live on 4 Dec. Refresh before sending, or expect the founder to notice.
