# Only What's Needed: audit summary

Pages audited: home `/` (`home.md`), collection `/shop/all` (`collection.md`), product `/product/whey-protein-2` (`product.md`). Evidence: `audit/before/*.png`, `audit/lighthouse/live-*.json`, `source/`. Platform: Next.js commerce storefront (Mosaic Wellness) built from widgets, so fixes are framed as widget settings or custom components, not Shopify.

## For the founder (plain English)

1. You own a rare idea: food built by public vote, with every batch tested and every result public. Few brands can prove that.
2. The site hides that idea inside pictures. Headlines, test stamps, nutrition tables and reviews are mostly images, so Google and screen readers can't read them.
3. On a phone, your bestseller page is broken: it's squeezed sideways and the price and "Order Now" box are cut off.
4. On a phone, the main image takes 9 to 15 seconds to appear on every page (good is under 2.5 s).
5. Tracking scripts (Google Tag Manager, Facebook, Mixpanel, New Relic) slow the phone by up to about 1.2 seconds of frozen screen per page.
6. Shoppers can't easily tell whey, isolate, plant and yeast apart, or compare 500 g, 1 kg and 2 kg on value.
7. Delivery, cancellation and replacement promises are good but buried in policy pages.
8. The shop page has no heading, no message and no filters; some packs (the 500 g whey, 2 kg packs) don't show.
9. The fixes are mostly layout, ordering and loading, not new content. Your proof is already there.

## Top 10 fixes

| # | Fix | Cites | Impact | Effort |
|---|---|---|---|---|
| 1 | Fix the mobile PDP: stack gallery above buy box at <768 px, no horizontal scroll | P-1 | ●●●●● | ● (CSS) |
| 2 | Hero/LCP images eager + `fetchpriority="high"` + sized WebP on all 3 pages; pack shot (not video) as PDP tile 1 | H-1, H-2, C-1, P-2 | ●●●●● | ●● |
| 3 | Defer GTM, Facebook, Mixpanel, New Relic to idle; trim unused JS (~545 KiB per page) | H-12, P-6, C-11 | ●●●● | ●● |
| 4 | Delivery, cancellation and replacement line under every "Order Now" and on home | H-6, P-3 | ●●●● | ● (ETA needs client) |
| 5 | One big "Batch report" block (7 tests + links) after the PDP buy box and on home | H-4, P-7 | ●●●● | ●● |
| 6 | Live-text hero with a real H1 ("Food meets democracy." / the yeast line) over a clean photo | H-3, H-7 | ●●●● | ●● |
| 7 | Comparable product cards: short name, protein/scoop + size chips, ₹/kg, "★x · N reviews" verbatim | H-8, C-4, P-9 | ●●●● | ●● (custom card) |
| 8 | "Which protein is mine?" chooser (concentrate / isolate / plant / yeast) on home and shop | H-5, C-8 | ●●● | ●● |
| 9 | Shop page: H1 + one-line intro, all SKUs visible (or size-grouped), normal page scroll, no CLS | C-2, C-3, C-5, C-6 | ●●● | ●● |
| 10 | SEO hygiene: unique PDP titles/metas, OG images, H1s, alt on gallery tiles, nutrition as text, zoom enabled | P-4, P-5, P-13, H-10, H-11, C-10, S-1 | ●●● | ●● |

Impact ● = small, ●●●●● = large (judged from the evidence; no traffic or revenue data available). Effort ● = hours, ●●● = days.

## Sitewide issues (not page-specific)

| ID | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| S-1 | High | Product metas are templated and some are wrong: the unflavoured whey meta says "24g Plant Protein Powder: Coffee ... 8 rigorous tests"; the metal shaker meta describes whey protein | `source/pages.json` (`/product/whey-unflavoured-1kg-mix`, `/product/metal-shaker`) | Write one meta per PDP from its own highlights |
| S-2 | Medium | No H1 on home, shop, our story, testing, manufacturing, FAQs, engage pages; engage pages share the title "Only What's Needed - Let's Build Together"; `/referral` has no title | `source/pages.json` | Add an H1 and a unique title per route in the page SEO config |
| S-3 | Medium | No shipping policy page; delivery facts exist only inside the T&C | `source/missing.md`; `content/terms-and-conditions.md` | Add `/shipping-policy` (delivery areas, ETA, charges) **[needs client input]**; link it in the footer and near CTAs |
| S-4 | Medium | Viewport disables zoom and is duplicated on every page | Lighthouse `meta-viewport` (all 6 reports) | One viewport tag, zoom allowed |
| S-5 | Low | The Terms of Service text reads as a generic platform template (mentions "Pharmaceutical Drugs" and "Online Doctor" consultations) | `content/terms-and-conditions.md` | Client and legal to review and replace with brand-specific terms |
| S-6 | Low | Footer: copyright "© 2025", low-contrast grey text, unlabeled logo link, Instagram linked twice | Lighthouse `color-contrast`, `link-name`; `home-mobile.png` | Update year, darken text, add `aria-label`, de-duplicate |

## What to keep (the redesign must preserve these)

| Keep | Why | Where |
|---|---|---|
| "Food meets democracy." and the co-creation story with real vote numbers ("255,036 people voted for this.", "84% of you voted for the name") | The brand's unique idea | `content/home.md`, `content/pages__our-story.md`, `home-desktop.png` |
| The 7 tests and "Every batch tested. Every result public", with clickable results per test | Strongest trust asset in the category | `TEST_RESULTS` widget; `content/pages__testing-proof.md` |
| The plain-spoken monospace "lab report" voice ("Proof Over Promises.", "Nothing to hide.", wet vs dry basis honesty) | Distinctive, anti-marketing tone | `home-desktop.png`, `product-desktop.png` |
| Pastel pouch colour coding and front-of-pack label photography | The packs are the brand | `collection-desktop.png`, `source/contact-sheet.jpg` |
| Founder-led real imagery: factory tour video, lab photos, "Real Feedback" street-tasting reels | Authentic proof, not stock | `home-desktop.png`, `product-desktop.png` |
| Partner facility attribution exactly as stated (GMP-certified partner facility, DSIR-certified lab; NABL-accredited labs like Eurofins) | Accuracy of claims | `home-desktop.png`; `content/pages__manufacturing-details.md`, `pages__testing-proof.md` |
| 3-step variant picker (type, flavour, size) and "ADD" on every card | Clear and fast path to cart | `product-desktop.png`, `collection-desktop.png` |
| EMI + UPI line, and the 10-question PDP FAQ | Removes price and safety doubts | `product-desktop.png`, `product-mobile.png` |
| OWN Rules (label front-of-pack, larger than FSSAI minimum; packaging never green to imply health) | Brand principles worth a section | `content/pages__our-story.md` |
| Live ratings quoted verbatim (★4.5 · 1,396 etc.), never rounded | Fact rule | `products.json`, `missing.md` |

## Benchmark (checked 2026-10-27, homepages via WebFetch)

| Pattern | Only What's Needed (now) | The Whole Truth (India) · thewholetruthfoods.com | Transparent Labs (US) · transparentlabs.com | Ritual (US) · ritual.com |
|---|---|---|---|---|
| Hero message | Text baked into an image; no H1 | Live text: "We're re-building the world's trust in food." | Live text: "Hold your supplements to a higher standard." + "Shop Supplements" and a quiz CTA | Live text, sale-led this week |
| Transparency as a feature | 7 tests, results per test (PDP only, small tiles) | "we declare each and every ingredient, proudly, upfront"; test reports linked; "#nothingtohide" | "3rd-Party Lab Tested", "View All Tests", "100% Label Transparency" | "100% Ingredients Made Traceable"; "'Clean' isn't clear enough. We're traceable." |
| Factory / process | Factory video + GMP partner banner | A virtual factory tour ("step into our bada barkhana") as the hero CTA | Certification line (Informed Choice / Informed Protein) | "Check Our Ingredients" supply-chain page |
| Choosing help | None | Category split by need (24g vs 15g protein powders) | "Find my Supplement Routine" quiz; goal-based nav (Build Muscle & Recover...) | Life-stage nav (Daily Health, Pregnancy, Perimenopause) |
| Social proof | Stars without counts on cards | Testimonials, press, "wall of infinite love" | Review counts per product (e.g., 8,167 on Whey Protein Isolate); "58,934 Verified 5 Star Reviews" | Testimonials, B Corp, clinical study investment |
| Shipping / payment | Not shown outside policy pages | UPI, Paytm, cards, "Cash On Delivery too" | "Free USA Shipping Over $99" | Country selector; reviews and return policy linked |

**Takeaways for the direction:** (1) put the proof in live text in the hero, as all three do; (2) make the batch report a destination you can browse, the way The Whole Truth treats its factory tour and Ritual its traceability page; (3) add a "which one is mine" path (Transparent Labs' quiz, The Whole Truth's 24g/15g split); (4) show review counts and the shipping promise on cards and near the CTA. OWN's edge over all three is the public vote: none of them lets customers decide the product.
