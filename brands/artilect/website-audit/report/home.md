# Homepage audit: Artilect Designs

Audited 2026-10-31 against the production build at `http://localhost:3457/`.
Path shorthand: `site/` = `Website/site`, `client/` = `Website/clients/artilect`, bare `page.tsx` = `site/src/app/page.tsx`, bare `layout.tsx` = `site/src/app/layout.tsx`.

**Evidence added by this audit:** `audit/report/evidence/home-measure.json` (DOM positions at 1440×900, 390×844, 820×1180), plus `hero-1440.png`, `hero-390.png`, `drawer-1440.png`, `cards-1440.png`.

**Viewport note.** The baseline PNG is 16,109 px because it was shot at 390×657. At 390×844 the same page measures 16,296 px. The 187 px gap is the `100svh` hero, so scroll distances below do not change with phone height.

**Lighthouse caveat.** Reports were run on localhost (TTFB about 0 ms, no CDN, no analytics). Field numbers will differ. Re-run on the deployed site before quoting them.

---

## 1. Purpose

| Question | Answer |
|---|---|
| Page job | Tell a commercial buyer (brand, operator, developer) who Artilect is, what it sells, why to trust it, and route them to a service or an enquiry |
| Visitor needs | Understand the three services fast, see proof at their scale, know how delivery works, then enquire |
| Verdict | It looks premium and proves craft well. It explains the business badly, and says two different things about what the third service is |

---

## 2. Section-by-section walkthrough

Positions from `evidence/home-measure.json`. % = share of page height.

| # | Section | Top 1440 | H 1440 | % | Top 390 | H 390 | % | Motion and interaction | Verdict |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 0 | Intro loader | n/a | n/a | | n/a | n/a | | Teal "A" draws on black, flies to logo, pulse. About 1.5 s on load (`IntroLoader.tsx`). Replays on every internal click | Strong brand moment on first load, costly on repeat |
| 1 | Hero (`VideoHero`) | 0 | 900 | 8.8 | 0 | 844 | 5.2 | Poster 105→100 %, staggered CSS rise, film fades in after load + idle, flat 55 % scrim | Great image, weak message |
| 2 | Opening statement | 900 | 396 | 3.9 | 844 | 348 | 2.1 | `Rise` (fade, lift, blur) | The best sentence on the site |
| 3 | What we do, three cards | 1296 | 645 | 6.3 | 1192 | 1302 | 8.0 | Heading word mask, cards stagger, arrow nudge | Right place, too quiet |
| 4 | How we design + process | 1942 | 931 | 9.1 | 2494 | 2065 | 12.7 | `Rise` stagger, static rail | Useful but interior-only |
| 5 | Latest work: renders | 2872 | 1028 | 10.0 | 4559 | 1900 | 11.7 | Ink curtain wipe, hover zoom, hover caption (always on for touch) | Beautiful, unlinked |
| 6 | Philosophy quote | 3901 | 652 | 6.3 | 6459 | 561 | 3.4 | Image parallax drift | Self-quotation, interrupts the work |
| 7 | About the studio (dark) | 4553 | 629 | 6.1 | 7020 | 1045 | 6.4 | Rise, CountUp | Facts in the faintest type on the page |
| 8 | Trusted by | 5182 | 243 | 2.4 | 8065 | 303 | 1.9 | Rise | Strong names, arrives too late, split from testimonials |
| 9 | Project films | 5425 | 1347 | 13.1 | 8367 | 1537 | 9.4 | Hover to play (160 ms), tap toggles, no play icon | Good content, hidden affordance |
| 10 | Built work | 6771 | 1669 | 16.2 | 9904 | 3445 | 21.1 | Curtain wipe, hover zoom | Best proof, starts 66 % / 61 % down |
| 11 | Testimonials | 8441 | 655 | 6.4 | 13349 | 964 | 5.9 | Rise | Real and specific, but long |
| 12 | Contact band (dark) | 9096 | 468 | 4.6 | 14313 | 770 | 4.7 | Rise | Fine alone |
| 13 | Footer | 9563 | 709 | 6.9 | 15083 | 1214 | 7.4 | None | Repeats 12, omits the services |

Global motion: Lenis smooth scroll, header turns solid at 60 px and hides on scroll-down past 400 px, follower cursor on fine pointers, mobile action bar slides in past 70 % of the first screen.

**Motion read.** Technically clean: `audit/before/motion-parity/home.json` passes every check (ratio 1.45, 0 % long frames, CLS 0, reduced motion safe). Narratively flat: almost every block uses the same `Rise`. Nothing in the motion explains the business or links the three services (H-22).

---

## 3. Primary issue: can a first-time visitor find the three services?

**Answer: not from the first screen. Only one service is named there, and the AI division is named instead of the other two.**

### 3a. Scroll depth (DOM top minus viewport height)

| Measure | 1440×900 | 390×844 |
|---|---:|---:|
| Service names in hero | "interior design" in prose only | same |
| PM or Sustainability in hero | No | No |
| AI in hero | Yes, y 594 | Yes, y 420 |
| "Three capabilities" heading y | 1,324 | 1,219 |
| Scroll until heading enters | 424 px | 375 px |
| Scroll until "Interior Design" label enters | 671 px (0.75 screens) | 650 px (0.77) |
| Scroll until "Project Management" label enters | 671 px | 987 px (1.17) |
| Scroll until "Sustainability" label enters | 671 px | 1,299 px (1.54) |
| Scroll until all three cards fully visible | 914 px (1.02) | 1,554 px (1.84), plus about 50 px for the action bar |
| Section height, share of page | 645 px, 6.3 % | 1,302 px, 8.0 % |
| Card height, share of page | 331 px, 3.2 % | 984 px, 6.0 % |
| Images in the cards | 0 of the 24 on the page | same |

The word "AI" reaches the reader 977 px before "Project Management" at 1440 and 1,723 px before "Sustainability" at 390.

### 3b. Hierarchy inside a card (`site/src/app/page.tsx:133-156`, `evidence/cards-1440.png`)

| Element | Treatment | Problem |
|---|---|---|
| Service name | 11 px mono uppercase | The thing people are looking for is the smallest text |
| Card H3 | 24 px extralight, a slogan | Card 01 repeats the H1 fragment, so it reads as branding, not a service |
| Body | 14 px muted | Fine, carries no proof numbers |
| Link | "Explore", 11 px, three times | Only the word is clickable, not the card. Anchor text gives search engines no service signal |
| Visual | None | All 24 page images illustrate interior work. PM and Sustainability have no picture on the homepage |

Below the cards, "How we design" immediately shows a second numbered 01/02/03 list (Theme-Based Interiors, Store Modernization, Brand Concept Integration). `/interior-design` calls that second list "Capabilities" too. Two triads, same word, different meaning (H-6).

### 3c. What is the third service? Copy inconsistency

| Location | Evidence | 1st | 2nd | 3rd |
|---|---|---|---|---|
| Drawer nav | `site/src/lib/site.ts` `nav` | Interior Design | Project Management | **Sustainability** |
| Homepage cards | `page.tsx:21-43` | Interior Design | Project Management | **Sustainability** |
| Contact band line | `ContactBand.tsx` | Interior Design | Project Management | **Sustainability** |
| Hero subtitle | `page.tsx:108` | interior design | not mentioned | **"AI-native design division"** |
| Studio band | `page.tsx:246` | interior design | design-led PM | **"AI-native design intelligence"** |
| Footer blurb | `SiteFooter.tsx` | Interior design | design-led PM | **"AI-native design intelligence"** |
| Footer tagline | `site.ts` `tagline` | Interior Design | Project Management | **AI** |
| `<title>` + OG title | `layout.tsx` | Interior Design | Project Management | **AI** |
| Meta, OG, Twitter, JSON-LD | `layout.tsx` `DESCRIPTION` | interior design | design-led PM | **"AI-native design intelligence"** |

The contact band says Sustainability and the footer below it says AI, on the same closing stretch of the page. Yet `/ai` is noindexed, unlinked and out of the sitemap by owner request of 2026-08-04 (comment in `site/src/app/ai/page.tsx`). The homepage promotes a division nobody can reach. AI wording also survives in `/contact` ("your AI ambitions", title "request a demo"), `/faq` and `/about` (`client/source/content/`).

---

## 4. Journey against the target order

| Step | Target | Where it is today | Status |
|---|---|---|---|
| 1 | Brand, positioning | Hero H1 + opening statement | Partial: H1 is a slogan that fits any studio |
| 2 | What the company does | Hero subtitle | Partial: names sectors and geography, not the offer |
| 3 | Three services | Section 3 | Present, too quiet |
| 4 | Approach and delivery | Section 4 | Breaks: interior design only. No PM or Sustainability delivery story |
| 5 | Recent projects and capabilities | Sections 5, 9, 10 | Breaks: split in three, interrupted by 6, 7, 8 |
| 6 | Trust | Sections 8, 11 (and 7) | Breaks: split in two |
| 7 | Enquiry | Sections 12, 13 | Duplicated |

| Break | Measured |
|---|---|
| Renders end to films start | 1,525 px at 1440, 1,908 px at 390 |
| Clients strip to testimonials | 3,259 px at 1440, 5,284 px at 390 |
| Built work starts at | 65.9 % at 1440, 60.8 % at 390 |
| Visualisations come before delivered work | Promise appears before proof, against the opening line "built exactly as imagined" |
| Philosophy interrupts proof | Quote + studio band sit between renders and films, 1,281 px at 1440 |
| "Let's design what's next" twice | Blocks 467 px apart at 1440, 770 px at 390 |

**Recommended order:** Hero (names all three) → Three services, image-led → Approach and delivery across all three → Selected work, built first, renders and films inside it → Trust together (clients, testimonials, numbers, people) → Enquiry → Footer.

---

## 5. Mobile length and repetition

16,296 px at 390×844 is 19.3 screens (24.5 at the baseline 657 px viewport). Desktop is 11.4 screens.

| Block | Height at 390 | Share |
|---|---:|---:|
| Image and film blocks (5, 9, 10) | 6,882 px | 42.2 % |
| Closing run (11, 12, 13) | 2,948 px | 18.1 % |
| How we design + process | 2,065 px | 12.7 % |

| Repeated content | Count | Where |
|---|---:|---|
| "Let's design what's next" | 2 | Contact band H2, footer closing |
| "Spaces that elevate experience" | 2 + meta | H1, card 01 H3, meta. Also `/interior-design` H1 |
| "bring brands to life" | 2 | Card 01, How we design |
| Philosophy statements | 4 | Opening, How we design, quote, studio band |
| "Start a Project" | 6 | Hero, header, contact band, footer, mobile bar, drawer |
| info@artilect.ai | 3 | Contact band twice, footer |
| Phone number | 2 | Contact band, footer |
| Calidus night image `calidus-bahrain/04.jpg` | 2 | Under "Recent visualisations" and under "Built work · On site". One label must be wrong. `/design-pm` also calls `calidus-bahrain/03.jpg` a render while home lists it as on site |
| Joe & The Juice tiles in Built work | 9 of 12 | Calidus 3, Manchester 3, Manhattan 2, Chicago 1 |

**Illustrative reduction at 390.** Arithmetic from measured heights, not a promise. One 4:3 tile at 342 px wide is about 257 px.

| Change | Saves |
|---|---:|
| Merge renders + built (5,345 px) into one block of 8 tiles | about 2,900 px |
| Fold pillars into the service panels | about 900 px |
| Remove philosophy quote section | 561 px |
| Remove footer closing statement on home | about 245 px |
| Trim contact band duplicates, excerpt long testimonial | about 400 px |
| **Result** | **about 11,300 px, 13.4 screens** |

Target: 11,500 px or less at 390×844, allowing for a richer service section.

---

## 6. Content and voice

| Finding | Evidence |
|---|---|
| Best line is underused: "then we make sure they get built exactly as imagined" says design plus delivery in one sentence | `page.tsx:121` |
| H1 is generic: no sector, place or service | `page.tsx:104` |
| Hero subtitle is 36 words, 6 lines at 390 | `evidence/hero-390.png` |
| Testimonials are specific and credible (3D walkthroughs, delivery speed, pricing), but the first is long | `site/src/data/testimonials.ts` |
| Claims conflict: "more than a hundred projects" vs "hundreds of interior projects" | `page.tsx:246`, `site/src/app/interior-design/page.tsx` |
| "15+" means three things: studio years (home), "collective leadership" (about), Girish Mishra's own career (sustainability) | `client/source/content/about.md`, `sustainability.md` |
| "Los Angeles" is claimed but no project location in `projects.json` says Los Angeles (4 of 32 have no location). Verify, do not assume it is wrong | `site/src/data/projects.json` |
| Hero leads with retail and lists residential. Portfolio is 26 of 32 F&B, 2 retail, 2 corporate, 1 hospitality, 1 marine, none tagged residential | `projects.json` `category` |
| Mixed spelling: "modernisation" and "Modernization", "walkthroughs" and "Walk-Thru" | `page.tsx:174`, `data/pillars.ts`, `data/process.ts` |
| "JTJ" in captions is never expanded | `page.tsx:63-74` |
| Quote says "Architecture should serve", `/interior-design` says "A space should serve", same attribution | `page.tsx:237`, `client/source/content/interior-design.md` |

---

## 7. Visual design

| Works | Weak |
|---|---|
| Disciplined editorial system: Inter extralight, Geist Mono labels, hairline grids, one teal accent | Every section uses the same eyebrow + H2 + rule + grid, so the page has rhythm but little peak |
| Dark, rich project imagery (owner direction 2026-10-12) lands well | Hero film carries a burned-in dark ARTILECT logo at bottom centre, beside the real logo (`evidence/hero-1440.png`, `hero-reel-poster.jpg`) |
| Generous whitespace fits a premium B2B studio | Flat 55 % scrim, so a thin 200-weight H1 sits on busy frames at mid-screen (`evidence/hero-390.png`) |
| Dark bands give the only tonal shifts | Key claims ("more than a hundred projects") sit in 14 px white/55 text. Lighthouse contrast passes, hierarchy does not |

---

## 8. UX and conversion

| Area | Finding |
|---|---|
| Navigation | Drawer-only at every width (owner decision 2026-09-29, kept). Well built: Escape, focus handling, 44 px target. It lists all services (`evidence/drawer-1440.png`). Header hides on scroll-down, so the toggle disappears while reading |
| Footer | Links only Our Process, Industries, FAQ, Privacy (`client/source/navigation.json`). No services, no Work, no About. The service line in the contact band is plain text |
| Routes to a service without the drawer | Exactly 3, the "Explore" links |
| CTAs | Hero: See our work (filled), Start a project (outline). Clear, but no route to services |
| Project dead ends | 18 image tiles have no link, though `/work/[slug]` exists. All 12 built tiles and 5 of 6 renders match a slug; `/interior-design` already links its cards |
| Films | No play icon on a static poster. On touch the tap target is invisible (`Walkthroughs.tsx`). Clips are 9.8 to 18.4 MB (`site/public/video/`) |
| Trust | Seven strong names, text only. Testimonial groups (Samhaan, Lavoya) are not in the strip. No person, no credential on the homepage, though `/sustainability` names Girish Mishra, LEED AP ID+C |
| Mobile | Action bar (Call + Start a Project) is excellent and stays off the hero. Touch captions always visible. No horizontal scroll |

---

## 9. Technical SEO

Lighthouse SEO 100 on both widths. These are the gaps it does not score.

| Item | Status | Evidence |
|---|---|---|
| Title | 59 chars, says AI, omits Sustainability and Dubai | `layout.tsx` |
| Meta description | 187 chars, likely truncated, says AI, opens with slogan | `layout.tsx` |
| OG image | Present, 1200×630, but a soft frame of a sofa with no brand mark or text | `site/public/og.jpg` |
| Canonical | Correct: `https://artilectdesigns.com` | `client/source/pages.csv` |
| H1 | One, no keyword | `client/source/pages.json` |
| H2 text | Doubled in extraction ("Project filmsProject films"), from `sr-only` + `aria-hidden` copy. Fine for screen readers, messy for crawlers | `client/source/content/home.md`, `SplitReveal.tsx` |
| Alt text | 1 empty of 24, the decorative hero poster, acceptable | `evidence/home-measure.json` |
| Structured data | `ProfessionalService` only, no service list, no `sameAs`. `areaServed` says UAE, GCC, MENA, South Asia while the hero says GCC, Europe, USA | `layout.tsx` |
| Stats in HTML | Server HTML shows "0+ Years", "0+ Brand Rollouts", "0 Capabilities" | `client/source/content/home.md:31`, `CountUp.tsx` |
| Internal links | Service links have the anchor "Explore" | `page.tsx:148-154` |

---

## 10. Performance

From `audit/lighthouse/home-{mobile,desktop}.json` (Lighthouse 12.8.2).

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 77 | 96 |
| Accessibility | 100 | 96 (`target-size`) |
| Best practices, SEO | 100, 100 | 100, 100 |
| FCP | 1.1 s | 0.3 s |
| LCP | **5.7 s** | 1.3 s |
| TBT | 80 ms | 60 ms |
| CLS | 0 | 0 |
| Speed Index | 3.6 s | 1.2 s |
| Total weight | 12,924 KiB | 13,095 KiB |
| Hero film within that | 12.58 MB, about 95 % | 12.58 MB, about 94 % |
| Third-party bytes | 0 (localhost, GA not set) | 0 |
| Console errors | None (`errors-in-console` passes) | None |
| JS / font / image | 288 / 109 / 122 KB | 288 / 109 / 297 KB |

**LCP root cause.** `largest-contentful-paint-element` names the **header logo** on both widths, not the hero poster that `VideoHero.tsx` assumes. Observed phases at mobile: TTFB 5 ms, load delay 6 ms, load 10 ms, **render delay 2,112 ms**. That matches `.intro .site-logo { opacity: 0 }` with a reveal at 1.45 s + 0.5 s (`globals.css:334`). The network is not the cause. Expected fix, to be confirmed by a re-run: paint the logo from the start beneath the overlay.

**Video.** `hero-reel.mp4` is 17.8 MB on disk, and phones get the same file. Deferred loading protects the LCP but not the data bill.

---

## 11. Issues

| ID | Sev | Issue | Evidence | Fix |
|---|---|---|---|---|
| H-1 | Critical | Hero names one of three services, and AI instead of the other two | `page.tsx:108`, `evidence/hero-1440.png`, §3a | Rewrite the subtitle and add a three-service row in the first viewport, each linked. Draft from existing facts: "A Dubai studio for interior design, design-led project management and LEED ID+C sustainability advisory, for brands across the GCC, Europe and the USA." |
| H-2 | Critical | Third service is Sustainability in 3 places, AI in 6, and `/ai` is hidden | §3c | Owner to confirm the three services. Then replace AI in `tagline`, `DESCRIPTION`, title, hero, studio band, footer blurb |
| H-3 | Critical | Services are text-only with an 11 px name under a slogan, 3.2 % of the desktop page | §3b, `evidence/cards-1440.png` | Rebuild as image-led service panels: service name as the heading, one real image, one proof line, whole panel clickable, anchor text naming the service |
| H-4 | High | No lasting service route: drawer only, header hides, footer omits services and Work | `navigation.json`, `SiteHeader.tsx`, `SiteFooter.tsx` | Keep the drawer. Add a footer Services column plus Work and About, and link the service line in the contact band. Change is sitewide |
| H-5 | High | Projects split in three, trust split in two | §4 | Reorder to the recommended sequence |
| H-6 | High | Approach is interior-only, with a second 01–03 list right under the services | `page.tsx:164-211`, §3b | Make approach cover design → delivery → certification. Move the pillars into the Interior panel. Reserve "capabilities" for one meaning |
| H-7 | High | 18 project tiles and 4 films lead nowhere | `Gallery.tsx`, `Walkthroughs.tsx`, `site/src/app/work/[slug]` | Link tiles to project pages. Give Gharnata a slug or leave it unlinked |
| H-8 | High | Delivered work starts at 66 % / 61 %, after renders | §4, `page.tsx:213-296` | Lead selected work with built photography, tag renders and films inside it. Owner to confirm whether the Calidus images are photos or renders, then label them once |
| H-9 | High | Duplicate closing bands | `ContactBand`, `SiteFooter.tsx`, §4 | Keep the contact band. Remove the footer closing statement on home, or everywhere |
| H-10 | High | 19.3 screens on mobile, 42 % image blocks | §5 | Apply §5 cuts, target 11,500 px or less. Use swipe rails with parity per `library/motion/MOBILE-PARITY.md` |
| H-11 | High | Mobile LCP 5.7 s caused by the logo hold, not the network | §10, `globals.css:334` | Show the logo beneath the overlay from first paint, keep the loader, re-run Lighthouse |
| H-12 | High | Hero film is about 95 % of weight, same file on phones | `resource-summary`, `total-byte-weight` | Add a small phone encode and WebM/AV1 sources, keep the deferred contract |
| H-13 | Medium | Trust is thin: text names, no credential, no person | §8 | One trust block: clients, testimonials, verified numbers, LEED AP credential, founder. Logos only with client permission |
| H-14 | Medium | Four philosophy statements dilute proof | §5, `page.tsx:121,172,237,244` | Keep the opening statement, cut the quote, shorten the studio band |
| H-15 | Medium | Unreconciled claims: hundred/hundreds, 15+, Los Angeles, filler stat "3 Capabilities", "(32) Projects" over 6 tiles | §6 | Owner to confirm one figure per claim. Replace the filler stat with a confirmed one, or drop it. Use a placeholder until confirmed |
| H-16 | Medium | Sector order does not match portfolio weight | §6 | Lead with F&B. Owner to confirm residential stays |
| H-17 | Medium | Films have no visible play control | `Walkthroughs.tsx` | Add a play mark, show loading state, offer lighter phone encodes |
| H-18 | Medium | "See recent openings" under Built work leads to `/press`, while the Work link sits elsewhere | `page.tsx:286-292` | Point the main link to `/work`, keep press as secondary inside trust |
| H-19 | Medium | Title, meta and H1 miss service and place | §9 | Title: "Artilect Designs — Interior Design, PM & Sustainability, Dubai". Meta: the H-1 draft sentence (about 150 chars). Keep or change the H1 per owner, but the first paragraph must carry the terms |
| H-20 | Medium | JSON-LD has no services, and its geography disagrees with the hero | `layout.tsx` | Add `hasOfferCatalog` with the three services, align `areaServed`, add `sameAs` for Instagram and LinkedIn. No ratings unless supplied |
| H-21 | Medium | Stats render as 0 in server HTML | `client/source/content/home.md:31`, `CountUp.tsx` | Render the final value on the server, animate on the client |
| H-22 | Medium | Motion is one effect repeated, and every click replays about 1.7 s of loader (1,732 ms click to clear, Playwright, localhost) | §2, `IntroLoader.tsx` | Add one signature service interaction. Owner approved the loader, so raise a shorter replay as an option only |
| H-23 | Medium | Burned-in logo in the hero film, flat scrim | `evidence/hero-1440.png` | Re-export without the mark, or crop. Use a bottom gradient scrim behind the copy |
| H-24 | Low | OG image is generic and unbranded | `site/public/og.jpg` | Compose a branded 1200×630 from a real project |
| H-25 | Low | Mixed spelling, "JTJ", quote variant | §6 | Choose UK spelling, write "Joe & The Juice" or define it once, use one quote wording |
| H-26 | Low | Doubled heading text in extraction | §9 | Keep real text once, and animate spans via CSS without a second text copy |
| H-27 | Low | Footer phone and email links fail desktop `target-size` (20 px tall) | `home-desktop.json` | Apply the existing 44 px rule to all pointers, or raise to 24 px |
| H-28 | Low | Small waste: 54 KiB unused JS, 13 KiB legacy JS, phones fetch the 1920w poster | `unused-javascript`, `legacy-javascript`, `uses-responsive-images` | Trim the bundle. Review `sizes` on the poster (the code comment expects phones never to reach 1920w) |
| H-29 | Low | Follower cursor starts at viewport centre, on the H1, until the pointer moves | `CustomCursor.tsx`, `evidence/hero-1440.png` | Hide the ring until the first `mousemove` |
