# Measurement: product page (W1), Shop All (W2) and home (W3)

Every primary CTA, the PIN-code check and the WhatsApp link carry `data-track`. `src/lib/track.js` (loaded by `main.js`, < 1 KB gz) listens once on `document`: a click on any `[data-track]` and a **valid** submit of the `[data-pin]` form push one plain object to `window.dataLayer` (GTM / GA4 contract; the preview sends nothing anywhere). Payload fields come from the button's `data-add` JSON when it has one: `handle`, `price` (₹, number), `qty` (1–5), `size` (the mono subline, e.g. "1Kg Pack · Cocoa").

| Event | Trigger | Where (`src/sections/…`) | Payload |
|---|---|---|---|
| `pdp_add_to_bag` | Add to bag (buy box) | pdp-main `[data-order]` | handle, price, qty, size |
| `pdp_buy_now` | Buy now (buy box) → toast | pdp-main `[data-buy-now]` | event only |
| `pdp_bar_add_to_bag` | Add to bag in the phone split bar | pdp-bar `[data-sbar-add]` | handle, price, qty, size |
| `pdp_bar_buy_now` | Buy now in the phone split bar | pdp-bar `[data-buy-now]` | event only |
| `pdp_strip_add_to_bag` | Add to bag in the desktop label strip | pdp-bar `[data-pstrip-add]` | handle, price, qty, size |
| `pdp_pairs_add` | "+" quick-add on a Pairs-with card (4 cards) | pdp-pairs `.card__add` | handle, price, qty 1, size |
| `pdp_pincode_check` | PIN-code form submitted with a valid 6-digit code | pdp-main `form[data-pin]` | pin |
| `pdp_whatsapp` | "WhatsApp +91-9867805643" (prefilled message) | pdp-main `.buy__wa a` | event only |
| `pdp_share` | Share (Web Share API, or link copied) | pdp-main `[data-share]` | event only |
| `pdp_read_reviews` | "Read all 1,396 reviews" (live site) | pdp-reviews | event only |
| `pdp_write_review` | "Write a review" → toast | pdp-reviews | event only |

Not events: the picker (chips), the gallery, zoom, the FAQ and test-row details.

Every quick-add sends the same `size` string as the PDP for the same pack (the name's segments after the first, `lib/data.js sizeOf`: "1Kg Pack · Cocoa"; bundles: the pouch weight + the shaker part of the name, "1kg + Stainless Steel Metal Shaker (White) 750ml"), so one product has one size string in the bag and in tracking. Filter chips and the sort add `value` (from `data-track-value`, or the select's value).

## Shop All (W2)

| Event | Trigger | Where (`src/sections/…`) | Payload |
|---|---|---|---|
| `collection_card_add` | "+" quick-add on any of the 14 grid cards | shop-grid `.card__add` | handle, price, qty 1, size |
| `collection_band_add` | "Add 1 kg · ₹2,299" in the Yeast Protein band | shop-grid `.gband__add` | handle, price, qty 1, size |
| `collection_bundle_add` | "Add bundle" on a bundle receipt | shop-bundles `.bund__add` | handle, price, qty 1, size |
| `collection_filter` | a type chip, a flavour / pack-size chip, a shelf pouch, the band's "See both packs" | shop-chips `[data-filter]`, `[data-facet]`; colour-code `[data-shelf-filter]`; shop-grid `[data-band-filter]` | value: `type:whey`, `flavour:cocoa`, `size:1kg`, `shelf:whey`, `band:yeast` |
| `collection_sort` | Sort select changed | shop-chips `select[data-sort]` | value: `listed`, `price-asc`, `price-desc`, `kg-asc`, `rating-desc` |
| `collection_compare_filter` | "Show n packs" under a compare column | shop-compare `[data-cmp-filter]` | value: `concentrate`, `isolate`, `plant`, `yeast` |
| `collection_next_pdp` | "View the product" (the 1 kg whey PDP) | shop-next | event only |
| `collection_reports` | "Check test reports" (header band, next step) | colour-code, shop-next | event only |
| `collection_whatsapp` / `collection_email` | WhatsApp / email in the next step | shop-next | event only |
| `collection_bar_shop` / `collection_bar_add` | phone slim bar: "Shop protein" (jumps to the filters) / "Order the 1 kg whey" | shop-bar (lib/components/sticky-bar.js) | event only / handle, price, size |

## Home (W3) and search

| Event | Trigger | Where (`src/sections/…`) | Payload |
|---|---|---|---|
| `home_hero_order` | "Order Now · ₹3,899" in the hero (→ the 1 kg cocoa whey PDP) | hero-unfold | event only |
| `home_hero_reports` | "Check test reports" in the hero (live site) | hero-unfold | event only |
| `home_chooser` | a "Which protein is mine?" tile (→ Shop All `?type=…`, filtered on load) | home-chooser `.hch__a` | value: `concentrate`, `isolate`, `plant`, `yeast` |
| `home_card_add` | "+" quick-add on an Our Products card (6 cards) | label-cards `.card__add` | handle, price, qty 1, size |
| `home_shop_all` | the "Shop all 14 →" bar closing the Our Products grid | label-cards `.lcards__all` | event only |
| `home_tested_reports` | "Check test reports" under the 7 tests | ch-tested | event only |
| `home_tally_plant` / `home_vote` | "View Plant Protein Cocoa" / "Vote now" (live site) in The Tally | ch-tally | event only |
| `home_tour_play` | "Play Factory Tour" (the video loads on this tap) | ch-made `[data-tour-play]` | event only |
| `home_bundle_add` | "Add bundle" on a closing-band receipt (2 cocoa whey + shaker combos) | home-close `.bund__add` | handle, price, qty 1, size |
| `home_email` / `home_whatsapp` | the email / WhatsApp (prefilled message) links under the FAQ | home-close | event only |
| `home_capture_submit` | the email sign-up form, on a **valid** submit only (no field value is sent) | home-close `form[data-capture]` | event only |
| `home_closing_order` / `home_closing_shop` | "Order Now · ₹3,899" / "Shop all 14" in the closing CTA | home-close | event only |
| `home_bar_shop` / `home_bar_add` | phone slim bar (after the hero) | shop-bar | event only / handle, price, size |
| `search_card_add` | "+" on a search result card | lib/search.js | handle, price, qty 1, size |

Shop All opened with `?type=` applies the filter on load and pushes no event; the click is counted once, as `home_chooser`.

Port: the same `data-track` attributes and `assets/track.js` on the live platform; connect GTM to `dataLayer` and map `pdp_add_to_bag` / `pdp_bar_add_to_bag` / `pdp_strip_add_to_bag` / `pdp_pairs_add` / `collection_card_add` / `collection_band_add` / `collection_bundle_add` / `collection_bar_add` / `home_card_add` / `home_bundle_add` / `home_bar_add` / `search_card_add` to GA4 `add_to_cart`; `home_capture_submit` to GA4 `sign_up`; `collection_filter` / `collection_sort` to a custom `view_item_list` refinement event.
