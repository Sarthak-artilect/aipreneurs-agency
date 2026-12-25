# ExclusiveLane: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `pdp_add_to_bag`.
**Payload:** buttons with `data-add` send `handle`, `price`, `size` and `qty`, the quantity the bag really took (pushed by `lib/ui.js` after the add, `lib/track.js` `trackAdd`): the bag holds at most 5 of one piece, so when an add meets that cap `qty` is what was added (0 if the line already held 5) and `requested` carries what the stepper asked for, and the toast says "Up to 5 of one piece in this preview" (product fix round 1). Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_shop` | Primary CTA in the hero | hero-lane | event only |
| `home_card_add` | Quick add on a home product card (and the hero stall tag's + Add) | hero-lane, best-sellers, kitchen-lane | handle, price, qty 1, size |
| `home_hero_lanes` | Secondary hero link "Shop by karigar or art form" (walks to the Karigars lane) | hero-lane | event only |
| `home_lane_pick` | A "Pick a lane" stall, or a wider-lane chip under the grid | hero-lane, pick-a-lane | value (collection handle) |
| `home_lane_board` | A street board in the hero lane (KITCHEN, KARIGARS, ART FORMS, GIFTS): jumps to that chapter on the page | hero-lane (boards made by `lib/lane.js`) | value (`kitchen`, `karigars`, `art-forms`, `gifts`) |
| `home_best_all` | "Shop all 95" beside Best-Sellers | best-sellers | event only |
| `home_kitchen_chip` | "Which box is mine?" teaser chip (deep link `?spices=9`) | kitchen-lane | value (`spices:9`) |
| `home_kitchen_all` | "Shop all 20 spice boxes" | kitchen-lane | event only |
| `home_karigar_open` | A karigar shopfront, or "Shop by karigar" | karigars | value (collection handle) |
| `home_art_open` | An art-form row, or a material chip | art-forms | value (collection handle) |
| `home_proof_product` | A product in the review-count strip | proof | value (product handle) |
| `home_gift_open` | A Gifts tile | gifts | value (live path) |
| `home_gift_cards_email` / `home_gift_bulk` | The gift-card email link / the Bulk Orders link | gifts | event only |
| `home_story_shop` | "Shop the Best-Sellers" in Our story | story | event only |
| `home_faq_whatsapp` | WhatsApp link beside the FAQ | faq | event only |
| `home_end_shop` / `home_end_best` | Closing CTAs: "Shop spice boxes · from ₹999" / "Shop Best-Sellers" | lane-end | event only |
| `home_bar_shop` | Main button of the sticky phone bar ("Shop spice boxes · from ₹999") | home sticky bar (lib/components/sticky-bar.js, rendered by hero-lane) | event only |
| `home_bar_whatsapp` | WhatsApp button in the home sticky bar | home sticky bar | event only |
| `home_capture_submit` | Email sign-up, valid submit | capture | event only |
| `collection_filter` / `collection_sort` | A "Which box is mine?" chip in the rail or the wide dock (`spices:9`, `material:brass`, `budget:low`) / the sort select (wide head, dock). Sort options in the sheet are staged and send nothing until "Show N boxes" (`collection_sheet_apply`) | box-chooser | value |
| `collection_filter_open` | "Filter & sort" in the chooser (phone rail, wide head, wide dock): opens the sheet | box-chooser | event only |
| `collection_sheet_apply` | "Show N boxes" in the Filter & sort sheet | box-chooser (sheet) | value: the applied state, e.g. `spices:9,sort:price-asc` (`group:value` pairs, a group with two choices listed twice; `all` when nothing is chosen) |
| `collection_clear` | "All 20" (rail, wide head, dock, phone bar while a filter is on) or "Clear all" in the sheet | box-chooser | event only |
| `collection_card_add` | Quick add on a grid card, a compare column ("+ Add · ₹999") or a recently-viewed card | coll-grid, compare, recently-viewed | handle, price, qty 1, size |
| `collection_bar_filter` | Main button of the collection sticky phone bar ("Filter & sort · 20 boxes"; replaces the planned `collection_bar_shop`: the bar's action is the filter sheet) | collection sticky bar (box-chooser) | event only |
| `collection_bar_whatsapp` | WhatsApp button in the collection sticky phone bar (prefilled "Hi ExclusiveLane, I have a question about a spice box") | collection sticky bar (box-chooser) | event only |
| `collection_proof` | The store-proof row after row 2: the reviewed box's name (its product page) or "from 1342 reviews ↗" (the live reviews page) | coll-grid | value: `product` or `reviews` |
| `collection_faq_whatsapp` | WhatsApp line beside the spice-box FAQ | coll-faq | event only |
| `collection_next_lane` | A "Next lane" stall (Jars & Containers, Oil Bottles, Kitchen Storage) | next-lane | value (collection handle) |
| `collection_back_lanes` | "Back to all lanes" (home) | next-lane | event only |
| `pdp_add_to_bag` | Add to bag in the buy block ("Add to bag · ₹999"; the price follows the quantity) | pdp-main | handle, price, qty (the quantity added: the stepper's 1–5, less if the bag's cap of 5 applies, then `requested`), size |
| `pdp_buy_now` | Buy now (toast in the preview) | pdp-main, pdp-bar | event only |
| `pdp_bar_add_to_bag` | Add to bag in the sticky phone bar (reads the same stepper) | pdp-bar | handle, price, qty, size |
| `pdp_faq_add_to_bag` | Compact "Add to bag · ₹999" under the WhatsApp line in the product FAQ's heading column, from 768 px (reads the same stepper; its price follows it). Phones have the sticky bar instead | pdp-faq | handle, price, qty, size |
| `pdp_reviews_add_to_bag` | Compact "Add to bag · ₹999" beside "Write a review" under the reviews summary ("67 reviews", 34 five-star, 33 four-star), from 768 px (fix round 2; reads the same stepper, its price follows it). Phones have the sticky bar instead | pdp-reviews | handle, price, qty, size |
| `pdp_pincode_check` | Pincode form, valid 6-digit code | pdp-main | pin |
| `pdp_pairs_add` | Quick add on a "Next on the shelf" card or a recently-viewed card on the product page | pdp-shelf, recently-viewed | handle, price, qty 1, size |
| `pdp_whatsapp` | WhatsApp links: the help line and the bulk line under the buy block, the line beside the product FAQ (prefilled with the product name and SKU) | pdp-main, pdp-faq | value: `question`, `bulk`, `faq` |
| `pdp_gallery_zoom` | A gallery photo tapped: opens the zoom dialog | pdp-main | event only |
| `pdp_maker_open` | "In Azaad Ji's collection ↗" (the live `azaad-ji` collection) on the gallery's stall tag or in Hand-made for home-made | pdp-main, pdp-hand-to-home | value: `gallery`, `hand-to-home` |
| `pdp_share` | Share (the system sheet, or the link copied) | pdp-main | event only |
| `pdp_review_write` | "Write a review" (toast in the preview) | pdp-reviews | event only |
| `pdp_shelf_all` | "Shop all 20 spice boxes" beside Next on the shelf (the built collection) | pdp-shelf | event only |
| `header_search_open` | Search icon in the header | header | event only |
| `search_card_add` | Quick add on a search result | search overlay (lib/search.js) | handle, price, qty 1, size |
| `header_whatsapp` / `menu_whatsapp` | WhatsApp in the header / the phone menu drawer | header | event only |
| `announcement_whatsapp` | WhatsApp line of the announcement bar | header | event only |
| `footer_whatsapp` | WhatsApp button in the footer | footer | event only |
| `footer_email` / `footer_call` | The email (mailto:) and phone (tel:) links in the footer's contact block | footer | event only |
| `bag_gift_wrap` | Gift wrapping ₹30 checkbox in the bag | lib/bag.js | event only |
| `bag_checkout` | Checkout in the bag drawer (toast in the preview) | lib/bag.js | event only |

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map every `*_add*` event to GA4 `add_to_cart` (except `bag_gift_wrap`), `home_lane_pick` / `home_lane_board` / `home_karigar_open` / `home_art_open` / `home_gift_open` / `home_kitchen_chip` / `collection_next_lane` to `select_content` with their value, every `*_whatsapp` event and `footer_email` / `footer_call` to a `contact` event, `bag_checkout` to `begin_checkout`, `home_capture_submit` to `sign_up`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |
