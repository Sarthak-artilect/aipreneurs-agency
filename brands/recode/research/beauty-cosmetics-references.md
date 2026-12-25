# Futuristic Beauty & Cosmetics Web References: Recode Studios pitch

Researched 2026-11-15, locally, with live fetches. 11 award-level references (7 beauty, 4 adjacent: confectionery ×2, fashion, fragrance-luxury), plus a separate UX benchmark of 10 category leaders. No earlier beauty research existed in `library/research/` (only jewellery and lingerie), so this is a fresh file.

**How each claim was checked**
- **Award claims** come from each site's Awwwards page, fetched on 2026-11-15 (title + dated award line, for example "Honorable Mention - Jun 21, 2026"). Tags quoted are Awwwards tags. Studios were not recorded.
- **Live check** = curl HTTP status + a **Playwright render at 390×844 (iPhone UA)** with 4 screenshots down the page, runtime library detection (`window.gsap`, `ScrollTrigger`, `Lenis`, `barba`, `Shopify`), canvas/video counts, fonts and h1/h2 text. Where noted, a WebFetch of the page text too. "Seen" below means seen in those phone screenshots or fetched text.
- **Prices** are prices **visible on the live page** (marked "seen"). Shopify `/products.json` was tried for every Shopify store, but after the first pass Shopify answered `local_rate_limited` to this IP; only r.e.m. returned a feed. Rupee conversions are approximate (≈ ₹85/$, ₹92/€, ₹8.8/SEK) and **unverified**.
- **Unverified** marks anything taken from a search snippet or inferred from a filename/name.

Recode for scale: own label ₹69–₹5,355, **median ₹449**; Velvet Vibes Lip Crayon ₹299 in 15 shades (01 Cocoa Glaze … 05 Red Flag Energy … 09 Sunday → 15 Saturday); red wordmark; swatch product shots on white.

---

## At a glance

| # | Site | Country | Category | Tier / price (seen) | Award (verified on Awwwards) | Signature futuristic moment | Home | Coll. | PDP | Live 2026-11-15 |
|---|---|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | **Truekind Skincare** | IN | Skincare | **₹899** per product (price peer) | SOTD, 29 Apr 2025 (+ Developer label in listing) | Counter preloader "99" → "kind." wordmark; per-line tinted product cards | ● | ● | | 200 ✔ render |
| 2 | **Nymphai Cosmetics** | IT | Skincare | €32.90–37.90 (≈₹3–3.5k) | Honorable Mention, 21 Jun 2026 | Wordmark splits apart around a product; arched window scales to full-bleed on scroll | ● | ● | ● | 200 ✔ render |
| 3 | **Switch Nails** | SE | Nails (press-on) | 259 kr (≈₹2.3k) | Honorable Mention, 24 Apr 2026 | Pun shade names as the merchandising; community video rail | ● | ● | ● | 200 ✔ render |
| 4 | **r.e.m. beauty** | US | Colour cosmetics | $24–$80 seen; feed median $28.50 (≈₹2.4k) (price peer) | Honorable Mention, 20 Dec 2021 | Swatch dots on every card; "lips / face / eyes" full-bleed tiles with sparkle | ● | ● | ● | 200 ✔ render |
| 5 | **Starface** | US | Skincare (Gen-Z) | **$9.99–$19.99** (≈₹850–1.7k) (closest price peer) | Honorable Mention, 9 Sep 2019 | Neon colour-block category stack + 3D mascot cube + text-speak | ● | ● | | 200 ✔ render |
| 6 | **Rahasya Fragrances** | SG/IN brand | Fragrance (Indian-inspired) | Not shown on home | Honorable Mention, 1 Nov 2024 | Scroll-filled manifesto text; scents named after Indian everyday moments | ● | ● | | 200 ✔ render |
| 7 | **OMR Beauty** | AT | Fragrance (adjacent beauty) | €32.95–57.95 | Honorable Mention, 3 Feb 2026 | Stark B/W, giant condensed grotesk, manifesto with italic/underlined links | ● | ● | | 200 ✔ render |
| 8 | **Theobroma Chocolat** | — | *Adjacent: confectionery* | Not recorded | Honorable Mention, 16 Oct 2026 | "PAUSE MODE: ON / FLAVOUR: LOUD" shouty type with inline colour glyphs, drip edges | ● | ● | | 200 ✔ render |
| 9 | **Ring Pop® Candy** | US | *Adjacent: confectionery* | No prices on home | Honorable Mention, 29 Sep 2026 | Colour-band marquee rows of occasions ("A RING FOR EVERY THING.") | ● | ● | | 200 ✔ render |
| 10 | **Lacoste — Polo Factory** | FR | *Adjacent: fashion* | Campaign, not a store | **SOTD, 21 Jul 2026** | Colour-cycling identity loader; WebGL "tour" for a colour-configurable product | ● | | ● | 200 ⚠ consent gate |
| 11 | **Dolce&Gabbana Beauty — Fresh Skin** | IT | Luxury beauty | Campaign | Honorable Mention, 3 Oct 2025 | "Phygital" sensory routine (sound, gestures, microinteractions) | ● | | ● | 200 ⚠ stuck on loader on phone |

Price-peer flag: **Starface** (≈₹850–1.7k), **Truekind** (₹899) and **r.e.m.** (≈₹2–2.4k) are closest to Recode's ₹449 median. **Indian:** Truekind (Indian brand, ₹, +91) and Rahasya (Indian-inspired, India in its region list).

---

## Reference cards

### 1. Truekind Skincare (Indian, price peer)
- **URL:** https://truekindskincare.com/ · India · clean skincare, ₹899 per product (seen: Pure Brilliance and Varnaya Blends lines, all ₹899).
- **Award:** Awwwards **Site of the Day, 29 Apr 2025**; listing also marks a Developer award. Tags: Animation, E-Commerce, Minimal, Parallax, Typography. FWA of the Day and CSSDA WOTD are claimed in a Codrops case study (search snippet only; Codrops returned 403 to curl/WebFetch, and FWA had no matching case URL) → **unverified**.
- **Seen live (phone):** dark preloader counting to **"99"**, resolving to the "kind." wordmark; serif italic (Editorial New) + grotesk (PP Mori) pairing ("EXPLORE *pure potency*"); product cards sit on a **colour-tinted card per line** (pink for Pure Brilliance) with ₹899 bottom-right; 2 video elements; Nuxt + Lenis smooth scroll in the HTML.
- **Moves worth learning:** (1) a branded loading moment that counts, so the wait feels designed; (2) a two-voice type system (italic serif accent inside a grotesk line); (3) colour as the line identifier on cards.
- **Informs:** Home (intro, line chapters), Collection (tinted cards).
- **Source:** https://www.awwwards.com/sites/truekind-skincare · live 200.

### 2. Nymphai Cosmetics
- **URL:** https://nymphaicosmetics.com/ · Italy · donkey-milk skincare on Shopify, €32.90–37.90 (seen).
- **Award:** Awwwards **Honorable Mention, 21 Jun 2026**. Awwwards description: "fluid GSAP animations… interactive 3D WebGL product showcases". Tags: 3D, GSAP, Scrolling, Shopify, Storytelling, WebGL.
- **Seen live (phone):** intro where the **wordmark "nymphai … cosmetics" splits apart** with a product image inserted between the words, then letters scatter; next, an **arched (pill) window of the product that grows to a full-bleed scene** as you scroll; "Dafne, il primo capitolo" (the first chapter) framing. Runtime: `gsap`, `ScrollTrigger`, `Lenis`, Shopify; 3 canvases, 6 videos.
- **Moves:** (1) **kinetic wordmark that opens around the product**; (2) **scroll-driven mask expansion** (small shape → full screen); (3) product lines as numbered "chapters".
- **Informs:** Home hero and chapter structure, PDP hero.
- **Source:** https://www.awwwards.com/sites/nymphai-cosmetics · live 200.

### 3. Switch Nails
- **URL:** https://switch-nails.com/ (redirects to /en) · Sweden · press-on nails on Shopify, 259 kr each (seen).
- **Award:** Awwwards **Honorable Mention, 24 Apr 2026**. Tags: E-Commerce, Shopify, Social Integration, Storytelling.
- **Seen live:** **pun shade names as product titles**: "Grape Minds Think Alike", "Plum Fiction", "Navy or Never", "Wine & Dine", "In the Mood For Nude". Shop-by-style chips (Solid, Ombre, Cat Eye, Shimmer, Glitter) and shop-by-shape icons; "Nails our Community Loves!" vertical video rail (10 video elements on phone); "4.5/5 of +6,000 Verified Reviews" in the header bar.
- **Moves:** (1) the **name is the hero of the card**, colour shot under it: the same trait Recode already has; (2) finish/style chips as the primary filter; (3) a shoppable vertical-video rail, which is Instagram-native.
- **Informs:** Collection (name-led cards, finish chips), Home (community rail).
- **Source:** https://www.awwwards.com/sites/switch-nails · live 200.

### 4. r.e.m. beauty (price peer, colour cosmetics)
- **URL:** https://rembeauty.com/ · US · colour cosmetics on Shopify, $24–$80 seen; `/products.json` (first 100, first variant) median **$28.50**.
- **Award:** Awwwards **Honorable Mention, 20 Dec 2021**. Tags: Animation, E-Commerce, Shopify, Minimal.
- **Seen live:** **swatch dots under each product card** (four dots + "+8"); full-bleed category tiles labelled in lowercase "lips", "face", "eyes" with sparkle overlays; playful shade names in the feed (BRB, Pinking of U, Fembot, Hocus Cocoa). Barba.js referenced in the HTML (app-like transitions; behaviour not tested).
- **Moves:** (1) shade dots as the card's colour index; (2) giant macro texture tiles as category doors; (3) Gen-Z shade naming carried visibly.
- **Informs:** Collection, PDP shade picker.
- **Source:** https://www.awwwards.com/sites/r-e-m-beauty-by-ariana-grande · live 200.

### 5. Starface (closest price peer)
- **URL:** https://starface.world/ · US · Gen-Z acne patches, $9.99–$19.99 (seen).
- **Award:** Awwwards **Honorable Mention, 9 Sep 2019**. Tags: Colorful, E-Commerce, Shopify, Single page.
- **Seen live:** **neon colour-block category stack** (hot pink, green, yellow panels, each with an icon: big lil gift shop, limited, hydro-stars, star balm); a **3D yellow cube mascot** with typewriter-mono copy "omg hi :) … ur a star + i'm so lucky 2 have u in my world"; rounded heavy display type (ABC Diatype Rounded). Also seen: a Liquid error on the free-gift popup and a Discord link labelled "TODO" (their bugs, not patterns).
- **Moves:** (1) **flat colour-blocking as navigation**; (2) the voice is the brand: lowercase text-speak at full size; (3) one tactile 3D object as a mascot rather than a 3D scene.
- **Informs:** Home (category doors), voice.
- **Source:** https://www.awwwards.com/sites/starface · live 200.

### 6. Rahasya Fragrances (Indian-inspired)
- **URL:** https://rahasyafragrances.com/ · Singapore storefront (India, UK, US, CA in region list) · niche fragrance; "Indian inspired niche perfumery". No prices on home.
- **Award:** Awwwards **Honorable Mention, 1 Nov 2024**. Tags: Experimental, Flat Design, Luxury, Shopify, Storytelling.
- **Seen live:** mission paragraph whose **lines fill from grey to white as you scroll** ("…represent the new India, one that is youthful, vibrant and bold."); bilingual logo (रह / RAHASYA); bold red graphic illustration; scents as **story chapters of Indian everyday moments**: Chai Addiction, Hill Station, Rickshaw Rhythms, Festive Sampler (Teen Patti).
- **Moves:** (1) **scroll-linked text fill** (cheap, phone-native); (2) product names as chapters of Indian life, which maps to Recode's foundations named after historic Indian places (Baghnagar, Indraprastha, Madras, Sindhu); (3) one saturated brand colour as the graphic field.
- **Informs:** Home (manifesto line), foundation/shade storytelling.
- **Source:** https://www.awwwards.com/sites/rahasya-fragrances · live 200.

### 7. OMR Beauty (adjacent: fragrance)
- **URL:** https://omrbeauty.com/ · Austria/Sweden · fragrance on Shopify, €32.95–57.95 (seen).
- **Award:** Awwwards **Honorable Mention, 3 Feb 2026**. Tags: Animation, Shopify, Typography, Video.
- **Seen live:** stark black/white; **giant condensed grotesk** (Akzidenz-Grotesk) "UNBOUND BY BEAUTY"; a large manifesto sentence with *italic* emphasis and underlined keyword links ("should any beauty product."); full-bleed image panels with the label set huge at the bottom-left.
- **Moves:** (1) stark palette so the product supplies the colour; (2) type at poster scale on a phone; (3) sentences whose words are links.
- **Informs:** Home typography, PDP headline.
- **Source:** https://www.awwwards.com/sites/omr-beauty · live 200.

### 8. Theobroma Chocolat (adjacent: confectionery, playful)
- **URL:** https://theobromachocolat.com/ · chocolate on Shopify.
- **Award:** Awwwards **Honorable Mention, 16 Oct 2026**. Tags: Animation, BARBA.js, Colorful, Filters and Effects, GSAP, Shopify, Transitions.
- **Seen live:** stacked shouty headline **"PAUSE MODE: ON / FLAVOUR: LOUD"** (Bowlby One SC); **coloured shape glyphs set inline inside the headline** ("FOR DAYS THAT END IN ● 'Y'"); colour-blocked sections (cream, cyan, chocolate) with **drip/melt edges**; sparkle stars; ticker band "DELICIOUS • CREAMY CHOCOLATE"; 8 canvases on the page; Barba in the HTML.
- **Moves:** (1) **kinetic, joke-carrying headlines** with inline swatch glyphs; (2) section-to-section colour changes with a shaped edge; (3) app-like page transitions on Shopify.
- **Informs:** Home (voice-led headlines), Collection header.
- **Source:** https://www.awwwards.com/sites/theobroma · live 200.

### 9. Ring Pop® Candy (adjacent: confectionery, Gen-Z)
- **URL:** https://ringpopcandy.com/ · US · candy on Shopify.
- **Award:** Awwwards **Honorable Mention, 29 Sep 2026**. Tags: Colorful, Microinteractions, Scrolling, Shopify, Storytelling.
- **Seen live:** **stacked marquee rows of occasions in alternating colour bands** ("SCHOOL SPIRIT · WEDDING / CONCERTS · BACHELORETTE / DAY · BIRTHDAYS · TAILGA…"); occasion-led merchandising ("A RING FOR EVERY THING."); "POV:" captions; runtime `gsap` + `ScrollTrigger`. Leftover template placeholders are visible in the text ("Accent Text").
- **Moves:** (1) **multi-row colour marquee** as a section divider; (2) shop-by-moment, not by category, which suits weekday shades; (3) social-caption copy.
- **Informs:** Home, Collection ("shop by day/mood").
- **Source:** https://www.awwwards.com/sites/ring-pop-r-candy · live 200.

### 10. Lacoste — Polo Factory (adjacent: fashion, colour configurator)
- **URL:** https://members-play.lacoste.com/polo-factory-experience/ (→ /gb/en/) · campaign microsite.
- **Award:** Awwwards **Site of the Day, 21 Jul 2026**. Tags: 3D, Colorful, Games & Entertainment, Three.js, WebGL.
- **Seen live:** loader where the **Polo Factory crest cycles through colourways** (red on blush, grey on sand, blue on sky, yellow on olive) between screenshots; then a consent wall; behind it "START THE TOUR" and "ENTER THE PRIZE DRAW"; 2 canvases. The 3D tour itself was not reached (consent gate; we never accept or log in).
- **Moves:** (1) **identity that re-colours itself**: the logo as a swatch carrier; (2) a product's colour range as a playable tour.
- **Informs:** Home intro (the Recode wordmark cycling through shade colours), PDP shade switch.
- **Source:** https://www.awwwards.com/sites/lacoste-polo-factory · live 200.

### 11. Dolce&Gabbana Beauty — Fresh Skin (luxury beauty, cautionary)
- **URL:** https://beautytools.dolcegabbana.com/en-it/fresh-skin/ · Italy · luxury campaign.
- **Award:** Awwwards **Honorable Mention, 3 Oct 2025**. Tags: GSAP, Gestures/Interaction, Microinteractions, Sound-Audio, Transitions, Video, Vue.js.
- **Seen live:** on the phone render the page **stayed on the DG loader for the whole capture (~20 s)**; the HTML is a 7 KB shell. Experience content is **unverified live**; description from Awwwards ("a phygital journey where tech, design and senses turn routine into an emotional discovery").
- **Lesson:** the luxury microsite route costs the phone. Recode needs the feeling without a gate.
- **Source:** https://www.awwwards.com/sites/dolce-gabbanabeauty-fresh-skin · live 200.

### Library references used (not counted above)
| Source | Item | Move |
|---|---|---|
| recent.design (Godly successor) | Shopify Design `recent.design/i/7yio1ee-shopify-design` | Kinetic type with **pixel/glitch masks** over a black grotesk headline: a ready fit for "Pixel Party" / "Glitter Glitch" |
| recent.design | Snog `recent.design/i/1p7bxa5-snog` | Scattered tilted photo collage around a **bold red condensed logo** |
| recent.design | Squadeasy `recent.design/i/rush73k-squadeasy` | Full-screen flat colour state as an intro frame |

### Considered and excluded
| Site | Award (verified) | Why excluded |
|---|---|---|
| DG Beauty — My Lip Stylo (lipstick 3D memory game) | SOTD 24 Dec 2024 | **Live fails**: TLS handshake error (curl exit 60). The idea, a shade memory game, is noted in the pattern table only |
| Deep Beauty for KIKO Milano | SOTD 25 Jun 2025 | Domain now a registrar "coming soon" page |
| Gucci Beauty Wishes | SOTD 11 Dec 2023 | 301 to gucci.com; activation gone |
| DG Beauty — Dolce | SOTD 27 Jun 2024 | Redirects to a plain D&G product page |
| GXVE Beauty | HM 3 Feb 2023 | NXDOMAIN |
| L'Oréal Future of Beauty | HM 6 Jun 2024 | No response (timeout) |
| L'Oréal Essentiality of Beauty | HM 24 Sep 2025 | Live, but an "Enter" gate + cookie wall on phone; corporate book microsite, not a store |
| Damn Good Beauty | HM 17 Sep 2020 | 403 to bots |
| Zymo Cosmetics (IN) | HM 18 Oct 2023 | Live, but a B2B contract manufacturer, not D2C |
| Dirty Dog Beauty Club | HM 29 Jan 2024 | Live; dog grooming, too far from colour cosmetics |
| Function of Beauty, Koba, Tanrevel, Beauty Queen HK | HM 2023–2026 | Live; strong UX (quiz, popups, replatform) but no futuristic moment seen on phone |
| Milk Makeup | HM 2017 | Too old to represent "ahead" |

---

## UX benchmark: category leaders (teach conversion, not the look)

| Store | Live 2026-11-15 (phone render) | Price signal (seen) | What to learn | What to avoid |
|---|---|---|---|---|
| **Nykaa** (IN) | 200 in browser (curl 403) | Offer cards "Upto 25% Off" | **App-style bottom tab bar** (Home / Shop / Offers / Account); category chip rail; shade chips (Fair / Medium / Deep) under product images | Ad-wall density; nothing branded |
| **SUGAR Cosmetics** (IN) | 200 | ₹ with strikethrough, e.g. Rs. 1,099 | **Swatch dots + "+9 shades" on cards**; visible star counts "(894)"; "Shop by category" circles; combo collection | Web-push popup over content; generic grid |
| **Kay Beauty** (IN) | 200 | ₹934–₹1,359 seen | "10 Shades" count on cards; "Find your shade" quiz; **shop by look** bundles | Stacked coupon bars and a countdown |
| **MyGlamm** (IN) | 200 (status only) | — | Indian D2C reference for offers-led UX | — |
| **Lakmé** (IN) | 200 (status only) | — | Legacy Indian leader | — |
| **Rare Beauty** | 200 | Soft Pinch $25 | **Named swatch chips** (16 on Soft Pinch blush); 4-step foundation shade finder; community + mission blocks | — |
| **Fenty Beauty** | 200 | Shows INR (Rs. 6,400) | **"Ask AI" + "Find my foundation" chips at the top**; localised currency | Consent banner covers half the phone screen |
| **Glossier** | 200 | — | Clean pink system; "Buy 3+ balms & save" bundle logic | "Join the list" modal on first scroll |
| **e.l.f.** | 200 | — | Value-brand voice ("e.l.f. made to stand out"), surprise reward drops | **WhatsApp signup modal + cookie stack cover the whole phone screen** |
| **Huda Beauty** | 200 | — | — | **Region-blocked in India** ("isn't available in your region") |

Takeaways for Recode: swatch dots with a shade count on every card, a shade finder or quiz, star counts (from Recode's real reviews app only, never invented), app-style bottom navigation, and bundles. Never stack modals on the first screen.

---

## Synthesis: recurring patterns × Recode fit on phones

| # | Pattern | Seen in | Recode fit on mobile |
|---|---|---|---|
| 1 | **Shade-led colour takeover** (the page or the logo re-colours to the chosen shade) | Lacoste (crest cycles colourways), r.e.m. (swatch dots), Truekind (tinted cards), DG Lip Stylo (excluded, award page) | ✅ **Core move.** Picking 05 Red Flag Energy floods the hero and wordmark in that shade. CSS custom properties only, so it costs nothing on 4G |
| 2 | **Kinetic / voice-led typography** | Theobroma (inline glyphs), Nymphai (splitting wordmark), OMR (poster grotesk), Starface (text-speak), recent.design Shopify Design (pixel/glitch mask) | ✅ Recode's shade names are its copy. "RED FLAG ENERGY" set huge, with a **pixel/glitch mask for Pixel Party / Glitter Glitch**. Font-based, so it's light |
| 3 | **Scroll-driven transformation** (mask grows, object turns, text fills) | Nymphai (arched window → full-bleed), Rahasya (text fill), Truekind (parallax) | ✅ **Signature moment:** a crayon/bullet stays pinned while scrolling **sweeps a swatch stroke across the screen and steps Sunday → Saturday**. On phones: a sticky 100svh stage, one property animated, no scroll-jacking |
| 4 | **Chaptered worlds** (lines or days as chapters) | Nymphai ("primo capitolo"), Rahasya (chai, rickshaw), Ring Pop (occasions) | ✅ **Weekday chapters** (Velvet Vibes 09 Sunday → 15 Saturday) + **Indian-places chapter** for foundations (Baghnagar, Indraprastha, Madras, Sindhu) |
| 5 | **Colour-blocked sections and marquee bands** | Starface, Ring Pop, Theobroma | ✅ Shade-coloured bands with name marquees as dividers. Keep to 2–3 per page; respect reduced motion |
| 6 | **Name-led product cards with swatch dots** | Switch Nails, r.e.m., SUGAR, Rare Beauty | ✅ Collection default: shade name as headline, swatch dots + count, ₹ price. Pure UX gain |
| 7 | **Shoppable vertical video / community rail** | Switch Nails, Rare Beauty (@RareBeauty) | ✅ Instagram-first audience; poster frames first, video on tap/in view, muted |
| 8 | **App-like page transitions** | Theobroma, r.e.m. (Barba in HTML) | ✅ Collection → PDP with the shared swatch/product image morphing (View Transitions API, under 400 ms, with a plain fallback) |
| 9 | **Stark palette as the base** | OMR (B/W), Nymphai (bone/black) | ⚠️ Use white + ink as the stage so the shades are the only colour, but **keep it bright** (owner rule: premium means bright; no dark grading of client photos) |
| 10 | **Branded preloader / intro** | Truekind (counter), Nymphai (wordmark split), Lacoste (colour cycle) | ⚠️ Only as a ≤1.2 s intro that plays once per session and never blocks the first tap; the wordmark cycling three shades is enough |
| 11 | **Mascot / 3D object** | Starface (cube), Nymphai (WebGL product) | ⚠️ One lightweight 3D bullet or crayon on the PDP at most, loaded on tap with a poster image; no mascot is invented |
| 12 | **Sound, gated microsites, full WebGL worlds** | D&G Fresh Skin, Lacoste, DG Lip Stylo | ❌ Stuck loaders and consent walls on phones; a ₹299 impulse buy on 4G can't wait. Borrow the idea (a shade game), not the build |

**Verdict.** Recode should feel like **a colour you can scroll through**. The futuristic moves to own:
1. **Shade takeover (colour/swatch interaction):** tapping or scrolling to a shade re-colours the hero, the wordmark and the add-to-bag button, and the shade name appears as kinetic type. This is the brand's 322-product swatch library made into an interface.
2. **Weekday scroll chapters (scroll-driven transformation):** a pinned Velvet Vibes crayon draws a swatch stroke that steps through **Sunday → Saturday**, each day with its own colour band and name. Foundations get a second chapter set: Indian places.
3. **Kinetic shade-name type:** Gen-Z names ("Red Flag Energy", "Pink Era Activated", "Pixel Party" with a pixel mask, "Glitter Glitch" with a glitch mask) set at poster scale, with inline swatch glyphs in the headlines.
4. **App-like transitions + shoppable editorial:** swatch-morph from collection to PDP, a vertical-video rail, and an app-style bottom bar.

Both halves are needed. The futuristic layer (1–4) has to sit on the clarity layer from the UX table: swatch dots + shade counts, real star counts, a shade finder and a clean bag flow. Leave out WebGL worlds, sound, gated intros and anything that delays first input on Indian 4G. Learn these patterns; copy no site.

---

**Sources (award pages, all fetched 2026-11-15):** awwwards.com/sites/ + truekind-skincare, nymphai-cosmetics, switch-nails, r-e-m-beauty-by-ariana-grande, starface, rahasya-fragrances, omr-beauty, theobroma, ring-pop-r-candy, lacoste-polo-factory, dolce-gabbanabeauty-fresh-skin, dg-beauty-my-lip-stylo, deep-beauty, gucci-beauty-wishes, d-g-beauty-dolce. Phone screenshots and probe JSON were captured in a session scratchpad and not kept in the repo.
