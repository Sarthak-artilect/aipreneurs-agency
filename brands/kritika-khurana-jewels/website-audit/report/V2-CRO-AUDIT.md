# V2 preview: independent CRO audit (Kritika Khurana Jewels)

**Scope.** The concept preview after CRO passes 1–3 (commit `20cfdf8`), built with `npm run build -- kritika-khurana-jewels` and served by `vite preview` at `http://localhost:4410/`. Pages: home `/`, collection `/collections/luna/`, product `/products/medusa/`. Driven in Playwright (system Chrome) at 390×844 (touch, mobile) and 1440×900 on 2026-11-11. Lighthouse 13.6.0 mobile, one run per page, on the same local build. Spec: `design/CRO-SPEC.md`. Reviewer: independent (did not build these pages); nothing in `preview/` was edited.

Scoring: 1 = met, 0.5 = partly met, 0 = not met. Item 14 (PDP essentials) is n/a on home and collection and counted as 1, as in the reference audit.

## Verdict

| Page | Score | ★ items (1, 2, 5, 9, 11, 19) | Must-haves |
|---|---|---|---|
| Home | **19 / 20** | 5★ half-met (proof sits far from the product asks) | 15 of 15 Have |
| Collection (Luna) | **18 / 20** | 5★ half-met (one trust strip in a 22-piece grid, no founder or press proof) | 8 of 8 Have |
| Product (Medusa) | **18.5 / 20** | 5★ half-met (no social proof near the buy block) | 14 of 14 Have |

1. **The builders' self-score (17.5–18.5) holds.** Every must-have element from the spec exists and works when clicked. The bag, the option picker, filters, sort, pincode check, accordions, zoom, sticky bars and the capture form all behaved correctly in the flow test. No console errors. No popup.
2. **No ★ item fails, but 5★ (proof near the ask) is only half met on all three pages.** With no reviews in source, the strongest proof the brand owns (founder @thatbohogirl 1.8M, press, 23.8K followers) appears only on home, between 5,300 and 6,400 px on a phone. It is absent from the product and collection pages, where the buying decision happens.
3. **What still costs points:** mobile LCP of 4.0–4.3 s against a 2.5 s target (all three pages), and on the collection the first price and Add button fall below the phone's first screen. Smaller misses: three tap targets under 44 px, and on the collection the sticky filter bar takes a quarter of the phone screen.

---

## Flow test log (what was clicked)

| Flow | Result | Pass |
|---|---|---|
| Popup check | No dialog open after 7.5 s on home (the live site opens one at 6 s) | ✓ |
| Header (390) | Logo, sky toggle, search, account, bag with count, menu: all in the pill. Account → toast "Accounts are not part of this concept preview" | ✓ |
| Header (1440) | 6 links (Solaris, Luna, Earrings, Necklace, Rings, Bangles) + sky toggle + search + account + bag | ✓ |
| Menu sheet (390) | 6 links with counts, Account, Search, phone, email, WhatsApp | ✓ |
| Search | "ring" → 4 Luna rings with price, sky, material. "gold" → "16 pieces for 'gold'". Nonsense → "Nothing for '…'. Try earrings, rings, gold or silver." Empty → 36 pieces + category chips. Esc closes | ✓ |
| Home quick add (New Arrivals) | "+ Add to bag" → drawer opens with Medusa ₹4,350, qty 1, subtotal, "Free standard shipping within India · dispatched in 7–10 working days", Checkout · ₹4,350 | ✓ |
| Drawer qty | + → qty 2, line ₹8,700, subtotal ₹8,700, title "Your bag (2)". − → back to 1 | ✓ |
| Drawer notes | Prepaid only (no COD) · Final sale + damage exchange 24–48 h with unboxing video · Free repairs 6 months + gift box · WhatsApp line | ✓ |
| Checkout | Toast "Checkout is not part of this concept preview" (shown inside the dialog) | ✓ |
| Remove | Line removed, "Your bag is empty." + Shop Luna 22 / Shop Solaris 14 + WhatsApp. Header count back to 0 | ✓ |
| Option picker (Halo, home) | "+ Choose size" → picker (Big / Small); choosing Small updates the button to "Add to bag · ₹2,350"; bag shows the line with a size select | ✓ |
| Option picker (Cleo, Luna) | "+ Choose letter" → 16 letters; added, drawer line has a letter select | ✓ |
| Hero CTA | "Shop Solaris 14" → smooth jump to the Solaris chapter (no Solaris collection page is built) | ✓ |
| Sticky shop bar (home, 390) | Hidden in the hero; on at 1,200 px (772–844 px, thumb zone); steps aside over New Arrivals (3,000 px) and the footer; WhatsApp float rises above it (708–760) | ✓ |
| FAQ (home) | 6 questions; first open by default; toggles | ✓ |
| Capture | Empty → "Enter an e-mail address or a 10-digit WhatsApp number." Valid → toast "Sign-up is not connected in this concept preview. Nothing was sent." Consent shows `[needs client input]` | ✓ |
| Luna filters | Rings → 4 shown, Clear all appears. With Rings on, "₹5,000 & up 0" and "₹3,000–₹4,999 0" become disabled (no empty grid possible). Clear all → 22 | ✓ |
| Luna sort | Low→high and high→low verified monotonic over all 22 prices; Newest orders by `published_at`; sort writes `?sort=` to the URL | ✓ |
| Luna sticky bar | Pinned at 74 px at 1,500 and 4,000 px scroll. Height 141 px (215 px with the nav). Page text shows through the gap around the nav pill | ◐ |
| Luna gifting band | "Show gifts under ₹3,000" → 11 pieces, scrolls to the grid | ✓ |
| Card hover (1440) | Second image fades in (opacity 0 → 1) | ✓ |
| Recently viewed | After visiting Medusa, Luna shows "Recently viewed · This session: Medusa ₹4,350 + Add to bag" | ✓ |
| PDP qty + add | Qty 2 → Add to bag → drawer line Medusa ×2 ₹8,700. Esc → focus returns to Add to bag | ✓ |
| PDP Buy now | Toast "Buy now goes to checkout, which is not part of this concept preview" | ✓ |
| Pincode | "123" → "Enter a 6-digit Indian pincode." "110001" → "Dispatched in 7–10 working days · Free standard shipping within India · Delivery date `[ETA by pincode — needs client input]`" + remote-areas line | ✓ |
| Policy link | "Policy" in the buy block opens the Returns accordion and scrolls it into view | ✓ |
| Accordions | Description, Size guide (One size + placeholder), Shipping, Returns (flagged Final sale), Care (product guide + FAQ), Free repairs (email + phone) | ✓ |
| Zoom | Photo → dialog 01/05; → 02/05; Esc closes | ✓ |
| Share | 1440: "Link copied". 390: native share sheet | ✓ |
| PDP sticky bar (390) | Off while the main Add is on screen; on from 900 px at 770–844 px; off over the footer; adds Medusa → drawer | ✓ (adds qty 1 even if the stepper says 2) |
| Wear it with | Quick add on Eos Choker reads "+ Choose variant" (option is "Choker / Choker and earring set") | ◐ wording |
| Keyboard | Skip link → announcement controls → logo → sky → search → account → bag → menu; 2 px solid focus ring | ✓ |
| Reduced motion | Home renders static, H1 in place at 497 px | ✓ |
| Unbuilt links | 35 of 36 pieces, the category portals and Solaris carry "↗ (on live store)" and open the live store in a new tab | ✓ marked, but the demo leaves the preview |

### First-viewport positions (390×844, page y)

| Page | What is in the first screen | Primary CTA | Price |
|---|---|---|---|
| Home | Eclipse disc, "Kritika Khurana Jewels", H1 (497), "Handcrafted in India. Two skies… Solaris in gold, Luna in silver", proof line (815) | Shop Solaris at 683–735, Shop Luna at 747–799 | none (first price at about 2,456 in the Solaris chapter; New Arrivals rail at 3,301) |
| Luna | Breadcrumb, LUNA, "22 pieces", intro + `[Luna collection story]` tag, chips, count + sort, phase slider, legend, top of first two photos (624) | first "+ Add to bag" at **967** (below the fold) | first price at about 900 (below the fold) |
| Medusa | Gallery 1/5, breadcrumb (one line, 17 px), Share, H1 553, **price 574**, Size: One size, qty, **Add to bag ₹4,350 at 646–702**, Buy now 712–760, first two policy lines | in fold | in fold |
| Medusa 1440 | Crumbs 157, H1 237, price 366, Add 464–520, Buy now 532–580, all four policy lines by 698, payment marks by 807 | in fold | in fold |

### Lighthouse (mobile, local `vite preview`, one run)

| Page | Perf | A11y | LCP | TBT | CLS | Bytes | LCP note |
|---|---|---|---|---|---|---|---|
| Home | 87 | 100 | 4.0 s | 90 ms | 0 | 1,157 KiB | Hero sun disc `eos-choker-1-800.webp`, fetchpriority high |
| Luna | 88 | 100 | 4.0 s | 30 ms | 0.002 | 694 KiB | First grid photo `ondre-2-480.webp` **without** fetchpriority |
| Medusa | 85 | 100 | 4.3 s | 10 ms | 0 | 736 KiB | `medusa-4-800.webp`; **2.1 s element render delay** from the eclipse-disc clip-path reveal |

Perf ≥ 85 is now met everywhere (it was 74–75 locally before the srcset work). LCP ≤ 2.5 s is not. Local runs are pessimistic (HTTP/1.1, no CDN; see `audit/lighthouse/preview-summary.md`), so re-measure on Vercel before quoting a number.

---

## Home `/`

### Checklist: 19/20

| # | Item | Score | Evidence |
|---|---|---|---|
| 1★ | 5-second test at 390 | 1 | Brand, "Handcrafted in India", gold vs silver, two shop buttons and a free-shipping/repairs line are all in the first screen. Caveats: the H1 is the greeting "Welcome to Jewelry La La Land" (US spelling, see S-6), and "for whom" is implied only by the model |
| 2★ | One primary action per screen | 1 | Solid Shop Solaris + ghost Shop Luna; one quick add per card; sticky bar has one button |
| 3 | CTA in first viewport + sticky | 1 | Hero CTAs at 683 px; sticky "Shop new arrivals →" bar from 1,200 px, stepping aside over its target and the footer |
| 4 | CTA states the outcome | 1 | "Shop Solaris 14", "+ Add to bag", "+ Choose size", "Checkout · ₹4,350" |
| 5★ | Proof within one scroll of every ask | 0.5 | Policy proof is close: hero proof line, trust strip at 1,402 px. People proof is not: the first product asks are at 2,456 px (chapter) and 3,301 px (New Arrivals), but founder 1.8M is at 5,300 px and press at 6,081 px, more than two screens away. Reviews: placeholder only (no data) |
| 6 | Objections where they arise | 1 | Material line on every card, delivery and repairs in the trust strip, care and returns in the FAQ, gift box in the gifting band, final sale in the promise band and in the bag |
| 7 | Price before the ask | 1 | Price sits above every Add; hero CTAs browse, they don't buy |
| 8 | Risk reversal near the action | 1 | "Free shipping in India · Free repairs for 6 months" under the hero CTAs; the full set in the bag at add time |
| 9★ | Forms minimal and honest | 1 | One field (e-mail or WhatsApp), validated, honest toast, consent `[needs client input]`; no popup |
| 10 | Contact paths real | 1 | WhatsApp float (after 160 px), FAQ, footer tel / mailto / wa.me, hours, bag |
| 11★ | Nothing invented | 1 | "New Arrivals" is the store's `new-arrivals` collection; follower counts are owner-verified; brand photos labelled "Brand shoot photos, not customer photos"; no stars, counts or badges |
| 12 | Nav ≤ 7 + search, account, bag | 1 | 6 links on desktop; search, account and bag visible in the phone header too |
| 13 | Cards sell | 1 | Image + hover image (verified), name, price, sky · type, material line, quick add with a picker |
| 14 | PDP essentials | n/a (1) | — |
| 15 | Speed | 0.5 | Perf 87 ✓, LCP 4.0 s ✗ |
| 16 | Thumb zone | 1 | Every visible control on the phone is ≥ 44 px (announcement controls 44, CTAs 52); sticky bar at 772–844 |
| 17 | Findability | 1 | Working search, category portals with counts, both collections, New Arrivals "View all 12" |
| 18 | No dead ends | 1 | Ends with capture + footer; unbuilt links marked ↗ and open the live store |
| 19★ | Cart flow | 1 | Full drawer verified (see the log) |
| 20 | Funnel accessibility | 1 | Skip link, 2 px focus ring, labelled controls, `<dialog>` focus handling, reduced motion; Lighthouse a11y 100 |

### Must-have elements: 15 of 15 Have

| Element | Status | Where |
|---|---|---|
| Announcement bar (tagline, free shipping, repairs) | Have | 4 lines rotate, plus the gift box line; pause and arrow controls at 44 px |
| Header: search, account (toast), bag with count | Have | Nav pill, phone and desktop |
| Hero: eclipse, one primary + secondary | Have | Shop Solaris (solid) / Shop Luna (ghost) |
| USP / trust strip under the hero | Have | 5 items at 1,402 px: free shipping, dispatch 7–10 days, repairs 6 months, handcrafted, secure prepaid (no COD) |
| Shop by category with counts | Have | Earrings 17, Necklace 10, Rings 4, Bangles 5 (all open the live store, ↗) |
| Collections Solaris and Luna | Have | Chapters I and II |
| New arrivals rail (price + quick add) | Have | 12 cards at 3,301 px, "In orbit now · quick add to bag" |
| Founder block (1.8M) | Have | "Founded by Kritika Khurana", Founder's Note, "1.8M followers on Instagram @thatbohogirl" |
| Press strip | Have | "As seen in" Social Ketchup, India.com (no article links) |
| Social proof (Spotted + reviews slot) | Have | On-body rail labelled honestly + Instagram 23.8K; reviews `[needs client input]` |
| Gifting entry | Have | Gift box line, Under ₹3,000 (15) / Under ₹2,000 (5) tabs with quick add; wrap `[needs client input]` |
| FAQ | Have | 6 questions verbatim |
| Email / WhatsApp capture | Have | One field, toast, consent placeholder |
| Sticky shop CTA on phones | Have | After the hero, thumb zone |
| Footer: policies, contact, payment marks, Instagram | Have | 6 policy links, tel/mail/WhatsApp + hours, UPI / net banking / cards / No COD, both handles |

---

## Collection `/collections/luna/`

### Checklist: 18/20

| # | Item | Score | Evidence |
|---|---|---|---|
| 1★ | 5-second test at 390 | 1 | LUNA, 22 pieces, "Earrings, necklaces, rings and bangles in brass, 19 of 22 plated with 99.9% silver. Handcrafted in India." (19 of 22 checked against `products.json`), photos start at 624 px |
| 2★ | One primary action per screen | 1 | Product cards lead; chips and sort are secondary |
| 3 | CTA in first viewport + sticky | 0.5 | First price at about 900 px and first "+ Add to bag" at 967 px, both below the 844 px fold: the header, chips, count + sort, phase slider and legend take 624 px |
| 4 | CTA states the outcome | 1 | "+ Add to bag", "+ Choose letter", "Show gifts under ₹3,000", "Cross into Solaris →" |
| 5★ | Proof within one scroll of every ask | 0.5 | One trust strip at grid position 5 (1,493 px): shipping, repairs, prepaid. No founder, press or follower proof on the page (footer only); rows after the strip carry no proof for about 6,000 px |
| 6 | Objections | 1 | Material on every card, price bands, gift box in the gifting band, final sale + exchange in the bag at add |
| 7 | Price before the ask | 1 | Price above every Add |
| 8 | Risk reversal near the action | 1 | Trust strip in the grid; full set in the bag |
| 9★ | Forms | 1 | Footer capture only |
| 10 | Contact | 1 | WhatsApp float, footer |
| 11★ | Nothing invented | 1 | No "New" badges (none source-backed), no stars; story tag `[Luna collection story — needs client input]` |
| 12 | Nav | 1 | As home; Luna marked `aria-current` |
| 13 | Cards sell | 1 | Image + hover image, name, price, material line, quick add (20) or "Choose letter" (1), "Sold out" when relevant |
| 14 | PDP essentials | n/a (1) | — |
| 15 | Speed | 0.5 | Perf 88 ✓, LCP 4.0 s ✗ (LCP photo has no fetchpriority) |
| 16 | Thumb zone | 0.5 | Sort select 42 px tall, breadcrumb "Home" 33×41 px; the sticky bar takes 215 px of a 844 px screen with the nav |
| 17 | Findability | 1 | 4 type chips + 3 price chips with counts, 4 sorts, search, cross-link |
| 18 | No dead ends | 1 | Zero-count chips disable themselves; empty state exists ("Show all 22 pieces"); page ends with "Cross into Solaris →" |
| 19★ | Cart flow | 1 | Quick add and picker → drawer |
| 20 | Accessibility | 1 | Lighthouse a11y 100, chips `aria-pressed`, live count |

### Must-have elements: 8 of 8 Have

| Element | Status | Where |
|---|---|---|
| H1, count, one-line intro | Have | Luna header (+ story placeholder) |
| Filters + sort | Have | Type + price chips with counts; Featured, price ↑ ↓, Newest (in the URL) |
| Sticky filter bar with clear-all | Have | Sticky at 74 px; "Clear all ×" appears when filtered. Quality issue: 141 px tall on a phone, text bleeds through above it (see fix C-2) |
| Cards (hover image, quick add + picker, material, no fake "New") | Have | `lib/card.js` |
| Trust strip after row 2 | Have | Grid position 5: shipping, repairs, prepaid |
| No empty states, filters with counts | Have | Impossible combinations disabled |
| Cross-link to Solaris, ends with a next step | Have | "Solaris · 14 pieces · Cross into Solaris →" (goes to the home chapter; no Solaris page is built) |
| Recently viewed | Have | Hidden until a piece is viewed; then shows with quick add |

---

## Product `/products/medusa/`

### Checklist: 18.5/20

| # | Item | Score | Evidence |
|---|---|---|---|
| 1★ | 5-second test at 390 | 1 | Photo, "Solaris · Earring", Medusa, ₹4,350, Size: One size, qty, Add to bag ₹4,350 and Buy now all in the first screen |
| 2★ | One primary action | 1 | Solid "Add to bag ₹4,350"; Buy now is ghost |
| 3 | CTA in first viewport + sticky | 1 | Add at 646–702 px; sticky bar from 900 px scroll at 770–844 |
| 4 | CTA wording | 1 | "Add to bag ₹4,350" with the price in the accessible name |
| 5★ | Proof within one scroll of every ask | 0.5 | Policy proof directly under the CTA, "Why Kritika Khurana Jewels" block (handcrafted, repairs) and the Founder's Note quote are good. No people proof: no founder reach, press or follower line anywhere on the PDP above the footer, and reviews are an honest empty state. With no reviews, this is the biggest conversion gap |
| 6 | Objections | 1 | Materials (description + specs), size (One size + guide placeholder), care (product + FAQ), delivery (pincode), final sale (flagged accordion + buy line), gifting (gift box line) |
| 7 | Price before the ask | 1 | Price 574 px, Add 646 px |
| 8 | Risk reversal near the action | 1 | Free shipping, dispatch, repairs, final sale + damage exchange + "Policy" link, then "Prepaid only · UPI · Net Banking · Debit Cards · Credit Cards · No COD" |
| 9★ | Forms | 1 | Pincode validated, honest result with ETA placeholder; capture as home |
| 10 | Contact | 1 | WhatsApp float, "Still unsure? WhatsApp us" in the FAQ, email + phone in the repairs accordion |
| 11★ | Nothing invented | 1 | Product JSON-LD has no rating or review; reviews empty state. Nit: the verbatim live line "Gold plated" sits under a gold-and-silver piece |
| 12 | Nav | 1 | As home |
| 13 | Cards sell (Wear it with) | 1 | Full card content + quick add. Nit: "Choose variant" on Eos Choker |
| 14 | PDP essentials above the fold | 1 | See 1 |
| 15 | Speed | 0.5 | Perf 85 ✓, LCP 4.3 s ✗; 2.1 s of it is the reveal animation holding the LCP photo |
| 16 | Thumb zone | 0.5 | "Policy" link 52×24 px right under the buy block; breadcrumb links 33×41 and 66×41 px |
| 17 | Findability | 1 | Breadcrumb, search, Wear it with, recently viewed |
| 18 | No dead ends | 1 | Reviews → Instagram / WhatsApp ask; FAQ; recently viewed; footer |
| 19★ | Cart flow | 1 | Qty 2 add verified; sticky add verified |
| 20 | Accessibility | 1 | a11y 100; focus returns to the opener after the drawer; zoom and accordion keyboard-usable |

### Must-have elements: 14 of 14 Have

| Element | Status | Where |
|---|---|---|
| Gallery, all images, zoom (video if any) | Have | 5 photos, swipe + dots, zoom dialog with arrows; no video exists in source |
| Above the fold on a phone: name, price, option, qty, Add; Buy now → toast | Have | See the fold table |
| Delivery pincode check | Have | Honest result + ETA placeholder + remote-area line |
| Policy line under the CTA | Have | 4 lines incl. final sale + damage exchange + "Policy" link |
| Payment marks, prepaid only | Have | UPI, Net Banking, Debit Cards, Credit Cards, No COD |
| Details: materials, size, care; size guide placeholder | Have | 6 accordions |
| Complete the look + quick add | Have | "Wear it with" (wording nit) |
| Reviews block, empty state | Have | "Reviews for Medusa are coming soon" + `[needs client export]`, no stars |
| FAQ on product | Have | 4 buying questions + WhatsApp, email, phone |
| Share | Have | Native share / copy link |
| Sticky ATC on phones | Have | Lower area; ignores the qty stepper (adds 1) |
| Gift note / wrap placeholder | Have | Gift box line + `[gift note — needs client input]` |
| Recently viewed | Have | Hidden until another piece is viewed |
| Breadcrumbs on one line on phones | Have | 17 px tall, one line |

---

## What still blocks conversion (ranked)

| # | Sev | Page | Problem | Fix | Where |
|---|---|---|---|---|---|
| 1 | HIGH | PDP, collection | **No people proof where the decision happens** (5★ half-met on all pages). With no reviews, the founder's 1.8M reach and the press mentions are the only social proof, and they live only on home at 5,300–6,400 px | One line under the PDP trust block: "Designed by Kritika Khurana · @thatbohogirl 1.8M · As seen in Social Ketchup, India.com". On Luna, a second interstitial after about row 6 with the same line + founder photo. On home, a compact version under the trust strip, before the first product ask | `sections/product-main/section.js` (after `.pdp__why`), `sections/collection-grid/section.js` (tile like `[data-trust]`), `sections/trust-strip`; data in `lib/data.js` `brand.founderFollowers`, press |
| 2 | HIGH (client) | All | **Zero reviews.** The honest empty state is right, but a jewellery shop with no reviews converts worse | Ask the client for a reviews export (or a post-purchase WhatsApp ask) and plug in a reviews app; add `aggregateRating` only when real | `sections/product-reviews`, `sections/spotted`; `source/missing.md` |
| 3 | HIGH | All (phone) | **LCP 4.0–4.3 s** (target 2.5 s). PDP: the eclipse-disc reveal keeps the LCP photo clipped for 1.6 s (2.1 s render delay). Luna: LCP photo loads without `fetchpriority` | PDP: leave the first photo painted and run the reveal on an overlay, or cut it to ≤ 0.4 s. Luna: `loading: 'high'` for the first grid image. Re-measure on Vercel | `sections/product-main/section.js` (hero timeline, `clipPath`), `sections/collection-grid/section.js` + `lib/card.js` (`loading`) |
| 4 | MED | Collection (phone) | **First price and Add are below the fold** (first Add at 967 px); header + chips + count/sort + phase slider + legend take 624 px | On phones, drop the phase slider and the legend line (mark ↗ on cards is enough), put count + sort on the chip row, shorten the header | `sections/luna-header`, `sections/collection-grid/section.css` |
| 5 | MED | Collection (phone) | **Sticky filter bar takes 215 px** (25 % of the screen) with the nav, and page text shows through the 74 px gap around the nav pill | Collapse to one 56 px row when stuck (chips + sort icon); give the stuck bar a solid background that reaches `top: 0` | `sections/collection-grid/section.css` (`.cgrid__bar`, `top: 74px`, 78 % mix background) |
| 6 | MED | Demo flow | **35 of 36 pieces leave the preview** for the live store (old popup, old PDP). In the pitch, any tap that isn't Medusa ends the new experience | Render the same PDP template for every handle (the section already takes `handle`) | `preview/vite.config.js` (`rollupOptions.input`), `lib/data.js` `BUILT_ROUTES`, `src/pages/medusa.js` |
| 7 | MED (client) | PDP, bag | **Policy conflict**: the preview promises a damage exchange; the Shipping & Delivery page says no exchanges | Client confirms one policy before go-live | `source/missing.md` (S-1) |
| 8 | LOW | PDP, collection | Tap targets under 44 px: "Policy" 52×24, breadcrumbs 33×41, Sort 42 | 44 px hit areas (padding or pseudo-element) | `sections/product-main/section.css` (`.pdp__pol-more`, `.pdp__crumbs a`), `collection-grid/section.css` (`.cgrid__sort`) |
| 9 | LOW | PDP | Sticky bar adds qty 1 even if the stepper says 2 | Read the main qty output | `sections/sticky-atc/section.js` (`addToBag(p.handle)`) |
| 10 | LOW | PDP, home | "+ Choose variant" on Eos Choker (option "Variant": Choker / Choker and earring set) | Map "Variant(s)" to "style" or "set" | `lib/card.js` `optionWord()` |
| 11 | LOW | PDP | "Gold plated" (verbatim live block) under a gold-and-silver piece | Show it only for gold-only pieces, or use "Gold and silver plated" from the description | `lib/data.js` `pdpTrust`, `sections/product-main/section.js` |
| 12 | LOW | Home | H1 is the greeting in US spelling ("Jewelry") and "for whom" is never said | Keep the tagline (owner), but use "jewellery" if the client agrees (S-6) | `lib/data.js` `brand.announcement` |
| 13 | LOW | Home | Sticky "Shop new arrivals" sends shoppers past 6,000 px back up to the rail | Late on the page, point it to Luna or the gifting rail | `sections/sticky-shop/section.js` |

Open placeholders on the three pages (all honest, all need the client): reviews and customer photos, consent wording, gift note / wrap, size guide, ETA by pincode, Luna collection story.

---

## For the pitch (new store vs live store)

1. **No popup on arrival.** The live site covers every page with a "leave your details" box at 6 s; the preview asks once, at the bottom of the page, in one field.
2. **Your first screen says what you sell, with a button.** Handcrafted in India, gold or silver, "Shop Solaris / Shop Luna" and free shipping, where the live home has a video and no words.
3. **Add to bag is on the first phone screen** (646 px, price included). On the live store it is almost two screens down. A bar keeps it at the bottom of the screen as you scroll.
4. **Your promises sit next to the buy button:** free shipping, 7–10 day dispatch, 6 months of free repairs, prepaid only, and the final-sale rule, stated plainly in the bag, before checkout.
5. **Shopping works like a store:** a bag drawer with quantity and subtotal, quick add with size or letter choice, search, filters with counts, sort, a pincode check, recently viewed, and WhatsApp on every page.
6. **Faster and cleaner on a phone:** mobile performance 85–88 and accessibility 100, against 47–70 and 94–97 on the live store. One gap remains: there are no reviews to show yet, and that needs her customers.

Evidence (screenshots, flow JSON, Lighthouse JSON) was captured in the session scratchpad: `…/scratchpad/shots/*.png`, `flows.json`, `fold.json`, `lh/*.json`.
