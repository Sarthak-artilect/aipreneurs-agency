# bnbme: measurement

Every primary CTA, form and WhatsApp link carries `data-track`. `src/lib/track.js` listens once on `document` and pushes one plain object to `window.dataLayer` (GTM / GA4 contract). The preview sends nothing anywhere.

**Naming:** `<page>_<element>_<action>`, lower case: `home_hero_shop`, `collection_card_add`, `pdp_add_to_bag`.
**Payload:** buttons with `data-add` send `handle`, `price`, `qty`, `size`. Filters send `value` from `data-track-value`. Forms fire once on a valid submit and never send field values (a pincode form sends the PIN).

## Events (the builder keeps this table current; the CRO reviewer checks it against the code)

Naming: `<page>_<element>_<action>`, lower case. bnbme is a stays site: no add to bag, no quantity. `[data-add]` is "Reserve" and carries `handle`, `price` (the page's AED figure, for tracking only) and `size` (the dates line).

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `consent_essential` / `consent_all` | Consent bar buttons (every page, first visit) | shell footer | event only |
| `consent_privacy` | Privacy link in the consent bar | shell footer | event only |
| `announce_cancellation` | The announcement bar (links to the cancellation policy) | shell header | event only |
| `header_whatsapp` | WhatsApp icon in the header | shell header | event only |
| `header_search` | Search icon (collection, product): opens the "Find a home" sheet | shell header | event only |
| `header_stay` | "Your stay" button (visible once a stay is picked): opens the drawer | shell header | event only |
| `menu_<label>` | A menu link (`menu_dubai`, `menu_help`, `menu_manage_my_booking`, `menu_whatsapp` ...) | shell header | event only |
| `footer_link` / `footer_whatsapp` / `footer_email` | Footer links and contact pills | shell footer | event only |
| `sheet_search` | "Search homes in Dubai" in the Find a home sheet, valid submit | lib/search.js | event only |
| `sheet_hit` | A search result | lib/search.js | value: handle |
| `drawer_reserve` | Reserve in the booking drawer (toast in the preview). Sent when a rate is picked; a tap with no rate picked sends `drawer_reserve_blocked` instead | lib/bag.js | event only |
| `drawer_rate` | A rate radio in the booking drawer; `value` = `refundable` or `nonrefundable` | lib/bag.js | `value` |
| `drawer_reserve_blocked` | Reserve tapped in the drawer with no rate picked (the drawer stays open and says "Choose a rate") | lib/bag.js | event only |
| `drawer_browse` | "See holiday homes in Dubai" in the empty drawer | lib/bag.js | event only |
| `card_open` (page builders rename per page: `home_card_open`, `collection_card_open`) | A home card (the whole card is the link) | lib/card.js | value: handle |
| `home_hero_search`, `home_hero_whatsapp`, `home_window_open`, `home_chip_area`, `home_door_open`, `home_rail_see_all`, `home_ask_whatsapp`, `home_pill_search`, `home_closing_search` | Home (DESIGN-DIRECTION §7) | home sections | value where it names a choice |
| `collection_dates_open`, `collection_filter`, `collection_sort`, `collection_load_more`, `collection_ask_whatsapp` | Collection (§7) | collection sections | value where it names a choice |
| `pdp_dates_change`, `pdp_reserve`, `pdp_bar_reserve`, `pdp_whatsapp`, `pdp_share`, `pdp_layout_open`, `pdp_reviews_all` | Product (§7) | product sections | handle, price, size on Reserve |

## Port to the live store

Keep the same `data-track` attributes and ship `assets/track.js`. Connect GTM to `dataLayer`: map `pdp_reserve`, `pdp_bar_reserve` and `drawer_reserve` to GA4 `begin_checkout` (a stay is picked), `card_open` and the `*_card_open` events to `select_item`, `sheet_search` to `search`, and filters and sort to a `view_item_list` refinement event.

## Baseline and targets

| Metric | Live site today | Source | Target after launch (estimate) |
|---|---|---|---|
| Add-to-cart rate | [needs client input] | client analytics | |
| Conversion rate | [needs client input] | client analytics | |
| Mobile Lighthouse performance | | `audit/lighthouse/live-summary.md` | ≥ 85 |

### Product page events added by the product builder (2026-11-28)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `pdp_crumb` | Breadcrumb link (Home, Stays, Dubai, area) | buy-block | value = label |
| `pdp_photos_open` | "Show all photos" | buy-block | event only |
| `pdp_reviews_link` | "★ 4.71 · 69 reviews" anchor to the reviews | buy-block | event only |
| `pdp_reserve` | Reserve in the buy block | buy-block | handle, price, size |
| `pdp_dates_change` | "Apply dates" in the dates sheet | buy-block (dates-sheet) | event only |
| `pdp_bar_reserve` | Reserve in the sticky bar | reserve-bar | handle, price, size |
| `pdp_layout_open` | "See the layout" | details | event only |
| `pdp_layout_reserve` | Reserve in the layout dialog's foot | details | handle, price, size |
| `pdp_reviews_all` | "Show all 50 reviews" | reviews | event only |
| `pdp_whatsapp` | WhatsApp link (buy block, host-help) | buy-block, host-help | event only |
| `pdp_share` | Share | host-help | event only |
| `pdp_rail_see_all` | "See all 12" / "See all 56 priced homes" | more-palm, more-dubai | value = palm / dubai |
| `pdp_card_open` | A home card in a rail or "Homes you opened" | more-palm, more-dubai | value = handle |


### Collection events added by the collection builder (2026-11-28)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `collection_crumb` | Breadcrumb link (Home, Stays), from 1024 px only | results line (output by filters) | value = label |
| `collection_dates_open` | The dates pill (opens the dates and guests sheet) | dates-bar | event only |
| `collection_dates_apply` / `collection_dates_clear` | "Show homes" / "Clear dates" in the dates sheet | dates-bar | event only |
| `collection_filter` | An area chip, or a bedrooms / sleeps / feature chip in the Filter sheet | filters | value = `area:<slug>`, `bedrooms:<n>`, `sleeps:<n>`, `feature:<id>` |
| `collection_filter_open` | "Filter & sort" button below 1024 px, "Filter" from 1024 px | filters | event only |
| `collection_filter_apply` | "Show homes" in the Filter sheet | filters | event only |
| `collection_sort` | A sort chip in the sheet below 1024 px, or the Sort select (on change) from 1024 px. One event per choice, never two | filters | value = avail / price / rating |
| `collection_clear` | "Clear all" (start of the area rail, filter sheet, empty state). Removing one filter sends no event | filters, grid-a | event only |
| `collection_map` | Map (outside the preview, marked): in the sheet below 1024 px, in the row from 1024 px | filters | event only |
| `collection_card_open` | A home card in grid-a, grid-b, the request block, Riyadh and "Homes you opened" | grid-a, grid-b, coll-ask, coll-next | value = handle |
| `collection_load_more` | "Show 32 more priced homes" | grid-b | event only |
| `collection_ask_all` | "Show all 17" | coll-ask | event only |
| `collection_ask_whatsapp` | "Ask for your dates on WhatsApp" (text carries dates and guests) | coll-ask | event only |
| `collection_area_link` | An area (or Munich) in the directory | coll-areas | value = slug |


### Rows added in fix round 1 (2026-11-28): every `data-track` name in the code is in this file

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `menu_about`, `menu_faq`, `menu_list_your_property`, `menu_munich`, `menu_riyadh` | Menu links in the drawer (the `menu_<label>` family above) | shell header | event only |
| `lead_submit` | Lead form submit (WhatsApp / email hand-off) | forms | event only |
| `pdp_layout_open_btn` | "See the layout" button on the product page | product sections | event only |

Collection page events (complete list): `collection_crumb`, `collection_dates_open`, `collection_dates_apply`, `collection_dates_clear`, `collection_filter`, `collection_filter_open`, `collection_filter_apply`, `collection_sort`, `collection_clear` (also the "Clear all" chip at the start of the area rail), `collection_map`, `collection_card_open`, `collection_load_more`, `collection_ask_all`, `collection_ask_whatsapp`, `collection_area_link`.

CRO note: the `[data-add]` check (item 19) is expected to fail on the collection. A stays card opens its home; Reserve lives on the product page.

### Home events added by the home builder (2026-11-28)

| Event | Trigger | Section | Payload |
|---|---|---|---|
| `home_hero_search` / `home_closing_search` | "Search 73 Dubai homes" (opens /stays/dubai with the chosen area, dates, guests) | hero, closing | event only |
| `home_dates_open` | The When field in a search card (opens the dates and guests sheet) | hero, closing | event only |
| `home_pill_dates` / `home_pill_search` | The sticky dates pill (dates sheet / Search) | hero | event only |
| `home_window_open` | The caption chip in the hero window (the home in the view) | hero | value = handle |
| `home_hero_whatsapp` | "A person on WhatsApp, any hour" under the search | hero | event only |
| `home_chip_area` | An area chip with its count | hero | value = area slug |
| `home_card_open` | A home card (favourites, chapter rails, ask-for-dates, Riyadh) | favourites, palm, downtown, marina-bay, groups, ask-for-dates, riyadh | value = handle |
| `home_rail_see_all` | "See all ..." links under a grid or rail | favourites, chapters, riyadh | value = favourites / palm-jumeirah / downtown / dubai-marina / business-bay / sleeps-6 / riyadh |
| `home_door_open` | An area window or a group door | doors | value = area slug or filter query |
| `home_review_open` | "Read in full" / the home under a quote | reviews | value = handle |
| `home_faq_open` | A question in the FAQ | faq | event only |
| `home_ask_whatsapp` | "Ask on WhatsApp" (text carries home or area, dates, guests) | ask-for-dates | event only |
| `home_owner_open` | "See what my home could earn" (outside the preview, marked) | owner | event only |
