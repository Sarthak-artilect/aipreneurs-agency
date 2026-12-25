# PureFlow: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `pdp_add_to_bag`.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`. Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_shop` | Primary CTA in the hero | hero-wide-open | event only |
| `home_card_add` | Quick add on a home product card (finder, range), a chapter's mini card, the Shark Sleep Bundle offer | finder, range-rail, chapter-band, offers | handle, price, qty 1, size |
| `home_bar_shop` | "Pro strips · from ₹749" in the sticky phone bar | lib/shell.js `shopBar()` | event only |
| `home_capture_submit` | Email or WhatsApp capture, valid submit | capture | event only |
| `home_hero_add` | RETIRED 2026-11-26 (the docked chip is gone; the add moved to the phone bar) | none | none |
| `home_bar_add_to_bag` | "Add to bag · ₹749" in the home sticky phone bar (Pro strips, Black 10 strips) | pages/home.js | handle, price, qty 1, size |
| `home_proof_add` | Mini buy row under the review counts (Pro strips "+") | proof | handle, price, qty 1 |
| `home_closing_add` | "Add to bag · ₹749" in the closing passage | closing | handle, price, qty 1, size |
| `home_hero_finder` | "Not sure? Find yours in 5 questions" under the hero CTA | hero-wide-open | event only |
| `home_finder_pick` | A quiz chip in "Which one is yours?" (the whole chip opens its product; its "+" sends `home_card_add`) | finder | event only |
| `home_finder_quiz` | "Take the 5-question quiz" under the finder tiles | finder | event only |
| `home_range_all` | "Shop all 9" under the range rail | range-rail | event only |
| `home_measured_pdp` | "See how we measured it" (to the product page's proof card) | measured | event only |
| `home_measured_article` | "Read the full test" (the brand's test article, live site) | measured | event only |
| `home_offer_subscribe` | "Choose a Pro strips pack" on the subscription offer | offers | event only |
| `home_combo_add` | "Add both to bag · ₹1,448" (Pro 10 + Mouth Tape 10) | offers | event only (adds two lines) |
| `home_faq_whatsapp` | WhatsApp link at the end of the FAQ | faq | event only |
| `home_trust_whatsapp` | "WhatsApp +91-7009562473 · chat only, no calls" in the trust strip under the hero | trust-strip | event only |
| `header_announce_step` | Previous / next arrow beside the announcement counter (phones and tablets) | header | event only |
| `home_closing_shop` | "Shop Pro Nasal Strips · from ₹749" in the closing passage | closing | event only |
| `collection_filter` / `collection_sort` | A group chip, the "In stock" toggle or "Clear" (value `group:all` · `group:strips` · `group:tape` · `group:sleep` · `group:bundles` · `in-stock` · `clear`) / the sort select on change (value `featured` · `price-asc` · `price-desc` · `reviews`) | collection-grid | value |
| `collection_card_add` | Quick add on a grid card (one-variant products add at once; the pack sheet's Add for the others) | collection-grid, lib/card.js, lib/quick-add.js | handle, price, qty 1, size |
| `collection_card_quick` | "+" on a grid card with packs or colours (opens the pack sheet) | collection-grid, lib/card.js | event only |
| `collection_feature_quick` / `collection_feature_add` | Ringed "+" on the "Perform" feature tile after grid row 1 (opens the Pro pack sheet) / the pack sheet's Add opened from it | collection-grid (feature tile) | event only / handle, price, qty 1, size |
| `collection_lineup_quick` / `collection_lineup_add` | "+" in the line-up (table on desktop, spec card on phones) / the pack sheet's Add opened from it | line-up | event only / handle, price, qty 1, size |
| `collection_lineup_quiz` | "Find yours in 5 questions" under the line-up (live site) | line-up | event only |
| `collection_combo_add` | "Add both to bag · ₹1,448" (Pro 10 + Mouth Tape 10) | bundles | event only (adds two lines) |
| `collection_bundle_add` | "Add to bag · ₹1,699" on the Shark Sleep Bundle | bundles | handle, price, qty 1, size |
| `collection_next_quiz` | "Find yours in 5 questions" in the closing passage (live site) | next-step | event only |
| `collection_next_deepsleep` / `collection_next_combo` | "Deep Sleep · 4 products" / "The Holy Combo" links in the closing passage (live site) | next-step | event only |
| `collection_recent_quick` / `collection_recent_add` | "+" on a recently viewed card (pack sheet) / its Add | recently-viewed | event only / handle, price, qty 1, size |
| `pdp_add_to_bag` | Add to bag in the buy block (price, size and qty follow the picker; `sub: true` in the bag line when subscribed) | pdp-main | handle, price, qty, size |
| `pdp_buy_now` | Buy now text link under the policy line (toast in the preview) | pdp-main | event only |
| `pdp_bar_add_to_bag` | Add to bag in the sticky phone bar (on whenever the buy-block button is out of sight) | pages/product.js | handle, price, qty, size |
| `pdp_pincode_check` | Pincode form (form-level `data-track`), valid 6-digit PIN on submit | pdp-main | pin |
| `pdp_whatsapp` | "Questions? WhatsApp +91-7009562473" near the buy block | pdp-main | event only |
| `pdp_share` | "Share this product" (Web Share, else copy link) | pdp-main | event only |
| `pdp_test_article` | "Read the full test" in The narrowest point (live site) | narrowest-point | event only |
| `pdp_reviews_live` / `pdp_review_write` | "Read them on pureflowtape.com" (live site) / "Write a review" (toast) | pdp-reviews | event only |
| `pdp_faq_whatsapp` | WhatsApp link at the end of the product FAQ | pdp-faq | event only |
| `pdp_combo_add` | "Add both to bag · ₹1,448" (Pro 10 Black + Mouth Tape 10) | pdp-pair | event only (adds two lines) |
| `pdp_pairs_quick` / `pdp_pairs_add` | Ringed "+" on the Mouth Tape cross-sell card (opens its pack sheet) / the sheet's Add | pdp-pair, lib/card.js, lib/quick-add.js | event only / handle, price, qty 1, size |
| `pdp_next_shop` / `pdp_next_quiz` | "Shop all 9 products" / "Not sure? Find yours in 5 questions" (live site) at the end of the page | pdp-pair | event only |
| `pdp_recent_quick` / `pdp_recent_add` | "+" on a recently viewed card (pack sheet) / its Add | recently-viewed | event only / handle, price, qty 1, size |
| `bag_checkout` | Checkout in the bag drawer (toast in the preview) | lib/bag.js | event only |
| `home_bar_finder` / `collection_bar_finder` | "Find yours" in the sticky phone bar | lib/shell.js `shopBar()` | event only |
| `collection_bar_shop` | "Pro strips · from ₹749" in the collection's sticky phone bar (on once the head has scrolled out; quiet beside the combo and next-step buttons) | lib/shell.js `shopBar()`, pages/collection.js | event only |
| `<page>_card_quick` | "+" on a card with packs or colours (opens the pack sheet; the sheet's Add button then sends `<page>_card_add`) | lib/card.js | event only |
| `search_card_add` | Quick add on a search result | lib/search.js | handle, price, qty 1, size |
| `menu_whatsapp` / `footer_whatsapp` | WhatsApp link in the phone menu / footer | header, footer | event only |

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map every `*_add*` event to GA4 `add_to_cart`, `bag_checkout` to `begin_checkout`, `home_capture_submit` to `sign_up`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |
