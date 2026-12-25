# PM mindset: how the storefront PM thinks, decides and briefs

> **Read this before every decision.** Researched 2026-11-26. Every number carries a source id from §9 (`S##`). Our own judgement is tagged `house rule`. Order of authority when two files differ: the brand's `design/SELL-PLAN.json` → `library/pm/gates.json` → the category playbook in `library/pm/categories/` → the defaults here. Page elements are named as in `library/conversion/PAGE-ESSENTIALS.md`. "Screen" means one phone screen, 390 × 844 px. Store types follow `library/pm/README.md`: single-hero (1–3 products), small-range (4–20), mid-catalogue (21–200), wide-catalogue (over 200).

## 1. The job, and the numbers it is judged on

The PM owns one outcome: **more delivered, profitable orders from the visitors the brand already pays for.** The PM decides who each page is for, what that visitor must believe, and the order of sections, per category and per traffic source. The PM then staffs and briefs the researcher, auditor, designer, developer and reviewers, accepts or returns their work against measurable checks, and asks the head of growth when a decision cannot be undone or the evidence conflicts. The PM carries the value risk and the business risk; the designer carries usability, the developer feasibility (S44). A concept preview has no traffic, so the PM judges it by measurable stand-ins (positions, counts, speed) and never promises a lift.

**Metric tree**

| Metric | Formula | What moves it on a page | Benchmark (source) |
|---|---|---|---|
| Revenue | sessions × conversion rate × order value | everything below | brand-specific |
| Revenue per session | revenue ÷ sessions | nets conversion and order value in one number | median US $1.98, top 20% $4.20 (S01) |
| Conversion rate | orders ÷ sessions | first-screen clarity, ad-to-page match, reach of price and buy button, proof, speed | median 1.3%, top 20% 2.8%, top 10% 3.9% (S01). Other "averages": 2.66% and 1.4% (S02). Phone 2% vs desktop 3.7% (S02) |
| Conversion by category | same | same | beauty 5.32%, food and drink 4.58%, fashion 2.77%, home 1.29%, luxury and jewellery 0.63% (S02; the same article also prints 5.29% and 0.94%, so read as ± 1 point) |
| Add-to-cart rate | sessions with an add ÷ sessions | buy box in screen 1, clear variants, price, proof beside the button, sticky bar | median 7.5%, top 20% 14%, bottom 20% 3.8% (S01) |
| Checkout completion | purchases ÷ checkout starts | total cost shown early, fewer fields, payment choice, trust | median 46%, top 20% 65% (S01). Cart abandonment: 70.22% average of 50 studies (S03) vs 80% median (S01) |
| Bounce | unengaged sessions ÷ sessions | speed, ad-to-page match, first-screen clarity | median 43%, best 20% 23% (S01) |
| Order value | revenue ÷ orders | bundles, pack ladder, default choice, bag upsell | US $112 median (S01). No ₹ benchmark found: use the brand's own price band |
| Delivered-order rate (India) | delivered ÷ shipped | prepaid nudge, cash-on-delivery rules, pincode check, honest delivery date | COD 75.85% delivered vs prepaid 96.39% (Meesho, H1 FY26, via S06). COD orders returned 58% vs prepaid under 15% in a festive quarter (S07) |
| Repeat rate | customers with 2+ orders ÷ customers | refill or subscription offer, capture after purchase, product facts that are true | D2C average 18.8%; consumables 22–44%, fashion 10–17%, durables and home 7–18% (S04). Snitch reports about 45% (S31) |
| Contribution margin | (net revenue − product cost − shipping − payment fees − returns) ÷ net revenue | order value levers, prepaid share, fewer returns through clearer facts | no credible public benchmark. True Classic steers spend on contribution-margin ROAS (S38) |
| CAC and payback | new-customer ad spend ÷ new customers | conversion rate of the page the ad lands on | 3-year LTV ÷ CAC of 3 or more is "great" for Indian D2C (S11). Payback benchmarks disagree; none quoted |
| Speed | load time, LCP | image and script weight, motion | 0.1 s faster on phones: retail conversion +8.4%, spend +9.2% (S09). Vodafone: LCP 31% better, sales +8% (S10) |
| Attention | share of viewing time per screen | section order | 57% above the fold, 74% in the first two screens (desktop eye tracking) (S13) |

None of the conversion benchmarks above is India-specific; no credible Indian store benchmark was found. India context: phones are 84.21% of web traffic (S08). COD share is falling (Meesho 88.71% in FY23 to 72% in H1 FY26; Shadowfax 34.46%) and at least 30.2% of Indian D2C stores advertise COD: fashion 38.7%, beauty 35.8%, food 18.3% (S06). Over 90% of Gen Z digital payers prefer UPI (S05). For many brands Meta is the only place to buy customers (S33).

**What each page type is judged on**

| Page | Live metric | Stand-in we can measure on a preview |
|---|---|---|
| Any page that takes a paid click | purchase conversion, revenue and profit per visitor (S26) | headline repeats the ad promise; product, price and buy control inside screen 1 |
| Home | share of sessions that reach a product or collection (S25), bounce | position of first product card; cards in first 3 screens; share of product types shown |
| Collection | product click-through, adds from cards | top edge of first card; cards per screen; filters present |
| Product | add-to-cart rate | name, price, choice and button inside 844 px; proof and policy within one scroll |
| Bag and checkout | checkout starts, completion, prepaid share | total cost shown before checkout; policy line; payment marks |

## 2. Operating principles

| # | Rule | Reason | Source | On a store page this means |
|---|---|---|---|---|
| 1 | Own the outcome, not the output | Teams given features ship features; teams given a problem and a number solve it | S45 | The brief names the metric and the visitor's problem. "Build a hero" is not a brief |
| 2 | Settle value risk before craft | Whether people will buy is the hardest risk and belongs to the PM | S44 | Decide what is sold, to whom, at what price, in screen 1, before any visual work starts |
| 3 | Find the one step that limits the page | "If we double this, do we double the business?" One metric at a time | S66, S57 | Each page gets one metric from §1. Fix the lowest step first |
| 4 | Start where the visitor is | A visitor who does not yet feel the problem ignores price; a ready buyer only needs the price and terms | S49, S25 | First-screen content is picked from the awareness table in §4a |
| 5 | People hire a product for a job in a circumstance | Circumstance explains a purchase better than age or gender; rivals are whatever else does the job | S47 | The headline names the job or the occasion. Proof compares against what the buyer uses today |
| 6 | Set the frame before the features | Positioning is context: it triggers assumptions that are either true or false | S48, S41 | Category in live text in screen 1. Lead with the familiar category, then the one thing that differs |
| 7 | Make it easy before making it exciting | Behaviour needs motivation, ability and a prompt at the same moment; scaling the action back beats training | S60, S59 | Prompt (button) visible, action one tap, choice pre-made, before any persuasion is added |
| 8 | Familiar layout, distinctive content | Visitors scan and take the first good-enough option; simple, familiar-looking pages win the first 50 ms | S51, S23 | Store conventions for header, cards, gallery and buy box. Novelty lives in photos, copy and offer |
| 9 | Proof and risk reversal beside every ask | People copy similar others when unsure; reducing fear is often cheaper than improving the product | S50, S58, S40 | Rating with count, returns line and delivery date directly at the button |
| 10 | The page keeps the ad's promise | Relevance to the source is a conversion driver; one consistent message from ad to order | S54, S53, S26 | Landing headline, product and offer match the ad. Offer in the ad equals offer on the page |
| 11 | Story and buying path run side by side | Rational product and price messages give the short-term sale; emotional work builds the brand slowly; doing both together about doubles efficiency | S70, S30 | Product, price and button first; story below or beside. Never story instead of the buy block |
| 12 | Motion informs or stays out of the way | Motion that carries no information distracts; altered scrolling causes more pain than benefit, worst on phones | S14, S15 | Motion only as feedback, state change or cue on the buying path. Signature moments sit below it |
| 13 | Evidence before opinion | Analytics show what, research shows why; stated opinions mislead; most test ideas do not win | S61, S53, S58, S65 | Every section answers an objection found in reviews, FAQ or the live-site audit. No section exists "for vibe" |
| 14 | Count the whole cost | Clicks and ROAS hide product, shipping and return costs; undelivered COD orders are not sales | S38, S06 | Prefer changes that raise prepaid share and cut returns (clear size, facts, delivery date) over changes that only raise clicks |

## 3. Seven questions before any design starts

Write one line per answer into the brief. If an answer is a guess, write "assumed" beside it.

| # | Question | How to answer from the crawl and public data | If unknown, assume |
|---|---|---|---|
| 1 | Who lands? | Price band and product types in `products.json`; who writes the reviews and for whom they bought; About page; who comments on the brand's Instagram | The buyer named in the category playbook |
| 2 | From where, on which page? | Meta Ad Library (public): active ads and the URL each one opens; Instagram bio link; landing pages in the sitemap | A cold Meta or Instagram click, on a phone, landing on a product page (S33, S08) |
| 3 | What job do they hire the product for? | Review phrases after "for", "when", "because", "instead of". List top 3 jobs with the functional, social and emotional side, and what was used before (S47, S48) | The top job in the category playbook |
| 4 | Awareness stage? | Ad copy style (problem-led, product-led or offer-led); is the category new or known; is there search demand for the brand name (autocomplete) | Solution-aware: knows the category, not the brand (S49) |
| 5 | Decision type? | Price against the category norm; number of sizes or shades; is it consumed; gifting cues; return policy. Pick one: impulse, considered, fit-anxious, replenish, gift | Considered |
| 6 | What must they believe? (4 at most) | 1 to 3 star reviews, FAQ, returns policy, comment questions. Pair each belief with proof that exists in `source/`; a missing proof becomes a client question (S53, S03) | "It is real, it works or fits, it arrives, I can return it" |
| 7 | What is the single next action? | One verb and one object per page: "Add to bag · ₹…", "Shop all 14". Everything else is visibly secondary (S54, S60) | Product: add to bag. Collection: open a product. Home: reach a product |

## 4. Decision rules

### 4a. Awareness stage → first screen

| Stage (S49) | Signal | First screen shows | Primary button |
|---|---|---|---|
| Problem-aware | cold Meta click, new category, ad talks about the problem | the problem in the buyer's words, then the product as the answer, one proof | "See how it works" or add to bag with price (S25, S37) |
| Solution-aware | knows the category, not the brand | product, the one difference from the usual choice, rating with count, price | add to bag with price |
| Product-aware | brand search, creator link, product ad | product, price, variant picker, strongest proof, returns line | add to bag with price |
| Most aware | returning visitor, retargeting, sale ad | the offer and the price, nothing in the way | add to bag or go to bag |
| Unaware | no intent at all | do not design a store page for this visitor; that is the ad's job (`house rule`) | n/a |

### 4b. Decision type → page structure

All of this table is `house rule`: a starting point that the category playbook replaces.

| Type | Typical categories | The page must do first | Order value lever |
|---|---|---|---|
| Impulse | low-ticket fashion, accessories, snacks | show the product and price fast; many cards per screen | bundles, "add 1 more" |
| Considered | skincare actives, supplements, devices, luggage | prove it works: evidence, comparison, how it works, reviews with detail | starter kit, pack ladder |
| Fit-anxious | apparel, innerwear, footwear, rings | size guide, fit note, model size, easy exchange at the button | second colour, multipack |
| Replenish | food, home care, daily supplements | pack size, per-unit price, delivery date, subscribe or refill | larger pack, subscription |
| Gift | jewellery, gift sets | occasion, packaging, delivery-by date, returns for the receiver | gift set, add a card |

### 4c. If / then

Thresholds marked `house rule` are defaults for when `gates.json` and the playbook are silent; the enforced numbers live there.

| # | If | Then | Why |
|---|---|---|---|
| 1 | The ad shows one product | Land on that product page, with the advertised variant and offer already selected | S27; a flagship brand tested a landing page against the product page and the product page won (S26) |
| 2 | The ad sells a problem to a cold audience and the product needs explaining | Land on an education page with a buy box in screen 1, or a product page whose headline starts with the problem | S25; one before/after case moved 0.75% to 1.63% (vendor, not controlled) (S28) |
| 3 | The ad shows a range, a drop or a category | Land on the filtered collection with the first card inside screen 1 | S25, `house rule` |
| 4 | The ad promises an offer | The same offer, in the same words, in screen 1 of the landing page | S26, S54 |
| 5 | The click is paid and the store is not single-hero | Never land on home. Home is a router for visitors who already know the brand | S25, S26 |
| 6 | The visitor is retargeted or left a bag | Land on the product or the bag; show only delivery, returns and payment trust. No comparisons | S25 |
| 7 | A page takes a paid click | Product photo, name, price and a working buy control inside screen 1 (844 px) | S13, S24, `house rule` |
| 8 | Home, mid or wide catalogue (more than 20 products) | First product card by the end of screen 2; at least 4 cards within 3 screens; tiles for at least 40% of product types | S21, S18, `house rule` |
| 9 | Home, single-hero store (1–3 products, or one product carries the range) | Home is a product page: buy box with price in screen 1, at most 3 pack tiles, one marked default | S27, S39, `house rule` |
| 10 | Home, small range (4–20 products) | One rail showing the whole range by screen 2, plus a compare table or chooser | `house rule` |
| 11 | Any page | No stretch longer than 1.5 screens without a product or a button; sticky buy bar once the first button scrolls away | S24, `house rule` |
| 12 | Cold, problem-aware visitor and the product cannot be understood without context | Story may sit above the products: 1 screen at most, with a button in view | S25, S13, `house rule` |
| 13 | Any other case | Story goes below the first product block, or beside the buy box as a tap-through ("See how it works" lifted Ridge's conversion 15%) | S37, S70 |
| 14 | Founder or origin story exists | Place it near an ask below the first product block on home; never above the buy box on a product page | `house rule` |
| 15 | Content exists to educate or entertain | Keep it off the buying path and judge it on views and watch time, not sales. Content traffic alone did not convert for Good Glamm | S30, S34 |
| 16 | Visitor is most aware, or the product is a commodity or a refill | Lead with the offer and price | S49 |
| 17 | Price is above the category norm, the product goes in or on the body, or the brand is unknown | Lead with proof: a specific count, test, certificate or verbatim review, in screen 1 | S50, S25 |
| 18 | The product is visual and explains itself (fashion, jewellery, decor) | Lead with the product, large, with price | S18, S23 |
| 19 | Cold visitor, product not self-explanatory | Lead with the problem in the buyer's words | S25, S49 |
| 20 | Phone | No scroll-jacking and no pinned sections anywhere | S14 |
| 21 | Desktop | A pinned or scroll-driven moment is allowed only below screen 1, for 1 screen at most, holding no price, picker or button | S14, `house rule` |
| 22 | An opening animation is proposed | Headline and button readable within 1 s; nothing auto-rotates; LCP 2.5 s or less | S15, S16, S09, `house rule` |
| 23 | Motion sits on the buying path | Allowed only as feedback (added to bag), state change, or a cue for what can be tapped | S15 |
| 24 | A motion moment slows the product page | Lazy-load it below the buy block or cut it | S09 |
| 25 | Packs or sizes differ | Show price per unit; mark one default; 3 tiles at most | S20, S27 |
| 26 | Shipping fee, COD fee or delivery date is known | State it beside the button, before the bag. 40% of abandoners cite extra costs, 20% slow delivery | S03, S20 |
| 27 | The brand offers COD | Say so at the button with its conditions; show the brand's real prepaid incentive beside it; list UPI first among payment marks | S06, S05, `house rule` |
| 28 | Sizes exist | Size buttons (not a dropdown), size guide link, exchange line at the button | S20 |
| 29 | A returns or exchange policy exists | Show it on the product page under the button, verbatim. 60% look for it there | S20 |
| 30 | A rule here conflicts with the category playbook | Follow the playbook and note the conflict in the brief | `house rule` |

## 5. Prioritisation

| Model | How it scores | Why not for us |
|---|---|---|
| ICE (S64) | 1–10 each for impact, confidence, ease | three opinions; open to interpretation (S62) |
| PIE (S55) | potential, importance, ease, per page | made to pick which page to test; needs traffic and cost data |
| RICE (S63) | reach × impact × confidence ÷ effort in person-months | a preview has no reach data; person-months is too coarse for page work |
| PXL (S62) | yes/no questions with fixed points, plus ease | **use this, adapted**: yes/no with evidence is hard to fudge, and the questions map to what the engine already measures |

**Revamp PXL** (`house rule`, adapted from S62). Answer yes only when you can point to the evidence.

| # | Question | Points |
|---|---|---|
| 1 | Is the change inside screen 1 on a phone? | 1 |
| 2 | Would a visitor notice it within 5 seconds? | 2 |
| 3 | Does it add or remove an element (not restyle one)? | 2 |
| 4 | Does it raise motivation (offer, proof, value) or remove a step or a doubt on the buying path? | 1 |
| 5 | Is it on the page that takes the paid click? | 1 |
| 6 | Is the problem measured (cro-probe, Lighthouse, screenshots)? | 1 |
| 7 | Is the problem in customer voice (reviews, FAQ, comments)? | 1 |
| 8 | Did a reviewer or the live-site audit record a real stumble there? | 1 |
| 9 | Is it backed by a rule with a source id here or in the category playbook? | 1 |
| 10 | Does it fix a failed ★ checklist item or a gate number? | 3 |
| 11 | Ease: 1 hour or less = 3 · half a day = 2 · one day = 1 · more = 0 | 0–3 |

Maximum 17. **12 or more: do now · 8 to 11: next round · 7 or less: park.** Ties go to the cheaper change. A change that breaks a gate number scores 0 whatever its total. Write down the expected effect before the build and what happened after; in one set of 234 tests only 28% won and 14% lost (S65).

**Sizing.** Monthly gain ≈ sessions on the page × share who see the change × lift in that step × the later steps' rates × order value. With no brand data, state the share who see it from its position (screen 1: nearly everyone; below screen 2: a minority, S13) and write "lift unknown". Never invent a lift.

**Worked example: product page, three candidate changes** (measured: price at 849 px, button at 1,417 px)

| Change | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | Total | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A. Bring price, picker and Add to bag inside 844 px | 1 | 2 | 0 | 1 | 1 | 1 | 0 | 1 | 1 | 3 | 2 | 13 | do now |
| B. Add returns and delivery line under the button | 1 | 2 | 2 | 1 | 1 | 1 | 1 | 0 | 1 | 3 | 3 | 16 | do now |
| C. Add a scroll-pinned ingredient story mid-page | 0 | 0 | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 4 | park; also breaks rule 20 on phones |

## 6. How the PM briefs and reviews

A brief always states the problem with the solution, the size of effort allowed, and what is out of bounds (S68). The team is given a problem and a number, not a layout (S45). Every hypothesis has a prediction (S66). When the brand has a sell plan (`design/SELL-PLAN.json`), line 5 points to that page's entry instead of retyping it.

```
BRIEF  <brand> · <page> · <date> · to: <agent>
1 Goal         One metric from §1 and its stand-in. "Add-to-cart rate; stand-in: buy block inside 844 px."
2 Shopper      The seven answers from §3, one line each. Mark guesses "assumed".
3 Page job     One sentence: "A cold Instagram visitor understands what this is and can add it to the bag without scrolling."
4 Bet          We believe <cause>. So we will <change>. We expect <stand-in> to move from <now> to <target>.
5 Section order  Numbered, top to bottom, phone. Each: job · must contain · screen budget · source of facts.
6 Acceptance   Numbered pass/fail checks (below). No adjectives.
7 Effort       Rounds allowed (default 2) and time box.
8 Do not touch Brand tokens, approved copy, facts, anything outside this page, gate numbers.
9 Open risks   Known unknowns and what to do when one is hit: stop and ask, or use the stated default.
```

**Acceptance criteria are measurable checks.** Each has an id, a tool and a number, at 390 × 844 first.

| Good (pass or fail) | Bad (taste) |
|---|---|
| AC1 Price top edge ≤ 700 px and "Add to bag" fully visible before scroll (cro-probe) | "Make the buy area more prominent" |
| AC2 First product card top edge ≤ 1,688 px on home, or the category's gate number (sell-probe) | "Show products sooner" |
| AC3 H1 contains the category noun from the brief, in live text | "Clearer headline" |
| AC4 No pinned or scroll-jacked section at 390 px (sell-probe, motion-parity) | "Calmer motion" |
| AC5 Lighthouse mobile ≥ 85 and LCP ≤ 2.5 s | "Feels fast" |
| AC6 Returns line under the button matches `source/` word for word (fact-checker) | "Add trust" |

**Reviewing returned work**

| Result | PM does | Words to use |
|---|---|---|
| Every criterion passes | Accept. Log predicted vs measured | "Accepted. AC1–AC6 pass." |
| A criterion fails | Send back with the id, the measured value and the expected value | "AC1 fails: price at 849 px, expected ≤ 700 px." |
| Passes, but the PM dislikes it | Accept. Taste is not a criterion. If it matters, write a new measurable check for the next round | never "make it pop", "feels off" |
| Same criterion fails twice | Stop and ask the senior (§7) | |
| The work is beautiful | Still measure. Looks hide small problems, not large ones, and praise for visuals can follow a failed task (S17) | |

## 7. When to ask a senior

Decide alone when the choice can be undone and you have about 70% of what you would like to know. Escalate fast when people disagree; otherwise the most stubborn view wins (S69).

| Ask when | Example |
|---|---|
| The decision cannot be cheaply undone | dropping a mandatory element; changing how price or an offer is shown; a claim the brand has not made |
| Two sourced rules conflict and the playbook is silent | story above products for a cold visitor vs first product by screen 2 |
| Confidence is under 70% and the change touches screen 1 of a paid landing page | hero product is unclear; traffic source unknown |
| The same criterion has failed twice | designer and developer disagree on a fix |
| The owner's wish breaks a gate number | a cinematic opening that delays the button |
| A missing fact would change the page structure | no proof exists for the main belief |

```
ASK-SENIOR  <brand> · <page>
Decision      One line, as a choice: A or B.
Why stuck     The conflicting rules (source ids) or the missing fact.
Option A      What changes · expected effect on <metric> · cost · can it be undone? yes/no
Option B      Same four points.
My pick       A or B · confidence % · the one thing that would change my mind.
I need        A pick · a fact · or permission.
If no reply   I will do <default> by <time>.
```

Once answered, commit to it even if you argued the other way (S69).

## 8. Anti-patterns

| # | Anti-pattern | How to detect it on the page | Source |
|---|---|---|---|
| 1 | Billboard home: mood first, shop later | first product card top edge > 1,688 px; no price in the first 2 screens | S13, S18 |
| 2 | Scroll-jacked or pinned opening | scroll distance ≠ finger distance; any pinned section at 390 px; pinned > 1 screen on desktop | S14 |
| 3 | Auto-rotating hero | content changes with no tap; the offer is visible only part of the time | S16 |
| 4 | Mood headline | H1 has no category noun; a stranger cannot say what is sold after 5 seconds | S51, S56, S52 |
| 5 | Ad and page disagree | landing H1, product or offer differs from the ad that opens it | S26, S54 |
| 6 | Buy block below the fold | on the product page, price or button top edge > 844 px | S19, S24 |
| 7 | Proof desert | no rating, review, test or policy within one scroll of a primary button | S50, S20 |
| 8 | Hidden costs | shipping, COD fee or delivery date first appears in the bag or checkout | S03 |
| 9 | One recipe for every category | section order equals the last brand's; the brief has no decision type or awareness stage | S47, S49 |
| 10 | Clever navigation | custom cursor, hidden menu, unlabelled icons, horizontal scroll, non-standard card or gallery | S23, S51 |
| 11 | Too many choices | more than 3 pack tiles, more than 7 menu items, 2 solid buttons in one screen | S27, S54 |
| 12 | Story before product on a product page | brand film as gallery tile 1; ingredients or origin above the buy box | S25, S19 |
| 13 | Time-filling motion | preloader or intro longer than 1 s; animation with no feedback, state or cue role | S15 |
| 14 | Content expected to sell | blog, reels wall or lookbook placed on the buying path and counted as a sales section | S34, S30 |
| 15 | Fake urgency | countdowns, invented stock or "bestseller" badges not in `source/` | S27, S15 |
| 16 | Vanity review | design score or Lighthouse quoted with no buying-path measurement; clicks quoted with no margin | S38, S17 |
| 17 | Taste feedback | review notes with no criterion id and no measured value | S45, S68 |

## 9. Sources

"Read at source" means the page or file was opened and read on 2026-11-26. "Secondary" means a readable page that reports someone else's data or book; its numbers are quoted as reported.

| id | Title | Author or publisher | Year | URL | Read at source? |
|---|---|---|---|---|---|
| S01 | Shopify store benchmarks (457 stores, 24 Aug–21 Nov 2026) | Littledata | 2026 | https://www.littledata.io/average/checkout-completion-rate | yes |
| S02 | Ecommerce conversion rate (carries Dynamic Yield, Contentsquare, Statista figures) | Shopify | 2026 | https://www.shopify.com/blog/ecommerce-conversion-rate | yes, secondary |
| S03 | Cart abandonment rate statistics | Baymard Institute | 2026 | https://baymard.com/lists/cart-abandonment-rate | yes |
| S04 | Ecommerce customer retention (carries Beauchamp Sullivan figures, year not stated) | Shopify | 2026 | https://www.shopify.com/enterprise/blog/ecommerce-customer-retention | yes, secondary |
| S05 | How India Shops Online 2025 | Bain & Company | 2025 | https://www.bain.com/insights/how-india-shops-online-2025/ | yes |
| S06 | Cash on Delivery Statistics: India, 2026 (carries Meesho and Shadowfax filings, merchantdata.in) | ClickPost | 2026 | https://www.clickpost.ai/blog/cash-on-delivery-statistics-india | yes, secondary |
| S07 | India D2C report 2026 (410M+ shipments, 6,000+ brands) | Unicommerce | 2026 | https://unicommerce.com/india-d2c-report-2026-april/ | yes |
| S08 | Desktop vs mobile vs tablet market share, India, Oct 2026 | StatCounter | 2026 | https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/india | yes |
| S09 | Milliseconds Make Millions (37 brands, 30M+ sessions) | Deloitte and 55 for Google, on web.dev | 2020 | https://web.dev/case-studies/milliseconds-make-millions | yes |
| S10 | The business impact of Core Web Vitals | web.dev | n.d. | https://web.dev/case-studies/vitals-business-impact | yes |
| S11 | Customer Loyalty in the age of Direct-to-Consumer, part 1 | Elevation Capital | 2021 | https://elevationcapital.com/consumer-loyalty-d2c-part1 | yes |
| S12 | Cash on delivery and the challenges (COD share cited to ET Prime 2024; its RTO figures are uncited) | Razorpay | 2026 | https://razorpay.com/blog/cash-on-delivery-and-the-challenges/ | yes, secondary |
| S13 | Scrolling and Attention | T. Fessenden, Nielsen Norman Group | 2018 | https://www.nngroup.com/articles/scrolling-and-attention/ | yes |
| S14 | Scrolljacking 101 | S. Paul, Nielsen Norman Group | 2023 | https://www.nngroup.com/articles/scrolljacking-101/ | yes |
| S15 | The Role of Animation and Motion in UX | P. Laubheimer, Nielsen Norman Group | 2020 | https://www.nngroup.com/articles/animation-purpose-ux/ | yes |
| S16 | Auto-Forwarding Carousels and Accordions Annoy Users | J. Nielsen, Nielsen Norman Group | 2013 | https://www.nngroup.com/articles/auto-forwarding/ | yes |
| S17 | The Aesthetic-Usability Effect | K. Moran, Nielsen Norman Group | 2024 | https://www.nngroup.com/articles/aesthetic-usability-effect/ | yes |
| S18 | UX Guidelines for Ecommerce Homepages, Category Pages and Listing Pages | A. Harley, Nielsen Norman Group | 2018 | https://www.nngroup.com/articles/ecommerce-homepages-listing-pages/ | yes |
| S19 | UX Guidelines for Ecommerce Product Pages | K. Sherwin, Nielsen Norman Group | 2019 | https://www.nngroup.com/articles/ecommerce-product-pages/ | yes |
| S20 | Product Page UX 2026: 10 Pitfalls and Best Practices | E. Scott, Baymard Institute | 2026 | https://baymard.com/blog/current-state-ecommerce-product-page-ux | yes |
| S21 | Inferring the product catalog from the homepage | Baymard Institute | 2025 | https://baymard.com/blog/inferring-product-catalog-from-homepage | yes |
| S22 | Mobile UX Trends 2026 (150+ mobile sites benchmarked) | Baymard Institute | 2026 | https://baymard.com/blog/mobile-ux-ecommerce | yes |
| S23 | Users love simple and familiar designs | J. Bargas-Avila, Google Research | 2012 | https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/ | yes |
| S24 | Product Page: examples and best practices | Shopify | 2026 | https://www.shopify.com/blog/product-page | yes |
| S25 | Landing Page Strategy by Buyer Journey Stage (agency view, no numbers) | R. Paulin-Daigle, SplitBase | n.d. | https://splitbase.com/blog/landing-pages-buyer-journey | yes |
| S26 | Where should I send paid traffic (vendor; one anecdote, no numbers) | Intelligems | 2025 | https://www.intelligems.io/resources/blog/where-should-i-send-paid-traffic | yes |
| S27 | A strategic and easy-to-follow PDP playbook (operator opinion) | N. Sharma | 2025 | https://www.nik.co/newsletter/pdp-playbook | yes |
| S28 | Cornbread Hemp case study (vendor; before/after, not controlled) | Replo | 2026 | https://www.replo.app/case-study/growing-conversion-rates-to-217-and-reducing-cac-by-33-for-cornbread-hemp | yes |
| S29 | How to Run A/B Tests Through Meta Ads | D. Tideman, Convert | 2025 | https://www.convert.com/blog/growth-marketing/meta-ads-ab-testing-guide/ | yes |
| S30 | The Whole Truth on building enduring, scalable brands (transcript, S. Mehta) | Z47 / Matrix Moments | 2022 | https://www.z47.com/podcast/the-whole-truth-on-building-enduring-scalable-brands | yes |
| S31 | How Snitch Stitched An INR 500 Cr Revenue Run In 5 Years | Inc42 | 2025 | https://inc42.com/startups/how-snitch-stitched-an-inr-500-cr-revenue-run-in-5-years | yes |
| S32 | Snitch's 30-day fashion cycle, where data and discipline drive growth | DFU Publications | 2025 | https://dfupublications.com/index.php/news/apparel/snitch-s-30-day-fashion-cycle-where-data-and-discipline-drive-rs-520-cr-growth | yes |
| S33 | D2C's New Media Playbook | Inc42 | 2026 | https://inc42.com/features/d2cs-new-media-playbook/ | yes |
| S34 | The Fall Of Good Glamm Group | Inc42 | 2025 | https://inc42.com/features/the-fall-of-good-glamm-group-how-the-house-of-brands-crumbled | yes |
| S35 | Nykaa Q1 FY23 earnings call transcript (5 Aug 2022) | FSN E-Commerce Ventures | 2022 | https://www.nykaa.com/media/wysiwyg/2021/Investors-Relations/pdfs/Nykaa-Earnings-Call-Transcript-Aug05-2022-Updated.pdf | yes |
| S36 | How Homegrown boAt Became The 5th Largest Wearables Brand (A. Gupta) | Inc42 | 2021 | https://inc42.com/?p=262229 | yes |
| S37 | Under The Hood: Connor from Ridge Wallet | 1800DTC | 2022 | https://1800dtc.com/reads/under-the-hood-connor-from-ridge | yes |
| S38 | True Classic takes a mathematical approach to growth marketing (B. Yahalom) | AdExchanger | 2023 | https://www.adexchanger.com/advertiser/mens-apparel-brand-true-classic-takes-a-mathematical-approach-to-growth-marketing/ | yes |
| S39 | Understanding the evolutionary prowess of the web's top supplement brand (AG1) | AdExchanger | 2025 | https://www.adexchanger.com/commerce/understanding-the-evolutionary-prowess-of-the-webs-top-supplement-brand/ | yes |
| S40 | What eyewear startup Warby Parker sees that others don't | Knowledge at Wharton | 2013 | https://knowledge.wharton.upenn.edu/article/what-eyewear-startup-warby-parker-sees-that-others-dont/ | yes |
| S41 | Olipop product development (Shopify Masters interview) | Shopify | 2021 | https://www.shopify.com/blog/olipop-product-development | yes |
| S42 | Glossier: "What's Your Dream Face Wash?" (MBA student post) | HBS Digital Initiative | 2017 | https://d3.harvard.edu/platform-digit/submission/glossier-whats-your-dream-face-wash/index.html | yes, secondary |
| S43 | Huel: Shopify Masters interview with J. Hearn | Shopify | 2016 | https://www.shopify.com/uk/blog/120739717-huel-pr-agency-kickstart-business | yes |
| S44 | The Four Big Risks | M. Cagan, SVPG | 2017 | https://www.svpg.com/four-big-risks/ | yes |
| S45 | Product vs Feature Teams | M. Cagan, SVPG | 2019 | https://www.svpg.com/product-vs-feature-teams/ | yes |
| S46 | Opportunity Solution Trees | T. Torres, Product Talk | 2023 | https://www.producttalk.org/opportunity-solution-trees/ | yes |
| S47 | Jobs to Be Done theory | Christensen Institute | n.d. | https://www.christenseninstitute.org/theory/jobs-to-be-done/ | yes |
| S48 | A Quickstart Guide to Positioning | A. Dunford | 2021 | https://www.aprildunford.com/post/a-quickstart-guide-to-positioning | yes |
| S49 | Levels of Awareness (describes E. Schwartz's five levels) | J. Kaufman, The Personal MBA | n.d. | https://personalmba.com/levels-of-awareness/ | yes, secondary |
| S50 | The 7 Principles of Persuasion | Influence at Work (R. Cialdini) | n.d. | https://www.influenceatwork.com/7-principles-of-persuasion/ | yes |
| S51 | Don't Make Me Think: reader's highlights (verbatim lines from S. Krug) | notes.elie.net | n.d. | https://notes.elie.net/zdata/kindle/Krug-Dont+Make+Me+Think | yes, secondary |
| S52 | The Rules... of Retail (interview with P. Underhill) | Entrepreneur | 1999 | https://www.entrepreneur.com/article/18596 | yes |
| S53 | CRO tips | Conversion Rate Experts | n.d. | https://conversion-rate-experts.com/cro-tips/ | yes |
| S54 | The LIFT Model | C. Goward, Conversion | n.d. | https://www.conversion.com/?p=4613 | yes |
| S55 | PIE Prioritization Framework | C. Goward, Conversion | n.d. | https://conversion.com/?p=4584 | yes |
| S56 | What is the StoryBrand framework (describes D. Miller's seven parts) | IMPACT | 2026 | https://www.impactplus.com/blog/what-is-the-storybrand-framework | yes, secondary |
| S57 | The One Metric That Matters | A. Croll, Lean Analytics blog | n.d. | https://leananalyticsbook.com/one-metric-that-matters/ | yes |
| S58 | Rory Sutherland on Marketing, Branding and Human Behaviour (interview) | Thought Economics | 2024 | https://thoughteconomics.com/rory-sutherland/ | yes |
| S59 | Of 2 Minds: excerpt from Thinking, Fast and Slow | D. Kahneman, Scientific American | 2012 | https://www.scientificamerican.com/article/kahneman-excerpt-thinking-fast-and-slow/ | yes |
| S60 | Fogg Behavior Model, and the Ability page | B. J. Fogg | n.d. | https://www.behaviormodel.org/ | yes |
| S61 | Experimentation strategy using the ResearchXL model | E. Travis, Speero | 2022 | https://speero.com/post/how-to-create-winning-tests-using-the-researchxl-model | yes |
| S62 | The PXL framework (describes CXL's model; ease scoring not given) | S. Brameld, Growth Method | 2025 | https://www.growthmethod.com/pxl-framework/ | yes, secondary |
| S63 | RICE: Simple prioritization for product managers | S. McBride, Intercom | 2018 | https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/ | yes |
| S64 | The original growth hacker: Sean Ellis (episode summary, ICE) | Lenny's Podcast | 2024 | https://www.lennysnewsletter.com/p/the-original-growth-hacker-sean-ellis | yes, summary only |
| S65 | Towards Better Experiment Prioritization | J. Linowski, GoodUI | 2019 | https://goodui.org/blog/towards-better-experiment-prioritization-with-less-guesswork-and-more-honesty/ | yes |
| S66 | The Secret to Running Effective Growth Sprints | M. Lerner, First Round Review | 2024 | https://review.firstround.com/the-secret-to-running-effective-growth-sprints-follow-this-process-to-learn-faster | yes |
| S67 | Growth Loops are the New Funnels | Balfour, Winters, Kwok, Chen, Reforge | 2018 | https://www.reforge.com/blog/growth-loops | yes |
| S68 | Shape Up, chapter 6: Write the Pitch | R. Singer, Basecamp | 2019 | https://basecamp.com/shapeup/1.5-chapter-06 | yes |
| S69 | 2016 Letter to Shareholders | J. Bezos, Amazon | 2017 | https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders | yes |
| S70 | The Long and the Short of It: 10 key principles (slides, 996 campaigns) | L. Binet and P. Field, IPA | 2013 | https://ipa.co.uk/media/14463/long_and_short_of_it_presentation_final_030424.pdf | yes |
| N01 | PXL: A Better Way to Prioritize Your A/B Tests (original) | CXL | n.d. | https://cxl.com/blog/better-way-prioritize-ab-tests/ | no (blocked); S62 stands in |
| N02 | Ecommerce benchmarks | Dynamic Yield | 2026 | https://marketing.dynamicyield.com/benchmarks/ | no (redirects); figures only via S02 |
| N03 | Digital Experience Benchmarks, full report | Contentsquare | 2026 | https://contentsquare.com/blog/digital-experience-benchmarks/ | no (gated); figures only via S02 |
| N04 | Know Your Customers' "Jobs to Be Done" | Christensen and others, HBR | 2016 | https://hbr.org/2016/09/know-your-customers-jobs-to-be-done | no (paywall); S47 stands in |
| N05 | Books: Inspired, Empowered (Cagan) · Continuous Discovery Habits (Torres) · Competing Against Luck (Christensen) · Obviously Awesome (Dunford) · Breakthrough Advertising (Schwartz) · Influence (Cialdini) · Don't Make Me Think (Krug) · Why We Buy (Underhill) · Making Websites Win (Blanks, Jesson) · You Should Test That (Goward) · Building a StoryBrand (Miller) · Lean Analytics (Croll, Yoskovitz) · Alchemy (Sutherland) · Thinking, Fast and Slow (Kahneman) | various | various | n/a | no; each idea was taken from the author's own page or a readable description (see `READING-LIST.md`) and no number is quoted from a book |
| N06 | Operators searched but not readable or not found: Honasa/Mamaearth, Minimalist, Mensa Brands, SUGAR (paywalled), Mokobara, Bombay Shaving Company, GlobalBees, Allbirds, Thrasio, Gymshark and Glossier page practice | various | various | n/a | no; nothing is cited from them |
