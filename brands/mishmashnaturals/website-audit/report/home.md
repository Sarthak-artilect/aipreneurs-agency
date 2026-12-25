# Home `/`: live-site audit

> Stage 3, 2026-11-21. Live URL: https://www.mishmashnaturals.com/ · Theme "Horizon" (`hz-*` classes, "Crafted by Hexcode"), Shopify.
> Evidence: `audit/before/home-mobile.png`, `home-desktop.png` · `audit/cro-probe/home-live.json` (probe) · `audit/cro-probe/home-live-first-screen-390x844.jpg` · `audit/cro-probe/live-cover-check.json`, `live-dom-check.json`, `live-sticky-check.json` (one-off, read-only DOM checks: load, scroll, read, no clicks) · `audit/lighthouse/live-home-{mobile,desktop}.json` · `source/content/home.md`, `source/pages.json`.
> **Site-wide issues (S-1 … S-12) live in this file**; the collection and product reports cite them.

## At a glance

| Measure (390 × 844 phone) | Live | Bar |
|---|---|---|
| CRO checklist | **10.5 / 20** | ≥ 17, every ★ at 1 |
| ★ items below 1 | 1 (0) · 2 (0.5) · 11 (0.5) · 19 (0.5) | none |
| Headline (`<h1>`) | **none** (probe: "no visible `<h1>`") | in first screen |
| First real Add to bag | 956 px = **1.1 screens** | < 844 px |
| Sticky CTA | none | after the hero |
| Pop-up within 8 s | none ✓ | none |
| Tap targets < 44 px | **11** (menu 24×24, bag 24×24, slider arrows 32×32) | 0 |
| Lighthouse mobile | Perf **39** · LCP **7.8 s** · TBT 1,540 ms · CLS 0.011 · **15.4 MB**, 584 requests | ≥ 85 · ≤ 2.5 s |

## 1. Purpose

A cold visitor (a parent on a phone, usually from an Instagram ad or the Shark Tank mention) must learn in five seconds: **safe makeup and care made for kids 3–14, from a Shark Tank brand, starting at ₹X**, and reach a kit. Home should then route them to makeup kits or personal care and reassure on safety, delivery and returns.

## 2. Content and voice

| What works (keep) | What fails |
|---|---|
| The hinge is already written: "Why Kids Needed Their Own Care & Makeup · Because growing skin isn't baby skin — and it's not adult skin either." Three cards: "Baby Products Are Too Mild. Adult Products Are Too Harsh." → "Kids Want To Play. Parents Want Safety." → "That's Why Mishmash Exists." (`content/home.md`) | None of it is in the first screen. The first live words after the bar and logo are "Our Products", then the tabs "Best Seller / Makeup / Personal Care". "Kids" never appears in live text above 844 px (`home-live-first-screen-390x844.jpg`) |
| Founder story in the founder's own voice (Kanika, Mishka "the MISH in Mishmash") | It sits about 4 screens down, with no founder photo, and no ask near it |
| Food-grade story: "Produced with Natural Ingredients & Food-grade Colors", illustrated with fruit bowls (orange, pomegranate, strawberry, beetroot) | "For every little moment that matters" is a generic line with four generic bullets and a mood CTA, "See What Kids Love" |
| Six verbatim testimonials, "Naisha's mother says –" and others (`live-dom-check.json`: y 4,488 px) | They sit in a sideways slider: five of six cards start off-screen (x −1,617 … −193 px), and the video cards were blank in the before shot |
| "Join 5,000+ Moms who chose gentle care for their kids": a real, specific number | Used once, at the very end |

Voice is warm, mum-to-mum and safety-led, which suits the buyer. The weak spot is that the most persuasive lines are buried, while the top of the page talks in banners and video.

## 3. Visual design

- **Brand tier fit: good, and keep it.** Marigold yellow, cocoa buttons, pastel pedestal product staging, a chunky display serif ("Our Products", "Expert-Guided & Child-Safe"). Bright and playful, as the owner brief requires.
- **Hero:** an edge-to-edge autoplay video (303 px tall on a phone) with no headline, no CTA and no proof. One frame carries baked-in text, "+FREE GIFTS WORTH ₹599", directly under a bar that says "₹699" (S-1). On desktop the hero is a soft-focus close-up of a child applying gloss, which reads as "beauty" more than "play" (the owner brief warns against that frame).
- **Product images** carry baked-in text on almost every card: the "As seen on Shark Tank India" badge, "India's 1st Ayurvedic Kids Beauty & Kids Care", and labelled callouts. At 2-up on a phone this is unreadable noise (`audit/before/home-mobile.png`, segment 1).
- **Rhythm:** the colour blocks change every section (yellow → cream → green → pink → purple → cream → purple → cream). Each block is pleasant on its own, but together they read as a stack of unrelated slides.
- **Text size:** on a phone, 54 text elements are 12 px and 2 are 10 px (`live-dom-check.json` → `fontSizes`), against the owner's 14 px minimum.

## 4. UX and conversion

| Area | Finding | Evidence |
|---|---|---|
| Navigation | Desktop: 7 items + search + bag + account ✓. Phone header: menu, logo and bag only. Both icons are 24 × 24 px, and there is **no search and no account** (search lives in an off-screen drawer). | probe `smallTargets`; `live-dom-check.json` → `headerBtns` |
| Header on scroll | The header scrolls away. At scroll 2,400 it sits at −2,342 px and does not come back after scrolling up 300 px, so the bag cannot be reached mid-page | `live-dom-check.json` → `headerDown/headerUp` |
| CTAs | No CTA in the hero. The first shop action is a card's Add to bag at 956 px. The probe's "first CTA at 5 px" is the announcement bar's gift link, which goes to a single product (`/products/mishmash-naturals-kids-magical-makeup-with-pouch`, **sold out** in `products.json`) | probe; `live-sticky-check.json` → `ann` |
| Rail | 3 tabs × 12 cards (36 cards), each with rating + count, price + compare-at and a solid "Add to bag". There is no "Shop all 42 →". "Bestseller" appears on 21 of 36 cards (9 of 12 in the default tab). The Personal Care tab includes three "Buy 2 … at ₹750" offer SKUs | `content/home.md` |
| Trust | The "100% Natural Products · Child Safe Formulas · Ayush Certified · Doctor Approved" marquee is in the markup but **renders at 0 px height** on a phone. There is no shipping, dispatch, returns or payment line anywhere on home | `live-sticky-check.json` → `strip` |
| Proof | Good material, badly placed: experts (3 consultants), six mother quotes, 5,000+ moms, stall videos. No review summary (for example "4.9 from 310") near the rail | before shot |
| Contact | Footer: "Monday to Saturday, 10 am to 6 pm · customercare@mishmashnaturals.com · +91 8602060608". Plain text with **0 `tel:`/`mailto:` links**, and no WhatsApp | `live-sticky-check.json` → `tel: []` |
| Capture | No email or WhatsApp capture (the only `input[type=email]` is the hidden account login) | `live-dom-check.json` → `emailCapture` |
| Pop-ups | None within 8 s ✓ | probe `overlay: null` |
| Overflow at 390 | None at 0/20/40/60/80 % depth; a 120 px sideways nudge stays at scrollX 0 (`body { overflow-x: clip }`) ✓ | `live-cover-check.json` → `overflow` |

## 5. Technical SEO

| Check | Live | Verdict |
|---|---|---|
| `<title>` | "Safe Makeup for Kids (Shark Tank India) – MISHMASH NATURALS" | Good, specific |
| Meta description | "Featured on Shark Tank India **Season 5**. Mishmash Naturals is India's Ayurvedic, toxin-free kids makeup & personal care brand for children aged 3–14." | Specific, but **Season 5 appears nowhere on the visible site**: client to confirm (H-11) |
| Meta placement | `<meta charset>`, `viewport` and `description` are **inside `<body>`** in the rendered DOM. Lighthouse `viewport` ("No `<meta name="viewport">` tag found") and `meta-description` fail on all 3 pages | **S-2** |
| H1 | **None.** The first heading is h2 "Our Products" | H-1 |
| Heading order | `heading-order` fails (h2 → h3 jump at "Dr. S.P. Singh") | Low |
| OG image | `http://…/Untitled_design_1_….png`, plain http and shared with the collection | S-10 |
| Canonical | `https://www.mishmashnaturals.com/` ✓ | ok |
| Structured data | Organization (name "MISHMASH NATURALS " with a trailing space; sameAs Instagram/Facebook/YouTube) + WebSite | Thin; no ItemList for the rail |
| Alt text | `image-alt` fails on 2 video-fallback images. The hero slide link has no name (`link-name`) | Low |
| Internal links | Nav 7 + footer 13; the rail links 30 product pages, including 3 offer SKUs | ok |

## 6. Performance (Lighthouse 12.8, mobile, single run, "loaded too slowly" warning)

| Metric | Mobile | Desktop | Note |
|---|---|---|---|
| Performance | **39** | 89 | |
| LCP | **7.8 s** | 1.1 s | LCP element is a rail card image (Natural Radiance), not the hero |
| TBT | 1,540 ms | 10 ms | `bootup-time` 5.6 s, `mainthread-work-breakdown` 11.8 s |
| CLS | 0.011 | 0.028 | fine |
| Weight | **15.4 MB**, 584 requests | 15.5 MB | `total-byte-weight` |
| Video | **8.1 MB**: `e654…HD-720p` 5,253 kB (phone hero) + `030d…HD-720p` 3,038 kB (the **desktop** hero, rendered at 0 px on a phone but still downloaded) | | `network-requests`; `live-cover-check.json` → `vids` |
| Third-party | ≈ 2.3 MB: GTM 1,040 kB (1.2 s blocking), GoKwik 391 kB, Meta pixel 215 kB, pop-convert 162 kB, Flexype 152 kB, mida.so, Clarity | | `third-party-summary` |
| Waste | `unused-javascript` ≈ 1,047 KiB · `uses-responsive-images` ≈ 1,409 KiB | | |
| Console | Lighthouse `errors-in-console` 0. The follow-up run saw one 401 resource error on a phone and a 403 on desktop. Best practices 68: `third-party-cookies`, `inspector-issues` | | |

## 7. Conversion baseline: 20-point checklist (live, phone first)

| # | Item | Score | Evidence |
|---|---|---|---|
| 1 ★ | 5-second test | **0** | No `<h1>`. The hero video has no text. "Kids" and an age never appear in live text in the first 844 px; there is no next step (probe; first-screen jpg) |
| 2 ★ | One primary action per screen | **0.5** | First screen: no action at all. The rail screens carry 2–4 identical solid "Add to bag" buttons; the close has two equal yellow buttons |
| 3 | CTA in first screen, then sticky/repeat | 0.5 | First shop CTA at 956 px; no sticky bar; repeats in the rail and at the close |
| 4 | CTA wording states outcome | 0.5 | "Add to bag" (no price), "See What Kids Love" (mood), "Shop makeup kits" ✓ |
| 5 ★ | Proof within one scroll of every ask | 1 | Every rail card shows rating + count; "Join 5,000+ Moms" sits on the closing CTAs |
| 6 | Objections answered where they arise | 0.5 | Why-kids, ingredients and experts ✓; delivery, returns, washability and age on home ✗ |
| 7 | Price before the ask | 1 | Card price + compare-at above each Add to bag |
| 8 | Risk reversal near the action | 0 | No returns/exchange or dispatch line on home |
| 9 ★ | Forms minimal and honest | 1 | No form on the page (nothing to fail; capture is missing, see H10) |
| 10 | Contact paths real | 0.5 | Real email, phone and hours in the footer, but not tappable, and no WhatsApp |
| 11 ★ | Nothing invented | **0.5** | Two gift values in one screen (₹699 bar vs ₹599 video). "Bestseller" on 21/36 cards with no tag source (0 products tagged in `products.json`). "Season 5" in meta only |
| 12 | Navigation short | 0.5 | 7 items ✓; phone header has no search or account |
| 13 | Cards sell | 0.5 | Image, name, real rating + count, price, quick add ✓. No contents/age line, no second image; names truncated; baked-in text |
| 14 | Product essentials (n/a on home) | 1 | Awarded on non-product pages |
| 15 | Speed | 0 | 39 / LCP 7.8 s |
| 16 | Thumb zone | 0.5 | 11 targets < 44 px (menu and bag 24×24); CTAs themselves 50 px ✓ |
| 17 | Findability | 0.5 | Tabs Makeup / Personal Care ✓; no search on the phone header |
| 18 | No dead ends | 0.5 | Ends on stall videos + footer; the last CTA is one screen earlier. The gift link goes to a sold-out product |
| 19 ★ | Bag flow (judged from the page) | **0.5** | Cart is a Flexype cart dialog (`#flexype-cart-scroll-lock-styles`), not opened (read-only rule). No `data-track` (probe `tracked:false`); GA4 ×2, Meta pixel and Clarity are installed |
| 20 | Funnel accessibility | 0.5 | A11y 86: `color-contrast` (14 nodes: Sale/Bestseller pills), `link-name`, `heading-order`; viewport meta in body |
| | **Total** | **10.5 / 20** | ★ below 1: **1, 2, 11, 19** |

### Must-have elements (`library/conversion/PAGE-ESSENTIALS.md`)

| ID | Element | Live | Note |
|---|---|---|---|
| S1 | Announcement bar | ◐ partial | Rotates "Get Free Gift worth ₹699 free on all orders above ₹1499" / "As Seen on Shark Tank India"; no shipping or returns |
| S2 | Header: search, account, bag | ◐ partial | Desktop ✓; phone: bag 24 px only, no search or account; scrolls away |
| S3 | Bag drawer | ◐ partial | Flexype cart dialog present; contents not verified (no cart actions) |
| S4 | Search | ◐ partial | Desktop icon; phone drawer has no trigger in the header |
| S5 | Contact path | ◐ partial | Footer text only; no tel/mailto/WhatsApp |
| S6 | Footer: policies, contact, payment | ◐ partial | Policies ✓, contact ✓, social ✓, **payment marks ✗** |
| S7 | Sticky phone bar | ✗ missing | None on home |
| S8 | Title and description | ◐ partial | Specific, but meta in body and no H1 |
| S9 | Events | ◐ partial | GTM/GA4/pixel present; no `data-track` |
| S10 | Honest links | n/a | Live site |
| H1 | Hero | ✗ missing | Video only: no category, audience, CTA or proof in live text |
| H2 | Trust strip under the hero | ✗ missing | Marquee renders at 0 px |
| H3 | Shop by category | ◐ partial | 3 tabs on the rail; no counts or deep links |
| H4 | Product rail | ◐ partial | Price + real rating + Add to bag ✓; no "Shop all 42"; offer SKUs and same-title duplicates inside |
| H5 | What makes it different | ✅ have | 3-step Problem / Need / Mishmash way + food-grade ingredients |
| H6 | Proof block | ◐ partial | Mother quotes in an off-screen slider; experts; no review summary |
| H7 | Offers that exist | ◐ partial | Gift offer with two values; no bundle block |
| H8 | Founder or story | ◐ partial | Story ✓; no photo; far from an ask |
| H9 | FAQ | ✗ missing | None on home |
| H10 | Email or WhatsApp capture | ✗ missing | None |
| H11 | Closing CTA | ◐ partial | Two equal CTAs, then stall videos |

## 8. Issues

### Site-wide (all three pages)

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| **S-1** | **Critical** | **Two gift values.** The bar and the product page say "Free Gift worth **₹699** on purchase above ₹1499". The home hero video frame ("+FREE GIFTS WORTH **₹599**"), the product banner ("Free gift worth **Rs.599** on orders above Rs.1499") and the collection banner ("FREE GIFTS WORTH ₹599") say ₹599. Home and product show both in the **same first phone screen** | `home-live-first-screen-390x844.jpg`; `audit/before/product-desktop.png` banner; `collection-mobile.png`; `live-dom-check.json` → `giftLines` | One offer line, in live text, from one source; no prices baked into video or banners. Client confirms value and terms |
| **S-2** | High | **Head meta parsed into `<body>`.** Charset, viewport, description and OG sit in body in the rendered DOM, so Lighthouse finds no viewport and no description on every page (SEO 83/92/83). Social and crawler previews can miss them | `live-dom-check.json` → `viewportMeta: "body"`, `descMeta: "body"`; Lighthouse `viewport`, `meta-description` | In `theme.liquid`, find the markup printed before `<meta charset>` (an app snippet or a stray tag) and move it below `<body>`. Charset must be in the first 1,024 bytes |
| **S-3** | High | **Slow on phones, slower near the sale.** Perf 39 / 36 / 20; LCP 7.8 / 14.8 / 15.3 s; ≈ 2.3–2.6 MB third-party per page; ≈ 1 MB unused JS | `live-summary.md`; `third-party-summary`; `unused-javascript` | Remove duplicate GA4 tags in GTM. Load GoKwik/Flexype/Shopify checkout assets on cart intent; defer pop-convert, mida.so and Clarity. Video diet (H-2, P-4) |
| **S-4** | High | **Phone header.** Menu and bag are 24 × 24 px; no search or account; the header scrolls away and does not return | probe; `live-dom-check.json` → `headerBtns`, `headerDown/Up` | 48 px icons, search icon, compact sticky header (or the bag inside the sticky bar) |
| **S-5** | Medium | **Contact not tappable.** Phone and email are plain text (0 `tel:`/`mailto:`); no WhatsApp for a phone-first parent | `live-sticky-check.json` → `tel: []` | `tel:+918602060608`, `mailto:`; a WhatsApp link with a prefilled message (number: client) |
| **S-6** | Medium | **No visible trust facts.** The trust marquee renders at 0 px. Free shipping, 1–2 day dispatch, 5–7 day delivery and the exchange rule appear on no page above the policy pages. **No payment marks anywhere** (0 icons, no UPI/COD text) | `live-sticky-check.json` → `strip`; `live-dom-check.json` → `payment`, `paymentIcons: 0` | Visible trust strip with verbatim policy facts; payment marks once the client confirms methods |
| **S-7** | Medium | **Small text and weak contrast.** 12 px text on 54 / 77 / 96 elements (home / collection / product), 10–11 px on a few. `color-contrast` fails on "Sale", "Bestseller", "-46% OFF" and "No Sulfates" pills | `live-dom-check.json` → `fontSizes`; Lighthouse `color-contrast` | 14 px minimum (owner rule); darken pill text |
| **S-8** | Medium | **"Bestseller" everywhere.** 21/36 home cards, 6/21 collection cards, 10/12 product-rail cards. No product is tagged as one in `products.json` | `content/*.md` counts | Badge only from a real list (the Best Sellers collection), client to confirm |
| **S-9** | Low | Announcement links go to odd targets: the gift line → a sold-out product; "As Seen on Shark Tank India" → `/products/mishmash-playsafe-makeup-combo-copy` (a "-copy" handle) | `live-sticky-check.json` → `ann`; `products.json` | Link the gift line to its terms and Shark Tank to a story block |
| **S-10** | Low | OG images on `http://`; home and collection share one generic OG image | `pages.json` `og_image` | `https://`, page-specific OG images |
| **S-11** | Medium | No email or WhatsApp capture on any page | `live-dom-check.json` → `emailCapture` | One-field capture with an honest reason; consent wording from the client |
| **S-12** | Low | Best practices 68–74: third-party cookies, inspector issues; 401/403 resource errors in the follow-up run | Lighthouse `third-party-cookies`, `inspector-issues` | Clean up dead app calls |

### Home

| ID | Severity | Problem | Evidence | Fix |
|---|---|---|---|---|
| **H-1** | **Critical (★1)** | No headline, no category or audience in live text, no CTA in the first screen; first Add to bag at 956 px | probe `h1: null`; first-screen jpg | A live-text H1 in the brand's own words ("Kids Want To Play. Parents Want Safety."), "safe makeup & care for kids 3–14", one CTA with a price or count ("Shop makeup kits · from ₹999"), one proof line ("4.9 · 310 ratings" on the best-seller, "As seen on Shark Tank India") |
| **H-2** | High | 8.1 MB of autoplay hero video; the 3.0 MB desktop clip downloads on phones while rendered at 0 px | `network-requests`; `live-cover-check.json` → `vids` | Poster still first; one phone clip ≤ 1 MB loaded after LCP, or no video; never ship the desktop clip to phones |
| **H-3** | High | S-1 in the hero: "+FREE GIFTS WORTH ₹599" (video) under "₹699" (bar) | first-screen jpg | See S-1 |
| **H-4** | Medium | Rail curation: offer SKUs ("Buy 2 Body Lotion at ₹750" etc.) shown as products, and two different products both titled "Kids Makeup Set with Personalised Pouch" (one sold out) | `content/home.md`; `products.json` | Curate from real products (missing.md note 1); offers as their own block |
| **H-5** | Medium | Proof is hidden: the six mother quotes sit in a sideways slider (5 of 6 off-screen), and the video cards were blank on load | `live-dom-check.json` → `motherSays` x-positions; `home-mobile.png` | Show 2–3 quotes as text cards beside the rail; videos behind a tap |
| **H-6** | Medium | Founder story without a face, 4 screens from any ask | `home-mobile.png` | Founder line + photo (client) near the first CTA |
| **H-7** | Medium | No FAQ and no delivery/returns facts on home | `content/home.md` | 4–6 FAQs from the product FAQ and policies |
| **H-8** | Medium | The close has two equal CTAs plus a mood CTA ("See What Kids Love") | before shot | One primary ("Shop makeup kits"), personal care as a text link |
| **H-9** | Low | `link-name` (hero link), `heading-order`, `image-alt` ×2, `image-aspect-ratio` | Lighthouse | Fix with the rebuild |
| **H-10** | Low | Structured data limited to Organization + WebSite; org name has a trailing space | `live-cover-check.json` → `ldTypes` | Add ItemList for the rail; trim the name |
| **H-11** | Medium | Meta says "Shark Tank India Season 5"; no visible page states a season | `pages.json` | Client to confirm before any use; until then use only "As Seen on Shark Tank India" |
| **H-12** | Low | Desktop hero is a close-up of a child applying gloss: a "beauty" frame, not "play" | `audit/before/home-desktop.png` | Pick play and creativity frames (owner brief, Cautions) |
