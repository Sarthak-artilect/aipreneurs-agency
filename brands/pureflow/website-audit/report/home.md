# PureFlow: home page audit (`/`)

Audited 2026-11-15 · live site, read-only · judged at 390 × 844 first, then 1440.

**Evidence keys:** `B/` = `audit/before/` · `L/` = `audit/lighthouse/` · `P/` = `audit/cro-probe/` · `S/` = `source/`. **M** = measured (probe or Lighthouse) · **I** = inferred from a screenshot.
**Lighthouse:** single runs; every run warned "page loaded too slowly to finish". Read scores as ± 5.
**IDs:** issues carry a hyphen (`H-1`); must-have elements do not (`H1`).

## At a glance

| | Value | Evidence |
|---|---|---|
| CRO score | **10.5 / 20** | table below |
| ★ items below 1 | 1, 2, 5, 9, 11 (each 0.5) | table below |
| Headline in the first phone screen | The `<h1>` is the logo; it has no text | M · `P/home-live.json` → `phone.h1.text` = "" |
| First button on a phone | "Shop Now" starts at 814 px of 844; 30 of its 49 px show | M · `phone.anyCta.y` = 814, `.h` = 49 |
| First price on a phone | 1,258 px = 1.5 screens down | M · `phone.price.y` |
| Sticky buy bar | none | M · `phone.sticky` = null |
| Pop-up within 8 s | none | M · `phone.overlay` = null |
| Page length on a phone | 8,024 px = 9.5 screens | M · `phone.pageHeight`, `phone.screens` |
| Desktop first screen | No headline, no product, no button: a photo of five Shark Tank judges | M · `desktop.inFirstScreen.anyCta` = false, first CTA at 1,769 px · I · `B/home-desktop.png` |
| Mobile Lighthouse | Perf 43 · LCP 14.6 s · TBT 500 ms · CLS 0 | M · `L/live-home-mobile.json` |

## Purpose

| The page's job | What the visitor must do |
|---|---|
| Tell a cold visitor (Instagram ad, Shark Tank episode) what PureFlow sells and who it is for | Understand "nasal strips and mouth tape for breathing and sleep" in 5 seconds |
| Route three kinds of shopper: breathing (strips, tape), sleep (pillows, mask), kids (Junior) | Tap into the right product in one move |
| Carry enough proof to earn the tap | Believe it works and is safe |

## Content and voice

| Works | Evidence |
|---|---|
| A real hook: "As Seen on Shark Tank India", Season 5 | `S/content/home.md` |
| Symptom finder: "Find Relief for What's Holding You Back", 9 cards that deep-link to a product | `S/content/home.md`; `B/home-mobile.png` y ≈ 1,600–2,200 |
| Named experts with short quotes (3 doctors, 1 wellness expert) | `S/content/home.md` |
| Plain product range line: "From Nasal strips and Mouth tape to Sleep and Recovery essentials" (slide 2) | `S/content/home.md` |

| Does not work | Evidence |
|---|---|
| The headline says where the brand was seen, not what it sells. "nose strips" appears only in line 3 of the body copy | `B/home-mobile.png` y ≈ 560–810 |
| Unverified superlatives: "trusted by millions", "India's Only Sleep & Recovery Brand" (the meta description says "India's first premium…") | `S/content/home.md`; `S/pages.json` |
| Medical conditions sold with a "Fix Now" button: Sleep Apnea, Nasal Polyps, Allergies, "Bad Jawline and Facial Structure" | `S/content/home.md` |
| Typos inside doctor quotes: "too make", "continous" | `S/content/home.md` |
| Off-brief banner: "TIME TO CRUSH IT! … sleep better than your opponent" with "Breathe Now" | `B/home-mobile.png` y ≈ 4,350–4,450 |
| No founder, no story, no "why we made this" | `S/missing.md` |

## Visual design

| Aspect | Finding | Evidence |
|---|---|---|
| Hierarchy | The first screen is three stacked bars (sale code, header, Shark Tank ticker) and a group photo. The product is not shown | `B/home-mobile.png` y 0–500 |
| Hero image | All hero words ("AS SEEN ON SHARK TANK INDIA", "Use Code : Shark5") are baked into the picture; the image alt is empty | M · `L/live-home-mobile.json` → `largest-contentful-paint-element` (`12.png`, `alt=""`) |
| Colour | Black and cyan with bright cyan packshots: recognisable and worth keeping. Long black stretches (rail, doctors, 3.4 screens of reviews) make the page heavy | `B/home-mobile.png` |
| Type | Three text families download (Questrial, Archivo ×3 weights, Montserrat); two more are named in CSS. Headings switch style between sections | M · `L/live-home-mobile.json` network requests; `S/current-tokens.json` |
| Imagery | Mixed sources: studio packshots, AI-generated symptom photos (file names `ChatGPT_Image_Jul_23_2026…`), a stock street photo, doctor portraits | M · `L/live-home-mobile.json` → `image-redundant-alt` snippets; `B/home-desktop.png` |
| Rail cards | Outlined cards on black; clean, but every card looks the same and carries no reason to pick it | `B/home-mobile.png` y ≈ 1,000–1,450 |
| Desktop | The menu sits behind a hamburger even at 1440; the hero image runs from about 230 px to 1,260 px on a 900 px screen | I · `B/home-desktop.png` |
| Tier fit | Reads as a discount store on a free theme, not as "premium sleep and recovery" | whole page |

## UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| Navigation | 5 links: Home, Nasal Strips, Mouth Tape, Contact Us, Is This Safe? No shop link. "Nasal Strips" opens the classic strip, not the Pro. 6 of 9 products are not in the menu | `S/navigation.json` |
| First CTA | "Shop Now" is cut by the fold on a phone; on desktop the slide text and button do not render at all | M · probe (above) |
| Competing widget | A black "Earn ₹100" referral tab floats over the hero copy, 26 px above the button | M · `phone.smallTargets` (y 788) · I · `B/home-mobile.png` |
| Hero slideshow | Two auto-rotating slides; slide 2 holds the only line that names the range | `S/content/home.md` |
| Trust | No shipping, delivery time, returns or payment line anywhere on the page. The announcement bar is a discount code | `B/home-mobile.png`; `S/content/home.md` |
| Social proof | Review wall is about 2,900 px (3.4 screens) of pillow reviews dated Sep–Oct 2026; nothing on the Pro strips (5012 reviews on its own page). No rating on any card | I · `B/home-mobile.png` y ≈ 4,500–7,400 |
| Path to cart | Cards say "Choose options" (a second step). No direct add for the hero product | M · `phone.buyCta` = null |
| Urgency | Only "Shark Sale - Use code SHARK5". No countdown or stock pressure: good | `B/home-mobile.png` |
| End of page | Reviews → "Available in" flags → newsletter → footer. No closing CTA, no FAQ | `B/home-mobile.png` y ≈ 7,300–8,132 |
| Mobile basics | No horizontal overflow, no pop-up in 8 s, main buttons 49 px tall: good | M · `P/home-live.json` |

## Technical SEO

| Item | Finding | Evidence |
|---|---|---|
| Title | "PureFlow \| Nasal Strips, Mouth Tape \| Sleep and Recovery \| Shark Tank" (69 chars): specific, keep | `S/pages.json` |
| Meta description | 260 chars (will truncate). Says "Free shipping across India" while the shipping policy says charges are "calculated and displayed at checkout". Calls the mouth tape "PureRest" | `S/pages.json`; `S/content/policies__shipping-policy.md` |
| H1 | None with text: the logo is the `<h1>` | M · probe; `S/pages.json` (`h1: []`) |
| Headings | Theme default "Featured collection" is an H2; each product name appears twice as H3; cart drawer headings sit first in the outline | `S/pages.json` |
| Canonical | Self, correct | `S/pages.json` |
| OG image | Present; the same generic image is used on 23 of 43 pages | `S/pages.json` |
| Alt text | 10 of 37 images have none; hero alt is empty; symptom cards repeat the visible label | `S/pages.json`; `L/` `image-redundant-alt` (9) |
| Structured data | WebSite, Store, Organization, BreadcrumbList. No FAQ or review markup | `S/pages.json` |
| Internal links | Home links to 8 of the 9 products (not the lotion), `/collections/frontpage`, `/collections/all`, the Holy Combo. It does not link the quiz, the 36-person test, the "Best nasal strips" page or the Deep Sleep Collection | `S/pages.json` (`internal_links`) |
| Lighthouse SEO 92 | The one failure (`robots-txt`, 16 "unknown directive" lines) is Shopify's default `Content-Signal` lines. Not a real problem | `L/live-home-mobile.json` |

## Performance (Lighthouse 12.8.2, ± 5)

| Metric | Mobile | Desktop | Good |
|---|---|---|---|
| Performance | 43 | 60 | ≥ 85 |
| LCP | 14.6 s | 3.8 s | ≤ 2.5 s |
| FCP | 5.0 s | 3.6 s | ≤ 1.8 s |
| TBT | 500 ms | 10 ms | ≤ 200 ms |
| CLS | 0 | 0 | ≤ 0.1 |
| Speed Index | 19.1 s | 10.1 s | ≤ 3.4 s |
| Requests · weight | 557 · 4.9 MB | 449 · 4.4 MB | |

| Cause | Number | Audit ID |
|---|---|---|
| The hero image arrives in 1.7 s, then waits 11.1 s to paint (76 % of LCP is render delay) | 11.1 s | `largest-contentful-paint-element` |
| Country flags from the currency converter app | 159 of 557 requests | `network-requests` (`flagcdn.com`) |
| Google tags (two IDs, three loads) | 523 KB, 437 ms blocking | `third-party-summary` |
| Meta pixel | 269 KB, 250 ms blocking | `third-party-summary` |
| Unused JavaScript | 715 KiB | `unused-javascript` |
| Images larger than their slot | 1,020 KiB across 30 images | `uses-responsive-images` |
| Images without width and height | 19 | `unsized-images` |
| Referral app icon | one 133 KB PNG | `network-requests` (`firebasestorage`) |
| App extensions seen | 7: mega menu, Reelfy, currency converter, Bitespeed, Doran reviews, ReferRush, post-purchase upsell | `network-requests` |
| Third-party cookies · console errors | 12 · 2 (currency converter CORS, `shop.app` frame blocked) | `third-party-cookies`, `errors-in-console` |

## Conversion baseline: 20-point checklist

| # | ★ | Item | Score | Evidence |
|---|---|---|---|---|
| 1 | ★ | 5-second test | 0.5 | H1 has no text (M). "nose strips" only in body copy; no audience; CTA cut at 814 px (M) |
| 2 | ★ | One primary action | 0.5 | One solid button, half off-screen, with a solid "Earn ₹100" tab beside it (M, I) |
| 3 | | CTA first screen, then sticky | 0.5 | CTA not fully in the first screen; no sticky bar (M); buttons do repeat down the page |
| 4 | | CTA wording | 0.5 | "Shop Now", "Choose options", "Fix Now", "Breathe Now": no price, no count |
| 5 | ★ | Proof near every ask | 0.5 | Shark Tank beside the hero ask; the product rail has no rating; the review wall is pillows only |
| 6 | | Objections answered | 0.5 | Symptom finder helps choice; nothing on safety, delivery or returns |
| 7 | | Price before the ask | 0.5 | Cards show price above the button; hero CTA has none; first price at 1,258 px (M) |
| 8 | | Risk reversal | 0 | None near any button |
| 9 | ★ | Forms minimal and honest | 0.5 | One email field with a plain reason; no consent line; success state not tested (no live form actions) |
| 10 | | Contact paths | 0.5 | "Contact Us" in the menu and a footer link; no WhatsApp, email or phone on the page |
| 11 | ★ | Nothing invented | 0.5 | Not proven invented, but unverifiable: "trusted by millions", "India's Only…", press logos without links, "Fix Now" on medical conditions |
| 12 | | Navigation short | 0.5 | 5 links, search, bag; no shop link; account icon missing on phones |
| 13 | | Cards sell | 0.5 | Image, name, price, button; no rating, variant line or differentiator |
| 14 | | Product essentials | 1 | Awarded (not a product page) |
| 15 | | Speed | 0 | Mobile 43, LCP 14.6 s (M) |
| 16 | | Thumb zone | 0.5 | 4 targets under 44 px: referral close 20 × 20, slide dots 25 × 25, "Earn ₹100" 76 × 36 (M); no sticky bar |
| 17 | | Findability | 1 | Search, symptom finder, "View all"; 9 products need no filters |
| 18 | | No dead ends | 0.5 | Ends on a newsletter form, not on the primary action |
| 19 | ★ | Bag flow and measurement | 1 | Cart drawer markup and Google, Meta and Clarity tags are present. Judged from the page; the cart was not used |
| 20 | | Funnel accessibility | 0.5 | A11y 93; hero text has no alt; logo-only H1; `target-size`, `color-contrast` (4.27 : 1), `label-content-name-mismatch` fail |
| | | **Total** | **10.5** | |

### Must-have elements (`PAGE-ESSENTIALS.md`)

| ID | Element | Status | Note |
|---|---|---|---|
| H1 | Hero | ◐ partial | Shark Tank photo; category only in body copy; CTA cut by the fold; nothing on desktop |
| H2 | Trust strip under the hero | ✗ missing | |
| H3 | Which one is mine | ✅ have | Symptom finder, 9 cards. Medical labels and "Fix Now" need rework |
| H4 | Product rail | ◐ partial | 6 cards, price, "Choose options"; no rating; heading "Featured collection" |
| H5 | What makes it different | ✗ missing | Lives only on the product page |
| H6 | Proof block | ◐ partial | Doctors, press logos, review wall (pillows only); no aggregate rating |
| H7 | Offers that exist | ◐ partial | Code SHARK5 and the Junior launch; no subscription, combo or bundle |
| H8 | Founder or story | ✗ missing | |
| H9 | FAQ | ✗ missing | The FAQ page exists; none on home |
| H10 | Email capture | ◐ partial | One field; no consent line |
| H11 | Closing CTA | ✗ missing | |

Shell elements (S1–S10) are scored once in `SUMMARY.md` and `design/CRO-SPEC.md`.

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| H-1 | Critical | The first screen does not say what is sold. H1 is the logo; hero words are inside an image with empty alt; desktop shows no headline or button | M · `P/home-live.json` (`phone.h1.text`, `desktop.inFirstScreen`); `L/` LCP element | Live-text H1 that names the category and audience, the product in frame, Shark Tank as the proof line, one CTA with a count inside 844 px, on desktop too |
| H-2 | Critical | Phone LCP 14.6 s, perf 43 (± 5). The image is ready at 1.7 s and waits 11.1 s behind scripts | M · `L/live-home-mobile.json` | Defer tags and app scripts until idle; stop the 159 flag requests; keep the hero image eager with `fetchpriority="high"` |
| H-3 | High | First button cut by the fold (814 px); a referral tab overlaps the hero; no sticky bar | M · probe | CTA above 700 px; move the referral tab to the footer or account; slim sticky "Shop" bar after the hero |
| H-4 | High | Medical conditions with "Fix Now": Sleep Apnea, Nasal Polyps, Allergies, "Bad Jawline and Facial Structure" | `S/content/home.md` | Keep the finder. Keep only the brand's labels, add no treatment promise, change the button to the product's name. Client and legal sign off the list |
| H-5 | High | No trust facts near any ask | `B/home-mobile.png` | Trust strip under the hero, verbatim: processed in 1–2 business days, delivery in 2–10 business days, UPI · Visa · Mastercard, WhatsApp support |
| H-6 | High | Review wall shows only pillow reviews for 3.4 screens; no rating on the hero product | I · `B/home-mobile.png` | Lead with Pro strips reviews and the count the store shows; cap the wall at 6 with "Read all" |
| H-7 | High | Menu has no shop link; "Nasal Strips" opens the classic strip; 6 products unreachable from the menu; hamburger on desktop | `S/navigation.json`; I · `B/home-desktop.png` | Shop all · Nasal strips (Pro first) · Mouth tape · Sleep · Kids · Is this safe? · Help; open menu on desktop |
| H-8 | Medium | Unverified claims: "trusted by millions", "India's Only Sleep & Recovery Brand"; press logos carry no links; doctor consent unconfirmed | `S/content/home.md`; `S/missing.md` | Quote only what has a source; link each press logo or drop it; client confirms consent |
| H-9 | Medium | Meta description: 260 chars, "Free shipping across India" against the policy, "PureRest" name | `S/pages.json` | Rewrite to ≤ 155 chars; state shipping only once the client confirms it |
| H-10 | Medium | Rail is titled "Featured collection"; cards give no reason to pick; "View all" opens a page titled "Home page" | `S/content/home.md`; `P/collection-live.json` | Brand's own label, rating + count, one differentiator per card, "Shop all 9 →" |
| H-11 | Medium | No founder or story, no FAQ, no closing CTA | `B/home-mobile.png`; `S/missing.md` | Founder block `[needs client input]`; 4–6 questions from the FAQ page; end on the primary action |
| H-12 | Medium | Third-party weight: Google 523 KB, Meta 269 KB, 7 apps, 12 third-party cookies, 2 console errors | M · `L/` `third-party-summary`, `errors-in-console` | Audit apps; one Google tag; load reviews, reels and referral on scroll |
| H-13 | Medium | Images: 30 oversized (1,020 KiB), 19 without dimensions, 10 of 37 without alt | M · `L/`; `S/pages.json` | Sized `srcset`, width and height on every image, descriptive alt |
| H-14 | Low | Small tap targets (20–36 px) and one contrast failure ("FEATURED ON", 4.27 : 1) | M · probe; `L/` `color-contrast` | 44 px minimum; darken the label |
| H-15 | Low | Auto-rotating hero hides the range line on slide 2; tone of "TIME TO CRUSH IT!" | `S/content/home.md` | One static hero; fold the banner into the closing CTA or drop it |
| H-16 | Low | "Available in" flags with no link or note; code spelt "Shark5" in the image and "SHARK5" in the bar | `B/home-mobile.png` | Say what the flags mean or remove; one spelling |
