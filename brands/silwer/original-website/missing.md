# What the crawl could not establish — https://silwer.in

Everything here must be supplied by the client or left as a visible placeholder. Never fill it with invented facts.

- **High · Product facts** — 5 products state no material. Do not invent materials; ask the client.
  <details><summary>5 refs</summary>

  - https://silwer.in/products/silwer-active-lime-white
  - https://silwer.in/products/silwer-ease-kohl-black
  - https://silwer.in/products/silwer-ease-castle-grey
  - https://silwer.in/products/silwer-active-ice-blue
  - https://silwer.in/products/silwer-active-ink-blue
  </details>
- **Medium · Product facts** — 5 products state no dimensions or size.
  <details><summary>5 refs</summary>

  - https://silwer.in/products/silwer-active-lime-white
  - https://silwer.in/products/silwer-ease-kohl-black
  - https://silwer.in/products/silwer-ease-castle-grey
  - https://silwer.in/products/silwer-active-ice-blue
  - https://silwer.in/products/silwer-active-ink-blue
  </details>
- **Low · Accessibility** — 68 product images have no alt text.
- **Medium · Crawl** — 1 pages failed to load.
  <details><summary>1 refs</summary>

  - https://silwer.in/products/silwer-active-lime-white (503)
  </details>
- **Info · Not collected** — Reviews, ratings, stock levels, Instagram content and analytics are not in public storefront data. Testimonials must come from the client.

---

## Hand notes (lead session, 2026-11-21)

**Crawl corrections**
- The one failed page (`/products/silwer-active-lime-white`, 503) was refetched after the crawl: `content/products__silwer-active-lime-white.md` and its `pages.json` row are now filled. All 5 product pages are in `content/`.
- **Materials and specs are on the product pages** (the "no material / no dimensions" gaps above are false positives: they live in page HTML, not `products.json`). Active: engineered jacquard mesh upper, high-elastic EVA midsole, TPR outsole, open-cell PU insole, bamboo lining, 310 g (UK 8), stack 25 mm, drop 5 mm, contact area 85 %. Ease: high-bulk knit upper, hook-and-loop strap, 240 g (size 8), stack 25 mm, drop 4 mm, contact area 90 %. Read the product `content/` files, never `products.json`, for these.
- `products.json` has no `product_type` (null); the type shown on the pages is "Men's Walking & Jogging Shoes" (Active) and "Men's Walking" (Ease).
- The collection page used is `/collections/all` (the header's "Collections" link, Shopify's built-in catalogue). It is not in `collections.json`; it holds the same 5 products as `all-shoes`, in the order Ice Blue, Ink Blue, Lime White, Castle Grey, Kohl Black.
- `Everyday` and `Arrive` are menu collections with 0 products, marked "Launching Soon" / "Coming Soon" on the live site. A women's collection is announced as "dropping soon". None of these may be shown as buyable.

**Catalogue (5 products, men only, sizes UK/India 6–11)**
| Product | Price | MRP | Reviews (live, verbatim) | Sizes in stock (live counts, 2026-11-20) |
|---|---|---|---|---|
| Active — Ink Blue | ₹5,499 | ₹5,999 (8 % off) | 5.0 · 6 reviews | all 6 (8–13 left each) |
| Active — Ice Blue | ₹5,499 | ₹5,999 | 5.0 · 6 reviews | all 6 (size 8: 3 left) |
| Active — Lime White | ₹5,499 | ₹5,999 | 5.0 · 5 reviews | all 6 |
| Ease — Castle Grey | ₹4,299 | none shown | 4.7 · 11 reviews | 7, 8, 9 only (6, 10, 11 sold out) |
| Ease — Kohl Black | ₹4,299 | none shown | 5.0 · 1 review | 6–10 (11 sold out) |
- "X left" stock counts are live and change: never quote them as fixed facts or use them for urgency in the preview.
- **Tester photos taken from the live catalogue page; client to confirm use.** (2026-11-21, collection fix round 1) The three photos beside the catalogue's tester notes (Manoj Srivastava, Rohit Rajkumar, Sanjeev Chopra) come from the live `/collections/all` "Real walks · Real words" block, fetched once, read-only; each was matched to its tester by the live markup (the same `<figure>` holds the photo, alt "<name>, Silwer wearer from <city>", and the caption with that name). Files: `assets/originals/testers/` (local), `assets/web/testers/`, `preview/public/img/<name>-480|720.webp`.

**Conflicts and claims to handle (do not resolve by guessing)**
- **Heel-to-toe drop:** Ease spec "Drop: 4 mm"; Ease anatomy "up to 5 mm"; Active spec "5 mm"; the expert interview says "around 5 to 6mm". Quote the spec line per product; `[needs client input]` for one brand-wide number.
- **Stride:** home "20% shorter stride length after 60"; Body Science "20% shorter stride after 50" (Menz et al.). Quote one with its page's wording, never mix.
- **Statistics** on home and Body Science (4 mm wider per decade after 40, 1.5–3 % muscle decline a year after 50, 50 % heel cushioning lost, 72 % wrong width, 30 % of Indians arch collapse, 30 % higher fall risk over 65, 40 % less ground feedback by 65, 1 in 3 over 65 with a toe deformity) are the brand's own, each with a named source on Body Science. Quote verbatim with the source the brand gives; add none.
- **"India's first footwear for the seasoned"** and "~500 million people over the age of 40" (Our Story): the brand's own claims, unverified. Use only as the brand's words; client to confirm before a pitch headline.
- **Medical line:** the FAQ says "we're a footwear brand, not a medical provider, so we're not able to make claims about specific conditions." The journal names conditions (diabetes, arthritis, plantar fasciitis, varicose veins). The preview must not promise relief from any condition. Customer reviews that mention pain or swelling may be quoted verbatim as reviews only.
- **Home testimonials:** 11 named quotes; several are from prototype testers ("on the test pairs for a few months", "handed me an early pair"), not buyers. Label them as tester feedback where the text says so. No star rating attaches to them.
- **Castle Grey reviews contain duplicates** (two near-identical "ordered it for my father, he is 68" reviews; "Goyalmayank" twice). The preview shows all 11, verbatim, in the page's own order, repeats included: removing them is the client's call (question 7), never ours; audit item (trust risk).
- **Price display bugs on live:** Ease pages show "MRP ₹0 0% off"; collection price filter reads "₹0 – ₹5,499". Audit items; the preview shows no MRP for Ease.
- **Delivery and payment:** standard delivery free (5–7 working days), Express ₹199 (3–4 days); COD carries a ₹199 non-refundable charge. "COD* & UPI Available" on product pages must keep the asterisk's condition next to it. Returns/exchange within 10 days of delivery, unused with tags, free reverse pickup; refunds 5–7 business days after QC. 90-day limited warranty against manufacturing defects. India only.
- **Company:** designed and marketed by Mymoai Care Private Limited (Gurgaon); manufactured by RKD Products Pvt Ltd (Noida); made in India. Contact hello@silwer.in, 8130346990 (WhatsApp).
- **Founders** (Our Story): Pranjal Singh (strategy and growth), Pravaal Singh (product and operations), Saahil Chopraa (brand and communications). No founder photos verified: client to confirm before use.
- **Experts quoted on home** (verbatim only): Dr. Rahul Tiwari (biomechanist, PhD Sports Science), Apurva Kulkarni (sports and exercise medicine specialist), Dr. Swaroop Patel (MBBS, MS, orthopaedic surgeon). Their photos: client to confirm use.
- **Journey numbers:** "18 months and 8 versions" (Our Story); the animated counters read 0 in the static HTML.
- **Not in the source:** an average rating across the store, total pairs sold, customer count, press, awards, retail stores. All `[needs client input]`.
- **Live offer:** the announcement bar reads "Use code FIRST500 to get ₹500 off your order" (seen 2026-11-21 in `audit/before/`). Its terms (minimum order, expiry, first order only?) are not in `source/`: show it only with `[needs client input]` for the terms.
- **Shop Women** on the home hero leads to a "coming soon" state; the music button ("Get in the groove") plays `Silwer_On_My_Feet.mp3` (2 MB, loaded on every home visit). The catalogue hero and tiles use two autoplay video clips (Shopify-hosted, ~23.6 MB on a phone); they are not downloaded into `source/assets/`.

## Client questions from the audit (copied from `design/CRO-SPEC.md` §2, 2026-11-21)

Each needs a visible `[needs client input]` in the preview until the client answers.

| # | Missing fact | Where it is needed | Client question |
|---|---|---|---|
| 1 | Size chart: foot length (cm) per UK/India size 6–11; width guidance | P6, footwear add-on | "Can you share the size chart with foot length in cm for each size, and how wide the toe box is?" |
| 2 | FIRST500 terms: minimum order, expiry, first order only, combinable with MRP discount | S1, P5, H7 | "What are the terms of FIRST500?" |
| 3 | Payment methods beyond COD and UPI (cards, net banking, wallets, EMI) | P12, S6 | "Which payment methods does checkout accept?" |
| 4 | Store-wide rating, pairs sold, customer count, press, awards | H6 (never invent) | "Is there any figure you want to publish (pairs sold, customers)?" |
| 5 | Founder photos and permission; expert photo permission | H8, H6 | "May we show founder and expert photos?" |
| 6 | Customer photos with reviews (reviews export) | P15 | "Can you export reviews with photos from the reviews app?" |
| 7 | Castle Grey review repeats: "Goyalmayank" × 2 + "mayank goyal" same text; two near-identical "ordered it for my father. He is 68" | P15, cards | "Can you remove the duplicate reviews?" |
| 8 | Ease MRP: live shows "MRP ₹0 · 0% off" | P5, cards | "Confirm Ease has no MRP (we will show ₹4,299 only)." |
| 9 | One heel-drop line (Active "5 mm" vs "up to 5 mm" vs interview "5 to 6mm"); stride stat "after 60" (home) vs "after 50" (Body Science) | P14, H5 | "Which wording is correct?" |
| 10 | Material names: lining bamboo vs lycra vs bamboo-lycra; insole open-cell PU vs high-elastic EVA | P14 | "Confirm the bill of materials." |
| 11 | "India's first footwear for the seasoned", "~500 million people over 40", "leading podiatrists… clinically backed" | H1, H5, C header | "Can you support these claims, or should we drop them?" |
| 12 | What is in the box (spare laces, insoles, bag) | P14 | "What comes in the box?" |
| 13 | Weight for sizes other than 8 | P14 | optional |
| 14 | Launch timing and prices for the women's range, Everyday and Arrive | S10, H3 | "Any dates or prices we may show?" |
| 15 | Newsletter and WhatsApp consent wording | H10, S5 | "What consent line should the sign-up carry?" |
| 16 | Whether live per-size stock ("8 left") may be shown | P6 | Default: do not show (never as urgency) |
| 17 | Pincode serviceability for free reverse pickup and Express | P11 | "Is there a pincode list or an API from your courier?" |
| 18 | Permission to cut the exploded-view photos into layers (the brand's own images; asked as a courtesy) | Home Teardown, Collection Side by Side | "May we cut the exploded-view photos into layers for the Teardown and Side by Side?" |
| 19 | Use of the three tester photos from the live catalogue page (see "Tester photos" above) | Collection tester notes | "May we show the three testers' photos from your catalogue page?" |
| 20 | Support hours: Contact page "Monday to Friday, 10am – 6pm"; Terms & Conditions and Privacy Policy "9:00 AM to 5:00 PM, Monday to Friday" (preview shows the Contact page's) | Footer, header menu | "Support hours: 10am–6pm (Contact page) or 9am–5pm (Terms, Privacy)?" |
| 21 | Substantiation for the health and function lines on the product pages: "keeping feet healthier and stronger", a low heel drop "reduces excessive load on your knees and forefoot, supporting a more natural gait", "keeping feet healthy, odour-free and strong", "reducing side-pressure and restoring your natural balance" (and the earlier cuts: ankle twists, slips and falls; rashes; joints, fatigue). The preview cuts each clause with "…" so the rest stays verbatim. The same lines are baked into the brand's infographic photo cards (exploded views, toe box, steadier landings, heel drop): Active shots 8, 9, 12, 13 ("reducing excess pressure on your feet and restoring balance", "stops bacteria growth and odour", "reducing excess impact on joints", "restoring your natural balance", "maintains natural alignment", "Most slips occur in the split second your heel lands…") and Ease shots 9, 10, 11 ("anti-bacterial layer", "keeps your foot perfectly stable and aligned", "restoring your natural balance", and "up to 5 mm" against the 4 mm spec). The preview leaves those cards out of the gallery (product fix round 2). One card stays in the Active gallery (shot 10, photo 9): it prints "superior grip whether you are walking, jogging or trekking, on a wet or dry surface", where the product text says only "superior grip" (a grip claim, not a health one; final review) | Product 6 Details (Design, Material), size guide (Wide Toe Box), Product 1 gallery (10 photos per pair) | "Health and function lines (load on knees, odour, balance, joints, falls, rashes), also printed on your infographic photo cards (exploded views, toe box, steadier landings, heel drop): can you share substantiation, or should they stay out? And may the outsole card's "on a wet or dry surface" grip line stay?" |

The footer's open-questions block (`preview/src/lib/brand.js` `openQuestions`) lists 20 of these: every row except 2 (FIRST500, held back with the offer itself, owner decision 3). Rows 18–20 added 2026-11-22 (collection close-out); row 21 added 2026-11-22 (product fix round 1). The footer's count is computed from the list.
- Also from the audit: the catalogue page says "leading podiatrists… clinically backed", but no podiatrist is named anywhere on the site and the FAQ disclaims medical claims. Do not repeat it (`audit/report/collection.md` C-9).

- **Live footer sign-up line** (not in the crawl text; recorded from the live DOM in `audit/cro-probe/live-dom-390.json` → footerText): "New arrivals, expert tips and exclusive offers for the seasoned." The preview's "Join the walk." uses it verbatim.
