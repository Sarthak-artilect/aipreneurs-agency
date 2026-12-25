# What the crawl could not establish — https://www.mishmashnaturals.com

Everything here must be supplied by the client or left as a visible placeholder. Never fill it with invented facts.

- **Medium · FAQ** — No FAQ page found.
- **High · Product copy** — 1 of 127 products have little or no description.
  <details><summary>1 refs</summary>

  - https://www.mishmashnaturals.com/products/gift-wrap
  </details>
- **High · Product facts** — 4 products state no material. Do not invent materials; ask the client.
  <details><summary>4 refs</summary>

  - https://www.mishmashnaturals.com/products/get-one-travel-kit-or-any-one-sunscreen-worth-699-for-free
  - https://www.mishmashnaturals.com/products/personalized-pouch-b2g2
  - https://www.mishmashnaturals.com/products/gift-wrap
  - https://www.mishmashnaturals.com/products/personalized-pouch
  </details>
- **Medium · Product facts** — 7 products state no dimensions or size.
  <details><summary>7 refs</summary>

  - https://www.mishmashnaturals.com/products/get-one-travel-kit-or-any-one-sunscreen-worth-699-for-free
  - https://www.mishmashnaturals.com/products/personalized-pouch-b2g2
  - https://www.mishmashnaturals.com/products/gift-wrap
  - https://www.mishmashnaturals.com/products/coral-red-natural-lip-balm
  - https://www.mishmashnaturals.com/products/personalized-pouch
  - https://www.mishmashnaturals.com/products/gift-wrap-option
  - https://www.mishmashnaturals.com/products/natural-blush-highlighter-kids
  </details>
- **Low · Accessibility** — 1440 product images have no alt text.
- **Info · Not collected** — Reviews, ratings, stock levels, Instagram content and analytics are not in public storefront data. Testimonials must come from the client.

## Hand notes (lead session, 2026-11-21)

Checked after the crawl. Each line says what may be used and how.

| # | Topic | What the data shows | Rule for the preview |
|---|---|---|---|
| 1 | **Catalogue is padded with offer copies** | 127 products, but only ~74 are not offer or duplicate SKUs (B1G3, B2G2, "99", "-copy", Free Gift, Special Offer @999, Buy 2 at ₹750, gift wrap ₹50). 40 of 127 are unavailable. The "5% taxes" collection (49) is an internal list. | Curate from real products only. Never show an offer duplicate as its own product. |
| 2 | **Product page cap missed the best-sellers** | The crawl's 12 product pages were mostly single lip products. 15 best-seller pages (the 5 big combos, Complete Beauty Kit, Natural Beauty Trio, 7 personal-care items, Personalised Pouch) were fetched by hand the same day; rows carry `refetch: true` in `pages.json`. | Read `content/products__*.md` for these; the feed has no ingredients or ratings. |
| 3 | **Two review counts on one page** | Every product page shows a badge count and a rating count that disagree: Natural Radiance "193 reviews" next to "4.9 (310 Reviews)"; Kids Makeup Set with Pouch "58 reviews" vs "4.7 (137)"; others similar. Reviews app: Air Reviews. | Quote the rating and the count shown in product cards ("4.9 (310)") verbatim, per product, and mark "client to confirm which count is current". No store-wide average. |
| 4 | **Age range conflicts** | Home, "5 Reasons Why", funding article: **3–14**. Product pages: **3–12 yrs** (33×). About and founder story: **3+ / 3 and up**. | Product page: the product's own "3–12 yrs". Home and brand copy: "3–14". Never mix them in one view; client to confirm. |
| 5 | **Free shipping threshold conflicts** | Policy: "Free shipping and Free delivery on all orders within India". Offer pages' bar: "Free shipping above ₹499". Product page: "Enjoy Free Shipping on your order". | Use the policy line; mark the ₹499 threshold "client to confirm". |
| 6 | **Free gift** | "Free Gift worth ₹699 on all orders above ₹1499" (announcement bar, product pages). Gift SKUs: "Free Gift Daily Use Sunscreen SPF 30 worth ₹699", "Get One Travel Kit or any one Sunscreen worth ₹699 for FREE!" | Usable verbatim as a current offer; mark "offer terms: client to confirm" and no countdown. |
| 7 | **Returns** | Non-returnable once opened; exchange only if damaged or expired, reported within 48 hrs. Dispatch 1–2 business days; delivery 5–7 working days, up to 10 for remote areas. | State it plainly near the buy button; do not soften it into "easy returns". |
| 8 | **Safety claims (strong, brand's own)** | "Safe even if accidentally ingested", "Edible-safe ingredients", "No skin irritation or redness", "Approved by Ayush Mantralaya", "Ayush Certified", "Doctor Approved", "Derma-tested", "Dermatologist-tested & parent-approved", "100% Natural". FAQ: "the manufacturing facility is certified by the Department of AYUSH". | Verbatim only, attributed to the brand, never strengthened. Prefer the FAQ's precise AYUSH wording. "Clinically proven" or "no reaction ever" must never appear. |
| 9 | **"No Dyes & Fragrances" vs ingredients** | Product badge row says "No Dyes & Fragrances"; ingredients list "Natural Food Grade Color", "Strawberry Oil", "Fruity gloss". | Do not use "No dyes" or "fragrance-free". Use "No parabens, sulphates or talc" (listed consistently). |
| 10 | **"India's first"** | Product images and the funding article: "India's 1st Ayurvedic Kids Beauty & Kids Care" / "India's first Ayurvedic beauty and self-care brand focused on children aged 3–14". | Not as a headline; if used, verbatim with "client to confirm". |
| 11 | **Shark Tank** | "As Seen on Shark Tank India" (bar, title tag, badge on almost every product photo). No season or episode stated; no deal mentioned. | "As seen on Shark Tank India" verbatim. Season, episode and deal outcome: client input. |
| 12 | **Experts** | Home: Dr. Era Singh "Director & Practising Consultant at Guru Kripa Clinic"; product pages: "Ayurveda Consultant (BAMS), 40 yrs Experience". Dr. S.P. Singh (BAMS, previous founder Nagarjuna Pharmaceutical, 40 yrs); Dr. Umesh Aggarwal (MD-Ayurveda, BAMS, Ex-President NIMA, 37 yrs). | Names and the home-page credentials verbatim; Dr. Era Singh's two descriptions conflict, client to confirm. No quotes are attributed to them on the site: never write one. |
| 13 | **Customer count** | "Join 5,000+ Moms who chose gentle care for their kids" (home). | Brand's own figure, verbatim, once. Never scale it up. |
| 14 | **Founders and funding** | Founder story: Kanika; daughter Mishka is "the MISH in Mishmash". Funding article (20 Sep 2025): founded by Kanika Singh Chopda, Labdhi Chopda and Aditi Chaturvedi; ₹2.4 Cr pre-seed from Inflection Point Ventures, IIT Delhi Angels Network and 37 other angels; Raipur. | Usable. Founder photo: none identified; placeholder unless found by live filename (mark "client to confirm"). |
| 15 | **Events** | Previous events page: Carousel Co (Hyderabad), Humpy Bumpy (Indore), KidTown Fair (WTC Mumbai), Sunday Soul Sante (Bangalore), 2024. "KSP Awards 2022 Runner-Up" belongs to the **event organiser**, not Mishmash. | Events usable as "Real moments from our stall". Never present the KSP award as Mishmash's. |
| 16 | **Testimonials on home** | Six "<child>'s mother says" quotes (Naisha, Yamee, Saksham, Riya, Meher, Reyansh) and one named review on the product page (Taruni Singh). | Verbatim with the names as shown. No new quotes. |
| 17 | **Photos carry baked-in text** | Almost every product photo has a Shark Tank badge and "India's 1st Ayurvedic…" tag; offer SKUs have "BUY 4 @575" art. Clean shots: pastel pedestal staging (pink, lilac, mint, peach) and personal-care bottles with illustrated kids. | Prefer clean gallery frames (2nd–nth images); never show offer art outside its offer. Product cut-outs, if a concept needs them, are made locally before the cloud run. |
| 18 | **Contact** | Customer care Monday to Saturday, 10 am to 6 pm; customercare@mishmashnaturals.com; +91 8602060608. | Usable. |
| 19 | **Payment** | Checkout is GoKwik (plus Simpl); product type "PPCOD" on many SKUs. No COD terms found in the crawl. | COD and its terms: client input. |

## Audit additions (stage 3, 2026-11-21)

Found by the live audit (`audit/report/*.md`, `audit/cro-probe/live-*.json`). Each becomes a visible placeholder or a client question; see `design/CRO-SPEC.md` §2.

| # | Topic | What the audit found | Rule for the preview |
|---|---|---|---|
| A1 | **Gift value conflict, live today** | Bar and product page: "Free Gift worth ₹699 on purchase above ₹1499". Home hero video frame, product banner and collection banner: "₹599" / "Rs.599". Both values appear in the same first phone screen on home and product. | Show the gift once, in live text, with "offer terms: client to confirm"; never bake a value into an image. |
| A2 | **Hidden second review count** | Product page DOM has a hidden Judge.me badge "193 reviews"; the visible Air Reviews widget says "4.9 (310 Reviews)", distribution 271/34/5/0/0; JSON-LD reviewCount 310. | Quote 310 as shown; client to confirm and remove the hidden badge. |
| A3 | **Shark Tank season in meta only** | Home meta description: "Featured on Shark Tank India Season 5". No visible page states a season. | "As Seen on Shark Tank India" only, until the client confirms the season. |
| A4 | **Payment methods** | No payment marks or UPI/COD/card text on any page; checkout is GoKwik + Flexype. | Payment marks and any COD line: client input. |
| A5 | **No WhatsApp** | No `wa.me` link anywhere; footer phone and email are plain text (not tappable). | WhatsApp number: client input; phone/email as tappable links. |
| A6 | **Offer SKU priced against its title** | "Buy 2 Scalp Protection Mild Shampoo at ₹750" and "Buy 2 Oil Based Body Wash at ₹750" are priced ₹550 in `products.json` and on the cards. | Do not show; client to confirm the price. |
| A7 | **Stale festive campaign** | Collection banner: "Happy Ganesh Chaturthi · Happy Navratri · ARE YOU KIDDING SALE · UPTO 46% OFF + FREE GIFTS WORTH ₹599" (audit date 21 Nov). | Do not reuse; ask whether the sale is still on. |
| A8 | **Natural Radiance contents** | "What's Inside" names one gloss ("Vanilla Lip Gloss") and an unnamed "Lipgloss" (gallery labels it Strawberry); "2x Lip Gloss - 12 ml" does not say each or total; gallery image `eyeshadow_may_vary.png`. | Use the gallery's labels only with "client to confirm"; no shade swatches until supplied. |
| A9 | **Template leak** | FAQ Q1 on 13 of the 27 crawled product pages: "Are Mishmash Naturals products truly Ayurvedic? Beauty-Temp" (also in the FAQPage schema on Natural Radiance). | Quote the question without "Beauty-Temp". |
| A10 | **"Bestseller" badge has no source** | Shown on 21/36 home cards, 6/21 collection cards, 10/12 product-rail cards; no product is tagged as one in `products.json`. | Use "Bestseller" only for members of the store's own Best Sellers collection, client to confirm. |
| A11 | **Unavailable products still offered** | The bar's gift link goes to `mishmash-naturals-kids-magical-makeup-with-pouch` (sold out); the product page's "You may also like" shows "All-in-one Beauty Kit with Pouch" (sold out) with an active Add to bag. | Never show a sold-out product with an active add; link offers to their terms. |
