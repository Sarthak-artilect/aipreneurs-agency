# V1 preview: CRO and mandatory D2C elements audit

**Scope:** the V1 concept preview served at `http://localhost:4400/` (home `/`, collection `/collections/shop-all/`, product `/products/whey-protein-2/`), driven in Playwright at 390×844 and 1440×900 on 2026-11-03. Evidence: `audit/after/*.png` (full page), first-viewport and scrolled shots taken during this audit, the flow log (`flows.json`, scratchpad), and the preview source in `preview/src/`. Facts rule: every proposed element is fillable from `source/` or is a visible `[needs client input]` placeholder. No countdowns, stock counters or invented reviews are proposed anywhere.

## Verdict

1. **The proof story lands; the buying path does not.** On a phone the PDP shows no price and no CTA in the first viewport (price at 849 px, Order Now at 1,417 px), the home never offers "Shop all" or "which protein" until 13.5k px, and the cart is a toast plus a badge. That is why it feels 5/10 to the owner despite 32/40 design scores.
2. **Scores:** Home **14/20**, Collection **14.5/20**, Product **14.5/20**. Blocking (★) items failed or half-met: 1★ (5-second test at 390) on all three, 2★ on collection and product, 19★ (cart flow) on all three. 9★ and 11★ pass everywhere: nothing is invented, no form is dishonest.
3. **Mandatory elements missing:** Home 5 of 14, Collection 1 of 9, Product 4 of 19 (plus 4, 4 and 7 partial). The gaps cluster in four places: the phone fold, the variant picker, trust and delivery near the ask, and a real (mock) bag.

Scoring: 1 = met, 0.5 = partly met, 0 = not met. Item 14 (PDP essentials) is awarded on the two non-PDP pages and marked n/a.

---

## Flow test log (what was driven)

| Flow | Result | Evidence |
|---|---|---|
| Header nav (desktop) | 6 items + 5 pouch swatches (20×20 px) + bag. "All Products" opens a panel; 5 of 6 product links are unbuilt (toast), only the 1 kg cocoa whey is built | `flows.json` productsMenu |
| Header nav (phone) | Menu sheet: focus-trapped, Esc closes. 11 of 16 links unbuilt. "Login" links to `/` (home), a misdirect | menuSheet |
| Bag affordance | Badge updates on ADD / Order Now (1, 2…). Tapping the bag: toast "The bag is not part of the concept preview". No drawer, no line items, no quantity | bagClick, orderClick |
| Unbuilt links | Toast "This page is not part of the concept preview". No visual marker before the tap (`[data-unbuilt]` has no CSS) | unbuiltClick; `src/lib/data.js` linkAttrs |
| Collection chips | All 14 → Yeast 2 → Bundles 4 → All 14; aria-pressed follows; chip rail sticky at top 0 after a 2,500 px scroll | cardsYeast, chipsStickyTop |
| Chooser tile (Plant) | Filters to 2 cards and presses the Plant chip | chooserPlant |
| Spec flip, ADD | Spec flips (aria-expanded true); ADD → toast + badge 1 | specFlip, addToBag |
| PDP picker | Default ₹3,899 · ₹3,899/kg. **Isolate at the default 1 Kg → H1 becomes "[Isolate · Cocoa · 1 Kg: needs client input]", price "—", button disabled "Not available in this combination"**, although the isolate exists as 500 g (₹3,099). Concentrate · Unflavoured · 1 Kg → ₹3,499 with a 2-pack choice. 2 Kg cocoa → ₹7,699 "₹3,849.50/kg" and "(card rating) · [review count: needs client input]". 500 g → ₹1,999 | pick* states |
| Sticky order bar (phone) | Appears only after the main Order Now has scrolled above the viewport (scrollY > ~1,465 px); sits at 783–844 px (lower half), 48 px button; follows the picker; Order → toast + badge | obar, obarClick |
| Lightbox | Opens 1/5 at 1200 px, next → 2/5, Esc closes; pinch hint shown | lightbox |
| CTA targets | Hero Order Now → PDP (built). Check test reports → live site (new tab). "View Plant Protein Cocoa" (home tally) → toast. Closing Order Now → PDP, Shop all → collection. PDP "View Test Results" → `#stamps`; rating → `#reviews`; Returns & Refunds, Manufacturing details, All FAQs, both Pairs-with links → toast | ctas, anchors |
| Footer | About 5 + Help 4 + contact (mailto, wa.me, Instagram). 8 of 9 page links unbuilt. No payment icons, no shipping-policy link, no capture form | footerLinks |
| First viewport at 390 | Home: eyebrow, H1, two CTAs at 682 px, stamp. Collection: H1, intro, stamp line, 6 pouches, chips; first card at ~1,460 px. Product: breadcrumb (2 lines), gallery (456 px), thumbs, "View Test Results", H1, rating; price just below (849 px) | *-mobile-fold.png |
| Keyboard | Logical order (skip link → header → content); focus ring 2 px solid; PDP buy panel tabs rating → picker → Order → policy → stamps | tabOrder, focusVisible |
| Forms | None on any page | forms |

---

## Home `/`

### Checklist: 14/20

| # | Item | Score | Evidence / what failed |
|---|---|---|---|
| 1★ | 5-second test at 390 | 0.5 | Live text in the fold never says "protein": "Food meets democracy." · "Made together with Only What's Needed." · "Every batch tested…". The category is readable only inside the pouch image. No "for whom". Next step (Order Now) is clear |
| 2★ | One primary action per screen | 1 | Solid Order Now + ghost Check test reports; cards one ADD each |
| 3 | CTA in first viewport + sticky/repeated | 0.5 | In the fold (682 px). No sticky CTA on phone; between the cards (2.1k px) and the closing CTA (13.5k px) the only buy link is "View Plant Protein Cocoa", which is unbuilt |
| 4 | CTA wording states the outcome | 0.5 | "Order Now" from the hero lands on a PDP, not an order; "Check test reports" is exact |
| 5★ | Proof within one scroll of every ask | 1 | Hero: stamp + "Every batch tested" (pack claim, footnoted). Cards: "★4.5 · 1,396 reviews" verbatim. Tally: "255,036 people voted". Closing CTA: promise band + founder |
| 6 | Objections answered where they arise | 0.5 | Price (₹/kg) and tests: yes. Taste: only "70 trials to make our plant protein less chalky". Delivery: placeholder. Returns: promise band at 11.6k px. "Which protein": not on home |
| 7 | Price before the ask | 0.5 | Hero Order Now carries no price; cards show price + ₹/kg before ADD |
| 8 | Risk reversal near the action | 0.5 | Cancel / replacement lines exist only in the promise band at 11.6k px, not under the hero CTA or the cards |
| 9★ | Forms minimal and honest | 1 | No forms (see mandatory: capture missing) |
| 10 | Contact paths real | 1 | support@ (mailto), WhatsApp wa.me (no prefilled text), hours "Mon to Sat 10 AM to 7 PM" |
| 11★ | Nothing invented | 1 | All lines sourced; vote dates, delivery, year are placeholders |
| 12 | Nav ≤ 7, cart in header | 1 | 6 items + bag |
| 13 | Cards sell | 0.5 | Name, price, ₹/kg, rating+count, units, whole card tappable, ADD. No differentiator line (taste/scoop), no badge, 5 of 6 links unbuilt |
| 14 | PDP essentials above the fold | n/a (1) | Not a PDP |
| 15 | Speed | 0.5 | Lighthouse mobile 90, LCP 3.2 s (target 2.5 s) |
| 16 | Thumb zone | 0.5 | Swatches 20×20, announcement 32 px, footer "Returns & Refunds" / email / WhatsApp 17 px; no sticky CTA |
| 17 | Findability | 0.5 | No search; no "Shop all" link under the 6 cards (only the menu sheet and the closing CTA) |
| 18 | No dead ends | 0.5 | Page ends with a CTA. Unbuilt links look identical to built ones until tapped |
| 19★ | Cart/ATC flow | 0.5 | ADD → toast + badge. No drawer, mini-cart, quantity or subtotal |
| 20 | Funnel accessibility | 1 | Lighthouse a11y 100, skip link, visible focus, logical tab order |

### Mandatory elements

| Element | Status | Where it is / should go | Data source | Fix |
|---|---|---|---|---|
| Announcement / offer bar | Have | Top bar "Download App to save 5%" → app page | `navigation.json` header | Keep; add the wallet wording as on the PDP bar |
| Header: search + cart + account | Partial | Bag yes. No search. "Login" only in the phone sheet and it links to home | `navigation.json` ("Login", href null) | Add a search icon → preview search over the 14 cards; account icon → toast "Login is not in this preview" |
| Hero: product, one CTA, proof | Have | Pouch, Order Now + Check test reports, stamp + "Every batch tested" | `home.md`, pack image | Add "protein powder" to the live text (see fix H-1); show the price on Order Now |
| USP / trust strip near the top | Missing | Promise band sits at 11,578 px | `pages__faqs.md` (cancel), `refunds-policy.md` (7-day replacement), live PDP line "UPI & Cards Accepted" | One ruled strip under the hero: 7 tests · Cancel before delivery · 7-day replacement · UPI & cards · Delivery `[needs client input]` · COD `[needs client confirmation]` |
| Bestsellers: price, rating+count, quick add | Have | "Our Products", 6 cards | `collections.json` home-grid, `products.json` | Add a "Shop all 14 →" link under the grid; label the 1 kg whey "59K units sold" as the top seller only if the client confirms |
| "Which protein is mine" entry | Missing | Should sit between the hero and the cards (or under the cards) | `products.json` highlights (same 4 tiles as the collection chooser) | Reuse the collection chooser tiles; a tap deep-links to `/collections/shop-all/?type=…` |
| Social proof block | Partial | Ratings on cards; "255,036 people voted" tally; founder quote | `products.json`; `brand/home-image-19.webp`; `pages__our-story.md` | Add one block: total review count across packs (1,396 + 50 + 76 + 94 + 31, each verbatim), "Real Feedback" reels `[needs client export]`, press/creator mentions `[needs client input]` |
| Bundles / offers | Missing | Nowhere on home | `collections.json` shop-all cards (4 combos) | A 2-card band: "1 kg whey + shaker ₹4,398 (₹200 less than separate)" and "500 g + shaker ₹2,399 (₹299 less)"; savings computed from listed prices |
| Founder / story | Have | Founder quote + photo, Our Story link (unbuilt) | `pages__our-story.md` | Keep |
| FAQ / objection block | Partial | "What if a batch fails" inside chapter 03; cancel / replacement in the promise band | `pages__faqs.md` (4 Q&As) | A 4-question `<details>` block before the closing CTA, same source as the PDP |
| Email / WhatsApp capture | Missing | None | `contactus.md` contact; copy `[needs client input]` | One honest field above the footer: "Get the next vote and batch reports on WhatsApp/email" with a `[consent text — needs client input]` note; submit → toast in the preview |
| App / wallet offer | Have | Bar | `navigation.json`; PDP bar screenshot | Keep; put it once under the price on the PDP too (P-8 says below Order Now) |
| Sticky CTA on phone | Missing | Hero CTAs scroll away at ~730 px | — | Slim bar after the hero: "Shop protein" + "Order the 1 kg whey ₹3,899" |
| Footer: policies, contact, payment icons | Partial | Policies + contact yes; no payment icons; no shipping policy (page does not exist) | `navigation.json`; `terms-and-conditions.md` (wallet, COD mentioned); live line "UPI & Cards Accepted" | Add UPI / cards / EMI marks (text-safe); a "Shipping" link to `[Shipping policy — needs client input]` |

**Missing: 5 · Partial: 4 · Have: 5**

### Fix list

| Sev | Section | Problem | Fix | Data source |
|---|---|---|---|---|
| HIGH | Hero | The category is not in live text at 390 | Eyebrow "Protein powders · whey, plant, yeast · by Food Pharmer"; keep the H1 | product names in `products.json`; `home.md` title "by Food Pharmer" |
| HIGH | Under hero | No trust / delivery strip near the first ask | Ruled strip: 7 tests · Cancel before delivery · 7-day replacement · UPI & cards · Delivery `[needs client input]` | `pages__faqs.md`, `refunds-policy.md`, live PDP payment line |
| HIGH | Hero / cards | No "which protein" entry and no Shop-all path until 13.5k px | 4 chooser tiles under the hero; "Shop all 14 →" under the cards | `products.json` highlights; `collections.json` |
| HIGH | Everywhere | Bag is a toast | Mock drawer: line items, qty, subtotal, cancel line, "Checkout is not in this preview" | `products.json` prices; `pages__faqs.md` |
| MED | Phone | No sticky CTA after the hero | Slim bar with Shop + Order (same feel on phone, per the mobile-parity rule) | — |
| MED | Cards | ADD adds the default pack with no feedback beyond a toast | Open the drawer on ADD; show "1 kg · Cocoa" chosen | `products.json` |
| MED | Tally | "View Plant Protein Cocoa" is a dead button | Mark unbuilt links (dashed underline + "preview" tag) or route to the collection filtered to Plant | `collections.json` |
| MED | Social proof | No reviews text, no reels | Reviews block with verbatim quotes `[needs client export]`; keep ratings as is | client export |
| MED | Bundles | Combos never shown on home | Bundle band with computed savings | `collections.json` cards |
| LOW | Header | "Login" goes home; swatches 20 px | Login → toast; swatches ≥ 28 px with 44 px hit area | — |
| LOW | Footer | No payment marks, no shipping link | Add UPI / cards / EMI, Shipping `[needs client input]` | live PDP line; `missing.md` |
| LOW | Capture | None | One-field WhatsApp/email capture with placeholder consent text | `[needs client input]` |

---

## Collection `/collections/shop-all/`

### Checklist: 14.5/20

| # | Item | Score | Evidence / what failed |
|---|---|---|---|
| 1★ | 5-second test at 390 | 0.5 | H1 "Shop all", "One stop place for all our products", 6 named pouches. "Protein" never appears in live fold text at 390 (chips show "Whey / Yeast / Plant"). No "for whom". First card at ~1,460 px |
| 2★ | One primary action per screen | 0.5 | The fold offers 6 chips + 6 pouches + "Check test reports"; no product or buy action until the cards |
| 3 | CTA in first viewport + sticky/repeated | 0.5 | No ADD in the fold; no sticky CTA; ADD on every card |
| 4 | CTA wording | 1 | ADD, Spec/Pack, Check test reports |
| 5★ | Proof within one scroll | 1 | Ratings + counts on cards; tests band after card 8; proof strip at the end |
| 6 | Objections | 0.5 | Price (₹/kg) and tests yes; chooser answers "which protein"; taste, delivery (placeholder), returns (end of page) no |
| 7 | Price before the ask | 1 | Price + ₹/kg beside ADD |
| 8 | Risk reversal near the action | 0.5 | Only the promise band at 4,969 px |
| 9★ | Forms | 1 | None |
| 10 | Contact | 1 | Promise band + footer |
| 11★ | Nothing invented | 1 | Card-only packs show the star with "[review count: needs client input]"; yeast "No ratings yet" |
| 12 | Nav | 1 | 6 + bag |
| 13 | Cards sell | 0.5 | Image, name, protein/scoop, size, rating+count, units, price, ₹/kg, ADD, whole card tappable, spec flip. No badges (bestseller / new launch / without lecithin as a badge), no variant chips, no bundle savings, 13 of 14 links unbuilt |
| 14 | PDP essentials | n/a (1) | — |
| 15 | Speed | 0.5 | Mobile 91, LCP 3.3 s |
| 16 | Thumb zone | 0.5 | Chips 100 px and ADD 96 px are good; card titles 33 px, "Check test reports" 19 px; no sticky CTA |
| 17 | Findability | 0.5 | Type filter only; no flavour / size filter, no sort, no search; the 6 tabs match the live `shop__all.md` tabs |
| 18 | No dead ends | 0.5 | Filters never empty. Page ends with the promise band, no next-step CTA; unbuilt card links unmarked |
| 19★ | Cart/ATC | 0.5 | ADD → toast + badge only |
| 20 | Accessibility | 1 | a11y 100; chips carry counts in aria-label |

### Mandatory elements

| Element | Status | Where | Data source | Fix |
|---|---|---|---|---|
| H1 + count + one-line intro | Have | "14 products", "Shop all", "One stop place for all our products" | `collections.json` title | Add the word "protein": "Shop all protein powders" is a paraphrase; keep the verbatim line and add the eyebrow "Protein powders · whey, isolate, plant, yeast · and a shaker" built from product names |
| Filters (type, flavour, size) + sort | Partial | Type chips only; no sort | `products.json` titles (Cocoa / Unflavoured; 500 g / 1 kg / 2 kg) | Add flavour and size chips and a sort (price, ₹/kg, rating); client-side over the 14 cards |
| Sticky filter bar | Have | Sticky at top 0 under the hidden header | — | Keep |
| Cards: image, name, protein/scoop, size, price, ₹/kg, rating+count, badges, variant chips, quick add | Partial | All facts present except badges and variant chips | `products.json` (`units_sold_label`, highlights), `collections.json` | Badges from source only: "No ratings yet · new launch" (yeast; the home banner calls it the new launch), "without lecithin" (name), "99K units sold" as the number, never "bestseller" unless the client confirms. Size chips on the whey card (500 g / 1 kg / 2 kg) switching price + ₹/kg |
| Bundle / combo offers | Partial | 4 combo cards, no savings line | `collections.json` cards vs `products.json` prices | Show "₹200 less than separate" (1 kg whey), "₹299 less" (500 g whey, plant). **The isolate + shaker combo (₹3,998) is ₹200 more than the parts (₹3,099 + ₹699): flag to the client before showing any savings** |
| Compare table (concentrate / isolate / plant / yeast) | Missing | Chooser tiles show one line each on phones | `products.json` highlights: 24g/scoop, scoop sizes 31 g / 36 g / 38 g, "100% whey protein isolate", "Pea Protein Isolate & Brown Rice Protein Isolate", "Dairy-free and vegetarian", prices | A 4-column table: protein per scoop, scoop size, source, dairy, flavours, pack sizes, from-price, rating. Concentrate scoop size `[needs client input]` |
| Trust strip | Have | Stamp line at the top, tests band after card 8, proof strip at the end | `pages__testing-proof.md` | Keep |
| No empty states | Have | Smallest filter = 1 (Merch) | — | Keep when flavour/size filters are added (hide impossible combinations) |
| Page ends with a next step | Partial | Proof strip → promise band → footer | `pages.json` banner title | Reuse the closing CTA band ("Ready to try…") with Order Now + the chooser |

**Missing: 1 · Partial: 4 · Have: 4**

### Fix list

| Sev | Section | Problem | Fix | Data source |
|---|---|---|---|---|
| HIGH | Fold | No product or buy action in the first 844 px; "protein" absent from live text | Shorten the pouch row on phones (one row of 6 at 48 px) so card 1 enters the fold; eyebrow names the category | product names |
| HIGH | Cards | Bundle savings absent; isolate combo priced above parts | Savings lines from listed prices; raise the isolate combo with the client | `collections.json`, `products.json` |
| HIGH | Chooser | No comparison | Compare table (4 columns) under the chooser | `products.json` highlights |
| MED | Filters | No flavour / size / sort | Add chips + sort | titles |
| MED | Cards | 13 of 14 links unbuilt and unmarked | Mark unbuilt cards ("PDP not in this preview") or build a generic PDP template fed by `products.json` for the 6 crawled packs | `products.json` |
| MED | Cart | ADD is a toast | Drawer (shared fix) | — |
| MED | End of page | No next step | Closing CTA band | `pages.json` |
| LOW | Cards | Badges missing | "New launch · no ratings yet" (yeast), "without lecithin" | `products.json`, names |
| LOW | Risk reversal | Policy lines only at the end | One-line "Cancel before delivery · 7-day replacement" under the chip rail | `pages__faqs.md`, `refunds-policy.md` |

---

## Product `/products/whey-protein-2/`

### Checklist: 14.5/20

| # | Item | Score | Evidence / what failed |
|---|---|---|---|
| 1★ | 5-second test at 390 | 0.5 | What: yes (H1, breadcrumb). Why here: rating "★4.5 · 1,396 reviews" and "View Test Results". **Next step: no price (849 px) and no CTA (1,417 px) in the 844 px viewport** |
| 2★ | One primary action per screen | 0.5 | The only button in the fold is the black "View Test Results"; Order Now is 1.7 screens down |
| 3 | CTA in first viewport + sticky | 0.5 | Not in the fold; sticky bar appears only once the main button has scrolled above (scrollY > ~1,465 px), so 844–1,465 px has no CTA |
| 4 | CTA wording | 1 | "Order Now · ₹3,899" names the price; in V2 split into Add to bag / Buy now |
| 5★ | Proof within one scroll | 1 | Rating linked to `#reviews`, units sold, Seven Stamps directly after the buy panel |
| 6 | Objections | 0.5 | Price (₹/kg, EMI, UPI), taste ("natural taste of cocoa", What's not inside), tests, returns: yes. Delivery: placeholder. "Which protein": picker only switches whey types; 10 PDP FAQ answers are placeholders |
| 7 | Price before the ask | 1 | ₹3,899 + ₹3,899/kg above the picker (desktop in the fold) |
| 8 | Risk reversal near the action | 1 | Cancel + 7-day replacement verbatim under Order Now; delivery placeholder |
| 9★ | Forms | 1 | None |
| 10 | Contact | 1 | Footer; FAQ answer quotes email + WhatsApp. Nothing near the buy panel |
| 11★ | Nothing invented | 1 | 2 kg review count, nutrition text, FAQ answers, review text, vote cards: all placeholders. Note: "Result: passed." per test is inferred from the pack stamp (footnoted †); keep the footnote or link each row to its batch report |
| 12 | Nav | 1 | 6 + bag; breadcrumb |
| 13 | Cards (Pairs with) | 0.5 | Shaker + combo with price and rating; both links unbuilt; no "₹200 less" line |
| 14 | PDP essentials above the fold on phones | 0 | Gallery yes; price, options, CTA, delivery/returns all below 844 px |
| 15 | Speed | 1 | Mobile 97, LCP 2.5 s |
| 16 | Thumb zone | 0.5 | Sticky bar in the lower half (783–844 px), 48 px button; picker options 48–51 px. Small: "View results for…" 27 px, breadcrumb 33 px, "Returns & Refunds" 15 px |
| 17 | Findability | 0.5 | Breadcrumb + picker; no path to plant / yeast except the nav |
| 18 | No dead ends | 0.5 | **Picker dead-end: Isolate at the default 1 Kg disables the button with "Not available"** (the 500 g isolate exists). Unbuilt links unmarked |
| 19★ | Cart/ATC | 0.5 | Order Now and the sticky bar → toast + badge; no drawer, no quantity |
| 20 | Accessibility | 1 | a11y 100; focus order rating → picker → Order → policy → stamps |

### Mandatory elements

| Element | Status | Where | Data source | Fix |
|---|---|---|---|---|
| Gallery with zoom + the brand's own video | Partial | 5 tiles, lightbox zoom; the Factory Tour video sits in "Where we make our protein" (tap to play) | `source/assets/web/products/whey-protein-2-*.webp`; `brand/video-poster-1.webp`, gumlet mp4 | Add the video poster as tile 6 (never tile 1, P-2) |
| Title | Have | H1 verbatim | `products.json` | Keep |
| Rating + count linked to reviews | Have | "★4.5 · 1,396 reviews" → `#reviews` | `products.json` | Keep the shared-pool note |
| Price, ₹/kg, offer | Have | ₹3,899 · ₹3,899/kg · EMI line · wallet bar | `products.json`; live payment line; PDP bar screenshot | Move above the fold on phones (see P-1) |
| Variant picker | Partial | 3 steps work, ₹/kg per size; **Isolate · 1 Kg and Unflavoured · 2 Kg dead-end** | `product__whey-protein-2.md` steps; `products.json`; `collections.json` cards | When a choice has no pack, auto-select the nearest available size (Isolate → 500 g) and grey out impossible options before the tap with "not made in this size" |
| Quantity | Missing | — | — | Stepper 1–5 beside Add to bag; preview only |
| Add to cart + Buy now | Partial | One "Order Now" that adds to the preview bag | — | "Add to bag · ₹3,899" (opens the drawer) + ghost "Buy now" (toast "Checkout is not in this preview") |
| Delivery ETA / pincode check | Missing | Placeholder line "Delivery: [needs client input]" | `missing.md` (no shipping policy) | Pincode field → "[Delivery estimate — needs client input]" result; shipping fee and COD line `[needs client input]` |
| Offers / coupons / wallet | Partial | EMI line + wallet bar; no coupon | live payment line; `terms-and-conditions.md` wallet section | "Save 5% with OWN Wallet in the app" under the price; coupon field `[needs client input]` |
| USP icons | Have | 4 highlight rows + policy lines | `products.json` highlights | Add small icons; keep the text |
| Ingredients + nutrition (label image + text placeholder) | Have | Rows verbatim, label and amino images zoomable, text placeholder | `product__whey-protein-2.md`, images -7, -8 | Keep; fill from the client |
| Reviews: photos, filters, verified, write-review CTA | Partial | Summary + "Read all 1,396 reviews" (live site) | `products.json`; review text `[needs client export]` | Block with 6 verbatim quotes + photos from the export, "verified" only if the export carries it, "Write a review" → toast |
| Q&A / FAQ | Partial | 10 questions (answers placeholders) + 4 real Q&As with JSON-LD | `pdp.js` questions (screenshot); `pages__faqs.md` | Fill the 10 answers from the client; until then collapse the placeholder list to a single "[10 answers — needs client input]" line so the block reads as proof, not as gaps |
| Cross-sell / bundles | Have | Pairs with: shaker, 1 kg + shaker combo | `products.json`, `collections.json` | Add "₹200 less than separate" |
| Sticky ATC on phone | Have | Lower half, follows the picker | — | Show it as soon as the gallery leaves the viewport, not only after the main button |
| Trust / payment icons | Partial | Text line "UPI & Cards Accepted · 0 Extra Cost" | live line; `terms-and-conditions.md` mentions COD and wallet | UPI / cards / EMI marks under the CTA; COD `[needs client confirmation]` |
| Share | Missing | — | — | Native share button (Web Share API) beside the title |
| Recently viewed | Missing | — | — | sessionStorage rail of visited cards (preview-safe) |
| Breadcrumbs | Have | Home › Shop all › Whey Protein › product (2 lines on phones) | — | One line on phones (truncate the last crumb) |

**Missing: 4 · Partial: 7 · Have: 8**

### Fix list

| Sev | Section | Problem | Fix | Data source |
|---|---|---|---|---|
| HIGH | Buy panel (phone) | Price at 849 px, CTA at 1,417 px, policy at 1,477 px; gallery 456 px + 2-line breadcrumb + thumbs + "View Test Results" push everything down | Order at 390: breadcrumb (1 line) → gallery (1:1, 390 px, thumbs as dots) → H1 → rating → price + ₹/kg → compact size chips → Add to bag + Buy now → policy lines → "View Test Results" → highlights → full picker. Target: price and CTA inside 844 px | `products.json`, `pages__faqs.md`, `refunds-policy.md` |
| HIGH | Picker | Isolate · 1 Kg (and Unflavoured · 2 Kg) dead-end with a disabled button | Auto-select the available size; grey impossible options before the tap | `collections.json` cards, `products.json` |
| HIGH | Cart | Order Now = toast | Add to bag opens the drawer; Buy now → toast; quantity stepper | — |
| HIGH | Delivery | Placeholder only | Pincode field + ETA / fee / COD placeholders, clearly marked | `[needs client input]` |
| MED | Sticky bar | Starts too late | Trigger when the gallery leaves the viewport | — |
| MED | Reviews | No text | 6 verbatim quotes + photos from the client export; filters only if the export has them | client export |
| MED | FAQ | 10 placeholder answers read as holes | Collapse to one placeholder line until filled | `pdp.js`, client |
| MED | Pairs with | No savings; links unbuilt | "₹200 less than separate"; mark unbuilt | `collections.json` |
| LOW | Gallery | Video not in the gallery | Poster tile 6 | `brand/video-poster-1.webp` |
| LOW | Title row | No share, no recently viewed | Web Share button; sessionStorage rail | — |
| LOW | Stamps | "Result: passed." per test is an inference | Keep the † footnote; link each row to its batch report | `pages__testing-proof.md` |
| LOW | Contact | Nothing near the buy panel | "Questions? WhatsApp +91-9867805643" under the policy lines | `pages__faqs.md` |

---

## Top 10 CRO changes for V2 (all pages, ranked)

| # | Change | Pages | Impact | Effort |
|---|---|---|---|---|
| 1 | **PDP phone fold:** price, size chips, Add to bag + Buy now and the cancel / replacement lines inside the first 844 px; sticky bar from the moment the gallery leaves | Product | ●●●●● | ●● |
| 2 | **Mock bag drawer:** line items, quantity, subtotal, "Cancel any time before delivery", checkout → toast; opened by every ADD / Add to bag | All | ●●●●● | ●● |
| 3 | **Picker never dead-ends:** auto-select the available size, grey impossible options, 2 kg and unflavoured-2 kg marked "not made" | Product | ●●●● | ● |
| 4 | **Trust + delivery strip near every ask:** 7 tests · cancel · 7-day replacement · UPI & cards · delivery `[needs client input]` · COD `[needs client confirmation]`; under the home hero, under the chip rail, under the PDP CTA | All | ●●●● | ● |
| 5 | **"Which protein is mine?" on home + compare table on the collection** (protein/scoop, scoop size, source, dairy, from-price, rating) | Home, Collection | ●●●● | ●● |
| 6 | **Category in live text at 390** ("Protein powders · whey, plant, yeast" eyebrow on home and collection) and a "Shop all 14 →" link under the home cards | Home, Collection | ●●● | ● |
| 7 | **Bundle savings** computed from listed prices (₹200 / ₹299 less) on home, collection and Pairs with; raise the isolate combo (₹200 above parts) with the client | All | ●●● | ● |
| 8 | **Reviews block with real text** from the client export (quotes, photos, "verified" only if exported) on the PDP and a social-proof band on home; collapse the 10 placeholder FAQ answers to one line until filled | Home, Product | ●●● | ●● (client-gated) |
| 9 | **Filters and sort** (flavour, size, price, ₹/kg, rating) and source-only badges ("New launch · no ratings yet", "without lecithin") | Collection | ●●● | ●● |
| 10 | **Honest capture + payment marks:** one-field WhatsApp/email capture with placeholder consent text; UPI / cards / EMI marks in the footer and under the CTA; mark every unbuilt link before the tap | All | ●● | ● |

Impact ● = small, ●●●●● = large (judged from the flow tests and the live audit; no traffic data). Effort ● = hours, ●●● = days.

## Needs client input (new or confirmed by this audit)

| Fact | Used by | Status |
|---|---|---|
| Delivery time, shipping fee, COD availability, free-shipping threshold | Trust strip, PDP, pincode check | Missing (`missing.md`, no shipping policy; T&C template mentions COD and wallet) |
| Review text, photos, "verified" flag, Real Feedback reels | Reviews block, home social proof | Client export |
| 10 PDP FAQ answers | PDP FAQ | Not captured |
| Scoop size and servings for the concentrate; nutrition per scoop as text; allergens | Compare table, What's in it | Not captured |
| Review counts for the 2 kg packs and the combos; isolate combo price (₹3,998 > parts) | Picker, cards | Card data only |
| Which pack the brand calls its bestseller; the "new launch" label for yeast | Badges | Confirm before use |
| Capture consent wording; press / creator mentions | Capture, social proof | Not in source |
