> **A worked example, not a template to copy.** Written by the PM agent on the Sonnet tier in a dry run on 2026-11-26 (Recode Studios, make-up, 322 products), from the brand's crawl, the audit written before the PM layer and the sell-probe measurements of the live site. It passed `pm-check.js` on the first try. It was never approved by the owner and nothing was built from it. Read it for the shape and the depth: every section has a job, a size, a source and a check that can pass or fail. Its content belongs to that brand; a new brand's plan comes from its own data and its own category playbook.

# Sell plan: Recode Studios

> Rendered from `design/SELL-PLAN.json` by `pm-check.js`. Edit the JSON, not this file. Status: **draft** · check: **PASS**

| | |
|---|---|
| Category | beauty-cosmetics · M: make-up (lips, eyes, face; 67 face and body care products sit beside it) (`library/pm/categories/beauty-cosmetics.md`) |
| Store type | wide-catalogue · confidence medium |
| Who lands | Women 18 to 34, new to the brand, tapping a reel or ad after seeing one lipstick; basket of Rs 99 to Rs 999, most products under Rs 500 (playbook beauty-cosmetics §1; price range in clients/recode/source/products.json) |
| From | Instagram reels and Meta ads that show one lipstick (the dry-run brief); no ad library data in source/, so the exact ad products are assumed |
| Lands on | Today most likely the home page or the collection; it should land on the advertised product page with the advertised shade preselected (playbook §3.4) |
| Decision | impulse · awareness: product |
| Job | Get this exact lip colour from the reel, at a small price, delivered, without a second search |
| Must believe | This shade suits my skin and looks like it did in the reel · The price is small and I know the shipping cost before the bag · It is the real brand and it will reach me (dispatch days and COD where available) |
| The one action | Add the reel's shade to the bag |

## What stops the sale today

| # | Problem | Measured | What the shopper does | Fix | Score /17 | Verdict |
|---|---|---|---|---|---|---|
| D2 | Product page: no price inside the first phone screen and the real buy button is below it | No price inside the first 844 px; the only buy control read in screen 1 is "Add to wishlist" at 251 px; first other product 4.7 screens down; headline ready at 1.7 s (limit 1.5 s) | The shopper who tapped the ad cannot see what the shade costs or add it, and scrolls or leaves (this page takes the click) | Gallery at 0.42 screen, name, price, shade chips and Add to bag inside 844 px, sticky buy bar after | 15 | do now |
| D4 | Collection: sold-out cards lead the list and some pictures never paint | First priced card is "Sold Out Rs. 449" at 1.3 screens (limit 0.8); 3 of 25 pictures still blank 1.5 s after reaching the screen; 4.2 screens of held scroll (limit 0) | A shopper taps the first card and finds it unavailable, then judges the whole shelf | Sort in-stock first, mark sold-out last, load pictures as the card enters the screen | 15 | do now |
| D1 | Home: nothing to buy for almost four screens, and the first priced card is sold out | First product with a price at 3.8 screens (limit 1.7), and it reads "Sold Out Rs. 599"; 0 products in the first 3 screens (limit 8); 4th product at 5.5 screens (limit 3) | Reel visitor meets banners and 14 identical tiles, finds no lipstick or price, leaves | Open on one product with price and CTA, bestseller grid starts by 0.85 screen, hide sold-out from shelves | 14 | do now |
| D3 | The phone waits over a minute for the page to be usable | Lighthouse mobile 11 (home), usable at 66 s; 5,073 ms blocked; 8.9 MB and 475 requests; 36 third-party vendors; a popup image is the largest paint on the collection (LCP 63.9 s) | On a phone data plan the shopper sees a blank or jumping page and closes it; ad money is spent on a bounce | Ship the fast theme: no apps on first load, popup out of the first paint, fonts self-hosted | 13 | do now |

## Products the site leads with

| Product | Why |
|---|---|
| recode-velvet-vibes-lip-crayon-1-5-g | In stock, Rs 299 (MRP Rs 349), 15 named shades (Cocoa Glaze to Saturday), 36 pictures, in the brand's own best-selling collection; the product the audit chose for the product page. Review counts and the ad's product are not in source/ |
| recode-true-stay-lipstick-3-5g-01-cherry-rush | In stock, Rs 449, eight shades each its own product, a non-transferable claim in its own description; for the bullet-lipstick shopper |
| recode-velvet-vibes-lip-crayon-set-of-8-1-5-g-x-8 | In stock, Rs 999 against Rs 1,599 MRP: the combo that raises the basket, 9 pictures |
| recode-bold-blossom-matte-mini-bullet-lipstick-set-of-5 | In stock, Rs 499, set of 5, 9 pictures; sits at the prepaid free-shipping line |

## Home: Route a visitor who already knows a little of the brand to the lipstick they want within two screens

**First phone screen:** "Lip crayons in 15 shades, one for every day of the week" · shows hero product, price, cta, shade swatches, top of the first product row · button "Shop Velvet Vibes · ₹299" · proof: Free shipping on prepaid orders above ₹499 (clients/recode/source/content/pages__shipping-policy.md); no rating shown until the reviews export arrives

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | announce-header | navigate | – | 0.2 | none | One real line (free shipping on prepaid orders above Rs 499, per the shipping policy), logo, search, bag with count; 7 menu items at most `S1 S2 S3 S4` | 7 menu items at most (live has 14 flat, each starting with "Recode"); one announcement line; the offer line quotes the shipping policy, not the live bar |
| 0.2 | chip-row | choose | – | 0.1 | none | Chips: Lips, Eyes, Face, Nails, Combos, Under Rs 299; each opens its filtered collection `H3` | 6 chips in one row, no wrapping; each links to an existing collection with its product count |
| 0.3 | hero | sell | ● yes | 0.6 | signature | Velvet Vibes Lip Crayon shown with the shade swatches (Sunday to Saturday names), price Rs 299 and one CTA; the top edge of the first product row is visible under it `H1 S9` | H1 is live text naming lip crayon and the price; price and CTA at or above 0.6 screen; tapping a shade swatch changes the picture and the shade name together; nothing pinned; nothing auto-rotates; the first bestseller row top edge is on screen 1 |
| 0.9 | bestsellers | sell | ● yes | 1.8 | reveal | Eight in-stock products in two columns (no -copy handles, no sold-out), each with picture, name, shade line, price with MRP only where real, Quick add; "Shop all lipsticks" link `H4 S3 S9` | 8 cards, the first inside screen 1.45; pictures painted when the card enters the screen (0 blank at 1.5 s); no card reads Sold Out; ratings shown only if a reviews export exists, else the slot is left out |
| 2.7 | trust | reassure | – | 0.2 | none | Four facts from the policies: free shipping on prepaid above Rs 499, dispatch and delivery days, COD where available, the refund rule worded as written `H2` | Every number matches the shipping and refund policy pages word for word; no payment mark is shown that the brand does not state |
| 2.9 | shade-chooser | choose | – | 0.6 | none | Find your lip: by format (bullet, crayon, liquid, gloss, liner, mini set), each tile with its count `H3` | 6 tiles, each with a real product count from collections.json, each opening the filtered Recode Lipsticks collection |
| 3.5 | combos | sell | ● yes | 0.8 | reveal | Super Saver Combos: sets with the saving computed from listed prices (e.g. Lip Crayon Set of 8, Rs 999 against Rs 1,599 MRP) `H7` | 3 to 4 combo cards, each with price, computed saving and Quick add; savings equal MRP minus price from products.json |
| 4.3 | influencer-picks | sell | ● yes | 0.8 | none | Influencer picks rail (the brand's own collection of 9): product, price, add `H4 H6` | 4 cards from the influencer-picks collection with price and Quick add; no creator video or name is shown unless the client supplies it |
| 5.1 | proof | prove | – | 0.5 | none | Press names (Business Insider, Shark Tank India, CNBC Awaaz, Financial Express, ETRetail) with a visible "to be confirmed" tag; rating summary slot [needs client input: reviews export] `H6` | Names only as seen on the live page, each carrying the visible confirm tag; no rating, count or review text appears that is not in a supplied export |
| 5.6 | new-launches | sell | ● yes | 0.8 | reveal | New arrivals grid (the brand's New Arrivals For Homepage, 13 products), in-stock only `H4` | 4 to 6 in-stock cards with price and Quick add |
| 6.4 | story-faq | story | – | 0.6 | none | Brand line in about 60 words from the About page ("Affordable Luxury", manufacturing partners in Germany, Taiwan, Thailand as stated), then 4 questions answered from the shipping and refund pages `H8 H9` | Story is 60 words or fewer and appears after two product grids; each FAQ answer quotes a policy page; no founder is named (none in source) |
| 6.9 | capture-close | capture | – | 0.2 | none | One-field WhatsApp or email capture with a consent line, then the closing CTA "Shop all lipsticks" `H10 H11 S5` | One field plus consent line; submit shows a toast; the page ends on the primary action |
| 7.1 | footer | navigate | – | 0.2 | none | Policies, contact (toll free number from the refund policy), payment marks as stated, social, open questions block `S6 S10` | Links to pages outside the preview are marked before the tap; payment marks only as the shipping policy states them |

Planned length: **7.3 screens** · first thing to buy at screen **0.3**

## Collection: Let a lipstick shopper pick a format and shade from 21 in-stock products without a wrong tap

**First phone screen:** "Recode Lipsticks" · shows count, filter chips, first-card, second row starting · button "Quick add"

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | header | navigate | – | 0.1 | none | H1 "Recode Lipsticks", 23 products, one line naming the category `C1` | H1 and count are live text; one name for the shelf (live uses three) |
| 0.1 | filters | choose | – | 0.1 | none | Sticky chips: format, finish, price; sort `C2` | Filters come from real attributes with counts; sticky once scrolled |
| 0.2 | grid-a | sell | ● yes | 1.5 | reveal | Six in-stock cards in two columns, shade names kept (Cherry Rush, Spiced Scarlet) not buried after "3.5G-" `C3 C4 S9` | First card top edge at 0.8 screen at most; 6 cards or more in the first 3 screens; 0 pictures blank at 1.5 s; no Sold Out card above an in-stock one |
| 1.7 | trust | reassure | – | 0.2 | none | COD where available, delivery days, refund rule worded as written `C5` | Numbers match the policy pages |
| 1.9 | grid-b | sell | ● yes | 1 | none | Four more cards `C3` | 4 cards with price and Quick add |
| 2.9 | format-guide | choose | – | 0.5 | none | Which format is mine: bullet, crayon, liquid, gloss, liner, mini set, one line each from product descriptions `C6` | Each line is quoted or paraphrased from a product description; no wear-time claim |
| 3.4 | grid-c | sell | ● yes | 3 | none | The remaining in-stock products, 6 per load step, no auto infinite scroll `C3 C9` | 21 in-stock products reachable; sold-out ones sit last and are marked |
| 6.4 | kits-next | sell | ● yes | 0.8 | none | Lip combos with computed saving, then the sibling collection links and a closing CTA `C7 C8` | Page does not end on the footer; combo savings equal MRP minus price |

Planned length: **7.2 screens** · first thing to buy at screen **0.2**

## Product: Turn "I want this shade" into Add to bag in the first screen

**First phone screen:** "Velvet Vibes Lip Crayon" · shows name, price, choice, buy, policy, selected shade name · button "Add to bag · ₹299" · proof: Made in India, manufactured by KASCAP Glass Pvt. Ltd. with licence number (product description in clients/recode/source/products.json); rating shown only from a supplied export

| Starts at screen | Section | Job | Sells | Screens | Motion | Carries | Accepted when |
|---|---|---|---|---|---|---|---|
| 0 | buy-block | sell | ● yes | 1 | none | Gallery at 0.42 screen with the selected shade swatched, name, benefit line, price Rs 299 (MRP Rs 349), 15 shade chips with their names, Add to bag, Buy now, COD and delivery line, refund rule `P2 P3 P5 P6 P7 P8 P9 P10 P11 P12` | Name, price, shade chips and an uncovered Add to bag button all inside 844 px (the current preview has the button at 0.8 screen with something covering it); the shade from the ad link is preselected; no drop-down for shades |
| 1 | highlights | explain | – | 0.4 | none | Finish, format (lip liner and lipstick in one), soft matte, 15 shades, everyday and travel use, taken from the description `P13` | Every bullet is in the description_text; no wear time or ingredient claim |
| 1.4 | on-skin | prove | – | 0.8 | reveal | The brand's 36 product pictures: swatches and shade shots; arm swatches on three skin tones are [needs client input] `P2` | A picture per shade where one exists; the missing skin-tone swatches show a visible placeholder, nothing generated |
| 2.2 | bundle | sell | ● yes | 0.6 | none | Lip Crayon Set of 8 at Rs 999 against Rs 1,599 MRP, and True Stay Lipstick in 8 shades `P17` | Saving shown equals MRP minus price; Quick add works |
| 2.8 | details | explain | – | 0.6 | none | How to use, patch-test and external-use lines, manufacturer and licence block as written, ingredients [needs client input] `P14` | Compliance block word for word; ingredient list is a visible placeholder until supplied |
| 3.4 | reviews | prove | – | 1.2 | none | Summary and verbatim reviews from the client's reviews-app export; nothing until supplied `P4 P15` | No star, count or quote that is not in the export; the empty state says reviews will appear here |
| 4.6 | faq-cross-sell | sell | ● yes | 0.9 | none | 4 questions from the shipping and refund pages, then similar lipsticks and a recently viewed rail `P16 P17 P19` | Cross-sell cards with price and Quick add; session rail shows only products the visitor opened |

Planned length: **5.5 screens** · first thing to buy at screen **0**

## Where a paid click lands

| Ad | Lands on | Why |
|---|---|---|
| A reel or ad showing one lipstick or lip crayon in one shade | product | Product page with that shade preselected: the click came for it (playbook §3.4, PM-MINDSET §4c rule 1) |
| A combo, set of 8, or an under-₹X price offer | collection | The offer collection (Super Saver Combos) with the rule in its header; home hides it below a hero |
| Brand film, founder or press | home | Home with a product and price in the hero; never the About page |

## Gate numbers for this brand

| Page | Gate | Category number | This brand | Why |
|---|---|---|---|---|
| home | firstProductMaxScreens | 1.7 | **1.45** | Playbook beauty-cosmetics §9, make-up: first product card by 1.25 screens, measured at card top + 160 px, so 1.45; the reel shopper is an impulse buyer. |
| home | minCardsFirst3Screens | 8 | same |  |
| home | maxScreensToFourProducts | 3 | same |  |
| home | maxLeadInScreens | 1 | same |  |
| home | maxLengthScreens | 10 | same |  |
| home | maxNoSellStretchScreens | 1 | same |  |
| home | maxPinnedScreens | 0 | same |  |
| home | maxPinnedBeforeProductsScreens | 0 | same |  |
| home | headlineByMs | 1500 | same |  |
| home | maxNeverPainted | 0 | same |  |
| home | maxLateShare | 0.25 | same |  |
| collection | firstProductMaxScreens | 0.8 | same |  |
| collection | minCardsFirst3Screens | 6 | same |  |
| collection | maxLeadInScreens | 0.5 | same |  |
| collection | maxNoSellStretchScreens | 1 | same |  |
| collection | maxPinnedScreens | 0 | same |  |
| collection | headlineByMs | 1500 | same |  |
| collection | maxNeverPainted | 0 | same |  |
| collection | maxLateShare | 0.25 | same |  |
| product | buyInFirstScreen | true | same |  |
| product | priceInFirstScreen | true | same |  |
| product | maxPinnedScreens | 0 | same |  |
| product | headlineByMs | 1500 | same |  |
| product | maxNeverPainted | 0 | same |  |

## Team

| Role | Task | Delivers | Accepted when |
|---|---|---|---|
| revamp-auditor | Verify the existing audit against the live site on the three pages and list every fact the preview may state (shades, prices, MRPs, policy lines, press names); mark each missing proof | clients/recode/audit/report/FACTS.md | Every price and MRP on the plan's hero products matches products.json · Each missing proof (ratings, ingredients, skin-tone swatches, founder) is listed as a client question · The shipping and refund lines are quoted word for word |
| revamp-researcher | Short update of the beauty-cosmetics benchmark table (dated 2026-11-26, so under 90 days): measure two Indian makeup stores with 200+ products using sell-probe.js --url | clients/recode/research/beauty-cosmetics-references.md | Each store has first-product screen, cards in 3 screens and page length measured at 390 px · Each pattern is rated for phone fit and none is copied wholesale |
| custom:catalogue-curator | Who you are: a Shopify catalogue editor who cleans a 322-product makeup catalogue for display. Produce the curated shelf lists the plan names: in-stock only, no -copy duplicates, shade names pulled out of titles | clients/recode/design/CURATED-SHELVES.json | No handle ending -copy and no sold-out product in any shelf · Every handle in the file exists in products.json · Shelves match the plan: bestsellers 8, combos 4, influencer picks 4, new launches 6 |

## Open questions for the owner

- Which product do the reels and ads actually show? No ad library data is in source/. The plan assumes Velvet Vibes (the product the audit picked); the hero and the landing link change if it is another.
- Ratings and reviews live in a reviews app and are not in source/. Every rating slot is left out or a visible placeholder. Need the export from the client.
- The refund policy says no return or refund once delivered and no exchange of opened products, and the live offer bar says free shipping above ₹999 while the shipping policy says prepaid above ₹499 (both in source/). The plan quotes the policy pages; the client must confirm which is true and whether a replacement for a wrong or damaged item exists. A shade-anxious buyer may hesitate at this line.
- No FAQ page exists. The plan's 4 questions are answered only from the shipping and refund pages; the client may supply more.
- The playbook's shoppable-reels row is replaced by an Influencer picks product rail because no reel or creator video is in source/ (Instagram content was not collected).
- Skincare (67 face and body care products) sits beside make-up. The plan follows sub-type M only; if the ads also sell skincare, a concern chooser is needed (playbook sub-type S).
- Press logos (Shark Tank India and others) were seen on the live home page but are not in source/; the plan shows names with a confirm tag until the client gives context.
- Question for the senior: sell-probe read "Add to wishlist" as a buy control on the live product page (251 px), so the live buy-in-first-screen check passes although the real Add to cart is below it. Should the probe ignore wishlist buttons? No gate was changed.

## Plan check

- ✓ **complete**: no TODO left
- ✓ **category**: playbook library/pm/categories/beauty-cosmetics.md
- ✓ **category**: storeType "wide-catalogue" (one of single-hero, small-range, mid-catalogue, wide-catalogue, landing)
- ✓ **shopper**: who, from, landsOn, job and nextAction answered
- ✓ **shopper**: decision "impulse", awareness "product"
- ✓ **shopper**: 3 beliefs (2 to 4)
- ✓ **diagnosis**: 4 of 4 problems carry a measured number, a source file that exists and the 11 PXL answers of PM-MINDSET §5 (need 3)
- ✓ **products**: 4 hero products named with a reason
- ✓ **home**: job and primary action stated
- ✓ **home**: first phone screen: headline and button wording written
- ✓ **home**: 13 sections (need at least 3)
- ✓ **home**: every section has a job, a size, a motion level and an acceptance check
- ✓ **home**: every fact-carrying section names a source file that exists
- ✓ **home**: at most one signature moment on the page
- ✓ **home**: the first section with a buyable product starts 0.3 screens down (limit 1.45)
- ✓ **home**: 0 screens of story, explanation or proof before a buyable product (limit 1)
- ✓ **home**: planned length 7.3 phone screens (guide 10; a guide, not a gate: say in openQuestions why the page needs more)
- ✓ **home**: longest stretch with nothing to buy: 1 screens from screen 6.4 (limit 1)
- ✓ **home**: 0 screens of pinned scroll before the first section a visitor can buy from (limit 0)
- ✓ **home**: 0 screens of pinned scroll planned (limit 0)
- ✓ **collection**: job and primary action stated
- ✓ **collection**: first phone screen: headline and button wording written
- ✓ **collection**: first phone screen shows the first product card
- ✓ **collection**: 8 sections (need at least 3)
- ✓ **collection**: every section has a job, a size, a motion level and an acceptance check
- ✓ **collection**: every fact-carrying section names a source file that exists
- ✓ **collection**: at most one signature moment on the page
- ✓ **collection**: the first section with a buyable product starts 0.2 screens down (limit 0.8)
- ✓ **collection**: 0 screens of story, explanation or proof before a buyable product (limit 0.5)
- ✓ **collection**: longest stretch with nothing to buy: 0.5 screens from screen 2.9 (limit 1)
- ✓ **collection**: 0 screens of pinned scroll planned (limit 0)
- ✓ **product**: job and primary action stated
- ✓ **product**: first phone screen: headline and button wording written
- ✓ **product**: first phone screen shows name, price and buy (has: name, price, choice, buy, policy, selected shade name)
- ✓ **product**: 7 sections (need at least 3)
- ✓ **product**: every section has a job, a size, a motion level and an acceptance check
- ✓ **product**: every fact-carrying section names a source file that exists
- ✓ **product**: at most one signature moment on the page
- ✓ **product**: the product page opens on the buy block
- ✓ **product**: 0 screens of pinned scroll planned (limit 0)
- ✓ **gates**: 1 gate overrides, each with a reason
- ✓ **team**: 3 team members, each with a task, a deliverable and acceptance checks
