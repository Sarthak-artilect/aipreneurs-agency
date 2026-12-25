# Only What's Needed: a store as honest as your label (V2)

For Revant Himatsingka (Food Pharmer) · concept preview V2, 2026-11-05

> The preview is **private and `noindex`**: Google cannot see it, and nothing on your live store has been touched. Every fact on it comes from your own site. Anything we could not find is listed once, in the footer, never filled in.

## What changed since the 5/10

V1 told your proof story well but did not sell. You named The Whole Truth as the bar. V2 keeps the "Front of Pack" idea and rebuilds the store around it.

| You saw in V1 | V2 now |
|---|---|
| Phone product page: no price or button in the first screen | Price at 541 px, **Add to bag + Buy now** at 793 px (phone screen is 844); sticky split bar after that |
| Home: no "Shop all", no help choosing until the very end | Price on the hero button ("Order Now · ₹3,899"), trust strip, store cards, "Which protein is mine?" tiles, sticky "Shop protein" bar |
| Shop All: first product ~1,460 px down, chips only | First product at 425 px; filters, sort, compare table, bundles |
| Bag was a toast | Bag drawer with quantity and subtotal; search over all 14 products |
| Pouch small, page pale | Pouch 820 px wide on a full whey-blue panel (full width on phones); headline 128 px |
| 34 grey "[needs client input]" boxes | **0 above the footer**; the 15 open items sit in one footer list |
| Cards were spec rows | Store cards: pack shot, price, ₹/kg, ★ rating with the exact count, one-tap add |
| Product page motion barely moved on phones | Every page passes the phone motion check |

## Scores (measured)

| Page | Design rubric /40 (bar 34) | Store checklist /20 (bar 17) | Facts check | Phone motion | Speed, phone (live → V2) | Accessibility (live → V2) |
|---|---|---|---|---|---|---|
| Home | 32 → **35** | 14 → **20** | pass | pass | 64 → **96** | 84 → **100** |
| Shop All | 32 → **33** | 14.5 → **19** | pass | pass | 52 → **95** | 93 → **100** |
| Product | 32 → **33** | 14.5 → **18** | pass | pass | 56 → **97** | 79 → **100** |

| Main image appears (phone) | Live | V2 |
|---|---|---|
| Home | 10.4 s | **2.7 s** |
| Shop All | 14.7 s | **3.0 s** |
| Product | 9.1 s | **2.6 s** |

Small print: Lighthouse on our machine, one run each; the preview has no CDN and **none of your analytics tags** (GTM, Facebook, Mixpanel, New Relic), which the real store adds back. Home and Shop All are still a little over Google's 2.5 s line. Details: `audit/lighthouse/v2-summary.md`, `audit/report/BEFORE-AFTER.md`.

## Learned from the category, built with your own facts

We studied what makes protein stores convert (The Whole Truth included) and rebuilt each pattern from **your** data, in your label language. Nothing was copied.

| Store pattern | Your version in V2 | Source |
|---|---|---|
| Price per kg on sizes | **₹/kg on every card, size chip and sort** (e.g. 1 kg ₹3,899/kg, 2 kg ₹3,850/kg) | your listed prices |
| Card = mini buy box | Store card with price, ₹/kg, ★ rating + exact count, "+" add | your product data |
| Buy box in the first screen | Price, sizes, quantity, Add to bag, Buy now, cancel / replacement / UPI lines | your PDP + policies |
| Sticky buy bars | Split "Add to bag \| Buy now" on the phone PDP; "Shop protein" bar on home and Shop All; label strip on desktop | — |
| Trust promises near the top | Only your real ones: 7 tests · cancel before delivery · 7-day replacement · UPI & cards · wallet 5 % | FAQs, refunds policy, live PDP line |
| Bundles | Shaker bundles with savings computed from your prices (₹200 / ₹299 less than separate) | your Shop All cards |

**What only you have, now one scroll from a buy button:**

| Yours | Where it shows |
|---|---|
| Per-batch results **in the page** (not a link out) | Seven Stamps on the product page; "7 Critical Lab Tests PASSED" stamp on every card |
| **7 tests**, incl. the amino acid profile | Named one by one, each linked to the live reports |
| Products **voted by the public** ("255,036 people voted") | Home "Voted" chapter |
| The **full label on the front of the pack** | The Unfold: your label becomes the home page, in live text |

## Three signature moments (unchanged idea, bigger)

| Moment | Page | V2 |
|---|---|---|
| **The Unfold** | Home | The whey pouch's label opens into large label panels; on phones it fills the screen |
| **The Colour Code** | Shop All | Pouches slide into filter chips that carry the pouch inside |
| **Seven Stamps** | Product | Each test gets a real PASSED stamp as you read |

All three work without motion too (reduced motion and slow phones get the full page, still).

## Still open (honest)

| Item | State |
|---|---|
| Product page at 33/40 (bar 34) | You accepted it; the phone stamp beat still reads a little jumpy |
| Shop All at 33/40 (bar 34) | You accepted it; a filter tap on phones lands the first result ~130 px under the sticky bar (known fix) |
| Other product pages | Only the 1 kg cocoa whey page is built in the demo; other links show a "not part of the preview" note |
| 15 client inputs | Still open (below); each shows once in the footer until you send it |

## How we prove it on the live store

Scores show the page is better built. **Whether it sells more needs live data**; we will not quote an uplift before an A/B test. Every buy action already fires a named event (`design/MEASUREMENT.md`):

| Question | Events | GA4 |
|---|---|---|
| Do more people add to bag? | `pdp_add_to_bag`, `pdp_bar_add_to_bag`, `pdp_strip_add_to_bag`, `collection_card_add`, `home_card_add`, bundle and search adds | `add_to_cart` |
| Does the first-screen buy box get used? | `pdp_add_to_bag` vs `pdp_bar_add_to_bag` | — |
| Does choosing help? | `home_chooser`, `collection_filter`, `collection_sort`, `collection_compare_filter` | `view_item_list` refinement |
| Do the delivery and trust lines matter? | `pdp_pincode_check`, `pdp_whatsapp` | — |
| Does proof pull people in? | `home_tested_reports`, `collection_reports`, `home_vote` | — |
| Sign-ups | `home_capture_submit` | `sign_up` |

Plan: port the product page first, run it 50/50 against the current page for 2–4 weeks, compare add-to-bag rate and orders per session.

## What we need from you (15)

| # | Item | Where it shows |
|---|---|---|
| 1 | Delivery window, shipping fee, COD, free-shipping threshold (and a shipping policy page) | Product buy box, trust strip, footer |
| 2 | Review text + photos, "verified" flag, Real Feedback reels | Product reviews, home proof |
| 3 | Answers to the 10 product FAQs | Product FAQ |
| 4 | Scoop size, servings, nutrition per scoop as text, allergens (concentrate) | Product, compare table |
| 5 | Review counts for the 2 kg packs and combos; isolate combo price (₹3,998 is ₹200 above its parts) | Cards, bundles |
| 6 | Which pack is the bestseller; "new launch" label for yeast | Cards |
| 7 | Sign-up consent wording | Home sign-up form |
| 8 | Press / creator mentions | Home proof |
| 9 | Shaker photo as a transparent PNG | Bundles |
| 10 | Photo of the "without lecithin" pack | Shop All |
| 11 | 2 kg pack shots | Shop All, product picker |
| 12 | Dates of the votes and polls | Home "Voted" |
| 13 | Which unflavoured price is current: ₹3,499 or ₹3,399 | Everywhere |
| 14 | Footer year | Footer |
| 15 | The logo as SVG | Header, footer |

## Worth fixing on the live site anyway

| Found | Why it matters |
|---|---|
| Wrong product meta descriptions (unflavoured whey says "Plant Protein Powder: Coffee") | Wrong text in Google |
| Terms & Conditions is a generic platform template ("Pharmaceutical Drugs", "Online Doctor") | Legal and trust risk |
| Two unflavoured whey prices (₹3,499 / ₹3,399) | Confusing |
| 500 g whey (99K units sold) missing from /shop/all | Top seller hard to find |
| Phone product page squeezed sideways; zoom disabled | Lost orders on mobile |

## Next steps

| # | Who | What |
|---|---|---|
| 1 | You | Open the private preview, phone first, and react |
| 2 | You | Send what you can from the 15 |
| 3 | Us | Quick wins on the live site (~3 dev-days, no redesign) |
| 4 | Together | Confirm custom-component limits with Mosaic Wellness, then port product → Shop All → home (`IMPLEMENTATION.md`: ≈ 75 dev-days incl. quick wins, ±30 %) and start the A/B test |
