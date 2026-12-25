# Eco Home-Care Web References: Born Good pitch

Researched 2026-11-15, locally, with live fetches. 13 award-level references and 1 Indian concept demo, then a separate UX benchmark of 10 category leaders (3 of them Indian D2C stores).

## Read this first

| Question | Answer |
|---|---|
| Does any eco home-care store hold a web award? | **None verified.** An Awwwards title search for 46 brand names (32 of them home-care or eco-cleaning stores: Blueland, Cleancult, Dropps, smol, Kinfill, Ecover, Everdrop, Homethings, Koala Eco, Koparo, Beco and others) and 9 category words ("detergent", "refill", "laundry", "cleaning", "household" and others) returned no awarded home-care store. Sensitive Home (10 May 2022) and the Seventh Generation site redesign (7 Nov 2022) are listed as nominees only. One FWA search and two CSS Design Awards searches found none. |
| Where does the award bar come from, then? | From the nearest product type that has award-level work: **packaged consumables sold direct** (bottles, cans, sachets and boxes, colour-coded ranges, low ticket, bought again and again). All 13 references are labelled *adjacent*. |
| What that means for the pitch | The category is open. Born Good can be the first home-care store built at this level, in India or abroad. |
| What the category itself teaches | Conversion: refill loops, starter kits, subscribe blocks, proof with numbers. That is the UX benchmark table, kept separate from the look. |

**How each claim was checked**
- **Award**: the site's Awwwards page, fetched 2026-11-15 (award, date, studio, tags, element names). Element names are Awwwards' labels; how they behave on screen is **unverified unless marked "seen"**.
- **Live**: HTTP status from curl on 2026-11-15, a WebFetch of the page content, and a scan of the served HTML for named assets (3D models, videos, scroll attributes, CSS variables). "Seen" means it is in that content or HTML.
- **Not done**: no site was watched in a browser, so the motion feel (speed, easing, smoothness on a phone) is unverified for all of them. Before the motion plan, capture filmstrips at 390 px with `node engine/tools/ref-capture.js` for SŌM, Partake Foods and Morpho.
- **Stack names** (GSAP, Lenis, Hydrogen) are strings found in the HTML: a hint, not proof.
- **Prices**: Shopify `/products.json` (first variant) where the feed answered. Most feeds returned HTTP 429 (rate limit) today, so those prices are read from the page and marked "page".
- **Search limit**: the Awwwards text filter matches site titles, so a store listed under another title could be missed.

---

## At a glance

| # | Brand | Country | Tier in its market | Award (Awwwards) | Signature move | Home | Coll. | PDP | Live |
|---|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | Bucks Sauce | US (unverified) | Small-batch BBQ sauce | Site of the Day + Developer Award, 3 Jul 2026 | Bottle stop-motion, product grid animation | ● | ● | | 429* |
| 2 | SŌM | BE | Daily functional shot | Site of the Day, 4 Apr 2026 | 3D bottle on a "product details" scroll, buy block on home | ● | | ● | ✔ |
| 3 | /zeroz (Otsuka) | JP | Self-conditioning food | Site of the Day, 24 Aug 2026 | Five numbered chapters, ON / OFF use-case picker | ● | | | ✔ |
| 4 | **Mana Yerba Mate** ★ | CA | Canned drink, CA$36.99 a pack | Site of the Day, 13 Mar 2023 | Flavour-colour world, Lottie bubbles, 3D cans, footer game | ● | ● | | ✔ |
| 5 | ActiveHop | IT (inferred) | Hop water, 3 drinks | Site of the Day, 1 Oct 2025 | Rotating bottle, one identity per drink, named scroll path | ● | ● | ● | ✔ |
| 6 | Savor | US (unverified) | Sustainable fats (not a store) | Site of the Day, 10 Sep 2025 | Sustainability manifesto in stacked display type | ● | | | ✔ |
| 7 | Morpho Water | CR | Canned spring water | Honorable Mention, 12 Oct 2026 | Seven numbered scroll chapters ending in a data panel | ● | | ● | ✔ |
| 8 | **Partake Foods** ★ | US | Allergy-friendly cookies, mass grocery | Honorable Mention, 15 Aug 2026 | Two colours per product as CSS variables, GSAP on Shopify | ● | ● | ● | ✔ |
| 9 | David Protein | US | Protein bars, $39 a carton | Honorable Mention, 4 Feb 2026 | Subscription-first store, bundle reward, comparison | ● | ● | ● | ✔ |
| 10 | Absolute Collagen | UK | Collagen sachets, £24.48 | Honorable Mention, 13 Feb 2026 | Plan tiles with price per day, "transformation scroll" | ● | | ● | ✔ |
| 11 | Pouch | US | Wellness drink pouches | Honorable Mention, 15 Feb 2026 | Numbered sections 01 to 09, shop by solution, comparison table | ● | ● | | ✔ |
| 12 | **Bombon** ★ | RS | Swedish candy, 550 RSD per 100 g | Honorable Mention, 16 Sep 2025 + E-commerce Honors | Four colour "realms" in an illustrated kingdom | ● | ● | | ✔ |
| 13 | Zerocircle | **IN** | Seaweed-based packaging (B2B) | Honorable Mention, 7 Jul 2026 | An eco material story told as a scroll | ● | | | ✔ |
| + | Palmo (concept store) | **IN** | Demo, not a real shop | Honorable Mention, 9 Sep 2026 | 3D can showcase, "Pick a pack", loader | ● | | ● | ✔ |

\*429 = the site answers bots with a security checkpoint. The award is verified; the live page could not be read.
All 13 are adjacent category (food, drink, wellness, materials). Live column: ✔ = HTTP 200 and content read on 2026-11-15.

**Price-peer flag.** Born Good sells at ₹65 to ₹1,399 (median ₹199). Among the award sites, the low-ticket repeat-buy peers are **Mana Yerba Mate** (CA$36.99 a pack, feed), **Partake Foods** (grocery cookies; price not on the home page, feed 429) and **Bombon** (550 RSD per 100 g, page). The exact-band peers are Indian and sit in the UX benchmark: **Koparo Clean** (home cards from ₹179 to ₹699, page; its 900 ml detergent shows "From Rs. 179" against Born Good's 1 L at ₹199) and **Beco** (home cards ₹114 to ₹789, page).

---

## Reference cards

### 1. Bucks Sauce (adjacent: food)
- **URL:** https://buckssauce.com/ · US (unverified) · small-batch BBQ sauce; prices not read.
- **Award:** Awwwards Site of the Day, 3 Jul 2026 (7.34) + Developer Award (7.28) + E-commerce Honors, Jun 2026, by Buzzworthy and Juraj Molnár. Stack per Awwwards: GSAP, Vercel. Palette of two: #100B06 and #F5E4C7.
- **Moves worth learning** (all four are Awwwards element names and data; on-screen behaviour unverified): (1) **"Bottle stop motion animation"**, tagged "bottle, product, motion, illustration": a bottle animated as frames, which is the cheap alternative to real-time 3D. (2) "Home page products slider" and "Product grid animation": the range gets its own motion on home and on the grid. (3) "Interactive 3d fruit spread": the ingredients as an interactive object. (4) Awwwards lists a palette of only two colours.
- **Informs:** Home (hero pack moment), Collection (grid entrance).
- **Source:** https://www.awwwards.com/sites/bucks-sauce and https://www.awwwards.com/inspiration/bottle-stop-motion-animation-bucks-sauce. Live: HTTP 429 "Vercel Security Checkpoint" to curl and to WebFetch (twice), so the live page is unverified.

### 2. SŌM (adjacent: drink)
- **URL:** https://www.drinksom.eu/ · Belgium ("EST. BELGIUM, 2026", seen) · daily functional shot, sold in 7-day and 28-day packs at per-day prices (amounts not captured).
- **Award:** Awwwards Site of the Day, 4 Apr 2026, by .RAW. Tags: 3D, WebGL, GSAP, Scrolling, Transitions.
- **Moves worth learning:** (1) **"Product Details Scroll Experience"** (element tags: scroll, 3d, features): a 3D bottle tied to scroll; the HTML loads `/object/SOM_bottle_v4_compressed.glb` and two canvases (seen; the choreography itself is unverified). (2) **The buy block sits on the home page**: pack (7 or 28 days), subscribe at 10 % off or one-time, "4.8" from "80+ verified reviews", then "PROCEED TO CHECKOUT" (seen). (3) "SŌM RITUALS": five situation cards (Focus, Long Days, Start of Day, Creative Work, Meetings), each with "HOW SŌM HELPS" (seen). (4) "Contextual Page Indicator" (Awwwards name; unverified).
- **Informs:** Home (pinned pack and a buy block above the story), Product.
- **Source:** https://www.awwwards.com/sites/som. Live: HTTP 200, content and HTML read.

### 3. /zeroz by Otsuka (adjacent: wellness food)
- **URL:** https://otsuka-air.jp/ · Japan · a 30-sachet box sold through a separate online store; no price on the page.
- **Award:** Awwwards Site of the Day, 24 Aug 2026, by SHIFTBRAIN. Tags: Storytelling, Scrolling, Typography, WebGL, Three.js. Awwwards text: "Chapters unfold through 3DCG".
- **Moves worth learning:** (1) **Five numbered chapters**, each one short claim: energy, what changes it, the ingredient, the product, the experts (seen). (2) **An ON / OFF use-case picker**: For Work, For Sports, For Hobby, For Housework / For Break, For Holiday, For Relax, For Rest (seen). (3) Four chapter videos as section covers (`about.mp4`, `science_technology.mp4`, `product.mp4`, `interview.mp4`, seen). A Barba string in the HTML suggests app-like page transitions (hint).
- **Informs:** Home (chapter structure for "toxins out, goodness in"), sitewide transitions.
- **Source:** https://www.awwwards.com/sites/zeroz-brand-site. Live: HTTP 200, content and HTML read.

### 4. Mana Yerba Mate ★ price peer (adjacent: drink)
- **URL:** https://en.manayerbamate.com/ · Canada (Montreal) · **CA$36.99 a pack, 5 products (feed)**; "Sign up for automatic delivery* and save 10%".
- **Award:** Awwwards Site of the Day, 13 Mar 2023 (8.03; Animations / Transitions 9.2), by Louis Paquet, Michael Garcia and Pam. Shopify, custom theme "Mana" (seen).
- **Moves worth learning:** (1) **Four flavours as one colour family**: a flavour ticker, "Fresh, fruity, sparkling, beautiful colours", and 3D cans from `MANA_canettes__v5_WEBGL.gltf` (seen). (2) "Bubbly Page Transition" and "Colourful text animation" (Awwwards names); Lottie objects for bubbles, a rocket and four cards are in the HTML (seen). (3) A footer game: a can jumps obstacles, "Press Space to jump" (seen). (4) Voice inside the UI: "We don't deliver in space yet, but who knows..." (seen).
- **Informs:** Home, Collection (range → colour), sitewide transition.
- **Source:** https://www.awwwards.com/sites/mana-yerba-mate. Live: HTTP 200, content, HTML and feed read.

### 5. ActiveHop (adjacent: drink)
- **URL:** https://www.active-hop.com · Italy (inferred from the EN / IT switch) · sparkling hop water: three drinks and a discovery box; no prices on the home page.
- **Award:** Awwwards Site of the Day, 1 Oct 2025 (7.24), by Six Socks Studio. Tags: 3D, Infinite Scroll, Unusual Navigation, React, Shopify.
- **Moves worth learning:** (1) "Rotating Bottle" (Awwwards name); three canvases in the HTML (seen). (2) **Each product is three words**: Drop "Refreshing. Genuine. Pure.", Trail "Restoring. Natural. Tasty.", Rad "Rehydrating. Fit. Fresh." (seen). (3) **The page is a named scroll path**: `data-scroll-section` = intro, flavors, features, benefits, product-nutrition, pack-info, echoed by a trail in the header (seen). (4) "the rest is zero": Zero Alcohol, Zero Coloring, Zero Kcal, Zero Sugar (seen), the same form as Born Good's own "zero" list.
- **Informs:** Home, Collection (range identity), Product (scroll path).
- **Source:** https://www.awwwards.com/sites/activehop. Live: HTTP 200, content and HTML read.

### 6. Savor (adjacent: food, sustainability)
- **URL:** https://savor.it/ · US (unverified) · fats made without farmland; not a store.
- **Award:** Awwwards Site of the Day, 10 Sep 2025, by Resn. Tags: Colorful, Storytelling, Scrolling, Graphic design.
- **Moves worth learning:** (1) **A sustainability claim as a manifesto in stacked display type**: "From butter / to palm oil", "Without animals, hormones, antibiotics, farmland, or fertilizers.", then "more" repeated about six times before "of the foods we love" (seen). (2) Long image sequences between the lines; canvas and sticky sections in the HTML (seen; behaviour unverified). (3) A press grid where each logo links to its article (seen).
- **Informs:** Home ("toxins out, goodness in", "Beyond the Bottle").
- **Source:** https://www.awwwards.com/sites/savor. Live: HTTP 200, content and HTML read.

### 7. Morpho Water (adjacent: drink)
- **URL:** https://morphowater.com · Costa Rica · spring water in aluminium cans; no prices on the page.
- **Award:** Awwwards Honorable Mention, 12 Oct 2026, by Izak.studio. Tags: Shopify, 3D, Scrolling, Storytelling.
- **Moves worth learning:** (1) **Seven numbered chapters with an index "01/07"** (The beginning, The MORPHO life, Location … Your MORPHO) and section ids `#flow-hero` to `#flow-water` (seen). (2) The scroll runs on short videos (`costa-pacific.mp4`, `surf-motion.mp4`, `coast`, `forest`, `mist`), not real-time 3D (seen). (3) **The story ends in a data panel, then the product**: per can, Calcium 92.8 mg, Magnesium 5.28 mg, Potassium 5 mg, Silica 18 mg (seen). (4) Do not copy: a "00%" loader, an "Enter site" gate and a sound switch (seen).
- **Informs:** Home (chapter index, proof panel before the product), Product.
- **Source:** https://www.awwwards.com/sites/morpho-water. Live: HTTP 200, content and HTML read.

### 8. Partake Foods ★ price peer (adjacent: food)
- **URL:** https://partakefoods.com/ · US · allergy-friendly cookies in "11,000+ Retailers" (seen); no prices on the home page (feed 429).
- **Award:** Awwwards Honorable Mention, 15 Aug 2026, by Has Merit (site credit: design by Wonderkind). Tags: Colorful, GSAP, Shopify.
- **Moves worth learning:** (1) **Every product carries its own two colours**: `--product-bg-color` and `--product-fg-color` on each card, nine pairs of pastel ground + saturated ink, for example #82d8e7 / #00559b and #f4c0d6 / #bc0041 (seen in the HTML). (2) GSAP and ScrollTrigger on a custom Shopify theme (strings seen): this level runs on Born Good's platform. (3) Safety as four badges: wholesome ingredients, top 9 allergen free, always gluten free, safe for school (seen). (4) Tickers: "Delicious • Wholesome • Inclusive." (seen).
- **Informs:** Home, Collection (card colour system), Product.
- **Source:** https://www.awwwards.com/sites/partake-foods. Live: HTTP 200, home content and HTML read; the product page returned 429.

### 9. David Protein (adjacent: food)
- **URL:** https://davidprotein.com/ · US · **$39.00 per 12-bar carton (page)**; "Free shipping over $40".
- **Award:** Awwwards Honorable Mention, 4 Feb 2026, by Domaine. Tags: GSAP, Shopify, Tailwind. Elements: "Education Through Interaction", "Mobile-Optimized", "Engaging Product Cards", "Intuitive Bundling".
- **Moves worth learning:** (1) **A bundle with a visible reward**: "Add any 4 cartons to your cart, get 1 FREE", "Build my bundle", and a modal "You have earned the 5th carton for free." (seen). (2) "See how David compares with leading high protein bars" (seen). (3) A trust strip under the hero: "19,000+ positive reviews · Satisfaction Guarantee · Free shipping over $40" (seen). (4) "Quick shop" on every card (seen).
- **Informs:** Home (offer ladder), Collection (quick add), bag drawer.
- **Source:** https://www.awwwards.com/sites/david-protein. Live: HTTP 200, content read.

### 10. Absolute Collagen (adjacent: wellness)
- **URL:** https://www.absolutecollagen.com/ · UK · **£24.48, was £33.99, for 14 sachets (page)**.
- **Award:** Awwwards Honorable Mention, 13 Feb 2026, by Rotate°. Tags: Colorful, Shopify, Sanity, Astro. Elements: "Transformation Scroll", "Product Scroll", "Footer Reveal".
- **Moves worth learning:** (1) **The purchase block**: type → flavour → plan tiles (28 %, 45 % "Most Popular", 50 % "Best Value"), each with a **price per day** (£1.75 against £2.43), then "FREE DELIVERY | 90 DAY GUARANTEE | CANCEL ANYTIME" under the button (seen). (2) Proof as numbers: "The stats don't lie." (100 %, 8000 mg, 130 women over 12 weeks) (seen). (3) Rating at the title: 4.8 with 2,496 reviews (seen). (4) "Transformation Scroll" (Awwwards name; mechanics unverified).
- **Informs:** Product (pack ladder with a price per litre or per wash), Home (stats).
- **Source:** https://www.awwwards.com/sites/absolute-collagen. Live: HTTP 200, home and product page read.

### 11. Pouch (adjacent: wellness drink)
- **URL:** https://www.drinkpouch.com/ · US · 8 oz drink pouches; no prices on the home page (feed 429).
- **Award:** Awwwards Honorable Mention, 15 Feb 2026, by Dash. Tags: Shopify, 3D, Microinteractions. Elements: "Drop Navigation", "Footer Reveal".
- **Moves worth learning:** (1) **The home page is numbered**: 01 Our formulas … 09 Pouch 101 (seen). (2) "Shop by solution": four formulas, each card with flavour, size, a claim and Add to cart (seen). (3) A two-column comparison table, "Sip vs drip", six rows (seen). (4) GSAP ScrollTrigger, SplitText and Lenis strings plus seven videos in the HTML (seen): the weight is a warning, not a model.
- **Informs:** Home (numbered sections, comparison), Collection.
- **Source:** https://www.awwwards.com/sites/pouch. Live: HTTP 200, content and HTML read.

### 12. Bombon ★ price peer (adjacent: confectionery)
- **URL:** https://bombon.rs · Serbia · **550 RSD per 100 g (page)**. The studio's own project ("independent internal project", Awwwards).
- **Award:** Awwwards Honorable Mention, 16 Sep 2025 + E-commerce Honors, Sep 2025, by Square43 Studio. Stack: Next.js, GSAP, Shopify. Palette: #ECE7F2 and #9175B8.
- **Moves worth learning:** (1) **Four colour realms**: Sugar Rush ("The pink heart of the kingdom"), Sour Power ("A wild green land"), Cocoa Bliss and Licorizz, each with its own strip and "Shop now" (seen). (2) An illustrated world in layers: castle back and front, clouds, floating candy (seen; parallax inferred). (3) Paintings captioned "oil on canvas" as story chapters (seen). (4) The cart speaks in the brand voice: "No products in the cart...yet!" (seen).
- **Informs:** Home (the range as colour worlds), Collection.
- **Source:** https://www.awwwards.com/sites/bombon-royal-swedish-candy. Live: HTTP 200, content read.

### 13. Zerocircle (India; adjacent: eco materials, B2B)
- **URL:** https://zerocircle.in/ · India (Zerocircle Alternatives Pvt. Ltd.) · seaweed-based packaging coatings; no prices.
- **Award:** Awwwards Honorable Mention, 7 Jul 2026, by Kins. Framer. Tags: Social responsibility, Storytelling, Typography. Elements: "Vision Scroll", "Homepage Scroll".
- **Moves worth learning:** (1) **An eco claim written as a plain fact**: "We didn't change how packaging is used. We changed what it's made of." (seen). (2) Recognitions as a named list (Tom Ford Plastic Innovation Challenge grand prize, Nasscom Emerge 50) (seen). (3) Split-line display headings: "The / Zerocircle Effect" (seen).
- **Informs:** Home ("Beyond the Bottle", plastic neutral). It also shows an Indian studio and an Indian eco brand reaching this level.
- **Source:** https://www.awwwards.com/sites/zerocircle. Live: HTTP 200, content read.

### + Palmo (India; concept store, not a brand)
- **URL:** https://www.palmo.co.in/ · India · the page says the shop front is real but the shop is not. Demo prices: Single $3.50, 6 Pack $19.32, 12 Pack $35.70.
- **Award:** Awwwards Honorable Mention, 9 Sep 2026, by Vasav Prajapati, Gaurav Verma and Pritam Das. GSAP, Three.js, Next.js.
- **Moves worth learning:** "3D Product Showcase" (six canvases, seen). **"Pick a pack"** with one line per size: "One can, one moment", "A week of sips", "Best value - stock the fridge" (seen). A basket drawer with "$45.00 away from free shipping" (seen). A "0 percent loaded" loader and a fruit-slicing game (seen): not for a store.
- **Informs:** Product (pack picker copy), bag drawer (progress line).
- **Source:** https://www.awwwards.com/sites/palmo. Live: HTTP 200.

### Also verified, not carded
Award page and HTTP 200 checked on 2026-11-15; the move is already covered above.

| Site | Award | Lead worth a look |
|---|---|---|
| Matcha Cartel (matcha-cartel.com) | Honorable Mention, 28 Jun 2026 | "Matcha Pouring Scroll Video": a pour driven by scroll (element name) |
| Ring Pop (ringpopcandy.com) | Honorable Mention, 29 Sep 2026, by Manufactur | Shopify; "Homepage Scroll", "Draggable Candy Footer" |
| Ciao Energy (ciaoenergy.com) | Site of the Day, 30 Jul 2026 | three.js and a `.glb` can, sound; a launch microsite, not a store |
| Ciao Kombucha (ciaokombucha.com) | Honorable Mention, 24 Jun 2025 | 3D hero, "Product Focus" |
| MiCha Kombucha (micha.asia) | Honorable Mention, 16 Dec 2025 | "Flavours" section; WordPress + GSAP |
| Brets (brets.fr) | Honorable Mention, 1 May 2026 | A crisps catalogue turned into mini-games |
| Lula Avocado Oil (lulaoil.com) | Honorable Mention, 11 Jul 2026 | One-bottle Shopify store built around education content |

### Considered and excluded
| Site | Why excluded |
|---|---|
| SPYLT Milk (Site of the Day, 14 Mar 2025, by Tubik) | Award verified, but spylt.com is a Shopify password page today (theme "spylt-coming-soon"): the awarded build is not live |
| Bored Cow (Site of the Day, 12 Apr 2024, by Manufactur; Shopify) | tryboredcow.com now redirects to an unrelated gambling page |
| Plus, cleanwith.plus (Site of the Day, 8 May 2021; zero-waste body wash on Shopify) | The closest award winner to this category, but "This store is unavailable" (HTTP 404) |
| PureCult (purecult.in), Indian plant-based cleaners | HTTP 402 "Store unavailable" |
| Sensitive Home; Seventh Generation site redesign | The only home-care product brands found on Awwwards, both nominees without an award (10 May 2022; 7 Nov 2022) |
| Lupe Technology (CSS Design Awards "Special Kudos", Dec 2022, from a search result only) | A vacuum maker, not consumables; award page not fetched |
| Homethods (HM 2018), Clean Hugs (HM 2022), wearegentl (HM 2023) | A review blog, a WooCommerce skincare store and a men's care store: old or off-category |
| Happly (Site of the Day, May 2026), Joy Rush (HM, Jul 2026) | THC products: the wrong company for a family home-care brand |
| Function of Beauty (HM, 17 Nov 2023, by 1r Agency) | HTTP 200, but its move is a hair quiz builder, which Born Good does not need; content not read |
| Gielly Green (HM, 28 Jan 2026), Yucca Packaging (Site of the Day, 31 Jan 2026) | Luxury salon haircare; a B2B packaging catalogue |
| The Better Home (thebetterhome.com) | HTTP 200, but it is now a general home marketplace (cookware, luggage), not a home-care peer |

---

## UX benchmark: category leaders

These teach conversion, not the look. None holds a verified web award. All returned HTTP 200 and were read on 2026-11-15. The auditor's first-screen comparison of Koparo, Blueland and smol is in `audit/report/SUMMARY.md`; this table adds the refill, subscribe, bundle and transparency mechanics.

| Brand | Country | Price | What to learn (seen) | Informs |
|---|---|---|---|---|
| **Koparo Clean** ★ exact band | IN | Home cards from ₹179 to ₹699 (page; feed 429) | Trust strip at the very top: kid-safe, pet-safe, "COD available", delivery in 3-5 days. "Shop by Concern / Which Mess Matters?" with 7 tiles. Rails named by pack: "5 L - Mega Saver Packs", "Super Saver Refills 2 L + 3 L". Variant picker and Add to cart on the card. An Ingredients page, "What's Inside Matters." Weak spots: counters render "000 +", a badge that contradicts its price | Home, Collection |
| **Beco** ★ exact band | IN | Home cards ₹114 to ₹789 (page; feed 429) | "Build Your Own Box" and "Add 4, Pay for 2" printed on cards. Rating and count on cards (4.55, 5,821). Impact stats with numbers ("44% Lower Emissions", "30% Less Water Used"). "+" quick-add inside the cart drawer. Sticky bottom bar | Home, Collection, bag |
| **The Whole Truth** (adjacent: food) | IN | Not on the home page | The voice is the brand: "We make real food." "Food so clean, we declare each and every ingredient, proudly, upfront." Test reports linked in the footer. "Oh! and Cash On Delivery too :)" | Home (voice, proof) |
| Blueland | US | Feed 404 (headless) | "One container, refill it forever." How it works is three verbs per product: Fill · Drop · Clean ("Buy one bottle, refill it forever"). Proof with numbers: "4,000,000+ Homes Have Made the Switch", "100,000+ 5-Star Reviews and Counting". Category tiles with a one-line reason. Starter Kits first in the menu | Home, Product |
| Neat | UK | Starter kits £15.80 to £24.50 on sale (page) | "Refill. Repeat. That's neat." in 3 steps: Add water · Pour in the refill · Shake. A kit = bottle + 3 refills + tin, with "Choose your colour". Subscription perks as a block: Save 15 %, refills every 2 to 5 months, "skip, move, or cancel any time" | Home, Product |
| Kinfill | NL | From €20.80; refills €16 to €18 (page) | "The Ever Bottle": "Designed to be refilled, not replaced." "Refill Plan". Concentrates: "Just add tap water, refill your bottle". Cards state "3 scents, 5 colors available" | Home, Collection |
| Cleancult | US | $15.99 for 32 fl oz (page) | "Refill, not landfill." A four-item feature strip. "4.7 from 9,794 reviews". "Subscribe & save 5%". A "Certified Plastic Neutral Product" mark among partner logos | Home |
| Dropps | US | $10 to $202.78, median $34.20 (feed, 40 priced) | Subscribe 10 % with a cadence of 2, 3 ("most common") or 4 months. Count tiers 64 / 128 / 192 at 0 / 5 / 10 % off. Reviews filtered by mess (Set-In Stains, Pet Odor, Baby Messes). A certification row that includes **USDA Biobased Certified**, the mark Born Good also holds | Home, Collection, Product |
| smol | UK | Bundle £5.00, was £9.00 (page) | One starter path ("GET STARTED", "GET FREE TRIAL"). Four product tiles under "Why they switched." Trustpilot 4.5 with "10.6K+ reviews" | Home |
| Homethings | UK | From £6 to £25 (page) | A Starter Bundle flagged "BEST FOR NEW CUSTOMERS". The unit made concrete: "Each 5g tab fills a 500ml bottle". Voice: "The world is bonkers." | Home |

---

## From the engine's reference library

`library/references/` has no home-care entries; these fit by move. The four recent.design sites returned HTTP 200 on 2026-11-15.

| Source | Entry | Move | Use for Born Good |
|---|---|---|---|
| recent.design | MacBook Air (apple.com/macbook-air) | Giant type with the product sliding through it | The cream bottle passing through display type |
| recent.design | Postevand (postevand.com), read live | The pack explained part by part (Cap, Carton, Lining) with "97% plant-based materials" and the study named | A bottle and refill anatomy block for 72 % BioBased and "upto 70% less plastic" |
| recent.design | Vitra chair finder | Floating cut-outs; filters morph the set | A "which mess?" finder using the packs as cut-outs |
| recent.design | Honk (honk.me) | Flat bright ground, chunky two-colour headline | Flat pastel grounds with chunky lower-case headings |
| motionsites `techniques.md` | Techniques 6, 7 and 14 | Giant wordmark; product float (the cheap CSS variant); ambient micro-motion such as a pour | Hero pack float in CSS; a generated pour loop only if the direction asks for it and its cost is approved first |

---

## Synthesis: recurring patterns

Fit is judged for a phone on Indian 4G. The live site scores 16 on mobile Lighthouse (home), so weight decides.

| # | Pattern | Seen in | Born Good fit on mobile |
|---|---|---|---|
| 1 | **Colour-coded worlds**: each range owns a ground and an ink | Partake (CSS variables per product), Bombon (four realms), Mana (flavours), ActiveHop (three identities) | ✅ **Core.** The packs already do it: blue laundry, pink floor and bath, yellow kitchen, lilac hand wash and toilet, red repellents. Two CSS variables per product; near zero weight |
| 2 | **Scroll-driven pack moment**: the pack stays, the world around it changes | SŌM (3D model), Bucks Sauce (stop-motion), ActiveHop (rotating bottle), Morpho (videos) | ✅ **Signature moment**, built the light way. The bottles share one cream body and a colour-coded label (`source/contact-sheet.jpg`), so a pinned pack whose label and ground change reads as 3D without WebGL. Caps and triggers differ, so it may be a cross-fade between cut-outs. Suggested budget: about 300 KB of stills |
| 3 | **Numbered chapters with an index** | Morpho (01/07), /zeroz (Chapter 1 to 5), Pouch (01 to 09), ActiveHop (scroll path) | ✅ A chip rail that follows the scroll. Gives the long home page a spine and a way to jump to "shop" |
| 4 | **Kinetic manifesto type** | Savor (a repeated "more"), Pouch (SplitText), Partake and Mana (tickers) | ✅ "Have A Clean Day!" and the lower-case headings ("toxins out, goodness in") as split-line reveals. Text only; plays once, then rests |
| 5 | **The refill loop in three verbs** | Blueland (Fill · Drop · Clean), Neat (Add water · Pour · Shake), Kinfill ("refilled, not replaced") | ✅ Born Good has the ladder already: 1 L bottle, 2 L refill, 3 L and 5 L cans, plus concentrates ("10 ml washes 6-8 kg"). Three steps and a scroll-driven pour from pouch to bottle is the second transformation |
| 6 | **Proof as numbers, before the ask** | Absolute Collagen ("The stats don't lie."), Morpho (data panel), Postevand (pack anatomy), Blueland, Beco | ✅ Live text counters: USDA Certified BioBased 72 %, tested by Bureau Veritas, 2,976 reviews, plastic neutral. Only figures from `source/`; the audit found them hidden in a closed tab |
| 7 | **Pack ladder with a unit price** | Absolute Collagen (price per day), Dropps (count tiers), Palmo ("Pick a pack" lines), SŌM (7 or 28 days) | ✅ Pack pills with price per litre, computed from the feed and labelled as computed. Text only |
| 8 | **Bundle with a visible reward** | David (4 cartons, 5th free), Beco ("Add 4, Pay for 2", BYOB), Neat (kits) | ✅ A progress line in the bag drawer for the live offers "Buy Any 3 for ₹499. Use Code: GET499" and "Above ₹999: Get a freebie worth ₹199", marked "offer as on the live site" until the client confirms |
| 9 | **Shop by mess or by moment** | Koparo ("Which Mess Matters?"), Pouch (by solution), SŌM (rituals), /zeroz (ON / OFF), Dropps (reviews by mess) | ✅ Large tap tiles by room or mess. Needs no new facts |
| 10 | **Ingredient honesty as content** | The Whole Truth, Koparo ("What's Inside Matters."), ActiveHop ("the rest is zero"), Partake (badges), Cleancult (free-from) | ✅ A "zero" wall (acid slurry, sulphates, phosphates, parabens, LAS, 1,4-dioxane) and the ingredient table the brand already publishes. The client must settle the sulphate wording first (`design/CRO-SPEC.md` §2) |
| 11 | **App-like page transitions** | Mana ("Bubbly Page Transition"), /zeroz (Barba, hint) | ✅ A wipe in the colour of the category being opened, under 400 ms. Feasible on Shopify with cross-document view transitions, falling back to a normal page load |
| 12 | **Shoppable editorial** | SŌM (Lab), Pouch (101), Neat (Cleaning Guides), Koparo (blog) | ✅ "the good blog" has 20 crawled articles; each guide can carry the pack it talks about with a quick add |
| 13 | **Subscription-first buy block** | SŌM, Absolute Collagen, Neat (15 %), Dropps (10 %), Cleancult (5 %), Mana (10 %) | ⚠️ The FAQ mentions subscriptions but none shows on the three pages. Build it only if the client confirms; otherwise show a refill reminder as a labelled concept |
| 14 | **Playful extra** (game, draggable footer) | Mana (can runner), Palmo (fruit slicing), Ring Pop (draggable candy) | ⚠️ Fits the voice, but only in the footer and never in the buying path. Leave for a later version |
| 15 | **Real-time 3D pack** | SŌM (`.glb`), Mana (`.gltf`), Ciao Energy (three.js), Palmo | ❌ Too heavy for a ₹199 median basket on 4G, and unnecessary: pattern 2 gives the same read from stills |
| 16 | **Loader or "Enter site" gate; sound** | Morpho (00 %, gate, radio), Palmo (loader), Pouch (sound) | ❌ The opening must play by itself and the main image must appear fast (it takes 6.9 s on the live home page). Phones browse muted |

**Verdict.** Born Good needs both halves, and the references show they are compatible: Mana (Site of the Day), Partake, David and Absolute Collagen (Honorable Mentions) are working stores on Shopify.

| Futuristic move to own | Born Good's version, from its own data | Learned from |
|---|---|---|
| **Chaptered worlds** | The range as five colour rooms (laundry, floor and bath, kitchen, hand wash and toilet, repellents) on a numbered chapter rail | Bombon, Morpho, /zeroz, Pouch |
| **Scroll-driven transformation** | One cream pack stays pinned while its label and ground change through the range; a second beat pours a 2 L refill into the 1 L bottle | SŌM, Bucks Sauce, ActiveHop; Blueland and Neat for the steps |
| **Kinetic type** | "Have A Clean Day!" and the lower-case headings as split-line and ticker type | Savor, Pouch, Partake, Mana |
| **App-like transitions** | A wipe in the colour of the category being opened | Mana, /zeroz |
| **Stark palette** | Cream, the five flat label pastels and one ink; bright, never dark, no gradients | Partake, Bombon, Bucks Sauce |
| **Shoppable editorial** | "the good blog" and a "which mess?" guide with quick add; the zero list and the ingredient table as content | SŌM, Koparo, Dropps, The Whole Truth |

The store half comes from the UX benchmark: a sentence and a button in the first phone screen, the pack ladder with a price per litre, proof numbers beside the button, the offer ladder as a progress line in the bag, and a buy bar that follows the visitor. Leave out a real-time WebGL bottle, loader and "enter" gates, sound, and games in the first version; treat subscription as a client question. No home-care store holds a verified web award today, so the pitch can say plainly that this would be the first.
