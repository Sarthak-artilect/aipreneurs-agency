# MidNight Angels by PC: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `pdp_add_to_bag`.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`. Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_shop` | Primary CTA in the hero | sections/home-getup | event only |
| `home_card_add` | Quick add on a home product card (Add in the size sheet) | lib/home-rail.js, lib/quick-add.js | handle, price, qty 1, size |
| `home_bar_shop` | Sticky phone bar (home has no direct add in the bar: every set needs a size) | sections/home-bar | event only |
| `home_bar_add` | Phone bar on home once the offers band is on screen: "Pretty Gangsta · Add to bag · ₹1,799" (opens the size sheet; its Add sends `home_bar_add` with handle, price, qty 1, size) | sections/home-bar, lib/quick-add.js | event only / handle, price, qty 1, size |
| `home_capture_submit` | Email or WhatsApp capture, valid submit | sections/home-capture | event only |
| `home_hero_quick` / `home_hero_add` | Hero price chip "Pretty Gangsta · ₹1,799 · Add +" (opens the size sheet) / its Add in the sheet | sections/home-getup | event only / handle, price, qty 1, size |
| `home_hero_match` | Hero secondary link "Matching sets for kids & couples" | sections/home-getup | event only |
| `home_portal` | A "Which one is mine?" tile | sections/home-portals | value = collection handle |
| `home_sleep_all` / `home_slay_all` | "See all" end tile of the SLEEP / SLAY rail | sections/home-sleep, home-slay | event only |
| `home_look_quick` | "Add to bag" in the SLAY shop-the-look card (opens the size sheet; its Add sends `home_card_add`) | sections/home-slay | event only |
| `home_match_pick` | "Pick a size" / "Pick both sizes" on a Make it a Match slide, before the sizes are chosen (nothing is added) | sections/home-match | event only |
| `home_match_add` | "Add to bag" / "Add both to bag" on a Make it a Match slide, only once the sizes are picked; one event per item added | sections/home-match | handle, price, qty 1, size |
| `home_match_mini` | The kids' twin thumbnail on a Make it a Match photo (opens the mini column, same as "+ Mini"; nothing is added) | sections/home-match | event only |
| `home_match_family` / `home_match_couple` / `home_match_mombaby` | Matching-collection chips in chapter 03 | sections/home-match | event only |
| `home_bulk_whatsapp` | Bulk / pyjama-party WhatsApp in the offers band | sections/home-offers | event only |
| `home_personalise` | "See personalisation" in the offers band | sections/home-offers | event only |
| `home_founders` | "Meet the founders" | sections/home-founders | event only |
| `home_close_shop` / `home_close_tshirt` | Closing CTA buttons | sections/home-closing | event only |
| `home_faq_more` | "More answers" link under the 3-question FAQ | sections/home-faq | event only |
| `collection_switch` | A Wardrobe Switch line chip (All · T-shirt PJs · Printed sets · Satin · Velvet) | sections/col-shop | value = line key |
| `collection_filter` / `collection_sort` | A size or price option (toggle) / the sort select | sections/col-shop | value (`size:3XL`, `band:2000`; sort key) |
| `collection_filter_open` / `collection_filter_show` | "Filter · Sort" opens the phone sheet / "Show N sets" closes it | sections/col-shop | event only |
| `collection_card_add` | Add in the size sheet opened from a grid card's "+" or a look tile | lib/card.js, lib/quick-add.js | handle, price, qty 1, size |
| `collection_look_quick` | The hotspot or "Add to bag · ₹…" on a look tile (opens the size sheet; its Add sends `collection_card_add`) | sections/col-shop | event only |
| `collection_match_pick` / `collection_match_add` | "Pick a size" on a "Twin with your mini" pair, before the sizes are chosen / "Add to bag" or "Add both to bag" once they are; one add event per item | lib/pairs.js | event only / handle, price, qty 1, size |
| `collection_load_more` | "Show 24 more" under the grid | sections/col-shop | event only |
| `collection_next` / `collection_back_top` | A next-step tile (Family, Couple, Kids) / "Back to top" | sections/col-next | value = collection handle / event only |
| `collection_recent_quick` / `collection_recent_add` | "+" on a recently viewed card / its Add in the size sheet | sections/col-recent | event only / handle, price, qty 1, size |
| `collection_bar_filter` | "Filter & sort · N sets" in the phone bar | sections/col-bar | event only |
| `pdp_add_to_bag` | "Add to bag · ₹…" in the buy block, once a size is chosen | sections/pdp-main | handle, price, qty, size |
| `pdp_pick_size` | The same button before a size is chosen (asks for the size, adds nothing) | sections/pdp-main | event only |
| `pdp_buy_now` | "Buy it now" (asks for the size first, then the "not in this preview" toast) | sections/pdp-main | event only |
| `pdp_size_guide` | "Size guide" beside the rating (opens the size-guide sheet) | sections/pdp-main | event only |
| `pdp_whatsapp` | "Chat with us on WhatsApp" under the buy block and in the size-guide sheet | sections/pdp-main | event only |
| `pdp_gallery_all` | "See all 12 photos" under the desktop photo grid (opens the zoom view) | sections/pdp-main | event only |
| `pdp_share` | "Share" / "Copy link" under the buy block | sections/pdp-main | event only |
| `pdp_match_mini` | A Make it a Match chip ("Just me" / "+ Mini") or the kids-twin peek photo | sections/pdp-match | value = me / mini / peek |
| `pdp_match_pick` / `pdp_match_add` | The Make it a Match button (shown in the + Mini state) before both sizes are chosen / "Add both to bag" once they are; one add event per item | sections/pdp-match | event only / handle, price, qty 1, size |
| `pdp_bar_add_to_bag` | "Add to bag" in the sticky phone bar with a size chosen, or the Add in the size sheet the bar opened | sections/pdp-bar, lib/quick-add.js | handle, price, qty, size |
| `pdp_bar_size` | "Pick size" / "Size M" in the phone bar, or its Add before a size is chosen (opens the size sheet) | sections/pdp-bar | event only |
| `pdp_bar_buy_now` | "Buy now" in the phone bar | sections/pdp-bar | event only |
| `pdp_pincode_check` | Not used: the pincode check is dropped (no serviceability data in source/) | — | — |
| `pdp_pairs_quick` / `pdp_pairs_add` | "+" on a More Slay sets card / its Add in the size sheet | sections/pdp-more, lib/card.js, lib/quick-add.js | event only / handle, price, qty 1, size |
| `pdp_next` | "All sets for her" end tile, "Shop all sleepwear for her · 77", "All Tshirt PJs by PC · 16" | sections/pdp-more | value = collection handle |
| `pdp_recent_quick` / `pdp_recent_add` | "+" on a recently viewed card / its Add in the size sheet | sections/pdp-recent | event only / handle, price, qty 1, size |
| `pdp_return_request` | "Place Exchange/Return Request" under Delivery and returns, and "this link" in the exchange answer of the product FAQ | sections/pdp-delivery, sections/pdp-faq | event only |
| `pdp_policy_read` | "Read the full policy" under the Delivery and COD fact table | sections/pdp-delivery | event only |
| `pdp_review_write` | "Write a review" (toast in the preview) | sections/pdp-reviews | event only |
| `pdp_faq_more` | "More answers" under the product FAQ | sections/pdp-faq | event only |
| `bag_checkout` | Checkout in the bag drawer (toast in the preview) | lib/bag.js | event only |
| `<page>_card_quick` (`home_card_quick`, `collection_card_quick`; on the product page `pdp_pairs_quick`, `pdp_recent_quick`) | The "+" on a card that opens the size sheet (the sheet's Add then sends `<page>_card_add`); its name reads "Add to bag: choose a size, <set>, ₹…" | lib/card.js | event only |
| `search_card_quick` / `search_card_add` | "+" on a search row / Add in the size sheet opened from search | lib/search.js, lib/quick-add.js | event only / handle, price, qty 1, size |
| `bag_match_quick` / `bag_match_add` | "Make it a match" twin "+" in the bag / its Add in the size sheet | lib/bag.js | event only / handle, price, qty 1, size |
| `sheet_whatsapp` | "Chat with us on WhatsApp" in the size sheet | lib/quick-add.js | event only |
| `sheet_size_guide` | "Size guide" beside the Size label in the size sheet (opens / closes the chart) | lib/quick-add.js | event only |
| `collection_tshirt_all` | "All 16 T-shirt PJs incl. kids & men →" in the T-shirt PJs fabric note | sections/col-head | event only |
| `menu_whatsapp` / `footer_whatsapp` | WhatsApp link in the phone menu / footer | sections/header, sections/footer | event only |

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map every `*_add*` event to GA4 `add_to_cart`, `bag_checkout` to `begin_checkout`, `home_capture_submit` to `sign_up`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |
