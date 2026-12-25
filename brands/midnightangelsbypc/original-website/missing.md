# What the crawl could not establish — https://midnightangelsbypc.com

Everything here must be supplied by the client or left as a visible placeholder. Never fill it with invented facts.


## Hand notes (2026-11-15, read these first)

- **"248 products state no material" is a false alarm.** The crawler's check looks for jewellery materials. 246 of 252 descriptions name a fabric, e.g. "Material: Pure Cotton lycra (top) | Cotton Rayon (bottom)". Quote fabrics only from `products.json`.
- **No ₹0 items.** Exclude `personalise-your-nightwear` (₹250, type `OPTIONS_HIDDEN_PRODUCT`: an app add-on, not a product). Real prices: ₹720–₹15,000, median ₹1,850. Core women's sleepwear: ₹1,450–₹3,500.
- **Collections:** 175, of which 77 are truly empty after the repair run (old sales, 999 Club, seasonal). Exclude utility collections from curation: `reelup-do-not-delete`, `same-day-delivery-delhi-ncr`, `for-chidambra`, `gift-cards`, every sale / clearance / 999 Club collection.
- **Reviews:** the storefront shows a review widget; the chosen product shows "1 review". No star ratings in the data. Quote only verbatim; no aggregate rating may be invented. `pages/happy-customers` is empty (2 words).
- **Verified brand facts (pages__about-us.md):** EST. 2017; founded by 2 sisters, Parina Chugh and Punya Chugh; featured on Season 2 of Shark Tank India; "Started with only 1500/- rupees"; "over 100K+ happy and fun customers" (brand's own claim, quote as theirs); "MADE IN INDIA"; "entirely handmade"; registered name MIDNIGHT ANGELS BY PC®, company NIGHT ANGELS BY PC.
- **Store promises (site-wide cart and product text):** free shipping on all prepaid orders; free shipping on COD above ₹2,000; easy exchange/return within 15 days; no return on Sale, 999 Club, personalised or already-exchanged items; size-only exchange with a ₹100 per product reverse-pickup charge. Full terms: `policies__refund-policy.md`, `pages__faqs.md`.
- **Sizes:** T-shirt PJs run S–3XL (body chest 32–34 in to 52–54 in). The lead list called the brand "plus-size": the data shows an extended size range up to 3XL, not a plus-size positioning. Don't call it plus-size.
- **Photos:** the filenames of 107 products contain `caimera-` or `generated_`, which suggests AI-generated model photos. **Unverified**; the contact sheet shows bright, sunny lifestyle scenes (Italian coast, beach, cafés) for the T-shirt PJs and studio or living-room shots for older lines. Do not mention AI imagery in the pitch without checking with Sarthak.
- **Celebrity mentions:** "SPOTTED in Bigg Boss House", "Shop Ashnoor Kaur's Bigg Boss look", "Shop Priyanka's look". Quote only these collection names; no endorsement claims beyond them.
- **Chosen pages:** collection `all-sleepwear-women` (menu "FOR HER", 77 products, all available, ₹1,450–₹3,500, holds both the new T-shirt PJs and the classic printed sets); product `pretty-gangsta-tshirt-pjs-by-pc` (₹1,799, core T-shirt PJs by PC line, most photos in the line at 12, in 11 collections, sizes S–3XL, 1 review; page fetched by hand into `content/`).

- **High · Product facts** — 248 products state no material. Do not invent materials; ask the client.
  <details><summary>248 refs</summary>

  - https://midnightangelsbypc.com/products/comfort-sweatshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/par-la-mer-sweatshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/spice-it-up-sweatshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/mama-mia-sweatshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/too-short-to-care-sweatshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/santa-nightwear-ho-ho-ho-xmas
  - https://midnightangelsbypc.com/products/checks-nightwear-ho-ho-ho-xmas
  - https://midnightangelsbypc.com/products/snowflakes-nightwear-ho-ho-ho-xmas
  - https://midnightangelsbypc.com/products/snow-man-nightwear-ho-ho-ho-xmas
  - https://midnightangelsbypc.com/products/merry-christmas-nightwear-ho-ho-ho-xmas
  - https://midnightangelsbypc.com/products/bows-nightwear-ho-ho-ho-xmas
  - https://midnightangelsbypc.com/products/blue-frill-velvet-nightwear
  - https://midnightangelsbypc.com/products/mehroon-frill-velvet-nightwear
  - https://midnightangelsbypc.com/products/mehroon-lace-velvet-nightwear
  - https://midnightangelsbypc.com/products/black-frill-velvet-nightwear
  - https://midnightangelsbypc.com/products/chic-bow-black-velvet-nightwear-women
  - https://midnightangelsbypc.com/products/full-of-ocean-sweatshirt-set-extrovert-b-women
  - https://midnightangelsbypc.com/products/hot-mommy-club-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/aperol-spritz-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/lucky-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/vitamin-sea-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/pasta-club-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/good-vibes-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/doggos-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/silly-sicily-polkas-nightwear-brown
  - https://midnightangelsbypc.com/products/silly-sicily-polkas-nightwear-white
  - https://midnightangelsbypc.com/products/silly-sicily-polkas-nightwear-pink
  - https://midnightangelsbypc.com/products/silly-sicily-polkas-nightwear-black
  - https://midnightangelsbypc.com/products/more-amore-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/sardines-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/soft-girl-era-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/pretty-gangsta-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/baddie-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/mon-cheri-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/amalfi-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/sea-summer-kid-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/sky-blue-satin-co-rd-set-women
  - https://midnightangelsbypc.com/products/black-satin-co-rd-set-women
  - https://midnightangelsbypc.com/products/classic-satin-nightwear
  - https://midnightangelsbypc.com/products/sea-summer-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/more-amore-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/pretty-gangsta-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/sardines-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/amalfi-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/baddie-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/stripes-heart-kids-nightwear
  - https://midnightangelsbypc.com/products/summer-girl-kids-nightwear
  - https://midnightangelsbypc.com/products/sea-blues-kids-nightwear
  - https://midnightangelsbypc.com/products/pinkiest-bows-kids-nightwear
  - https://midnightangelsbypc.com/products/lilac-bows-kids-nightwear
  - https://midnightangelsbypc.com/products/luxe-style-kids-nightwear
  - https://midnightangelsbypc.com/products/limone-lemon-kids-nightwear
  - https://midnightangelsbypc.com/products/luxe-style-nightwear
  - https://midnightangelsbypc.com/products/stripes-heart-nightwear
  - https://midnightangelsbypc.com/products/lilac-bows-nightwear
  - https://midnightangelsbypc.com/products/sea-blues-nightwear
  - https://midnightangelsbypc.com/products/summer-girl-nightwear
  - https://midnightangelsbypc.com/products/pinkest-bows-nightwear
  - https://midnightangelsbypc.com/products/limone-lemon-nightwear
  - https://midnightangelsbypc.com/products/classic-black-cotton-nightwear-men
  </details>
- **Medium · Product facts** — 55 products state no dimensions or size.
  <details><summary>55 refs</summary>

  - https://midnightangelsbypc.com/products/blue-frill-velvet-nightwear
  - https://midnightangelsbypc.com/products/mehroon-frill-velvet-nightwear
  - https://midnightangelsbypc.com/products/mehroon-lace-velvet-nightwear
  - https://midnightangelsbypc.com/products/black-frill-velvet-nightwear
  - https://midnightangelsbypc.com/products/chic-bow-black-velvet-nightwear-women
  - https://midnightangelsbypc.com/products/more-amore-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/sardines-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/soft-girl-era-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/pretty-gangsta-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/baddie-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/mon-cheri-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/amalfi-kids-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/sea-summer-kid-tshirt-pjs-by-pc
  - https://midnightangelsbypc.com/products/soft-blue-hues-couple-nightwear
  - https://midnightangelsbypc.com/products/polka-couple-nightwear
  - https://midnightangelsbypc.com/products/evil-eye-couple-nightwear
  - https://midnightangelsbypc.com/products/la-dolce-vita-couple-nightwear
  - https://midnightangelsbypc.com/products/yapper-listener-couple-nightwear
  - https://midnightangelsbypc.com/products/amour-love-couple-nightwear
  - https://midnightangelsbypc.com/products/red-gingham-couple-nightwear
  - https://midnightangelsbypc.com/products/blue-gingham-couple-nightwear
  - https://midnightangelsbypc.com/products/mehroon-velvet-couple-nightwear-1
  - https://midnightangelsbypc.com/products/navy-blue-butterfly-velvet-nightwear-women
  - https://midnightangelsbypc.com/products/bows-short-set-dazzle-women
  - https://midnightangelsbypc.com/products/black-velvet-pink-bow-string-nightwear-women
  - https://midnightangelsbypc.com/products/love-lilac-crop-tracksuit
  - https://midnightangelsbypc.com/products/love-pink-crop-tracksuit
  - https://midnightangelsbypc.com/products/love-crop-track-suit
  - https://midnightangelsbypc.com/products/boss-babe-short-set
  - https://midnightangelsbypc.com/products/butterfly-satin-nightwear
  - https://midnightangelsbypc.com/products/silver-butterfly-velvet-nightwear-women
  - https://midnightangelsbypc.com/products/abstract-co-ord-set-men
  - https://midnightangelsbypc.com/products/skylo-co-ord-set-men
  - https://midnightangelsbypc.com/products/leopard-co-ord-set-men
  - https://midnightangelsbypc.com/products/trippy-slay-co-ord-set-men
  - https://midnightangelsbypc.com/products/master-co-ord-set-men
  - https://midnightangelsbypc.com/products/glitch-co-ord-set-men
  - https://midnightangelsbypc.com/products/stripes-co-ord-set-men
  - https://midnightangelsbypc.com/products/italia-co-ord-set-men
  - https://midnightangelsbypc.com/products/monday-blues-co-ord-set-men
  - https://midnightangelsbypc.com/products/magic-mushroom-co-ord-set-men
  - https://midnightangelsbypc.com/products/personalise-your-nightwear
  - https://midnightangelsbypc.com/products/black-satin-couple-nightwear
  - https://midnightangelsbypc.com/products/cream-satin-couple-nightwear
  - https://midnightangelsbypc.com/products/sky-blue-satin-couple-nightwear
  - https://midnightangelsbypc.com/products/royal-blue-satin-couple-nightwear
  - https://midnightangelsbypc.com/products/mehroon-satin-couple-nightwear
  - https://midnightangelsbypc.com/products/blue-velvet-couple-nightwear
  - https://midnightangelsbypc.com/products/black-velvet-couple-nightwear
  - https://midnightangelsbypc.com/products/classic-black-cotton-couple-nightwear
  - https://midnightangelsbypc.com/products/mehroon-velvet-nightwear-women
  - https://midnightangelsbypc.com/products/blue-velvet-nightwear-women
  - https://midnightangelsbypc.com/products/black-velvet-butterfly-nightwear
  - https://midnightangelsbypc.com/products/teal-velvet-pyjama-set
  - https://midnightangelsbypc.com/products/butterfly-nightwear
  </details>
- **Low · Accessibility** — 1389 product images have no alt text.
- **Info · Not collected** — Reviews, ratings, stock levels, Instagram content and analytics are not in public storefront data. Testimonials must come from the client.

## Client questions from the audit (2026-11-15, see `design/CRO-SPEC.md` §2)

- **High · Policy** — COD shipping conflict: cart says "FREE SHIPPING on COD orders above 2000/-"; `policies__shipping-policy.md` says COD is "extra 150/- per total order". Which is current?
- **High · Policy** — "Easy returns" vs refunds as store credit only (6 months), ₹100 deduction per product, and exchange marked "[CURRENTLY UNAVAILABLE]" on the product page. Confirm the wording to show under the button.
- **High · Reviews** — the same "214 reviews" appears on 19 unrelated home cards; are reviews grouped across products? Not used in the preview. A Judge.me export is needed for any proof beyond the visible verbatim reviews.
- **Medium · Payment** — which payment marks to show (UPI, cards, net banking, wallets); crawl has only "Payment methods" icons.
- **Medium · Contact** — one support WhatsApp and one email (site uses +91 7428384525, +91 8851202616, +91 9871584456, 9560474940; help@, info@, bulk@, world@, punya@ and info@nightangelsbypc.com).
- **Medium · Delivery** — any dispatch-within-N-days promise beyond the 5–7 working-day delivery window; no pincode data.
- **Medium · Founders** — founder photo, a verbatim founder line and a Shark Tank episode link or clip for home.
- **Low · Fit** — model height (only "MODEL IS WEARING SIZE SMALL" is stated).
- **Low · Copy** — "Limited Edition drop": run size, or drop the phrase.
- **Low · Capture** — consent wording for email sign-up; show `FLAT150` as the reward?
- **High · Policy** — Sale and customised items: return as store credit (refund policy) or no return at all (return form)? (`policies__refund-policy.md` vs `pages__exchange-or-return-form.md`; marked `[confirm]` in the preview.)
- **Low · Policy** — shipping policy still mentions Covid-19 and lockdowns.
- **Low · Social** — Instagram follower count with a date, if wanted as proof.
