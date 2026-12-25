# What the crawl could not establish — https://onlywhatsneeded.in

Everything here must be supplied by the client or left as a visible placeholder. Never fill it with invented facts.

- **Medium · Policies** — No shipping policy page found.
- **High · Product facts** — 6 products state no material. Do not invent materials; ask the client.
  <details><summary>6 refs</summary>

  - https://onlywhatsneeded.in/product/whey-protein
  - https://onlywhatsneeded.in/product/whey-protein-2
  - https://onlywhatsneeded.in/product/yeast-cocoa-1kg
  - https://onlywhatsneeded.in/product/plant-cocoa-1kg
  - https://onlywhatsneeded.in/product/whey-unflavoured-1kg-mix
  - https://onlywhatsneeded.in/product/whey-isolate-500g
  </details>
- **Medium · Product facts** — 7 products state no dimensions or size.
  <details><summary>7 refs</summary>

  - https://onlywhatsneeded.in/product/whey-protein
  - https://onlywhatsneeded.in/product/whey-protein-2
  - https://onlywhatsneeded.in/product/yeast-cocoa-1kg
  - https://onlywhatsneeded.in/product/plant-cocoa-1kg
  - https://onlywhatsneeded.in/product/whey-unflavoured-1kg-mix
  - https://onlywhatsneeded.in/product/whey-isolate-500g
  - https://onlywhatsneeded.in/product/metal-shaker
  </details>
- **Low · Accessibility** — 80 product images have no alt text.
- **Info · Not collected** — Reviews, ratings, stock levels, Instagram content and analytics are not in public storefront data. Testimonials must come from the client.

## Hand notes (stage 1 review, 2026-10-27)

- **High · Platform template leftovers: NOT facts.** The store runs on a shared Next.js commerce platform (Mosaic Wellness; images on `i.mscwlns.co`). Product page data carries fields from another brand's template: `pdp_desc` ("Be Bodywise Hair Gummies…"), `concern` ("androgenic alopecia"), `diagnosis*` (Hairfall), tags `ashwagandha, magnesium`. The crawler drops them from `products.json`. Never use them.
- **High · Auto-flags that don't apply.** "No material" and "no dimensions" come from the jewellery checks. For protein, the equivalent facts are protein per scoop, pack size, ingredients and test results, which are in the product names, highlights and `content/product__*.md`. Still missing: full nutrition panel as text (it's only inside label images), the scoop size in grams, servings per pack and the allergen statement. **[needs client input]**
- **Medium · Ratings and counts.** These are as shown on the live site (`products.json`: `rating`, `review_count`, `units_sold_label`): Whey Concentrate Cocoa ★4.5, 1,396 reviews (shared by the 500 g and 1 kg pages); Isolate ★4.6, 50; Plant ★4.1, 76; Unflavoured ★4.5, 94; Metal Shaker ★3.0, 31. **Yeast protein (new launch) has no rating yet.** Quote verbatim; never round up. Review text loads client-side and was not captured. Any quoted review needs the client's export.
- **Medium · Catalogue coverage.** We have 7 product pages. `/shop/all` also lists 7 more handles (shaker combos, 2 kg packs, `whey-unflavoured-1kg`, `whey-protein-3`) that aren't in the sitemap. Their names and prices are in the `/shop/all` card data only.
- **Medium · Duplicate PDPs.** `whey-protein` (500 g, ₹1,999, "99K units sold") and `whey-protein-2` (1 kg, ₹3,899, "59K") share one review pool. The nav and home grid link to `whey-protein-2`.
- **Low · Founder.** Revant Himatsingka (Food Pharmer), named as founder on `/pages/our-story` and as the blog author. Photos of him are the brand's own (hero, story). The legal entity in the footer is "Food Pharmer Thinkerss Pvt. Ltd."
- **Low · Co-creation numbers.** "255,036 people voted" (home, Plant Protein) and "84% of you voted for the name" (Our Story) are the brand's own claims. Quote them as stated, with the date if shown.
- **Info · Certifications** (WHO GMP, US FDA registration, 21 CFR Part 11, NABL labs) belong to the *partner facility* or labs, not the brand. Keep the attribution exactly as on `/pages/manufacturing-details` and `/pages/testing-proof`.
- **Info · Robots.** `/_next/*`, `/habit/*` and four `/product/*` utility pages are disallowed and were not fetched.
- **Medium · Shop All card data (added 2026-10-27).** `collections.json` → `shop-all.cards` now holds the live card name, price, rating and image for all 14 handles, from the /shop/all page data. 5 of them (`whey-protein` 500 g, `whey-protein-3` 2 kg, `yeast-cocoa-2kg`, `plant-cocoa-2kg`, `plant-cocoa-1kg-shaker-combo`) are in the page data but not in its default listing. Combo cards show a rating but no review count. `whey-unflavoured-1kg` is "(without lecithin)" at ₹3,399; `whey-unflavoured-1kg-mix` is ₹3,499.

- Payment line (hand note 2026-11-03): the live product page shows "UPI & Cards Accepted | 0 Extra Cost", "Use OWN Wallet and save 5%" and "or 3 Monthly Payments of ₹1,299 · BUY ON EMI" under the price. Captured as an image only: `audit/before/product-desktop.png` (2026-10-27). Not in the crawled text.
