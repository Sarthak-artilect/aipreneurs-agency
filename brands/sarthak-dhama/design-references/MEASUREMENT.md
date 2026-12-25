# Sarthak Dhama: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `pdp_add_to_bag`.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`. Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_shop` | Primary CTA in the hero | | event only |
| `home_card_add` | Quick add on a home product card | | handle, price, qty 1, size |
| `home_bar_shop` / `home_bar_add` | Sticky phone bar | | event only / handle, price, size |
| `home_capture_submit` | Email or WhatsApp capture, valid submit | | event only |
| `collection_filter` / `collection_sort` | A filter chip / the sort | | value |
| `collection_card_add` | Quick add on a grid card | | handle, price, qty 1, size |
| `pdp_add_to_bag` | Add to bag in the buy block | | handle, price, qty, size |
| `pdp_buy_now` | Buy now (toast in the preview) | | event only |
| `pdp_bar_add_to_bag` | Add to bag in the sticky phone bar | | handle, price, qty, size |
| `pdp_pincode_check` | Pincode form, valid 6-digit code | | pin |
| `pdp_pairs_add` | Quick add on a cross-sell card | | handle, price, qty 1, size |
| `pdp_whatsapp` | WhatsApp link near the buy block | | event only |
| `bag_checkout` | Checkout in the bag drawer (toast in the preview) | lib/bag.js | event only |

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map every `*_add*` event to GA4 `add_to_cart`, `bag_checkout` to `begin_checkout`, `home_capture_submit` to `sign_up`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |
