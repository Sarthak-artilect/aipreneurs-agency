# Home `/`: audit

Live: https://kritikakhuranajewels.in/ · Screens: `audit/before/live-home-phone.jpg`, `live-home-phone-popup.jpg`, `live-home-desktop.jpg` (first viewport, 2026-11-11), `home-mobile.png` / `home-desktop.png` (full page, 2026-10-25) · Lighthouse: `audit/lighthouse/live-home-{mobile,desktop}.json` · Tracking: `research/meta-ads/raw/pixel.json` · Data: `source/pages.json`, `source/content/home.md`

Platform: Shopify, theme "Copy of Prestige" (Prestige 11.4.0, by Evolve Digital). Section outline (phone, measured top position):

```
announcement bar   "WELCOME TO JEWELRY LA LA LAND"
header             logo (this is the page's only H1) · menu · cart
video hero         109–844 px   autoplay muted video, no text, no button   (fills the whole first screen)
custom_liquid      1 px tall, empty
New Arrivals       845 px       carousel of 12 products + "View all"
Founder's Note     1,478 px     photo + quote, ~1,090 px tall
Collection list    2,568 px     4 tall image tiles: Sets · Bangles · Earrings · Necklace (~1,712 px)
footer             4,280 px     contact, newsletter, policies
floating           EcomSend email popup · WhatsApp button · sound button · AI chat pill ("Shop Best Sellers")
```

## Purpose
Turn a visitor from Instagram or a Meta ad into someone browsing pieces, and tell her what makes KK different: sculptural, "collected" demi-fine jewellery, handcrafted in India, made to be mixed and layered. On a phone she needs to know in the first few seconds what this is, why it is special and where to tap.

## What a phone shopper sees first (390 px)

| Moment | What is on screen | Evidence |
|---|---|---|
| 0–6 s | A dark, moody video frame (face, hands, rings) filling the screen. No words, no button. A sound toggle and a WhatsApp bubble float bottom-right | `live-home-phone.jpg`; probe: hero section has no text nodes |
| Within 6 s | The EcomSend popup covers the screen: "Oh you're here. I like you already … Leave your details at the door ↓", email + phone fields, "LET ME IN" / "No, thanks" | `live-home-phone-popup.jpg`; `pixel.json` → `summary.popup` |
| First price | The first product price appears at **1,338 px**, about 1.6 screens down | Playwright probe |

## Content and voice

| Area | Verdict | Evidence |
|---|---|---|
| Founder's Note | The strongest copy on the site, in a real voice: "I wanted to create pieces that feel collected rather than simply bought – bold, expressive and made to be mixed, layered and worn your own way." | `content/home.md` |
| Hero message | None. The video carries no line, offer or collection name | `live-home-phone.jpg`, `live-home-desktop.jpg` |
| Collections | "Luna" and "Solaris" lead the menu but are never introduced on home; the tiles are product types (Sets, Bangles, Earrings, Necklace) | `navigation.json`; `home-mobile.png` |
| Word count | 267 words on the most important page | `pages.json` |
| Announcement bar | "Welcome to Jewelry La La Land" uses the one slot every shopper reads for a greeting, not a reason to buy (free standard shipping exists per `pages__shipping-delivery.md`). It spells "Jewelry"; the popup and the rest of the site say "jewellery" | `content/announcement-bar.md` |

## Visual design

| Area | Verdict | Evidence |
|---|---|---|
| Brand fit | Editorial photography on models, black-and-white type, a lot of white space: it feels like a fashion label. Keep | `live-home-desktop.jpg`, `home-desktop.png` |
| Hierarchy | Three blocks and a footer. No section explains the brand between the hero and the products | `home-mobile.png` |
| Collection tiles | Four portrait tiles, each roughly a full phone screen, with small labels at the bottom-left | `home-mobile.png` |
| Floating controls | Up to four overlays compete on a phone: popup, WhatsApp, sound toggle, AI chat pill | `live-home-phone*.jpg`; full-page capture |

## UX and conversion

| Area | Verdict | Evidence |
|---|---|---|
| Path to cart | "Add to cart" on every New Arrivals card, plus "View all". Good once you reach it | `content/home.md` |
| Trust signals | None above the footer: no free shipping, no dispatch time, no "handcrafted in India", no free repairs (those last two appear only on the product page) | Playwright: `free_shipping: false` on home |
| Reviews / social proof | None on the page: no ratings, testimonials, press or Instagram feed | Playwright: no review widget found; `missing.md` (reviews not public) |
| Shipping / returns / payment | Only as footer links. Policy facts that matter: standard shipping in India is free; dispatch 7–10 working days; prepaid only (no COD); final sale, exchange only for damage reported within 24–48 h with an unboxing video | `pages__shipping-delivery.md`, `pages__shipping-policy.md`, `pages__exchange-return-policy.md` |
| Popup | Fires on first page view within 6 s on phone and desktop and asks for **both** email and phone | `pixel.json` |
| WhatsApp | A WhatsApp button on every page. A real asset for Indian shoppers | Playwright: `kk-wa` link |

## SEO

| Check | Result | Evidence |
|---|---|---|
| Title | "Kritika Khurana Jewels": brand only, no category words (demi-fine jewellery, statement earrings) | live DOM |
| Meta description | **Missing** | live DOM; Lighthouse `meta-description` fails |
| H1 | The header logo is the H1 (`<h1 class="header__logo">`, text "Kritika Khurana Jewels"). There is no content H1 | live DOM |
| Headings | H2 "New Arrivals", H2 "Founder's Note"; an H4 out of order | Lighthouse `heading-order` |
| OG image | Set (`kk_1_1_1.png`, the logo) over `http://`, not https | live DOM |
| Canonical | `https://kritikakhuranajewels.in/` ✓ | live DOM |
| Structured data | `Organization`, `WebSite`, `BreadcrumbList` ✓ | live DOM |
| Alt text | Hero poster image has no `alt` (Lighthouse `image-alt` fails); 2 images with no alt attribute and 5 with empty alt on the page; product cards use the product name as alt | Playwright DOM count |

## Accessibility (Lighthouse 94 mobile and desktop)
Fails: `image-alt` (hero poster), `heading-order` (H4), `label-content-name-mismatch` (currency toggle). The currency menu lists "United States (INR ₹)", so a US visitor still sees rupees.

## Performance (Lighthouse 13.6.0)

| Metric | Mobile | Desktop |
|---|---|---|
| Performance score | **47** | 69 |
| LCP | **10.7 s** (hero video poster image) | 3.8 s (the **email popup image** is the LCP element) |
| TBT | 500 ms | 0 ms |
| CLS | 0 | 0 |
| Page weight | **40,890 KiB**, of which media 37,275 KiB | **54,644 KiB**, of which media 51,533 KiB |
| JS | 1,401 KiB | 993 KiB |
| Main-thread work | 20.7 s | 2.1 s |
| Time to interactive | 14.8 s | 3.9 s |

The hero is a **1080p, 7.2 Mbps MP4 (31,299 KiB)** served to phones. Desktop also loads a second 1080p video (18,576 KiB). The AI chat widget loads 410 KiB of JS on home mobile; EcomSend 275 KiB; Meta Pixel 220 KiB. Lighthouse warned the mobile run "loaded too slowly to finish within the time limit".

## Issues

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| H-1 | **Critical** | The phone hero downloads a 31 MB 1080p video. The page weighs 40 MB, LCP is 10.7 s, Performance 47 | `live-home-mobile.json` `network-requests`, `total-byte-weight` | Serve a 720p or smaller rendition (≤2–3 MB) to phones, or use a still image under 768 px with the video after first interaction; preload the poster as a sized WebP with `fetchpriority="high"` and alt text |
| H-2 | **Critical** | A full-screen email and phone popup opens within 6 s of the first visit, before the shopper has seen a single product | `live-home-phone-popup.jpg`; `pixel.json` `summary.popup`; it is the desktop LCP element | Show it only after 30 s or 50 % scroll, or on exit intent, never on the first page view of an ad visitor. On phone, use a small bottom sheet. Ask for one field (WhatsApp number *or* email) and give a reason (early access to drops) |
| H-3 | High | The hero has no headline and no button: the first screen says nothing about the brand or where to tap | `live-home-phone.jpg`; DOM probe | Put live text over the video: one line (e.g. the Founder's Note idea "Made to be mixed, layered and worn your own way") + "Shop New Arrivals" button. Keep it short; client approves the line |
| H-4 | High | No trust facts on home: free standard shipping, dispatch time, handcrafted in India, 6-month free repairs are hidden in policies or on the PDP | `pages__shipping-delivery.md`; PDP "Why Kritika Khurana Jewels?" block | Use the announcement bar for "Free shipping across India"; add a 3-icon strip under the hero (Handcrafted in India · Free repairs for 6 months · Free shipping in India) |
| H-5 | High | No reviews, testimonials, press or Instagram anywhere | Playwright (no review widget); `missing.md` | Install a reviews app (e.g. Judge.me) and ask past buyers for photo reviews; add an Instagram or "styled by you" row **[needs client: reviews, UGC rights]** |
| H-6 | Medium | Home stops after three blocks; Luna and Solaris, the two named collections in the menu, are never introduced | `home-mobile.png`; `navigation.json` | Add two collection story bands (image + 1 line + "Explore Luna/Solaris") between New Arrivals and the Founder's Note **[copy from client]** |
| H-7 | Medium | Third-party scripts: AI chat widget 410 KiB, EcomSend 275 KiB, Meta 220 KiB; 20.7 s main-thread work on mobile | `live-home-mobile.json` `third-parties-insight`, `mainthread-work-breakdown` | Decide whether the AI chat widget earns its weight; if kept, load it on idle or interaction. Delay EcomSend until its trigger time |
| H-8 | Medium | No meta description; title is brand only; H1 is the logo | Lighthouse `meta-description`; live DOM | Title "Kritika Khurana Jewels: Handcrafted Statement Jewellery, Made in India"; a 150-character description; a visible content H1 in the hero (logo becomes a plain link) |
| H-9 | Medium | Hero poster image has no alt; 2 images with no alt, 5 with empty alt | Lighthouse `image-alt`; DOM count | Add descriptive alt to the poster and content images; keep `alt=""` only for decorative ones |
| H-10 | Low | Too many floating controls on a phone (popup, WhatsApp, sound, AI pill) | `live-home-phone*.jpg` | Keep WhatsApp; fold the sound toggle into the hero corner; remove or delay the AI pill |
| H-11 | Low | "Jewelry" in the bar vs "jewellery" elsewhere; OG image is the logo over http | `announcement-bar.md`; live DOM | One spelling (jewellery, as in the founder's voice); a 1200x630 editorial OG image over https |
| H-12 | Low | Currency menu offers "United States (INR ₹)"; toggle's accessible name doesn't match its text | Lighthouse `label-content-name-mismatch`; footer | Remove the US option until USD pricing exists, or enable Shopify Markets with USD |
