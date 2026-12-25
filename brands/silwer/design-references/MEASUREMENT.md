# Silwer: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `product_add`. The five product pages share one template and one set of names (`product_*`); `handle` in the payload says which pair.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`. Filters send `value` from `data-track-value`; a checkbox filter also sends `on: true` (ticked by this tap) or `on: false` (unticked), so removals are counted too (collection fix round 1). A `<select data-track>` (desktop sort) sends its `value` on change. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_shop` | Both hero CTAs ("Shop Active · ₹5,499", "Shop Ease · ₹4,299"); the same pair rides the Teardown's tray into its buy card | sections/teardown | value: active / ease |
| `home_teardown_parts` | "See all seven parts →" in the Teardown's buy card (product page `#parts`) | sections/teardown | event only |
| `home_teardown_shop` | The two CTAs of the static "Made to last, part by part." buy card (reduced motion, no JS) | sections/teardown | value: active / ease |
| `home_tile_shop` | A "Choose your pair" series tile (the whole tile is the link) | sections/choose | value: active / ease |
| `home_notify` | "Notify me" on the Coming soon line (toast in the preview) | sections/choose | event only |
| `home_range_all` | "Shop all 5 →" above the five cards ("All five pairs", inside Choose your pair) | sections/choose | event only |
| `home_lining_bodyscience` | "Read the Body Science ↗" under the Silwer Lining (opens silwer.in) | sections/lining | event only |
| `home_v8_story` | "Our Story ↗" in Version 8 (opens silwer.in) | sections/version8 | event only |
| `home_compare_shop` | "Shop all 5 · from ₹4,299 →" (a link) under the compare table | sections/compare | event only |
| `home_faq_whatsapp` | "Questions about fit? WhatsApp us" in the FAQ's size answer (prefilled message) | sections/faq | event only |
| `home_close_shop` | Closing band CTAs | sections/close | value: active / ease |
| `home_card_sizes` · `collection_card_sizes` · `search_card_sizes` · `product_card_sizes` | Quick-add "+" on a card: opens the bag drawer on its size step (a shoe is never added without a size) | lib/card.js | handle, price, qty 1 |
| `home_card_add` | Quick add on a home product card: the Add button of the size step, once a size is chosen | lib/card.js → lib/bag.js | handle, price, qty, size |
| `home_bar_shop` | Sticky phone bar "Shop Active · ₹5,499" / "Shop Ease · ₹4,299" (lib/shell.js `shopBar('home')`; links only, no add) | lib/shell.js | value: active / ease |
| `home_capture_submit` | "Join the walk." email capture in the footer on home, valid submit | sections/footer | event only |
| `collection_filter` / `collection_sort` | A series chip in the sticky bar (`series:all` / `series:active` / `series:ease`) or a filter option in the Filter & sort sheet / desktop rail (`colour:ink-blue`, `size:8`, `price:4299`, `in-stock`) / a Sort option (`featured`, `price-asc`, `price-desc`, `rating`: radios in the phone sheet, the "Sort:" select in the desktop chips bar) | sections/plp-grid | value; checkbox filters add `on: true / false` |
| `collection_filters_open` · `collection_filters_apply` · `collection_filters_clear` | "Filter & sort" in the phone bar (opens the sheet; "Filter" with its icon under 440 px) · "Show N styles" (closes it) · "Clear all" (sheet, the desktop bar, the phone filter line under the chips, or the "No pair matches these filters" safety net) | sections/plp-grid | event only |
| `collection_filter_remove` | A filter tag on the phone line under the chips ("Showing 3 of 5 · Size 11 × · Clear all"): removes that one filter | sections/plp-grid | value: `size:11`, `colour:ink-blue`, `price:4299`, `in-stock` |
| `collection_card_sizes` | Quick-add "+" on a grid card (opens the bag on its size step) | lib/card.js (sections/plp-grid) | handle, price, qty 1 |
| `collection_card_add` | Quick add on a grid card: the size step's Add to bag | lib/card.js → lib/bag.js | handle, price, qty, size |
| `collection_compare_jump` | The "Active or Ease? Compare ↓" tile (phones, after Lime White) or the Ease tile's "Compare with Active ↓" (desktop): scrolls to Side by Side | sections/plp-grid | event only |
| `collection_notify` | "Notify me" on the grid's Coming soon line (toast in the preview) | sections/plp-grid | event only |
| `collection_compare_shop` | Side by Side's last row, "Shop Active · ₹5,499" / "Shop Ease · ₹4,299" (filters the grid in place) | sections/side-by-side | value: active / ease |
| `collection_size_guide` | "Size guide" in the next-step band (opens the size-guide sheet) | sections/plp-next | event only |
| `collection_whatsapp` | "WhatsApp us" in the next-step band and "Ask us on WhatsApp" in its size-guide sheet (prefilled sizing message) | sections/plp-next | event only |
| `collection_bodyscience` | "How a Silwer is engineered: Body Science ↗" (opens silwer.in) | sections/plp-next | event only |
| `collection_next_shop` | The next-step band's "Shop Active · ₹5,499" / "Shop Ease · ₹4,299" (filters the grid in place) | sections/plp-next | value: active / ease |
| `collection_recent_card_sizes` · `collection_recent_card_add` | Quick add on a Recently viewed card (size step, then add) | sections/plp-recent → lib/card.js | handle, price, qty, size |
| `bag_checkout` | Checkout in the bag drawer (toast in the preview) | lib/bag.js | event only |
| `collection_bar_shop` | Sticky phone bar on the collection (lib/shell.js `shopBar('collection')`) | lib/shell.js | value: active / ease |
| `search_card_add` | Add from a search result's size step | lib/search.js | handle, price, qty, size |
| `promise_open` | The promise bar, opening the "Our promises" sheet; on the collection also the trust row under the first card row (value `collection_trust`) and the promise line under Side by Side's buttons (value `collection_compare`); on home the promise line in the Teardown's buy card and its static figure (value `home_teardown`) and in the closing band's proof line (value `home_close`) (lib/shell.js `promiseLink`) | sections/header, sections/plp-grid, sections/side-by-side, sections/teardown, sections/close | event only; value on the page openers |
| `header_search` / `header_bag` | Search and bag buttons in the header | sections/header | event only |
| `header_whatsapp` / `menu_whatsapp` / `footer_whatsapp` | WhatsApp links (prefilled "Hi Silwer, I have a question about sizing") | sections/header, sections/footer | event only |
| `footer_notify` | "Notify me" on the footer's Coming soon line (Shop column, every page; toast in the preview) | sections/footer | event only |
| `footer_capture_submit` | "Join the walk." email capture in the footer (every page but home, which sends `home_capture_submit`), valid submit | sections/footer | event only |

## Product page events (all five product pages, one template: `lib/product-page.js`)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `product_size` | A size in the buy block's picker (native radio; sold-out sizes are disabled and send nothing) | sections/pdp-buy | value: the size ("8") |
| `product_choose_size` | The main button while no size is set ("Choose your size"): brings the sizes into view and says so | sections/pdp-buy | event only |
| `product_add` | "Add to bag · ₹5,499" once a size is set (opens the bag drawer with the line) | sections/pdp-buy → lib/ui.js | handle, price, qty, size |
| `product_qty` | The quantity stepper beside Add to bag | sections/pdp-buy | value: minus / plus |
| `product_buy_now` | "Buy now" (a toast in the preview; without a size it points at the sizes first) | sections/pdp-buy | event only |
| `product_swatch` | A colour swatch (opens that colour's product page) | sections/pdp-buy | value: handle |
| `product_gallery_swipe` | The phone gallery settles on a new photo (pushed by the section, once per change) | sections/pdp-buy | value: photo number (1–10) |
| `product_zoom` | A gallery photo, opening the full-screen viewer | sections/pdp-buy | value: photo number |
| `product_gallery_all` | "See all N photos" under the desktop gallery (10 on every pair since fix round 2; tiles 1–6 show, it opens the full-screen viewer) | sections/pdp-buy | event only |
| `product_size_guide` | "Size guide" beside the sizes (opens the size-guide sheet) | sections/pdp-buy | event only |
| `product_reviews_jump` | "★ 5.0 · 6 reviews" on the price row (jumps to #reviews) | sections/pdp-buy | event only |
| `product_whatsapp` | "Questions about fit? WhatsApp us" by the buy block, "Ask us on WhatsApp" in the size guide and in Size & fit, the FAQ's size answer (prefilled sizing message) | sections/pdp-buy, pdp-details, pdp-faq (lib/pdp.js) | event only |
| `product_share` | "Share" (value `open`), then a channel in the share sheet: `copy`, `whatsapp`, `facebook`, `x`, `pinterest`, `email` | sections/pdp-buy | value |
| `product_pincode` | Delivery card, a valid 6-digit PIN code submitted | sections/pdp-buy | pin |
| `promise_open` (value `product_buy`) | The policy line under Buy now (opens "Our promises") | sections/pdp-buy | value |
| `product_bar_sizes` | Sticky phone bar "Add to bag" while no size is set: opens the bag on its size step | sections/pdp-buy (lib/sticky-bar.js) | handle, price, qty |
| `product_bar_add` | Sticky phone bar "Add to bag" once a size is set, or the size step's Add opened from the bar | sections/pdp-buy → lib/bag.js | handle, price, qty, size |
| `product_part` | A tile in "Made to last, part by part." (Tap a part: lifts or rings the part) | sections/pdp-parts | value: tile name as a slug (`outsole`, `lining`, `heel-counter`…) |
| `product_compare_col` · `product_compare_shop` · `product_compare_all` | The compare table's "Compare with" control (phones) · its "Shop the collection →" link · "See all 7" (phones: the table opens with 4 rows) | sections/pdp-compare | value: column · event only · event only |
| `product_reviews_more` · `product_review_write` | "Show 3 more" · "Write a review" (a toast in the preview) | sections/pdp-reviews | event only |
| `product_review_read` · `product_story_read` | "Read more" on a review clamped to 5 lines (8 on desktop) · "Read more" on the highlights story (3 lines on phones) | sections/pdp-reviews · sections/pdp-highlights | event only |
| `product_card_sizes` · `product_card_add` | Quick add on a cross-sell card ("Explore more from the collection"): the "+" opens the size step; its Add | sections/pdp-pairs → lib/card.js | handle, price, qty, size |
| `product_faq_all` | "All questions ↗" beside the product FAQ (opens silwer.in's FAQ page) | sections/pdp-faq | event only |
| `product_view_all` | "View all 5 →" above the cross-sell cards | sections/pdp-pairs | event only |
| `product_recent_card_sizes` · `product_recent_card_add` | Quick add on a Recently viewed card | sections/pdp-recent → lib/card.js | handle, price, qty, size |

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map every `*_add*` event to GA4 `add_to_cart`, `product_buy_now` to `begin_checkout`, a product page view to `view_item`, `bag_checkout` to `begin_checkout`, `home_capture_submit` to `sign_up`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |
