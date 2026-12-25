# Born Good: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `pdp_add_to_bag`.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`. Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_shop` | Primary CTA in the hero ("shop all 43 products"; opens the overlay listing all 43 with quick add) | wave-wash | event only |
| `home_hero_add` | "Add · ₹…" on the hero buy chip (one per room) | wave-wash | handle, price, qty 1, size |
| `home_hero_room` | Room chip 01–04 in the hero | wave-wash | value (laundry, floors, kitchen, hands) |
| `home_index_add` | "+" on a room-index tile at the end of the wash | wave-wash | handle, price, qty 1, size |
| `home_room_tile` | A "shop by room" tile | room-tiles | value (room key) |
| `home_rail_all` | "shop all best sellers (15)" | best-sellers | event only |
| `home_proof_ingredients` | "see every ingredient" on the proof wall | proof-wall | event only |
| `home_ladder_add` | Add on a pack-ladder row (Buy the bottle once) | bottle-once | handle, price, qty 1, size |
| `home_faq_all` | "all FAQs" | home-faq | event only |
| `home_close_shop` | "shop all 43 products" in the closing CTA (same overlay) | clean-day | event only |
| `home_card_add` | Quick add on a home product card (best sellers, bundles) | best-sellers, bottle-once | handle, price, qty 1, size |
| `home_bar_shop` / `home_bar_add` | Sticky phone bar (after the hero) | wave-wash | event only / handle, price, size |
| `home_capture_submit` | Email capture, valid submit | capture | event only |
| `collection_filter` / `collection_sort` | A job chip (`job:detergents` …) or a filter-sheet option (`s:5L`, `f:Japanese Cypress`, `p:u200`) / a sort option (`featured`, `price-asc`, `price-desc`, `perload`, `perl`) | coll-shop | value |
| `collection_filter_open` | "filter & sort" chip (opens the sheet) | coll-shop | event only |
| `collection_card_add` | Quick add on a grid card ("+ add · ₹179"), or the pack-sheet row it opens | coll-shop | handle, price, qty 1, size |
| `collection_card_pack_open` | "+ add · choose pack" on a grid card with more than one pack (opens the pack sheet; the add itself fires `collection_card_add`). Same pattern on other card lists: `home_card_pack_open`, `search_card_pack_open`, `collection_bundle_pack_open` | store-card | value (handle) |
| `collection_feature_add` | "Add to bag · ₹199" on the row-2 feature (Fragrance Liquid Laundry Detergent, Brazilian Rosewood 1 L Bottle), or a pack-sheet row its pack chip opens | coll-shop | handle, price, qty 1, size |
| `collection_feature_pack_open` | The feature's pack chip ("Brazilian Rosewood · 1 L Bottle · 13 packs", opens the pack sheet) | coll-shop | value (handle) |
| `collection_compare_add` | "Add Brazilian Rosewood 1 L Bottle · ₹199" (product and pack named) on a "which detergent is mine?" row | coll-compare | handle, price, qty 1, size |
| `collection_bundle_add` | Quick add on the 200ml trial pack / Stain & Wrinkle Remover Duo card | coll-bundle | handle, price, qty 1, size |
| `collection_next_room` | A next-room tile (Household Cleaners, Kitchen care) | coll-next | value (room key) |
| `collection_next_shop` | "shop all 43 products" under the next rooms (search overlay with quick add) | coll-next | event only |
| `collection_recent_add` | Quick add on a recently viewed card | coll-recent | handle, price, qty 1, size |
| `pdp_add_to_bag` | "Add to bag · ₹199" in the buy block (quantity from the stepper) | pdp-main | handle, price, qty, size |
| `pdp_buy_now` | Buy now in the buy block (toast in the preview) | pdp-main | event only |
| `pdp_bar_buy_now` | Buy now in the sticky phone bar (toast in the preview) | pdp-main | event only |
| `pdp_fragrance` | A fragrance pill | pdp-main | value (Japanese Cypress, Brazilian Rosewood) |
| `pdp_pack` | A pack pill (a greyed "Cypress only" pill switches the fragrance) | pdp-main | value (1 L Bottle, 2L refill, 3L Can, 5L Can, 2 L x 2 Refills) |
| `pdp_refill` | A Rosewood refill on the line under the pack pills (selects that variant and its photo) | pdp-main | value (1L Refill, 1 L x 2 refills) |
| `pdp_rating` | "★ 4.8 · 438 reviews" under the title (jumps to the reviews) | pdp-main | event only |
| `pdp_bar_add_to_bag` | "Add Rosewood 1 L · ₹199" in the sticky phone bar (product, fragrance and pack named) | pdp-main | handle, price, qty, size |
| `pdp_pincode_check` | Pincode form, valid 6-digit code | pdp-main | pin |
| `pdp_once_step` | A chip of the phone pack stepper under the Buy-the-bottle-once readout (jumps the scene to that pack) | pdp-once | value (1 L Bottle, 2L refill, 3L Can, 5L Can, 2 L x 2 Refills) |
| `pdp_ladder_add` | "Add · ₹…" on a Buy-the-bottle-once ladder row (Japanese Cypress packs) | pdp-once | handle, price, qty 1, size |
| `pdp_pairs_add` | Quick add on a "pairs well with" card, or the pack-sheet row it opens (opener: `pdp_pairs_pack_open`) | pdp-pairs | handle, price, qty 1, size |
| `pdp_recent_add` | Quick add on a recently viewed card, or its pack-sheet row (opener: `pdp_recent_pack_open`) | pdp-recent | handle, price, qty 1, size |
| `pdp_next_room` / `pdp_next_shop` | "back to clothing care (10)" / "shop all 43 products" at the end of the page | pdp-recent | event only |
| `pdp_share` | "share this product" (native share, else copy link) | pdp-recent | event only |
| `pdp_whatsapp` | WhatsApp link near the buy block: **not rendered** (no WhatsApp number in `source/`; CRO-SPEC §2) | — | event only |
| `bag_checkout` | Checkout in the bag drawer (toast in the preview) | lib/bag.js | event only |
| `search_card_add` | Quick add on a search result card (or a pack-sheet row opened from one) | lib/search.js | handle, price, qty 1, size |
| `collection_bar_shop` | Sticky phone bar on the collection page (after the header block): one solid pill "shop all 43 products" (CRO-SPEC S7) | coll-shop (lib/components/sticky-bar.js) | event only |

Pack sheet: when a card's "+" opens the pack sheet (more than one in-stock pack), the event fires on the pack row that adds, with the card's event name (`home_card_add`, `collection_card_add`, `pdp_pairs_add`, `search_card_add`) and that pack's payload (`lib/pack-sheet.js`).

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map every `*_add*` event to GA4 `add_to_cart`, `bag_checkout` to `begin_checkout`, `home_capture_submit` to `sign_up`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |
