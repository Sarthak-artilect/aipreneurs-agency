# Viralfind: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<kind>_<element>`, lower case: `cta_hero`, `demo_niche`. One page, so there is no page prefix.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`. Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `cta_header` | Get early access | header | event only |
| `cta_hero` | Get early access | hero | event only |
| `cta_demo` | See it in action / See the demo | hero, how | event only |
| `cta_mcp_strip` | See integration (the line under the product) | hero | event only |
| `features_more` | Show all 8 features (phones) | features | event only |
| `cta_niche` | Make your version | demo | value: niche key |
| `demo_niche` | A niche chip | demo | value: niche key |
| `demo_rank` | Outlier / Views / Engagement | outlier band | value: usual, views or eng |
| `cta_outlier` | Get early access (the outlier band) | outlier band | event only |
| `cta_how` | Get early access (the band after the steps) | how | event only |
| `cta_mcp` | Get early access (the MCP band; picked: ChatGPT and Claude connection) | mcp | event only |
| `cta_playbook` | Register interest in the playbook (the founder card) | founder | event only |
| `cta_plan` | Register interest | pricing | value: plan name |
| `pricing_region` (currency) and `pricing_period` (month or year; two months free yearly)` | India · INR / Global · USD switch | pricing | value: india or global |
| `founder_lesson` | A Playbook lesson opened | founder | value: lesson number |
| `faq_open` | A question | FAQ | value: question number |
| `cta_closing` | Get early access | closing | event only |
| `signup_submit` | Valid email submit (the email itself is never in the event) | sign-up step | value: plan or niche key, when there is one; region: india or global, when opened from a plan |
| `cta_back_demo` | Back to the demo, after a sign-up | sign-up step | event only |
| `form_start` | First input in the email step (`lib/forms.js`) | sign-up step | form name |

There is no bag on this site, so cro-probe's add-to-bag check does not apply. The sign-up step takes its place (SELL-PLAN.json).

## Port to the live product

- Keep the same `data-track` names and connect GTM to `dataLayer`.
- **`signup_submit` is a preview event, not a conversion**, until Get started is connected. Nothing is sent today. Once it is connected, map it to GA4 `sign_up` and fire it only after the server accepts the email.
- `signup_submit` carries `value` when the visitor came from a plan or a niche: `creator`, `growth`, or a niche key (`ai`, `fit`, `biz`, `fin`, `bty`, `life`), and `region` (`india` or `global`) when it came from a plan. It never carries the email.
- Map `cta_plan` to GA4 `select_item`. Keep the `demo_*` events as custom events.

## Baseline and targets

There is no live site, so there is no baseline. The owner sets the targets once sign-up is connected.

| Metric | Today | Read from |
|---|---|---|
| Sign-up rate (`signup_submit` ÷ visitors) | not measurable yet | GA4 |
| Share of visitors who use the demo (`demo_niche`) | not measurable yet | GA4 |
| Plan interest (`cta_plan`, by plan) | not measurable yet | GA4 |
| Phone Lighthouse performance (local preview) | see `audit/lighthouse/` | Lighthouse |
