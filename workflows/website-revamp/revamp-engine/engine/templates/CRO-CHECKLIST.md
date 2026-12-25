# Conversion checklist (used by `revamp-cro-reviewer` every loop, and by the auditor on the live site)

The 20 points that took Kritika Khurana Jewels to 19 / 18 / 18.5 and Only What's Needed from 14 to 18–20. Judge the page the way a cold visitor from an Instagram ad does on a phone: **390 × 844 first**, then 1440.

**Scoring:** 1 = met · 0.5 = partly met · 0 = not met. Item 14 is awarded (1) on pages that are not a product page.
**Ship-ready: ≥ 17 / 20 and every ★ item at 1.** A ★ item below 1 is a HIGH fix that blocks the pitch.
**Evidence:** `node engine/tools/cro-probe.js <slug> <page>` (measured positions, bag flow, tap targets, events), the 390 and 1440 screenshots, the section code, and `design/CRO-SPEC.md`.
**The sell path is a separate hard gate:** `node engine/tools/sell-probe.js <slug> <page>` against this category's numbers in `library/pm/gates.json` (first product, 4th product, products in the first 3 screens, the longest stretch with nothing to buy, pinned scroll, pictures painted on arrival, first readable headline; page length is reported as a guide). This checklist asks whether each element is there and right; the sell probe asks how far a thumb travels to reach it. A page needs both.
**Category:** items 5, 6 and 13 are judged against the category playbook the plan names (`library/pm/categories/<category>.md` §5 proof ladder, §6 objections, §3 what a card must carry), not a generic list.

| # | ★ | Item | 1 looks like | Measured by the probe |
|---|---|---|---|---|
| 1 | ★ | 5-second test at 390 px | Before any scroll: what is sold (the category in live text, not only inside an image), for whom, and the next step | headline in the first screen |
| 2 | ★ | One primary action per screen | One solid CTA; every other action is visibly secondary | |
| 3 | | CTA in the first screen, then sticky or repeated | A CTA inside the first 844 px, and a sticky phone bar (or a repeat) once it scrolls away; no long stretch without a way to buy | first CTA position, sticky bar |
| 4 | | CTA wording states the outcome | "Add to bag · ₹4,350", "Shop all 14", never "Submit" or a mood word | |
| 5 | ★ | Proof within one scroll of every ask | Real rating + count, verbatim review, founder, press, tests or policies next to each primary CTA | |
| 6 | | Objections answered where they arise | Material or ingredients, size or fit, how to use, delivery time, returns, care: on the page where the doubt appears | |
| 7 | | Price before the ask | The price (and per-unit price where packs differ) is visible before or on the button | price position |
| 8 | | Risk reversal near the action | Returns, exchange, cancel, repair or guarantee line, verbatim, directly under the CTA | |
| 9 | ★ | Forms minimal and honest | Fewest fields, real labels, honest consent line, a visible success state | |
| 10 | | Contact paths real | WhatsApp (prefilled message), email, phone exactly as in `source/` | |
| 11 | ★ | Nothing invented | No invented reviews, ratings, counts, stock, countdowns, "bestseller" badges, urgency or "as seen in" | placeholder count |
| 12 | | Navigation short | ≤ 7 items, with search, account and bag in the header | |
| 13 | | Cards sell | Image (+ second image on hover), name, variant line, price, real rating, one differentiator, quick add; the whole card is tappable | |
| 14 | | Product essentials in the first phone screen | Name, price, variant choice, quantity and Add to bag inside the first 844 px; the gallery does not push them out | price and buy button position |
| 15 | | Speed | Lighthouse mobile ≥ 85, LCP ≤ 2.5 s target (note the numbers) | |
| 16 | | Thumb zone | Tap targets ≥ 44 px; the sticky buy bar sits in the lower area | targets under 44 px |
| 17 | | Findability | Search, filters and sort where the catalogue has more than 12 items; a shop-by-type entry | |
| 18 | | No dead ends | Every page ends with a next step; pickers never end in a disabled button while a valid choice exists; unbuilt links are marked before the tap | unbuilt link count |
| 19 | ★ | Bag flow works and is measured | Every add opens the bag drawer: line items, quantity, subtotal, remove, the policy line, Checkout ("not in this preview"). Every primary CTA, form and WhatsApp link carries `data-track` from `design/MEASUREMENT.md` | drawer check, events |
| 20 | | Funnel accessibility | Keyboard order follows the buying path, focus visible, labels, skip link, reduced motion, CTA contrast ≥ 4.5 : 1 | |

**On the live site (audit):** score the same 20 points from the before shots and `cro-probe --live`. Item 19 is judged from what the page shows (the probe never touches a live cart), and item 15 from the live Lighthouse run.

Output fixes as `{severity: HIGH|MED|LOW, item, section, problem, fix}`. HIGH = a ★ item below 1, or the buy path is unreachable on a phone.
