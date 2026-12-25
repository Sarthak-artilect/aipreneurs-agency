# Mishmash Naturals: live-site audit summary

> Stage 3, 2026-11-21. Pages: home `/`, collection `/collections/shop-all`, product `/products/natural-radiance-ritual-complete-kids-face-care-combo`. Detail and evidence: `home.md` (with site-wide issues S-1 to S-12), `collection.md`, `product.md`, `design/CRO-SPEC.md`, `audit/cro-probe/`, `audit/lighthouse/live-summary.md`.

## For the founder (plain English)

1. Your site already looks like you: bright, warm and playful, with real star ratings on every product. We keep that.
2. On a phone, your best-seller's own "Add to bag" bar sits on top of its price, and the main button is almost two screens down.
3. Phones wait about 15 seconds for that product's photo, and the page jumps while it loads.
4. The home page opens on a video with no words. In 5 seconds a parent cannot tell that you make safe makeup for kids.
5. Two gift values are live in the same screen: "₹699" in the top bar and "₹599" in the video.
6. Parents cannot filter your 42 products, and offer bundles show up as if they were separate products.
7. What earns a parent's trust (1–2 day dispatch, exchange if damaged, Ayush, your consultants) is buried, or missing near the button.
8. Your best line, "Kids Want To Play. Parents Want Safety.", sits three screens down.
9. Conversion score today: home 10.5, collection 11.5, product 11 out of 20. The redesign must reach 17.

## Top 10 fixes

| # | Fix | Issue IDs | Impact | Effort |
|---|---|---|---|---|
| 1 | Put the product buy block (price, quantity, Add to bag, policy line) inside the first phone screen. Show the sticky bar only after the main button scrolls away, and put the price on it. | P-1, P-2, P-12 | High | S |
| 2 | Show one gift offer, in live text, from one source (₹699 vs ₹599: client to confirm) | S-1, H-3, C-4 | High | S |
| 3 | Home hero: a live-text H1 in the brand's words, "for kids 3–14", one CTA with a price, one proof line | H-1 | High | M |
| 4 | Cut video and script weight: poster images, no hidden desktop clip on phones, lazy-load the description videos, remove duplicate GTM/GA4 tags, load checkout scripts only on intent | S-3, H-2, P-4 | High | M |
| 5 | Stop the product page jumping: reserve the heights of the banner, gallery and star widget | P-3, C-4 | High | S |
| 6 | Make filters and sort visible. Hide offer SKUs from the grid and show offers as a bundle block with the computed saving. | C-2, C-3 | High | S–M |
| 7 | A verbatim policy line under every button, and a trust strip (free shipping, 1–2 day dispatch, exchange if damaged within 48 hrs) | P-5, S-6, C-8 | High | S |
| 8 | Fix claims the page itself contradicts: drop "No Dyes & Fragrances", remove "Beauty-Temp", keep one review app (310) | P-6, P-7, P-9 | Medium (trust) | S |
| 9 | Move the meta tags back into `<head>`; clean up the product schema description | S-2, P-8 | Medium | S |
| 10 | Phone header: 48 px icons, search, a bag within reach; tappable phone and email; WhatsApp (number: client) | S-4, S-5 | Medium | S |

## What to keep (the redesign must preserve these)

| Keep | Where | Why |
|---|---|---|
| Bright marigold, cocoa buttons, pastel palette, chunky display serif | every page | The brand's look; owner rule "premium means bright" |
| Pastel pedestal product staging (clean frames, without baked-in text) | gallery frames 2–n | Distinctive and child-friendly |
| Real rating and count on every card ("4.9 (310)") | cards | Real proof, quoted verbatim |
| "Why Kids Needed Their Own Care & Makeup": Problem / Need / Mishmash Way | home | The brand's hinge, in its own words |
| Food-grade ingredient story (beetroot, strawberry, cocoa butter; "Just like colorful cakes…") | home, product FAQ | Answers the parent's main doubt |
| The product sub-line "Made for Kids 3–12 yrs · Edible-safe ingredients · Approved by Ayush Mantralaya" and its 4 tiles (Ayurvedic & Toxin-Free, Safe for Kids, Edible-Safe, Easily Washable) | product | Strong, specific and verbatim |
| What's Inside, ingredients per item, how to use, net quantity, expiry, manufacturer | product | Complete product facts |
| Reviews block: 4.9 · 310 · 271/34/5/0/0, photo reviews, Hinglish quotes verbatim | product | The best proof on the site |
| Product FAQ (colour source, sensitive skin, age, accidental ingestion) | product | Real objections, answered |
| Founder story (Kanika, and Mishka, "the MISH") | home | Origin and trust |
| Expert panel (3 consultants) and stall/event proof | home, product | Credibility without invented claims |
| Collection density: the first card's price and button already sit inside the first phone screen | collection | Already meets the intent of item 14 |

## Benchmark (fetched as text 2026-11-21; patterns only, never copied)

| Site | Country · category | Does well | Mishmash already beats it on | Lesson for the revamp |
|---|---|---|---|---|
| Rosajou (rosajou.com) | France · kids' makeup | A six-item reassurance strip (free delivery from €40, Made in France, natural, free of endocrine disruptors, easy returns, secure payment); a live-text category headline ("La première marque de maquillage spécialement conçue pour les enfants"); review counts on cards; gift sets as a category | Large real rating counts; the ingredient story | A visible trust strip of real promises, and a live-text headline that names the category and the audience |
| Klee Naturals (kleenaturals.com) | USA · kids' makeup | Free-shipping threshold in the bar; a "No Talc / No Parabens / No Petrolatum / Non Toxic" badge row; shop by category, with **Play** vs **Tween** kits and Starter vs Deluxe | Aggregate ratings on cards; expert panel; Ayush | Shop by age and kit size; "what's left out" badges that match the ingredient list |
| The Moms Co (themomsco.com) | India · toxin-free mother and baby care | Category tiles (Baby Care, Mom Care, Essentials, Bestseller, Combos); a priced combo in the bar ("4 Baby-Care Favourites @ 999"); a big social-proof line ("Loved by 70 lakh"); shoppable videos; email signup | Ratings and safety story visible in text; founder story | Combos as their own priced entry; each video placed next to the product it sells |

## Conversion baseline (live)

| Page | CRO /20 | ★ failed | Phone: headline | Phone: price | Phone: buy button | Sticky | Pop-up | Lighthouse mobile |
|---|---|---|---|---|---|---|---|---|
| Home | **10.5** | 1 (0), 2, 11, 19 | none | first card at 903 px | 956 px (1.1 screens) | none | none | 39 · LCP 7.8 s · 15.4 MB |
| Collection | **11.5** | 1, 2, 11, 19 | "Shop by category" at 206 px | 701 px ✓ | 737 px ✓ | none | none | 36 · LCP 14.8 s · TBT 4.2 s |
| Product | **11** | 2, 11, 19 | 649 px ✓ | 777–801 px, **covered** by the bar (783–844 px) | 1,399 px (1.7 screens) | from load, no price | none | 20 · LCP 15.3 s · CLS 0.455 |

### Three measured phone numbers per page

| Page | 1 | 2 | 3 |
|---|---|---|---|
| Home | **No headline**: the first phone screen has no `<h1>` and never says "kids" in live text | First Add to bag at **956 px** (1.1 screens), under a bar saying **₹699** and a video saying **₹599** | **8.1 MB** of video, of which **3.0 MB** is a desktop clip that phones download and never show (LCP 7.8 s) |
| Collection | **0** visible filter or sort controls for **42** products over 2 pages (built, but hidden) | 8 of the 42 entries are offer SKUs; two "at ₹750" items are priced **₹550** | Main thread blocked for **4.2 s**; LCP **14.8 s** |
| Product | The price at **777 px** sits **under** the sticky bar (which starts at **783 px**) | The main Add to bag is **1.7 screens** down (1,399 px) | **15.3 s** to show the main photo, and the page jumps while loading (CLS **0.455**; "poor" starts at 0.25) |

### The three for the pitch
1. On a phone, the best-seller's own buy bar covers its price, and the real Add to bag is 1.7 screens down.
2. That page takes 15.3 s to show its photo on a phone and jumps while it loads (CLS 0.455).
3. The home page's first phone screen has no headline, and it shows two gift values (₹699 and ₹599).
