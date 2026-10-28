# Conversion checklist (used by `dev-conversion-reviewer` every loop)

Check each item on the built page from the 1440 px and 390 px screenshots, the section code and `strategy/CONVERSION-PLAN.md`. Score = items passed, out of 20. **Ship-ready ≥ 16 with no ★ item failed.** A failed ★ item is a HIGH fix that blocks the launch pack.

| # | ★ | Item | Pass looks like |
|---|---|---|---|
| 1 | ★ | Above the fold answers the 5-second test | What is offered, for whom, why here, and the next step are readable at 390 px before any scroll |
| 2 | ★ | One primary action per screen | A single solid CTA; secondary actions visibly subordinate |
| 3 | | Primary CTA reachable on phones | Visible in the first viewport at 390 px and sticky (or repeated) after the hero |
| 4 | | CTA wording states the outcome | "Get the quote", "Add to bag", "Book a slot", never "Submit" or "Click here" |
| 5 | ★ | Proof within one scroll of every ask | Verbatim review, checkable number with its source, logo, or guarantee next to each primary CTA |
| 6 | | Objections answered where they arise | The objections listed in CONVERSION-PLAN §4 are handled on the page the plan names |
| 7 | | Price visible before the ask | Price, "from" price or "free consultation" is shown before the CTA; no hidden costs |
| 8 | | Risk reversal near the action | Shipping, returns, cancellation or guarantee quoted verbatim within reach of the CTA |
| 9 | ★ | Forms are minimal and honest | Minimum fields, labels (not placeholders only), inline errors, privacy line, visible success state with what happens next |
| 10 | | Contact paths are real | Phone, WhatsApp, email, address match `source/`; WhatsApp link opens with a prefilled message |
| 11 | ★ | Nothing invented | No fake urgency, countdowns, stock counters, invented reviews, ratings or "as seen in" |
| 12 | | Navigation is short | ≤ 7 items; the primary action is in the header |
| 13 | | Cards sell | Name, price, one differentiator and an image; the whole card is tappable |
| 14 | | Item page essentials above the fold on phones | Gallery, price, options, primary CTA; delivery and returns in view |
| 15 | | Speed | LCP element in the HTML, images sized, fonts preloaded; mobile Lighthouse performance ≥ 85 target (note the number) |
| 16 | | Thumb zone | Tap targets ≥ 44 px; primary CTAs in the lower half of the phone viewport when sticky |
| 17 | | Findability | Search or filters where the catalogue exceeds 12 items; categories match `collections.json` |
| 18 | | No dead ends | Every page ends with a next step; links to unbuilt pages are marked, not broken |
| 19 | ★ | Events wired | Every primary CTA, form and WhatsApp link carries `data-track` with the name from `MEASUREMENT.md` |
| 20 | | Funnel accessibility | CTAs reachable by keyboard in order; button contrast ≥ 4.5:1; focus visible |

Output fixes as `{severity: HIGH|MED|LOW, item, section, problem, fix}`. HIGH = a ★ item failed or the primary action is unreachable.
