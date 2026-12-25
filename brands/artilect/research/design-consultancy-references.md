# Design Consultancy Web References: Artilect Designs homepage

Researched 2026-10-31. 26 references: 13 category leaders (Table A, UX benchmark) and 13 award or feature sites (Table B, futuristic bar). Patterns only; nothing here is to be copied.

**Job of this homepage:** a first-time visitor understands three services (Interior Design, design-led Project Management, Sustainability) and reaches the right service page or an enquiry.

**How each claim was checked**

| Label | Meaning |
|---|---|
| **M** measured | Read in a real Chrome session at 1440×900 and 390×844 on 2026-10-31 (`research/captures/_probe/probe.json`): headings, nav, links, computed fonts, sticky counts, runtime libraries |
| **F** filmstrip | Seen in scroll frames from `engine/tools/ref-capture.js` (`research/captures/<site>/sheet-*.jpg`) or probe screenshots (`_probe/<site>-*.jpg`) |
| **S** static | Read from the served HTML only (curl) |
| **A** award page | Taken from the site's Awwwards or CSSDA page. Studio self-descriptions there are claims, not observations |
| **U** unverified | Not observed. Do not build on it without a check |

**Limits of the evidence**
- Live checks ran from a local machine. Every site below was fetched directly; no search snippets are used as evidence.
- Stack signatures in served JS were treated as hints. GSAP figures below come from `window.gsap` at runtime. Where GSAP is not exposed (LPAS, Nabil Issa, TARQ, Sobha), pin and scrub counts are unknown, not zero.
- The probe stops after 22 scroll steps. Santal (25 % of the page), Nabil Issa (32 %), ERA (44 %), Stanzza (60 %) and Belgrade Arbor (66 %) were not fully scrolled by the probe, though headings still read from the DOM. Stanzza and Nabil Issa have fuller ref-capture filmstrips.
- ref-capture stops at 40 frames, so some late sections were not reached.
- Weight figures are the sum of `content-length` on responses. Treat them as a rough hint, since video range requests distort them.
- No page navigation was tested, so page-transition behaviour is **U** everywhere unless stated.
- FWA could not be used: `thefwa.com` returned 200 but its FWA of the Day listing returned 500, so no FWA award is claimed. Godly now redirects to recent.design, so its feature is taken from there.
- Refero is not crawled (its robots.txt disallows Anthropic agents, per the engine catalogue), Mobbin is gated past its teasers, and the engine's `v0` folder is empty. None of the three contributed.
- Not a store brand, so `/products.json` prices do not apply. Design fees for all firms are **U**. No Indian site is required: the brand is Dubai-based, so Dubai sites stand in (Roar, LW, Sobha).

---

## Artilect today, from `source/` and `audit/before/`

| Item | State |
|---|---|
| Header | Logo, Start a Project, hamburger. No service is named (`navigation.json`, `home-desktop-sheet.jpg`) |
| Hero copy | Names Interior Design context only. PM and Sustainability do not appear |
| Services | Second block, "Three capabilities, one studio": three equal text cards. Clear, but no signature moment |
| Mismatch to resolve | Page title and body still say "AI" / "AI-native" while the owner brief names Sustainability as the third service (`content/home.md`) |
| Own language worth keeping | "Design intent, delivered on site", "Built in from the first decision" (`content/home.md`), "The Green Thread" (`content/sustainability.md`) |

---

## Table A: category leaders (UX benchmark, not the look)

All checked 2026-10-31. These teach navigation and trust. Copying their look fails the rubric ("category-leader clone").

### A1. Service discovery

"Clicks" = steps from the homepage to a named service page, counted from the measured nav and menu structure. Links were not clicked through one by one, except where a page status is cited. U marks a count that could not be read on that size.

| # | Firm · region | Live | Service word in visible desktop nav | Named on home body | Clicks desktop / phone | Sustainability on home | Enquiry path | Basis |
|---|---|:-:|---|---|:-:|---|---|:-:|
| 1 | Gensler · US/global | 200 | Yes: "Expertise" | No | 2 / 3 | 2 mentions; one trending topic. "Climate Action & Sustainability" sits among 40-odd Expertise items | "Contact Us" in nav, stays visible on scroll | M F |
| 2 | Perkins&Will · US/global | 200 | No, all under "Menu" | No | 3 / 3 | Brand line "in harmony with nature". Page under Menu > Purpose | Contact in nav panel and footer | M F |
| 3 | HOK · US/global | 200 | No: Projects, Ideas, People, About | No | 3 / 3 (U on phone) | Discipline "Sustainable Design" is a project filter | Discipline page has a "Talk to HOK" panel with a named contact | M S |
| 4 | AECOM · global | 200 | "Our Work" dropdown | No visible block | 2 / 3 (U on phone) | Hero carousel leads with the 2026 Sustainability Report | Contact in nav | M F |
| 5 | Woods Bagot · AU/global | 200 | No, toggle menu | One line: "View Projects / Explore Sectors" at 65 % | 1 sector / 3 sustainability | "Sustainability" under Global Studio, late on the page | Contact in menu and footer | M F |
| 6 | HBA · US/global | 200 browser, 403 curl | Yes: "Expertise" | No | 2 / 3 | **0 mentions** | Contact at the end of the page | M F |
| 7 | Foster + Partners · UK/global | 200 | No, hidden menu | **Yes**: Expertise chapter with six tiles | **1 / 1** | **Own chapter** at about 85 %: "Climate and Sustainable Design", with quote | Contact in menu | M F |
| 8 | Yabu Pushelberg · CA/US | 200 | No (Approach, Portfolio, Story) | No | 2 / 2 (U) | 0 mentions | Contact in header | M F |
| 9 | Studio MK27 · BR | 200 | Project types, 14 labels | Type labels on image bands | 1 / 2 | 0 mentions | Contact in nav | M F |
| 10 | Norm Architects · DK | 200 browser, 454 curl | **Yes: Architecture, Design, Creative** | Project-led | 1 / 2 | 0 mentions | Contact in menu and footer | M F |
| 11 | BDP · UK/global | 200 | No, "Open menu" | **Yes, as three giant words**: Think. Design. Practice. | 2 / 2 | 0 "sustainab" mentions; ESG in the menu | "Contact" stays in header; closing band "Talk to us about a project" | M F |
| 12 | Roar · **Dubai** | 200 | No: Work, Awards, Media, R&D | **Sector labels with arrows** in hero: Food & Beverage, Commercial, Retail | 1 (link not clicked) / U | 3 mentions | Contact in nav | M F |
| 13 | LW Design · **Dubai** | 200 curl, 502 browser | Interior Design, Architecture in nav | **Yes**: Interior Design / Architecture / The Company, each "Know More" | 1 / U | 0 in HTML | Connect form on page | S only |

**Read-out across 13 leaders (M, S)**

| Finding | Count |
|---|:-:|
| Name their services or disciplines in the homepage body | 4 (Foster, BDP, LW, Roar by sector) |
| Show a service or discipline word in the visible desktop nav | 5 (Gensler, HBA, Norm, MK27, LW) |
| Hide everything behind a menu button | 4 (Perkins&Will, Woods Bagot, Foster, BDP) |
| Zero visible "sustainab" text on home | 6 (HBA, Yabu, MK27, Norm, BDP, LW) |
| Give sustainability its own homepage chapter | 1 (Foster) |

### A2. Homepage storytelling and craft

| Firm | Structure | Projects | Process / expertise | Look and motion |
|---|---|---|---|---|
| Gensler | News-led; rotating research stories as H1, then spotlight, projects, dialogue | Editorial story tiles | Through research articles | White, Kievit, large imagery; GSAP 3.15; 7.4 screens |
| Perkins&Will | Purpose line, then mixed project and insight blocks | Offset image and text pairs | Insights and research links | Black and green, big white space; statement type over image; 9.2 screens |
| HOK | Four words over video, then news, stories, careers | Carousels | Ideas section | Serif, quiet; 5.3 screens |
| AECOM | Report carousel, statement, news, careers | Story tiles | Fellows and report features | Teal, corporate; 3.6 screens; shortest here |
| Woods Bagot | Vimeo-loop project chapters, then "Thinking for Worlds Ahead", news, studio | Full-width loops with one-line captions | Thinking block | Styrene, black and white; 13 iframes; about 198 MB of video in capture (hint) |
| HBA | "Design that gives form to emotion", Who we are, four project chapters, perspectives, leadership | **Pinned full-bleed chapters** | Overview text, global leadership portraits | **Most cinematic leader**: 21.6 screens, GSAP 3.12.7, 24 triggers, 10 pinned, 5 scrubbed, Lenis; dark teal and cream |
| Foster | News slider, Studio, Architecture, Expertise, Climate | Large image tiles | Expertise tiles plus founder quote | Dark grey, Open Sans; 5.1 screens; plain but very legible |
| Yabu Pushelberg | Single-screen drag canvas (100 vh, no scroll) | Tiles scattered on the canvas | Hidden | Mono plus serif; GSAP 3.15, Lenis, Webflow; memorable but says nothing |
| Studio MK27 | Stacked monochrome image bands | Bands labelled by type | None | Black and white, Roboto; 3.3 screens; strong on phone |
| Norm | Hero project, latest work, hospitality groups | Paired photos with long captions | None | Cream, Euclid plus Caslon; photography does the work |
| BDP | Giant name, film band, Think, Design, Practice, big "Say Hola" close | Rail under Design | Think section | **Red and white, kinetic scale**; PP Neue Montreal plus Erode; H1 77 px, max 111 px; 6.5 screens |
| Roar | Scroll-told illustrated landscape with words arriving | Featured projects at 87 % | Team, R&D | Dubai peer; navy, custom illustration; 24.3 screens; no video |
| LW | Three entry blocks, 25-year note, company text | Not seen | Long text | Layout unseen (bot filter) |

**What the leaders teach**
1. **Depth is normal, and it costs them little because they are already known.** Median about 2 clicks on desktop, 3 on phone. A first-time visitor to Artilect has no such recognition, so this is a habit to avoid, not a norm to match.
2. **Leaders organise by sector more than by service.** Artilect's three-service split is simpler than anything they run, and that is the advantage. A 40-item Expertise list cannot be made obvious; three items can.
3. **Foster and BDP are the useful models:** Foster for naming expertise on the page and giving climate its own chapter, BDP for making a three-part structure the visual system. BDP's three words match its three menu groups, so the page teaches the nav.
4. **HOK treats disciplines as filtered work** (`/projects/discipline/interiors/`), which proves a service with projects rather than prose.
5. **Sustainability is rarely a service on these homepages.** It appears as a brand value or a report. Artilect selling it as a third service is unusual in this set, so it needs more explanation, not less.
6. **Vocabulary risk:** AECOM lists Construction Management and Program Management as separate services. Artilect's PM is client-side design oversight, so the word needs qualifying. See Stanzza's "Delivery" below.

---

## Table B: award and feature sites (the futuristic bar)

All live-checked 2026-10-31. "Adjacent" = real estate or architecture tribute, not a studio.

### B1. At a glance

| # | Site | Country | Tier | Award (date, 2026 unless noted) | Signature move | Live |
|---|---|---|---|---|---|:-:|
| 1 | **LPAS** | US | Mid-size studio, peer on scope | Awwwards SOTD + Developer, Oct 10 · A | Five market panels stack up by scroll | 200 |
| 2 | **Stanzza** | ES | Boutique, peer on tier | Awwwards HM, Sep 14 · A | Three-discipline card deck | 200 |
| 3 | **Sobha Privy Collection** | **Dubai** | Luxury real estate, adjacent | Awwwards SOTD + Developer, Sep 23 · A | Chapters, "The three worlds" | 200 |
| 4 | **Nabil Issa** | US/IT/**UAE** offices | Luxury studio | Awwwards HM, Aug 14 · A | Roman-numeral chapters, material type | 200 |
| 5 | ERA Residence | ES | Real estate, adjacent | Awwwards SOTD Aug 31, Site of the Month Aug; Developer · A | Oversized type with script overlay | 200 |
| 6 | Belgrade Arbor | RS | Real estate, adjacent | Awwwards SOTD + Developer, Oct 17 · A | Sketch-relief opening, 3D, pill nav | 200 |
| 7 | TARQ | CO/ES (from project captions, U) | Boutique | Awwwards HM, Sep 29 · A | Headings split apart; services as process | 200 |
| 8 | Santal | CH | Boutique | Awwwards HM, Oct 8 · A | Giant name, rotating word field | 200 |
| 9 | ecoLINEAR | UK | Boutique | Awwwards HM, Aug 18 · A | Linework that plots itself | 200 |
| 10 | Saisei | JP | Concept studio (see card) | Awwwards SOTD, Nov 10 **2024** · A | Sustainability as a top-level nav item | 200 |
| 11 | M3 Planungsgruppe | DE | Regional practice | Awwwards HM, Sep 14 · A | Three-principle statement | 200 |
| 12 | Eladio Dieste | UY | Architect tribute, adjacent | CSSDA WOTD, Oct 29 (year inferred from 2026 image paths and footer) · A | Three-word nav, year timeline | 200 |
| 13 | CLOU architects | CN | Large studio | recent.design feature (ex-Godly) · A | Numbered "Our …" chapters | 200 |

**Peers on tier:** Stanzza and TARQ (boutique, design through delivery), LPAS (architecture plus interiors, market-led). **Peers on place:** Sobha, Nabil Issa.

### B2. Reference cards

#### 1. LPAS: https://lpas.com/ (best discovery pattern here)
- **Moves:** (1) After the hero, five panels (Housing, Interiors, Higher Education, Civic, Commercial) slide up one by one. Each has a colour field, photo, one-line purpose, index "n / 5", and links into that market. (2) Work filter shows counts: Housing 32, Interiors 17, Higher Education 13, Civic 6, Commercial 14. (3) The footer repeats the five as large links.
- **Measured:** Hero block 5,220 px at 1440, so about 864 px of scroll per panel (0.96 screens). Phone: sticky stage 844 px in a 2,419 px parent, so about 315 px per panel (0.37 screens). Same feel, faster on phone. Lenis at runtime. No canvas. F, M
- **Phone:** the same idea works natively. Panels stack vertically. F
- **Warning:** about 65 MB of video in capture (hint). Keep the structure, not the weight.
- **Informs:** service spine, work filter, footer.

#### 2. Stanzza: https://stanzza.design/ (closest match to Artilect's offer)
- **Moves:** (1) A hero line names the offer: Architecture, Design, Delivery (seen on phone). (2) A navy chapter runs "Architectural thinking. Design sensibility. Premium delivery.", then numbered cards rise and spread. (3) Delivery is worded the way Artilect should word PM: "Coordination, timing, detailing through handover. Where the design stays intact." (4) "Controlled delivery. Calm by design." sells process through one lead, visible costs and quality on site. (5) "Request a call" stays fixed on desktop.
- **Measured:** GSAP 3.15.0, 26 scrubbed triggers (scrub 0.8), 0 pins, sticky instead; phone 28 triggers. Chapter 6,300 px tall (7 screens). Video 852 KB. Stack: Lenis, Webflow. M F
- **Phone:** same sticky structure (844 px in 2,954 px). Architecture card seen rising. Design and Delivery cards were past the 40-frame cap, so U. F
- **Informs:** three-service chapter, PM wording, process.

#### 3. Sobha Privy Collection: https://sobha-privy-collection.com/ (Dubai bar)
- **Moves:** (1) Menu is a list of chapters: About, Collection, Tenets, Selection, Locations, The Idea. (2) "The three worlds" announces Mansions, Villas, Penthouses as a chapter (text in DOM; Awwwards lists "Product selector"). (3) Stark black and white with a glossy ribbon form, roman plus script type. (4) White collection section with image cluster that spreads from centre.
- **Measured:** page runs in an inner scroller (26,823 px on phone), so `docH` reads 1 screen. 11 sticky layers on phone. 12 videos, about 44 MB of video in capture (hint). F M
- **Phone:** hero and "The three worlds" heading seen on phone. **Selector behaviour after the heading is U** on both phone and desktop (past frame cap).
- **Warning:** the H1 was not reachable until **9.6 s** on an unthrottled connection, and a preloader is the first thing seen. Avoid this.
- **Informs:** chapter language, stark palette, "three worlds" framing.

#### 4. Nabil Issa: https://nabilissa.com/
- **Moves:** (1) Fixed chapter rail with Roman numerals, and "Get in touch" stays fixed on phone and desktop. (2) Sticky type chapters: "Stone, Light & Silence", "Bold when needed", "Quiet when called". (3) Very large city type (Miami, Milan, Dubai) as a place statement.
- **Measured:** sticky chapters 900 px in 2,700 px (3 screens) on desktop, 844 px in 1,688 px (2 screens) on phone. A shortening worth copying. No video; 6.4 MB images, 1.2 MB fonts. Max type 500 px desktop, 250 px phone. M F
- **Warning:** long near-black stretches on phone read as empty between type beats. F
- **Informs:** chapter rail, fixed enquiry, GCC/Europe/USA place line.

#### 5. ERA Residence: https://www.era-residence.com/
- **Moves:** oversized condensed title with script overlay; opening colour field; fixed primary action "Select an apartment".
- **Measured:** GSAP 3.15.0, 168 triggers, 28 scrubbed, 0 pins. H1 173 px, max 349 px; phone 90 px. 38 MB hint on phone. M
- **Informs:** type scale, single fixed action.

#### 6. Belgrade Arbor: https://belgradearbor.rs/en
- **Moves:** paper-relief sketch of the building as opening; photos in organic masks; pill nav with Menu and Inquire on both sizes; Residences, Business, Retail as three offers.
- **Measured:** Lenis, Next.js, 2 canvases, 7 videos. Desktop 47 MB hint, phone 10.5 MB, so it sheds weight on phone. M F
- **Informs:** drawing as opening image, pill nav.

#### 7. TARQ: https://www.tarqstudio.com/
- **Moves:** (1) Headings split across the page width ("The … Studio"). (2) The four services are shown as process steps 01 to 04, each with a photo. (3) Hero with a "next project" control. (4) Services page in the top nav.
- **Measured:** clip-path reveals (polygon and inset values at runtime), no video, 1.8 MB images. Phone uses a sticky hero and a sticky process section (690 px in 1,700 px). M F
- **Informs:** kinetic headings, low-weight proof that image-only pages can feel current.

#### 8. Santal: https://santalarch.com/
- **Moves:** giant name (234 px; 118 px on phone); dark word field that rotates; plain anchor nav including Services and Process; "We do" block.
- **Measured:** 46 screens, 23 sticky, 4 canvases, Lenis, Nuxt. M. Only 25 % probed, so later claims are U. Scroll length is the warning.
- **Informs:** word-as-image idea; a limit to avoid.

#### 9. ecoLINEAR: https://ecolinearstudio.com/
- **Moves:** logo and linework draw themselves (A); drafting details such as "FIG. 03 / 10" and an X/Y readout; numbered service steps beginning "Feasibility & Consultation"; "Start a project" in the phone menu.
- **Measured:** Lenis, Next.js, 11.9 screens, 50 images, no video. Line-driven, so cheap. M F
- **Informs:** drawing-to-site moment for PM.

#### 10. Saisei: https://saisei-sbj.webflow.io/
- **Moves:** Sustainability sits beside Project and Service in the nav; a home section links to it ("Designs that sustain life", about 65 %); the name's meaning ties the idea to the brand.
- **Warning:** runs on a Webflow staging domain with a placeholder-style phone number, so it reads as a concept, not a working firm. Use for pattern only. Award is from 2024.
- **Informs:** sustainability placement.

#### 11. M3 Planungsgruppe: https://m3-pg.de/
- **Moves:** the first statement is three words, with sustainability first: "Nachhaltigkeit. Ästhetik. Wirtschaftlichkeit."; "Leistungen" (services) is the first nav item; projects in an accordion that fits phones.
- **Measured:** 5.3 screens; WordPress; short and clear. M F
- **Informs:** three-part statement, services-first nav.

#### 12. Eladio Dieste: https://www.eladiodieste.com/
- **Moves:** a three-word menu (Obra, Vida, Carrera) set large on phone; name split across a full-bleed photo; vertical year timeline.
- **Measured:** Lenis, Next.js, 1 canvas; max type 288 px, phone 140 px. M F
- **Informs:** large three-word phone menu.

#### 13. CLOU architects: https://www.clouarchitects.com/
- **Moves:** numbered chapters each with an "Our …" label and a plain claim, such as "(03) Our services: We do Inside-Outside design." The services list gives each item one line (S). "Filter Projects (121)" (M).
- **Claim not seen:** recent.design describes an orbital ring of thumbnails by sector. U; the probe did not capture it.
- **Informs:** plain-claim chapter headings.

### Considered and excluded

| Site | Why excluded |
|---|---|
| Wilson Associates (`wilsonassociates.net`) | Live check showed a US real-estate agent, not the hospitality design firm |
| Bishop Design (Dubai) | No response on either hostname, status 000 |
| illoca | Awwwards SOTD Sep 4, but an AI software product; the probe stayed on its loader |
| Nine To Five (SOTD Apr 8), Kononenko (SOTD Aug 23), dsgn Interior (HM Sep 7), Storey (HM Aug 20) | Live 200 and strong visually, but homepages add no service-discovery lesson. Kept as visual references in `_probe/` |
| Motionsites Zenith Realty | Template with no award; the catalogue's techniques are used instead (giant wordmark #6, framed inset #9, rAF fade seam #2) |

---

## Pattern fit for Artilect

Discovery value and phone fit are scored 1 to 5. Discovery is a judgement from the evidence above. Cost is build and page weight.

| # | Pattern | Seen at | Discovery value | Phone fit | Cost | Verdict for Artilect |
|---|---|---|:-:|:-:|---|---|
| 1 | **Services named in the first screen**, in a hero line and header | Stanzza, LW, Norm, M3 | 5 | 5 | Near zero | **Must.** Fixes the biggest gap today |
| 2 | **Three service worlds stacked by scroll** (colour field, photo, one line, link) | LPAS, Sobha chapters | 5 | 5 | Low to medium; sticky plus images | **Adopt as the spine.** One world per service; scroll 0.4 to 1 screen each |
| 3 | **Scrubbed card deck** for disciplines | Stanzza | 5 | 4 | Medium; about 26 triggers | **Adopt or merge with #2.** Pick one main mechanism |
| 4 | **Chapter rail / index** always showing where you are | Nabil Issa, Sobha menu, CLOU numbering | 4 | 5 | Low | **Adopt.** Three worlds as a persistent 01 02 03 |
| 5 | **Fixed enquiry action** | Nabil Issa, Stanzza, Belgrade Arbor, ERA | 4 | 5 | Low | **Adopt.** Keep "Start a Project" visible; do not cover the first screen's content |
| 6 | **Three giant words as chapter system, matching the nav** | BDP, Eladio Dieste, M3 | 5 | 4 | Near zero | **Adopt.** Long word warning below |
| 7 | **Kinetic split headings** | TARQ, ERA | 2 | 4 | Low | **Adopt** for chapter titles; words must stay readable at rest |
| 8 | **Drawing becomes built space** | ecoLINEAR, Belgrade Arbor, Stanzza line art | 4 for PM | 4 | Medium; SVG plus real photos | **Adopt as signature candidate.** It shows "design intent, delivered on site" |
| 9 | **Sustainability as a named thread or chapter** | Foster, Saisei, M3 | 5 | 5 | Low | **Adopt.** Use Artilect's own "Green Thread". Avoid report tone |
| 10 | **Work filtered by service, with counts** | LPAS, HOK, CLOU | 4 | 4 | Medium; needs tagged data | **Adopt only with real tags.** PM and Sustainability project lists must come from the client |
| 11 | **Process as proof of a service** | TARQ, Stanzza, Kononenko | 3 | 4 | Low | **Keep Artilect's real durations.** Place under PM, not as a separate generic row |
| 12 | **Pinned full-bleed project chapter** | HBA, dsgn Interior, Woods Bagot | 2 | 4 | Medium to high with video | **One only**, poster first, phone loop kept small |
| 13 | **Panel grows into the service page** (app-like transition) | Pattern from motion-dev View Transitions; sites' behaviour U | 3 | 4 | Medium; ≤ 400 ms | **Adopt if time allows.** Test in Next.js 16 first |
| 14 | **Stark palette with a colour change per world** | LPAS, Stanzza, Sobha, BDP | 3 | 5 | Near zero | **Adopt.** Colours must come from Artilect's brand and photos |
| 15 | Large preloader, intro sequence | Sobha (9.6 s), others | 0 | 1 | High | **Reject.** The first screen must carry the three services at once |
| 16 | WebGL scene, 3D map | Belgrade Arbor and Santal (canvases M); Sobha (A only: no large canvas on its landing page, and the ribbon is video) | 1 | 2 | High | **Reject.** Parity rules also bar heavy WebGL on load |
| 17 | Free-drag canvas or orbital gallery | Yabu Pushelberg, CLOU (U) | 1 | 2 | Medium | **Reject.** Memorable, but hides services |
| 18 | Very long scroll (25 to 45 screens) | Santal, Nabil Issa, ERA, Stanzza | 1 | 2 | Medium | **Reject.** Target under about 15 screens on phone |
| 19 | Scrubbed large video | Not observed at any site; ruled out by the parity doc | 1 | 1 | High | **Reject.** Parity rules: use a short in-view loop with a poster |

**Long word warning.** "Sustainability" has 14 letters, far longer than BDP's "Think." At 390 px it fits only at about 50 to 56 px in a regular-width sans (estimate, test with the real font). Plan the giant-word system around that limit, and test all three real service names before locking type.

**Parity notes** (`library/motion/MOBILE-PARITY.md`): use sticky plus a tall container, not sideways pinned travel. Shorten chapters on phone the way Nabil Issa does (3 to 2 screens) and LPAS does (0.96 to 0.37 screens per panel). Any sideways rail becomes a native swipe with scroll-snap.

---

## Verdict

**Clarity and spectacle must be the same element here.** The futuristic moment should be the thing that explains the three services, not a separate show before them.

| Move to own | How it appears for Artilect | Learned from |
|---|---|---|
| **Chaptered worlds** | Three worlds with their own colour and image: Interior Design, Project Management, Sustainability | LPAS, Sobha, Nabil Issa |
| **Kinetic type** | Giant service words that split, settle and carry the chapter | BDP, TARQ, ERA |
| **Scroll-driven transformation** | Drawing resolves into a built Artilect space, and the PM world makes this its proof | ecoLINEAR, Belgrade Arbor, Stanzza |
| **App-like transitions** | A world grows into its service page, ≤ 400 ms, once tested | motion-dev |
| **Stark palette** | Mostly black and white, with one strong colour per world, taken from the brand | Sobha, LPAS, BDP |
| **Shoppable editorial, translated** | Projects that link to the service behind them, and every world ends in an enquiry | LPAS, HOK |

**Leave out:** preloaders, WebGL, 3D maps, drag canvases, scrubbed video, and leader-style news homepages. Budget target for the art director: well under the award sites' 40 MB-plus hints. Stanzza shows the futuristic feel is reachable with under 1 MB of video.

**Needed before the direction locks**
1. Owner decision on "AI" versus Sustainability in title and copy.
2. Real, client-confirmed project tags for PM and Sustainability work. Do not imply LEED certifications or project counts that the source does not state.
3. Real site photos for the drawing-to-built moment.

---

## Principles: a homepage that makes three services obvious

1. **Name all three in the first screen, in plain words.** No scroll, click or menu needed.
2. **Make the nav teach the page.** Same three names, same order, in header, phone menu, chapters and footer.
3. **Give each service one screen-sized world:** name, one-line promise, one real proof, one link.
4. **One click to each service page from home**, on phone too. Leaders can afford two or three; a new visitor will not.
5. **Let the motion do the explaining.** Each transition should show what the service does. If removing it loses no meaning, it is decoration.
6. **Say what PM is and is not.** Use client-side design oversight language, "where the design stays intact" in spirit, never construction-management language.
7. **Treat Sustainability as a service, not a value.** Show what the client buys (LEED ID+C advisory), not only a belief.
8. **Prove with real work.** Link projects to services only where the client confirms it.
9. **Keep an enquiry one tap away** from every chapter, on both sizes.
10. **Same feel on phone, in the same pass.** Shorter scroll distances, same story beats, no loader standing between the visitor and the three names.

---

Sources: live sites above; [Awwwards architecture](https://www.awwwards.com/websites/architecture/), [Awwwards real estate](https://www.awwwards.com/websites/real-estate/), individual pages at `awwwards.com/sites/<slug>`; [CSSDA WOTD winners](https://www.cssdesignawards.com/wotd-award-winners); [recent.design CLOU](https://recent.design/i/mhr3jzb-clou-architects). Captures: `research/captures/` (lpas, stanzza, tarq, nabilissa, sobha-privy, woodsbagot, plus `_probe/`).
