# Conversion patterns

Proven mechanics for turning a visit into the primary action. The strategist picks from here, the copywriter writes to it, the builder implements it, the conversion reviewer checks it (`engine/templates/CRO-CHECKLIST.md`). Every pattern must respect the facts law: proof is quoted, never invented.

## 1. Above the fold (390 px first)

| Element | Rule | Typical failure |
|---|---|---|
| What | The offer in plain words in the headline or subhead | Mood headline with no offer ("Elevate your everyday") |
| For whom | The audience named or obvious from the image | Generic "for everyone" |
| Why you | One proof: a verbatim review line, a checkable number, a guarantee | Proof three scrolls down |
| Next step | One solid CTA, outcome wording | Two equal buttons, or "Learn more" |
| Visual | Real product, person or place; the LCP image in the HTML | Abstract video that delays LCP |

## 2. CTAs

| Pattern | Use when | Note |
|---|---|---|
| Outcome label ("Get my quote", "Book a free call", "Add to bag") | always | the verb + what they get |
| CTA ladder: primary · secondary · low-commitment | visitors arrive cold | low-commitment = WhatsApp question, see pricing, sample |
| Repeat after proof | long pages | hero → proof block → CTA band → footer CTA |
| Sticky bar on phones | item pages, long service pages | hide while the main CTA is on screen and over the footer (starter: `sticky-atc` pattern in SECTIONS.md) |
| WhatsApp deep link with prefilled text | Indian D2C and services | `https://wa.me/<number>?text=` + page context; track `whatsapp_click` |

## 3. Proof

| Proof type | Strength | Placement | Facts law |
|---|---|---|---|
| Verbatim customer line with name and platform | high | next to the CTA | only from `source/content/proof.md` |
| Rating with platform and count | high | under the price or hero | quote exactly as the platform shows it, with the date seen |
| Checkable numbers (years, customers, cities) | medium | proof band | owner-supplied with evidence; otherwise placeholder |
| Logos of clients / press | medium | below the hero | only with evidence files in `intake/proof/` |
| Founder face + line | medium-high for small brands | about block near the ask | real photo only |
| Process transparency (how it's made, how it works in 3 steps) | medium | before the ask on service pages | facts from the brief |

## 4. Objection handling

| Objection family | Answer with | Where |
|---|---|---|
| Price ("too expensive") | what's included, per-use framing, payment options that really exist | pricing / item page, near the price |
| Trust ("is this legit") | founder, address, real reviews, policies in plain words | hero proof, footer, item page |
| Fit ("will it work for me") | size guide, who it's for / not for, examples | item page, service page |
| Risk ("what if it's wrong") | returns, refund, cancellation, guarantee, verbatim | within one scroll of the CTA |
| Effort ("how hard is this") | 3-step "how it works", time to result | service and home pages |
| Timing ("not now") | low-commitment CTA, lead magnet if one exists | end of page |

## 5. Forms

- Fewest fields that let the owner reply (name + one contact path + one qualifying question).
- Real `<label>`s, inline validation, a privacy line, a success state that says who replies and when (BRIEF C3).
- Offer WhatsApp or phone next to the form for people who hate forms.
- Track `form_start` and `lead_submit`; the gap is the form's friction.

## 6. Item pages (product or service)

Above the fold on phones: gallery, name, price, options, primary CTA. Then: delivery and returns in view, the differentiator, fit or size help, verbatim reviews if they exist, pairings or next step. Sticky CTA after the main one scrolls away.

## 7. Navigation and findability

≤ 7 items, primary action in the header, categories that match the catalogue, search or filters beyond 12 items, every page ends with a next step.

## 8. Speed is conversion

LCP image in server-rendered HTML, fonts self-hosted and preloaded (≤ 2 families), images sized with `width`/`height` and `sizes`, motion never delays the CTA. Target mobile performance ≥ 85.

## 9. Forbidden (fact law)

Countdown timers without a real deadline · "Only 3 left" without inventory data · invented reviews, ratings or testimonials · "As seen in" without evidence · fake "X people viewing" · pre-ticked upsells · hidden fees.

## 10. Shipped results

| Site | Primary action | CRO /20 per page | Measured rate after launch | Pattern that mattered most |
|---|---|---|---|---|
| (none yet) | | | | |
