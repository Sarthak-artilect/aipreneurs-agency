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

**Final, 2026-10-28 (stage 7).** Read from the rendered home page (`data-track` attributes in the DOM at 390 px) and `lib/track.js` / `lib/plan-picks.js`. Naming: `snake_case`, GA4-compatible, the same name in the code, in this file and in the analytics tool. Every tracked element carries `data-track-section`. `page` is added to every event automatically from `<body data-page>`. Parameters come from `data-track-*` attributes, and `label` falls back to the element text.

| Event | Fires when | Elements on the page (section × count) | Parameters | Destination |
|---|---|---|---|---|
| `cta_primary_click` | Any "Book a free call" or "Start with the audit →" link is tapped. Today it opens the prefilled WhatsApp link, later the calendar | `header` ×1 · `hero` ×1 · `audit` ×1 · `services` ×5 (one text link per chapter, `label` = pillar verb) · `team` ×1 · `final` ×1 · `sticky` ×1 = **11** | page, section, label, dest (`whatsapp` / `calendar`) | GA4 via dataLayer (**key event** until the calendar ships). Meta pixel `Contact` via GTM |
| `plan_check_add` | A chapter check is tapped **into** the plan ("add to your plan", COPY C44). Add only, never on remove | 5 chapters × their checks (`lib/plan-picks.js` `togglePick()`, called from code, not a `data-track` attribute) | page, lane, check | GA4 |
| `whatsapp_click` | A **non-primary** WhatsApp link is opened. Never on a primary button, so nothing is counted twice | `faq` ×1 ("Not ready for a call? Ask one question…", prefill B) · `footer` ×1 (WhatsApp / phone) | page, section, label | GA4 |
| `email_click` | `mailto:tech@theaipreneurs.com` is tapped | `final` ×1 ("Prefer email?") · `footer` ×1 | page, section, label | GA4 |
| `faq_open` | An FAQ item is **expanded** (a `<summary>` whose `<details>` was closed) | `faq` ×7 | page, section, question_id (`data-track-question_id`), label (question text) | GA4 |
| `scroll_75` | 75 % page depth is reached, once per page view | page script (`lib/track.js`) | page | GA4 |
| `booking_completed` | **Later.** The calendar embed confirms a booking (postMessage) | not built yet (no calendar link, missing H1) | source, utm_campaign | GA4 key event. Meta pixel `Schedule` |
| `lead_submit` / `form_start` | **Not used.** There is no form on the page. They live in `lib/forms.js` only, in case a form is added | — | form | GA4, CRM |
| `view_item` / `add_to_cart` | **Not used.** Service page, no catalogue | — | — | — |

Change from the stage-3 draft: `plan_check_add` was added at stage 6 (owner decision 2 = yes).

Notes: the SEO plan (`research/seo-aeo-geo-plan.md` §6) uses `cta_click`, `booking_started` and `booking_completed`. This site keeps `cta_primary_click` (the engine standard) and adopts `booking_completed` unchanged. Map `cta_click` to `cta_primary_click` when the SEO pages ship. Analytics IDs (GA4, Meta pixel, Google Ads, GSC) are `[needs client input]` (missing M9).

## 3. Wiring

- `preview/src/lib/track.js`: `track(name, props)` pushes `{ event: name, ...props }` to `window.dataLayer` and logs in dev. Any element with `data-track="<event>"` fires on click; forms fire on a valid submit via `lib/forms.js`.
- Platform port: map `dataLayer` to GA4 and the Meta pixel through GTM, or through the platform's own pixel settings. Keep the event names.
- Consent: tracking stays inert until the platform's consent pattern allows it (see `LAUNCH-CHECKLIST.md`).

## 4. After launch (weekly)

Sessions by source · primary action rate · form starts vs submits · top exit pages · mobile LCP.
