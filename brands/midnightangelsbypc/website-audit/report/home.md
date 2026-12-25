# Home: live-site audit

`https://midnightangelsbypc.com/` · audited 2026-11-15 · evidence: `audit/before/home-mobile.png` (390 × 9,799), `audit/before/home-desktop.png` (1440 × 15,403), `audit/cro-probe/home-live.json`, `audit/lighthouse/live-home-*.json`, `source/content/home.md`, `source/pages.json`, `source/navigation.json`.

## At a glance

| | Result |
|---|---|
| **CRO score** | **8.5 / 20** (★ items below 1: 1, 2, 5, 9, 11, 19) |
| Headline on a phone | `<h1>` at **55 px has no text** (it is the logo); the hero words "NEW LAUNCH OUT NOW" are baked into the image |
| Price on a phone | first price "Rs.1,800" at **712 px** (inside the 844 px screen) |
| Buy button on a phone | **none**; the first button of any kind is "VIEW ALL" at **1,536 px** (1.8 screens down) |
| Page length | **11.6 phone screens** (9,759 px), 17.1 desktop screens |
| Sticky CTA · pop-up in 8 s | none · none |
| Lighthouse mobile | Perf **31**, LCP **27.7 s**, TBT **1,300 ms**, CLS 0.001, **7.1 MB** |

## Purpose

The home page has to tell a cold visitor from an Instagram ad, in five seconds on a phone, that this is **fun printed nightwear for women (and matching sets for the family), made in India, founded by two sisters and seen on Shark Tank India**, and send them into the right shelf. Today it is a stack of 14 product rails with no words that do this job.

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Brand voice | Strong raw material, unused on the page. The About page reads warm and cheeky ("crew those uncomfy clothes", "from Sleep💤 to Slay🔥"), but on home it appears only in the footer blurb | `content/pages__about-us.md`, footer text in `content/home.md` |
| Storytelling | None above the footer. Founders, EST. 2017, "Started with only 1500/- rupees" and Shark Tank live on `/pages/about-us` only | `content/pages__about-us.md` |
| Section names | Rails are named like admin labels: "ALL NEW - TSHIRT PJs BY PC", "EXCLUSIVE NIGHTSUITS", "ALL NEW! KIDS PJs", "Kids Tshirt PJs - ALL NEW" (two kids rails) | `pages.json` headings |
| Card copy | 19 cards repeat "FOR BACHELORETTE / PYJAMA PARTY ORDERS - WHATSAPP ON +919871584456" or "For Return Bulk Gifting - WhatsApp on +91 9871584456" under the price | `content/home.md` |
| Seasonal clutter | Christmas PJs, "MIDNIGHT MAGIC SALE", "Airport Looks", Satin, Velvet, Sweatshirts, Bomber all compete at the same weight | `content/home.md` |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Hero | Five-slide carousel; slide 1 is a photo with "NEW LAUNCH / OUT NOW" set inside the image, cropped to "NEW LAUN… / OUT NOW" at 390 px | `home-mobile.png` top 330 px |
| Hierarchy | Every section has the same weight: heading, carousel, "VIEW ALL". Nothing leads | `home-desktop.png` |
| Empty blocks | Two large grey placeholder grids render blank: under "Hot Sellers" and under "As Seen On Shark Tank" (the brand's strongest proof shows as empty boxes) | `home-mobile.png` ≈ y 3,000 and ≈ y 4,900; `home-desktop.png` ≈ y 4,500 and ≈ y 8,800 |
| Photography | Bright, colourful lifestyle scenes for the newer lines; this is the asset to keep | `source/contact-sheet.jpg`, rails in `home-desktop.png` |
| Type and colour | Black bar, pink highlights under headings, pink carousel arrows. Playful, fits the brand, but executed as a default Dawn theme | `home-mobile.png` |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| Navigation | **56 header links**; desktop needs two rows; "Christmas PJs" appears 4 times, "Tshirt PJs by PC" 3 times, and "SHOP ALL" points to `/collections/tshirt-pjs-by-pc` | `source/navigation.json`, `home-desktop.png` header |
| First action | No button in the first screen. First CTA "VIEW ALL" at 1,536 px; then "VIEW ALL" again in most rails | `cro-probe/home-live.json` `anyCta.y = 1536` |
| Shop by category | None on the page. "FOR HER / FOR HIM / FOR KIDS" exist only inside the menu | `navigation.json` |
| Trust signals | Only the rotating announcement bar: "FREE SHIPPING ON PREPAID", "As Seen On SHARK TANK INDIA🦈", "Easy Returns Available" | `content/home.md` |
| Social proof | Review counts on cards come from the review app; **19 different cards on this page show the same "214 reviews"** (velvet, satin, couple, sweatshirt and bomber sets), which reads as a shared pool, not per-product reviews | `content/home.md` |
| Price display | Velvet cards print a compare-at price lower than the selling price: "Regular price Rs.2,300 Regular price Rs.2,000 Sale price Rs.2,300" | `content/home.md` (Teal / Silver / Black / Navy Blue Butterfly Velvet) |
| Capture | "Get Exclusive Offers & Discounts" email form, button "Submit", no consent line, no stated reward (although `FLAT150` exists on the offers page) | `content/home.md`, `content/pages__special-offers-discount-codes.md` |
| Contact | WhatsApp bubble bottom-left on every screen; footer phone +918851202616 and info@midnightangelsbypc.com | `home-mobile.png`, `navigation.json` footer |
| Mobile | No horizontal overflow; one tap target under 44 px ("VIEW ALL" 114 × 41) | `cro-probe/home-live.json` |

## Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | "Midnight Angels by PC – MidNight Angels by PC" (brand twice, with a line break; no category word) | Generic |
| Meta description | "Sleep to Slay with your favourite Lounge & Travel wear brand. Let your outfit do the talking for you!" | Says nothing about nightwear, pyjamas, women or India |
| H1 | none in `pages.json`; probe finds an empty `<h1>` (logo) at 55 px | Fail |
| Heading order | First H2s are cart-drawer labels: "Your cart is empty", "Your cart", "Subtotal" | Noise before content |
| OG image | `cdn/shop/files/Logo.png` padded to 1200 × 628 | Logo only, no product |
| Canonical | `https://midnightangelsbypc.com/` | OK |
| Structured data | Organization, WebSite | OK; no ItemList |
| Alt text | 12 of 89 images without alt (`pages.json`); Lighthouse `image-alt` fails | Fix |
| Contrast | Lighthouse `color-contrast` fails | Fix |

## Performance (Lighthouse mobile, `live-home-mobile.json`)

| Metric | Value | Note |
|---|---|---|
| Performance | 31 (desktop 72) | |
| FCP · LCP | 6.4 s · **27.7 s** | LCP element is hero slide 1, and it is **lazy-loaded** (`lcp-lazy-loaded` fails) |
| TBT · TTI | 1,300 ms · 34.7 s | `bootup-time` 5.4 s, `mainthread-work-breakdown` 11.6 s |
| Weight · DOM | 7,111 KiB · 5,580 elements | `total-byte-weight`, `dom-size` |
| Third parties | block the main thread for **1,510 ms** | Google Tag Manager 1,357 KB / 698 ms, Sentry 325 ms, Facebook 183 ms, Razorpay 926 KB, GoKwik 390 KB (checkout SDKs loaded on home) |
| Waste | unused JS 1,055 KiB; render-blocking Google Fonts call with 9 weights (600 ms) | `unused-javascript`, `render-blocking-resources` |
| Console | `errors-in-console` fails (ERR_NAME_NOT_RESOLVED); probe logs "Failed to fetch" ×5 | |

## Conversion baseline (20-point checklist)

| # | Item | Score | Evidence |
|---|---|---|---|
| 1★ | 5-second test | 0.5 | Empty H1; hero words inside an image; "Christmas PJs" heading and prices do appear in screen 1 (`home-mobile.png`), but no audience and no next step |
| 2★ | One primary action | 0 | No primary action at all; many equal "VIEW ALL" buttons, carousel arrows, WhatsApp bubble |
| 3 | CTA in first screen, then sticky | 0 | First CTA at 1,536 px; `sticky: null` (probe) |
| 4 | CTA wording | 0 | "VIEW ALL", "Submit" |
| 5★ | Proof within one scroll of every ask | 0.5 | Shark Tank only in the rotating bar; the Shark Tank block renders empty; "214 reviews" repeated |
| 6 | Objections answered | 0.5 | Shipping/returns only in the rotating bar; no size or fabric story |
| 7 | Price before the ask | 1 | Prices on every card (first at 712 px) |
| 8 | Risk reversal near the action | 0.5 | "Easy Returns Available" rotates in the bar; nothing near cards |
| 9★ | Forms minimal and honest | 0.5 | One email field, but "Submit", no consent line, reward not stated |
| 10 | Contact paths real | 0.5 | WhatsApp bubble and footer contacts exist, but the site uses 4 phone numbers and several emails (see SUMMARY S-4) |
| 11★ | Nothing invented | 0.5 | Same "214 reviews" on 19 unrelated cards; compare-at lower than price on velvet cards |
| 12 | Navigation short | 0 | 56 links, two desktop rows |
| 13 | Cards sell | 0.5 | Image, name, price, count; no quick add, no variant line |
| 14 | Product essentials (n/a on home) | 1 | Awarded on non-product pages |
| 15 | Speed | 0 | Perf 31, LCP 27.7 s |
| 16 | Thumb zone | 0.5 | One target under 44 px; no sticky bar |
| 17 | Findability | 0.5 | Search in header; no shop-by-type entry on the page |
| 18 | No dead ends | 0.5 | Two blank blocks; page ends on email form |
| 19★ | Bag flow and measurement | 0.5 | Cart drawer with subtotal and policy line exists in the markup; no `data-track` on any CTA (probe `tracked.count = 0`); GTM, Meta and Clarity load |
| 20 | Funnel accessibility | 0.5 | Skip link present; `color-contrast` and `image-alt` fail |
| | **Total** | **8.5 / 20** | |

### Must-have elements (`library/conversion/PAGE-ESSENTIALS.md`)

| ID | Element | Live |
|---|---|---|
| H1 | Hero: category in live text, CTA, proof | missing |
| H2 | Trust strip under the hero | missing (rotating bar only) |
| H3 | Shop by category | missing (menu only) |
| H4 | Product rail with quick add | partial (14 rails, no quick add) |
| H5 | What makes it different | missing on home (hand-drawn prints, "entirely handmade", fabrics live on product and About pages) |
| H6 | Proof block | partial (Shark Tank block renders empty; pooled review counts) |
| H7 | Offers that exist | partial (sale badges; codes on a hidden page) |
| H8 | Founder or story | missing (footer one-liner only) |
| H9 | FAQ | missing |
| H10 | Email or WhatsApp capture | partial (no consent, "Submit") |
| H11 | Closing CTA | missing |

## Issues

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| H-1 | Critical | No live-text headline: H1 is the logo; the promise sits inside a cropped image | probe `h1.text = ""` at 55 px; `home-mobile.png` | Live-text H1 naming the category and audience (e.g. printed PJs for women, matching sets for the family), one proof line (Shark Tank India, EST. 2017) and one CTA with a count ("Shop women's PJs · 77") |
| H-2 | High | No button until 1,536 px, then only "VIEW ALL"; no sticky bar | probe `anyCta.y = 1536`, `sticky: null` | Primary CTA in the hero; slim sticky "Shop" bar after the hero |
| H-3 | High | The "Hot Sellers" and "As Seen On Shark Tank" blocks render as empty grey boxes | `home-mobile.png`, `home-desktop.png` | Remove, or replace with a real Shark Tank India proof block (Season 2, the founders' story, verbatim) |
| H-4 | High | 14 rails, 11.6 phone screens, two duplicate kids rails, seasonal and sale lines at equal weight | probe `screens: 11.6`; `pages.json` headings | Cut to: hero, trust strip, shop-by-category (For her 77 · Tshirt PJs · Matching family · Kids · Men), one new-in rail, proof, founders, FAQ, capture |
| H-5 | High | No trust strip; shipping and returns only rotate in the bar | `content/home.md` | Trust strip under the hero with the verbatim store promises (after the client confirms the COD rule, see S-3) |
| H-6 | Medium | Founders, Shark Tank, "Started with only 1500/- rupees", 100K+ customers (brand's claim) missing from home | `content/pages__about-us.md` | Founders block near an ask with their names and a verbatim line |
| H-7 | Medium | Email capture without reward or consent | `content/home.md` | One field, the real first-order code if the client wants it shown (`FLAT150`), a consent line, success toast |
| H-8 | Medium | WhatsApp bulk-order line repeated under 19 card prices | `content/home.md` | One "Bachelorette / bulk orders" band with the WhatsApp link |
| H-9 | Medium | Pooled "214 reviews" on 19 cards; compare-at lower than price on velvet cards | `content/home.md` | Show per-product counts only; fix compare-at data in Shopify admin; the preview must not reuse 214 |
| H-10 | Medium | SEO: brand-twice title, generic meta, no H1, logo OG image | `pages.json` | Title "Printed Nightwear & Pyjama Sets for Women · MidNight Angels by PC"; specific meta; product OG image |
| H-11 | Medium | LCP 27.7 s; hero image lazy-loaded; 1.5 s of third-party blocking | Lighthouse `lcp-lazy-loaded`, `third-party-summary` | Eager + `fetchpriority=high` on slide 1, one hero image not five, defer GTM tags, load Razorpay/GoKwik only at checkout |
| H-12 | Low | Cart-drawer headings are the first H2s | `pages.json` headings | Render drawer labels as non-heading text |
| H-13 | Low | Contrast and alt text failures | Lighthouse `color-contrast`, `image-alt`; 12 images without alt | Fix pink-on-white text, add alt from product titles |
