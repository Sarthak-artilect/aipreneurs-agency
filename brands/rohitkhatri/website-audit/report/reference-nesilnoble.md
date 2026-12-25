# Reference audit: nesilnoble.com ("Nesil's Lucid Dreams")

The bar the owner wants to beat (`source/BRIEF.md`). We study its **principles**. We do not copy its visuals, character, palette, type or copy.

Evidence roots used below:
- `CAP` = `reference/nesilnoble/capture/` (sheet-desktop.jpg, sheet-phone.jpg, frames-*/sNNN.jpg, report.json, page.html.txt)
- `CRAWL` = `reference/nesilnoble/crawl/` (pages.json, content/*.md)
- `LH-M` / `LH-D` = `audit/lighthouse/reference-nesil-mobile.json` / `-desktop.json`

---

## 1. Purpose

| Question | Answer |
|---|---|
| What is it? | A product designer's one-page scroll story with an illustrated alter ego, plus 6 case studies opened in an overlay |
| What should a visitor do? | Understand who Nesil is, look at the work, then email him or hire him ("Open to roles and freelance") |
| Who is it for? | Hiring managers, founders, design peers, Awwwards jury (nominee badge, `CAP/page.html.txt` L1441) |

## 2. Scorecard (out of 10)

| Area | Score | One-line reason | Evidence |
|---|---|---|---|
| Concept and storytelling | **9** | "Inside the mind of" opener: the head opens and ideas float out, then one idea per chapter | `CAP/sheet-desktop.jpg` row 1 |
| Character and art direction | **9** | One consistent mascot, a colour per chapter, bold condensed display type | `CAP/sheet-desktop.jpg` |
| Voice | **8** | First person, opinionated, specific ("Kerala at heart, Bengaluru by address") | `CRAWL/content/home.md` |
| Clarity: what he does | **6** | Role is in the title and a small subtitle, but the first real intro sits about 2,900 px down on a phone | `CAP/frames-phone/s010.jpg` |
| Proof of work | **7** | 6 outcome-led cards ("Honest food for 300+ families"), but they come late | `CAP/text-visible.txt` |
| Desktop motion craft | **9** | One scrubbed timeline, word-level type motion, chapter colour shifts | `CAP/report.json` triggers (`#space`, scrub) |
| Phone experience | **4** | A "bigger screen" notice covers about 20% of the screen, headlines get clipped, a badge sits over the copy | `CAP/frames-phone/s040.jpg` |
| Performance | **5 phone / 8 desktop** | Perf 65 on phones, LCP 6.4 s | `LH-M` |
| Accessibility | **7** | Lighthouse 95/94 and honours reduced motion, but it has ARIA errors | `LH-M` aria-prohibited-attr |
| Technical SEO | **6** | Home is clean (SEO 100). All 6 case-study pages lack meta, canonical and OG | `CRAWL/pages.json` |
| Conversion and contact | **5** | Email and LinkedIn only, no form, no booking link, no newsletter capture | `CRAWL/content/home.md` |
| **Overall** | **6.9** | A world-class desktop story with a second-class phone version | — |

## 3. Measured performance (Lighthouse)

| Metric | Phone | Desktop | Target for Rohit | Audit ID |
|---|---|---|---|---|
| Performance score | 65 | 83 | ≥ 85 phone | categories.performance |
| LCP | **6.4 s** | 1.2 s | < 2.5 s | largest-contentful-paint |
| LCP element | H1 name `<span>` (text) | H1 `#name` | Real text in the HTML, painted with no JS | largest-contentful-paint-element |
| FCP | 3.1 s | 1.2 s | < 1.8 s | first-contentful-paint |
| TBT | 290 ms | 0 ms | < 200 ms | total-blocking-time |
| Time to Interactive | 7.5 s | 1.2 s | < 3.8 s | interactive |
| CLS | 0.034 | **0.23** | < 0.1 | cumulative-layout-shift (15 shifts, `#nameWrap` spans) |
| Page weight | 1,567 KiB | 1,503 KiB | < 1,000 KiB first load | total-byte-weight |
| Oversized images | −992 KiB | −917 KiB | srcset + AVIF/WebP | uses-responsive-images |
| Old image formats | −306 KiB | −306 KiB | — | modern-image-formats |
| Render-blocking | gsap.min.js, −620 ms | — | defer all motion JS | render-blocking-resources |
| Main-thread work | 3.0 s | 0.6 s | < 2 s | mainthread-work-breakdown |
| Third party | GTM 181 KB, 80 ms blocking | GTM 181 KB | Analytics ≤ 5 KB, loaded after interaction | third-party-summary |
| Console errors | CSP blocks Cloudflare beacon | same | 0 | errors-in-console |
| Stack | GSAP 3.12.5 + ScrollTrigger + Lenis, no framework, 750 DOM nodes | | Similar small stack is fine | `CAP/report.json`, dom-size |

## 4. What works: principles to learn (keep-list, not visuals to copy)

| ID | Principle | How it shows on nesilnoble | How Rohit's site should use it (in its own form) | Evidence |
|---|---|---|---|---|
| K-1 | **A host character that carries the story** | A mascot waves, then its head opens into the "mind" | An original illustrated Rohit (hair, beard, glasses, from `source/assets/owner/`) guides the visitor through the chapters | `CAP/sheet-desktop.jpg` row 1 |
| K-2 | **One chapter = one idea = one huge line + one short paragraph** | "I build SYSTEMS." / "7+ YEARS." / "I DON'T BELIEVE IN VANILLA." | Think → Build → Learn → Share chapters, one statement each | `CAP/sheet-desktop.jpg` rows 3–9 |
| K-3 | **A colour for each chapter as a wayfinding signal** | purple → magenta → blue → indigo → teal → olive | Give each of the four worlds its own colour within Rohit's palette. Keep it bright (owner rule: premium means bright) | `CAP/report.json` backgrounds |
| K-4 | **Opinionated first-person voice** | "I don't believe in polite decks that protect average ideas." | Use TAPS's real anti-hype stance ("no hype, no income promises", `FACTS.md` ✅) as Rohit's spine | `CRAWL/content/home.md` |
| K-5 | **A human place scene** | Bengaluru: an auto-rickshaw, palm trees, "Kerala at heart" | A "Beyond Technology" scene, waiting on real personal details (`missing.md` #12) | `CAP/sheet-desktop.jpg` row 11 |
| K-6 | **Outcome-first work cards** | Title = result ("Weekly delivery, off pen and paper"), plus one line of problem and fix | Each world card leads with the result for the visitor, not the org name | `CAP/text-visible.txt` |
| K-7 | **An availability pill that is always visible** | "Open to roles and freelance" plus Contact in the header | A status pill such as "Next cohort / Open to collabs", only once it is confirmed | `CAP/frames-phone/s040.jpg` |
| K-8 | **A chapter index you can jump with** | HELLO · SYSTEMS · BELIEFS · BENGALURU · WORK · ABOUT · CONTACT | Chapter rail, so the animation never traps people | `CAP/text-visible.txt` |
| K-9 | **Respectful motion defaults** | Sound off and opt-in; `prefers-reduced-motion` turns the journey into "a calm, stacked page" | Same rule, plus full parity on phones | `CAP/page.html.txt` L398, L884 |
| K-10 | **A light, hand-built stack** | No framework, 3 JS files, 750 DOM nodes, SEO 100 on home | Static-first (Astro, as in the brief) | `CAP/report.json`, `LH-M` dom-size |
| K-11 | **Case studies open in place** | Overlay viewer (`#cs`), so the scroll position is kept | Resources and worlds open in a sheet, not a hard page jump | `CAP/report.json` fixed `div#cs` |
| K-12 | **Descriptive alt text** | "Corridor TMS live tracking: a 3D city map with shipments en route…" | Same standard on every image | `LH-M` uses-responsive-images snippets |

## 5. Weaknesses (what Rohit's site must beat)

| ID | Sev | Issue | Evidence | Fix for Rohit's site |
|---|---|---|---|---|
| R-1 | **Critical** | Phones get a "Dreams look better on a bigger screen. Open it on a desktop browser" notice. It is about 170 of 844 px (≈20% of the screen) and covers content until tapped. It shows once per session (sessionStorage), and in the capture it covers **every** phone frame because nobody tapped it. The message tells most visitors they are getting the lesser version. | `CAP/frames-phone/s040.jpg`, `CAP/sheet-phone.jpg`, `CAP/page.html.txt` L1405–1413 | Design phone-first with the same feel (mobile motion parity rule). No "use desktop" notice, ever. |
| R-2 | **High** | Phone LCP is 6.4 s and TTI 7.5 s. The LCP is the H1 name, which only paints after JS reveals it. GSAP blocks render for 620 ms. | `LH-M` largest-contentful-paint, interactive, render-blocking-resources | Put the H1 and intro in static HTML/CSS and make them visible at first paint. Load motion JS deferred and only after LCP. |
| R-3 | **High** | **It takes too long to learn what he does.** The first real intro ("Hi, I'm Nesil… 7+ years") appears at about 2,900 px on a phone. Selected Work starts at about 17,800 of 24,054 px (≈74% of the way down). The page is 25,650 px tall on desktop. | `CAP/report.json` phone frames (head "HI, I'M NESIL." at y 2870; WORK ≈ frame 62), `CAP/frames-phone/s010.jpg` | Say "who + what + for whom" in the first screen. Show the 4 worlds within the first 2 screens. Keep the deep story optional below. |
| R-4 | High | Display type clips on phones ("HI, I'M NESI", "I DON'T BELIEV"). The Awwwards badge (fixed, 53×174 px, z 90) sits on top of the headline. | `CAP/frames-phone/s011–s014.jpg`, `s040.jpg` | Fit display type to the viewport (clamp). No fixed badges over content on phones. |
| R-5 | Medium | Desktop CLS is 0.23 from 15 shifts, mostly the per-letter name spans. | `LH-D` cumulative-layout-shift, layout-shifts (`#nameWrap`) | Animate letters with transform/opacity only, inside reserved boxes. |
| R-6 | Medium | Images are about 1 MB too big on phones (a 400 KB JPG cover). There are 306 KiB of possible format savings. | `LH-M` uses-responsive-images, modern-image-formats | AVIF/WebP with srcset. Character art as SVG or small sprites. Use LQIP (the preview already has `scripts/lqip.mjs`). |
| R-7 | Medium | Google Tag Manager is 181 KB transferred (540 KB raw) and blocks for 80 ms on phones. A CSP console error blocks the Cloudflare beacon. | `LH-M` third-party-summary, errors-in-console; `CAP/report.json` assets | Use one privacy-light analytics script loaded after idle, and keep the console clean. |
| R-8 | Medium | Accessibility: `aria-label` on `<p>` (prohibited), and the sound button's visible label "Sound on" does not match its accessible name "Turn background music on". | `LH-M` aria-prohibited-attr, label-content-name-mismatch | Keep animated text in the DOM as real text. Accessible names start with the visible label. |
| R-9 | Medium | Contact is thin: a mailto, LinkedIn, Behance and a résumé PDF in an overlay. There is no form, booking link, response-time promise or way to say what you want. The newsletter only links out to LinkedIn. | `CRAWL/content/home.md` ("Get in touch… LinkedIn Behance Resume") | Use intent-based contact: "Learn with me" (TAPS), "Build with me" (Agency), "Collaborate" (brands), "Talk" (speaking). Each has one action, plus newsletter capture on the page. |
| R-10 | Medium | Case-study SEO: all 6 `/work/*.html` pages have no meta description, canonical or OG image. Two "case studies" are live demo sites whose H1 is the client's copy ("Live tracking", "Architecture that belongs to its place."). | `CRAWL/pages.json` (6/6 null meta, canonical, og_image) | Every page gets its own title, meta, canonical and OG. Demo pages are marked as demos (noindex or a clear wrapper). |
| R-11 | Low | No structured data on the home page (no `Person` JSON-LD). | `CRAWL/pages.json` home structured_data `[]` | `Person` + `sameAs` (social links) + `Organization` for each world. |
| R-12 | Low | The crawler found no anchor-based header or footer nav. Nav seems to be JS or button driven, so search engines and no-JS visitors get no menu. | `CRAWL/navigation.json` (header `[]`, footer `[]`) | Use real `<a href>` links for chapters and worlds. |
| R-13 | Low | Hygiene: weak cache policy on 6 assets, 82 KiB unused CSS, legacy JS. | `LH-M` uses-long-cache-ttl, unused-css-rules, legacy-javascript | Static build with hashed assets and long cache. |

## 6. What this means for Rohit (one line)

Match nesilnoble's **storytelling, character and voice**. Beat it on **phones, speed, clarity in the first screen and contact routes**, the areas where it scores 4–6.
