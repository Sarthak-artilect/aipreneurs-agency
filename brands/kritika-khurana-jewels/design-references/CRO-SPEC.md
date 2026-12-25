# KK: CRO and product layer spec (owner request, 2026-11-11)

**Goal.** The concept preview must work as a **store that converts**, not only as a beautiful concept. Every page carries everything a jewellery D2C shopper needs to buy on a phone. This is the bar we pitch.

**Hard rules (they override everything below):**
- **Facts.** Facts come only from `source/`. Missing facts become a visible `[needs client input]` tag.
- **Nothing invented.** No invented reviews, ratings, counts, stock, countdowns, "bestseller" badges or urgency.
- **Policies stay honest.** The final-sale / no-returns policy is shown near the buy action, together with the damage-exchange rule and free repairs for 6 months.
- **Design stays.** The approved design is not redesigned: the round eclipse hero, Instrument Serif headings, the Two Skies palette, and the PDP buy block directly under the price. CRO elements are added in the same visual language.
- **The preview is a mock store.** The bag is a mock drawer, but it must work: line items, quantity, subtotal, remove. Checkout shows a "not in this preview" toast.

## Verified facts to use (all in `source/`)

| Fact | Where |
|---|---|
| Dispatch in 7–10 working days | `content/pages__shipping-delivery.md`, FAQ |
| Standard shipping within India is complimentary | `content/pages__shipping-delivery.md` |
| Final sale, no returns or refunds. Damaged items are exchanged if reported within 24–48 h with an unboxing video | `content/pages__exchange-return-policy.md` |
| Free repairs for the first 6 months | FAQ |
| Prepaid only (UPI, net banking, debit and credit cards); no COD | FAQ |
| Care: keep away from moisture, water, perfume and hairspray; store in an airtight pouch | FAQ |
| Contact phone and email | home footer (`content/home.md`) |
| Instagram @kritikakhuranajewels (23.8K), founder @thatbohogirl (1.8M) | `content/social-links.md`; follower counts are from Instagram on 2026-11-11 and are owner-verified for the pitch |
| Press: Social Ketchup, India.com ("From fashion content creator to jewellery designer") | brand IG bio links, 2026-11-11 |
| Tagline "Welcome to Jewelry La La Land" | `content/announcement-bar.md` |
| "Every piece comes gift-wrapped in our signature box, with a pouch for safe storage." Use for gifting and unboxing | `content/products__medusa.md` (Packaging Information), shown on live product pages |
| "Handcrafted in India: we support traditional craftsmanship" · "Free repairs for the first 6 months" · "Gold plated: the look and feel of luxury jewellery" | live product trust block, `content/products__medusa.md` |
| WhatsApp contact is on every live page | live audit (`audit/report/SUMMARY.md`, keep-list) |
| Live-site problems the preview must visibly solve: no headline or button in the hero, an email popup within 6 s, no free-shipping message, Add to cart about 2 screens down on phones, no reviews | `audit/report/SUMMARY.md` |
| Products, prices, materials, sizes, collections | `products.json`, `collections.json` |

**Not available, so use placeholders:**
- Reviews and ratings
- Delivery ETA by pincode
- Gift wrap
- Exact lengths and dimensions (most items)
- Size guide
- Stock levels
- Any "bestseller" data

## 20-point CRO checklist (★ = must pass)

1. ★ **5-second test at 390 px.** What it is, for whom, and the next step are clear in the first screen.
2. ★ **One primary action per screen.**
3. **CTA in the first viewport**, and sticky or repeated after that.
4. **CTA wording states the outcome** ("Add to bag · ₹4,350", not "Submit").
5. ★ **Proof within one scroll of every ask:** founder, press, followers, policies, and reviews when they exist.
6. **Objections answered where they arise:** materials, size, tarnish and care, delivery time, final sale, gifting.
7. **Price before the ask.**
8. **Risk reversal near the action:** free repairs for 6 months, damage exchange, secure prepaid.
9. ★ **Forms minimal and honest.**
10. **Contact paths real:** WhatsApp, email and phone from source.
11. ★ **Nothing invented.**
12. **Nav of 7 items or fewer, with search, account and bag in the header.**
13. **Cards sell:** image plus hover/second image, name, price, collection, material line, quick add.
14. **PDP essentials above the fold on a phone:** name, price, the variant/tone if any, Add to bag.
15. **Speed:** Lighthouse mobile ≥ 85, LCP ≤ 2.5 s target.
16. **Thumb zone:** tap targets ≥ 44 px; sticky buy bar in the lower area.
17. **Findability:** search, collections, and the shop-by-type entry.
18. **No dead ends:** every page ends with a next step; unbuilt links are marked.
19. ★ **Cart / add-to-cart flow:** the bag drawer opens with line items, quantity, subtotal, free-shipping note, the final-sale line, and Checkout (preview toast).
20. **Funnel accessibility:** focus, labels, skip link, reduced motion.

## Must-have elements per page

### Home
- **Announcement bar.** Rotate the tagline, "Free shipping across India", and "Free repairs for 6 months".
- **Header.** Search, account (preview toast) and bag with a count.
- **Hero.** Keep the round eclipse. One primary CTA plus a secondary.
- **USP / trust strip under the hero.** Free shipping in India · Dispatch in 7–10 days · Free repairs for 6 months · Secure prepaid payments.
- **Shop by category.** Earrings, necklaces, rings and bangles, with counts.
- **Collections.** Solaris and Luna (exists).
- **Bestsellers / new arrivals rail.** Price, quick add, labelled "New arrivals" (source-backed); never "bestseller".
- **Founder block.** "Founded by Kritika Khurana (@thatbohogirl), 1.8M on Instagram", using the Founder's Note.
- **Press strip.** "As seen in" Social Ketchup and India.com.
- **Social proof.** "Spotted" / Instagram UGC rail; images `[needs client export]`, or use existing on-body shots labelled honestly. Reviews block `[needs client export]`.
- **Gifting entry.** "Gift a piece" linking to the under-₹3,000 filter (prices from source). Gift wrap `[needs client input]`.
- **FAQ.** 4–6 questions from the FAQ page.
- **Email / WhatsApp capture.** One field, honest consent placeholder; submit shows a toast.
- **Sticky shop CTA on phones** after the hero.
- **Footer.** Policies, contact, payment marks (UPI, cards; no COD), Instagram.

### Collection (Luna)
- H1, count, one-line intro (exists).
- **Filters plus sort.** Category, price (exists); add sort: featured, price low-high and high-low, newest.
- **Sticky filter bar** with a clear-all.
- **Cards.** Second image on hover, quick add (opens a variant pick if needed), material line from the description, "New" only if source-backed.
- **Trust strip** after row 2: shipping, repairs, prepaid.
- No empty states; filters show counts.
- **Cross-link** to Solaris; the page ends with a next step.
- **Recently viewed rail** (sessionStorage).

### Product (Medusa)
- **Gallery.** All images, zoom; video poster if available.
- **Above the fold on a phone.** Name, price, tone/variant (if any), quantity, Add to bag; Buy now gives a toast.
- **Delivery.** Pincode check returning "Dispatched in 7–10 working days · Free shipping in India"; ETA by pincode `[needs client input]`.
- **Policy line under the CTA.** "Final sale · Free repairs for 6 months · Damage exchange within 48 h (unboxing video)".
- **Payment marks.** UPI, cards, net banking; "Prepaid only".
- **Details.** Materials, size, care (accordions exist). Size guide `[needs client input]`.
- **"Complete the look" / Wear it with** (exists), plus quick add.
- **Reviews block.** Structure ready, `[needs client export]`; no fake stars.
- **FAQ** on the product (shipping, tarnish/care, gifting, repairs).
- **Share button.**
- **Sticky ATC** on phones once the main CTA leaves the screen (exists).
- **Gifting.** "Gift note / wrap" `[needs client input]`.
- **Recently viewed.**
- **Breadcrumbs** on one line on phones.
