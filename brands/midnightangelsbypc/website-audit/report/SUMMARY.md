# MidNight Angels by PC: live-site audit summary

Audited 2026-11-15 on `midnightangelsbypc.com` (home, "FOR HER" collection, Pretty Gangsta T-shirt PJs). Page reports: `home.md`, `collection.md`, `product.md`. Evidence: `audit/before/`, `audit/cro-probe/*-live.json`, `audit/lighthouse/`, `source/`.

## For the founders (plain English)

1. You have what most brands spend years building: Shark Tank India, two sister founders, a real story from ₹1,500, bright photos and fun print names.
2. The website hides almost all of it. The home page opens on a picture with no words, and the Shark Tank section shows as an empty grey box.
3. On a phone, the main picture takes 19 to 31 seconds to appear, and the page freezes for over a second while scripts load.
4. On the product page, "Add to cart" sits below the first phone screen, and a video tile covers the product name.
5. The menu has 56 links. Shoppers have to work hard to find "pyjamas for me".
6. Fabric, fit and care details are good, but they sit inside closed tabs.
7. The site says "Easy Returns", but refunds are store credit only, with a ₹100 deduction. Shoppers find this out late.
8. Two delivery rules disagree: the cart says free COD above ₹2,000, while the shipping policy charges ₹150 on COD.
9. The redesign keeps your photos, your voice and your prices. It puts the buy button, the proof and the honest promises on the first phone screen.

## Conversion baseline (live site)

| Page | CRO /20 | ★ items failed | Headline (phone) | Price (phone) | Buy button (phone) | Sticky CTA | Pop-up in 8 s |
|---|---|---|---|---|---|---|---|
| Home | **8.5** | 1, 2, 5, 9, 11, 19 | empty `<h1>` (logo) at 55 px | 712 px | none; first CTA "VIEW ALL" at 1,536 px | none | none |
| Collection | **10.5** | 2, 5, 19 | H1 at 155 px | 596 px | none (no quick add); first card at 311 px | none | none |
| Product | **10** | 1, 2, 19 | no `<h1>`; name ≈ 680 px (under a video tile) | 782 px | "Add to cart" at **1,093 px** (1.3 screens) | none | none (floating video tile, no modal) |

Phone screen = 390 × 844. Ship bar for the preview: ≥ 17/20 with every ★ item at 1.

**The three numbers a founder will feel**
1. **On a phone, "Add to cart" sits at 1,093 px: below the 844 px screen.** The shopper has to scroll before they can buy (`cro-probe/product-live.json`).
2. **The main picture takes 18.6 to 31.1 seconds to appear on a phone** (good is under 2.5 s), and every page downloads 7.1–7.2 MB (`lighthouse/live-summary.md`).
3. **The home page is 11.6 phone screens long, and its first button arrives at 1,536 px.** That button says "VIEW ALL". Home and collection have no "Add" button anywhere (`cro-probe/home-live.json`, `collection-live.json`).

## Site-wide issues

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| S-1 | Critical | Phone speed: Perf 31–32, LCP 18.6–31.1 s, TBT 1.15–1.3 s, 7.1–7.2 MB | `live-*-mobile.json` | Hero/gallery image eager + high priority; defer GTM (1.36 MB, ~700–850 ms) and Sentry; load Razorpay (926 KB) and GoKwik (390 KB) only at checkout; 2 font weights instead of 9 |
| S-2 | High | 56-link menu, duplicates, two desktop rows | `navigation.json` | ≤ 7 items: For her · Tshirt PJs · Matching family · Kids · Men · Gifting · Sale |
| S-3 | High | Policy conflicts: cart "FREE SHIPPING on COD orders above 2000/-" vs policy "COD … extra 150/- per total order"; "Easy Returns" vs store-credit-only refunds with ₹100 deduction; exchange "[CURRENTLY UNAVAILABLE]" | `content/home.md`, `policies__shipping-policy.md`, `policies__refund-policy.md`, product content | One rule each, shown verbatim under every button and in the bag (owner decision 2026-11-15: the preview quotes the written policy pages) |
| S-4 | Medium | Contacts scattered: +91 7428384525, +91 8851202616, +91 9871584456, 9560474940; help@, info@, bulk@, world@, punya@ and info@nightangelsbypc.com | `pages__contact-us.md`, `policies__shipping-policy.md`, `pages__personalisation…md` | One support WhatsApp and one email site-wide |
| S-5 | High | Same "214 reviews" on 19 unrelated home cards | `content/home.md` | Per-product counts only; client to confirm grouping |
| S-6 | Medium | No sticky CTA on any page | probe `sticky: null` ×3 | Sticky shop bar (home, collection) and buy bar (product) |
| S-7 | Medium | Script errors ("Failed to fetch"; product "Cannot set properties of null" ×12); `errors-in-console` fails | probe, Lighthouse | Remove dead app calls; fix the null node |
| S-8 | Medium | Shipping policy mentions Covid-19 and lockdowns | `policies__shipping-policy.md` | Rewrite with current timelines |
| S-9 | Medium | Wrong or missing H1 on all three pages; logo OG image; generic home title and meta | `pages.json`, probe | One H1 per page; product photo OG; specific titles and metas |
| S-10 | Low | No `data-track` events (GTM, Meta, Clarity load anyway) | probe `tracked.count = 0` | Events from `design/MEASUREMENT.md` |

## Top 10 fixes

| # | Fix | Issue IDs | Impact | Effort |
|---|---|---|---|---|
| 1 | Product buy block inside the first phone screen + sticky "Add to bag · ₹1,799" bar | P-1, P-3, S-6 | High | Medium |
| 2 | Phone speed: hero/gallery priority, defer tags, checkout SDKs off listing pages, fewer font weights | S-1, H-11, C-8, P-11 | High | Medium |
| 3 | Live-text hero with category, audience, Shark Tank proof line and one CTA with a count | H-1, H-2 | High | Low |
| 4 | One honest policy line (shipping, COD, returns as store credit) under every button and in the bag | S-3, P-4, C-2, H-5 | High | Low |
| 5 | Replace the blank Shark Tank and Hot Sellers blocks with a real proof block and the founders' story | H-3, H-6 | High | Low |
| 6 | Menu down to ≤ 7 items + shop-by-category tiles with counts on home | S-2, H-4 | High | Medium |
| 7 | Quick add (size pick → bag drawer) on every collection and rail card | C-1, H-4 | Medium–High | Medium |
| 8 | Open "Details" block: fabric top and bottom, pockets, model wears S, hand wash, delivery time | P-5 | Medium | Low |
| 9 | Clear floating media off the buy path (video tile, WhatsApp bubble) | P-2, C-10 | Medium | Low |
| 10 | SEO hygiene: one H1 per page (fix the size-chart H1 theme-wide), metas, product OG images, alt text | S-9, P-6, H-10, C-9 | Medium | Low |

## What to keep (the redesign must preserve these)

| Keep | Why | Source |
|---|---|---|
| Bright, sunny lifestyle photography of the T-shirt PJs | The brand's best asset | `source/contact-sheet.jpg`, `before/home-desktop.png` |
| Print names and voice ("Pretty Gangsta", "Soft Girl Era", "Pasta Club", "from Sleep💤 to Slay🔥", "crew those uncomfy clothes") | Distinct, quotable | `products.json`, `pages__about-us.md` |
| Shark Tank India (Season 2), sister founders Parina and Punya Chugh, EST. 2017, "Started with only 1500/- rupees", "MADE IN INDIA", "entirely handmade" | Verified proof, verbatim | `pages__about-us.md` |
| Size chart in body measurements + "CHAT WITH US" size help | Answers the top apparel doubt | product content |
| Four highlight tiles (soft fabric, hand-drawn designs, no shrinkage/colour bleed, returns) | Good selling points | product content |
| Real filters with counts, 9 sorts, size facet up to 6XL | Strong findability | `collections__all-sleepwear-women.md` |
| Shark Tank card right under the buy buttons | Proof at the moment of decision | `before/product-mobile.png` |
| Review widget with verbatim reviews ("5.0 · 1 review") | Real proof | product content |
| Matching family, mom & baby, couple and kids lines | Gifting angle; twin cross-sell | `navigation.json`, `products.json` |
| Pink-and-black palette, playful tone | Recognition | before shots |

## Benchmark

### Against the KK quality bar (`library/benchmarks/kk/`, first phone screens)

| | KK preview (bar) | MidNight Angels live |
|---|---|---|
| Home screen 1 | Live-text headline, one-line promise, "SHOP SOLARIS 14" + "SHOP LUNA 22" | Image-only hero, no H1, no button until 1,536 px |
| Collection screen 1 | Big title, "22 PIECES", filter chips in the open with counts, first cards | Title + "77 Products", filters in a drawer, first cards at 311 px |
| Product screen 1 | Category line, name, price, size, sticky "ADD TO BAG", dispatch line | Name under a video tile, price 782 px, button 1,093 px, no dispatch line |
| Proof and policy | Policy and dispatch line under the button | Policy in an accordion; badge 500 px lower |
| CRO /20 | 19 · 18 · 18.5 | 8.5 · 10.5 · 10 |

### Against category leaders (fetched 2026-11-15)

| Site | What they do better | What MidNight Angels already does better | Take away |
|---|---|---|---|
| **Nap Chief** (India) | Bar rotates "Loved by 3 Lakh+ Families" and "Easy 7 day returns & exchanges"; "Family Twinning" menu item; WhatsApp support in the menu | Stronger founder story; 15-day window vs 7 | One proof number + one returns line; "matching family" as a top-level door |
| **Desmond & Dempsey** (UK) | Live-text hero "Luxury Pyjamas designed in the UK"; repeated trust line ("Free delivery over £150 · Over 300,000 orders shipped · 90 day returns"); 6-item menu; cards with hover image, swatches, "Add" quick add | Ratings on cards; brighter photos | Category in the hero line; short menu; quick add; one repeated trust line |
| **Lake Pajamas** (US) | Press quotes as proof (Vogue, Harper's Bazaar, Glamour); 10 category tiles; "Make it Personal" door | Real customer reviews on product pages | Proof block from the brand's own press (Shark Tank; Bigg Boss only as the collection names state); category tiles; personalisation door |

Common pattern: the category is named in live text in screen 1, one returns/shipping line, a short menu. MidNight Angels has stronger founder proof than any of them and shows less of it.
