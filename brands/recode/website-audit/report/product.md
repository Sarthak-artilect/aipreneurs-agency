# Product — audit (live `/products/recode-velvet-vibes-lip-crayon-1-5-g`)

Evidence: `source/products.json` (Velvet Vibes record), 12 crawled product pages in `source/pages.json` (same template), `audit/before/product-desktop.png`, `product-mobile.png`.

> **Data caveat.** The before shots show **"Recode Lip Smacker Lipstick - 3 ML"** (breadcrumb and H1 in `product-desktop.png`), not Velvet Vibes. The capture used the earlier pick. The template is the same, so the layout findings stand. Velvet Vibes was not in the page crawl, so its SEO fields are inferred from the 12 crawled PDPs. Stage 7 should re-shoot the Velvet Vibes URL for the before/after.

## Purpose
Turn "I like this crayon" into "Add to bag" fast. The visitor needs to see the shade on lips/swatch, pick one of 15, know the price (₹299, MRP ₹349), delivery, returns, and that other buyers liked it.

## Content and voice (Velvet Vibes, `products.json`)
| What | Verdict |
|---|---|
| Overview | Clear and honest: rich pigment, creamy glide, soft matte, liner + lipstick in one, travel-friendly. |
| Key features | 6 bullets, scannable. Good. |
| Shades | 15 shades with the brand's best names: Cocoa Glaze, Cherry Chaos, Bubblegum Blur, Pink Era Activated, Red Flag Energy, Berry Byte, Vintage Crush, Pastel Pulse, then **Sunday → Saturday**. No shade descriptions (undertone, "nude/berry/red") and no story for the weekday set. |
| Missing facts | Ingredients, wear time, how to apply, skin/lip suitability. Ask the client; don't invent (see `missing.md` hand notes). |
| Compliance block | Manufacturer (KASCAP Glass Pvt. Ltd., Taloja), M.L. No., "Made In India", earliest expiry 03/29. Keep it; it builds trust. Note: **not** a "Made in Germany" product. |
| Voice | Generic beauty copy ("Unleash bold, beautiful color"); the playful voice lives only in shade names. |

## Visual design (template, from before shots)
- Two-column desktop layout with large gallery left, buy box right: standard and fine.
- In both captures the main gallery and all 18 shade tiles render **empty grey**: images depend on late JS/lazy loading. (`product-desktop.png`, `product-mobile.png` top)
- Velvet Vibes has 36 photos, first image 3249×4320 px (`products.json`): a rich gallery if served at the right size.
- Lower page (reviews, related products) renders faint in capture (reveal-on-scroll). (`product-mobile.png` lower half)

## UX and conversion
| Area | Finding | Evidence |
|---|---|---|
| Price block | Price, MRP, "Save 9%", "(Inclusive of all taxes)". Clear. | `product-desktop.png` |
| EMI | "Buy Now for ₹1 & pay the rest on Dec 3rd · Snapmint 0% EMI on UPI" on a sub-₹500 item: noise near the price. | `product-desktop.png` |
| Shade picker | Square tiles + label "Shade: 04 - Fall again". Tiles empty until JS loads; no shade name on hover/tap visible in capture. | `product-desktop.png` |
| Odd upsell | A lone "Recode Bi Phase" circle sits between shades and quantity. | `product-desktop.png` |
| Sticky bar | Sticky add-to-cart bar (shade + qty + Add to cart) exists (good) but on desktop it floats over the shade grid mid-page. | `product-desktop.png` ~500 px |
| AI blocks | "Your Virtual Assistant" chips and a "Customer review summary" that says *"Customer reviews provide no details about who the lipstick suits or how it is used."* That line argues against the product. | `product-desktop.png`, `product-mobile.png` |
| Urgency | "145 people are viewing this right now" (desktop) vs "143" (mobile) moments apart. Unverifiable counter; credibility risk. | both captures |
| Payment trust | Card logos shown are Visa, Mastercard, Amex, JCB, Discover, Diners, UnionPay; **UPI and COD not shown**, though the shipping policy offers COD. | `product-desktop.png`; `content/pages__shipping-policy.md` |
| Delivery | Pincode check present. Good. | screenshot |
| Returns | Policy is strict (no returns once delivered unless damaged/wrong/expired; unboxing video; complain within 2 days), shown only inside a "Shipping & Return" tab. | `content/policies__refund-policy.md` |
| Reviews | Judge.me reviews present (Lip Smacker: "37 reviews" in capture). Velvet Vibes review count not in source: use live widget, never a typed number. | `product-desktop.png`; brief |
| Mobile | Gallery fills the first screen with blank space; title, price and shade start below the fold, under the sticky bar. | `product-mobile.png` |

## Technical SEO (from the 12 crawled PDPs)
| Check | Status | Evidence |
|---|---|---|
| Title | SEO-written per product (e.g. "Black Eyeliner Acute Kajal Pencil - Waterproof & Long Lasting - Recode"): good intent, inconsistent brand suffix. | `pages.json` |
| Meta | Present, uses "☛" bullets. | `pages.json` |
| H1 | One H1 (good), then **the same text again as H2**, and SEO H2 blocks duplicated (e.g. "Recode Offers the Best Acute Black Kajal Eyeliner" ×2). | `pages.json` acute-kajal headings |
| OG image | Product-specific (good), served over `http://`. | `pages.json` |
| Schema | `Product` on all 12. No BreadcrumbList. Velvet Vibes unverified. | `pages.json` structured_data |
| Alt | 2 missing per page in HTML; **all 36 Velvet Vibes images have no alt in product data** (2,237 of 2,237 catalogue images). | `products.json` |
| Duplicate URLs | `-copy` handles (e.g. `snap-ready-foundation-20-ml-caramel-copy`) exist as live products. | `missing.md` hand notes |

## Performance
No PDP Lighthouse run. Same theme and app stack as home (`live-home-mobile.report.json`: perf 11, TBT 5,070 ms, 36 vendors). PDP adds Snapmint, AI assistant (helpcenterapp), Judge.me, Globo swatches (its CSS 404s as HTML: `errors-in-console`). Source images up to 3249×4320 px need responsive sizes.

## Issues
| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| P-1 | Critical | Gallery and shade tiles are blank until heavy JS runs; on slow phones the shopper sees no product. | `product-mobile.png`; LH TBT 5,070 ms | Server-render the first image (eager, sized, `fetchpriority=high`) and swatch images; JS only enhances. |
| P-2 | High | Shade is the decision, but tiles are unlabelled squares and the 15 names never get a moment. | `products.json` options; screenshot | Round swatch dots with name on select ("09 · Sunday"), group "Moods" (01–08) and "The Week" (09–15) exactly as the data numbers them; swap the gallery to the chosen shade. |
| P-3 | High | Returns, COD and UPI not visible near Add to cart. | `refund-policy.md`; `shipping-policy.md`; screenshot | 3-line trust row under the button: delivery estimate (pincode), COD/UPI, returns rule in plain words. Client confirms each. |
| P-4 | High | AI review summary says reviews give "no details"; fluctuating "145/143 viewing" counter. | screenshots | Remove both. Show real Judge.me stars + 3 recent reviews instead. |
| P-5 | Medium | Missing shopper facts: ingredients, wear time, how to apply, shade undertone. | `products.json` description | Add a facts accordion with `[needs client input]` placeholders; never invent. |
| P-6 | Medium | EMI banner and lone "Bi Phase" upsell clutter the buy box. | `product-desktop.png` | EMI as one small line or only above ₹999; upsell becomes "Pairs with" below the fold. |
| P-7 | Medium | Sticky bar covers the shade grid on desktop; mobile title/price below the fold. | screenshots | Show sticky bar only after the main button scrolls out; on mobile put title, price and stars directly under a 4:5 image. |
| P-8 | Medium | Duplicate H1/H2 and repeated SEO H2s; no BreadcrumbList; images lack alt. | `pages.json`; `products.json` | One H1; SEO copy as real sections; BreadcrumbList; alt "Velvet Vibes Lip Crayon, 05 Red Flag Energy". |
| P-9 | Low | International card logos irrelevant to an India-only store. | screenshot; shipping policy "We do not currently ship internationally" | UPI, RuPay, cards, COD icons. |
| P-10 | Low | `-copy` duplicate products live. | `missing.md` | Client to unpublish/redirect; exclude from preview. |
