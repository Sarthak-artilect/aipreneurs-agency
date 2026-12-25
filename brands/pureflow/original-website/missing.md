# What the crawl could not establish — https://www.pureflowtape.com

Everything here must be supplied by the client or left as a visible placeholder. Never fill it with invented facts.

- **High · Brand story** — No About / Our Story page found. Founder story must come from the client or Instagram, not be written from scratch.
- **High · Product facts** — 9 products state no material. Do not invent materials; ask the client.
  <details><summary>9 refs</summary>

  - https://www.pureflowtape.com/products/purple-grid-pillow
  - https://www.pureflowtape.com/products/pureflow-junior-nasal-strips
  - https://www.pureflowtape.com/products/pureflow-magnesium-body-lotion
  - https://www.pureflowtape.com/products/deep-sleep-pillow-by-pureflow
  - https://www.pureflowtape.com/products/diwali-sleep-bundle
  - https://www.pureflowtape.com/products/deep-sleep-mask-by-pureflow
  - https://www.pureflowtape.com/products/pureflow-nasal-strips
  - https://www.pureflowtape.com/products/pureflow-mouth-tape
  - https://www.pureflowtape.com/products/pureflow-nasal-strips-classic
  </details>
- **Medium · Product facts** — 9 products state no dimensions or size.
  <details><summary>9 refs</summary>

  - https://www.pureflowtape.com/products/purple-grid-pillow
  - https://www.pureflowtape.com/products/pureflow-junior-nasal-strips
  - https://www.pureflowtape.com/products/pureflow-magnesium-body-lotion
  - https://www.pureflowtape.com/products/deep-sleep-pillow-by-pureflow
  - https://www.pureflowtape.com/products/diwali-sleep-bundle
  - https://www.pureflowtape.com/products/deep-sleep-mask-by-pureflow
  - https://www.pureflowtape.com/products/pureflow-nasal-strips
  - https://www.pureflowtape.com/products/pureflow-mouth-tape
  - https://www.pureflowtape.com/products/pureflow-nasal-strips-classic
  </details>
- **Low · Accessibility** — 85 product images have no alt text.
- **Medium · Crawl** — 1 pages failed to load.
  <details><summary>1 refs</summary>

  - https://www.pureflowtape.com/customer_authentication/redirect (406)
  </details>
- **Info · Not collected** — Reviews, ratings, stock levels, Instagram content and analytics are not in public storefront data. Testimonials must come from the client.

---

## Hand notes (added 2026-11-15, after reading the crawl)

Checked: `navigation.json` has a header and footer menu · all 9 product pages were fetched · no ₹0 items in the catalogue.

### Claims and proof: quote verbatim as the brand's words, never restate as fact
| Item | What the source says | Rule for the preview |
|---|---|---|
| Oxygen claim vs own test | Product page: "up to 47% more oxygen with every breath". Their own published test (36 adults, `content/blogs__news__we-tested-our-nasal-strips-on-36-people…md`): +38.5% peak nasal inspiratory flow, +28.4% minimum nasal cross-sectional area, −27.8% nasal resistance, 97.2% attached after 8 hours, 0 moderate/severe skin reactions. The article states it was internal, not a clinical trial, not independent, not peer reviewed. | **Conflict.** Use the test numbers with their stated limits. The 47% figure needs a source from the client: `[needs client input]`. |
| Regulatory | Product pages: "CDSCO Approved". FAQ: "officially registered medical devices in India", ISO-certified facility, RoHS. No registration or licence number is shown. | Quote the brand's wording once; registration number is `[needs client input]`. |
| Conditions named | Home symptom finder: snoring, blocked nose, sleep apnea, nasal polyps, allergies, "Bad Jawline and Facial Structure", neck and shoulder pain. | Medical conditions: keep the brand's labels only, add no treatment promise. Flag to the client as a compliance risk in the audit. |
| Doctor quotes | 3 named doctors and 1 "Wellness Expert", with photos (home and product pages). | Verbatim only (the live copy has typos: "too make", "continous"; fix needs client sign-off). Consent and affiliation: client to confirm. |
| "Trusted by millions" | Home hero. | Brand's claim, unverified. Do not repeat as a fact. |
| "9,000+ bought last month" style badges | Pro strips 9,000+ · Mask 7,000+ · Mouth tape 6,000+ · Pillow 5,000+ · Purple Grid 200+. Source unknown (app or hand-typed). | Verbatim or leave out; client to confirm the source. |
| Shark Tank India Season 5 | "As seen on" badge on every packshot and a hero photo of the sharks. The outcome of the pitch is not on the site. | Use the brand's own badge. Do not state a deal outcome. The sharks' photo: usage rights are the client's to confirm. |
| Press logos ("Featured on") | Logos only (Startup Analyst, The Times of India, Financial Express, others); no article links captured. | Show as the brand shows them; article links are `[needs client input]`. |

### Reviews
| Product | Review count on the live page |
|---|---|
| Pro Nasal Strips | 5012 |
| Nasal Strips (classic) | 4412 |
| Mouth Tape | 1204 |
| Deep Sleep Pillow | 1187 |
| Junior Nasal Strips | 940 |
| Deep Sleep Mask | 490 |
| Recovery Body Lotion | 368 |
| Purple Grid Pillow | 248 |
| Shark Sleep Bundle | none shown |

- Counts come from the page text (Doran product reviews app). **The average star rating is not in `source/`.** The audit read "4.8/5" for the Pro strips from the before shot: client to confirm before it is used. ~~No page carries Product or review structured data~~ (wrong: 8 of 9 product pages carry product markup; see Audit notes).
- The home page review wall shows mostly pillow reviews (dated Sep–Oct 2026), not reviews of the hero product.

### Catalogue and price notes
- 9 products, all priced. Lowest: Recovery Body Lotion ₹549 (sold out). Highest variant: Purple Grid Pillow, Adult 2 Pillow Combo ₹11,499. Core range (strips and tape): ₹699–₹3,299. The crawl summary's "549–6,499" is the range of each product's lowest variant.
- **Compare-at price errors on the live store:** Classic strips in Pink show compare-at ₹999 on every pack size (20 strips ₹999 vs ₹999, 30 strips ₹1,299 vs ₹999, 90 strips ₹3,199 vs ₹999); Purple Grid Adult 2 Pillow Combo is ₹11,499 against compare-at ₹9,999. Show a strike price only where compare-at is higher than the price.
- 90-strip packs carry compare-at ₹8,999 against ₹3,199–₹3,299. Quote as data. The only "% off" figures the store shows are baked into the Pro pack tile images (30 / 40 / 50% OFF; see Audit notes): add no other discount claim.
- Sold out today: Recovery Body Lotion; Purple Grid Pillow Adult / 1 Pillow. The shipping policy says stock is "often sold out" and pre-orders are offered.
- The crawl's catalogue category "Body Lotion" is one product's Shopify category, not the brand's category. Product types and tags are empty on every product.
- Handles that no longer match titles: `diwali-sleep-bundle` is "Shark Sleep Bundle"; `pureflow-magnesium-body-lotion` is "PureFlow Recovery Body Lotion"; `pureflow-nasal-strips` is the **Pro** strip and `pureflow-nasal-strips-classic` is the standard one.
- Collections: 3 of 6 are campaign pages (Apple Watch Giveaway, Whoop Giveaway, "Thanks!" for Hyrox). Leave them out of navigation. The full catalogue lives in Shopify's default `frontpage` collection, whose visible title is **"Home page"**.

### Live-site leftovers (audit evidence)
- Pro strips product page carries the theme placeholder text "Add your product video URL" in its HTML. It is hidden, not visible (corrected in Audit notes).
- Stray product links: `/products/purerest-by-pureflow` is linked from 4 crawled pages and is not in the catalogue (see Audit notes). Separately, the raw home HTML fetched before the crawl held one `href="/products/peakrest-by-peakflow"`, which the crawl did not record as a visible link. Status of both unverified (requests were rate limited).
- The header menu has no shop or collection link: "Nasal Strips" and "Mouth Tape" go straight to one product each.
- Five font families are named in the CSS (Archivo, Questrial, Work Sans, Montserrat, Bricolage Grotesque); three are downloaded (see Audit notes).

### Policies (facts for trust copy)
| Topic | Source wording | Gap |
|---|---|---|
| Shipping | Processed in 1–2 business days; delivery 2–10 business days; charges "calculated and displayed at checkout". | No free-shipping threshold is stated: `[needs client input]`. |
| Returns | Start within 5 days of delivery; item must be sealed (opened or used items are not accepted); customer pays return shipping and a restocking fee unless the item is defective; no partial-order returns. | Refund time is stated twice, differently: "7-10 business days" and "up to 28 days". No money-back or trial guarantee exists: never invent one. |
| COD | "COD available" appears on the Junior strips page; the refund policy mentions COD orders. | Not stated on other product pages: confirm before showing it site-wide. |
| Subscription | "Subscribe and Save Extra 15%" on strips and tape; cancel up to 4 working days before renewal, through WhatsApp. | |
| Age and safety | Nasal strips: not under 5 years. Mouth tape: not below 10 years; not with difficulty breathing through the nose, severe heart or respiratory issues, a cold, sinus or ear infection. Wear time: 8–10 hours maximum. | These cautions must stay visible on the product page. |
| Contact | WhatsApp +91-7009562473; pureflowtape@gmail.com. | No company name, address or GSTIN on the site: `[needs client input]`. |
| International | "Available in" flags on home (US, Canada, UK, EU, UAE); a currency converter app is installed. | The preview stays in INR. |

### Not on the site at all
- Founder names, founding story, team: `[needs client input]` (no About page).
- Materials are stated only in short phrases (strips: "Ultra Strong single spring band", "Soft hypoallergenic non-woven fabric"; mouth tape: see its product page). No dimensions for strips, tape or pillows.
- "Rs. 31 per Day" (Pro strips comparison table) matches no listed price on its own: 30 strips ₹1,399 is about ₹47 a day and 90 strips ₹3,299 about ₹37 a day. It fits only the 90-pack with the 15% subscription (3,299 × 0.85 ÷ 90 ≈ ₹31). A gallery image also says "Rs. 1399 for 30 Days Supply". Quote a per-day price only with its pack and condition, or ask the client.
- Gallery images include third-party marks (the Hyrox logo, the Shark Tank India badge) and a screenshot of a customer review with a name: client to confirm use.

---

## Audit notes (added 2026-11-15, stage 3 audit)

Every hand note above was checked against `source/`, the before shots, the Lighthouse reports and the live probe. Notes not listed here were confirmed as written. The full client question list is `design/CRO-SPEC.md` §2.

### Corrections to the hand notes
| Hand note | What the evidence shows | Evidence |
|---|---|---|
| "no page carries Product or review structured data" | 8 of 9 product pages carry product markup: `ProductGroup` on Pro strips, classic strips, Mouth Tape, Deep Sleep Pillow, Purple Grid Pillow; `Product` on Mask, Bundle, Lotion. Junior strips has none. Whether any carries a rating is not known: the crawl stores types only. | `pages.json` (`structured_data`) |
| "The average star rating was not captured" | Still not in `source/`, but readable in the before shot for the Pro strips: "4.8/5", 5 stars 82 %, 4 stars 18 %, 3, 2 and 1 stars 0 %. Other products were not read. Confirm with the client before using it as a headline number. | `audit/before/product-mobile.png`, y ≈ 8,640–9,000 |
| "Home links once to `/products/peakrest-by-peakflow`" | The link is `/products/purerest-by-pureflow`. It is on 4 pages, none of them home: `/pages/5-reasons-why-pureflowtape`, `/products/pureflow-mouth-tape`, and two articles. Status still unverified (not re-crawled). "PureRest" is an older name for the mouth tape; it is still in the home meta description and on the bundle page. | `pages.json` (`internal_links`) |
| "Pro strips product page shows the theme placeholder text 'Add your product video URL'" | The text is in the page's HTML, but it is not visible at 1440 or 390: that slot shows an image of the strip's layers. Hidden leftover, not a visible placeholder. | `content/products__pureflow-nasal-strips.md`; `audit/before/product-desktop.png`, y ≈ 2,500–3,400 |
| "Five font families are loaded" | Five are named in CSS. The Lighthouse runs downloaded three text families (Questrial, Archivo in 3 weights, Montserrat), plus Material Icons (126 KB) on product pages. No file was requested for Work Sans or Bricolage Grotesque. | `current-tokens.json`; `audit/lighthouse/live-*.json` (`network-requests`) |
| "do not add a '% off' claim the store does not show" | The store does show percentages, as text baked into the Pro pack tiles: "TRIAL PACK", "30% OFF", "40% OFF", "50% OFF", and "BEST SELLER" on the 90-pack. Against the 10-pack's per-strip price they work out to 30.0 %, 37.7 % and 51.1 %. The Junior page shows −25 %, −47 %, −53 %, −63 %, which are against compare-at. Two bases on two pages. | `audit/before/product-mobile.png`, y ≈ 1,040–1,300; `content/products__pureflow-junior-nasal-strips.md`; `products.json` |
| "Phone page height … product 20,523 px (about 24 screens)" (`HANDOFF.md`, `audit/lighthouse/live-summary.md`) | The phone screenshot wraps: from about y 16,380 it repeats the top of the page (sale bar, header, gallery) and the footer is missing. Same in the reduced-motion shot. The probe measured 16,713 px = 19.8 screens. Use "about 20 screens". | `audit/before/product-mobile.png`, `product-mobile-reduced.png`; `audit/cro-probe/product-live.json` (`phone.pageHeight`) |
| Age and safety row | Also in the source: nasal strips "Do not use if you have severely sunburned nose". Mouth tape: not if "obese (BMI over 35) and not using a CPAP", "very low blood pressure", "severely chapped lips, broken skin around the nose or mouth, or after consuming alcohol or sedatives". | `content/pages__faq.md` |
| Compare-at errors | One more: Purple Grid, Kids / 2 Pillow Combo has compare-at equal to the price (₹9,999 and ₹9,999). | `products.json` |
| Returns row | Also in the policy: Deep Sleep Pillow, "1 Year Limited Warranty" (manufacturing defects; the customer pays shipping for the claim). Cancellation is by email, before dispatch. | `content/policies__refund-policy.md` |

### New gaps and conflicts found in the audit
| Item | What the evidence shows | Rule for the preview |
|---|---|---|
| Shipping claim in the home meta description | "Free shipping across India." The shipping policy says charges are "calculated and displayed at checkout". | **Conflict.** Do not state free shipping: `[needs client input]`. |
| Announcement bar | "Shark Sale - Use code SHARK5" (the hero image says "Use Code : Shark5"). Not captured by the crawl; seen in the before shots. The discount value and end date are not stated. | Quote the code only; value is `[needs client input]`. |
| "#1" and "only" lines | "INDIA'S #1 NASAL STRIPS" (classic), "INDIA'S #1 MOUTH TAPE", "ASIA'S ONLY PRO NASAL STRIPS", "India's Only Sleep & Recovery Brand" (the home meta description says "India's first premium…"), "the world's most flexible & comfortable mouth tape". | No source on the site. Leave out unless the client supplies one. |
| Scale claims disagree | Home: "trusted by millions". Mouth tape page: "trusted by 80,000+ satisfied users". | Use neither as a fact. |
| Wear time | Pro page: "Sweat-Resistant 12+ Hour Hold", "Lasts 10+ hours easily during workouts". Meta description: "10 hours sweat resistance". FAQ: "a maximum of 8-10 hours for hygiene purposes". | **Conflict.** Show the FAQ's safety limit; the hold claim is `[needs client input]`. |
| "Instant Relief: Feel the effect in 3 secs" | On strips and tape pages. No source. | Verbatim as the brand's line or left out. |
| Competitor lines | Magnetic strips: "Rs. 100 per Day", "Causes Rashes and Pimples", "Falls off during Physical Activity". Other strips: "May cause rashes / allergies", "No Regulation". | Unsourced comparative claims: keep the table format, the client supplies evidence. |
| Dated delivery strip | Product pages show "Ordered" today, "Order Ready" in 1–2 days, "Delivered" in 3–4 days. The policy allows 1–2 business days to process and 2–10 to deliver. The strip is the best case, and it ignores the pincode. | Show the policy wording. A dated estimate is `[needs client input]`. |
| "Frequently bought together" | App-priced rows (for example Pro strips Rs.693 against Rs.749) and "Claim Combo Offer! • Rs.4,830 Rs.5,395"; 4 of 5 rows are pre-ticked, including the Junior strips. Not in `products.json`. | Do not copy the prices. Compute any bundle saving from listed prices; nothing pre-ticked. |
| Referral widget | A floating "Earn ₹100" tab on every page. Terms are not in the crawl. | Leave out, or one line with `[needs client input]`. |
| Review distribution | The Pro strips block shows 0 % for 3, 2 and 1 stars across "5012 reviews". | Client to confirm the source of the reviews (imported or verified purchases) and supply an export. |
| Junior page testimonials | "Parents are saying": 10 five-star cards typed into the page, not from the reviews app. One name ("Rohan Mehta") also signs a pillow review on the home wall. | Do not reuse until the client confirms source and consent. |
| Shark Sleep Bundle page | Still carries Diwali copy ("festive air", "diyas", "fireworks") and the old name "PUREREST MOUTH TAPE". | Use the product data, not this copy. |
| Hero photo | Five Shark Tank judges, plus three unnamed people wearing strips (presumably the founders: not stated). | Names and rights are `[needs client input]`. |
| Symptom images | File names read `ChatGPT_Image_Jul_23_2026…`: the nine symptom photos are AI-generated. | Do not present them as customers. |
| Orphan pages | No crawled page links to the breathing quiz, "Best Nasal Strips in India (2026)", "5 Reasons Why PureFlowTape" or the Deep Sleep Collection. | The quiz and the Deep Sleep Collection are worth linking. |
| Menu target | The header's "Nasal Strips" opens the classic strip (4412 reviews), not the Pro (5012 reviews, the Shark Tank product). | Point it to the Pro, or to a strips page that shows both. |
| Quantity | The Pro page has no quantity stepper; packs stand in. | P7 in `design/CRO-SPEC.md`. |
| Apps on the live store | Seen in the network log: ProductWiz gallery, Globo mega menu, Reelfy, Bitespeed WhatsApp, Doran reviews, ReferRush, Hoppy currency converter (159–164 flag images per page), post-purchase upsell, a subscriptions app. Tags: Google (two IDs), Meta, Clarity, Bing. | For the Shopify implementation notes. |

### Tool notes for the engine
- `shoot.js`: the full-page phone capture of a very long page wrapped (see the page-height row above). Check the last screen of a long capture against the footer.
- `cro-probe.js`: it matches "Add to cart" but not "Choose options", so it found no buy button on the phone home page and reported the 5th card on the collection. Its price text picks the struck compare-at price ("Rs.999") when that comes first; the position is correct.
