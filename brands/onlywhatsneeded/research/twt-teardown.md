# The Whole Truth Foods — competitor teardown (study only)

> Captured 2026-11-03 for the Only What's Needed V2 pitch. The owner named TWT as the bar to beat. Nothing here is copied into the preview: patterns, measurements and facts only. "Not seen" means we could not verify it in this capture. Numbers are quoted verbatim from the live pages.

| | |
|---|---|
| Home | https://thewholetruthfoods.com/ |
| Collection | https://thewholetruthfoods.com/categories/protein-powder-pro (the "24g Protein Powders" footer link; `/barkhana-protein-powders` turned out to be a factory-tour page, not a listing) |
| Product | https://thewholetruthfoods.com/products/light-cocoa-24g-whey-protein-isolate-concentrate?sku_id=38730403&category=protein-powder-pro — Light Cocoa 24 g Protein Powder, 1 KG (Bestseller, 4.6; the nearest match to OWN's 24g Cocoa Whey 1 kg) |
| Shots | `research/twt/{home,collection,product}-{desktop,mobile,mobile-reduced}.png`, readable tiles in `research/twt/slices/` |
| ref-capture | ran on home: `research/twt/capture/` (report.json, text-visible.txt, page.html.txt, sheet-desktop.jpg, sheet-phone.jpg, 24 frames each) |
| Requests | 15 initiated (4 WebFetch, 9 shoot.js loads, 2 ref-capture passes). shoot.js re-loaded 4 tall mobile pages at 1x on its own (home, product), so 19 page loads reached the site. No cart, account, checkout or clicks. |
| Capture caveats | A red "Failed to fetch" toast sat on the collection and PDP in headless Chromium, and the PDP review list rendered "No reviews available for this product yet." under "Based on 3076 reviews" — a blocked client API in our capture, not necessarily what customers see. The home "Real food is flawed." video carousel rendered as grey placeholders in shoot.js but played in ref-capture's frames. |

---

## a. Stack and performance notes

| Layer | What is visible | Evidence |
|---|---|---|
| Framework | Next.js (App Router era: `/_next/static`, `?dpl=dpl_…` Vercel deployment ids, `next/font` self-hosted woff2), React, Radix primitives (`id="radix-…"`), Tailwind v4 + shadcn-style tokens (`--radius:.625rem`, oklch `--background/--foreground/--sidebar-*`) | `capture/page.html.txt` |
| Hosting | Vercel (`dpl_` ids on chunks) | preload links |
| Rendering | Hero, nav, announcement, footer are server-rendered: painted at 400 ms with no preloader. Category cards, video carousels, product grid, PDP buy box and reviews hydrate client-side (grey placeholders at 400 ms; WebFetch of the PDP returned only nav + footer) | `capture/frames-desktop/load-400.jpg`, WebFetch |
| Commerce backend | Variant ids like `variant_01KRQRHJW3H97…` (ULID) and numeric `sku_id=38730403`; checkout is Razorpay Magic (548 KB + 12 chunks, iframe on every page); BNPL via Snapmint; `dms.mydukaan.io` serves 3 images — the storefront looks custom on a headless cart, platform not confirmed | asset hosts, iframes |
| Images | Own media host `media.thewholetruthfoods.com/public/cms/<name>_<hash>.png?w=384&q=60&f=webp` (Strapi-style uploads + an on-the-fly resize/webp proxy); 82 images, 1.4 MB on home | `report.assets` |
| Video | Whatmore (Bunny CDN `*.b-cdn.net`) for 4 vertical clips 338×600, loop, click-to-play; one own-hosted MP4 1916×2304 autoplay+loop (1.9 MB) | `report.desktop.videos` |
| Fonts | 14 woff2, 732 KB: **Obviously Narrow** (display), **Obviously** (UI), **Good Dog New** (handwritten accents), **IBM Plex Mono** (body copy) — all self-hosted | computed-style census |
| JS weight | 107 scripts, 6.5 MB on home: GTM + GA4 + Google Ads, Meta pixel, VWO (571 KB), Razorpay, Snapmint, Microsoft Clarity, Insider, Pingdom RUM, Supascribe, jsDelivr | `report.weight` |
| Motion libs | Lottie (heart-tap hand, `__lottie_element_2`), Swiper/Splide signatures (carousels). `window.gsap` / ScrollTrigger: absent. No Lenis, no Three | `report.stack`, globals |
| Sticky | Header `sticky top-0` (74 px desktop / 60 px phone) + announcement bar sticky beneath it (32 px). Two empty `fixed inset-0 z-[9999]` portals | `report.desktop.sticky/fixed` |
| Page length | Home 7,729 px desktop / 8,405 px phone; collection 7,023 / ≈7,579; PDP 6,790 / 8,326 (css px) | shoot.js |
| Schema | Organization (foundingDate 2019, phone, email), WebSite + SearchAction, BreadcrumbList; a `/llmFeed.json` "Product Data Feed" link in the footer | jsonLd |
| Reduced motion | No handling seen: PDP reduced-motion shot identical (0 px differ), collection 417 px, home ≈5 % (Lottie + video frame timing) | pixel diff |

---

## b. Home — section by section (1440, page order)

| # | Section (height) | What it holds | Conversion job | CTA wording | Visible numbers (verbatim) |
|---|---|---|---|---|---|
| 1 | Header (sticky, 74 px) | Logo; nav: Shop ▾ · Shop [FOR THE NEXT GEN] ▾ · B.Y.O.B. ▾ · New Launches ▾ · Why We Exist · Blog · True Story; account, search, cart | Navigation; "Next Gen" kids line gets a coloured tag | — | cart "0" |
| 2 | Announcement bar (sticky, 32 px, black) | Three promises side by side at 1440; one at a time, rotating, at 390 | Removes 3 doubts before the hero | — | "Discounts auto-applied in cart" · "Orders dispatched within 48-72 hours" · "Earn 2% loyalty points on orders above ₹1,000" |
| 3 | Hero (642 px) | H1 "We're re-building the world's trust in food." (hand-drawn underline on "trust in food."), mono sub "We're a clean-label food brand", cut-out bar + brownie with sketch sparkles | Positioning; no product, no price | "Short story looong of why we exist →" (handwritten pill) | none |
| 4 | "We make real food." (457 px) | "Food so clean, we declare each and every ingredient, proudly, upfront." + 10-card category carousel, 3 visible: Protein Powder "All the protein you need" (berry), FOR THE NEXT GEN "Clean milk-mix and bars" (indigo, "2+ years" badge), Plant Protein "Plant Protein comes clean." (green), then Protein Bars "Clean. Meet protein.", Protein Bars Pro "20g Protein. No chemicals.", Mini Protein Bars "Mini. Yet mighty.", Dark Cocoa Bars "Sweetened with dates", Energy Bars "Real food. Real energy.", Muesli "Cereal killa", Nut Spreads "Real nuts. Unreal taste." | Category entry (the only route to products from home) | arrow icon per card | "20g", "2+ years" |
| 5 | "Real food is flawed." (882 px) | "And those flaws are perfect!" (handwritten); "Our food doesn't always look perfect. (But it tastes great!) Proof that we didn't tamper with nature."; carousel of 4 vertical founder/talking-head videos (Whatmore, click-to-play) | Founder / authenticity | — | none |
| 6 | "We're also fixing food journalism." (990 px) | Venn sketch "What you eat / What you know / We're working on closing the gap / So is Barry!"; copy "We can't fix food without fixing food journalism…"; 3 cards: Truth Be Told, The Whole Truth Academy, ChemX (with an inline search box "Search for 'Palm Oil'") | Authority + email capture | "→" per card | "India's top health newsletter. Read by 50,000+." |
| 7 | Promo slider (360 px) | Hot-pink (#FB00B3) banner "New drop! Nuttin' comes close! 55g of wooow, 12g of protein." 2 slides | Offer / launch — the only "Shop" CTA on the page | "Shop Now →" | "55g", "12g of protein" |
| 8 | "Real food made by real people." (1003 px) | "Be it ingredients, process or the people who make it - we literally have #nothingtohide."; "PS- Our Bada Barkhana is an FSSC certified facility :)"; card "Our Bada Barkhana in 3D — See where our protein powders are made", toggle Protein Powders / Protein Bars, factory still with a 3D tag; sketch button "Revealed! The secret ingredient in our bars ▶" | Factory proof | "Click here to step into our bada barkhana" | none |
| 9 | "Real people. Real love." (1160 px) | "♥226K" badge; "We're blessed! Because we have you ♡"; 4-up testimonial cards: quote + photo + name + occupation + arrow; Lottie heart-tap hand; "STARS ♡ US! (and we didn't even have to pay for it)" celebrity avatars: Sara Ali Khan, Kajal Aggarwal, Soha Ali Khan, Kalki Koechlin, Arjun Kapoor, Malaika Arora, Sophie Choudry, Kris Gethin | Social proof (UGC + celebrity) | "Head to our wall of infinite love →" | "♥226K" (unlabelled) |
| 10 | "Come, join the fam!" (508 px) | "GO TRUTH SEEKERS!" sticker; photo; phone adds "Meet fellow health enthusiasts." | Community capture | "Join our Instagram Community →", "YouTube →", "LinkedIn →" | none |
| 11 | "STOP the PRESS! print THE LOOOVE ♥" (267 px) | 15 press cards (headline on pastel card + outlet + "2 min read"), then a logo marquee (Business Insider, News18, Times of India, The New Indian Express, YourStory) | Authority | arrows | "raises $6 million", "1 million views", "2 min read" |
| 12 | Payment strip | "Securely pay using:" Mastercard, Visa, Paytm, UPI, GPay, PhonePe | Trust | — | "Oh! and Cash On Delivery too :)" |
| 13 | Footer (#1A181E) | TBT badge "TRUTH-SEEKERS, UNITE! ONE, BS FREE, IN-DEPTH ARTICLE ABOUT FOOD & FITNESS. DELIVERED EVERY SATURDAY. FREE (FOR NOW)" + email; "Food Safety Connect App" + 2 QR codes; link columns (Contact Us, Terms of Service, My Account, My Loyalty Points, Privacy Policy, Our Policies, Why We Exist, Careers · 24g Protein Powders, 15g Protein Powders, Energy Bars, Protein Bars, Mini Protein Bars, Muesli, Nut Spreads, Dark Cocoa Bars · Why Prices Change, Protein Test Reports, Food Drink Test Reports, International Orders, Corporate Pantry, Unauthorized Sellers); social; "© 2026 Fitshit Health Solutions. All rights reserved." | Capture + policy | "Count me in" (lime) | none |

Testimonials quoted on home: "Finally a truly delicious and quality protein powder." — Amaan Bakali, Owner and Coach at Crossfit Third Eye · "It's so tasty, I didn't even feel like I was having a protein shake" — Prerna Maarvikurne, Student of Oberoi International · "Found my go-to Muesli" — Shailin Suvarna, Antal International, India Partner · "Tastes like it's been freshly squeezed" — Arjun Singh, Partnerships at Thought Over Design.

**Home has zero prices, zero star ratings and zero review counts.** It is a manifesto with category doors; selling happens on category pages.

---

## c. Collection — `/categories/protein-powder-pro`

| # | Section | What it holds | Conversion job | CTA wording | Visible numbers (verbatim) |
|---|---|---|---|---|---|
| 1 | Hero banner (full-bleed image ≈465 px) | "Super clean, suuuuper light protein." (dotted underline), 4 packs on a brown shipping box, 3 glasses | Range hero | none | none |
| 2 | "24g-30g Protein Range" | **Carousel, not a grid**: 12 cards, 4 visible at 1440, arrows + progress bar | Product entry, tiered by protein | "ADD TO CART" per card | see card table |
| 3 | "15g Protein Range" | 4 cards (Ragi Cocoa 1 KG, Cold Coffee 1 KG, two Sampler Packs of 7) | Beginner tier | "ADD TO CART" | ₹2,444 ₹2,999 ₹555 OFF · ₹845 ₹999 ₹154 OFF · "4.7 \| 1 x 1 kg", "4.5 \| 1 x 1 kg", "4.7 \| 1 x 210 g", "4.6 \| 1 x 210 g" |
| 4 | "Every batch tested." banner | "6 different tests. All reports public." → Protein content · Heavy metals · Aflatoxins · Microbial contamination · Melamine spiking · Pesticide residues; packs on a box | Proof (promise + off-site link) | "VIEW ALL REPORTS" (black) — footer shows the reports live on a Notion page; not followed | "6 different tests" |
| 5 | "Real food made by real people." | same Bada Barkhana 3D card as home + "PS – Our Bada Barkhana is an FSSC certified facility :)" | Factory proof | "Click here to step into our bada barkhana" | none |
| 6 | "Full Transparency" graphic | "All the protein you need, none of the chemicals you don't." checklist image: NO THICKENERS · NO ARTIFICIAL SWEETENERS · NO HEAVY METALS · NO ADDED FLAVOURS · NO AMINO SPIKING AGENTS — The Whole Truth ✓ / Others ⊗ (text baked into the image) | Comparison | none | none |
| 7 | "Protein ke peeche kya hai?" | TV illustration (video embed, empty in capture) + "You, your spouse and your parents – all need more protein. But they don't start. Why? Because protein powders are a black box. This needs to change. … Hence, this film. … And that's the whole truth :)" | Education / objection (protein is for everyone) | "Read More.." (phone) | none |
| 8 | "Real People. Real Reviews." (cards) | 10 quote cards: quote, photo, name, occupation, arrow (Amaan Bakali; Ankush Datar "Marathon Runner. Weight Lifter."; Arjun Singh; Jayraj Ghelani "Professional Footballer"; Nalini Soni "Yoga Practitioner"; Pradnya, Prerna, Ronald, Santosh, Shikhar) | UGC proof | arrows | none |
| 9 | "Why choose us?" | Image-card carousel: Every batch tested · Light as water ("no heaviness • easy on your gut") · Isolate as primary source · Real Ingredients. Unreal Taste. ("No 'natural' flavours, No nature-identical flavours") · No ha[rmful] chem[icals] | USPs | none | "6 tests" |
| 10 | "Just 5-7 ingredients" | Flavour tabs (Light Cocoa active · Mango Milkshake · Strawberry Shake · Pista Badaam · Cold Coffee · more) + layered scoop illustration (WHEY PROTEIN BLEND / MILK / DATES / COCOA) + list | Ingredient transparency | tabs | whey protein isolate 50% · whey protein concentrate 24.9% · whole milk powder 9.0% · date powder 8.0% · cocoa powder 7.4% · bromelain 0.6% · monk fruit 0.1% "= 100%" |
| 11 | "Real People. Real Reviews." (text, berry band) | 7 white cards, key phrases bolded, name, 5 orange stars: Siddhant Tewari, Avi Dayal, Abhishek Nair, Hrishikesh, Synthia Nathan, Dr Thanvi, Dinesh Choithani | Review proof | none | 5 stars each |
| 12 | Payment strip + footer | as home | Trust / capture | "Count me in" | — |

**Not seen on the collection:** filters, sort, product count, per-serving or per-kg price on cards, review counts, "X sold", subscription, bundle builder (B.Y.O.B. lives only in the nav), quick view, wishlist, compare, sticky elements other than the header.

### Card anatomy (24g range, 1440: 4 cards ≈ 280 px wide, carousel)

| Slot | TWT | Notes |
|---|---|---|
| Badge | Ribbon tag with folded corner, top-left: "♥ Bestseller" (red), "Special Edition" (orange) | image, not text |
| Image | Pack cut-out on a pale tint of the flavour colour; "TrusLified" seal on Pista | the pack carries the copy |
| Rating pill | "★ 4.6 \| 1 x 1 kg" over the image bottom-left | rating + pack, **no count** |
| Card body | Flavour colour fill: pista #DC8A20, cocoa #6F1D46, isolate #44426A, unflavoured #7A6856; white text | card = pouch colour |
| Name | 2 lines, "Light Cocoa 24 g Protein Powder - Pack of 1 KG" (Obviously Narrow, white) | grams inside the name |
| Price | "₹4,384" + struck "₹5,399" + pill "₹1,015 OFF" | rupees-off, not % |
| Fine print | "MRP inclusive of all taxes" | |
| Variant chips | "500 G · 1 KG · 2 KG" (1 KG white = selected; yellow "Best Deal" flag on 2 KG) | a mini buy box on the card |
| Per-kg / per-serving | **not on the card** (only on the PDP size chips) | |
| CTA | "ADD TO CART" full-width white button | no Buy now on cards; "Notify me" for the out-of-stock Gulabox |
| Carousel | arrows + thin progress bar under the row | 1-per-row swipe on phone with next-card peek |

The 12 cards and prices (sale / MRP, rating): Pista Badaam 24 g 1 KG ₹4,989 / ₹5,999, 4.4 · Light Cocoa 24 g 1 KG ₹4,384 / ₹5,399, 4.6 · Unflavoured 30 g Pure Whey Protein Isolate 1 KG ₹5,649 / ₹7,499, 4.4 · Unflavoured Raw Whey Protein Concentrate 26 g 1 KG ₹3,384 / ₹4,499, 4.5 · Cold Coffee 24 g 1 KG ₹4,042 / ₹5,399, 4.4 · Mango Milkshake 24 g 1 KG ₹5,319 / ₹6,399, 4.2 · Strawberry Shake 24 g 1 KG ₹5,319 / ₹6,399, 3.9 · Isolate 30g 5 Sachets ₹1,214 / ₹1,499, 5 · Concentrate 26 g 5 Sachets ₹789 / ₹999 · Light Cocoa 1 sachet ₹195 / ₹200, 4.5 · Cold Coffee 6 sachets ₹1,072 / ₹1,199, 4.4 · Gulabox ₹1,260 / ₹1,400, 4.4 (Notify me). **TWT's 1 kg 24 g whey is ₹4,384 vs OWN's ₹3,899.**

---

## d. Product page — Light Cocoa 24 g Protein Powder, 1 KG

### Buy box anatomy (1440: gallery left ≈600 px, buy column right ≈380 px)

| Slot | TWT | Notes |
|---|---|---|
| Jump chips | "FAQs" · "Reviews" pills above the gallery | anchors |
| Gallery | 1 large image on a pink tint (#F9D7D5), arrows, 11 dots, thumbnail strip: pack front · "24g protein per scoop" · "Tastes like real cocoa." · "Isolate as primary source." · ingredient % card · "Every batch tested." · "Light as water" · more | infographics with baked-in text, like OWN's; **video in gallery: not seen** |
| Title | "Light Cocoa 24 g Protein Powder Pack of 1 KG" (berry, ≈36 px) | phone: title above the gallery |
| Rating link | Phone: "★★★★½ 4.6 out of 5 · 3076 verified reviews ▾" under delivery; desktop: same line sits below the fold under the sticky bar | count only on the PDP |
| Price | "₹4,384" + struck "₹5,399" + pill "₹1,015 OFF"; share icon | |
| BNPL | Snapmint card: "Pay ₹1461 now, rest over 2 months 0% interest on UPI with snapmint — See Plan" ("Pert." tab) | |
| Fine print | "MRP inclusive of all taxes" | |
| Variants | "Choose your pack size": Pack of 500 G ₹2,338 (₹4,676 Per KG) · Pack of 1 KG ₹4,384 (₹4,384 Per KG, selected) · Pack of 2 KG ₹8,679 (₹4,339 Per KG, "Best Deal" flag) | **per-kg on every chip** |
| Quantity | stepper "− 1 BOX +" | |
| ATC / Buy now | "ADD TO CART" full width (#6F1D46). "BUY NOW" exists only in the sticky bar | |
| Delivery / pincode | "Delivery Options" → "Enter pincode" + "Check" | seen on phone |
| Policy lines | "Free Shipping on orders above ₹500" · "Replacement and cancellation policy" (link) | |
| Offers / coupons | none in the buy box; announcement bar says "Discounts auto-applied in cart" | no coupon field |
| USP icons | none as an icon row; USPs live in the gallery infographics and a bullet list | |
| Subscribe | not seen | |
| Trust / payment icons | only the site-wide payment strip near the footer | |
| Blurb | Handwritten: "Clean as nature intended. No hidden chemicals, no artificial sweeteners, no chemical extraction processes. Light as your mood as you start the day. The least viscous, least dense protein shake." | |
| "What's inside?" | layered scoop illustration + Whey Protein Isolate 50% · Whey Protein Concentrate 24.9% · Whole Milk Powder 9% · Date Powder 8% · Cocoa Powder 7.4% · Bromelain 0.6% · Monk fruit 0.1% · "100%" | ingredient % in the buy column |
| Accordions | "Nutritional Facts +" · "Product Details +" (closed; not opened) | nutrition hidden one tap deep |
| Shelf life + negatives | "Use within 10 months of date of manufacturing." · "no added flavours · no artificial sweeteners · no adulterants" · "and no hidden * marks either 😜" | |
| Sticky bar, desktop | Appears on scroll under the header: thumbnail + "Light Cocoa 24 g Protein Powder - Pack of 1 KG" + ₹4,384 ₹5,399 ₹1,015 OFF + "ADD TO CART" (outline) + "BUY NOW" (filled) | |
| Sticky bar, phone | Bottom "ADD TO CART \| BUY NOW" split bar **replaces the tab bar** on the PDP | |

### Sections after the buy box

| # | Section | What it holds | Job | CTA |
|---|---|---|---|---|
| 1 | "Every batch tested." banner | "6 different tests. All reports public." + the 6 tests + pack and glass on a shelf | Proof (promise; results off-site) | "VIEW ALL REPORTS" |
| 2 | "Real People. Real Reviews." | the same 10 quote cards as the collection | UGC | arrows |
| 3 | "v/s" table | TWT pack **v/s** "Other Whey Proteins" (black tub): artificial sweeteners · artificial flavours · preservatives · anti-caking agents · anti-foaming agents — TWT ⊗ / others ✓ | Comparison | — |
| 4 | "Got questions? Lets dive in!" | 24-question accordion: Do I need protein powder even if I don't go to the gym? · How much protein do I need in a day? · What are BCAAs and EAAs? · Can my body use more than 25-30 g of protein in one go? · Will whey protein make me bulky? · Can teenagers have this protein? · Can I give this protein to my parents or older family members? · I'm pregnant or breastfeeding. Can I have this protein? · I have diabetes. Can I have this protein? · Will protein powder make me gain or lose weight? · What's the difference between whey isolate and whey concentrate? · How do I make my shake? Water or milk, and how much? · Can I consume 2 scoops per day? · Can I use protein powder for cooking? · Will this protein cause bloating, gas or acne? · I'm lactose intolerant. Can I have this protein? · What is bromelain, and why is it in my protein? · What is lecithin, and why is it in my protein? · What is monk fruit and is it safe? · Does this protein have added sugar? · How do you test your protein, and where can I see the reports? · What is the shelf life of this protein? · How should I store this protein? · Where is the protein powder made? | Objections | — |
| 5 | "Verified Reviews" | "★★★★½ 4.6 out of 5 — Based on 3076 reviews" + "WRITE A REVIEW ✎" + "No reviews available for this product yet." (list did not load in our capture) | Review proof | "WRITE A REVIEW" |
| 6 | Payment strip + footer | as home | | |

**Not seen on the PDP:** cross-sell / "you may also like", bundles, subscription, "X sold", nutrition table as text (behind an accordion we did not open), review photos, review filters or rating breakdown (list did not load), Q&A, EMI other than Snapmint, trust badges beyond payment logos, video in the gallery.

---

## e. Visual language

### Palette (hex sampled from the shots and the live CSS variables)

| Role | Hex | Where |
|---|---|---|
| Ink | oklch(0.145 0 0) ≈ #171717; body `#1A181E`, `#231F20` | headlines, copy |
| Berry (brand) | `#AB406C` (`--berry`), `#93385D` (dark), `#6F1D46` (darker) | links, outlines, ATC, selected chip, cocoa card, sticky BUY NOW; checkout CTA `#7C3851` |
| Page tints | PDP `#F9DFEA`; gallery `#F9D7D5`; collection sections `#FFEDF3`, `#EFD8E0`; reviews band `#762D4A` | the commerce pages are pink end to end |
| Flavour cards | pista `#DC8A20`, isolate `#44426A`, unflavoured `#7A6856`, cocoa `#6F1D46`; home category cards green `#629859`, Next Gen indigo `#5549DE` | card = pouch colour |
| Promo | hot pink `#FB00B3` banner; press cards `#FFCAF1`, `#FFD987`, `#E2CCF7` | |
| Proof banner | gradient `#E3C291` → mauve, white shelf | "Every batch tested." |
| Footer / bar | `#1A181E` footer, `#000` announcement, lime `#C1FE64` "Count me in", placeholder grey `#ECECEC` | |

### Type (sizes verified from the home HTML's Tailwind classes; collection/PDP ≈ measured from the shots)

| Role | Family | 390 | 1440 |
|---|---|---|---|
| H1 | Obviously Narrow 600 | 64.5 / 68.5 px (wraps to 5 lines) | 90 / 90.5 px |
| H2 | Obviously Narrow 600–700 | 60–64.5 / 70–73.5 px | 89–90 / 102 px |
| Section titles (collection, PDP) | Obviously Narrow | ≈ 40 px | ≈ 44 px ("24g-30g Protein Range"), PDP title ≈ 36 px |
| Body copy | **IBM Plex Mono** 400/500 | 18.5 / 29.5 px | 19.2 / 30.7 px; hero sub 20 / 30 |
| UI, cards, nav | Obviously 400–600 | 14.5–18 px | 15.5–18 px; card names 28.5 px |
| Accents, CTAs, asides | Good Dog New 400–500 (handwritten) | pills, "PS-", "And those flaws are perfect!" | |

**Watch-out for OWN:** TWT's body voice is IBM Plex Mono, the same family as OWN's live brand font. The approved direction already limits mono to numbers, labels and buttons with Archivo display and system body; keep it that way so OWN V2 never reads as a TWT cousin.

### Photography, density, badges, motion

| Aspect | TWT |
|---|---|
| Photography | Packs as cut-outs on flat colour or a tinted seamless; pack-on-shipping-box range shots; customer and celebrity portraits; founder talking-head vertical videos; no lifestyle stock. Sketch overlays everywhere (sparkles, arrows, underlines, hearts, Venn, TV, scoop) |
| Density | Generous: sections 450–1,160 px tall at 1440, 90 px headlines, max-width 1280 content, 16–24 px rounded cards, pill buttons with a 2 px berry outline. Commerce pages are denser and all-pink |
| Badges | Ribbon tags with a folded corner (Bestseller, Special Edition), yellow "Best Deal" flag, rating pill "★ 4.6 \| 1 x 1 kg", "₹1,015 OFF" pill, "TrusLified" seal, "2+ years", "♥226K" |
| Icons | Outlined circle-arrows, "✧" bullets, ⊗/✓ comparison glyphs, hand-drawn hearts, payment logos |
| Motion seen | CSS transitions only (0.2–0.5 s, Tailwind ease, 185 elements); press-logo marquee `marquee-left 19s linear` (runs on phone too); one Lottie (heart-tap hand) on load; carousels with arrows + progress bar; spinners; one `animate-fade-in`. **No scroll-driven animation, no pinning** (scrollY advances linearly through all 24 frames), no page transitions, no reduced-motion handling. Video: 4 click-to-play founder clips, 1 muted autoplay loop |

---

## f. Mobile (390)

| What changes | Detail |
|---|---|
| Header | 60 px: hamburger · centred logo · search · cart; announcement bar rotates one message at a time |
| Bottom tab bar | Fixed: HOME · SHOP · SEARCH · REORDER (red dot) · NEXT GEN (indigo tile) on home and collection |
| PDP bottom bar | "ADD TO CART \| BUY NOW" split bar replaces the tab bar; title moves above the gallery; "Delivery Options" pincode and the "4.6 out of 5 · 3076 verified reviews ▾" line sit under ATC |
| Cards per row | 1, at ≈75 % width with the next card peeking; swipe + progress bar; same mini buy box (chips + ATC) |
| Hero | H1 64.5 px wraps to 5 lines; cut-outs shrink to corners |
| Testimonials / press | 1.2-up swipe cards; logo marquee continues |
| Page length | 8,405 / ≈7,579 / 8,326 css px (≈ 9–10 viewports each) |
| Footer | 2-column links, social icons above them, QR codes become store icons |

---

## g. Where TWT beats a typical D2C site, and what it lacks

| TWT does well (beats the typical Shopify D2C) | What TWT lacks that OWN can own |
|---|---|
| Server-rendered hero at 400 ms, no preloader, no pop-up on arrival | **Per-batch results in the page.** TWT's proof is a promise ("All reports public") + a black "VIEW ALL REPORTS" button to an off-site Notion page. OWN's PDP already carries the 7-test results widget with public results |
| Three distinct type voices (narrow display / handwritten aside / mono body) that make every page sound like one person | **The 7th test.** TWT lists 6 tests; OWN adds the amino acid profile — the test that actually proves "no amino spiking", which TWT only claims in a checklist graphic |
| "Every batch tested." banner repeated on the collection and PDP | **Co-creation.** Nothing on TWT is voted on. OWN's "255,036 people voted" / "84% of you voted for the name" is a proof type TWT cannot show |
| Ingredient list that sums to 100 % with flavour tabs | **Front-of-pack full label as a rule.** TWT's front panel carries copy and tags; OWN prints the whole nutrition label on the front, larger than FSSAI's minimum (physical pack not verified here) |
| Per-kg price on every PDP size chip; "Best Deal" on the big pack | Filters, sort, product count on the listing — none |
| Card = mini buy box (chips + ATC) | Per-serving or per-kg price on cards — none |
| Sticky buy bar desktop and phone; Buy now only there (clean buy box) | Review list that loads, review photos, rating breakdown — not seen |
| Pincode check, free-shipping threshold, replacement policy link, BNPL, loyalty points, "Discounts auto-applied in cart" (no coupon hunting) | Cross-sell, bundles on PDP, subscription — none seen |
| 24-question FAQ written for parents, teenagers, pregnancy, diabetes, lactose | Reduced-motion handling, scroll craft — none; 6.5 MB of JS from trackers and checkout on every page |
| Reviewer cards with photo + **occupation** ("Marathon Runner. Weight Lifter.") | Home has no prices: a shopper from an ad must click twice to see one |
| Founder video carousel, 3D factory tour, FSSC claim, press wall of 15, newsletter "Read by 50,000+" | Error toasts ("Failed to fetch") visible in our capture on both commerce pages |
| Flavour-coloured cards make a 12-SKU range scannable | Nutrition table hidden behind an accordion; the "Full Transparency" checklist is an image (not searchable, not accessible) |

---

## h. Top 12 takeaways for OWN V2 (pattern → why it converts → OWN's own-data version)

| # | Pattern seen on TWT | Why it converts | How OWN does it with its own data (never TWT's look) |
|---|---|---|---|
| 1 | Proof banner on every commerce page, but results live off-site | Shoppers see "tested" at the moment of doubt | **Seven Stamps on the PDP and a "7/7" row on every card**, with the real per-batch values from the live TEST_RESULTS widget and a batch number. OWN shows results where TWT shows a button |
| 2 | "6 different tests" listed by name | Naming the tests makes the claim concrete | List OWN's 7 by name and set the amino acid profile apart as the test that proves no spiking; one sourced line, no "vs TWT" copy |
| 3 | Ingredient list that sums to 100 % with a scoop illustration | Turns "clean label" into arithmetic the shopper can check | The Unfold lifts OWN's printed label into live HTML: 93.0 / 6.8 / 0.2 % rows as text with source notes; nutrition values stay images until the client confirms them. The pouch's own pie-chart drawing, no mascot scoop |
| 4 | Per-kg price on each size chip; "Best Deal" on the big pack | Makes the bigger pack's value visible without a deeper discount | ₹/kg in mono on every card and chip, computed from `products.json` (₹3,899 / 1 kg); ₹ per scoop only where scoop size is stated |
| 5 | Card = mini buy box (size chips + ATC + rating) | Saves a page view per purchase | Label-box cards with the sizes that exist, "Add 1 kg" in mono, ★4.5 · 1,396 reviews quoted verbatim; ruled 0-radius boxes, not rounded colour cards |
| 6 | Range split by protein tier (24g-30g / 15g) | Shoppers self-select by goal before flavour | OWN's names already lead with grams: make the gram number the largest glyph on the card and the first sort axis in the Colour Code dock |
| 7 | Sticky buy bar (desktop: thumb + price + ATC + BUY NOW; phone: bottom bar) | Keeps the buy action within reach through 8,000 px of proof | Sticky label strip with price + batch stamp on desktop; 390 px bottom bar with the same feel, gated by motion-parity |
| 8 | Delivery doubts answered inside the buy box (pincode, free-shipping line, replacement link, dispatch window, loyalty) | Removes the last three objections at the price | Use only policies OWN actually has (`source/missing.md`); unknown thresholds become visible placeholders, never invented |
| 9 | "v/s Other Whey Proteins" ⊗/✓ table | Names the category fear and answers it in 5 seconds | OWN's version is **label vs minimum**, not us-vs-them (OWN Rules are anti-marketing): what the law requires on pack vs what OWN prints front-of-pack, larger than FSSAI's minimum size 4 |
| 10 | Reviewer cards with photo + occupation; "Verified Reviews 4.6 · 3076" | A job title is credibility; faces are proof of real people | OWN has ratings and counts but no review text captured: card slots stay honest placeholders until the client supplies reviews; meanwhile the Tally chapter (255,036 votes, 58/42 poll) is proof of people who *shaped* the product |
| 11 | Founder talking-head clips + 3D factory + FSSC line | The maker on camera beats a stock lab | OWN's real factory video and founder photos in the Factory chapter; the partner facility's WHO GMP / US FDA registration / 21 CFR Part 11 quoted with that attribution, no 3D |
| 12 | Content as authority (newsletter "Read by 50,000+", Academy, ChemX ingredient search, press wall) | Education makes the brand the referee of the category | Chapter "Read the label": the founder's Label Padhega India story, myth-or-fact and the whey tracker from `engage__*.md`; press only if the client supplies it |

Two things not to borrow: the all-pink commerce pages (OWN's rule: packaging never green; surfaces stay studio white + pouch pastels) and the handwritten/mono pairing (OWN keeps mono for data only).
