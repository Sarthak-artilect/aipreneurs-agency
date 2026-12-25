# Futuristic Fragrance Web References: SARKAR pitch

Researched 2026-10-26. **13 references**: 8 fragrance or fragrance-house sites, 4 adjacent luxury, object or chess sites (labelled), and 1 Indian celebrity-founder store. A separate **UX benchmark** covers 8 category leaders; those don't count toward the 13.

**How each claim was checked**
| Claim | Method | Marked |
|---|---|---|
| Award / feature | The site's own Awwwards page fetched on 2026-10-26: award type, date, studio, tags, "Elements" highlights | ✔ verified (Awwwards URL given) |
| Live check | (1) curl HTTP status; (2) **real Chromium render at 390 × 844** (iPhone UA), screenshots at 5 scroll depths, `innerText`, network log for `.glb` / GSAP / Three.js; (3) a 1440 desktop pass for WebGL sites that stalled | ✔ seen = in the screenshot, text or network log |
| On-screen behaviour named only by Awwwards | Not reproduced in our render | ◐ unverified |
| Prices | Visible storefront price on the fetched page. `/products.json` returned **HTTP 429** (Shopify rate limit) for Abel, Rahasya, DedCool and Pedestal, so page prices were used. Storefronts geo-localised to our IP: Rahasya SGD, DedCool INR via Shopify Markets conversion | ✔ with currency as shown |

Headless note: Montblanc *The Run* and Santioni stayed on their loaders at both widths (headless Chromium has no GPU). Their awards are verified; the in-experience behaviour is ◐.

---

## At a glance

| # | Site | Country | Tier · price | Award (✔ Awwwards) | Signature move | Home | Coll. | PDP | Live 2026-10-26 |
|---|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | **60fps: The Watch (FS 60P)** *(adjacent: luxury watch)* | FR | Luxury concept | SOTD 17 Aug 2026 | 3D object rotates on scroll **through giant kinetic type** | ● | | ● | 200 ✔ seen |
| 2 | **Bleu de CHANEL L'Exclusif** | FR | Luxury fragrance | HM 15 Oct 2025 (60fps) | Character-word kinetic type + scroll chapters (GSAP, SplitText, Lenis) | ● | | ● | 200 ✔ seen (curl 403, browser 200) |
| 3 | **Cartier: Le Chœur des Pierres** *(adjacent: high jewellery)* | FR | Ultra-luxury | SOTD 20 Oct 2026 (makemepulse) | One precious object as the navigation device (WebGL stone) | ● | ● | | 200 mobile ✔ seen → 403 on rerun |
| 4 | **Dolce&Gabbana Velvet Collection Experience** | IT | Luxury fragrance | SOTD 10 Aug 2025 (MONOGRID) | Spotlit stage, "scroll to begin", scent **quiz + layering** | ● | ● | | 200 ✔ seen |
| 5 | **Santioni Spirits: Notturno** *(adjacent: luxury spirits)* | US | Premium spirits | SOTD 5 Oct 2026 (Active Theory + Plan8) | Chaptered illustrated "night" world with story transitions | ● | | | 200 ✔ (loader only in headless) |
| 6 | **Pedestal** *(adjacent: design objects, Shopify)* | DK | Premium objects | SOTD 30 Jan 2026 (Good City) | Colour-named iconic objects + "Channel 001" video + configurator, on Shopify | ● | ● | ● | 200 ✔ seen |
| 7 | **Levon Aronian** *(adjacent: chess)* | AM | Personal brand | SOTD 3 Feb 2021 (Concept Studio) | **3D chess piece on a grid-board layout** | ● | | | 200 ✔ seen |
| 8 | **Montblanc Legend Blue: The Run** (Interparfums) | FR | Prestige/masstige fragrance | SOTD 16 Mar 2024 (Merci Michel) | Fragrance launch as a playable 3D game | ● | | | 200 ✔ (loader only in headless) |
| 9 | **Scented Connections** (Robertet) | FR | Fragrance house (B2B art) | HM 27 May 2024 (StudioArtefact3000) | WebGL gallery with an **explicit light mobile mode** | ● | ● | | 200 ✔ seen |
| 10 | **Abel** | NL/EU | Niche · **€180** (50 ml) | HM 3 Jul 2025 (Studio Almond) | Numbered scent index 01–09, finder quiz, trial kit, bundle builder | ● | ● | ● | 200 ✔ seen |
| 11 | **Rahasya** ★ peer | India-inspired (base ◐) | Niche · SGD 32 sampler / 45 (10 ml) / 168 (50 ml) | HM 1 Nov 2024 (ssood) | Hindi wordmark, marquee hero, custom discovery set | ● | ● | | 200 ✔ seen |
| 12 | **DedCool** ★ peer | US | Masstige · Rs. 2,900 travel spray, Rs. 4,900 duo | HM 14 Jul 2021 (Willa Creative) | Review counts on every card, duo/trio "choose ur scent" builder, quiz | | ● | ● | 200 ✔ seen |
| 13 | **Tamannaah Fine Jewellery** 🇮🇳 *(adjacent: jewellery; celebrity-founder)* | IN | Fine · ₹1,85,000+ | HM 8 Jun 2026 | Celebrity-founder Shopify store on Awwwards; One/Two grid toggle, vertical menu | ● | ● | ● | 200 ✔ seen |

**Price peers** (SARKAR is ₹1,399–₹2,999 for 100 ml): **DedCool** (Rs. 2,900 travel spray, Rs. 4,900 travel duo, shown in INR on its storefront) and **Rahasya** (SGD 32 custom sampler, about ₹2.1k; SGD 45 for 10 ml, about ₹2.9k; approximate conversions, ◐). No masstige fragrance brand has an Awwwards page (28 slugs checked, all 404; see Excluded), so the peers are the lowest-priced award sites.
**Indian:** Tamannaah (Indian, celebrity-founder, the closest analogue to a creator-led house) and Rahasya (Indian identity and Hindi wordmark; its country of incorporation isn't stated on the site, ◐).
**Chess / object staging:** Aronian (chess piece on a board), The Watch and Cartier (single object as hero), Pedestal (colour-coded objects as a family).

---

## Reference cards

### 1. 60fps: The Watch (FS 60P) *(adjacent: luxury watch concept)*
- **URL:** https://thewatch.60fps.fr/ · France · luxury product concept by a studio
- **Award:** ✔ Awwwards **Site of the Day, 17 Aug 2026**, by 60fps. Tags: WebGL, 360, Three.js, 3D, Luxury. Elements: "Product Interactions" ×3. Description: *"A real-time WebGL piece that interacts with the content around it."* https://www.awwwards.com/sites/the-watch
- **Live (390 px):** 200. ✔ Seen in 5 frames: a single `watch-*.glb` loads, the watch **turns from front to side to back as you scroll**, and giant outline type ("FS — 60P THE TIMELESS AUTOMATIC 60MM WATCH") slides behind and across it. Spec copy sits in small text beside it, and a colour switch (Silver Steel / Deep Black / Pure Gold / Rose Gold) is in the DOM. The page is 31,592 px tall. The bundle has Three.js + GSAP ScrollTrigger.
- **Moves:** (1) **One hero object, scroll-scrubbed rotation**, with type moving on a different plane. (2) A colour/finish switch on the same object maps to SARKAR's four colour-coded pieces. (3) Specs appear as the object turns to the matching side.
- **Informs:** Home hero (the Throne king), PDP hero (Orion).

### 2. Bleu de CHANEL L'Exclusif
- **URL:** https://www.chanel.com/fr/parfums/bleu-de-chanel/ · France · luxury fragrance (no prices on this page)
- **Award:** ✔ Awwwards **Honorable Mention, 15 Oct 2025**, by 60fps. Tags: Scrolling, WebGL, GSAP, 3D, Gestures, Vue/Next, Luxury. Elements: "Product interaction (mobile version)", "Product Interaction". https://www.awwwards.com/sites/bleu-de-chanel-lexclusif
- **Live:** curl 403, real browser **200**. ✔ Seen: loads `gsap 3.5.1`, `ScrollTrigger`, `SplitText`, `lenis`. The page is 13,780 px tall at 390 px. Its sequence is a full-bleed portrait hero ("BLEU DE CHANEL / LE PARFUM D'UN HOMME LIBRE ET DÉTERMINÉ"), a slow text reveal over dark video, then a **list of character words: "LIBRE DÉTERMINÉ MYSTÉRIEUX MAGNÉTIQUE AUDACIEUX"**, then notes copy (labdanum, woody amber), then an "THE INTERVIEW" card. The mobile bottle interaction itself is ◐ (not triggered in our render).
- **Moves:** (1) **Character-word kinetic type** (SplitText). It maps directly onto SARKAR's triplets "ABSOLUTE. DARK. UNRIVALLED." (2) Smooth scroll chapters with deep blue/black video, close to Orion's colour. (3) A dedicated **mobile version** of the product interaction, not a shrunken desktop one.
- **Informs:** Home (the four triplets), PDP (Orion mood band).

### 3. Cartier: Le Chœur des Pierres *(adjacent: high jewellery; also in the KK research)*
- **URL:** https://www.cartier.com/en-fr/lechoeurdespierres · France · ultra-luxury
- **Award:** ✔ Awwwards **Site of the Day, 20 Oct 2026**, by makemepulse. https://www.awwwards.com/sites/cartier-le-choeur-des-pierres
- **Live:** first mobile render **200**. ✔ Seen: a **blue cushion-cut stone rendered in WebGL** floats over a grey mist, with network loads of `stone_select_basis.glb`, `packshot_basis.glb` and `gouach_basis.glb`. A geo modal offered "Shop in India". A later desktop rerun the same day got **403 Access Denied** (bot block).
- **Moves:** (1) **A precious object as the menu**: choosing the stone chooses the story. (2) A packshot model swaps to a "gouache" model (◐ mechanics). (3) A colourless UI, so all the colour comes from the object.
- **Informs:** Home ("choose your piece" selector), Collection intro.

### 4. Dolce&Gabbana Velvet Collection Experience
- **URL:** https://beautytools.dolcegabbana.com/en-in/velvet (an India locale is served) · Italy · luxury fragrance
- **Award:** ✔ Awwwards **Site of the Day, 10 Aug 2025**, by MONOGRID. Tags: Luxury, Scrolling, Transitions, Sound, Gestures, Microinteractions. Elements: Products, **Quiz**, Gallery, Transition, **Quiz Results**, Landing. Description: *"personalized scent matching based on user-selected preferences and fragrances layering."* https://www.awwwards.com/sites/dg-velvet-collection-experience
- **Live:** 200. ✔ Seen: `three.module.js` + `ScrollTrigger` load; a black stage with **spotlight beams** and a gold "DOLCE&GABBANA VELVET COLLECTION" wordmark that fades into particles under "SCROLL TO BEGIN". The quiz screens are ◐ (our scripted scroll didn't advance them).
- **Moves:** (1) A **stage-lit opening**: objects under a spotlight, like pieces on a board under a lamp. (2) A **scent quiz that recommends a layering pair**. This is SARKAR's duo logic ("The King's Move" = Throne + Regal). (3) Scroll-gated chapters.
- **Informs:** Home (quiz entry), Collection (duos).

### 5. Santioni Spirits: The Notturno Experience *(adjacent: luxury spirits)*
- **URL:** https://santionispirits.com/ · USA · premium ready-to-pour cocktails
- **Award:** ✔ Awwwards **Site of the Day, 5 Oct 2026**, by Active Theory. Tags: Typography, WebGL, Sound, Storytelling, Interaction Design. Elements: Opening, Story Introduction, **Story Transition**, Flavor Selection, Pouring Beverage, Vortex, Hand Animation. https://www.awwwards.com/sites/santioni-spirits
- **Live:** 200 at both widths. ✔ Seen: an age gate ("ARE YOU OF LEGAL AGE? YES NO"), a saint-medallion line-art loader, Lottie + Draco WASM loads and a canvas. The DOM text shows chapters ("THE NOTTURNO COLLECTION IS AN ODE TO THE NIGHT" → "THE NIGHT STARTS AFTER DINNER" → "Chill / Shake / Pour your spirit" → "WHAT HAPPENS NEXT IS UP TO YOU"), each line doubled for a split-type effect. The experience never got past the loader in headless (◐).
- **Moves:** (1) **Chaptered world with one voice line per chapter**, like SARKAR's four triplets. (2) A **flavour selector as a scene**, not a dropdown. (3) An illustrated emblem as the loader, a cheap brand moment.
- **Informs:** Home (four chapters, one per piece).
- **Warning:** a heavy, game-grade build. Learn the structure, not the weight.

### 6. Pedestal *(adjacent: design objects; Shopify)*
- **URL:** https://www.pedestal.com/ · Denmark · premium TV stands and accessories (no prices on the homepage; cart in EUR)
- **Award:** ✔ Awwwards **Site of the Day, 30 Jan 2026**, by Good City. Tags: E-Commerce, Colorful, GSAP, **Three.js, Shopify**, 3D. Elements: Homepage hero, Entry card, **Product customisation**, PDP, PLP, Cart, 404. https://www.awwwards.com/sites/pedestal
- **Live:** 200. ✔ Seen: a "Channel 001" TV-style video carousel with Prev/Pause/Next ("New colours. Same iconic silhouette", "Same Moon. Just Taller."); products named by colour (Bubble Gum, Mossy Green, Ultra Marine…); a "Configure Pedestal Studio™" entry; and 20 videos on the page.
- **Moves:** (1) **One silhouette, many colours** as the brand system. This is exactly SARKAR's chess-piece bottle in four colours. (2) A **configurator on Shopify** (proof the stack works). (3) Short headline-per-slide video loops instead of one 25 MB video.
- **Informs:** Collection (four colour-coded pieces), Duo builder.

### 7. Levon Aronian *(adjacent: chess)*
- **URL:** https://levonaronian.com/ · Armenia · grandmaster's site
- **Award:** ✔ Awwwards **Site of the Day, 3 Feb 2021**, by Concept Studio. Tags: 3D, GSAP, Three.js, Black/Silver/White, Interaction Design. https://www.awwwards.com/sites/levon-aronian
- **Live:** 200. ✔ Seen: a **3D chess queen** (`scene.gltf`) leans across a **hairline grid that reads as a board**; the name is set vertically and in italic serif ("Grand master"); stats sit in square cells ("PEAK RATING 2830", "RANKING No.4"); medals sit in circles; and the menu is laid out on the same grid.
- **Moves:** (1) **The board grid is the layout system**: every block is a square. (2) One sculpted piece breaks the grid. (3) A strict black/silver/white palette.
- **Informs:** Home and Collection grid (the 8×8 logic), PDP spec cells (notes, "25% oil concentration", wear time).

### 8. Montblanc Legend Blue: The Run (Interparfums)
- **URL:** https://therun.montblanclegend.com/en-gb · France · prestige/masstige fragrance (no price on the page)
- **Award:** ✔ Awwwards **Site of the Day, 16 Mar 2024**, by Merci Michel (also SOTD Jul 2023 for *The Race*, Montblanc Explorer). Tags: Games, Unusual Navigation, 3D. https://www.awwwards.com/sites/the-run-interparfums
- **Live:** 200. ✔ Seen: a blue full-screen loader with a giant italic counter (76 → 88 %), then `scene.drc.glb` + Draco. It **never finished loading in ~20 s** in headless at 390 or 1440 (◐ gameplay).
- **Moves:** (1) **A fragrance as a game** with a score, the closest award precedent for a "play a move" idea. (2) A bold counter preloader. (3) **A cautionary tale**: a game-grade WebGL launch is a campaign microsite, not a store.
- **Informs:** an optional "make your move" mini-interaction, kept tiny.

### 9. Scented Connections (Robertet)
- **URL:** https://robertet-scented-connections.com/ · France · fragrance-ingredient house, data-art exhibition
- **Award:** ✔ Awwwards **Honorable Mention, 27 May 2024**, by StudioArtefact3000. Tags: Scrolling, Transitions, Data Visualization, Gallery, 3D. Elements: Gallery, Zoom in artwork, Gallery guide, Organ, Loader. https://www.awwwards.com/sites/scented-connections
- **Live:** 200. ✔ Seen: network loads of 9 `.glb` models (gallery, frames, "Orgue", plus a separate `Mobile_Update.glb`) and Three.js + Theatre.js + Lenis in the bundle. **At 390 px it serves a light catalogue** and says: *"Extend your journey with our full Digital Art Gallery on Desktop."*
- **Moves:** (1) **A perfumer's organ as a 3D object**: notes as physical things. (2) A **deliberate mobile fallback**, with a lighter model and a catalogue instead of the full world. (3) Theatre.js-sequenced camera moves.
- **Informs:** PDP notes (top/heart/base as objects), the mobile performance policy.

### 10. Abel
- **URL:** https://abelfragrance.com/ · Netherlands/EU · natural niche fragrance on Shopify · **€180 EUR** per eau de parfum (12 cards seen on the live homepage)
- **Award:** ✔ Awwwards **Honorable Mention, 3 Jul 2025**, by Studio Almond. Tags: E-Commerce, GSAP, Shopify, Luxury. Elements: Product Cards, **Scent Selector**, **Bundle Builder**. https://www.awwwards.com/sites/abel-fragrance
- **Live:** 200. ✔ Seen at 390: a bottle-label hero ("INTRODUCING: TIBI / Chill. Modern. Classic."); a **numbered slider 01–09**; "NEW: TRIAL KIT"; "FRAGRANCE FINDER QUIZ / TAKE QUIZ"; "SHOP DISCOVERY SET"; a product card with a one-line character ("A PEPPERY, GREEN WOOD") + two key notes; and press quotes as a ticker.
- **Moves:** (1) **One-line scent character + 2 notes on every card**. (2) **Numbered index** navigation, which suits 4 pieces. (3) The trial → quiz → discovery funnel sits on the homepage.
- **Informs:** Collection cards, Home (quiz and trial entry), PDP.

### 11. Rahasya ★ price peer (sampler / 10 ml)
- **URL:** https://rahasyafragrances.com/ · Indian-inspired niche house (stocked at Selfridges UK and in Toronto per its banner; its base country isn't stated on the site, ◐) · Shopify
- **Prices (✔, `/collections/all`, storefront geo-set to SGD):** 50 ml SGD 168; 10 ml SGD 45; custom discovery set (40 ml) SGD 138; **custom sampler set (8 ml) SGD 32**; 19 products.
- **Award:** ✔ Awwwards **Honorable Mention, 1 Nov 2024**, by ssood. Tags: E-Commerce, Experimental, Storytelling, Luxury, Shopify. Elements: Intro Reveal, **Hero Image with Marquee Text**, Scroll to reveal Mission Statement, Floating Ingredients Carousel, **Rahasya Hindi Footer**. https://www.awwwards.com/sites/rahasya-fragrances
- **Live:** 200. ✔ Seen: a marquee hero repeating "NICHE FINE FRAGRANCES INSPIRED BY MODERN INDIA"; a giant black Devanagari **"रहस्य" footer wordmark**; scents named after Indian places and habits (Chai Addiction, Hill Station, Rickshaw Rhythms, Love Marriage); stark black square bottles on white; and "Bottle your own Rahasya" with a CHOOSE SCENTS custom set.
- **Moves:** (1) **A Hindi display wordmark used as graphics**, not translation. (2) A **build-your-own sampler** as the main entry. (3) A one-colour, label-led catalogue.
- **Informs:** Footer and brand moments, the Legacy Set / tester entry, the Collection.

### 12. DedCool ★ price peer
- **URL:** https://dedcool.com/ · USA (Los Angeles) · masstige, genderless fragrance on Shopify
- **Prices (✔, `/collections/fragrance`, shown in INR through Shopify Markets):** travel sprays **Rs. 2,900**; Travel Spray Duo **Rs. 4,900**; Trio Rs. 7,400; Discovery Set Rs. 5,900; Build Your Own Sample Pack Rs. 2,800.
- **Award:** ✔ Awwwards **Honorable Mention, 14 Jul 2021**, by Willa Creative. Tags: E-Commerce, Graphic design, Shopify. https://www.awwwards.com/sites/dedcool
- **Live:** 200. ✔ Seen: a barcode logo; **review counts on every card** ("01 'Taunt' Travel Spray ★★★★★ 512 Reviews", "Mochi Milk… 1030 Reviews"); full-width orange "CHOOSE UR SCENT" / ADD TO CART bars; "EVERYONE HAS AN AURA, WHAT'S URS? Take the quiz"; and a scrolling promo ticker.
- **Moves:** (1) **Real review counts on cards**. SARKAR has 967 on Orion and shows them at the bottom of the page (audit P-6). (2) A **duo/trio builder with per-slot scent choice**, which is SARKAR's duo-builder fix (audit C-1). (3) A genderless, playful voice with a quiz.
- **Informs:** Collection cards, Duo builder, PDP reviews.

### 13. Tamannaah Fine Jewellery 🇮🇳 *(adjacent: jewellery; celebrity-founder)*
- **URL:** https://www.tamannaah.com/ · India · fine jewellery on Shopify, **₹1,85,000–₹16,55,000** (seen on `/collections/all`)
- **Award:** ✔ Awwwards **Honorable Mention, 8 Jun 2026**. Tags: E-Commerce, Fashion, GSAP, Shopify, Luxury. Elements: Hero Banner Slider, PDP, **Vertical Search**, **Interactive Collection Banner**, Vertical Menu. https://www.awwwards.com/sites/tamannaah-fine-jewellery
- **Live:** 200. ✔ Seen: a **View: One / Two** grid toggle; Filter & Sort (296); product cards with swipe galleries; a "Shipping to India" footer.
- **Moves:** (1) Proof that an **Indian celebrity-founder D2C brand on Shopify** can win Awwwards; this is the closest structural analogue to Bhuvan Bam × SARKAR. (2) The One/Two grid toggle suits 4 hero pieces. (3) Restraint: the founder's fame isn't plastered over the store.
- **Informs:** Collection (grid toggle), positioning in the pitch.

### Considered and excluded
| Site | Award (✔) | Why excluded (live 2026-10-26) |
|---|---|---|
| Vranjes Firenze in Translation | HM 4 Oct 2025 (WE RAD; Three.js, "3D Scrolling Immersion") | The microsite now redirects to a plain catalogue (`drvranjes.it/it/collection/eau-de-parfum`, from €45). The awarded experience is gone |
| D&G Beauty: Dolce Blue Jasmine | SOTD 27 Jun 2024 (MONOGRID) | Redirects to a standard D&G PDP |
| Hermès Tutti Twilly | HM 26 Sep 2023 (Merci Michel) | 403 → hermes.com homepage |
| Carolina Herrera Virtual Store | SOTD 24 Feb 2023 (Immersive Garden) | 403 |
| In The Air (Symrise) | HM 16 Apr 2025 | 404 |
| Jean Paul Gaultier Le Male Elixir | HM 16 May 2023 | "404 Page Not Found" in the render |
| Annatwelve | SOTD 2 Aug 2020 (Adoratorio) | Live (200; a vertical list of 9 scent names), but older and similar to Abel's numbered index |
| KAYALI | Awwwards **Nominee** only (25 Nov 2025) | Not an award, so it moves to the UX benchmark (creator-led) |
| 28 masstige / leader slugs (Le Labo, Byredo, Diptyque, Replica, Bella Vita, Perfora, Phlur, Snif, Glossier, Sol de Janeiro…) | none (`/sites/<slug>` = 404) | No award to verify |

---

## UX benchmark: category leaders (they teach conversion, not the look; not counted above)

| Brand | Country · price (✔ seen) | Live 2026-10-26 | Notes finder / family | Sampler / discovery | Sizes | Reviews display | Lesson for SARKAR |
|---|---|---|---|---|---|---|---|
| **Maison Margiela REPLICA** | FR/US · $75–$200 | 200 `/fragrances/` | ✔ "FRAGRANCE FAMILY", card label "Warm & Spicy", filters + "Top Rated" sort | ✔ gift sets; 10 ml size | ✔ 100 / 30 / 10 ml on the card | ✔ "4.5 (1381)" on the card | **Family label + rating count + size chips on the card** |
| **Le Labo** | US · — | 200 (EU geo prompt) | Ingredient + number names (Santal 26) | ✔ "DISCOVERY SET Classic Collection 3 x 7 ml" first in the gifts row | — | — | A numbered name system makes a small range feel like a canon |
| **Byredo** | SE · **€195** discovery | 200 (deep links 404) | "Finder" in the nav | ✔ "LA GRANDE DÉCOUVERTE 20 X 2 ML" | — | — | A discovery set as a hero product |
| **Diptyque** | FR · €75 candle | 200 (deep link 404 → country gate) | Notes copy on the PDP | — | — | ratings present (keyword) | A strong editorial studio story; heavy country gating |
| **KAYALI** (Huda Kattan, creator-led) | UAE · AED 391–559 | 200 `/en-ae` | ✔ family on every card ("Warm & Spicy") + **number in the name** ("VANILLA CUPCAKE \| 108") | ✔ 10 ml travel, 1.5 ml | ✔ 100 / 50 / 10 / travel / 1.5 ml chips on the card | quiz + reviews (keywords) | **The creator-led benchmark**: number-coded names and a size ladder down to a sample |
| **Bella Vita** 🇮🇳 | IN · ₹449–₹1,099 (100 ml) | 200 | Gender-led names ("CEO Man"), filter | free-perfume offers | 100 ml | ✔ "4.8" badge on the card | ❌ An anti-pattern for SARKAR: discount banners, "Spin & Win", loyalty cash. That's the masstige look SARKAR must rise above |
| **Bombay Perfumery** 🇮🇳 | IN (Mumbai) · gift boxes Rs. 3,000–12,000 | 200 | Place names (Calicut Chai, Madurai Talkies) | ✔ gift boxes | — | — | Indian niche: place-led naming, calm grid |
| **Ajmal** 🇮🇳/AE | — | 200, but a **GCC-only delivery gate** (UAE/KSA/…; no India) | — | — | — | — | Not usable for India; noted |

UX takeaways: (1) **family + one-line character + rating count + size chips** on every card; (2) a **sampler that leads the funnel**, which SARKAR already has in the Legacy Set (4 × 20 ml) and the ₹0 7 ml testers (status `[needs client input]`); (3) a **finder quiz** for a four-piece range is a 3-question "which piece are you"; (4) number- or code-based names (Le Labo, KAYALI) suggest a chess-notation system (◐ idea, not a fact).

---

## Synthesis: recurring futuristic patterns, rated for SARKAR at 390 px

| # | Pattern | Seen in (✔ live) | SARKAR fit on mobile |
|---|---|---|---|
| 1 | **Single hero object, scroll-scrubbed rotation** | The Watch, Cartier, Aronian | ✅ **Signature candidate.** One king turns as you scroll. Build it as a **pre-rendered 24–36 frame WebP sprite or a short muted MP4 scrub**, not 600 PNGs (the live site's 600-frame sequence is the 3,580 px black void in audit H-3/H-4). A GLB only on tap, behind a poster |
| 2 | **Board grid as the layout system** | Aronian | ✅ **Core idea.** The 8×8 hairline grid organises home, collection and PDP spec cells. It's pure CSS, costs no weight and turns the chess idea (audit point 8) into structure |
| 3 | **Chaptered worlds, one voice line each** | Santioni, Chanel, D&G Velvet | ✅ Four chapters, Throne / Regal / Noble / Orion, each led by its verbatim triplet ("ABSOLUTE. DARK. UNRIVALLED."). Use CSS scroll-snap or GSAP, and put a price + ATC in every chapter (audit: prices currently appear 84–94 % of the way down) |
| 4 | **Character-word kinetic type** | Chanel (SplitText), The Watch (type through object), Santioni (doubled lines) | ✅ Cheap and striking: the triplets set word by word, and type passes behind the bottle. Respect `prefers-reduced-motion` |
| 5 | **One silhouette, colour-coded family** | Pedestal, The Watch finish switch | ✅ Black / amber / burgundy / blue pieces on a stark black-and-white board. A colour swatch = a piece switch on the PDP |
| 6 | **Stark palette, colour only from the object** | Cartier, Aronian, Rahasya | ✅ The board is black and white; colour comes only from the bottles. This matches the current tokens (audit "keep" #13) |
| 7 | **Quiz → pairing recommendation** | D&G Velvet (layering), Abel, DedCool, KAYALI | ✅ "Which piece are you?" (3 taps) leads to a piece and its **duo "move"** (The King's Move, The Endgame…). Recommendation logic must come from the real notes, not invented claims |
| 8 | **Shoppable editorial / duo builder** | DedCool (duo/trio slots), Abel (bundle builder), Pedestal (configurator) | ✅ Duos presented as **moves on the board**, each shoppable in place. This replaces the 65 hidden pack-of SKUs (audit C-1/C-2) |
| 9 | **App-like transitions** (shared-element bottle into the PDP) | The Watch, Chanel (Lenis), KK precedent (Rouvenat) | ✅ View Transitions API or a light Barba-style swap, under 400 ms |
| 10 | **Mother-tongue display wordmark** | Rahasya (Devanagari footer) | ⚠️ Only if the client approves Hindi brand type (`[needs client input]`). Don't reuse the old "ताश" card campaign idea (audit H-6) |
| 11 | **Live 3D models / WebGL scenes** | Cartier, Scented Connections, Aronian | ⚠️ Only one piece, loaded on tap with a poster first. Follow Scented Connections' explicit lighter mobile mode |
| 12 | **Game-grade WebGL worlds** | Montblanc The Run, Santioni | ❌ Both stalled on their loaders at 390 px in our test. On Indian 4G, with a site already at 13.1 s mobile LCP, this would sink conversion |
| 13 | **Discount-led masstige UI** (spin-and-win, loyalty cash, sale banners) | Bella Vita | ❌ It erodes "Few can raise the standards." Show the price plainly |

---

## Verdict

**SARKAR needs both a signature moment and clean shopping, and the chess data gives both.**

**Futuristic moves SARKAR should own**
| Move | From | What it becomes (pattern level; the concept is for the art director) |
|---|---|---|
| **Scroll-driven transformation** | The Watch, Aronian | The Throne king turns and crosses the board as you scroll; the board flips from white to black between chapters. This is the KK "eclipse"-level hero moment, built from a light sprite or MP4 scrub plus CSS, not 600 frames |
| **Chaptered worlds** | Santioni, Chanel, D&G Velvet | Four pieces = four chapters, each led by its triplet and shoppable in place |
| **Kinetic type** | Chanel, The Watch | The triplets break word by word; the brand line "Power isn't inherited. It's built." is set across the board |
| **Stark palette** | Cartier, Aronian | A black and white board; colour comes only from the four bottles |
| **App-like transitions** | The Watch, KK precedent | The bottle carries over from card to PDP as a shared element |
| **Shoppable editorial** | DedCool, Abel, Pedestal | Duos explained as chess moves, built and bought in place; the quiz recommends a piece and a move |

**Clean shopping (non-negotiable on 390 px)**: card = piece, family, one-line character, verbatim rating + count, price, ATC; sampler/Legacy Set high in the funnel; notes and the "25% oil concentration" / wear-time facts in board-square spec cells; the full review distribution near the title; LCP under 2.5 s.

**Leave out**: game-grade WebGL worlds, whole-site 3D, 600-frame image sequences, autoplaying 25 MB video, and discount gimmicks.

**References to study first**: The Watch (hero mechanics) → Aronian (board grid) → Chanel (kinetic triplets) → DedCool + Abel (cards, builder, quiz) → Pedestal (colour-family system on Shopify).
