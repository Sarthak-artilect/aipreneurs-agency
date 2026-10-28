# The AiPreneurs — Measurement

> Seeded by `new-client.js` on 2026-10-28. The conversion strategist fills §1–2 from CONVERSION-PLAN §9; the builder keeps §2 in sync with the `data-track` attributes it writes; final at stage 7.

## 1. KPI

Filled by `dev-conversion-strategist`, 2026-10-28, from CONVERSION-PLAN §1 and §9. No baseline exists: this is a new site and BRIEF C4 and C5 are "need". Every target is an **estimate**, to be reset after 4 weeks of real traffic.

| Metric | Formula | Baseline | Target (90 days) | Reviewed |
|---|---|---|---|---|
| Primary action rate (now) | `cta_primary_click` ÷ sessions | none | **est.** 2–4 % | weekly |
| Conversation start rate (now) | WhatsApp threads started (owner counts by hand from the "free AI growth audit" prefill) ÷ `cta_primary_click` | none | **est.** 25–40 % | weekly |
| Calls held | 30-min audit calls completed (owner log) | none | owner to set `[needs client input]` | weekly |
| Booking rate (after the calendar is live) | `booking_completed` ÷ sessions. Becomes the key event and replaces row 1. | none | **est.** 1–2 % | weekly |
| Paid-traffic efficiency | ad spend ÷ calls held, by `utm_source` / `utm_campaign` | none | owner to set (budget unknown, G4) | weekly |
| Mobile LCP (field) | p75 LCP, phones | none | < 2.5 s (performance budget, PATTERNS §8) | weekly |

## 2. Events

Naming: `snake_case`, GA4-compatible, the same name in the code, in this file and in the analytics tool. Add `data-track-section="<section>"` to every tracked element. Section values: `header`, `hero`, `audit`, `services`, `team`, `faq`, `final`, `sticky`, `footer`.

| Event | Fires when | Element (`data-track` value) | Parameters | Destination |
|---|---|---|---|---|
| `cta_primary_click` | Any "Book a free call" button or link is tapped (header, hero, audit, services text links, team, final, sticky). Today it opens the prefilled WhatsApp link. Later it opens the calendar. | `cta_primary_click` | page, section, label, dest (`whatsapp` / `calendar`) | GA4 via dataLayer (key event until the calendar ships); Meta pixel `Contact` via GTM |
| `whatsapp_click` | A **non-primary** WhatsApp link is opened (the FAQ "ask one question" link, footer, contact). Never on the primary button, so nothing is counted twice. | `whatsapp_click` | page, section | GA4 |
| `email_click` | `mailto:tech@theaipreneurs.com` is tapped | `email_click` | page, section | GA4 |
| `faq_open` | An FAQ item is expanded | `faq_open` | question_id | GA4 |
| `scroll_75` | 75 % page depth is reached (once per page view) | page script | page | GA4 |
| `plan_check_add` | A chapter check is tapped into the plan ("add to your plan", owner decision 2 = yes, COPY C44). Fires on add only. | `lib/plan-picks.js` togglePick() | page, lane, check | GA4 |
| `booking_completed` | **Later.** The calendar embed confirms a booking (postMessage) | booking embed | source, utm_campaign | GA4 key event; Meta pixel `Schedule` |
| `lead_submit` | **Not used.** There is no form on the page (WhatsApp replaces it). Re-enable only if a form is added. | form `data-track` | form | GA4, CRM |
| `view_item` / `add_to_cart` | **Not used.** This is a service page with no catalogue. | — | — | — |

Notes: the SEO plan (`research/seo-aeo-geo-plan.md` §6) uses `cta_click`, `booking_started` and `booking_completed`. This site keeps `cta_primary_click` (the engine standard) and adopts `booking_completed` unchanged. Map `cta_click` to `cta_primary_click` when the SEO pages ship. Analytics IDs (GA4, Meta pixel, Google Ads, GSC) are `[needs client input]` (missing M9).

## 3. Wiring

- `preview/src/lib/track.js`: `track(name, props)` pushes `{ event: name, ...props }` to `window.dataLayer` and logs in dev. Any element with `data-track="<event>"` fires on click; forms fire on a valid submit via `lib/forms.js`.
- Platform port: map `dataLayer` to GA4 and the Meta pixel through GTM, or through the platform's own pixel settings. Keep the event names.
- Consent: tracking stays inert until the platform's consent pattern allows it (see `LAUNCH-CHECKLIST.md`).

## 4. After launch (weekly)

Sessions by source · primary action rate · form starts vs submits · top exit pages · mobile LCP.
