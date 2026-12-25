# Collection page audit: /collections/all

`https://silwer.in/collections/all` (the header's "Collections" link) · audited 2026-11-21 · phone 390 × 844 first, then 1440.

Evidence keys: **probe** = `audit/cro-probe/collection-live.json` · **hand** = `audit/cro-probe/manual-checks-live.json` · **LH** = `audit/lighthouse/live-collection-mobile.json` · **shots** = `audit/before/collection-*.png`, `audit/cro-probe/collection-live-first-screen-390.jpg` · **src** = `source/content/collections__all.md`. Sitewide issues `S-n` are in `home.md`.

## At a glance

| | Score | Note |
|---|---|---|
| **CRO (live)** | **12.5 / 20** | ★ failed: 1, 9, 19 |
| Lighthouse mobile / desktop | 63 / 90 | LCP 4.3 s (the hero video), TBT 520 ms, CLS 0.002 |
| **Page weight on a phone** | **28.1 MB** | 23.6 MB of it is autoplay video (14 media requests) |
| First price on a phone | 1,151 px = 1.4 screens | hand |
| Products | 5, no count shown | `products.json` |

## The phone page, measured (probe + hand)

```
    0  announcement bar
  100  ┌ autoplay video, close-up of a heel (219 px, no text) ┐   + a 2nd video, 0 × 0 on phones, still streaming
  319  └─────────────────────────────────────────────────────────┘
  339  H1 "Every mile deserves better feet."  + "The ultimate upgrade for feet that refuse to slow down…"
  482  tabs: ALL SERIES | ACTIVE | EASE | Everyday (soon) | Arrive (soon)   (31 px tall)
  534  sticky bar: FILTERS (113 × 33) | SORT BY: FEATURED
  687  card 1 image starts (157 px of it in the first screen)
  844  ─ end of the first screen ─
 1151  card 1 name + ₹5,499  MRP ₹5,999  8% OFF · 1216 ★ 5.0 · 6 reviews
 1327 / 1967 / 2607 / 3219  cards 2–5
 4120  "Real walks · Real words" carousel (6 of 7 quotes are prototype testers)
 ~5500 "How a Silwer is Engineered" (claims) → 6325 email → footer
```

## Purpose

Help a visitor who tapped "Shop Men" or "Collections" pick between two series (Active lace-up walker/jogger at ₹5,499, Ease open-top at ₹4,299) and a colour, then reach a product page in his size. With 5 products the job is choosing, not searching.

## Content and voice

| What | Verdict | Evidence |
|---|---|---|
| Header copy | "Every mile deserves better feet." is on-brand, but the first screen never says shoes, men's or 40+ in live text | src, first screen |
| Series | Tabs say "Active", "Ease" with no line on what each is; the home tiles do it well ("Built for movement", "Opens wide on top. Adapts to you.") | src, `home.md` |
| Cards | Name in caps ("SILWER ACTIVE — ICE BLUE"), colour, price, MRP and % off (Active only, real compare-at), rating + count | src |
| Proof | 7 quotes under "Real walks · Real words"; 6 are prototype testers ("on the test pairs", "handed me an early pair"), unlabelled | src |
| Claims | "We collaborated closely with leading podiatrists and specialized physiotherapists… clinically backed by experts, never guessed." The experts the site names are a biomechanist, a sports-medicine specialist and an orthopaedic surgeon; the FAQ says "we're a footwear brand, not a medical provider" | src, `home.md`, `pages__faq.md` |

## Visual design

| Works | Costs |
|---|---|
| Product photos on one baseline: Active on sage-mint, Ease on orange; second image on hover (`8.jpg_1.jpg`) | First screen spent on a text-less video close-up and controls; one product image peeks in |
| Cards are large, calm, legible at 1440 (`collection-desktop.png`, 3-up) | Small type: 49 of 81 visible text nodes under 14 px; tabs 31 px tall |
| Engineering block with three icons is tidy | Page ends on a claims block, then the footer |

## UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| Filters and sort | Colour, size (6–11), price, in stock; sort Featured / Bestselling / Newest / price. Good for 5 products; the filter bar is sticky | src, hand |
| Price filter | Reads **"₹0 – ₹5,499"** (crawl 2026-11-20) and **"₹2,750 – ₹5,499"** (2026-11-21); the cheapest product is ₹4,299 | src, live-dom |
| Cards | Whole card tappable ✓, hover image ✓, rating ✓; no quick add, no differentiator (lace-up vs open-top) | hand |
| Trust | No delivery, returns or COD line on the page | src |
| Help choosing | None beyond tabs | src |
| Sticky CTA | None (only the filter bar) | probe |
| End of page | No closing CTA or next step | probe (first "Shop" is the footer accordion at 6,457 px) |
| Pop-ups | None ✓ | probe |
| Overflow | None (the 780 px before shot is 390 × 2) | hand |

## Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | **"Products \| Silwer"** | ✗ generic |
| Meta description | **none** | ✗ LH `meta-description` (SEO 92) |
| OG | og:title "Products"; generic site image | ✗ |
| H1 | "Every mile deserves better feet." (no category word) | ◐ |
| Canonical | self; `/collections/all-shoes` holds the same 5 products and is also self-canonical | ◐ duplicate content |
| Structured data | BreadcrumbList only; no ItemList / CollectionPage | ◐ |
| Alt text | 0 of 19 images missing alt | ✅ |
| Internal links | All 5 products, Active, Ease, policies | ✅ |

## Performance (LH mobile)

| Metric | Value | Note |
|---|---|---|
| Performance | 63 (desktop 90) | |
| LCP | 4.3 s | element: `video.plp-hero-media-item` (poster `Screenshot_2026-08-27…png`) |
| TBT / TTI | 520 ms / 22.8 s | |
| Weight | **27,465 KiB (28.1 MB)**, 376 requests | media 23,092 KiB: two HLS clips both pulled at HD-1080p 7.2 Mbps, 6 segments of 3.1–4.1 MB each |
| Hidden video | the second clip is 0 × 0 on a 390 screen, autoplays and streams | hand |
| Third parties | GTM 1,191 KiB / 554 ms blocking; Facebook 123 ms; PostHog 62 ms; Clarity 39 ms | `third-party-summary` |
| Unused JS | 949 KiB; duplicated JS 17 KiB | LH |
| Accessibility | 82: 17 contrast fails, unlabeled sort select, unnamed menu button | LH |

## Conversion baseline: 12.5 / 20

| # | Item | Score | Evidence |
|---|---|---|---|
| 1 ★ | 5-second test | 0.5 | No live text saying shoes, men's or 40+ in the first screen; the product shows only as an image edge |
| 2 ★ | One primary action | 1 | No competing solid CTA; "All series" is a selected state |
| 3 | CTA first screen + sticky | 0.5 | Card 1 enters at 687 px; no sticky shop bar |
| 4 | CTA states the outcome | 0.5 | Cards are links with a price; no button wording |
| 5 ★ | Proof within one scroll of the ask | 1 | Real rating + count on every card |
| 6 | Objections where they arise | 0.5 | Size filter ✓; Active vs Ease, delivery, returns unanswered |
| 7 | Price before the ask | 1 | Price on every card |
| 8 | Risk reversal near the action | 0 | None on the page |
| 9 ★ | Forms minimal and honest | 0.5 | Footer email as on home |
| 10 | Contact paths real | 1 | Header WhatsApp |
| 11 ★ | Nothing invented | 1 | Ratings and MRP real; price-filter range is a bug, not a claim (C-4) |
| 12 | Navigation short | 0.5 | No visible search |
| 13 | Cards sell | 0.5 | Missing quick add and a differentiator |
| 14 | Product essentials | 1 | Not a product page |
| 15 | Speed | 0 | 63, 28 MB |
| 16 | Thumb zone | 0.5 | FILTERS 113 × 33, tabs 31 px, arrows 34 px |
| 17 | Findability | 1 | Filters, sort, series tabs |
| 18 | No dead ends | 0.5 | Coming-soon tabs marked ✓; the page ends without a next step |
| 19 ★ | Bag flow (from the page) | 0.5 | Drawer exists; no add on the page |
| 20 | Funnel accessibility | 0.5 | a11y 82 |

## Must-have elements (collection)

| ID | Element | Live | Note |
|---|---|---|---|
| C1 | H1, count, description | ◐ | H1 + line ✓; no count; no category words |
| C2 | Filters and sort | ◐ | real attributes ✓, sticky ✓; wrong price range; no clear-all seen |
| C3 | Product cards | ◐ | no quick add, no differentiator |
| C4 | First card in the first phone screen | ◐ | image edge at 687 px; name and price at 1,151 px |
| C5 | Trust strip | ✗ | |
| C6 | Help choosing | ✗ | |
| C7 | Bundles | n/a | none exist in `collections.json` / `products.json` |
| C8 | Next step | ✗ | ends on claims + footer |
| C9 | Recently viewed | ✗ | |

## Issues

| ID | Sev | Problem (evidence) | Fix |
|---|---|---|---|
| C-1 | Critical | 28.1 MB per phone visit: two autoplay HLS clips at 1080p, one of them hidden (0 × 0) (LH `total-byte-weight`, hand) | Phones get a still image (or a 480p clip, `preload="none"`, play on tap); never autoplay a hidden video |
| C-2 | High | Title "Products \| Silwer", no meta description, og:title "Products" (`pages.json`, LH) | "Men's Walking Shoes for Feet After 40 \| Silwer Active & Ease" + a specific meta and OG image |
| C-3 | High (★1) | First screen: a text-less video, H1, tabs and filters; the first price at 1,151 px (hand) | One line under the H1 naming the category and audience with the count ("Men's walking shoes for feet after 40 · 5 styles"); drop or shrink the video on phones; card 1 name and price inside 844 px |
| C-4 | High | Price filter "₹0 – ₹5,499" / "₹2,750 – ₹5,499" while prices are ₹4,299 and ₹5,499 (src, live-dom) | Range from real variant prices, or replace the slider with two chips "₹4,299 · Ease" / "₹5,499 · Active" |
| C-5 | Medium | No delivery, returns or COD line | Trust strip under the filters (verbatim policy facts) |
| C-6 | Medium | Active vs Ease never explained here | Two-line chooser above the grid ("Lace-up, set once · walking and easy jogs" / "Open-top, hook-and-loop strap · slips on") from the product pages; a differentiator line on each card |
| C-7 | Medium | No quick add | Quick add opening a size sheet |
| C-8 | Medium | Page ends on claims and the footer | Closing block: Active / Ease next step, with proof |
| C-9 | Medium | "Leading podiatrists… clinically backed" claim; no podiatrist is named on the site; FAQ disclaims medical claims (src) | Client confirms; otherwise name the three experts verbatim |
| C-10 | Medium | Tester quotes unlabelled under "Real walks · Real words" (src) | Same fix as H-10 |
| C-11 | Low | `/collections/all` and `/collections/all-shoes` duplicate each other; BreadcrumbList only | One canonical shop URL; `ItemList` of the 5 products |
| C-12 | Low | Tabs 31 px, FILTERS 33 px, sort select unlabeled (probe, LH `select-name`) | 44–48 px controls, labels |
