# Futuristic Jewellery Web References: Kritika Khurana Jewels pitch

Researched 2026-10-25. 13 references (11 brands + 1 adjacent watch microsite + 1 WebGL tech demo).

**How each claim was checked**
- **Award / feature claims** come from the brand's Awwwards page (studio, date, tags, "highlighted elements"). Awwwards names those elements but rarely describes them, so the exact on-screen behaviour of each move is **unverified unless marked as seen in the fetched site's content or HTML**.
- **Live check** = HTTP 200 from curl on 2026-10-25, plus a WebFetch of the content where the site allowed it. Cartier and Bulgari return 403 to bots, so for those two only the award page is verified.
- **Prices** come from the Shopify `/products.json` feed (first variant of each product), or from the page when it lists them.

---

## At a glance

| # | Brand | Country | Tier | Signature futuristic move | Home | Coll. | PDP | Live |
|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | Cartier: Le Chœur des Pierres | FR | Ultra-luxury | WebGL gemstone journey + "gouache reveal" | ● | ● | | 403* |
| 2 | Cartier: Watches & Wonders 2026 | FR | Ultra-luxury (watches) | Three.js scroll "Universes" | ● | ● | | 403* |
| 3 | Bulgari: Eclettica | IT | Ultra-luxury | Horizontal-scroll "editorial print" | ● | ● | | 403* |
| 4 | Miu Miu: A House That We Shaped | IT | Luxury (bags) | Explorable 3D house, object interactions | ● | ● | ● | ✔ |
| 5 | Viva La Labia | DE/EU | Art jewellery (~€7,000) | 3D models + drag + "Try in AR" + sound | ● | | ● | ✔ |
| 6 | Indigo Laboratory | IT | Indie silver | Five sound-led "tales", WebGL image FX | ● | ● | | ✔ |
| 7 | Rouvenat | FR | Fine (median ~€3,200) | 3D product interaction + page transitions | ● | | ● | ✔ |
| 8 | **Coutumes** | FR | **Demi-fine (€10–285, median €75)** | Mouse-reactive variable type + custom product | ● | | ● | ✔ |
| 9 | àpini studio | IT | Demi/fine (€90–1,700, median €460) | Scroll + mouse micro-animation on Shopify | ● | ● | ● | ✔ |
| 10 | JURI | FR/JP | Indie handmade | Preloader, Paris/Tokyo live clocks, collection cards | ● | ● | | ✔ |
| 11 | **Romantika Project** | UA | **Demi-fine (UAH 4,940–17,850)** | Single-scroll catalogue in pure electric blue | | ● | ● | ✔ |
| 12 | Sarah & Sebastian | AU | Fine (USD median ~$1,250) | Editorial commerce + shoppable journal | ● | ● | | ✔ |
| 13 | Tamannaah Fine Jewellery | IN | Fine (₹89k+) | Vertical menu/search, interactive collection banner | ● | ● | ● | ✔ |
| + | WebGi "Unique Jewelry" demo | — | Tech demo | Scroll-driven 3D ring + configurator + GLSL night mode | ● | | ● | ✔ |

\*403 = the site blocks bots; the award is verified but the live page could not be fetched.

Price-peer flag: **Coutumes** and **Romantika** are the closest to KK's ₹950–₹11,450 band. Romantika's UAH prices come to roughly ₹10k–₹36k (approximate conversion).

---

## Reference cards

### 1. Cartier: Le Chœur des Pierres
- **URL:** https://www.cartier.com/en-fr/lechoeurdespierres · France · ultra-luxury high jewellery
- **Award:** Awwwards Site of the Day, 20 Oct 2026, by makemepulse. Tags: WebGL, Animation, Colorful. Dev score for Animations is 8.6 and Accessibility 8.0.
- **Moves worth learning**
  1. Gemstones are the navigation device: an "immersive journey" goes from stone to inspiration to craftsmanship.
  2. **"Gouache reveal":** the hand-painted design sketch turns into the finished jewel as you scroll (element name per Awwwards; exact mechanics unverified).
  3. Animated scroll on content pages, on a stark #fafafa / #000 palette, so the colour comes only from the stones.
- **Informs:** Home (Luna/Solaris story entry), Collection intro.
- **Source:** https://www.awwwards.com/sites/cartier-le-choeur-des-pierres (live site returned 403, so it is unverified live).

### 2. Cartier: Watches & Wonders 2026 (adjacent: watches)
- **URL:** https://www.cartier.com/en-fr/watchesandwonders · France · ultra-luxury
- **Award:** Awwwards Site of the Day, 25 May 2026, by Immersive Garden. Stack: Three.js, GLSL, Blender. Tags: 3D, Gestures/Interaction.
- **Moves:** (1) **"Scrolling: Universes"**: each product family lives in its own scroll-driven 3D "world". (2) A product page sits inside the immersive shell instead of handing you off to a plain template.
- **Informs:** Home (Luna world vs Solaris world), Collection.
- **Source:** https://www.awwwards.com/sites/cartier-watches-wonders-2026 (live site 403, unverified).

### 3. Bulgari: Eclettica High Jewellery
- **URL:** https://eclettica.bulgari.com/emerald-strata · Italy · ultra-luxury
- **Award:** Awwwards Honorable Mention, 1 May 2026, by stride-it. Built in Webflow + GSAP.
- **Moves:** (1) **Horizontal scroll** chapters with (2) **parallax** full-bleed imagery. (3) It explicitly "extends the editorial print vision" into the web, with each jewel revealed through narrative like a magazine spread.
- **Informs:** Home, Collection (lookbook-style landing).
- **Source:** https://www.awwwards.com/sites/bulgari-eclettica (live site 403, unverified).

### 4. Miu Miu: A House That We Shaped (adjacent: bags)
- **URL:** https://immersivebags.miumiu.com/ · Italy · luxury accessories
- **Award:** Awwwards Site of the Day, 25 Aug 2026, by Merci Michel. Built with WebGL + Three.js. The Awwwards luxury listing also shows it as Site of the Month.
- **Moves:** (1) You **explore a 3D house and touch objects** to discover products. (2) Named micro-interactions: **colour swap, quilted-texture (matelassé), View-Master, phone**. (3) Cinematic "outside view" and in/out transitions between rooms.
- **Informs:** Home (a "Luna room / Solaris room" concept), PDP (colour/finish swap).
- **Source:** https://www.awwwards.com/sites/miu-miu-a-house-that-we-shaped. Live: HTTP 200.

### 5. Viva La Labia
- **URL:** https://www.vivalalabia.com · EU (artist × Georg Hornemann Atelier) · art jewellery, prices in € (e.g. 7,000€)
- **Award:** Awwwards Site of the Day, 17 Oct 2024, by ROCANI. Tags: Sound-Audio, Storytelling.
- **Moves**
  1. **Real 3D product objects.** The HTML loads `.glb` models (`muffin-ring.glb`, `blueberry-single.glb`, `shell-single.glb`, and a 3D logo), and the page shows a "CLICK AND DRAG" marquee. Verified in the fetched HTML.
  2. A **"Try in AR"** button on the product, plus a "Choose Size and Buy" flow. Verified in the fetched content.
  3. A "Cinematic reveal" hero, "Story bubbles" pop-ups and a full-screen menu (Awwwards elements).
- **Informs:** PDP (drag-to-rotate hero piece), Home (cinematic reveal).
- **Source:** https://www.awwwards.com/sites/viva-la-labia, plus a fetch of the live site.

### 6. Indigo Laboratory
- **URL:** https://indigo-laboratory.it/ · Italy · indie sterling silver, sold via Etsy
- **Award:** Awwwards Site of the Day + Developer Award, 18 Jun 2026, by FPTP + Marea Studio. Stack: Nuxt, GSAP, Curtains.js (WebGL image effects).
- **Moves**
  1. The site is **five "tales"** (Rhythm, Pulse, Whisper, Resonance, Sub-noise), each with a cover, tagline, lookbook, hero ring, maker's story and collection grid. Verified in the fetched content.
  2. **"The sound within":** each chapter has a Play button with its own sonic theme. Verified.
  3. A mouse-interactive "Tale intro" and a "Page The Maker" modal (Awwwards elements). The "Selene" ring uses a moon crescent motif, which is a direct parallel to Luna.
- **Informs:** Home (chapter-based Luna/Solaris story), Collection.
- **Source:** https://www.awwwards.com/sites/indigo-laboratory, plus a fetch of the live site.

### 7. Rouvenat
- **URL:** https://rouvenat.com/ · France · fine/circular jewellery on Shopify (€155–€63,000, median ~€3,200)
- **Award:** Awwwards Site of the Day + Developer Award, 8 Jan 2023, by Creative Nights.
- **Moves:** (1) **"3D product interaction"** (Awwwards element). (2) **"Unique page transition"**: the HTML loads Barba.js + GSAP + Lottie, which is consistent with app-like transitions between pages without a reload. This proves the pattern works on **Shopify**.
- **Informs:** PDP, sitewide transitions.
- **Source:** https://www.awwwards.com/sites/rouvenat, plus the live HTML (HTTP 200).

### 8. Coutumes ★ closest price peer
- **URL:** https://coutumes.com/ · France · demi-fine men's label on Shopify (**€10–€285, median €75**, 116 products)
- **Award:** Awwwards E-commerce Honorable Mention, 5 Sep 2026, by "index".
- **Moves**
  1. **Variable typography** that responds to the mouse (Awwwards: "Variable typography", Mouse Interaction).
  2. An **interactive logo** that reacts to the cursor.
  3. **"Custom Product"** module + a distinctive Product Page (3 videos on Awwwards). The details of the builder are unverified; WebFetch was rate-limited (429).
- **Informs:** Home (kinetic wordmark: a "LUNA / SOLARIS" type treatment), PDP (customise/stack).
- **Source:** https://www.awwwards.com/sites/coutumes, plus the live store (HTTP 200, prices from products.json).

### 9. àpini studio
- **URL:** https://apinistudio.com/ · Italy · Shopify (**€90–€1,700, median €460**)
- **Award:** Awwwards Honorable Mention, 1 Jul 2026, by Particolare Studio.
- **Moves:** Awwwards highlights 2 scroll elements, 3 animation elements, a mouse interaction and an **animated shopping cart**. This is "storytelling + irony" delivered as micro-motion on a standard Shopify catalogue. The specific behaviours are unverified.
- **Informs:** Collection, PDP, Cart.
- **Source:** https://www.awwwards.com/sites/apini-studio, plus the live store (HTTP 200).

### 10. JURI
- **URL:** https://www.jurijewelry.com/ · France/Tokyo · indie handmade (no prices shown on the homepage)
- **Award:** Awwwards Honorable Mention, 17 Mar 2026. Built in Webflow + GSAP ScrollTrigger (seen in the HTML).
- **Moves:** (1) An animated **preloader**. (2) **Live Paris and Tokyo clocks + temperature** in the UI, which makes the brand feel "alive". (3) Image-led **collection cards with item counts** (Rivulet 12, Glyphé 07…). All verified in the fetched content.
- **Informs:** Home, Collection index.
- **Source:** https://www.awwwards.com/sites/juri-jewelry-brand, plus a fetch of the live site.

### 11. Romantika Project ★ demi-fine price peer
- **URL:** https://romantikaproject.com/en · Ukraine · gold/silver-plated statement pieces (UAH 4,940–17,850, care kit UAH 890)
- **Award:** Awwwards Honorable Mention, 30 Oct 2024. Tags: Experimental, Flat Design. Palette: one colour, #0000FF.
- **Moves**
  1. **The whole store is one vertical list**: 35 products, each with a gallery, description, size and add-to-cart inline. There are no PDP clicks.
  2. Category chips (Originals / Cool / Dopamine…) with **"Featured in this video"** links on products, which fits an Instagram-led brand.
  3. Golden/Silver twins sit side by side. This maps to KK's gold vs silver plating.
- **Informs:** Collection (mobile), PDP-lite.
- **Source:** https://www.awwwards.com/sites/romantika-project, plus a fetch of the live site.

### 12. Sarah & Sebastian
- **URL:** https://www.sarahandsebastian.com/en-us · Australia · fine (USD, median ~$1,250)
- **Award:** Awwwards Honorable Mention, 16 Jan 2025, by Domaine. Built on Shopify, with GSAP ScrollTrigger in the HTML.
- **Moves:** (1) **Editorial commerce**: product sits inside story layouts. (2) **Shoppable journal**: blog posts that sell. (3) **Typographic minimalism**.
- **Informs:** Home, Collection, Journal.
- **Source:** https://www.awwwards.com/sites/sarah-sebastian, plus the live store (HTTP 200).

### 13. Tamannaah Fine Jewellery (India comparator)
- **URL:** https://www.tamannaah.com · India · fine (₹89,000+)
- **Award:** Awwwards Honorable Mention, 8 Jun 2026. Built on GSAP + Shopify.
- **Moves:** (1) A **vertical menu** and **vertical search**. (2) An **interactive collection banner**. (3) A designed PDP. It proves an Indian Shopify brand can get Awwwards recognition, but the aesthetic is clean and minimal rather than futuristic.
- **Informs:** Navigation, Collection, PDP.
- **Source:** https://www.awwwards.com/sites/tamannaah-fine-jewellery, plus the live store (HTTP 200).

### + WebGi "Unique Jewelry" (tech demo, not a brand)
- **URL:** https://webgi-jewelry.vercel.app/ · Awwwards Honorable Mention, 12 Aug 2022
- **Moves:** A **3D ring controlled by scroll**, **ring customisation by mouse**, and a **GLSL night mode**. This is the reference for what a WebGL PDP or configurator would look like.
- **Source:** https://www.awwwards.com/sites/unique-jewelry. Live: HTTP 200.

### Considered and excluded
| Site | Why excluded |
|---|---|
| Floema Jewelry (Awwwards Site of the Day 2021, WebGL) | Domain no longer resolves |
| OCCUPY (Awwwards Site of the Day Jan 2026, "tear-open strip" scroll) | Domain no longer resolves; the idea is still worth noting |
| Gentle Monster | Live, but the homepage shows only looping campaign video plus grids; no 3D seen |
| Mejuri / Missoma | Live Shopify stores, strong commerce UX but nothing futuristic found |
| Jili Buro, Keith Greenbaum | Appear in the jewellery search but are an agency and a photographer, not brands |

---

## Synthesis: recurring futuristic patterns

| # | Pattern | Seen in | KK fit on mobile |
|---|---|---|---|
| 1 | **Chaptered "worlds" storytelling** | Cartier ×2, Indigo, Miu Miu | ✅ **Core idea**: Luna and Solaris as two scroll chapters |
| 2 | **Kinetic / variable typography** | Coutumes, JURI | ✅ Cheap, fast, very "ahead" (kinetic LUNA/SOLARIS wordmark) |
| 3 | **App-like page transitions** | Rouvenat, Miu Miu | ✅ Doable on Shopify (Rouvenat proves it); keep under 400ms |
| 4 | **Editorial / shoppable story** | Bulgari, S&S, Romantika video links | ✅ Feeds the Instagram-to-site journey |
| 5 | **Single-piece 3D / drag-to-rotate on the PDP** | Viva La Labia, Rouvenat, WebGi | ⚠️ Only for 3–5 hero pieces (Medusa, She's The Sun); load it on tap, show a poster image first |
| 6 | **Sound layer** | Indigo, Viva La Labia | ⚠️ Opt-in only; most phones browse muted |
| 7 | **Single-colour / stark palette** | Romantika (#00F), Cartier (B/W), OCCUPY (black/red) | ✅ A cosmic-dark Luna vs warm-gold Solaris system |
| 8 | **Fully explorable 3D scenes / WebGL universes** | Miu Miu, Cartier W&W | ❌ Too heavy for a ₹1k–₹11k catalogue on Indian 4G; reads as a campaign microsite, not a store |

**Verdict:** the futuristic feel should come from motion, type and the story structure (patterns 1–4 and 7), with 3D kept to a few hero pieces. Whole-site WebGL is a big-house campaign device that would slow mobile checkout. Coutumes and Romantika show that award-level design works at demi-fine prices.
