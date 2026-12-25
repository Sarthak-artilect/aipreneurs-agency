# Home page audit

`https://silwer.in/` · audited 2026-11-21 · phone 390 × 844 first, then 1440.

Evidence keys: **probe** = `audit/cro-probe/home-live.json` · **hand** = `audit/cro-probe/manual-checks-live.json` · **LH** = `audit/lighthouse/live-home-mobile.json` · **shots** = `audit/before/home-*.png`, `audit/cro-probe/home-live-first-screen-390.jpg` · **src** = `source/content/home.md`.
This file also holds the **sitewide issues (`S-n`)** that apply to every page.

## At a glance

| | Score | Note |
|---|---|---|
| **CRO (live)** | **10.5 / 20** | ★ failed: 2, 5, 9, 19 |
| Lighthouse mobile / desktop | 35 / 93 | FCP 6.3 s, LCP 31.8 s, TBT 920 ms, CLS 0, 6.7 MB, 371 requests |
| Length on a phone | 12,236 px = 14.5 screens | probe |
| Prices on the page | **0** | probe `price: null`; no product cards |

## The phone page, measured (probe + hand)

```
    0  announcement "Use code FIRST500…" (11 px)
  171  H1 "For the Seasoned."  (+6 rotating words: Mentors, Parents, Guardians, Anchors, Gen X, Boomers)
  632  [SHOP MEN] (solid)  [SHOP WOMEN] (outline; range not on sale; "Coming Soon" label at opacity 0)
 ~735  floating "Get in the groove." pill + music disc (fixed, animated)
  745  feature ticker (loops; keeps running with reduced motion)
  791  tile Active → SHOP   1051 tile Ease → SHOP
 1311  tile Everyday → SHOP (0 products; "Launching Soon" at opacity 0)
 1571  tile Arrive → SHOP   (0 products; "Launching Soon" at opacity 0)
 1831 ───────── about 5,500 px (6.5 screens) without a shop button ─────────
 2730  KNOW MORE (Body Science)
~3500  The Silwer Lining: 7 features
~6900  comparison table → 7334 [SHOP THE COLLECTION]
 7723  3 expert quotes → ~8800 11 named quotes (≥ 6 are prototype testers)
 9583  Instagram → 10207 journal → 11243 [SHOP THE COLLECTION] → 11587 email → footer
```

## Purpose

Tell a 40+ visitor (or the child buying for a parent) in one screen that this is a men's shoe built for feet that have changed, prove it, and send him to the right pair (Active for walking and jogging at ₹5,499, Ease open-top at ₹4,299) with the price and the promise of free delivery and easy returns.

## Content and voice

| What | Verdict | Evidence |
|---|---|---|
| Hero line | "For the Seasoned." + "Our feet evolve with time. So should our footwear. Silwer is engineered around how the body changes, not how trends do." Category ("footwear") and audience ("Elevating the 40+ lifestyle") in live text ✓ | src, first screen |
| Story | The best part of the site: four body-science numbers, seven features, a comparison, three long expert interviews, 11 named quotes, journal | src |
| Statistics | 4 mm, 1.5–3 %, 50 %, 20 % shown without sources on home (sources only on Body Science); "20 % shorter stride after 60" here vs "after 50" on Body Science | `pages__bodyscience.md` |
| Quotes | Heading "Real walks · Real words" over 11 quotes; at least 6 are from prototype testers ("on the test pairs", "handed me an early pair", "different versions"), shown with no label, mixed with buyers | src |
| Missing | Prices, delivery, returns, COD, sizing, founders: none appear on the home page | src |
| Audience age | "40+" here, "after 45" on product and collection, "after 50" on Body Science | `pages.json`, `collections__all.md` |

## Visual design

| Works | Costs |
|---|---|
| Bright cream, ink and lime; big display type; real 40+ men in warm daylight (4 hero photos, each with a descriptive alt) | Motion at rest everywhere: 4-slide hero crossfade, 6 rotating H1 words, infinite ticker, animated music button (owner rule "calm until touched") |
| Series tiles on saturated grounds (sage Active, orange Ease) are memorable and on-brand | Small type: 99 of 150 visible text nodes under 14 px (12 px × 69); stat labels in lime `#c5d42e` at 10 px fail contrast |
| Clean 1440 layout: hero, four tiles in one row, centred stats (`home-desktop.png`) | The first phone screen has three dark buttons competing: SHOP MEN, the "Get in the groove." pill and the music disc |

## UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| First CTA | SHOP MEN at 632 px ✓ (solid, 45 px tall); goes to `/collections/all` | probe |
| Second CTA | SHOP WOMEN: `aria-disabled="true"`, `data-coming-soon`, `href="/pages/bodyscience"`; the "Coming Soon" text is at opacity 0 | hand |
| Shop by type | 4 tiles; **2 of 4 (Everyday, Arrive) have 0 products** and look identical to the live ones | hand, `collections.json` |
| Product rail | None. A visitor never sees a price on home | probe |
| Sticky CTA | None; the longest gap without a shop button is about 5,500 px | probe, hand |
| Proof near the ask | None in the first two screens: no rating, no review count, no expert line | probe positions |
| Trust | No delivery, returns or COD line anywhere on home; the bar carries only FIRST500 (terms not stated) | src |
| Pop-ups | None within 8 s ✓ | probe |
| Capture | "Join the walk." email: placeholder only, 16 × 16 submit, no consent line | probe `smallTargets`, live-dom |
| Sideways scroll | None for a touch visitor: `documentElement.scrollWidth` 390, `scrollX` stays 0. The body is 637 px wide inside (expert carousel's next card at x 372–637), clipped by `overflow-x: hidden` on html and body. The 637 px before shot is a capture artefact (`body.scrollWidth`) | hand `horizontalOverflow` |

## Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | "Silwer Shoes \| Footwear for Men 40+ – Silwer Ease & Active" | ✅ |
| Meta description | "Silwer shoes: Body-Science led footwear for how feet change after 40 – wide toe box, firm heel, adaptive midsole and quick entry. Shop Silwer Ease & Active." | ✅ |
| Canonical / OG | self / `Finalimageseo.png` | ✅ |
| H1 | one, but its text is "For the Seasoned.MentorsParentsGuardiansAnchorsGen XBoomers" for crawlers and screen readers | ◐ |
| Headings | 13 H2s incl. modal headings ("The wait is almost over.", "Our women's collection is dropping soon!", "Your Cart (0)") and expert names; `heading-order` fails | ◐ LH |
| Alt text | Hero and product images well described; `image-alt` passes (decorative icons empty) | ✅ |
| Structured data | Organization + WebSite | ✅ (no ItemList of products: there are none on the page) |
| Internal links | Active, Ease, all collections, Body Science, Our Story, 4 journal posts | ✅ |

## Performance (LH mobile)

| Metric | Value | Note |
|---|---|---|
| Performance | 35 (desktop 93) | |
| FCP / LCP | 6.3 s / **31.8 s** | LCP = hero slide `hero_1_jpg.jpg`; phases: TTFB 606 ms, load delay 2,910 ms, load **348 ms**, **render delay 27,955 ms**: the photo arrives fast and is held back by the slideshow script and 10.9 s of main-thread work |
| TBT / TTI | 920 ms / 34.3 s | bootup 3.6 s |
| Weight | 6.7 MB, 371 requests | **`Silwer_On_My_Feet.mp3` 1,971 KiB is the largest file** (`preload="auto"`, 2,017,480 bytes, fetched on every visit) |
| Third parties | GTM 995 KiB / 485 ms blocking; Facebook 98 ms; Clarity 84 ms; PostHog 71 ms; GoKwik, Judge.me, Google Fonts | `third-party-summary` |
| Savings | 796 KiB unused JS; 792 KiB off-screen images; 470 ms render-blocking | LH opportunities |
| Accessibility | 86: 33 contrast fails, unnamed menu and audio buttons, unnamed account link | LH |

## Conversion baseline: 10.5 / 20

| # | Item | Score | Evidence |
|---|---|---|---|
| 1 ★ | 5-second test | 1 | "40+", "footwear" and SHOP MEN in the first screen |
| 2 ★ | One primary action | 0.5 | SHOP MEN competes with the solid "Get in the groove." pill and music disc |
| 3 | CTA first screen + sticky | 0.5 | First CTA 632 px ✓; no sticky; 5,500 px gap |
| 4 | CTA states the outcome | 0.5 | "SHOP MEN", "SHOP →"; no count or price |
| 5 ★ | Proof within one scroll of every ask | 0.5 | Experts sit by the mid-page ask; nothing near the hero ask |
| 6 | Objections where they arise | 0.5 | "Why different" answered in depth; delivery, returns, size absent |
| 7 | Price before the ask | 0 | No price on the page |
| 8 | Risk reversal near the action | 0 | No returns or delivery line |
| 9 ★ | Forms minimal and honest | 0.5 | One field ✓; no label, no consent, 16 px submit |
| 10 | Contact paths real | 1 | Header WhatsApp on every page |
| 11 ★ | Nothing invented | 1 | No fake ratings, timers or badges; tester quotes are real but unlabelled (H-10) |
| 12 | Navigation short | 0.5 | 4 items + account + bag; no visible search |
| 13 | Cards sell | 0 | No product cards |
| 14 | Product essentials | 1 | Not a product page |
| 15 | Speed | 0 | 35, LCP 31.8 s |
| 16 | Thumb zone | 0.5 | 11 targets < 44 px; no sticky bar |
| 17 | Findability | 1 | Series tiles; 5-product catalogue |
| 18 | No dead ends | 0.5 | Ends on SHOP THE COLLECTION ✓; Shop Women, Everyday, Arrive unmarked before the tap |
| 19 ★ | Bag flow (from the page) | 0.5 | Drawer present (subtotal, Checkout); no add on the page; no policy line |
| 20 | Funnel accessibility | 0.5 | a11y 86; ticker ignores reduced motion; H1 polluted |

## Must-have elements (home)

| ID | Element | Live | Note |
|---|---|---|---|
| H1 | Hero | ◐ | category + audience + primary ✓; secondary leads nowhere; no proof; no price or count |
| H2 | Trust strip | ✗ | ticker of features only |
| H3 | Shop by category | ◐ | 4 tiles, 2 empty; no counts or prices |
| H4 | Product rail | ✗ | |
| H5 | What makes it different | ✅ | stats, 7 features, comparison table |
| H6 | Proof block | ◐ | experts + named quotes; no ratings; testers unlabelled |
| H7 | Offers | ◐ | FIRST500 in the bar only, terms unknown; no bundles exist |
| H8 | Founder or story | ✗ | founders only on Our Story, no photos verified |
| H9 | FAQ | ✗ | FAQ page exists (10 questions) |
| H10 | Capture | ◐ | email field, no label or consent |
| H11 | Closing CTA | ◐ | "Every mile deserves better feet." + SHOP THE COLLECTION; no proof beside it |

## Issues: home

| ID | Sev | Problem (evidence) | Fix |
|---|---|---|---|
| H-1 | High | 2 MB mp3 with `preload="auto"` on every visit; the largest file on the page (LH `total-byte-weight`, hand) | `preload="none"`; load the track only on tap; or drop the feature |
| H-2 | High | LCP 31.8 s with a 27,955 ms render delay; FCP 6.3 s; 4-slide hero (LH, hand) | Paint one static hero photo from HTML with `fetchpriority="high"`; no slideshow (also an owner rule); defer non-critical JS |
| H-3 | High | SHOP WOMEN is a full-weight hero button for a range not on sale; label "Coming Soon" invisible; `href` to Body Science (hand) | Remove it from the hero; one small "Women's range: get notified" link lower down |
| H-4 | High | Everyday and Arrive tiles say "SHOP →" for 0-product collections; "Launching Soon" at opacity 0 (hand, `collections.json`) | Show only Active and Ease as shop tiles with "from ₹5,499" / "₹4,299"; the two launches as a visibly marked "coming" strip |
| H-5 | High | No price and no product card in 14.5 screens (probe) | Product rail of all 5 with price, rating + count, quick add; "Shop all 5 →" |
| H-6 | High (★5) | No proof near the hero ask (positions) | One proof line under the CTAs from source only, e.g. "After 18 months and 8 versions" (`pages__our-story.md`) with "lived in by people in their 50s and 60s" (`collections__all.md`) or a verbatim expert line; never a store-wide rating |
| H-7 | Medium | No sticky shop bar; about 5,500 px without a shop button (hand) | Slim sticky "Shop Active ₹5,499 · Ease ₹4,299" after the hero |
| H-8 | Medium (★2) | "Get in the groove." pill + music disc in the first screen, animated (shots) | Move to the footer as an icon, or remove |
| H-9 | Medium | No delivery, returns or COD line on home | Trust strip under the hero: free delivery 5–7 working days · 10-day return or exchange, free pickup · COD +₹199 · 90-day warranty |
| H-10 | Medium | ≥ 6 of 11 quotes are prototype testers under "Real walks · Real words", unlabelled (src) | Label "Tester, v3" vs "Customer"; keep verbatim |
| H-11 | Medium | Motion at rest: hero slides, rotating H1 words, infinite ticker (runs under reduced motion), animated music button (hand) | Static H1 (rotating words `aria-hidden` or gone); stop loops; respect reduced motion |
| H-12 | Medium | Stats without sources on home; stride figure conflicts with Body Science | A source line under each stat as on Body Science; one wording, client to confirm |
| H-13 | Low | Expert carousel overhangs the body to 637 px; body scrollable by 247 px programmatically (hand) | Clip on the carousel track, not on body |
| H-14 | Low | Instagram reels hotlinked from `scontent.cdninstagram.com` (signed URLs expire) (live-dom) | Host clips on Shopify Files with posters, or link out |

## Sitewide issues (every page)

| ID | Sev | Problem (evidence) | Fix |
|---|---|---|---|
| S-1 | High | Search overlay is built (`#sso-input`, "Search for shoes, styles, foot care…") but no button opens it at 390 or 1440 (hand `searchEntry`) | Search icon in the header, 44 px |
| S-2 | High | Text too small for a 40+ reader: 47–66 % of visible text nodes under 14 px; 9 px trust row; 11 px CTA labels; 17–33 contrast failures per page (hand `smallTextShare`, LH `color-contrast`) | 14 px floor, 16–18 px body on phones, labels ≥ 12 px only for eyebrows, contrast ≥ 4.5 : 1; lime as a surface, never as small text on cream |
| S-3 | Medium | Tap targets: header icons 32 × 32, menu 40 × 40, email submit 16 × 16, carousel arrows 30–34 px (probe `smallTargets`) | ≥ 44 px, 48 px for this audience (owner rule) |
| S-4 | Medium | Unnamed controls: menu button, account link, audio buttons, lightbox close; sort `<select>` has no label (LH `button-name`, `link-name`, `select-name`) | `aria-label`s |
| S-5 | High | Google tags loaded twice (direct and via GTM: `G-3W3YNW7LB2`, `AW-18373991801`, `GT-P3NNGFKB`); 9–10 GTM requests per page; GTM blocks 485 / 554 / 1,186 ms on home / collection / product; plus Facebook, Clarity, PostHog (LH `third-party-summary`, `total-byte-weight`) | One GTM container; remove the hard-coded gtag copies; load Clarity and PostHog after interaction |
| S-6 | Medium | Announcement bar: one static 11 px line with a code and no terms; the brand's strongest promises are missing | Rotate: free delivery 5–7 working days · 10-day returns, free pickup · FIRST500 `[terms: needs client input]` |
| S-7 | Medium | Footer: Everyday and Arrive listed as shop links (0 products) without a mark; no payment marks; no email or phone; COD footnote only on product pages | Mark "coming soon"; add contact lines and the payment methods the brand states |
| S-8 | Medium | Ease product pages show "MRP ₹0 · 0% off" (`products__silwer-ease-castle-grey.md`, `products__silwer-ease-kohl-black.md`) | Hide MRP when there is no compare-at price |
| S-9 | Medium | Castle Grey reviews contain repeats: "Goyalmayank" twice and "mayank goyal" with the same text; two near-identical "ordered it for my father. He is 68" reviews; the card shows 4.7 · 11 (`products__silwer-ease-castle-grey.md`) | Client cleans the reviews app; quote each once |
| S-10 | Low | Email capture: placeholder as label, no consent or unsubscribe line, no visible success state | Label, 48 px button, one honest consent line `[wording: client]`, success toast |
| S-11 | Low | WhatsApp link has no prefilled message (`wa.me/918130346990`) | `?text=Hi Silwer, I have a question about sizing` |
| S-12 | Low | 5 console errors on every page: "serviceworker must be a dictionary in your web app manifest" (LH `errors-in-console`, best practices 75) | Fix the manifest |
| S-13 | Low | Modal and cart headings are H2s on every page, before the page's own sections (LH `heading-order`) | Use `<p>` or `aria-labelledby` for modal titles |
