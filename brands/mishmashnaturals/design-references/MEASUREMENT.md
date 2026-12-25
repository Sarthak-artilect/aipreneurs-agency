# Mishmash Naturals: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `pdp_add_to_bag`.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`; `qty` is the quantity the bag actually took (a line stops at 5 in the preview; product fix round 1, C5). Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_shop` | Primary CTA in the hero: "Shop the set with their name · ₹2,499" (Kids Makeup Set with Personalised Pouch, owner decision 3). Opens the name sheet (the set, the live name, Add) | home `hero` | event only |
| `home_hero_kit` | Secondary hero CTA: "Or just the 5-piece kit · ₹1,998 ›" (Natural Radiance) | home `hero` | event only |
| `home_hero_card_add` | "Add" (ghost capsule) on a kit row of the hero's end-frame buy card (the set, then Natural Radiance) | home `hero` | handle, price, qty 1, size |
| `home_sheet_add` | "Add the pouch set · ₹2,499" in the name sheet | home `hero` (name sheet) | handle, price, qty 1, size |
| `home_sheet_pouch_add` | "Or just the pouch · ₹549" in the name sheet | home `hero` (name sheet) | handle, price, qty 1, size |
| `home_name_typed` | First character typed in a home name field (hero name sheet, home 08), once per page view | home `hero`, `name` (lib/name.js `bindNameField`) | **event only: the child's name never enters dataLayer** |
| `home_chooser` | A category tile in 01 Play (deep link to the collection's chip) | home `play` | value (kits, lips, eyes, cheeks, body, pouch) |
| `home_card_add` | Quick add on a home product card | home `kits` (lib/card.js) | handle, price, qty 1, size |
| `home_kits_all` | "Shop all 31 →" beside the kits rail | home `kits` | event only |
| `home_film_play` | The stall film's play button (the 2.3 MB film loads only now) | home `proof` | event only |
| `home_name_card_add` | Quick add on a pouch offer card in 04 Their name | home `name` (lib/card.js) | handle, price, qty 1, size |
| `home_giftwrap_add` | "Add · ₹50" on the gift wrap add-on in 04 Their name | home `name` | handle, price, qty 1, size |
| `home_founder_article` | "Read the article ↗" (the brand's own funding article, live site) in the founder block | home `name` | event only |
| `home_bar_shop` | Sticky phone bar "Shop the set with their name · ₹2,499" (after the hero section; opens the name sheet, like the hero's primary). `home_bar_add` is not used on home | home `hero` (rendered and mounted with the hero) | event only |
| `home_capture_submit` | Email or WhatsApp capture, valid submit | home `capture` | event only |
| `home_close_shop` | "Shop the set with their name · ₹2,499" in the closing band (opens the name sheet) | home `close` | event only |
| `home_close_kit` | "Or just the 5-piece kit · ₹1,998" text link in the closing band (Natural Radiance page) | home `close` | event only |
| `home_close_body` | "Explore body care" text link in the closing band (collection, body care chip) | home `close` | event only |
| `collection_filter` | A type chip in the sticky rail, or an option in the Filters sheet (type, pieces, price band) | collection `chips` / `grid` (Filters sheet) | value (`type:lips`, `pieces:2`, `price:500`) |
| `collection_sort` | The Sort select above the grid (768 px and up) or a Sort option in the Filters sheet | collection `grid` | value (featured, price-asc, price-desc, reviews, rating) |
| `collection_filters_open` | "Filters" in the sticky rail (opens the Filter and sort sheet) | collection `chips` | event only |
| `collection_filters_apply` | "Show N products" in the Filters sheet (closes it and brings the grid into view) | collection `grid` (Filters sheet) | event only |
| `collection_filters_clear` | "Clear all" in the Filters sheet or beside the filter tags | collection `grid` | event only |
| `collection_filter_remove` | A filter tag ("5 pieces ×") above the grid | collection `grid` | value (`pieces:5`, `price:500`) |
| `collection_more` | "Show N more products" under the grid | collection `grid` | event only |
| `collection_card_add` | Quick add on a grid card | collection `grid` (lib/card.js) | handle, price, qty 1, size |
| `collection_ladder_add` | "Add · ₹…" on a Block by Block kit | collection `ladder` | handle, price, qty 1, size |
| `collection_ladder_more` | "See all 5 duos" / "See all 3 trios" on a Block by Block rung (filters the grid to that piece count) | collection `ladder` | value (2, 3) |
| `collection_bundle_add` | "Add · ₹…" on a pouch bundle (the set ₹2,499, Sunshine Glow with Pouch ₹1,999) | collection `bundles` | handle, price, qty 1, size |
| `collection_offer_b1g1` | "See the offer ↗" in the Buy 1 Get 1 block (the brand's own offer page, live site) | collection `bundles` | event only |
| `collection_next_ladder` | "Compare the kits, block by block" in the next-step band (jumps to Block by Block) | collection `next` | event only |
| `collection_next_body` | "Explore Body care" in the next-step band (filters the grid in place) | collection `next` | event only |
| `collection_call` | "Call us · Mon–Sat 10–6" (tel:) in the next-step band | collection `next` | event only |
| `collection_close_kit` | "Shop the 5-piece kit · ₹1,998" in the next-step band (Natural Radiance page) | collection `next` | event only |
| `collection_recent_card_add` | Quick add on a recently viewed card | collection `recent` (lib/card.js) | handle, price, qty 1, size |
| `collection_bar_shop` | Sticky phone bar "Shop the 5-piece kit · ₹1,998" (after the first card row; Natural Radiance page). `collection_bar_add` is not used | shell (rendered and mounted with collection `chips`/`grid`, sections/shop) | event only |
| `pdp_add_to_bag` | Add to bag in the buy block (every product page: the one template, src/lib/product-page.js; qty from the stepper, data-qty-from) | product `buy` | handle, price, qty, size |
| `pdp_buy_now` | Buy now (toast in the preview) | product `buy` | event only |
| `pdp_bar_add_to_bag` | Add to bag in the sticky phone bar (lib/shell.js `buyBar`) | shell | handle, price, qty, size |
| `pdp_pincode_check` | Pincode form, valid 6-digit code | product `delivery` | pin |
| `pdp_pouch_switch` | "Switch to the pouch set · ₹2,499" in Into the Pouch (Natural Radiance → the Kids Makeup Set with Personalised Pouch; on Sunshine Glow: Sunshine Glow Makeup with Pouch · ₹1,999). Replaces this kit's bag line if it is in the bag | product `into-pouch` | handle, price, qty 1, size |
| `pdp_pouch_add` | "Add just the pouch · ₹549" (or "Add the pouch · ₹549" on kits with no pouch twin) in Into the Pouch | product `into-pouch` | handle, price, qty 1, size |
| `pdp_name_typed` | First character typed in the product page's name field, once per page view | product `into-pouch` (lib/name.js) | **event only: never the name** |
| `pdp_call` | "Questions? Call us · Mon–Sat 10–6" (tel:) under the policy line | product `buy` | event only |
| `pdp_pairs_add` | Quick add on a cross-sell card | product `pairs` (lib/card.js) | handle, price, qty 1, size |
| `pdp_other_add` | Quick add on an "Other kits" / "More body care" card | product `pairs` (lib/card.js) | handle, price, qty 1, size |
| `pdp_giftwrap_add` | "Add · ₹50" on the gift wrap add-on row under "Pairs with" | product `pairs` | handle, price, qty 1, size |
| `pdp_next` | The page's last step: "Compare all kits, block by block →" (collection ladder) or "Shop all body care →" | product `pairs` | event only |
| `pdp_recent_card_add` | Quick add on a recently viewed card (the rail never shows the product on screen) | product `recent` (sections/recent, data.track) | handle, price, qty 1, size |
| `pdp_name_add` | "Add to bag · ₹…" under the name field on the pouch products' own pages (Personalized Pouch, the pouch set, Sunshine Glow with Pouch) | product `into-pouch` ('name' mode) | handle, price, qty 1, size |
| `pdp_share_copy` | "Copy link" under the policy line (copies the page link; toast) | product `buy` | event only |
| `pdp_share_whatsapp` | "WhatsApp ↗" share link under the policy line (wa.me share text, no number of the brand's) | product `buy` | event only |
| `pdp_review_write` | "Write a review" (toast in the preview) | product `reviews` | event only |
| `pdp_details_add` | "Add to bag · ₹…" in the desktop buy card beside Details (product fix round 1, C8; qty from the stepper) | product `details` | handle, price, qty, size |
| `pdp_whatsapp` | WhatsApp link near the buy block (only once the client gives a number) | product `buy` | event only |
| `header_search` | Search button in the header (opens the search sheet) | shell `header` | event only |
| `header_bag` | Bag button in the header (opens the drawer) | shell `header` | event only |
| `search_chip` | A category chip in the search sheet | lib/search.js | value (category key: kits, lips, eyes, cheeks, body, pouch) |
| `search_card_add` | Quick add on a search result card | lib/search.js (lib/card.js) | handle, price, qty 1, size |
| `promise_open` | Opens the "Our promises" sheet | announcement bar, trust strips, footer, the search sheet's "Delivery & exchange" chip | value (bar, trust, footer, search) |
| `promises_call` | "Call +91 8602060608" in the Our promises sheet | shell `header` | event only |
| `menu_call` / `menu_email` | tel: / mailto: in the phone menu | shell `header` | event only |
| `footer_call` / `footer_email` | tel: / mailto: in the footer | shell `footer` | event only |
| `footer_social` | Instagram, Facebook or YouTube in the footer | shell `footer` | value (instagram, facebook, youtube) |
| `bag_name_typed` | First character typed in the bag's "Add their name" field on a pouch line, once per page view (lib/bag.js via lib/name.js `bindNameField`) | lib/bag.js | **event only: never the name** |
| `bag_checkout` | Checkout in the bag drawer (toast in the preview) | lib/bag.js | event only |

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map every `*_add*` event (and `pdp_pouch_switch`) to GA4 `add_to_cart`, `bag_checkout` to `begin_checkout`, `home_capture_submit` to `sign_up`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |
