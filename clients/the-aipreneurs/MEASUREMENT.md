# The AiPreneurs — Measurement

> Seeded by `new-client.js` on 2026-10-28. The conversion strategist fills §1–2 from CONVERSION-PLAN §9; the builder keeps §2 in sync with the `data-track` attributes it writes; final at stage 7.

## 1. KPI

| Metric | Formula | Baseline | Target (90 days) | Reviewed |
|---|---|---|---|---|
| Primary action rate | actions ÷ sessions | | | weekly |

## 2. Events

Naming: `snake_case`, GA4-compatible, the same name in the code, in this file and in the analytics tool.

| Event | Fires when | Element (`data-track` value) | Parameters | Destination |
|---|---|---|---|---|
| `cta_primary_click` | primary CTA clicked | `cta_primary_click` | page, section, label | GA4 via dataLayer |
| `lead_submit` | form validated and sent | form `data-track` | form | GA4, CRM |
| `whatsapp_click` | WhatsApp link opened | `whatsapp_click` | page, section | GA4 |
| `view_item` | item page viewed | page mount | handle, price | GA4 |
| `add_to_cart` | add-to-bag clicked (UI only in the preview) | `add_to_cart` | handle, price | GA4, platform |

## 3. Wiring

- `preview/src/lib/track.js`: `track(name, props)` pushes `{ event: name, ...props }` to `window.dataLayer` and logs in dev. Any element with `data-track="<event>"` fires on click; forms fire on a valid submit via `lib/forms.js`.
- Platform port: map `dataLayer` to GA4 and the Meta pixel through GTM, or through the platform's own pixel settings. Keep the event names.
- Consent: tracking stays inert until the platform's consent pattern allows it (see `LAUNCH-CHECKLIST.md`).

## 4. After launch (weekly)

Sessions by source · primary action rate · form starts vs submits · top exit pages · mobile LCP.
