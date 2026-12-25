# Breathing, Sleep and Recovery Web References: PureFlow pitch

Researched 2026-11-15. 13 award-level references (1 breathing, 1 clean air, 5 health-data and medical, 3 performance hardware, 3 price peers incl. 1 Indian) + 2 labelled extras. Category leaders sit in a separate UX benchmark (13 rows).

**How each claim was checked**
- **Award claims** come from the site's own Awwwards or CSS Design Awards page, fetched 2026-11-15 (award, date, studio, element names, tags). "Honors" and "Developer Award" labels come from the Awwwards listing cards. Element names are Awwwards' words: a move is only called **seen** when it appeared in my own capture.
- **Live check** = HTTP status from curl on 2026-11-15, plus a real-browser capture (Chrome via `engine/tools/ref-capture.js`, 1440 × 900 and 390 × 844, wheel-scrolled, filmstrips kept in `research/captures/`). The capture browser has no GPU, so WebGL scenes often drew nothing: those moves are marked **not seen**.
- **Seen** = visible in the capture or in the page text fetched that day · **Named** = on the award page only · **Inferred** = read from the asset list.
- **Prices** come from the store's `/products.json` where it answered. Shopify returned 429 to this machine for most stores, so most prices are from the page and say so.
- **Country** is from the site where it states it; otherwise marked unverified.
- Product pages in the UX table were probed on a 390 × 844 phone (three screenshots each + DOM probe for sticky bars and buy-button position).

---

## At a glance

| # | Brand | Country | Tier | Signature move | Home | Coll. | PDP | Live |
|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | **Frequency Breathwork** (breathing) | US* | App, free entry | Video hero dissolves into breathing line-art; benefits as an orbit diagram | ● | | ● | ✔ |
| 2 | **TruAQ** (clean air) | CA | Air purifiers | Pinned particle field that clears; ring-gauge calculator | ● | | ● | ✔ |
| 3 | Oura Ring (sleep wearable) | FI* | Premium wearable | Need cards; stat with its survey basis printed | ● | | ● | ✔ |
| 4 | Vision by Dandy (medical device) | US* | B2B device | Device turns on scroll; "24.9% faster" with its limits | ● | | ● | ✔ behind a notice |
| 5 | Superpower (health data) | US | $199 membership | Numbers-first story, 4-step how it works | ● | | ● | ✔ redesigned |
| 6 | Bevel Health (strain / sleep / recovery) | US* | App | One number per card with a live gauge | ● | | ● | ✔ |
| 7 | **Nervana** (adhesive patch) | US | $120 | Patch on skin, then splits into layers on scroll | ● | | ● | ✔ |
| 8 | Blunt Umbrellas (Shopify) | NZ* | $89–$299 | Line drawing becomes the product, hotspots, parts wall | ● | ● | ● | ✔ |
| 9 | Lightweight (performance hardware) | DE | High-end | Exploded wheel assembles as the loader | ● | | | ✔ desktop only |
| 10 | **David Protein** ★ (Shopify) | US* | $39 / 12 bars | Spec chips on cards, toggle comparison, video rail that sells | ● | ● | ● | ✔ |
| 11 | **LAB46** ★ (Shopify) | DE | €29.99–€44.99 | Range as a 3-phase cycle; quick-add chip in the hero | ● | ● | ● | ✔ |
| 12 | **Flux Theory** ★ (Shopify) | **IN** | ₹269–₹499 | Fogged glass wiped clear on scroll; 5 persona worlds; "skip to buy" | ● | ● | | ✔ desktop, phone hero only |
| 13 | Lupine Lights (Shopify Plus) | DE | Performance gear | Black + one accent; finder as the hero CTA; compare | ● | ● | | ✔ |
| + | Radian (electric enduro bike) | NL* | Vehicle | Sticky feature list, one line lit at a time | | | ● | ✔ |
| + | Merrell Agility Peak 5 (concept demo) | FR* | Demo | 3D shoe taken apart on scroll | ● | | | 3D not seen |

\*country unverified today. ★ = price peer.

**Price-peer flag.** PureFlow's core range is ₹699–₹3,299. Closest: **Flux Theory** (₹269–₹499, Indian), **David Protein** ($39), **LAB46** (€29.99–€44.99, median €37.99). In the UX table, **The Whole Truth** (₹342–₹1,337) is the Indian price peer for conversion.

**Category gap.** Awwwards title search for nasal, nose, snor, strip returned no sites; tape, sleep and breath returned no strip or mouth-tape brand; CSSDA "nasal" returned none. No direct competitor found holds a web design award. The category is open.

---

## Reference cards

### 1. Frequency Breathwork (category: breathing)
- **URL:** https://www.frequencybreathwork.com/ · US (copy mentions NYC, unverified) · breathwork practice and iOS app, no product prices
- **Award:** CSS Design Awards **Website of the Day, 19 Dec 2025** (tags: scroll, typographic, WebGL; category wellbeing) + Awwwards **Honorable Mention, 18 Dec 2025**, credited to Artemii Lebedev. Stack seen: Webflow, GSAP 3.15 + ScrollTrigger, Lenis, one full-screen canvas.
- **Moves worth learning**
  1. **Seen:** the hero video (forest) is cut away by thin curved lines that sweep the frame as you scroll; the page turns from dark video to paper white and the lines stay as a slow, breathing frame. Same on the phone.
  2. **Seen:** a "Frequency" orbit: one circle, eight benefits appear around it one by one on scroll. Benefits drawn as a diagram, not a bullet list.
  3. **Seen (text):** proof with its source: "In a single breathwork session, veterans with PTSD saw anxiety drop by 75% on average", then a "Clinical Evidence" card naming the partner lab, then "How breathwork transforms the nervous system" (mechanism cards: CO₂ tolerance, HRV).
- **Watch out:** a newsletter modal took the screen after about 1.5 scrolls in both captures; 14 videos, about 19.7 MB; sound toggle in the header (opt-in).
- **Informs:** Home (hero transformation, mechanism), Product (how it works).
- **Source:** https://www.cssdesignawards.com/sites/frequency-breathwork/48572/ · https://www.awwwards.com/sites/frequency-breathwork · live HTTP 200 + capture `captures/01-frequency-breathwork-phone.jpg`.

### 2. TruAQ (adjacent: clean air)
- **URL:** https://www.truaq.com · Canada ("Canada's leading supplier of medical-grade air purifiers", the site's words) · prices not captured
- **Award:** Awwwards **Honorable Mention, 9 May 2023**, by Digital Panda. Named elements: Loading and Intro Interactions, Scrolling Particles, Animated Air Quality Calculator. Stack seen: Webflow, GSAP ScrollTrigger, Lenis, Lottie.
- **Moves**
  1. **Seen on phone:** air made visible. A pinned full-screen canvas (844 px inside a 5,216 px track) where particle shapes drift while the copy steps from "Ultrafine particles are all around us" to "Say goodbye to 99.99% of harmful particles".
  2. **Seen:** colour chapters: peach hero, deep teal problem chapter, paper white answer.
  3. **Seen:** a calculator with a ring gauge that starts at 0% (pick your space, see the harmful-particle percentage).
  4. **Seen:** one stat with its unit under the hero product: "99.99% · Removes particulates as small as 0.007μm".
- **Watch out:** a newsletter slide-in covers the lower third of every phone frame; about 11 MB of JS.
- **Informs:** Home (airflow chapter), Product (test-result gauge).
- **Source:** https://www.awwwards.com/sites/truaq-clean-air-for-everyone · HTTP 200 + `captures/02-truaq-phone.jpg`.

### 3. Oura Ring (adjacent: sleep wearable)
- **URL:** https://ouraring.com · Finland (unverified today) · smart ring; a banner says it sells in India through Croma and Amazon
- **Award:** Awwwards **Honorable Mention, 21 Apr 2025** + **E-commerce Honors, Apr 2025**, by Instrument. Earlier build: CSSDA Special Kudos, 9 Nov 2020. Named elements: Oura Ring 4, Home hero, "Spend a day with Oura" (microcopy), Products page transition.
- **Moves**
  1. **Seen:** entry by need, not by product: a row of cards ("Sleep and Rest: Get the best sleep of your life", Activity, Heart, Stress…), each with a "+" to open.
  2. **Seen:** a stat with its basis printed on the page: "86% of Oura Members see their health improve¹" → "¹ Based on a 2026 survey with 3,501 Oura members after using Oura Ring for 30 days", plus a "general wellness, not diagnosis" footnote.
  3. **Seen:** member stories tagged by theme, and an article "How Oura Measures Sleep and Validates Accuracy" on the home page.
  4. **Named, not seen:** transition into the products page.
- Calm two-colour system (cream #F7F1E8, charcoal #1D2C38), serif display. No canvas or video on the home page.
- **Informs:** Home (need finder, proof), Product (footnoted claims).
- **Source:** https://www.awwwards.com/sites/oura-ring · https://www.cssdesignawards.com/sites/oura/38096/ · HTTP 200 + `captures/03-oura-phone.jpg`.

### 4. Vision by Dandy (adjacent: medical device)
- **URL:** https://www.meetdandy.com/technology/intraoral-scanner/ · US (unverified) · B2B dental scanner, no consumer price
- **Award:** Awwwards **Honorable Mention, 6 Nov 2025** + **Product Honors, Nov 2025**, by Noomo Agency. Named elements: Hero 3D scroll, Competitors, On-scroll 3D animation, Product details animation. Tags: Data Visualization, Storytelling, 3D, GSAP, Blender.
- **Moves**
  1. **Partly seen:** the device is the hero. It turns from upright to horizontal over the first five scroll steps on near-black green (canvas at both widths). No model file was requested and about 8.7 MB of images were: **inferred** pre-rendered frames on a canvas, not live WebGL.
  2. **Seen:** the intro sentence lights up word by word as you scroll.
  3. **Seen (text):** a measured claim with its limits beside it: "Full-arch scans in 45 seconds", "24.9% faster than leading scanners", then "Based on internal data comparing average scan times. Results may vary…". This is PureFlow's exact situation with its 36-adult test.
  4. **Named, not seen:** competitor comparison module.
- **Live note:** the page opens under a notice ("content intended exclusively for dentists and oral healthcare professionals"). I did not click through it. The frames show what is visible behind it, and the copy is from the page text.
- **Informs:** Home hero (device anatomy), Product (test numbers with limits).
- **Source:** https://www.awwwards.com/sites/vision-by-dandy · HTTP 200 + `captures/04-dandy-vision-desktop.jpg`.

### 5. Superpower (adjacent: health data membership)
- **URL:** https://superpower.com · US · membership, "What could cost $10,000 is now $199" (page)
- **Award:** Awwwards **Site of the Day, 13 Aug 2024** + Developer Award, by Daybreak Studio. recent.design feature (page live 2026-11-15; also in `library/references/recent-design/catalog.json`). Named elements: Landing wormhole, Timeline, Baseline, Protocols, Doctors & Advisors.
- **Live today:** redesigned since the award. The wormhole hero is **not** on the home page now.
- **Seen:** (1) a numbers-first headline, "More of the Numbers that Matter"; (2) a 4-step "How it works" where each card puts product UI inside a photo (Build your baseline → See what matters → Build your protocol → Track and refine); (3) a price anchor and doctors with their institutions.
- **Watch out:** cookie bar plus a discount modal cover the phone screen; about 96 MB of video requested on desktop.
- **Informs:** Home (how it works, doctors), Product (price anchor).
- **Source:** https://www.awwwards.com/sites/superpower · https://recent.design/i/atj1h6z-superpower · HTTP 200 + `captures/05-superpower-phone.jpg`.

### 6. Bevel Health (adjacent: strain, sleep and recovery app)
- **URL:** https://www.bevel.health · US (unverified) · app
- **Award:** Awwwards **Honorable Mention, 11 May 2026**, by NOOON. Tags: App Style, Data Visualization, Colorful. Webflow + GSAP.
- **Moves**
  1. **Seen on phone:** three stacked cards, "Strain · Sleep · Recovery", each one number with a gauge or graph playing inside a phone frame (17 short clips, about 7.9 MB in total).
  2. **Seen:** the page flips from light to dark for one chapter, then back.
  3. **Seen:** the rating sits in the hero ("4.8 / 64.7k ratings globally") with "Works with" wearable logos.
- **Informs:** Home ("Perform | Breathe | Recover" as three metric cards), Product (test results).
- **Source:** https://www.awwwards.com/sites/bevel-health · HTTP 200 + `captures/06-bevel-phone.jpg`.

### 7. Nervana (adjacent: adhesive patch worn on skin)
- **URL:** https://nervana.reformcollective.com · US ("Free U.S. shipping") · patch $120 (page). Hosted on the studio's subdomain, so this may be the studio build, not the brand's store (unverified).
- **Award:** Awwwards **Honorable Mention, 3 Feb 2025**, by Reform Collective. Named elements: Scrolling to Expand, Hover Interaction.
- **Moves**
  1. **Seen on phone:** a pinned full-bleed photo of the patch on a shoulder while three statements swap over it.
  2. **Seen on phone:** the patch turns from top view to an angled view and separates into two layers as you scroll ("How it works"). No canvas or video in the capture: **inferred** image layers moved by scroll. This is the closest live parallel to PureFlow's exploded-strip render.
  3. **Seen:** one giant word as a marquee, copy revealed word by word, and a "use it where you need it" list in mono caps.
- **Watch out:** its efficacy copy ("acts as an antenna to divert pain signals") is no model for a registered medical device. Learn the motion, not the claims.
- **Informs:** Home (hero, anatomy), Product (how it works).
- **Source:** https://www.awwwards.com/sites/nervana-health · HTTP 200 + `captures/07-nervana-phone.jpg`.

### 8. Blunt Umbrellas (adjacent: engineered product on Shopify)
- **URL:** https://bluntumbrellas.com · New Zealand brand (unverified; US store captured) · $89–$299 (page; `/products.json` 429)
- **Award:** Awwwards **Honorable Mention, 9 Oct 2026**, by Studio Almond. Shopify + GSAP. Named elements: 3D Product Explorer, Product Exploration, Product Page Variant Selector, Repair Center.
- **Moves**
  1. **Seen (desktop):** a line drawing of the product becomes the real product and turns on scroll, then "+" hotspots open on it ("The BLUNT difference"). The canvas is present on the phone (390 × 243).
  2. **Seen on phone** (`/pages/umbrella-explore`): a flat-lay wall of every part, and a 4-part breakdown (Canopy, Frame, Shaft, Handle).
  3. **Seen:** a test claim with its condition ("Wind tunnel tested: rigorously tested to 115km/h in controlled conditions"), a spec table with a metric / imperial switch across models, a press quote in display type.
- **Watch out:** a 10%-off modal covers the phone screen mid-page; 30–39 MB of video.
- **Informs:** Home (anatomy), Collection (compare table), Product (specs, test).
- **Source:** https://www.awwwards.com/sites/blunt-umbrellas · HTTP 200 + `captures/08-blunt-home-desktop.jpg`, `08-blunt-explore-phone.jpg`.

### 9. Lightweight (adjacent: performance hardware)
- **URL:** https://lightweight.info · Germany ("Handmade in Germany") · carbon wheels, no prices on home
- **Award:** Awwwards **Site of the Day, 15 Feb 2026** + **Product Honors, Jan 2026**, by VKZ Studio. Next.js + Three.js + GSAP. Named elements: Loading animation, Page transition, Fullscreen video, 3D scroll animation, 3D scroll interaction.
- **Moves:** (1) **Seen (desktop):** the loader is the product in exploded view (rim, spokes and hub apart) that assembles as the page opens. (2) **Seen:** all-caps chapter labels (Philosophy, Craft, Innovation, Evolution) on pure black. (3) **Named, not seen:** scroll-driven 3D and page transitions.
- **Live note:** one `.glb` model and three full-screen canvases. They stayed blank in the phone capture and the desktop capture stopped after 11 frames. Treat the phone experience as unverified.
- **Informs:** Home hero (exploded → assembled).
- **Source:** https://www.awwwards.com/sites/lightweight · HTTP 200 + `captures/09-lightweight-desktop.jpg`.

### 10. David Protein ★ price peer (performance nutrition on Shopify)
- **URL:** https://davidprotein.com · US (unverified) · $39 per 12 bars (page; `/products.json` 429)
- **Award:** Awwwards **Honorable Mention, 4 Feb 2026**, by Domaine. Shopify, GSAP, Tailwind. Named elements: Education Through Interaction, Minimal & Performant, Mobile-Optimized, Engaging Product Cards, Intuitive Bundling.
- **Moves**
  1. **Seen:** every product card carries three spec chips above the name ("150 Calories · 28g Protein · 0g Sugar").
  2. **Seen:** "See how David compares with leading high protein bars": a chart with two toggles (Calories from protein / Macros), drawn on a canvas (360 × 506 on the phone).
  3. **Seen:** "Built on science. Backed by partners." with named experts and bios; a trust marquee ("19,000+ positive reviews · Satisfaction Guarantee · Free shipping over $40"); "3rd party tested" in the announcement bar.
  4. **Seen:** a creator-video rail where each clip carries its product chip and "Shop Now"; a bundle block with three bullets. Black + gold with a serif.
- **Watch out:** a subscription modal fills the phone screen mid-page; about 54 MB of video requested.
- **Informs:** Collection (cards), Product (compare, bundle), Home (experts, video rail).
- **Source:** https://www.awwwards.com/sites/david-protein · HTTP 200 + `captures/10-david-protein-phone.jpg`.

### 11. LAB46 ★ price peer (adjacent: science-led intimate care, adult category)
- **URL:** https://lab46.de/en · Germany · **€29.99–€44.99, median €37.99, 9 products** (`/products.json`)
- **Award:** Awwwards **Honorable Mention, 1 Jan 2026** + **E-commerce Honors, Jan 2026**, by Series Eight. Shopify. Named elements: Collection Cards, Product Detail, Product Benefits (scroll), The Science, Ingredients.
- **Moves**
  1. **Seen:** the range is a three-phase cycle, "Prepare / Play / Protect" = [Before] [During] [After], with a three-ring diagram and tabs. Same shape as "Perform | Breathe | Recover".
  2. **Seen:** a bestseller chip pinned to the bottom of the hero (name, price, "+"), so the first screen can add to cart.
  3. **Seen:** "Your individual routine": three products stacked, one buy button, one total; five named doctors with institutions; mono bracket labels ("[4.5] · 420+ REVIEWS"); a dot-matrix wordmark; a 4-item trust row.
- **Note:** adult-wellness subject. Use it for structure; decide before showing it to the owner.
- **Informs:** Home (three chapters, routine bundle), Collection, Product.
- **Source:** https://www.awwwards.com/sites/lab46 · HTTP 200 + `captures/11-lab46-phone.jpg`.

### 12. Flux Theory ★ India + price peer
- **URL:** https://www.fluxtheory.in · India · body washes **₹269–₹499** (page) · Shopify with GoKwik checkout (seen in the HTML)
- **Award:** Awwwards **Honorable Mention, 18 Oct 2026**, by Brucira ("founded by Ranbir Kapoor", per the Awwwards text). Named elements: Hero Section Interaction, Products Showcase, Mobile View, Philosophy Interaction.
- **Moves**
  1. **Seen (desktop):** a scroll-driven hero transformation. A face behind fogged shower glass; a hand wipes it clear as you scroll (video files named `scroll` and `scroll-reverse`, scrubbed both ways). Blocked → clear is PureFlow's story too.
  2. **Seen:** five personas as worlds (The Dreamer, The Lover, The Rebel, The Sage, The Sport), one product each; the cards fan out from a stack into a row under "Who do you want to be today?".
  3. **Seen:** a "Skip to buy products" link inside the immersive scroll; condensed caps.
- **Live note:** on the phone the page is one screen moved by swipes ("Swipe down"); the scripted scroll could not advance it, so only the phone hero is verified. Two bottle models are requested; the WebGL scenes were black in the desktop frames.
- **Informs:** Home (hero transformation, worlds), Collection (persona → product).
- **Source:** https://www.awwwards.com/sites/flux-theory · HTTP 200 + `captures/12-flux-theory-desktop.jpg`.

### 13. Lupine Lights (adjacent: performance gear on Shopify Plus)
- **URL:** https://lupinelights.com · Germany ("Made in Germany") · bike and head lights, prices not captured
- **Award:** Awwwards **Honorable Mention, 3 Mar 2026**, by Commerce-UI. Named elements: "Shine On" functionality on the collection page, Product Comparison, Product page, Footer interaction.
- **Moves:** (1) **Seen:** pure black with one accent (pink) and two-tone condensed caps. (2) **Seen:** the hero's main button is a product finder ("Find the light that suits you. Just a few clicks to your personal light recommendation") beside "To finder & comparison". (3) **Named, not seen:** the "Shine On" switch and comparison on the collection page.
- **Watch out:** about 185 MB of video requested on the home page; a 5%-off modal covers the phone from the second screen.
- **Informs:** Home (finder as the CTA), Collection (compare).
- **Source:** https://www.awwwards.com/sites/lupine-lights · HTTP 200 + `captures/13-lupine-phone.jpg`.

### + Radian (adjacent: electric enduro motorcycle)
- **URL:** https://www.rideradian.com · Awwwards **Site of the Day, 4 Jul 2026** + Developer Award, by UNCOMMON.
- **Seen on phone:** a sticky feature list (7 lines) where the active line is solid and the rest ghosted while the photo swaps; black hero flips to paper; coordinates as mono data labels; a path that draws itself on scroll; Barba page transitions in the JS. **Named, not seen:** scroll sequence with hotspots.
- **Informs:** Product (feature list). · https://www.awwwards.com/sites/radian · HTTP 200 + `captures/14-radian-phone.jpg`.

### + Merrell Agility Peak 5 (concept demo, not the brand's own site)
- **URL:** https://merrell.joffreyspitzer.com · Awwwards **Honorable Mention, 13 May 2024** + **Product Honors, May 2024**, by Joffrey Spitzer.
- **Named:** a 3D scroll through the shoe's technologies. **Not seen:** the model (`shoes-merrell22.glb`) did not draw in the capture. Seen only: words that fly into place, highlighted headline bars. · https://www.awwwards.com/sites/merrell-agility-peak-5 · HTTP 200.

### Considered and excluded
| Site | Why excluded |
|---|---|
| SPYLT (Awwwards Site of the Day 14 Mar 2025 + E-commerce Honors) | On 2026-11-15 the store redirects to a Shopify password page (theme "spylt-coming-soon"). The awarded build cannot be seen |
| Palmo, India (Awwwards HM 9 Sep 2026) | A concept shop, not a real store (its own Awwwards text). Its loader sat at 95% for 9 phone frames; the 3D coconut did not draw |
| Function Health (Awwwards HM 9 Jul 2024) | Live (200). Same job as Superpower; left out to avoid a duplicate |
| sensiq.co (Awwwards HM 25 Jul 2026) | Smart-ring "experience" in Framer, no store; reads as a concept |
| The Performance Lab (Awwwards HM 1 Aug 2026) | A sports-science clinic, not a product store. HTTP 200 only |
| Mave Health, India | Awwwards nominee, no award. HTTP 200 |
| WHOOP | 403 (Cloudflare block). Not verified; see the UX table |
| Endel Manifesto, Augen (recent.design, health) | In the library catalogue; not loaded today; no product anatomy |
| FWA | Its search returned 404 to curl. No FWA claim is made in this file |

---

## UX benchmark: category leaders (conversion, not the look)

None of these has a design award. They set the buying bar. "Seen" = phone probe on 2026-11-15 unless marked home. Phone screenshots: `captures/pdp-<brand>-phone.jpg` for Hostage, Intake, Dream Recovery, Breathe Right, Ultrahuman, The Whole Truth (`twt`), The Sleep Company (`tsc`) and Eight Sleep.

| Brand | Country · sells · price | Live | What the product page does on a phone | Take | Do not copy |
|---|---|---|---|---|---|
| **Hostage Tape** | US · mouth tape · $25 / $59 / $99 for 30 / 90 / 180 (page); feed: 84 products, median $49.99 | 200 | Rating + "51M Sold" above the title · "Clinically Studied 2026: 78.9% less snoring, 84.6% improved sleep · View study →" strip above the gallery · pack picker priced **per day** ($0.83 / $0.66 / $0.55), Most Popular and Best Value flags · one-time vs Subscribe & Save · button reads "ADD TO CART - SAVE 21%" · 30-day money back · "Tested by Light Labs, APR 2026, 77 substances" · sticky add-to-cart mid-page · app-style bottom dock | Per-day pack picker; study strip above the gallery; the saving on the button | Spin-the-wheel popup covered the page after one scroll; first buy button 1,869 px down |
| **Intake Breathing** | US · magnetic nasal dilator · Starter Kit $49.99 (Rs. 4,700 shown to an Indian visitor); feed 429 | 200 | "Excellent 4.5 · 1,000,000+ Customers" above the title · **sticky bar from the first screen**: price, what is in the box, Add To Cart, "Delivery by Nov 19" · drag slider "With Intake ✓ / Nasal Strip ✗" and a tick-and-cross list against strips ("Strips collapse", "Strips peel off", "Single use") · three stats (88% / 92% / 87%) with "*SleepScore Labs independent study · 840+ nights analyzed · Read more" · "Engineered for athletes. Loved by everyone." · drag-to-spin product · objection FAQ | Sticky bar with a delivery date; comparison; stats with their source | This is the page that sells against strips. PureFlow needs its own answer from its test (97.2% attached after 8 hours), with the limits |
| **Dream Recovery** | US · nasal strips, mouth tape, masks (PureFlow's range) · "Less than $1/day" (page; price unreadable under India geo) | 200 | Benefit ticker · five icon chips ("33% Airflow Boost"…) · colour variants · reward ladder (spend $85 free shipping, $110 free strips, $185 free hat) · Subscribe & Save vs one-time · sticky "Select options / Buy now" mid-page · "(4.8) 1500+ Reviews" | Reward ladder for multi-packs | 18,378 px page |
| **Breathe Right** | US · nasal strips · retail only | 200 | No price, no cart: "Buy Breathe Right strips" sends you to retailers · sticky "Free sample" · **Sport Strip vs Base Strip** ("Designed for activity and movement" / "Designed for sleep and nighttime nasal congestion relief") | The incumbent now splits sport and sleep: it confirms PureFlow's two worlds | Nothing to buy on the page |
| Mute (Rhinomed) | AU / US · nasal dilators, mouth tape · $17.99–$62.97 (home) | 200 home | Four stat tiles (78% / 75% / 73% / 38%), each with an asterisk and "Our own research shows…" · "Find Your Fit" sizing · bundles | Stat tiles that say "our own research" | — |
| SomniFix | US · mouth strips · $25.99–$77.97, also shown per week (home) | 200 home | Price per week · HSA/FSA line · 30-night money back · 10-question FAQ in the buyer's words | Per-week price | — |
| Hale Breathing | US · nasal dilator | 200 home | Inventor story (a Johns Hopkins otolaryngology professor) and a press quote as the headline · starter kit → refill plan · 30-day guarantee | A named clinician as founder proof | — |
| **Ultrahuman** | **India** · smart ring · Ring AIR ₹17,099.40 on offer (list ₹28,499) | 200 | Price with "or ₹713/mo" · dispatch date · pincode check for next-day delivery · "30-night risk free trial · Free returns" · **sticky bar whose label is the next missing step** ("Choose color") · compare table against a named rival · long data sections ("The anatomy of your sleep") | Step-aware sticky bar; pincode + dispatch date; EMI line | 24,599 px page; Add to cart at 3,054 px |
| **The Whole Truth** ★ | **India** · protein bars · ₹342 (2) / ₹1,337 (8) · custom store | 200 | "Deliver to: add pincode" · "Orders dispatched within 48-72 hours" · **pack size with per-bar price** (₹171 / ₹167) · "Pay ₹446 now, rest over 2 months", no-cost EMI on UPI · fixed two-button bar (ADD TO CART · BUY NOW) · "What's inside?" list adding up to 100% · "no hidden * marks either" · 4.7 / 5 from 62 verified reviews · FAQ in the buyer's words | Per-unit price on each pack; full disclosure; two-button sticky bar | — |
| The Sleep Company | **India** · grid mattresses, pillows · cervical pillow ₹2,199 (MRP ₹4,199) | timed out once, then 200 | Fixed bar "STORE NEAR ME · ADD TO CART" · pack size with per-pillow price · 100-night trial · "The Science Behind…" section · 4.7★ | A science section for a grid pillow (PureFlow sells one) | A lead popup (phone + pincode) blurred the page on load; in-page Add to cart 5,376 px down |
| Eight Sleep | US · Pod, from $1,999 | 200 | Payment tabs fixed on top (Pay now / Rent / Finance / HSA-FSA) · add-on builder (Base, Blanket, Pillow Cover) · "40,660 reviews", 4.5 stars · "Ships by" · home splits by audience (couples, women, athletes, quieter nights) | Audience tabs; add-on builder as a bundle builder | — |
| Therabody | US · recovery devices | 200 home | Product-finder quiz · footnoted stat ("32% improvement in self-reported recovery after one use ²") | Footnoted stat | — |
| WHOOP | US · wearable | **403**, not verified | Not loaded; nothing described | — | — |

**Table stakes in this category.** Every direct competitor leads with a number: Hostage 78.9% / 84.6%, Intake 88 / 92 / 87, Mute 78 / 75 / 73 / 38, Dream Recovery 33%. A number alone will not set PureFlow apart. How the proof is shown, and how honestly, can.

**The conversion bar (three pages to beat):** Hostage Tape (per-day pack picker + study strip), Intake (sticky bar from screen one + comparison + sourced stats), The Whole Truth (Indian buying facts: pincode, per-unit price, EMI, two-button bar).

---

## Synthesis: recurring patterns

| # | Pattern | Seen in | PureFlow fit on mobile |
|---|---|---|---|
| 1 | **Scroll-driven transformation: blocked → open** | Flux Theory (fog wiped clear), Frequency (video dissolves into line-art), TruAQ (particles clear) | ✅ **Core.** A hazy, closed state clears as you scroll and the flat cyan arrives. A short scrubbed clip or layered images, poster first, from PureFlow's own imagery |
| 2 | **Product anatomy on scroll** | Nervana (patch splits into layers, on a phone), Blunt (drawing → product, hotspots, parts wall), Lightweight (exploded loader), Dandy (device turns) | ✅ PureFlow already owns an exploded-layer render ("Next Gen Nasal Tech"). Layers as separate images moved by scroll, no WebGL. ⚠️ Needs layered art: the render in `source/` is one flat image `[needs client input]` |
| 3 | **Proof as live data, limits printed beside it** | Dandy ("24.9%" + "internal data"), Oura (86% + survey footnote), Blunt (115 km/h "in controlled conditions"), Hostage, Intake, Mute, TruAQ and Bevel gauges | ✅ The 36-adult test as four counters or gauges (+38.5%, +28.4%, −27.8%, 97.2%) with "internal test, 36 adults, not a clinical trial" inside the same card. Counters cost nothing on phones |
| 4 | **Chaptered worlds** | Breathe Right (Sport / Base), LAB46 (Prepare / Play / Protect), Bevel (Strain / Sleep / Recovery), Flux Theory (5 personas), Eight Sleep (audience tabs) | ✅ Night (sleep) ↔ Day (sport), with the pack line "Perform \| Breathe \| Recover" as chapters. The palette flips black ↔ cyan |
| 5 | **Kinetic, breath-paced type** | Frequency, Nervana (word marquee, word-by-word reveal), Dandy (words light up), Radian (ghosted list), Lupine and Flux Theory (two-tone condensed caps) | ✅ Cheap and distinctive: type that widens on the inhale and settles on the exhale; pack lines as marquees. One kinetic line per screen, body text ≥ 14 px |
| 6 | **Air made visible** | TruAQ (particles), Frequency (lines), Radian (drawn path) | ✅ As SVG or a small 2D canvas: flow lines that widen as the strip opens. ⚠️ Fewer particles on phones; pause off-screen |
| 7 | **Stark palette** | Lupine (black + pink), David (black + gold), Radian, Dandy, Oura | ✅ Already owned: black + #00D1FF, used flat and at full strength. Dark chapters must not grade the product photos dark (owner rule: premium means bright) |
| 8 | **Shoppable story** | David (spec chips, video rail with product chips), LAB46 (hero quick-add chip, routine stack), Flux Theory ("Skip to buy products"), Hostage (per-day picker), Ultrahuman (step-aware bar), The Whole Truth | ✅ Spec chips on every card in the brand's own words (12+ Hour Hold · Sweat-Resistant · Hypoallergenic), a pack picker with per-strip price, a sticky bar, and a "skip to shop" link inside the hero story |
| 9 | **Finder as a first-screen CTA** | Lupine (finder), Intake (30-second airflow test), TruAQ (calculator), Therabody, Oura (need cards) | ✅ PureFlow already has a 5-question quiz and a symptom finder. Bring one onto the home page. Keep condition names in the brand's words and add no treatment promise |
| 10 | **Comparison** | David (toggle chart), Intake (slider + ticks), Ultrahuman (named rival), Blunt (spec table), Lupine | ✅ Compare PureFlow's own three strips first (Pro / Classic / Junior). ⚠️ Rival comparisons need sourced facts `[needs client input]` |
| 11 | **App-like page transitions** | Lightweight and Oura (named), Radian (Barba in the JS) | ⚠️ Collection → product only, under 400 ms, with a plain fallback |
| 12 | **Live 3D and heavy video** | Lightweight, Flux Theory, Palmo, Merrell; Lupine (185 MB video), Superpower (96 MB) | ❌ In a browser with no GPU, three of the four WebGL sites drew nothing and the fourth (Lightweight) drew on desktop only; Palmo's loader stalled at 95% on the phone pass; and PureFlow's live pages already take 11–15 s to show their main image on a phone (audit). Pre-rendered frames or layered images only; hero clip ≤ 1.5 MB with a poster as LCP (`library/references/motionsites`) |
| 13 | **Popups over the story** | Frequency, Superpower, David, Blunt, Lupine, TruAQ, Hostage Tape, The Sleep Company | ❌ Eight captured sites put a modal or slide-in over the phone screen during the scroll (four within the first two screens, one on load). None in the preview; offers live in the page |
| 14 | **Sound** | Frequency (toggle) | ⚠️ Opt-in only; leave out of v1 |

**Verdict.** No strip or tape brand found has an award-level site, and every one of them already sells with numbers. So PureFlow gets ahead by pairing spectacle with the leaders' buying clarity. The moves to own:

1. **A scroll-driven transformation:** blocked → open, ending in the strip taken apart into its layers (patterns 1–2). This is the hero moment, not a fade or a colour change.
2. **Chaptered worlds:** Night ↔ Day, with "Perform | Breathe | Recover" as the chapters (4).
3. **Kinetic type** paced like a breath, and air drawn as lines (5–6).
4. **A stark palette:** flat cyan and black, nothing else (7).
5. **Data as the show:** the 36-adult test animated, with its limits in the same frame (3). Honest proof is the edge over Intake and Hostage.
6. **Shoppable editorial:** spec chips, per-strip pack picker, sticky bar, "skip to shop" (8), measured against Hostage Tape, Intake and The Whole Truth.
7. **App-like transitions** only between collection and product (11).

Leave out: live WebGL, video walls, popups and sound. The audience arrives from Instagram on Indian 4G, and the page must show its first image fast.
