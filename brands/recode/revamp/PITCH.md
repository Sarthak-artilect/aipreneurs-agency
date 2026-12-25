# Recode Studios · Seven Swipes

**We rebuilt your home, Lipsticks and Velvet Vibes pages as a working preview. Here is what it fixes and what it looks like.**

## 1. What holds shop.recodestudios.com back today

| | What we measured | Why it costs sales |
|---|---|---|
| **Speed on phones** | Home scores **11 / 100** on a mid-range phone. The page is usable after **66 s**. The Lipsticks page: 24 / 100. Velvet Vibes: 30 / 100. | Most of your visitors arrive from Instagram on a phone. Many leave before the page answers. |
| **36 apps** | The home page loads **8.9 MB** in **475 requests**; **36 outside vendors** account for ~300 of them. Three of them alone (payments, checkout, tag manager) block the phone for over 2 s. | Every app slows every page, including pages where it does nothing. |
| **No promise** | Home has **no headline**. "Affordable Luxury" and "Recode your glam game" live only on About. | A first-time visitor can't tell what Recode is in five seconds. |
| **Your best asset is hidden** | Shade names like Red Flag Energy, Pink Era Activated and the Sunday → Saturday crayons **never appear on home**. On phones the shade name is cut off on Lipsticks cards. | Shade is the decision. Today shoppers see "3.5G- 01…". |
| **Clutter on the first screen** | Up to **6 floating layers** on phones (app bar, rewards tab, AI chat, store badge, WhatsApp, age gate) plus a scrolling fraud warning. | Risk before value; the chat covers your review badges. |
| **Mixed messages** | **4 different free-shipping thresholds** (₹500, ₹499 prepaid, ₹999, ₹1,000). A **33-link** menu with 10 investor links; "Shop" opens Eye Makeup. | Confusion at the exact moment someone decides to buy. |
| **Lipsticks shelf** | Products start ~**1,600 px** down on desktop, behind 14 category circles. Filters: only availability and price. On phones, the largest thing painted on the page is a **popup**. | People who want "a lipstick" can't filter by crayon, liquid or gloss. |
| **Product page trust** | An AI summary that says reviews give "no details about who the lipstick suits"; a "145 people viewing" counter that changes between visits; COD and UPI not shown near the button. | The page argues against the product. |

## 2. The idea: **Seven Swipes**

> **"We make affordable luxury colour for every day of your week."** (our proposed headline; yours to sign off)

Your Velvet Vibes catalogue already numbers a week: **09 Sunday → 15 Saturday**. Your lip photos show the product beside a zig-zag **swipe** of its colour on white (all 36 Velvet Vibes shots, and True Stay, liners and shimmers too). Your own description promises colour "in a single swipe". So the site is built from that swipe: bright white, your product supplying every colour, your real black wordmark, your shade names as the voice.

## 3. Before → after

| | Before (live) | After (preview) |
|---|---|---|
| Home, phone | ![](audit/before/home-mobile.png) | ![](audit/after/home-mobile.png) |
| Lipsticks, phone | ![](audit/before/collection-mobile.png) | ![](audit/after/collection-mobile.png) |
| Velvet Vibes, phone | ![](audit/before/product-velvet-vibes-mobile.png) | ![](audit/after/product-mobile.png) |
| Home, desktop | `audit/before/home-desktop.png` | `audit/after/home-desktop.png` |
| Lipsticks, desktop | `audit/before/collection-desktop.png` | `audit/after/collection-desktop.png` |
| Product, desktop | `audit/before/product-velvet-vibes-desktop.png` | `audit/after/product-desktop.png` |

Note: the home and Lipsticks "after" shots were retaken 2026-11-26 after the sell-path pass (the hero no longer holds the scroll; bestsellers sit right under it). In full-page shots the category tab bar shows where the screen happened to be, over a section heading; on a real phone it stays at the top. The older `audit/before/product-*.png` shots show Lip Smacker (the same template); the Velvet Vibes "before" shots were taken 2026-11-16.

## 4. The signature moments

| # | Moment | What the shopper sees | Where |
|---|---|---|---|
| 1 | **Seven Swipes** | On load, a Velvet Vibes crayon draws Sunday's swipe, then Monday to Saturday in their colours, all in about 2 seconds, and comes back to Sunday. The seven shade dots and "Add Sunday · ₹299" are there from the first frame: tap a day to redraw its swipe and switch the button. The page never holds the scroll. | Home hero |
| 2 | **The Moods** | Shades 01–08 (Cocoa Glaze … Pastel Pulse) as big names that fill with their own colour, each with "Add · ₹299". | Home |
| 3 | **Glitch tiles** | "Pixel Party" resolves from pixels; "Glitter Glitch" slices once. Your names, played literally. | Home |
| 4 | **Swipe ribbon** | A crayon stroke under the filters grows as you scroll the shelf, in the colours of the lipsticks in view: "08 / 23". | Lipsticks |
| 5 | **Swatch-morph** | Tap a card: its swatch dot stretches into the product page's swipe. | Lipsticks → product |
| 6 | **Shade takeover** | Tap a shade: the photo, the swipe, the shade name and the button all take that colour. Dots in two rows: "The Moods 01–08" and "The Week 09–15". | Velvet Vibes |
| 7 | **Bag swipe** | The free-shipping meter is a crayon stroke with two marks: ₹499 prepaid, ₹1,000 all orders. | Bag |

Calm by default: the opening plays once, then nothing moves unless the shopper scrolls or taps. Phones get the same moments, built for touch. Reduced-motion users get the finished frames.

## 5. What changes, measured

| | Live today | Preview |
|---|---|---|
| Home on a phone (Lighthouse) | **11** | **95** |
| Lipsticks on a phone | **24** | **87** |
| Velvet Vibes on a phone | **30** | **93** |
| Home: data to open it | 8.9 MB, 475 requests | 457 KB, 27 requests |
| Phone frozen by scripts (home) | 5.1 s | 0.02 s |
| Page jumps while loading (CLS, home desktop) | 0.57 | 0 |
| Accessibility | 74–80 | 98–100 |
| Home: scroll before the first product with a price (phone) | 3.8 screens | 0.2 screens |
| Home: products with a price and Add in the first 3 phone screens | 0 | 10 |
| First phone screen, home | Promo banner, popups, no headline | Headline, price, "Shop Velvet Vibes · ₹299", the seven shade dots with "Add Sunday · ₹299", one shipping rule |
| First phone screen, Lipsticks | Category circles | Filters + first 2 products with price and Add |
| First phone screen, Velvet Vibes | Photo, app bar, chat bubble; title below the fold | Photo, name, price, 15 named shades, Add to bag, COD and returns line |

**Honest note:** the preview runs without your 36 apps. On Shopify we keep reviews, checkout and analytics, so live scores will land below these, but far above today's. Full detail: `audit/report/BEFORE-AFTER.md`.

**Expected impact.** We don't promise a % uplift. What we can show: phone pages that answer in ~3 s instead of ~60 s, one shipping rule instead of four, the shade (your strongest asset) as the way people shop, Add to bag on the first screen of every page, and trust (reviews, COD, returns) next to the button. Each of these fixes a specific audit finding (H-1 to H-15, C-1 to C-9, P-1 to P-10).

## 6. What we need from you

| # | We need | Why |
|---|---|---|
| 1 | **Sign off the headline** "We make affordable luxury colour for every day of your week." or send your own | Without it we fall back to your line "Affordable Luxury. It's time to Recode your glam game." |
| 2 | **"The Moods"** as the name for Velvet Vibes 01–08: keep or replace. Also the Lipsticks line "Every lipstick, swiped." | Our proposals |
| 3 | **Press logo files** (Business Insider, Shark Tank India, CNBC Awaaz, Financial Express, ETRetail) and the context of the Shark Tank India feature | Shown as names with a tag until confirmed |
| 4 | **Star ratings**: permission to show Judge.me stars, and keep the Judge.me widget | We never type a rating by hand |
| 5 | **Velvet Vibes per shade**: finish, undertone, ingredients, wear time, how to apply; confirm the photo → weekday mapping | Placeholders today |
| 6 | **Tuesday crayon**: its collar is dark grey in your own photo; confirm that is the real pack | We used your photo as-is |
| 7 | **Finish and format per lipstick** (Matte / Glossy; Lipstick / Crayon / Liquid / Gloss / Liner / Sets), and how many shades are in each multi-pack | Filters use words from your titles only |
| 8 | **Unpublish or redirect the "-copy" products** (e.g. Set & Forget Translucent 01 lives only at a `-copy` link) | Duplicate pages and wrong titles |
| 9 | **Is the age gate legally required?** | We removed it from the first screen |
| 10 | **Instagram handle** and **lifestyle photos** with Velvet Vibes on lips | Not in what we could collect |
| 11 | **Free shipping "above ₹499"**: does exactly ₹499 ship free? | The bag meter needs the rule |
| 12 | **Which apps you actually use** (list in `SHOPIFY-IMPLEMENTATION.md` §4) | Removing unused apps is the biggest speed win |

**Next:** a 30-minute walk-through of the live preview, your answers to the list above, then a Shopify build (about 150 hours; plan in `SHOPIFY-IMPLEMENTATION.md`).
