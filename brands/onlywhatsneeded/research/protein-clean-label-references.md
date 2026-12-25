# Futuristic Clean-Label Nutrition Web References: Only What's Needed pitch

Researched 2026-10-27. 11 futuristic references (9 with a verified Awwwards award and a live site, 1 award holder whose awarded build has since been replaced, 1 Awwwards nominee shown as a feature), plus a separate UX benchmark of 6 category leaders.

Brand: Only What's Needed (Food Pharmer), India. Protein powders ₹1,799–₹3,899 (whey concentrate, isolate, plant, yeast). Owns "Food meets democracy", public votes, front-of-pack labels, "Every batch tested. Every result public" (7 tests), monospace lab-report voice.

**How each claim was checked**
- **Award / feature claims** come from each brand's Awwwards page, fetched with curl on 2026-10-27 (title, award type, date, tags, "highlighted elements", studio where the page names one). Awwwards names elements but rarely describes them, so the on-screen behaviour of a move is **unverified unless it is marked as seen in the fetched live content or HTML**.
- **Live check** = HTTP status from curl on 2026-10-27, plus a WebFetch of the page content. Stack signals (GSAP, Lenis, Webflow, Nuxt, Shopify) are from grepping the fetched HTML.
- **Prices** come from the store's Shopify `/products.json` (first variant, ₹0 items dropped) where it is open, otherwise from the fetched page. Currency conversions are approximate and unverified.
- Brand price band for comparison: ₹1,799–₹3,899 is roughly $21–$46 or €20–€43 (approximate).

---

## At a glance

| # | Brand | Country | Tier / category | Award (verified) | Signature futuristic move | Home | Coll. | PDP | Live 2026-10-27 |
|---|---|---|---|---|---|:-:|:-:|:-:|:-:|
| 1 | Superpower | US | Health membership, $199/yr | **SOTD** 13 Aug 2024 | Giant stat callouts + "landing wormhole" + app screens | ● | | ● | 200 ✔ |
| 2 | Function Health | US | Lab-test membership, $365/yr | **HM** 9 Jul 2024 | Test-category cards with counts + marquee of what's detected | ● | ● | ● | 200 ✔ |
| 3 | Bevel Health | US | Health app (adjacent) | **HM** 11 May 2026 | Data-viz as hero: scores, trend lines, marker cards | ● | | ● | 200 ✔ |
| 4 | Seed | US | Probiotics, $34.99–$49.99/mo | **SOTD** 16 Oct 2021 (tag: Data Visualization) | Science explained as a product mechanism (ViaCap) | ● | | ● | 403 curl / content ✔ via WebFetch |
| 5 | More Nutrition: Iced Matcha | DE | **Protein F&B, median €25.90** ★ price peer | **SOTD** 3 Nov 2025 | Hero macro stats + text moving on scroll + scroll sequences | ● | | ● | 200 ✔ |
| 6 | David Protein | US | **Protein bars/shakes, $39–$156 (median $39)** ★ price peer | **HM** 4 Feb 2026 (Domaine) | Macro numbers as type + subscription-first bundling on Shopify | ● | ● | ● | 200 ✔ |
| 7 | **Truekind Skincare** | **IN** | D2C skincare, ₹899 | **SOTD** 29 Apr 2025 | "Radical Transparency. Hide Nothing." + page transitions + loader | ● | ● | ● | 200 ✔ |
| 8 | CalorieMate "Nutrition for Engineers" (Otsuka) | JP | Nutrition drink campaign | **HM** 11 Mar 2022 | Breadboard/circuit UI, nixie-tube digit readouts | ● | | ● | 200 ✔ |
| 9 | Fiteg² | LV/EU | Egg-protein powder, bars, collagen | **HM** 21 Feb 2024 (DigiComm) | One-core product system, parallax, transitions, hero interaction | ● | ● | | 200 ✔ (redirects to fiteg2.com) |
| 10 | SPYLT | US | Protein chocolate milk | **SOTD** 14 Mar 2025 (Tubik) | Preloader, product presentation, "Academy" page | ● | | ● | 200, **awarded build replaced by a launch teaser** |
| 11 | MORPHO Water | CR/US | Mineral water | Nominee 12 Oct 2026 (feature, not an award) | Chaptered scroll with "00%" progress + "01 / 07" index + mineral spec block | ● | | ● | 200 ✔ |

Price peers: **More Nutrition** (median €25.90, protein products €17.49–€35.99 seen) and **David Protein** (median $39) sit inside or next to the brand's band. **Truekind** is the Indian D2C award comparator (₹899, same "radical transparency" story, different category).

Award count: 9 awarded and live-verified (1–9), plus SPYLT (award verified, live page changed) and MORPHO (nominee). 5 of the 11 are in Food & Drink on Awwwards (5, 6, 8, 9, 10); 1–4 are adjacent health / lab-data sites, labelled as such.

---

## Reference cards

### 1. Superpower (adjacent: health testing)
- **URL:** https://superpower.com/ · US · health membership, $199/year (page)
- **Award:** Awwwards Site of the Day, 13 Aug 2024. Tags: 3D, Scrolling, Transitions, Microinteractions, Next.js. Site credit links sixeastern.com. Highlighted elements: Landing wormhole, Protocols, Timeline, Baseline, iPad Product, Mobile.
- **Moves worth learning**
  1. **Numbers are the hero.** Three stat callouts under the headline ("Detect 1,000+ conditions", "6M+ biomarkers analyzed"). Verified in fetched content.
  2. **A sample result as proof** ("84 biomarkers analyzed, 73 in the optimal range") and app mockups of "Your protocol is ready". Verified in content.
  3. **"Landing wormhole"** scroll entry (Awwwards element; mechanics unverified). The HTML loads Webflow + GSAP + ScrollTrigger + Lenis (verified).
- **Informs:** Home hero (7 tests, batch count as stat callouts), PDP (a sample batch result card).
- **Source:** https://www.awwwards.com/sites/superpower · live 200, content fetched.
- **Caution:** the fetched page's category counts sum to 86 against a "100+" headline. Our numbers must add up exactly.

### 2. Function Health (adjacent: lab testing)
- **URL:** https://www.functionhealth.com/ · US · $365/year (page)
- **Award:** Awwwards Honorable Mention, 9 Jul 2024, by Aaron McGuire. Tags: Transitions, Header Design, Photographic. Elements: Tracked Overtime, Marquee, People Biomarker Cards.
- **Moves worth learning**
  1. **Test-category cards with a count each** (Hormones, Heart, Aging…) and "See all tests". Verified in content. This maps one-to-one to OWN's 7 tests.
  2. **Marquee of "1000s of diseases"** with pause/play controls (verified). The OWN equivalent is a slow marquee of what each batch is screened for (heavy metals, melamine, aflatoxins, pesticides).
  3. **"Not your average checkup"**: a side-by-side of about 26 tests vs 160+ (verified). The OWN version could set the FSSAI-minimum label against OWN's enlarged label, using only facts the brand states.
- **Informs:** Home (testing section), PDP (results widget), Testing-proof page.
- **Source:** https://www.awwwards.com/sites/function-health · live 200, content fetched. HTML loads ScrollTrigger + Lottie.

### 3. Bevel Health (adjacent: health app)
- **URL:** https://www.bevel.health/ · US · free app
- **Award:** Awwwards Honorable Mention, 11 May 2026, by NOOON. Tags: **Data Visualization**, App Style, Animation, Webflow.
- **Moves:** (1) **Data as the visual**: Strain 65%, Recovery 70%, colour-coded monthly line graph, blood-marker cards (Vitamin D 32, LDL 118). Seen in fetched content (as images and captions). (2) **App screens embedded in the marketing page** (chat, check-in card). (3) **Personas** ("Data Nerd", "Commander"…) that segment the reader. Verified in content.
- **Informs:** PDP (per-batch result cards in an app-like frame), Home (an "OWN Report" app-screen moment).
- **Source:** https://www.awwwards.com/sites/bevel-health · live 200. HTML loads Webflow + GSAP + ScrollTrigger + Lenis.

### 4. Seed (adjacent: supplements)
- **URL:** https://seed.com/ · US · probiotics, $34.99–$49.99/month (page)
- **Award:** Awwwards Site of the Day, 16 Oct 2021, by Landscape. Tags: **Data Visualization**, E-commerce, Food & Drink, Typography.
- **Moves:** (1) **Science told as a product mechanism**: the "ViaCap" two-layer capsule explained step by step (verified). (2) A **quiz-first funnel** next to "Shop Now" (verified). (3) A blurred-overlay menu and designed cart (Awwwards elements; unverified).
- **Informs:** PDP ("how it's tested", told like ViaCap), Home (education block).
- **Source:** https://www.awwwards.com/sites/seed · curl returned 403 (bot block), WebFetch returned full content, so it counts as live. **Caution:** the fetched page shows a chart value "↑0x". A broken data point damages trust, which is OWN's whole story.

### 5. More Nutrition: Iced Matcha Latte ★ price peer (protein F&B)
- **URL:** https://more-nutrition.webflow.io/ · Germany · protein food and drink. Store prices from https://morenutrition.de/products.json: 109 products, €0.15–€129.99, **median €25.90**; protein items €17.49–€35.99.
- **Award:** Awwwards Site of the Day, 3 Nov 2025. Described on Awwwards as a **self-initiated case study** (concept, not the brand's official store). Tags: 3D, Sound, Gestures, GSAP, Webflow. Elements: Intro Animation, **Text Moves on Scroll**, **Wiggle Check Icons**, Momentum Based Hover, **Mobile Intro Animation**, Bouncy Slider.
- **Moves:** (1) **Hero macro callouts** (20g protein, 95% less sugar, 85mg caffeine). Verified. (2) **Comparison table** "More for you. See the difference." vs regular matcha (verified). (3) `sequence-…` named blocks suggest scroll-driven image sequences (inferred from element names; unverified).
- **Informs:** PDP (macro callouts, flavour selector), Home (mobile intro animation).
- **Source:** https://www.awwwards.com/sites/more-nutrition · live 200; HTML loads Webflow + GSAP + ScrollTrigger + Lottie.

### 6. David Protein ★ price peer (protein)
- **URL:** https://davidprotein.com/ · US · Shopify. `/products.json`: 30 products, **$39–$156, median $39**.
- **Award:** Awwwards Honorable Mention, 4 Feb 2026, by Domaine. Tags: E-commerce, Food & Drink, Typography, GSAP, Shopify, Tailwind. Elements: **Education Through Interaction**, **Minimal & Performant**, **Mobile-Optimized**, Engaging Product Cards, Intuitive Bundling.
- **Moves:** (1) **Macros set as headline type** ("28g Protein, 150 Calories, 0g Sugar") and repeated as a spec line on every card. Verified. (2) **Subscription-first bundling**: "Buy 4 cartons, get 1 free", a build-a-bundle flow, and a cart modal that says "You have earned the 5th carton for free". Verified. (3) A link to **third-party test results** from the announcement bar (verified).
- **Informs:** Collection (spec-line cards: protein/scoop, tests passed), Cart (bundle progress), PDP.
- **Source:** https://www.awwwards.com/sites/david-protein · live 200 (Shopify confirmed in HTML).

### 7. Truekind Skincare: India comparator
- **URL:** https://truekindskincare.com/ · India (₹ prices, +91 number) · D2C skincare, all 7 products ₹899 (page)
- **Award:** Awwwards Site of the Day, 29 Apr 2025, by Abhishek Jha and Reksa Andhika. Tags: Parallax, Typography, Minimal, Photography. Elements: Product Page, About Us and micro-interactions, **Page Transition**, **Loader**, Mobile.
- **Moves:** (1) A transparency manifesto as a section: **"Radical Transparency. Hide Nothing."** with "100% Transparent Formulas / Only Verified Ingredients". Verified. (2) **Page transitions and a loader** on a Nuxt + Lenis build (HTML verified; motion unverified). (3) It proves an Indian D2C brand at a mass price can win SOTD.
- **Informs:** Home (manifesto / OWN Rules), sitewide transitions.
- **Source:** https://www.awwwards.com/sites/truekind-skincare · live 200. **Lesson:** the fetched page asserts transparency without showing formulas, and its "1800 vs 1500 excluded ingredients" counts disagree. OWN can beat this by *showing* the report.

### 8. CalorieMate "Nutrition for Engineers!" (Otsuka): nutrition as an instrument
- **URL:** https://www.otsuka.co.jp/cmt/to_technology/bb/ · Japan · CalorieMate Liquid campaign
- **Award:** Awwwards Honorable Mention, 11 Mar 2022. Tags: Food & Drink, Canvas API, GSAP, Sound, Interaction Design. Awwwards describes a "Breadboard UI mode" where you connect circuits.
- **Moves:** (1) **The product UI is an instrument**: a breadboard/circuit metaphor (title "Bread board Mode", verified). (2) **Nixie-tube digit readouts** (sprites 0–9 plus an off state, seen in the fetched content). This is the clearest precedent for **kinetic numeric type** on OWN test values and vote counts. (3) Sound toggle (verified; we leave sound out).
- **Informs:** PDP (test-value readouts that "count up"), Home (vote counter).
- **Source:** https://www.awwwards.com/sites/nutrition-for-engineers · live 200.

### 9. Fiteg² (protein)
- **URL:** https://fiteg2.com/ (fiteg2.lv/en redirects) · Latvia · egg-protein powder, bars, collagen on Shopify (`/products.json` closed; the page shows no prices)
- **Award:** Awwwards Honorable Mention, 21 Feb 2024, by DigiComm. Tags: Parallax, Transitions, Microinteractions, **Unusual Navigation**. Elements: Hero interaction, Menu, Products.
- **Moves:** (1) **"One core, three science-backed solutions"**: one ingredient, three product lines, each with its own feature chapter (verified). This maps to OWN's one promise across whey, isolate, plant and yeast. (2) Hero interaction + unusual menu (Awwwards; unverified). (3) **Weakness to avoid:** no nutrition table and no protein grams on the page.
- **Informs:** Home (product-line chapters), Collection.
- **Source:** https://www.awwwards.com/sites/fiteg2-protein-smoothies · live 200.

### 10. SPYLT (protein drink): award verified, build changed
- **URL:** https://www.spylt.com/ · US · protein chocolate milk, Shopify (`/products.json` returns 401)
- **Award:** Awwwards Site of the Day, 14 Mar 2025, by Tubik. Elements: Preloader Animation, Product Presentation, **SPYLT Academy page**, 404 Page, Menu.
- **Live now:** a launch teaser ("We shouldn't tell you this", a countdown, a "CHILL. CRACK. CHUG." band, retailer list). The awarded pages could not be seen, so its moves are **unverified**.
- **Takeaways:** an "Academy" education page inside the store (it inspires a "Myth or fact" lab), and a countdown teaser for launches (the yeast protein launch, or the next public vote).
- **Source:** https://www.awwwards.com/sites/spylt-milk · live 200.

### 11. MORPHO Water: Awwwards nominee (feature, not award)
- **URL:** https://morphowater.com/ · Costa Rica / US · mineral water (Next.js; no prices, Still shop link, Sparkling waitlist)
- **Feature:** Awwwards Nominee, 12 Oct 2026. Tags: 3D, Scrolling, Storytelling, Shopify.
- **Moves:** (1) **Chaptered scroll with a "00%" progress counter and a "01 / 07" index** (verified in content). Seven chapters, and OWN has exactly 7 tests. (2) An **"Inside MORPHO" spec block**: calcium 92.8 mg, magnesium 5.28 mg and more, per 355 mL. Verified. That is a lab-sheet moment inside a lifestyle story. (3) "Skip the introduction" link (verified), the right escape hatch for phones.
- **Informs:** Home (the 7-test chapter scroll), PDP (spec block).
- **Source:** https://www.awwwards.com/sites/morpho-water · live 200.

### Considered and excluded
| Site | Why excluded |
|---|---|
| Oatly Infinite Canvas (Awwwards HM, Nov 2021) | Live oatly.com no longer shows the canvas; only menus and banners fetched |
| Sol Health / joinsol.com (Awwwards HM, Nov 2024; ticker, typing, graph) | Live page returns a 114-byte shell; content not verifiable |
| Proteinbolaget (Awwwards Nominee, Sep 2026) | Nominee only, a standard Shopify Plus retailer; moved to the UX table |
| Optimum Nutrition (Nominee 2016), Vital Proteins (Nominee 2019) | Old nominees, no award, not forward-looking |
| Monospace (Awwwards HM, Feb 2025) | An agency site; off-category, and the name is the only link to mono type |
| Qissa (Nominee, Sep 2026) | Indian-cuisine restaurant in the UK, not D2C, nominee only |
| No Jiggery (Nominee, Oct 2026) | Nominee only; a WordPress template system |
| "Voting" sites (The Future Is Voting, Voting For What?) | Civic sites from 2015–2019, not live-relevant; no award-level live vote UI was found in food. The vote UI must be designed from OWN's own numbers |

---

## UX benchmark: category leaders (conversion, not look)

| Brand | Country | Price (source) | Live | What it teaches |
|---|---|---|:-:|---|
| The Whole Truth | IN | Powder prices not on home | 200 | Lab test reports published (Notion "nothingtohide"), a "Why Prices Change" page, ChemX ingredient decoder, UPI/COD payment row. Verified |
| MuscleBlaze | IN | Biozyme Whey 2 kg ₹6,899; Raw Whey 2 kg ₹5,699 (page) | 200 | "Authenticate your product" code form on home, Labdoor + "Protein Lab Certificate" links, Shop by Goal / Level. Verified |
| Wellbeing Nutrition | IN | `/products.json`: median ₹875.5; Yeast Protein Isolate ₹1,709–₹1,804 | 200 | Direct peer on **yeast protein** pricing; Shopify catalogue structure |
| Transparent Labs | US | `/products.json`: $10–$134.99, median $49.99; whey isolate $64.99 | 200 | Trust bullets ("label transparency, 3rd-party testing"), "View All Tests" page, protein calculator, routine quiz, free-shipping progress bar. Verified |
| Huel | UK | n/a | 200 | Next.js D2C at scale (stack seen in HTML only) |
| Proteinbolaget | SE | `/products.json`: 242 products, median SEK 249 | 200 | Retailer-scale Shopify Plus filtering (Awwwards nominee, Sep 2026) |

Conversion lessons to carry: test reports one tap from the PDP (The Whole Truth, Transparent Labs), batch/authenticity lookup (MuscleBlaze), bundle progress in the cart (David, Transparent Labs), UPI/COD trust row (The Whole Truth).

---

## Synthesis: recurring futuristic patterns

| # | Pattern | Seen in | OWN fit on mobile |
|---|---|---|---|
| 1 | **Chaptered scroll with a progress index** ("00%", "01 / 07") | MORPHO, Fiteg² chapters, Superpower timeline | ✅ **Core.** 7 tests = 7 chapters of a "Batch Report"; thumb-scroll native, with a skip link |
| 2 | **Data as the hero**: oversized stat callouts | Superpower, Function, David, More Nutrition | ✅ "7 tests · every batch · results public" plus 24g protein per scoop, set huge in mono |
| 3 | **Kinetic numeric readouts** (nixie / count-up / split-flap digits) | Otsuka CalorieMate, Superpower stats | ✅ Monospace digits rolling to "255,036 voted" and to test values; CSS/JS only, no weight |
| 4 | **Result cards with counts per category** | Function, Superpower, Bevel marker cards | ✅ One card per test (heavy metals, melamine…) with PASS state and a link to the report; stacks on phones |
| 5 | **App-like UI inside the marketing page** | Bevel, Superpower protocol, Seed quiz | ✅ A "Check your batch" screen (enter the batch no. → report). App feel for an Instagram audience |
| 6 | **Scroll-driven transformation** | Superpower "wormhole" (unverified), More Nutrition sequences (inferred) | ✅ Signature: the pastel pouch's printed label lifts off and **unfolds into the full lab report** as you scroll (image sequence / transforms, not WebGL) |
| 7 | **Spec-sheet block inside a lifestyle story** | MORPHO "Inside MORPHO", David spec lines | ✅ Card spec line on the Collection ("24g protein · 7/7 tests") |
| 8 | **Marquee of what's screened for** | Function disease marquee | ✅ Cheap; must include pause (Function does) for accessibility |
| 9 | **Transparency manifesto** | Truekind "Hide Nothing" | ✅ OWN Rules as a manifesto, but *shown with data*, unlike Truekind |
| 10 | **App-like page transitions + loader** | Truekind, SPYLT, Superpower | ✅ Under 400 ms; the loader is a "running test" progress bar, skipped on repeat visits |
| 11 | **Comparison vs the standard** | Function (26 vs 160+), More Nutrition table | ⚠️ Only against the brand's own stated facts (FSSAI minimum label size, tests run); never invent rival claims |
| 12 | **Subscription-first bundling** | David Protein | ⚠️ Only if the Mosaic platform supports it; the cart-progress pattern works anyway |
| 13 | **Momentum hover / blob cursor** | More Nutrition | ⚠️ No hover on phones; translate it to tap and scroll micro-motion (wiggle check icons on PASS) |
| 14 | **Stark palette** | SPYLT brights, Squadeasy flat neon state (recent.design catalog), Superpower | ✅ Lab white + ink black + mono type, with the 4 pouch pastels as product codes (blue = whey, lavender = plant…) |
| 15 | **3D can / WebGL scenes** | More Nutrition 3D, MORPHO tag, Superpower | ❌ Heavy on Indian 4G and mid-range Androids; use a pre-rendered pouch image sequence instead |
| 16 | **Sound layer** | Otsuka, More Nutrition | ❌ Instagram users browse muted; adds nothing to trust |
| 17 | **Live vote UI** | No award-level food site found | ⚠️ A gap OWN can own: a vote-result module from the brand's own numbers ("84% voted for the name"), with dates; live voting needs client data |

**Verdict.** OWN's futuristic edge is **the lab report as an interface**. No awarded site in this set *shows* its proof: Truekind asserts it, Seed explains it, Superpower and Function count it. OWN can be the first to make the report itself the experience. The brand should own:

1. **Chaptered world:** a 7-chapter "Batch Report" scroll (MORPHO's index + Function's cards), one chapter per test.
2. **Scroll-driven transformation:** the pouch label unfolds into the full report (the hero moment, per the engine rule: a transformation, not a fade).
3. **Kinetic monospace type:** nixie/split-flap digits for vote counts, protein grams and test values (Otsuka).
4. **App-like transitions:** a "Check your batch" lookup screen and sub-400 ms page transitions (Bevel, Truekind).
5. **Stark palette:** lab white and ink, with pouch pastels as product codes.
6. **Shoppable editorial:** founder journal and "Myth or fact" entries that end in a product card (SPYLT Academy idea).

Pair it with clarity from the UX table: reports one tap from the PDP, spec lines on every card, a UPI/COD trust row, bundle progress. Leave out WebGL, sound and hover-only effects. Every number on screen must be the brand's own and must add up (Superpower's 86 vs "100+" and Seed's "↑0x" are the cautionary tales).
