# Recode Studios: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `pdp_add_to_bag`.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`. Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_shop` | Primary CTA in the hero ("Shop Velvet Vibes · ₹299") | hero-swipes | event only |
| `home_hero_lips` | "Shop all lips" in the hero | hero-swipes | event only |
| `home_hero_add` | "Add [day] · ₹299" in the hero's picker payoff | hero-swipes | handle, price, qty 1, size |
| `home_card_add` | Quick add on a home product card (Bestsellers, Glitter & Pixel) | bestsellers, glitter-pixel (lib/card.js) | handle, price, qty 1, size |
| `home_moods_add` | "Add · ₹299" on a Moods line | moods | handle, price, qty 1, size |
| `home_moods_all` | "See all 15 shades" under The Moods | moods | event only |
| `home_best_more` | "Shop the New Best Seller collection" under the Bestsellers rail | bestsellers | event only |
| `home_truestay_add` | "Add [shade] · ₹449" on the True Stay card | true-stay | handle, price, qty 1, size |
| `home_door` | A category door | shop-doors | value (door label) |
| `home_end_shop` / `home_end_lips` | Next-step CTAs at the end of the page | service-band | event only |
| `home_bar_shop` / `home_bar_add` | Sticky phone bar (after the hero; carries the hero's day) | hero-swipes | event only / handle, price, size |
| `home_capture_submit` | Email or WhatsApp capture, valid submit | | event only |
| `collection_filter` / `collection_sort` | A filter chip ("format:crayon", "finish:matte", "stock:in", "all") / the sort | collection-shelf | value |
| `collection_card_add` | Quick add on a grid card | collection-shelf (lib/card.js) | handle, price, qty 1, size |
| `collection_feature_add` | "Add 05 Red Flag Energy · ₹299" / "Add 01 Cherry Rush · ₹449" on a feature tile inside the grid | collection-shelf | handle, price, qty 1, size |
| `collection_week_add` | "Add [09 Sunday] · ₹299" in The Week band inside the grid (weekday swipes are the picker) | collection-shelf | handle, price, qty 1, size |
| `collection_bar_shop` | "Shop Velvet Vibes · ₹299" in the sticky phone bar | collection-shelf | event only |
| ~~`collection_help_shop`~~ | Removed (fix round: Shade help no longer repeats the weekday picker; The Week band in the grid carries it) | — | — |
| `collection_help_filter` | "Show N" on a format row (filters the shelf) | shade-help | value (format) |
| `collection_recent_add` | Quick add on a Recently viewed card | recently-viewed | handle, price, qty 1, size |
| `collection_end_shop` / `collection_end_top` | Next-step CTAs at the end of the page | service-band | event only |
| `pdp_add_to_bag` | "Add to bag · ₹299" in the buy block (carries the picked shade and quantity) | product-main | handle, price, qty, size |
| `pdp_buy_now` | "Buy now · ₹299" (toast in the preview) | product-main | event only |
| `pdp_bar_add_to_bag` | Add to bag in the sticky phone bar (shade dot + name) | product-main | handle, price, qty, size |
| `pdp_pincode_check` | Pincode form, valid 6-digit code | product-main | pin |
| `pdp_pairs_add` | Quick add on a Pairs with card | pairs-with (lib/card.js) | handle, price, qty 1, size |
| `pdp_end_lips` | "See all 23 lipsticks" at the end of the page | pairs-with | event only |
| `pdp_whatsapp` | "WhatsApp us" under the pincode check (wa.me +91 98778 16471, prefilled) | product-main | event only |
| `bag_checkout` | Checkout in the bag drawer (toast in the preview) | lib/bag.js | event only |
| `bag_empty_shop` | "Shop lipsticks" in the empty bag | lib/bag.js | event only |
| `header_bag_open` | Bag icon in the header | header | event only |
| `header_search_open` | Search icon in the header | header | event only |
| `header_search` | Search form, submit (opens the first result) | header/search.js | event only |
| `header_search_result` | A search result | header/search.js | event only |
| `nav_tab` | A header tab or phone tab bar item | header | value (tab label) |
| `footer_whatsapp` | "WhatsApp us" in the footer (wa.me +91 98778 16471, prefilled) | footer | event only |
| `footer_call` / `footer_email` | Toll free 1800 419 4959 / support@recodestudios.com | footer | event only |
| `footer_track_order` | Track Your Order (clickpost, live site) | footer | event only |

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map every `*_add*` event to GA4 `add_to_cart`, `bag_checkout` to `begin_checkout`, `home_capture_submit` to `sign_up`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |
